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


def route(*items):
    return '<div class="wf-route">' + ''.join(
        f'<div data-reveal="{i}"><b>0{i+1}</b><strong>{title}</strong>{detail}</div>'
        for i, (title, detail) in enumerate(items)
    ) + '</div>'


def rows(*items):
    return ''.join(
        f'<div class="wf-row" data-reveal="{i}"><span>{label}</span><b>{detail}</b></div>'
        for i, (label, detail) in enumerate(items)
    )


def practice(pid, segment, question, task):
    page(pid, segment, question, "",
         f'<div class="wf-banner" data-reveal="0">实操占位：{task}</div>', ["实操占位"])


def result(heading, step, position):
    notice = '<div class="cr-notice">上次有效结果（当前输入无效）</div>'
    return f"""
    <div data-reveal="{step}"><strong>{heading}</strong>
      <div class="wf-editor"><code>Before {{"n":1}}</code><code class="wf-error">After {{　格式错误</code></div>
      {notice if position == 'near' else ''}
      <div class="wf-tree"><code>n</code><span><del>1</del> → 2</span>1 处差异</div>
      {'<div class="cr-fold">向下滚动后才看得见</div>' + notice if position == 'below' else ''}
    </div>"""


page("p32", "先写测试", "工作流检查完了，接下来做什么？",
     "按 GSD 的计划，给旧图加一句提示，再亲手验收",
     route(("写测试", "漏了提示，能发现吗？"),
           ("改代码", "只改跟提示有关的地方"),
           ("人工验收", "能看出这是上次的结果吗？")),
     ["测试", "修改范围", "人工验收"], layout="lesson-cover")

page("p32a", "先写测试", "这次到底要改什么？",
     "输入出错时，保留旧图和摘要，告诉用户这是上次的结果",
     '<div class="wf-pair">' + result("没有提示时", 0, None) + result("加上提示后", 1, "near")
     + '</div><div class="wf-note" data-reveal="1">CR-01 需求示意</div>',
     ["右边只剩一个左花括号", "标明结果来自上次比较"])

page("p32b", "先写测试", "为什么不直接让 AI 改代码？",
     "先试出测试能抓住什么错，改完再跑，结果才有说服力",
     rows(("直接改，只查旧图", "就算漏了提示，旧图还在，测试也会通过"),
          ("先写测试，再改代码", "同时检查旧图和提示，少了哪一个都得报错"))
     + '<div class="wf-banner" data-reveal="2">用同一条测试，对比修改前后的结果</div>',
     ["只查图会漏掉什么", "补上提示检查", "前后用同一条测试"])

page("p33", "先写测试", "怎么知道测试真的有用？",
     "该有提示却没有时，测试得因为缺这句话而失败",
     """<div class="wf-pair">
       <div class="cr-branch" data-reveal="0"><strong>原来没有提示</strong>
       先看测试为什么失败<br><b>补上提示 → 再跑同一条测试</b></div>
       <div class="cr-branch" data-reveal="1"><strong>原来就有提示</strong>
       只在临时副本里去掉提示<br><b>确认测试失败 → 恢复提示再测</b></div>
     </div>
     <div class="wf-note" data-reveal="2">测试没跑起来，不算发现了问题</div>""",
     ["原来没有", "原来已有", "核对失败原因"])

practice("p34", "先写测试", "实操：测试能发现这个问题吗？",
         "用 GSD 写测试，检查该有提示却没有时，测试能否发现问题")

page("p34a", "检查修改", "AI 改完代码，我们要检查什么？",
     "看提示对不对、有没有多改、原来的功能还能不能用",
     route(("对照需求", "四种情况都要测，不能跳过失败的测试"),
           ("看代码改动", "用 git diff 查有没有动比较算法、统计或筛选"),
           ("重跑原来的检查", "再试一次正常比较，核对图和摘要")),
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
         f'<div data-reveal="{i}"><strong>{i+1}．{title}</strong>'
         + field("左", left) + field("右", right)
         + f'<div class="cr-output">{graph}<br><b>{notice}</b></div></div>'
         for i, (title, left, right, graph, notice) in enumerate(states)
     ) + '</div>',
     [s[0] for s in states])

page("p36a", "人工验收", "还有哪些情况容易漏掉？",
     "留意第一次就输错、只改好一边，以及小屏幕上看不见提示的情况",
     rows(("新开页面就输错", "只报输入错误，没有旧图，也别说有上次结果"),
          ("两边都错，只改好右边", "右边的报错消失，左边的报错和旧图提示还在"),
          ("把窗口缩到手机宽度", "看图时还能看清整句提示吗？")),
     ["从未比较成功", "区分两种提示", "小屏幕"])

practice("p37", "人工验收", "实操：实际用起来符合预期吗？",
         "打开浏览器，按四个案例检查报错、旧图和提示，再看输入改好后结果是否更新")

page("p40", "人工验收", "怎样才算真正完成了这次需求？",
     "改动符合需求，测试通过，人在界面上也验收通过，才能交付",
     rows(("代码改了什么？", "对照 CR-01，列出改动和对应的测试"),
          ("测试查出了什么？", "留下缺少提示时的失败原因和恢复后的测试结果"),
          ("人看到了什么？", "逐条记录四个案例的实际表现和验收结论"))
     + '<div class="wf-banner" data-reveal="3">测试通过，只说明测过的项目过了，不等于用户已经认可</div>',
     ["代码改动", "测试记录", "人工验收记录", "测试能说明什么"])

lesson.write()
