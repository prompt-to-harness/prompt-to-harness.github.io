#!/usr/bin/env python3
"""Render existing P4 teaching inputs for browser reading; no product runs."""
import html
import importlib.util
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parents[1]
ROOT = HERE.parents[5]
BOARD = ROOT / 'docs/outline/proposals/harness-board'
OUT = ROOT / 'ai-coding-resources/research/harness-engineering/case-audit-20261102/p4-teaching'
spec = importlib.util.spec_from_file_location('case_html', BOARD / 'case-snapshots/build.py')
shared = importlib.util.module_from_spec(spec)
spec.loader.exec_module(shared)
esc = html.escape


def page(title, body, navigation=''):
    # These are preparation documents, so do not use the replay-only shell label.
    return ('<!doctype html><html lang="zh-CN"><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width,initial-scale=1">'
            f'<title>{esc(title)}</title><style>{shared.CSS}</style>'
            f'<header><a href="/docs/outline/proposals/harness-board/#P4">返回第四节</a>'
            f'<h1>{esc(title)}</h1></header><nav class="toolbar">{navigation}</nav>'
            f'<main>{body}</main></html>')


def inline(text):
    text = esc(text)
    text = re.sub(r'`([^`]+)`', r'<code>\1</code>', text)
    text = re.sub(r'\*\*([^*]+)\*\*', r'<strong>\1</strong>', text)
    return re.sub(r'\[([^\]]+)\]\(([^)]+)\)', r'<a href="\2">\1</a>', text)


def practice():
    source = (HERE / 'materials/PRACTICE.md').read_text()
    chunks = re.split(r'^## ', source, flags=re.M)[1:]
    anchors = ['practice-1', 'practice-2', 'practice-3', 'record', 'preparation']
    assert len(chunks) == len(anchors)
    body, nav = [], []
    for anchor, chunk in zip(anchors, chunks):
        title, text = chunk.split('\n', 1)
        nav.append(f'<a href="#{anchor}">{esc(title)}</a>')
        blocks = []
        code = None
        table = []
        for line in text.splitlines() + ['']:
            if line.startswith('```'):
                if code is None:
                    code = []
                else:
                    blocks.append(shared.pretty('\n'.join(code)))
                    code = None
                continue
            if code is not None:
                code.append(line)
                continue
            if line.startswith('|'):
                cells = [x.strip() for x in line.strip('|').split('|')]
                if not all(re.fullmatch(r':?-+:?', x) for x in cells):
                    table.append(cells)
                continue
            if table:
                blocks.append('<table>' + ''.join('<tr>' + ''.join(f'<td>{inline(c)}</td>' for c in row) + '</tr>' for row in table) + '</table>')
                table = []
            if line.strip():
                blocks.append(f'<p>{inline(line.removeprefix("- "))}</p>')
        assert code is None
        body.append(f'<section class="card" id="{anchor}"><h2>{esc(title)}</h2>{"".join(blocks)}</section>')
    lead = source.split('\n## ', 1)[0].splitlines()[1:]
    intro = ''.join(f'<p>{inline(line)}</p>' for line in lead if line.strip())
    (OUT / 'practice.html').write_text(page('第四节 · 三段实操', intro + ''.join(body), ''.join(nav)))


def batch():
    data = json.loads((OUT / 'batch-analysis.json').read_text())
    cards = []
    for row in data['rows']:
        anchor = row['run_id'].replace('#', '-')
        facts = '<ul>' + ''.join(f'<li>{esc(x)}</li>' for x in row['verified_facts']) + '</ul>'
        links = []
        for ref in row['evidence']:
            filename = f'2026-10-29T07-09-53-00-00_{row["question_id"]}_epoch_{row["epoch"]}.html'
            replay = OUT.parent / 'recording-html' / filename
            if replay.exists():
                links.append(f'<a href="../recording-html/{filename}#{ref["anchor"]}">{esc(ref["anchor"] + " " + ref["stage"])}</a>')
        cards.append(f'<section class="card" id="{anchor}"><h2>{esc(row["run_id"])} · {esc(row["input"])}</h2>'
                     f'<p><b>结果偏差：</b>{esc(row["user_visible_deviation"])}</p>'
                     f'<p><b>确认程度：</b>{esc(row["confirmation_status"])}</p><details><summary>事实、原因与原文位置</summary>{facts}'
                     f'<p><b>原因或待核实：</b>{esc(row["candidate_cause_or_pending"])}</p>'
                     f'<p><b>还缺什么：</b>{esc(row["still_needed"])}</p>'
                     f'<p><b>同题对照：</b>{esc(row["same_question_comparison"])}</p><p>{" · ".join(links)}</p></details></section>')
    intro = (f'<p>历史 C：{data["failed_runs"]} 次失败，涉及 {data["question_count"]} 道题。'
             '按运行核对原事件，原因仍有待核实项；工作标签不代表已确认的根因分布。</p>')
    nav = '<a href="#D14-1">已核验示范</a><a href="#D30-1">核对模型解释</a><a href="batch-analysis.json">完整结构化分析</a>'
    (OUT / 'batch-analysis.html').write_text(page('第四节 · 同批分析表', intro + ''.join(cards), nav))


def examples():
    queries = json.loads((ROOT / 'courseware/ch07/materials/dataset/evals/queries.json').read_text())['queries']
    body = []
    for q in queries:
        if q['id'] in ['D01', 'D33']:
            body.append(f'<section class="card" id="{q["id"]}"><h2>{esc(q["id"] + " · " + q["query"])}</h2>'
                        f'{shared.pretty(q)}</section>')
    (OUT / 'evaluation-examples.html').write_text(page('第四节 · 从需求到成功标准',
        '<p>课程评测集中的两条原始题目，按原字段展示。</p>' + ''.join(body),
        '<a href="#D01">排名题</a><a href="#D33">部分可答题</a>'))


if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    practice()
    batch()
    examples()
    print('Rendered practice, batch analysis and evaluation examples; sources unchanged.')
