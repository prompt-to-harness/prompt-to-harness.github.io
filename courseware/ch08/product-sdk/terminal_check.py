"""离线验收终端。模拟 HTTP 响应，使用真实 SDK 与沙箱，禁止进程联网。"""
import asyncio
import io
import json
import os
import subprocess
import tempfile
import sys
from contextlib import redirect_stdout
from pathlib import Path
from unittest.mock import patch


def deny_network(event, args):
    if event in ("socket.connect", "socket.sendto", "socket.getaddrinfo"):
        raise AssertionError("offline only")


sys.addaudithook(deny_network)
sys.path.insert(0, str(Path(__file__).resolve().parent))

from main import ask
from support.runtime import run
from terminal import ROOT, MODEL, Screen, record, replay
import httpx2 as httpx

SECRET = "synthetic-test-credential"
PRIVATE = "invisible-reasoning"
COMMANDS = [r"printf 'OK\033[31m\r\n'", "printf problem >&2; exit 2", "printf 'ABCDEFG%.0s' {1..250}"]


def response(n):
    message = {"role": "assistant", "content": f"<think>{PRIVATE}</think>离线自检 {n}，\u202e",
               "reasoning_content": PRIVATE}
    if n < 3:
        commands = COMMANDS if n == 1 else ["printf done"]
        message["tool_calls"] = [
            {"type": "function", "id": f"cmd-{n}-{i}", "function": {
                "name": "exec_command", "arguments": json.dumps({"cmd": cmd, "max_output_tokens": 40})}}
            for i, cmd in enumerate(commands)
        ]
    return httpx.Response(200, json={
        "id": "mock", "created": 1, "model": MODEL, "object": "chat.completion",
        "choices": [{"index": 0, "message": message, "finish_reason": "tool_calls" if n < 3 else "stop"}],
    })


async def test(timeout=False):
    sent, file, output = [], io.StringIO(), io.StringIO()
    screen = Screen()

    def respond(request):
        sent.append(json.loads(request.content))
        if timeout and len(sent) == 2:
            raise httpx.ReadTimeout("offline")
        return response(len(sent))

    with redirect_stdout(output), patch("shutil.get_terminal_size", return_value=os.terminal_size((80, 24))):
        code = await run(ask, MODEL, "仅供终端自检", SECRET, transport=httpx.MockTransport(respond),
                         write=record(file, screen))
    raw, text = file.getvalue(), output.getvalue()
    for forbidden in (SECRET, PRIVATE, "reasoning_content", "Authorization"):
        assert forbidden not in raw + text
    assert not any(c in text for c in ("\x1b", "\r", "\u202e"))
    assert "离线模拟" in text and r"\x1b[31m\r" in text and r"\u202e" in text
    assert all(cmd in text for cmd in COMMANDS)
    assert "节选" in text and "退出码 2" in text and "problem" in text and "差异" in text
    rows = [json.loads(line) for line in raw.split("\n") if line]
    results = {r["id"]: r["content"] for r in rows if r["event"] == "tool_result"}
    for req in sent[1:]:
        for message in req["messages"]:
            if message["role"] == "tool":
                assert results[message["tool_call_id"]] == message["content"]
    if timeout:
        assert len(sent) == 2 and code == 1 and not screen.ok
        assert "不能确认回传" in text and "APITimeoutError" in text and "最终答案" not in text
        print("通过 · 第二轮 HTTP 超时未确认送达，无自动重试或切换")
        return
    assert len(sent) == 3 and code == 0 and screen.ok
    assert text.count("回传 #") == 4 and "最终答案" in text
    print("通过 · 真实 SDK 与只读沙箱，模拟三轮响应、同轮多命令、失败退出、长输出及控制字符")

    def read(log, status):
        out = io.StringIO()
        with redirect_stdout(out), patch("builtins.input", return_value="") as step:
            assert replay(io.StringIO(log), Screen(replay=True, full=True, step=True)) == status
        assert step.called and "本地回看 · 离线模拟" in out.getvalue()
        return out.getvalue()

    with tempfile.NamedTemporaryFile("w", dir=ROOT, suffix=".jsonl", encoding="utf-8") as temp:
        temp.write(raw)
        temp.flush()
        cli = subprocess.run(
            [sys.executable, "-IBS", "terminal.py", "--replay", "--file", Path(temp.name).name],
            cwd=ROOT, env={"PATH": "/usr/bin:/bin"}, capture_output=True, text=True, check=True)
        assert "本地回看 · 离线模拟" in cli.stdout and "最终答案" in cli.stdout
    print("通过 · 独立进程回看，不加载第三方 SDK")
    full = read(raw, 0)
    assert "ABCDEFG" * 250 in full and "节选" not in full and "Chunk ID:" in full
    assert "记录中断" in read(raw[:raw.rfind('{"event": "stop"')], 1)
    second = next(r for r in rows if r["event"] == "request" and r["turn"] == 2)
    last = second["messages"][-1]
    for field in ("tool_call_id", "content"):
        with patch.dict(last, {field: "tampered"}):
            altered = "\n".join(map(json.dumps, rows))
            assert "工具 ID 或内容不匹配" in read(altered, 1)
    print("通过 · 完整逐步回看、残缺记录、ID 和内容篡改检测")


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("run without -O")
    asyncio.run(test())
    asyncio.run(test(timeout=True))
