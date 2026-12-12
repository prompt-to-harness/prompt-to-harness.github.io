#!/usr/bin/env python3
"""Prepare teaching evidence from archived runs and read-only data; no model calls."""
import hashlib
import html
import importlib.util
import json
import shutil
import sqlite3
from collections import Counter
from pathlib import Path

HERE = Path(__file__).resolve().parents[1]
ROOT = HERE.parents[5]
PRIVATE = ROOT / 'ai-coding-resources/research/harness-engineering'
SOURCE = PRIVATE / 'case-audit-20261102'
OUT = SOURCE / 'p4-teaching'
DB = ROOT / 'courseware/ch07/materials/dataset/data/lerobot.db'
PRODUCT = PRIVATE / 'l7-dryrun/r5/direct-v1'
CASE = '2026-10-29T07-09-53-00-00_D14_epoch_1'


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def prepare_diagnosis_input():
    """Copy raw inputs, without giving the analysis agent our prepared answer."""
    target = OUT / 'diagnosis-input'
    target.mkdir(exist_ok=True)
    sources = [(DB, 'data.sqlite')]
    sources.extend((SOURCE / f'2026-10-29T07-09-53-00-00_D14_epoch_{epoch}.json',
                    f'D14_epoch_{epoch}.json') for epoch in (1, 2, 3))
    files = []
    for source, name in sources:
        fingerprint = sha(source)
        destination = target / name
        if not destination.exists() or sha(destination) != fingerprint:
            shutil.copyfile(source, destination)
        assert sha(destination) == fingerprint == sha(source), 'Source changed during copy'
        files.append(dict(file=name, source=str(source.relative_to(ROOT)),
                          sha256=fingerprint, bytes=destination.stat().st_size))
    manifest = dict(
        purpose='历史 D14 分析输入；只读使用，脚本及输出写到旁边的 diagnosis-work/',
        prepared='2026-11-03', files=files,
        database_identity='本次教学数据库的固定副本，非已恢复的十月二十九日数据库归档。',
        run_identity='十月二十九日历史 C 的 D14 三次原始运行，字段保持原样。',
        limits=['历史完整源码未恢复，不能据当前源码还原当时行为。',
                '备课分析、答案讲解和局部实验结论未放入输入目录。',
                '此包只供诊断方法示范，不是当前版本的完整迭代基线。'])
    (target / 'manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n')


def main():
    OUT.mkdir(exist_ok=True)
    prepare_diagnosis_input()
    archived = json.loads((SOURCE / (CASE + '.json')).read_text())
    sample = archived['sample']
    events = [e['data'] for e in sample['events']
              if e.get('event') == 'info' and isinstance(e.get('data'), dict)]
    expected = set(json.loads(sample['target']))
    actual = set(sample['metadata']['result']['items'][0]['ids'])
    missing = sorted(expected - actual)
    spec = importlib.util.spec_from_file_location('p4_taskindex', PRODUCT / 'taskindex.py')
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    data = sqlite3.connect(DB.resolve().as_uri() + '?mode=ro', uri=True)
    query = 'SELECT DISTINCT task FROM tasks WHERE dataset_id=? AND task LIKE ? ORDER BY task'
    camera_query = 'SELECT camera FROM cameras WHERE dataset_id=? ORDER BY camera'
    scope = {r['dataset_id'] for r in events[7]['output']['rows']}
    yes_cameras = {r['value'] for r in events[5]['output']['summary']['yes']}
    checks = []
    for dataset in missing:
        texts = [r[0] for r in data.execute(query, (dataset, '%drawer%'))]
        cameras = [r[0] for r in data.execute(camera_query, (dataset,))]
        # A local mechanism check on actual stored texts, not a replay of the product.
        fts = sqlite3.connect(':memory:')
        for name in ('raw', 'split'):
            fts.execute(f"CREATE VIRTUAL TABLE {name} USING fts5(task, tokenize='porter unicode61')")
        fts.executemany('INSERT INTO raw VALUES (?)', [(t,) for t in texts])
        fts.executemany('INSERT INTO split VALUES (?)', [(module.searchable(t),) for t in texts])
        counts = {name: fts.execute(f"SELECT count(*) FROM {name} WHERE {name} MATCH ?", ('drawer',)).fetchone()[0]
                  for name in ('raw', 'split')}
        example = 'CloseDrawer' if 'CloseDrawer' in texts else texts[0]
        checks.append(dict(dataset=dataset, in_recorded_scope=dataset in scope,
                           confirmed_cameras=sorted(set(cameras) & yes_cameras),
                           raw_example=example, indexed_example=module.searchable(example),
                           matching_texts=counts))
        fts.close()
    data.close()
    rounds = []
    for run in json.loads((SOURCE / 'evaluation-summary.json').read_text()):
        if run['key'] not in ('C', 'E'):
            continue
        distribution = Counter(row['passed'] for row in run['rows'])
        rounds.append(dict(key=run['key'], log=run['log'], questions=len(run['rows']),
                           passed=sum(r['passed'] for r in run['rows']),
                           total=sum(r['total'] for r in run['rows']),
                           passes_per_question=dict(sorted(distribution.items())),
                           rows=run['rows']))
    evidence = dict(
        prepared='2026-11-02', source=archived['source_log'], sample=CASE,
        sample_sha256=sha(SOURCE / (CASE + '.json')), database_sha256=sha(DB),
        code_sha256=sha(PRODUCT / 'taskindex.py'), sql=dict(tasks=query, cameras=camera_query),
        input=sample['input'], expected_count=len(expected), actual_count=len(actual),
        missing=missing, extra=sorted(actual - expected), checks=checks,
        trace_locations={f'e{i + 1:03d}': e['stage'] for i, e in enumerate(events)},
        close_drawer_sent_to_judge=any('CloseDrawer' in json.dumps(e['input'], ensure_ascii=False)
                                      for e in events if e['stage'] == 'prepare_judge'),
        rounds=rounds,
        limits=['FTS5 对照是本轮只读机制检查，非历史开发现场或完整产品复测。',
                '历史召回事件只记数量；未保存完整候选清单。原文、模型实际输入和局部检查共同支持诊断。',
                '当前代码已有拆词处理；不能在当前成品上把它重复添加成新修改。',
                '没有同条件单项修改的完整复测与去留记录，不宣称总体涨分。'])
    assert len(missing) == 5 and len(actual) == 45 and len(expected) == 50
    assert all(c['in_recorded_scope'] and c['confirmed_cameras'] for c in checks)
    assert all(c['matching_texts']['raw'] == 0 and c['matching_texts']['split'] > 0 for c in checks)
    (OUT / 'evidence.json').write_text(json.dumps(evidence, ensure_ascii=False, indent=2) + '\n')
    esc = html.escape
    rows = ''.join('<tr>' + ''.join(f'<td>{esc(str(c[k]))}</td>' for k in
                   ('dataset', 'confirmed_cameras', 'raw_example', 'indexed_example', 'matching_texts')) + '</tr>' for c in checks)
    trace = '../recording-html/' + CASE + '.html'
    links = ' · '.join(f'<a href="{trace}#{anchor}">{label}</a>' for anchor, label in
                       [('overview', '问题与回答'), ('e002', '理解结果'), ('e006', '摄像头判断'),
                        ('e008', '检索范围'), ('e013', '召回'), ('e014', '语义判断输入'), ('e023', '查询结果')])
    body = f'''<h1>从结果遗漏追到证据入口</h1><p>历史运行：2026-10-29，D14 第一次。下方解释是备课分析，原始事件保持独立。</p>
<p>{links}</p><h2>先确认具体差异</h2><p>预期 {len(expected)} 个，实际 {len(actual)} 个；少了 {len(missing)} 个，没有多出。</p>
<h2>沿记录检查，再补一个局部验证</h2><p>这些数据集在当次检索范围内，且有被判定为 yes 的手腕摄像头。真实任务原文含连写单词；两次语义判断请求里均没有 CloseDrawer。</p>
<p>下表用只读快照中的原文检查同一种 FTS5 分词方式，并对照当前代码的拆词函数。只验证输入能否被 drawer 检索，不代表产品已经答对。</p>
<div class="table"><table><tr><th>遗漏的数据集</th><th>当次确认的摄像头</th><th>原文例子</th><th>拆词后</th><th>匹配原文数</th></tr>{rows}</table></div>
<h2>把诊断写成可验证的修改</h2><p>已证实：这些连写原文在原始分词下匹配不到 drawer，模型未收到 CloseDrawer。修改候选：在索引入口通用地拆开连写单词，同时保留原文供模型判断。</p>
<p>局部预期：相同查询能召回这些原文，普通分词仍可用。产品复测：检查原问题的中间证据与最终结果，再看整套题和成本；此处不预填成功结果。</p>
<ul>{''.join('<li>' + esc(x) + '</li>' for x in evidence['limits'])}</ul>
<p><a href="evidence.json">计算结果、SQL 与来源指纹</a> · <a href="../recording-html/evaluation.html#C">这次历史评测的整批结果</a> · <a href="/docs/outline/proposals/harness-board/#P4">回第四节内容路线</a></p>'''
    style = '<style>body{font:18px/1.8 system-ui;max-width:1100px;margin:32px auto;padding:20px;color:#243042;background:#f5f4ed}a{color:#087d78}td,th{border:1px solid #aaa;padding:10px;text-align:left;vertical-align:top;overflow-wrap:anywhere}table{border-collapse:collapse;width:100%}.table{overflow:auto}h1{font-size:30px}h2{font-size:23px}</style>'
    (OUT / 'diagnosis.html').write_text('<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>第四节单题诊断材料</title>' + style + body + '</html>')
    print(json.dumps({'case': CASE, 'missing': len(missing), 'mechanism_checks': len(checks),
                      'rounds': [{k: r[k] for k in ('key', 'passed', 'total', 'passes_per_question')} for r in rounds]}, ensure_ascii=False))


if __name__ == '__main__':
    main()
