#!/usr/bin/env python3
"""Install the verified student snapshot or rebuild it from Hugging Face."""

import argparse
import gzip
import hashlib
import json
import os
import shutil
import sqlite3
import tempfile
from contextlib import closing
from pathlib import Path
from types import SimpleNamespace

from build_snapshot import HERE, cmd_build
from verify_snapshot import records_digest


def check_snapshot(db_path):
    expected = json.loads((HERE / 'manifest.json').read_text(encoding='utf-8'))
    actual = json.loads(db_path.with_suffix('.manifest.json').read_text(encoding='utf-8'))
    if actual['lock_sha256'] != expected['lock_sha256']:
        raise SystemExit('锁定清单与课程快照不一致。')
    if actual['rows'] != expected['rows']:
        before = {row['id']: row for row in expected['datasets']}
        for row in actual['datasets']:
            original = before[row['id']]
            for key in ('info_status', 'tasks_status'):
                if original.get(key) != row.get(key):
                    print(f"{row['id']} · {key} {original.get(key, '—')} → {row.get(key, '—')}")
        count = actual['rows']['datasets']
        reference = expected['rows']['datasets']
        raise SystemExit(f'快照计数不一致（本次 {count}，课程 {reference}），未写出练习数据库。')
    with closing(sqlite3.connect(db_path.as_uri() + '?mode=ro', uri=True)) as db:
        digest = records_digest(db)
    if digest != (HERE / 'snapshot.records.sha256').read_text(encoding='utf-8').strip():
        raise SystemExit('快照计数相同，记录内容有差异，未写出练习数据库。')
    return digest


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--out', type=Path, default=Path('data/lerobot.db'),
                        help='path relative to the practice project')
    parser.add_argument('--rebuild', action='store_true',
                        help='rebuild from the original Hugging Face files')
    parser.add_argument('--offline-cache', type=Path,
                        help='read an existing local cache without accessing Hugging Face')
    args = parser.parse_args()
    out = args.out.expanduser().absolute()
    if out.exists() or out.is_symlink():
        parser.error(f'{out} 已经存在，请指定新路径。')

    out.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix='.lerobot-', dir=out.parent) as directory:
        scratch = Path(directory)
        db_path = scratch / 'snapshot.db'
        if args.rebuild or args.offline_cache:
            cache = args.offline_cache.expanduser().resolve() if args.offline_cache else scratch / 'raw'
            cmd_build(SimpleNamespace(out=str(db_path), cache=str(cache),
                                      offline=args.offline_cache is not None, ids=None))
            digest = check_snapshot(db_path)
            print(f'课程快照记录校验通过 · SHA-256 {digest}')
        else:
            archive = HERE / 'lerobot.db.gz'
            if not archive.is_file():
                parser.error(f'找不到课程快照 {archive}，请重新获取课程仓库或本地版。')
            try:
                with gzip.open(archive, 'rb') as source, db_path.open('wb') as target:
                    shutil.copyfileobj(source, target)
            except (EOFError, OSError) as error:
                parser.error(f'解压课程快照失败：{error}')
            expected = json.loads((HERE / 'manifest.json').read_text(encoding='utf-8'))
            with db_path.open('rb') as database:
                digest = hashlib.file_digest(database, 'sha256').hexdigest()
            if digest != expected['sha256']:
                parser.error('课程快照 SHA-256 校验失败，请重新获取课程仓库或本地版。')
            print(f'课程快照文件校验通过 · SHA-256 {digest}')

        # The verified file stays on the same filesystem. Creating a hard link
        # publishes it without replacing a file created by a concurrent run.
        try:
            os.link(db_path, out)
        except FileExistsError:
            parser.error(f'{out} 已经存在，请指定新路径。')

    print(f'练习数据库已写入 {out}')


if __name__ == '__main__':
    main()
