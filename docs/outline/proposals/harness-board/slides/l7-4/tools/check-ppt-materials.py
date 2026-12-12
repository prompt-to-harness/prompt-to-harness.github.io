#!/usr/bin/env python3
"""核对P4实际材料、离线查询/局部机制和请求复制；不调用模型。"""
import hashlib
import json
import re
import sqlite3
import sys
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, unquote, urljoin, urlsplit
from playwright.sync_api import expect, sync_playwright
from ppt_locations import PAGES, direction, slide_scripts
from inspect_snapshot_check import check_browser as check_inspect_browser
from evaluation_source_check import check_browser as check_evaluation_browser
from recording_controller_check import check_browser as check_controller_browser
HERE=Path(__file__).resolve().parents[1]
ROOT=HERE.parents[5]
BOARD = HERE.parent.parent
sys.path.insert(0, str(ROOT / 'tools'))
from course_material_links import load_material_links, material_link

PRIVATE=ROOT/'ai-coding-resources/research/harness-engineering'
n=json.loads((HERE/'narration.json').read_text())
route=json.loads((HERE/'ppt-route.json').read_text())
registry = json.loads((BOARD / 'lesson-sources.json').read_text())
entry = next(entry for entry in registry['lessons'] if entry['id'] == 'P4')
material_source, material_links = load_material_links(BOARD, entry)
_, request_page = material_link(material_source, material_links, {'ref': 'operation-requests'}, HERE)
page_ids = {row['id'] for row in route}
assert page_ids and len(page_ids) == len(route), 'PPT 页 ID 必须唯一'
assert all('points' not in row for row in route)
# A material's entrance page is not the screen on which its narration is spoken.
segments=[s for item in n['items'] if item['kind']=='讲述' for s in item['segments']]
assert len({s['id'] for s in segments})==len(segments)
assert all(s['view']['page'] in PAGES for s in segments)
assert all('{{' not in direction(s) for s in segments)
# Establishing the eval follows the page order in the current route.
p4_1=n['items'][0]['segments']
assert [PAGES[s['view']['page']]['number'] for s in p4_1]==sorted(PAGES[s['view']['page']]['number'] for s in p4_1)
paragraph_count=sum(len(s['text']) for s in segments)
segment_count=len(segments)
scripts=json.loads((HERE/'script.json').read_text())
assert set(scripts) == page_ids
# The full narration uses one sentence per line. Its display line breaks
# do not have to be copied into the PPT's companion script.
ppt_text = {page: [part.replace('\n', '') for part in parts] for page, parts in scripts.items()}
for row in route:
 expected_parts = [part.replace('\n', '') for part in slide_scripts(n, row)]
 assert expected_parts and all(expected_parts) and ppt_text[row['id']] == expected_parts, row['id']
 if row.get('steps'):
  assert len(expected_parts) == len(row['steps']), row['id']
for segment in segments:
 if segment['view']['kind']!='ppt':
  joined = ''.join(ppt_text[segment['view']['page']])
  assert ''.join(segment['text']).replace('\n', '') not in joined, segment['id']
q=json.loads((ROOT/'courseware/ch07/materials/dataset/evals/queries.json').read_text())
db=ROOT/'courseware/ch07/materials/dataset/data/lerobot.db'
assert hashlib.sha256(db.read_bytes()).hexdigest()==q['snapshot_sha256']
c=sqlite3.connect(db.as_uri()+'?mode=ro',uri=True)
rows=c.execute((HERE/'materials/ranking.sql').read_text()).fetchall()
assert [list(r) for r in rows]==json.loads((HERE/'materials/ranking.json').read_text())
assert [r[0] for r in rows]==next(x['expected'] for x in q['queries'] if x['id']=='D01')
d33=next(x for x in q['queries'] if x['id']=='D33')
assert d33['expected']['answer']==[r[0] for r in rows] and d33['kind']=='partial'
# Historical sample and report are verified against archived raw records, not slide prose.
audit=PRIVATE/'case-audit-20261102'
# Three same-run historical traces support the coverage examples; no inference from names alone.
trace_samples={}
for case in ['D12','D32','D33']:
 raw=json.loads((audit/f'2026-11-01T07-58-08-00-00_{case}_epoch_1.json').read_text())['sample']
 assert raw['epoch']==1
 trace_samples[case]=[e['data'] for e in raw['events'] if e.get('event')=='info' and isinstance(e.get('data'),dict)]
def stages(case):return [e['stage'] for e in trace_samples[case]]
assert 'recall' in stages('D12') and 'task_judgments' in stages('D12') and 'query_sql' in stages('D12')
assert stages('D12').index('recall')<stages('D12').index('task_judgments')<stages('D12').index('query_sql')
assert 'recall' not in stages('D33') and 'query_sql' in stages('D33')
assert next(e['output'] for e in trace_samples['D33'] if e['stage']=='prepare_skipped')['reason']=='本题不需要任务证据，理解后直接进入查询'
assert 'query_sql' not in stages('D32') and 'answer' in stages('D32')
assert next(e['output'] for e in trace_samples['D32'] if e['stage']=='route_irrelevant')['remaining_goal_ids']==[]
sample=json.loads((audit/'2026-10-29T07-09-53-00-00_D14_epoch_1.json').read_text())['sample']
expected=set(json.loads(sample['target']));actual=set(sample['metadata']['result']['items'][0]['ids'])
assert (len(expected),len(actual),len(expected-actual))==(50,45,5)
events=[x['data'] for x in sample['events'] if x.get('event')=='info' and isinstance(x.get('data'),dict)]
assert not any('CloseDrawer' in json.dumps(x['input']) for x in events if x['stage']=='prepare_judge')
summary=next(x for x in json.loads((audit/'evaluation-summary.json').read_text()) if x['key']=='C')
assert len(summary['rows'])==34 and sum(x['passed'] for x in summary['rows'])==82 and sum(x['total'] for x in summary['rows'])==102
fts=sqlite3.connect(':memory:')
fts.execute("CREATE VIRTUAL TABLE tasks USING fts5(task, tokenize='porter unicode61')")
fts.executemany('INSERT INTO tasks VALUES (?)',[('CloseDrawer',),('Close Drawer',)])
assert fts.execute("SELECT task FROM tasks WHERE tasks MATCH 'drawer'").fetchall()==[('Close Drawer',)]
assert c.execute("SELECT count(*) FROM tasks WHERE task='CloseDrawer'").fetchone()[0]>0
class Handler(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass


def open_local_material(page, base_url, reference):
    _, href = material_link(material_source, material_links, reference, HERE)
    parts = urlsplit(href)
    if parts.scheme or parts.netloc:
        return None
    response = page.goto(urljoin(base_url, href), wait_until='domcontentloaded')
    # Moving to another anchor in the same document does not issue a request.
    assert response is None or response.ok, (reference['ref'], href, response.status)
    return parts.path, unquote(parts.fragment)


def check_iteration_canvas(page):
    shot = parse_qs(urlsplit(page.url).query)['shot'][0]
    expect(page.locator('#stage')).to_have_attribute('data-step-id', shot)
    expect(page.locator('.step-btn.active')).to_have_attribute('data-step-id', shot)
    expect(page.locator('a[href*="codex-replay.html"]')).to_have_count(0)
    if shot == 'overview':
        expect(page.locator('.case-overview strong')).to_have_text([
            'D14 抽屉漏查', '叠毛巾超时与漏查',
        ])
        for button in page.locator('.case-overview button').all():
            destination = button.get_attribute('data-shot')
            button.click()
            expect(page.locator('#stage')).to_have_attribute('data-step-id', destination)
            expect(page.locator('.case-board.active .case-flow > li')).to_have_count(4)
            page.get_by_role('button', name='全景', exact=True).click()
        return

    board = page.locator('.case-board.active')
    expect(board.locator('.case-flow > li')).to_have_count(4)
    if shot == 'd14-index':
        expect(board.locator('.embed-box')).to_be_hidden()
        expect(board).to_contain_text('0/5 → 5/5')
        return

    stops = {
        'd14-analysis': [
            ('评测分析', 'd14-analysis', '20 次，涉及 11 道题'),
            ('评分', 'd14-score', '命中 45/50'),
            ('轨迹与分词', 'd14-trace', '传给模型的原文里没有 CloseDrawer'),
            ('代码与测试', 'd14-diff', '改后 5/5'),
        ],
        'recall-arch': [
            ('初版超时', 'recall-timeout', '仅判完 768 条'),
            ('缩词试验', 'recall-delword', '32 / 43'),
            ('同题复测', 'recall-retest', '43 / 45（95.6%）'),
        ],
    }
    evidence = board.locator('.embed-box')
    for label, anchor, result in stops[shot]:
        evidence.get_by_role('button', name=label, exact=True).click()
        section = evidence.frame_locator('iframe').locator(f'#{anchor}.active')
        expect(section).to_be_visible()
        expect(section).to_contain_text(result)
    link = evidence.get_by_role('link', name='新窗口 ↗')
    with page.expect_popup() as opened:
        link.click()
    detail = opened.value
    destination = f'#{anchor}'
    detail.wait_for_url(f'**/*{destination}')
    expect(detail.locator(destination)).to_be_in_viewport()
    detail.close()
    expect(page.locator('#stage')).to_have_attribute('data-step-id', shot)
    expect(page.locator('#stage')).to_have_js_property('scrollTop', 0)


def check_r3_inspect(page, reference, fragment):
    ident = reference['ref']
    if ident == 'inspect-r3-samples':
        expect(page.locator('body')).to_contain_text(re.compile(r'34\s*x\s*3\s+samples'), timeout=12000)
        expect(page.locator('body')).to_contain_text('0.804')
    elif ident == 'inspect-r3-d14-scoring':
        expect(page.locator('body')).to_contain_text('Sample D14 (Epoch 1)', timeout=12000)
        expect(page.locator('body')).to_contain_text('命中 45/50')
    else:
        stages = {
            'inspect-r3-d14-understand': 'understand',
            'inspect-r3-d14-scope': 'scope_sql',
            'inspect-r3-d14-transcript': 'prepare_judge',
        }
        event = parse_qs(urlsplit(fragment).query)['event'][0]
        panel = page.locator(f'#event-panel-{event}')
        expect(panel).to_be_visible(timeout=12000)
        assert json.loads(panel.locator('pre').inner_text())['stage'] == stages[ident], ident


REPLAY_EVIDENCE = {
    's2-analysis-overview': [('#s2-analysis-overview + table', '20'), ('#s2-analysis-overview + table', '11')],
    's2-analysis-priority': [('#s2-analysis-priority + p', 'D31'), ('#s2-analysis-priority ~ table', 'D14')],
    's2b-d14-compare': [('#s2b-d14-compare', 'D14'), ('#s2b-d14-compare + .agent-turn', '三次差异完全相同')],
    's2b-d14-locate': [('#s2b-d14-locate', 'G1-WBC'), ('#s2b-d14-locate + .agent-turn', '均无 CloseDrawer')],
    's2b-d14-local-check': [('#s2b-d14-local-check', 'CloseDrawer'), ('#s2b-d14-local-check + .agent-turn', 'Close Drawer 命中')],
    's3-d14-result': [('#s3-d14-result', '6 行')],
}


def check_replay_stop(page, fragment):
    anchor = page.locator(f'#{fragment}')
    expect(anchor).to_be_in_viewport()
    for selector, text in REPLAY_EVIDENCE[fragment]:
        expect(page.locator(selector).first).to_contain_text(text)


def check_run_samples(page, ref):
    sample_counts = {
        'iteration-smoke-report': (2, '2 samples'),
        'iteration-baseline-report': (102, '34 x 3 samples'),
        'stage-smoke-test': (5, '5 samples'),
    }
    rows, dataset = sample_counts[ref]
    expect(page.get_by_text(f'{rows} rows', exact=True)).to_be_visible(timeout=12000)
    expect(page.get_by_text(dataset, exact=True)).to_be_visible()
    if ref == 'stage-smoke-test':
        expect(page.get_by_text('19.0 sec', exact=True)).to_be_visible()
        expect(page.get_by_role('gridcell', name='C', exact=True)).to_have_count(5)
    else:
        scorer = page.get_by_role('row').filter(has_text='dev_scorer')
        accuracy = '1.0' if ref == 'iteration-smoke-report' else '0.775'
        expect(scorer.get_by_role('cell', name=accuracy, exact=True)).to_be_visible()
        if ref == 'iteration-smoke-report':
            for question in ('D01', 'D33'):
                row = page.get_by_role('row').filter(has=page.get_by_role('gridcell', name=question, exact=True))
                expect(row.get_by_role('gridcell', name='C', exact=True)).to_be_visible()


def check_baseline_stops(page, local):
    prompts = {
        'codex-replay-smoke': ['实际跑 D01、D33 各一次', 'HTTP 429'],
        'codex-replay-baseline': ['34 题，每题 3 次，并发 2', '完整保留全部成功、失败与错误'],
    }
    baseline = next(item for item in n['items'] if item['id'] == 'P4-2')
    for segment in baseline['segments']:
        view = segment['view']
        if view['kind'] == 'ppt':
            continue
        ref = view['ref']
        path, fragment = open_local_material(page, local, {'ref': ref})
        if ref.startswith('evalset-'):
            question = next(question for question in q['queries'] if ref == f'evalset-{question["id"].lower()}')
            ident = question['id']
            assert path.endswith('/evaluation.html') and fragment == f'{ident}-raw', ref
            status = page.locator('#material-navigation #status')
            expect(status).to_have_text(f'{ident} · 完整题目 · 原文')
            highlighted = page.evaluate('''() => {
                const [range] = CSS.highlights.get('course-current');
                return {text: range.toString(), top: range.getBoundingClientRect().top};
            }''')
            assert 40 <= highlighted['top'] <= 55 and json.loads(highlighted['text']) == question, ref
        elif ref == 'ranking-sql':
            expect(page.locator('#overview pre')).to_be_in_viewport()
            expect(page.locator('#comparison tbody tr').last).to_be_in_viewport()
        elif ref in prompts:
            prompt = page.locator(f'#{fragment}.active .prompt-text')
            expect(prompt).to_be_in_viewport()
            for phrase in prompts[ref]:
                expect(prompt).to_contain_text(phrase)
        else:
            check_run_samples(page, ref)


server=ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=str(ROOT)))
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}'
local=base+'/'+str(HERE.relative_to(ROOT))+'/'
with sync_playwright() as p:
 browser=p.chromium.launch();context=browser.new_context(permissions=['clipboard-read','clipboard-write']);page=context.new_page()
 # Preserve the complete source text and navigate only from floating controls.
 check_evaluation_browser(page,local)
 # Walk every floating stop over the unchanged native Inspect viewer.
 check_inspect_browser(page,base)
 check_controller_browser(page,base,local)
 check_baseline_stops(page,local)
 for item in n['items']:
  if item['kind']!='讲述':
   continue
  for s in item['segments']:
   for reference in s.get('materials',[]):
    location = open_local_material(page, local, reference)
    if location is None:
     continue
    path, fragment = location
    if reference['ref'] == 'stage-smoke-test':
     check_run_samples(page, reference['ref'])
    elif 'workflow-iteration-canvas.html' in path:
     check_iteration_canvas(page)
    elif 'inspect-view-20261029/' in path:
     check_r3_inspect(page, reference, fragment)
    elif fragment in REPLAY_EVIDENCE:
     check_replay_stop(page, fragment)
    elif fragment and not fragment.startswith('case='):
     node = page.locator('[id="'+fragment+'"]')
     assert node.count()==1, (s['id'], reference['ref'], node.count())
     assert len(node.inner_text())>15, (s['id'], reference['ref'])
    elif fragment.startswith('case='):
     page.wait_for_timeout(600)
     assert 'D14' in page.locator('body').inner_text()
    else:assert 'D01' in page.locator('body').inner_text()
   if 'prompt' in s:
    anchor=s['prompt']['id']
    page.goto(urljoin(local, f'{request_page}#{anchor}'))
    block=page.locator('[id="'+anchor+'"]')
    assert block.locator('pre').inner_text()==s['prompt']['text']
    block.get_by_role('button',name='复制请求').click()
    assert page.evaluate('navigator.clipboard.readText()')==s['prompt']['text']
    assert block.locator('[role=status]').inner_text()=='已复制'
    page.evaluate("() => { window.savedWrite = navigator.clipboard.writeText; navigator.clipboard.writeText=async()=>{throw new Error('denied')}; }")
    block.get_by_role('button',name='复制请求').click()
    assert '复制失败' in block.locator('[role=status]').inner_text()
    page.evaluate('() => { navigator.clipboard.writeText = window.savedWrite; }')
 # Compare displayed trace outputs with raw saved events, including the boundary answer.
 for case in ['D12','D32','D33']:
  page.goto(base+'/ai-coding-resources/research/harness-engineering/case-audit-20261102/recording-html/'+f'2026-11-01T07-58-08-00-00_{case}_epoch_1.html')
  for number,event in enumerate(trace_samples[case],1):
   if event['type']=='code' and event['stage'] in ['recall','task_judgments','query_sql','prepare_skipped','route_irrelevant']:
    block=page.locator(f'#e{number:03d}')
    assert event['stage'] in block.inner_text()
    displayed=[json.loads(pre.text_content()) for pre in block.locator('pre').all()]
    assert event['output'] in displayed
 # PPT-only entrances reuse verified source materials without changing narration.
 for row in route:
  for reference in row.get('links',[]) + row.get('primary_links',[]) + row.get('refs',[]):
   location = open_local_material(page, local, reference)
   if location is None:
    continue
   path, fragment = location
   if reference['ref'] in ('iteration-smoke-report', 'stage-smoke-test'):
    check_run_samples(page, reference['ref'])
   elif fragment == 'C':
    report=page.locator('#C')
    assert 'D14' in report.inner_text() and '82' in report.inner_text()
   elif 'p4-iteration-20261103/' in path:
    if fragment:
     text=page.locator('[id="'+fragment+'"]').inner_text()
     expected_text={
      'bindings-setup':'两次交互都没有turn.completed',
      's0-baseline.v2':'run_eval.py',
      's1-evaluate':'每题 3 次',
      'bindings-analysis':'18次未通过',
      'bindings-gaps':'候选版同题同条件完整复测',
     }
     assert expected_text[fragment] in text
    else:
     assert '79 次通过' in page.locator('body').inner_text()
     assert page.locator('tr').count()==35
     assert page.locator('td a').count()==102
     assert '包含 error 的运行 14 次' in page.locator('body').inner_text()
   elif 'workflow-iteration-canvas.html' in path:
    check_iteration_canvas(page)
   elif 'inspect-view-20261101/' in path:
    page.wait_for_function("() => document.querySelector('#course-navigation')?.shadowRoot.querySelector('#status').textContent === 'D12 · 原问题 · INPUT 原文'")
    assert '/sample/D12/1/transcript' in page.url
   elif 'inspect-view-20261029/' in path:
    check_r3_inspect(page, reference, fragment)
   elif '2026-10-29T07-09-53-00-00_D14_epoch_1.html' in path:
    assert len(page.locator('[id="'+fragment+'"]').inner_text())>15
   elif 'p4-history-method-20261103/' in path:
    assert 'CloseDrawer' in page.locator('[id="'+fragment+'"]').inner_text()
   elif fragment in REPLAY_EVIDENCE:
    check_replay_stop(page, fragment)
   elif 'p4-r5-gaps-20261206/' in path:
    text=page.locator('[id="'+fragment+'"]').inner_text() if fragment else page.locator('body').inner_text()
    assert any(k in text for k in ('D14','searchable','5 / 5','run_eval.py','102')), reference['ref']
   elif 'ranking.html' in path:
    assert [x.inner_text() for x in page.locator('td:first-child').all()]==[r[0] for r in rows]
   else:
    assert 'D01' in page.locator('body').inner_text() and 'D33' in page.locator('body').inner_text()
 # Newly exported details must show the saved original output, not a reconstructed answer.
 iteration=PRIVATE/'l7-dryrun/p4-iteration-20261103'
 recording=base+'/'+str(iteration.relative_to(ROOT))+'/recording/'
 for ident,event_number in [('D09-1',8),('D14-1',58)]:
  raw=json.loads((iteration/f'recording/baseline/{ident}.json').read_text())
  page.goto(recording+f'baseline/{ident}.html#overview')
  assert raw['input'] in page.locator('#overview').inner_text()
  assert page.locator('#overview .reply').inner_text()==raw['output']['choices'][0]['message']['content']
  events=[e['data'] for e in raw['events'] if e.get('event')=='info' and isinstance(e.get('data'),dict) and e['data'].get('stage')]
  assert json.loads(page.locator(f'#e{event_number:03} pre').text_content())==events[event_number-1]
 page.goto(recording+'index.html#reply-s1.1')
 assert '中断或未完成' in page.locator('[id="reply-s1.1"]').inner_text()
 assert '100/102' in page.locator('[id="reply-s1.1"]').inner_text()
 page.goto(local+'materials/ranking.html')
 assert [x.inner_text() for x in page.locator('td:first-child').all()]==[r[0] for r in rows]
 assert [x.inner_text() for x in page.locator('[data-expected]').all()]==next(x['expected'] for x in q['queries'] if x['id']=='D01')
 browser.close()
server.shutdown()
print(f'PASS: {segment_count}处真实画面与{paragraph_count}段正文；PPT配套稿仅含本页讲解；排名SQL、原记录、局部分词、材料定位及7个请求复制')
