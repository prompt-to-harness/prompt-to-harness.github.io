#!/usr/bin/env python3
"""Read the archived Inspect file and verify the newly bound historical material.

No product import, eval runner, network request, or model call is used.
"""
import hashlib
import json
from pathlib import Path

from inspect_ai.log import read_eval_log

ROOT = Path(__file__).resolve().parents[5]
WORK = ROOT / 'ai-coding-resources/research/harness-engineering/l7-dryrun/p4-iteration-20261103'
REPO = WORK / 'runs/l7-p4a/repo'
OUT = WORK / 'recording/baseline'


def read(path):
    return json.loads(path.read_text())


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def check_inspect_export(source, original, viewer):
    exported = viewer / 'logs' / source.with_suffix('.json').name
    assert exported.name in read(viewer / 'logs/listing.json')
    actual = read_eval_log(exported, resolve_attachments=True)
    assert actual.model_dump(mode='json') == original.model_dump(mode='json'), source.name


summary = read(OUT / 'summary.json')
source = ROOT / summary['source_log']
assert sha(source) == summary['source_sha256'] == '1fda24273d4091843505142fc6a3c3b32c236f468c250eb23f368a441b7ddba7'
log = read_eval_log(source, resolve_attachments=True)
assert log.status == 'success' and log.eval.config.epochs == 3
assert summary['started'] == log.stats.started_at and summary['completed'] == log.stats.completed_at
samples = log.samples
assert len(samples) == 102 and len({s.id for s in samples}) == 34
assert len({(s.id, s.epoch) for s in samples}) == 102
rows = {(row['id'], row['epoch']): row for row in summary['rows']}
passed = []
for sample in samples:
    raw = sample.model_dump(mode='json', exclude_none=False)
    assert read(OUT / f'{sample.id}-{sample.epoch}.json') == raw
    row = rows[(sample.id, sample.epoch)]
    score = next(iter(sample.scores.values())).value
    result = sample.metadata['result']
    assert row['score'] == score and row['passed'] == (score == 'C')
    assert row['status'] == [item['status'] for item in result['items']]
    assert row['calls'] == result['calls_used']
    assert row['error'] == bool(sample.error)
    if score == 'C':
        passed.append(sample)
assert len(passed) == summary['passed'] == 79
assert [sum(s.epoch == epoch for s in passed) for epoch in [1, 2, 3]] == [29, 24, 26]
assert sum('error' in r['status'] for r in rows.values()) == summary['product_error_runs'] == 14
assert sum('uncertain' in r['status'] for r in rows.values()) == summary['uncertain_runs'] == 2
assert sum(r['error'] for r in rows.values()) == summary['errors'] == 0
assert sum(r['calls'] for r in rows.values()) == summary['calls'] == 640
partial = read(REPO / 'artifacts/baseline/failure-evidence.json')
assert len(partial) == 33 and sum(not r['correct'] for r in partial) == 18
covered = {(r['id'], r['epoch']) for r in partial}
missing = {key for key, row in rows.items() if not row['passed'] and key not in covered}
assert missing == {('D28', 3), ('D30', 3), ('D31', 3), ('D34', 3), ('D35', 3)}

manifest = read(REPO / 'artifacts/baseline/input-manifest.json')
assert len(manifest['files']) == 21
for item in manifest['files']:
    assert sha(REPO / item['path']) == item['sha256'], item['path']
assert manifest['runtime_config']['epochs'] == 3
for name in ['workflow.py', 'model.py', 'prompts.py', 'execution_trace.py',
             'ask.py', 'server.py', 'store.py', 'taskindex.py']:
    assert sha(REPO / name) == sha(WORK.parent / 'r5/holdout-20261102/product' / name)
    assert sha(REPO / name) == sha(WORK.parent / 'p3-practice-20261104/product' / name)
for line in (WORK / 'prompts.lock').read_text().splitlines():
    path, digest = line.split()
    assert sha(WORK / path) == digest
records = [json.loads(line) for line in (WORK / 'runs/l7-p4a/log/s1.1.jsonl').read_text().splitlines()]
assert not any(r['type'] == 'turn.completed' for r in records)
assert not (WORK / 'runs/l7-p4a/log/s1.1.answer.md').exists()
assert not (REPO / 'artifacts/baseline/ANALYSIS.md').exists()
assert not (REPO / 'artifacts/baseline/sample-index.json').exists()
assert not list((REPO / 'artifacts/baseline/reports').iterdir())
assert 'Ran 49 tests' in (REPO / 'artifacts/baseline/offline-tests.txt').read_text()
assert (REPO / 'artifacts/baseline/offline-tests.txt').read_text().strip().endswith('OK')
smoke = read(WORK / 'recording/smoke/summary.json')
assert (smoke['total'], smoke['passed'], smoke['calls']) == (2, 2, 9)
smoke_source = ROOT / smoke['source_log']
smoke_log = read_eval_log(smoke_source, resolve_attachments=True)
assert sha(smoke_source) == smoke['source_sha256']
assert {(s.id, s.epoch) for s in smoke_log.samples} == {('D01', 1), ('D33', 1)}
assert all(next(iter(s.scores.values())).value == 'C' for s in smoke_log.samples)
for sample in smoke_log.samples:
    assert read(WORK / f'recording/smoke/{sample.id}-{sample.epoch}.json') == sample.model_dump(mode='json', exclude_none=False)
viewer = WORK / 'recording/inspect'
check_inspect_export(smoke_source, smoke_log, viewer)
check_inspect_export(source, log, viewer)

stage = WORK.parent / 'p4-r5-gaps-20261206/gap2-stage-eval'
stage_source = stage / 'logs/2026-12-06T08-35-38-00-00_r5-stage1-understand-5q_VouH4nur5CoAQAbp3BhDBZ.eval'
assert sha(stage_source) == '751a946214e2d72643ad1a927bd3c2275b8935e1de46bdb06f2e8a03b3da5a34'
stage_log = read_eval_log(stage_source, resolve_attachments=True)
assert {(s.id, s.epoch) for s in stage_log.samples} == {(name, 1) for name in ('D01', 'D14', 'D32', 'D34', 'D35')}
assert all(next(iter(s.scores.values())).value == 'C' for s in stage_log.samples)
check_inspect_export(stage_source, stage_log, stage / 'inspect')
print('PASS: 历史原Inspect与102个导出样本逐项一致；79/102、14个产品error、2个uncertain；21项输入及3份实际请求指纹；局部证据缺5次；未完成交接状态')
print('PASS: 三份 Inspect 原生日志与原始归档完整一致，两题冒烟 2/2、完整基线 79/102、单阶段快测 5/5')
