#!/usr/bin/env python3
"""从第 8 课各节节源核对课件、逐字稿和分镜生成物。

直接运行或传入 --check 都只读校验。修改节源请用 tools/ch08-edit.py。
解析分镜和核对终端备份的函数也由节源生成器调用。
"""
import argparse
import json
import re
import sys
from pathlib import Path

CH08_DIR = Path(__file__).resolve().parents[1]
REPO = CH08_DIR.parents[1]
SOURCE_RE = re.compile(r'`([^`]+)`(?:（([^）]+)）)?')


def strip_code(text: str) -> str:
    return text.strip().strip('`').strip()


def clean_md(text: str) -> str:
    text = text.strip()
    if text in ('—', '-', ''):
        return ''
    text = re.sub(r'\*\*([^*]+)\*\*', r'\1', text)
    return re.sub(r'`([^`]+)`', r'\1', text)


def parse_sources(cell: str, section: str, screen_type: str) -> list[dict]:
    items = []
    prefix = 'html' if screen_type == 'web' else screen_type
    for part in re.split(r'<br\s*/?>', cell):
        part = part.strip()
        if not part:
            continue
        m = SOURCE_RE.search(part)
        if not m or not re.fullmatch(rf'{re.escape(section)}-{prefix}-[1-9]\d*', m[1]):
            raise ValueError(f'{section} 内容源编号与画面类型不匹配：{part}')
        src_id = m.group(1).strip()
        note = clean_md(m.group(2) or '')
        item = {'id': src_id, 'label': note or src_id}
        if screen_type == 'ppt' and note:
            item['pptId'] = strip_code(note)
        items.append(item)
    if not items or len({s['id'] for s in items}) != len(items):
        raise ValueError(f'同一分镜中内容源缺失或重复：{cell}')
    return items


def parse_table(markdown: str, section: str) -> list[dict]:
    tables = re.findall(
        rf'<!--\s*storyboard:start\s+section={re.escape(section)}\s*-->(.*?)<!--\s*storyboard:end\s*-->',
        markdown, re.DOTALL,
    )
    if len(tables) != 1:
        raise ValueError(f'{section} 必须有且仅有一张围栏分镜表')
    lines = [line.strip() for line in tables[0].splitlines() if line.strip().startswith('|')]
    if len(lines) < 3:
        raise ValueError('围栏内未找到有效的 Markdown 表格')
    rows = []
    for line in lines[2:]:
        cells = [c.strip() for c in line.strip('|').split('|')]
        if len(cells) != 8:
            raise ValueError(f'分镜表必须有 8 列：{line}')
        story_id = strip_code(cells[0])
        if not re.fullmatch(rf'{re.escape(section)}-[1-9]\d*', story_id) or any(r['id'] == story_id for r in rows):
            raise ValueError(f'{section} 分镜 ID 无效或重复：{story_id}')
        segment = clean_md(cells[1])
        theme = clean_md(cells[2])
        raw_type = strip_code(cells[3])
        screen_type = {'PPT': 'ppt', '网页': 'web', '终端': 'terminal'}.get(raw_type)
        if not screen_type:
            raise ValueError(f'分镜 {story_id} 的画面类型须为 PPT、网页或终端，实际为 {raw_type!r}')
        sources = parse_sources(cells[4], section, screen_type)
        points = clean_md(cells[5])
        supplement = clean_md(cells[6])
        status = clean_md(cells[7])
        entry = {
            'id': story_id,
            'segment': segment,
            'theme': theme,
            'screenType': screen_type,
            'sources': sources,
            'points': points,
            'supplement': supplement,
            'status': status,
        }
        if screen_type == 'ppt':
            ppt_ids = [s['pptId'] for s in sources if 'pptId' in s]
            if len(sources) != 1 or len(ppt_ids) != 1:
                raise ValueError(f'PPT 分镜 {story_id} 必须绑定唯一页面 ID，实际为 {sources}')
            entry['pptId'] = ppt_ids[0]
        rows.append(entry)
    return rows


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
