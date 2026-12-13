# /// script
# requires-python = ">=3.12,<3.13"
# dependencies = ["inspect-ai==0.3.287", "agent-client-protocol==0.12.1"]
# ///
"""用 Inspect 评测本地 R5。运行 uv run lerobot_eval.py --help 查看命令。"""
import argparse
import getpass
import hashlib
import os
import subprocess
import json
import re
import sys
from pathlib import Path

import anyio
from inspect_ai import Task, task
from inspect_ai.dataset import Sample
from inspect_ai.log import transcript
from inspect_ai.model import ModelOutput
from inspect_ai.scorer import CORRECT, INCORRECT, Score, Target, accuracy, grouped, scorer, stderr
from inspect_ai.solver import Generate, TaskState, solver
from inspect_ai.util import span

ROOT = Path(__file__).resolve().parent
DATA = ROOT / 'dataset'
if not DATA.is_dir():
    DATA = ROOT.parent / 'materials/dataset'
DEV = DATA / 'evals/queries.json'
DB = ROOT / 'data/lerobot.db'
LOGS = ROOT / 'eval-logs'
sys.path.insert(0, str(ROOT / 'backend'))
from server import DEFAULT_BASE_URL, DEFAULT_MODEL
from workflow import ask


def prepare():
    if not DB.exists():
        subprocess.run([sys.executable, str(DATA / 'prepare_student_snapshot.py'),
                        '--out', str(DB)], check=True)
    with DB.open('rb') as file:
        digest = hashlib.file_digest(file, 'sha256').hexdigest()
    if digest != json.loads(DEV.read_text(encoding='utf-8'))['snapshot_sha256']:
        raise SystemExit('数据库与学员题集不匹配。请先备份并移走 data/lerobot.db，再重新运行。')
    os.environ.setdefault('LLM_BASE_URL', DEFAULT_BASE_URL)
    os.environ.setdefault('LLM_MODEL', DEFAULT_MODEL)
    print(f"模型 {os.environ['LLM_MODEL']} · 接口 {os.environ['LLM_BASE_URL']} · 调用会产生费用")
    if not os.getenv('LLM_API_KEY'):
        if not sys.stdin.isatty():
            raise SystemExit('请在交互终端运行或预先设置 LLM_API_KEY。')
        key = getpass.getpass('请输入该接口的 API Key（输入不显示）：').strip()
        if not key:
            raise SystemExit('未输入 API Key。')
        os.environ['LLM_API_KEY'] = key


def dev_queries():
    return {q['id']: q for q in json.loads(DEV.read_text(encoding='utf-8'))['queries']}


def dev_samples(ids=None):
    data = json.loads(DEV.read_text(encoding='utf-8'))
    # `-T ids=D08,D14` arrives as a list (Inspect parses the value as YAML); a single id as a string.
    wanted = set(ids if isinstance(ids, list) else str(ids).split(',')) if ids else None
    return [Sample(id=q['id'], input=q['query'], target=json.dumps(q['expected'], ensure_ascii=False),
                   metadata={'category': q['category'], 'kind': q['kind'], 'scope': q.get('scope', ''),
                             'missing': q.get('missing', '')})
            for q in data['queries'] if not wanted or q['id'] in wanted]


def plain(value):
    return json.loads(json.dumps(value, ensure_ascii=False, default=str))


@solver
def workflow_solver():
    async def solve(state: TaskState, generate: Generate) -> TaskState:
        result = await anyio.to_thread.run_sync(ask, state.input_text, str(DB))
        # Replay the workflow's own trace: one span per consecutive stage, each step an info event.
        steps, current = [], None
        for step in result['trace']:
            stage = step.get('stage', '?')
            if stage != current:
                steps.append((stage, []))
                current = stage
            steps[-1][1].append(step)
        for stage, group in steps:
            async with span(stage):
                for step in group:
                    transcript().info(plain(step), source=f"{step.get('type')}:{stage}")
        # 认证失败和限流会中断工作流，不能把它们计为答错。
        for step in result['trace']:
            error = str(step.get('error', ''))
            if error.startswith(('HTTP 401', 'HTTP 402', 'HTTP 403', 'HTTP 429')):
                raise RuntimeError(f'{error}，请检查模型接口、凭据和额度。')
        if result['stop_reason'] and not result['items']:
            raise RuntimeError(result['stop_reason'])
        items = result['items']
        for item in items:
            # Confirmed result rows (first 20 per query), so a value asked as "which is most common" is
            # found even when the product framed the goal as a ranking.
            item['result_rows'] = [r['rows'][:20] for r in result['results'].values()
                                   if item['goal_id'] in r['query']['goal_ids'] and not r['query']['query_id'].startswith('uncertain_')]
        state.output = ModelOutput.from_content(model='workflow', content=reply_text(items))
        state.metadata['result'] = plain({k: result[k] for k in ('items', 'understanding', 'calls_used', 'corrections_used', 'stop_reason', 'errors', 'task_progress')})
        return state
    return solve


def reply_text(items):
    """What the user reads: each goal's status, answer text and limitations."""
    parts = []
    for i in items:
        lines = [f"[{i['status']}] {i['text']}"]
        lines += [f'- 限制：{x}' for x in i.get('limitations') or []]
        parts.append('\n'.join(lines))
    return '\n\n'.join(parts)


def same(a, b):
    if isinstance(a, (int, float)) and isinstance(b, (int, float)) and not isinstance(a, bool):
        return abs(a - b) <= 1e-6 * max(1, abs(b))
    # Names compare loosely: "Unitree G1" and "unitree_g1" are the same answer.
    key = lambda v: re.sub(r'[\s_\-]', '', str(v).strip().lower())
    return key(a) == key(b)


def judge(kind, expected, item, rules=None):
    """Returns (correct, answer, explanation). Only fields the product exposes, no prose parsing.

    rules (from the eval item, each with a written reason): accept = other values that also count
    as right, reject = values that make a value answer wrong even if an accepted one is also shown,
    optional = edge ids a set answer may include or leave out."""
    rules = rules or {}
    status, ids = item['status'], item['ids']
    if kind == 'unanswerable':
        return status == 'unanswerable', status, f"期望答不了（{expected}），产品状态 {status}；理由：{item['reason']}"
    if kind == 'subjective':
        ok = status == 'answered' and bool(ids or item.get('value') or item.get('result_rows'))
        return ok, json.dumps(ids, ensure_ascii=False), f'状态 {status}；给出结果：{ok}'
    if kind == 'value':
        rows = [row for rs in (item['value'] or {}).values() for row in rs] + [row for rs in item.get('result_rows') or [] for row in rs]
        cells = [v for row in rows for v in row.values()]
        accepted, rejected = rules.get('accept') or [expected], rules.get('reject') or []
        hit = [a for a in accepted if any(same(v, a) for v in cells)]
        bad = [r for r in rejected if any(same(v, r) for v in cells)]
        ok = status == 'answered' and bool(hit) and not bad
        return ok, json.dumps(item['value'] or (item.get('result_rows') or [None])[0], ensure_ascii=False, default=str)[:2000], (
            f'状态 {status}；可接受值 {accepted} 出现在确定结果行里的：{hit}' + (f'；出现了判错的值 {bad}' if bad else ''))
    if status not in {'answered', 'no_match'}:
        return False, json.dumps(ids), f'状态 {status}，没有确定答案：{item["reason"]}'
    if kind == 'ranked':
        ok = ids == expected
        return ok, json.dumps(ids), '顺序完全一致' if ok else f'期望 {expected}，得到 {ids}'
    optional = set(rules.get('optional') or [])
    # Optional ids may sit in the expected list (the SQL returns them); they are never required.
    got, want = set(ids), set(expected) - optional
    hit = len(got & want)
    extra = got - want - optional
    return want <= got and not extra, json.dumps(sorted(ids)), (f'命中 {hit}/{len(want)}，多出 {sorted(extra)}，漏掉 {sorted(want - got)}'
                                                  + (f'，可选的 {sorted(optional)} 里给了 {sorted(got & optional)}' if optional else '')
                                                  + f'，待确认里有 {len({c["dataset_id"] for c in item["uncertain_candidates"]} & (want - got))} 个漏掉的')


@scorer(metrics=[accuracy(), stderr(), grouped(accuracy(), 'kind', all=False), grouped(accuracy(), 'category', all=False)])
def dev_scorer():
    async def score(state: TaskState, target: Target) -> Score:
        items = state.metadata['result']['items']
        expected = json.loads(target.text)
        kind = state.metadata['kind']
        missing = []
        if kind == 'partial':
            # Score the answerable part with its own kind; the missing part is checked by reading the reply.
            kind = dev_queries()[str(state.sample_id)]['answer_kind']
            expected, missing = expected['answer'], expected['missing']
        if kind == 'subjective':
            missing = ['评判好坏的标准']
        if not items:
            return Score(value=INCORRECT, answer=state.output.completion, explanation='没有输出结果项')
        # A question is one goal; extra goals are reported, the first one is scored.
        rules = {k: v for k, v in dev_queries()[str(state.sample_id)].items() if k in ('accept', 'reject', 'optional')}
        ok, got, why = judge(kind, expected, items[0], rules)
        if len(items) > 1:
            why += f'；产品拆成了 {len(items)} 个目标，只评第一个'
        if missing:
            why += f"；另需人工看回答有没有说明库里没有：{'、'.join(missing)}"
        # The Answer column shows the reply the user reads; the structured field that was scored is in metadata.
        return Score(value=CORRECT if ok else INCORRECT, answer=state.output.completion, explanation=why,
                     metadata={'status': items[0]['status'], 'scored_field': got,
                               'calls_used': state.metadata['result']['calls_used']})
    return score


@task
def lerobot_dev(ids: str | list[str] | None = None):
    """ids: comma-separated sample ids to run a subset, e.g. ids=D32,D33."""
    prepare()
    return Task(dataset=dev_samples(ids), solver=workflow_solver(), scorer=dev_scorer(),
                metadata={'model_name': os.environ['LLM_MODEL'],
                          'snapshot_sha256': json.loads(DEV.read_text(encoding='utf-8'))['snapshot_sha256'],
                          'queries_sha256': hashlib.sha256(DEV.read_bytes()).hexdigest()})


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('action', choices=['smoke', 'baseline', 'view'],
                        help='两题冒烟、34 题基线或查看本地报告')
    args = parser.parse_args()
    if args.action == 'view':
        if not any(LOGS.glob('*.eval')):
            parser.error('没有找到本地报告，请先运行 uv run lerobot_eval.py smoke')
        return subprocess.call(['inspect', 'view', '--log-dir', str(LOGS)])

    from inspect_ai import eval as evaluate
    ids = ['D01', 'D33'] if args.action == 'smoke' else None
    logs = evaluate(lerobot_dev(ids), model='none', epochs=1, max_samples=2,
                    log_dir=str(LOGS), tags=[args.action], retry_on_error=0)
    print('查看本地报告：uv run lerobot_eval.py view')
    return int(any(log.status != 'success' or not log.results
                   or log.results.completed_samples != log.results.total_samples for log in logs))


if __name__ == '__main__':
    sys.exit(main())
