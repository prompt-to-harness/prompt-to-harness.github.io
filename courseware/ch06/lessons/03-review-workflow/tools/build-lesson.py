#!/usr/bin/env python3
"""6.3 页面源。每次展开对应 script.json 中的一段讲述。"""
import sys
from html import escape
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "tools"))
from lessonkit import Lesson, pop, ref  # noqa: E402

lesson = Lesson(
    __file__, "6.3", "怎样判断这条 GSD 流程符合预期",
    summary="接着上节的讨论排任务，对照原需求审计划，看看有哪些遗漏，哪里需要停下来让人判断。",
    prep=[
        "6.3 共 13 页。沿用 6.2 的 JSON Crack 项目。p21 第二步的两行文字可分别点开导入结果和排任务前的 ROADMAP.md 截图，按 Esc 回到原处。另备好 docs/specs/ACCEPTANCE.md、PLAN.md 第 8 节和 .planning/phases/01-cr-01-diff/01-CONTEXT.md。",
        "p21 在项目根目录的 Codex 对话里发规划命令。确认没有开启自动执行。只排任务，遇到提问按已确认的规范和讨论记录回答。等待期间讲 p22 至 p23b。若规划未完成，暂停录制，拿到计划再接 p24。",
        "p24 用本页的请求整理 CH06_QUALITY_REPORT.md 初稿。录制时把验收文档、报告、实际的 *-PLAN.md 并排打开。对照任务原文核实编号与检查步骤。缺项先标出，别替计划补答案。",
        "p24a 回看计划的文件清单和人工确认步骤，用 git status、git diff 和提交记录检查本次改动。发现越界或遗漏，先修订计划、复查，再记录能否开工及理由。保留计划、报告和审阅结果给 6.4。本节不写测试、不改功能。",
        "p21 用上节实录，p22、p25 至 p28、p30 是举例。p24、p24a 的任务编号、实际发现和结论等本次实操后补入讲述页。p31 最后用 6.2 的原图提问。",
    ],
)


def page(pid, segment, question, answer, body, steps, **options):
    lesson.scene(id=pid, segment=segment, label=question.rstrip("？"), title=question,
                 lead=answer, html=f'<div class="wf62 review63 ch6-keep-lit">{body}</div>',
                 steps=steps, **options)


def art(content):
    return ('<svg class="r-art" viewBox="0 0 240 160" fill="none" stroke="#344a65" '
            'stroke-width="3" stroke-linejoin="round" stroke-linecap="round" '
            f'aria-hidden="true">{content}</svg>')


ARROW = """<svg class="r-arrow" viewBox="0 0 100 40" fill="none" stroke="#90521d"
 stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
 <path d="M5 30Q44 -5 94 23M76 6L94 23 68 28"/></svg>"""
DOC = """
<g transform="rotate(-7 116 80)" stroke="#5081bf">
 <rect x="53" y="19" width="104" height="130" rx="7" fill="#d5e8ff" transform="rotate(-8 105 84)"/>
 <rect x="68" y="10" width="108" height="131" rx="6" fill="white"/>
 <path d="M84 31h40" stroke-width="8"/>
 <path d="M84 52h76M84 66h58M84 80h68M84 94h73M84 108h42M84 122h59" stroke="#abc9ec" stroke-width="5"/>
</g>"""
PEN = """<g stroke="#8e511c" transform="rotate(34 167 89)">
 <path d="M156 28h21v100l-11 22-10-22Z" fill="#ffd470"/>
 <path d="M156 128h21l-11 22Z" fill="#ffecd0"/>
 <path d="M156 28h21v15h-21Z" fill="#ff9783"/><path d="M166 53v65"/>
</g>"""
LENS = """<g stroke="#805027"><path d="M181 109l39 35" stroke-width="14"/>
 <circle cx="155" cy="83" r="38" fill="#ffdc74" fill-opacity=".54" stroke-width="6"/>
 <path d="M134 76q3-12 17-15" stroke="white" stroke-width="6"/></g>"""
CHECK = """<g transform="rotate(7 120 80)" stroke="#16816f">
 <rect x="68" y="15" width="108" height="135" rx="8" fill="#e4faf1"/>
 <rect x="100" y="8" width="44" height="16" rx="4" fill="#238976"/>
 <path d="M82 50l8 7 13-17 M82 82l8 7 13-17 M82 114l8 7 13-17" stroke-width="5"/>
 <path d="M115 50h44M115 82h39M115 114h42" stroke="#86bdad" stroke-width="6"/>
</g>"""
STOP = """<g transform="rotate(5 120 80)">
 <path d="M53 24h87q12 0 12 12v44q0 10-12 10H94l-28 20 4-20H53q-12 0-12-10V36q0-12 12-12Z" fill="#e0edff"/>
 <path d="M62 47h65M62 66h40" stroke="#7398ce" stroke-width="6"/>
 <circle cx="160" cy="100" r="42" fill="#fff1c7" stroke="#a96422"/>
 <path d="M149 83v34M171 83v34" stroke="#a96422" stroke-width="10"/>
</g>"""
WINDOW = """<rect x="13" y="17" width="214" height="126" rx="9" fill="white"/>
 <path d="M14 43h212M29 30h1m12 0h1m12 0h1" stroke-width="5"/>"""
CODE = WINDOW + """<path d="M35 64h42m12 0h49M51 84h12m15 0h79M51 104h63M35 124h26"
 stroke="#5385c0" stroke-width="7"/><path d="M87 64h51M78 84h79" stroke="#22957e" stroke-width="7"/>"""
MISSING = CHECK + """<circle cx="170" cy="116" r="35" fill="#fff0d0" stroke="#ae5221"/>
 <path d="M158 107c0-22 34-16 24 0-4 6-12 5-12 15m0 11v1" stroke="#ae5221" stroke-width="6"/>"""
GRAPH = """<path d="M84 96h32v-13h26m-26 13v15h26"/>
 <rect x="51" y="84" width="33" height="24" rx="5" fill="#dfebff"/>
 <rect x="142" y="72" width="43" height="21" rx="5" fill="#ffddbd"/>
 <rect x="142" y="101" width="43" height="21" rx="5" fill="#c2eddf"/>"""


def screen(errors, notice=True, graph=True):
    content = WINDOW
    for x, wrong in zip((67, 173), errors):
        color = "#bd4833" if wrong else "#14836c"
        mark = "M-6 -6l12 12m0 -12l-12 12" if wrong else "M-8 0l6 5 11-12"
        content += (f'<g transform="translate({x} 56)" stroke="{color}">'
                    f'<path d="M-36 0h18M18 0h18"/><path d="{mark}"/></g>')
    if graph:
        content += f'<g transform="translate(0 12)">{GRAPH}</g>'
    if notice:
        content += '<path d="M68 73h104" stroke="#edab31" stroke-width="8"/>'
    return content


def path(pictures, *items, together=False):
    parts = []
    assert len(pictures) == len(items)
    for i, (picture, (number, title, detail)) in enumerate(zip(pictures, items)):
        parts.append(f'<div data-reveal="{0 if together else i}">{ARROW if i else ""}{art(picture)}'
                     f'<strong><i>{number}</i>{title}</strong>{detail}</div>')
    return '<div class="r-route">' + ''.join(parts) + '</div>'


# 上节的假设漏了中间一步。先让学员看见这一步，再查实际项目进度。
HALF_FIXED = screen((1, 0)) + """<path d="M190 41Q214 54 190 70Q149 82 143 56Q145 34 184 40"
 stroke="#b96824" stroke-width="3.5"/>"""
AGE = """
<g transform="rotate(-5 48 80)">
  <path d="M10 46L82 44 84 116 11 117Z" fill="#deedff" stroke="#5081bf"/>
  <text x="47" y="94" text-anchor="middle" font-size="39" fill="#344a65" stroke="none">20</text>
</g>
<path d="M95 83Q117 77 143 82M131 71L144 82 129 92" stroke="#90521d" stroke-width="4"/>
<g transform="rotate(4 193 80)">
  <path d="M156 46L229 44 231 116 158 117Z" fill="#d6f5e8" stroke="#16816f"/>
  <text x="193" y="94" text-anchor="middle" font-size="39" fill="#126958" stroke="none">21</text>
</g>"""

page("p21", "为什么要检查", "怎样判断这条 GSD 流程符合预期？",
     "把“只修好右边”写进了要求，哪项任务会测它？",
     path([HALF_FIXED, DOC + LENS, CHECK + PEN],
          ("1", "例子里漏了哪一步？", "只修好右边，旧图提示还得留着"),
          ("2", "上节的项目进度",
           '<a class="r-progress" href="external/phase-1-items.png"><code>14/14</code> 已分到第一阶段</a>'
           '<a class="r-progress" href="external/roadmap-before-planning.png"><code>Plans: TBD</code>　还没排任务</a>'),
          ("3", "让 GSD 排任务", '<div class="p-term" data-copy="$gsd-plan-phase 1">$gsd-plan-phase 1</div>')),
     ["找出漏掉的操作", "看 14 项的来历，再查路线图", "生成计划，先不执行"], layout="lesson-cover")


def missing_case():
    # 先补上示例中的一步，再用 6.2 同一组输入的两张实测截图揭示另一处遗漏。
    shots = "../02-build-workflow/external/json-diff"
    return f"""
    <div class="w-recap">
      <div>
        <h3>上节课的示例 · 先用两份正确的 JSON 比一次</h3>
        <div class="r-route">
          <div data-reveal="1">{art(screen((0, 1)))}
            <strong>右边输错</strong>保留旧图，显示提示</div>
          <div data-reveal="0"><span data-reveal="1">{ARROW}</span>{art(HALF_FIXED)}
            <strong>两边都错，<span class="r-added">只修好右边</span></strong>左边还错着，提示得留着</div>
          <div data-reveal="1">{ARROW}{art(screen((0, 0), notice=False))}
            <strong>两边都修好</strong>重新比完，提示消失</div>
        </div>
        <div class="wf-banner" data-reveal="1">还漏了哪种情况？</div>
      </div>
      <div data-reveal="2">
        <h3>上节课的实测 · 同样的输入，为什么一次有图，一次没图？</h3>
        <div class="r-history">
          <div><strong>第一种 · 比过一次，再把右边改错</strong>
            <a href="{shots}/02-after-invalid.png" title="查看完整截图">
              <img src="{shots}/02-after-invalid-detail.png" width="670" height="248"
                   alt="右边报错，仍显示上次比较的 1 处差异"></a></div>
          <div><strong><span class="wf-error">漏掉的第四种</span> · 新开页面，第一次就输错</strong>
            <a href="{shots}/06-first-invalid.png" title="查看完整截图">
              <img src="{shots}/06-first-invalid-detail.png" width="670" height="248"
                   alt="右边报错，结果区显示 Nothing to compare yet"></a></div>
        </div>
        <div class="wf-banner" data-reveal="3">拿到计划，怎么查有没有遗漏？</div>
      </div>
    </div>"""


page("p22", "为什么要检查", "补上刚才那一步，就测全了吗？",
     "第一次就输错，页面只该报错，不该提示有旧图",
     missing_case(), ["给上节的示例补一步", "从头走一遍，停两秒", "对照第一次就输错的页面", "引出审计划的方法"])

page("p23", "怎么检查", "检查一份计划，主要看什么？",
     "看需求有没有变、检查有没有漏、能改哪里、什么时候要停",
     path([DOC, MISSING, CODE + LENS, STOP],
          ("01", "需求对吗？", "要保留旧图，还是清空？"),
          ("02", "检查全吗？", "第一次就输错，测了吗？"),
          ("03", "能改哪里？", "要动比较算法吗？"),
          ("04", "何时停下？", "哪一步得等人确认？")),
     ["需求", "检查", "范围", "停下确认"])

def result_strip():
    cases = [
        ("比过一次，右边输错", (0, 1), "只报右边的错", "旧图和提示都在"),
        ("两边都错，只修右边", (1, 0), "只剩左边的错", "旧图和提示还在"),
        ("左边也改成 2", (0, 0), "重新比较，结果相同", "旧图提示消失"),
        ("新开页面，右边输错", (0, 1), "只报错，没有旧图和提示", "示例漏了这条"),
    ]
    frames = []
    for i, (action, errors, outcome, note) in enumerate(cases):
        drawing = screen(errors, notice=i < 2, graph=i < 2)
        if i == 2:
            drawing += """<text x="120" y="110" text-anchor="middle" font-size="24"
                          fill="#157864" stroke="none">0 处差异</text>"""
        elif i == 3:
            drawing += """<path d="M120 75l26 44H94Z" fill="#ffded2" stroke="#b23926"/>
                          <path d="M120 89v12m0 8v1" stroke="#b23926" stroke-width="5"/>"""
        frames.append(f'<div data-reveal="{i}"><strong>{i+1}. {action}</strong>'
                      f'{art(drawing)}<b>{outcome}</b><span>{note}</span></div>')
    return '<div class="r-film">' + ''.join(frames) + '</div>'


def folder(allowed):
    ink, paper = ("#157864", "#d2f3e6") if allowed else ("#ae4130", "#ffe0d7")
    mark = "M159 109l15 13 28-33" if allowed else "M165 93l31 29m-1-30-30 31"
    return art(f"""
      <g stroke="{ink}" transform="rotate(-4 114 82)">
        <path d="M30 124V34q0-8 9-8h51l17 17h81q9 0 9 9v75Z" fill="{paper}"/>
        <path d="M52 110V49h113v61" fill="white" transform="rotate(-9 110 70)"/>
        <path d="M68 97V38h107v59" fill="white" transform="rotate(6 110 70)"/>
        <path d="M84 52l64 6" stroke-width="5"/>
        <path d="M30 72q0-7 8-7h158l-7 66H39q-7 0-7-7Z" fill="{paper}"/>
        <path d="M52 90h55m-55 15h40" stroke-width="6"/>
      </g>
      <circle cx="181" cy="108" r="35" fill="white" stroke="{ink}"/>
      <path d="{mark}" stroke="{ink}" stroke-width="7"/>""")


page("p23a", "怎么检查", "提示该出现，页面上就一定有吗？",
     "前三步在同一页接着做，最后一次另开新页面",
     result_strip()
     + '<div class="r-checks" data-reveal="4"><div><b>程序测</b>　这时该不该提示？</div>'
       '<div><b>打开页面看</b>　提示写对了吗？能看清吗？</div></div>',
     ["先有旧图", "只修好右边", "两边都改对", "第一次就输错", "分清程序能测什么、还得亲眼看什么"])

page("p23b", "怎么检查", "哪些文件能改，哪些得先问？",
     "让 AI 列出每项任务要改的文件，逐个看理由",
     f"""<div class="r-scope">
       <div data-reveal="0"><q>两边都错，只报一边</q>{folder(True)}
         <strong>这次要改</strong>左右两边各报各的错<br>加旧图提示，补测试</div>
       <div data-reveal="1"><q>顺便改改比较算法</q>{folder(False)}
         <strong>这次不动</strong>比较算法、测试数据<br>项目依赖和锁文件</div>
       <div data-reveal="2"><q>还要动别的文件呢？</q>{art(STOP)}
         <strong>先停下来</strong>说明要改哪里、为什么改<br>等人确认再继续</div>
     </div>""",
     ["从漏报找到要改的地方", "划掉无关改动", "约好何时暂停"])


REPORT_PROMPT = """请把第一阶段的计划整理成一张验收核对表，写入项目根目录的 CH06_QUALITY_REPORT.md，保留已有记录。

按 docs/specs/ACCEPTANCE.md 里的 23 条原验收和 4 条新验收，逐条查第一阶段的 01-CONTEXT.md 和 *-PLAN.md。

每条列出验收编号、预期结果、计划中的检查方法、对应的计划文件和任务编号。区分程序测试和浏览器人工检查。沿用原有检查的，注明由哪项任务复查。

找不到就写“计划未列出”，不要编造任务或把尚未执行的检查写成通过。只改这份报告，不改计划、规范和代码。

最后列出漏项、超出范围的改动和需要人确认的步骤，停下来等我审阅。"""


def report_request():
    text = escape(REPORT_PROMPT)
    return pop("整理验收核对表", "查看并复制请求",
               f'<div class="p-term r-request" data-copy="{text}">{text}</div>')


page("p24", "实操审计划", "哪项任务会测“只修好右边”？",
     "拿一条新要求和一条老要求，回到计划里看具体怎么测",
     path([DOC + PEN, HALF_FIXED, AGE],
          ("1", "先列核对表", "原有 23 条，新增 4 条"),
          ("2", "新要求 · AC-CR01-2", "只剩左边报错<br>旧图不变，提示还在"),
          ("3", "老要求 · AC-03", "只查 changed 够吗？<br>还得对上原值和新值"))
     + report_request(),
     ["按实际任务编号整理核对表", "对照只修好右边的步骤", "核对年龄的两个数"])

page("p24a", "实操审计划", "看完计划，现在能开工吗？",
     "看完改动范围和执行顺序，把判断写进质量报告",
     f"""<div class="r-decision">
       <div data-reveal="0">{art(CODE + LENS)}
         <strong><i>1</i>查文件</strong>为什么要改 useDiff？</div>
       <div data-reveal="1">{ARROW}{art(STOP)}
         <strong><i>2</i>查顺序</strong>测试没过，谁来确认原因？</div>
       <div data-reveal="2" class="r-verdict">
         <svg viewBox="0 0 90 200" fill="none" stroke="#90521d" stroke-width="3.5"
              stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
           <path d="M6 99Q35 97 34 64T82 18M68 8L82 18 67 28M6 99Q33 98 34 137T82 181M67 170L82 181 67 191"/>
         </svg>
         <div>{art(MISSING)}<div><strong>还缺一步</strong>先补计划，再查一遍</div></div>
         <div>{art(CHECK)}<div><strong>逐项核对无误</strong>写下理由，可以开工</div></div>
       </div>
     </div>""",
     ["逐项看文件", "找到人工确认的地方", "记录能否开工和理由"])

page("p25", "发现问题怎么办", "AI 做偏了，继续加要求有用吗？",
     "方向错了，先停下来纠正目标。顺着错路反复改，就是钻牛角尖",
     path([WINDOW + f'<text x="120" y="102" text-anchor="middle" stroke="none" fill="#ad4230" '
                    f'font-size="{size}">{label}</text>'
           for size, label in [(18, "没有结果"), (18, "结果已清空"), (34, "结果已清空")]],
          ("1", "AI 的提议", "“输错就清空旧图”"),
          ("2", "我接着说", "“那就加一句说明”"),
          ("3", "我又说", "“再把字放大”"))
     + """<div class="wf-banner" data-reveal="3"><b>留下旧图</b>，告诉用户这是上次的结果</div>""",
     ["假设清空旧图", "补一句话", "放大文字", "纠正目标"])

page("p26", "发现问题怎么办", "为什么 AI 照我说的做了，问题还在？",
     "只说想用的办法，没说想解决的问题，AI 就可能帮错忙",
     f"""
     <div class="r-duo">
       <div data-reveal="0">{art(WINDOW + '<text x="120" y="108" text-anchor="middle" stroke="none" fill="#5385c0" font-size="52">A → A⁺</text>')}<strong>我问的是办法 Y</strong>“怎么把提示字调大？”</div>
       <div data-reveal="1">{ARROW}{art(screen((1, 0), False) + LENS)}<strong>我想解决的问题 X</strong>“用户以为图已经更新了”</div>
     </div>
     <div class="wf-banner" data-reveal="2">输入错了，图还在。<b>怎么让用户知道这是上次的结果？</b></div>
     <div class="wf-note" data-reveal="3">只问 Y，没说 X，就是 X-Y problem</div>""",
     ["字号", "误认旧图", "换个问法", "给现象起名"],
     refs=[ref("The XY Problem", "https://xyproblem.info/")])

page("p27", "发现问题怎么办", "发现结果不对，先做什么？",
     "用同样的输入再试一次，找出从哪一步开始不对，再对照原需求",
     '<strong data-reveal="0">假设：只修好一边，旧图提示就消失了</strong>'
     + path([screen((1, 1)), screen((1, 0), False), DOC + LENS, MISSING],
          ("01", "再试一次", "先比较成功，再把两边都改错"),
            ("02", "找到出错那一步", "只修好 After，提示消失"),
            ("03", "对照原需求", "Before 还错着，提示应该保留"),
            ("04", "查计划", "有没有安排这一步检查？")),
     ["重现问题", "只修好 After", "对照规则", "找任务"])

EXTRA_FIX = """<path d="M85 48C56 34 31 53 49 68S107 61 82 46"
 stroke="#bb422c" stroke-width="3.5"/>"""
MISSING_NOTICE = """<path d="M65 73Q120 71 175 73" stroke="#bf4129"
 stroke-width="6" stroke-dasharray="7 7"/>
 <path d="M185 68l10 10m0-10-10 10" stroke="#bf4129"/>"""

page("p28", "发现问题怎么办", "该补计划、改测试，还是查代码？",
     "计划漏了就补，测试做错了就改。两项都对，提示却消失了，再查代码",
     f"""
     <strong data-reveal="0">两边都错，只修好右边，旧图提示应该还在</strong>
     <div class="r-diagnose">
       <div data-reveal="1">① 计划只写了“两边都修好”
         {art(MISSING)}<strong>补计划</strong>加上“只修好右边”这一项</div>
       <div data-reveal="2">② 计划写了，测试却修了两边
         {art(screen((0, 0), False, False) + EXTRA_FIX)}
         <strong>改测试</strong>保留左边的错误，再检查提示</div>
       <div data-reveal="3">③ 测试只修了右边，提示却没了
         {art(screen((1, 0), False) + MISSING_NOTICE)}
         <strong>查代码</strong>看程序怎么判断，页面怎么显示</div>
     </div>""",
     ["对照原需求", "漏了这一步", "测试多修了一边", "提示提前消失"])


page("p30", "发现问题怎么办", "为什么要先写测试，再改代码？",
     "测试里写的预期结果，得从验收案例里找",
     f"""
     <div class="r-expect">
       <div class="r-bug" data-reveal="0">
         <strong>假设只修好了右边</strong>
         {art(screen((1, 0), False) + MISSING_NOTICE)}
         程序却判断<b class="wf-error">“不用提示”</b>
       </div>
       <div class="r-trial" data-reveal="1">
         {art(CODE)}
         <div><strong>先改代码，照着结果补测试</strong>测试里也写<b class="wf-error">“不用提示”</b></div>
         {ARROW}
         <div><strong class="r-pass">✓ 测试通过</strong>错误没被发现</div>
       </div>
       <div class="r-trial" data-reveal="2">
         {art(DOC + PEN)}
         <div><strong>先按验收案例写测试</strong>测试里写<b>“保留提示”</b></div>
         {ARROW}
         <div><strong class="wf-error">✗ 测试失败</strong>发现提示撤早了</div>
       </div>
     </div>
     <div class="wf-banner" data-reveal="3">改好代码　→　再跑同一条测试　→　<b>测试通过</b></div>""",
     ["接着查旧图提示为什么没了", "照抄错误结果，测试也能过", "按验收案例写，测试能抓住错误", "改好代码，用同一条测试复查"])

# 同一页三次切换。阅读时保留三组内容，放映时复用 6.2 小结的切换方式。
def recap():
    work = path([DOC, CHECK + LENS, CHECK + PEN],
                ("1", "让 GSD 排任务", "先补测试，再改功能"),
                ("2", "拿验收案例查计划", "每条要求由哪项任务来测？"),
                ("3", "把判断写进质量报告", "能开工吗？还缺什么？"), together=True)
    cleared = WINDOW + """<text x="120" y="91" text-anchor="middle" stroke="none"
        fill="#ad4230" font-size="31">结果已清空</text>
        <path d="M186 125Q175 100 73 115M87 102L71 115 91 124" stroke="#90521d" stroke-width="4"/>"""
    tips = [
        (cleared, "AI 做偏了，先对照原需求", "说好保留旧图，怎么清空了？"),
        (DOC + LENS, "先说遇到了什么麻烦", "用户把旧图当成了新图"),
        (MISSING, "出错就照原样再试一次", "查计划、查测试，再查代码"),
    ]
    tricks = "".join(f'<div>{art(pic)}<strong>{title}</strong>{example}</div>'
                     for pic, title, example in tips)
    src = "../02-build-workflow/external/json-diff/03-both-invalid-detail.png"
    return (f'<div class="w-recap"><div><h3>这节课，咱们做了哪几件事？</h3>{work}</div>'
            f'<div data-reveal="1"><h3>下次可以用这三招</h3><div class="r-route">{tricks}</div></div>'
            '<div data-reveal="2"><h3>两边都只输入了一个左花括号</h3>'
            f'<div class="r-last"><div><a href="{src}"><img src="{src}" alt="两边都只输入了一个左花括号，只有 Before 报错"></a><strong>上节实测，只有左边报错</strong></div>'
            f'<div>{ARROW}</div><div>{art(screen((1, 1)))}<strong>按要求，两边都该报错</strong></div></div>'
            '<div class="wf-banner">6.4　先写个测试，能发现右边没报错吗？</div></div></div>')


page("p31", "本节小结", "怎么判断一份计划能不能用？",
     "拿验收案例逐条对，看看会漏掉什么、哪些地方得人来判断",
     recap(), ["回顾排任务和审计划", "下次能用的三招", "从两边输错引出 6.4"])

lesson.write()
