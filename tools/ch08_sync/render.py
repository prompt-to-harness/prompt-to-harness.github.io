"""由 8.2 节源构建课件。混合文件只取未迁移小节和播放器模板。"""

import json
import re
import runpy
from pathlib import Path

from . import evidence

ROOT = Path(__file__).resolve().parents[2]
SOURCE = "section-8.2.json"
CH = Path("courseware/ch08")
MD = Path("docs/outline/ch08-02-narrative.md")
BOARD = "storyboard-8-2.js"
ARTIFACTS = (
    "lesson.js",
    "script.json",
    "storyboard-scripts.json",
    BOARD,
    "lesson-sources.js",
    "harness-loop.js",
)
SYMBOLS = "①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳"
TOOL = "tools/sync-storyboard.py"
COLUMNS = "| 分镜 ID | 讲述段（目录） | 分镜主题（本条讲什么） | 画面类型 | 对应内容源 | 要点展开 | 补充说明（非出镜完整逻辑） | 状态与备注 |"
DETAIL = "| 停点 | 镜号与标题 | 画面与代码/终端定位 | 这一镜要看清什么 |"


def ensure(ok, message):
    if not ok:
        raise ValueError(message)


def unique(pairs):
    out = {}
    for k, v in pairs:
        ensure(k not in out, f"重复键 {k}")
        out[k] = v
    return out


def read(p):
    return p.read_text(encoding="utf-8")


def load(p):
    return json.loads(read(p), object_pairs_hook=unique)


def fmt(x):
    return json.dumps(x, indent=2, ensure_ascii=False)


def split_js(text, marker):
    before, sep, rest = text.partition(marker)
    ensure(sep, marker)
    data, n = json.JSONDecoder(object_pairs_hook=unique).raw_decode(rest)
    return before + sep, data, rest[n:]


def table_row(cols):
    ensure(
        all("\n" not in item and "|" not in item for item in cols),
        "表格字段中有换行或竖线，旧解析器无法无损处理",
    )
    return "| " + " | ".join(cols) + " |"


def loop(ch):
    txt = read(ch / "terminal-output/e5.txt")
    start = txt.index("history = [user]")
    return txt[start:].rstrip("\n")


def keyed(items, label):
    ensure(items, f"{label} 不能为空")
    ids = [i["id"] for i in items]
    ensure(
        len(set(ids)) == len(ids)
        and all(isinstance(x, str) and re.fullmatch(r"[a-zA-Z0-9_.-]+", x) for x in ids),
        f"{label} ID 重复或无效",
    )
    return {i["id"]: i for i in items}


def lines_of(node):
    out = [p["text"] for p in keyed(node["paragraphs"], node["id"] + " 口播").values()]
    ensure(all(s.strip() and "\n\n" not in s for s in out), f"{node['id']} 段落为空或含分段符")
    return out


def stories(doc):
    return [s for g in doc["groups"] for s in g["stories"]]


def units(s):
    if s["kind"] == "ppt":
        return s["slide"]["steps"]
    return s.get("shots", [s])


def voice_map(doc):
    result = {}
    keyed(stories(doc), "主分镜")
    for s in stories(doc):
        for block in keyed(units(s), s["id"]).values():
            for p in keyed(block["paragraphs"], block["id"]).values():
                result["/".join((s["id"], block["id"] if block is not s else "body", p["id"]))] = p
    return result


def chapter_shell(ch, doc):
    # 不从上次导入的快照回灌其他节。播放器既有顺序和未迁移的手写内容随工作区读取。
    lesson = split_js(read(ch / "lesson.js"), "window.lesson = ")[1]
    scripts = load(ch / "script.json")
    voices = load(ch / "storyboard-scripts.json")
    first, sources, last = split_js(read(ch / "lesson-sources.js"), "window.lessonSources = ")
    harness = read(ch / "harness-loop.js")
    a = harness.index("  const read = {")
    b = harness.index("  function experiment(", a)
    pages = {s["slide"]["id"] for s in stories(doc) if s["kind"] == "ppt"}
    ensure(
        pages == {p["id"] for p in lesson["scenes"] if p["segment"].startswith("8.2 ")},
        "8.2 PPT 页面清单与节源不同，请先核对结构",
    )
    ensure(set(scripts) == {p["id"] for p in lesson["scenes"]}, "PPT 口播清单与页面不符")
    shell = {
        "lesson": {k: v for k, v in lesson.items() if k not in ("scenes", "queries")},
        "before": [],
        "after": [],
        "otherScripts": {},
        "otherVoice": {},
        "sourcePrefix": first,
        "sourceSuffix": last,
        "sourcesBefore": {},
        "sourcesAfter": {},
        "readingTemplate": harness[:a] + "@@DATA@@" + harness[b:],
    }
    side = "before"
    for page in lesson["scenes"]:
        if page["id"] in pages:
            side = "after"
        else:
            shell[side].append(page)
            shell["otherScripts"][page["id"]] = scripts[page["id"]]
    shell["otherVoice"] = {k: v for k, v in voices.items() if not k.startswith("8.2-")}
    source_side = "sourcesBefore"
    for k, v in sources.items():
        if k.startswith("8.2-"):
            source_side = "sourcesAfter"
        else:
            shell[source_side][k] = v
    return shell


def project(doc, bundle=ROOT):
    """一次生成六个课件文件与分节稿候选。这里不写文件。"""
    ensure(doc["schema"] == 1 and doc["section"] == "8.2", "节源格式错误，仅支持 8.2")
    ch = bundle / CH
    shell = chapter_shell(ch, doc)
    legacy = runpy.run_path(str(ch / TOOL))
    queries = load(ch / "queries.json")
    cases = doc["cases"]
    terms = doc["terminals"]
    ensure(all(q in queries for q in cases.values()), "原问未登记")
    ensure(all(re.fullmatch(r"8\.2-terminal-\d+", k) for k in terms), "终端标识超出 8.2")
    ensure(len(set(cases.values())) == len(cases), "不同实验题号意外重合")
    for name in ("index.html", "speaker.html", "materials.html"):
        html = read(ch / name)
        ensure(html.count('src="' + BOARD + '"') == 1, f"{name} 分镜脚本缺失或重复")
    voice_map(doc)
    ensure(all(re.fullmatch(r"8\.2-\d+", s["id"]) for s in stories(doc)), "分镜标识超出 8.2")
    titles = {s["id"] + "/" + sh["id"]: sh["title"] for s in stories(doc) for sh in s.get("shots", [])}

    def expand(txt):
        def lookup(m):
            ensure(m[1] in titles, "镜头引用不存在 " + m[1])
            return titles[m[1]]

        return re.sub(r"\{\{title:([^{}]+)\}\}", lookup, txt)

    all_rows = []
    detail = []
    counts = {}
    voices = {}
    slides = []
    read_rows = []
    used = set()
    codes = set()
    for g in doc["groups"]:
        for story in g["stories"]:
            sid = story["id"]
            kind = story["kind"]
            ensure("promptKey" not in story and "case" not in story, sid + " 请从画面或终端引用题号")
            points = expand(story["points"])
            status = story["status"]
            ensure(story["theme"].strip(), sid + " 缺标题")
            if kind == "ppt":
                p = story["slide"]
                code = story["pptCode"]
                ensure(code not in codes, sid + " PPT 编号重复")
                codes.add(code)
                src = f"`{code}`（`{p['id']}`）"
                status = status.replace("{{steps}}", str(len(p["steps"])))
                scene = {
                    "id": p["id"],
                    "segment": doc["playerSection"],
                    "topic": g["label"].split(" · ", 1)[1],
                    "title": p.get("title", story["theme"]),
                    "lead": p["lead"],
                    "layout": p["layout"],
                }
                if "view" in p:
                    scene["view"] = p["view"]
                scene["steps"] = [st["place"] for st in p["steps"]]
                scene["frames"] = []
                speech = []
                for st in p["steps"]:
                    frame = dict(st["frame"])
                    ensure("promptKey" not in frame, sid + " 请从案例派生题号")
                    if "case" in frame:
                        frame = {
                            ("promptKey" if k == "case" else k): (cases[v] if k == "case" else v)
                            for k, v in frame.items()
                        }
                    if "diagram" in frame:
                        ensure((ch / frame["diagram"]).is_file(), sid + " 图示不存在")
                    scene["frames"].append(frame)
                    ensure(
                        st["action"].strip() and "\n" not in st["action"] and st["place"].strip(),
                        sid + " 缺操作或定位",
                    )
                    speech.append("\n\n".join(["【操作提示｜" + st["action"] + "】", *lines_of(st)]))
                scene["closing"] = p["closing"]
                if "refs" in p:
                    scene["refs"] = p["refs"]
                scene["script"] = speech
                slides.append(scene)
            else:
                ensure(kind == "terminal", f"{sid} 不在本次样本范围")
                refs = []
                prompts = set()
                for link in story["links"]:
                    t = link["terminal"]
                    k = link["backup"]
                    ensure(t in terms, sid + " 终端未登记")
                    used.add(t)
                    ensure(
                        re.fullmatch("[a-z0-9-]+", k) and (ch / f"terminal-output/{k}.txt").is_file(),
                        sid + " 备份不存在",
                    )
                    q = cases[terms[t]["case"]]
                    prompts.add(q)
                    if k == "e2" or k.startswith("q3-"):
                        ensure(
                            queries[q]["text"] in read(ch / f"terminal-output/{k}.txt"),
                            f"{sid} 所选 {q} 与 {k} 证据原问不符",
                        )
                    refs.append(
                        f"`{t}`（{link['label']}） [{link['caption']}](../../courseware/ch08/terminal-output/{k}.txt)"
                    )
                ensure(len(prompts) == 1, sid + " 两个终端的原问不一致")
                src = "<br>".join(refs)
                ensure(story["reading"].strip() and story["action"].strip(), sid + " 缺少阅读说明或操作")
                voice = {"promptKey": prompts.pop(), "action": story["action"]}
                if "shots" in story:
                    ensure("paragraphs" not in story, sid + " 出现两份口播")
                    shots = story["shots"]
                    ensure(len(shots) <= len(SYMBOLS), sid + " 镜头数量超出圈号范围")
                    numbers = {shot["id"]: SYMBOLS[i] for i, shot in enumerate(shots)}
                    ensure(
                        not re.search("镜 *[" + SYMBOLS + "]", story["action"]),
                        sid + " 请用稳定镜头标识引用圈号",
                    )

                    def number(m):
                        ensure(m[1] in numbers, sid + " 操作提示引用的镜头已删除 " + m[1])
                        return numbers[m[1]]

                    voice["action"] = re.sub(r"\{\{shot:([^{}]+)\}\}", number, story["action"])
                    ensure("{{" not in voice["action"], sid + " 不能识别的镜头引用")
                    points = points.replace("{{count}}", str(len(shots)))
                    counts[sid] = len(shots)
                    voice["shots"] = []
                    voice["paragraphs"] = []
                    stage = story["links"][0]["backup"].upper()
                    for i, sh in enumerate(shots):
                        ensure("start" not in sh, sid + " 起点应由段落派生")
                        ensure(
                            all(sh[k].strip() for k in ["title", "cue", "focus", "frame"]),
                            sid + " 缺少镜头字段",
                        )
                        for step in re.findall(r"\{\{e([234]):", sh["frame"]):
                            ensure(int(step) <= int(stage[1:]), sid + " 提前引用尚未发生的备份事件")
                        detail.append(
                            table_row(
                                [
                                    f"{stage}（{sid}）",
                                    SYMBOLS[i] + " " + sh["title"],
                                    sh["cue"],
                                    sh["focus"],
                                ]
                            )
                        )
                        voice["shots"].append(
                            {
                                "title": sh["title"],
                                "cue": legacy["clean_md"](sh["cue"]),
                                "frame": evidence.render(sh["frame"], ch),
                                "start": len(voice["paragraphs"]),
                            }
                        )
                        voice["paragraphs"].extend(lines_of(sh))
                else:
                    voice["paragraphs"] = lines_of(story)
                voices[sid] = voice

                def js_quote(txt):
                    return (
                        json.dumps(txt, ensure_ascii=False)[1:-1].replace(r"\"", '"').replace("'", "\\'")
                    )

                read_rows.append("    '" + sid + "': '" + js_quote(story["reading"]) + "',")
            all_rows.append(
                table_row(
                    [
                        f"`{sid}`",
                        g["label"],
                        story["theme"],
                        "`PPT`" if kind == "ppt" else "`终端`",
                        src,
                        points,
                        story["supplement"],
                        status,
                    ]
                )
            )
    ensure(used == set(terms), "有终端未被使用")
    overview = "\n".join([COLUMNS, table_row(["---"] * 8), *all_rows])
    detail = "\n".join([DETAIL, table_row(["---"] * 4), *detail])
    text = expand("\n".join(doc["teachingMarkdown"])) + "\n"
    for marker, val in {
        "overview": overview,
        "detail": detail,
        "counts": "、".join(map(str, counts.values())),
        "total": str(sum(counts.values())),
        **{"count:" + k: str(v) for k, v in counts.items()},
    }.items():
        text = text.replace("{{" + marker + "}}", val)
    ensure(
        "{{" not in text and len(text.splitlines()) <= 300 and text.count(DETAIL) == 1,
        "分节预览缺项、超长或有未解析字段",
    )
    # 复用旧表格解析和证据校验，分节稿也由同一次构建产生。
    rows = legacy["parse_table"](text, "8.2")
    ensure(len(rows) == len(all_rows), "分镜行数变化")
    ensure(all(row["id"] == s["id"] for row, s in zip(rows, stories(doc))), "分镜顺序与节源不符")
    legacy["verify_backups"](rows, queries)
    for row in rows:
        if row["screenType"] == "terminal":
            v = voices[row["id"]]
            for k in ("promptKey", "action", "paragraphs", "shots"):
                if k in v:
                    row[k] = v[k]
    ensure([r["pptId"] for r in rows if "pptId" in r] == [p["id"] for p in slides], "PPT 顺序不同")
    ppts = [*shell["before"], *slides, *shell["after"]]
    all_pages = keyed(ppts, "整课页面")
    for p in ppts:
        ensure("skipTo" not in p or p["skipTo"] in all_pages, p["id"] + " 页跳转失效")
    linked = {
        r["sources"][0]["backup"]["url"]: r["promptKey"] for r in rows if r["screenType"] == "terminal"
    }
    ref = linked["terminal-output/e2.txt"]
    ensure(
        all(linked["terminal-output/e" + str(i) + ".txt"] == ref for i in (3, 4, 5)), "E2–E5 题号不一致"
    )
    prompts = [f.get("promptKey") for s in slides if s["layout"] == "agent-loop" for f in s["frames"]]
    ensure(set(prompts) == {ref}, "PPT 和终端题号不一致")
    opener = [
        f["promptKey"]
        for s in shell["before"]
        if s["id"] == "p01"
        for f in s["frames"]
        if "promptKey" in f
    ]
    recap = [
        f["promptKey"]
        for s in slides
        if s.get("view") == "recap"
        for f in s["frames"]
        if "promptKey" in f
    ]
    ensure(len(opener) == 1 and recap == opener, "收尾与 8.1 开场原问不一致")
    script = {s["id"]: s["script"] for s in ppts}
    ensure(all(script[k] == v for k, v in shell["otherScripts"].items()), "其他节的旧口播和页面不一致")
    header = f"// 由 tools/ch08-edit.py 从 courseware/ch08/{SOURCE} 自动生成，不要手改。\n"
    board = (
        header
        + 'window.ch08Storyboard = window.ch08Storyboard || {};\nwindow.ch08Storyboard["8.2"] = '
        + fmt(rows)
        + ";\n"
    )
    registered = {k: {n: val for n, val in term.items() if n != "case"} for k, term in terms.items()}
    sources = {**shell["sourcesBefore"], **registered, **shell["sourcesAfter"]}
    code = loop(ch)
    ensure("`" not in code and "$" + "{" not in code, "源码需要转义")
    reading = (
        "  const read = {\n" + "\n".join(read_rows) + "\n  };\n  const loopCode = `" + code + "`;\n"
    )
    return {
        "lesson.js": "window.lesson = "
        + fmt({**shell["lesson"], "scenes": ppts, "queries": queries})
        + ";\n",
        "script.json": fmt(script) + "\n",
        "storyboard-scripts.json": fmt({**shell["otherVoice"], **voices}) + "\n",
        BOARD: board,
        "lesson-sources.js": shell["sourcePrefix"] + fmt(sources) + shell["sourceSuffix"],
        "harness-loop.js": shell["readingTemplate"].replace("@@DATA@@", reading),
        "outline-preview.md": text,
    }
