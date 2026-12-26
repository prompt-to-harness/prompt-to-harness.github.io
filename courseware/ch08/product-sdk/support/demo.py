"""An offline model fixture for one question. Only the SDK may invoke the tool."""

import asyncio
import json
import re

import httpx2 as httpx

from .isolate import require
from .runtime import run

QUESTION = "帧率为 30 fps 的数据集有多少份？占全部数据集的比例是多少？"
COMMAND = (
    "sqlite3 -readonly lerobot.db "
    "'SELECT count(DISTINCT CASE WHEN fps=30 THEN id END), count(DISTINCT id) FROM datasets'"
)


def respond(request):
    body = json.loads(request.content)
    last = body["messages"][-1]
    if last["role"] == "user":
        require(last["content"] == QUESTION, "demo_question")
        call = {
            "id": "count-fps", "type": "function",
            "function": {"name": "exec_command", "arguments": json.dumps({"cmd": COMMAND})},
        }
        message = {"role": "assistant", "content": "", "tool_calls": [call]}
        finish = "tool_calls"
    else:
        require(last["role"] == "tool" and last["tool_call_id"] == "count-fps", "demo_call")
        match = re.search(r"Process exited with code 0\nOutput:\n(\d+)\|(\d+)\n?\Z", last["content"])
        require(match, "demo_result")
        count, total = map(int, match.groups())
        require(0 <= count <= total and total > 0, "demo_counts")
        answer = f"按 id 去重，快照共 {total} 份数据集，其中 30 fps 有 {count} 份，占 {count / total:.2%}。"
        message = {"role": "assistant", "content": answer}
        finish = "stop"
    return httpx.Response(200, json={
        "object": "chat.completion", "id": "mock", "created": 1, "model": body["model"],
        "choices": [{"index": 0, "message": message, "finish_reason": finish}],
    })


def show(line):
    row = json.loads(line)
    event = row["event"]
    if event == "start":
        print(f"离线演示 · 模型回复由脚本模拟 · SDK、Shell 和 SQLite 查询真实执行\n\n提问  {QUESTION}")
    elif event == "tool_start":
        print("调用 ", row["name"])
    elif event == "command":
        print("命令 ", row["command"])
        print("结果 ", row["output"].strip())
    elif event == "request" and row["turn"] == 2:
        output = row["messages"][-1]["content"].partition("Output:\n")[2]
        print("回传  SDK → 模拟模型 ", output.strip())
    elif event == "stop":
        print("交答 " if "answer" in row else "中止 ", row.get("answer", row["reason"]))


def demo(ask):
    code = asyncio.run(run(
        ask, "MiniMax-M4", QUESTION, "synthetic-offline-credential",
        transport=httpx.MockTransport(respond), write=show,
    ))
    raise SystemExit(code)
