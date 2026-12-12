#!/usr/bin/env python3
"""Bundle the two original classroom logs with Inspect's native static HTML."""
import hashlib
import json
from pathlib import Path
from tempfile import TemporaryDirectory

from inspect_ai.log import bundle_log_dir, read_eval_log, write_eval_log

ROOT = Path(__file__).resolve().parents[5]
SNAPSHOTS = ROOT / 'ai-coding-resources/research/harness-engineering/l7-dryrun/7-2-workflow-snapshots'
OUT = ROOT / 'lab-runs/ch07-workflow-inspect'


def bundle(source, name, expected_samples):
    log_path, = source.glob('*.eval')
    filename = log_path.with_suffix('.json').name
    original_sha256 = hashlib.sha256(log_path.read_bytes()).hexdigest()
    log = read_eval_log(str(log_path), resolve_attachments=True)
    assert log.status == 'success'
    assert sorted((sample.id, sample.epoch) for sample in log.samples) == [(key, 1) for key in expected_samples]

    # The local course server lacks byte ranges. Inspect's JSON format presents
    # the complete .eval in the native viewer without requesting byte ranges.
    with TemporaryDirectory() as stage:
        write_eval_log(log, str(Path(stage) / filename), format='json')
        bundle_log_dir(log_dir=stage, output_dir=str(OUT / name), overwrite=True)

    exported = OUT / name / 'logs' / filename
    bundled = read_eval_log(str(exported), resolve_attachments=True)
    assert bundled.model_dump(mode='json') == log.model_dump(mode='json')
    assert hashlib.sha256(log_path.read_bytes()).hexdigest() == original_sha256
    print(f'{filename}: {len(log.samples)} complete samples in native Inspect View')
    return log


def main():
    g1 = bundle(SNAPSHOTS / '01-g1-minimal/records/all', 'g1', ['g1-demo'])
    assert g1.eval.task == 'g1_all' and g1.eval.metadata['model_source'] == 'fixture'
    practice = SNAPSHOTS / '03-full-workflow/records'
    sample_ids = ['local', 'outside', 'partial', 'rank', 'task']
    batch = bundle(practice / 'logs', 'practice', sample_ids)
    assert batch.eval.task == 'p3_practice'
    for sample in batch.samples:
        saved = json.loads((practice / 'results' / f'{sample.id}.json').read_text())
        assert sample.metadata['result'] == saved, sample.id


if __name__ == '__main__':
    main()
