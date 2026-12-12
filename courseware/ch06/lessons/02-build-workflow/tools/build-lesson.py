#!/usr/bin/env python3
"""6.2 页面源。每次展开对应 script.json 中的一段讲述。"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "tools"))
from lessonkit import Lesson, ref, shot  # noqa: E402

lesson = Lesson(
    __file__, "6.2", "怎样在当前仓库把 GSD 工作流建起来",
    summary="从 JSON 比较图上的一句提示出发，把新需求补进原文档，选好检查方法，再让 GSD 制订计划。",
    prep=[
        "在第 5 章的 JSON Crack 课程副本中确认当前提交、6.1 的调查记录和已有测试。核对生产代码没有改动。",
        "打开 docs/specs/ 下的五份文档。核对 Node.js 24+、node --test 和项目已有的 lint、build 入口。",
        "实操后补 p16、p17。首次导入前确认初始化情况，审批输入和目标文件，核对原需求编号、单阶段计划及 CH06_QUALITY_REPORT.md 初稿。",
    ],
)


def page(pid, segment, title, answer, html, steps, **options):
    lesson.scene(id=pid, segment=segment, title=title, label=title.rstrip("？"),
                 lead=answer, html=f'<div class="wf62 ink62">{html}</div>',
                 steps=steps, **options)


# 与 6.1 一致的手绘物件。图下的文字独立排版，窄屏时仍能阅读。
DOC = """
<g transform="rotate(-6 116 86)">
 <path fill="#bddafa" d="M45 21L149 14l10 130-111 5Z"/>
 <path fill="#fffefa" d="M62 12Q112 9 153 13l23 22-2 117-110-2Z"/>
 <path fill="#d1e5fa" d="M153 13l-1 24 24-2"/>
 <path stroke="#5082b8" stroke-width="7" d="M82 44l42-1M82 67h71m-71 19 58-1m-58 21h65m-65 18h36"/>
</g>"""
PEN = """
<g transform="rotate(32 172 95)">
 <path fill="#ffce68" d="M161 33q10-6 21 0v103l-10 22-11-22Z"/>
 <path fill="#ef9e88" d="M161 50V33q10-6 21 0v17Z"/>
 <path fill="#fff5d6" d="M161 136h21l-10 22Z"/>
 <path d="M172 58v76m-2 18h4"/>
</g>"""
CHECK = """
<g transform="rotate(5 120 87)">
 <path fill="#dcf4e9" d="M58 24Q116 20 182 24l-2 133-123-2Z"/>
 <path fill="#74c8aa" d="M92 33V16h17q11-19 23 0h16v17Z"/>
 <path stroke="#16815f" stroke-width="6" d="M74 62l7 7 15-19m-22 46 7 7 15-19m-22 46 7 7 15-19"/>
 <path stroke="#68ab99" stroke-width="6" d="M110 62l54-2m-54 36h45m-45 33h49"/>
</g>"""
PLAN = """
<path stroke-dasharray="6 6" d="M54 39H22v86h55m93-90h46v90h-44"/>
<path fill="#cfe5fb" d="M36 12l70 3-2 56-70-4Z"/>
<path fill="#ffe398" d="M134 18l69-6 4 53-68 6Z"/>
<path fill="#bfe9d7" d="M84 96l73 2-1 57-76-3Z"/>
<path d="M47 31l23 1M47 46l44 3m59-15 26-3m-24 18 39-4m-94 68h22m-23 17h42" stroke-width="5"/>
<path fill="#f09980" d="M57 9l32 1v12l-34-2Zm95 1 29-4 2 11-29 5Zm-50 80h34v12h-34Z"/>
"""
FOLDER = """
<path fill="#f7ba59" d="M20 136l-5-104 74-3 19 17 111-2-6 96Z"/>
<path fill="#fff" d="M46 115l5-87 116-12 25 15 6 76Z"/>
<path fill="#ffdf87" d="M21 140l11-72 196-4-14 78Z"/>
<path stroke-width="5" d="M100 84v36m0-14q35 0 35-22"/>
<g fill="white"><circle cx="100" cy="85" r="6"/><circle cx="100" cy="122" r="6"/><circle cx="135" cy="85" r="6"/></g>"""
EDITOR = """
<path fill="#fffefa" d="M18 20Q115 16 208 21l-1 117-188 1Z"/>
<path fill="#d5e8ff" d="M18 20Q115 16 208 21v26L18 46Z"/>
<path stroke-width="7" d="M33 33h1m13 0h1m13 0h1"/>
<path stroke="#537fb9" stroke-width="7" d="M41 67h44m-22 20h78m-78 19h36m-58 16h21"/>
<path stroke="#25997a" stroke-width="7" d="M102 67h44"/>
"""
SEARCH = EDITOR + """
<path stroke-width="16" d="M183 119l34 34"/>
<circle cx="156" cy="92" r="41" fill="#ffda77" fill-opacity=".66" stroke-width="6"/>
<path stroke="white" stroke-width="6" d="M133 85q6-15 20-17"/>"""
TALK = """
<path fill="#d6e8fc" d="M24 24q65-16 133-4l-2 70-67 4-35 25 6-26-38-4Z"/>
<path stroke-width="6" d="M44 46h72m-72 21 45-2"/>
<path fill="#ffdf87" d="M101 72q59-6 122-1l-3 62-23 1 5 22-32-22-72-2Z"/>
<path stroke="#176543" stroke-width="7" d="M142 102l13 13 25-29"/>"""
LINK = DOC + """
<g transform="rotate(-38 163 111)" stroke-width="14">
 <path stroke="white" d="M107 111h110"/>
 <path stroke="#3877b4" d="M147 94h-22a17 17 0 0 0 0 34h22m30 0h22a17 17 0 0 0 0-34h-22"/>
 <path stroke="#19775e" d="M141 111h44"/>
</g>"""
ARROW = """
<svg class="w-arrow" viewBox="0 0 100 50" aria-hidden="true">
 <path d="M5 35Q49 1 94 26M78 7l16 19-24 6" fill="none" stroke="currentColor"
       stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>"""


def art(body):
    return f"""<svg class="w-art" viewBox="0 0 240 170" aria-hidden="true" fill="none"
        stroke="#354960" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">{body}</svg>"""


def route(*items, style=""):
    parts = []
    for i, (image, title, detail) in enumerate(items):
        parts.append(f"""<div data-reveal="{i}">
            {ARROW if i else ''}{image}
            <strong><i>{i + 1}</i>{title}</strong><div>{detail}</div></div>""")
    return f'<div class="w-path {style}" style="--count:{len(items)}">{"".join(parts)}</div>'


def window(state):
    # 同一窗口只替换输入和结果，方便逐步比较。
    before = '{"n":2}' if state == "same" else '{"n":1}'
    after = '{"n":2}'
    if state == "before":
        before = "{　报错"
    if state in ("after", "empty"):
        after = "{　报错"
    output = {
        "empty": '<span class="w-bad">没有结果</span>',
        "same": '<b>n：2 = 2　零差异</b>',
    }.get(state, '<span class="w-n">n：<del>1</del> → 2</span>　1 处变化')
    return f"""
    <div class="w-screen">
      <svg viewBox="0 0 400 180" preserveAspectRatio="none" aria-hidden="true" fill="#fffef9"
           stroke="#354960" stroke-width="3" stroke-linejoin="round">
        <path d="M7 9Q205 3 392 8L395 171Q221 176 6 172Z"/>
        <path fill="#dbeaf9" d="M7 9Q205 3 392 8l1 25L7 34Z"/>
        <path d="M23 21h1m13 0h1m13 0h1" stroke-width="8" stroke-linecap="round"/>
        <path d="M8 109Q210 106 394 109M200 35v72" stroke-width="1.6"/>
      </svg>
      <div class="w-inputs"><div class="{'w-bad' if state == 'before' else ''}">Before<br>{before}</div>
        <div class="{'w-bad' if state in ('after', 'empty') else ''}">After<br>{after}</div></div>
      <div class="w-output">{output}</div>
    </div>"""


page("p11", "说清需求", "怎样在当前仓库把 GSD 工作流建起来？",
     "先说清改什么、怎么验收，再让 GSD 根据原来的文档制订计划",
     route((art(DOC + PEN), "说清需求", "用户遇到了什么问题？"),
           (art(CHECK), "定好验收条件", "页面怎样变化才算做对？"),
           (art(PLAN), "让 GSD 排任务", "先做什么，后做什么？"))
     + '<div class="w-tip" data-reveal="2">这节课只做计划，先不改产品代码</div>',
     ["接着用第 5 章的项目", "写出能看到的变化", "安排任务"], layout="lesson-cover")

page("p12", "说清需求", "输入已经错了，为什么还有比较图？",
     "页面保留了上一次的结果。CR-01 要加一句提示，让用户知道这张图是哪一次的",
     route((window("ok"), "比较成功", ""), (window("after"), "After 只剩一个左花括号", ""))
     + '<div class="w-caption" data-reveal="2">输入错了，图却没变：还是上一次的结果</div>'
       '<div class="w-tip" data-reveal="3">结果区加一句：<b>上次有效结果（当前输入无效）</b></div>',
     ["界面示意：一处变化", "After 只剩左花括号", "认出旧图", "只加提示"])

page("p13", "说清需求", "这句提示什么时候出现，什么时候消失？",
     "有旧图、输入又有错，才显示提示。两边都改对并重新比较后，提示消失",
     route((window("after"), "弄错 After", "保留旧图和摘要，显示提示"),
           (window("before"), "两边都错后，只修好 After", "旧图不变，提示还在"),
           (window("same"), "再修好 Before", "比较完成，提示消失"), style="w-series")
     + '<div class="w-tip" data-reveal="3">另开新页面，第一次就输错：<b>只报错，没有旧图，也没有提示</b></div>',
     ["有旧图", "还有一边错", "两边相同", "从没比较成功"])

page("p14", "准备计划", "动手之前，先确认哪几件事？",
     "打开第 5 章用的 JSON Crack 项目，查清代码改到了哪儿、需求写在哪儿、哪些还没测",
     route((art(FOLDER), "找对项目", "打开 JSON Crack<br>核对分支和上次提交"),
           (art(SEARCH), "找代码", "从两边的输入<br>找到更新比较图的代码"),
           (art(DOC), "看原要求", "打开 docs/specs/<br>找到验收条件"),
           (art(CHECK), "对照测试", "哪些测过了？<br>哪些还得补？")),
     ["找对项目", "查看 6.1 的调查记录", "找原文档", "找漏测的情况"])

page("p15", "准备计划", "已经有需求文档了，还要重写吗？",
     "不用。先在 docs/specs/ 里补上这次确认的改动，再让 GSD 读这五份文档",
     route((art(DOC), "写原因", "<code>BRIEF.md</code><br>用户可能把旧图当新图"),
           (art(DOC + PEN), "补规则", "<code>SPEC.md</code><br>REQ-CR01 只加提示"),
           (art(CHECK), "列四种情况", "<code>ACCEPTANCE.md</code><br>AC-CR01-1 到 4"),
           (art(LINK), "补上链接", "<code>PLAN.md</code> 和 <code>TASKS.md</code><br>指向这次计划和任务")),
     ["为什么改", "改什么", "怎么验收", "从哪里找计划"])

page("p15b", "准备计划", "哪些能让程序测，哪些得自己看？",
     "让程序核对数字和提示状态，在浏览器里走一遍操作，再看提示是否醒目",
     '<div class="w-lab"><div><div data-reveal="0">' + window("after")
     + '</div><div class="w-tip" data-reveal="1">上次有效结果（当前输入无效）</div></div>'
       '<div class="w-list"><div data-reveal="0"><i>1</i><b>单元测试</b>　n 从 1 到 2，只算一处变化</div>'
       '<div data-reveal="1"><i>2</i><b>状态测试</b>　还有一边错，提示就该留着</div>'
       '<div data-reveal="2"><i>3</i><b>浏览器操作</b>　两边改好后，提示消失</div>'
       '<div data-reveal="3"><i>4</i><b>人工检查</b>　字看得清吗？挡住图了吗？</div></div></div>',
     ["计算结果", "显示条件", "实际操作", "阅读感受"])

page("p15a", "准备计划", "做这些测试，还要装新工具吗？",
     "不用。Node.js 24 自带测试工具，项目里也有现成的检查命令",
     '<div class="w-proof">' + shot("external/nodejs-builtin-test-runner.png", "nodejs.org · Test runner",
          "Node.js 官方文档中的测试和断言示例", height=295) + '<div>' + art(EDITOR + PEN)
     + '<div class="w-caption" data-reveal="1"><code>node:test</code> 运行测试<br><code>node:assert</code> 核对结果</div>'
       '<div class="w-caption" data-reveal="2">继续用项目里的 lint 和 build，再打开浏览器检查页面</div></div></div>',
     ["找内置工具", "运行和核对", "保留项目检查"], layout="evidence-scene",
     refs=[ref("Node.js 测试文档", "https://nodejs.org/api/test.html")])

page("p18", "安排任务", "怎样让 GSD 把需求排成任务？",
     "先读文档，再确认范围，最后制订计划。需求看 docs/specs/，进度看 .planning/",
     route((art(DOC), "读原文档", "<code>$gsd-ingest-docs</code>"),
           (art(TALK), "确认这次改什么", "<code>$gsd-discuss-phase</code>"),
           (art(PLAN), "排出先后顺序", "<code>$gsd-plan-phase</code>"), style="w-compact")
     + '<div class="w-caption" data-reveal="2">需求以 docs/specs/ 为准，执行进度记在 .planning/</div>'
       '<div class="w-tip" data-reveal="3">最多三项，依次做：<b>补漏掉的测试 → 先写测试再加提示 → 用浏览器复查并交付</b></div>',
     ["核对五份输入", "确认只加提示", "每项任务都要能检查", "这次的任务顺序"],
     refs=[ref("GSD Core v1.24.0", "https://github.com/open-gsd/gsd-core/tree/9302bb79b05978f2f061cbaf0cfe4e9929dac960")])

for pid, question in [("p16", "怎样把已有的需求文档交给 GSD？"),
                      ("p17", "GSD 会怎样安排这次修改？")]:
    page(pid, "安排任务", question, "", '<div data-reveal="0"></div>', ["实操"])

page("p19", "检查计划", "计划和原需求不一样，听谁的？",
     "以确认过的需求为准。先改计划，别让计划改了需求",
     route((window("after"), "原需求", "输入出错，<b>保留</b>上次的比较图"),
           (window("empty"), "假设计划这样写", '输入出错，<del>清空比较图</del>'))
     + '<div class="w-tip" data-reveal="2">改计划：<b>保留旧图，再加上提示</b></div>',
     ["对照需求", "假设写成清空", "改计划"])

page("p20", "检查计划", "有了计划，就可以直接写代码了吗？",
     "还不能。先逐条核对需求，看计划里有没有安排对应的检查和任务",
     route((art(CHECK), "验收条件", "只修好一边，提示还在"),
           (window("before"), "怎么检查", "保留 Before 的错误，修好 After"),
           (art(EDITOR + PEN), "哪项任务负责", "给提示加测试，再改代码"))
     + '<div class="w-caption" data-reveal="3">6.3 先检查计划　→　6.4 再改代码、看实际效果</div>',
     ["拿第二条验收举例", "对应实际操作", "找到负责的任务", "交给下一节"])

lesson.write()
