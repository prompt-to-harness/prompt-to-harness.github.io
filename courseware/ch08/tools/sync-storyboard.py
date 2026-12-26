#!/usr/bin/env python3
"""从第 8 课各节节源核对课件、逐字稿和分镜生成物。

直接运行或传入 --check 都只读校验。修改节源请用 tools/ch08-edit.py。
"""
import argparse
import re
import sys
from pathlib import Path

CH08_DIR = Path(__file__).resolve().parents[1]
REPO = CH08_DIR.parents[1]


def verify_speaker_spec() -> None:
    """强制校验 speaker.html 遵循第 7 课极简「画面 + 单框可编辑逐字稿」规范。"""
    css = (CH08_DIR / 'narration' / 'chapter.css').read_text()
    for token in ('.object-cue', '.object-cue-shot', '.segment > .script', '.script-editable .segment > .script:focus-within'):
        if token not in css:
            raise ValueError(f'narration/chapter.css 缺少第 8 课规范样式：{token}')
    adapter = (CH08_DIR / 'narration' / 'adapter.js').read_text()
    if 'enableScriptEditing' not in adapter:
        raise ValueError('narration/adapter.js 必须接入 enableScriptEditing 自动保存')
    m = re.search(r'function storyGroups\(pages, rows\)\s*\{(.*?)\n  \}', adapter, re.DOTALL)
    if not m:
        raise ValueError('narration/adapter.js 缺少 storyGroups')
    body = m.group(1)
    for forbidden in ("type: 'operation'", "type: 'materials'", "type: 'prompt'", "type: 'preview'"):
        if forbidden in body:
            raise ValueError(f'分镜逐字稿禁止包含多余模块：{forbidden}（仅允许画面 location + 逐字稿 script）')


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='兼容旧命令，默认即为只读校验')
    parser.parse_args()
    try:
        sys.path.insert(0, str(REPO / 'tools'))
        from ch08_sync import store
        store.check()
        verify_speaker_spec()
    except (ValueError, OSError, KeyError, IndexError, TypeError) as err:
        print(f'sync-storyboard error: {err}', file=sys.stderr)
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
