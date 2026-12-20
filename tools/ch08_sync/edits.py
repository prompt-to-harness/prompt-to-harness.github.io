"""第 8 课的三类编辑。口播、PPT 引导语按字段比较，镜头结构按小节比较。"""

import copy

from . import render
from .render import ensure


def leads(doc):
    return {s["id"] + "/lead": s["slide"] for s in render.stories(doc) if s["kind"] == "ppt"}


def fields(doc):
    return {
        **{k: (v, "text") for k, v in render.voice_map(doc).items()},
        **{k: (v, "lead") for k, v in leads(doc).items()},
    }


def read_field(doc, meta, ref, queries):
    targets = fields(doc)
    ensure(ref in targets, "未找到对应口播或 PPT 引导语")
    obj, key = targets[ref]
    old = render.voice_text(obj[key], queries) if key == "text" else obj[key]
    return dict(ref=ref, old=old, version=meta["tokens"][ref])


def text_ok(s):
    return (
        isinstance(s, str)
        and bool(s)
        and s.strip() == s
        and "\r" not in s
        and "\n\n" not in s
        and "\x00" not in s
        and len(s) <= 12000
    )


def validate_field(payload, cli):
    ensure(
        isinstance(payload, dict)
        and set(payload) == {"ref", "old", "new", "version"}
        and all(type(v) is str for v in payload.values()),
        "提交应含 ref、old、new 和 version",
    )
    ensure(text_ok(payload["new"]), "请填写一段非空文字")
    payload["new"].encode("utf-8")
    if payload["ref"].endswith("/lead"):
        ensure(cli and "\n" not in payload["new"], "引导语仅允许从命令行单行修改")


def shot_story(doc, sid):
    story = next((s for s in render.stories(doc) if s["id"] == sid and "shots" in s), None)
    ensure(story, "请选择已有微镜头的 8.2 终端分镜")
    return story


def read_shots(doc, meta, sid):
    return dict(story=sid, rev=meta["revision"], shots=shot_story(doc, sid)["shots"])


def change_shots(doc, payload):
    """不接受任意 JSON 补丁。只允许增删、移动整镜，已有镜头文字保持原样。"""
    ensure(isinstance(payload, dict) and set(payload) == {"story", "rev", "shots"}, "镜头请求格式错误")
    sid, shots = payload["story"], payload["shots"]
    ensure(isinstance(shots, list) and 1 <= len(shots) <= len(render.SYMBOLS), "镜头数超出可用范围")
    candidate = copy.deepcopy(doc)
    story = shot_story(candidate, sid)
    previous = render.keyed(story["shots"], sid)
    for sh in shots:
        ensure(
            isinstance(sh, dict) and set(sh) == {"id", "title", "cue", "focus", "frame", "paragraphs"},
            "镜头需要完整的标识、标题、定位、要点、画面说明和口播",
        )
        ensure(all(text_ok(sh[k]) for k in ("id", "title", "cue", "focus", "frame")), "镜头字段无效")
        ensure(
            sh["id"] not in previous or sh == previous[sh["id"]],
            "已有镜头只允许移动或移除，口播请单独保存",
        )
        ps = sh["paragraphs"]
        ensure(
            isinstance(ps, list)
            and ps
            and all(
                isinstance(p, dict)
                and set(p) == {"id", "text"}
                and text_ok(p["id"])
                and text_ok(p["text"])
                for p in ps
            ),
            "新镜头的口播格式错误",
        )
        render.keyed(ps, sh["id"])
    render.keyed(shots, sid)
    story["shots"] = copy.deepcopy(shots)
    return candidate


def allowed_outputs(doc, changed, structural=False):
    if structural:
        return {
            render.BOARDS[doc["section"]],
            "storyboard-scripts.json",
            render.OUTLINES[doc["section"]],
        }
    if changed in leads(doc):
        return {"lesson.js"}
    if next(s["kind"] == "ppt" for s in render.stories(doc) if s["id"] == changed.split("/")[0]):
        return {"script.json", "lesson.js"}
    return {render.BOARDS[doc["section"]], "storyboard-scripts.json"}
