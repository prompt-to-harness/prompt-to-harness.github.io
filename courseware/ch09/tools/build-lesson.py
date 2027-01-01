#!/usr/bin/env python3
"""从 courseware/ch09/script.json 生成 script-data.js，供 lesson.js 与 speaker.html 共享。"""
import json
from pathlib import Path

LESSON_DIR = Path(__file__).resolve().parents[1]
SCRIPT_JSON = LESSON_DIR / 'script.json'
SCRIPT_DATA_JS = LESSON_DIR / 'script-data.js'


def main():
    scripts = json.loads(SCRIPT_JSON.read_text(encoding='utf-8'))
    content = (
        '// 由 courseware/ch09/tools/build-lesson.py 根据 script.json 自动生成，请勿手改。\n'
        'window.ch09Scripts = ' + json.dumps(scripts, ensure_ascii=False, indent=2) + ';\n'
    )
    if not SCRIPT_DATA_JS.exists() or SCRIPT_DATA_JS.read_text(encoding='utf-8') != content:
        SCRIPT_DATA_JS.write_text(content, encoding='utf-8')


if __name__ == '__main__':
    main()
