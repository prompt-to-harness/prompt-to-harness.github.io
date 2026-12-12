#!/usr/bin/env python3
"""Prepare the student snapshot and open the local R5 product."""

import argparse
import os
import subprocess
import sys
from pathlib import Path


def main():
    root = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(description='启动第 7 课检索助手')
    parser.add_argument('--db', type=Path, help='复用已有课程数据库')
    parser.add_argument('--port', type=int, default=8863, help='本机服务端口')
    args = parser.parse_args()
    database = args.db.expanduser().resolve() if args.db else root / 'data/lerobot.db'
    if args.db and not database.is_file():
        parser.error(f'找不到数据库 {database}')
    if not database.is_file():
        dataset = root / 'dataset'
        if not dataset.is_dir():
            dataset = root.parent / 'materials/dataset'
        print('首次启动正在准备学员数据库，请保持联网。', flush=True)
        preparation = subprocess.run([
            sys.executable, str(dataset / 'prepare_student_snapshot.py'), '--out', str(database),
        ], cwd=root)
        if preparation.returncode:
            return preparation.returncode

    command = [
        sys.executable, str(root / 'backend/server.py'), '--site', str(root / 'site'),
        '--db', str(database), '--port', str(args.port), '--open',
    ]
    if os.name == 'nt':
        # subprocess quotes Windows arguments when folders contain spaces.
        return subprocess.call(command)
    os.execv(sys.executable, command)


if __name__ == '__main__':
    raise SystemExit(main())
