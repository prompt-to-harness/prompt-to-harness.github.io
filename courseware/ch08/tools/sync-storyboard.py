#!/usr/bin/env python3
"""核对第 8 课 8.2 节源，从其余各节的分镜表生成 storyboard-8-X.js。

自动扫描 docs/outline/ch08-0[1-4]-narrative.md 中带 storyboard:start 围栏的小节，
只读取围栏内的 8 列分镜表，围栏外内容全部忽略，确保不会干扰透传。

用法：
  python3 courseware/ch08/tools/sync-storyboard.py          # 同步生成并核对 PPT 清单
  python3 courseware/ch08/tools/sync-storyboard.py --check  # 只核对不写文件
"""
import argparse
import json
import re
import sys
from pathlib import Path

CH08_DIR = Path(__file__).resolve().parents[1]
REPO = CH08_DIR.parents[1]
STORYBOARD_SCRIPTS = CH08_DIR / 'storyboard-scripts.json'
LESSON_JS = CH08_DIR / 'lesson.js'
CANDIDATE_SECTIONS = ('8.1', '8.2', '8.3', '8.4')
SOURCE_RE = re.compile(r'`([^`]+)`(?:（([^）]+)）)?')


def discover_sections() -> list[str]:
    found = []
    for section in CANDIDATE_SECTIONS:
        path = REPO / f'docs/outline/ch08-0{section[-1]}-narrative.md'
        if path.exists() and f'storyboard:start section={section}' in path.read_text():
            found.append(section)
    if not found:
        raise ValueError('未找到任何带 storyboard:start 围栏的第 8 课分节稿')
    return found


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
        # 同一终端可跨镜复用，备份按每一镜、每个入口分别登记。
        if section == '8.2' and screen_type == 'terminal':
            backup = re.fullmatch(
                r'\s*\[([^\]]+)\]\(\.\./\.\./courseware/ch08/terminal-output/([a-z0-9-]+)\.txt\)',
                part[m.end():],
            )
            if not backup:
                raise ValueError(f'{src_id} 缺少有效的备份画面：{part}')
            item['backup'] = {'label': backup[1], 'id': '8.2-backup-' + backup[2],
                              'url': f'terminal-output/{backup[2]}.txt'}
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


def verify_ppt_alignment(rows: list[dict], section: str) -> None:
    raw = LESSON_JS.read_text().removeprefix('window.lesson = ').strip().removesuffix(';')
    lesson = json.loads(raw)
    lesson_ppt_ids = [
        s['id'] for s in lesson['scenes'] if s.get('segment', '').startswith(section + ' ')
    ]
    story_ppt_ids = [r['pptId'] for r in rows if r['screenType'] == 'ppt']
    if lesson_ppt_ids != story_ppt_ids:
        raise ValueError(
            f'lesson.js 中的 {section} PPT 页面 {lesson_ppt_ids} 与分镜表 {story_ppt_ids} 不一致'
        )


def verify_backups(rows: list[dict], queries: dict) -> None:
    sources = [s for row in rows if row['screenType'] == 'terminal' for s in row['sources']]
    expected = [(1, 'e2'), (1, 'e3'), (1, 'e4'), (2, 'e5'), (3, 'q3-03'), (4, 'q3-04')]
    if [(s['id'], s['backup']['id']) for s in sources] != [
            (f'8.2-terminal-{n}', f'8.2-backup-{name}') for n, name in expected]:
        raise ValueError('8.2 现场终端和课前回放未按分镜一一对应')
    q2 = {}
    for src, (_, name) in zip(sources, expected):
        command = REPO / 'tools/ch08-backups' / f'{name}.command'
        if not command.is_file() or not command.stat().st_mode & 0o111:
            raise ValueError(f'{name} 缺少可执行的终端回放入口')
        text = (CH08_DIR / src['backup']['url']).read_text(encoding='utf-8')
        if any(c != '\n' and not c.isprintable() for c in text):
            raise ValueError(f'{name} 的终端原文含有控制字符')
        if name.startswith('q3'):
            valid = (text.startswith('[E6 · 第 3 轮] model_input') and queries['Q3']['text'] in text
                     and text.count('回车查看下一条事件，') == (2 if name == 'q3-03' else 10))
        elif name == 'e5':
            valid = text.startswith('E5 · ') and 'history.extend(execute(reply))' in text
        else:
            q2[name] = text
            valid = text.startswith(f'{name.upper()} · agent.py')
        if not valid:
            raise ValueError(f'{name} 的终端内容、原问或停点不符，请重新核对实跑记录')
    # 同一条 Q2 请求须从工具选择、程序执行一直对到第二次输入。
    def event(key, kind):
        marker = f'[{key.upper()}] {kind}\n'
        _, _, body = q2[key].partition(marker)
        if kind == 'model_output':
            body = body.partition('\n')[2]
        return json.JSONDecoder().raw_decode(body)[0]

    first, second = event('e2', 'model_input'), event('e4', 'model_input')
    reply = event('e2', 'model_output')
    sent, result = event('e3', 'tool_input'), event('e3', 'tool_output')
    call, = reply['tool_calls']
    if not ('>>> pprint(search_datasets(db, keyword="coffee")' in q2['e2']
            and '回车查看 TOOL，' in q2['e2'] and '\n> ' + queries['Q2']['text'] + '\n' in q2['e2']
            and '回车进入 E3（' in q2['e2'] and '回车进入 E4（' in q2['e3']
            and first['messages'] == [{'role': 'user', 'content': queries['Q2']['text']}]
            and first['tools'] == second['tools']
            and call['function']['name'] == sent['name'] == first['tools'][0]['function']['name']
            and json.loads(call['function']['arguments']) == sent['arguments']
            and second['messages'][:2] == [first['messages'][0], reply]
            and len(second['messages']) == 3 and second['messages'][2]['role'] == 'tool'
            and call['id'] == sent['tool_call_id'] == result['tool_call_id'] == second['messages'][2]['tool_call_id']
            and result['rows'] == json.loads(second['messages'][2]['content'])):
        raise ValueError('Q2 备份的原问、停点、工具调用或回传结果不一致')


def build_output(section: str, storyboard_scripts=None) -> tuple[str, list[dict]]:
    source = f'docs/outline/ch08-0{section[-1]}-narrative.md'
    rows = parse_table((REPO / source).read_text(), section)
    if storyboard_scripts is None:
        storyboard_scripts = json.loads(STORYBOARD_SCRIPTS.read_text()) if STORYBOARD_SCRIPTS.exists() else {}
    registered = set(re.findall(r'^\s*"([\d.]+-(?:html|terminal)-\d+)"\s*:', (CH08_DIR / 'lesson-sources.js').read_text(), re.M))
    queries = json.loads((CH08_DIR / 'queries.json').read_text())
    if section == '8.2':
        verify_backups(rows, queries)
    for row in rows:
        if row['screenType'] != 'ppt':
            for src in row['sources']:
                if src['id'] not in registered:
                    raise ValueError(f'lesson-sources.js 未登记 {src["id"]}')
            ws = storyboard_scripts.get(row['id'])
            if not isinstance(ws, dict) or not ws:
                raise ValueError(f'storyboard-scripts.json 缺少分镜 {row["id"]} 的逐字稿')
            row['promptKey'] = ws.get('promptKey', '')
            if row['promptKey'] and row['promptKey'] not in queries:
                raise ValueError(f'{row["id"]} 的原问 {row["promptKey"]} 未登记')
            row['action'] = ws.get('action', '')
            row['paragraphs'] = ws.get('paragraphs', [])
            if 'shots' in ws:
                shots = ws['shots']
                previous = -1
                for shot in shots:
                    start = shot['start']
                    if not (previous < start < len(row['paragraphs']) and shot['title'].strip() and shot['frame'].strip()):
                        raise ValueError(f'{row["id"]} 的镜头起点或画面说明无效')
                    previous = start
                if not shots or shots[0]['start'] != 0:
                    raise ValueError(f'{row["id"]} 的镜头须从第一段口播开始')
                row['shots'] = shots
            if row['screenType'] == 'terminal' and (
                not row['action'] or not row['promptKey']
                or not isinstance(row['paragraphs'], list) or not row['paragraphs']
                or any(not isinstance(p, str) or not p.strip() for p in row['paragraphs'])
            ):
                raise ValueError(f'终端分镜 {row["id"]} 缺少操作提示、原问或可编辑的逐字稿')
    header = f'// 由 courseware/ch08/tools/sync-storyboard.py 从 {source} 自动生成，不要手改。\n'
    text = (
        header
        + 'window.ch08Storyboard = window.ch08Storyboard || {};\n'
        + f'window.ch08Storyboard["{section}"] = '
        + json.dumps(rows, ensure_ascii=False, indent=2)
        + ';\n'
    )
    return text, rows


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    try:
        sys.path.insert(0, str(REPO / 'tools'))
        from ch08_sync.store import Store, check
        if args.check:
            check()
            return sync_sections(args)
        with Store().locked():
            check()
            return sync_sections(args)
    except (ValueError, OSError, KeyError, IndexError, TypeError) as err:
        print(f'sync-storyboard error: {err}', file=sys.stderr)
        return 1


def sync_sections(args):
    try:
        verify_speaker_spec()
        outputs = {}
        sections = discover_sections()
        if '8.2' not in sections:
            raise ValueError('缺少已迁移的 8.2 分镜')
        for section in sections:
            if section == '8.2':
                continue  # 已由统一节源逐字节核对，禁止从旧坐标回写。
            text, rows = build_output(section)
            verify_ppt_alignment(rows, section)
            output = CH08_DIR / f'storyboard-{section.replace(".", "-")}.js'
            outputs[output] = text
        for output, text in outputs.items():
            if output.exists() and output.read_text() == text:
                continue
            if args.check:
                raise ValueError(f'{output.relative_to(REPO)} 与分镜表不一致，请运行 sync-storyboard.py')
            output.write_text(text)
            print(f'已同步 {output.relative_to(REPO)}')
    except (ValueError, OSError, KeyError, IndexError, TypeError) as err:
        print(f'sync-storyboard error: {err}', file=sys.stderr)
        return 1
    return 0


if __name__ == '__main__':
    sys.exit(main())
