"""Build the public D15 teaching excerpt with the native static Inspect viewer."""
import hashlib
import re
from pathlib import Path
from tempfile import TemporaryDirectory

from inspect_ai.log import bundle_log_dir, read_eval_log, write_eval_log

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'courseware/ch08/materials/inspect/2026-12-20T06-35-34_M1_63f1c1.eval'
EVENT = 'Koa6prwqywNG8ZNdnRdzqn'
SOURCE_SHA256 = '27f7196ecba621934508bb2f15d26be127b132438d90079fe58252da38bdfbff'
SENSITIVE = re.compile(r'/Users/|/home/|[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}|sk-[A-Za-z0-9]{12,}|api[_-]?key', re.I)


def build(output: Path):
    original = hashlib.sha256(SOURCE.read_bytes()).hexdigest()
    if original != SOURCE_SHA256:
        raise ValueError('D15 回放已变化，须重新核查公开内容并更新指纹')
    log = read_eval_log(str(SOURCE), resolve_attachments=True)
    assert [(sample.id, sample.epoch) for sample in log.samples] == [('D15', 1)]
    assert any(event.uuid == EVENT for event in log.samples[0].events)
    if SENSITIVE.search(log.model_dump_json()):
        raise ValueError('D15 公开回放包含需要检查的路径或敏感字段')
    with TemporaryDirectory() as tmp:
        filename = SOURCE.with_suffix('.json').name
        write_eval_log(log, str(Path(tmp) / filename), format='json')
        bundle_log_dir(log_dir=tmp, output_dir=str(output), overwrite=True)
    exported = read_eval_log(str(output / 'logs' / filename), resolve_attachments=True)
    assert exported.model_dump(mode='json') == log.model_dump(mode='json')
    assert hashlib.sha256(SOURCE.read_bytes()).hexdigest() == original
