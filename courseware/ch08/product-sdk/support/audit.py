"""Publish only the public fields of requests, replies and SDK tool events."""

import json
import re
import time

from agents import RunHooks

from .isolate import require


def public(message):
    visible = {k: message[k] for k in ("role", "content", "refusal", "tool_call_id") if k in message}
    if visible.get("role") == "assistant":
        strip_private(visible)
    calls = message.get("tool_calls")
    if calls:
        visible["tool_calls"] = [
            {"id": c["id"], "type": c["type"],
             "function": {k: c["function"][k] for k in ("name", "arguments")}}
            for c in calls
        ]
    return visible


def strip_private(message):
    content = message.get("content")
    if content is not None:
        require(isinstance(content, str), "unknown_content")
        tags = r"think|thinking|analysis|reasoning"
        content = re.sub(fr"<({tags})>.*?</\1>", "", content, flags=re.I | re.S)
        require(not re.search(fr"</?({tags})\b", content, re.I), "private_format")
        message["content"] = content


class Audit(RunHooks):
    def __init__(self, model, key, write):
        self.write = write
        self.model, self.key = model, key
        self.start = time.monotonic()
        self.calls = 0
        self.failure = None

    def log(self, event, **fields):
        row = dict(event=event, turn=self.calls, elapsed=round(time.monotonic() - self.start, 4))
        if event == "command":
            fields["id"] = self.tool_id
        line = json.dumps({**row, **fields}, ensure_ascii=False)
        self.write(line.replace(self.key, "[redacted]"))

    async def on_tool_start(self, context, agent, tool):
        self.tool_id = context.tool_call_id
        self.log("tool_start", name=tool.name, id=context.tool_call_id, arguments=context.tool_arguments)

    async def on_tool_end(self, context, agent, tool, result):
        self.log("tool_result", id=context.tool_call_id, content=result)
