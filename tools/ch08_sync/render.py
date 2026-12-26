"""第 8 课统一生成。每份节源只负责本节，整章组装时核对跨节引用。"""

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
CH = Path("courseware/ch08")
SECTIONS = ("8.1", "8.2", "8.3", "8.4", "8.5")
SOURCES = {s: f"section-{s}.json" for s in SECTIONS}
OUTLINES = {s: f"ch08-0{s[-1]}-narrative.md" for s in SECTIONS}
BOARDS = {s: "storyboard-" + s.replace(".", "-") + ".js" for s in ("8.1", "8.2", "8.3")}
SOURCE_PREFIX = """// 原问见 queries.json。网页地址只按分镜里的内容源编号登记，PPT、逐字稿与素材清单共用。
// previewLabel 标明当前只能预演。正式现场页交付后再移除，并核对分镜所需的记录。
const localLessonPreview = ["127.0.0.1", "localhost", "[::1]"].includes(window.location?.hostname)
  || window.location?.protocol === "file:";
// 登记表保持标准 JSON，本机课件服务按分镜编号读取同一份产品地址。
window.lessonSources = """
SOURCE_SUFFIX = """;
if (!localLessonPreview) {
  for (const source of Object.values(window.lessonSources)) {
    if (source.localOnly) source.url = null;
  }
}
"""
ARTIFACTS = (
    "lesson.js",
    "script.json",
    "storyboard-scripts.json",
    *BOARDS.values(),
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


def clean_md(text):
    text = text.strip()
    if text in ("—", "-", ""):
        return ""
    text = re.sub(r"\*\*([^*]+)\*\*", r"\1", text)
    return re.sub(r"`([^`]+)`", r"\1", text)


def table_row(cols):
    ensure(
        all("\n" not in item and "|" not in item for item in cols),
        "表格字段中有换行或竖线，无法写入 Markdown 表格",
    )
    return "| " + " | ".join(cols) + " |"


# PPT 用伪代码展示决策、执行与观察。接口格式和末轮检查留到源码演示。
LOOP_DEMO = """messages = [user_message(question)]
for _ in range(max_turns):
    reply = llm(messages, tools=[TOOL])
    messages.append(reply)
    if not reply.tool_calls:
        break
    for call in reply.tool_calls:
        result = run_tool(call)
        messages.append(tool_message(call, result))"""


def keyed(items, label):
    ensure(items, f"{label} 不能为空")
    ids = [i["id"] for i in items]
    ensure(
        len(set(ids)) == len(ids)
        and all(isinstance(x, str) and re.fullmatch(r"[a-zA-Z0-9_.-]+", x) for x in ids),
        f"{label} ID 重复或无效",
    )
    return {i["id"]: i for i in items}


def voice_text(text, queries):
    """引用完整原问，或只引用去掉句末问号的题干。"""

    def expand(match):
        kind, key = match.groups()
        ensure(key in queries, "口播原问未登记 " + key)
        raw = queries[key]["text"]
        return raw.rstrip("？?") if kind == "queryStem" else raw

    result = re.sub(r"\{\{(query|queryStem):([^{}]+)\}\}", expand, text)
    ensure("{{query" not in result, "口播原问引用格式有误")
    return result


def voice_source(text, queries):
    """编辑器展示实际文字。保留逐字引用，讲师主动改述的部分按普通口播保存。"""
    original = text
    ensure("{{query" not in text, "原问引用由整节编辑维护")
    for key, q in queries.items():
        raw = q["text"]
        # D36 等评测原问没有标点，口播末尾的问号留在引用外。
        text = text.replace(raw, "{{query:" + key + "}}")
        if raw.endswith(("？", "?")) and raw[:-1]:
            text = text.replace(raw[:-1] + "。", "{{queryStem:" + key + "}}。")
    ensure(voice_text(text, queries) == original, "原问引用还原不一致")
    return text


def lines_of(node, queries):
    out = [
        voice_text(p["text"], queries) for p in keyed(node["paragraphs"], node["id"] + " 口播").values()
    ]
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


def render_slide(doc, group, story, ch, queries):
    p = story["slide"]
    sid = story["id"]
    topic = group["label"]
    if doc["section"] in BOARDS:
        topic = topic.split(" · ", 1)[-1]
    scene = {
        "id": p["id"],
        "segment": doc["playerSection"],
        "topic": topic,
        "title": p["title"] if "title" in p else story["theme"],
        "lead": p["lead"],
    }
    ensure(scene["title"].strip() and isinstance(p["lead"], str), sid + " 缺少页标题或引导语")
    for k in ("layout", "view"):
        if k in p:
            scene[k] = p[k]
    scene["steps"] = [st["place"] for st in p["steps"]]
    scene["frames"] = []
    speech = []
    for st in p["steps"]:
        frame = dict(st["frame"])
        if "links" in frame:
            frame["links"] = [dict(link) for link in frame["links"]]
        if doc.get("cases"):
            ensure("promptKey" not in frame, sid + " 请从案例派生题号")
            frame = {
                ("promptKey" if k == "case" else k): (doc["cases"][v] if k == "case" else v)
                for k, v in frame.items()
            }
        ensure("case" not in frame, sid + " 未登记题目别名")
        if "promptKey" in frame:
            ensure(frame["promptKey"] in queries, sid + " 原问未登记")
        if "diagram" in frame:
            ensure((ch / frame["diagram"]).is_file(), sid + " 图示不存在")
        for link in [frame, *frame.get("links", [])]:
            if "linkLabel" in link:
                source = doc["sources"].get(link["source"])
                ensure(source and source["url"] and not source.get("localOnly"), sid + " 缺可公开的画面入口")
                link["href"] = linked_url(source, link)
        if "continueWith" in frame:
            # 转入代码演示时，进度条沿用下一段的名称，即使整段都在 PPT 外讲。
            target = frame.pop("continueWith")
            frame["topic"] = next(
                (g["label"].split(" · ", 1)[-1] for g in doc["groups"] if g["stories"][0]["id"] == target),
                None,
            )
            ensure(frame["topic"], sid + " 找不到下一段的首镜 " + target)
        scene["frames"].append(frame)
        ensure(
            st["action"].strip() and "\n" not in st["action"] and st["place"].strip(),
            sid + " 缺操作或定位",
        )
        speech.append("\n\n".join(["【操作提示｜" + st["action"] + "】", *lines_of(st, queries)]))
    for k in ("skipTo", "closing", "refs"):
        if k in p:
            scene[k] = p[k]
    scene["script"] = speech
    return scene


def linked_url(source, link):
    """同一个演示页按镜头定位，保留原文链接中的文本锚点。"""
    url = source["url"]
    if "anchor" in link:
        anchor = link["anchor"]
        ensure(url and re.fullmatch(r"[a-z0-9-]+", anchor), "无效的素材定位")
        return url.split("#", 1)[0] + "#" + anchor
    return url


def render_linked(story, queries, sources, used):
    sid = story["id"]
    links = story["links"]
    primary = links[0]["promptKey"]
    refs = []
    source_items = []
    for link in links:
        source = link["source"]
        ensure(source in sources, sid + " 画面素材未登记 " + source)
        used.add(source)
        prompt = link.get("promptKey", primary)
        ensure(prompt in queries, sid + " 原问未登记 " + prompt)
        label = link["label"].replace("{{promptKey}}", prompt)
        ensure(
            label.strip() and all(key == prompt for key in re.findall(r"\b[QD]\d+\b", label)),
            sid + " 原问与标注不同",
        )
        refs.append(f"`{source}`（{label}）")
        source_items.append({"id": source, "label": clean_md(label) or source})
    ensure(story["action"].strip(), sid + " 缺操作")
    return "<br>".join(refs), source_items, dict(
        promptKey=primary, action=story["action"], paragraphs=lines_of(story, queries)
    )


def render_section(section, doc, ch, queries):
    ensure(
        doc["schema"] == 1
        and doc["section"] == section
        and doc["playerSection"].startswith(section + " "),
        "节源格式或节号错误 " + section,
    )
    voice_map(doc)
    by_id = {s["id"]: s for s in stories(doc)}
    ensure(all(sid.startswith(section + "-") for sid in by_id), "分镜标识超出 " + section)
    drafts = doc.get("drafts", [])
    ensure(isinstance(drafts, list), "草稿须为列表")
    if drafts:
        ensure(
            isinstance(drafts, list) and all(isinstance(item, dict) and "id" in item for item in drafts),
            "草稿须有标识",
        )
        ensure(by_id.keys().isdisjoint(keyed(drafts, "草稿")), "草稿与已用分镜 ID 重复")
    cases = doc.get("cases", {})
    terms = doc.get("terminals", {})
    sources = doc.get("sources", {})
    ensure(all(q in queries for q in cases.values()), "原问未登记")
    ensure(all(re.fullmatch(r"8\.2-terminal-\d+", k) for k in terms), "终端标识超出 8.2")
    ensure(len(set(cases.values())) == len(cases), "不同实验题号意外重合")
    titles = {s["id"] + "/" + sh["id"]: sh["title"] for s in stories(doc) for sh in s.get("shots", [])}

    def expand(txt):
        def lookup(m):
            ensure(m[1] in titles, "镜头引用不存在 " + m[1])
            return titles[m[1]]

        return re.sub(r"\{\{title:([^{}]+)\}\}", lookup, txt)

    all_rows = []
    board_rows = []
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
            ensure("promptKey" not in story and "case" not in story, sid + " 请从画面或素材引用题号")
            if kind == "ppt":
                scene = render_slide(doc, g, story, ch, queries)
                slides.append(scene)
                for frame in scene["frames"]:
                    used.update(f["source"] for f in [frame, *frame.get("links", [])] if "source" in f)
                if section not in BOARDS:
                    ensure(sid == section + "-" + scene["id"], sid + " 与页面 ID 不匹配")
                    continue
            ensure(section in BOARDS, sid + " 未设置分镜表，请先保存在 drafts 中")
            ensure(re.fullmatch(rf"{re.escape(section)}-[1-9]\d*", sid), f"{section} 分镜 ID 无效：{sid}")
            points = expand(story["points"])
            status = story["status"]
            ensure(story["theme"].strip(), sid + " 缺标题")
            if kind == "ppt":
                code = story["pptCode"]
                ensure(code not in codes, sid + " PPT 编号重复")
                codes.add(code)
                src = f"`{code}`（`{scene['id']}`）"
                row_sources = [{"id": code, "label": scene["id"], "pptId": scene["id"]}]
                status = status.replace("{{steps}}", str(len(scene["steps"])))
            elif kind == "web" or (kind == "terminal" and "source" in story["links"][0]):
                # 带静态代码演示页的终端镜头也有可直接定位的 URL。
                src, row_sources, voices[sid] = render_linked(story, queries, sources, used)
            else:
                ensure(kind == "terminal", sid + " 无效画面类型")
                refs = []
                row_sources = []
                prompts = set()
                for link in story["links"]:
                    t = link["terminal"]
                    ensure(t in terms, sid + " 终端未登记")
                    used.add(t)
                    q = cases[terms[t]["case"]]
                    prompts.add(q)
                    refs.append(f"`{t}`（{link['label']}）")
                    row_sources.append({"id": t, "label": clean_md(link["label"]) or t})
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
                    stage = story.get("stage") or sid
                    for i, sh in enumerate(shots):
                        ensure("start" not in sh, sid + " 起点应由段落派生")
                        ensure(
                            all(sh[k].strip() for k in ["title", "cue", "focus", "frame"]),
                            sid + " 缺少镜头字段",
                        )
                        detail.append(
                            table_row(
                                [
                                    f"{stage}（{sid}）" if stage != sid else sid,
                                    SYMBOLS[i] + " " + sh["title"],
                                    sh["cue"],
                                    sh["focus"],
                                ]
                            )
                        )
                        voice["shots"].append(
                            {
                                "title": sh["title"],
                                "cue": clean_md(sh["cue"]),
                                "frame": sh["frame"],
                                "start": len(voice["paragraphs"]),
                            }
                        )
                        voice["paragraphs"].extend(lines_of(sh, queries))
                else:
                    voice["paragraphs"] = lines_of(story, queries)
                voices[sid] = voice

                def js_quote(txt):
                    return (
                        json.dumps(txt, ensure_ascii=False)[1:-1].replace(r"\"", '"').replace("'", "\\'")
                    )

                read_rows.append("    '" + sid + "': '" + js_quote(story["reading"]) + "',")
            prefix = "html" if kind == "web" else kind
            ensure(
                row_sources
                and len({item["id"] for item in row_sources}) == len(row_sources)
                and all(
                    re.fullmatch(rf"{re.escape(section)}-{prefix}-[1-9]\d*", item["id"])
                    for item in row_sources
                ),
                f"{section} 内容源编号与画面类型不匹配或重复：{sid}",
            )
            entry = {
                "id": sid,
                "segment": clean_md(g["label"]),
                "theme": clean_md(story["theme"]),
                "screenType": kind,
                "sources": row_sources,
                "points": clean_md(points),
                "supplement": clean_md(story["supplement"]),
                "status": clean_md(status),
            }
            if kind == "ppt":
                entry["pptId"] = scene["id"]
            board_rows.append(entry)
            all_rows.append(
                [
                    f"`{sid}`",
                    g["label"],
                    story["theme"],
                    "`PPT`" if kind == "ppt" else "`网页`" if kind == "web" else "`终端`",
                    src,
                    points,
                    story["supplement"],
                    status,
                ]
            )
    registered = {
        **sources,
        **{k: {n: v for n, v in term.items() if n != "case"} for k, term in terms.items()},
    }
    ensure(
        used == set(registered), section + " 素材登记与引用不一致 " + str(sorted(used ^ set(registered)))
    )
    for k, item in registered.items():
        ensure(item["title"].strip() and item["need"].strip(), k + " 缺少标题或素材说明")
        if k in sources:
            url = item["url"]
            ensure(
                url is None
                or (
                    isinstance(url, str)
                    and url.strip()
                    and re.match(r"^(?:https?://|[./a-zA-Z0-9_-]+/)", url)
                ),
                k + " 素材地址无效",
            )
    # 分节稿 docs/outline/ch08-0X-narrative.md 已与 ch08_sync 解耦，不再由节源生成或反向解析。
    rows = []
    if section in BOARDS:
        rows = board_rows
        ensure([r["id"] for r in rows] == [s["id"] for s in stories(doc)], "分镜顺序与节源不符")
        ensure([r["pptId"] for r in rows if "pptId" in r] == [p["id"] for p in slides], "PPT 顺序不同")
        for row in rows:
            if row["screenType"] != "ppt":
                v = voices[row["id"]]
                for source, link in zip(row["sources"], by_id[row["id"]]["links"]):
                    if "anchor" in link:
                        source["url"] = linked_url(registered[source["id"]], link)
                for k in ("promptKey", "action", "paragraphs", "shots"):
                    if k in v:
                        row[k] = v[k]
    return rows, slides, registered, voices, read_rows


def check_chapter(ppts, boards):
    all_pages = keyed(ppts, "整课页面")
    for p in ppts:
        ensure("skipTo" not in p or p["skipTo"] in all_pages, p["id"] + " 页跳转失效")
    terminals = [r for r in boards["8.2"] if r["screenType"] == "terminal"]
    ensure(terminals, "8.2 缺少终端实操分镜")
    ref = terminals[0]["promptKey"]
    prompts = [f.get("promptKey") for s in ppts if s.get("layout") == "agent-loop" for f in s["frames"]]
    ensure(set(prompts) == {ref}, "PPT 和终端题号不一致")
    opener = [f["promptKey"] for f in all_pages["p01"]["frames"] if "promptKey" in f]
    recap = [
        f["promptKey"] for s in ppts if s.get("view") == "recap" for f in s["frames"] if "promptKey" in f
    ]
    entry = [f.get("webStory") for f in all_pages["p01"]["frames"] if "webStory" in f]
    ensure(entry == ["8.1-2"], "开场网页分镜引用有误")
    product = [r["promptKey"] for r in boards["8.1"] if r["id"] in entry]
    ensure(len(opener) == 1 and recap == opener == product, "收尾与 8.1 开场原问不一致")


def reading_script(ch, read_rows):
    # 手绘图和交互归播放器。仅替换其中的停点说明与代码，保留全部手写部分。
    harness = read(ch / "harness-loop.js")
    a = harness.index("  const read = {")
    b = harness.index("  function experiment(", a)
    code = LOOP_DEMO
    ensure("`" not in code and "$" + "{" not in code, "源码需要转义")
    reading = (
        "  const read = {\n" + "\n".join(read_rows) + "\n  };\n  const loopCode = `" + code + "`;\n"
    )
    return harness[:a] + reading + harness[b:]


def project(docs, bundle=ROOT, *, queries=None):
    """从四份节源、原问和实跑证据生成整章候选，不写文件。"""
    ensure(set(docs) == set(SECTIONS), "全课需要五份节源")
    ch = bundle / CH
    if queries is None:
        queries = load(ch / "queries.json")
    ensure(
        isinstance(queries, dict)
        and queries
        and all(
            re.fullmatch(r"[A-Za-z0-9_.-]+", k)
            and isinstance(q, dict)
            and all(isinstance(q.get(f), str) and q[f].strip() for f in ("title", "text"))
            for k, q in queries.items()
        ),
        "原问标题或正文缺失",
    )
    for name in ("index.html", "speaker.html", "materials.html"):
        html = read(ch / name)
        for board in BOARDS.values():
            ensure(html.count('src="' + board + '"') == 1, f"{name} 分镜脚本缺失或重复")
    files, boards, sources, voices = {}, {}, {}, {}
    ppts, reading = [], []
    for section in SECTIONS:
        rows, slides, items, lines, blocks = render_section(
            section, docs[section], ch, queries
        )
        if section in BOARDS:
            boards[section] = rows
            files[BOARDS[section]] = (
                f"// 由 tools/ch08-edit.py 从 courseware/ch08/{SOURCES[section]} 自动生成，不要手改。\n"
                "window.ch08Storyboard = window.ch08Storyboard || {};\n"
                f'window.ch08Storyboard["{section}"] = ' + fmt(rows) + ";\n"
            )
        ensure(not sources.keys() & items.keys(), section + " 有跨节重复登记的素材")
        ppts.extend(slides)
        sources.update(items)
        voices.update(lines)
        reading.extend(blocks)
    check_chapter(ppts, boards)
    title = "第 8 课 · Agent 版检索助手"
    lesson = dict(title=title, chapter=title, section="8", scenes=ppts, queries=queries)
    return {
        **files,
        "lesson.js": "window.lesson = " + fmt(lesson) + ";\n",
        "script.json": fmt({p["id"]: p["script"] for p in ppts}) + "\n",
        "storyboard-scripts.json": fmt(voices) + "\n",
        "lesson-sources.js": SOURCE_PREFIX + fmt(sources) + SOURCE_SUFFIX,
        "harness-loop.js": reading_script(ch, reading),
    }
