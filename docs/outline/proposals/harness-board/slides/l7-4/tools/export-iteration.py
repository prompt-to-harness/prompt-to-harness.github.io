#!/usr/bin/env python3
"""Export one explicitly selected Inspect run for P4 review; all output stays private."""
import argparse
import hashlib
import importlib.util
import json
from collections import defaultdict
from pathlib import Path

from inspect_ai.log import read_eval_log

HERE = Path(__file__).resolve().parents[1]
ROOT = HERE.parents[5]
spec = importlib.util.spec_from_file_location('recording_shell', HERE.parents[1] / 'case-snapshots/build.py')
shared = importlib.util.module_from_spec(spec)
spec.loader.exec_module(shared)


def score_value(sample):
    values = list((sample.scores or {}).values())
    return values[0].value if values else None


def page(title, body, navigation=''):
    return ('<!doctype html><html lang="zh-CN"><meta charset="utf-8">'
            '<meta name="viewport" content="width=device-width,initial-scale=1">'
            f'<title>{shared.esc(title)}</title><style>{shared.CSS}</style>'
            '<header><a href="/docs/outline/proposals/harness-board/#P4">返回第四节</a>'
            f'<h1>{shared.esc(title)}</h1><span class="tag">真实运行 · 离线回放</span></header>'
            f'<nav class="toolbar">{navigation}</nav><main>{body}</main></html>')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--log', type=Path, required=True)
    ap.add_argument('--label', required=True)
    ap.add_argument('--output', type=Path, required=True)
    args = ap.parse_args()
    out = args.output.resolve()
    private = (ROOT / 'ai-coding-resources').resolve()
    if not out.is_relative_to(private):
        raise ValueError('Private product traces must be exported under ai-coding-resources')
    out.mkdir(parents=True, exist_ok=True)
    log = read_eval_log(args.log, resolve_attachments=True)
    rows = []
    by_question = defaultdict(list)
    for sample in log.samples or []:
        ident = f'{sample.id}-{sample.epoch}'
        raw = sample.model_dump(mode='json', exclude_none=False)
        (out / f'{ident}.json').write_text(json.dumps(raw, ensure_ascii=False, indent=2) + '\n')
        result = (sample.metadata or {}).get('result') or {}
        trace = [event['data'] for event in raw.get('events', [])
                 if event.get('event') == 'info' and isinstance(event.get('data'), dict)
                 and event['data'].get('stage')]
        events = []
        for n, event in enumerate(trace, 1):
            anchor = f'e{n:03}'
            events.append(f'<article id="{anchor}"><h2>{anchor} · {shared.esc(event.get("stage", ""))}</h2>'
                          + shared.pretty(shared.scrub(event)) + '</article>')
        scores = {k: v.model_dump(mode='json') for k, v in (sample.scores or {}).items()}
        text = sample.output.completion if sample.output else ''
        overview = ('<section class="card" id="overview"><h2>问题、预期与实际回答</h2>'
                    f'<p>{shared.esc(sample.input)}</p><h3>评分</h3>{shared.pretty(scores)}'
                    f'<h3>预期</h3>{shared.pretty(sample.target)}'
                    f'<h3>用户看到的回答</h3><div class="reply">{shared.esc(shared.scrub(text))}</div>'
                    f'<h3>结构化结果</h3>{shared.pretty(shared.scrub(result.get("items", [])))}'
                    f'<p><a href="{ident}.json">完整原始样本 JSON</a></p></section>')
        nav = '<a href="index.html">本批报告</a><a href="#overview">问题与回答</a>'
        nav += ''.join(f'<a href="#e{n:03}">{n} {shared.esc(e.get("stage", ""))}</a>' for n, e in enumerate(trace, 1))
        (out / f'{ident}.html').write_text(page(f'{args.label} · {sample.id} 第 {sample.epoch} 次', overview + ''.join(events), nav))
        usage = defaultdict(int)
        for e in trace:
            for k, v in (e.get('usage') or {}).items():
                if isinstance(v, (int, float)):
                    usage[k] += v
        row = dict(id=str(sample.id), epoch=sample.epoch, passed=score_value(sample) in ('C', 1),
                   score=score_value(sample), error=bool(sample.error), question=sample.input,
                   status=[i.get('status') for i in result.get('items', [])],
                   calls=result.get('calls_used', 0), seconds=sample.total_time,
                   usage=dict(usage), stages=len(trace), page=f'{ident}.html', raw=f'{ident}.json')
        rows.append(row)
        by_question[str(sample.id)].append(row)
    questions = [dict(id=q, passed=sum(r['passed'] for r in rs), runs=len(rs),
                      epochs=[dict(epoch=r['epoch'], passed=r['passed'], page=r['page']) for r in sorted(rs, key=lambda x:x['epoch'])])
                 for q, rs in sorted(by_question.items())]
    summary = dict(label=args.label, source_log=str(args.log.resolve().relative_to(ROOT)),
                   source_sha256=hashlib.sha256(args.log.read_bytes()).hexdigest(),
                   status=log.status, started=log.stats.started_at, completed=log.stats.completed_at,
                   config=log.eval.config.model_dump(mode='json'),
                   total=len(rows), passed=sum(r['passed'] for r in rows), errors=sum(r['error'] for r in rows),
                   product_error_runs=sum('error' in r['status'] for r in rows),
                   uncertain_runs=sum('uncertain' in r['status'] for r in rows),
                   questions=questions, rows=rows,
                   calls=sum(r['calls'] or 0 for r in rows), seconds=sum(r['seconds'] or 0 for r in rows))
    (out / 'summary.json').write_text(json.dumps(summary, ensure_ascii=False, indent=2) + '\n')
    body = f'<section class="card"><h2>本次运行</h2><p>{shared.esc(log.stats.started_at)} — {shared.esc(log.stats.completed_at)}</p>'
    body += f'<p>{len(questions)} 道题，{len(rows)} 次运行，{summary["passed"]} 次通过；Inspect 错误 {summary["errors"]} 次。模型调用 {summary["calls"]} 次。</p>'
    body += f'<p>产品返回包含 error 的运行 {summary["product_error_runs"]} 次，包含 uncertain 的运行 {summary["uncertain_runs"]} 次；这些记录均计入上面的总数。Inspect 任务完成不代表每题回答成功。</p>'
    body += '<p>判分按原评分器；部分可答、缺少信息说明和主观标准还须人工读回答。总分不替代原因分析。</p><a href="summary.json">逐次计数与来源</a></section>'
    body += '<section class="card"><h2>每道题的重复表现</h2><table><tr><th>题号</th><th>通过次数</th><th>逐次记录</th></tr>'
    for q in questions:
        links = ' · '.join(f'<a href="{e["page"]}">第 {e["epoch"]} 次：{"通过" if e["passed"] else "未通过"}</a>' for e in q['epochs'])
        body += f'<tr><td>{shared.esc(q["id"])}</td><td>{q["passed"]}/{q["runs"]}</td><td>{links}</td></tr>'
    body += '</table></section>'
    (out / 'index.html').write_text(page(args.label, body))
    print(json.dumps({k:summary[k] for k in ('label', 'status', 'total', 'passed', 'errors', 'calls')}, ensure_ascii=False))


if __name__ == '__main__':
    main()
