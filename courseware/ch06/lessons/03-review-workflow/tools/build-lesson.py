#!/usr/bin/env python3
"""6.3 页面源。每次展开对应 script.json 中的一段讲述。"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "tools"))
from lessonkit import Lesson, ref  # noqa: E402

lesson = Lesson(
    __file__, "6.3", "怎样判断这条 GSD 流程符合预期",
    summary="接着上节的讨论排任务，对照原需求审计划，看看有哪些遗漏，哪里需要停下来让人判断。",
    prep=[
        "沿用 6.2 的 JSON Crack 项目。先核对 01-CONTEXT.md 和 docs/specs/ 的四个新案例。在项目根目录用 Codex 运行 $gsd-plan-phase 1，生成计划后停下，不执行开发任务。",
        "按实际任务编号整理 CH06_QUALITY_REPORT.md 初稿，把原验收和新增四例逐条对到检查方法和任务。看是否按预期分成至多三个任务、是否逐项修改、何时停下让人检查。用 git status 和差异核对源码及锁文件，不在本节改产品代码。",
        "p24 保留审查问题，待本节实操后再补画面、结论和口播。记录能否开始开发、理由、待补项，以及一处需要人看界面的地方。",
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
        content += GRAPH
    if notice:
        content += '<path d="M68 132h104" stroke="#edab31" stroke-width="8"/>'
    return content


def path(pictures, *items):
    parts = []
    assert len(pictures) == len(items)
    for i, (picture, (number, title, detail)) in enumerate(zip(pictures, items)):
        parts.append(f'<div data-reveal="{i}">{ARROW if i else ""}{art(picture)}'
                     f'<strong><i>{number}</i>{title}</strong>{detail}</div>')
    return '<div class="r-route">' + ''.join(parts) + '</div>'


def compare(pictures, *pairs, quiz=False):
    assert len(pictures) == len(pairs)
    return ''.join(
        f'<div class="r-row" data-reveal="{0 if quiz else i}">{art(picture)}<span>{left}</span>'
        f'<b data-reveal="{i + 1 if quiz else i}">{ARROW}{right}</b></div>'
        for i, (picture, (left, right)) in enumerate(zip(pictures, pairs))
    )


page("p21", "为什么要检查", "怎样判断这条 GSD 流程符合预期？",
     "拿原需求对照计划，看每条要求有没有人做、有没有办法检查",
     path([DOC + PEN, CHECK + LENS, CODE],
          ("6.2", "定好要求和做法", "只修好右边，旧图提示还在"),
          ("6.3", "排任务、审计划", '<div class="p-term" data-copy="$gsd-plan-phase 1">$gsd-plan-phase 1</div>'),
          ("6.4", "按计划开发", "检查通过后，先写测试")),
     ["回看讨论结果", "排出任务，对照四个案例", "何时开始写测试"], layout="lesson-cover")

page("p22", "为什么要检查", "AI 说计划做好了，为什么还要检查？",
     "计划写完了，也可能漏掉一条需求",
     f"""
     <div class="r-duo">
       <div data-reveal="0">{art(CHECK)}<strong>示例 · AI 的回复</strong>“计划已经写好了。”</div>
       <div data-reveal="1">{ARROW}{art(MISSING)}<strong>计划里列了三种情况</strong>
         ① 一边输错<br>② 两边都错，只修好一边<br>③ 两边都修好，重新比较</div>
     </div>
     <div class="wf-banner" data-reveal="2"><b class="wf-error">漏了第 ④ 种</b>　新开页面，第一次就输错</div>""",
     ["示例回复", "三种情况的共同点", "从来没有旧图"])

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
        ("一边输错", (0, 1), "保留旧图和摘要", "提示：上次有效结果"),
        ("两边都错，只修好一边", (1, 0), "旧图和摘要还在", "提示：上次有效结果"),
        ("两边改成相同的值", (0, 0), "重新比较，结果相同", "旧图提示消失"),
        ("新开页面，首次就输错", (0, 1), "只报错，没有旧图和提示", "示例计划漏了这条"),
    ]
    frames = []
    for i, (action, errors, outcome, note) in enumerate(cases):
        drawing = screen(errors, notice=False, graph=i < 2)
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


page("p23a", "怎么检查", "怎么知道 AI 有没有误解或漏掉需求？",
     "从原需求出发，逐条找出计划里要检查的结果",
     result_strip()
     + '<div class="wf-note" data-reveal="4">程序查：提示出现了吗？　人看：能一眼认出这是旧图吗？</div>',
     ["旧图还在", "只修好一边", "重新比较", "补上第四条", "人看什么"])

page("p23b", "怎么检查", "怎么防止 AI 改了不该改的地方？",
     "写清楚允许改的文件，超出范围就停下来问人",
     f"""<div class="r-scope">
       <div data-reveal="0"><q>完善提示功能</q>{folder(True)}
         <strong>只改这两处</strong>结果区的提示和对应测试</div>
       <div data-reveal="1"><q>顺便优化一下</q>{folder(False)}
         <strong>这次不动</strong>比较算法和项目依赖</div>
       <div data-reveal="2"><q>还要改其他文件呢？</q>{art(STOP)}
         <strong>先停下来</strong>说清原因，等我确认再改</div>
     </div>""",
     ["允许改什么", "不改什么", "何时等人确认"])

page("p24", "怎么检查", "刚排出来的计划，符合这些要求吗？", "",
     '<div class="wf-banner" data-reveal="0">对照原需求找任务和检查方法　→　标出要人看的地方　→　判断能否开工</div>',
     ["现场核对计划"])

page("p25", "发现问题怎么办", "AI 做偏了，继续加要求有用吗？",
     "方向错了，先停下来纠正目标。顺着错路反复改，就是钻牛角尖",
     path([WINDOW + f'<text x="120" y="102" text-anchor="middle" stroke="none" fill="#ad4230" '
                    f'font-size="{size}">{label}</text>'
           for size, label in [(18, "没有结果"), (18, "结果已清空"), (34, "结果已清空")]],
          ("1", "AI 的提议", "“输入出错就清空旧图。”"),
          ("2", "我接着说", "“那就加一句说明。”"),
          ("3", "我又说", "“再把字放大。”"))
     + """<div class="wf-banner" data-reveal="3">回到原需求：<b>保留旧图</b>，告诉用户这是上次的结果</div>""",
     ["假设清空旧图", "补一句话", "放大文字", "纠正目标"])

page("p26", "发现问题怎么办", "为什么 AI 照我说的做了，问题还在？",
     "只说想用的办法，没说想解决的问题，AI 就可能帮错忙",
     f"""
     <div class="r-duo">
       <div data-reveal="0">{art(WINDOW + '<text x="120" y="108" text-anchor="middle" stroke="none" fill="#5385c0" font-size="52">A → A⁺</text>')}<strong>我问的是办法 Y</strong>“怎么把提示字调大？”</div>
       <div data-reveal="1">{ARROW}{art(screen((1, 0), False) + LENS)}<strong>我想解决的问题 X</strong>“用户把旧图当成了这次的结果。”</div>
     </div>
     <div class="wf-banner" data-reveal="2">换个问法：输入错了，图还在。<b>怎么让用户知道这是上次的结果？</b></div>
     <div class="wf-note" data-reveal="3">只问 Y，没说 X，这就叫 X-Y problem</div>""",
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
MISSING_NOTICE = """<path d="M65 132Q120 130 175 132" stroke="#bf4129"
 stroke-width="6" stroke-dasharray="7 7"/>
 <path d="M185 127l10 10m0-10-10 10" stroke="#bf4129"/>"""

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
         <strong>查代码</strong>到 6.4 查提示为什么提前消失</div>
     </div>""",
     ["对照原需求", "漏了这一步", "测试多修了一边", "提示提前消失"])

page("p30", "发现问题怎么办", "这份开发计划，哪三处需要改？",
     "先核对需求，再按需求写测试，最后还要让人看实际页面",
     compare([CODE, CHECK, WINDOW + GRAPH + LENS],
             ("① 直接改提示", "先核对四种情况，别漏掉第一次就输错"),
             ("② 照着改好的代码补测试", "先按需求写测试，检查只修好一边时的提示"),
             ("③ 测试全过就算完成", "打开页面，看看能不能一眼认出旧图"), quiz=True),
     ["先看三行计划", "先检查", "测试按什么写", "人还要看什么"])

page("p31", "何时开始开发", "什么时候可以让 AI 开始改代码？",
     "需求对得上、检查没遗漏、改动范围清楚、知道何时停下来问人，就可以开始",
     path([DOC + PEN, CHECK, CODE + LENS],
          ("6.2", "定好要求和做法", "原来的要求和新增的四种情况"),
          ("6.3", "写下检查结果", "能否开工？还缺什么？哪一步要人看？"),
          ("6.4", "通过后再开发", "先写测试，再改代码，最后看页面")),
     ["原需求和新要求", "记录判断理由", "从测试开始"])

lesson.write()
