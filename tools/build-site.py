#!/usr/bin/env python3
"""Build the public GitHub Pages site into _site/.

The site carries public courseware and its interactive examples, plus the
offline setup-check page that lesson 1.1 embeds. The chapter 7 local runner is
packaged separately. Markdown notes, speaker/script pages and production files
stay out of the site.

Usage: make viewers, then run python3 tools/build-site.py [--out DIR].
Exits non-zero if a published page links to a file that is not in the site.
"""
import argparse
import hashlib
import json
import re
import shutil
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import quote, unquote, urlsplit, urlunsplit
from zipfile import ZIP_DEFLATED, ZIP_STORED, ZipFile

ROOT = Path(__file__).resolve().parents[1]
MEMORY_LESSON = Path('ch03/lessons/01-memory-game')
MEMORY_GAMES = f'courseware/{MEMORY_LESSON.as_posix()}/games'

# (source dir relative to repo root, destination relative to site root)
SITE_SOURCES = [
    ('courseware', 'courseware'),
    ('starters/ch03-memory-cases', MEMORY_GAMES),
    ('starters/personal-homepage/setup-check', 'starters/personal-homepage/setup-check'),
]

MEMORY_PAGES = {'index.html', 'lesson.js', 'memory-slides.css', 'memory-slides.js',
                'ppt-location.js', 'cases.html', 'game-only.html', 'case-map.json'}
MEMORY_EVIDENCE = Path('evidence/minimax-20261106/screenshot-initial.png')
SHOWCASE = ROOT / 'tools/ch03-showcase'
CH07 = Path('ch07')
GITHUB_SOURCE = 'https://github.com/prompt-to-harness/prompt-to-harness.github.io/blob/main/'
CH07_STUDENT_EVALS = CH07 / 'materials/dataset/evals/queries.json'
CH07_REPLAY_EXHIBITS = (
    'dataset-20261022', 'case-audit-20261102',
    'l7-dryrun/p3-practice-20261104/replay',
    'l7-dryrun/p4-iteration-20261103/recording',
    'l7-dryrun/p4-r5-gaps-20261206',
)
CH07_MATERIAL_SUFFIXES = {'.html', '.css', '.js', '.json', '.png', '.svg', '.sql',
                          '.ttf', '.woff', '.woff2'}
CH07_PLAYER_FILES = {
    'index.html', 'lesson.js', 'product/index.html', 'slides/canvas.js', 'slides/flow.js',
    'slides/chapter-player.js', 'slides/chapter.css', 'slides/redirect-ppt.js',
    'slides/l7-3/lesson.css', 'slides/l7-4/chapter-layout.css', 'slides/l7-4/reading.js',
    'case-snapshots/product-replay.css', 'case-snapshots/product-replay.js',
    'product/site/product.css', 'product/site/integration.css',
    'product/backend/static/workflow-panel.css', 'product/backend/static/workflow-panel.js',
}

# Set to True to also publish speaker.html pages (full-text narration views).
PUBLISH_SPEAKER_PAGES = False

SKIP_DIRS = {'tools', 'archive', 'production', 'materials', 'promo', '.hallmark'}
SKIP_SUFFIXES = {'.md', '.py', '.mmd', '.excalidraw'}
SKIP_ENDINGS = ('.archscribe.json',)
# Generated narration data, old local shortcuts and draft presentation samples.
SKIP_NAMES = {
    'script.json', 'comments.json', '.comments.lock', 'screen-plan.json',
    'speaker-history.html', 'speaker-archive.html', 'reading-script.html', 'reading-data.js',
    'authoring-evidence.html', 'authoring-evidence.css', 'skill-relations-preview.html',
}
SPEAKER_NAME = 'speaker.html'

# An anchor to a speaker page (with or without a #fragment), plus a leading " · " separator.
SPEAKER_LINK = re.compile(r'(?:\s*·\s*)?<a\b[^>]*\bhref="[^"]*speaker\.html[^"]*"[^>]*>.*?</a>', re.S)
# Redirects public evidence pages to the local Inspect viewer. Materials stay unpublished.
INSPECT_ROUTE = re.compile(r'\s*<script\b[^>]*\bsrc="[^"]*inspect-process-routes\.js"[^>]*>\s*</script>')

ROOT_INDEX = """<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="refresh" content="0; url=courseware/">
<title>Prompt to Harness</title></head>
<body><p><a href="courseware/">进入课程首页</a></p></body></html>
"""


def wanted(path: Path, rel: Path) -> bool:
    # 第 8 课发布播放器和明确列出的静态选段，排除原始记录、逐字稿和本机服务。
    if rel.parts[0] == 'ch08':
        if rel.parent.as_posix() == 'ch08/materials/external/design':
            return path.name in {
                'overlap.png', 'range.png', 'errors.png', 'access.png',
                'simple.png', 'tools.png', 'aci.png', 'context.png', 'demand.png', 'sandbox.png', 'approval.png', 'trace.png',
                'eval.png', 'langchain-harness.png', 'anthropic-harness-evolution.png', 'anthropic-long-running-table.png',
            }
        if rel.as_posix() == 'ch08/materials/m-series/results.csv':
            return True
        if rel.parent.as_posix() == 'ch08/materials/m-series/inspect':
            return path.name in {'m3-d31.png', 'inspect-batches.png', 'm1-d12.png', 'm2-d12.png'}
        if rel.parent.as_posix() == 'ch08/materials/m-series/inspect/83':
            return path.name in {'minimal-d15-tools.png', 'minimal-d15-answer.png',
                                 'm1-d15-queries.png', 'm1-d15-answer.png',
                                 'minimal-d15-call.png', 'minimal-d15-compact.png',
                                 'm1-d15-raw.png', 'm1-d15-compact0.png', 'm1-d15-compact2.png',
                                 'stats.png', 'ranking.png', 'D01-result.png', 'D03-result.png'}
        if rel.parent.as_posix() == 'ch08/materials/m-series/inspect/84':
            return path.name in {
                'diagnose.txt', 'm1-d33-check.png', 'm1-d12.png', 'm1-d37-check.png', 'm2-d14.png',
                'm4-d36.png', 'm4-d31.png', 'm3-d34.png', 'm3-d36.png', 'm3-d36-answer-context.png', 'm3-d36-reply4.png', 'm3-d36-delivery.png',
                'kimi-d36.png', 'kimi-d32.png',
            }
        if rel.parent.as_posix() == 'ch08/materials/m-series/replay':
            return path.name in {'index.html', 'd36.html', 'replay.css', 'replay.js'}
        if rel.parent.as_posix() == 'ch08/materials/m-series/walkthrough':
            return path.name in {'index.html', 'walkthrough.css', 'source.js', 'walkthrough.js'}
        if rel.parent.as_posix() == 'ch08/product-sdk':
            return path.name in {'main.py', 'REQUIREMENT.md', 'README.md'}
        if rel.parent.as_posix() == 'ch08/product-sdk/support':
            return path.name in {'prompt.py', 'isolate.py', 'runtime.py', 'limits.py'}
        return len(rel.parts) == 2 and path.name in {
            'index.html', 'chapter.css', 'agent-intro.css', 'harness-loop.css',
            'chapter.js', 'chapter-slides.js', 'agent-ink.js', 'agent-intro.js', 'harness-loop.js',
            'bookmarks.js', 'bookmarks.json', 'source-focus.js', 'source-focus.css',
            'storyboard.js', 'chapter-player.js', 'v0-tools.js', 'harness-design.js', 'sdk-reuse.js', 'harness-design.css',
        }
    if rel.parts[0] == 'ch07':
        return ch07_in_release(rel)
    if any(part in SKIP_DIRS for part in rel.parts[:-1]):
        return False
    if path.suffix in SKIP_SUFFIXES or path.name.endswith(SKIP_ENDINGS) or path.name in SKIP_NAMES or path.name.startswith('.comments-'):
        return False
    if path.name in {SPEAKER_NAME, 'speaker-data.js'} and not PUBLISH_SPEAKER_PAGES:
        return False
    return True


def ch07_in_release(rel: Path) -> bool:
    local = rel.relative_to(CH07)
    if rel == CH07_STUDENT_EVALS or local.as_posix() in CH07_PLAYER_FILES:
        return True
    parts = local.parts
    if len(parts) == 3 and parts[0] == 'lessons' and parts[2] in {'index.html', 'lesson.js'}:
        return True
    if parts[:1] == ('slides',) and len(parts) >= 3 and parts[1].startswith('l7-'):
        if parts[2:] == ('index.html',):
            return True
        return ((parts[2] == 'materials')
                or (parts[1] == 'l7-5' and parts[2] == 'assets')) and local.suffix in CH07_MATERIAL_SUFFIXES
    if parts[:1] == ('replays',):
        replay = local.relative_to('replays')
        return (local.suffix in CH07_MATERIAL_SUFFIXES
                and any(replay.is_relative_to(exhibit) for exhibit in CH07_REPLAY_EXHIBITS))
    return PUBLISH_SPEAKER_PAGES and (
        local.name == SPEAKER_NAME or local.is_relative_to('narration')
    )


def package_ch07_product(source: Path, target: Path):
    product = source / 'product'
    dataset = source / 'materials/dataset'
    dataset_files = (
        'prepare_student_snapshot.py', 'build_snapshot.py', 'verify_snapshot.py',
        'datasets.lock.json', 'manifest.json', 'snapshot.records.sha256', 'license-sources.json', 'evals/queries.json',
    )
    with ZipFile(target, 'w', compression=ZIP_DEFLATED) as archive:
        for line in (product / 'SHA256SUMS').read_text(encoding='utf-8').splitlines():
            digest, name = line.split(maxsplit=1)
            path = product / name
            if hashlib.sha256(path.read_bytes()).hexdigest() != digest:
                raise ValueError(f'Chapter 7 product checksum mismatch: {name}')
            archive.write(path, f'ch07-r5-local/{name}')
        for name in ('README.md', 'SHA256SUMS'):
            archive.write(product / name, f'ch07-r5-local/{name}')
        archive.write(ROOT / 'LICENSE', 'ch07-r5-local/LICENSE')
        for name in dataset_files:
            archive.write(dataset / name, f'ch07-r5-local/dataset/{name}')
        archive.write(dataset / 'lerobot.db.gz', 'ch07-r5-local/dataset/lerobot.db.gz', ZIP_STORED)
        for notice in sorted((dataset / 'LICENSES').rglob('*')):
            if notice.is_file():
                archive.write(notice, f'ch07-r5-local/dataset/{notice.relative_to(dataset).as_posix()}')


def prepare_ch08_release(out: Path):
    from ch08_public_inspect import build as build_public_inspect
    chapter = out / 'courseware/ch08'
    build_public_inspect(chapter / 'inspect-d15')
    page = chapter / 'index.html'
    html = page.read_text(encoding='utf-8')
    html = re.sub(r'  <script src="(?:lesson-sources|storyboard-8-[123]|product-launch)\.js" defer></script>\n', '', html)
    html = re.sub(r'<a class="material-index"[^>]*>.*?</a>', '', html)
    page.write_text(html, encoding='utf-8')

    lesson = read_lesson(ROOT / 'courseware/ch08/lesson.js')
    lesson['publicSlides'] = True
    lesson['scenes'] = [scene for scene in lesson['scenes']
                        if scene['segment'].split()[0] in {'8.1', '8.2', '8.3', '8.4', '8.5'}]
    for scene in lesson['scenes']:
        del scene['script']
        scene['steps'] = [scene['title']] * len(scene['frames'])
        # 录前素材页只在讲师机提供。公开课件用同一步登记的静态回放。
        for frame in scene['frames']:
            if frame.get('href', '').startswith('./materials.html?story='):
                frame.update(frame['links'].pop(0))
    data = json.dumps(lesson, ensure_ascii=False)
    (chapter / 'lesson.js').write_text(f'window.lesson = {data};\n', encoding='utf-8')


def prepare_ch07_release(out: Path):
    chapter = out / 'courseware' / CH07
    source = ROOT / 'courseware' / CH07
    registry = json.loads((source / 'lesson-sources.json').read_text(encoding='utf-8'))
    live = registry['product_live_url']
    public = registry['product_public_url']
    guide_url = registry['product_recording_url']
    download = Path(registry['product_download_url']).name
    package_ch07_product(source, chapter / registry['product_download_url'])
    preview = (source / 'product/preview.html.in').read_text(encoding='utf-8')
    preview = preview.replace('<div class="examples" id="examples"></div>',
                              f'<p><a href="{download}" download>下载本地版（ZIP）</a> · '
                              f'<a href="index.html#r5-start">启动说明</a> · '
                              f'<a href="{live}">打开本机 R5 产品</a></p>')
    (chapter / public).write_text(preview, encoding='utf-8')
    guide = chapter / guide_url
    guide_html = re.sub(r'\s*<details data-local-recording>.*?</details>', '',
                        guide.read_text(encoding='utf-8'), flags=re.S)
    guide.write_text(guide_html.replace('<!-- student-download -->',
                     f'<p><a href="{download}" download>下载本地版（ZIP）</a></p>'), encoding='utf-8')
    for entry in [registry['presentation_url'], *(row['lesson_url'] for row in registry['lessons'])]:
        data = (chapter / entry).with_name('lesson.js')
        prefix = '../' * len(Path(entry).parent.parts)
        lesson = read_lesson(data)
        for scene in lesson['scenes']:
            opens_product = f'href="{live}"' in scene['html']
            scene['html'] = scene['html'].replace(f'href="{live}"', f'href="{prefix}{public}"')
            if opens_product:
                # Reading can collapse the slide body. Link to the guide so the
                # course player opens a page and the guide handles the download.
                scene['lead'] += (
                    f'<br><a href="{prefix}{public}" target="_blank" rel="noopener">打开 R5 产品 ↗</a> · '
                    f'<a href="{prefix}{guide_url}#r5-start" target="_blank" rel="noopener">下载与启动说明 ↗</a>'
                )
            if not PUBLISH_SPEAKER_PAGES:
                for key in ('script', 'scriptTarget', 'notes'):
                    scene.pop(key, None)
        data.write_text('window.lesson = ' + json.dumps(lesson, ensure_ascii=False, indent=2) + ';\n',
                        encoding='utf-8')
    for page in chapter.rglob('*.html'):
        original = page.read_text(encoding='utf-8')

        def source_link(match):
            href = match[2]
            if page == chapter / public and href == live:
                return match[0]
            parsed = urlsplit(href)
            if parsed.hostname in {'localhost', '127.0.0.1'} or 'ai-coding-resources' in parsed.path.split('/'):
                return match[1] + match[3] if match[1] else ''
            if not is_local(href):
                return match[0]
            target = resolve(page, href, out)
            if not target or target.exists() or not target.is_relative_to(out):
                return match[0]
            source = target.relative_to(out)
            if not (ROOT / source).is_file() or target.name == SPEAKER_NAME:
                return match[0]
            # Link to supporting source in the public repository without duplicating it in Pages.
            url = GITHUB_SOURCE + quote(source.as_posix())
            url += urlunsplit(('', '', '', parsed.query, parsed.fragment))
            return match[0].replace('href="' + href + '"', 'href="' + url + '"', 1)

        revised = ANCHORS.sub(source_link, original)
        if revised != original:
            page.write_text(revised, encoding='utf-8')


def read_lesson(path: Path):
    return json.loads(path.read_text(encoding='utf-8').strip()
                      .removeprefix('window.lesson = ').removesuffix(';'))


# 旧七节结构留下的目录，不是当前 3.1–3.5。
# practice/ 只被旧课链接；runs/ 是未经审阅的运行对比原型。
CH03_HELD = {
    Path('ch03/lessons/05-game-studio'),
    Path('ch03/lessons/06-sources'),
    Path('ch03/lessons/07-cleanup'),
    Path('ch03/lessons/01-memory-game/evidence.html'),
    # 本地审查生成物和讲师录前准备页不属于公开阅读资料。
    Path('ch03/lessons/02-rules/layout-review-321'),
    Path('ch03/lessons/02-rules/skill-test-321'),
    Path('ch03/lessons/03-debug/creation-demo-guide.html'),
    Path('ch03/practice'),
    Path('ch03/runs'),
}


def courseware_in_release(rel: Path) -> bool:
    # 第三章发布当前五节阅读与演示页及其配套资源。
    # 旧课目录、未审阅原型和讲师稿不发布；讲师稿由 wanted() 排除。
    if not rel.parts or rel.parts[0] != 'ch03':
        return True
    return not any(rel == held or rel.is_relative_to(held) for held in CH03_HELD)


def copy_sources(out: Path):
    copied = 0
    for src_rel, dst_rel in SITE_SOURCES:
        src = ROOT / src_rel
        for path in sorted(src.rglob('*')):
            if not path.is_file():
                continue
            rel = path.relative_to(src)
            if dst_rel == 'courseware' and not courseware_in_release(rel):
                continue
            if not wanted(path, rel):
                continue
            target = out / dst_rel / rel
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(path, target)
            copied += 1
    return copied


def strip_speaker_links(out: Path):
    if PUBLISH_SPEAKER_PAGES:
        return 0
    stripped = 0
    for page in out.rglob('*.html'):
        text = page.read_text(encoding='utf-8')
        new, n = SPEAKER_LINK.subn('', text)
        if n:
            page.write_text(new, encoding='utf-8')
            stripped += n
    return stripped


def strip_local_inspect_routes(out: Path):
    stripped = 0
    for page in out.rglob('*.html'):
        text = page.read_text(encoding='utf-8')
        new, n = INSPECT_ROUTE.subn('', text)
        if n:
            page.write_text(new, encoding='utf-8')
            stripped += n
    return stripped


class Refs(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs = []

    def handle_starttag(self, tag, attrs):
        for key, value in attrs:
            if key in ('href', 'src', 'poster') and value:
                self.refs.append(value)


def is_local(ref: str) -> bool:
    if ref.startswith(('#', 'data:', 'mailto:', 'javascript:', 'tel:', '//')):
        return False
    return not urlsplit(ref).scheme


def resolve(page: Path, ref: str, out: Path):
    path = unquote(urlsplit(ref).path)
    if not path:
        return None
    target = (out / path.lstrip('/')) if path.startswith('/') else (page.parent / path)
    target = target.resolve()
    if path.endswith('/') or target.is_dir():
        target = target / 'index.html'
    return target


ANCHORS = re.compile(r'(<strong>)?<a\b[^>]*\bhref="([^"]*)"[^>]*>(.*?)</a>', re.S)


def strip_unreleased_courseware_links(out: Path):
    courseware = out / 'courseware'
    for page in out.rglob('*.html'):
        original = page.read_text(encoding='utf-8')

        def keep_link(match):
            href = match[2]
            if is_local(href):
                target = resolve(page, href, out)
                if target and target.is_relative_to(courseware):
                    rel = target.relative_to(courseware)
                    if rel.parts and not courseware_in_release(rel):
                        return match[1] + match[3] if match[1] else ''
            return match[0]

        updated = ANCHORS.sub(keep_link, original)
        if updated != original:
            page.write_text(updated, encoding='utf-8')


def prepare_memory_release(out: Path):
    lesson_dir = out / 'courseware' / MEMORY_LESSON
    local_showcase = 'http://127.0.0.1:4397/'
    shutil.copy2(SHOWCASE / 'game-only.html', lesson_dir)
    cases = json.loads((SHOWCASE / 'case-map.json').read_text(encoding='utf-8'))['cases']
    public_cases = [{key: case[key] for key in ('archive_id', 'display_id')} for case in cases]
    (lesson_dir / 'case-map.json').write_text(json.dumps({'cases': public_cases}) + '\n', encoding='utf-8')

    gallery = lesson_dir / 'cases.html'
    html = gallery.read_text(encoding='utf-8')
    html = html.replace('<figcaption>04 号游戏</figcaption>',
                        '<figcaption>04 号游戏 · 可能提前通关</figcaption>')
    html = html.replace(local_showcase + 'game-only.html', 'game-only.html')
    html = html.split('<footer>', 1)[0] + '<footer><a href="index.html">返回 3.1 课件</a></footer></body></html>\n'
    if local_showcase in html:
        raise ValueError('Unconverted local showcase link in the public gallery')
    for case in cases:
        if not (lesson_dir / case['game']).is_file() or f'href="{case["presentation"]}"' not in html:
            raise ValueError(f'Missing game or gallery link for {case["archive_id"]}')
    gallery.write_text(html, encoding='utf-8')

    data = lesson_dir / 'lesson.js'
    prefix = 'window.lesson = '
    lesson = json.loads(data.read_text(encoding='utf-8').strip().removeprefix(prefix).removesuffix(';'))
    for scene in lesson['scenes']:
        if (scene.get('repro') or {}).get('label') == '讲师材料':
            scene.pop('repro', None)
        scene['html'] = scene['html'].replace(local_showcase + 'games/a2/index.html', 'games/a2/index.html')
    data.write_text(prefix + json.dumps(lesson, ensure_ascii=False, indent=2) + ';\n', encoding='utf-8')


def check_links(out: Path):
    problems = []
    for page in sorted(out.rglob('*.html')):
        parser = Refs()
        parser.feed(page.read_text(encoding='utf-8'))
        if page.name == 'index.html' and (
            page.parent in {out / 'courseware' / folder for folder in (MEMORY_LESSON, CH07)}
            or page.is_relative_to(out / 'courseware' / CH07 / 'lessons')
        ):
            for scene in read_lesson(page.with_name('lesson.js'))['scenes']:
                parser.feed(scene['html'])
                parser.refs.extend(ref['url'] for ref in scene.get('refs', []))
                parser.refs.extend(link['url'] for step in scene.get('repro', {}).get('steps', [])
                                   for link in step.get('links', []))
        for ref in parser.refs:
            if not is_local(ref):
                continue
            target = resolve(page, ref, out)
            if target is not None and not target.exists():
                problems.append(f'{page.relative_to(out)}: {ref}')
    for css in sorted(out.rglob('*.css')):
        for ref in re.findall(r'url\(\s*["\']?([^)"\']+)', css.read_text(encoding='utf-8')):
            if not is_local(ref):
                continue
            target = (css.parent / unquote(urlsplit(ref).path)).resolve()
            if not target.exists():
                problems.append(f'{css.relative_to(out)}: {ref}')
    return problems


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('--out', type=Path, default=ROOT / '_site')
    args = parser.parse_args()
    out = args.out.resolve()
    if out.exists():
        shutil.rmtree(out)
    out.mkdir(parents=True)

    copied = copy_sources(out)
    prepare_memory_release(out)
    prepare_ch07_release(out)
    prepare_ch08_release(out)
    stripped = strip_speaker_links(out)
    strip_local_inspect_routes(out)
    strip_unreleased_courseware_links(out)
    (out / 'index.html').write_text(ROOT_INDEX, encoding='utf-8')
    (out / '.nojekyll').write_text('')

    problems = check_links(out)
    pages = len(list(out.rglob('*.html')))
    print(f'Site: {out}')
    print(f'Files copied: {copied}; HTML pages: {pages}; speaker links removed: {stripped}')
    if problems:
        print(f'{len(problems)} broken local reference(s):', file=sys.stderr)
        for line in problems:
            print('  ' + line, file=sys.stderr)
        sys.exit(1)
    print('Local links: OK')


if __name__ == '__main__':
    main()
