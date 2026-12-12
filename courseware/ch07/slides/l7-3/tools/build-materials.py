"""只读课程快照，生成 SQL 字段证据；不调用模型，不制作产品实录。"""
import hashlib
import json
import sqlite3
from html import escape
from pathlib import Path
HERE=Path(__file__).resolve().parents[1]
ROOT=HERE.parents[3]
DB=ROOT/'courseware/ch07/materials/dataset/data/lerobot.db'
OUT=HERE/'materials';OUT.mkdir(exist_ok=True)
STYLE='<meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>body{max-width:1000px;margin:40px auto;padding:20px;font:18px/1.7 system-ui;background:#faf9f4;color:#243042}nav{position:sticky;top:0;background:#faf9f4;padding:12px}a{margin-right:20px}table{border-collapse:collapse;width:100%}td,th{padding:8px;border-bottom:1px solid #ccc;text-align:left}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#eee;padding:20px}section{scroll-margin-top:80px}small{color:#667}</style>'
queries={
'literal':"SELECT COUNT(*) AS n FROM datasets d WHERE robot_type='so_follower' AND fps=30 AND EXISTS (SELECT 1 FROM cameras c WHERE c.dataset_id=d.id AND lower(c.camera) LIKE '%wrist%')",
'spellings':"SELECT robot_type, COUNT(*) AS n FROM datasets d WHERE robot_type IN ('so_follower','so100','so101_follower','so100_follower','bi_so_follower') AND fps=30 AND EXISTS (SELECT 1 FROM cameras c WHERE c.dataset_id=d.id AND lower(c.camera) LIKE '%wrist%') GROUP BY robot_type ORDER BY n DESC",
'cameras':"SELECT DISTINCT c.camera FROM cameras c JOIN datasets d ON d.id=c.dataset_id WHERE d.robot_type IN ('so_follower','so100','so101_follower','so100_follower','bi_so_follower') AND fps=30 ORDER BY c.camera",
'all_robot_types':"SELECT DISTINCT robot_type FROM datasets WHERE robot_type IS NOT NULL ORDER BY robot_type"}
con=sqlite3.connect('file:'+str(DB)+'?mode=ro',uri=True)
body=STYLE+'<title>SQL 与真实写法快照</title><h1>同一系列的真实字段写法</h1><p>来源：课程数据库快照。以下是 SQL 查询结果，不是模型输出或产品运行。摄像头名含 wrist 是此处 SQL 的字面条件，不能当成完整的“手腕摄像头”语义判定。</p><nav><a href="#literal">①字面查询</a><a href="#spellings">②多种写法</a><a href="#cameras">③摄像头原值</a><a href="#all_robot_types">④完整型号候选</a></nav>'
facts={'database_sha256':hashlib.sha256(DB.read_bytes()).hexdigest(),'queries':{}}
for key,q in queries.items():
 cur=con.execute(q);cols=[c[0] for c in cur.description];rows=cur.fetchall();facts['queries'][key]={'sql':q,'columns':cols,'rows':rows}
 body+=f'<section id="{key}"><h2>'+{'all_robot_types':'完整型号候选表（不是已选好的匹配答案）','literal':'① 按 so_follower 字面查询','spellings':'② 同样数值和字面摄像头条件下的多种写法','cameras':'③ 摄像头字段的原始写法'}[key]+'</h2><table><tr>'+''.join('<th>'+escape(c)+'</th>' for c in cols)+'</tr>'+''.join('<tr>'+''.join('<td>'+escape(str(v))+'</td>' for v in row)+'</tr>' for row in rows)+'</table><details><summary>可复查 SQL</summary><pre>'+escape(q)+'</pre></details></section>'
con.close();body+='<small>数据库 SHA256：'+facts['database_sha256']+'</small>'
(OUT/'query-alignment.html').write_text('<!doctype html><html lang="zh-CN"><head>'+body.split('</style>')[0]+'</style></head><body>'+body.split('</style>',1)[1]+'</body></html>')
(OUT/'query-alignment.json').write_text(json.dumps(facts,ensure_ascii=False,indent=2)+'\n')
contract=STYLE+'''<title>实现约定教学草案</title><h1>从架构到实现约定</h1><p>本次教学整理的草案，不是历史 SPEC，也尚未核验为冻结版本的完整交付规格。这里只展示“准备证据”一处如何写清交接。</p><nav><a href="#evidence">定位：准备证据</a></nav><section id="evidence"><h2>准备证据</h2><table><tr><th>约定</th><th>内容</th></tr><tr><td>输入</td><td>用户目标与条件、所需证据类型、相关字段取值或任务原文</td></tr><tr><td>代码职责</td><td>读取真实数据，保存判断与原始记录的对应关系，记录完成与失败情况</td></tr><tr><td>模型职责</td><td>按用户条件判断写法或任务含义；不确定时标明待确认</td></tr><tr><td>输出</td><td>查询可使用的证据及原文对应关系；完成、失败、待确认情况</td></tr><tr><td>后续</td><td>由查询使用确定证据；不能完成的部分保留原因，不能视为不匹配</td></tr></table></section><h2>实现前仍需核验</h2><p>与选定版本逐项对应，补齐接口字段、查询边界、重试与总预算约定，以及完整实现请求。不得仅凭本页就宣称完整 SPEC 已准备好。</p>'''
(OUT/'design-contract.html').write_text('<!doctype html><html lang="zh-CN"><head>'+contract.split('</style>')[0]+'</style></head><body>'+contract.split('</style>',1)[1]+'</body></html>')
print('SQL field snapshot and teaching contract generated; no model calls.')
