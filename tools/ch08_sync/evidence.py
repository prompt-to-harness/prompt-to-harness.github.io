"""从现有终端备份解析 8.2 画面定位。"""

import json
import re
from pathlib import Path


def _locations(folder: Path, step: str) -> dict[str, str]:
    path = folder / "terminal-output" / (step + ".txt")
    lines = path.read_text(encoding="utf-8").splitlines()

    def find(prefix: str, *, exact: bool = False) -> int:
        matches = [
            i
            for i, line in enumerate(lines, 1)
            if (line.strip() == prefix if exact else line.strip().startswith(prefix))
        ]
        if len(matches) != 1:
            raise ValueError(f"{path.name} 的定位标记 {prefix!r} 应出现一次，实际 {len(matches)} 次")
        return matches[0]

    def event(name: str, *, summary: bool = False) -> tuple[int, int]:
        tag = step.upper() + (" · 第 1 轮" if summary else "")
        marker = f"[{tag}] {name}"
        start = find(marker, exact=True)
        # 回复附带模型和 finish_reason，事件 JSON 从下一行开始。
        offset = start
        while offset < len(lines) and (not lines[offset].strip() or lines[offset].startswith("模型 ")):
            offset += 1
        data = "\n".join(lines[offset:]).lstrip()
        try:
            obj, end = json.JSONDecoder().raw_decode(data)
        except ValueError as exc:
            raise ValueError(f"{path.name} 的 {marker} 事件缺少完整 JSON") from exc
        if not isinstance(obj, dict) or obj.get("event", name) != name:
            raise ValueError(f"{path.name} 的 {marker} 事件与内容不符")
        return start, offset + data[:end].count("\n") + 1

    def closing(start: int, last: int, symbol: str) -> int:
        for i in range(start, last):
            if lines[i].rstrip() == symbol:
                return i + 1
        raise ValueError(f"{path.name} 第 {start} 行之后缺少结束标记 {symbol!r}")

    def span(start: int, end: int, note: str = "") -> str:
        if not 1 <= start <= end <= len(lines):
            raise ValueError(f"{path.name} 的定位范围无效 {start}–{end}")
        return f"{step.upper()} {note}第 {start}–{end} 行"

    if step == "e2":
        request, end = event("model_input")
        output, _ = event("model_output")
        question = find("输入原问，")
        event("start", summary=True)
        return {
            "function": span(find("E2 · agent.py 中的查询函数"), find("return [dict(row)"), "原文"),
            "coffee": span(find("输入 coffee 示例"), find("回车查看 TOOL，")),
            "tool": span(find("E2 · agent.py 中的工具定义"), closing(find("TOOL = {"), question, "}")),
            "question": span(question, end),
            "input": span(request, end),
            "input_start": str(request),
            "output": span(output, find("回车进入 E3（")),
        }
    if step == "e3":
        output, end = event("tool_output")
        rows = find('"rows": [')
        if not output < rows < end:
            raise ValueError(f"{path.name} 的 rows 不在 tool_output 内")
        return {
            "validation": span(find('if call["type"]'), find('raise Stop("invalid_keyword")')),
            "query": span(find('show("tool_input"'), find('show("tool_output"')),
            "input": span(*event("tool_input")),
            "output": span(output, find("回车进入 E4（")),
            "rows": span(rows, closing(rows, end, "    }")),
        }
    output, _ = event("model_output")
    event("manual_end", summary=True)
    _, end = event("end", summary=True)
    return {
        "followup": span(find("E4 · agent.py 中的回传"), find("followup = ask(")),
        "input": span(*event("model_input")),
        "output": span(output, end),
    }


_START = re.compile(r"(?<=请求体从第 )\d+(?= 行起)")
_TOKEN = re.compile(r"\{\{(e[234]):(\w+)\}\}")


def render(frame: str, folder: Path) -> str:
    """按现有备份动态展开标记，不修改源文件和终端记录。"""

    def replace(match: re.Match) -> str:
        try:
            return _locations(folder, match[1])[match[2]]
        except KeyError as exc:
            raise ValueError(f"未登记的备份定位 {match[0]}") from exc

    if re.search(r"E\d+\s*(?:原文)?\s*第?\s*\d+\s*(?:[-–—~～至到]\s*\d+)?\s*行", frame) or _START.search(
        frame
    ):
        raise ValueError("请用备份定位标记替代手写行号")
    result = _TOKEN.sub(replace, frame)
    if "{{" in result or "}}" in result:
        raise ValueError("备份定位标记无效或不完整")
    return result
