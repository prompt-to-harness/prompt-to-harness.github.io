#!/usr/bin/env python3
"""Verify the restored material path without issuing fresh model requests."""
from io import BytesIO
from pathlib import Path
from runpy import run_path
from types import SimpleNamespace
import hashlib
import json
import os
import pty
import select
import sqlite3
import subprocess
import time
import tokenize
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parents[1]
ROOT = HERE.parents[5]
PRIVATE = ROOT / 'ai-coding-resources/research/harness-engineering/l7-dryrun/p3-practice-20261104'
DB = PRIVATE.parent / 'r5/holdout-20261102/lerobot.db'
G1_ORIGINAL = PRIVATE.parent / 'p3-build-checkpoints-20261202'
G1_PROJECT = PRIVATE.parent / '7-2-workflow-snapshots/01-g1-minimal'
G1 = G1_PROJECT / 'workflow.py'
ORIGIN = 'http://127.0.0.1:8841'
BASE = ORIGIN + '/docs/outline/proposals/harness-board/slides/l7-3/'

def sha(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()


def source_tokens(source):
    return [(token.type, token.string) for token in tokenize.tokenize(BytesIO(source).readline)
            if token.type not in {tokenize.COMMENT, tokenize.NL}]


def main():
    source = json.loads((PRIVATE / 'source-manifest.json').read_text())
    assert sha(DB) == source['database_sha256']
    con = sqlite3.connect(DB.resolve().as_uri() + '?mode=ro', uri=True)
    con.row_factory = sqlite3.Row
    for name in ['g1-query-result.json', 'conditions-query-result.json', 'so-confirmed-query-result.json']:
        obj = json.loads((HERE / 'materials' / name).read_text())
        statements = [s.strip() for s in obj['sql'].split(';') if s.strip()]
        results = [[dict(r) for r in con.execute(s)] for s in statements]
        if name.startswith('so-confirmed'):
            assert results[0] == obj['rows'] and len(results[0]) == obj['count']
        else:
            assert results == obj['results'], name
    con.close()
    snapshot = json.loads((G1_PROJECT / 'snapshot.json').read_text())
    assert snapshot['database_sha256'] == source['database_sha256']
    for name in ('run.py', 'workflow.py', 'demo-query.sql', 'query-result.json'):
        assert sha(G1_PROJECT / name) == snapshot['files'][name]
    demo_sql = (G1_PROJECT / 'demo-query.sql').read_text()
    sql_without_notes = '\n'.join(line for line in demo_sql.splitlines() if not line.startswith('--'))
    assert sql_without_notes.strip() == (HERE / 'materials/g1-query.sql').read_text().strip()
    assert (G1_PROJECT / 'query-result.json').read_bytes() == (HERE / 'materials/g1-query-result.json').read_bytes()
    original_workflow = subprocess.check_output(
        ['git', '-C', str(G1_ORIGINAL), 'show', f"{snapshot['source_revision']}:workflow.py"]
    )
    # 录课用工作副本可以加注释，改写 Prompt、SQL 和节点代码仍须与快照一致。
    assert source_tokens(original_workflow) == source_tokens(G1.read_bytes())
    workflow = run_path(str(G1))
    g1_records = json.loads((HERE / 'materials/g1-query-result.json').read_text())['results'][1]
    query = workflow['query']({'robot_keyword': 'G1'}, None, SimpleNamespace(db=DB))
    assert query['datasets'] == g1_records and query['dataset_count'] == len(g1_records) == 115
    # Exercise a real interactive SQLite PTY: paste the read-only query and Enter.
    pid, master = pty.fork()
    if pid == 0:
        os.execvp('sqlite3', ['sqlite3', '-readonly', '-json', str(DB)])
    output = b''
    try:
        os.write(master, b"SELECT count(*) AS dataset_count FROM datasets WHERE lower(robot_type) LIKE '%g1%';\n")
        end = time.monotonic() + 10
        while time.monotonic() < end and b'[{"dataset_count":115}]' not in output:
            if select.select([master], [], [], .2)[0]:
                output += os.read(master, 65536)
    finally:
        # A dedicated terminal session prevents SQLite's signal handler affecting the preview server.
        os.close(master)
        try:
            os.kill(pid, 9)
        except ProcessLookupError:
            pass
        os.waitpid(pid, 0)
    assert b'[{"dataset_count":115}]' in output
    for key in ['local', 'task', 'rank', 'partial', 'outside']:
        raw = json.loads((PRIVATE / 'run-01/results' / (key + '.json')).read_text())
        case = json.loads((PRIVATE / 'replay' / ('p3-20261104-' + key + '.json')).read_text())
        assert raw == case['result']
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        page = b.new_page()
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        for suffix in ('', '/run.py', '/workflow.py', '/demo-query.sql', '/query-result.json'):
            denied = page.request.post(ORIGIN + '/__demo/g1-project' + suffix,
                                       headers={'Origin': 'https://example.invalid'}, data={})
            assert denied.status == 403
        unknown = page.request.post(ORIGIN + '/__demo/g1-project/other.py',
                                    headers={'Origin': ORIGIN}, data={})
        assert unknown.status == 404
        page.goto(BASE + 'materials/practice.html#recordings')
        page.context.grant_permissions(['clipboard-read', 'clipboard-write'])
        page.locator('#commands .copy').click()
        assert '--ids local' in page.evaluate('navigator.clipboard.readText()')
        for key in ['local', 'task', 'rank', 'partial', 'outside']:
            page.goto(BASE + f'materials/practice-replay.html#case=p3-20261104-{key}&event=0&tab=input')
            page.wait_for_selector('#course-case')
            assert page.locator('#course-case').input_value() == 'p3-20261104-' + key
            assert page.evaluate('workflowPanel.events.size') == len(json.loads((PRIVATE / 'run-01/results' / (key+'.json')).read_text())['trace'])
            if key == 'local':
                assert 't523 · yes' in page.locator('#results').inner_text()
                assert page.locator('#case-return').get_attribute('href').endswith('step=0#ptask')
                page.locator('.wf-tabs').get_by_role('button', name='输出', exact=True).click()
                assert page.locator('.wf-payload').count() == 1
        page.goto(BASE + 'materials/practice-replay.html#case=p3-20261104-task&event=24&tab=output')
        page.wait_for_selector('#course-case')
        assert page.locator('#course-case').input_value() == 'p3-20261104-task'
        event = page.evaluate('workflowPanel.events.get(workflowPanel.focusEvent)')
        recorded = json.loads((PRIVATE / 'run-01/results/task.json').read_text())['results']['r1']['rows']
        assert event['stage'] == 'query_sql'
        assert event['output']['row_count'] == len(recorded) == 21
        assert event['output']['rows'] == recorded
        assert all(row['dataset_id'] and row['source'] for row in recorded)
        page.goto(BASE + 'materials/spec.html?back=ptask&step=0#evidence')
        assert page.locator('section.current').get_attribute('id') == 'evidence'
        assert not errors, errors
        b.close()
    print('Verified: G1 Prompt and parameterized query, original SQL lists, real terminal paste/Enter, replay and SPEC materials.')

if __name__ == '__main__':
    main()
