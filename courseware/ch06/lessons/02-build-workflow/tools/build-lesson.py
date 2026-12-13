#!/usr/bin/env python3
"""6.2 页面源。每次展开对应 script.json 中的一段讲述。"""
import re
import sys
from html import escape
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "tools"))
from lessonkit import Lesson, pop, ref, shot  # noqa: E402

lesson = Lesson(
    __file__, "6.2", "怎样在当前仓库把 GSD 工作流建起来",
    summary="输入错了，旧图还在。用四个例子说清页面该怎么变，再让 GSD 按原来的规范排任务。",
    prep=[
        "在第 5 章的 JSON Crack 课程副本中确认当前提交、6.1 的调查记录和已有测试。核对生产代码没有改动。",
        "在 JSON Crack 根目录运行 pnpm dev:www，按终端地址打开 /diff。另开一个新页面演示第一次就输错的情况。演示错误时只留 {，不要清空两侧。",
        "p12、p13、p14、p15b 使用 CR-01 开发前的 6 张实测截图，点击局部图可看原图。第 1 至 5 张是连续操作，第 6 张从新页面开始。",
        "在编辑器里打开 .planning/codebase/ 的 TESTING.md、ARCHITECTURE.md，以及 packages/jsoncrack-react/scripts/check-diff.ts、apps/www/src/store/useDiff.ts。",
        "打开 docs/specs/ 下的五份文档。用 Node.js 24+，先运行 pnpm --filter jsoncrack-react build，再运行 node packages/jsoncrack-react/scripts/check-diff.ts。保留实际输出。",
        "p16 在 JSON Crack 项目中新开 Codex 对话，使用示例 Prompt 更新规范。GSD 导入和 p17 规划演示待补。导入前核对五份规范和要写入的文件。导入后检查原需求编号、第 1 阶段的计划和 CH06_QUALITY_REPORT.md 初稿。",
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


def window(state, case=""):
    # 同一组输入沿用相同位置；报错侧同时标字和颜色。
    before_bad = state in ("before", "both")
    after_bad = state in ("after", "both", "empty")
    before = "{ 报错" if before_bad else ('{"n":2}' if state == "same" else '{"n":1}')
    after = "{ 报错" if after_bad else '{"n":2}'
    output = {
        "empty": '<span class="w-bad">没有结果</span>',
        "same": '<b>n 相同　0 处变化</b>',
    }.get(state, '<span class="w-n">n　1 → 2</span>　1 处变化')
    return f"""
    <div class="w-screen">
      <svg viewBox="0 0 400 180" preserveAspectRatio="none" aria-hidden="true" fill="#fffef9"
           stroke="#354960" stroke-width="3" stroke-linejoin="round">
        <path d="M7 9Q205 3 392 8L395 171Q221 176 6 172Z"/>
        <path fill="#dbeaf9" d="M7 9Q205 3 392 8l1 25L7 34Z"/>
        <path d="M23 21h1m13 0h1m13 0h1" stroke-width="8" stroke-linecap="round"/>
        <path d="M8 109Q210 106 394 109M200 35v72" stroke-width="1.6"/>
      </svg>
      <span class="w-case">{case}</span>
      <div class="w-inputs"><div class="{'w-bad' if before_bad else ''}">Before<br>{before}</div>
        <div class="{'w-bad' if after_bad else ''}">After<br>{after}</div></div>
      <div class="w-output">{output}</div>
    </div>"""


# 调查结果中的双侧错误与年龄变化。
ERRORS = """
<path fill="#fffef9" d="M14 33L224 30L226 129L16 131Z"/>
<path fill="#dbeaf9" d="M14 33L224 30V56L14 58Z"/>
<path d="M119 57L121 130M31 45h2m13 0h2m13 0h2" stroke-width="5"/>
<path stroke="#b73e2d" stroke-width="7" d="M53 77l31 32m-32-1 33-33M153 75l32 33m-32 0 32-33"/>
<path stroke="#e86a46" stroke-width="4" d="M31 27l-9-14m19 8-1-13m158 14 8-15m3 19 15-9"/>
"""
AGE = """
<path fill="#dceeff" d="M9 52l73-4 4 71-75 1Z"/>
<path fill="#c4f0d9" d="M155 47l76 5-3 70-74-5Z"/>
<path stroke-width="5" d="M95 88q21-13 49-4m-13-12 13 12-15 8"/>
<g stroke-width="6">
 <path d="M24 75q4-15 16-8 12 10-14 32l20-2m16-32c-13 0-13 35 0 35s14-35 0-35Z"/>
 <path d="M167 75q4-14 17-8 12 10-15 31l22-1m8-22 11-9 1 33"/>
</g>
<path stroke="#c38728" stroke-width="5" d="M158 134q34-5 68 0"/>
"""


# 同一次浏览器走查。预览只截取各原图的输入、报错和结果，点击查看完整页面。
CAPTURES = {
    1: ("01-success", "n 从 1 变为 2，比较结果为 1 处差异"),
    2: ("02-after-invalid", "After 只剩左花括号，页面报错，仍显示 1 处差异"),
    3: ("03-both-invalid", "两边都只剩左花括号，只有 Before 报错，旧图保留"),
    4: ("04-after-fixed", "修好 After 后，Before 仍报错，旧图仍显示 n 为 2"),
    5: ("05-both-fixed", "两边的 n 都是 2，报错消失，差异数归零"),
    6: ("06-first-invalid", "第一次就输错 After，结果区显示 Nothing to compare yet"),
}


def capture(number, caption):
    stem, alt = CAPTURES[number]
    path = f"external/json-diff/{stem}"
    return (f'<a class="w-capture" href="{path}.png" title="查看完整截图">'
            f'<span>{caption}</span><img src="{path}-detail.png" alt="{alt}" width="670" height="248"></a>')


def recovery():
    steps = [
        (2, "验收 1", "右边输错", "保留旧图和摘要，显示旧结果提示"),
        (3, "验收 2 · 第一步", "左边也输错", "两边分别报错，提示还在"),
        (4, "验收 2 · 第二步", "只修好右边", "左边还错着，提示得留着"),
        (5, "验收 3", "左边也改成 2", "重新比完，差异归零，撤掉提示"),
        (6, "验收 4", "新页面第一次就输错", "只报错，没有旧图，也没有旧结果提示"),
    ]
    return '<div class="w-recovery">' + "".join(
        f'<div data-reveal="{i}">{capture(n, "当前页面 · " + action)}'
        f'<div class="w-target"><b>改后{case}</b>　{action}<div>{expected}</div></div></div>'
        for i, (n, case, action, expected) in enumerate(steps)
    ) + '</div>'


def findings():
    rows = [
        (AGE, "年龄从 20 到 21", "除了 changed，还要核对前后两个数"),
        (SEARCH, "输错后保留旧图", "补测试，自动检查旧结果是否保留"),
        (ERRORS, "两边都输错", "现在只报左边的错，要让两边分别报错"),
        (TALK, "图是哪次的？", "加一句提示，重新比完再撤掉"),
    ]
    return ('<div class="w-evidence"><div class="w-notes">' + "".join(
        f'<div data-reveal="{i}">{art(icon)}<div><strong>{topic}</strong>{change}</div></div>'
        for i, (icon, topic, change) in enumerate(rows)
    ) + '</div><div data-reveal="2">' + capture(3, "两边都输错，只有 Before 报错") + '</div></div>')


page("p11", "说清需求", "怎样在当前仓库把 GSD 工作流建起来？",
     "从用户看到的旧图说起，定好验收条件，再让 GSD 根据原来的规范排任务",
     route((art(SEARCH), "找问题", "用户看得出这是旧图吗？"),
           (art(CHECK), "定验收条件", "提示什么时候该消失？"),
           (art(PLAN), "让 GSD 排任务", "先测什么，再改什么？"))
     + '<div class="w-tip" data-reveal="2">这节课写需求、排计划，先不改代码</div>',
     ["接着上节的调查", "定验收条件", "安排任务"], layout="lesson-cover")

page("p12", "说清需求", "右边报错了，下面这张图是哪次的？",
     "这次没法比较，页面留着上次的图。CR-01 要在图旁边告诉用户这件事",
     '<div class="w-compare"><div data-reveal="0">' + capture(1, "第一次比较，n 从 1 变成 2")
     + '</div><div data-reveal="1">' + capture(2, "After 输错了，仍显示 1 处变化") + '</div></div>'
     + '<div class="w-caption" data-reveal="2">这次没法比，显示的还是<b>上次的结果</b></div>'
       '<div class="w-tip" data-reveal="3">CR-01 准备加的提示　<b>上次有效结果（当前输入无效）</b></div>',
     ["成功比较一次", "把 After 改错", "认出上次的结果", "提出 CR-01"])

page("p13", "说清需求", "只修好右边，提示就能撤了吗？",
     "我们希望两边都改对、重新比完，才撤掉旧图提示。第一次就输错时，根本没有旧图",
     recovery(), ["右边出错", "两边都出错", "只修好右边", "两边都修好", "第一次就出错"])

page("p14", "准备计划", "对照代码，哪些要补测试，哪些要改功能？",
     "年龄变化和旧图保留要补测试。页面还得分别报错，告诉用户图是哪次的", findings(),
     ["核对年龄的前后值", "检查旧图有没有保留", "找到提前返回的地方", "补上旧图提示"])

page("p15", "准备计划", "已经有需求文档了，还要重写吗？",
     "接着用 docs/specs/ 里的五份文档。保留原来的要求，把 CR-01 补进去",
     route((art(DOC), "为什么改", "<code>BRIEF.md</code><br>用户可能把旧图当新图"),
           (art(DOC + PEN), "改什么", "<code>SPEC.md</code><br>加旧图提示，分别报错"),
           (art(CHECK), "怎么验收", "<code>ACCEPTANCE.md</code><br>AC-CR01-1 到 4"),
           (art(LINK), "怎么安排", "<code>PLAN.md</code> 和 <code>TASKS.md</code><br>把要求和任务对上")),
     ["补上原因", "写入 REQ-CR01", "给四个例子编号", "把要求和任务连起来"])

page("p15b", "准备计划", "哪些能让程序测，哪些得自己看？",
     "程序能核对数值和提示条件。还要打开页面试一遍，看看提示是否清楚、会不会挡住图",
     '<div class="w-age-demo">' + art(AGE) + '</div>'
     + '<div class="w-compare" data-reveal="1">' + capture(2, "之前比过一次，旧图还在")
     + capture(6, "第一次就输错，没有旧图") + '</div>'
     + '<div class="w-methods">'
       '<div data-reveal="0"><strong>单元测试</strong>年龄从 20 变成 21 了吗？</div>'
       '<div data-reveal="1"><strong>状态测试</strong>同样输错，有旧图才提示</div>'
       '<div data-reveal="2"><strong>浏览器操作</strong>只修好一边，提示还在吗？</div>'
       '<div data-reveal="3"><strong>人工检查</strong>提示清楚吗？挡住图了吗？</div></div>',
     ["核对前后值", "对照有无旧图", "在页面上试", "看提示能不能读清"])

page("p15a", "准备计划", "补这些测试，还得装新工具吗？",
     "Node.js 24 自带测试工具。现有的 check-diff、lint 和 build 也继续用",
     '<div class="w-proof">' + shot("external/nodejs-builtin-test-runner.png", "nodejs.org · Test runner",
          "Node.js 官方文档中的测试和断言示例", height=295) + '<div>'
     + '<div class="w-caption" data-reveal="0">保留原来的 <code>check-diff.ts</code></div>'
       '<div data-reveal="1">' + art(CHECK) + '<b>node:test</b> 跑测试<br><b>node:assert</b> 核对结果</div>'
       '<div class="w-tip" data-reveal="2">原值应为 20，读到 21 就算错</div></div></div>',
     ["原来的脚本查了什么", "用 Node.js 跑测试", "核对具体数字"], layout="evidence-scene",
     refs=[ref("Node.js 测试文档", "https://nodejs.org/api/test.html")])

page("p18", "安排任务", "怎样让 GSD 根据已有规范排任务？",
     "先让 GSD 读已有的规范，检查还缺哪些资料。然后定好范围，排出先后顺序",
     route((art(SEARCH), "看还缺什么", "<code>$gsd-onboard</code>"),
           (art(FOLDER), "导入规范", "<code>$gsd-ingest-docs</code>"),
           (art(CHECK), "再查一次", "<code>$gsd-onboard</code>"),
           (art(TALK), "定好范围", "<code>$gsd-discuss-phase 1</code>"),
           (art(PLAN), "排出任务", "<code>$gsd-plan-phase 1</code>"), style="w-compact")
     + '<div class="w-caption" data-reveal="2"><span>需求写在 <code>docs/specs/</code></span>　 <span>计划和进度记在 <code>.planning/</code></span></div>'
       '<div class="w-tip" data-reveal="4">补漏掉的测试 → 先写新测试，再改功能 → 打开浏览器复查</div>',
     ["继续接入", "确认输入文档", "检查接入结果", "商量范围", "排好顺序"],
     refs=[ref("GSD Core v1.24.0", "https://github.com/open-gsd/gsd-core/tree/9302bb79b05978f2f061cbaf0cfe4e9929dac960")])

# 实操时发给 Codex 的原文。展示和复制共用同一份内容。
UPDATE_SPECS_PROMPT = """【目标】

为已有的 JSON Diff 功能增加一次需求变更 CR-01，
更新现有规范文档，为后续使用 GSD 安排开发和测试做准备。

【背景】

请阅读 docs/specs/ 下的五份规范文档、
.planning/codebase/ 下的调查结果，并对照实际源码。

我已经通过浏览器验证了当前行为：

1. 输入非法时会保留上一次有效比较结果，
   但没有明确说明这是旧结果。
2. 两侧同时输入非法 JSON 时，只提示 Before 出错。
3. 两侧恢复合法后，可以正常重新比较。
4. 首次输入错误时，页面显示空状态。

【新增需求 CR-01】

已有有效比较结果且当前输入非法时，
在结果区域显示“上次有效结果（当前输入无效）”。

每个输入侧分别反馈自己的错误。
两侧恢复合法并完成重新比较后，移除旧结果提示。

【验收案例】

AC-CR01-1
成功比较 {"n":1} 和 {"n":2} 后，将 After 改成 {。
保留旧图和原摘要，显示 After 错误及旧结果提示。

AC-CR01-2
接着将 Before 也改成 {，两侧分别报错。
随后只将 After 恢复为 {"n":2}。
Before 错误、旧图、原摘要和旧结果提示继续保留。

AC-CR01-3
接着将 Before 恢复为 {"n":2}。
重新比较完成后，差异归零，错误和旧结果提示消失。

AC-CR01-4
打开全新页面，Before 输入 {"n":1}，After 输入 {。
显示 After 错误和空状态，不显示旧图及旧结果提示。

前三个案例连续操作，第四个案例独立执行。

【验证方案】

后续实施阶段使用 Node.js 24+ 内置的 node:test 和
node:assert 补充自动化测试，允许新增必要的测试文件，
不引入第三方依赖。

计划覆盖：
- AC-03 中年龄从 20 变为 21 的具体数值
- 非法输入时保留已有结果
- 双侧错误及逐侧恢复
- 旧结果提示的显示与消失条件

保留已有 check-diff、lint、build，
同时安排浏览器回归和人工验收。

【本次修改范围】

BRIEF.md：补充变更原因。
SPEC.md：新增 REQ-CR01。
ACCEPTANCE.md：新增上述四个验收案例。
PLAN.md：补充变更范围和验证方案。
TASKS.md：补充需求、验收与后续任务的对应关系。

保留已有需求、验收编号和历史任务。
不改变比较算法、计数、筛选、节点上限及隐私要求。
具体开发任务留给后续 GSD 规划。

本次只修改上述五份规范文档。
不修改生产代码、测试代码、依赖和 .planning/。
不执行 GSD 命令，不提交 Git。

【完成标准】

检查五份文档的一致性，区分原有需求与新增需求。
列出修改内容、已有行为、新增行为及潜在冲突。
完成后停止，等待我审阅。"""


def prompt_paragraph(block):
    """排版只处理显示层，复制时仍取完整原文。"""
    lines = block.splitlines()
    first = lines[0]
    if re.fullmatch(r"AC-CR01-\d+", first):
        return (f'<div class="w-case-row"><code>{first}</code>'
                f'<div>{"<br>".join(map(escape, lines[1:]))}</div></div>')
    if first.startswith("1. "):
        items = re.split(r"(?m)^\d+\. ", block)[1:]
        return "<ol>" + "".join(f"<li>{escape(item.strip())}</li>" for item in items) + "</ol>"
    if len(lines) > 1 and lines[1].startswith("- "):
        items = "".join(f"<li>{escape(line.removeprefix('- '))}</li>" for line in lines[1:])
        return f"<p>{escape(first)}</p><ul>{items}</ul>"
    if first.startswith("BRIEF.md"):
        rows = []
        for line in lines:
            name, _, action = line.partition("：")
            rows.append(f"<dt><code>{escape(name)}</code></dt><dd>{escape(action)}</dd>")
        return '<dl>' + "".join(rows) + '</dl>'
    # 请求中的手工折行并非分段，正文根据窗口宽度自动换行。
    text = block.replace("，\n", "，").replace("和\n", "和 ")
    return f'<p>{"<br>".join(map(escape, text.splitlines()))}</p>'


def prompt_reader(prompt):
    outline, sections = [], []
    for number, part in enumerate(prompt.split("\n\n【"), 1):
        heading, content = part.strip().split("\n", 1)
        title = escape(heading.strip("【】"))
        outline.append(f'<button type="button"><span>{number:02}</span>{title}</button>')
        body = "".join(prompt_paragraph(block) for block in content.strip().split("\n\n"))
        sections.append(f'<section><h3>{title}</h3>{body}</section>')
    return (f'<div class="p-term w-reader" data-copy="{escape(prompt)}">'
            f'<nav aria-label="Prompt 目录">{"".join(outline)}</nav>'
            f'<blockquote data-quote="CR-01 示例 Prompt" class="w-prompt-text" tabindex="0">'
            f'{"".join(sections)}</blockquote></div>')


page("p16", "安排任务", "需求变了，怎么写 Prompt 更新五份规范？",
     "这份 Prompt 分三步写，共七段。先交代目标和现状，再用例子讲清新要求，最后说清能改哪些文件、改完交给谁看",
     route((art(DOC + PEN), "先说要做什么",
            "<b>目标</b><span>把 CR-01 写进五份规范</span>"
            "<b>背景</b><span>输错后看不出图是哪次的</span>"),
           (art(CHECK), "用例子讲清新要求",
            "<b>新增需求</b><span>给旧图加提示</span>"
            "<b>验收案例</b><span>只修好右边，提示还在</span>"
            "<b>验证方案</b><span>写测试，再用浏览器试</span>"),
           (art(SEARCH), "说清做到哪儿就停",
            "<b>本次修改范围</b><span>只改文档，不改代码</span>"
            "<b>完成标准</b><span>列出改动，等我审阅</span>"),
           style="w-writing")
     + pop("更新五份规范 · CR-01", "查看示例 Prompt", prompt_reader(UPDATE_SPECS_PROMPT)),
     ["目标和背景", "新增需求、验收案例和验证方案", "本次修改范围和完成标准"])

page("p17", "安排任务", "GSD 会怎样安排这次修改？", "", '<div data-reveal="0"></div>', ["实操"])

page("p19", "检查计划", "计划和原需求不一样，听谁的？",
     "以确认过的需求为准。先改计划，别让计划改了需求",
     route((window("after"), "原需求", "输入出错，<b>保留</b>上次的比较图"),
           (window("empty"), "假设计划这样写", '输入出错，<del>清空比较图</del>'))
     + '<div class="w-tip" data-reveal="2">改计划：<b>保留旧图，再加上提示</b></div>',
     ["对照需求", "假设写成清空", "改计划"])

page("p20", "检查计划", "每条验收要求，都有任务负责吗？",
     "拿第二条验收去找任务，看计划里有没有检查只修好右边这一步",
     route((art(CHECK), "AC-CR01-2", "只修好右边，提示还在"),
           (window("before"), "怎么检查", "保留 Before 的错误，修好 After"),
           (art(EDITOR + PEN), "哪项任务负责", "去计划里找这一步"))
     + '<div class="w-caption" data-reveal="3">6.3 先检查计划　→　6.4 再改代码、看实际效果</div>',
     ["拿第二条验收举例", "对应实际操作", "找到负责的任务", "交给下一节"])

lesson.write()
