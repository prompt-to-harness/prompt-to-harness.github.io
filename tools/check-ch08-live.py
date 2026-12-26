"""在讲师机已启动的 8881 上走查原生 Inspect View。无需密钥，不发题。"""
from urllib.parse import unquote

from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:8881"
INSPECT = "http://127.0.0.1:7575/"


def highlight(page, index):
    page.wait_for_function("""index => {
        const menu = document.querySelector('#course-position');
        const status = document.querySelector('#course-locations output');
        if (!menu?.value || !status.textContent.startsWith((menu.selectedIndex+1)+' / ')) return false;
        if (index !== null && menu.selectedIndex !== index) return false;
        return [...(CSS.highlights.get('course-here') || [])].some(range => {
            const rect = range.getBoundingClientRect();
            return range.startContainer.isConnected && rect.width && rect.top >= 44 && rect.top < innerHeight;
        });
    }""", arg=index)


def check(page):
    status = page.request.get(BASE + "/__ch08/health").json()
    assert status["ready"], status
    page.goto(BASE + "/courseware/ch08/speaker.html")
    bookmarks = page.evaluate("""() => Object.keys(ch08Bookmarks.bookmarks)
        .map(id => ch08Bookmark(id)).filter(b => b.kind === 'inspect')""")
    addresses = {unquote(b["url"]) for b in bookmarks}
    assert addresses and all(url.startswith(INSPECT) for url in addresses)
    # 讲稿里实际可点的入口和未上屏的备查书签都要进入对应原文。
    shown = page.locator('.object-cue a[href*=":7575/"]').evaluate_all("as => as.map(a => a.href)")
    assert shown and not {unquote(url) for url in shown} - addresses
    inspected = set()
    count = 0
    for mark in bookmarks:
        url = mark["url"]
        try:
            page.goto(url)
            highlight(page, None)
            assert unquote(url) == unquote(page.url), page.url
            # 同一份记录的选择栏只需完整走查一次。
            sample = url.split("/1/", 1)[0]
            if sample in inspected:
                continue
            inspected.add(sample)
            menu = page.locator("#course-position")
            for index in range(menu.locator("option").count()):
                menu.select_option(str(index))
                highlight(page, index)
                count += 1
        except Exception as exc:
            raise AssertionError(f'{mark["id"]} 原文定位失败 {page.url}') from exc
    print(f"Inspect View 通过 {len(bookmarks)} 个书签、{count} 个原文位置")


if __name__ == "__main__":
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch()
        tab = browser.new_page(viewport={"width": 1440, "height": 900})
        tab.set_default_timeout(7000)
        check(tab)
        browser.close()
