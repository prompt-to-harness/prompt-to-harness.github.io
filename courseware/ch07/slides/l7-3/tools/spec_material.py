"""同一份课堂 SPEC 的累积展示；依据已确认讲述整理，不冒充历史文件。"""
import re
from html import escape
from pathlib import Path

OUT = Path(__file__).resolve().parents[1] / 'materials'
# 每次只增加当前推导出的约定；G1 和 SO 保留为设计依据，不充当最终产品规则。
SECTIONS = [
    ('requirements', '产品需求', [
        '为需要挑选 LeRobot 数据集的机器人学习开发者提供自然语言检索。以课程数据库快照为范围，回答以真实记录为依据，并保留来源链接。',
        '理解中文、英文、俗称和可辨认的错字；保留用户的全部条件，在页面显示理解结果。按问题给名单、数量或排序，不擅自放宽条件。',
        '数据可用信息包括机器人型号、帧率、摄像头、下载量、任务原文、格式和许可证等。没有的信息明确说明；数据字段以课程数据 README 为准。',
        '名单可核对型号、帧率、摄像头、格式与许可证，链接回数据集来源；统计数据集数量时给出其占快照的比例。已知属性一致不保证训练效果。',
        '回答完整回应条件并说明依据；只查到部分信息时回答可支持的部分，缺少的信息逐项说明。执行未完成和查无结果分别说明。',
        '首版不做数据集内容概括；超出检索范围说明原因。问“最好”时说明缺少质量评价依据，可按下载量等客观标准列结果，并写清排序标准。'
    ]),
    ('g1', '设计起点：明确型号词的查询', [
        '例子：我要找宇树 G1 的数据。先从原话提取 G1，用 SQL 查询机器人型号字段，再依据查询记录组织名单与来源。',
        '交接：提取关键词 → 关键词；查询 → 真实记录；回答 → 数据集名单与来源。这是从简单请求得到的局部链路，继续对照完整需求补充。'
    ]),
    ('values', '查询前提供真实写法', [
        '同一请求：找 so_follower 系列、带手腕摄像头、30 fps 的数据。固定摄像头与帧率条件，比较型号条件的来源。',
        '2026-11-03 局部记录：原词 SQL 查到 5 份；模型自行补词仍查到 5 份；提供库内 74 种真实写法后，选中 3 种，查到 9 份，仍有遗漏。',
        '设计决定：代码提供库内真实写法，模型结合用户要求判断，再供查询使用。增加检查反馈是否有帮助，留待实际运行检验。'
    ]),
    ('work', '从任务拆出的必要工作', [
        '理解要求：用户要名单、数量还是排序，需要保留哪些条件。',
        '准备查询依据：字段条件需要库内真实取值；任务条件需要任务原文及其含义判断。',
        '查询和计算：按条件与依据筛选记录，按需计数、排序。',
        '组织回答：把真实结果和来源交给用户，保留缺失信息与未完成情况。'
    ]),
    ('evidence', '模型与代码分工、输入和输出', [
        '模型理解要求、判断含义、生成只读查询和组织回答；代码读取真实记录、校验并执行查询、计数和排序。',
        '任务判断展开为：代码检索原文 → 模型按要求判断 → 代码记录判断与原文、数据集的对应关系。模型输入包括任务要求、原文和编号；输出保留编号、判断及理由。',
        '局部核对使用 2026-10-27 T1b 的 prepare_judge 记录：t523（Fold the towel in half.）判 yes；t865（Place the pot on the green folded towel）判 no。该次输入已经写明任务口径，两个例子只用于检查交接与判断做法。',
        '检索是否遗漏、模型是否判断准确，继续通过运行检查。已有可用试验代码继续沿用，设计与实现推进时同步更新本文。'
    ]),
    ('connections', '按依赖和条件连接', [
        '主线：理解要求 → 准备证据 → 查询 → 回答。查询需要条件和证据，回答需要真实结果。',
        '准备证据按需选择：数值筛选可直接使用字段；涉及型号、摄像头含义时判断真实写法；涉及任务时检索并判断原文。问题包含两类条件时，两类证据都要准备。',
        '可独立判断的原文可以分批后汇总。实际是否并行、如何分批，依据运行情况决定，不由本设计图宣称已经并发执行。'
    ]),
    ('checks', '检查、反馈与出口', [
        '在查询和回答之间增加检查。模型对照用户原话、理解出的条件、证据、查询结果；代码提供执行是否完成的状态。检查漏条件、统计对象及结果是否支持回答。',
        '理解有误：带具体意见回到理解，最多重做一次。SQL 报错：在查询内部带报错有限次重写，局部上限设为一次；不得无限重试。重做后仍未解决的问题保留到回答中说明。',
        '明显超范围：理解后说明范围并结束。执行未完成：传递已有可靠结果与未完成原因。部分可答：回答有依据的部分，说明缺少什么。没有结果：列明实际使用的条件。',
        '初步职责为理解、准备证据、查询、检查、回答。分工、输入输出、连接与边界已记录；检查和重做的收益需要评测。具体接口字段和资源预算随实现明确，不由这份课堂设计稿声称已经验证。'
    ]),
]

def build():
    md = '# 检索助手 SPEC\n\n需求与流程设计。按本节推导整理的课堂设计稿，不是某次历史实现的文件快照。\n\n'
    body = ''
    for key, title, paragraphs in SECTIONS:
        md += '## ' + title + '\n\n' + '\n\n'.join(paragraphs) + '\n\n'
        body += f'<section id="{key}"><h2>{escape(title)}</h2>' + ''.join('<p>'+escape(p)+'</p>' for p in paragraphs) + '</section>'
    (OUT / 'SPEC.md').write_text(md.rstrip()+'\n')
    options = ''.join(f'<option value="{key}">{n+1}. {escape(title)}</option>' for n,(key,title,_) in enumerate(SECTIONS))
    html = '''<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>检索助手 · SPEC</title><style>
body{font:20px/1.8 system-ui;color:#243042;background:#f4f2eb;margin:0}header,main{max-width:960px;margin:auto;padding:20px 32px}nav{position:sticky;top:0;background:#f4f2ebf5;padding:12px 24px;border-bottom:1px solid #cbc7bc;display:flex;flex-wrap:wrap;gap:16px;align-items:center;z-index:2}select,button{font:inherit;max-width:100%;padding:6px}nav a{margin-left:auto}main{padding-bottom:60vh}h1{margin-bottom:0}h2{font-size:25px}section{padding:12px 24px;border-left:4px solid transparent;scroll-margin-top:100px}section.current{background:#fffdf7;border-color:#9c8b66}a{color:#195a46}small,details{font-size:16px}p{overflow-wrap:anywhere}section[hidden]{display:none}@media(max-width:600px){header,main{padding:16px}section{padding:12px}nav{position:static}}
</style></head><body><header><h1>检索助手 · SPEC</h1><p>产品需求与 workflow 设计</p><details><summary>文档来源</summary><p>按本节推导整理的课堂设计稿，不是历史实现文件快照。各阶段累积展示同一份文档；真实试验记录另有来源。完整工程规格随实现细化。</p><a href="SPEC.md">下载完整文档（Markdown）</a></details></header><nav><strong>SPEC</strong><label for="stage">文档进度：</label><select id="stage">''' + options + '''</select><a id="back" href="../index.html?mode=slides#p01">返回当前 PPT →</a></nav><main>''' + body + '''</main><script>
const sections=[...document.querySelectorAll('section')],select=document.querySelector('#stage');
function render(){let i=sections.findIndex(s=>'#'+s.id===location.hash);if(i<0)i=0;const q=new URLSearchParams(location.search);const through=Math.max(i,sections.findIndex(s=>s.id===q.get('through')));select.value=sections[through].id;sections.forEach((s,n)=>{s.hidden=n>through;s.classList.toggle('current',n===i)});const dest=q.get('back')||'p01';const allowed=['p01','pconditions','pwork','pinterfaces'];document.querySelector('#back').href='../index.html?mode=slides&step='+Number(q.get('step')||0)+'#'+(allowed.includes(dest)?dest:'p01');requestAnimationFrame(()=>sections[i].scrollIntoView({block:'start'}));}
select.onchange=()=>{const url=new URL(location.href);url.searchParams.set('through',select.value);url.hash=select.value;history.replaceState(null,'',url);render();};addEventListener('hashchange',render);render();
</script></body></html>'''
    (OUT / 'spec.html').write_text(html)
    # 本地服务会下载 .md；录制时用源文档的 HTML 摘录，而不是直链 README。
    root = OUT.parents[4]
    source = (root / 'courseware/ch07/materials/dataset/README.md').read_text()
    names = ['机器人','帧率','摄像头','下载量','任务描述']
    rows = {cells[0]:cells for line in source.splitlines() if line.startswith('| ')
            if len(cells := [c.strip() for c in line.strip('|').split('|')]) == 4 and cells[0] in names}
    assert len(rows)==5
    def inline(value):
        return re.sub(r'\*\*(.+?)\*\*',r'<strong>\1</strong>',re.sub(r'`([^`]+)`',r'<code>\1</code>',escape(value)))
    table=''.join('<tr id="'+anchor+'">'+''.join('<td>'+inline(c)+'</td>' for c in rows[name])+'</tr>' for name,anchor in zip(names,['robot','fps','cameras','downloads','tasks']))
    (OUT / 'data-overview.html').write_text('''<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>检索库里的信息</title><style>body{font:20px/1.7 system-ui;margin:32px;color:#243042;background:#f4f2eb}main{max-width:1180px;margin:auto}table{border-collapse:collapse;width:100%}td,th{padding:16px;border-bottom:1px solid #ccc;text-align:left;vertical-align:top}td:nth-child(1){white-space:nowrap;font-weight:700}td:nth-child(2){min-width:125px;white-space:nowrap}code{font-size:17px}tr{scroll-margin-top:65px}nav{position:sticky;top:0;background:#f4f2eb;padding:10px 0;z-index:1}nav a{margin-right:20px}a{color:#195a46}td{overflow-wrap:anywhere}@media(max-width:700px){body{margin:16px}table,tbody,tr,td,th{display:block}thead{display:none}td{padding:8px}tr{border-bottom:2px solid #aaa}}</style></head><body><main><nav><a href="../index.html?mode=slides&step=0#pwork">← 回到产品任务</a><a href="#robot">型号与数值字段</a><a href="#downloads">下载量与任务原文</a></nav><h1>检索库里的信息</h1><p>来自课程数据 README 的字段清单；下载量固定在快照日期</p><table><thead><tr><th>信息</th><th>字段</th><th>含义和单位</th><th>要注意的</th></tr></thead><tbody>'''+table+'</tbody></table></main></body></html>')

if __name__ == '__main__':
    build()
