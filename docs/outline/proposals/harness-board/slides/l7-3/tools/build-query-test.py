"""Export reviewed facts from the actual private Inspect run; never call a model."""
import json
import hashlib
import importlib.util
from html import escape
from pathlib import Path
HERE=Path(__file__).resolve().parents[1]
ROOT=HERE.parents[5]
SOURCE=ROOT/'ai-coding-resources/research/harness-engineering/l7-dryrun/r5/p3-query-so-follower-20261103'
SNAPSHOTS=HERE/'materials/query-20261103'
SNAPSHOTS.mkdir(exist_ok=True)
# 复用已有录课快照的样式、原文格式与脱敏，不重建产品界面。
spec=importlib.util.spec_from_file_location('recording_snapshot',HERE.parents[1]/'case-snapshots/build.py')
recording=importlib.util.module_from_spec(spec)
spec.loader.exec_module(recording)
FILES={'literal':'01-literal.html','keywords':'02-keywords.html','catalog':'03-catalog.html'}
s=json.loads((SOURCE/'summary.json').read_text())
m=json.loads((SOURCE/'manifest.json').read_text())
out={k:s[k] for k in ['source_log','source_sha256']}
out.update(question=m['question'],model=m['model'],date='2026-11-03',samples={})
out['samples']['literal']=json.loads((SOURCE/'literal.json').read_text())
for mode in ['keywords','catalog']:
 r=s['samples'][mode]
 out['samples'][mode]={k:r[k] for k in ['scope','status','model_output','sql','rows','count'] if k in r}
 if 'error' in r:out['samples'][mode]['error']=r['error']
(HERE/'materials/query-test.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
page=['<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>同题真实测试</title>',
 '<style>body{font:18px/1.7 system-ui;max-width:1040px;margin:30px auto;padding:20px;background:#f5f4ed;color:#243042}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#fff;padding:20px}section{scroll-margin-top:20px}a{color:#0b6b5f}td,th{padding:8px;border-bottom:1px solid #ccc;text-align:left}</style>',
 '<h1>同题查询 · 核对材料</h1><p><a href="product-replay.html#case=literal">进入产品体验页：选择案例、查看结果与运行链路</a></p><p>'+escape(out['question'])+'</p>',
 '<p>先从原问题提取关键词 so_follower，执行字面查询；再做两项型号准备局部测试，各一次。局部测试复用冻结产品的模型连接和只读查询器，使用同一提示，只比较是否提供全库型号写法。</p>',
 '<p>三个查询均固定 fps=30、摄像头名含 wrist。本轮未运行完整产品，也不是历史版本重放。新问题已明确写出 so_follower，不沿用旧问题“SO 系列”的输出与数量。</p>',
 '<nav><a href="#literal">提取原词</a> · <a href="#keywords">只给问题</a> · <a href="#catalog">给真实候选</a> · <a href="query-test.json">导出事实 JSON</a></nav>']
r=out['samples']['literal']
page.append('<section id="literal"><h2>从原问题提取关键词</h2><p><a href="query-20261103/'+FILES['literal']+'#input">打开独立快照：原词、SQL 与全部结果</a></p><p>提取到：'+escape(r['keyword'])+'；实际查询 '+str(r['count'])+' 份。</p><pre>'+escape(r['sql'])+'</pre></section>')
for mode,title in [('keywords','只给问题：型号准备局部测试'),('catalog','给真实候选：型号准备局部测试')]:
 r=out['samples'][mode]
 page.append('<section id="'+mode+'"><h2>'+title+'</h2><p>状态：'+escape(r['status'])+'；数据集数：'+str(r.get('count','未完成'))+'</p>')
 page.append('<p><a href="query-20261103/'+FILES[mode]+'#input">打开独立快照：完整输入、模型输出、SQL 与结果</a></p>')
 page.append('<h3>模型实际输出</h3><pre>'+escape(json.dumps(r.get('model_output',r.get('error')),ensure_ascii=False,indent=2))+'</pre>')
 page.append('<h3>实际执行 SQL</h3><pre>'+escape(r.get('sql','未执行'))+'</pre>')
 page.append('<h3>返回的数据集</h3><table><tr><th>ID</th><th>robot_type</th><th>fps</th></tr>')
 for row in r.get('rows',[]):page.append('<tr>'+''.join('<td>'+escape(str(row[k]))+'</td>' for k in ['id','robot_type','fps'])+'</tr>')
 page.append('</table></section>')
page.append('<p>模型：'+escape(out['model'])+'</p><p>Inspect 日志：'+escape(out['source_log'])+'</p><p>日志 SHA256：'+out['source_sha256']+'</p></html>')
(HERE/'materials/query-test.html').write_text(''.join(page))

def table(rows, columns):
 return '<table><thead><tr>'+''.join('<th>'+escape(k)+'</th>' for k in columns)+'</tr></thead><tbody>'+''.join('<tr>'+''.join('<td>'+escape(str(row[k]))+'</td>' for k in columns)+'</tr>' for row in rows)+'</tbody></table>'

def card(anchor,title,body):
 return '<section class="card" id="'+anchor+'"><h2>'+title+'</h2>'+body+'</section>'

pretty=recording.pretty
alignment=json.loads((HERE/'materials/query-alignment.json').read_text())
verification=json.loads((SOURCE/'verification.json').read_text())
manifest={'question':out['question'],'date':out['date'],'source_log':out['source_log'],'source_sha256':out['source_sha256'],'snapshots':{}}
for mode,title in [('literal','① 提取原词查询'),('keywords','② 让模型补写法'),('catalog','③ 给真实候选再判断')]:
 r=out['samples'][mode]
 inputs='<p class="reply">'+escape(out['question'])+'</p>'
 raw=None
 if mode=='literal':
  inputs+='<p>从原话提取的关键词：<strong>'+escape(r['keyword'])+'</strong></p><p>此步由代码提取并查询，没有模型调用。</p>'
  body=card('input','1 · 原问题与关键词',inputs)
 else:
  sample_path=SOURCE/(mode+'.json')
  sample=json.loads(sample_path.read_text())
  events=[e['data'] for e in sample['events'] if e.get('event')=='info']
  assert len(events)==1 and events[0]['stage']=='robot_value_preparation'
  raw=recording.scrub(events[0])
  assert json.loads(raw['output'])==r['model_output']
  messages=raw['input'];payload=json.loads(messages[1]['content'])
  assert payload==s['samples'][mode]['input'] and payload['question']==out['question']
  inputs+='<p>'+('本次给了全库 '+str(len(payload['actual_values']))+' 种型号原始取值（包含空字符串）。' if mode=='catalog' else '本次只给问题、字段名及含义，没有提供数据库候选。')+'</p>'
  inputs+='<details><summary>完整系统提示 · 原文</summary>'+pretty(messages[0]['content'])+'</details>'
  inputs+='<h3>发送给模型的内容 · 原文</h3>'+pretty(messages[1]['content'])
  body=card('input','1 · 模型实际收到什么',inputs)
  body+=card('output','2 · 模型实际输出',pretty(raw['output']))
 query_heading='2 · 实际执行 SQL' if mode=='literal' else '3 · 实际执行 SQL'
 body+=card('query',query_heading,'<p>三个查询都固定 fps=30、摄像头名含 wrist。</p>'+pretty(r['sql']))
 body+=card('results','返回的数据集 · '+str(r['count'])+' 份',table(r['rows'],['id','robot_type','fps']))
 if mode=='keywords':
  value='so_follower_arm';count=verification['exact_value_occurrences'][value]
  body+=card('verification','补充核对 · 新写法是否存在','<p>这是另做的数据库核对，不是模型回复。</p>'+pretty("SELECT COUNT(*) FROM datasets WHERE robot_type='so_follower_arm'")+f'<p>查询结果：<strong>{count}</strong>；库内没有这个原值。</p>')
 if mode=='catalog':
  selected=r['model_output']['robot_types']
  missing=[{'robot_type':value,'同条件下的数据集数':count} for value,count in alignment['queries']['spellings']['rows'] if value not in selected]
  body+=card('verification','补充核对 · 尚未选中的写法','<p>以下来自已核对的系列写法及相同 SQL 条件，和模型实际选择分开呈现。</p>'+table(missing,['robot_type','同条件下的数据集数'])+'<details><summary>核对 SQL</summary>'+pretty(alignment['queries']['spellings']['sql'])+'</details>')
 source_file=SOURCE/('literal.json' if mode=='literal' else mode+'.json')
 source_hash=hashlib.sha256(source_file.read_bytes()).hexdigest()
 archive={'source_file':source_file.name,'source_file_sha256':source_hash,'question':out['question'],'result':r}
 if raw is not None:archive.update(source_log=out['source_log'],source_log_sha256=out['source_sha256'],model_event=raw)
 body+='<section class="card" id="source"><h2>原始记录与来源</h2>'
 if raw is not None:
  body+='<details><summary>模型 reasoning_content · 原文</summary>'+pretty(raw['reasoning_content'])+'</details>'
  body+='<details><summary>完整模型调用事件 · 含原始输入、输出与调用参数</summary>'+pretty(raw)+'</details>'
 body+='<details><summary>完整查询结果对象</summary>'+pretty(r)+'</details>'
 body+='<p class="meta">2026-11-03 · '+escape(source_file.name)+' · SHA256 '+source_hash+'</p>'
 if raw is not None:body+='<p class="meta">Inspect：'+escape(out['source_log'])+'；'+escape(out['model'])+'</p>'
 body+='<p><a href="'+FILES[mode].replace('.html','.json')+'">下载本页原始记录 JSON</a></p></section>'
 nav='<a href="#input">1 输入</a>'
 if mode!='literal':nav+='<a href="#output">2 模型输出</a>'
 nav+='<a href="#query">'+('2' if mode=='literal' else '3')+' SQL</a><a href="#results">结果名单</a>'
 if mode!='literal':nav+='<a href="#verification">补充核对</a>'
 footer='<div class="card teacher"><p>型号准备局部测试的静态回放，按实际发生的输入、输出、查询顺序阅读。两个模型方案各一次；本轮没有运行完整产品。</p><a href="../../index.html?mode=slides&step='+str(list(FILES).index(mode))+'#pconditions">返回对应 PPT 步骤</a> · <a href="../../speaker.html#pconditions">返回逐字稿</a></div>'
 html='<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title+' · 查询快照</title><style>'+recording.CSS+'td{overflow-wrap:anywhere}pre{font-size:18px}</style><header><a href="../query-test.html#'+mode+'">← 三份快照目录</a><h1>'+title+'</h1><span class="tag">'+('真实 SQL · 静态回放' if mode=='literal' else '真实局部运行 · 静态回放')+'</span></header><nav class="toolbar"><button id="record">录屏视图</button>'+nav+'</nav><main>'+body+footer+'</main><script>'+recording.JS+'</script></html>'
 html=html.replace('<h1>'+title+'</h1>', '<h1>'+title+' · 核对摘录</h1><p><a href="../product-replay.html#case='+mode+'&amp;event='+str(1 if mode=='literal' else 0)+'&amp;tab=input">在产品体验页中打开这次运行 →</a></p>')
 (SNAPSHOTS/FILES[mode]).write_text(html)
 (SNAPSHOTS/FILES[mode].replace('.html','.json')).write_text(json.dumps(archive,ensure_ascii=False,indent=2)+'\n')
 manifest['snapshots'][mode]={'html':FILES[mode],'bytes':len(html.encode()),'count':r['count'],'source_file':source_file.name,'source_file_sha256':source_hash,'html_sha256':hashlib.sha256(html.encode()).hexdigest()}
(SNAPSHOTS/'manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
readme=['# 第三节素材','',
 '**录制入口：[产品体验页中的课程案例回放](product-replay.html#case=literal)。** 沿用产品页面的问题、结果、运行链路与输入输出面板，增加课程案例选择和深链接；三种局部方案、完整产品及历史运行各自绑定原记录。私有生成目录为 product-replay-20261103，重建见讨论板 case-snapshots/README.md。','',
 '下列三份独立 HTML 是核对摘录，不再称作产品快照或作为录制主入口。它们保留 SQL、结果和原文，用于辅助核验。','',
 '| 素材 | 用途 | 大小 | 状态 | 链接 |','| --- | --- | --- | --- | --- |']
for mode,label,use in [('literal','① 原词查询','核对原话提词、实际 SQL 和 5 份名单'),('keywords','② 模型补写法','核对模型实际输入输出、5 份名单及补出值不存在'),('catalog','③ 给真实候选','核对完整候选输入、三种被选写法、9 份名单及遗漏')]:
 item=manifest['snapshots'][mode]
 readme.append(f'| {label} | {use} | {item["bytes"]/1024:.1f} KiB，1 页 | 已保存 | [打开](query-20261103/{item["html"]}#input) |')
readme+=['| 原始记录与构建清单 | 每页配套 JSON、来源与 HTML SHA256 | 3 份 JSON + 1 份清单 | 已保存 | [manifest](query-20261103/manifest.json) |',
 '| 字段核对 | 字面查询、五种系列写法、完整候选 | 1 页 + JSON | 已保存 | [字段快照](query-alignment.html) |',
 '| 实现约定示例 | 解释准备证据一处的交接 | 1 页 | 教学草案，完整规格仍待核验 | [打开](design-contract.html#evidence) |','',
 '## 讲解与定位','',
 'P3-2 / pconditions 的三个步骤分别进入产品回放的 literal、keywords、catalog 案例。URL 同时保存 case、event、tab、view；模型思考展示接口返回的 reasoning_content。完整产品保留原结果及五阶段面板，局部实验只显示实际记录的工作，SQL 保存字段映射到面板时单独说明。',
 '逐字稿页顶和各步旁都有产品案例直达入口，操作提示写明右侧步骤、标签及返回 PPT 状态。这里的核对摘录不替代该入口。','',
 '## 来源与重建','',
 '后两项源于同一 Inspect 日志的两个局部样本，复用冻结 Model/Store，提示相同，是否给候选不同；帧率和摄像头字面条件固定。第一项是实际执行的原词 SQL，没有模型调用。本轮没有完整产品运行。旧问题的记录另行留存，不混入本组。',
 '完整原始资料在私有 `p3-query-so-follower-20261103`。公开快照保留本题模型调用事件的全部字段与查询结果，复用 case-snapshots 的原文排版及脱敏；SQL 补充核对和模型原文分别呈现。','',
 '在仓库根目录运行：','',
 '```sh','uv run python docs/outline/proposals/harness-board/slides/l7-3/tools/build-query-test.py','```','',
 '该命令只读取已有记录，不调用模型、不执行产品、不重跑测试。公开页面中的数字和原文均从已保存文件提取；来源哈希记录在 manifest。','']
(HERE/'materials/README.md').write_text('\n'.join(readme))
print('Exported query verification excerpts; product replay remains the recording entry; no model calls.')
