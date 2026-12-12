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
                 lead=answer, html=f'<div class="wf62">{html}</div>',
                 steps=steps, **options)


def route(*items):
    return '<div class="wf-route">' + ''.join(
        f'<div data-reveal="{i}"><b>0{i + 1}</b><strong>{title}</strong>{detail}</div>'
        for i, (title, detail) in enumerate(items)
    ) + '</div>'


def rows(*items):
    return ''.join(
        f'<div class="wf-row" data-reveal="{i}"><span>{left}</span><b>{right}</b></div>'
        for i, (left, right) in enumerate(items)
    )


def result(step, heading, invalid=False):
    after = '{' if invalid else '{"n":2}'
    error = ' class="wf-error"' if invalid else ''
    return f"""
    <div data-reveal="{step}">
      <strong>{heading}</strong>
      <div class="wf-editor">
        <div>Before <code>{{"n":1}}</code></div>
        <div{error}>After <code>{after}</code> {"报错" if invalid else ""}</div>
      </div>
      <div class="wf-tree"><code>{{ }}</code><span>n：<del>1</del> → 2</span>1 处变化</div>
    </div>"""


page("p11", "说清需求", "怎样在当前仓库把 GSD 工作流建起来？",
     "先说清改什么、怎么验收，再让 GSD 根据原来的文档制订计划",
     route(("说清需求", "用户遇到了什么问题？"),
           ("定好验收条件", "页面怎样变化才算做对？"),
           ("让 GSD 排任务", "先做什么，后做什么？"))
     + '<div class="wf-note" data-reveal="2">这节课只做计划，先不改产品代码</div>',
     ["接着用第 5 章的项目", "写出能看到的变化", "安排任务"], layout="lesson-cover")

page("p12", "说清需求", "输入已经错了，为什么还有比较图？",
     "页面保留了上一次的结果。CR-01 要加一句提示，让用户知道这张图是哪一次的",
     '<div class="wf-pair">' + result(0, "① 比较成功") + result(1, "② 删掉 After 的后半段", True)
     + '</div><div class="wf-note" data-reveal="2">两张图一模一样，右边的图还是上一次的结果</div>'
       '<div class="wf-banner" data-reveal="3">③ 在结果区加一句：<b>上次有效结果（当前输入无效）</b></div>',
     ["界面示意：一处变化", "After 只剩左花括号", "认出旧图", "只加提示"])

page("p13", "说清需求", "这句提示什么时候出现，什么时候消失？",
     "有旧图、输入又有错，才显示提示。两边都改对并重新比较后，提示消失",
     """
     <div class="wf-cases">
       <div data-reveal="0"><strong>① 弄错 After</strong>Before　<code>{"n":1}</code><br>
         <span class="wf-error">After　{　报错</span><b>保留旧图和摘要，显示提示</b></div>
       <div data-reveal="1"><strong>② 两边都错后，只修好 After</strong>
         <span class="wf-error">Before　{　报错</span><br>After　<code>{"n":2}</code><b>旧图不变，提示还在</b></div>
       <div data-reveal="2"><strong>③ 再修好 Before</strong>Before　<code>{"n":2}</code><br>
         After　<code>{"n":2}</code><b>比较完成，零差异，提示消失</b></div>
     </div>
     <div class="wf-banner" data-reveal="3">④ 另开新页面，第一次就输错　<b>只报错，没有旧图，也不显示这句提示</b></div>""",
     ["有旧图", "还有一边错", "两边相同", "从没比较成功"])

page("p14", "准备计划", "动手之前，先确认哪几件事？",
     "打开第 5 章用的 JSON Crack 项目，查清代码改到了哪儿、需求写在哪儿、哪些还没测",
     rows(("项目目录", "找自己的 JSON Crack 分支和上次提交，别打开课件仓库"),
          ("代码怎么走", "从两边的输入找到更新比较图的代码"),
          ("原来的要求", "打开 docs/specs/，找到已经确认的验收条件"),
          ("现有测试", "逐条对照：哪些测过了？哪些还得补？")),
     ["找对项目", "查看 6.1 的调查记录", "找原文档", "找漏测的情况"])

page("p15", "准备计划", "已经有需求文档了，还要重写吗？",
     "不用。先在 docs/specs/ 里补上这次确认的改动，再让 GSD 读这五份文档",
     rows(("<code>BRIEF.md</code>", "写原因：用户可能把旧图当成新结果"),
          ("<code>SPEC.md</code>", "加一条 REQ-CR01：只补提示，不改比较规则"),
          ("<code>ACCEPTANCE.md</code>", "写下刚才四种情况，编号 AC-CR01-1 到 4"),
          ("<code>PLAN.md</code> 和 <code>TASKS.md</code>", "补上这次计划和任务的链接")),
     ["为什么改", "改什么", "怎么验收", "从哪里找计划"])

page("p15b", "准备计划", "哪些能让程序测，哪些得自己看？",
     "让程序核对数字和提示状态，在浏览器里走一遍操作，再看提示是否醒目",
     '<div class="wf-pair wf-tests"><div>' + result(0, "比较结果示意", True)
     + '<div class="wf-banner" data-reveal="1">上次有效结果（当前输入无效）</div></div>'
       '<div><div data-reveal="0"><b>① 单元测试</b>　n 从 1 到 2，只算一处变化</div>'
       '<div data-reveal="1"><b>② 状态测试</b>　还有一边错，提示就该留着</div>'
       '<div data-reveal="2"><b>③ 浏览器操作</b>　两边改好后，提示消失</div>'
       '<div data-reveal="3"><b>④ 人工检查</b>　字看得清吗？挡住图了吗？</div></div></div>',
     ["计算结果", "显示条件", "实际操作", "阅读感受"])

page("p15a", "准备计划", "做这些测试，还要装新工具吗？",
     "不用。Node.js 24 自带测试工具，项目里也有现成的检查命令",
     shot("external/nodejs-builtin-test-runner.png", "nodejs.org · Test runner",
          "Node.js 官方文档中的测试和断言示例", height=295)
     + '<div class="wf-note" data-reveal="1"><code>node:test</code> 运行测试　<code>node:assert</code> 核对结果</div>'
       '<div class="wf-note" data-reveal="2">继续用项目里的 lint 和 build，再打开浏览器检查页面</div>',
     ["找内置工具", "运行和核对", "保留项目检查"], layout="evidence-scene",
     refs=[ref("Node.js 测试文档", "https://nodejs.org/api/test.html")])

page("p18", "安排任务", "怎样让 GSD 把需求排成任务？",
     "先读文档，再确认范围，最后制订计划。需求看 docs/specs/，进度看 .planning/",
     route(("读原文档", "<code>$gsd-ingest-docs</code>"),
           ("确认这次改什么", "<code>$gsd-discuss-phase</code>"),
           ("排出先后顺序", "<code>$gsd-plan-phase</code>"))
     + '<div class="wf-note" data-reveal="2">需求以 docs/specs/ 为准，执行进度记在 .planning/</div>'
       '<div class="wf-banner" data-reveal="3">最多三项，依次做：<b>补漏掉的测试 → 先写测试再加提示 → 用浏览器复查并交付</b></div>',
     ["核对五份输入", "确认只加提示", "每项任务都要能检查", "这次的任务顺序"],
     refs=[ref("GSD Core v1.24.0", "https://github.com/open-gsd/gsd-core/tree/9302bb79b05978f2f061cbaf0cfe4e9929dac960")])

for pid, question in [("p16", "怎样把已有的需求文档交给 GSD？"),
                      ("p17", "GSD 会怎样安排这次修改？")]:
    page(pid, "安排任务", question, "", '<div data-reveal="0"></div>', ["实操"])

page("p19", "检查计划", "计划和原需求不一样，听谁的？",
     "以确认过的需求为准。先改计划，别让计划改了需求",
     """
     <div class="wf-pair">
       <div data-reveal="0"><strong>原需求</strong>输入出错时，<b>保留</b>上次的比较图
         <div class="wf-tree"><code>{ }</code><span>n：1 → 2</span>1 处变化</div></div>
       <div data-reveal="1"><strong>假设计划这样写</strong>输入出错时，<b class="wf-error">清空</b>比较图
         <div class="wf-tree wf-empty">没有结果</div></div>
     </div>
     <div class="wf-banner" data-reveal="2">改回原来的要求：<b>保留旧图，再加上提示</b></div>""",
     ["对照需求", "假设写成清空", "改计划"])

page("p20", "检查计划", "有了计划，就可以直接写代码了吗？",
     "还不能。先逐条核对需求，看计划里有没有安排对应的检查和任务",
     route(("验收条件", "只修好一边，提示还在"),
           ("怎么检查", "保留 Before 的错误，修好 After"),
           ("哪项任务负责", "给提示加测试，再改代码"))
     + '<div class="wf-note" data-reveal="3">6.3 先检查计划　→　6.4 再改代码、看实际效果</div>',
     ["拿第二条验收举例", "对应实际操作", "找到负责的任务", "交给下一节"])

lesson.write()
