#!/usr/bin/env python3
"""Check local links, resources and scene anchors without a browser."""
import argparse
import json
import re
from html import unescape
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit, urljoin

from courseware_files import font_source_files, load_lesson, source_files

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--chapter", type=Path, help="Limit the check to one chapter directory; default checks all courseware")
args = parser.parse_args()
courseware = Path(__file__).resolve().parents[1]
root = args.chapter.resolve() if args.chapter else courseware
resources = courseware.parent
content_roots = (root, resources / 'starters')
ch07 = courseware / 'ch07'


def ch07_runtime_anchor(target, fragment):
    """Check the URL shape of routing owned by the chapter's browser fixtures."""
    if not target.is_relative_to(ch07):
        return False
    rel = target.relative_to(ch07)
    if target.name == 'speaker.html':
        return rel == Path('speaker.html') or rel.parts[:1] == ('slides',)
    if target.name == 'index.html' and rel.parent.parent == Path('slides'):
        return bool(re.fullmatch(r'p\w+', fragment))
    if target.name == 'snapshot-tables.html':
        return f'id="panel-{fragment}"' in target.read_text()
    if target.name == 'evaluation.html' and rel.parts[:2] == ('slides', 'l7-4'):
        return bool(re.fullmatch(r'overview|D\d{2}-(raw|expected)', fragment))
    if target.name == 'practice-replay.html' or (
        rel.parts[0] == 'replays' and rel.parent.name in {'replay', 'product'}
    ):
        return fragment.startswith('case=')
    return (rel.parts[0] == 'replays' and fragment.startswith(('/tasks/', '/logs/'))
            and (target.parent / 'logs/listing.json').is_file())


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.links = []
        self.scripts = []
        self.base = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'base' and attrs.get('href'):
            if self.base is None:
                self.base = attrs['href']
            return
        if attrs.get('id'):
            self.ids.add(attrs['id'])
        for key in ('href', 'src', 'data-lesson-page'):
            if attrs.get(key):
                self.links.append(attrs[key])
        if tag == 'script' and attrs.get('src'):
            self.scripts.append(attrs['src'])


pages = {}
base_urls = {}
references = []
scene_count = 0
for path in sorted(p for directory in content_roots for p in source_files(directory, '*.html')):
    page = Page()
    page.feed(path.read_text())
    base_urls[path] = urljoin(path.as_uri(), page.base or '')
    for script in list(page.scripts):
        source = Path(unquote(urlsplit(urljoin(base_urls[path], script)).path))
        if source.name != 'lesson.js' or not source.is_file():
            continue
        data = load_lesson(source)
        if path.name == 'index.html':
            scene_count += len(data['scenes'])
        for scene in data['scenes']:
            page.ids.add(scene['id'])
            page.ids.add('heading-' + scene['id'])
            # These HTML strings are inserted into the current document.
            page.feed(scene.get('html', ''))
            page.feed(scene.get('notes', ''))
            page.feed(scene.get('repro', {}).get('html', ''))
            for step in scene.get('repro', {}).get('steps', []):
                page.links.extend(link['url'] for link in step.get('links', []))
        # 第 9 课逐字稿页由 adapter.js 按场景 id 和步序动态生成锚点。
        if path == courseware / 'ch09/speaker.html':
            for scene in data['scenes']:
                page.ids.add('page-' + scene['id'])
                step_count = max(1, len(scene.get('steps', [])))
                for i in range(1, step_count + 1):
                    page.ids.add(f'{scene["id"]}-step-{i}')
            for sec in ('9.1', '9.2', '9.3', '9.4'):
                page.ids.add(f'section-{sec}')
    # 对照阅读页的定位与材料链接由 screen-plan 动态插入。
    screen_plan = path.parent / 'screen-plan.json'
    script_paths = {urlsplit(script).path for script in page.scripts}
    # 8.3 至 8.5 以展示页为链接目标。原稿场景 ID 仍是可解析的旧链接。
    if path == courseware / 'ch08/index.html':
        for script, call in (('v0-tools.js', 'page'), ('harness-design.js', 'lesson'), ('sdk-reuse.js', 'lesson')):
            if script in script_paths:
                slides = (path.parent / script).read_text()
                page.ids.update(re.findall(rf"""(?<![\w.]){call}\s*\(\s*['"](p[\w-]+)['"]""", slides))
    # 第 8 课逐字稿由播放器按分镜 ID 动态定位，逐一核对节源中的实际 ID。
    if path == courseware / 'ch08/speaker.html' and 'narration/viewer.js' in script_paths:
        page.ids.add('ppt-plan')
        for section_file in path.parent.glob('section-8.*.json'):
            section = json.loads(section_file.read_text())
            if "storyboard-" + section['section'].replace('.', '-') + ".js" not in script_paths:
                continue
            for group in section['groups']:
                page.ids.update(story['id'] for story in group['stories'])
    if 'speaker-screen.js' in script_paths and screen_plan.is_file():
        plan = json.loads(screen_plan.read_text())
        for frame in plan['frames'] + plan.get('authoring', {}).get('frames', []):
            page.ids.add(frame['id'])
            page.links.extend(link[1] for link in frame.get('links', []))
        page.links.extend(item['url'] for item in plan.get('authoring', {}).get('materials', {}).values())
        reading_data = path.parent / 'reading-data.js'
        if 'reading-data.js' in script_paths and reading_data.is_file():
            reading = json.loads(reading_data.read_text().split('window.readingPlan = ', 1)[1].split(';\n', 1)[0])
            for frame in reading['frames']:
                page.ids.update([frame['id'], 'content-' + frame['id']])
                for alias in frame.get('legacyAliases', []):
                    page.ids.update([alias, 'content-' + alias])
            page.links.extend(item['url'] for item in reading['materials'].values())

    if 'screen-plan.js' in script_paths and 'narration.js' in script_paths:
        source = path.parent / 'screen-plan.js'
        if source.is_file():
            plan = json.loads(source.read_text().removeprefix('window.narrationData = ').strip().removesuffix(';'))
            for part in plan['parts']:
                groups = part.get('groups', [])
                screens = [screen for group in groups for screen in group.get('screens', [])]
                for entry in [part, *groups, *screens]:
                    page.ids.add(entry['id'])
                    page.links.extend(material['url'] for material in entry.get('materials', []))

    pages[path.resolve()] = page
    references.extend((path, url) for url in page.links)

for path in sorted(source_files(courseware, '*.css')):
    references.extend((path, url) for url in re.findall(r'url\([\'\"]?([^\'\")]+)', path.read_text()))
markdown_files = [p for directory in content_roots for p in source_files(directory, '*.md')]
markdown_files += [resources / 'WORKSPACE.md', resources / 'courseware/README.md']
for path in sorted(markdown_files):
    references.extend((path, url) for url in re.findall(r'\]\(([^\s)]+)\)', path.read_text()))

errors = []
checked = 0
for source, url in references:
    parts = urlsplit(unescape(url))
    if parts.scheme or parts.netloc or parts.path.startswith('/'):
        continue
    # HTML <base> also applies to anchors and links inserted from lesson.js.
    resolved = urlsplit(urljoin(base_urls.get(source, source.as_uri()), unescape(url)))
    if resolved.scheme != 'file':
        continue
    target = Path(unquote(resolved.path)).resolve()
    if source == ch07 / 'product/site/index.html' and target in {
        source.parent / 'workflow-panel.css', source.parent / 'workflow-panel.js',
    }:
        # The R5 server serves these two shared frontend assets from backend/static.
        target = ch07 / 'product/backend/static' / target.name
    checked += 1
    if not target.exists():
        errors.append(f'{source.relative_to(resources)}: missing {url}')
    elif (parts.fragment and target in pages and unquote(parts.fragment) not in pages[target].ids
          and not ch07_runtime_anchor(target, unquote(parts.fragment))):
        errors.append(f'{source.relative_to(resources)}: missing anchor {url}')

# 播放页外壳：各章共用同一套播放器，页面必须加载同一组共享文件，且人像辅助框默认隐藏。
# 外壳是人工保持一致的，漏掉其中一项（如 body 缺 camera-hidden）不会报错，只会在录制时才发现。
shared_assets = ('shared/tokens.css', 'shared/styles.css', 'shared/presentation.css', 'shared/app.js', 'shared/presentation.js', 'shared/parts/parts.css', 'shared/parts/parts.js')
for path in sorted(source_files(root, 'index.html')):
    if 'archive' in path.parts:
        continue
    text = path.read_text()
    if 'id="camera-toggle"' not in text:
        continue
    name = path.relative_to(resources)
    body = re.search(r'<body[^>]*>', text)
    if not body or 'camera-hidden' not in body.group(0):
        errors.append(f'{name}: <body> 缺 camera-hidden，人像辅助框不会默认隐藏')
    if 'class="camera-guide"' not in text:
        errors.append(f'{name}: 有「显示人像辅助框」按钮但缺 .camera-guide 元素')
    linked = {(path.parent / unescape(u)).resolve() for u in re.findall(r'(?:href|src)="([^"]+)"', text) if not urlsplit(u).scheme}
    for asset in shared_assets:
        if (courseware / asset).resolve() not in linked:
            errors.append(f'{name}: 没有加载 {asset}')

# 字体缺字：全课文字中的汉字必须都在各字体子集里，否则会回退系统字体显示。
# 覆盖表由 subset-fonts.py 生成；这里只用标准库比对，范围与 subset-fonts.py 一致。Markdown 不发布（build-site.py 跳过），不计入。
coverage = json.loads((courseware / 'tools' / 'font-coverage.json').read_text())
font_text = ''.join(
    p.read_text(errors='ignore')
    for base in (courseware, resources / 'demos' / 'parts')
    for p in sorted(font_source_files(base))
)
han = {c for c in font_text if '\u4e00' <= c <= '\u9fff'}
for font_id in ('title', 'cover', 'sans'):
    missing = sorted(han - set(coverage[font_id]))
    if missing:
        errors.append(f"字体 {font_id} 缺 {len(missing)} 字：{''.join(missing[:30])} —— 运行 courseware/tools/subset-fonts.py 重建子集（见 docs/production/fonts.md）")

import subprocess, sys

# 工程一致性检查：播放器必填字段、源与生成物同步、Markdown 相对链接有效。
ch07_registry = json.loads((ch07 / 'lesson-sources.json').read_text())
ch07_sections = {ch07 / section['directory'] for section in ch07_registry['lessons']}
ch07_sources = {(ch07 / section['lesson_url']).parent: ch07 / section['narration_source']
                for section in ch07_registry['lessons']}

for path in sorted(source_files(courseware, 'lesson.js')):
    if 'archive' in path.parts:
        continue
    data = load_lesson(path)
    for scene in data['scenes']:
        if 'kicker' in scene:
            errors.append(f'{path.relative_to(resources)} {scene["id"]} 手写了 kicker：小标题由段名自动生成，改 segment')
        if not scene.get('segment'):
            errors.append(f'{path.relative_to(resources)} {scene["id"]} 缺 segment：小标题、进度条和侧栏分组都靠它')

for builder in sorted(courseware.glob('ch*/lessons/*/tools/build-lesson.py')):
    base = builder.parents[1]
    outputs = [base / 'lesson.js']
    before = {p: p.read_bytes() for p in outputs if p.exists()}
    result = subprocess.run([sys.executable, str(builder)], capture_output=True, text=True)
    if result.returncode:
        errors.append(f'{builder.relative_to(resources)} 运行失败：{result.stderr.strip()[-120:]}')
    for p, old in before.items():
        if p.read_bytes() != old:
            p.write_bytes(old)
            errors.append(f'{p.relative_to(resources)} 与 {builder.name} 的输出不一致：改源文件，不要只改生成物')

ch09_builder = courseware / 'ch09/tools/build-lesson.py'
if ch09_builder.is_file():
    ch09_out = courseware / 'ch09/script-data.js'
    old_ch09 = ch09_out.read_bytes() if ch09_out.exists() else None
    result = subprocess.run([sys.executable, str(ch09_builder)], capture_output=True, text=True)
    if result.returncode:
        errors.append(f'{ch09_builder.relative_to(resources)} 运行失败：{result.stderr.strip()[-120:]}')
    elif old_ch09 is not None and ch09_out.read_bytes() != old_ch09:
        ch09_out.write_bytes(old_ch09)
        errors.append(f'{ch09_out.relative_to(resources)} 与 {ch09_builder.name} 的输出不一致：改 script.json 后重跑生成')

for lesson_js in sorted(source_files(courseware, 'lesson.js')):
    if lesson_js == ch07 / 'lesson.js' or 'archive' in lesson_js.parts:
        continue
    script = ch07_sources.get(lesson_js.parent, lesson_js.parent / 'script.json')
    if not script.is_file():
        errors.append(f'{lesson_js.parent.relative_to(resources)} 缺少 script.json：口播的唯一来源')
rebuild = subprocess.run([sys.executable, str(courseware / 'tools' / 'rebuild-lesson.py'), '--check'], capture_output=True, text=True)
if rebuild.returncode:
    errors.append('script.json 与 lesson.js 不一致：' + rebuild.stderr.strip().replace('\n', '；'))

stage_re = re.compile(r'【操作提示｜[^\n]+】')
cue_re = re.compile(r'【切换｜[^】\n]+】')
for path in sorted(source_files(courseware, 'script.json')):
    if 'archive' in path.parts or path.parent in ch07_sections:
        continue
    lesson_path = path.parent / 'lesson.js'
    scenes = {}
    if lesson_path.exists():
        lesson_data = load_lesson(lesson_path)
        scenes = {scene['id']: scene for scene in lesson_data['scenes']}
    if path.parent == courseware / 'ch09':
        ch09_scripts = json.loads(path.read_text())
        if set(ch09_scripts) != set(scenes):
            errors.append(f'{path.relative_to(resources)} 与 lesson.js 页面 id 不一致')
        for scene_id, steps in ch09_scripts.items():
            if not steps or any(not isinstance(s, str) or not s.strip() for s in steps):
                errors.append(f'{path.relative_to(resources)} {scene_id} 存在空口播段落')
        continue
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
                if not external_valid:
                    raise ValueError('口播定位缺失或没有正文')
            except (OSError, KeyError, ValueError) as exc:
                errors.append(f'{path.relative_to(resources)} {scene_id} 外部口播源无效：{exc}')
        for i, step in enumerate(steps, 1):
            parts = step.split('\n\n')
            if not stage_re.fullmatch(parts[0]):
                errors.append(f'{path.relative_to(resources)} {scene_id} 第 {i} 步没有以【操作提示｜…】开头')
            elif scene.get('narration') != 'none' and not external_valid and not any(
                part.strip() and not stage_re.fullmatch(part) and not part.startswith('【切换｜') for part in parts[1:]
            ):
                errors.append(f'{path.relative_to(resources)} {scene_id} 第 {i} 步只有操作提示，没有口播正文')
            for part in parts:
                if part.startswith('【切换｜') and not cue_re.fullmatch(part):
                    errors.append(f'{path.relative_to(resources)} {scene_id} 第 {i} 步的【切换｜…】要单独成段、只写切到哪里')

md_roots = [courseware, resources / 'docs' / 'production', resources / 'docs' / 'design',
            resources / 'docs' / 'agents', resources / 'docs' / 'outline']
md_link = re.compile(r'\[[^\]]*\]\(([^)#?\s]+)(?:[#?][^)]*)?\)')
for md_root in md_roots:
    for path in sorted(source_files(md_root, '*.md')):
        if 'archive' in path.parts or 'proposals' in path.parts:
            continue
        for m in md_link.finditer(path.read_text()):
            target = m.group(1)
            if re.match(r'[a-z]+:', target) or target.startswith('/'):
                continue
            if not (path.parent / unquote(target)).exists():
                errors.append(f'{path.relative_to(resources)} 链接不存在：{target}')

for error in errors:
    print(error)
print(f'{len(pages)} HTML pages, {scene_count} scenes, {checked} local references, {len(errors)} errors')
# 本地 make check 与 Pages 工作流都经此入口。只核对，不在检查中修正漂移。
chapter8 = courseware / 'ch08'
storyboards = 0
if root in (courseware,chapter8) or chapter8 in root.parents:
    storyboards = subprocess.run([sys.executable, str(chapter8 / 'tools/sync-storyboard.py'), '--check']).returncode
raise SystemExit(bool(errors) or bool(storyboards))
