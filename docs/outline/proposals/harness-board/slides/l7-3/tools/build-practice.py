#!/usr/bin/env python3
"""构建第三节讲师实操操作卡，不调用模型或修改产品。"""
from pathlib import Path
from html import escape
import json
import os
D=Path(__file__).resolve().parents[1]
prepare='''在当前产品项目中先只做录前核对，不调用模型，不改产品。
1. 确认所选产品、数据库与当前 SPEC 对应，记录源码和数据库指纹、模型名称、运行配置；配置只检查是否存在，不输出密钥。
2. 本轮各项操作都使用这个版本，输出放在 artifacts/p3-practice/，每次运行使用独立目录，不覆盖历史。
3. 核对 README 的启动方式。已核对的产品入口是在产品目录执行 python3 server.py，默认 http://127.0.0.1:8767/；若当前选定版本不同，先说明差异，不猜命令。
4. 核对完整记录含用户原话、模型输入输出、代码查询、执行状态与最终回答。给出实际文件入口和可执行命令。
5. 将产品版本与 SPEC 的差异列出来；若影响课程主线，先停在准备阶段，不自行改产品使之符合预写结果。'''
local='''请在刚核对的同一个产品项目中准备一次任务判断的局部试验，先不要调用模型，也不要改产品工作流。
输入材料：课程已保存的 T1b prepare_judge 输入中的 t523、t865 两条真实记录，原文分别为：
- t523: Fold the towel in half.
- t865: Place the pot on the green folded towel
请从该记录的输入和真实数据中读取对应关系；如果当前库的原文编号不同，保存来源编号到当前编号的映射，不把历史编号直接当当前库主键，不凭空补数据集 ID。
本次用户要求：找执行叠毛巾任务的数据。判断口径：任务本身需要做折毛巾的动作，把东西放到已经折好的毛巾上不算。
复用当前产品的任务判断提示和模型调用适配器，只给这两条文本、判断口径及该接口确实需要的上下文；不得读取历史模型输出作为本次结果。返回每条的编号、yes/no/uncertain 与理由。
准备 input.json、编号与数据集对应表、一条可执行的单次调用命令，以及输入输出和完整调用记录的保存位置。若接口或口径与当前版本不同，先说明。输出放在 artifacts/p3-practice/ 下的新目录。
先展示输入和命令，等我检查后再执行。'''
execute='''执行刚才展示的单次调用命令，只调用一次。保存原始请求、原始返回、解析结果、耗时、错误和模型配置（不含密钥）。不修改提示或数据，不为得到 yes/no 的预期组合自动重跑。完成后先给 input.json，再给 output.json 和原始调用记录的路径；失败也保留记录。'''
join='''只读取刚才这一轮的输入输出，不再调用模型。检查返回编号是否与输入一一对应、是否遗漏或重复、是否包含未知编号。用准备时的真实对应表把判断关联回任务原文和数据集，展示 text_id、原文、judgment、所属数据集，保留一条原文对应多个数据集的情况。不要让模型生成数据集 ID，也不要用这个两条文本的试验宣称已经找全所有叠毛巾数据。把通过项和未通过项补到当前工作区同一份 SPEC，展示实际差异。'''
sections=[]
def card(id,title,paragraphs,prompts=()):
 s=f'<section id="{id}"><h2>{title}</h2>'+''.join(f'<p>{p}</p>'for p in paragraphs)
 for title,prompt in prompts:s+=f'<h3>{title}</h3><button type="button" class="copy">复制请求</button><pre>{escape(prompt)}</pre>'
 sections.append(s+'</section>')
card('prepare','录前准备与版本核对',[
'11月4日已通过 Inspect 实际执行五项演练；输入输出、完整记录和产品回放已保存。每项只跑一次，不以本轮结果预写下次现场一定成功。下方先给可执行命令和实测入口，原来的 Codex 准备请求留作可选准备方式，不冒充本次实际交互。',
'在所选产品项目目录的 Codex 对话提交下面请求；产品目录、数据快照、模型配置及工作区 SPEC 必须从头到尾一致。具体本机路径留在私有录制清单。',
'已核对的正式产品启动方式：在该产品目录执行 <code>python3 server.py</code>，打开 <a href="http://127.0.0.1:8767/" target="l73-presentation">正式产品</a>。先在终端配置产品 README 要求的 LLM_BASE_URL、LLM_API_KEY、LLM_MODEL，不将配置值展示到稿件。',
'每次运行下载完整 JSON，保留原问题、源码／数据指纹、模型配置及调用记录。只读回放用于查看已有记录，不能接收新问题。'],[('发给 Codex：先核对起点',prepare)])
card('local','P3-5：准备输入 → 实际调用 → 关联核对',[
'先在 <a href="product-replay.html#case=t1b&amp;event=10&amp;tab=input" target="l73-presentation">T1b 历史输入</a>核对原文和编号来源，再在当前工作区准备本次输入。历史记录不是这次的输出。',
'依次提交下面三个请求。第一个完成后先读 input.json，确认只有两条真实文本、明确口径及接口所需上下文，再提交第二个。结果先查编号完整性，再看判断和理由，最后提交第三个。',
'如果模型判断未符合要求，保留原输出，讲清哪条不符合；接口失败先保存错误，改用明确标为历史备份的 T1b 讲输入输出。新调用没有完成时，不念成“这次模型判对了”。'], [('准备局部试验',local),('执行一次',execute),('关联核对',join)])
card('run','P3-6：实际运行完整请求，读取同一次记录',[
'在正式产品输入下方第一句，点击“检索数据集 →”。等待较长时先切 PPT 解释依赖，使用录前保存的同版本、同问题排练记录讲交接，再回现场看这次结果。排练入口已绑定下方11月4日同题记录。',
'<strong>任务请求：</strong>找执行叠毛巾任务、帧率为三十的数据集，给出名单和来源。',
'结束后点击“下载完整 JSON”。右侧面板按事件实际顺序展开：理解 input/output，查任务、帧率及交付要求；准备证据，查原文、判断及数据集对应；查询，查两类依据怎样进入 SQL、执行返回什么；回答，逐项对照查询结果和来源。不要固定沿用历史 event 下标。',
'<strong>对照请求：</strong>下载量最高的三个数据集是哪些？给出名称、下载量和来源。保存第二份 JSON；检查本次实际调用的准备步骤是否还包含任务原文判断。记录未按需跳过时，按实际结果登记，不声称已经跳过。',
'口头依据：后一步使用前一步的产出，所以主线串联；不同请求需要不同依据，所以准备阶段按需选择。只看到分批不等于已经并行，是否并发须核对记录。'])
card('checks','P3-7：检查、部分可答与范围外',[
'先恢复 P3-6 第一条任务请求，展开检查 input：原问题、理解条件、依据、查询结果、执行报告；再看 output 的问题、状态及实际后续事件。不能把第二条请求的检查拼进来。',
'<strong>部分可答请求：</strong>下载量最高的五个数据集，各有多少 GB？结束后下载 JSON；先读回答，再查理解、SQL和状态。核对名单与排序是否有依据、是否明确缺少大小字段，有无编造大小或直接放弃可答部分。与 <a href="data-overview.html#downloads" target="l73-presentation">字段说明</a>对照。',
'<strong>范围外请求：</strong>LeRobot 怎么安装？保存上一条后再运行，下载 JSON；核对理解后的结束位置、有没有做无关检索、回答是否说明产品范围。',
'没有匹配、缺少某项信息、执行未完成是不同状态。现场未发生的状态只讲设计要求；如果任务请求确实中断，使用那条实际记录讲未完成，不人为制造失败。'])
card('feedback','反馈回线与录前素材缺口',[
'优先沿同次记录查看检查意见和后续接收意见的调用，指出输入增加了什么、回到了哪里、用了几次重做。SQL 错误则看错误如何回到查询内部。',
'若现场没有触发，使用录前核验过的真实反馈记录；来源必须能对应选定版本，保留原问题和完整事件。已准备11月1日历史D35反馈入口，和本次五项运行分开标识。旧运行未留源码逐文件指纹，不宣称与本次逐文件一致。没有记录时停在现有回线图讲设计，不编造一次重试。',
'已备：固定源代码和数据库哈希、局部真实输入输出和代码关联、两条完整请求、部分可答和范围外记录、Inspect日志、同题回放。历史反馈另标日期；超时和空集合出口本轮没有实测。',
'本次未修改产品或开展全量评测；未观察到重试。排名回答夹带任务召回免责声明的问题已保留，任务返回21份不代表全库召回完整。'])
saved_facts=json.loads((D/'materials/practice-facts.json').read_text())
facts=saved_facts['cases']
rows=[]
labels={'local':'P3-5 局部判断','task':'P3-6 叠毛巾与30fps','rank':'P3-6 下载量前三','partial':'P3-7 前五与GB','outside':'P3-7 安装问题'}
events={'local':0,'task':24,'rank':2,'partial':8,'outside':2}
for key,label in labels.items():
 f=facts[key]
 rows.append(f'<li><a target="l73-presentation" href="practice-replay.html#case=p3-20261104-{key}&amp;event={events[key]}&amp;tab=output">{label}</a>：{f["calls"]}次模型调用，{f["events"]}个原始事件</li>')
recorded='<section id="recordings"><h2>11月4日真实演练与回放</h2><ul>'+''.join(rows)+'</ul><p><a target="l73-presentation" href="practice-replay.html#case=p3-feedback-20261101-d35&amp;event=11&amp;tab=output">11月1日历史反馈：检查意见回到查询</a>（非本次；旧运行源码指纹未留存）</p><p><a href="practice-facts.json">脚本生成的事实、来源哈希与独立SQL核对</a>。完整Inspect日志及原始响应在私有演练目录保存；产品回放不发送新模型请求。</p></section>'
archive=D.parents[5]/'ai-coding-resources/research/harness-engineering/l7-dryrun/p3-practice-20261104/run-01'
log_href=os.path.relpath(archive/'logs'/saved_facts['inspect_log']['file'],D/'materials')
recorded=recorded.replace('</section>','<p><a download href="'+log_href+'">下载本次完整Inspect日志（五项原始记录）</a> · <a href="'+os.path.relpath(archive,D/'materials')+'/">原始输入输出与样本导出目录</a></p></section>')
commands="""# 在课程仓库根目录执行。新输出目录必须不存在，不能覆盖排练记录。
p3_run_root=ai-coding-resources/research/harness-engineering/l7-dryrun/p3-practice-20261104
uv run --no-project --with inspect-ai==0.3.287 python docs/outline/proposals/harness-board/slides/l7-3/tools/run-practice.py --product "$p3_run_root/product" --db "$p3_run_root/../r5/holdout-20261102/lerobot.db" --env-file "$p3_run_root/../.env" --output "$p3_run_root/recording-local-01" --ids local
# 完整流程：换一个新目录；只运行指定问题，不再跑局部调用。
uv run --no-project --with inspect-ai==0.3.287 python docs/outline/proposals/harness-board/slides/l7-3/tools/run-practice.py --product "$p3_run_root/product" --db "$p3_run_root/../r5/holdout-20261102/lerobot.db" --env-file "$p3_run_root/../.env" --output "$p3_run_root/recording-full-01" --ids task,rank,partial,outside
# 如果现场从网页发问，启动同一固定产品和数据库；不要指向其他会话的服务。
REQUEST_TIMEOUT_SECONDS=300 LLM_CALL_LIMIT=48 LLM_REASONING_EFFORT=medium python3 "$p3_run_root/product/server.py" --db "$p3_run_root/../r5/holdout-20261102/lerobot.db" --env-file "$p3_run_root/../.env" --port 8767"""
sections.insert(0,recorded+'<section id="commands"><h2>实际执行入口</h2><p>模型配置从本地环境文件读取，不显示密钥。五项记录是备课方执行脚本取得，不是未发生的Codex回复；可先使用已保存的排练记录讲清输入输出。</p><button type="button" class="copy">复制命令</button><pre>'+escape(commands)+'</pre><p>local-input.json 是实际提示与输入，local-output.json 是解析返回，local-join.json 是代码核对；results/ 保存各题完整产品结果；logs/ 保存成熟记录框架 Inspect 的完整 .eval；sample-*.json 是该日志的样本导出。文件都在对应新输出目录。现场与本次排练分开保存。</p></section>')
html='''<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>第三节实操操作卡</title><style>body{font:19px/1.8 system-ui;margin:24px;background:#f4f2eb;color:#243042}main{max-width:1060px;margin:auto}section{border-top:1px solid #ccd3cb;padding:20px 0;scroll-margin-top:16px}nav{display:flex;flex-wrap:wrap;gap:8px 22px}pre{white-space:pre-wrap;overflow-wrap:anywhere;padding:18px;background:#fffdf7;border:1px solid #c8ccc3;font:17px/1.7 ui-monospace,monospace}a{color:#155b45}button{font:inherit;padding:5px 16px}code{overflow-wrap:anywhere}</style></head><body><main><a href="../speaker.html#P3-4">← 七小节逐字稿</a><h1>第三节实操操作卡</h1><nav>'''+''.join(f'<a href="#{id}">{label}</a>'for id,label in [('prepare','录前准备'),('local','局部试验'),('run','完整运行'),('checks','检查与出口'),('feedback','反馈与缺口')])+'</nav>'+''.join(sections)+'''</main><script>for(const b of document.querySelectorAll('.copy'))b.onclick=async()=>{try{await navigator.clipboard.writeText(b.nextElementSibling.textContent);b.textContent='已复制'}catch{b.textContent='请选中下方全文复制'}};</script></body></html>'''
(D/'materials/practice.html').write_text(html)
