"""Preserve the original assistant messages and guard the single allowed endpoint."""

import json
import re
import time
from contextlib import asynccontextmanager

import httpx2 as httpx
from agents import OpenAIChatCompletionsModel
from openai import AsyncOpenAI

from .audit import public, strip_private
from .isolate import require
from .limits import PROVIDERS, SECONDS, TOKENS, TURNS


class HistoryClient(httpx.AsyncClient):
    """Keep the provider's full tool-call messages. SDK conversion normalizes "" to null."""

    def __init__(self, audit, **options):
        super().__init__(event_hooks={"request": [self.before], "response": [self.after]}, **options)
        self.audit = audit
        self.history = []

    async def send(self, request, **options):
        if self.history:
            body = json.loads(request.content)
            turns = [i for i, m in enumerate(body["messages"]) if m["role"] == "assistant"]
            for i, original in zip(turns, self.history, strict=True):
                current = body["messages"][i]
                require([c["id"] for c in current["tool_calls"]] ==
                        [c["id"] for c in original["tool_calls"]], "history_order")
                body["messages"][i] = original
            headers = request.headers.copy()
            headers.pop("Content-Length", None)
            request = httpx.Request(request.method, request.url, headers=headers,
                                    json=body, extensions=request.extensions)
        # The request guard and public audit run on the actual outbound bytes.
        return await super().send(request, **options)

    async def before(self, request):
        body = json.loads(request.content)
        self.audit.failure = "request_guard"
        require(self.audit.calls < TURNS and body.get("model") == self.audit.model, "model")
        require(request.method == "POST" and
                str(request.url) == PROVIDERS[self.audit.model][0] + "/chat/completions", "endpoint")
        require(request.headers.get("Authorization") == f"Bearer {self.audit.key}", "auth")
        require(body.get("max_tokens") == TOKENS and self.audit.key.encode() not in request.content,
                "request")
        require([t["function"]["name"] for t in body["tools"]] == ["exec_command"], "tools")
        self.audit.calls += 1
        self.audit.log(
            "request", model=self.audit.model, max_tokens=TOKENS, tools=body["tools"],
            messages=[public(m) for m in body["messages"]],
        )
        self.audit.failure = None
        self.sent = time.monotonic()

    async def after(self, response):
        await response.aread()
        seconds = round(time.monotonic() - self.sent, 4)
        self.audit.failure = f"http_{response.status_code}"
        if response.status_code != 200:
            self.audit.log("http_error", status=response.status_code, elapsed_s=seconds)
            raise RuntimeError(self.audit.failure)
        self.audit.failure = "response_format"
        obj = response.json()
        actual = obj.get("model")
        if actual != self.audit.model:
            self.audit.failure = "model_mismatch"
            safe = actual if isinstance(actual, str) and re.fullmatch(r"[\w./:-]{1,120}", actual) else None
            self.audit.log("rejected", model=safe, elapsed_s=seconds)
            raise RuntimeError(self.audit.failure)
        require(self.audit.key.encode() not in response.content, "credential_echo")
        usage = obj.get("usage") or {}
        counts = {k: usage.get(k) for k in ("prompt_tokens", "completion_tokens", "total_tokens")
                  if type(usage.get(k)) is int}
        choice, = obj["choices"]
        msg = choice["message"]
        require(msg.get("role") == "assistant", "role")
        if msg.get("refusal") is not None:
            require(isinstance(msg["refusal"], str) and "<" not in msg["refusal"], "refusal")
        original = msg.copy()
        strip_private(msg)
        finish = choice.get("finish_reason")
        self.audit.log(
            "response", model=actual, elapsed_s=seconds, usage=counts,
            finish=finish, message=public(msg),
        )
        over_limit = finish == "length" or counts.get("completion_tokens", 0) > TOKENS
        if over_limit or finish not in ("stop", "tool_calls"):
            self.audit.failure = "token_limit" if over_limit else "incomplete"
            raise RuntimeError(self.audit.failure)
        if original.get("tool_calls"):
            self.history.append(original)
        # httpx already cached the bytes. Replace them before the SDK parses inline thinking.
        response._content = json.dumps(obj).encode()
        self.audit.failure = None


@asynccontextmanager
async def open_model(audit, transport):
    async with HistoryClient(
        audit, transport=transport, timeout=SECONDS, follow_redirects=False, trust_env=False,
    ) as http:
        client = AsyncOpenAI(
            api_key=audit.key, base_url=PROVIDERS[audit.model][0],
            timeout=SECONDS, max_retries=0, http_client=http,
        )
        yield OpenAIChatCompletionsModel(
            audit.model, client,
            should_replay_reasoning_content=lambda c: c.model == audit.model,
        )
