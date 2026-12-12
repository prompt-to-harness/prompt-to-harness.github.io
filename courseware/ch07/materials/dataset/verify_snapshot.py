#!/usr/bin/env python3
"""Check a database built by build_snapshot.py against its cached source files.

  python3 verify_snapshot.py --db data/lerobot.v2.db [--old data/lerobot.db] [--same-as other.db]

Re-reads every cached task file with a separate, plain parser and compares it row by row
with `tasks` (text, task_index and its type, row number, extra fields); checks the lock,
the manifest, the counts and the real-data samples. --same-as compares the records of two
builds. Prints one line per check and exits non-zero if any check fails.
"""
import argparse
import hashlib
import io
import json
import sqlite3
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
TOWEL = 'RoboCOIN/Agilex_Cobot_Magic_fold_towel_brown'
DROID = 'jnogga/droid_success'
LIBERO = 'physical-intelligence/libero'
NO_TASKS_BEFORE = ['Embodied-AI-6/eval_act', 'Embodied-AI-6/eval_pi0.5', 'k1000dai/behavior1k-only-rgb',
                   'robot-learning-group47/eval_1_full_prompt_smolvla_blue_v2']


def ro(path):
    return sqlite3.connect(f'file:{Path(path).resolve()}?mode=ro', uri=True)


def same(a, b):
    return type(a) is type(b) and a == b


def source_rows(path):
    """(row, task_index, task, extra-dict) straight from the source file."""
    body = path.read_bytes()
    if path.suffix == '.jsonl':
        out = []
        for n, line in enumerate(body.decode('utf-8').split('\n')):
            if line.strip():
                obj = json.loads(line)
                out.append((n, obj.get('task_index'), obj['task'],
                            {k: v for k, v in obj.items() if k not in ('task', 'task_index')}))
        return out
    import pyarrow.parquet as pq
    t = pq.read_table(io.BytesIO(body)).to_pydict()
    col = 'task' if 'task' in t else '__index_level_0__'
    n_rows = len(t[col])
    return [(n, t['task_index'][n] if 'task_index' in t else None, t[col][n],
             json.loads(json.dumps({k: v[n] for k, v in t.items() if k not in (col, 'task_index')}, default=str)))
            for n in range(n_rows)]


def records_digest(db):
    h = hashlib.sha256()
    for table, order in (('datasets', 'id'), ('cameras', 'dataset_id, feature_key'),
                         ('tasks', 'dataset_id, source_file, source_row')):
        for row in db.execute(f'select * from {table} order by {order}'):
            h.update(json.dumps([table, [(type(v).__name__, v) for v in row]], ensure_ascii=False).encode())
    return h.hexdigest()


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--db', required=True)
    ap.add_argument('--manifest')
    ap.add_argument('--cache', default=str(HERE / 'data/raw'))
    ap.add_argument('--old', help='previous database: same dataset ids expected')
    ap.add_argument('--same-as', help='another build: same records expected')
    args = ap.parse_args()
    dbp = Path(args.db)
    manifest = json.loads(Path(args.manifest or dbp.with_suffix('.manifest.json')).read_text())
    lock = {e['id']: e for e in json.loads((HERE / 'datasets.lock.json').read_text())['datasets']}
    db, cache = ro(dbp), Path(args.cache)
    results = []

    def check(code, ok, detail):
        results.append(ok)
        print(f'{code} {"通过" if ok else "失败"}  {detail}')

    # T01 scope
    md = {d['id']: d for d in manifest['datasets']}
    bad_rev = [i for i, d in md.items() if d['revision'] != lock[i]['sha']]
    bad_rev += [i for i, r in db.execute('select id, revision from datasets') if r != lock[i]['sha']]
    ids = {r[0] for r in db.execute('select id from datasets')}
    detail = f'lock {len(lock)} 项，manifest {len(md)} 项，入库 {len(ids)} 个，revision 不符 {len(bad_rev)}'
    ok = set(md) == set(lock) and not bad_rev
    if args.old:
        old_ids = {r[0] for r in ro(args.old).execute('select id from datasets')}
        detail += f'；比旧库多 {sorted(ids - old_ids)}，少 {sorted(old_ids - ids)}'
        ok = ok and ids == old_ids
    check('T01', ok, detail)

    # T02/T03 row-by-row against the cached source files
    mismatched, checked_rows, files_bad = [], 0, []
    for did, tfile, status in db.execute("select id, (select source_file from tasks where dataset_id = id limit 1), "
                                         "tasks_status from datasets where tasks_status in ('ok', 'partial')"):
        if tfile is None:
            tfile = md[did]['tasks_file']
        f = cache / did / lock[did]['sha'] / tfile
        st = json.loads((f.parent / (f.name + '.status.json')).read_text())
        if hashlib.sha256(f.read_bytes()).hexdigest() != st['sha256'] or f.stat().st_size != st['bytes']:
            files_bad.append(did)
        src = source_rows(f)
        got = [(n, idx, task, json.loads(extra) if extra else {}) for n, idx, task, extra in db.execute(
            'select source_row, task_index, task, extra from tasks where dataset_id = ? order by source_row', (did,))]
        checked_rows += len(got)
        if status == 'ok':
            if len(src) != len(got) or not all(
                    s[0] == g[0] and same(s[1], g[1]) and same(s[2], g[2]) and s[3] == g[3] for s, g in zip(src, got)):
                mismatched.append(did)
        else:  # partial: every stored row must still match its source row
            by_row = {s[0]: s for s in src}
            if any(g[0] not in by_row or not same(by_row[g[0]][2], g[2]) for g in got):
                mismatched.append(did)
    check('T02', not mismatched and not files_bad,
          f'逐条对比 {checked_rows} 行；不一致的数据集 {mismatched}；缓存文件哈希不符 {files_bad}')
    odd = db.execute("select count(*) from tasks where task <> trim(task) or task like '%|%' or task = ''").fetchone()[0]
    types = dict(db.execute('select typeof(task_index), count(*) from tasks group by 1').fetchall())
    check('T03', not mismatched, f'原文逐字一致（含首尾空格、空字符串或 | 的 {odd} 行一并比对）；task_index 类型 {types}')

    # T05 counts
    bad_counts = db.execute("""select d.id from datasets d left join
        (select dataset_id, count(*) n, count(distinct task) t from tasks group by 1) s on s.dataset_id = d.id
        where (d.tasks_status in ('ok', 'partial') and (d.n_tasks is not s.n or d.n_task_texts is not s.t))
           or (d.tasks_status not in ('ok', 'partial') and (d.n_tasks is not null or s.n is not null))""").fetchall()
    mismatch = manifest['declared_vs_rows']
    check('T05', not bad_counts,
          f'n_tasks／n_task_texts 不符 {bad_counts}；声明数与源行数不同的数据集 {len(mismatch)} 个（列在 manifest）')

    # samples
    def one(sql, *p):
        return db.execute(sql, p).fetchall()
    s = []
    s.append(one('select task, task_index, source_file from tasks where dataset_id = ?', TOWEL)
             == [('Fold towels.', 0, 'meta/tasks.jsonl')])
    s.append(one('select n_tasks, n_task_texts, declared_total_tasks from datasets where id = ?', DROID)
             == [(53282, 51857, 53282)])
    s.append(one('select count(distinct task_index), min(task_index), max(task_index) from tasks where dataset_id = ?',
                 DROID) == [(53282, 0, 53281)])
    s.append(one('select codebase_version, n_tasks from datasets where id = ?', LIBERO)[0][0] == 'v2.0')
    before = {i: (md[i].get('tasks_status'), md[i]['files'].get('meta/tasks.jsonl', {}).get('detail'),
                  md[i]['files'].get('meta/tasks.parquet', {}).get('detail')) for i in NO_TASKS_BEFORE if i in md}
    check('样例', all(s), f'叠毛巾／DROID 计数／DROID 编号／libero v2.0：{s}；原来没有任务的 4 个：{before}')

    if args.same_as:
        a, b = records_digest(db), records_digest(ro(args.same_as))
        check('T07', a == b, f'记录摘要 {a[:16]} vs {b[:16]}')
    sys.exit(0 if all(results) else 1)


if __name__ == '__main__':
    main()
