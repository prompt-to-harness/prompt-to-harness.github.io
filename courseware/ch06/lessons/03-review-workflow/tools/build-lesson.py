#!/usr/bin/env python3
"""6.3 页面源。每次展开对应 script.json 中的一段讲述。"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "tools"))
from lessonkit import Lesson, ref  # noqa: E402

lesson = Lesson(
    __file__, "6.3", "怎样判断这条 GSD 流程符合预期",
    summary="对照原需求检查 GSD 的计划，用旧图提示的例子判断该补计划，还是该查代码。",
    prep=[
        "保留 6.2 的工作区，打开 docs/specs/ 和 .planning/。对照原验收、REQ-CR01 和 AC-CR01-1 到 4，找出各自的任务和检查方法。",
        "查看阶段计划是否在三个任务以内、是否逐项修改、何时停下让人检查。用 git status 和差异核对源码及锁文件，不在本节改产品代码。",
        "实操后补 p24 的画面、结论和口播。记录能否开始开发、理由、待补项，以及一处需要人看界面的地方。",
    ],
)


def page(pid, segment, question, answer, body, steps, **options):
    lesson.scene(id=pid, segment=segment, label=question.rstrip("？"), title=question,
                 lead=answer, html=f'<div class="wf62 review63">{body}</div>',
                 steps=steps, **options)


def path(*items):
    return '<div class="wf-route">' + ''.join(
        f'<div data-reveal="{i}"><b>{number}</b><strong>{title}</strong>{detail}</div>'
        for i, (number, title, detail) in enumerate(items)
    ) + '</div>'


def compare(*pairs, quiz=False):
    return ''.join(
        f'<div class="wf-row" data-reveal="{0 if quiz else i}"><span>{left}</span>'
        f'<b data-reveal="{i + 1 if quiz else i}">{right}</b></div>'
        for i, (left, right) in enumerate(pairs)
    )


page("p21", "为什么要检查", "怎样判断这条 GSD 流程符合预期？",
     "拿原需求对照计划，看每条要求有没有人做、有没有办法检查",
     path(("6.2", "制订计划", "给旧图加一句提示"),
          ("6.3", "检查计划", "四种情况都安排了吗？"),
          ("6.4", "按计划开发", "检查通过后，先写测试")),
     ["回到旧图提示", "核对四种情况", "何时开始写测试"], layout="lesson-cover")

page("p22", "为什么要检查", "AI 说计划做好了，为什么还要检查？",
     "计划写完了，也可能漏掉一条需求",
     """
     <div class="wf-pair">
       <div data-reveal="0"><strong>示例 · AI 的回复</strong>“计划已经写好了。”</div>
       <div data-reveal="1"><strong>计划里列了三种情况</strong>
         ① 一边输错<br>② 两边都错，只修好一边<br>③ 两边都修好，重新比较</div>
     </div>
     <div class="wf-banner" data-reveal="2"><b class="wf-error">漏了第 ④ 种</b>　新开页面，第一次就输错</div>""",
     ["示例回复", "三种情况的共同点", "从来没有旧图"])

page("p23", "怎么检查", "检查一份计划，主要看什么？",
     "看需求有没有变、检查有没有漏、能改哪里、什么时候要停",
     path(("01", "需求对吗？", "要保留旧图，还是清空？"),
          ("02", "检查全吗？", "第一次就输错，测了吗？"),
          ("03", "能改哪里？", "要动比较算法吗？"),
          ("04", "何时停下？", "哪一步得等人确认？")),
     ["需求", "检查", "范围", "停下确认"])

page("p23a", "怎么检查", "怎么知道 AI 有没有误解或漏掉需求？",
     "从原需求出发，逐条找出计划里要检查的结果",
     compare(("① 一边输错", "保留旧图和摘要，提示这是上次的结果"),
             ("② 两边都错，只修好一边", "还有一边错，旧图和提示都要留着"),
             ("③ 两边都修好，重新比较", "显示新结果，旧图提示消失"),
             ("④ 第一次就输错", '<span class="wf-error">示例计划漏了这条</span>　应当只报错，没有旧图和提示'))
     + '<div class="wf-note" data-reveal="4">程序查提示有没有出现　·　人看提示和图放在一起会不会看错</div>',
     ["旧图还在", "只修好一边", "重新比较", "补上第四条", "人看什么"])

page("p23b", "怎么检查", "怎么防止 AI 改了不该改的地方？",
     "写清楚允许改的文件，超出范围就停下来问人",
     compare(("“完善提示功能”", "只改结果区的提示和对应测试"),
             ("“顺便优化一下”", "不改比较算法，不换依赖"),
             ("“做完告诉我”", "需要动其他文件时，先说明原因，等我确认")),
     ["允许改什么", "不改什么", "何时等人确认"])

page("p24", "怎么检查", "上一节生成的计划，符合这些要求吗？", "",
     '<div class="wf-banner" data-reveal="0">实操占位：对照原需求检查 6.2 的计划，找出需要人看的地方，判断能否开始开发</div>',
     ["现场核对计划"])

page("p25", "发现问题怎么办", "AI 做偏了，继续加要求有用吗？",
     "方向错了，先停下来纠正目标。顺着错路反复改，就是钻牛角尖",
     """
     <div class="wf-cases">
       <div data-reveal="0"><strong>① AI 的提议</strong>“输入出错就清空旧图。”<div class="wf-tree wf-empty">没有结果</div></div>
       <div data-reveal="1"><strong>② 我接着说</strong>“那就加一句说明。”<div class="wf-tree wf-empty">结果已清空</div></div>
       <div data-reveal="2"><strong>③ 我又说</strong>“再把字放大。”<div class="wf-tree wf-empty"><b class="wf-error">结果已清空</b></div></div>
     </div>
     <div class="wf-banner" data-reveal="3">回到原需求：<b>保留旧图</b>，告诉用户这是上次的结果</div>""",
     ["假设清空旧图", "补一句话", "放大文字", "纠正目标"])

page("p26", "发现问题怎么办", "为什么 AI 照我说的做了，问题还在？",
     "只说想用的办法，没说想解决的问题，AI 就可能帮错忙",
     """
     <div class="wf-pair">
       <div data-reveal="0"><strong>我问的是办法 Y</strong>“怎么把提示字调大？”</div>
       <div data-reveal="1"><strong>我想解决的问题 X</strong>“用户把旧图当成了这次的结果。”</div>
     </div>
     <div class="wf-banner" data-reveal="2">换个问法：输入错了，图还在。<b>怎么让用户知道这是上次的结果？</b></div>
     <div class="wf-note" data-reveal="3">只问 Y，没说 X，这就叫 X-Y problem</div>""",
     ["字号", "误认旧图", "换个问法", "给现象起名"],
     refs=[ref("The XY Problem", "https://xyproblem.info/")])

page("p27", "发现问题怎么办", "发现结果不对，先做什么？",
     "用同样的输入再试一次，找出从哪一步开始不对，再对照原需求",
     '<strong data-reveal="0">假设：只修好一边，旧图提示就消失了</strong>'
     + path(("01", "再试一次", "先比较成功，再把两边都改错"),
            ("02", "找到出错那一步", "只修好 After，提示消失"),
            ("03", "对照原需求", "Before 还错着，提示应该保留"),
            ("04", "查计划", "有没有安排这一步检查？")),
     ["重现问题", "只修好 After", "对照规则", "找任务"])

page("p28", "发现问题怎么办", "该补计划，还是查代码？",
     "计划没写清就先补计划。检查方法正确、结果仍不对，再查代码",
     """
     <strong data-reveal="0">计划里写了“只修好一边，提示还在”吗？</strong>
     <div class="wf-pair">
       <div class="decision" data-reveal="1"><strong>没写 → 补计划</strong>补上这一步，写清要检查什么</div>
       <div class="decision" data-reveal="2"><strong>写了 → 核对测试</strong>确认只修了一边，测试也检查了提示</div>
     </div>
     <div class="wf-banner" data-reveal="3">测试没错，提示却消失了 → <b>到 6.4 再查代码</b></div>""",
     ["找这一步", "漏了怎么办", "核对测试", "何时查实现"])

page("p30", "发现问题怎么办", "这份开发计划，哪三处需要改？",
     "先核对需求，再按需求写测试，最后还要让人看实际页面",
     compare(("① 直接改提示", "先核对四种情况，别漏掉第一次就输错"),
             ("② 照着改好的代码补测试", "先按需求写测试，检查只修好一边时的提示"),
             ("③ 测试全过就算完成", "打开页面，看看能不能一眼认出旧图"), quiz=True),
     ["先看三行计划", "先检查", "测试按什么写", "人还要看什么"])

page("p31", "何时开始开发", "什么时候可以让 AI 开始改代码？",
     "需求对得上、检查没遗漏、改动范围清楚、知道何时停下来问人，就可以开始",
     path(("6.2", "制订计划", "原来的要求和新增的四种情况"),
          ("6.3", "写下检查结果", "能否开工？还缺什么？哪一步要人看？"),
          ("6.4", "通过后再开发", "先写测试，再改代码，最后看页面")),
     ["原需求和新要求", "记录判断理由", "从测试开始"])

lesson.write()
