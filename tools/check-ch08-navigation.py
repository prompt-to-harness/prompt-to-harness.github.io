#!/usr/bin/env python3
"""从课程首页走查第 8 章的讲师版和已构建的 Pages 版。"""

import json
import re
import shutil
import tempfile
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlsplit

from playwright.sync_api import expect, sync_playwright

from ch08_sync.verify_browser import ROOT, copy_inputs, server


def expected_sections(chapter):
    # 从各节声明取预期，不能拿播放器已装入的列表验证它自己。
    declarations = {}
    for path in chapter.glob("section-8.*.json"):
        doc = json.loads(path.read_text())
        declarations[doc["section"]] = [
            s["slide"]["id"] for g in doc["groups"] for s in g["stories"] if "slide" in s
        ]
    # 同时扫描未被 HTML 引用的脚本，防止新增分节文件后忘记接入播放器。
    registered = set()
    for path in chapter.glob("*.js"):
        source = path.read_text()
        calls = re.findall(r"""(?<![\w.])(?:page|lesson)\s*\(\s*['"](p[\w-]+)['"]""", source)
        numbers = re.findall(r"""\bregisterSlides\s*\(\s*['"](8\.\d+)['"]""", source)
        if not calls and not numbers:
            continue
        assert len(numbers) == 1 and calls, f"{path.name} 需要登记一节的展示页及稳定 ID"
        number = numbers[0]
        assert number in declarations and number not in registered, f"{path.name} 缺少节源或重复登记 {number}"
        registered.add(number)
        declarations[number] = calls
    assert {"8.3", "8.4", "8.5"} <= registered, f"未登记演示页，当前登记 {registered}"
    sections = [declarations[key] for key in sorted(declarations, key=lambda s: int(s.split('.')[1]))]
    assert all(sections) and {"p11", "p13"} <= set(sections[2]), sections
    assert {"p15", "p15c", "p16diag", "p26"} <= set(sections[3]), sections[3]
    assert ["p28", "p28choice", "p29", "p29limit", "p30"] == list(sections[4]), sections[4]
    ids = [sid for section in sections for sid in section]
    assert len(ids) == len(set(ids)), f"全章页 ID 重复 {ids}"
    return sections


def active(page, sid):
    expect(page.locator(".scene:visible")).to_have_id(sid)
    url = urlsplit(page.url)
    assert url.fragment == sid and "deck" not in parse_qs(url.query), page.url


def check_deck(page, sections, sid, *, reading=False):
    if reading:
        expect(page.locator("body")).to_have_attribute("data-mode", "scroll")
        expect(page.locator('#scene-nav a[aria-current]')).to_have_attribute("href", "#" + sid)
        expect(page.locator("#lesson .scene:visible")).to_have_count(sum(map(len, sections)))
    else:
        active(page, sid)
    actual = page.evaluate("""() => ({
        sections: Array.from(lesson.sections.values(), group => group.map(s => s.id)),
        pages: lesson.scenes.map(s => s.id),
        rendered: Array.from(document.querySelectorAll('#lesson .scene'), s => s.id),
        nav: Array.from(document.querySelectorAll('#scene-nav a'), a => a.hash.slice(1)),
    })""")
    groups = actual.pop("sections")
    assert groups == sections, f"{page.url} 分节页序与声明不符，实际为 {groups}"
    ids = [s for section in sections for s in section]
    for key, values in actual.items():
        assert values == ids, f"{page.url} {key} 与声明不符，实际为 {values}"


def walk(page, sections, published):
    steps = page.evaluate("lesson.scenes.map(s => [s.id, s.singleStop ? 1 : s.steps.length])")
    numbers = {sid: i for i, (sid, _) in enumerate(steps, 1)}
    stops = [(sid, i) for sid, n in steps for i in range(n)]
    cues = []
    for sid, step in stops:
        active(page, sid)
        frame = page.locator(".scene:visible .story-frame:visible")
        expect(frame).to_have_attribute("data-reveal", str(step))
        if sid in sections[3] + sections[4]:
            expect(frame.locator("svg").first).to_be_visible()
        if not published:
            href = page.locator(".script-link").get_attribute("href")
            position = page.locator("#position").text_content()
            if sid in sections[2] + sections[3]:
                section = "8.3" if sid in sections[2] else "8.4"
                assert position.startswith(f"P08-{numbers[sid]:02}-{step+1:02} · {section}."), position
                assert position.endswith(" · " + page.locator(".scene:visible h2").text_content()), position
            elif sid in sections[4]:
                assert position.startswith(f"P08-{numbers[sid]:02}-{step+1:02} · 8.5 · "), position
                assert position.endswith(" · " + page.locator(".scene:visible h2").text_content()), position
            cues.append([sid, step, urlsplit(href).fragment, position])
        page.keyboard.press("ArrowRight")
    expect(page.locator("#next")).to_be_disabled()
    for sid, step in reversed(stops[:-1]):
        page.keyboard.press("ArrowLeft")
        active(page, sid)
        assert parse_qs(urlsplit(page.url).query)["step"] == [str(step)], page.url
    expect(page.locator("#previous")).to_be_disabled()
    return cues


def check_public(page):
    # 本机预览公开构建也必须使用静态素材，不能误连讲师端口。
    expect(page.locator(".script-link, .material-index")).to_have_count(0)
    expect(page.locator("#p03g .lc-replays a")).to_have_count(3)
    for sid in ("p01", "p11general", "p15c", "p15versions", "p20check", "p22", "p24", "p28", "p29limit"):
        assert page.locator(f'#{sid} a[href*="inspect-d15/"]').count(), sid
    expect(page.locator('#p28 a[href*="SDK-V4-D15-final.json"]')).to_have_count(4)
    expect(page.locator('#p29limit a[href*="SDK-V3-Q3-limit.json"]')).to_have_count(4)
    expect(page.locator('#p29limit a[href*="SDK-V4-Q3-final.json"]')).to_have_count(3)
    expect(page.locator('#p28 a[href*="Q3-limit"], #p29 a[href*="inspect-d15/"]')).to_have_count(0)
    expect(page.locator('#p28choice a[data-reference][href^="https://"]')).to_have_count(6)
    expect(page.locator("#p24 a[data-reference]")).to_have_attribute("href", re.compile("/D32/1/scoring$"))
    links = page.evaluate("""() => Array.from(document.querySelectorAll('a[href], img[src], image[href]'),
        el => new URL(el.getAttribute('href') || el.getAttribute('src'), location.href).href)""")
    for href in set(links):
        url = urlsplit(href)
        if url.netloc == urlsplit(page.url).netloc:
            path = unquote(url.path)
            assert path.startswith("/_site/") and (ROOT / path.lstrip("/")).is_file(), f"公开版目标缺失 {href}"
        else:
            assert url.hostname not in {"localhost", "127.0.0.1", "::1"} and url.scheme != "file", href


def check_materials(page, base):
    # 入口可能在图中，也可能在材料菜单。同一目标在两个位置可点时只计一次。
    by_step = page.evaluate("""() => Object.fromEntries(lesson.scenes
        .filter(s => ['8.3', '8.4', '8.5'].includes(s.segment.split(' ')[0]))
        .flatMap(s => [...document.getElementById(s.id).querySelectorAll('.story-frame')].map((frame, i) => {
            const links = [...frame.querySelectorAll('a[href]:not([data-reference])')].map(a =>
                [a.hasAttribute('aria-label') ? a.getAttribute('aria-label')+' ↗' : a.textContent,
                    new URL(a.getAttribute('href'),location.href).href]);
            return [s.id + '/' + i, links.filter(([_,url],i) => links.findIndex(x => x[1] === url) === i)];
        })))""")
    # 8.1 的两版产品使用同一个双开按钮，其他实跑记录按源编号单独打开。
    openings = page.locator('#p01 .task-actions a').evaluate_all("items => items.map(a => a.href)")
    terminals = page.locator('#p03g a[href*="materials.html?story="]').evaluate_all("items => items.map(a => a.href)")
    q3 = page.locator('#p03g .lc-replays a[href*="2026-12-25"]').evaluate_all("items => items.map(a => [a.textContent, a.href])")
    articles = page.locator('#p03ea .p-refs a').evaluate_all("items => items.map(a => a.href)")
    reference = page.locator('#p24 a[data-reference]').evaluate("a => [a.textContent, a.href]")
    page.goto(base + "speaker.html")
    materials = page.evaluate("""() => Object.fromEntries([...document.querySelectorAll('.segment')]
        .map(s => [s.id, [...s.querySelectorAll('.object-cue:not(.object-cue-ppt) a:first-of-type')]
            .map(a => [a.textContent, a.href])]))""")
    def urls(cue):
        return [url for _, url in materials[cue]]

    assert urls("8.1-2-step-1") == [
        "http://127.0.0.1:8863/", "http://127.0.0.1:8865/"]
    assert urls("8.1-3-step-1") == [url + "#run-log" for url in urls("8.1-2-step-1")]
    assert openings == urls("8.1-3-step-1") + urls("8.1-4-step-1")[1:] + urls("8.1-5-step-1")
    assert len(openings) == 6 and all(u.startswith("http://127.0.0.1:7575/#/tasks/") for u in openings[2:5])
    assert openings[-1] == "http://127.0.0.1:8865/#install"
    assert set(terminals) == set(urls("8.2-4-step-1") + urls("8.2-5-step-1")[:1])
    assert len(q3) == 2 and q3 == materials["8.2-5-step-1"][1:]
    assert len({url.split(".eval/")[0] for _, url in q3}) == 2
    assert all(url.startswith("http://127.0.0.1:7575/#/tasks/") and
               ".eval/samples/sample/run-1/1/event?event=" in url for _, url in q3)
    assert articles == urls("p03ea-step-2") and len(articles) == 2
    logs = materials["v0-8.3-7-6"]
    assert len(logs) == 3
    expected = {
        "p11a/0": materials["p11-step-2"],
        "p11options/0": materials["v0-8.3-7-0"],
        "p11general/1": logs + materials["v0-8.3-7-9"],
        "p11specific/0": materials["v0-8.3-9-0"],
        "p11specific/1": materials["v0-8.3-9-3"] + materials["v0-8.3-9-5"],
        "p11community/0": materials["p11d-step-1"],
        "p11community/1": materials["p11d-step-2"],
        "p11d/0": materials["p11d-step-3"],
        "p11loop/1": materials["8.3-6-step-1"] + materials["8.3-10-step-1"],
        "p11e/0": materials["p11e-step-1"],
        "p12a/1": materials["p12a-step-2"],
        "p18diag/0": materials["p17-step-3"],
        "p25/0": sum((materials[f"p18-step-{i}"] for i in [9, 10, 11]), []),
        "p15c/0": materials["p16-step-2"],
        "p15versions/0": materials["p15-step-3"],
        "p20check/0": materials["p18-step-3"],
        "p22/0": materials["p18-step-6"],
        "p24/0": materials["p18-step-8"][:-1],
        "p28/0": materials["p19sdk-step-1"],
        "p29/0": materials["p19sdk-step-3"],
        "p29limit/0": materials["p19sdk-step-4"],
    }
    assert {key for key, links in by_step.items() if links} == set(expected)
    assert not materials["p11loop-step-1"] and not materials["v0-8.3-7-3"]
    assert len(materials["8.3-6-step-1"]) == len(materials["8.3-10-step-1"]) == 2
    assert page.locator("#p11e-step-1 .script, #p11e-step-1 .object-cue-web").evaluate_all(
        "els => els.map(el => el.querySelectorAll('p.narration').length)"
    ) == [3, 0, 0, 3], "第四轮的两个 Inspect 入口应紧跟第三轮对照口播"
    for key, links in expected.items():
        assert links and by_step[key] == links, f"{key} 与逐字稿材料名或地址不一致 {by_step[key]} / {links}"
    # 口播明确请学员从材料查看三篇原文。
    assert [urlsplit(url).hostname for _, url in by_step["p11community/1"]] == [
        "www.anthropic.com", "cdn.openai.com", "genai.owasp.org",
    ]
    # 校验实际批次、样本和标签页，避免 PPT 与稿件一起回退到待补页或同一份记录。
    m1, m2, m3, kimi = "M1-全量-00", "M2-full-664477ba", "M3-full-30088fde", "M3-full-b42a8596"
    m4 = "M4-new-grouped-vs-m3"
    for key, targets in {
        "p15c/0": [(m3, "D36")],
        "p20check/0": [(m1, None), (m1, "D12"), (m2, None), (m2, "D12")],
        "p24/0": [(kimi, None), (m3, "D36"), (kimi, "D36")],
    }.items():
        for (_, url), (batch, sample) in zip(by_step[key], targets, strict=True):
            if sample is None:
                assert unquote(url) == f"http://127.0.0.1:7575/#/tasks/{batch}.eval/samples", (key, url)
            else:
                prefix = f"http://127.0.0.1:7575/#/tasks/{batch}.eval/samples/sample/{sample}/1/event?event="
                assert unquote(url).startswith(prefix) and len(unquote(url)) > len(prefix), (key, url)
    grouped = f"http://127.0.0.1:7575/#/tasks/{m4}.eval/samples/sample/"
    assert [unquote(url) for _, url in by_step["p22/0"]] == [
        f"http://127.0.0.1:7575/#/tasks/{m3}.eval/samples",
        f"http://127.0.0.1:7575/#/tasks/{m3}.eval/samples/sample/D36/1/event?event=Nt7t6Z2fTLNvBbKZM42Sdz",
        f"http://127.0.0.1:7575/#/tasks/{m4}.eval/samples",
        grouped + "D36/1/event?event=9fFTxCBtW2REv5jH4mm9Wt", grouped + "D31/1/scoring",
    ]
    assert by_step["p15c/0"][0][1].endswith("event=fuaD8R2uAKehbBRex3cytW")
    assert [url for _, url in by_step["p15versions/0"]] == ["http://127.0.0.1:7575/"]
    assert reference == materials["p18-step-8"][-1]
    assert reference[1].endswith(f"/{kimi}.eval/samples/sample/D32/1/scoring")
    for seg_id, expected_count in (("p18-step-3", 4), ("p18-step-6", 5), ("p18-step-8", 4)):
        order = page.locator(f"#{seg_id} .object-cue-web, #{seg_id} .script").evaluate_all(
            "els => els.map(el => el.classList.contains('script') ? el.querySelectorAll('p.narration').length : 'web')"
        )
        assert order == ["web", 1] * expected_count, (seg_id, order)

    # 禁止只有一端出现的备用导读或摘要，以及两端同时退回中转页。
    actual = page.evaluate("""() => [...document.querySelectorAll('.segment')].filter(s =>
        /^(v0-|8[.]3-|p1[1-8]|p19sdk)/.test(s.id)).flatMap(s =>
            [...s.querySelectorAll('.object-cue:not(.object-cue-ppt) a')].map(a => a.href))""")
    assert set(actual) == {url for links in expected.values() for _,url in links} | {reference[1]}
    # 8.3 直接讲解原件。定位到代码首行但漏掉上方的讲解注释也算错位。
    annotated = {url for key, links in by_step.items() if key.startswith("p11")
                 for _, url in links if "#code-" in url}
    assert len(annotated) == 8, annotated
    for url in set(actual):
        target = urlsplit(url)
        if target.netloc == urlsplit(base).netloc:
            assert target.fragment.startswith("code-") and target.path.endswith((".py", ".md", ".txt")), url
            anchor = page.locator(f'.object-cue a[href$="#{target.fragment}"]').first
            anchor.click()
            dialog = page.locator('dialog.source-focus[open]')
            expect(dialog.locator('select')).to_have_value(target.fragment)
            expect(dialog.locator('[data-current]').first).to_be_in_viewport()
            if url in annotated:
                notes = dialog.locator('pre [data-current]').filter(has_text=re.compile(r"^\s*# "))
                expect(notes.first).to_be_in_viewport(ratio=1)
            assert dialog.locator('pre').text_content() == (ROOT / target.path.lstrip('/')).read_text(encoding="utf-8-sig")
            dialog.locator('[data-close]').click()
        elif target.hostname == "127.0.0.1":
            assert target.port == 7575, url
        else:
            assert target.scheme == "https" and target.fragment, url


def check_returns(page, base, sections, cues):
    ids = [sid for section in sections for sid in section]
    check_materials(page, base)
    assert page.evaluate("narrationData.ppt.pages.map(s => s.id)") == ids, "讲稿与 PPT 页序不一致"
    assert page.locator(".ppt-plan a").evaluate_all("links => links.map(a => a.hash.slice(1))") == ids
    missing = page.evaluate("""stops => stops.filter(([id, step, cue]) => {
        const target = document.getElementById(cue);
        return !target || !Array.from(target.querySelectorAll('a[href]')).some(a => {
            const url = new URL(a.href);
            return url.pathname.endsWith('/ch08/index.html') && url.hash === '#' + id &&
                !url.searchParams.has('deck') && url.searchParams.get('step') === String(step);
        });
    })""", cues)
    assert not missing, f"PPT 缺少对应的讲稿位置或回链 {missing}"
    # 对比实播页脚，覆盖实操段中的 PPT 和同一张图的非首停点。
    errors = page.evaluate("""stops => {
        const errors = [];
        const ids = new Set(lesson.sourceScenes.filter(s => /^8\\.[34] /.test(s.segment))
            .flatMap(s => s.cues.map(c => c.id)));
        for (const [, , id] of stops) ids.add(id);
        for (const id of ids) {
            const links = document.getElementById(id)?.querySelectorAll('.object-cue-ppt a');
            if (links?.length !== 1) { errors.push([id, 'PPT 入口数量', links?.length]); continue; }
            const url = new URL(links[0].href);
            const stop = stops.find(([sid, step]) => url.hash === '#' + sid &&
                url.searchParams.get('step') === String(step));
            const cue = stop && lesson.slideById.get(stop[0]).cues[stop[1]];
            if (!stop || (url.searchParams.get('cue') || stop[2]) !== id ||
                (cue.id !== id && !cue.also?.includes(id)) ||
                links[0].textContent !== stop[3] + ' ↗') errors.push([id, links[0].outerHTML, stop]);
        }
        return errors;
    }""", [stop for stop in cues if stop[0] in sections[2] + sections[3]])
    assert not errors, f"逐字稿中的 PPT 标题、坐标或回链错位 {errors}"
    # 8.4 的排查页和旧逐字稿编号不同，实点往返，防止所有页都回到首段。
    page.goto(base + "index.html?mode=slides#p16diag")
    with page.expect_popup() as opened:
        page.locator(".script-link").click()
    script = opened.value
    assert urlsplit(script.url).fragment == "p17-step-1", script.url
    with script.expect_popup() as returned:
        script.locator('#p17-step-1 a[href$="#p16diag"]').first.click()
    check_deck(returned.value, sections, "p16diag")
    returned.value.close()
    script.close()
    page.goto(base + "materials.html")
    assert page.evaluate("lesson.presentationPages.map(s => s.id)") == ids, "素材与 PPT 页序不一致"
    stops = {(sid, step) for sid, step, *_ in cues}
    for href in page.locator('main a[href*="index.html?mode=slides"]').evaluate_all("links => links.map(a => a.href)"):
        url = urlsplit(href)
        query = parse_qs(url.query)
        assert "deck" not in query and (url.fragment, int(query["step"][0])) in stops, href
    page.locator('main a[href$="#p15c"]').first.click()
    check_deck(page, sections, "p15c")
    expect(page.locator(".script-link")).to_have_js_property("href", base + "speaker.html#p16-step-2")


def exercise(page, home, sections, published):
    page.goto(home + "index.html")
    links = page.locator('[aria-labelledby="ch08-title"] a[href^="ch08/index.html?mode=slides"]')
    urls = links.evaluate_all("links => links.map(a => a.href)")
    starts = [section[0] for section in sections]
    assert urls == [home + "ch08/index.html?mode=slides"] + [
        home + "ch08/index.html?mode=slides#" + first for first in starts for _ in range(2)], urls
    urls = urls[:1] + urls[1::2]
    reading_urls = [url.replace("mode=slides", "mode=scroll") for url in urls[1:]]
    for url, first in zip(reading_urls, starts, strict=True):
        page.goto(url)
        check_deck(page, sections, first, reading=True)
    page.locator("#previous").click()
    check_deck(page, sections, starts[-2], reading=True)
    page.locator("#next").click()
    check_deck(page, sections, starts[-1], reading=True)
    for url, first in zip(urls[1:], starts, strict=True):
        page.goto(url)
        check_deck(page, sections, first)
    page.goto(urls[0])
    check_deck(page, sections, starts[0])
    assert page.evaluate("Boolean(lesson.publicSlides)") == published
    # 逐页比较实际链接，包含 SVG 热区和讲师实跑面板的查看器入口。
    replay_targets = page.evaluate("""() => [...document.querySelectorAll(
        '#lesson a[href*="7575"], #lesson a[href*="inspect-d15/"]'
    )].map(a => {
        const url = new URL(a.getAttribute('href'), location.href);
        return [a.closest('[id^="p"]')?.id, url.search + url.hash];
    })""")
    if published:
        check_public(page)
    cues = walk(page, sections, published)
    for direction, targets in (("next", starts[1:]), ("previous", starts[-2::-1])):
        for sid in targets:
            page.locator(f"#{direction}-lesson").click()
            active(page, sid)
    page.locator('[data-mode-button="scroll"]').click()
    page.locator(f'#scene-nav a[href="#{sections[2][-1]}"]').click()
    page.locator('[data-mode-button="slides"]').click()
    active(page, sections[2][-1])
    page.locator("#next").click()
    active(page, starts[3])
    page.locator("#previous").click()
    active(page, sections[2][-1])
    base = home + "ch08/"
    for suffix, target, cue in (
        ("&step=1#p15", "p15", "p15-step-2"),
        ("&step=0#p16", "p15c", "p16-step-1"),
        ("&deck=8.4&step=0#p16", "p16diag", "p17-step-1"),
        ("&step=1#p17", "p17diag", "p17-step-2"),
        ("&step=11#p18", "p26", "p18-step-12"),
        ("&step=1#p19sdk", "p28choice", "p19sdk-step-2"),
        ("&step=2#p19sdk", "p29", "p19sdk-step-3"),
        ("&step=3#p19sdk", "p29limit", "p19sdk-step-4"),
        ("&step=4#p19sdk", "p30", "p19sdk-step-5"),
        ("&deck=8.4#p18", "p18diag", "p17-step-3"),
        ("&deck=8.4#p15batch", "p15e", "p16-step-5"),
    ):
        page.goto(base + "index.html?mode=slides" + suffix)
        check_deck(page, sections, target)
        page.reload()
        check_deck(page, sections, target)
        if not published:
            expect(page.locator(".script-link")).to_have_js_property("href", base + "speaker.html#" + cue)
    if not published:
        check_returns(page, base, sections, cues)
    return {(sid, unquote(route).replace('.json/', '.eval/')) for sid, route in replay_targets}


def main():
    with tempfile.TemporaryDirectory(prefix="ch08-nav-") as folder, sync_playwright() as pw:
        dest = Path(folder)
        copy_inputs(dest)
        (dest / "docs/agents").mkdir(exist_ok=True)
        shutil.copy2(ROOT / "docs/agents/lesson-8-experiments.md", dest / "docs/agents")
        shutil.copy2(ROOT / "courseware/index.html", dest / "courseware")
        (dest / "_site").symlink_to(ROOT / "_site", target_is_directory=True)
        sections = expected_sections(dest / "courseware/ch08")
        browser = pw.chromium.launch()
        with server(dest) as origin:
            for prefix in ("", "/_site"):
                errors = []
                context = browser.new_context(reduced_motion="reduce")
                context.set_default_timeout(5000)
                context.on("weberror", lambda err: errors.append(str(err.error)))
                context.on("response", lambda r: errors.append((r.status, r.url)) if r.status >= 400 else None)
                actual = exercise(context.new_page(), origin + prefix + "/courseware/", sections, bool(prefix))
                if not prefix:
                    teacher = actual
                else:
                    assert teacher and teacher == actual, teacher ^ actual
                assert not errors, errors
                context.close()
                print(f"第 8 章 {prefix or '讲师版'} 导航通过，各节页数 {[len(s) for s in sections]}")
        browser.close()


if __name__ == "__main__":
    main()
