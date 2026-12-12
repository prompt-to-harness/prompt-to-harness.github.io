"""Resolve actual PPT page numbers; an entrance page is not the current screen."""
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parents[1]
ROUTE = json.loads((HERE / 'ppt-route.json').read_text())
PAGES = {row['id']: dict(row, number=i) for i, row in enumerate(ROUTE, 1)}


def page_label(ident):
    row = PAGES[ident]
    return f'PPT 第{row["number"]:02}页《{row["title"]}》'


def direction(segment):
    return re.sub(r'\{\{([a-z0-9]+)\}\}', lambda m: page_label(m[1]), segment.get('screen', ''))


def view_label(segment):
    view = segment['view']
    if view['kind'] == 'ppt':
        return '画面：' + page_label(view['page'])
    return f'画面：{view["label"]}；材料入口：{page_label(view["page"])}'


def attached(narration, row):
    return [(item, segment) for item in narration['items'] if item['kind'] == '讲述'
            for segment in item['segments'] if segment['view']['page'] == row['id']]


def slide_scripts(narration, row):
    # Multi-step slides map one PPT segment per step; single-step slides merge into one item.
    paragraphs = []
    for _, segment in attached(narration, row):
        if segment['view']['kind'] != 'ppt':
            continue
        operation = direction(segment)
        lines = [f'【操作提示｜{segment["mode"]}｜{operation}】'] if operation else []
        lines.extend(text for text in segment['text'] if text)
        paragraphs.append('\n'.join(lines))
    if row.get('steps') and len(row['steps']) > 1:
        return paragraphs
    return ['\n\n'.join(paragraphs)]


def slide_script(narration, row):
    # External report/code/AI narration belongs only to the full chronological script.
    return '\n\n'.join(slide_scripts(narration, row))
