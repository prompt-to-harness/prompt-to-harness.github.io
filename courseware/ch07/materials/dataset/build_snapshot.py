#!/usr/bin/env python3
"""Build the frozen LeRobot metadata snapshot used by lessons 7–9.

Two steps, so the snapshot is reproducible:

  lock   list LeRobot-tagged datasets on the Hugging Face Hub (top N by downloads) and
         record each one's id, revision sha and listing fields in datasets.lock.json.
         Run this only when the course decides to move to a new snapshot.
  build  read datasets.lock.json, fetch meta/info.json and the task file of every
         dataset at its locked revision, and write the database plus its manifest.

Usage:
  python3 build_snapshot.py lock --top 400
  python3 build_snapshot.py build [--out data/lerobot.db] [--cache data/raw] [--offline] [--ids A,B]

Every row of the upstream task file becomes one row of `tasks`, with its task_index,
file and row number; nothing is merged by text. Source files are cached byte for byte
under --cache, so --offline rebuilds the same database without the network.
The build writes to a temporary file and refuses to overwrite an existing --out; the
manifest goes next to the database (manifest.json for the default path).

v3.0 datasets keep their tasks in meta/tasks.parquet, which needs pyarrow
(pip install pyarrow); build stops without it.
"""
import argparse
import concurrent.futures as cf
import hashlib
import io
import json
import os
import sqlite3
import sys
import time
import urllib.error
import urllib.request
from datetime import date
from pathlib import Path

HERE = Path(__file__).resolve().parent
LOCK = HERE / 'datasets.lock.json'
HUB = 'https://huggingface.co'
DEFAULT_OUT = 'data/lerobot.db'
TASK_FILES = ('meta/tasks.jsonl', 'meta/tasks.parquet')

SCHEMA = """
create table datasets(
  id text primary key, author text, license text, downloads int, likes int,
  last_modified text, robot_type text, fps real, total_episodes int, total_frames int,
  codebase_version text, n_cameras int, tags text, n_tasks int,
  n_task_texts int, declared_total_tasks int, revision text, tasks_status text,
  papers text, features text);
create table cameras(dataset_id text, camera text, feature_key text,
  primary key(dataset_id, feature_key));
create table tasks(dataset_id text, task text, task_index, source_file text, source_row int, extra text,
  primary key(dataset_id, source_file, source_row)) without rowid;
"""


def fetch_url(url, *, tries=5):
    """Return (status, body, detail): ok, missing (404), denied (401/403) or error."""
    detail = None
    for i in range(tries):
        try:
            with urllib.request.urlopen(url, timeout=60) as r:
                return 'ok', r.read(), None
        except urllib.error.HTTPError as e:
            if e.code == 404:
                return 'missing', None, 'HTTP 404'
            if e.code in (401, 403):
                return 'denied', None, f'HTTP {e.code}'
            detail = f'HTTP {e.code}'
        except Exception as e:  # timeouts, resets, DNS
            detail = f'{type(e).__name__}: {e}'
        time.sleep(2 * (i + 1))
    return 'error', None, detail


class Source:
    """Fetches files of one dataset revision, through the byte-for-byte cache."""

    def __init__(self, cache, did, sha, offline):
        self.dir = cache / did / sha
        self.did, self.sha, self.offline = did, sha, offline
        self.log = {}

    def get(self, path):
        f, st = self.dir / path, self.dir / (path + '.status.json')
        if st.exists():
            rec = json.loads(st.read_text())
            body = f.read_bytes() if rec['status'] == 'ok' else None
            if body is not None and hashlib.sha256(body).hexdigest() != rec['sha256']:
                raise SystemExit(f'cache corrupted: {f}')
        elif self.offline:
            rec, body = {'status': 'error', 'detail': 'not in cache (--offline)'}, None
        else:
            status, body, detail = fetch_url(f'{HUB}/datasets/{self.did}/resolve/{self.sha}/{path}')
            rec = {'status': status, 'detail': detail}
            if body is not None:
                rec.update(bytes=len(body), sha256=hashlib.sha256(body).hexdigest())
            if status != 'error':  # errors are retried on the next build, not cached
                f.parent.mkdir(parents=True, exist_ok=True)
                if body is not None:
                    f.write_bytes(body)
                st.write_text(json.dumps(rec) + '\n')
        self.log[path] = rec
        return rec['status'], body


def parse_jsonl(body):
    """Rows of a tasks.jsonl as (row, task_index, task, extra); bad lines go to errors."""
    rows, errors = [], []
    try:
        text = body.decode('utf-8')
    except UnicodeDecodeError as e:
        return [], [f'not utf-8: {e}']
    lines = text.split('\n')
    for n, line in enumerate(lines):
        if not line.strip():
            if n < len(lines) - 1 or line:  # the empty string after a final newline is not a line
                errors.append(f'line {n}: blank line')
            continue
        try:
            obj = json.loads(line)
        except ValueError as e:
            errors.append(f'line {n}: {e}')
            continue
        if not isinstance(obj, dict) or not isinstance(obj.get('task'), str):
            errors.append(f'line {n}: no string "task" field')
            continue
        rest = {k: v for k, v in obj.items() if k not in ('task', 'task_index')}
        rows.append((n, obj.get('task_index'), obj['task'], json.dumps(rest, ensure_ascii=False) if rest else None))
    return rows, errors


def parse_parquet(body):
    """Rows of a tasks.parquet; raises ValueError for a column layout we do not know."""
    import pyarrow.parquet as pq
    table = pq.read_table(io.BytesIO(body))
    cols = table.column_names
    text_col = 'task' if 'task' in cols else ('__index_level_0__' if '__index_level_0__' in cols else None)
    if text_col is None:
        raise ValueError(f'no task column in {cols}')
    data = table.to_pydict()
    rows, errors = [], []
    for n in range(table.num_rows):
        task = data[text_col][n]
        if not isinstance(task, str):
            errors.append(f'row {n}: task is {type(task).__name__}')
            continue
        rest = {k: data[k][n] for k in cols if k not in (text_col, 'task_index')}
        rows.append((n, data['task_index'][n] if 'task_index' in data else None, task,
                     json.dumps(rest, ensure_ascii=False, default=str) if rest else None))
    return rows, errors


def read_tasks(src):
    """(status, file, rows, errors). Only a confirmed 404 moves on to the other file format."""
    for path in TASK_FILES:
        status, body = src.get(path)
        if status == 'missing':
            continue
        if status != 'ok':
            return status, path, [], []
        try:
            rows, errors = (parse_jsonl if path.endswith('.jsonl') else parse_parquet)(body)
        except Exception as e:
            return 'unsupported', path, [], [f'{type(e).__name__}: {e}']
        return ('partial' if errors else 'ok'), path, rows, errors
    return 'missing', None, [], []


def fetch(entry, cache, offline):
    did, sha = entry['id'], entry['sha']
    if entry['gated']:
        return {'id': did, 'revision': sha, 'info_status': 'gated', 'files': {}}, None, None
    src = Source(cache, did, sha, offline)
    status, body = src.get('meta/info.json')
    result = {'id': did, 'revision': sha, 'info_status': status}
    info = None
    if status == 'ok':
        try:
            info = json.loads(body)
        except ValueError as e:
            result['info_status'], result['info_error'] = 'unsupported', str(e)
    tasks = None
    if info is not None:
        tstatus, tfile, rows, errors = read_tasks(src)
        result.update(tasks_status=tstatus, tasks_file=tfile, errors=errors[:20], n_errors=len(errors))
        tasks = (tstatus, tfile, rows)
    result['files'] = src.log
    return result, info, tasks


def get_json(url):
    status, body, detail = fetch_url(url)
    return json.loads(body) if status == 'ok' else None


def cmd_lock(args):
    url = f'{HUB}/api/datasets?filter=LeRobot&sort=downloads&direction=-1&limit={args.top}&full=true'
    listing = get_json(url)
    if not listing:
        sys.exit('could not list datasets')
    entries = []
    for x in listing:
        if x.get('private') or x.get('disabled'):
            continue
        entries.append({
            'id': x['id'], 'sha': x.get('sha'), 'gated': bool(x.get('gated')),
            'downloads': x.get('downloads'), 'likes': x.get('likes'),
            'last_modified': (x.get('lastModified') or '')[:10], 'tags': x.get('tags', []),
        })
    LOCK.write_text(json.dumps({'locked_on': date.today().isoformat(), 'query': url, 'datasets': entries},
                               ensure_ascii=False, indent=1) + '\n')
    print(f'{len(entries)} datasets locked -> {LOCK.name}')


INDEX_FEATURES = {'timestamp', 'frame_index', 'episode_index', 'index', 'task_index'}


def signal_features(info):
    """Non-media, non-index features (actions, states, ...) with shape and per-dimension names, as JSON."""
    out = {k: {'shape': v.get('shape'), 'names': v.get('names')}
           for k, v in info.get('features', {}).items()
           if isinstance(v, dict) and v.get('dtype') not in ('video', 'image') and k not in INDEX_FEATURES}
    return json.dumps(out, ensure_ascii=False, separators=(',', ':')) if out else None


def resolve(p):
    return Path(p) if Path(p).is_absolute() else HERE / p


def cmd_build(args):
    try:
        import pyarrow  # noqa: F401
    except ImportError:
        sys.exit('pyarrow is needed for v3.0 task lists (pip install pyarrow)')
    lock = json.loads(LOCK.read_text())
    entries = lock['datasets']
    if args.ids:
        wanted = args.ids.split(',')
        entries = [e for e in entries if e['id'] in wanted]
        if len(entries) != len(wanted):
            sys.exit(f'not in the lock: {sorted(set(wanted) - {e["id"] for e in entries})}')
    out, cache = resolve(args.out), resolve(args.cache)
    manifest_path = HERE / 'manifest.json' if out == resolve(DEFAULT_OUT) else out.with_suffix('.manifest.json')
    if out.exists():
        sys.exit(f'{out} exists; build to a new path and replace it yourself once it is checked')
    out.parent.mkdir(parents=True, exist_ok=True)
    tmp = out.with_name(out.name + '.tmp')
    if tmp.exists():
        tmp.unlink()
    db = sqlite3.connect(tmp)
    db.executescript(SCHEMA)
    per_dataset = []
    with cf.ThreadPoolExecutor(16) as ex:
        for entry, (result, info, tasks) in zip(entries, ex.map(lambda e: fetch(e, cache, args.offline), entries)):
            per_dataset.append(result)
            if info is None:
                continue
            tstatus, tfile, rows = tasks
            keys = sorted((k for k, v in info.get('features', {}).items()
                           if isinstance(v, dict) and v.get('dtype') in ('video', 'image')),
                          key=lambda k: (k.split('.')[-1], k))
            lic = next((t.split(':', 1)[1] for t in entry['tags'] if t.startswith('license:')), None)
            tags = [t for t in entry['tags'] if ':' not in t and t != 'LeRobot']
            papers = [t.split(':', 1)[1] for t in entry['tags'] if t.startswith('arxiv:')]
            has_rows = tstatus in ('ok', 'partial')
            texts = len({r[2] for r in rows})
            result.update(rows=len(rows), texts=texts, declared=info.get('total_tasks'))
            db.execute('insert into datasets values(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)', (
                entry['id'], entry['id'].split('/')[0], lic, entry['downloads'], entry['likes'],
                entry['last_modified'], info.get('robot_type'), info.get('fps'), info.get('total_episodes'),
                info.get('total_frames'), info.get('codebase_version'), len(keys), ','.join(tags),
                len(rows) if has_rows else None, texts if has_rows else None, info.get('total_tasks'),
                entry['sha'], tstatus, ','.join(papers) or None, signal_features(info)))
            db.executemany('insert into cameras values(?,?,?)', [(entry['id'], k.split('.')[-1], k) for k in keys])
            db.executemany('insert into tasks values(?,?,?,?,?,?)',
                           [(entry['id'], task, idx, tfile, n, extra) for n, idx, task, extra in rows])
    db.commit()
    counts = {t: db.execute(f'select count(*) from {t}').fetchone()[0] for t in ('datasets', 'cameras', 'tasks')}
    counts['datasets_with_tasks'] = db.execute('select count(distinct dataset_id) from tasks').fetchone()[0]
    counts['distinct_task_texts'] = db.execute('select count(distinct task) from tasks').fetchone()[0]
    db.close()
    status_counts = {}
    for r in per_dataset:
        key = f'tasks:{r["tasks_status"]}' if 'tasks_status' in r else f'info:{r["info_status"]}'
        status_counts[key] = status_counts.get(key, 0) + 1
    manifest = {
        'snapshot_of': lock['locked_on'], 'built_on': date.today().isoformat(),
        'lock_sha256': hashlib.sha256(LOCK.read_bytes()).hexdigest(),
        'script_sha256': hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
        'offline': args.offline, 'subset': bool(args.ids),
        'status': status_counts, 'rows': counts,
        'sha256': hashlib.sha256(tmp.read_bytes()).hexdigest(),
        'declared_vs_rows': [{'id': r['id'], 'declared': r['declared'], 'rows': r['rows']} for r in per_dataset
                             if r.get('tasks_status') == 'ok' and r.get('declared') != r.get('rows')],
        'note': 'tasks keeps every upstream row; n_tasks = rows, n_task_texts = distinct texts, '
                'declared_total_tasks = info.json total_tasks; datasets: the ones whose info.json was read',
        'datasets': per_dataset,
    }
    os.replace(tmp, out)
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=1) + '\n')
    print(json.dumps({k: manifest[k] for k in ('status', 'rows', 'sha256')}, ensure_ascii=False, indent=1))
    print(f'-> {out}\n-> {manifest_path}')


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest='cmd', required=True)
    lk = sub.add_parser('lock')
    lk.add_argument('--top', type=int, default=400)
    bd = sub.add_parser('build')
    bd.add_argument('--out', default=DEFAULT_OUT)
    bd.add_argument('--cache', default='data/raw', help='byte-for-byte copies of the fetched source files')
    bd.add_argument('--offline', action='store_true', help='read only from --cache')
    bd.add_argument('--ids', help='comma-separated dataset ids to build (a trial subset)')
    args = ap.parse_args()
    {'lock': cmd_lock, 'build': cmd_build}[args.cmd](args)


if __name__ == '__main__':
    main()
