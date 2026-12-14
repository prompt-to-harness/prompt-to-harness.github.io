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
    summary="输入错了，旧图还在。用四个例子说清页面该怎么变，再把规范交给 GSD，商量怎么做、怎么测。",
    prep=[
        "6.2 共 18 页。开头到 p16 沿用已有录屏，p17 至 p19 的实操配图可直接配原声。操作提示中的时间是 2026-12-13 录屏文件名的时分秒，起止两个文件都算。正文是精简讲稿，无需按稿重录实操。",
        "开场 15-28-48 提到今天排好任务，建议从 15-28-37 直接接 15-29-00。p12 至 p15b 用 /diff 的原截图。前五张是连续操作，第六张另开页面。p14 的 15-47-00 后半句转写为 21 和 22，建议保留到 changed，再接 15-47-25。年龄以 AC-03 的 20 和 21 为准。p18 的最后一步是预告，排任务放在 6.3。",
        "p16 用核对过的第二次请求。p17 至 p17c 看接入、两次导入与规划文件。p17d 至 p19 看三组讨论、01-CONTEXT.md 和收尾请求。保留 Codex 和 VS Code 原画面，图解可替换相应片段的画面，弹窗供查阅。",
        "本次使用 GSD Core v1.24.0。录屏止于请 Agent 提交，导出对话确认已提交，状态为 Ready for planning。收尾后切到 p20，不等计划输出。下一节沿用同一个 JSON Crack 项目。",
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


def route(*items, style="", together=False):
    parts = []
    for i, (image, title, detail) in enumerate(items):
        parts.append(f"""<div data-reveal="{0 if together else i}">
            {ARROW if i else ''}{image}
            <strong><i>{i + 1}</i>{title}</strong><div>{detail}</div></div>""")
    return f'<div class="w-path {style}" style="--count:{len(items)}">{"".join(parts)}</div>'


def window(both_invalid):
    # 计划里的两次观察都从同一组已成功比较过的数据接着做。
    field = '<span class="w-bad">{　报错</span>' if both_invalid else '{"n":2}'
    output = ('<span class="w-old-result">上次有效结果（当前输入无效）</span>'
              if both_invalid else '<b>0 处变化</b>　旧图提示消失')
    return f"""
    <div class="w-screen">
      <svg viewBox="0 0 400 180" preserveAspectRatio="none" aria-hidden="true" fill="#fffef9"
           stroke="#354960" stroke-width="3" stroke-linejoin="round">
        <path d="M7 9Q205 3 392 8L395 171Q221 176 6 172Z"/>
        <path fill="#dbeaf9" d="M7 9Q205 3 392 8l1 25L7 34Z"/>
        <path d="M23 21h1m13 0h1m13 0h1" stroke-width="8" stroke-linecap="round"/>
        <path d="M8 109Q210 106 394 109M200 35v72" stroke-width="1.6"/>
      </svg>
      <div class="w-inputs"><div>Before<br>{field}</div><div>After<br>{field}</div></div>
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
     "从用户看到的旧图说起，定好验收条件，再和 GSD 商量怎么做",
     route((art(SEARCH), "找问题", "用户看得出这是旧图吗？"),
           (art(CHECK), "定验收条件", "提示什么时候该消失？"),
           (art(TALK), "和 GSD 商量", "先测什么，再改什么？"))
     + '<div class="w-tip" data-reveal="2">这节课先定要求和做法，下一节再排任务</div>',
     ["接着上节的调查", "定验收条件", "商量怎么做"], layout="lesson-cover")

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

page("p18", "接入规范", "怎样让 GSD 根据已有规范排任务？",
     "这节课先导入规范、讨论做法。下一节再按验收要求排任务",
     route((art(SEARCH), "看还缺什么", "<code>$gsd-onboard</code>"),
           (art(FOLDER), "导入规范", "<code>$gsd-ingest-docs</code>"),
           (art(CHECK), "再查一次", "<code>$gsd-onboard</code>"),
           (art(TALK), "定好范围", "<code>$gsd-discuss-phase 1</code>"),
           (art(PLAN), "下节排任务", "<code>$gsd-plan-phase 1</code>"), style="w-compact")
     + '<div class="w-caption" data-reveal="2"><span>需求写在 <code>docs/specs/</code></span>　 <span>计划和进度记在 <code>.planning/</code></span></div>'
       '<div class="w-tip" data-reveal="4">补漏掉的测试 → 先写新测试，再改功能 → 打开浏览器复查</div>',
     ["继续接入", "确认输入文档", "检查接入结果", "商量范围", "预告下一节"],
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


page("p16", "接入规范", "需求变了，怎么写 Prompt 更新五份规范？",
     "前三个案例接着做，第四个要另开页面。把起点和预期结果都写进请求里",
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

# 第二次导入的实际回复，保留原有换行。与更新规范的 Prompt 分开。
RETRY_PROMPT = """选择方案 2，使用 manifest 重新导入。

本次导入以下四份文档：

- SPEC.md，类型 SPEC，优先级最高
- ACCEPTANCE.md，类型 SPEC
- BRIEF.md，类型 PRD
- PLAN.md，类型 DOC

TASKS.md、fixtures/README.md 和
sources/requirement-note.md 保留为后续规划时的参考资料，
本次不参与文档合成。

两个 WARNING 均按照 SPEC.md 第 12 节已经确认的决定执行：
1. 类型变化统一记为 changed。
2. 大文件沿用已有节点数量上限。

请先创建 manifest，并检查上述输入范围是否仍存在循环引用。
妥善隔离上一次失败产生的分类结果，避免影响重新合成。

不要修改 docs/specs/ 下的原始文档，
不要修改已有 codebase/ 调查结果，
不要直接删除 cross_refs 来绕过冲突检查。

先展示 manifest 内容及重新执行的命令，
等待我确认。"""


def excerpt(name, alt):
    # 只用这次对话中的相关行，裁掉终端状态栏、本机路径和会话信息。
    src = f"external/gsd/{name}.png"
    return (f'<a class="w-excerpt" href="{src}" title="放大查看这次对话">'
            f'<img src="{src}" alt="{escape(alt)}"></a>')


def copy_text(value):
    text = escape(value)
    return f'<div class="p-term w-copy" data-copy="{text}"><code>{text}</code></div>'


def notes(*rows):
    return '<div class="w-notes">' + ''.join(
        f'<div data-reveal="{step}">{art(icon)}<div><strong>{title}</strong>{text}</div></div>'
        for step, icon, title, text in rows) + '</div>'


def pair(left, right, style=""):
    return f'<div class="w-pair {style}">{left}<div>{right}</div></div>'


page("p17", "接入规范", "改了五份规范，怎么找出了七份文档？",
     "这次还找到了测试数据说明和最初的需求稿。我先让 GSD 把七份一起读进来",
     route((art(SEARCH), "接着上次的调查", "代码已查完，还缺项目规划"),
           (art(FOLDER), "指定目录", "<code>docs/specs/</code>　首次导入"),
           (art(DOC + PEN), "核对清单", "多了数据说明和最初的需求稿"), style="w-short")
     + '<div class="w-commands"><div data-reveal="0">' + copy_text("$gsd-onboard")
     + '</div><div data-reveal="1">' + copy_text("$gsd-ingest-docs docs/specs --mode new")
     + '</div></div><div class="w-tip" data-reveal="2">五份规范 ＋ 两份参考资料，这次先一起导入</div>',
     ["沿用上节的代码调查", "指定第一次导入", "确认七份输入"])

# 两个箭头的方向分别对应一次引用，不能画成文件处理顺序。
LOOP = """
<svg class="w-loop" viewBox="0 0 156 86" fill="none" stroke="#ad472a"
     stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
 <path d="M7 34Q68 -11 146 30m-10 -17 10 17-21 2M148 51Q80 98 9 55m10 18L9 55l21 -1"/>
</svg>"""

page("p17a", "接入规范", "导入为什么停了？",
     "验收文档和测试数据说明互相引用，计划和任务也是。GSD 这次遇到两组循环引用，停了下来",
     pair('<div data-reveal="0"><strong>第一次导入的报错</strong>'
          + excerpt("blocked", "两组循环引用，ACCEPTANCE 与 fixtures/README，PLAN 与 TASKS")
          + '</div>',
          f'<div class="w-loop-demo" data-reveal="1"><div>{art(CHECK)}验收文档</div>'
          f'<div>数据在哪儿？{LOOP}验哪一条？</div><div>{art(DOC)}数据说明</div></div>'
          '<div data-reveal="1">计划和任务也互相引用</div>')
     + '<div class="w-tip" data-reveal="2">类型变了怎么算？大文件能显示多大？　查 <code>SPEC.md</code> 第 12 节</div>',
     ["找出中断原因", "看两份文件如何互相引用", "另看两条警告"])

page("p17b", "接入规范", "不改原文，怎么避开循环引用？",
     "用 manifest 列一张导入清单。这次只合并四份，另外三份仍留在原处",
     pair(notes((0, DOC + PEN, "导入清单 manifest 里写四份", "SPEC、ACCEPTANCE、BRIEF、PLAN"),
                (1, FOLDER, "这三份留着查", "TASKS、测试数据说明、最初的需求稿")),
          '<div data-reveal="2"><strong>重新导入的结果</strong>'
          + excerpt("synthesis", "合成完成，没有阻塞或警告，四处冲突已自动处理")
          + '<div>核对过了，四处都按 <b>SPEC</b> 处理</div></div>', "w-manifest")
     + pop("指定四份文档 · 本次发给 Codex 的原文", "查看重新导入的请求", copy_text(RETRY_PROMPT)),
     ["用清单指定四份", "保留其余三份", "核对处理结果"])

page("p17c", "接入规范", "导入以后，怎么知道 GSD 理解对了？",
     "在 .planning/ 里对照原需求，看看新验收和要补的测试有没有漏，做过的功能有没有又排进去",
     pair(notes((0, DOC, "PROJECT.md", "这次改什么，哪些地方不动？"),
                (1, CHECK, "REQUIREMENTS.md", "四个新案例和年龄的前后值都在吗？"),
                (2, PLAN, "ROADMAP.md", "只排了一个阶段，具体任务还没定")),
          '<div data-reveal="1"><strong>这次导入的要求</strong>'
          + excerpt("requirements", "14 条对应关系包括 6 条规则、4 个验收案例和 4 项补测")
          + '</div><div class="w-tip" data-reveal="2"><code>Plans: TBD</code>　任务待定</div>')
     + '<div class="w-caption" data-reveal="3"><code>STATE.md</code> 记录进度　｜　提交后，再跑一次 <code>$gsd-onboard</code></div>',
     ["看项目范围", "核对验收与补测", "看阶段和任务", "完成接入"])

page("p17d", "讨论做法", "已经写清需求了，还要讨论什么？",
     "把还要拿主意的事挑出来。比如，旧图提示放在哪儿，哪些检查要人来做？",
     pair(notes((0, FOLDER, "onboard 建议打开管理面板", "用 manager 看各阶段的进度"),
                (1, PLAN, "导入后建议直接排任务", "用 plan-phase 制订开发计划")),
          '<div data-reveal="2">' + art(TALK) + '<strong>我先和 GSD 商量做法</strong>'
          + copy_text("$gsd-discuss-phase 1") + '</div>', "w-choice")
     + '<div class="w-tip" data-reveal="3">两边怎么报错　→　提示放哪儿　→　哪些能自动测</div>',
     ["接入向导的建议", "导入后的建议", "先讨论做法", "选出三个问题"])

# 验收 2 的设计示意，不能把尚未做出的提示叠到实测截图上。
NOTICE = """
<div class="w-design">
  <strong>想要的效果 · 只修好右边</strong>
  <div class="w-mock">
    <svg viewBox="0 0 520 230" preserveAspectRatio="none" aria-hidden="true"
         stroke="#354960" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <path fill="#fffefa" d="M6 6Q250 2 513 7L516 222Q270 227 5 222Z"/>
      <path fill="#dbeaf9" d="M6 6Q250 2 513 7L514 33L6 32Z"/>
      <path stroke-width="8" d="M22 19h1m14 0h1m14 0h1"/>
      <path fill="none" stroke-width="2" d="M6 111Q250 113 514 110M260 34l-1 76"/>
    </svg>
    <div class="w-fields"><span>Before　<code>{</code><br><em>左边还错着</em></span>
      <span>After　<code>{"n":2}</code><br><b>右边已改好</b></span></div>
    <div class="w-notice" data-reveal="2">上次有效结果（当前输入无效）</div>
    <div class="w-last" data-reveal="1">1 处变化　<span class="w-n">n　1 → 2</span></div>
  </div>
</div>"""

page("p17e", "讨论做法", "右边改对了，哪句提示该消失？",
     "撤掉右边的报错。左边还错着，先别重新比，旧图和提示都留着",
     pair(NOTICE,
          '<div data-reveal="0"><strong>两个输入框各记各的错</strong>'
          '<code>beforeError</code>　和　<code>afterError</code></div>'
          '<div data-reveal="1"><strong>只修右边，先别重新比</strong></div>'
          '<div data-reveal="2"><strong>把旧图提示放在差异数上方</strong></div>'
          '<div data-reveal="3">' + excerpt("notice", "讨论决定在差异摘要上方提示，输入错误只在各自输入框旁显示") + '</div>',
          "w-notice-demo"),
     ["左右分别记错", "只修一边不重算", "提示放在差异数上方", "去掉重复的报错"])

page("p17f", "讨论做法", "哪些交给程序测，哪些自己看？",
     "程序能查旧结果还在不在、该不该提示。字能不能看清、会不会挡图，还得打开页面看",
     route((art(EDITOR), "测试放哪儿", "放在功能代码旁边<br><code>apps/www/src/</code>"),
           (art(CHECK), "用什么跑", "直接用 <code>node --test</code><br>不用改项目配置"),
           (art(SEARCH), "测一次实际操作", "只修右边，右边还报错吗？<br>旧图还在吗？"),
           (art(TALK), "打开浏览器看", "字看得清吗？<br>有没有挡住图？"), style="w-short")
     + '<div class="w-strip" data-reveal="1">' + excerpt("options", "选择直接运行 node --test，不在 package.json 加测试命令") + '</div>',
     ["放在功能代码旁边", "为什么没选推荐项", "检查实际的状态变化", "留给人看的部分"])

page("p19", "讨论做法", "换个 Agent，怎么知道刚才定了什么？",
     "打开 01-CONTEXT.md，先看定下的做法，再顺着引用找到规范和验收案例",
     '<div class="w-strip" data-reveal="0">' + excerpt("context", "01-CONTEXT.md 已生成，等待审阅") + '</div>'
     + route((art(TALK), "记下讨论结果", "<code>01-CONTEXT.md</code>"),
             (art(CHECK), "对照刚才的选择", "左右分开报错，两边都对了才重算"),
             (art(LINK), "查原文", "需求、验收案例和代码调查"), style="w-short")
     + '<div class="w-tip" data-reveal="3">审阅通过，请 GSD 提交讨论结果，先停在这里</div>',
     ["生成讨论记录", "看第 1 条和第 4 条", "找到原来的依据", "确认并提交"])

# 同一页先回顾操作，再讲选择的理由，最后用假设的测试步骤引出审计划。
def recap():
    work = route(
        (art(CHECK), "明确需求", "什么时候该提示这是旧图？"),
        (art(DOC + PEN), "更新五层规范", "写入新规则和四个验收案例"),
        (art(FOLDER), "把规范导入 GSD", "五份都改了，选了四份导入"),
        (art(TALK), "和 GSD 讨论细节", "怎么报错、怎么提示、怎么测"),
        style="w-short w-done", together=True)
    tips = [
        (SEARCH, "不知道从哪儿接着做？", "$gsd-onboard", "查项目还缺什么，给出下一步建议"),
        (FOLDER, "文档互相引用，导入卡住了？", "--manifest", "指定导入哪些文件，冲突时以哪份为准"),
        (TALK, "需求定了，做法还没定？", "$gsd-discuss-phase 1", "拿验收案例选方案，把决定写进 01-CONTEXT.md"),
        (EDITOR, "推荐项一定要选吗？", "node --test", "想少改配置，就直接跑测试，不改 package.json"),
    ]
    examples = "".join(
        f'<div data-reveal="{1 + i // 2}">{art(icon)}<div><strong>{question}</strong>'
        f'<code>{command}</code><div>{detail}</div></div></div>'
        for i, (icon, question, command, detail) in enumerate(tips))
    return (f'<div class="w-recap"><div>{work}'
            '<div class="w-pending"><b>还没做</b>排任务、写测试、改功能</div></div>'
            '<div data-reveal="1"><h3>下次还用得上这四招</h3>'
            f'<div class="w-tips">{examples}</div></div>'
            '<div data-reveal="3"><h3>假设第一次比较成功后，计划只测这两步</h3>'
            f'<div class="w-skip"><div>{window(True)}<strong>两边都输错</strong></div>'
            f'<div>{ARROW}<b>一起改对</b></div>'
            f'<div>{window(False)}<strong>两边都修好，重新比较</strong></div></div>'
            '<div class="w-tip">如果只修好右边，提示就提前消失了，照这份计划能发现吗？</div>'
            '<div class="w-next">6.3　让 GSD 排任务，再对照验收案例检查计划</div></div></div>')


page("p20", "本节小结", "用 GSD 接手已有项目，怎么做？",
     "从旧图提示的需求出发，更新规范、导入文档、商量做法。下一节再排任务、查遗漏",
     recap(), ["这节课做了哪四件事", "查缺什么，选哪些文档", "拿验收案例和项目约束选方案", "计划能发现提示撤早了吗"])

lesson.write()
