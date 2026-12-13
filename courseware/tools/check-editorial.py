#!/usr/bin/env python3
"""Mechanical checks for docs/production/editorial-checklist.md (ED-001, ED-007/010, ED-011, ED-012, ED-013, ED-017, ED-018).

Errors fail the run; hints are printed but never fail. Judgment rules live in the
checklist and are applied by the courseware-editorial skill, not here.
"""
import json
from html import unescape
from urllib.parse import unquote, urldefrag
import re
import subprocess
import sys
from pathlib import Path

from courseware_files import source_files

courseware = Path(__file__).resolve().parents[1]
repo = courseware.parent
errors, hints = [], []
ch07 = courseware / 'ch07'
ch07_registry = json.loads((ch07 / 'lesson-sources.json').read_text())
ch07_sections = {ch07 / section['directory'] for section in ch07_registry['lessons']}


def source_hints(scene):
    """ED-018 candidates only: reviewers decide whether two labels cite the same source."""
    live = [ref for ref in scene.get('refs', []) if ref.get('kind', 'live') == 'live']
    if not live:
        return []
    found = []
    urls = [urldefrag(ref['url'])[0].rstrip('/') for ref in live]
    if len(urls) != len(set(urls)):
        found.append('同页 live 链接指向同一原文，核对是否可合并（不同段落链接可保留）')
    captions = []
    for m in re.finditer(r'<(p|small|figcaption)\b([^>]*)>(.*?)</\1>', scene.get('html', ''), re.S):
        classes = re.search(r'class=[\'"]([^\'"]*)[\'"]', m[2])
        if classes and 'source-note' in classes[1].split():
            continue  # hidden in presentation mode; retained for readers
        text = unescape(re.sub(r'<[^>]*>', '', m[3])).strip()
        if re.search(r'据.{1,180}(?:整理|重画|绘制)|课程自绘|固定版本', text):
            captions.append(text[:60])
    if captions:
        found.append('可见来源说明与 live 链接并存，核对是否同源并合并：' + '；'.join(captions))
    return found

# ED-001: a screen element holding a single sentence must not end with 。
screen_files = [p for p in source_files(courseware, '*') if p.name in ('index.html', 'lesson.js') and 'archive' not in p.parts]
# Evidence pages contain explanatory prose and game snapshots retain their original UI text.
debug_evidence = courseware / 'ch03/lessons/03-debug/evidence'
trial_outputs = courseware / 'ch03/materials/purple-style-20261110/outputs'
screen_files = [
    path for path in screen_files
    if trial_outputs not in path.parents
    and debug_evidence not in path.parents
    and ch07 / 'replays' not in path.parents
    and ch07 / 'product/backend/static' not in path.parents
]
element_period = re.compile(r'>([^<>。]*)。</')
field_period = re.compile(r'"(?:title|label|kicker)":\s*"([^"。]*)。"')
# .p-evidence 阅读视图里的是请求记录原文（由 tracekit 或本节脚本从记录生成），引用不改写，不按屏幕文字检查
reading_section = re.compile(r'<section data-ev-reading=\\"[^"\\]*\\"[^>]*>.*?</section>', re.S)
# 页面里逐字展示的外部或课程原文（如 4.2 的需求笔记）用 <blockquote data-quote="出处"> 包住，按原文保留标点（ED-001 引用例外）
quote_block = re.compile(r'<blockquote data-quote=\\"[^"\\]*\\"[^>]*>.*?</blockquote>', re.S)
ch07_reading = re.compile(r'<div class=\\"(?:merged-reading|dw-read)\\">.*?</div>', re.S)
for path in sorted(screen_files):
    text = path.read_text()
    if ch07 in path.parents and path.name == 'lesson.js':
        text = ch07_reading.sub(lambda m: '\n' * m[0].count('\n'), text)
    text = reading_section.sub(lambda m: '\n' * m[0].count('\n'), text)
    text = quote_block.sub(lambda m: '\n' * m[0].count('\n'), text)
    for pattern in (element_period, field_period):
        for m in pattern.finditer(text):
            line = text.count('\n', 0, m.start()) + 1
            errors.append(f'ED-001 {path.relative_to(repo)}:{line} 单句屏幕文字以句号结尾：{m.group(1)[:30]}')

# Page names: kicker is generated from chapter, section and segment by shared/app.js (docs/agents/courseware-workflow.md)
for path in sorted(source_files(courseware, 'lesson.js')):
    if 'archive' in path.parts:
        continue
    data = json.loads(path.read_text().removeprefix('window.lesson = ').strip().removesuffix(';'))
    for scene in data['scenes']:
        if 'kicker' in scene:
            errors.append(f'{path.relative_to(repo)} {scene["id"]} 手写了 kicker：小标题由段名自动生成，改 segment')
        if not scene.get('segment'):
            errors.append(f'{path.relative_to(repo)} {scene["id"]} 缺 segment：小标题、进度条和侧栏分组都靠它')
        for hint in source_hints(scene):
            hints.append(f'ED-018 {path.relative_to(repo)} {scene["id"]} {hint}')

# ED-011: generated files must match their source builder
builders = list(courseware.glob('ch*/lessons/*/tools/build-lesson.py'))
for builder in sorted(builders):
    base = builder.parents[1]
    outputs = [base / 'lesson.js']
    before = {p: p.read_bytes() for p in outputs if p.exists()}
    result = subprocess.run([sys.executable, str(builder)], capture_output=True, text=True)
    if result.returncode:
        errors.append(f'ED-011 {builder.relative_to(repo)} 运行失败：{result.stderr.strip()[-120:]}')
    for p, old in before.items():
        if p.read_bytes() != old:
            p.write_bytes(old)
            errors.append(f'ED-011 {p.relative_to(repo)} 与 {builder.name} 的输出不一致：改源文件，不要只改生成物')

# ED-011: narration lives in each lesson's script.json; hand-written lesson.js must carry the same text
ch07_sources = {(ch07 / section['lesson_url']).parent: ch07 / section['narration_source']
                for section in ch07_registry['lessons']}
for lesson_js in sorted(source_files(courseware, 'lesson.js')):
    # The chapter deck is a projection of the registered section sources.
    if lesson_js == ch07 / 'lesson.js':
        continue
    script = ch07_sources.get(lesson_js.parent, lesson_js.parent / 'script.json')
    if 'archive' not in lesson_js.parts and not script.is_file():
        errors.append(f'ED-011 {lesson_js.parent.relative_to(repo)} 缺少 script.json：口播的唯一来源，用 tools/rebuild-lesson.py 的说明补建')
result = subprocess.run([sys.executable, str(courseware / 'tools' / 'rebuild-lesson.py'), '--check'], capture_output=True, text=True)
if result.returncode:
    errors.append('ED-011 script.json 与 lesson.js 不一致：' + result.stderr.strip().replace('\n', '；'))

# ED-013: every step opens with one 【操作提示｜…】 for the recording lecturer, then spoken narration
stage = re.compile(r'【操作提示｜[^\n]+】')
# 口播中途切窗口另起一段【切换｜目标】，不念；只占一行，后面不接口播
cue = re.compile(r'【切换｜[^】\n]+】')
for path in sorted(source_files(courseware, 'script.json')):
    if 'archive' in path.parts:
        continue
    # Chapter 7 separates operation cues and spoken text in its narration projection.
    # build-ch07-narration.py validates the source-to-slide and source-to-cue bindings.
    if path.parent in ch07_sections:
        continue
    lesson_path = path.parent / 'lesson.js'
    scenes = {}
    if lesson_path.exists():
        lesson_data = json.loads(lesson_path.read_text().removeprefix('window.lesson = ').strip().removesuffix(';'))
        scenes = {scene['id']: scene for scene in lesson_data['scenes']}
    for scene_id, steps in json.loads(path.read_text()).items():
        scene = scenes.get(scene_id, {})
        external = scene.get('narration_source')
        external_valid = False
        if external:
            try:
                source_path = path.parent / external['file']
                plan = json.loads(source_path.read_text().removeprefix('window.narrationData = ').strip().removesuffix(';'))
                matches = [screen for part in plan['parts'] for group in part.get('groups', [])
                           for screen in group.get('screens', []) if screen['id'] == external['screen']]
                external_valid = len(matches) == 1 and any(
                    text.strip() and not text.startswith('【') for text in matches[0].get('script', '').split('\n\n'))
                if not external_valid: raise ValueError('口播定位缺失或没有正文')
            except (OSError, KeyError, ValueError) as exc:
                errors.append(f'ED-013 {path.relative_to(repo)} {scene_id} 外部口播源无效：{exc}')
        for i, step in enumerate(steps, 1):
            parts = step.split('\n\n')
            if not stage.fullmatch(parts[0]):
                errors.append(f'ED-013 {path.relative_to(repo)} {scene_id} 第 {i} 步没有以【操作提示｜…】开头')
            elif scene.get('narration') != 'none' and not external_valid and not any(part.strip() and not stage.fullmatch(part) and not part.startswith('【切换｜') for part in parts[1:]):
                errors.append(f'ED-013 {path.relative_to(repo)} {scene_id} 第 {i} 步只有操作提示，没有口播正文')
            for part in parts:
                if part.startswith('【切换｜') and not cue.fullmatch(part):
                    errors.append(f'ED-013 {path.relative_to(repo)} {scene_id} 第 {i} 步的【切换｜…】要单独成段、只写切到哪里')
                # 目标开头要能分色（speaker.js 同一套判断）：课件、Codex/Terminal、浏览器/claude-tap 查看器、编辑器/VS Code
                elif part.startswith('【切换｜') and not re.match(r'【切换｜(.*课件|Codex|Terminal|浏览器|claude-tap 查看器|编辑器|VS Code)', part):
                    hints.append(f'ED-013 {path.relative_to(repo)} {scene_id} 第 {i} 步的 {part} 认不出是哪类窗口，不会分色')

# ED-013: 一页只定一种演示形态，操作提示里不留“现场演示时……”这类两可分支（提示，不报错）
undecided = re.compile(r'现场演示时|如改为现场|若想换成现场|若改为现场')
for path in sorted(source_files(courseware, 'script.json')):
    if 'archive' in path.parts:
        continue
    pages = sorted({scene_id for scene_id, steps in json.loads(path.read_text()).items()
                    if any(undecided.search(step.split('\n\n')[0]) for step in steps)})
    if pages:
        hints.append(f'ED-013 {path.relative_to(repo)} 演示形态未定（条件式现场分支）：' + '、'.join(pages))

# ED-011: relative Markdown links must resolve (catches residue after deleting a page)
md_roots = [courseware, repo / 'docs' / 'production', repo / 'docs' / 'design',
            repo / 'docs' / 'agents', repo / 'docs' / 'outline']
link = re.compile(r'\[[^\]]*\]\(([^)#?\s]+)(?:[#?][^)]*)?\)')
for root in md_roots:
    for path in sorted(source_files(root, '*.md')):
        # 提案是讨论稿，可能链到其他人尚未提交的记录，不在这里拦
        if 'archive' in path.parts or 'proposals' in path.parts:
            continue
        for m in link.finditer(path.read_text()):
            target = m.group(1)
            if re.match(r'[a-z]+:', target) or target.startswith('/'):
                continue
            if not (path.parent / unquote(target)).exists():
                errors.append(f'ED-011 {path.relative_to(repo)} 链接不存在：{target}')

# ED-012: retired wording listed in docs/production/terminology.md must not come back in current sources
terms_doc = (repo / 'docs' / 'production' / 'terminology.md').read_text()
retired_section = terms_doc.split('## 已废弃的说法', 1)[1] if '## 已废弃的说法' in terms_doc else ''
retired = []
for row in retired_section.splitlines():
    cells = [c.strip() for c in row.strip().strip('|').split('|')]
    if len(cells) == 3 and cells[0] and cells[0] not in ('废弃说法', '---'):
        retired.append((cells[0], cells[1], cells[2]))
# 已迁移的章有 LOG.md；查它的章文件，LOG 本身是历史，不查
current = sorted(p.parent / 'README.md' for p in courseware.glob('ch*/LOG.md'))
current += sorted(courseware.glob('ch*/lessons/*/script.json'))
current += sorted(courseware.glob('ch*/lessons/*/tools/build-lesson.py'))
for path in current:
    section = ''
    for no, line in enumerate(path.read_text().splitlines(), 1):
        if line.startswith('## '):
            section = line[3:].strip()
        if section in ('决策记录', '实测记录'):
            continue
        for old, new, keep in retired:
            if old in line and not (keep and keep in line):
                errors.append(f'ED-012 {path.relative_to(repo)}:{no} 已废弃的说法“{old}”，改用“{new}”')

# ED-017: in a chapter with LOG.md, the chapter file and lesson.js titles agree.
for log in sorted(courseware.glob('ch*/LOG.md')):
    chapter = log.parent
    readme = (chapter / 'README.md').read_text()
    titles = {m.group(1): m.group(2) for m in
              re.finditer(r'^\| (\d+\.\d+) (.+?)（\d+ 分钟）', readme, re.M)}
    for lesson_js in sorted((chapter / 'lessons').glob('*/lesson.js')):
        text = lesson_js.read_text()
        lesson = json.loads(text[text.index('{'):text.rindex('}') + 1])
        number = '.'.join(str(int(x)) for x in lesson['section'].split('.'))
        chapter_title = titles.get(number)
        if chapter_title != lesson['title']:
            errors.append(f'ED-017 {number} 节标题不一致：章文件“{chapter_title}”，lesson.js“{lesson["title"]}”')


# ED-007 / ED-010: filler phrases are a prompt to ask "does this add information", not a ban
fillers = ['这样做是为了', '这里练习的就是', '大家看', '对吧', '其实']
# 只数口播正文；【操作提示｜…】【切换｜…】不念，不计入
for path in sorted(source_files(courseware, 'script.json')):
    if 'archive' in path.parts:
        continue
    text = '\n'.join(part for steps in json.loads(path.read_text()).values() for step in steps
                     for part in step.split('\n\n') if not part.startswith(('【操作提示｜', '【切换｜')))
    counts = {w: text.count(w) for w in fillers if text.count(w)}
    if counts:
        hints.append(f'ED-007/010 {path.relative_to(repo)} ' + '、'.join(f'{w}×{n}' for w, n in counts.items()))

for h in hints:
    print('hint  ', h)
for e in errors:
    print('error ', e)
print(f'editorial check: {len(errors)} errors, {len(hints)} hints')
sys.exit(1 if errors else 0)
