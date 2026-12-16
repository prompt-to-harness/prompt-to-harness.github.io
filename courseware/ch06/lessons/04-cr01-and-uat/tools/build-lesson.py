#!/usr/bin/env python3
"""6.4 页面源。前六页回放实操，后六页用同一案例回顾第六章。"""
import sys
from html import escape
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "tools"))
from lessonkit import Lesson  # noqa: E402

lesson = Lesson(
    __file__, "6.4", "用核验过的流程完成 CR-01 与人工验收",
    summary="用 GSD 改好 JSON Diff，再看换了工具，怎么用同一份要求指导开发和验收。",
    prep=[
        "用这次 JSON Diff 实操的截图回放。两条命令都发给项目根目录里的 Codex，录制时不用重跑。点图看原图，按 Esc 返回。",
        "起点是 6.3 审过的第一阶段计划。核对 01-01-PLAN.md 的 Task 1.5 和 AC-CR01-2。跟做时如果测试没找到右边漏报的原因，先停下检查。",
        "第 1 至 3 页看执行和测试，第 4 至 6 页看浏览器和验收记录。18 条是自动化测试，7 项是验收记录，包含 5 项自动检查和 2 项人工确认。",
        "这次还查过首次输入就出错的情况。新页面没有旧结果，只报错。窄屏用的是另一组数据。对照原验收 AC-22 第三条和 01-UAT.md，保留未通过的结论。",
        "第 7 至 12 页回顾本章。第 7 页是一句假设的请求，第 8 页用示意图对照三种情况。第 10 页只回顾命令名，不在终端执行。第 11 页的导出按钮是假设的新需求。",
    ],
)


def page(pid, segment, question, lead, html, steps, **options):
    lesson.scene(id=pid, segment=segment, label=question.rstrip("？"), title=question,
                 lead=lead, html=f'<div class="cr64 ch6-keep-lit">{html}</div>',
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
PAUSE = """
<g transform="rotate(-6 110 83)">
 <path fill="#ffe9ae" d="M17 24Q82 20 174 24L176 105H82L46 133L50 104H18Z"/>
 <path stroke="#965323" stroke-width="7" d="M43 50h74m-74 25h44"/>
 <circle cx="150" cy="106" r="50" fill="#ffb699"/>
 <circle cx="150" cy="106" r="41" fill="#fff6ef"/>
 <path stroke="#ab381c" stroke-width="10" d="M140 89v34m20-34v34"/>
</g>"""
REPEAT = """
<g transform="rotate(-5 105 90)">
 <path stroke-width="11" stroke="#178461" d="M45 75a66 66 0 0 1 115-33l10 12m-1-32 2 34-34-3"/>
 <path stroke-width="11" stroke="#466985" d="M175 96a66 66 0 0 1-115 32l-10-12m1 32-2-34 34 3"/>
 <path fill="#ffe09b" d="M93 53l51 32-51 31Z"/>
</g>"""
PERSON = """
<g transform="rotate(-4 110 90)">
 <path fill="#adddcf" d="M34 155c2-42 21-53 61-54q53-1 57 52Z"/>
 <path fill="#ffe1b7" d="M77 88v23q18 24 35-1V87Z"/>
 <path fill="#ffe1b7" d="M55 49c0-43 76-45 79-1l-1 16c23-10 14 24-3 20-12 32-54 31-68-1-14 5-24-25-7-21Z"/>
 <path fill="#384f6a" d="M54 66Q27 7 80 15Q103-4 123 19Q153 19 133 64L117 37Q101 55 73 45L60 67Z"/>
 <path d="M80 67v4m33-4v4m-23 16q6 6 14 0M65 139v15m60-15v14"/>
</g>
<path fill="white" d="M149 19q25-4 59 0v56h-36l-17 15 3-15h-10Z"/>
<path stroke="#168260" stroke-width="6" d="M164 47l10 11 20-25"/>"""


def sketch(art):
    return f"""<svg class="cr-art" viewBox="0 0 220 170" aria-hidden="true" fill="none"
        stroke="#30465c" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">{art}</svg>"""


def record(name, label):
    return f'<a class="cr-record" href="external/run/{name}.png">{label}</a>'


def command(text, link=""):
    safe = escape(text)
    return f"""<div class="cr-command"><span>发给 Codex</span>
        <div class="p-term" data-copy="{safe}">{safe}</div>{link}</div>"""


def note(step, text):
    return f'<div class="cr-note" data-reveal="{step}"><span>{text}</span></div>'


# 先看整条路线，再圈出改功能前约好的停顿。
tasks = [
    (WINDOW + LENS, "复现问题"), (BOARD + PENCIL, "写测试"), (PAUSE, "等我确认"),
    (WINDOW + DIFF, "改功能"), (REPEAT, "重跑测试"), (WINDOW + EYE, "看页面"),
]
route = "".join(
    f'<div>{ARROW if i else ""}{sketch(art)}<strong>{title}</strong></div>'
    for i, (art, title) in enumerate(tasks)
)
page("p32", "按计划执行", "计划审完了，怎么让 GSD 开工？",
     "让 GSD 执行第一阶段的计划，改功能前先停下来等我确认",
     command("$gsd-execute-phase 1 --interactive", record("execute", "看当时的选项"))
     + f'<div class="cr-route" data-reveal="0">{route}</div>'
     + note(1, "测试没过，真是因为咱们要解决的那个问题吗？"),
     ["选 Execute，执行第一阶段的计划", "先确认测试为什么没过，再改功能、重测和验收"], layout="lesson-cover")


# 勾叉只按通过与失败分组，不代表测试的执行次序。
def results(count):
    def tick(i):
        ok = i < count
        color, fill = ("#15803d", "#e3f2e6") if ok else ("#ac3615", "#fce6dd")
        mark = 'M-7 0l5 6 10-13' if ok else 'M-6-6L6 6M6-6L-6 6'
        return f"""<g transform="translate({21 + i % 9 * 42} {21 + i // 9 * 43}) rotate({i % 5 * 3 - 6})"
          stroke="{color}" stroke-linecap="round" stroke-linejoin="round">
          <path d="M-15-14Q2-16 15-14L14 15Q1 14-15 15Z" fill="{fill}" stroke-width="2"/>
          <path d="{mark}" stroke-width="3.5" fill="none"/></g>"""
    return '<svg class="cr-tests" aria-hidden="true" viewBox="0 0 378 85">' + "".join(tick(i) for i in range(18)) + '</svg>'


old_full = "../02-build-workflow/external/json-diff/03-both-invalid.png"
old = "../02-build-workflow/external/json-diff/03-both-invalid-detail.png"
page("p34", "按计划执行", "测试没过，GSD 在等我确认什么？",
     "两边都只填一个左花括号，看看测试能不能查出右边少了一条报错",
     f"""<div class="cr-check" data-reveal="0">
       <div><strong>改之前的页面</strong>
         <a href="{old_full}" title="查看完整截图"><img src="{old}" alt="两边都只输入了左花括号，只有左边报错"></a>
       </div>
       {sketch(CODE + LENS)}
       <div><strong>第一次跑测试</strong>{results(4)}
         <div class="cr-score"><b>4 条通过</b><em>14 条没过</em></div>
       </div>
     </div>
     <div class="cr-decision" data-reveal="1">
       <div>{record("failed", "看这条测试")} <span>左边报错，<em>右边没报错</em></span></div>
       {ARROW}<div>{sketch(PERSON)}<b>问题找对了，继续改</b></div>
     </div>""",
     ["对照旧页面和第一次测试结果", "查清失败原因，允许修改"])


page("p35", "检查改动", "改完了，怎么知道改对了？",
     "改前改后都用同一套测试，要求左右两边各报一个错",
     f"""<div class="cr-retest" data-reveal="0">
       <div><strong>改之前</strong>{results(4)}
         <b>4 / 18 通过</b><div>只有左边报错</div>
       </div>
       <div class="cr-again">{sketch(REPEAT)}<strong>原样再跑一遍</strong></div>
       <div><strong>改之后</strong>
         <div class="cr-question">这次能查到几条报错？</div>
         <div data-reveal="1">{results(18)}
         <b>18 / 18 通过</b><div>左右两边都报错</div></div>
       </div>
     </div>
     <div class="cr-follow" data-reveal="1">{record("checked", "看复查结果")}
        <span>原来的比较功能也通过了检查</span></div>""",
     ["按原来的要求重跑", "看同一条测试和原有功能的结果"])


# 用原图中差异数所在的局部作对照，点开仍能看见当时的两个输入框。
def frame(step, key, title, left, right, conclusion):
    def side(name, value):
        bad = value == "{"
        mark = '<path d="M5 5L21 21M21 5L5 21"/>' if bad else '<path d="M3 14l7 7L23 5"/>'
        return f"""<span class="{'cr-wrong' if bad else 'cr-ok'}">{name}
            <code>{value}</code><svg viewBox="0 0 26 26" aria-hidden="true">{mark}</svg></span>"""

    src = f"external/run/{key}.png"
    return f"""<div>{ARROW if step else ""}<strong>{title}</strong>
        <div class="cr-sides">{side("左", left)}{side("右", right)}</div>
        <div data-reveal="{step}">
          <a class="cr-crop" href="{src}"><img src="external/run/{key}-result.png" alt="{title}，{conclusion}"></a>
          <div>{conclusion}</div>
        </div></div>"""


valid = '{"n":2}'
page("p36", "检查改动", "只改好右边，哪句提示该消失？",
     "上一次比较，左边是 1，右边是 2，差了 1 处",
     '<div class="cr-film">'
     + frame(0, "both", "两边都输错", "{", "{", "两边都报错，保留旧结果")
     + frame(1, "right", "只改好右边", "{", valid, "只剩左边报错，提示还在")
     + frame(2, "fixed", "左边也改好", valid, valid, "重新比较，提示消失")
     + '</div>', ["先看两条报错和旧结果", "只改右边，检查旧结果提示", "两边都改好，差异归零"])


def device(key, label, alt):
    src = f"external/run/{key}.png"
    return f"""<div class="cr-{key}"><strong>{label}</strong>
        <a href="{src}"><img src="{src}" alt="{alt}">
          <svg class="cr-ring" viewBox="0 0 160 110" aria-hidden="true">
           <path d="M117 10C66-6 2 15 6 58S100 121 142 81S115 2 78 9"/>
          </svg>
        </a></div>"""


page("p37", "人工验收", "测试都过了，窄屏上看得清吗？",
     "换一组数据，把窗口缩到 360 像素宽，看看右边的名字和年龄",
     f"""<div class="cr-widths" data-reveal="0">
       {device("desktop", "宽屏", "宽屏下右边能看到 name 和 age")}
       {ARROW}
       {device("phone", "窄屏", "窄屏下右边只露出一条边，名字和年龄被挡住")}
     </div>
     <div class="cr-verdict" data-reveal="1">
       <span>GSD 最初说，拖一下就能看全</span>{ARROW}
       <span>我试了新旧两个版本，<em>拖了也不一定能看全</em></span>
       {record("recheck", "看我的反馈")}
     </div>""",
     ["比较同一张图在宽屏和窄屏上的显示", "对照两个版本，纠正验收记录"])


page("p40", "人工验收", "新功能改好了，老问题怎么算？",
     "用 GSD 逐项验收，把试过的结果和没解决的问题都记下来",
     command("$gsd-verify-work 01")
     + f"""<div class="cr-end">
       <div>{sketch(PERSON)}<strong>旧结果提示</strong>
         <div data-reveal="0">差异数上方能看到，<b>通过</b><div>{record("reply", "看第一条回复")}</div></div></div>
       <div>{ARROW}{sketch(PAUSE)}<strong>窄屏显示</strong>
         <div data-reveal="1">右边看不全，<em>没通过</em><div>记下来，单独修</div></div></div>
       <div>{ARROW}{sketch(BOARD + PENCIL)}<strong>验收记录</strong>
         <div data-reveal="2"><b>6 项通过</b>，<em>1 项有问题</em><div>{record("report", "看第二条回复和记录")}</div></div></div>
     </div>""" + note(2, "验收做完了，这个阶段还没通过"),
     ["确认旧结果提示的位置和文字", "保留窄屏问题，单独跟进", "核对验收记录和阶段结果"])

# 第二部分。图中的命令只用于回顾，实际操作仍从各节原来的入口进入。
RECAP = "第六章回顾"
FOLDER = """
<g transform="rotate(-5 109 91)">
 <path fill="#f2c577" d="M20 44L74 43 91 57 192 58 186 146 21 148Z"/>
 <path fill="#c6e5fd" d="M64 27L164 15 174 115 69 130Z"/>
 <path fill="#fffef9" d="M43 15L141 20 137 113 39 107Z"/>
 <path stroke="#6083a5" stroke-width="5" d="M59 36l58 3M58 51l42 2"/>
 <path fill="#ffe3a6" d="M24 148L37 72Q104 68 202 73L187 148Z"/>
 <path stroke="#8b5a28" stroke-width="6" d="M98 100l27 1m-14-13 1 26m-9-9 9 10 11-10"/>
</g>"""
TALK = """
<path fill="#edeafb" d="M17 27Q18 19 28 19L133 17Q144 17 145 28L144 90 84 91 54 114 58 91 18 89Z"/>
<path d="M44 43l73-1m-72 21h36" stroke="#5a51d1" stroke-width="6"/>
<path fill="#fffef9" d="M91 69Q94 61 102 62L198 64 201 130 170 131 174 151 146 130 90 128Z"/>
<path stroke="#168260" stroke-width="7" d="M125 94l13 13 26-28"/>"""
THINKING = """
<g transform="rotate(-6 106 90)">
 <path fill="#ffe2b8" d="M76 93v27l32 9 2-35Z"/>
 <path fill="#9fdcc7" d="M29 154q1-36 45-45 17 23 37 0 39 8 44 44Z"/>
 <path fill="#ffe2b8" d="M48 59Q46 15 94 14q45 0 42 46c20-7 18 22-2 21-7 35-70 35-82-1-18 2-24-29-4-21Z"/>
 <path fill="#384f6a" d="M47 66Q13 24 62 18 86-3 116 17q41-5 20 48l-13-28q-18 23-61 13l-10 17Z"/>
 <path d="M76 69v5m33-9v4m-17 25q5-5 12-3M64 60l14-4m24-1 14 4"/>
 <path fill="#ffe2b8" d="M97 154l8-31-7-13q-2-8 6-4l6 6 6-22q6-5 7 3l-1 12q16-2 11 14l-10 13-3 22Z"/>
 <path fill="#7dc7b4" d="M90 155l9-24 28 5-3 21"/>
</g>
<path stroke="#ac3615" stroke-width="7" d="M161 41c-4-32 48-30 34-2-5 10-17 10-16 23m0 15 1 1"/>
<path stroke="#98631c" stroke-width="4" d="M146 12l5 9m52 32 10 5"/>"""
BUBBLE = """<svg viewBox="0 0 450 145" preserveAspectRatio="none" aria-hidden="true">
 <path d="M16 6Q200 0 433 7Q444 8 444 23L442 102Q443 116 429 116L116 119 67 140 78 119 18 117Q6 116 6 99L5 22Q5 6 16 6Z"
 fill="#fffefa" stroke="#30465c" stroke-width="3.5" stroke-linejoin="round"/></svg>"""
page("p41", RECAP, "加一句提示，至于这么麻烦吗？",
     "咱们又改文档，又排任务，还写了 18 条测试",
     f"""<div class="rc-ask" data-reveal="0">
       <div class="rc-evidence">
         <a href="external/run/right.png"><img src="external/run/right-result.png"
           alt="只改好右边后，差异数上方仍有上次有效结果的提示"></a>
         <strong>页面上多了这一行</strong>
       </div>
       {sketch(THINKING)}
       <div class="rc-say"><div>{BUBBLE}<strong>输错了，就在图上方<br>加一句提示</strong></div>
       <div>直接跟 Codex 这么说，行吗？</div></div>
     </div>"""
     + note(1, "要是第一次就输错了，提示里该写什么？"),
     ["从改好的页面回看一句话请求", "试试第一次就输错"])


# 三种情况按条件对照。第一种是新页面，后两种才是一次连续操作。
def state_pic(left_ok, right_ok, has_result):
    def side(x, ok):
        color = "#15803d" if ok else "#ac3615"
        fill = "#e3f2e6" if ok else "#fce6dd"
        mark = "M-9 0l7 7 12-15" if ok else "M-7-7L7 7M7-7L-7 7"
        return f"""<g transform="translate({x} 59)" stroke="{color}">
          <path fill="{fill}" d="M-40-15L40-16 41 16-41 15Z"/>
          <path d="{mark}" stroke-width="5"/></g>"""

    if has_result:
        result = """<path fill="#ffe19a" stroke="#b57c24" stroke-width="2" d="M27 85L192 84 192 101 27 103Z"/>
          <path stroke="#98631c" stroke-width="3" d="M47 90v4m0 4v.1m15-4h102"/>
          <path d="M87 130h44m-22 0v-13h22m-22 13v13h22"/>
          <rect x="48" y="119" width="39" height="21" rx="5" fill="#cce5fb"/>
          <rect x="131" y="110" width="43" height="14" rx="4" fill="#f9d8c6"/>
          <rect x="131" y="136" width="43" height="14" rx="4" fill="#b3e2d8"/>"""
    else:
        result = """<path stroke="#acb2bc" stroke-width="2.5" stroke-dasharray="6 7"
          d="M28 91H192V145H28Z"/><path stroke="#909ba8" d="M99 119h22"/>"""
    return sketch(f"""<path fill="#d4e9fb" d="M13 12Q110 9 207 13L208 158 12 157Z"/>
      <path fill="#fffefa" d="M13 33L207 32 208 158 12 157Z"/>
      <path d="M26 23h.3m11 0h.3m11 0h.3" stroke-width="5"/>
      {side(63, left_ok)}{side(157, right_ok)}{result}""")


def condition(step, title, drawing, question, answer):
    return f"""<div><strong>{title}</strong>{drawing}
        <div>{question}</div><b data-reveal="{step}">{answer}</b></div>"""


page("p42", RECAP, "只说“输错就提醒”，漏了什么？",
     "同样是输错了，有时只要报错，有时还得提醒用户这是旧图",
     '<div class="rc-cases">'
     + condition(0, "第一次就输错", state_pic(True, False, False), "有上次的结果吗？", "只报右边的错，没有旧图")
     + condition(1, "比过一次，两边都改错", state_pic(False, False, True), "应该报几个错？", "左右各报一个，标明是旧图")
     + condition(2, "只改好右边", state_pic(False, True, True), "哪句话还得留着？", "左边还报错，旧图提示也要留")
     + '</div>' + note(2, "右边改好了，左边还错着，没法重新比"),
     ["新页面没有旧结果", "有旧图时分别报错", "分清右边的报错和旧图提示"])


cases = [
    ("比完再输错", "保留旧图，加提示"),
    ("两边都错", "各报各的错"),
    ("两边都改好", "重新比，撤掉提示"),
    ("第一次就错", "只报错，没有旧图"),
]
rows = "".join(
    f'<div><span>{number}</span>{action}<i>→</i>{outcome}</div>'
    + ('<b data-reveal="2">只改好右边，左边报错和旧图提示都留着</b>' if number == 2 else "")
    for number, (action, outcome) in enumerate(cases, 1)
)
page("p43", RECAP, "一句话，怎么变成了四条验收案例？",
     "先试原来的页面，弄清楚哪些功能已经有了，哪些还要补",
     f"""<div class="rc-spec">
       <div data-reveal="0"><strong>改之前，两边都输错</strong>
         <a href="{old_full}" title="查看完整截图"><img src="{old}" alt="旧页面只显示左边的报错，下方仍有一处差异"></a>
         <div>旧图还在，却没标明是上次的</div>
         <div>两边都错，却<em>只报了左边</em></div>
       </div>
       <div class="rc-write">{ARROW}{sketch(BOARD + PENCIL)}{ARROW}
         <strong>补进原来的规范</strong>
         <div>保留旧图的做法不变</div><b>加提示，分开报错</b>
       </div>
       <div class="rc-list">
         <strong>把操作和结果写在一起</strong>
         <div class="rc-sample">同样是右边输错，<br>之前比没比成功，有什么区别？</div>
         <div data-reveal="1">{rows}</div>
       </div>
     </div>""",
     ["对照旧页面，找出两处要改的地方", "把四种情况写进验收文档", "第二条要写到只改好右边那一步"])


# 回顾命令时只保留名称。最后一页沿用同一组位置，把命令换成开发时要回答的问题。
workflow = [
    (CODE + LENS, "调查项目", "map-codebase", "原来能做什么？"),
    (FOLDER, "导入规范", "ingest-docs", "这次改什么？"),
    (TALK, "讨论做法", "discuss-phase", "怎样算改对？"),
    (BOARD + PENCIL, "排任务", "plan-phase", "先做哪一步？"),
    (WINDOW + DIFF, "改代码", "execute-phase", "按要求改了吗？"),
    (WINDOW + EYE, "验收成果", "verify-work", "实际用着怎样？"),
]


def workflow_row(questions=False):
    items = []
    for i, (art, title, name, question) in enumerate(workflow):
        detail = f'<strong>{title}</strong><code>{name}</code>'
        if questions:
            detail = f'<code class="rc-tool">{name}</code><strong data-reveal="1">{question}</strong>'
        items.append(f'<div>{ARROW if i else ""}{sketch(art)}{detail}</div>')
    return '<div class="rc-six" data-reveal="0">' + ''.join(items) + '</div>'


BRACE = """<svg viewBox="0 0 340 25" aria-hidden="true" preserveAspectRatio="none">
 <path d="M3 3Q4 13 18 12L152 11Q167 11 170 22Q175 11 190 12L322 12Q336 12 337 3"
 stroke="#9c8b66" stroke-width="3" fill="none" stroke-linecap="round"/></svg>"""
page("p44", RECAP, "这一路，GSD 帮了什么忙？",
     "先把新要求写进原来的规范，再让 GSD 照着排任务、改代码、记结果",
     workflow_row()
     + f"""<div class="rc-stops">
       <div data-reveal="0">{BRACE}7 份文件一起导，卡住了<br><b>列张清单，选 4 份导入</b></div>
       <div data-reveal="1">{BRACE}按第二条验收检查计划<br><b>有没有测“只改好右边”？</b></div>
       <div data-reveal="2">{BRACE}改前确认右边漏报<br><b>验收时，窄屏那项记为没通过</b></div>
     </div>""",
     ["从调查代码到导入规范", "拿验收案例检查计划", "确认失败原因，核实验收结果"])


TYPO = """
<g transform="rotate(-5 110 85)">
 <path fill="#fffefa" d="M28 31L170 30 173 140 26 143Z"/>
 <path fill="#ffe5a0" stroke="#98631c" stroke-width="2" d="M69 21l60 1 2 21-63-2Z"/>
 <path stroke="#6685a0" stroke-width="5" d="M49 63l88-1m-89 26h29m42 0h24m-95 27 72-1"/>
 <path stroke="#ac3615" d="M88 81l16 16m0-16L88 97M117 78C99 52 55 99 96 106Q130 110 118 79"/>
</g>""" + PENCIL
EXPORT = WINDOW + """
<path d="M42 72h40v43H42Zm44 21h16m-2-20v42m0-42h18m-18 42h18"/>
<circle cx="160" cy="109" r="49" fill="#bce5d6"/>
<path d="M160 77v41m-16-16 16 16 16-16m-42 17v14h52v-14" stroke-width="6"/>"""


def scope(step, art, name, question, answer):
    return f"""<div>{sketch(art)}<strong>{name}</strong>
        <div data-reveal="{step}"><div>{question}</div><b>{answer}</b></div></div>"""


page("p45", RECAP, "每次改代码，都要走完这一套吗？",
     "先想想，万一改错了，会影响什么？",
     '<div class="rc-scope">'
     + scope(0, TYPO, "改一个错别字", "只改了那个字吗？", "看一眼改动，再读一遍")
     + scope(1, state_pic(False, True, True), "加一句旧图提示", "只改好右边，提示还在吗？", "写清几种情况，逐个试")
     + scope(2, EXPORT, "假如再加个导出按钮", "输错时，能导出旧图吗？", "先定规则，再分步做、逐项验")
     + '</div>' + note(2, "影响越大，动手前就越要想清楚怎么验"),
     ["一个错字，直接核对", "提示跟着输入变，要多试几步", "加新功能前先问清影响"])


page("p46", RECAP, "换个工具，还能这样开发吗？",
     "GSD 是工具。换了工具，咱们照样能按规范开发和验收",
     '<div class="rc-takeaway">' + workflow_row(questions=True)
     + f"""<div class="rc-transfer">
       <strong class="rc-puzzle">假如加个导出按钮，怎么知道它导出的是新图？</strong>
       <div data-reveal="1">
         <strong>假如规定，输入有错就不能导出</strong>
         <div class="rc-try">
           <span>只改好右边　<em>还不能导出</em></span>{ARROW}
           <span>两边改好，重新比完　<b>能导出新图</b></span>
         </div>
       </div>
     </div>
     <div class="rc-chapters" data-reveal="2">
       <div><span>第四章</span>写下要求和验收案例</div>
       <div><span>第五章</span>让 Codex 按规范做出功能</div>
       <div><span>第六章</span>更新规范，用 GSD 做增量开发</div>
     </div><div class="rc-sdd" data-reveal="2">{BRACE}
       <strong>SDD · 规范驱动开发</strong>
       <div>先写清楚要做成什么样，开发和验收都用同一份要求</div>
     </div></div>""",
     ["回看这次用过的工具", "拿掉命令，留下六个问题", "把第四到第六章连起来看"])


lesson.write()
