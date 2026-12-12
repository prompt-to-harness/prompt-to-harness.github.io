#!/usr/bin/env python3
"""Read archived evaluation summaries; never run the product or model."""
import hashlib
import html
import json
import re
from pathlib import Path
HERE = Path(__file__).resolve().parents[1]
ROOT = HERE.parents[5]
PRIVATE = ROOT / 'ai-coding-resources/research/harness-engineering'
SOURCE = PRIVATE / 'case-audit-20261102'
OUT = SOURCE / 'recording-html'
FINAL = PRIVATE / 'l7-dryrun/r5/holdout-20261102/reports/2026-11-02T07-51-15-00-00_lerobot-holdout_764fcCWvuGyh3KPMxG8coo.md'

def main():
    runs = json.loads((SOURCE / 'evaluation-summary.json').read_text())
    facts = {}
    for run in runs:
        rows = run['rows']
        total = sum(r['total'] for r in rows)
        passed = sum(r['passed'] for r in rows)
        epochs = [sum(r['epochs'][i] == 'C' for r in rows) for i in range(min(r['total'] for r in rows))]
        facts[run['key']] = dict(passed=passed, total=total, questions=len(rows), epochs=epochs,
                                percent=round(100 * passed / total, 1), log=run['log'])
    final_text = FINAL.read_text()
    count = re.search(r'题数 (\d+)；答对 (\d+)', final_text)
    facts['final'] = dict(total=int(count[1]), passed=int(count[2]), date='2026-11-02', source_sha256=hashlib.sha256(FINAL.read_bytes()).hexdigest())
    (HERE / 'materials/facts.json').write_text(json.dumps(facts, ensure_ascii=False, indent=2) + '\n')
    cases = [
        ('current', '历史报告 E（原始多轮记录）', 'evaluation.html#E', 'pclasses', 0),
        ('diagnosis', 'D35 完整评测第 3 遍：待确认与计数', '2026-11-01T07-58-08-00-00_D35_epoch_3.html#e001', 'pclasses', 1),
        ('before', '历史 D14：理解阶段输出失败', '2026-10-28T13-04-15-00-00_D14_epoch_1.html#e001', 'phistory', 0),
        ('trial', '历史 T7：写法引用与校验失败', 'T7.html#overview', 'phistory', 0),
        ('after', '历史 D14：编号分批到查询', '2026-10-29T07-09-53-00-00_D14_epoch_1.html#e003', 'phistory', 1),
        ('retest', '历史完整评测报告', 'evaluation.html#C', 'phistory', 2),
        ('profile', '全量档案方案时期的评测', 'evaluation.html#D', 'pdecision', 0),
        ('probe', '单题冒烟：引文 R1Pro 被误当品牌依据', '2026-11-01T07-55-58-00-00_D35_epoch_1.html#e004', 'pdecision', 1),
        ('grader', 'D26：产品答对、评分器判错', '2026-10-28T13-04-15-00-00_D26_epoch_1.html#overview', 'pother', 0),
        ('regression', 'D18：空值规则误伤查空值需求', '2026-10-29T07-09-53-00-00_D18_epoch_1.html#overview', 'pother', 1),
        ('restored', 'D18：当前版本的后续表现', '2026-11-01T07-58-08-00-00_D18_epoch_1.html#overview', 'pother', 1),
    ]
    cards = []
    for anchor, title, file, scene, step in cases:
        assert (OUT / file.split('#')[0]).exists(), file
        ret = f'/docs/outline/proposals/harness-board/slides/l7-4/index.html?mode=slides&step={step}#{scene}'
        cards.append(f'<section id="{anchor}"><h2>{html.escape(title)}</h2><a href="{file}">打开完整原始回放</a> · <a href="{ret}">返回 PPT 对应状态</a></section>')
    style = '<style>body{font:20px/1.8 system-ui;margin:32px auto;max-width:1000px;padding:20px;background:#f5f4ed;color:#243042}section{padding:24px;border-bottom:1px solid #bbb;scroll-margin-top:20px}a{color:#087d78}h2{font-size:26px}</style>'
    OUT.mkdir(exist_ok=True)
    final = facts['final']
    final_html = f'<h1>固定版本最后检查 · 2026-11-02</h1><p>原始报告汇总，非现场运行；没有重新判分。</p><p>{final["passed"]}/{final["total"]}，每题一次。</p><p>与此前评测的题组和重复次数不同，不作改进前后归因。</p><p>已知问题：写法漏计、空结果停在待确认、复杂条件超预算、缺信息仍检索、品牌映射错误。</p><a href="p4-guide.html#final">返回素材导航</a>'
    (OUT / 'p4-final.html').write_text('<!doctype html><meta charset="utf-8">' + style + final_html)
    cards.append('<section id="final"><h2>固定版本最后检查</h2><a href="p4-final.html">打开结果</a> · <a href="/docs/outline/proposals/harness-board/slides/l7-4/index.html?mode=slides&step=0#pheldout">返回 PPT</a></section>')
    (OUT / 'p4-guide.html').write_text('<!doctype html><meta charset="utf-8"><title>第四节素材导航</title>' + style + '<h1>第四节 · 真实记录导航</h1><p>讲师导航；各记录保持独立。打开回放后用浏览器后退回到这里，再返回 PPT。</p>' + ''.join(cards))
    print('Wrote facts and private P4 guide; no model calls.')

if __name__ == '__main__':
    main()
