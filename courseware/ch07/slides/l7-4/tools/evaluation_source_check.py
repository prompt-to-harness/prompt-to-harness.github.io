"""Check exact JSON source text and floating navigation over that text."""
import json
from hashlib import sha256
from pathlib import Path

HERE = Path(__file__).resolve().parents[1]
ROOT = HERE.parents[3]
QUERY = ROOT / 'courseware/ch07/materials/dataset/evals/queries.json'


def check_browser(page, local, screenshots=None):
    raw = QUERY.read_text()
    data = json.loads(raw)
    page.set_viewport_size({'width': 1440, 'height': 900})
    page.goto(local + 'materials/evaluation.html#D01-raw')
    host = page.locator('#material-navigation')
    host.get_by_role('button', name='完整题目', exact=True).wait_for()
    page.wait_for_function("CSS.highlights.has('course-current')")
    source = page.locator('#source')
    assert source.text_content() == raw
    original_html = source.inner_html()
    assert source.evaluate('(e)=>e.childNodes.length') == 1
    assert page.locator('table, article, nav').count() == 0
    assert page.locator('body > button, body > a').count() == 0
    index = json.loads(page.locator('#source-index').text_content())
    assert index['source_sha256'] == sha256(QUERY.read_bytes()).hexdigest()
    assert len(index['questions']) == len(data['queries']) == 34
    # Every source field has an exact range; never a rewritten value or subset.
    utf16 = raw.encode('utf-16-le')
    for question in data['queries']:
        for field, value in [('raw', question), *question.items()]:
            start, end = index['points'][question['id'] + '-' + field]
            text = utf16[start*2:end*2].decode('utf-16-le')
            assert json.loads(text if field == 'raw' else '{' + text + '}') == (value if field == 'raw' else {field: value})

    def marked():
        return page.evaluate("""() => {
            const marks=CSS.highlights.get('course-current'), range=[...marks][0];
            return {text:range.toString(),count:marks.size,top:range.getBoundingClientRect().top,
                native:range.startContainer===document.querySelector('#source').firstChild,
                color:getComputedStyle(document.querySelector('#source'),'::highlight(course-current)').backgroundColor};
        }""")

    def screenshot(name):
        if screenshots:
            Path(screenshots).mkdir(parents=True, exist_ok=True)
            page.screenshot(path=str(Path(screenshots)/(name+'.png')))

    for question in data['queries']:
        host.locator('#question-select').select_option(question['id'])
        mark = marked()
        assert json.loads(mark['text']) == question
        assert mark['count'] == 1 and mark['native']
        assert mark['color'] == 'rgb(255, 241, 184)' and 40 <= mark['top'] <= 55, mark
        assert host.evaluate('(e)=>getComputedStyle(e).position') == 'fixed'
        if question['id'] in ['D01', 'D12', 'D33']: screenshot(question['id']+'-raw')
    for case, field in [('D12','category'), ('D12','query'), ('D01','kind'), ('D01','expected'), ('D33','expected')]:
        host.locator('#question-select').select_option(case)
        host.locator('[data-field="'+field+'"]').click()
        value = next(q[field] for q in data['queries'] if q['id'] == case)
        assert json.loads('{'+marked()['text']+'}') == {field:value}
    screenshot('D33-expected')
    page.reload()
    page.wait_for_function("CSS.highlights.has('course-current')")
    assert 'missing' in marked()['text']
    host.get_by_role('button', name='收起', exact=True).click()
    assert not host.locator('#controls').is_visible()
    assert marked()['count'] == 1 and source.inner_html() == original_html
    host.get_by_role('button', name='展开', exact=True).click()
    host.locator('#question-select').select_option('D01')
    host.get_by_role('button', name='下一题', exact=True).click()
    assert json.loads(marked()['text'])['id'] == 'D02'
    host.get_by_role('button', name='上一题', exact=True).click()
    assert json.loads(marked()['text'])['id'] == 'D01'
    assert source.text_content() == raw

    # The four recording stops stay in this one window; all jumps use overlays.
    host.get_by_role('link', name='继续核对排名 SQL', exact=True).click()
    assert page.url.endswith('ranking.html#overview')
    assert host.evaluate('(e)=>getComputedStyle(e).position') == 'fixed'
    assert 'ORDER BY' in page.locator('#overview pre').inner_text()
    screenshot('ranking-sql')
    host.get_by_role('button', name='返回与预期逐项对照', exact=True).click()
    page.wait_for_function("(() => { const y=document.querySelector('#comparison').getBoundingClientRect().top; return y>=20 && y<30; })()")
    screenshot('ranking-comparison')
    assert page.locator('#comparison td').first.is_visible()
    host.get_by_role('button', name='收起', exact=True).click()
    assert not host.locator('#controls').is_visible()
    host.get_by_role('button', name='展开', exact=True).click()
    host.get_by_role('link', name='继续核对 D33 预期', exact=True).click()
    page.wait_for_function("CSS.highlights.has('course-current')")
    assert page.url.endswith('evaluation.html#D33-expected')
    assert 'missing' in marked()['text']
