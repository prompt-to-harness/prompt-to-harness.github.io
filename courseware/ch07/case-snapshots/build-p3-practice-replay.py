#!/usr/bin/env python3
"""Reuse the exact frozen product UI for the five saved P3 practice runs."""
import argparse
import hashlib
import json
import os
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]

def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def build(source):
    source = source.resolve()
    run = source / 'run-01'
    output = source / 'replay'
    output.mkdir(exist_ok=True)
    original = source / 'product/static'
    config = json.loads((run / 'runtime-config.json').read_text())
    cases = []
    titles = {'local': 'P3-5 · 两条任务原文的局部判断', 'task': 'P3-6 · 叠毛巾与三十帧',
              'rank': 'P3-6 · 下载量前三', 'partial': 'P3-7 · 下载量前五与大小', 'outside': 'P3-7 · 安装方法：范围外'}
    for key, title in titles.items():
        path = run / 'results' / (key + '.json')
        result = json.loads(path.read_text())
        focus = next((i for i, e in enumerate(result['trace']) if e['stage'] == ('prepare_judge' if key == 'local' else 'understand')), 0)
        case = {'id': 'p3-20261104-' + key, 'title': title, 'group': '2026-11-04 · 第三节实际演练',
                'kind': 'component' if key == 'local' else 'product', 'question': result['question'],
                'version': '2026-11-04 实测 · 11-02 固定产品 · ' + config['LLM_MODEL'],
                'scope': '只执行两条真实原文的判断及代码关联；没有运行理解、查询、检查、回答。' if key == 'local' else '该问题的一次完整运行，保留全部输入输出、错误、反馈和最终状态；不保证成功。',
                'source': {'file': path.name, 'sha256': sha(path)}, 'raw_result': result, 'result': result,
                'default_event': focus,
                'return_scene': 'ptask' if key == 'local' else 'pinterfaces',
                'return_step': 0 if key == 'local' else 0 if key in ['task', 'rank'] else 5}
        cases.append(case)
        (output / (case['id'] + '.json')).write_text(json.dumps(case, ensure_ascii=False, indent=2) + '\n')
    historical = ROOT / 'ai-coding-resources/research/harness-engineering/case-audit-20261102/recording-html/2026-11-01T07-58-08-00-00_D35_epoch_1.json'
    saved = json.loads(historical.read_text())
    sample = saved['sample']
    result = dict(sample['metadata']['result'])
    result['question'] = sample['input']
    result['trace'] = [e['data'] for e in sample['events'] if e.get('event') == 'info']
    case = {'id': 'p3-feedback-20261101-d35', 'title': '历史补充 · 检查意见回到查询（非本次）',
            'group': '历史反馈补充 · 不与本次运行拼接', 'kind': 'product',
            'question': sample['input'], 'version': '2026-11-01 · 按需补证据版历史 D35 第1遍；非11-04运行',
            'scope': '历史完整记录：检查发现 NULL 关联漏掉待确认候选，反馈回查询一次。旧运行未记录逐文件源码指纹，不宣称与本次逐文件相同；不作为本次触发或改进效果。',
            'source': {'file': historical.name, 'sha256': sha(historical)},
            'raw_result': sample['metadata']['result'], 'result': result,
            'default_event': 11, 'return_scene': 'pinterfaces', 'return_step': 4}
    cases.append(case)
    (output / (case['id'] + '.json')).write_text(json.dumps(case, ensure_ascii=False, indent=2) + '\n')
    assets = {}
    for name in ['style.css', 'workflow-panel.css', 'workflow-panel.js']:
        p = original / name
        (output / name).write_bytes(p.read_bytes())
        assets[name] = sha(p)
    app = (original / 'app.js').read_text().split('window.workflowPanel = new WorkflowPanel', 1)[0]
    app = app.replace('JSON.stringify(data,null,2)', "JSON.stringify(data??'该次记录未保存此字段',null,2)")
    app = app.replace('${result.calls_used} / ${result.call_limit}', "${result.calls_used??'未记录'} / ${result.call_limit??'未记录'}")
    app = app.replace('${result.cache}', "${result.cache??'该次记录未保存缓存说明'}")
    (output / 'app.js').write_text(app)
    assets['app.js'] = sha(original / 'app.js')
    for name in ['product-replay.js', 'product-replay.css']:
        (output / name).write_bytes((HERE / name).read_bytes())
    materials = HERE.parent / 'slides/l7-3/materials'
    data = 'window.COURSE_CASES=' + json.dumps(cases, ensure_ascii=False).replace('</', '<\\/') + ';\n'
    data += 'window.COURSE_PPT=' + json.dumps(os.path.relpath(materials.parent / 'index.html', output)) + ';\n'
    (output / 'case-data.js').write_text(data)
    html = (original / 'index.html').read_text().replace('<script src="app.js" defer></script>', '<link rel="stylesheet" href="product-replay.css"><script src="app.js" defer></script><script src="case-data.js" defer></script><script src="product-replay.js" defer></script>')
    (output / 'index.html').write_text(html)
    (output / 'manifest.json').write_text(json.dumps({'ui_source_sha256': assets, 'cases': [{k:c[k] for k in ['id','kind','source']} for c in cases]}, indent=2))
    relative = os.path.relpath(output / 'index.html', materials)
    launcher = '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>第三节实操回放</title><p><a id="open" href="'+relative+'">打开实际产品回放</a></p><script>const u=new URL(document.querySelector("#open").href);u.hash=location.hash;location.replace(u.href);</script></html>'
    (materials / 'practice-replay.html').write_text(launcher)
    print('Prepared five new records plus one separately labelled historical feedback record:', output)

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source', type=Path, default=ROOT / 'ai-coding-resources/research/harness-engineering/l7-dryrun/p3-practice-20261104')
    build(parser.parse_args().source)
