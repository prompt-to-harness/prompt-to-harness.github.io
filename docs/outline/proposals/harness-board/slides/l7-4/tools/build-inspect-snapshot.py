#!/usr/bin/env python3
"""Use Inspect's own static viewer; add only a floating navigation script.

Run with uv run --no-project --python 3.12 --with inspect-ai==0.3.287 python.
No evaluation, model request, summary rendering or original log mutation.
"""
import importlib.metadata
import json
import shutil
import tempfile
from hashlib import sha256
from pathlib import Path

from inspect_ai.log import bundle_log_dir, read_eval_log, write_eval_log

HERE = Path(__file__).resolve().parents[1]
ROOT = HERE.parents[5]
PRIVATE = ROOT / 'ai-coding-resources/research/harness-engineering'
SOURCE = PRIVATE / 'l7-dryrun/r5/direct-v1/evals/logs/2026-11-01T07-58-08-00-00_lerobot-dev_5R5CzeLduR86UwtyA3ZMLg.eval'
OUT = PRIVATE / 'case-audit-20261102/inspect-view-20261101'
TAG = '<script src="course-navigation.js" defer></script>'


def digest(path):
    return sha256(path.read_bytes()).hexdigest()


def main():
    assert importlib.metadata.version('inspect-ai') == '0.3.287'
    source_hash = digest(SOURCE)
    log = read_eval_log(str(SOURCE), resolve_attachments=True)
    assert len(log.samples) == 102
    # The course server doesn't serve byte ranges. Inspect's lossless JSON
    # format uses the same native viewer without the .eval range-fetch loop.
    with tempfile.TemporaryDirectory() as stage:
        exported = Path(stage) / (SOURCE.stem + '.json')
        write_eval_log(log, str(exported))
        reread = read_eval_log(str(exported), resolve_attachments=True)
        assert reread.model_dump(mode='json') == log.model_dump(mode='json')
        bundle_log_dir(log_dir=stage, output_dir=str(OUT), overwrite=True)
    assert digest(SOURCE) == source_hash
    (OUT / 'source').mkdir()
    shutil.copy2(SOURCE, OUT / 'source' / SOURCE.name)
    original = (OUT / 'index.html').read_text()
    # index.html and every Inspect asset remain exactly as bundled. The
    # recording entry differs only by one external script before </body>.
    (OUT / 'recording.html').write_text(original.replace('</body>', TAG + '\n</body>'))
    stops = json.loads((HERE / 'materials/inspect-stops.json').read_text())
    for stop in stops:
        sample = next(s for s in log.samples if s.id == stop['sample'] and s.epoch == 1)
        stop['epoch'] = 1
        stop['route'] = f'#/tasks/{SOURCE.stem}.json/samples/sample/{sample.id}/1/transcript'
        if 'stage' in stop:
            event = next(e for e in sample.events if e.event == 'info'
                         and isinstance(e.data, dict) and e.data.get('stage') == stop['stage'])
            stop['event'] = event.uuid
            stop['route'] += '?event=' + event.uuid
    (OUT / 'course-stops.json').write_text(json.dumps(stops, ensure_ascii=False, indent=2) + '\n')
    shutil.copy2(HERE / 'materials/inspect-navigation.js', OUT / 'course-navigation.js')
    shutil.copy2(HERE / 'materials/inspect-navigation.css', OUT / 'course-navigation.css')
    shutil.copy2(HERE / 'materials/inspect-highlight.css', OUT / 'course-highlight.css')
    for name in ['recording-link.js', 'recording-controller.html', 'recording-controller.js', 'recording-controller.css']:
        shutil.copy2(HERE / 'materials' / name, OUT / name)
    manifest = {
        'viewer_version': '0.3.287', 'source': str(SOURCE.relative_to(ROOT)),
        'source_sha256': source_hash, 'sample_count': len(log.samples),
        'epochs': sorted({s.epoch for s in log.samples}),
        'native_index_sha256': digest(OUT / 'index.html'),
        'export_sha256': digest(OUT / 'logs' / (SOURCE.stem + '.json')),
        'assets': {str(p.relative_to(OUT)): digest(p) for p in sorted((OUT / 'assets').rglob('*')) if p.is_file()},
        'verification': 'Inspect read/write round trip: complete resolved EvalLog models equal',
    }
    (OUT / 'snapshot-manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n')
    print('Inspect原生静态快照：102条原样本、3遍完整保留；原index与assets不改，仅附加浮层定位')


if __name__ == '__main__':
    main()
