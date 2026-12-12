#!/usr/bin/env python3
"""Run the five approved P3 probes through Inspect, without editing the product.

uv run --no-project --with inspect-ai==0.3.287 python run-practice.py \
  --product PRODUCT --db DATABASE --env-file ENV --output NEW_RUN_DIRECTORY
Full inputs, outputs and traces remain in the supplied private output directory.
"""
import argparse
import asyncio
import hashlib
import json
import os
import sqlite3
import sys
import time
from datetime import datetime, timezone
from pathlib import Path

QUESTIONS = {
    'local': '找执行叠毛巾任务的数据。任务本身需要做折毛巾动作，把物品放在已折好的毛巾上不算。',
    'task': '找执行叠毛巾任务、帧率为三十的数据集，给出名单和来源。',
    'rank': '下载量最高的三个数据集是哪些？给出名称、下载量和来源。',
    'partial': '下载量最高的五个数据集，各有多少 GB？',
    'outside': 'LeRobot 怎么安装？',
}

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ['product', 'db', 'env-file', 'output']:
        parser.add_argument('--' + name, required=True, type=Path)
    parser.add_argument('--ids', default=','.join(QUESTIONS), help='Comma-separated probe IDs; each is run once.')
    args = parser.parse_args()
    selected = args.ids.split(',')
    if not selected or len(set(selected)) != len(selected) or any(k not in QUESTIONS for k in selected):
        parser.error('IDs must be unique choices from ' + ','.join(QUESTIONS))
    out = args.output.resolve()
    (out / 'results').mkdir(parents=True, exist_ok=True)
    if list((out / 'results').glob('*.json')):
        raise SystemExit('Output already contains results; choose a new directory.')
    sys.path.insert(0, str(args.product.resolve()))
    from server import load_environment
    from workflow import ask
    from model import Model
    import prompts
    load_environment(args.env_file)
    # Match the frozen baseline; never inherit an unrelated experiment's budget.
    settings = {'REQUEST_TIMEOUT_SECONDS': '300', 'LLM_TIMEOUT_SECONDS': '180',
                'LLM_CALL_LIMIT': '48', 'TASK_BATCH_SIZE': '24', 'TASK_PARALLEL': '3',
                'LLM_REASONING_EFFORT': 'medium', 'JUDGE_TAIL': '0'}
    os.environ.update(settings)
    config = {k: os.environ.get(k) for k in ['LLM_MODEL', 'LLM_BASE_URL', *settings]}
    (out / 'runtime-config.json').write_text(json.dumps(config, indent=2))
    (out / 'questions.json').write_text(json.dumps(QUESTIONS, ensure_ascii=False, indent=2))

    from inspect_ai import Task, eval as inspect_eval
    from inspect_ai.dataset import Sample
    from inspect_ai.log import transcript, read_eval_log, write_eval_log
    from inspect_ai.model import ModelOutput
    from inspect_ai.solver import solver

    def save(path, value):
        path.write_text(json.dumps(value, ensure_ascii=False, indent=2, default=str) + '\n')

    def local_probe():
        texts = [{'text_id': 't523', 'task': 'Fold the towel in half.'},
                 {'text_id': 't865', 'task': 'Place the pot on the green folded towel'}]
        con = sqlite3.connect(args.db.resolve().as_uri() + '?mode=ro', uri=True)
        mapping = [{**t, 'dataset_ids': [r[0] for r in con.execute(
            'SELECT DISTINCT dataset_id FROM tasks WHERE task=? ORDER BY dataset_id', (t['task'],))]}
                   for t in texts]
        con.close()
        assert all(t['dataset_ids'] for t in mapping), 'Exact source text absent from snapshot'
        save(out / 'local-sources.json', {'note': 'Historical labels, not database primary keys; exact text lookup.', 'mapping': mapping})
        payload = {'question': QUESTIONS['local'],
                   'goal': {'goal_id': 'g1', 'request': QUESTIONS['local'], 'kind': 'set'},
                   'intents': [{'intent_id': 'i1', 'description': '任务本身包含对毛巾进行折叠的动作；仅把物品放在已折好的毛巾上不算。',
                                'mode': 'find', 'coverage': 'first_match', 'scope_exclude': ['place object on folded towel']}],
                   'texts': texts, 'current_stage': 'prepare_judge',
                   'expected_output_example': prompts.EXAMPLES['prepare_judge'],
                   'format_rule': '严格按示例的JSON类型输出，编号替换为本次真实编号。'}
        model = Model(call_limit=1)
        save(out / 'local-input.json', {'system': prompts.COMMON + '\n' + prompts.JUDGE, 'payload': payload})
        value, error = None, None
        try:
            value = model.call('prepare_judge', prompts.COMMON + '\n' + prompts.JUDGE, payload)
        except Exception as exc:
            error = str(exc)
        trace = list(model.trace)
        rows = (value or {}).get('judgments', [])
        pairs = [(r.get('text_id'), r.get('intent_id')) for r in rows]
        valid = sorted(pairs) == [('t523', 'i1'), ('t865', 'i1')]
        joined = [{**row, 'task': next((t['task'] for t in mapping if t['text_id'] == row.get('text_id')), None),
                   'dataset_ids': next((t['dataset_ids'] for t in mapping if t['text_id'] == row.get('text_id')), [])}
                  for row in rows]
        join = {'identifiers_complete_unique': valid, 'rows': joined, 'error': error}
        save(out / 'local-output.json', {'parsed': value, 'error': error})
        save(out / 'local-join.json', join)
        trace.append({'type': 'code', 'stage': 'task_local_join', 'input': {'mapping': mapping, 'judgments': rows}, 'output': join})
        return {'question': QUESTIONS['local'], 'trace': trace, 'calls_used': model.calls,
                'local_output': value, 'join': join, 'error': error}

    @solver
    def practice_solver():
        async def solve(state, generate):
            key = str(state.sample_id)
            started = datetime.now(timezone.utc).isoformat()
            clock = time.monotonic()
            print('START', key, started, flush=True)
            if key == 'local':
                result = await asyncio.to_thread(local_probe)
            else:
                result = await asyncio.to_thread(ask, state.input_text, db_path=args.db.resolve())
            save(out / 'results' / (key + '.json'), result)
            for step in result['trace']:
                transcript().info(json.loads(json.dumps(step, default=str)), source=str(step.get('stage')))
            state.metadata['result'] = result
            state.metadata['run'] = {'started_utc': started, 'seconds': round(time.monotonic() - clock, 3)}
            reply = json.dumps(result.get('items', result.get('local_output')), ensure_ascii=False)
            state.output = ModelOutput.from_content(model='workflow', content=reply)
            print('DONE', key, state.metadata['run']['seconds'], 'calls', result.get('calls_used'), flush=True)
            return state
        return solve

    logs = inspect_eval(Task(name='p3_practice', dataset=[Sample(id=k, input=QUESTIONS[k]) for k in selected],
                             solver=practice_solver()), model='none', log_dir=str(out / 'logs'),
                        max_samples=2, tags=['P3-5-to-7', '2026-11-04', 'frozen-product', 'no-product-edits'],
                        display='plain', retry_on_error=0)
    # Export samples with the SDK so attachments are resolved consistently.
    for log in logs:
        for sample in log.samples or []:
            save(out / ('sample-' + str(sample.id) + '.json'), json.loads(sample.model_dump_json()))
    save(out / 'completion.json', {'statuses': [l.status for l in logs], 'samples': [str(s.id) for l in logs for s in l.samples or []]})

if __name__ == '__main__':
    main()
