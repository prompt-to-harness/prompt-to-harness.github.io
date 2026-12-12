#!/usr/bin/env python3
"""Verify the 7.4 recording baseline while allowing unfrozen parts of chapter 7 to change."""
import argparse
import hashlib
import importlib.util
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BOARD = ROOT / 'docs/outline/proposals/harness-board'
DECK = BOARD / 'slides/l7-5'
BASELINE = BOARD / 'l74-freeze.json'
GENERATED = BOARD / 'speaker.html'


def file_hashes():
    deck_files = (
        p for p in DECK.rglob('*') if p.is_file()
        and not any(part.startswith('.') or part == '__pycache__' for part in p.relative_to(DECK).parts)
        and p.name != 'material-checks.passed.json' and p.suffix != '.pyc'
    )
    return {
        path.relative_to(ROOT).as_posix(): hashlib.sha256(path.read_bytes()).hexdigest()
        for path in sorted(deck_files)
    }


def load_builder():
    spec = importlib.util.spec_from_file_location('ch07_narration', ROOT / 'tools/build-ch07-narration.py')
    builder = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(builder)
    return builder


def p5_narration_hash(data, sources):
    part = next(part for part in data['parts'] if part['id'] == 'P5')
    prefix = DECK.relative_to(ROOT).as_posix() + '/'
    projection = {
        'part': part,
        'deck': data['decks']['7.4'],
        'ppt_plan': [page for page in data['pptPlan']['pages'] if page['section'] == '7.4'],
        'sources': {
            ref: {key: value for key, value in source.items() if key != 'mtime'}
            for ref, source in sources.items() if source['file'].startswith(prefix)
        },
    }
    encoded = json.dumps(projection, ensure_ascii=False, sort_keys=True).encode()
    return hashlib.sha256(encoded).hexdigest()


def generated_narration_hash():
    html = GENERATED.read_text()
    decoder = json.JSONDecoder()
    data = decoder.raw_decode(html.split('window.narrationData=', 1)[1])[0]
    sources = decoder.raw_decode(html.split('window.ch07Sources=', 1)[1])[0]
    return p5_narration_hash(data, sources)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--write', action='store_true', help='Write l74-freeze.json from current verified state')
    args = parser.parse_args()

    builder = load_builder()
    data, sources, _ = builder.make_data()
    expected_narration = p5_narration_hash(data, sources)

    if args.write:
        payload = {
            'frozen_on': '2026-12-11',
            'narration_sha256': expected_narration,
            'files': file_hashes(),
        }
        BASELINE.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + '\n')
        print(f'Wrote {BASELINE.relative_to(ROOT)} ({len(payload["files"])} files).')
        return

    baseline = json.loads(BASELINE.read_text())
    expected = baseline['files']
    actual = file_hashes()
    changes = [f'{kind} {name}' for kind, names in (
        ('新增', actual.keys() - expected.keys()),
        ('缺失', expected.keys() - actual.keys()),
        ('变更', {name for name in actual.keys() & expected.keys() if actual[name] != expected[name]}),
    ) for name in sorted(names)]
    if changes:
        raise SystemExit('7.4 冻结文件发生变化\n' + '\n'.join(changes))
    if expected_narration != baseline['narration_sha256']:
        raise SystemExit('7.4 的讲述内容或画面映射偏离冻结版本')
    if generated_narration_hash() != baseline['narration_sha256']:
        raise SystemExit('生成的讲述页中 7.4 偏离冻结版本，请按源重建讲述页')
    print(f'7.4 freeze verified: {len(expected)} files and the P5 narration projection.')


if __name__ == '__main__':
    main()
