#!/usr/bin/env python3
"""用 Chromium 在临时副本验证逐字稿与 CLI 协同编辑。运行 uv run tools/ch08_sync/verify_browser.py。"""

import json
import re
import shutil
import subprocess
import sys
import tempfile
import time
from contextlib import contextmanager
from pathlib import Path
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[2]
PYTHON = [sys.executable, "-B"]
CLI = [*PYTHON, "tools/ch08-edit.py"]


def check(ok, message):
    if not ok:
        raise AssertionError(message)


def copy_inputs(dest):
    for folder in ("courseware/ch08", "courseware/shared"):
        shutil.copytree(
            ROOT / folder, dest / folder, ignore=shutil.ignore_patterns("__pycache__", "*.pyc")
        )
    for pattern in (
        "tools/ch08_sync/*.py",
        "tools/ch08-edit.py",
        "tools/serve-courseware.py",
        "tools/course_install_demo.py",
        "tools/script_comments.py",
        "courseware/tools/rebuild-lesson.py",
        "docs/outline/ch08-0[1-5]-narrative.md",
    ):
        for path in ROOT.glob(pattern):
            target = dest / path.relative_to(ROOT)
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(path, target)


@contextmanager
def server(dest):
    # HTTP 访问日志单独写入临时文件，避免大量静态请求填满管道。
    with (
        tempfile.TemporaryFile(dir=dest, mode="w+") as log,
        subprocess.Popen(
            [*PYTHON, "tools/serve-courseware.py", "--port", "0"],
            cwd=dest,
            text=True,
            stdout=subprocess.PIPE,
            stderr=log,
        ) as child,
    ):
        try:
            first = child.stdout.readline()
            match = re.search(r"http://127\.0\.0\.1:[1-9]\d*", first)
            if not match:
                log.seek(0)
                raise RuntimeError(f"课件服务启动失败 {first} {log.read()[-500:]}")
            yield match[0]
        finally:
            child.terminate()
            try:
                child.wait(timeout=4)
            except subprocess.TimeoutExpired:
                child.kill()


def cli(dest, *args, data=None, code=0):
    result = subprocess.run(
        [*CLI, *args],
        cwd=dest,
        text=True,
        capture_output=True,
        timeout=30,
        input=json.dumps(data, ensure_ascii=False) if data else "",
    )
    check(
        result.returncode == code,
        f"{args} 退出码 {result.returncode} {(result.stderr or result.stdout)[-500:]}",
    )
    if args[0] in ("read", "read-shots") or code == 3:
        return json.loads(result.stdout)


def fields(doc):
    # 从节源独立定位口播，逐次检查其余字段与编辑前完全一致。
    for group in doc["groups"]:
        for story in group["stories"]:
            blocks = story["slide"]["steps"] if "slide" in story else story.get("shots", [story])
            if "slide" in story:
                yield story["id"] + "/lead", (story["slide"], "lead")
            for block in blocks:
                unit = block["id"] if block is not story else "body"
                for p in block["paragraphs"]:
                    yield "/".join((story["id"], unit, p["id"])), (p, "text")


def write(node, text):
    node.fill(text)
    node.press("Enter")


def saved(node, text):
    expect(node).to_have_attribute("data-state", "saved")
    expect(node).to_have_text(text)


def check_order(speaker, materials, shots, revision, shown):
    expect(speaker.locator('p.narration[data-source-ref^="8.2-4/"]').first).to_have_attribute(
        "contenteditable", "plaintext-only"
    )
    check(speaker.evaluate("window.ch08Edit.revision") == revision, "段落映射与整章版本不符")
    for page in (speaker, materials):
        for name in ("lesson.js", "storyboard-8-1.js", "storyboard-8-2.js", "storyboard-8-3.js"):
            expect(page.locator(f'script[src^="{name}"]')).to_have_attribute(
                "src", f"{name}?rev={revision}"
            )
    segments = speaker.locator('article [id="8.2-4"] .segment')
    expect(segments).to_have_count(len(shots))
    expect(materials.locator(".shot")).to_have_count(len(shots))
    for i, shot in enumerate(shots):
        segment, card = segments.nth(i), materials.locator(f"#shot-{i + 1}")
        expect(segment.locator(".object-cue-shot")).to_contain_text(shot["title"])
        expect(card.locator("h2")).to_contain_text(shot["title"])
        voices = [shown(p["text"]) for p in shot["paragraphs"]]
        expect(segment.locator(".narration")).to_have_text(voices)
        expect(card.locator(".instruction:last-child p")).to_have_text(voices)
        ids = segment.locator(".narration").evaluate_all("nodes => nodes.map(n => n.dataset.sourceRef)")
        check(
            ids == [f"8.2-4/{shot['id']}/{p['id']}" for p in shot["paragraphs"]],
            "调序后段落标识错位",
        )


def exercise(dest, url, ctx):
    ch = dest / "courseware/ch08"
    sources = {f"8.{n}": ch / f"section-8.{n}.json" for n in range(1, 6)}
    previous = {section: p.read_bytes() for section, p in sources.items()}
    expected = {section: json.loads(data) for section, data in previous.items()}
    refs = {ref: item for doc in expected.values() for ref, item in fields(doc)}
    rows = {s["id"]: s for doc in expected.values() for g in doc["groups"] for s in g["stories"]}
    page_data = rows["8.2-2"]["slide"]
    shots = rows["8.2-4"]["shots"]
    first_ref, second_ref = (f"8.2-4/{s['id']}/{s['paragraphs'][0]['id']}" for s in shots[:2])
    step = page_data["steps"][0]
    speech_ref = f"8.2-2/{step['id']}/{step['paragraphs'][0]['id']}"
    outlines = {p: p.read_bytes() for p in (dest / "docs/outline").glob("*.md")}
    check(len(outlines) == 5, "缺少第 8 课分节稿")
    errors, held = [], []
    hold = False

    queries = json.loads((ch / "queries.json").read_text())

    def shown(text):
        for key, query in queries.items():
            text = text.replace("{{query:" + key + "}}", query["text"]).replace(
                "{{queryStem:" + key + "}}", query["text"].rstrip("？?")
            )
        return text

    def line(page, ref=first_ref):
        return page.locator(f'p.narration[data-source-ref="{ref}"]')

    def verify(*changes, reordered=False):
        touched = {"8.2"} if reordered else set()
        for ref, text in changes:
            owner, key = refs[ref]
            owner[key] = text
            touched.add(ref.split("-")[0])
        for section, path in sources.items():
            raw = path.read_bytes()
            check(json.loads(raw) == expected[section], f"{section} 丢失更新或修改了无关字段")
            check(section in touched or raw == previous[section], f"意外改写了 {section} 的节源")
            previous[section] = raw
        check(all(p.read_bytes() == old for p, old in outlines.items()), "编辑意外改写了分节稿")

    def verify_speaker(page, editable=True):
        # 每次按源中现有顺序推导标识，重排后不能复用旧位置。
        voices = [
            [ref, shown(obj[key])]
            for doc in expected.values()
            for ref, (obj, key) in fields(doc)
            if key == "text"
        ]
        nodes = page.locator("article p.narration")
        if editable:
            expect(line(page)).to_have_attribute("contenteditable", "plaintext-only")
            actual = nodes.evaluate_all(
                "nodes => nodes.map(p => [p.isContentEditable && p.dataset.version && p.dataset.sourceRef, p.textContent])"
            )
            check(actual == voices, "逐字稿与五节的标识、顺序、可编辑状态或口播不一致")
        else:
            check(nodes.all_text_contents() == [text for _, text in voices], "只读逐字稿缺失或错序")
            check(
                not nodes.evaluate_all("nodes => nodes.some(p => p.isContentEditable)"),
                "意外开放编辑",
            )

    def read(ref):
        data = cli(dest, "read", ref)
        owner, key = refs[ref]
        check(
            data["ref"] == ref and data["old"] == shown(owner[key]) and data["version"],
            "CLI 原文或版本不符",
        )
        return data

    def change(ref, text):
        cli(dest, "save", data={**read(ref), "new": text})
        verify((ref, text))

    def route_request(route):
        request = route.request
        target = urlsplit(request.url)
        if request.url.startswith(dest.resolve().as_uri() + "/"):
            return route.continue_()
        if target.netloc != urlsplit(url).netloc or (
            request.method == "POST" and target.path != "/__script/edit"
        ):
            errors.append("阻止了编辑服务之外的请求 " + target.path)
            return route.abort()
        if hold and request.method == "POST":
            held.append(route)
        else:
            route.continue_()

    ctx.route("**/*", route_request)
    ctx.on("page", lambda page: page.on("pageerror", lambda exc: errors.append(str(exc))))
    ctx.set_default_timeout(7000)
    base = url + "/courseware/ch08/"
    static = ctx.new_page()
    static.goto((ch / "speaker.html").resolve().as_uri())
    verify_speaker(static, editable=False)
    static.close()

    # 映射缺失时保留整页阅读，绝不能退回旧的坐标写入。
    missing = ctx.new_page()
    missing.route(url + "/__ch08/bindings*", lambda route: route.fulfill(status=404, body=""))
    missing.goto(base + "speaker.html")
    expect(missing.locator("aside .warning")).to_contain_text("只读")
    verify_speaker(missing, editable=False)
    missing.close()

    a, b = ctx.new_page(), ctx.new_page()
    for page in (a, b):
        page.goto(base + "speaker.html#8.2-4")
        verify_speaker(page)

    # 网页先保存，过期命令必须返回当前值和版本。
    old = read(first_ref)
    web = "先看只读查询函数。"
    write(line(a), web)
    saved(line(a), web)
    verify((first_ref, web))
    rejected = cli(dest, "save", data={**old, "new": "过期命令不能覆盖网页。"}, code=3)
    check(
        rejected["current"] == web
        and rejected["version"] == read(first_ref)["version"] != old["version"],
        "CLI 未返回最新版本",
    )
    verify()

    # CLI 先保存。取消对照后刷新，草稿保留。第二次整理期间又有更新，仍需对照。
    b.reload()
    expect(line(b)).to_have_attribute("contenteditable", "plaintext-only")
    current, draft = "查看函数签名。", "网页中尚未提交的说明。"
    change(first_ref, current)
    write(line(b), draft)
    dialog = b.locator("dialog.script-conflict[open]")
    expect(dialog.locator("pre")).to_have_text(current)
    dialog.get_by_role("button", name="保留草稿，稍后处理").click()
    expect(line(b)).to_have_attribute("data-state", "error")
    b.reload()
    expect(line(b)).to_have_attribute("data-state", "error")
    expect(line(b)).to_have_text(draft)
    line(b).press("Enter")
    expect(dialog.locator("textarea")).to_have_value(draft)
    newer = "按新版本核对查询参数。"
    change(first_ref, newer)
    submit = dialog.get_by_role("button", name="保存整理后的这一段")
    submit.click()
    expect(dialog.locator("pre")).to_have_text(newer)
    verify()
    merged = "合并说明后，先看查询函数的参数。"
    dialog.locator("textarea").fill(merged)
    submit.click()
    saved(line(b), merged)
    verify((first_ref, merged))
    b.reload()
    expect(line(b)).to_have_attribute("contenteditable", "plaintext-only")
    for action, value in [("撤销已保存修改", newer), ("重做", merged)]:
        b.locator(".script-history").get_by_role("button", name=action, exact=True).click()
        saved(line(b), value)
        verify((first_ref, value))

    # CLI 改动后又改回相同文字，旧页面不能只凭原文相等通过检查。
    change(first_ref, "暂时使用另一稿。")
    change(first_ref, merged)
    write(line(b), "过期页面。")
    expect(dialog.locator("pre")).to_have_text(merged)
    verify()
    dialog.get_by_role("button", name="保留草稿，稍后处理").click()
    expect(line(b)).to_have_attribute("data-state", "error")
    b.reload()
    expect(line(b)).to_have_attribute("data-state", "error")
    line(b).press("Escape")
    expect(line(b)).to_have_text(merged)
    verify()

    @contextmanager
    def pause_edits(*changes):
        nonlocal hold
        hold = True
        try:
            for ref, value in changes:
                write(line(b, ref), value)
            deadline = time.monotonic() + 4
            while len(held) < len(changes) and time.monotonic() < deadline:
                b.wait_for_timeout(20)
            check(
                {r.request.post_data_json["ref"] for r in held} == {ref for ref, _ in changes},
                "未拦到目标网页保存请求",
            )
            yield
        finally:
            hold = False
            while held:
                held.pop().continue_()
        for ref, value in changes:
            saved(line(b, ref), value)

    # 在同一个页面连续修改两段，让第二个提交先到服务端。
    edits = [(first_ref, "先读查询函数。"), (second_ref, "接着手动查询。")]
    with pause_edits(*edits):
        verify()
    verify(*edits)

    # 从同一快照出发，暂停实际的网页请求，与独立 CLI 进程一起放行。
    def race(cli_ref, cli_value, *browser_edits):
        payload = {**read(cli_ref), "new": cli_value}
        with pause_edits(*browser_edits):
            with subprocess.Popen(
                [*CLI, "save"],
                cwd=dest,
                text=True,
                stdin=subprocess.PIPE,
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
            ) as proc:
                try:
                    b.wait_for_timeout(100)
                    proc.stdin.write(json.dumps(payload, ensure_ascii=False) + "\n")
                    proc.stdin.close()
                    proc.stdin = None
                    while held:
                        held.pop().continue_()
                    out, err = proc.communicate(timeout=20)
                    check(proc.returncode == 0, f"并发保存失败 {(err or out)[-500:]}")
                finally:
                    if proc.poll() is None:
                        proc.kill()
        verify(*browser_edits, (cli_ref, cli_value))

    first, second = "先看函数如何查库。", "传入 coffee，观察两条结果。"
    voice, lead = "这次从 FineART 的帧率开始。", "一次提问可以触发多次模型调用"
    race(second_ref, second, (first_ref, first))
    race("8.2-2/lead", lead, (speech_ref, voice))

    # 8.1 网页、8.3/8.4 PPT 与 CLI 的 8.2 口播从同一版本提交。四节的共享文件均要保留更新。
    def paragraph(prefix):
        return next(ref for ref, (_, key) in refs.items() if key == "text" and ref.startswith(prefix))

    intro, web_ref, design, validation = map(paragraph, ("8.1-1/", "8.1-2/", "8.3-", "8.4-"))
    web_text = "把同一题交给两个助手。"
    race(
        second_ref,
        second + "比较帧率。",
        (web_ref, web_text),
        (design, "先划分模型和程序各自能做的决定。"),
        (validation, "先分开看答案得分和决策依据。"),
    )
    # 旧标签仍可编辑另一节中未变过的段落。
    intro_text = "上节课我们用 Workflow 做检索。"
    write(line(a, intro), intro_text)
    saved(line(a, intro), intro_text)
    verify((intro, intro_text))
    for page in (a, b):
        page.reload()
        verify_speaker(page)
    a.goto(base + "materials.html?story=8.1-2")
    expect(a.locator("main details:last-child p").first).to_have_text(web_text)
    a.goto(base + "materials.html?story=8.2-4")
    for i, value in enumerate((first, second + "比较帧率。"), 1):
        expect(a.locator(f"#shot-{i} .instruction:last-child p").first).to_have_text(value)
    slides = [s["slide"] for s in rows.values() if "slide" in s]
    # 逐字稿保留原始段落。8.3 的演示页按四段核对，P10 回填实验暂留一帧。
    plan = b.evaluate("""narrationData.ppt.pages.map(s => ({
        id:s.id, title:s.title, steps:s.cues.map(c => c.id), layout:s.layout, view:s.view,
    }))""")
    v0 = [page for page in plan if page.get("view") == "v0"]
    expected_v0 = [
        ("p11", 1), ("p11a", 1), ("p11c", 1),
        ("p11options", 1), ("p11general", 2), ("p11specific", 2), ("p11community", 2), ("p11d", 1),
        ("p11loop", 2), ("p11e", 1), ("p11scope", 1),
        ("p12", 1), ("p12a", 2), ("p12b", 2), ("p13", 1),
    ]
    actual_v0 = [(page["id"], len(page["steps"])) for page in v0]
    check(actual_v0 == expected_v0, f"8.3 页序或逐页步骤数不符，实际为 {actual_v0}")
    # 8.4 多个讲述停点可共用一张图。独立页序检查见 check-ch08-navigation.py。
    validation_pages = [page for page in plan if page.get("view") == "deck84"]
    check(bool(validation_pages), "逐字稿没有装入 8.4 演示页")
    for page in v0 + validation_pages:
        for step, cue in enumerate(page["steps"]):
            check(b.locator(f'[id="{cue}"]').count() == 1, f"缺少口播位置 {cue}")
            check(b.locator(f'[id="{cue}"] a[href$="step={step}#{page["id"]}"]').count() > 0,
                  f"{cue} 缺少返回 PPT 第 {step+1} 步的链接")
    b.goto(base + "index.html?mode=slides&step=0#" + slides[0]["id"])
    actual = b.evaluate("window.lesson.sourceScenes.map(s => [s.id, s.lead, s.script])")
    check(len(actual) == len(slides), "PPT 页面数不符")
    for index, slide in enumerate(slides):
        page_id, intro_line, script = actual[index]
        texts = [[shown(p["text"]) for p in st["paragraphs"]] for st in slide["steps"]]
        check(
            page_id == slide["id"] and intro_line == slide["lead"],
            f"{page_id} 页面顺序或引导语不符",
        )
        check([step.split("\n\n")[1:] for step in script] == texts, f"{page_id} 内嵌口播不一致")
    start = next(i for i, slide in enumerate(slides) if slide["id"] == "p11")
    end = next(i for i, slide in enumerate(slides) if slide["id"] == "p13") + 1
    slides[start:end] = v0
    start = next(i for i, slide in enumerate(slides) if slide["id"] == "p15")
    end = next(i for i, slide in enumerate(slides) if slide["id"] == "p19sdk") + 1
    slides[start:end] = validation_pages
    ids = [slide["id"] for slide in slides]
    check(ids == [page["id"] for page in plan], "逐字稿 PPT 目录顺序不符")
    check(ids == b.evaluate("lesson.scenes.map(s => s.id)"), "演示页顺序不符")
    for index, slide in enumerate(slides):
        title_only = slide.get("layout") == "title-only"
        for n in range(1 if title_only else len(slide["steps"])):
            if index or n:
                b.keyboard.press("ArrowRight")
            active = b.locator(".scene:visible")
            expect(active).to_have_id(slide["id"])
            if title_only:
                expect(active.locator("h2")).to_have_text(slide["title"])
                expect(active.locator(".scene-kicker")).to_be_hidden()
                expect(active.locator(".scene-content")).to_be_empty()
                expect(active.locator(".lede")).to_be_empty()
                expect(active.locator(".segment-bar")).to_be_hidden()
                continue
            visible_frame = active.locator(".story-frame:visible")
            expect(visible_frame).to_have_count(1)
            expect(visible_frame).to_have_attribute("data-reveal", str(n))
            if slide.get("view") in ("v0", "deck84"):
                expect(active.locator("h2")).to_have_text(slide["title"])
                cue = slide["steps"][n]
                check(b.locator(".script-link").get_attribute("href").endswith("#" + cue),
                      f'{slide["id"]} 第 {n+1} 步未定位到 {cue}')
            if slide is page_data and n == 0:
                expect(active.locator(".lede")).to_have_text(lead)
    # 一页可保留多个口播停点。直达任一停点仍能回到对应的逐字稿段落。
    for i, slide in enumerate(slides):
        if slide.get("layout") != "title-only" or len(slide["steps"]) < 2:
            continue
        step = len(slide["steps"]) - 1
        b.goto(f"{base}index.html?mode=slides&step={step}#{slide['id']}")
        expect(b.locator(".scene:visible")).to_have_id(slide["id"])
        check(b.locator(".script-link").get_attribute("href").endswith(
            f"#{slide['id']}-step-{step+1}"
        ), "占位页返回逐字稿时丢失停点")
        if i:
            b.keyboard.press("ArrowLeft")
            expect(b.locator(".scene:visible")).to_have_id(slides[i-1]["id"])
        # 合并前的链接仍应命中这一页及对应的口播，不增加可翻到的页面。
        for n, item in enumerate(slide["steps"]):
            old_cue = item["frame"].get("legacyCue")
            if not old_cue:
                continue
            old_id, old_step = old_cue.rsplit("-step-", 1)
            b.goto(f"{base}index.html?mode=slides&step={int(old_step)-1}#{old_id}")
            expect(b.locator(".scene:visible")).to_have_id(slide["id"])
            check(b.locator(".script-link").get_attribute("href").endswith(
                f"#{slide['id']}-step-{n+1}"
            ), f"旧链接 {old_cue} 没有定位到合并后的口播")
    cli(dest, "check")
    verify()

    # 只有这次调序会改临时副本的 8.2 分节稿。保留两个旧标签，验证同一版的映射和正文。
    def versions():
        return b.evaluate(
            "Object.fromEntries(Object.values(window.ch08Edit.map).map(([ref, token]) => [ref, token]))"
        )

    b.goto(base + "speaker.html#8.2-4")
    verify_speaker(b)
    before = versions()
    revision = b.evaluate("window.ch08Edit.revision")
    batch = cli(dest, "read-shots", "8.2-4")
    check(batch["story"] == "8.2-4" and batch["shots"] == shots, "读出的镜头与节源不符")
    check_order(b, a, shots, revision, shown)
    board = base + "storyboard-8-2.js?rev=" + revision
    old_board = (ch / "storyboard-8-2.js").read_bytes()
    batch["shots"][0], batch["shots"][1] = batch["shots"][1], batch["shots"][0]
    cli(dest, "save-shots", "--update-narrative", data=batch)
    check_order(b, a, shots, revision, shown)
    pinned = ctx.request.get(board)
    check(
        pinned.ok and pinned.body() == old_board != (ch / "storyboard-8-2.js").read_bytes(),
        "旧版本请求意外返回了调序后的分镜",
    )
    shots[0], shots[1] = shots[1], shots[0]
    narrative = dest / "docs/outline/ch08-02-narrative.md"
    check(narrative.read_bytes() == outlines[narrative], "镜头调序不应修改已解耦的分节稿")
    verify(reordered=True)

    # 8.2 结构已变化，但 8.4 同一旧页面上的段落和结构版本仍有效。
    other_text = "对照轨迹核对证据和停止原因。"
    write(line(b, validation), other_text)
    saved(line(b, validation), other_text)
    verify((validation, other_text))

    # 旧标签中的草稿可以手动复制，不能自动套到原位置或新位置。
    detached = "仅在旧版打开的草稿，请核对后再用。"
    with b.expect_response(url + "/__script/edit") as reply:
        write(line(b), detached)
    check(
        reply.value.status == 412 and reply.value.request.post_data_json["ref"] == first_ref,
        "结构变化后未拒绝旧页面的保存请求",
    )
    expect(line(b)).to_have_attribute("data-state", "error")
    verify()
    b.reload()
    a.reload()
    current = cli(dest, "read-shots", "8.2-4")
    check(current["rev"] != batch["rev"] and current["shots"] == shots, "调序后版本或内容不符")
    verify_speaker(b)
    after = versions()
    changed = {ref for ref in before if before[ref] != after[ref]}
    check(
        changed == {ref for ref in before if ref.startswith("8.2-")} | {validation},
        "调序和跨节编辑错误地改变了其他段落版本",
    )
    latest = b.evaluate("window.ch08Edit.revision")
    check(latest != revision, "整章版本未更新")
    check_order(b, a, shots, latest, shown)
    b.get_by_text("旧版口播草稿（可复制）", exact=True).click()
    field = b.locator("aside label").filter(has_text=first_ref).locator("textarea[readonly]")
    expect(field).to_be_visible()
    expect(field).to_have_value(detached)
    expect(b.locator(".narration").filter(has_text=detached)).to_have_count(0)
    cli(dest, "check")
    verify()
    check(not errors, str(errors))


def main():
    with tempfile.TemporaryDirectory() as tmp:
        dest = Path(tmp)
        copy_inputs(dest)
        cli(dest, "check")
        with server(dest) as url, sync_playwright() as pw:
            browser = pw.chromium.launch()
            try:
                context = browser.new_context(
                    viewport={"width": 1340, "height": 880},
                    reduced_motion="reduce",
                    service_workers="block",
                )
                exercise(dest, url, context)
            finally:
                browser.close()
    print("第 8 课浏览器检查通过，已核对五节口播、跨节并发、草稿恢复、历史、素材页、PPT 和镜头调序。")


if __name__ == "__main__":
    main()
