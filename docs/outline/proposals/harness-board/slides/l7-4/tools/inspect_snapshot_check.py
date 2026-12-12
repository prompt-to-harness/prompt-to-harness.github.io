"""Verify the unchanged native viewer, complete source log and floating stops."""
import json
from hashlib import sha256
from pathlib import Path

HERE = Path(__file__).resolve().parents[1]
ROOT = HERE.parents[5]
OUT = ROOT / 'ai-coding-resources/research/harness-engineering/case-audit-20261102/inspect-view-20261101'
PRIVATE = ROOT / 'ai-coding-resources/research/harness-engineering'
R3_LOG = '2026-10-29T07-09-53-00-00_lerobot-dev_8S4n4Mu9AnKRSgmgAV8Kme'
TAG = '<script src="course-navigation.js" defer></script>\n'


def digest(path):
    return sha256(path.read_bytes()).hexdigest()


def check_files():
    manifest = json.loads((OUT/'snapshot-manifest.json').read_text())
    source = ROOT/manifest['source']
    assert digest(source) == manifest['source_sha256']
    assert digest(OUT/'source'/source.name) == manifest['source_sha256']
    assert digest(OUT/'index.html') == manifest['native_index_sha256']
    assert (OUT/'recording.html').read_text().replace(TAG,'') == (OUT/'index.html').read_text()
    for asset, expected in manifest['assets'].items():
        assert digest(OUT/asset) == expected, asset
    exported = OUT/'logs'/(source.stem+'.json')
    assert digest(exported) == manifest['export_sha256']
    assert (OUT/'course-navigation.js').read_bytes() == (HERE/'materials/inspect-navigation.js').read_bytes()
    assert (OUT/'course-navigation.css').read_bytes() == (HERE/'materials/inspect-navigation.css').read_bytes()
    assert (OUT/'course-highlight.css').read_bytes() == (HERE/'materials/inspect-highlight.css').read_bytes()
    for name in ['recording-link.js', 'recording-controller.html', 'recording-controller.js', 'recording-controller.css']:
        assert (OUT/name).read_bytes() == (HERE/'materials'/name).read_bytes()
    stops = json.loads((OUT/'course-stops.json').read_text())
    requested = json.loads((HERE/'materials/inspect-stops.json').read_text())
    assert [{k:s[k] for k in r} for s,r in zip(stops,requested,strict=True)] == requested
    all_segments = [s for item in json.loads((HERE/'narration.json').read_text())['items'] for s in item.get('segments', [])]
    used_stops = [s['snapshot_stop'] for s in all_segments if 'snapshot_stop' in s]
    assert set(used_stops) <= {s['id'] for s in stops}
    assert all(s['text'] and (s.get('screen') or s.get('view', {}).get('page')) for s in all_segments)
    return source, exported, stops


def check_source():
    from inspect_ai.log import read_eval_log
    source, exported, stops = check_files()
    raw = read_eval_log(str(source), resolve_attachments=True)
    saved = read_eval_log(str(exported), resolve_attachments=True)
    assert raw.model_dump(mode='json') == saved.model_dump(mode='json')
    assert len(saved.samples) == 102 and {s.epoch for s in saved.samples} == {1,2,3}
    for stop in stops:
        if 'event' in stop:
            sample=next(s for s in saved.samples if s.id==stop['sample'] and s.epoch==1)
            event=next(e for e in sample.events if e.uuid==stop['event'])
            assert event.data['stage']==stop['stage'] and stop['part'] in event.data
    print('PASS: Inspect完整日志102条往返相等；原生HTML与全部assets未改，10处定位来自原事件UUID')
    r3_source = PRIVATE / 'l7-dryrun/r5/direct-v1/evals/logs' / f'{R3_LOG}.eval'
    r3_export = PRIVATE / 'case-audit-20261102/inspect-view-20261029/logs' / f'{R3_LOG}.json'
    original = read_eval_log(str(r3_source), resolve_attachments=True)
    exported = read_eval_log(str(r3_export), resolve_attachments=True)
    assert original.model_dump(mode='json') == exported.model_dump(mode='json')
    assert len(exported.samples) == 102 and {sample.epoch for sample in exported.samples} == {1, 2, 3}
    print('PASS: 7.3.3 Inspect 原始第 3 轮和浏览器 JSON 的 102 条样本完整一致')


def check_browser(page, base, screenshots=None):
    _, _, stops = check_files()
    url=base+'/'+str(OUT.relative_to(ROOT))+'/recording.html?stop=d12-question'
    page.set_viewport_size({'width':1440,'height':900})
    page.goto(url)
    host=page.locator('#course-navigation')
    for i,stop in enumerate(stops):
        if i:host.get_by_role('button',name='下一处',exact=True).click()
        page.wait_for_function("text => document.querySelector('#course-navigation')?.shadowRoot.querySelector('#status').textContent === text",arg=stop['label']+' · '+(stop.get('part','INPUT'))+' 原文')
        assert f'/sample/{stop["sample"]}/1/transcript' in page.url
        if 'event' in stop:
            block=page.locator('#event-panel-'+stop['event'])
            assert stop['stage'] in block.inner_text()
            field=block.locator('span').filter(has_text='"'+stop['part']+'"').first
            box=field.bounding_box()
            assert 110 < box['y'] < 650, (stop['id'],box)
            # Display is Inspect's own original info event, including the output.
            event=json.loads(block.locator('pre').inner_text())
            assert event['stage']==stop['stage']
            assert event['output']
        else:
            page.get_by_text('Input',exact=True).wait_for(state='visible')
        highlight=page.evaluate("""() => {
            const marks=CSS.highlights.get('course-current');
            const range=marks && [...marks][0];
            const parent=range?.startContainer.parentElement;
            return {count:marks?.size, text:range?.toString(), native:!!parent?.closest('#app'),
                event:parent?.closest('[id^="event-panel-"]')?.id,
                background:parent && getComputedStyle(parent,'::highlight(course-current)').backgroundColor};
        }""")
        assert highlight['count']==1 and highlight['native'], (stop['id'],highlight)
        assert highlight['background']=='rgb(255, 241, 184)', highlight
        if 'event' in stop:
            assert highlight['event']=='event-panel-'+stop['event'], highlight
            # The marked JSON contains exactly this field, with its full value.
            assert json.loads('{'+highlight['text']+'}')=={stop['part']:event[stop['part']]}
        else:
            label=page.get_by_text('Input',exact=True)
            assert highlight['text']==label.evaluate('(e)=>e.nextElementSibling.textContent')
        if screenshots:
            Path(screenshots).mkdir(exist_ok=True,parents=True)
            page.screenshot(path=str(Path(screenshots)/(stop['id']+'.png')))
        assert host.evaluate('(e)=>getComputedStyle(e).position') == 'fixed'
    host.get_by_role('button',name='收起',exact=True).click()
    assert not host.locator('#controls').is_visible()
    assert page.locator('#app').is_visible()
    assert page.evaluate("CSS.highlights.get('course-current').size") == 1
    host.get_by_role('button',name='展开',exact=True).click()
    # Reload keeps the selected stop; moving backwards uses the same native app.
    page.reload()
    page.wait_for_function("() => document.querySelector('#course-navigation')?.shadowRoot.querySelector('#status').textContent === 'D32 · 回答原文 · output 原文'")
    host.get_by_role('button',name='上一处',exact=True).click()
    page.wait_for_function("() => document.querySelector('#course-navigation')?.shadowRoot.querySelector('#status').textContent === 'D32 · 范围分流 · output 原文'")
    # Repositioning must preserve native content, not add wrappers or markup.
    original=page.locator('#app').inner_html()
    host.get_by_role('button',name='重新定位',exact=True).click()
    page.wait_for_function("() => document.querySelector('#course-navigation')?.shadowRoot.querySelector('#status').textContent === 'D32 · 范围分流 · output 原文'")
    assert page.locator('#app').inner_html()==original
    assert page.evaluate("CSS.highlights.get('course-current').size") == 1
    page.evaluate("location.hash = location.hash.replace('/transcript', '/messages')")
    page.wait_for_function("!CSS.highlights.has('course-current')")


if __name__=='__main__':
    check_source()
