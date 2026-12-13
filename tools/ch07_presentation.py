#!/usr/bin/env python3
"""Assemble the chapter 7 player from its existing section sources."""
import argparse
import html
import json
import posixpath
import re
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit

ROOT = Path(__file__).resolve().parents[1]
BOARD = ROOT / 'courseware/ch07'
BASE = '/' + BOARD.relative_to(ROOT).as_posix() + '/'
REGISTRY = BOARD / 'lesson-sources.json'
LINKS = re.compile(r"""(\b(?:href|src|poster|data-src)\s*=\s*)(['"])(.*?)\2""", re.S)
IDS = re.compile(r'\bid="([^"]+)"')


def read_deck(section):
    return json.loads((BOARD / section['directory'] / 'lesson.js').read_text()
                      .removeprefix('window.lesson = ').strip().removesuffix(';'))


def load_chapter():
    registry = json.loads(REGISTRY.read_text())
    sections = registry['lessons']
    return registry, [(section, read_deck(section)) for section in sections]


def scene_id(section, ident):
    return f'{section["id"]}-{ident}'


def section_links(sections):
    return {
        section['presentation_url']: {
            'prefix': section['id'], 'url': section['lesson_url'],
            'first': data['scenes'][0]['id'],
            'pages': [scene['id'] for scene in data['scenes']],
            'aliases': section.get('presentation_aliases', {}),
        }
        for section, data in sections
    }


def resolve(ref, source, destination, registry, entries):
    materials = registry['presentation_material_routes']
    if ref in materials:
        ref, source = materials[ref], ''
    url = urlsplit(ref)
    if url.scheme or url.netloc or not url.path:
        return ref
    absolute = posixpath.normpath(
        url.path if url.path.startswith('/') else BASE + posixpath.join(source, url.path)
    )
    entry = entries.get(absolute.removeprefix(BASE)) if absolute.startswith(BASE) else None
    fragment, query = url.fragment, url.query
    if absolute.startswith(BASE) and (replacement := materials.get(absolute.removeprefix(BASE))):
        absolute = BASE + replacement
    if entry:
        scene = entry['aliases'].get(fragment, fragment)
        if scene not in entry['pages']:
            scene = entry['first']
        if fragment in entry['aliases']:
            query = re.sub(r'(?:(?<=&)|^)step=[^&]*', 'step=0', query)
        absolute = BASE + (entry['url'] if destination else registry['presentation_url'])
        fragment = f'{entry["prefix"]}-{scene}'
    relative = posixpath.relpath(absolute, BASE + destination)
    return urlunsplit(('', '', relative, query, fragment))


def rewrite_html(markup, translate):
    def attribute(match):
        value = html.unescape(match[3])
        revised = translate(value)
        if revised == value:
            return match[0]
        quote = match[2]
        return match[1] + quote + html.escape(revised, quote=True) + quote

    return LINKS.sub(attribute, markup)


def namespace_ids(markup, prefix):
    # Make each slide's SVG definitions independent when all sections share the DOM.
    ids = set(IDS.findall(markup))
    for ident in ids:
        renamed = prefix + '-' + ident
        markup = (markup.replace(f'id="{ident}"', f'id="{renamed}"')
                  .replace(f'url(#{ident})', f'url(#{renamed})')
                  .replace(f'href="#{ident}"', f'href="#{renamed}"'))
    return markup


def merge(registry, sections, *, separate=False):
    entries = section_links(sections)
    # The chapter player renders section progress in the shared player's empty bars.
    deck = {'title': '第 7 课 · Workflow', 'chapter': '第 7 课 · Workflow',
            'section': '7', 'scenes': [], 'segments': [], 'sectionSegments': {}}
    for section, source in sections:
        destination = posixpath.dirname(section['lesson_url'] if separate else registry['presentation_url'])

        def translate(value):
            return resolve(value, section['directory'], destination, registry, entries)

        # The kicker and sidebar identify the section; progress uses its topics.
        name = section['number'] + ' ' + section['title']
        short_labels = {scene['segment']: scene['segmentLabel'] for scene in source['scenes']
                        if scene.get('segmentLabel')}
        deck['sectionSegments'][name] = [
            dict(segment, shortLabel=short_labels[segment['label']])
            if segment['label'] in short_labels else segment
            for segment in source['segments']
        ]
        narration = (json.loads((BOARD / section['narration_source']).read_text())
                     if section['id'] == 'P4' else None)
        for source_scene in source['scenes']:
            scene = dict(source_scene)
            scene['id'] = scene_id(section, source_scene['id'])
            scene['segment'] = name
            scene['topic'] = source_scene['segment']
            scene.pop('segmentLabel', None)
            scene['layout'] = (scene.get('layout', '') + ' chapter-' + section['id'].lower()).strip()
            if section['id'] == 'P3':
                scene['scriptTarget'] = [f'{scene["id"]}-{step}-0' for step in range(len(scene['steps']))]
            elif narration:
                scene['scriptTarget'] = [
                    segment['id'] for item in narration['items'] for segment in item.get('segments', [])
                    if segment['view']['kind'] == 'ppt' and segment['view']['page'] == source_scene['id']
                ] or [section['id']]
            else:
                scene['scriptTarget'] = [scene['id']]
            markup = scene['html']
            markup = rewrite_html(markup, translate)
            markup = re.sub(r'<style>.*?</style>', lambda match: re.sub(
                rf'#{re.escape(source_scene["id"])}(?![\w-])', '#' + scene['id'], match[0]
            ), markup, flags=re.S)
            scene['html'] = namespace_ids(markup, scene['id'])
            scene['refs'] = [dict(ref, url=translate(ref['url'])) for ref in scene.get('refs', [])]
            if 'repro' in scene:
                steps = [dict(step, links=[dict(link, url=translate(link['url']))
                                          for link in step.get('links', [])])
                         for step in scene['repro']['steps']]
                scene['repro'] = dict(scene['repro'], steps=steps)
            deck['scenes'].append(scene)
    return deck


def redirect_html(section, pages, destination):
    aliases = html.escape(json.dumps(section.get('presentation_aliases', {})), quote=True)
    page_list = html.escape(json.dumps(pages), quote=True)
    title = '第 7 课 PPT · ' + section['number']
    return (f'<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>{title}</title>'
            f'<p><a id="chapter-ppt" href="{destination}?mode=slides#{scene_id(section, pages[0])}">'
            f'打开{title}</a></p>'
            f'<script src="../redirect-ppt.js" data-aliases="{aliases}" data-pages="{page_list}"></script></html>\n')


def lesson_html(template, lessons, index):
    section = lessons[index]
    directory = posixpath.dirname(section['lesson_url'])
    title = html.escape(section['number'] + ' ' + section['title'])
    links = []
    for neighbor, rel, label in [(index - 1, 'prev', '← 上一节'), (index + 1, 'next', '下一节 →')]:
        if neighbor >= len(lessons):
            continue
        if neighbor < 0:
            target, label = '../ch06/lessons/05-chatgpt-tricks/index.html', '← 上一章'
        else:
            target = lessons[neighbor]['lesson_url']
        links.append(f'<a href="{posixpath.relpath(target, directory)}" rel="{rel}">{label}</a>')

    def relative(ref):
        return ref if ref == 'lesson.js' else posixpath.relpath(ref, directory)

    page = rewrite_html(template, relative)
    page = re.sub(r'<div class="chapter-nav">.*?</div>',
                  '<div class="chapter-nav">' + ''.join(links) + '</div>', page)
    return (page.replace('第 7 课 · Workflow', title)
            .replace('第 7 课课程内容', title)
            .replace('课程首页</a></nav>', '课程首页</a><span aria-hidden="true">›</span>'
                     '<span>第 7 章 · Harness</span></nav>'))


def outputs():
    registry, sections = load_chapter()
    path = BOARD / registry['presentation_url']
    deck = merge(registry, sections)
    deck['lessonUrls'] = {str(i): section['lesson_url'] for i, (section, _) in enumerate(sections)}
    deck['lessonUrls']['-1'] = '../ch06/lessons/05-chatgpt-tricks/index.html'
    yield path.with_name('lesson.js'), 'window.lesson = ' + json.dumps(deck, ensure_ascii=False, indent=2) + ';\n'
    # Keep the continuous presentation for old bookmarks and the full-deck link.
    split = merge(registry, sections, separate=True)
    offset = 0
    for index, (section, data) in enumerate(sections):
        entry = BOARD / section['lesson_url']
        yield entry, lesson_html(path.read_text(), registry['lessons'], index)
        scenes = split['scenes'][offset:offset + len(data['scenes'])]
        segments = split['sectionSegments'][scenes[0]['segment']]
        for scene in scenes:
            offset += 1
            scene['chapterPage'] = offset
            scene['segment'] = scene.pop('topic')
        lesson = dict(title=section['title'], chapter='第 7 章 · Harness',
                      section=section['number'], scenes=scenes, segments=[], topics=segments)
        yield entry.with_name('lesson.js'), 'window.lesson = ' + json.dumps(lesson, ensure_ascii=False, indent=2) + ';\n'
        legacy_path = BOARD / section['presentation_url']
        destination = posixpath.relpath(path, legacy_path.parent)
        yield legacy_path, redirect_html(section, [scene['id'] for scene in data['scenes']], destination)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    for path, contents in outputs():
        if args.check:
            if not path.is_file() or path.read_text() != contents:
                raise SystemExit(f'Rebuild chapter 7: {path.relative_to(ROOT)} is out of date')
        elif not path.is_file() or path.read_text() != contents:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(contents)


if __name__ == '__main__':
    main()
