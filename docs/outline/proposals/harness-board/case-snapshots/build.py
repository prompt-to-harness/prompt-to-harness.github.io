#!/usr/bin/env python3
"""Build offline recording snapshots from private, resolved Inspect samples.

No product imports, network requests or model calls. Outputs stay private.
"""
import argparse
import hashlib
import html
import json
import re
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parents[5]
BOARD = ROOT / 'docs/outline/proposals/harness-board'
PRIVATE = ROOT / 'ai-coding-resources/research/harness-engineering/case-audit-20261102'
CSS = '''
:root{color-scheme:light;--ink:#172c38;--muted:#526977;--line:#d9e3e7;--accent:#087d78}*{box-sizing:border-box}html{scroll-padding-top:120px}body{margin:0;background:#f3f6f7;color:var(--ink);font:18px/1.65 system-ui,-apple-system,"PingFang SC",sans-serif}a{color:var(--accent)}header{background:#fff;border-bottom:1px solid var(--line);padding:20px 32px}h1{font-size:30px;line-height:1.35;margin:10px 0}h2{font-size:23px}h3{font-size:19px}small,.meta{font-size:14px;color:var(--muted)}main{max-width:1260px;margin:auto;padding:24px}.card,article{background:white;border:1px solid var(--line);border-radius:12px;padding:24px;margin-bottom:18px;overflow-wrap:anywhere}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px}.tag{display:inline-block;background:#e5f2ef;color:#14605c;border-radius:5px;padding:2px 9px;font-size:14px}.warn{background:#fff5df;border-left:4px solid #c78a1a;padding:12px 18px}.toolbar{position:sticky;top:0;z-index:3;background:#f3f6f7f5;border-bottom:1px solid var(--line);padding:10px 24px;display:flex;gap:8px;flex-wrap:wrap;max-height:110px;overflow:auto}.toolbar a,button{font:inherit;font-size:15px;background:white;border:1px solid #b7ccce;border-radius:7px;padding:6px 11px;text-decoration:none;color:var(--accent);cursor:pointer}.layout{display:grid;grid-template-columns:250px minmax(0,1fr);gap:22px}aside{position:sticky;top:120px;align-self:start;max-height:75vh;overflow:auto}aside a{display:block;padding:7px 10px;font-size:14px;text-decoration:none;border-left:2px solid #ccdada}article:target,.card:target{outline:3px solid #12a99d}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#f6f8fa;padding:16px;border-radius:7px;font:15px/1.65 ui-monospace,Menlo,monospace;max-height:540px;overflow:auto}pre:focus{outline:2px solid var(--accent)}.reply{white-space:pre-wrap;font-size:20px;line-height:1.8}summary{cursor:pointer;color:var(--accent);padding:7px 0}blockquote{margin:10px 0;border-left:3px solid #8abdb5;padding-left:18px}table{width:100%;border-collapse:collapse;font-size:16px}td,th{text-align:left;padding:10px;border-bottom:1px solid var(--line);vertical-align:top}body.recording .teacher{display:none}body.recording .layout{display:block}body.recording main{max-width:1150px}.recording header{padding:12px 28px}.recording h1{font-size:27px}.recording pre{font-size:18px;max-height:64vh}@media(max-width:850px){.layout{display:block}aside{position:static;max-height:220px}main{padding:14px}}@media print{.toolbar,aside,button{display:none}pre{max-height:none}article{break-inside:avoid}}
'''
JS = '''
document.querySelector('#record')?.addEventListener('click',()=>{document.body.classList.toggle('recording');document.querySelector('#record').textContent=document.body.classList.contains('recording')?'显示讲师备注':'录屏视图';requestAnimationFrame(()=>{const mark=document.querySelector('mark');if(mark)mark.scrollIntoView({block:'center'});else document.querySelector(':target')?.scrollIntoView({block:'start'});});});
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{const t=document.getElementById(decodeURIComponent(a.hash.slice(1)));if(t){t.querySelectorAll('details[data-key]').forEach(d=>d.open=true);}}));
document.querySelector('#find')?.addEventListener('input',e=>{const q=e.target.value.toLowerCase();document.querySelectorAll('[data-case]').forEach(c=>c.hidden=!c.textContent.toLowerCase().includes(q));});
let hit=0;
document.querySelector('#search-record')?.addEventListener('click',()=>{const q=document.querySelector('#term').value.trim();if(!q)return;document.querySelectorAll('mark').forEach(m=>m.replaceWith(document.createTextNode(m.textContent)));const nodes=[...document.querySelectorAll('article details[data-key] pre')].filter(p=>p.textContent.toLowerCase().includes(q.toLowerCase()));if(!nodes.length){document.querySelector('#search-status').textContent='输出中没有匹配；可用浏览器查找检查完整事件';return;}const p=nodes[hit++%nodes.length],text=p.textContent,i=text.toLowerCase().indexOf(q.toLowerCase());p.textContent='';p.append(document.createTextNode(text.slice(0,i)));const mark=document.createElement('mark');mark.textContent=text.slice(i,i+q.length);p.append(mark,document.createTextNode(text.slice(i+q.length)));p.closest('details').open=true;mark.scrollIntoView({block:'center'});document.querySelector('#search-status').textContent=`匹配输出 ${(hit-1)%nodes.length+1}/${nodes.length}`;});
'''


def esc(x):
    return html.escape(str(x), quote=True)


def scrub(x):
    """Only redact local identities and credentials, never editorial content."""
    if isinstance(x, dict):
        return {k: ('[凭据已移除]' if re.search(r'^(authorization|api[_-]?key|access[_-]?token|secret|password)$', k, re.I) else scrub(v)) for k, v in x.items()}
    if isinstance(x, list):
        return [scrub(v) for v in x]
    if isinstance(x, str):
        x = re.sub(r'/Users/[^/\s"\\]+', '/Users/[本机用户]', x)
        x = re.sub(r'\bsk-[A-Za-z0-9_-]{12,}', '[凭据已移除]', x)
        x = re.sub(r'Bearer\s+[A-Za-z0-9._-]{12,}', 'Bearer [凭据已移除]', x)
    return x


def pretty(x):
    if isinstance(x,str):
        try:
            parsed=json.loads(x)
            if isinstance(parsed,(dict,list)):x=parsed
        except (ValueError,TypeError):pass
    return '<pre tabindex="0">' + esc(x if isinstance(x, str) else json.dumps(x, ensure_ascii=False, indent=2)) + '</pre>'


def shell(title, body, toolbar=''):
    return '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+esc(title)+'</title><style>'+CSS+'</style><header><a href="index.html">← 案例目录</a><h1>'+esc(title)+'</h1><span class="tag">真实运行 · 离线回放</span></header><nav class="toolbar"><button id="record">录屏视图</button>'+toolbar+'</nav><main>'+body+'</main><script>'+JS+'</script></html>'


# page id, one-based script paragraph, opening text checked against source.
MAPPING = {
 'D14': [('l7-4','phistory',1,'理解阶段'), ('l7-4','phistory',2,'代码给真实写法编号'), ('l7-5','pharness',3,'检查结果以后')],
 'D17': [],
 'D26': [('l7-4','pother',1,'评测本身也可能错')],
 'D30': [],
 'D18': [('l7-4','pother',2,'再看一个回归问题')],
 'D35': [('l7-4','pclasses',2,'这一遍把 R1Pro 留在待确认'), ('l7-4','pdecision',2,'另一次单题冒烟运行')],
 'D07': [], 'D09': [], 'D12': [], 'D32': [], 'D33': [], 'D37': [],
}
STAGES = {'understand':'理解问题','prepare_values':'分批判断真实写法','prepare_values_evidence':'按需补证据','value_judgments':'汇总写法判断','query':'生成查询','query_sql':'执行查询','query_sql_repair':'修复查询','local_retry':'局部重试','check':'检查结果','check_decision':'检查后的出口','correction':'回到前面纠错','answer':'写回答','finalize':'最终状态','recall':'召回任务原文','prepare_judge':'判断任务原文','task_partial':'任务未查完','stop':'停止'}
NOTES = {
 'D14':'历史运行用于说明判断拆分与召回；11 月 1 日三遍分别超时、成功、纠错后未查完。不同运行不拼成一条链路。',
 'D17':'10 月 28 日的权限误拦案例。后续版本同题失败可能另有原因，按本页实际 SQL 和报错讲。',
 'D26':'10 月 28 日产品回答与评分读取字段不一致。后续三遍通过是不同运行，不能装成对同一次回答重新判分。',
 'D30':'问系列与问某一代的规则范围不同。看理解输出，再看查询和最终结果。',
 'D18':'10 月 29 日回归失败与 11 月 1 日恢复是历史对照；恢复不能归功于按需补证据。',
 'D35':'口播中的“补证据后仍待确认、不计入”是设计约定，不能当作这次运行必然实现的结果。先读本页真实判断，再下结论。',
 'D07':'标准答案与品牌证据口径存在冲突；待确认不能直接讲成自信误判。',
 'D09':'Franka/仿真环境的真值口径尚需复核。此页供诊断，不替讲师拍板品牌归属。',
 'D12':'任务描述“提到”与“实际执行”的口径可能混淆，查看检查与回头是否真正完成。',
 'D32':'无关操作问题的路由示例；以实际事件确认跳过了哪些阶段。',
 'D33':'部分能答的正向例子：展示实际回答中能查到的前五与缺少的 GB 信息。',
 'D37':'额外案例：证据规则被用到用户错字，连“智园”是否指智元也要求证明。不要把数据事实验证与用户表达理解混为一谈。',
}
MISSING = [
 ('so-5-15','SO 系列同题：SQL 5 个 → 产品 15 个','P3-2 · l7-3/pconditions；可选产品对照，当前主线用SQL字段证据','缺该原话对应的产品原始运行、15 个结果和四处链路定位。现有 SQL 统计和近似开发题不替代同题实录。'),
 ('spec-implementation','当前 SPEC 与 Codex 实现','P3-9/10 · l7-3/pbuild 第 1–2 段','缺经核验与当前代码一致的 SPEC、原始请求和回复、实现版本。旧文件不冒充录制版。'),
 ('first-question','实现完成后的独立首问','P3-10 · l7-3/pbuild 第 2 段','缺当前版独立首问记录。早期试用不能冒充当前实现现场。'),
 ('inspect-setup','接入 Inspect 的开发过程','P4-3 · l7-4/psystem 第 2 段','运行记录已有；接入框架的原始 Codex 对话未定位成套。'),
 ('history-loop','历史修改完整闭环','P4-6 · l7-4/phistory 第 2–3 段','改前后运行可看；缺完整对应的 SPEC 差异、Codex 请求与回复、提交和去留记录。比较日志还包含其他改动。'),
 ('identity-profile','全量身份档案与撤回','P4-7 · l7-4/pdecision 第 1 段','旧实现和分析已有；尚未制作完整档案输入与人工修订、撤回证据的逐项快照。第 2、3 遍受 429 干扰，不按三遍比较。'),
]


def maps_for(qid):
    out=[]
    for lesson, page, paragraph, needle in MAPPING.get(qid, []):
        script=json.loads((BOARD/'slides'/lesson/'script.json').read_text())
        text=script[page][paragraph-1]
        # Preserve the exact paragraph, even where one script paragraph holds several beats.
        if needle not in text:
            raise ValueError(f'口播映射过期: {lesson}/{page}/{paragraph}: {needle}')
        body=text.split('】',1)[-1].strip()
        out.append(f'<h3>{lesson}/{page} · 第 {paragraph} 段</h3><blockquote>{esc(body)}</blockquote>')
    return ''.join(out)


def main():
    ap=argparse.ArgumentParser();ap.add_argument('--source',type=Path,default=PRIVATE);ap.add_argument('--output',type=Path,default=PRIVATE/'recording-html');args=ap.parse_args()
    args.output.mkdir(parents=True,exist_ok=True)
    manifest=[]
    sources=[(path,json.loads(path.read_text())) for path in sorted(args.source.glob('*_epoch_*.json'))]
    trials=ROOT/'ai-coding-resources/research/harness-engineering/l7-dryrun/r5/direct-v1/tests/results'
    trial_specs=[('trial-2026-10-27/T7.json','T7'),('trial-2026-10-27-phase1/T1b.json','T1b')]
    trial_specs += [(str(p.relative_to(trials)),'recall-'+p.stem) for p in sorted((trials/'trial-2026-10-27-recall-review/round-c').glob('*.json'))]
    for rel,qid in trial_specs:
        path=trials/rel
        if not path.exists():continue
        trial=json.loads(path.read_text())
        MAPPING[qid]=[('l7-4','phistory',1,'T7')] if qid=='T7' else []
        NOTES[qid]='10 月 27 日独立试用历史记录，不是当前版实现完成后的首问。'+('理解阶段引用了不存在的写法，查看两次输出及校验失败。' if qid=='T7' else '叠毛巾任务路径成功案例，按真实顺序看召回、原文判断和查询；不据此宣称全库召回完整。')
        if qid.startswith('recall-'):
            NOTES[qid]='建议补充到任务召回模式讲解。早期允许模型缩窄召回词的实验，定位 prepare_expand 的输入输出；本页不代表最终仅允许加词的实现。六次记录分别保留，不替换失败结果。'
        sources.append((path,{'source_log':rel,'sample':{'id':qid,'epoch':1,'input':trial['question'],'started_at':'2026-10-27T00:00:00+08:00','date_only':True,'metadata':{'result':trial},'output':{'choices':[{'message':{'content':'\n\n'.join(item.get('text','')+'\n'+'\n'.join(item.get('limitations',[])) for item in trial['items'])}}]},'events':[{'event':'info','data':t} for t in trial['trace']]}}))
    for path,raw in sources:
        sample=scrub(raw['sample']);qid=sample['id'];epoch=sample['epoch']
        events=[e for e in sample['events'] if e['event']=='info' and isinstance(e.get('data'),dict)]
        key=qid if qid.startswith('recall-') else path.stem;stamp=datetime.fromisoformat(sample['started_at']).astimezone(ZoneInfo('Asia/Shanghai')).strftime('%Y-%m-%d %H:%M:%S')
        if sample.get('date_only'):stamp=stamp[:10]+'（具体时刻未记录）'
        title=f'{qid} · 第 {epoch} 遍 · {stamp if not sample.get("date_only") else stamp[:10]}'
        scores=sample.get('scores',{});result=sample['metadata'].get('result',{})
        reply=sample.get('output',{}).get('choices',[{}])[0].get('message',{}).get('content','')
        if not isinstance(reply,str):reply=json.dumps(reply,ensure_ascii=False,indent=2)
        overview=f'<section class="card" id="overview"><div class="meta">{esc(stamp)} 上海时间 · {esc(raw["source_log"])}</div><h2>{esc(sample["input"])}</h2><h3>用户看到的回答 · 原文</h3><div class="reply">{esc(reply)}</div><details><summary>标准答案、原判分与口径</summary>{pretty({"target":sample.get("target"),"scope":sample["metadata"].get("scope"),"scores":scores})}</details><details><summary>完整结果对象</summary>{pretty(result)}</details><p class="meta">JSON 以缩进排版便于阅读，原字符串保留在完整事件中。<a href="{esc(key)}.json" download>下载完整脱敏样本</a></p></section>'
        teacher=f'<section class="card teacher" id="script"><h2>逐字稿定位</h2>{maps_for(qid)}<p class="warn">讲师备注：{esc(NOTES.get(qid,"按实际运行讲解"))}</p></section>'
        if raw['source_log'].startswith('2026-11-01T07-55'):
            teacher+='<p class="warn">这是完整开发集之前的一题冒烟运行。引用原文仅为 R1Pro 仍被判为宇树；不把它冒充后面三遍中的任一遍。</p>'
        if raw['source_log'].startswith('2026-10-29T09'):
            teacher+='<p class="warn">全量身份档案时期：本轮后续遍数受 HTTP 429 干扰。看本页实际停止原因，不能把接口失败当语义错误。</p>'
        nav=[];articles=[];jumps=[];seen=set()
        for i,event in enumerate(events,1):
            d=event['data'];stage=d.get('stage','未标阶段');label=STAGES.get(stage,stage);anchor=f'e{i:03d}';nav.append(f'<a href="#{anchor}">{i:02d} · {esc(label)}</a>')
            if stage in STAGES and stage not in seen:
                jumps.append(f'<a href="#{anchor}">{len(jumps)+1} {esc(label)}</a>');seen.add(stage)
            detail=''
            for name,label2 in [('input','输入原文'),('output','输出原文'),('reasoning_content','模型 reasoning 原文')]:
                if name in d and d[name] not in (None,''):
                    detail+=f'<details {"open data-key" if name=="output" else ""}><summary>{label2}</summary>{pretty(d[name])}</details>'
            # Every original field remains available; no retries or reasoning entries are removed.
            detail+='<details><summary>完整事件 JSON（含所有原字段）</summary>'+pretty(event)+'</details>'
            articles.append(f'<article id="{anchor}"><div class="meta">{esc(d.get("type",""))} · {esc(event.get("timestamp",""))} · {esc(d.get("state",""))}</div><h2>{i:02d} · {esc(label)} <small>{esc(stage)}</small></h2>{detail}</article>')
        filename=key+'.html'
        term={'D35':'R1Pro','D17':'not authorized','D14':'drawer','D30':'so_follower','D18':'unknown'}.get(qid,'')
        search='<section class="card teacher"><label>定位输出里的原词 <input id="term" value="'+esc(term)+'" aria-label="链路原词"></label> <button id="search-record">查找下一处</button> <small id="search-status" aria-live="polite"></small></section>'
        page=shell(title,overview+teacher+search+'<div class="layout"><aside class="teacher">'+''.join(nav)+'</aside><div>'+''.join(articles)+'</div></div>', '<a href="#overview">用户回答</a><a href="#script">逐字稿段落</a>'+''.join(jumps))
        (args.output/filename).write_text(page)
        (args.output/(key+'.json')).write_text(json.dumps(scrub(raw),ensure_ascii=False,indent=2))
        manifest.append({'id':qid,'epoch':epoch,'title':title,'file':filename,'events':len(events),'source':raw['source_log'],'source_sha256':hashlib.sha256(path.read_bytes()).hexdigest(),'mapping':MAPPING.get(qid,[])})
    missing_cards=[]
    for slug,title,where,missing in MISSING:
        body=f'<section class="card"><span class="tag">素材占位</span><h2>{esc(where)}</h2><p class="warn">{esc(missing)}</p><p>本页没有模拟输出，不用其他问题的记录代替。</p></section>'
        (args.output/('missing-'+slug+'.html')).write_text(shell(title,body))
        missing_cards.append(f'<div class="card"><span class="tag">待补</span><h3><a href="missing-{slug}.html">{esc(title)}</a></h3><small>{esc(where)}</small><p>{esc(missing)}</p></div>')
    cards=[]
    for qid in MAPPING:
        rows=[x for x in manifest if x['id']==qid]
        links=''.join(f'<li><a href="{x["file"]}">{esc(x["title"])}</a> · {x["events"]} 条事件</li>' for x in rows)
        cards.append(f'<section class="card" data-case><span class="tag">{qid}</span><p>{esc(NOTES[qid])}</p><ul>{links}</ul></section>')
    route=[('权限检查误拦','2026-10-28T13-04-15-00-00_D17_epoch_1.html','P4 配套备选：权限误拦'),('评分器误判','2026-10-28T13-04-15-00-00_D26_epoch_1.html','P4-9 · pother 第 1 段'),('系列规则歧义','2026-10-28T13-04-15-00-00_D30_epoch_1.html','P4 配套备选：规则歧义'),('空值规则回归','2026-10-29T07-09-53-00-00_D18_epoch_1.html','P4-9 · pother 第 2 段'),('补证据仍误判（冒烟单题）','2026-11-01T07-55-58-00-00_D35_epoch_1.html','P4-8 · pdecision 第 2 段'),('检查后回头','2026-11-01T07-58-08-00-00_D14_epoch_3.html','P5-2 · pharness 第 3 段'),('部分能答','2026-11-01T07-58-08-00-00_D33_epoch_1.html','配套备选案例；已撤第三节评测讲解'),('独立试用：叠毛巾','T1b.html','配套历史试用；不插入第三节模式段')]
    route_html='<section class="card"><h2>录课优先入口</h2><table>'+''.join('<tr><td><a href="'+file+'">'+label+'</a></td><td>'+where+'</td></tr>' for label,file,where in route)+'</table></section>'
    intro='<section class="card"><h2>Workflow 案例录课快照</h2><p>每页保留单次运行的回答、判分、完整阶段事件与逐字稿段落。顶部按钮按首次出现的阶段定位；左侧按真实发生顺序保留重试与回头。录屏视图隐藏讲师备注，不隐藏原始事件。</p><p class="warn">当前版是 11 月 1 日运行：78/102（76.5%）；此前 10 月 29 日为 82/102（80.4%）。已有历史记录回放，非本次现场运行。产品不再优化。</p><p><a href="evaluation.html">打开评测总览与逐题三遍结果</a> · <a href="#missing">查看缺失材料</a></p><input id="find" placeholder="筛选题号或案例说明" aria-label="筛选案例"></section>'+route_html
    (args.output/'index.html').write_text(shell('Workflow · 录课案例目录',intro+'<div class="grid">'+''.join(cards)+'</div><h2 id="missing">缺失材料占位</h2><div class="grid">'+''.join(missing_cards)+'</div>'))
    (args.output/'manifest.json').write_text(json.dumps({'cases':manifest,'missing':MISSING},ensure_ascii=False,indent=2))
    summary_path=args.source/'evaluation-summary.json'
    if summary_path.exists():
        runs=json.loads(summary_path.read_text());blocks=[]
        for run in runs:
            rows=''.join('<tr><td>'+esc(r['id'])+'</td><td>'+esc(r['input'])+'</td><td>'+esc(r['passed'])+'/'+str(r['total'])+'</td><td>'+esc(' / '.join(r['epochs']))+'</td></tr>' for r in run['rows'])
            blocks.append('<section class="card" id="'+run['key']+'"><h2>'+esc(run['date'])+' · '+str(run['passed'])+'/'+str(run['total'])+' · '+str(run['percent'])+'%</h2><p class="meta">'+esc(run['log'])+'</p>'+('<p class="warn">后续遍数受 HTTP 429 干扰，总分不能当作产品语义准确率</p>' if run['key']=='D' else '')+'<table><thead><tr><th>题号</th><th>问题</th><th>通过</th><th>按遍顺序</th></tr></thead><tbody>'+rows+'</tbody></table></section>')
        mapping='<section class="card teacher"><h2>逐字稿定位</h2><p>P4-3 · l7-4/pclasses 第 1 段：当前报告；P4-6 · phistory 第 3 段：历史复测。固定版本最后检查见 p4-guide.html#final。</p><p>表中 C/I 为原始评分结果；未重新判分，不把不同日志的分差归因为单项改动。分类按原题标签，不替代错因诊断。</p></section>'
        (args.output/'evaluation.html').write_text(shell('评测总览 · 历史与当前分开',mapping+''.join(blocks),''.join('<a href="#'+r['key']+'">'+r['key']+' '+r['date']+'</a>' for r in runs)))
    (args.output/'missing-heldout.html').write_text(shell('固定版本最后检查 · 已补汇总入口', '<section class="card"><p>原占位已被真实结果替换，十一月二日检查为 13/18。</p><a href="p4-guide.html#final">打开第四节最后检查入口</a></section>'))
    print(f'{len(manifest)} snapshots, {len(MISSING)} placeholders -> {args.output}')


if __name__=='__main__':main()
