#!/usr/bin/env python3
"""6.1 已有规范，为什么还要再接一套框架：页面源，生成 lesson.js；连贯内容以分镜为准。

分镜见 ../STORYBOARD.md；页面登记、章节地图、外部截图与重画图内联见 courseware/ch06/tools/lessonkit.py。
口播在 script.json；生成前先修改这些源文件。
首次接入与映射见 p06；p07 抽查调查结果，p08–p10 从旧图引出新需求。
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "tools"))
from lessonkit import Lesson, pop, ref, repro, shot  # noqa: E402

GSD_REPO = "https://github.com/open-gsd/gsd-core"
GSD_TAG = "v1.24.0"
GSD_SHA = "9302bb79b05978f2f061cbaf0cfe4e9929dac960"

lesson = Lesson(
    __file__, "6.1", "已有规范，为什么还要再接一套框架",
    summary="先用一页回顾第 4、5 章已经是规范驱动，再认清 GSD 是用来接手已有规范的社区实现，立住不能另起规划覆盖已有文档的边界。",
    prep=[
        "在通过第 5 章验收的 JSON Crack 课程副本上确认 git status --short 无未提交改动，docs/specs/ 五份规范齐全。",
        "确认本机 node --version 为 v24+、npm --version 为 10+，满足 @opengsd/gsd-core@1.24.0 的运行门槛。",
        "开录前单独检查 npx @opengsd/gsd-core@1.24.0 --codex --local 的写入目录与权限声明，不在上屏命令中改用 @latest。",
        "若当前录制环境 Sub-agent 派发受限，提前备好标明来源的回放记录，并在口播中如实区分实际派发与降级观察。",
    ],
)
scene = lesson.scene


# ---------- 开篇 ----------
SPEC_PAGES = """
<path fill="#e6dfce" d="M37 29L148 13l18 136-110 14Z"/>
<path fill="#fffdf6" d="M47 20L159 12l10 140-111 5Z"/>
<path fill="#fffef9" d="M62 14Q99 13 152 17l23 24-5 119-112-4Z"/>
<path fill="#ede7d8" d="M152 17l-2 24h25Z"/>
<path d="M80 40l47 1M79 52l55 1" stroke-width="5"/>
<path d="M79 76l70 2M78 90l60 2M77 105l67 2M77 120l46 1M76 135l33 1"/>
<g transform="rotate(34 173 96)">
  <path fill="#ffcf6d" d="M164 36h18v100l-9 21-9-21Z"/>
  <path fill="#ef9e88" d="M164 51V37q8-6 18 0v14Z"/>
  <path fill="#fff4cf" d="M164 136l9 21 9-21Z"/>
  <path d="M173 57v78m-2 16h4"/>
</g>
"""

DIFF_WINDOW = """
<path fill="#fffef9" d="M18 23Q100 21 203 23q8 0 8 9l-1 112q0 8-9 8L18 151q-9 0-9-9L8 32q0-9 10-9Z"/>
<path fill="currentColor" opacity=".12" d="M9 24h201v28H9Z"/>
<path d="M9 52q102-2 201 0M22 38h1m10 0h1m10 0h1" stroke-width="4"/>
<path fill="#ffe1db" stroke="none" d="M23 66h173v30H23Z"/>
<path fill="#d9f1df" stroke="none" d="M23 102h173v30H23Z"/>
<g stroke="none" font-weight="600">
  <text x="63" y="44" fill="currentColor" font-size="18">JSON Diff</text>
  <g font-family="monospace" font-size="21">
    <text x="33" y="88" fill="#a43d36">− age: 20</text>
    <text x="33" y="124" fill="#176543">+ age: 21</text>
  </g>
</g>
"""

CHANGE_NOTE = """
<g transform="rotate(8 228 35)">
  <path fill="#ffe487" stroke="#996b20" d="M182 8h91l-1 51-15 13h-75Z"/>
  <path fill="#f9c44f" stroke="#996b20" d="M257 72V58h15Z"/>
  <text x="194" y="46" stroke="none" fill="#634309" font-size="22" font-weight="700">新需求</text>
</g>
<g transform="rotate(-5 220 125)">
  <path fill="#fffef9" d="M184 87h78v81h-78Z"/>
  <path fill="#98d4ba" d="M205 82h35v12h-35Z"/>
  <path d="M196 109l5 5 10-12m-15 26 5 5 10-12m-15 26 5 5 10-12M221 110h29m-29 19h23m-23 19h27"/>
</g>
"""

FLOW_ARROW = """
<svg class="ch6-intro-arrow" viewBox="0 0 120 50" aria-hidden="true">
  <path d="M5 33Q56 3 113 28M94 10l19 18-25 8" stroke="currentColor"
        fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
"""


def intro_stage(chapter, caption, drawing, width=220):
    return f"""
    <div class="ch6-intro-stage">
      <span>第 {chapter} 章</span>
      <svg viewBox="0 0 {width} 180" aria-hidden="true" stroke="currentColor"
           stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" fill="none">
        {drawing}
      </svg>
      <strong>{caption}</strong>
    </div>"""


scene(
    id="p01", segment="开篇", layout="lesson-cover",
    label="用 GSD 管理需求变更", title="用 GSD 管理需求变更",
    lead="前两章，我们写好了规范，做出了 JSON Diff；这一章，我们用 GSD 按新需求改代码、做测试",
    html=(
        '<div class="ch6-intro"><div data-reveal="0">'
        + intro_stage(4, "写好规范", SPEC_PAGES)
        + FLOW_ARROW
        + intro_stage(5, "做出功能", DIFF_WINDOW)
        + '</div><div data-reveal="1">'
        + FLOW_ARROW
        + intro_stage(6, "改代码、做测试", DIFF_WINDOW + CHANGE_NOTE, 280)
        + '</div></div>'
    ),
    steps=["前两章做出了 JSON Diff", "按新需求改代码、做测试"],
)

BLUE_SPEC = """
  <g stroke="#5284bd" stroke-width="2.5">
    <rect x="55" y="33" width="124" height="155" rx="8" fill="#d5e8ff" transform="rotate(-13 117 110)"/>
    <g transform="rotate(-5 138 105)">
      <rect x="76" y="18" width="124" height="165" rx="8" fill="white"/>
      <path d="M96 46h50" stroke-width="9"/>
      <path d="M96 70h82 M96 86h68 M96 102h78 M96 118h52 M96 134h70 M96 150h48" stroke="#a6c4e9" stroke-width="5"/>
    </g>
  </g>
"""
CHECKLIST = """
  <g transform="rotate(8 198 136)">
    <rect x="141" y="72" width="114" height="130" rx="9" fill="#effbf6" stroke="#238975" stroke-width="2.5"/>
    <rect x="173" y="64" width="50" height="16" rx="5" fill="#238975"/>
    <path d="M158 107l6 6 12-15 M158 139l6 6 12-15 M158 171l6 6 12-15" stroke="#138467" stroke-width="5" fill="none"/>
    <path d="M190 107h46 M190 139h39 M190 171h44" stroke="#87bbae" stroke-width="6"/>
  </g>
"""


def sketch(drawing):
    return f"""<svg class="ch6-sketch" viewBox="0 0 300 220" aria-hidden="true"
        stroke-linecap="round" stroke-linejoin="round">{drawing}</svg>"""


scene(
    id="p01a", segment="开篇",
    label="JSON Diff 是怎么做出来的？",
    title="JSON Diff 是怎么做出来的？",
    lead="",
    html=(
        '<div class="ch6-recap ch6-keep-lit">'
        '<div data-reveal="0"><b>第 4 章</b><h3>先想清楚要做什么</h3>'
        f'<div class="ch6-recap-art">{sketch(BLUE_SPEC + CHECKLIST)}</div>'
        '<div>写了 5 份规范文档<br>准备了 20 组例子</div></div>'
        '<div class="ch6-recap-arrow" data-reveal="1">照着做'
        '<svg viewBox="0 0 120 38" aria-hidden="true"><path d="M5 28 Q56 1 113 26 M98 9 L113 26 L91 31" '
        'fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></div>'
        '<div data-reveal="1"><b>第 5 章</b><h3>再动手把它做出来</h3>'
        '<div class="ch6-recap-art"><div class="ch6-example"><img src="external/json-diff-c03.png" '
        'alt="JSON Diff 结果：删除 active，新增 role，age 改为 21">'
        '<svg viewBox="0 0 508 208" aria-hidden="true"><path d="M389 102C357 104 353 141 403 142S470 97 392 100" '
        'fill="none" stroke="#b35616" stroke-width="3" stroke-linecap="round"/></svg></div></div>'
        '<div>做出了 JSON Diff<br>用这些例子检查结果</div></div></div>'
    ),
    steps=["第 4 章：先想清楚要做什么", "第 5 章：再动手把它做出来"],
)


# ---------- 认清 SDD 与 GSD ----------
WRITE_SPEC = BLUE_SPEC + """
<g transform="rotate(35 203 105)" stroke="#815421" stroke-width="3">
  <path d="M190 37h26v125l-13 27-13-27Z" fill="#ffcf62"/>
  <path d="M190 53h26V37h-26Z" fill="#ff9584"/>
  <path d="M190 162h26l-13 27Z" fill="#ffedcd"/>
  <path d="M203 64v92M203 183v4" stroke-width="5"/>
</g>"""
EDITOR = """
<g stroke="#374b64" stroke-width="4">
  <rect x="25" y="32" width="210" height="149" rx="10" fill="#fff"/>
  <path d="M26 62h208"/>
  <path d="M46 47h1m14 0h1m14 0h1" stroke-width="8"/>
</g>
<g stroke-width="8">
  <path d="M49 84h36m-36 66h22" stroke="#8664aa"/>
  <path d="M103 84h65M70 106h35M70 128h78" stroke="#398ab1"/>
  <path d="M121 106h61" stroke="#149371"/>
</g>"""
SMALL_SPEC = f'<g transform="translate(155 96) scale(.57)">{BLUE_SPEC}</g>'
VERIFY = f'<g transform="translate(-125 -54) scale(1.28)">{CHECKLIST}</g>'

scene(
    id="p02", segment="认清 SDD 与 GSD",
    label="我们用的这种开发方法，叫什么？",
    title="我们用的这种开发方法，叫什么？",
    lead="",
    html=f"""
    <div class="ch6-method ch6-keep-lit">
      <div data-reveal="0">{sketch(WRITE_SPEC)}<strong>写清楚要求</strong>要做成什么样？</div>
      <div data-reveal="1">{FLOW_ARROW}</div>
      <div data-reveal="1">{sketch(EDITOR + SMALL_SPEC)}<strong>照着要求写代码</strong>怎么把它做出来？</div>
      <div data-reveal="1">{FLOW_ARROW}</div>
      <div data-reveal="1">{sketch(VERIFY + SMALL_SPEC)}<strong>对照要求验收</strong>做出来的对不对？</div>
      <div class="ch6-method-name" data-reveal="2">
        <svg viewBox="0 0 960 42" aria-hidden="true">
          <path d="M4 3Q4 23 32 21L455 20Q478 20 480 39Q483 20 509 20L931 21Q955 21 956 3"
                stroke="#ad792e" fill="none" stroke-width="3" stroke-linecap="round"/>
        </svg>
        <strong>规范驱动开发（SDD）</strong>Spec-Driven Development
      </div>
    </div>""",
    steps=["写清楚要求", "写代码和验收都用同一份规范", "规范驱动开发（SDD）"],
)

def work_routes():
    person = """<path fill="#91c7ef" d="M7 62Q6 37 29 37T54 61Z"/>
      <circle cx="29" cy="23" r="18" fill="#ffdeb1"/>
      <path fill="#36485e" d="M10 23Q6 3 28 4Q48 1 48 23L34 13Q29 19 10 23Z"/>
      <path d="M24 24v2m12-3v2m-11 6q5 4 9-1"/>
      <path fill="#d4ecff" d="M41 34L69 31L72 60L44 63Z"/><path d="M48 42l14-2m-13 9 14-2"/>"""
    notes = """<path fill="#ffda80" d="M3 13L34 6L41 39L10 44Z"/>
      <path fill="#f2b29b" d="M42 6L74 13L68 45L36 38Z"/>
      <path fill="#a8dfce" d="M23 29L55 26L58 59L25 62Z"/>
      <path d="M11 21l16-4m21 0 15 4M30 40l16-2m-15 9 11-1"/>"""
    plan = """<path fill="#fffdf7" d="M14 6L64 5L65 61L13 62Z"/>
      <path fill="#ffda80" d="M26 3H51V13H26Z"/>
      <path d="M36 23h20M36 38h19M36 52h20"/>
      <path stroke="#167460" d="M21 22l4-3v7m-4 11q1-6 6-3t-6 7h7m-7 8q9-3 4 3 6 4-4 5"/>"""
    laptop = """<path fill="#a6cff7" d="M9 52L10 10L67 9L69 52Z"/>
      <path fill="#fffdf7" d="M3 52H75L70 59H9Z"/>
      <path d="M28 23l-9 8 10 7m20-15 9 7-9 8M42 19l-7 23"/>"""
    check = """<circle cx="32" cy="27" r="22" fill="#d1eee6"/>
      <path fill="#ffda80" d="M45 44L52 37L71 55L64 62Z"/>
      <path stroke="#10755a" stroke-width="5" d="M20 27l9 8 15-17"/>"""
    book = """<path fill="#ffda80" d="M9 7L59 5L61 61L10 62Z"/>
      <path fill="#fffdf7" d="M14 9L55 7L56 57L15 59Z"/>
      <path d="M7 18h11M7 32h11M7 46h11M25 19h21M25 30h17"/>
      <path fill="#f6a584" d="M36 52L39 41L66 14L74 22L46 49Z"/>"""
    moon = '<path fill="#ffda80" d="M45 6A28 28 0 1 0 66 46Q29 49 45 6Z"/><path d="M59 8v13m-6-6h12"/>'
    sun = '<circle cx="39" cy="33" r="18" fill="#ffce61"/><path d="M39 2v7m0 48v7M8 33h7m48 0h7M17 11l6 6m32 32 6 6M17 55l6-6m32-32 6-6"/>'

    def icon(art):
        return (f'<svg viewBox="0 0 78 66" fill="none" stroke="#293c50" stroke-width="2.8" '
                f'stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">{art}</svg>')

    def stop(art, label, wide=False):
        return f'<div class="route-stop{" route-pair" if wide else ""}">{art}<b>{label}</b></div>'

    return f"""
    <div class="ch6-work-plan ch6-keep-lit">
      <div class="ch6-plan-answer" data-reveal="0">
        <p>照着规范写代码、验结果，我们已经会了</p>
        <strong>有了 GSD，就不用每次都从头安排工作了</strong>
      </div>
      <div class="work-route" data-reveal="0">
        <b>以前<br>我们自己安排</b>
        {stop(icon(person), "我们定要求")}
        {stop(icon(notes), "怎么拆任务？")}
        {stop(icon(plan), "先做哪一个？")}
        {stop(icon(laptop), "让 Codex 写代码")}
        {stop(icon(check), "怎么查结果？")}
        {stop(icon(book), "做到哪了？")}
      </div>
      <div class="work-route with-gsd" data-reveal="1">
        <b>现在<br>GSD 帮忙安排</b>
        {stop(icon(person), "我们定要求")}
        {stop(icon(plan), "GSD 拆任务、排顺序", True)}
        {stop(icon(laptop) + icon(check), "Codex 按计划做、照要求查", True)}
        {stop(icon(book), "GSD 记进度")}
      </div>
      <div class="work-next" data-reveal="2">
        <div>{icon(moon)}今天先到这儿<b>✓ 第 1 项　✓ 第 2 项　□ 第 3 项</b></div>
        <span aria-hidden="true"></span>
        <div>{icon(sun)}明天看记录，<strong>从第 3 项接着做</strong></div>
      </div>
    </div>"""


scene(
    id="p03", segment="认清 SDD 与 GSD",
    label="已经会用 SDD 了，为什么还需要 GSD？",
    title="已经会用 SDD 了，为什么还需要 GSD？",
    lead="",
    html=work_routes(),
    steps=["我们自己安排", "GSD 帮忙安排", "明天从哪儿接着做？"],
)

P03A_STEPS = [
    ("商量好", "Discuss", "时间戳不同，算不算差异？",
     '<path fill="#a8dcd6" d="M7 8L49 6Q54 6 54 12V34H25L13 44V34H6Z"/>'
     '<path d="M15 18H42M16 25H30"/><path fill="#ffdf91" d="M34 25L68 26V49H62L63 57L51 49H33Z"/><path d="M41 37H59"/>'),
    ("拆任务", "Plan", "先读配置，再改比较逻辑，最后补测试",
     '<path fill="#fffdf7" d="M14 8L59 6L61 55L16 57Z"/><path fill="#ffda80" d="M26 4H47V14H26Z"/>'
     '<path d="M35 23H51M35 34H52M35 45H48"/><path stroke="#087967" d="M21 22l3 3 6-7M21 33l3 3 6-7M22 44l3 3 6-7"/>'),
    ("写代码", "Execute", "只跳过时间戳，其他字段照常比",
     '<path fill="#bcdafa" d="M9 45L10 9L62 8L63 45Z"/><path fill="#fffdf7" d="M3 45H69L63 53H10Z"/>'
     '<path d="M26 20L18 27L26 34M46 20L54 27L46 34M39 17L33 37"/>'),
    ("做检查", "Verify", "时间戳忽略了，价格变了还能查出来吗？",
     '<path fill="#ffc78d" d="M42 39L48 33L66 51Q67 58 59 58Z"/><circle cx="30" cy="25" r="21" fill="#fffdf7"/>'
     '<path stroke="#087967" stroke-width="4" d="M19 25L27 33L41 17"/>'),
    ("交付", "Ship", "两项都通过了，再提交改动",
     '<path fill="#ffda91" d="M9 16L35 4L62 15V44L36 57L9 44Z"/><path d="M9 16L36 28L62 15M36 28V57M22 10L49 22V32"/>'
     '<circle cx="56" cy="44" r="13" fill="#087967"/><path stroke="white" d="M49 44L54 49L63 39"/>'),
]


def p03a_flow():
    actions = "".join(
        f'<div class="gsd-action" data-reveal="{i}">'
        f'<svg aria-hidden="true" viewBox="0 0 72 62">{icon}</svg>'
        f'<b>{i} {name}</b><small>{term}</small></div>'
        for i, (name, term, _, icon) in enumerate(P03A_STEPS, 1)
    )
    lines = "".join(
        f'<span data-reveal="{i}">{line}</span>'
        for i, (_, _, line, _) in enumerate(P03A_STEPS, 1)
    )
    records = "".join(
        f'<span data-reveal="{i}">{name}</span>'
        for i, name in enumerate(("讨论记录", "任务清单", "完成记录", "检查结果"), 1)
    )
    return (
        '<div class="p03a-loop">'
        f'<div class="gsd-lines">{lines}<span data-reveal="6">下一个功能，再从商量开始</span></div>'
        f'<div class="gsd-actions">{actions}</div>'
        '<div class="gsd-back" data-reveal="4">没过，改了再查</div>'
        f'<div class="gsd-records">{records}</div>'
        '<div class="gsd-takeaway" data-reveal="6">每一步都写下来，换个 AI 也能接着干</div>'
        '</div>'
    )


scene(
    id="p03a", segment="认清 SDD 与 GSD", layout="evidence-scene",
    label="官方仓库怎么定位 GSD Core",
    title="官方仓库怎么定位 GSD Core？",
    lead="假如要让 JSON Diff 忽略时间戳，GSD 会怎么做？",
    html=(
        '<div class="p03a-grid">'
        '<div class="p03a-shot">'
        + shot(
            "external/github-gsd-core-overview.png",
            "github.com · open-gsd/gsd-core · v1.24.0",
            "GSD Core 官方 README 中 What is GSD Core 与 How it works 截图",
            height=356,
            reveal=0,
        )
        + '</div>'
        + p03a_flow()
        + '</div>'
        '<div class="p-bar is-light" data-reveal="6">本章用 <b>v1.24.0</b>，只走一轮，做一次小改动</div>'
    ),
    steps=["看官方 README"] + [step[0] for step in P03A_STEPS] + ["换个 AI 怎么接着做"],
    refs=[
        ref("GSD Core 官方 README", f"{GSD_REPO}/tree/{GSD_SHA}#what-is-gsd-core", "官方说明"),
    ],
)

def age_spec(caption, step):
    return f"""
    <div class="ch6-age-paper" data-reveal="{step}">
      <small>{caption}</small>
      <strong><code>age</code> 20 → 21</strong>
      <p>结果里<span class="ch6-age-rule">要标出 <code>age</code> 的变化</span></p>
    </div>
    """


scene(
    id="p04", segment="认清 SDD 与 GSD",
    label="原来的规范还算数吗",
    title="用上 GSD，原来的规范还算数吗？",
    lead="算数。SDD 和 GSD 不冲突，GSD 照着原规范安排工作。",
    html=f"""
    <div class="ch6-age-layout ch6-keep-lit">
      {age_spec("第四章定好的要求", 0)}
      <span class="ch6-age-arrow" aria-hidden="true" data-reveal="1">⟶</span>
      <div class="ch6-age-task" data-reveal="1">
        <small>GSD 的待办</small>
        <p>□ 把这个例子写成自动化测试</p>
      </div>
      <span class="ch6-age-emphasis" data-reveal="2" aria-hidden="true"></span>
    </div>
    """,
    steps=["看原规范", "照着要求排任务", "计划写错了，改哪边？"],
)

scene(
    id="p04a", segment="认清 SDD 与 GSD",
    label="新项目还要手建五份文档吗",
    title="新项目用 GSD，还要自己建五份文档吗？",
    lead="不用逐份建。你定要求，GSD 帮你整理。",
    html=f"""
    <div class="ch6-age-layout ch6-age-conversation ch6-keep-lit">
      <div class="ch6-age-chat">
        <p data-reveal="0"><b>我</b>我想比较两份 JSON，看看哪里变了</p>
        <p class="ch6-age-question" data-reveal="1"><b>GSD</b>年龄从 20 变成 21，结果该怎么显示？</p>
        <p data-reveal="2"><b>我</b>标出 <code>age</code>，让我看见它从 20 变成了 21</p>
      </div>
      <span class="ch6-age-arrow" aria-hidden="true" data-reveal="3">⟶</span>
      {age_spec("我们定下的要求", 3)}
    </div>
    """,
    steps=["说说想做什么", "问具体一点", "说清想看到的结果", "写下要求，一起确认"],
)


# ---------- 第一次上手 ----------
SEARCH = EDITOR + """
<g stroke="#88501a" fill="none">
  <path d="M223 151l43 43" stroke-width="18"/>
  <circle cx="193" cy="121" r="47" fill="#ffdf84" fill-opacity=".45" stroke-width="7"/>
  <path d="M169 114q6-16 23-18" stroke="white" stroke-width="7"/>
</g>"""


def route(items):
    parts = []
    for step, (art, title, detail) in enumerate(items):
        if step:
            parts.append(f'<span data-reveal="{step}">{FLOW_ARROW}</span>')
        parts.append(f'<div data-reveal="{step}">{sketch(art)}<strong>{title}</strong>{detail}</div>')
    return '<div class="ch6-route">' + ''.join(parts) + '</div>'


scene(
    id="p05", segment="第一次上手",
    label="让 GSD 接手已有项目，第一步做什么？",
    title="让 GSD 接手已有项目，第一步做什么？",
    lead="先检查手里的项目，再让 GSD 了解现状。原来的规范和代码都不改",
    html='<div class="ch6-handoff ch6-keep-lit">' + route([
        (BLUE_SPEC + CHECKLIST, "先检查", "GSD 版本和权限对吗？<br>是第 5 章的项目吗？<br>5 份规范还在吗？<br>有未提交的改动吗？"),
        (SEARCH, "再调查", "哪些功能已经做好了？<br>代码放在哪儿？"),
        (VERIFY, "最后核对", "调查结果和代码对得上吗？<br>原来的规范和代码改过吗？"),
    ]) + '</div>',
    steps=["核对版本、权限和项目", "了解已有功能", "对照代码检查"],
)


def investigations():
    jobs = [
        ("用了哪些技术？", "tech", "STACK.md、INTEGRATIONS.md"),
        ("代码是怎么组织的？", "arch", "ARCHITECTURE.md、STRUCTURE.md"),
        ("代码怎么写、怎么测？", "quality", "CONVENTIONS.md、TESTING.md"),
        ("哪里容易出问题？", "concerns", "CONCERNS.md"),
    ]
    rows = ''.join(
        f'<div data-reveal="{i}"><b>AI {i + 1}</b>{question}</div>'
        f'<small data-reveal="4">{role}</small><small data-reveal="5">{files}</small>'
        for i, (question, role, files) in enumerate(jobs)
    )
    return f"""
    <div class="ch6-handoff ch6-keep-lit">
      <div class="ch6-jobs">
        <div data-reveal="0">{sketch(SEARCH)}JSON Crack</div>
        <div class="ch6-roles">{rows}</div>
      </div>
      <div data-reveal="4">GSD 把负责调查项目、整理结果的 AI 叫作 <b>mapper</b></div>
      <strong data-reveal="6">拿到 7 份文档后，我们和主 Agent 一起抽查：结论来自哪段代码？</strong>
    </div>"""


scene(
    id="p05a", segment="第一次上手",
    label="GSD 是怎么了解一个项目的？",
    title="GSD 是怎么了解一个项目的？",
    lead="四个 AI 分头调查，我们和主 Agent 对照代码核对结果",
    html=investigations(),
    steps=["看技术", "找代码", "查测试", "找风险", "认识 mapper", "整理成七份文档", "抽查代码"],
    refs=[
        ref("Codex 官方文档：Subagents", "https://learn.chatgpt.com/codex/agent-configuration/subagents", "官方依据"),
        ref(f"GSD Core {GSD_TAG} 固定源码", f"{GSD_REPO}/tree/{GSD_SHA}", "框架源码"),
    ],
)

scene(
    id="p06", segment="第一次上手",
    label="怎么让 GSD 开始了解我们的项目？",
    title="怎么让 GSD 开始了解我们的项目？",
    lead="在 JSON Crack 项目里安装 GSD，让它找出已有功能的代码和测试",
    html='<div class="ch6-handoff ch6-keep-lit">' + route([
        (BLUE_SPEC + CHECKLIST, "在项目里安装", "GSD 1.24.0<br>--codex --local"),
        (SEARCH, "识别已有项目", "$gsd-onboard<br>还缺哪些资料？"),
        (VERIFY, "调查代码库", "$gsd-map-codebase<br>查看 .planning/codebase/"),
    ]) + '</div>',
    steps=["本地安装", "选择代码库映射", "查看分工和调查文档"],
    repro=repro([
        ("在安装前先核对本机 Node.js 与 npm 版本（GSD 1.24.0 发布包要求 Node.js 24+、npm 10+）。", "node --version\nnpm --version"),
        ("查看固定版本包信息与许可证声明，不使用浮动的 @latest。", "npm view @opengsd/gsd-core@1.24.0 version license engines"),
        ("在 JSON Crack 课程副本根目录做本地安装示例；安装后需新开 Codex CLI 会话。", "npx @opengsd/gsd-core@1.24.0 --codex --local"),
    ], note="本折叠框仅供核对固定版本与环境门槛；请先核对当前目录和安装范围。", label="参考命令：版本核对与本地安装"),
)

REVIEW_PROMPT = """请你作为主 Agent，独立核验刚才生成的代码库调查文档。

重点检查两个问题：

1. 当两份 JSON 中同一路径下的数值不同时，项目里有没有自动化检查覆盖这种情况？
   请找出相关测试案例，逐一说明是否检查了该路径被标记为 changed，
   以及是否核对了变化前后的具体数值。

2. 用户输入非法 JSON 后，上一次成功的比较结果是否会保留？
   从输入解析到页面展示，实际调用链是什么？

请分别对照调查文档、docs/specs/ 中的规范和实际源码，
给出文件路径、行号及判断依据。

同时检查本次调查是否修改了原有生产代码和规范。

只做核验，不修改任何文件。"""

scene(
    id="p07", segment="第一次上手",
    label="怎么知道 GSD 调查得对不对？",
    title="怎么知道 GSD 调查得对不对？",
    lead="让主 Agent 对照规范和源码，查清测试覆盖了什么、输入出错时页面怎么处理",
    html=pop("发给主 Agent 的核验请求", "查看核验 Prompt",
             f'<div class="p-term" style="white-space:pre-wrap;overflow-wrap:anywhere;font-size:16px;line-height:1.4" data-copy="{REVIEW_PROMPT}">{REVIEW_PROMPT}</div>')
    + '<div class="ch6-handoff ch6-keep-lit">' + route([
        (BLUE_SPEC + CHECKLIST, "看 Git 记录", "原来的代码和规范<br>改过吗？"
         '<div data-reveal="3"><b>只新增了 7 份调查文档</b></div>'),
        (SEARCH, "查测试脚本", "同一路径下的数值变了<br>脚本检查了什么？"
         '<div data-reveal="3"><b>查了状态，没核对数值</b></div>'),
        (VERIFY, "查错误处理", "输入非法 JSON 后<br>上次的结果还在吗？"
         '<div data-reveal="3"><b>旧图还在，靠手动验收</b></div>'),
    ]) + '</div>',
    steps=["检查改动范围", "追问数值变化", "发送核验请求", "看主 Agent 的三条结论"],
)


# ---------- 判断与自检 ----------
OLD_GRAPH = """
<g stroke="#354960" stroke-width="3">
  <path fill="#fffef9" d="M17 23Q141 19 279 23q9 0 9 10l-2 151q0 11-10 11L21 193q-9 0-9-9L10 34q0-11 7-11Z"/>
  <path fill="#dbeaf9" d="M11 50V32q0-10 8-9Q151 19 280 23q8 0 8 10v18Z"/>
  <path d="M25 36h1m12 0h1m12 0h1" stroke-width="7"/>
  <path fill="#ffe1db" stroke="none" d="M24 62l250-1v43H24Z"/>
  <path d="M38 94l12-24 13 24Z" fill="#fffaf2" stroke="#b04732"/>
  <path d="M50 78v6m0 5v.3" stroke="#b04732"/>
  <path d="M24 116q100-2 248 0" stroke="#b0c0cb" stroke-width="2"/>
  <path d="M35 154h26m-1 0v-16h22m-22 16v16h22" fill="none" stroke="#5284bd"/>
  <rect x="24" y="146" width="23" height="16" rx="4" fill="#dbeaf9"/>
  <rect x="80" y="130" width="30" height="16" rx="4" fill="#ffe497"/>
  <rect x="80" y="162" width="30" height="16" rx="4" fill="#d9f1df"/>
</g>
<g font-size="24" font-weight="600">
  <text x="76" y="91" fill="#a43d36">After 格式有误</text>
  <text x="144" y="163" fill="#176543">1 处变化</text>
</g>
"""

WHICH_RESULT = """
<g stroke="#355373" stroke-width="3">
  <path fill="#fffdf7" d="M47 26Q135 21 254 28q26 3 24 28l-2 67q0 24-24 24l-83 1-38 34 4-35-85-2q-27 0-27-26l1-68q0-22 23-25Z"/>
  <path fill="none" stroke="#b86b23" stroke-width="5" d="M95 13l-5-9M72 15 60 6m58 8 3-10"/>
  <path stroke="#ffda73" stroke-width="12" d="M72 122q63-5 139-1"/>
</g>
<g fill="#283e56" font-size="29" text-anchor="middle" font-weight="700">
  <text x="150" y="74">这张图是</text>
  <text x="150" y="116">哪一次的？</text>
</g>
"""

scene(
    id="p08", segment="判断与自检",
    label="了解完项目，就可以直接改代码了吗？",
    title="了解完项目，就可以直接改代码了吗？",
    lead="代码告诉我们出错后会保留旧图。要不要提醒用户，还得我们定",
    html=f"""
    <div class="ch6-handoff ch6-keep-lit">
      <div class="ch6-compare">
        <div data-reveal="0">{sketch(OLD_GRAPH)}<strong>页面现在的样子</strong>输入报错，图上仍有 1 处变化</div>
        <div data-reveal="1">{FLOW_ARROW}</div>
        <div data-reveal="1">{sketch(WHICH_RESULT)}<strong>用户可能会想</strong>刚才改的内容也算进去了吗？</div>
      </div>
      <div class="ch6-road" data-reveal="2">
        <b>我们来定</b><span>→</span>要不要在图旁边加一句提示？
      </div>
    </div>""",
    steps=["看报错和旧图", "想想用户会怎么理解", "决定要不要加提示"],
)

scene(
    id="p09", segment="判断与自检",
    label="GSD 把做好的功能当成新任务，怎么办？",
    title="GSD 把做好的功能当成新任务，怎么办？",
    lead="对照规范和实际结果，确认功能已经做好，就让 GSD 删掉重复的开发任务，保留原来的验收要求",
    html=f"""
    <div class="ch6-handoff ch6-keep-lit">
      <div class="ch6-compare">
        <div data-reveal="0">{sketch(BLUE_SPEC)}<strong>第 4 章的要求</strong>输入出错时，保留上次的结果</div>
        <b data-reveal="0">→</b>
        <div data-reveal="0">
          {sketch(OLD_GRAPH)}
          <strong>第 5 章已经做到</strong>页面报错，旧图还在</div>
      </div>
      <div class="ch6-task" data-reveal="1">假设 GSD 安排了这项开发任务　<span>输入出错时保留旧图</span></div>
      <strong data-reveal="2">让 GSD 删掉重复的开发任务，保留原来的验收要求</strong>
    </div>""",
    steps=["对照要求和结果", "判断这条任务要不要做", "让 GSD 改计划，再检查一遍"],
)

scene(
    id="p10", segment="小结",
    label="这节课，我们弄清了什么？",
    title="这节课，我们弄清了什么？",
    lead="GSD 帮我们查清项目现状。对照原来的规范，我们就能分清哪些已经做了、哪些还要做",
    html='<div class="ch6-handoff ch6-keep-lit">' + route([
        (SEARCH, "用 GSD 调查项目", "4 个 mapper 分头查<br>写了 7 份调查文档"),
        (BLUE_SPEC + CHECKLIST, "让主 Agent 抽查", "脚本查了变化状态<br>没核对前后的数值"),
        (OLD_GRAPH, "对照原来的规范", "保留旧图已经做到了<br>加提示是新需求"),
    ]) + """
      <div class="ch6-road" data-reveal="3">
        <b>下一节</b><span>→</span>这句提示什么时候该出现，什么时候该消失？
      </div>
    </div>""",
    steps=["回顾 GSD 调查", "抽查测试到底查了什么", "分清已有功能和新需求", "从一次输入错误开始"],
)

lesson.write()
