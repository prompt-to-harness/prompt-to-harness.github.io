"""8.3.3 对照组 · 静默截断。按实测记录还原回填差异，只读核验，不请求模型。"""

import json
import sys
from pathlib import Path
from urllib.parse import urlsplit


def silent_truncation_control(m1_result):
    """只对本次被截断的明细做对照，保留 M1 选出的同一批行。"""
    if m1_result.get("unseen", 0) <= 0:
        raise ValueError("本实验需要一条明确发生截断的明细查询")
    return {"columns": m1_result["columns"], "rows": m1_result["rows"]}


def verify():
    from inspect_ai.log import read_eval_log

    chapter = Path(__file__).resolve().parents[2]
    sys.path.insert(0, str(chapter / "product"))
    import tools_m1
    from app import ensure_db
    from database import encode

    ensure_db()
    logs = chapter.parents[1] / "lab-runs/ch08/8.3.3-context"
    registry = json.loads((chapter / "bookmarks.json").read_text(encoding="utf-8"))
    requests = []
    for group, label in (("control", "对照组 · 静默截断"), ("m1", "实验组 · M1")):
        base = registry["sources"][f"inspect-list-{group}"]["baseUrl"]
        filename = urlsplit(base).fragment.split("/")[2]
        path = logs / "inspect" / filename
        if not path.is_file():
            path = chapter / "materials/inspect" / filename
        sample = read_eval_log(path, resolve_attachments="full").samples[0]
        models = [event for event in sample.events if event.event == "model"]
        request = models[3].call.request
        message = request["messages"][-1]
        tool = next(e for e in sample.events if e.event == "tool" and e.id == message["tool_call_id"])
        calls = [e for e in sample.events if e.event == "tool"]
        decision = calls[-1] if group == "m1" else models[3]
        for stop, event in (("count", calls[0]), ("rows", tool), ("input", models[3]), ("next", decision)):
            bookmark = registry["bookmarks"][f"log-list-{group}-{stop}"]
            tab = "&tab=Messages" if stop == "input" else ""
            assert bookmark["path"] == f"/event?event={event.uuid}{tab}", (label, stop)
        result = tools_m1.query(tool.arguments["sql"])
        assert (result["shown"], result["total"], result["unseen"]) == (80, 83, 3)
        feedback = silent_truncation_control(result) if group == "control" else result
        assert encode(feedback) == tool.result == message["content"]
        # 把两份公开请求的末条消息统一为 M1 返回，核对其余所有字段。
        requests.append({**request, "messages": [
            *request["messages"][:-1], {**message, "content": encode(result)}
        ]})
        print(label, len(message["content"].encode()), "字节", path.name)
    assert requests[0] == requests[1]
    print("第 4 轮公开请求仅相差 shown、total、unseen，两组各四个书签与原档一致。")


if __name__ == "__main__":
    verify()
