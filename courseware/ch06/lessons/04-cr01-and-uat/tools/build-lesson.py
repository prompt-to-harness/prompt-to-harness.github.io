#!/usr/bin/env python3
"""6.4 页面源。每次展开对应 script.json 中的一段讲述。"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "tools"))
from lessonkit import Lesson, ref  # noqa: E402

lesson = Lesson(
    __file__, "6.4", "用核验过的流程完成 CR-01 与人工验收",
    summary="给旧图加一句提示，先看测试能否发现漏掉的提示，再亲手试试会不会看错。",
    prep=[
        "接续 6.3 检查过的 GSD 计划，对照 docs/specs/ 中的 CR-01 和四个验收案例。先确认原版是否已有同样意思的提示。",
        "沿用 Node.js 24+ 内置 node:test 和 node:assert，不加依赖。核对现有 lint、构建和浏览器检查，记录实际运行的项目。",
        "实操后再补 p34、p35、p37 的画面和讲稿。人工验收时另查键盘操作、360×800 窄屏、控制台和网络请求。",
    ],
)


def page(pid, segment, question, answer, body, steps, **options):
    lesson.scene(id=pid, segment=segment, label=question.rstrip("？"), title=question,
                 lead=answer, html=f'<div class="wf62 cr64">{body}</div>',
                 steps=steps, **options)


# 图里只画对象与状态，说明文字留给 HTML 排版。
ARROW = """<svg class="cr-arrow" viewBox="0 0 92 46" aria-hidden="true">
<path d="M5 34 Q44 1 86 26 M70 7 L86 26 62 32" stroke="#98631c" stroke-width="4"
fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>"""

BOARD = """
<g transform="rotate(-5 108 86)">
 <path fill="#a7dec9" d="M44 22Q113 17 174 21L176 155 42 153Z"/>
 <path fill="#fffef9" d="M53 30L165 31 164 144 54 145Z"/>
 <path fill="#8ac3ea" d="M80 39V16h16q12-21 23 0h18v22Z"/>
 <path stroke="#168260" stroke-width="6" d="M68 62l7 8 14-18m-21 38 7 8 14-18m-21 38 7 8 14-18"/>
 <path stroke-width="5" stroke="#52789e" d="M103 62l46-2m-46 30h36m-36 28 45-1"/>
</g>"""
PENCIL = """
<g transform="rotate(34 166 95)">
 <path fill="#ffd366" d="M153 27Q164 23 176 27V132L165 155 153 132Z"/>
 <path fill="#f49b86" d="M153 26h23v18h-23Z"/>
 <path fill="#fff4d2" d="M153 132h23l-11 23Z"/>
 <path d="M164 54v70m-2 26h5"/>
</g>"""
WINDOW = """
<path fill="#cce5fb" d="M22 24Q104 19 192 24L194 142 24 145Z"/>
<path fill="#fffefa" d="M23 48L192 47 194 142 24 145Z"/>
<path stroke-width="7" d="M38 36h1m13 0h1m13 0h1"/>"""
CODE = WINDOW + """
<path stroke="#9961a3" stroke-width="7" d="M43 66h36m-36 59h36"/>
<path stroke="#3987b4" stroke-width="7" d="M93 65l67-1M58 85h27m-27 19h66"/>
<path stroke="#188564" stroke-width="7" d="M99 85h46"/>"""
LENS = """
<path stroke-width="14" d="M166 122l32 32"/>
<path stroke="#e69451" stroke-width="7" d="M166 122l32 32"/>
<circle cx="145" cy="100" r="36" fill="#fff" />
<circle cx="145" cy="100" r="29" fill="#ceecff"/>
<path stroke="#fff" stroke-width="6" d="M125 96q3-12 16-15"/>"""
DIFF = """
<path stroke="#c34838" stroke-width="6" d="M42 69h13m16 0h69"/>
<path stroke="#147758" stroke-width="6" d="M43 93h13m-7-7v14m22-7h41m-40 24h80"/>"""
EYE = """
<path fill="white" d="M94 112Q147 48 205 111Q150 168 94 112Z"/>
<circle cx="150" cy="110" r="25" fill="#8edbc2"/><circle cx="150" cy="110" r="12" fill="#293c50"/>
<circle cx="156" cy="104" r="5" stroke="none" fill="white"/>
<path d="M181 73l8-13m7 25 15-8m-46-11 2-15"/>"""
PHONE = """
<g transform="rotate(6 112 84)">
 <rect x="68" y="8" width="89" height="151" rx="13" fill="#badafa"/>
 <path fill="white" d="M75 27h75v111H75Z"/><path d="M102 17h20m-15 132h10"/>
 <path fill="#ffdf86" d="M82 47h62v20H82Z"/>
 <path d="M90 57h37m8 0h1m4 0h1M89 80v19h21v17h23"/>
 <circle cx="89" cy="80" r="7" fill="#76d2ac"/><circle cx="133" cy="117" r="7" fill="#76d2ac"/>
</g>"""
PLAY = WINDOW + """
<circle cx="110" cy="95" r="34" fill="#b5ebd7"/>
<path fill="#227f63" d="M103 78L126 95 103 111Z"/>"""


def sketch(art):
    return f"""<svg class="cr-art" viewBox="0 0 220 170" aria-hidden="true" fill="none"
        stroke="#30465c" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">{art}</svg>"""


def screen(left, right, notice, *, has_result=True):
    def status(x, valid):
        if valid:
            return f'<path transform="translate({x} 65)" stroke="#167859" stroke-width="6" d="M-10 0l8 8 14-16"/>'
        return f'<path transform="translate({x} 65)" stroke="#bd4434" stroke-width="6" d="M-8-8l16 16m0-16-16 16"/>'

    drawing = WINDOW + status(65, left) + status(150, right)
    if notice:
        drawing += """<path fill="#ffdf80" d="M40 84l137-2v17L40 101Z"/>
        <path d="M55 89v4m0 4v.1m13-5h90"/>"""
    if has_result:
        drawing += """<path d="M68 120h76"/>
        <path fill="#b5ead8" d="M47 109h42v22H47ZM126 109h42v22h-42Z"/>"""
        if left == right == 2:
            drawing += '<path d="M63 117h11m-11 6h11m68-6h11m-11 6h11"/>'
        else:
            drawing += '<path stroke="#be4032" d="M62 120h12"/><path stroke="#167859" d="M141 120h12m-6-6v12"/>'
    return drawing


def route(*items):
    return '<div class="cr-route">' + ''.join(
        f'<div data-reveal="{i}">{ARROW if i else ""}{sketch(art)}'
        f'<strong><b>{i+1}.</b> {title}</strong>{detail}</div>'
        for i, (art, title, detail) in enumerate(items)
    ) + '</div>'


def checklist(step, title, checks_notice):
    second = '<b class="wf-error">× 没找到</b>' if checks_notice else '<span>没检查</span>'
    verdict = '<b class="cr-stamp wf-error">失败</b>' if checks_notice else '<b class="cr-stamp">通过</b>'
    return f"""
    <div data-reveal="{step}">
      <strong>{title}</strong>
      <div class="cr-paper">
        <svg viewBox="0 0 360 124" preserveAspectRatio="none" aria-hidden="true">
          <g stroke="#30465c" stroke-width="2.5" stroke-linejoin="round">
            <path fill="#bbdbef" d="M6 19Q140 11 350 18L354 116 8 121Z"/>
            <path fill="#fffefa" d="M14 23L346 25 345 110 17 114Z"/>
            <path fill="#a5daca" d="M140 31V11h28q12-18 25 0h26v21Z"/>
          </g>
        </svg>
        <span>旧图</span><b>✓ 还在</b>
        <span>提示</span>{second}{verdict}
      </div>
    </div>"""


def retest(step, heading, before, after):
    return f"""
    <div data-reveal="{step}">
      <strong>{heading}</strong>
      <div class="cr-frames">
        <div>{sketch(screen(1, None, False))}{before}<b class="wf-error">缺提示，测试应失败</b></div>
        {ARROW}
        <div>{sketch(screen(1, None, True))}{after}<b>重测应通过</b></div>
      </div>
    </div>"""


def practice(pid, segment, question, task):
    page(pid, segment, question, "",
         f'<div class="cr-practice" data-reveal="0">{sketch(PLAY)}<strong>实操占位</strong>{task}</div>',
         ["实操占位"])


def result(heading, step, position):
    notice = '<b class="cr-notice">上次有效结果（当前输入无效）</b>'
    return f"""
    <div data-reveal="{step}"><strong>{heading}</strong>
      <div class="cr-browser">
        <div class="cr-input"><code>Before {{"n":1}}</code><code class="wf-error">After {{　格式错误</code></div>
        {notice if position == 'near' else ''}
        <div class="cr-graph"><code>n</code>{ARROW}<code><del>1</del> → 2</code>1 处差异</div>
      </div>
      {'<div class="cr-fold">↓ 向下滚动后才看得见</div>' + notice if position == 'below' else ''}
    </div>"""


page("p32", "先写测试", "工作流检查完了，接下来做什么？",
     "按 GSD 的计划，给旧图加一句提示，再亲手验收",
     route((BOARD + PENCIL, "写测试", "漏了提示，能发现吗？"),
           (CODE + PENCIL, "改代码", "只改跟提示有关的地方"),
           (screen(1, None, True) + EYE, "人工验收", "能看出这是上次的结果吗？")),
     ["测试", "修改范围", "人工验收"], layout="lesson-cover")

page("p32a", "先写测试", "这次到底要改什么？",
     "输入出错时，保留旧图和摘要，告诉用户这是上次的结果",
     '<div class="wf-pair">' + result("没有提示时", 0, None) + result("加上提示后", 1, "near")
     + '</div><div class="wf-note" data-reveal="1">CR-01 需求示意</div>',
     ["右边只剩一个左花括号", "标明结果来自上次比较"])

page("p32b", "先写测试", "为什么不直接让 AI 改代码？",
     "改之前先跑一次测试，看看漏了提示它能不能发现",
     '<div class="cr-example" data-reveal="0">同一个页面：旧图还在，提示却没了</div>'
     + '<div class="wf-pair">' + checklist(0, "直接改，只查旧图", False)
     + checklist(1, "先写测试，旧图和提示都查", True) + '</div>'
     + '<div class="cr-summary" data-reveal="2">改前改后，跑同一条测试</div>',
     ["只查图会漏掉什么", "补上提示检查", "前后用同一条测试"])

page("p33", "先写测试", "怎么知道测试真的有用？",
     "该有提示却没有时，测试得因为缺这句话而失败",
     '<div class="wf-pair">' + retest(0, "原来没有提示", "先测原版", "补上提示")
     + retest(1, "原来已有提示，只动临时副本", "拿掉提示", "恢复提示") + '</div>'
     + '<div class="cr-summary" data-reveal="2">找不到测试文件？测试还没跑，不能算发现了问题</div>',
     ["原来没有", "原来已有", "核对失败原因"])

practice("p34", "先写测试", "实操：测试能发现这个问题吗？",
         "用 GSD 写测试，检查该有提示却没有时，测试能否发现问题")

page("p34a", "检查修改", "AI 改完代码，我们要检查什么？",
     "看提示对不对、有没有多改、原来的功能还能不能用",
     route((BOARD, "对照需求", "四种情况都要测，不能跳过失败的测试"),
           (WINDOW + DIFF + LENS, "看代码改动", "用 git diff 查有没有动比较算法、统计或筛选"),
           (PLAY, "重跑原来的检查", "再试一次正常比较，核对图和摘要")),
     ["四个案例", "改动范围", "原来的功能"])

practice("p35", "检查修改", "实操：这次修改符合要求吗？",
         "用 GSD 按计划完成修改，核对代码改动，运行测试，检查原有功能")

page("p38", "人工验收", "测试都通过了，为什么还要人工验收？",
     "测试能找到这句话，用户却可能看不到它",
     '<div class="wf-note" data-reveal="0">假设测试只查一件事：页面里有没有这句话？</div>'
     + '<div class="wf-pair">' + result("示意 A · 提示在屏幕下方", 1, "below")
     + result("示意 B · 提示紧挨着图", 2, "near") + '</div>'
     + '<div class="wf-note" data-reveal="3">两种都能通过，只有 B 不用往下翻</div>',
     ["检查条件", "屏幕下方", "紧挨着图", "比较两种摆法"],
     refs=[ref("Martin Fowler：Exploratory Testing", "https://martinfowler.com/bliki/ExploratoryTesting.html")])

# 每列是同一次比较的下一步。最后一步把 Before 改成 2，不是改回 1。
states = [
    ("先比较", 1, 2, "1 处差异", "无提示"),
    ("右边输错", 1, None, "保留旧图", "显示提示"),
    ("左边也错", None, None, "保留旧图", "保留提示"),
    ("只改好右边", None, 2, "保留旧图", "保留提示"),
    ("两边都对", 2, 2, "0 处差异", "撤下提示"),
]


def field(side, value):
    content = f'{{"n":{value}}}' if value else '<b class="wf-error">{　错误</b>'
    return f'<div>{side} <code>{content}</code></div>'


page("p36", "人工验收", "人工验收，具体要怎么测？",
     "连续改两边的输入，等两边都正确、新结果出来后，提示才能消失",
     '<div class="cr-sequence">' + ''.join(
         f'<div data-reveal="{i}">{ARROW if i else ""}{sketch(screen(left, right, not (left and right)))}<strong>{i+1}．{title}</strong>'
         + field("左", left) + field("右", right)
         + f'<div class="cr-output">{graph}<br><b>{notice}</b></div></div>'
         for i, (title, left, right, graph, notice) in enumerate(states)
     ) + '</div>',
     [s[0] for s in states])

page("p36a", "人工验收", "还有哪些情况容易漏掉？",
     "留意第一次就输错、只改好一边，以及小屏幕上看不见提示的情况",
     route((screen(None, 2, False, has_result=False), "第一次就输错", "只报错，没有旧图和提示"),
           (screen(None, 2, True), "只改好右边", "左边的报错和旧图提示还在"),
           (PHONE, "缩到手机宽度", "还能看清整句提示吗？")),
     ["从未比较成功", "区分两种提示", "小屏幕"])

practice("p37", "人工验收", "实操：实际用起来符合预期吗？",
         "打开浏览器，按四个案例检查报错、旧图和提示，再看输入改好后结果是否更新")

page("p40", "人工验收", "怎样才算真正完成了这次需求？",
     "改动符合需求，测试通过，人在界面上也验收通过，才能交付",
     route((WINDOW + DIFF, "代码改了什么？", "对照 CR-01，列出改动和测试"),
           (BOARD + LENS, "测试查出了什么？", "记录失败原因和重测结果"),
           (BOARD + EYE, "人看到了什么？", "记下四个案例的表现和验收结论"))
     + '<div class="cr-summary" data-reveal="3">测试通过，只说明测过的项目过了，不等于用户已经认可</div>',
     ["代码改动", "测试记录", "人工验收记录", "测试能说明什么"])

lesson.write()
