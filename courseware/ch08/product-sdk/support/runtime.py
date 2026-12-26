"""Shared runtime for standalone processes. Clear the environment before SDK imports."""

import logging
import os
from importlib.metadata import version

os.environ.clear()
os.environ["PATH"] = "/usr/bin:/bin"
os.environ["OPENAI_AGENTS_DISABLE_TRACING"] = "1"
logging.disable(logging.CRITICAL)

from agents import (
    ModelRetrySettings, ModelSettings, RunConfig, ToolExecutionConfig, set_tracing_disabled,
)

from .audit import Audit
from .compat import open_model
from .isolate import DB_HASH, ProbeError, require, sandbox
from .limits import PROVIDERS, SECONDS, TOKENS, TURNS

set_tracing_disabled(True)

SETTINGS = ModelSettings(
    max_tokens=TOKENS, timeout=SECONDS, retry=ModelRetrySettings(max_retries=0),
)
CONFIG = RunConfig(
    tracing_disabled=True, trace_include_sensitive_data=False,
    tool_execution=ToolExecutionConfig(max_function_tool_concurrency=1),
)


def jsonl(line):
    print(line, flush=True)


async def run(ask, model, question, key, *, transport, write=jsonl):
    audit = Audit(model, key, write)
    base = PROVIDERS[model][0]
    audit.log("start", mode="offline" if transport is not None else "live", model=model, base_url=base,
              sdk=version("openai-agents"), turns=TURNS, tokens=TOKENS, timeout_s=SECONDS,
              retries=0, tracing=False, db_sha256=DB_HASH)
    try:
        require(key and question.strip() and key not in question, "input")
        require(version("openai-agents") == "0.27.0", "sdk")
        with sandbox(audit.log) as session:
            async with open_model(audit, transport) as provider:
                answer = await ask(question, provider, session, audit)
        require(isinstance(answer, str) and answer.strip(), "empty")
        audit.log("stop", reason="final", answer=answer)
        return 0
    except Exception as exc:
        reason = str(exc) if isinstance(exc, ProbeError) else type(exc).__name__
        audit.log("stop", reason=audit.failure or reason)
        return 1
