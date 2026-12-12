#!/usr/bin/env python3
"""Fixture tests for build_snapshot.py: small hand-made inputs, not real data.

  python3 -m unittest test_build_snapshot   (needs pyarrow)
"""
import io
import json
import sqlite3
import tempfile
import unittest
import urllib.error
from pathlib import Path
from unittest import mock

import build_snapshot as bs


def parquet(cols):
    import pyarrow as pa
    import pyarrow.parquet as pq
    buf = io.BytesIO()
    pq.write_table(pa.table(cols), buf)
    return buf.getvalue()


def jsonl(*objs):
    return ('\n'.join(json.dumps(o) for o in objs) + '\n').encode()


class FakeHub:
    """Maps a path suffix to bytes, an HTTP code or an exception."""

    def __init__(self, files):
        self.files = files

    def __call__(self, url, timeout=None):
        for suffix, v in self.files.items():
            if url.endswith(suffix):
                if isinstance(v, int):
                    raise urllib.error.HTTPError(url, v, 'x', {}, None)
                if isinstance(v, Exception):
                    raise v
                return mock.MagicMock(__enter__=lambda s, v=v: mock.MagicMock(read=lambda: v),
                                      __exit__=lambda *a: False)
        raise urllib.error.HTTPError(url, 404, 'x', {}, None)


INFO = json.dumps({'total_tasks': 3, 'features': {'observation.images.wrist': {'dtype': 'video'},
                                                  'other.images.wrist': {'dtype': 'image'}}}).encode()


class Build(unittest.TestCase):
    def run_build(self, files):
        tmp = Path(tempfile.mkdtemp())
        lock = {'locked_on': 'x', 'datasets': [{'id': 'a/b', 'sha': 's1', 'gated': False, 'downloads': 1,
                                                'likes': 0, 'last_modified': '', 'tags': []}]}
        (tmp / 'lock.json').write_text(json.dumps(lock))
        args = mock.Mock(out=str(tmp / 'out.db'), cache=str(tmp / 'raw'), offline=False, ids=None)
        with mock.patch.object(bs, 'LOCK', tmp / 'lock.json'), mock.patch.object(bs, 'HERE', tmp), \
                mock.patch.object(bs.time, 'sleep'), \
                mock.patch.object(bs.urllib.request, 'urlopen', FakeHub(files)):
            bs.cmd_build(args)
        db = sqlite3.connect(tmp / 'out.db')
        return tmp, db, json.loads((tmp / 'out.manifest.json').read_text())

    def status(self, db):
        return db.execute('select tasks_status, n_tasks from datasets').fetchone()

    def test_same_text_different_ids_all_kept(self):
        _, db, _ = self.run_build({'info.json': INFO, 'tasks.jsonl': jsonl(
            {'task_index': 0, 'task': 'Pick.'}, {'task_index': 1, 'task': 'Pick.'}, {'task_index': 1, 'task': 'Pick'})})
        rows = db.execute('select task_index, task from tasks order by source_row').fetchall()
        self.assertEqual(rows, [(0, 'Pick.'), (1, 'Pick.'), (1, 'Pick')])  # duplicate id kept too
        self.assertEqual(db.execute('select n_tasks, n_task_texts from datasets').fetchone(), (3, 2))

    def test_missing_index_extra_fields_and_text_kept_verbatim(self):
        _, db, _ = self.run_build({'info.json': INFO, 'tasks.jsonl': jsonl(
            {'task': ' a | b ', 'lang': 'en'}, {'task': ''})})
        self.assertEqual(db.execute('select task_index, task, extra from tasks order by source_row').fetchall(),
                         [(None, ' a | b ', '{"lang": "en"}'), (None, '', None)])

    def test_corrupt_line_is_partial_not_silent(self):
        body = jsonl({'task_index': 0, 'task': 'x'}) + b'{broken\n' + jsonl({'task_index': 2, 'task': 'y'})
        _, db, m = self.run_build({'info.json': INFO, 'tasks.jsonl': body})
        self.assertEqual(self.status(db), ('partial', 2))
        self.assertEqual(m['datasets'][0]['n_errors'], 1)

    def test_parquet_after_confirmed_404(self):
        _, db, _ = self.run_build({'info.json': INFO, 'tasks.parquet': parquet(
            {'task_index': [5, 9], 'task': ['x', 'x']})})
        self.assertEqual(db.execute('select task_index, task, source_file from tasks').fetchall(),
                         [(5, 'x', 'meta/tasks.parquet'), (9, 'x', 'meta/tasks.parquet')])

    def test_unknown_parquet_columns_fail_loudly(self):
        _, db, _ = self.run_build({'info.json': INFO, 'tasks.parquet': parquet({'idx': [0], 'text': ['x']})})
        self.assertEqual(self.status(db), ('unsupported', None))

    def test_denied_and_timeout_are_not_missing(self):
        _, db, _ = self.run_build({'info.json': INFO, 'tasks.jsonl': 403})
        self.assertEqual(self.status(db), ('denied', None))
        tmp, db, _ = self.run_build({'info.json': INFO, 'tasks.jsonl': TimeoutError('slow')})
        self.assertEqual(self.status(db), ('error', None))
        self.assertFalse((tmp / 'raw/a/b/s1/meta/tasks.jsonl.status.json').exists())  # retried next build

    def test_no_task_file(self):
        _, db, _ = self.run_build({'info.json': INFO})
        self.assertEqual(self.status(db), ('missing', None))

    def test_full_camera_keys(self):
        _, db, _ = self.run_build({'info.json': INFO, 'tasks.jsonl': jsonl({'task_index': 0, 'task': 'x'})})
        self.assertEqual(db.execute('select camera, feature_key from cameras order by feature_key').fetchall(),
                         [('wrist', 'observation.images.wrist'), ('wrist', 'other.images.wrist')])

    def test_refuses_existing_output_and_leaves_no_partial_file(self):
        tmp, _, _ = self.run_build({'info.json': INFO, 'tasks.jsonl': jsonl({'task_index': 0, 'task': 'x'})})
        before = (tmp / 'out.db').read_bytes()
        args = mock.Mock(out=str(tmp / 'out.db'), cache=str(tmp / 'raw'), offline=True, ids=None)
        with mock.patch.object(bs, 'LOCK', tmp / 'lock.json'), mock.patch.object(bs, 'HERE', tmp):
            with self.assertRaises(SystemExit):
                bs.cmd_build(args)
        self.assertEqual((tmp / 'out.db').read_bytes(), before)
        args.out = str(tmp / 'new.db')
        with mock.patch.object(bs, 'LOCK', tmp / 'lock.json'), mock.patch.object(bs, 'HERE', tmp), \
                mock.patch.object(bs, 'read_tasks', side_effect=RuntimeError('crash')):
            with self.assertRaises(RuntimeError):
                bs.cmd_build(args)
        self.assertFalse((tmp / 'new.db').exists())

    def test_offline_rebuild_from_cache(self):
        tmp, db, _ = self.run_build({'info.json': INFO, 'tasks.jsonl': jsonl({'task_index': 0, 'task': 'x'})})
        args = mock.Mock(out=str(tmp / 'again.db'), cache=str(tmp / 'raw'), offline=True, ids=None)
        with mock.patch.object(bs, 'LOCK', tmp / 'lock.json'), mock.patch.object(bs, 'HERE', tmp), \
                mock.patch.object(bs.urllib.request, 'urlopen', side_effect=AssertionError('network')):
            bs.cmd_build(args)
        again = sqlite3.connect(tmp / 'again.db')
        q = 'select * from tasks order by source_row'
        self.assertEqual(again.execute(q).fetchall(), db.execute(q).fetchall())


if __name__ == '__main__':
    unittest.main()
