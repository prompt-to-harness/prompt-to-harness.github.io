"""P4关系画面：复用7.1原话/材料对应与现有纸张零件；演示内容留在原材料。"""
import json
from pathlib import Path

from visuals import text, lines, paper, speech, person, state, canvas
from kit import svg, node
STYLE='''<style>.p4-art{width:100%;height:auto;display:block}.p4-art text{font-family:var(--p-body)}.p4-art .head{font-family:var(--p-title)}.p4-art .strong{font-weight:700}.p4-art .quiet{fill:var(--p-muted)}.p4-art .dw-paper{fill:#fffdf7;stroke:#243042;stroke-width:2}.p4-art .dw-rule{stroke:#c7c2b5;fill:none}.p4-art .mono{font-family:'Course Mono',monospace}</style>'''
SKETCH_STYLE = '''<style>
.p4-art .chalk{fill:none;stroke:var(--c);stroke-width:2.0;stroke-linecap:round;stroke-linejoin:round;filter:url(#p-rough)}
.p4-art .wash{fill:var(--cl)}
</style>'''


def frame(body, label, *, handdrawn=False, height=350):
    style = STYLE + (SKETCH_STYLE if handdrawn else '')
    return style + '<div class="p4-art">' + svg(height, body, label) + '</div>'


def rule(y):return f'<path d="M20 {y} H1140" fill="none" stroke="#c7c2b5" stroke-width="1.4"/>'


def mark(x,y,w,color='#d9eadd'):
 return f'<rect x="{x}" y="{y}" width="{w}" height="38" rx="4" fill="{color}"/>'


def evaluation():
    b = text(240, 35, '常见误区', 24, 'strong quiet')
    b += text(654, 35, '更好的做法', 24, 'strong')
    for y in (50, 143, 239):
        b += rule(y)
    for y, label in ((98, '题目分布'), (194, '真实问法'), (290, '判分依据')):
        b += text(26, y, label, 31, 'head')

    b += text(240, 90, '全是简单单条件题', 25)
    b += text(240, 125, '测不到组合与能力边界', 21, 'quiet')
    b += text(654, 90, '基础回归 · 多条件组合 · 边界与拒答', 24, 'strong')
    b += text(654, 125, '含缺字段和超范围的题', 21, 'quiet')

    b += text(240, 186, '按库字段写的规整问法', 25)
    b += text(240, 222, '抹平了表达与逻辑复杂度', 21, 'quiet')
    b += text(654, 186, '保留真实口语 · 隐含条件 · 复杂逻辑', 24, 'strong')
    b += text(654, 222, '按用户真实习惯提问，不替模型简化', 21, 'quiet')

    b += text(240, 282, '让模型临场打分', 25)
    b += text(240, 318, '同一份回答可能判得不一样', 21, 'quiet')
    b += text(654, 282, '只读 SQL 核对真值 · 人定模糊口径', 24, 'strong')
    b += text(654, 318, '先用明显对错的样例试评分器', 21, 'quiet')
    return frame(
        b,
        '三个正反对照。题目分布要覆盖基础、组合与边界场景。真实问法不要按库字段写成规整问法，而要保留真实口语、隐含条件和复杂逻辑。明确判分依据，客观题用只读 SQL 核对真值，模糊口径由人定，先用明显对错的样例试评分器。',
    )


def eval_base():
    # 同一批运行留下评分和轨迹两类记录。判分另依赖固定的评分标准。
    b = sketch('M35 91 Q138 83 241 89 L265 114 L263 231 Q145 236 34 231 Z M241 89 L239 114 L265 114', 'ctx', fill=True)
    b += text(148, 144, '评测集与评分器', 30, 'head', 'middle')
    b += text(148, 178, '固定题目', 24, '', 'middle')
    b += text(148, 216, '写清评分标准', 24, '', 'middle')
    b += sketch('M279 158 Q302 154 329 158 M319 149 L330 158 L320 167')

    b += sketch('M344 89 Q443 85 541 91 L540 232 Q439 236 342 231 Z', 'tool', fill=True)
    b += text(441, 144, '批量运行', 34, 'head', 'middle')
    b += text(441, 178, '并发与控制变量', 23, '', 'middle')
    b += text(441, 216, '支持单阶段快测', 23, '', 'middle')
    b += sketch('M545 159 Q565 156 584 159 L584 85 L614 85 M602 76 L615 85 L602 94 M584 159 L585 239 L614 239 M602 230 L615 239 L602 248')

    b += sketch('M628 21 Q756 15 885 22 L883 158 Q747 163 627 156 Z', 'ink', fill=True)
    b += text(755, 59, '全链路轨迹', 31, 'head', 'middle')
    b += text(755, 92, '每步输入、工具、输出', 23, '', 'middle')
    b += sketch('M648 108 Q758 109 864 107', 'ctx')
    b += text(687, 140, '人工抽查', 23, 'strong', 'middle')
    b += sketch('M744 120 Q743 132 744 144', 'ctx')
    b += text(814, 140, 'Agent 查整批', 22, 'strong', 'middle')
    b += sketch('M628 187 Q760 182 884 187 L883 287 Q747 293 627 287 Z', 'ink', fill=True)
    b += text(755, 224, '逐题评分与汇总', 29, 'head', 'middle')
    b += text(755, 264, '总分、分类分、错题', 23, '', 'middle')

    b += sketch('M895 84 Q917 97 919 132 L946 132 M936 123 L947 132 L936 141 M895 236 Q918 226 920 191 L946 191 M936 182 L947 191 L936 200')
    b += sketch('M960 91 Q1058 86 1146 91 L1145 231 Q1055 237 960 232 Z', 'tool', fill=True)
    b += text(1052, 143, '可视化对比', 31, 'head', 'middle')
    b += text(1052, 178, '回查单题', 23, '', 'middle')
    b += text(1052, 216, '对照版本', 23, '', 'middle')

    b += sketch('M148 242 Q147 317 186 320 Q474 325 755 319 L755 297 M744 308 L755 296 L766 308', 'ctx')
    b += text(448, 352, '评分标准用于逐题核对', 23, 'quiet', 'middle')
    return frame(b, '评测集与评分器固定题目和评分标准。批量运行分别留下全链路轨迹和逐题评分，评分使用固定标准。人抽查与 Agent 批量分析都能读取轨迹，评分和轨迹都能用来回查单题和对照版本。', handdrawn=True, height=374)


def eval_tools():
    b = text(29, 32, '本地开源 · 便于定制', 23, 'strong')
    b += text(1139, 32, '托管平台 · 开箱即用', 23, 'strong', 'end')
    b += sketch('M28 53 Q341 51 579 54 T1140 53 M1128 45 L1140 53 L1129 62', 'ctx')

    # 裁取原界面相应功能区域，不展示浏览器地址栏或账户信息。
    examples = (
        (28, 'Inspect AI', '本课选用 · 逐条看样本', 'tool', 'inspect', (0, 330, 696, 388), (2240, 1240)),
        (405, 'Promptfoo', '多 Prompt 结果对照', 'agent', 'promptfoo', (249, 322, 874, 487), (1536, 934)),
        (782, 'LangSmith', '指标热力图', 'ctx', 'langsmith', (891, 102, 736, 411), (1633, 942)),
    )
    for x, title, caption, role, image_name, crop, source_size in examples:
        mid = x + 179
        b += sketch(
            f'M{mid - 7} 49 Q{mid - 2} 41 {mid + 5} 47 Q{mid + 12} 53 {mid + 5} 61 '
            f'Q{mid} 65 {mid - 7} 59 Q{mid - 11} 55 {mid - 7} 49 Z',
            role, fill=True,
        )
        b += text(mid, 100, title, 30, 'head', 'middle')
        color = '#0B6B5F' if image_name == 'inspect' else None
        b += text(mid, 130, caption, 22, 'strong' if color else 'quiet', 'middle', color)
        b += sketch(f'M{x - 2} 148 Q{mid} 143 {x + 362} 147 L{x + 360} 348 Q{mid} 346 {x - 1} 348 Z', role)
        image_width, image_height = source_size
        view = ' '.join(map(str, crop))
        b += (
            f'<svg x="{x + 2}" y="150" width="354" height="196" viewBox="{view}" overflow="hidden">'
            f'<image href="materials/tool-{image_name}-ui.png" width="{image_width}" height="{image_height}"/>'
            '</svg>'
        )
    art = frame(
        b,
        '从便于本地定制到托管平台。Inspect AI 的本课实录显示逐条样本，Promptfoo 的真实界面比较多条 Prompt，LangSmith 的真实截图展示托管平台的指标热力图。',
        handdrawn=True,
    )
    return art + '''<style>
body[data-mode=slides] #ptools .p4-primary {
    display:grid;
    grid-template-columns:repeat(3,minmax(0,1fr));
    justify-items:center;
    width:calc(100% - 2 * var(--slide-inline-padding));
    max-width:none;
    gap:0;
}
body[data-mode=slides]:not(.camera-hidden) #ptools .p4-primary { max-width:880px; }
</style>'''


def dataset_paths():
    b = sketch('M90 81 L92 28 L227 26 L257 50 L257 91 L116 93 L117 52 L227 50 L227 26', 'ctx')
    b += sketch('M98 88 L98 106 L267 109 L266 59 M139 69 Q179 67 216 68 M139 83 Q171 82 193 83', 'ctx')
    b += text(178, 146, '复用公开题集', 33, 'head', 'middle')
    b += text(178, 180, '冷启动 · 测通用能力', 23, 'quiet', 'middle')
    for y, name, purpose in ((215, 'SWE-bench', '修代码'), (250, 'BIRD-SQL', '问题转 SQL'), (285, 'BFCL', '调工具')):
        b += text(50, y, name, 21, 'mono strong')
        b += text(193, y, purpose, 23)

    b += sketch('M512 35 L626 32 L650 55 L649 104 L511 105 Z M626 32 L627 57 L650 55', 'agent', fill=True)
    b += sketch('M532 58 Q560 56 591 57 M532 80 Q551 77 566 78', 'agent')
    b += sketch('M566 88 L576 70 L645 24 L658 39 L589 86 Z M576 70 L589 86 M635 31 L648 45', 'agent')
    b += text(584, 146, '和 Agent 分步起草', 33, 'head', 'middle')
    b += text(584, 180, '业务首版 · 用实际库表', 23, 'quiet', 'middle')
    b += text(584, 219, '定覆盖面', 25, 'strong', 'middle')
    b += text(584, 259, 'Agent 起草 → 人核对', 24, '', 'middle')

    b += sketch('M916 34 Q985 29 1050 34 L1049 76 L992 78 L976 94 L976 77 L916 77 Z', 'tool', fill=True)
    b += sketch('M936 53 Q977 50 1029 52 M936 66 Q969 63 1003 65', 'tool')
    b += sketch('M1057 79 Q1060 106 1017 109 M1027 99 L1017 109 L1030 114', 'tool')
    b += text(990, 146, '从真实使用补题', 33, 'head', 'middle')
    b += text(990, 180, '试用和上线后 · 补漏测场景', 23, 'quiet', 'middle')
    b += text(990, 219, '试用问题 · 线上失败', 25, 'strong', 'middle')
    b += text(990, 259, '重现后写入题集', 24, '', 'middle')

    b += sketch('M178 295 Q242 349 437 343 M424 333 L438 343 L425 351', 'ctx')
    b += sketch('M584 275 L585 311 M575 300 L585 311 L595 300', 'ctx')
    b += sketch('M990 277 Q923 348 730 343 M744 333 L729 343 L744 351', 'ctx')
    b += text(584, 354, '汇入评测集', 35, 'head', 'middle')
    return frame(
        b,
        '三类题目来源可以合用。冷启动可以复用公开题集测代码修复、问题转 SQL 或工具调用。业务题先定覆盖面，再由 Agent 结合实际库表起草、人核对。上线后可以重现真实问题或失败，再补入题集。',
        handdrawn=True,
        height=374,
    )


def eval_build():
    b = ''
    for x, title, file_name in (
        (198, 'Agent 起草 · 人工审核', 'evals/source.json'),
        (584, '计算标准答案', 'make_evals.py'),
        (970, '正式评测集 · 34 题', 'evals/queries.json'),
    ):
        b += sketch(f'M{x-151} 122 Q{x} 118 {x+151} 122 L{x+150} 218 Q{x} 222 {x-151} 218 Z')
        b += text(x, 160, title, 28, 'head', 'middle')
        b += text(x, 195, file_name, 23, 'mono quiet', 'middle')
    b += sketch('M363 171 Q385 167 420 171 M409 162 L421 171 L409 180')
    b += sketch('M749 171 Q771 167 806 171 M795 162 L807 171 L795 180')
    b += text(584, 72, '固定数据快照', 23, 'quiet', 'middle')
    b += sketch('M584 87 L584 110 M575 102 L584 111 L593 102', 'ctx')
    b += sketch('M970 232 C968 275 938 282 898 282 L275 282 C223 282 197 267 198 232 M188 243 L198 231 L207 243', 'ctx')
    b += text(584, 320, '试跑有口径争议，先由人确认', 25, 'quiet', 'middle')
    b += text(211, 256, '回写重算', 21, 'quiet')
    return frame(
        b,
        'Agent 起草源题和只读 SQL，人审核问法、答案依据和口径。make_evals.py 用固定数据快照生成不带 SQL 的 34 题评测集。批量试跑回报错题，人核对后回写源文件，再用同一脚本生成评测集。',
        handdrawn=True,
    )


def eval_scoring():
    queries_file = Path(__file__).resolve().parents[3] / 'materials/dataset/evals/queries.json'
    queries = json.loads(queries_file.read_text(encoding='utf-8'))['queries']
    unitree = next(query for query in queries if query['id'] == 'D35')
    accepted = ' / '.join(map(str, unitree['accept']))
    rejected = ' / '.join(map(str, unitree['reject']))
    groups = (
        ('基础查询与统计', 'D01', 'ranked', '前两组共 31 道客观题', (
            'ranked 7 题 · 名单与顺序',
            'set 12 题 · 集合成员',
            'value 12 题 · 数值命中',
        )),
        ('语义理解与容错', 'D35', 'value', '同样由代码评分，提前写清口径', (
            '原问把“宇树”写成“宇数”',
            f'accept  {accepted}',
            f'reject  {rejected}',
        )),
        ('边界与拒答', 'D33', 'partial', '共 3 道题 · 代码与人工分工', (
            '超范围 · 代码查拒答状态',
            '部分能答 · 代码核排名，人核缺项',
            '主观推荐 · 人核推荐依据',
        )),
    )
    overview = 'materials/evaluation.html#overview'

    body = ''
    for step, (_, case, kind, _, _) in enumerate(groups):
        b = ''
        y = 8
        for index, (category, _, _, scope, rules) in enumerate(groups):
            active = index == step
            if active:
                b += sketch(
                    f'M20 {y+3} Q225 {y-2} 448 {y+3} L448 {y+207} Q230 {y+213} 20 {y+209} Z',
                    'tool',
                    fill=True,
                )
                b += text(43, y + 43, category, 32, 'head')
                b += text(43, y + 76, scope, 24, 'strong quiet')
                b += connector(f'M42 {y+89} Q207 {y+91} 425 {y+89}', '#8eb5ac')
                b += lines(43, y + 120, rules, 25, gap=38)
                y += 222
            else:
                b += text(43, y + 38, category, 25, 'quiet')
                b += sketch(f'M20 {y+54} Q235 {y+52} 446 {y+54}', 'ctx')
                y += 68

        # The embedded source keeps the actual JSON and its native excerpt highlight.
        caption = f'queries.json · {case} · {kind}'
        b += sketch('M474 10 Q775 6 1152 10 L1151 360 Q812 364 474 360 Z', 'ctx', fill=True)
        b += text(492, 32, caption, 21, 'mono strong')
        b += text(1134, 32, '打开完整题集 ↗', 21, 'strong', 'end')
        b += (
            '<foreignObject x="476" y="43" width="674" height="315">'
            '<div xmlns="http://www.w3.org/1999/xhtml" style="position:relative;width:100%;height:100%;overflow:hidden;">'
            f'<iframe src="materials/evaluation.html?embed=1#{case}-raw" title="{caption}" '
            'style="width:100%;height:100%;border:0;display:block;background:#fffdf9;"></iframe>'
            '</div></foreignObject>'
            f'<a href="{overview}" target="_blank" rel="noopener" data-no-image-preview="true" aria-label="打开完整评测集">'
            '<rect x="474" y="8" width="678" height="35" fill="transparent" style="cursor:pointer"/></a>'
        )
        body += state(step, b, step)

    label = '展开三类题目的评分规则，同屏查看并高亮评测集中的真实原文 D01、D35 和 D33。'
    style = STYLE + SKETCH_STYLE + '<style>body[data-mode=scroll] .p4-art.p4-eval-scoring{min-width:0}</style>'
    return style + '<div class="p4-art p4-eval-scoring">' + canvas(body, label, height=368) + '</div>'


def measurement():
 # Batch view of Anthropic's input/system/output/grading relationship.
 # No fabricated scores: the figure states what the comparison can establish.
 b=paper(22,43,300,222,'评测集',text(22,108,'代表性的用户问题',25,'strong')+text(22,184,'事先写好的完成标准',23,'strong'),'ctx',True)
 b+='<rect x="428" y="76" width="250" height="102" rx="18" fill="#e5eee7" stroke="#587563" stroke-width="2"/>'
 b+=text(553,119,'检索助手',29,'head','middle')+text(553,153,'当前版本',22,'quiet','middle')
 b+=paper(834,43,310,222,'评分：逐题对照',text(24,108,'实际回答',25,'strong')+text(24,184,'完成标准',25,'strong'),'ctx')
 b+='<path d="M1074 134 H1094 V235 H1074" stroke="#799588" stroke-width="2" fill="none"/>'
 def arrow(d):return f'<path d="{d}" fill="none" stroke="#637e70" stroke-width="2.3" marker-end="url(#measure-arrow)"/>'
 b+='<defs><marker id="measure-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8" fill="none" stroke="#637e70" stroke-width="1.4"/></marker></defs>'
 b+=arrow('M322 145 H370 V127 H415')+arrow('M678 127 H743 V145 H821')
 b+=arrow('M322 221 H821')
 b+=text(553,209,'标准用于判分',20,'quiet','middle')
 b+=text(584,308,'哪些要求已经完成？哪些场景还有不足？',29,'strong','middle')
 b+=text(584,345,'能看清多少，取决于评测集覆盖了什么',23,'quiet','middle')
 return frame(b,'评测集中的代表性问题交给当前AI产品，实际回答与事先写好的完成标准逐题对照；完成标准不提供给被测产品。对照结果说明哪些要求完成、哪些场景有不足，结论范围取决于题集覆盖。图中不展示或假设任何运行成绩。')


def basics():
 # Adapt Anthropic's suite/task containment, not the evaluation execution flow.
 # Unheaded solid lines mean coverage; dashed lines magnify one member of the set.
 # Document count is schematic, not a recommended quota per requirement.
 b=text(22,28,'整套题：覆盖需求与边界',28,'head')
 b+=text(660,28,'每道题：有依据、可检查',28,'head')
 b+=text(30,75,'产品要求',24,'strong')+text(272,75,'评测集',24,'strong')
 b+='<rect x="249" y="88" width="218" height="220" rx="12" fill="#e9eee5" stroke="#b0bcae" stroke-width="1.8"/>'
 colors=['#739b86','#7997b0','#b69a65','#ad8b99']
 for i,label in enumerate(['主要能力','组合条件','表达变化','能力边界']):
  y=104+i*49; col=colors[i]
  b+=f'<rect x="22" y="{y+1}" width="135" height="37" rx="18" fill="{col}" fill-opacity=".12"/>'
  b+=text(89,y+27,label,23,'strong','middle')
  # One demand may correspond to several cases; no directional workflow arrow.
  b+=f'<path d="M157 {y+19} H206 M206 {y+19} L279 {y+13} M206 {y+19} L382 {y+31}" fill="none" stroke="{col}" stroke-width="1.7"/>'
  for x in [279,382]:
   b+=f'<path d="M{x} {y} H{x+31} L{x+42} {y+11} V{y+38} H{x}Z" fill="#fffdf7" stroke="{col}" stroke-width="1.7"/>'
   b+=f'<path d="M{x+31} {y} V{y+11} H{x+42} M{x+9} {y+18} H{x+31} M{x+9} {y+26} H{x+24}" stroke="{col}" stroke-width="1.5" fill="none"/>'
 # A highlighted member, connected to its enlarged contents (not a next step).
 b+='<rect x="377" y="148" width="52" height="48" rx="5" fill="none" stroke="#315d4c" stroke-width="2.8"/>'
 b+='<path d="M429 148 L662 63 M429 196 L662 300" stroke="#899b91" stroke-width="1.7" stroke-dasharray="6 6" fill="none"/>'
 b+=text(547,180,'展开一题',21,'quiet','middle')
 body='<rect x="23" y="76" width="436" height="45" rx="8" fill="#e6eee8"/>'
 body+=text(241,107,'输入：真实的用户问题',24,'strong','middle')
 body+=text(35,160,'完成标准',26,'strong')+text(300,160,'检查方法',26,'strong')
 body+=text(35,199,'怎样才算完成',22,'quiet')+text(300,199,'用什么核对',22,'quiet')
 body+='<path d="M155 157 H281" fill="none" stroke="#8a9e92" stroke-width="2"/>'
 body+=text(218,185,'对应',20,'quiet','middle')
 b+=paper(662,63,483,237,'一道评测题',body,'ctx')
 b+=text(22,343,'看覆盖，不只看题数',24,'strong')+text(447,343,'题目示意',18,'quiet','end')
 b+=text(662,343,'标准来自可信数据或明确的产品要求',24,'strong')
 return frame(b,'整套评测集由多道题组成，与主要能力、组合条件、表达变化和能力边界对应，检查覆盖而不只计数。虚线展开其中一道题：真实用户输入配有完成标准和对应的检查方法；完成标准来自可信数据或明确产品要求。实线表示覆盖，虚线表示局部展开，均不是操作步骤。题目图标数量仅作示意。')


def connector(d, color='#81968a'):
 return f'<path d="{d}" stroke="{color}" stroke-width="2" fill="none"/>'


def sketch(d, role='ink', *, fill=False):
    classes = 'chalk wash' if fill else 'chalk'
    return f'<path class="{classes}" data-role="{role}" d="{d}"/>'


def records():
 b=paper(20,35,335,255,'整批报告',lines(22,105,['哪些题，运行了几次','完成了多少','通过、答错、未完成'],24,gap=48),'ctx',True)
 b+=paper(407,35,335,255,'单题结果',lines(22,105,['用户输入与完成标准','实际回答与评分','对照后写清偏差'],24,gap=48),'ctx')
 b+=paper(794,35,335,255,'同次运行过程',lines(22,105,['各步骤输入 → 输出','检查、报错与最终状态','据此追查偏差'],24,gap=48),'tool')
 b+=text(580,337,'题号 + 版本 + 运行标识：三层记录对应同一次回答',25,'strong','middle')
 return frame(b,'读报告先核对题数、完成范围与分母；单题对照预期和实际写清偏差；同次日志提供查因证据。未完成不等于答错，观察偏差不等于查明原因，三层记录按题号和运行标识关联。')


def analysis():
    nodes = ((150, '两题冒烟'), (433, '整批跑基线'), (735, '归类失败'), (1018, '追单题轨迹'))
    body = sketch('M275 115 H307 M298 107 L308 115 L298 123 M558 115 H608 M599 107 L609 115 L599 123 M860 115 H892 M883 107 L893 115 L883 123')

    def fields(entries, y):
        return ''.join(
            text(x, y, title, 29, 'strong', 'middle')
            + text(x, y + 40, detail, 23, 'quiet', 'middle')
            for x, title, detail in entries
        )

    def commands(action):
        return (text(305, 224, f'uv run lerobot_eval.py {action}', 26, 'eval-command', 'middle')
                + text(584, 224, '→', 28, 'quiet', 'middle')
                + text(865, 224, 'uv run lerobot_eval.py view', 26, 'eval-command', 'middle'))

    smoke = commands('smoke')
    smoke += connector('M304 252 V318 M584 252 V318 M864 252 V318', '#c7c2b5')
    smoke += fields((
        (164, '请求链路', '模型与数据快照'),
        (444, '评分结果', '评分规则与理由'),
        (724, '运行轨迹', '输入、调用和输出'),
        (1004, '运行成本', '耗时与调用量'),
    ), 270)

    baseline = commands('baseline') + fields((
        (180, '固定运行条件', '代码、模型、评分'),
        (584, '学员版 34 题', '每题一次 · 并发上限 2'),
        (988, '保留运行记录', '整批报告 · 逐次轨迹'),
    ), 270)
    baseline += connector('M321 260 H445 M435 252 L446 260 L435 268 M720 260 H844 M834 252 L845 260 L834 268', '#68737f')

    classify = fields((
        (154, '只读报告和日志', 'Codex'),
        (444, '按现象归类', '报错、答错、口径争议'),
        (734, '核对两种计数', '失败次数 · 受影响题数'),
        (1024, '选首查题', '高稳定 · 低成本'),
    ), 249)
    classify += connector('M268 237 H345 M335 229 L346 237 L335 245 M545 237 H623 M613 229 L624 237 L613 245 M846 237 H948 M938 229 L949 237 L938 245', '#68737f')

    trace = fields((
        (180, '比对多次记录', '确认稳定漏项，排除偶发'),
        (584, '找同次轨迹的首处偏差', '理解 → 范围过滤 → 召回 → 判断输入'),
        (988, '补做离线对照', '剥离模块坐实根因'),
    ), 249)
    trace += connector('M311 237 H421 M411 229 L422 237 L411 245 M746 237 H855 M845 229 L856 237 L845 245', '#68737f')

    for step, detail in enumerate((smoke, baseline, classify, trace)):
        active = nodes[step][0]
        layer = ''
        for index, (x, title) in enumerate(nodes):
            current = index == step
            layer += sketch(
                f'M{x-116} 87 Q{x} 83 {x+116} 87 L{x+116} 144 Q{x} 148 {x-116} 144 Z',
                'tool' if current else 'ctx',
                fill=current,
            )
            layer += text(x, 125, title, 29, 'head', 'middle')
        if step in (0, 1):
            layer += text(584, 173, '--model none 表示 Inspect 不直接调用模型。检索助手仍会调用模型，产生费用', 23, 'strong', 'middle')
        else:
            layer += sketch(f'M{active} 146 L{active} 183', 'tool')
        layer += '<rect x="34" y="183" width="1100" height="151" rx="9" fill="#faf8f1" stroke="#d4cfc3" stroke-width="1.5"/>'
        body += state(step, layer + detail, step)

    label = '先用两题检查原始日志里的请求、评分、轨迹和运行成本，再固定条件跑整批基线，保留整批报告和逐次轨迹。用另一批评测实录演示排查，先只读归类并核对失败次数和受影响题数，再回到 D14 的原始评分和同次轨迹，日志缺少细节时补做离线对照。'
    body = f'<g transform="translate(0 -50)">{body}</g>'
    command_style = '<style>.p4-art text.eval-command{font-family:monospace;fill:#235b46;user-select:all;cursor:text}</style>'
    return STYLE + SKETCH_STYLE + command_style + '<div class="p4-art">' + canvas(body, label, height=305, cls='p4-art') + '</div>'


def diagnosis():
 # Clean 4-stage pipeline highlighting the first failing stage + bottom offline check strip.
 nodes=[
  ('① 理解','拆出查询条件 ✓','#e5eee7','#587563','#315d4c'),
  ('② 范围过滤','漏掉的都在内 ✓','#e5eee7','#587563','#315d4c'),
  ('③ 任务召回','第一处出错 ✗','#f9e7e4','#b45344','#9b2c2c'),
  ('④ 模型判断','没有收到原文','#f1efe8','#a7a295','#6b7280'),
 ]
 b=''
 for i,(title,sub,bg,bd,tc) in enumerate(nodes):
  x=20+i*290
  sw='2.6' if i==2 else '1.8'
  b+=f'<rect x="{x}" y="38" width="250" height="148" rx="14" fill="{bg}" stroke="{bd}" stroke-width="{sw}"/>'
  b+=text(x+125,94,title,25,'head','middle')
  b+=text(x+125,142,sub,20,'strong' if i==2 else 'quiet','middle',tc)
  if i<3:
   ax=x+250
   b+=f'<path d="M{ax+6} 112 H{ax+34} M{ax+26} 104 L{ax+34} 112 L{ax+26} 120" stroke="#81968a" stroke-width="2.2" fill="none"/>'
 b+='<rect x="20" y="226" width="1120" height="72" rx="12" fill="#f6efe1" stroke="#a88850" stroke-width="1.6"/>'
 b+=text(580,269,'日志看不全时：写几行离线对照脚本实锤，不重跑大模型',22,'strong','middle')
 return frame(b,'顺着真实运行链路逐段排除，锁定任务召回为第一处出错节点；日志未展开处用离线对照脚本实锤')


def solution():
    b = sketch('M40 213 Q159 216 284 212 L285 169 Q408 165 558 167 L558 123 Q694 120 827 122 L830 81 Q962 76 1104 81 M1089 69 L1105 81 L1089 93')
    b += text(158, 189, '改 Prompt 和示例', 30, 'head', 'middle')
    b += sketch('M337 127 C340 105 483 101 512 120 C545 142 502 159 432 159 C375 162 329 151 337 127 Z', 'tool', fill=True)
    b += text(427, 144, '代码防呆', 35, 'head', 'middle')
    b += text(695, 101, '改流程与架构', 32, 'head', 'middle')
    b += text(964, 58, '换模型', 32, 'head', 'middle')
    b += text(42, 246, '成本低', 23, 'quiet')
    b += text(1112, 57, '成本高', 23, 'quiet', 'end')

    b += sketch('M425 181 Q419 226 384 246 M385 233 L383 247 L399 244', 'tool')
    b += text(43, 279, '何时改用代码', 25, 'head')
    b += text(43, 319, '规则明确，反复提示仍被违反', 26)
    b += sketch('M410 308 Q435 305 461 309 M450 299 L463 309 L450 319')
    b += text(480, 319, '用代码约束', 26, 'strong')
    b += sketch('M704 253 Q701 287 704 326', 'ctx')
    b += text(737, 279, 'Agent 给不出好方案', 25, 'head')
    b += text(737, 319, '由人从架构上定方向', 27, 'strong')
    return frame(b, '按成本从低到高考虑 Prompt、代码、流程与架构、模型。反复调整 Prompt 仍违反确定规则时用代码约束；Agent 给不出好方案时由人从架构上定方向。', handdrawn=True)


def focus_labels(labels, step):
    body = ''
    for index, (x, label) in enumerate(labels):
        active = index == step
        if active:
            body += f'<rect x="{x-113}" y="14" width="226" height="44" rx="6" fill="#fff1bf"/>'
        body += text(x, 44, label, 24, 'strong' if active else 'quiet', 'middle')
    return body


def implement():
    labels = ((167, '改代码'), (425, '改 Prompt'))
    # 两类改动是两种选法，各用同一位置讲方法和实测证据。
    proof = '<rect x="765" y="95" width="349" height="222" rx="9" fill="#f2ede1"/>'
    proof += connector('M793 185 H1086', '#c7bda8')

    code = focus_labels(labels, 0)
    code += text(54, 147, 'TDD', 56, 'head')
    for x, label in ((158, '先让新测试失败'), (413, '做最小修改'), (626, '跑新旧单测')):
        code += text(x, 225, label, 30, 'strong', 'middle')
    code += connector('M276 214 H323 M313 206 L324 214 L313 222 M500 214 H535 M525 206 L536 214 L525 222', '#68737f')
    code += proof
    code += text(793, 132, '离线复现测试', 29, 'strong')
    code += text(793, 170, 'fail_to_pass 最小闭环', 22, 'quiet')
    code += text(851, 242, 'FAIL', 38, 'mono strong', 'middle', '#ac3615')
    code += connector('M913 226 H965 M955 218 L966 226 L955 234', '#68737f')
    code += text(1028, 242, 'PASS', 38, 'mono strong', 'middle', '#166534')
    code += text(851, 283, '改前必失败', 22, 'quiet', 'middle')
    code += text(1028, 283, '改后全通过', 22, 'quiet', 'middle')

    prompt = focus_labels(labels, 1)
    prompt += text(54, 147, '单阶段快测', 56, 'head')
    prompt += text(170, 225, '挑几道代表题', 30, 'strong', 'middle')
    prompt += connector('M309 214 H435 M425 206 L436 214 L425 222', '#68737f')
    prompt += text(568, 225, '只跑改动阶段', 30, 'strong', 'middle')
    prompt += proof
    prompt += text(793, 132, '理解阶段', 29, 'strong')
    prompt += text(793, 170, '另一次快测', 22, 'quiet')
    prompt += text(851, 242, '5 题', 42, 'strong', 'middle', '#166534')
    prompt += connector('M939 209 V288', '#c7bda8')
    prompt += text(1028, 242, '19 秒', 38, 'strong', 'middle')
    prompt += text(851, 283, '全部通过', 22, 'quiet', 'middle')
    prompt += text(1028, 283, '耗时', 22, 'quiet', 'middle')

    guard = connector('M54 277 H708', '#c7c2b5')
    guard += text(54, 312, '限定改动范围 · 保留原始数据和评分器', 23, 'quiet')
    body = guard + state(0, code, 0) + state(1, prompt, 1)
    label = '改代码走 TDD，先写改前会失败的测试，再做最小修改，运行新旧单测。D14 原来漏掉的五份数据集从命中零份变成五份。改 Prompt 只用代表题测改动阶段。另一次理解阶段快测五题全过，耗时 19 秒。两类局部验证都限定改动范围，保留原始数据和评分器。'
    # 让演示缩放时已有的 .p4-art > svg 重绘逻辑覆盖分步画布。
    return STYLE + '<div class="p4-art">' + canvas(body, label, height=350, cls='p4-art') + '</div>'


def version_pair(y, *, run_count=False):
    height = 82 if run_count else 62
    body = ''
    for x, label in ((268, '修改前的版本'), (900, '候选版')):
        body += f'<rect x="{x-158}" y="{y}" width="316" height="{height}" rx="7" fill="#faf8f1" stroke="#8e969b" stroke-width="1.7"/>'
        body += text(x, y + 39, label, 31, 'head', 'middle')
        if run_count:
            body += text(x, y + 68, '固定版本 · 同条件多遍', 22, 'quiet', 'middle')
    return body


def comparison():
    # 沿用 7.1 kit.py 的语义圆角节点与细手绘描边：TDD 最小修改 → 单模块快测 → 全量复测 → 保留 / Git 撤回
    b = node('tool', 20, 88, 234, 144, 'TDD 最小修改', '红绿单测 · 守住旧能力')
    b += '<path class="ln" d="M262 160 H292" marker-end="url(#x-ar)"/>'
    b += node('agent', 300, 88, 234, 144, '单模块快测', 'Inspect 代表题先验')
    b += '<path class="ln" d="M542 160 H572" marker-end="url(#x-ar)"/>'
    b += node('ctx', 580, 88, 250, 144, '全量同条件复测', '整体 · 目标题 · 新错误')
    b += '<path class="ln" d="M838 160 H864 V98 H892" marker-end="url(#x-ar)"/>'
    b += '<path class="ln" d="M864 160 V222 H892" marker-end="url(#x-ar)"/>'
    b += node('ok', 900, 52, 248, 92, '保留候选版', '效果好 · 无严重回归')
    b += (
        '<g data-role="gate">'
        '<rect class="n" x="900" y="176" width="248" height="92" rx="12"/>'
        '<text class="t" x="1024" y="210" text-anchor="middle" dominant-baseline="central">'
        '<tspan style="font-family:var(--p-body);font-weight:700">Git</tspan> 撤回</text>'
        '<text class="s" x="1024" y="240" text-anchor="middle" dominant-baseline="central" style="fill:var(--ct)">效果差或改坏其他题</text>'
        '</g>'
    )
    return frame(
        b,
        '从局部验证到全量复测与版本去留：先明确改动范围按 TDD 跑通红绿单测，再用 Inspect 做单模块快测，随后放回全量同条件复测，按整体分数、目标题和新错误拿数据拍板，效果好就保留候选版，效果不好直接用 Git 撤回。',
        height=320,
    )


def summary():
    b = ''
    cards = (
        (
            24, 348, 'tool', '01', 'Git 管住版本',
            '每次改动留干净检查点',
            '评测数据绑定代码版本',
            '效果回退立刻撤回，不留脏状态',
        ),
        (
            410, 348, 'ctx', '02', '评测把控去留',
            '查日志、改代码交给 Codex',
            '改前单测，改后同条件复测',
            '拿数据拍板留或撤，锁死题集',
        ),
        (
            796, 348, 'ok', '03', '按复杂度分工',
            '简单局部修复：配单测直接放手',
            '复杂逻辑架构：人调研一起定',
            '对照：D14 切词 vs 叠毛巾重定流程',
        ),
    )
    for x, w, role, num, heading, line1, line2, note in cards:
        cx = x + w / 2
        b += sketch(
            f'M{x} 30 Q{cx} 24 {x+w} 30 L{x+w} 266 Q{cx} 272 {x} 266 Z',
            role,
            fill=True,
        )
        b += text(cx, 62, num, 20, 'quiet', 'middle')
        b += text(cx, 102, heading, 31, 'head', 'middle')
        b += sketch(f'M{x+26} 124 Q{cx} 121 {x+w-26} 124', role)
        b += text(cx, 162, line1, 21, 'strong', 'middle')
        b += text(cx, 200, line2, 21, '', 'middle')
        b += text(cx, 238, note, 18, 'quiet', 'middle')

    b += sketch('M210 318 Q584 313 956 318 M942 308 L958 318 L942 328', 'tool')
    b += text(584, 304, '守住三条，跑通协作迭代闭环  →  下一节 7.4：看透 Harness 设计原则', 22, 'head', 'middle')
    return frame(
        b,
        '和 Coding Agent 协作迭代的三条原则：一、用 Git 管住版本，每次改动留检查点、评测绑定版本、回退有据；二、重执行交给 Codex，但用单测与同条件复测把控去留；三、按复杂度分工，边界清楚的局部修复放手交给 Codex，复杂逻辑与架构由人调研并和 Codex 一起定方案。',
        handdrawn=True,
        height=350,
    )


VISUALS={'eval_base':eval_base,'eval_tools':eval_tools,'dataset_paths':dataset_paths,'eval_build':eval_build,'eval_scoring':eval_scoring,'measure':measurement,'basics':basics,'eval':evaluation,'records':records,'analysis':analysis,'diagnosis':diagnosis,'solution':solution,'implement':implement,'compare':comparison,'summary':summary}
