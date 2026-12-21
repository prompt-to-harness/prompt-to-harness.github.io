#!/usr/bin/env python3
"""Check chapter 7 from the course index in a source or Pages preview."""
import argparse
import gzip
import hashlib
import json
import re
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import parse_qs, urldefrag, urljoin, urlsplit
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright

from ch07_presentation import load_chapter, scene_id

BOARD = "courseware/ch07/"
ROOT = Path(__file__).resolve().parents[1]
REGISTRY = ROOT / BOARD / "slides/l7-4/material-links.json"


class StaticFiles(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def copyfile(self, source, output):
        try:
            super().copyfile(source, output)
        except (BrokenPipeError, ConnectionResetError):
            pass


def open_page(page, url):
    same_document = urldefrag(page.url).url == urldefrag(url).url
    response = page.goto(url, wait_until="domcontentloaded")
    assert same_document if response is None else response.ok, (url, response.status if response else None)


def inspect_target(page, url):
    parsed = urlsplit(url)
    route = urlsplit(parsed.fragment)
    parts = route.path.split("/")
    if len(parts) < 3 or parts[1] not in {"tasks", "logs"}:
        return
    response = page.request.get(urljoin(url, "logs/" + parts[2]))
    assert response.ok, (url, response.status)
    log = response.json()
    expect(page.locator("#app")).to_contain_text("Samples", ignore_case=True)
    page.wait_for_function("(task) => document.title.includes(task)", arg=log["eval"]["task"])
    if "samples" in parts:
        sample_id, epoch = parts[5], int(parts[6])
        sample = next(sample for sample in log["samples"]
                      if str(sample["id"]) == sample_id and sample["epoch"] == epoch)
        page.wait_for_function("(sample) => document.title.includes(sample)", arg=sample_id)
        if route.query.startswith("event="):
            event = route.query.split("=", 1)[1]
            assert any(item.get("uuid") == event for item in sample["events"]), (sample_id, event)
            expect(page.locator("#event-panel-" + event)).to_be_visible()
        elif parts[-1] == "scoring":
            expect(page.get_by_text("Scoring", exact=True).first).to_be_visible()


def play_chapter(context, page, board, published):
    registry, sections = load_chapter()
    chapter = urljoin(board, registry['presentation_url'])
    page.goto(chapter + '?mode=slides')
    pairs = [(scene_id(section, scene['id']), scene)
             for section, deck in sections for scene in deck['scenes']]
    targets = {}
    expected_local = urlsplit(board).netloc
    count = 0
    for number, (identifier, source) in enumerate(pairs, 1):
        active = page.locator('.scene:not([hidden])')
        expect(active).to_have_id(identifier)
        # The final Harness overlay updates its own full-size link on every reveal.
        for step in range(max(1, len(source['steps']))):
            expect(page.locator('#page-badge')).to_have_text(f'P07-{number:02d}-{step+1:02d}')
            found = active.locator('a[href]').evaluate_all(r"""anchors => anchors
              .filter(a => !a.getAttribute('href').startsWith('#'))
              .map(a => [new URL(a.getAttribute('href'), location.href).href,
                         a.textContent.trim().replace(/\s+/g, ' ')])""")
            for url, label in found:
                targets.setdefault(url, (page.url, label))
            page.keyboard.press('ArrowRight')
            count += 1
    assert urlsplit(page.url).fragment == pairs[-1][0]
    assert len(targets) >= 50

    # External servers get a separate reachability check. Here verify popup
    # behavior without having those servers block or redirect the browser test.
    def isolate_remote(route):
        if route.request.is_navigation_request() and urlsplit(route.request.url).netloc != expected_local:
            route.fulfill(body='<!doctype html><title>External material</title>', content_type='text/html')
        else:
            route.continue_()
    context.route('**/*', isolate_remote)
    for url, (stop, _) in targets.items():
        target = urlsplit(url)
        assert target.scheme in {'http', 'https'}
        if url == registry['product_live_url']:
            assert not published and urlsplit(stop).fragment == 'P3-ppreview'
        open_page(page, stop)
        with page.expect_popup() as opened:
            page.locator('.scene:not([hidden])').evaluate("""(scene, url) => {
              const a = [...scene.querySelectorAll('a[href]')].find(anchor =>
                new URL(anchor.getAttribute('href'), location.href).href === url);
              a.dispatchEvent(new MouseEvent('click', {bubbles: true, cancelable: true}));
            }""", url)
        popup = opened.value
        popup.wait_for_url(lambda address: urlsplit(address).path == target.path)
        if target.netloc == expected_local:
            response = context.request.get(urldefrag(url).url)
            assert response.ok, (url, response.status)
            fragment = urlsplit(popup.url).fragment
            if target.fragment.startswith(('case=', '/')):
                assert target.fragment == fragment or fragment.startswith(target.fragment + '&'), (url, popup.url)
            elif target.path.endswith('/snapshot-tables.html'):
                expect(popup.locator(f'#panel-{target.fragment}')).to_have_class('panel active')
            elif target.path.endswith('/slides/l7-4/materials/evaluation.html') and target.fragment:
                text = '文件开头' if target.fragment == 'overview' else target.fragment.split('-', 1)[0]
                expect(popup.locator('#material-navigation #status')).to_contain_text(text)
            elif target.fragment:
                expect(popup.locator('[id=' + json.dumps(target.fragment) + ']').first).to_be_attached()
        assert page.url == stop, (url, page.url)
        popup.close()
    context.unroute('**/*', isolate_remote)

    for identifier in ('P1-pdatabase', 'P3-psummary', 'P4-panalysis', 'P5-pharness', 'P6-pown'):
        open_page(page, chapter + '?mode=slides#' + identifier)
        expect(page.locator('#' + identifier)).to_be_visible()
        if published:
            expect(page.locator('.script-link')).to_have_count(0)
            continue
        raw = page.locator('.script-link').get_attribute('href')
        open_page(page, urljoin(page.url, raw))
        expect(page.locator('[id=' + json.dumps(urlsplit(raw).fragment) + ']')).to_be_attached()
        links = page.locator('article a[href*="/ch07/lessons/"]')
        assert links.count() >= 30
        assert all(href.startswith(board + 'lessons/') for href in links.evaluate_all("els => els.map(a => a.href)"))
    for legacy, identifier, step in (
        ('l7-1/index.html?mode=slides&step=3#pdata', 'P1-pdata', 3),
        ('l7-3/index.html?mode=slides&step=2#p03', 'P3-psummary', 0),
        ('l7-4/index.html?mode=slides&step=2#panalysis', 'P4-panalysis', 2),
        ('l7-5/index.html?mode=slides&step=6#pharness', 'P5-pharness', 6),
        ('l7-6/index.html?mode=slides&step=1#pplay', 'P6-pplay', 1),
    ):
        open_page(page, urljoin(board, 'slides/' + legacy))
        page.wait_for_url(lambda address: address.startswith(chapter) and urlsplit(address).fragment == identifier)
        expect(page.locator('.scene:not([hidden])')).to_have_id(identifier)
        assert int(parse_qs(urlsplit(page.url).query)['step'][0]) == step

    # Exercise the controls whose placement previously obscured a link.
    open_page(page, chapter + '?mode=slides#P4-panalysis')
    active = page.locator('.scene:not([hidden])')
    toggle = active.locator('.p4-links summary')
    toggle.click()
    with page.expect_popup() as opened:
        active.locator('.p4-link-list a').first.click()
    opened.value.close()
    open_page(page, chapter + '?mode=slides&step=6#P5-pharness')
    with page.expect_popup() as opened:
        page.locator('.scene:not([hidden]) .dw-link').click()
    opened.value.wait_for_url('**/harness-canvas.html?shot=eval-loop')
    expect(opened.value.locator('#stage')).to_have_attribute('data-step-id', 'eval-loop')
    opened.value.close()
    print(f'{len(pairs)} pages, {count} reveal states and {len(targets)} distinct PPT material routes passed.')
    return targets


def check_course_index(page, board, published):
    index = urljoin(board, "../index.html#ch07-title")
    chapter = page.locator('section[aria-labelledby="ch07-title"]')
    stops = ('P1-p01', 'P3-ppreview', 'P4-pbase', 'P5-pharness', 'P6-pown')
    _, sections = load_chapter()
    open_page(page, index)
    expect(chapter.get_by_role("link", name="全课 PPT")).to_have_count(1)
    expect(chapter.get_by_role("link", name="讲解全文")).to_have_count(0 if published else len(stops) + 1)
    expect(chapter.get_by_role("link", name="学员数据与评测集")).to_have_attribute(
        "href", "https://github.com/prompt-to-harness/prompt-to-harness.github.io/blob/main/"
                "courseware/ch07/materials/dataset/README.md")
    for link, stop in enumerate(stops):
        open_page(page, index)
        card = chapter.locator(".section-card").nth(link)
        expect(card.locator("p")).not_to_be_empty()
        card.get_by_role("link", name="阅读与演示", exact=True).click()
        expect(page.locator('body')).to_have_attribute('data-mode', 'slides')
        expect(page.locator('.scene:not([hidden])')).to_have_id(stop)
        open_page(page, index)
        card.locator('strong a').click()
        section, deck = sections[link]
        assert page.url.startswith(board + section['lesson_url'])
        expect(page.locator('.scene')).to_have_count(len(deck['scenes']))
        expect(page.locator('#previous-lesson')).to_be_enabled()
        expect(page.locator('#next-lesson')).to_be_visible()
        if link + 1 < len(sections):
            with page.expect_popup() as opened:
                page.locator('#next-lesson').click()
            expect(opened.value.locator('.scene:not([hidden])')).to_have_id(stops[link + 1])
            opened.value.close()
        else:
            expect(page.locator('#next-lesson')).to_be_disabled()
        expect(page.locator('.scene:not([hidden])')).to_have_id(stop)
    open_page(page, index)
    chapter.get_by_role("link", name="全课 PPT").click()
    expect(page.locator('.scene:not([hidden])')).to_have_id(stops[0])
    if not published:
        open_page(page, index)
        chapter.locator(':scope > p').get_by_role("link", name="讲解全文").click()
        expect(page.locator('article #P5')).to_be_attached()
        old = urljoin(board, "../../docs/outline/proposals/harness-board/")
        page.goto(old + "index.html#P3")
        page.wait_for_url(board + "index.html?mode=slides&step=0#P3-ppreview")
        expect(page.locator(".scene:not([hidden])")).to_have_id("P3-ppreview")
        for route in ("slides/index.html?mode=slides&step=2#P4-panalysis",
                      "slides/l7-4/index.html?mode=slides&step=2#panalysis"):
            page.goto(urljoin(old, route))
            page.wait_for_url(board + "index.html?mode=slides&step=2#P4-panalysis")
            expect(page.locator("#page-badge")).to_have_text("P07-25-03")
        page.goto(urljoin(old, "speaker.html#P5"))
        page.wait_for_url(board + "speaker.html#P5")
        expect(page.locator("article #P5")).to_be_attached()


def check_narration(context, page, board):
    open_page(page, urljoin(board, 'speaker.html'))
    expect(page.locator('article #P5')).to_be_attached()
    anchors = page.locator('article a[href]').evaluate_all(r"""anchors => anchors.map(a => ({
        url: new URL(a.getAttribute('href'), location.href).href,
        label: a.textContent.trim().replace(/\s+/g, ' '),
        stop: a.closest('[id]')?.id || ''
    }))""")
    targets = {a['url']: a for a in anchors}
    local = {urldefrag(a['url']).url for a in anchors
             if urlsplit(a['url']).netloc == urlsplit(board).netloc}
    for url in sorted(local):
        response = context.request.get(url)
        assert response.ok, (url, response.status)
    for url in sorted(targets):
        if not url.startswith(board + 'lessons/') or '?mode=slides' not in url:
            continue
        open_page(page, url)
        expect(page.locator('.scene:not([hidden])')).to_have_id(urlsplit(url).fragment)
        step = int(parse_qs(urlsplit(url).query).get('step', ['0'])[0])
        expect(page.locator('#page-badge')).to_have_text(re.compile(rf'^P07-\d{{2}}-{step+1:02d}$'))
    print(f'{len(targets)} distinct narration routes, {len(local)} local documents checked.')
    return targets


def check_product_recording(page, board, published):
    registry, _ = load_chapter()
    preview = urljoin(board, registry['presentation_url'] + '?mode=slides&step=0#P3-ppreview')
    open_page(page, preview)
    active = page.locator('.scene:not([hidden])')
    product = active.get_by_role('link', name='打开 R5 产品')
    sql = active.get_by_role('link', name='查看旧快照的 SQL 记录')
    expect(active.locator('.dw-controls a')).to_have_count(2)
    if published:
        with page.expect_popup() as opened:
            product.click()
        app = opened.value
        app.wait_for_url(urljoin(board, registry['product_public_url']))
        expect(app.get_by_role('heading', name='找到能训练的机器人数据')).to_be_visible()
        expect(app.get_by_role('textbox', name='问题')).to_be_visible()
        expect(app.get_by_role('button', name='查询', exact=True)).to_be_disabled()
        expect(app.locator('#model-dialog')).to_have_count(0)
        with app.expect_download() as downloaded:
            app.get_by_role('link', name='下载本地版（ZIP）').click()
        with ZipFile(downloaded.value.path()) as bundle:
            files = bundle.namelist()
            assert 'ch07-r5-local/start.py' in files and 'ch07-r5-local/site/live.js' in files
            dataset = 'ch07-r5-local/dataset/'
            assert 'ch07-r5-local/lerobot_eval.py' in files
            questions = json.loads(bundle.read(dataset + 'evals/queries.json'))
            assert len(questions['queries']) == 34
            assert questions['snapshot_sha256'] == json.loads(bundle.read(dataset + 'manifest.json'))['sha256']
            assert dataset + 'prepare_student_snapshot.py' in files
            assert dataset + 'license-sources.json' in files
            assert dataset + 'LICENSES/README.md' in files
            assert dataset + 'LICENSES/CC-BY-NC-SA-4.0.txt' in files
            manifest = json.loads(bundle.read(dataset + 'manifest.json'))
            with bundle.open(dataset + 'lerobot.db.gz') as compressed, gzip.GzipFile(fileobj=compressed) as database:
                assert hashlib.file_digest(database, 'sha256').hexdigest() == manifest['sha256']
            assert not any(name.endswith(('.env', '.db')) or '/.requests/' in name for name in files)
        expect(app.get_by_role('link', name='打开本机 R5 产品')).to_have_attribute('href', registry['product_live_url'])
        app.get_by_role('link', name='启动说明').click()
        expect(app.locator('#r5-start')).to_be_visible()
        app.close()
    else:
        expect(product).to_have_attribute('href', registry['product_live_url'])
    with page.expect_popup() as opened:
        sql.click()
    replay = opened.value
    expect(replay.locator('#course-case')).to_have_value('p3-20261104-task')
    route = parse_qs(urlsplit(replay.url).fragment)
    assert route['event'] == ['24'] and route['tab'] == ['output'], replay.url
    assert replay.evaluate('workflowPanel.events.get(workflowPanel.focusEvent).output.row_count') == 21
    assert page.url == preview
    replay.close()
    if published:
        open_page(page, preview.replace('mode=slides', 'mode=scroll'))
        lead = page.locator('#P3-ppreview .lede')
        product_link = lead.get_by_role('link', name='打开 R5 产品')
        guide_link = lead.get_by_role('link', name='下载与启动说明')
        expect(product_link).to_be_visible()
        expect(product_link).to_have_attribute('href', registry['product_public_url'])
        with page.expect_popup() as opened:
            guide_link.click()
        guide = opened.value
        expect(guide.get_by_role('link', name='下载本地版（ZIP）')).to_be_visible()
        guide.close()


def check_spec_sidebar(page, board):
    route = urljoin(board, 'slides/l7-3/materials/workflow-spec-canvas.html')
    open_page(page, route + '?spec=1')
    sidebar = page.locator('#specWin')
    canvas = page.locator('#canvasViewport')
    toggle = page.locator('#specToggleBtn')
    expect(toggle).to_have_attribute('aria-expanded', 'true')
    initial = sidebar.bounding_box()
    assert initial and abs(canvas.bounding_box()['x'] + canvas.bounding_box()['width'] - initial['x']) <= 1
    page.locator('#zoomInBtn').click()
    expect(sidebar).to_be_visible()
    assert sidebar.bounding_box() == initial
    page.keyboard.press('ArrowRight')
    expect(sidebar).to_be_hidden()
    page.locator('#stepsNav').get_by_role('button', name=re.compile(r'\. 输入$')).click()
    expect(sidebar).to_be_visible()
    page.keyboard.press('ArrowRight')
    expect(sidebar).to_be_visible()
    assert sidebar.bounding_box() == initial
    toggle.click()
    expect(sidebar).to_be_hidden()
    assert canvas.bounding_box()['width'] > initial['x']
    page.locator('#restoreSpecBtn').click()
    expect(sidebar).to_be_visible()
    assert sidebar.bounding_box() == initial
    open_page(page, route + '?compare=current&spec=1')
    expect(sidebar).to_be_hidden()
    open_page(page, route + '?embed=1&spec=0')
    expect(sidebar).to_be_hidden()
    expect(page.locator('#restoreSpecBtn')).to_be_hidden()
    viewport = page.viewport_size
    page.set_viewport_size({'width': 390, 'height': 760})
    open_page(page, route + '?spec=1')
    expect(sidebar).to_be_visible()
    assert page.locator('.topbar-left').bounding_box()['y'] < toggle.bounding_box()['y']
    for selector in ('#fullBtn', '#nextBtn'):
        button = page.locator(selector).bounding_box()
        assert button['x'] + button['width'] <= 391, selector
    page.set_viewport_size(viewport)


def check(origin, published):
    board = urljoin(origin.rstrip("/") + "/", BOARD)
    registry = json.loads(REGISTRY.read_text())["links"]
    case = "#case=p3-20261104-task&event=24&tab=output"
    resolved = set()
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        context = browser.new_context(viewport={"width": 1440, "height": 900})
        page = context.new_page()
        page.set_default_timeout(10000)
        check_course_index(page, board, published)
        ppt = play_chapter(context, page, board, published)
        check_product_recording(page, board, published)
        check_spec_sidebar(page, board)
        narration = {} if published else check_narration(context, page, board)
        open_page(page, urljoin(board, "slides/l7-3/materials/practice-replay.html" + case))
        page.wait_for_url(lambda url: "/replays/" in url)
        expect(page.locator("#course-case")).to_have_value("p3-20261104-task")
        assert page.evaluate("workflowPanel.events.get(workflowPanel.focusEvent).output.row_count") == 21
        route = parse_qs(urlsplit(page.url).fragment)
        assert {key: route[key] for key in ("case", "event", "tab")} == parse_qs(case[1:])
        for item in registry.values():
            if not item["href"].startswith("../../replays/"):
                continue
            url = urljoin(board + "slides/l7-4/", item["href"])
            if url in resolved:
                continue
            resolved.add(url)
            open_page(page, url)
            part = urlsplit(url)
            if "/inspect" in part.path:
                inspect_target(page, url)
            elif part.fragment:
                target = page.locator("[id=" + json.dumps(part.fragment) + "]")
                expect(target).to_be_attached()
        for shot, count in (("d14-analysis", 4), ("recall-arch", 3)):
            url = urljoin(board, f"slides/l7-4/materials/workflow-iteration-canvas.html?shot={shot}")
            open_page(page, url)
            expect(page.locator("#stage")).to_have_attribute("data-step-id", shot)
            panel = page.locator(".embed-box:visible")
            expect(panel.locator(".embed-tab")).to_have_count(count)
            for tab in panel.locator(".embed-tab").all():
                tab.click()
                anchor = panel.locator(".embed-open")
                assert context.request.get(urljoin(page.url, anchor.get_attribute("href"))).ok
        archive = "replays/case-audit-20261102/inspect-view-20261101/"
        replay = urljoin(board, archive + "recording.html?stop=d12-question")
        open_page(page, replay)
        locator = page.locator("#course-navigation")
        expect(locator).to_be_attached()
        expect(locator.locator("#status")).to_contain_text("D12")
        navigation = context.request.get(urljoin(board, archive + "course-stops.json"))
        assert navigation.ok
        for stop in navigation.json():
            page.goto(urljoin(board, archive + "recording.html?stop=" + stop["id"]))
            expect(locator.locator("#status")).to_contain_text(stop["sample"])
            expected = urlsplit(stop["route"]).fragment
            page.wait_for_function("(expected) => location.hash.slice(1) === expected", arg=expected)
        browser.close()
    assert resolved, "The branch projection has no registered replay routes"
    print(f"Course index and product entries, {len(resolved)} replay routes and seven canvas destinations passed.")
    return ppt, narration


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("origin", nargs="?", help="Static HTTP server at the root of a checkout or site build")
    parser.add_argument("--published", action="store_true", help="Check the public Pages output")
    parser.add_argument("--inventory", type=Path, help="Write the observed PPT and narration link list as JSON")
    args = parser.parse_args()
    if args.origin:
        ppt, narration = check(args.origin, args.published)
    else:
        root = ROOT / '_site' if args.published else ROOT
        with ThreadingHTTPServer(('127.0.0.1', 0), partial(StaticFiles, directory=str(root))) as server:
            Thread(target=server.serve_forever, daemon=True).start()
            try:
                ppt, narration = check(f'http://127.0.0.1:{server.server_port}', args.published)
            finally:
                server.shutdown()
    if args.inventory:
        args.inventory.write_text(json.dumps({'ppt': ppt, 'narration': narration}, ensure_ascii=False, indent=2) + '\n')


if __name__ == "__main__":
    main()
