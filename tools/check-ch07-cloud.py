#!/usr/bin/env python3
"""Check chapter 7's branch preview from a plain HTTP server."""
import argparse
import json
from pathlib import Path
from urllib.parse import parse_qs, urldefrag, urljoin, urlsplit

from playwright.sync_api import expect, sync_playwright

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
        open_page(page, urljoin(board, "slides/l7-4/index.html?mode=slides#pbase"))
        expect(page.locator("#pbase")).to_be_visible()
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
    print(f"Four branch entry points, {len(resolved)} replay routes and seven canvas destinations passed.")


if __name__ == "__main__":
    main()
