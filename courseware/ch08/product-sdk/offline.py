"""Local integration checks with synthetic HTTP replies. Never receives API keys."""
import asyncio
import io
import json
import sys
from contextlib import redirect_stdout
from pathlib import Path


def reject_network(event, args):
    if event in {"socket.connect", "socket.sendto", "socket.getaddrinfo"}:
        raise AssertionError("unexpected network access")


if __name__ == "__main__":
    sys.addaudithook(reject_network)

sys.path.insert(0, str(Path(__file__).resolve().parent))
from main import ask
from support.audit import public
from support.demo import COMMAND, QUESTION, respond as classroom_reply, show
from support.isolate import LIMIT, sandbox
from support.runtime import PROVIDERS, run
import httpx2 as httpx

FAKE = "synthetic-offline-credential"
HIDDEN = "private-test-marker"


async def case(model, mode, expected, calls):
    sent, originals = [], []

    def respond(request):
        body = json.loads(request.content)
        sent.append(body)
        if mode == "rate":
            return httpx.Response(429, json={"error": {"message": FAKE}})
        if mode == "redirect":
            return httpx.Response(307, headers={"Location": "https://invalid.invalid/"})
        if mode == "timeout":
            raise httpx.ReadTimeout("timeout")
        content = f"<think>{HIDDEN}</think>OK"
        if mode == "history":
            content = ["", None, "OK", content][len(sent) - 1]
        msg = {"role": "assistant", "content": content, "reasoning_content": HIDDEN + str(len(sent))}
        if mode == "broken":
            msg["content"] = f"<think>{HIDDEN}"
        if mode == "endless" or len(sent) == 1 or (mode == "history" and len(sent) < 4):
            msg["tool_calls"] = [{
                "type": "function", "id": f"call-{len(sent)}",
                "function": {"name": "exec_command", "arguments": '{"cmd":"printf OFFLINE"}'},
            }]
        originals.append(msg)
        finish = "tool_calls" if "tool_calls" in msg else "stop"
        return httpx.Response(200, json={
            "object": "chat.completion", "id": "mock", "created": 1,
            "model": "wrong-model" if mode == "mismatch" else model,
            "choices": [{"index": 0, "message": msg,
                         "finish_reason": "length" if mode == "length" else finish}],
            "usage": {"prompt_tokens": 3, "completion_tokens": 2, "total_tokens": 5},
        })

    with redirect_stdout(io.StringIO()) as out:
        code = await run(ask, model, "离线连通性自检", FAKE, transport=httpx.MockTransport(respond))
    raw = out.getvalue()
    assert HIDDEN not in raw and FAKE not in raw and "Authorization" not in raw
    assert "reasoning_content" not in raw
    for step, body in enumerate(sent):
        history = [m for m in body["messages"] if m["role"] == "assistant"]
        assert history == originals[:step], (model, mode, step, "assistant history mismatch")
    rows = [json.loads(line) for line in raw.splitlines()]
    stop = rows[-1]
    assert stop["reason"] == expected and len(sent) == calls, (mode, stop, len(sent))
    assert code == (expected != "final")
    assert all(b["model"] == model and b["max_tokens"] == 4096 for b in sent)
    assert all([t["function"]["name"] for t in b["tools"]] == ["exec_command"] for b in sent)
    commands = [r for r in rows if r["event"] == "command"]
    if mode == "ok":
        result, = [r for r in rows if r["event"] == "tool_result"]
        assert commands[0]["output"] == "OFFLINE" and commands[0]["exit"] == 0
        assert result["content"] == sent[1]["messages"][-1]["content"]
        assert stop["answer"] == "OK" and "OFFLINE" in result["content"]
        assert HIDDEN not in json.dumps([public(m) for m in sent[1]["messages"]])
        assert commands[0]["id"] == result["id"] == sent[1]["messages"][-1]["tool_call_id"]
        assert rows[0]["turns"] == 8 and rows[0]["timeout_s"] == 180
        assert all(FAKE not in json.dumps(b) for b in sent)
    elif mode == "history":
        assert len(commands) == 3
        print(model, "all previous assistant messages identical on requests 2–4, public log clean")
    elif mode != "endless":
        assert not commands
    print(model, mode, len(sent), "simulated requests,", len(commands), "commands,", expected)


async def classroom():
    lines = []
    sent = []

    def record(request):
        sent.append(json.loads(request.content))
        return classroom_reply(request)

    code = await run(ask, "MiniMax-M4", QUESTION, FAKE, transport=httpx.MockTransport(record),
                     write=lines.append)
    assert code == 0 and len(sent) == 2
    rows = [json.loads(line) for line in lines]
    assert [r["event"] for r in rows] == [
        "start", "isolation", "request", "response", "tool_start", "command", "tool_result",
        "request", "response", "integrity", "stop",
    ]
    assert rows[0]["mode"] == "offline" and rows[2]["messages"][-1]["content"] == QUESTION
    assert rows[4]["name"] == "exec_command"
    assert rows[5]["command"] == COMMAND and rows[5]["exit"] == 0
    assert rows[5]["output"] == "214|350\n"
    tool = sent[1]["messages"][-1]
    assert tool["role"] == "tool" and tool == rows[7]["messages"][-1]
    assert rows[4]["id"] == rows[5]["id"] == rows[6]["id"] == tool["tool_call_id"]
    assert tool["content"] == rows[6]["content"] and tool["content"].endswith(rows[5]["output"])
    answer = rows[10]["answer"]
    assert answer == rows[8]["message"]["content"]
    assert "214" in answer and "350" in answer and "61.14%" in answer
    for line in lines:
        show(line)

    # Change only the returned tool message in memory. The fixture must use those counts.
    tool["content"] = tool["content"].replace("214|350", "3|20")
    variant = classroom_reply(httpx.Request("POST", "https://invalid.invalid", json=sent[1])).json()
    assert "15.00%" in variant["choices"][0]["message"]["content"]
    print("PASS · classroom round trip and alternate tool result")


async def main():
    if not __debug__:
        raise RuntimeError('Run without -O')
    await classroom()
    with sandbox(lambda event, **data: print(event, data)) as session:
        assert session.execute("while :; do :; done", 0.1)[2] == "timeout"
        _, out, why, _ = session.execute("printf '%70000s' x", 5)
        assert len(out) == LIMIT and why == "output_limit"
        print("Shell timeout and output limit passed")
    for model in PROVIDERS:
        await case(model, "ok", "final", 2)
        await case(model, "history", "final", 4)
        await case(model, "mismatch", "model_mismatch", 1)
        await case(model, "rate", "http_429", 1)
        await case(model, "redirect", "http_307", 1)
        await case(model, "timeout", "APITimeoutError", 1)
        await case(model, "broken", "response_format", 1)
        await case(model, "length", "token_limit", 1)
        await case(model, "endless", "MaxTurnsExceeded", 8)
    print("PASS · offline only, zero network requests")


if __name__ == "__main__":
    asyncio.run(main())
