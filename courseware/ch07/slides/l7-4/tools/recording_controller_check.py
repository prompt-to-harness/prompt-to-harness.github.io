"""Exercise separate controller windows against real source pages and Inspect."""
import json
from pathlib import Path
from inspect_snapshot_check import OUT, ROOT


def check_browser(page, base, local, screenshots=None):
    def shot(target, name):
        if screenshots:
            Path(screenshots).mkdir(parents=True, exist_ok=True)
            # Allow Inspect's native virtual-list repaint to settle for images.
            target.wait_for_timeout(200)
            target.screenshot(path=str(Path(screenshots)/(name+'.png')))

    def connect(content, host_id):
        host = content.locator(host_id)
        with content.context.expect_page() as opened:
            host.get_by_role('button', name='打开独立控制窗', exact=True).click()
        control = opened.value
        control.wait_for_function("() => document.querySelector('#connection').textContent.startsWith('已连接')")
        host.wait_for(state='hidden')
        assert control.opener() == content
        control.set_viewport_size({'width':440,'height':700})
        return control

    def selected(content):
        return content.evaluate("() => [...CSS.highlights.get('course-current')][0].toString()")

    page.set_viewport_size({'width':1440,'height':900})
    page.goto(local+'materials/evaluation.html#D01-raw')
    page.wait_for_function("() => CSS.highlights.has('course-current')")
    original = page.locator('#source').inner_html()
    control = connect(page, '#material-navigation')
    control.get_by_role('button', name='下一题', exact=True).click()
    page.wait_for_url('**/evaluation.html#D02-raw')
    assert json.loads(selected(page))['id'] == 'D02'
    control.get_by_role('button', name='上一题', exact=True).click()
    page.wait_for_url('**/evaluation.html#D01-raw')
    assert json.loads(selected(page))['id'] == 'D01'
    assert page.locator('#source').inner_html() == original
    shot(page,'evaluation-content'); shot(control,'evaluation-controller')
    # Both windows can refresh; the same controller reattaches without moving
    # the content page or restoring its visible overlay.
    previous_id = control.locator('body > #controls').get_attribute('data-page-id')
    page.reload()
    page.wait_for_function("() => CSS.highlights.has('course-current')")
    control.wait_for_function("previous => document.querySelector('#controls').dataset.pageId !== previous",arg=previous_id)
    control.get_by_role('button', name='下一题', exact=True).click()
    page.wait_for_url('**/evaluation.html#D02-raw')
    page.locator('#material-navigation').wait_for(state='hidden')
    control.reload()
    control.wait_for_function("() => document.querySelector('#connection').textContent.startsWith('已连接')")
    control.locator('#question-select').select_option('D01')
    page.wait_for_url('**/evaluation.html#D01-raw')
    control.get_by_role('link', name='继续核对排名 SQL', exact=True).click()
    page.wait_for_url('**/ranking.html#overview')
    control.get_by_role('button', name='返回与预期逐项对照', exact=True).click()
    page.wait_for_url('**/ranking.html#comparison')
    assert page.locator('#material-navigation').is_hidden()
    assert control.url.split('#')[0].endswith('/recording-controller.html')
    shot(page,'ranking-content'); shot(control,'ranking-controller')
    control.get_by_role('link', name='继续核对 D33 预期', exact=True).click()
    page.wait_for_url('**/evaluation.html#D33-expected')
    page.wait_for_function("() => CSS.highlights.has('course-current')")
    assert json.loads('{'+selected(page)+'}')['expected']['missing'] == ['数据集大小（GB）']
    page.locator('#material-navigation').wait_for(state='hidden')

    # A second content/control pair must not control the first pair.
    native = page.context.new_page()
    native.goto(base+'/'+str(OUT.relative_to(ROOT))+'/recording.html?stop=d12-question')
    native.wait_for_function("() => document.querySelector('#course-navigation')?.shadowRoot.querySelector('#status').textContent.includes('INPUT 原文')")
    inspect_control = connect(native, '#course-navigation')
    stops = json.loads((OUT/'course-stops.json').read_text())
    for i, stop in enumerate(stops):
        if i: inspect_control.get_by_role('button', name='下一处', exact=True).click()
        expected = stop['label']+' · '+stop.get('part','INPUT')+' 原文'
        native.wait_for_function("text => document.querySelector('#course-navigation').shadowRoot.querySelector('#status').textContent===text",arg=expected)
        assert native.locator('#course-navigation').is_hidden()
        assert native.evaluate("() => CSS.highlights.get('course-current').size") == 1
        assert page.url.endswith('#D33-expected')
        if stop['id'] == 'd12-recall': shot(native,'inspect-content'); shot(inspect_control,'inspect-controller')
    previous_id = inspect_control.locator('body > #controls').get_attribute('data-page-id')
    native.reload()
    native.wait_for_function("() => document.querySelector('#course-navigation')?.shadowRoot.querySelector('#status').textContent === 'D32 · 回答原文 · output 原文'")
    inspect_control.wait_for_function("previous => document.querySelector('#controls').dataset.pageId !== previous",arg=previous_id)
    inspect_control.get_by_role('button', name='上一处', exact=True).click()
    native.wait_for_function("() => document.querySelector('#course-navigation').shadowRoot.querySelector('#status').textContent === 'D32 · 范围分流 · output 原文'")
    inspect_control.get_by_role('button', name='重新定位', exact=True).click()
    native.wait_for_function("() => document.querySelector('#course-navigation').shadowRoot.querySelector('#status').textContent === 'D32 · 范围分流 · output 原文'")
    # Explicit return and closing via the window chrome both recover controls.
    with inspect_control.expect_event('close'):
        inspect_control.get_by_role('button', name='结束控制，恢复页内浮层', exact=True).click()
    native.locator('#course-navigation').wait_for(state='visible')
    control.close()
    page.locator('#material-navigation').wait_for(state='visible')
    assert page.locator('#source').inner_html() == original
    native.close()
    # Popup blocking must leave the in-page controls available.
    page.evaluate("() => { window.open = () => null; }")
    page.get_by_role('button', name='打开独立控制窗', exact=True).click()
    assert page.locator('#material-navigation').is_visible()
    assert '被浏览器拦截' in page.get_by_role('status').filter(has_text='控制窗').inner_text()
    page.reload()
    page.locator('#material-navigation').wait_for(state='visible')
