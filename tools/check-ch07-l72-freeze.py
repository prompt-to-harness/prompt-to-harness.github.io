#!/usr/bin/env python3
"""Verify the 7.2 recording baseline while allowing the rest of chapter 7 to change."""
import hashlib
import importlib.util
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BOARD = ROOT / 'docs/outline/proposals/harness-board'
DECK = BOARD / 'slides/l7-3'
BASELINE = BOARD / 'l72-freeze.json'
GENERATED = BOARD / 'speaker.html'
SHARED = (
    'narration/viewer.css', 'narration/ch07.css', 'narration/ppt-location.js',
    'narration/adapter.js', 'narration/viewer.js', 'slides/canvas.js',
    'slides/flow.js', 'slides/flow.py', 'slides/comments.js',
    'case-snapshots/build.py', 'case-snapshots/product-replay.js',
    'case-snapshots/product-replay.css', 'case-snapshots/build-p3-practice-replay.py',
)
PRESENTATION = (
    'app.js', 'presentation.js', 'presentation.css', 'styles.css', 'tokens.css',
    'evidence.css', 'script-editor.js', 'parts/parts.css', 'parts/parts.js', 'assets/ph_logo.png',
    'fonts/title.woff2', 'fonts/cover.woff2', 'fonts/sans.woff2',
    'fonts/sans-bold.woff2', 'fonts/mono.woff2', 'fonts/mono-bold.woff2',
)


def file_hashes():
    deck_files = (
        p for p in DECK.rglob('*') if p.is_file()
        and not any(part.startswith('.') or part == '__pycache__' for part in p.relative_to(DECK).parts)
        and p.name != 'material-checks.passed.json' and p.suffix != '.pyc'
    )
    shared_files = [BOARD / path for path in SHARED]
    shared_files.extend(ROOT / 'courseware/shared' / path for path in PRESENTATION)
    files = [*deck_files, *(path for path in shared_files if path.is_file())]
    return {path.relative_to(ROOT).as_posix(): hashlib.sha256(path.read_bytes()).hexdigest()
            for path in sorted(files)}


def load_builder():
    spec = importlib.util.spec_from_file_location('ch07_narration', ROOT / 'tools/build-ch07-narration.py')
    builder = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(builder)
    return builder


def generated_narration_hash(builder):
    html = GENERATED.read_text()
    decoder = json.JSONDecoder()
    data = decoder.raw_decode(html.split('window.narrationData=', 1)[1])[0]
    sources = decoder.raw_decode(html.split('window.ch07Sources=', 1)[1])[0]
    return builder.narration_hash(data, sources)


def main():
    baseline = json.loads(BASELINE.read_text())
    expected = baseline['files']
    actual = file_hashes()
    changes = [f'{kind} {name}' for kind, names in (
        ('新增', actual.keys() - expected.keys()),
        ('缺失', expected.keys() - actual.keys()),
        ('变更', {name for name in actual.keys() & expected.keys() if actual[name] != expected[name]}),
    ) for name in sorted(names)]
    if changes:
        raise SystemExit('7.2 冻结文件发生变化\n' + '\n'.join(changes))
    builder = load_builder()
    data, sources, _ = builder.make_data()
    if builder.narration_hash(data, sources) != baseline['narration_sha256']:
        raise SystemExit('7.2 的讲述内容或画面映射偏离冻结版本')
    if generated_narration_hash(builder) != baseline['narration_sha256']:
        raise SystemExit('生成的讲述页中 7.2 偏离冻结版本，请按源重建讲述页')
    print(f'7.2 freeze verified: {len(expected)} files and the P3 narration projection.')


if __name__ == '__main__':
    main()
