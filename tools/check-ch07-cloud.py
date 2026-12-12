#!/usr/bin/env python3
"""Check chapter 7's branch preview from a plain HTTP server."""
import argparse
import json
from pathlib import Path
from urllib.parse import parse_qs, urldefrag, urljoin, urlsplit

from playwright.sync_api import expect, sync_playwright

from ch07_presentation import load_chapter, scene_id

BOARD = "docs/outline/proposals/harness-board/"
ROOT = Path(__file__).resolve().parents[1]
REGISTRY = ROOT / BOARD / "slides/l7-4/material-links.json"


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


def play_chapter(context, page, board):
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
            found = active.locator('a[href]').evaluate_all("""anchors => anchors
              .filter(a => !a.getAttribute('href').startsWith('#'))
              .map(a => new URL(a.getAttribute('href'), location.href).href)""")
            for url in found:
                targets.setdefault(url, page.url)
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
    for url, stop in targets.items():
        target = urlsplit(url)
        assert target.scheme in {'http', 'https'} and target.port != 8863, url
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

    for identifier in ('P1-pdatabase', 'P3-psummary', 'P4-panalysis', 'P5-pharness'):
        open_page(page, chapter + '?mode=slides#' + identifier)
        expect(page.locator('#' + identifier)).to_be_visible()
        raw = page.locator('.script-link').get_attribute('href')
        open_page(page, urljoin(page.url, raw))
        expect(page.locator('[id=' + json.dumps(urlsplit(raw).fragment) + ']')).to_be_attached()
        links = page.locator('article a[href*="slides/index.html?mode=slides"]')
        assert links.count() >= 30
        assert all(href.startswith(chapter) for href in links.evaluate_all("els => els.map(a => a.href)"))
    for legacy, identifier, step in (
        ('l7-1/index.html?mode=slides&step=3#pdata', 'P1-pdata', 3),
        ('l7-3/index.html?mode=slides&step=2#p03', 'P3-psummary', 0),
        ('l7-4/index.html?mode=slides&step=2#panalysis', 'P4-panalysis', 2),
        ('l7-5/index.html?mode=slides&step=6#pharness', 'P5-pharness', 6),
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

def check_product_recording(page, board):
    registry, _ = load_chapter()
    guide_url = urljoin(board, registry['product_recording_url'])
    preview = urljoin(board, registry['presentation_url'] + '?mode=slides&step=0#P3-ppreview')
    open_page(page, preview)
    active = page.locator('.scene:not([hidden])')
    with page.expect_popup() as opened:
        active.get_by_role('link', name='检索助手演示').click()
    guide = opened.value
    assert guide.url == guide_url and page.url == preview
    expect(guide.get_by_role('heading', name='检索助手演示')).to_be_visible()
    for label, event in (('打开叠毛巾案例的历史回答', 28), ('打开同一次运行的查询结果', 24)):
        with guide.expect_popup() as opened:
            guide.get_by_role('link', name=label).click()
        replay = opened.value
        expect(replay.locator('#course-case')).to_have_value('p3-20261104-task')
        route = parse_qs(urlsplit(replay.url).fragment)
        assert route['event'] == [str(event)] and route['tab'] == ['output'], replay.url
        if event == 24:
            assert replay.evaluate('workflowPanel.events.get(workflowPanel.focusEvent).output.row_count') == 21
        replay.close()
    guide.get_by_role('link', name='本段逐字稿').click()
    expect(guide.locator('#P3-ppreview-0-0')).to_be_attached()
    guide.close()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("origin", help="Static HTTP server at the root of a branch checkout")
    args = parser.parse_args()
    board = urljoin(args.origin.rstrip("/") + "/", BOARD)
    registry = json.loads(REGISTRY.read_text())["links"]
    case = "#case=p3-20261104-task&event=24&tab=output"
    resolved = set()
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        context = browser.new_context(viewport={"width": 1440, "height": 900})
        page = context.new_page()
        page.set_default_timeout(10000)
        open_page(page, urljoin(board, "index.html"))
        expect(page.get_by_role("heading", name="第 7 课 · Workflow")).to_be_visible()
        discussion = page.get_by_role("link", name="课程讨论稿").get_attribute("href")
        response = context.request.get(urljoin(page.url, discussion))
        assert response.ok and "7.3" in response.text()
        expect(page.get_by_role("link", name="全课 PPT")).to_have_count(1)
        play_chapter(context, page, board)
        check_product_recording(page, board)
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
    print(f"Four branch entry points, {len(resolved)} replay routes, seven canvas destinations and the product recording links passed.")


if __name__ == "__main__":
    main()
