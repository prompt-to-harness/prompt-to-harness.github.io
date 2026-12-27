"""走查 Pages 产物。加 --live 时与运行中的讲师版逐处比较。"""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from runpy import run_path
from pathlib import Path
from urllib.parse import unquote
from playwright.sync_api import sync_playwright

highlight = run_path(str(Path(__file__).with_name('check-ch08-live.py')))['highlight']


def snapshot(page, index):
    highlight(page, index)
    return page.evaluate("""() => [
        document.querySelector('#course-position').selectedOptions[0].textContent,
        [...CSS.highlights.get('course-here')].map(r => r.toString()).sort()
    ]""")


def check(browser, live, public):
    pages = []
    for origin in ([public, 'http://127.0.0.1:8881'] if live else [public]):
        page = browser.new_page(viewport={'width':1440,'height':900})
        page.set_default_timeout(7000)
        page.goto(origin + '/courseware/ch08/index.html')
        links = page.locator('[data-replay]').evaluate_all('els => Object.fromEntries(els.map(a=>[a.dataset.replay,a.href]))')
        expected = page.evaluate("Object.keys(ch08Bookmarks.bookmarks).filter(id=>ch08Bookmark(id).kind==='inspect')")
        assert set(links) == set(expected) and links, (links.keys(), expected)
        page.locator('.inspect-library > summary').click()
        box = page.locator('.inspect-library nav').bounding_box()
        assert box and 0 <= box['x'] <= 1440 - box['width'], box
        if origin == public:
            assert all(u.startswith(public + '/courseware/ch08/inspect-d15/index.html') for u in links.values())
        pages.append((page, links))
    seen = set()
    count = 0
    for key, url in pages[0][1].items():
        group = url.split('/1/')[0]
        for page, links in pages:
            page.goto(links[key])
        def compare(i):
            results = [snapshot(p, i) for p, _ in pages]
            if key == 'log-82-inspect':
                # 讲师机列表还包含录制时新增的同名任务。
                assert len(results[0][1]) == 3 and len(results[-1][1]) >= 3
                return
            assert results[0] == results[-1], (key, i, str(results)[:240])
        try:
            compare(None)
            for page, links in pages:
                assert unquote(page.url) == unquote(links[key]), page.url
            if group in seen:
                continue
            seen.add(group)
            for i in range(pages[0][0].locator('#course-position option').count()):
                for page, _ in pages:
                    page.locator('#course-position').select_option(str(i))
                compare(i)
                count += 1
            if key in ('log-84-m3-d36-messages', 'log-85-sdk-d15', 'log-84-m1-samples'):
                for page, _ in pages:
                    page.locator('#course-position').select_option('1')
                    snapshot(page, 1)
                    page.get_by_role('button', name='下一处').click()
                    snapshot(page, 2)
                    page.reload()
                    snapshot(page, 2)
                    page.get_by_role('button', name='上一处').click()
                compare(1)
        except Exception:
            for page, _ in pages:
                print(page.url, page.locator('body').inner_text()[:210])
            raise
    print(f'{len(links)} 个书签，{count} 个定位，{len(pages)} 端通过')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--live', action='store_true')
    args = parser.parse_args()
    class Static(SimpleHTTPRequestHandler):
        def log_message(self, *args):
            pass

    site = Path(__file__).resolve().parents[1] / '_site'
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(Static, directory=str(site))) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            with sync_playwright() as pw:
                check(pw.chromium.launch(), args.live, f'http://127.0.0.1:{server.server_port}')
        finally:
            server.shutdown()
