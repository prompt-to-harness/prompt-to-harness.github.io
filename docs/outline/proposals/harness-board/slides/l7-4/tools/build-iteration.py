#!/usr/bin/env python3
"""Render real P4 iteration conversations and review notes into private HTML."""
import argparse
import html
import importlib.util
import json
import os
from pathlib import Path

HERE = Path(__file__).resolve().parents[1]
ROOT = HERE.parents[5]
spec = importlib.util.spec_from_file_location('p4_shell', HERE.parents[1] / 'case-snapshots/build.py')
shared = importlib.util.module_from_spec(spec)
spec.loader.exec_module(shared)


def link(path, out, label=None):
    return f'<a href="{html.escape(os.path.relpath(path, out))}">{html.escape(label or path.name)}</a>'


def product_replay(work, out, label):
    """Use the existing product replay UI; selected samples remain original records."""
    selection = out / 'replay-selection.json'
    if not selection.exists():
        return
    import hashlib
    import shutil
    original = ROOT / 'ai-coding-resources/research/harness-engineering/product-replay-20261103'
    target = out / 'product'
    target.mkdir(exist_ok=True)
    assets = {}
    for name in ['index.html', 'app.js', 'style.css', 'workflow-panel.css', 'workflow-panel.js',
                 'product-replay.css', 'product-replay.js']:
        source = original / name
        shutil.copy2(source, target / name)
        assets[name] = hashlib.sha256(source.read_bytes()).hexdigest()
    cases = []
    for chosen in json.loads(selection.read_text()):
        source = work / chosen['sample']
        raw = json.loads(source.read_text())
        result = dict(raw['metadata']['result'])
        result['question'] = raw['input']
        result['trace'] = [e['data'] for e in raw['events'] if e.get('event') == 'info' and isinstance(e.get('data'), dict) and e['data'].get('stage')]
        case = dict(id=chosen['id'], title=chosen['title'], group=label,
                    kind='product', question=raw['input'], version=chosen['version'],
                    scope='原始产品运行；日期和次数见来源，失败、重试与停止保留。',
                    source=dict(file=chosen['sample'], sha256=hashlib.sha256(source.read_bytes()).hexdigest()),
                    raw_result=raw['metadata']['result'], result=result, default_event=0)
        cases.append(shared.scrub(case))
        (target / (case['id'] + '.json')).write_text(json.dumps(case, ensure_ascii=False, indent=2) + '\n')
    (target / 'case-data.js').write_text('window.COURSE_CASES=' + json.dumps(cases, ensure_ascii=False).replace('</', '<\\/')
                                       + ';\nwindow.COURSE_PPT="/docs/outline/proposals/harness-board/slides/l7-4/index.html";\n')
    (target / 'manifest.json').write_text(json.dumps(dict(ui_source=str(original.relative_to(ROOT)), assets=assets,
                                                       cases=[dict(id=c['id'], source=c['source']) for c in cases]), ensure_ascii=False, indent=2) + '\n')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--work', type=Path, required=True)
    ap.add_argument('--run', required=True)
    ap.add_argument('--label', default='第四节 · 实际过程与核验')
    args = ap.parse_args()
    work = args.work.resolve()
    if not work.is_relative_to((ROOT / 'ai-coding-resources').resolve()):
        raise ValueError('Conversation records stay in the private resource checkout')
    out = work / 'recording'
    out.mkdir(exist_ok=True)
    product_replay(work, out, args.label)
    repo = work / 'runs' / args.run / 'repo'
    logs = repo.parent / 'log'
    cards, nav = [], []
    used_prompts = [work / line.split()[0] for line in (work / 'prompts.lock').read_text().splitlines() if line.strip()]
    for p in sorted(set(used_prompts)):
        anchor = p.stem
        nav.append(f'<a href="#{anchor}">{html.escape(anchor)}</a>')
        cards.append(f'<section class="card" id="{anchor}"><h2>实际请求：{html.escape(p.name)}</h2>'
                     f'{link(p, out, "请求源文件")}{shared.pretty(p.read_text())}</section>')
    for raw in sorted(logs.glob('*.jsonl')):
        ident = raw.stem
        p = logs / f'{ident}.answer.md'
        records = [json.loads(line) for line in raw.read_text().splitlines() if line.strip()]
        statuses = [record.get('type') for record in records]
        messages = [record['item']['text'] for record in records
                    if record.get('type') == 'item.completed'
                    and record.get('item', {}).get('type') == 'agent_message']
        if not messages and not p.exists():
            continue
        reply = p.read_text() if p.exists() else messages[-1]
        status = '正常结束' if 'turn.completed' in statuses else '中断或未完成；以下是最后一条原始消息'
        anchor = 'reply-' + ident
        nav.append(f'<a href="#{anchor}">{html.escape(ident)} 回复</a>')
        cards.append(f'<section class="card" id="{anchor}"><h2>{html.escape(ident)} · Codex 原始回复</h2>'
                     f'<p>{status}。完整命令和返回保留在 JSONL；此页不制作模拟对话。</p>'
                     f'{link(raw, out, "完整交互 JSONL")}'
                     + (f' · {link(p, out, "原始回复")}' if p.exists() else ' · 从 JSONL 提取最后一条原始消息，未补写回复文件')
                     + f'{shared.pretty(reply)}</section>')
    docs = [work / 'README.md', work / 'review.md', work / 'recording' / 'RECORD.md',
            repo / 'BASELINE-CHECK.md', repo / 'SPEC.md', repo / 'WORKFLOW-CONTRACT.md', repo / 'CHANGE-REVIEW.md']
    docs += sorted((repo / 'artifacts').glob('**/*.md')) + sorted((repo / 'work').glob('*.md'))
    used_anchors = set()
    for i, p in enumerate(p for p in docs if p.exists()):
        anchor = 'doc-' + str(i)
        # Stable filename anchors are used by operation prompts; duplicates get a suffix.
        preferred = p.stem.lower()
        if preferred not in used_anchors:
            anchor = preferred
        used_anchors.add(anchor)
        nav.append(f'<a href="#{anchor}">{html.escape(p.name)}</a>')
        cards.append(f'<section class="card" id="{anchor}"><h2>{html.escape(str(p.relative_to(work)))}</h2>'
                     f'{link(p, out, "源文件")}{shared.pretty(p.read_text())}</section>')
    batch_links = []
    for p in sorted(out.glob('*/summary.json')):
        data = json.loads(p.read_text())
        batch_links.append(link(p.parent / 'index.html', out,
                                f'{data["label"]}：{data["passed"]}/{data["total"]}'))
    intro = '<section class="card"><h2>真实记录导航</h2><p>请求、原始回复和备课方核验分别保留。评测数字来自指定 Inspect 日志。</p>'
    intro += '<p>' + ' · '.join(batch_links) + '</p></section>'
    bindings = out / 'bindings.json'
    if bindings.exists():
        for section in json.loads(bindings.read_text()):
            anchor = section['id']
            nav.append(f'<a href="#{html.escape(anchor)}">{html.escape(section["title"])}</a>')
            intro += f'<section class="card" id="{html.escape(anchor)}"><h2>{html.escape(section["title"])}</h2>'
            intro += ''.join(f'<p>{html.escape(text)}</p>' for text in section['paragraphs'])
            intro += '<ul>' + ''.join(f'<li><a href="{html.escape(item["href"], quote=True)}">{html.escape(item["label"])}</a></li>'
                                     for item in section.get('links', [])) + '</ul></section>'
    if (out / 'product/index.html').exists():
        intro += '<section class="card"><h2>在产品界面核对</h2><p>' + link(out / 'product/index.html', out, '打开接入检查的原始回答与运行链路') + '</p></section>'
    content = ('<!doctype html><html lang="zh-CN"><meta charset="utf-8">'
               '<meta name="viewport" content="width=device-width,initial-scale=1">'
               f'<title>第四节实际过程 · {html.escape(args.run)}</title><style>{shared.CSS}</style>'
               '<header><a href="/docs/outline/proposals/harness-board/#P4">返回第四节</a>'
               f'<h1>{html.escape(args.label)}</h1></header>'
               f'<nav class="toolbar">{"".join(nav)}</nav><main>{intro}{"".join(cards)}</main></html>')
    (out / 'index.html').write_text(content)
    print(out / 'index.html')


if __name__ == '__main__':
    main()
