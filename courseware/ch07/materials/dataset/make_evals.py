#!/usr/bin/env python3
"""Compute expected answers from the snapshot and write the two eval files.

  evals/queries.json   development set from evals/source.json, given to students at the eval step
  heldout.json         held-out set, written next to the private heldout-source.json; it is kept
                       out of the public repo and never given to Codex

Neither output contains the SQL. Run after build_snapshot.py build:
  python3 make_evals.py [--db data/lerobot.db] [--heldout-source PATH]
"""
import argparse
import json
import sqlite3
from pathlib import Path

HERE = Path(__file__).resolve().parent
PRIVATE = HERE.parents[3] / 'ai-coding-resources/research/harness-engineering/evals'


def answer(db, q):
    if q['kind'] == 'unanswerable':
        return q['reason']
    if q['kind'] == 'subjective':
        return {'criterion_stated': True}
    if q['kind'] == 'partial':
        return {'answer': answer(db, {**q, 'kind': q['answer_kind']}), 'missing': q['missing']}
    rows = list(q['ids']) if 'ids' in q else [r[0] for r in db.execute(q['sql'])]
    if q['kind'] == 'value':
        assert len(rows) == 1, (q['id'], rows)
        v = rows[0]
        return int(v) if isinstance(v, float) and v.is_integer() else v
    return sorted(rows) if q['kind'] == 'set' else rows


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--db', default='data/lerobot.db')
    ap.add_argument('--heldout-source', default=str(PRIVATE / 'heldout-source.json'))
    args = ap.parse_args()
    src = json.loads((HERE / 'evals/source.json').read_text())
    snap = json.loads((HERE / 'manifest.json').read_text())
    db = sqlite3.connect(HERE / args.db)
    held = Path(args.heldout_source)
    parts = [(src['dev'], HERE / 'evals/queries.json')]
    if held.exists():
        parts.append((json.loads(held.read_text())['heldout'], held.parent / 'heldout.json'))
    else:
        print(f'no {held}, held-out set skipped')
    for items, path in parts:
        out = []
        for q in items:
            if q.get('not_in_set'):
                continue
            item = {'id': q['id'], 'category': src['categories'][q['cat']], 'kind': q['kind'], 'query': q['query']}
            if q.get('answer_kind'):
                item['answer_kind'] = q['answer_kind']
            if q.get('scope'):
                item['scope'] = q['scope']
            if q.get('missing'):
                item['missing'] = q['missing']
            for key in ('accept', 'reject', 'optional', 'accept_reason'):
                if q.get(key):
                    item[key] = q[key]
            item['expected'] = answer(db, q)
            out.append(item)
            size = len(item['expected']) if isinstance(item['expected'], list) else item['expected']
            print(f"{q['id']} {q['cat']} {q['kind']:6} {size!s:>8}  {q['query']}")
        doc = {
            'snapshot_sha256': snap['sha256'],
            'snapshot_records_sha256': (HERE / 'snapshot.records.sha256').read_text().strip(),
            'kinds': src['kinds'],
            'queries': out,
        }
        path.write_text(json.dumps(doc, ensure_ascii=False, indent=1) + '\n')


if __name__ == '__main__':
    main()
