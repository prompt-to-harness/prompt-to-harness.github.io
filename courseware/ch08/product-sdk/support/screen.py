"""只观察公开的 SDK / HTTP 事件。展示不决定 Agent 下一步要做什么。"""
import json
import shutil
import unicodedata

from .limits import TURNS


def clean(value):
    # Keep real line breaks only inside indented content. Escape ESC, CR, bidi, etc.
    return "".join(c if c.isprintable() else ascii(c)[1:-1] for c in str(value))


def say(*parts):
    print(*(clean(p) for p in parts), flush=True)


def excerpt(lines):
    width = max(20, shutil.get_terminal_size().columns - 6)
    for line in lines:
        start = cells = 0
        for i, c in enumerate(line):
            size = 2 if unicodedata.east_asian_width(c) in "WF" else 1
            if cells + size > width:
                yield line[start:i]
                start = i
                cells = 0
            cells += size
        yield line[start:]


def block(text, preview=False):
    if not text:
        say("  │ （空）")
        return
    lines = [clean(line) for line in text.removesuffix("\n").split("\n")]
    if preview:
        rows = list(excerpt(lines))
        if len(rows) > 7:
            label = f"… 节选 · 共 {len(text)} 字符 · 回看加 --full 展开 …"
            lines = rows[:4] + [label] + rows[-2:]
    print("\n".join("  │ " + s for s in lines), flush=True)


def command(arguments):
    try:
        return json.loads(arguments)["cmd"]
    except (KeyError, TypeError, ValueError):
        return None


REASONS = {
    "model_mismatch": "服务返回的模型不符",
    "response_format": "响应格式或私有字段检查失败",
    "token_limit": "输出达到上限，回复不完整",
    "incomplete": "服务未正常完成回复",
    "APITimeoutError": "等待模型超时",
    "MaxTurnsExceeded": "轮数用尽",
    "request_guard": "请求检查失败",
    "integrity": "数据指纹检查失败",
    "empty": "未获得有效答案",
}


class Screen:
    def __init__(self, *, replay=False, full=False, step=False):
        self.replay, self.full, self.step = replay, full, step
        self.started = self.stopped = self.ok = self.problem = False
        self.turn = self.number = 0
        self.calls = {}
        self.previous = []
        self.reply = None
        self.awaiting = False
        self.integrity = False

    def warn(self, *parts):
        self.problem = True
        say("  ! 核对异常 ·", *parts)

    def show(self, row):
        event, turn = row["event"], row["turn"]
        if not self.started and event != "start":
            raise ValueError("missing start")
        if self.stopped or (self.started and event == "start"):
            raise ValueError("invalid log boundary")
        if turn != self.turn + (event == "request"):
            raise ValueError("invalid turn")
        if self.step and (event in ("response", "command", "http_error", "rejected")
                          or (event == "request" and turn > 1)):
            input("  ↵ 回车继续 ")
        if event == "start":
            self.started = True
            self.db_hash = row["db_sha256"]
            self.model = row["model"]
            self.offline = row["mode"] == "offline"
            mode = {"live": "真实调用", "offline": "离线模拟"}[row["mode"]]
            say("LeRobot   /", "本地回看 ·" if self.replay else "现场 ·", mode, " / ", row["model"])
            say(f"单题 ≤ {row['turns']} 轮   每轮 ≤ {row['tokens']} 输出 tokens   超时 {row['timeout_s']} 秒")
        elif event == "isolation":
            say("只读沙箱检查通过")
        elif event == "request":
            self.request(row)
        elif event == "response":
            self.response(row)
        elif event == "tool_start":
            call = self.calls[row["id"]]
            say("  SDK 调用", call["label"], row["name"])
            if call["name"] != row["name"] or call["args"] != row["arguments"]:
                self.warn("调用参数与模型请求不同")
                block(row["arguments"])
            call["started"] = True
        elif event == "command":
            call = self.calls[row["id"]]
            if not call.get("started") or row["command"] != command(call["args"]):
                self.warn("实际执行命令与请求无法对应")
                block(row["command"])
            label = "成功" if row["exit"] == 0 and not row["limit"] else "失败"
            say(f"  实际结果 {call['label']} · {label} · 退出码 {row['exit']} · {row['elapsed_s']} 秒")
            if row["limit"]:
                say("  ! 沙箱输出不完整 ·", row["limit"])
            call["output"] = row["output"]
            block(row["output"], not self.full)
        elif event == "tool_result":
            call = self.calls[row["id"]]
            call["result"] = row["content"]
            if "output" not in call:
                say("  ! 未见沙箱执行记录，SDK 返回")
                if "Output:\n" in row["content"]:
                    self.warn("缺失对应命令事件")
                block(row["content"], not self.full)
            elif row["content"].partition("Output:\n")[2] != call["output"]:
                say("  SDK 工具消息与原输出有差异（可能截断或隐去路径）")
                block(row["content"], not self.full)
        elif event == "http_error":
            say("  ! 服务返回 HTTP", row["status"], "· 未取得有效模型响应")
        elif event == "rejected":
            say("  ! 响应模型不符，已拒绝 ·", row.get("model") or "未知")
        elif event == "integrity":
            self.integrity = row["sha256"] == self.db_hash
        elif event == "stop":
            self.stop(row)
        else:
            raise ValueError("unexpected event")

    def request(self, row):
        self.turn = row["turn"]
        if self.awaiting or row["model"] != self.model or self.turn > TURNS:
            self.warn("请求轮次或模型不符")
        messages = row["messages"]
        if self.turn == 1:
            say("")
            say("提问")
            block(next(m["content"] for m in messages if m["role"] == "user"))
        say("")
        say(f"── 第 {self.turn} / {TURNS} 轮   ·   SDK → {row['model']} ──")
        if self.turn > 1:
            start = len(self.previous)
            if messages[:start] != self.previous or messages[start:start+1] != [self.reply]:
                self.warn("请求历史与上一轮公开消息不一致")
            tools = messages[start+1:]
            found = set()
            for message in tools:
                key = message.get("tool_call_id")
                call = self.calls.get(key)
                if (message.get("role") != "tool" or key in found or not call
                        or "result" not in call or message["content"] != call["result"]):
                    self.warn("请求中的工具 ID 或内容不匹配", key)
                    block(message.get("content"), not self.full)
                    continue
                found.add(key)
                say("  回传", call["label"], "· 请求中的工具 ID 和内容与 SDK 返回值一致")
                if self.full:
                    block(message["content"])
            for key in self.calls.keys() - found:
                self.warn("未核实回传", self.calls[key]["label"])
        self.awaiting = True
        self.previous = messages
        self.reply = None
        if not self.replay:
            say("  等待模型响应…")

    def response(self, row):
        if not self.awaiting or self.model != row["model"]:
            raise ValueError("unexpected response")
        self.awaiting = False
        tokens = row["usage"].get("total_tokens", "未知")
        source = "模拟服务" if self.offline else "服务"
        say(f"  {source}已响应 · {row['model']} · {row['elapsed_s']} 秒 · 本轮 tokens {tokens}")
        self.calls = {}
        self.reply = msg = row["message"]
        calls = msg.get("tool_calls", [])
        if calls and msg.get("content"):
            say("  模型公开说明")
            block(msg["content"])
        for item in calls:
            key, fn = item["id"], item["function"]
            if key in self.calls:
                self.warn("重复工具 ID", key)
            self.number += 1
            label = f"#{self.number}"
            self.calls[key] = {"label": label, "args": fn["arguments"], "name": fn["name"]}
            say("")
            say("  模型请求", label, "·", fn["name"], "· ID", key)
            cmd = command(fn["arguments"])
            block(cmd if isinstance(cmd, str) else fn["arguments"])
            if self.full and isinstance(cmd, str):
                say("  完整参数")
                block(fn["arguments"])

    def stop(self, row):
        self.stopped = True
        if self.calls:
            say("  ! 上轮工具结果尚无有效服务响应，不能确认回传完成。"
                if self.awaiting else "  ! 未见携带本轮工具结果的下一次请求。")
        say("")
        if row["reason"] != "final":
            reason = row["reason"]
            say("中止 ·", REASONS.get(reason, "未完成交答"), "·", reason)
            if self.reply and not self.calls and self.reply.get("content"):
                say("收到的公开片段（未交答）")
                block(self.reply["content"])
            return
        if not self.integrity or self.calls or not self.reply or self.reply.get("content") != row["answer"]:
            self.warn("未能核实完整结束、模型原文及最终交答")
        self.ok = not self.problem
        say("── 最终答案" if self.ok else "── 记录中的答案（证据核对异常）", f"· 共 {row['elapsed']} 秒 ──")
        block(row["answer"])
