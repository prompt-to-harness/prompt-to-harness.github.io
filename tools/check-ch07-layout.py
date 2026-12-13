#!/usr/bin/env python3
"""Check and optionally capture every rendered chapter 7 presentation state."""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import mkdtemp
from threading import Thread

from playwright.sync_api import sync_playwright

from ch07_presentation import BASE, ROOT, load_chapter, scene_id

VIEWPORTS = {
    'recording': (1280, 784),
    'tall': (1446, 1252),
    'narrow': (800, 700),
}

SETTLE = """async () => {
  await document.fonts.ready;
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
}"""

LAYOUT = r"""() => {
  const slide = document.querySelector('.scene:not([hidden])');
  const frame = slide.getBoundingClientRect();
  const progress = slide.querySelector('.segment-bar').getBoundingClientRect();
  const tolerance = frame.width / 1280 * 3;
  const issues = new Set();
  const overlaps = (a, b) =>
    Math.min(a.right, b.right) - Math.max(a.left, b.left) > tolerance &&
    Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > tolerance;
  const outside = (r, outer) =>
    r.left < outer.left - tolerance || r.right > outer.right + tolerance ||
    r.top < outer.top - tolerance || r.bottom > outer.bottom + tolerance;

  const shown = new Map();
  function visible(el) {
    if (el === slide) return true;
    if (!shown.has(el)) {
      const style = getComputedStyle(el);
      const closedDetails = el.closest('details:not([open])');
      const collapsed = closedDetails && el.closest('summary')?.parentElement !== closedDetails;
      shown.set(el, !collapsed && style.display !== 'none' && style.visibility === 'visible' &&
        Number(style.opacity) > 0 && visible(el.parentElement));
    }
    return shown.get(el);
  }
  function inScrollPanel(el, rect) {
    for (let box = el; box !== slide; box = box.parentElement) {
      const {overflowX, overflowY} = getComputedStyle(box);
      const bounds = box.getBoundingClientRect();
      if ((/auto|scroll/.test(overflowX) && (rect.left < bounds.left - tolerance ||
          rect.right > bounds.right + tolerance)) ||
          (/auto|scroll/.test(overflowY) && (rect.top < bounds.top - tolerance ||
          rect.bottom > bounds.bottom + tolerance))) return true;
    }
    return false;
  }

  const headings = [];
  const body = [];
  const walker = document.createTreeWalker(slide, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const el = node.parentElement;
    const label = node.textContent.trim().replace(/\s+/g, ' ').slice(0, 35);
    // SVG cameras deliberately crop parts of the drawing. Audit the rendered
    // frame and review the artwork in screenshots rather than measuring each node.
    if (!label || el.closest('svg, style, script, .segment-bar') || !visible(el)) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    const entries = el.closest('.scene-content') ? body :
      el.closest('.scene-kicker, h2, .lede') ? headings : null;
    if (!entries) continue;
    for (const rect of range.getClientRects()) {
      if (rect.width > 0 && rect.height > 0 && !inScrollPanel(el, rect)) {
        entries.push({rect, label, el});
      }
    }
  }
  for (const [i, heading] of headings.entries()) {
    if (outside(heading.rect, frame)) issues.add('标题区裁切 · ' + heading.label);
    for (const next of [...headings.slice(i + 1), ...body]) {
      if (heading.el !== next.el && overlaps(heading.rect, next.rect)) {
        issues.add('标题区重叠 · ' + heading.label + ' / ' + next.label);
      }
    }
  }
  for (const [i, {rect, label, el}] of body.entries()) {
    if (outside(rect, frame)) issues.add('正文裁切 · ' + label);
    if (overlaps(rect, progress)) issues.add('正文与进度条重叠 · ' + label);
    for (const next of body.slice(i + 1)) {
      if (el !== next.el && overlaps(rect, next.rect)) {
        issues.add('正文重叠 · ' + label + ' / ' + next.label);
      }
    }
  }
  for (const media of slide.querySelectorAll('.scene-content :is(iframe, img)')) {
    if (media.closest('svg') || !visible(media)) continue;
    const rect = media.getBoundingClientRect();
    if (!rect.width || !rect.height || inScrollPanel(media, rect)) continue;
    const label = media.getAttribute('title') || media.getAttribute('alt') || media.localName;
    if (outside(rect, frame)) issues.add('素材裁切 · ' + label);
    if (overlaps(rect, progress)) issues.add('素材与进度条重叠 · ' + label);
    if (headings.some(({rect: title}) => overlaps(title, rect))) issues.add('素材与标题区重叠 · ' + label);
  }
  for (const link of slide.querySelectorAll('a[href]')) {
    if (!visible(link) || link.closest('svg')) continue;
    const rect = link.getBoundingClientRect();
    if (!rect.width || !rect.height || inScrollPanel(link, rect)) continue;
    const label = link.textContent.trim().slice(0, 35);
    if (outside(rect, frame) || overlaps(rect, progress)) {
      issues.add('材料链接超出可用区域 · ' + label);
      continue;
    }
    const y = (rect.top + rect.bottom) / 2;
    if (![.2, .5, .8].some(x => link.contains(document.elementFromPoint(rect.left + rect.width * x, y)))) {
      issues.add('材料链接被遮挡 · ' + label);
    }
  }
  const topics = [...slide.querySelectorAll('.section-topic')].map(topic => {
    const name = topic.querySelector('span');
    if (name.scrollWidth > name.clientWidth + 1) issues.add('进度条段名裁切 · ' + name.textContent);
    const track = topic.querySelector('[role="progressbar"]');
    return [track.getAttribute('aria-label'), name.textContent, Number(track.getAttribute('aria-valuenow')),
      topic.hasAttribute('aria-current')];
  });
  return {id: slide.id, issues: [...issues], topics};
}"""


class StaticFiles(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def copyfile(self, source, output):
        try:
            super().copyfile(source, output)
        except (BrokenPipeError, ConnectionResetError):
            pass


def expected_states(sections):
    for section, deck in sections:
        short_labels = {scene['segment']: scene['segmentLabel'] for scene in deck['scenes']
                        if scene.get('segmentLabel')}
        elapsed = dict.fromkeys((segment['label'] for segment in deck['segments']), 0)
        for scene in deck['scenes']:
            count = max(1, len(scene['steps']))
            for step in range(count):
                topics = []
                for segment in deck['segments']:
                    label = segment['label']
                    active = label == scene['segment']
                    seconds = elapsed[label] + (scene['seconds'] * (step + 1) / count if active else 0)
                    percent = min(100, int(100 * seconds / segment['seconds'] + 0.5))
                    topics.append([label, short_labels.get(label, label), percent, active])
                yield scene_id(section, scene['id']), step, topics
            elapsed[scene['segment']] += scene['seconds']


def check(browser, base, states, screenshots, viewports):
    issues = []
    evidence = None
    for viewport_name, (width, height) in viewports.items():
        page = browser.new_page(viewport={'width': width, 'height': height}, reduced_motion='reduce')
        page.goto(base, wait_until='domcontentloaded')
        page.locator('.scene:not([hidden])').wait_for()
        for number, (ident, step, topics) in enumerate(states, 1):
            page.evaluate(SETTLE)
            actual = page.evaluate(LAYOUT)
            assert actual['id'] == ident, (viewport_name, number, ident, actual['id'])
            assert page.locator('#page-badge').inner_text().endswith(f'-{step+1:02}'), page.url
            if actual['topics'] != topics:
                actual['issues'].append(f'节内进度不符 · {actual["topics"]} ≠ {topics}')
            if actual['issues'] and evidence is None:
                evidence = Path(mkdtemp(prefix='ch07-layout-failures-'))
            output = screenshots or (evidence if actual['issues'] else None)
            if output:
                target = output / viewport_name
                target.mkdir(parents=True, exist_ok=True)
                page.screenshot(path=target / f'{number:02}-{ident}-{step+1:02}.png', animations='disabled')
            issues.extend(f'{viewport_name} {ident} 第 {step+1} 步：{issue}' for issue in actual['issues'])
            page.keyboard.press('ArrowRight')
        page.close()
    if issues:
        raise SystemExit('\n'.join(issues) + f'\n截图：{screenshots or evidence}')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--browser', choices=['chromium', 'webkit'], default='chromium')
    parser.add_argument('--screenshots', type=Path)
    parser.add_argument('--origin', help='Use a clean checkout served at this HTTP origin')
    parser.add_argument('--viewport', choices=VIEWPORTS, action='append')
    options = parser.parse_args()
    registry, sections = load_chapter()
    states = list(expected_states(sections))
    viewports = {name: VIEWPORTS[name] for name in options.viewport or VIEWPORTS}

    def verify(origin):
        url = origin.rstrip('/') + BASE + registry['presentation_url'] + '?mode=slides'
        with sync_playwright() as playwright:
            browser = getattr(playwright, options.browser).launch()
            check(browser, url, states, options.screenshots, viewports)
            for section, deck in sections:
                lesson = origin.rstrip('/') + BASE + section['lesson_url'] + '?mode=slides'
                output = options.screenshots / section['number'] if options.screenshots else None
                check(browser, lesson, list(expected_states([(section, deck)])), output, viewports)
            browser.close()

    if options.origin:
        verify(options.origin)
    else:
        with ThreadingHTTPServer(('127.0.0.1', 0), partial(StaticFiles, directory=str(ROOT))) as server:
            Thread(target=server.serve_forever, daemon=True).start()
            try:
                verify(f'http://127.0.0.1:{server.server_port}')
            finally:
                server.shutdown()
    print(f'第 7 课全课与分节版面、节内进度通过 · {options.browser} · {len(states)} 个演示状态 × {len(viewports)} 个窗口尺寸')


if __name__ == '__main__':
    main()
