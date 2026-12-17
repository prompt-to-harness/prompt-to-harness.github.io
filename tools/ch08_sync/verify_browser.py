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
    for folder in ("tools/ch08-backups", "courseware/ch08", "courseware/shared"):
        shutil.copytree(
            ROOT / folder, dest / folder, ignore=shutil.ignore_patterns("__pycache__", "*.pyc")
        )
    for pattern in (
        "tools/ch08_sync/*.py",
        "tools/ch08-edit.py",
        "tools/serve-courseware.py",
        "courseware/tools/rebuild-lesson.py",
        "docs/outline/ch08-0[12]-narrative.md",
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


def check_order(speaker, materials, shots, revision):
    expect(speaker.locator('p.narration[data-source-ref^="8.2-3/"]').first).to_have_attribute(
        "contenteditable", "plaintext-only"
    )
    check(speaker.evaluate("window.ch08Edit.revision") == revision, "段落映射与小节版本不符")
    for page in (speaker, materials):
        for name in ("lesson.js", "storyboard-8-2.js"):
            expect(page.locator(f'script[src^="{name}"]')).to_have_attribute(
                "src", f"{name}?rev={revision}"
            )
    segments = speaker.locator('article [id="8.2-3"] .segment')
    expect(segments).to_have_count(len(shots))
    expect(materials.locator(".shot")).to_have_count(len(shots))
    for i, shot in enumerate(shots):
        segment, card = segments.nth(i), materials.locator(f"#shot-{i + 1}")
        expect(segment.locator(".object-cue-shot")).to_contain_text(shot["title"])
        expect(card.locator("h2")).to_contain_text(shot["title"])
        voices = [p["text"] for p in shot["paragraphs"]]
        expect(segment.locator(".narration")).to_have_text(voices)
        expect(card.locator(".instruction:last-child p")).to_have_text(voices)
        ids = segment.locator(".narration").evaluate_all("nodes => nodes.map(n => n.dataset.sourceRef)")
        check(ids == [f"8.2-3/{shot['id']}/{p['id']}" for p in shot["paragraphs"]], "调序后段落标识错位")


def exercise(dest, url, ctx):
    ch = dest / "courseware/ch08"
    source = ch / "section-8.2.json"
    expected = json.loads(source.read_text(encoding="utf-8"))
    refs = dict(fields(expected))
    rows = {s["id"]: s for g in expected["groups"] for s in g["stories"]}
    page_data = rows["8.2-2"]["slide"]
    shots = rows["8.2-3"]["shots"]
    first_ref, second_ref = (f"8.2-3/{s['id']}/{s['paragraphs'][0]['id']}" for s in shots[:2])
    step = page_data["steps"][0]
    speech_ref = f"8.2-2/{step['id']}/{step['paragraphs'][0]['id']}"
    outlines = {p: p.read_bytes() for p in (dest / "docs/outline").glob("*.md")}
    check(len(outlines) == 2, "缺少 8.1 或 8.2 分节稿")
    errors, held = [], []
    hold = False

    def line(page, ref=first_ref):
        return page.locator(f'p.narration[data-source-ref="{ref}"]')

    def verify(*changes):
        for ref, text in changes:
            owner, key = refs[ref]
            owner[key] = text
        check(json.loads(source.read_text(encoding="utf-8")) == expected, "节源丢失更新或修改了无关字段")
        check(all(p.read_bytes() == old for p, old in outlines.items()), "编辑意外改写了分节稿")

    def read(ref):
        data = cli(dest, "read", ref)
        owner, key = refs[ref]
        check(data["ref"] == ref and data["old"] == owner[key] and data["version"], "CLI 原文或版本不符")
        return data

    def change(ref, text):
        cli(dest, "save", data={**read(ref), "new": text})
        verify((ref, text))

    def route_request(route):
        request = route.request
        target = urlsplit(request.url)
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
    a, b = ctx.new_page(), ctx.new_page()
    for page in (a, b):
        page.goto(base + "speaker.html#8.2-3")
        expect(line(page)).to_have_attribute("contenteditable", "plaintext-only")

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
    def race(browser_ref, browser_value, cli_ref, cli_value):
        payload = {**read(cli_ref), "new": cli_value}
        with pause_edits((browser_ref, browser_value)):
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
                    held.pop().continue_()
                    out, err = proc.communicate(timeout=20)
                    check(proc.returncode == 0, f"并发保存失败 {(err or out)[-500:]}")
                finally:
                    if proc.poll() is None:
                        proc.kill()
        verify((browser_ref, browser_value), (cli_ref, cli_value))

    first, second = "先看函数如何查库。", "传入 coffee，观察两条结果。"
    voice, lead = "这次从 FineART 的帧率开始。", "一次提问可以触发多次模型调用"
    race(first_ref, first, second_ref, second)
    race(speech_ref, voice, "8.2-2/lead", lead)
    for page in (a, b):
        page.reload()
        expect(line(page)).to_have_attribute("contenteditable", "plaintext-only")
        pairs = page.locator('p.narration[data-source-ref^="8.2-"]').evaluate_all(
            "nodes => nodes.map(n => [n.dataset.sourceRef, n.textContent])"
        )
        voices = {ref: item[key] for ref, (item, key) in refs.items() if key == "text"}
        check(len(pairs) == len(voices) and dict(pairs) == voices, "刷新后段落缺失、重复或错位")

    # 8.1 的 PPT 和网页分镜仍按原入口保存，后续 8.2 更新不得破坏它们。
    legacy = [("p01", "上节课我们用 Workflow 做检索。"), ("8.1-2", "把同一题交给两个助手。")]
    for scene, text in legacy:
        node = a.locator(f'p.narration[data-scene="{scene}"]').first
        write(node, text)
        saved(node, text)
        verify()
    change(second_ref, second + "比较帧率。")
    a.reload()
    expect(line(a)).to_have_attribute("contenteditable", "plaintext-only")
    for scene, text in legacy:
        expect(a.locator(f'p.narration[data-scene="{scene}"]').first).to_have_text(text)
    a.goto(base + "materials.html?story=8.2-3")
    for i, value in enumerate((first, second + "比较帧率。"), 1):
        expect(a.locator(f"#shot-{i} .instruction:last-child p").first).to_have_text(value)
    slides = [s["slide"] for s in rows.values() if "slide" in s]
    b.goto(base + "index.html?mode=slides&step=0#" + slides[0]["id"])
    for index, slide in enumerate(slides):
        for n in range(len(slide["steps"])):
            if index or n:
                b.keyboard.press("ArrowRight")
            active = b.locator(".scene:visible")
            expect(active).to_have_id(slide["id"])
            expect(active.locator(".story-frame:visible")).to_have_attribute("data-reveal", str(n))
            if slide is page_data and n == 0:
                expect(active.locator(".lede")).to_have_text(lead)
                data = b.evaluate("id => window.lesson.scenes.find(s => s.id === id)", slide["id"])
                check(
                    data["lead"] == lead and data["script"][0].split("\n\n")[1] == voice,
                    "画面与口播未同步",
                )
    cli(dest, "check")
    verify()

    # 只有这次调序会改临时副本的 8.2 分节稿。保留两个旧标签，验证同一版的映射和正文。
    b.goto(base + "speaker.html#8.2-3")
    batch = cli(dest, "read-shots", "8.2-3")
    check(batch["story"] == "8.2-3" and batch["shots"] == shots, "读出的镜头与节源不符")
    check_order(b, a, shots, batch["rev"])
    board = base + "storyboard-8-2.js?rev=" + batch["rev"]
    old_board = (ch / "storyboard-8-2.js").read_bytes()
    batch["shots"][0], batch["shots"][1] = batch["shots"][1], batch["shots"][0]
    cli(dest, "save-shots", "--update-narrative", data=batch)
    check_order(b, a, shots, batch["rev"])
    pinned = ctx.request.get(board)
    check(
        pinned.ok and pinned.body() == old_board != (ch / "storyboard-8-2.js").read_bytes(),
        "旧版本请求意外返回了调序后的分镜",
    )
    shots[0], shots[1] = shots[1], shots[0]
    narrative = dest / "docs/outline/ch08-02-narrative.md"
    check(narrative.read_bytes() != outlines[narrative], "镜头调序未同步到分节稿")
    outlines[narrative] = narrative.read_bytes()
    verify()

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
    current = cli(dest, "read-shots", "8.2-3")
    check(current["rev"] != batch["rev"] and current["shots"] == shots, "调序后版本或内容不符")
    check_order(b, a, shots, current["rev"])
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
    print("8.2 浏览器检查通过，已核对并发修改、草稿恢复、历史、8.1 兼容、素材页、PPT 和镜头调序。")


if __name__ == "__main__":
    main()
