#!/usr/bin/env python3
"""Independently check saved P3 records and produce a small public facts index."""
import hashlib
import json
import sqlite3
from pathlib import Path

ROOT = Path(__file__).resolve().parents[7]
SOURCE = ROOT / 'ai-coding-resources/research/harness-engineering/l7-dryrun/p3-practice-20261104'

def sha(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()

def main():
    source = json.loads((SOURCE / 'source-manifest.json').read_text())
    database = ROOT / source['database']
    assert sha(database) == source['database_sha256']
    for name, digest in source['files'].items():
        assert sha(SOURCE / 'product' / name) == digest, name
    con = sqlite3.connect(database.resolve().as_uri() + '?mode=ro', uri=True)
    con.row_factory = sqlite3.Row
    run = SOURCE / 'run-01'
    audit, facts = {}, {}
    for key in ['local', 'task', 'rank', 'partial', 'outside']:
        path = run / 'results' / (key + '.json')
        result = json.loads(path.read_text())
        stages = [r['stage'] for r in result['trace']]
        row = {'calls': result['calls_used'], 'events': len(stages), 'stages': stages,
               'source_sha256': sha(path), 'errors': result.get('errors', []), 'stop': result.get('stop_reason')}
        assert not row['errors'] and not row['stop']
        if key == 'local':
            assert result['join']['identifiers_complete_unique']
            assert [(r['text_id'], r['judgment']) for r in result['local_output']['judgments']] == [('t523', 'yes'), ('t865', 'no')]
            row['source_associations'] = {r['text_id']: len(r['dataset_ids']) for r in result['join']['rows']}
        else:
            row['counts'] = [i['count'] for i in result['items']]
            row['statuses'] = [i['status'] for i in result['items']]
            row['corrections'] = result['corrections_used']
            if key in ['rank', 'partial']:
                n = 3 if key == 'rank' else 5
                sql = f'SELECT id, downloads FROM datasets WHERE downloads IS NOT NULL ORDER BY downloads DESC,id LIMIT {n}'
                expected = [dict(x) for x in con.execute(sql)]
                assert result['items'][0]['ids'] == [x['id'] for x in expected]
                row['independent_sql'] = {'sql': sql, 'rows': expected, 'matches': True}
            if key == 'task':
                ids = result['items'][0]['ids']
                sql = 'SELECT id,fps FROM datasets WHERE id IN (' + ','.join('?' for _ in ids) + ')'
                rows = [dict(x) for x in con.execute(sql, ids)]
                assert len(rows) == len(ids) and all(x['fps'] == 30 for x in rows)
                row['independent_fps_sql'] = {'sql': sql, 'parameters': ids, 'rows': rows}
                row['coverage'] = {k:v for k,v in result['task_progress']['i1'].items()
                                   if k in ['priority_texts','completed','skipped','partial_concept_datasets','tail_judged']}
                row['manual_review'] = '已读20条实际判断及原文；未检查未召回和未判断原文，不宣称完整召回。'
            if key == 'rank':
                assert 'prepare_skipped' in stages
            if key == 'outside':
                assert not set(stages) & {'query', 'query_sql', 'check'}
        facts[key] = row
        audit[key] = {'question': result['question'], **row}
    con.close()
    audit['ppt_observation'] = {
        'changed_since_start': [p for p,h in source['PPT_frozen'].items() if sha(ROOT / p) != h],
        'note': '本轮运行器、审计器和回放构建器均不写PPT；工作区并行变化保留，不以本轮脚本回滚。'}
    (SOURCE / 'audit.json').write_text(json.dumps(audit, ensure_ascii=False, indent=2) + '\n')
    (SOURCE / 'record-hashes.json').write_text(json.dumps({str(p.relative_to(SOURCE)):sha(p) for p in run.rglob('*') if p.is_file()}, indent=2) + '\n')
    material = Path(__file__).resolve().parents[1] / 'materials/practice-facts.json'
    logs = sorted((run / 'logs').glob('*.eval'))
    assert len(logs) == 1
    material.write_text(json.dumps({'date': '2026-11-04', 'database_sha256': source['database_sha256'],
                                   'scope': '五项演练，未计算准确率；全量原记录私有保存。',
                                   'inspect_log': {'file': logs[0].name, 'sha256': sha(logs[0]), 'bytes': logs[0].stat().st_size},
                                   'cases': facts}, ensure_ascii=False, indent=2) + '\n')
    print('Checked source, snapshot, local identifiers, independent rank SQL, task fps and route exits; saved facts index.')

if __name__ == '__main__':
    main()
