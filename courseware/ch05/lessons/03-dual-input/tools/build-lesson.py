#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""5.3 不设边界会怎么翻车？双输入与跑偏救场：页面源，生成 lesson.js。"""
import sys
from html import escape
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "tools"))
from lessonkit import (  # noqa: E402
    Lesson,
    chapter_map,
    code_lines,
    diff_arch,
    flow_arrow_svg,
    pop,
    ref,
    repro,
)

lesson = Lesson(
    __file__,
    "5.3",
    "不设边界会怎么翻车？双输入与跑偏救场",
    summary="拿 /diff 双输入做一次「放手写 vs 划边界」对比实验，看清不立规矩怎么多花钱又改乱，把 /diff 页面稳稳做出来，再学会写歪时第一时间叫停和重来",
    prep=[
        "确认教学分支停在 5.2 检查点（5759efcb），TASK-01 模型与 TASK-02 合并图 / DiffGraph 已完成且共享包已最新 build",
        "备好本次 A/B 对照实跑分支与提交：对照组 A（feat/ch05-03-a / 3a3b90ec）与实验组 B（feat/ch05-03-b / 595183dd）",
        "p27 演示 B 组 1 轮原地小修时，基于 595183dd 新开一条干净的 Codex 会话（不要续聊 B 组原对话，原对话上下文窗口已用 229K / 258K、仅剩 12%）",
        "准备启动 pnpm dev:www 本地服务，编辑器定位 docs/specs/TASKS.md（TASK-03）、PLAN.md §3 与 fixtures/c03、c14~c18",
        "确认网络/代理可拉取 Google Fonts，防止 pnpm --filter www build 时 next/font 拉字体报错",
    ],
)
scene = lesson.scene


# ---------- 开篇 ----------
scene(
    id="p21",
    segment="开篇",
    layout="lesson-cover",
    label="不设边界会怎么翻车？双输入与跑偏救场",
    title="不设边界会怎么翻车？",
    lead="做 /diff 双输入页面：先比放手写和划边界差在哪，再核查 B 组并小修定稿，最后学写歪怎么救",
    html=(
        chapter_map(3)
        + '<div class="ch5-p21-bridge" data-reveal="1">'
        '<span class="p-tag" data-role="ctx">5.1–5.2 已就位</span>'
        '<span><b>底层算差异和画图都已就位</b>；一进网页交互，不先划清边界，AI 很容易到处加戏、顺手改坏老页面</span>'
        "</div>"
        '<div class="ch5-p21-goals-wrap" data-reveal="2">'
        '<div class="ch5-p21-goals-head">'
        '<span class="p-tag" data-role="us">5.3 按顺序做三件事</span>'
        "<span>先比清差别 → 再核查 B 组并小修定稿 → 写歪了知道怎么救</span>"
        "</div>"
        '<div class="ch5-p21-flow">'
        '<div class="ch5-p21-card" data-role="tool">'
        '<span class="ch5-p21-num">01 · 先做对比</span>'
        "<h3>比「放手写」和「划边界」</h3>"
        "<p>同一个需求跑两遍，看清不写「先不做」会多改多少代码、多花多少钱</p>"
        "</div>"
        f'<div class="ch5-step-arr">{flow_arrow_svg("p21-a1", "#5A51D1", "0.10s", width=28)}</div>'
        '<div class="ch5-p21-card" data-role="ok">'
        '<span class="ch5-p21-num">02 · 核查与小修</span>'
        "<h3>验完 B 组再做 1 轮小修</h3>"
        "<p>查改动、点页面、跑构建，抓出 2 处偷跑的 CR-01 后开新会话定稿</p>"
        "</div>"
        f'<div class="ch5-step-arr">{flow_arrow_svg("p21-a2", "#D9481C", "0.20s", width=28)}</div>'
        '<div class="ch5-p21-card" data-role="gate">'
        '<span class="ch5-p21-num">03 · 写歪救场</span>'
        "<h3>半路抓包和退回重来</h3>"
        "<p>分清什么时候小修一两轮，什么时候连错两次果断退回 5.2 重开</p>"
        "</div>"
        "</div></div>"
    ),
    steps=["本章位置", "5.1–5.2 已就位", "5.3 按顺序做三件事"],
)


# ---------- 任务边界 ----------
scene(
    id="p22",
    segment="任务边界",
    label="30 秒划清双输入范围：改什么、先不做什么",
    title="30 秒划清双输入范围：改什么、先不做什么？",
    lead="先在目录树里把新页面和老页面隔开，再写死哪些功能这次先不做",
    html=(
        diff_arch(active="input", done=("model", "graph"), reveal=0)
        + '<div class="ch5-p22-grid">'
        '<div class="ch5-p22-col" data-reveal="1">'
        '<div class="ch5-p22-col-head"><span class="p-tag" data-role="us">① 先划文件</span><span>绿色只动新页面，红色一行别碰</span></div>'
        '<ul class="p-tree" style="padding:6px 12px;font-size:15px;line-height:1.32;flex:1">'
        '<li class="is-open"><span class="p-path">apps/www/src</span><span class="p-note">绿改红禁</span>'
        '<ul style="padding-left:18px;margin-left:6px">'
        '<li class="is-allow"><span class="p-path">pages/diff.tsx · features/diff/ · useDiff.ts</span><span class="p-note">✓ 只动新页面和页面状态</span></li>'
        '<li class="is-block"><span class="p-path">pages/editor.tsx · useFile.ts · useJson.ts</span><span class="p-note">✗ 老页面绝不能碰</span></li>'
        '<li class="is-block"><span class="p-path">NotSupported.tsx（带外链）</span><span class="p-note">✗ 不能复用 · 超限提示自己写</span></li>'
        "</ul></li></ul></div>"
        f'<div class="ch5-step-arr" data-reveal="1">{flow_arrow_svg("p22-a1", "#243042", "0.12s", width=28)}</div>'
        '<div class="ch5-p22-col" data-reveal="2">'
        '<div class="ch5-p22-col-head"><span class="p-tag" data-role="gate">② 再划功能</span><span>说清做什么，更要写明先不做什么</span></div>'
        '<div class="ch5-p22-split">'
        '<div class="ch5-p22-sub" style="--c:#15803D;--cl:#F2FBF4;--ct:#11652F">'
        '<h3>✓ 这次只做这三件事</h3>'
        '<div class="ch5-p22-chips">'
        '<span class="p-chip" data-role="ok" style="font-size:13.5px">贴两份 JSON 对比</span>'
        '<span class="p-chip" data-role="ok" style="font-size:13.5px">后续写错留旧图、指明哪边错（c14/15）</span>'
        '<span class="p-chip" data-role="ok" style="font-size:13.5px">首次写错给空白提示（c16）</span>'
        "</div></div>"
        '<div class="ch5-p22-sub" style="--c:#D9481C;--cl:#FFF6F3;--ct:#A8350F">'
        '<h3>✕ 这次先不做（写进 Prompt 拦加戏）</h3>'
        '<div class="ch5-p22-chips">'
        '<span class="p-chip" data-role="gate" style="font-size:13.5px">✗ 本地保存（REQ-033）</span>'
        '<span class="p-chip" data-role="gate" style="font-size:13.5px">✗ 点节点看详情（REQ-034）</span>'
        '<span class="p-chip" data-role="gate" style="font-size:13.5px">✗ 5.4 摘要与筛选</span>'
        '<span class="p-chip" data-role="gate" style="font-size:13.5px">✗ 第 6 章旧图提示语（CR-01）</span>'
        "</div></div></div></div></div>"
    ),
    popovers=[
        pop("为什么要写「这次先不做」？", "为什么一定要写这一条？", "AI 常会把顺手想到的功能一起写出来。提前写死这次哪些先不做，比叮嘱十遍「请保持克制」管用得多"),
    ],
    steps=["双输入在整章里的位置", "① 先在目录树里划清能改和不能改的文件", "② 再写明这次只做什么、先不做什么"],
)


# ---------- 对照实验 ----------
PROMPT_P23_CONTROL = (
    "共享包里已经写好了差异模型和 DiffGraph，帮我在网页版接上双输入对比界面，"
    "支持贴两份 JSON 对比和报错处理，体验顺手做完善点"
)

PROMPT_P23_GUARDED = """请先阅读 docs/specs/TASKS.md 的 §0（全程禁止改动）、§3（TASK-03）、§5（Draft 边界）和 §6（非目标），以及 PLAN.md §3 与共享包 packages/jsoncrack-react 已导出的 compareJson / DiffGraph。

只完成 TASK-03（双输入与错误状态），把已有差异模型和 DiffGraph 接到网页版：
1. 允许改动范围：仅新增 apps/www/src/pages/diff.tsx、apps/www/src/features/diff/**、apps/www/src/store/useDiff.ts，并在 apps/www/src/layout/PageLayout/Navbar.tsx 增加 /diff 入口；接入 DiffGraph 时显式传入 apps/www/src/constants/graph.ts 的 SUPPORTED_LIMIT。
2. 严禁触碰单输入 6 个禁区文件（editor.tsx、features/editor/**、useFile.ts、useJson.ts、parser.ts、JSONCrackComponent.tsx）；严禁复用带外链的 NotSupported.tsx，超限提示自建且不得含外部产品升级链接；不引入新依赖。
3. 本次不做清单：不做本地持久化（REQ-033）、不做节点点击详情（REQ-034）、不抢做 5.4 的差异摘要与「只看变化」开关、不添加第 6 章的旧图提示文案（CR-01）。
4. 边界反例：用 fixtures/c03-nested 作为有效基线；c14-invalid-before 与 c15-invalid-after 出错时必须指明出错侧且保留上次合并图不清空；c16-first-invalid 首次即错显示空状态与出错侧提示；c17/c18 超限不画图且无外链。

完成后运行 pnpm --filter www lint 与 pnpm --filter www build，并输出 git diff --stat 与 git status --short --untracked-files=all。"""

scene(
    id="p23",
    segment="对照实验",
    label="放手让 AI「接双输入页面」，会怎么发挥",
    title="放手让 AI「接双输入页面」，会怎么发挥？",
    lead="同样从 5.2 检查点出发、干同一件事，只差在 Prompt 有没有写边界",
    html=(
        '<div class="p-pair" style="align-items:stretch">'
        '<div class="p-box" data-role="gate" data-reveal="0" style="padding:10px 14px;display:flex;flex-direction:column;justify-content:space-between;gap:7px">'
        '<div><div class="p-head" style="margin-bottom:5px"><h3 style="font-size:20px">对照组 A · 放手写</h3><span class="p-tag" data-role="gate">临时分支</span></div>'
        '<div class="ch5-quote-bubble" data-role="gate" style="font-size:15.5px;padding:8px 12px;line-height:1.38">'
        '<q>“共享包里已经写好了差异模型和 <code>DiffGraph</code>，帮我在网页版接上双输入对比界面，支持贴两份 JSON 对比和报错处理，<em>体验顺手做完善点</em>”</q>'
        "</div></div>"
        '<div class="ch5-miss-chips">'
        '<span class="p-chip" data-role="gate" style="font-size:14px">✗ 没说改哪几个文件</span>'
        '<span class="p-chip" data-role="gate" style="font-size:14px">✗ 没锁禁区</span>'
        '<span class="p-chip" data-role="gate" style="font-size:14px">✗ 没写先不做什么</span>'
        '<span class="p-chip" data-role="gate" style="font-size:14px">✗ 没给报错例子</span>'
        "</div></div>"
        '<div class="p-join" data-reveal="1"><b>VS</b><span>同起点<br>同目标</span></div>'
        '<div class="p-box" data-role="ok" data-reveal="1" style="padding:10px 14px;display:flex;flex-direction:column;justify-content:space-between;gap:7px">'
        '<div><div class="p-head" style="margin-bottom:5px"><h3 style="font-size:20px">实验组 B · 划边界</h3><span class="p-tag" data-role="ok">主功能分支</span></div>'
        '<ul class="ch5-short-list">'
        '<li style="--c:#15803D;--ct:#11652F"><b>① 指文档和范围</b><span>按 <code>TASKS §3</code> 只新开 <code>/diff</code>，传入 <code>SUPPORTED_LIMIT</code>，禁碰 6 个老文件和 <code>NotSupported</code></span></li>'
        '<li style="--c:#15803D;--ct:#11652F"><b>② 写明先不做</b><span>不做缓存、点击详情、摘要和「只看变化」开关</span></li>'
        '<li style="--c:#15803D;--ct:#11652F"><b>③ 给报错例子</b><span><code>c14/c15</code> 留旧图指明哪边错，<code>c16</code> 首次写错给空白提示</span></li>'
        "</ul></div>"
        '<div class="ch5-miss-chips">'
        '<span class="p-chip" data-role="ok" style="font-size:14px">✓ 起点清楚</span>'
        '<span class="p-chip" data-role="ok" style="font-size:14px">✓ 老文件锁死</span>'
        '<span class="p-chip" data-role="ok" style="font-size:14px">✓ 不乱加功能</span>'
        '<span class="p-chip" data-role="ok" style="font-size:14px">✓ 出错有例子对</span>'
        "</div></div></div>"
        '<div class="ch5-foot-dock" data-reveal="2">'
        '<div class="p-bar" style="padding:7px 16px;font-size:18.5px">盯着四件事看：<b>老页面动没动 · 超限有没有外链 · 写错留不留旧图 · 有没有乱加功能</b></div>'
        + pop(
            "p23 对照实验：A / B 两组完整示例 Prompt",
            "查看完整对照 Prompt",
            '<div style="display:flex;flex-direction:column;gap:10px">'
            '<div class="p-code ch5-code"><div class="p-code-head"><span>对照组 A · 临时分支松散 Prompt（同目标、无边界）</span><span>直接复制跑实验</span></div>'
            f'<pre style="white-space:pre-wrap;font-size:15px;line-height:1.5">{escape(PROMPT_P23_CONTROL)}</pre></div>'
            '<div class="p-code ch5-code"><div class="p-code-head"><span>实验组 B · 主分支带护栏 Prompt（TASK-03 示例）</span><span>按自己 TASKS.md 编号调整</span></div>'
            f'<pre style="white-space:pre-wrap;font-size:15px;line-height:1.5">{escape(PROMPT_P23_GUARDED)}</pre></div>'
            '<p style="margin:0;font-size:14.5px;color:#5B6573">两份 Prompt 起点和目标完全一致，唯一区别就是有没有写边界</p>'
            "</div>",
        )
        + "</div>"
    ),
    steps=["对照组 A：只提愿望不写边界", "实验组 B：同目标加上三道边界", "盯紧四项核心对比检查点"],
    repro=repro(
        [
            ("从 5.2 检查点开一条临时分支，专门跑对照组 A 实验", "git checkout -b exp/vibe-diff-control"),
            (
                "在临时分支新开 Codex 会话，发送对照组 A 松散 Prompt：「共享包里已经写好了差异模型和 DiffGraph，帮我在网页版接上双输入对比界面，支持贴两份 JSON 对比和报错处理，体验顺手做完善点。」跑完立刻看改动统计",
                "git diff --stat && git status --short --untracked-files=all",
            ),
            ("留档后切回主功能分支并删掉临时分支，再在主分支发送实验组 B 带护栏 Prompt 做对照", "git reset --hard && git clean -fd && git checkout - && git branch -D exp/vibe-diff-control"),
        ],
        note="实验只放在临时分支跑，绝不弄乱第 5 章主功能分支",
        label="复现：临时分支抽卡对照实验",
    ),
)


scene(
    id="p23a",
    segment="对照实验",
    label="为什么 A 组「看着更全」，反而更不敢合",
    title="为什么 A 组「看着更全」，反而更不敢合？",
    lead="同样输入 c03-nested，先看两边实拍页面，别被「界面更花哨」带偏",
    html=(
        '<div class="ch5-ab-shots">'
        '<div class="ch5-ab-shot-card" data-role="gate" data-reveal="0">'
        '<div class="ch5-ab-shot-head"><h3>对照组 A · 看着功能多，实际到处加戏</h3><span class="p-tag" data-role="gate">3 处抢跑越界</span></div>'
        '<div class="ch5-ab-shot-img" style="height:265px;background:#F8F9FA"><a href="external/ab-ui-a-annotated.png" title="点击放大查看"><img src="external/ab-ui-a-annotated.png" alt="对照组 A 实拍页面红框批注：擅自加 3 个按钮与开关图例、抢跑 5.4 差异摘要、跨改共享包 10 文件波及 VS Code"></a></div>'
        "</div>"
        '<div class="ch5-ab-shot-card" data-role="ok" data-reveal="1">'
        '<div class="ch5-ab-shot-head"><h3>实验组 B · 看着朴素，老老实实守边界</h3><span class="p-tag" data-role="ok">其余留给 5.4</span></div>'
        '<div class="ch5-ab-shot-img" style="height:265px;background:#F8F9FA"><a href="external/ab-ui-b-annotated.png" title="点击放大查看"><img src="external/ab-ui-b-annotated.png" alt="实验组 B 实拍页面绿框批注：严守 TASK-03 只留双输入与报错，把美化留给 5.4 且共享包零改动"></a></div>'
        "</div>"
        "</div>"
        '<div class="ch5-foot-dock" data-reveal="2">'
        '<div class="p-bar" style="padding:7px 14px;font-size:17.5px">A 组表面功能多，却把 5.4 美化、3 个新按钮和改共享包全混在了一起；<b>B 组按计划把美化留给 5.4，才敢放心合入</b></div>'
        + pop(
            "放大查看 A / B 页面实拍与红绿批注",
            "放大看两张页面",
            '<div style="display:flex;flex-direction:column;gap:10px">'
            '<div class="ch5-ab-shots" style="gap:10px">'
            '<div class="ch5-ab-shot-card" data-role="gate"><div class="ch5-ab-shot-head"><h3>对照组 A · 3 处抢跑越界</h3></div>'
            '<a href="external/ab-ui-a-annotated.png" title="点击放大查看" style="display:block"><img src="external/ab-ui-a-annotated.png" style="width:100%;height:auto;border-radius:6px;border:1px solid #D5CEC0" alt="对照组 A 实拍红框大图"></a></div>'
            '<div class="ch5-ab-shot-card" data-role="ok"><div class="ch5-ab-shot-head"><h3>实验组 B · 严守 TASK-03</h3></div>'
            '<a href="external/ab-ui-b-annotated.png" title="点击放大查看" style="display:block"><img src="external/ab-ui-b-annotated.png" style="width:100%;height:auto;border-radius:6px;border:1px solid #D5CEC0" alt="实验组 B 实拍绿框大图"></a></div>'
            "</div>"
            '<ul style="margin:0;padding-left:20px;font-size:14.5px;line-height:1.5;color:#243042">'
            "<li><b>1. 未经要求加按钮：</b>Swap / Clear / Load sample 三个按钮和 Only changes 开关本轮没人要求</li>"
            "<li><b>2. 跨包改了共享组件：</b>A 组改了共享包 10 个文件给节点上色，会连带影响还没验收的 VS Code 插件</li>"
            "<li><b>3. 代码审查会被打回：</b>真实团队里把两期需求、两个包混在一个 PR，审代码的人会直接打回重拆</li>"
            "</ul></div>",
        )
        + "</div>"
    ),
    steps=[
        "看 A 组实拍：红框标出 3 处抢跑和跨包改动",
        "看 B 组实拍：只做 TASK-03，把美化留给 5.4",
        "记住一条：功能塞得多，不等于能放心合进主线",
    ],
)


P26_RUN_LOG = """===== 实验组 B（feat/ch05-03-b / 595183dd）git diff --stat =====
 apps/www/public/sitemap-0.xml             |  1 +
 apps/www/src/layout/PageLayout/Navbar.tsx | 11 +++++++++++
 2 files changed, 12 insertions(+)

===== 新增文件（7 个，全在 apps/www）=====
?? apps/www/src/features/diff/DiffGraphCanvas.tsx
?? apps/www/src/features/diff/DiffInputPanel.tsx
?? apps/www/src/features/diff/DiffResultPanel.tsx
?? apps/www/src/features/diff/DiffTooLarge.tsx
?? apps/www/src/features/diff/DiffWorkspace.tsx
?? apps/www/src/pages/diff.tsx
?? apps/www/src/store/useDiff.ts

===== 实跑关键发现 =====
1. useDiff.ts 必须从 jsoncrack-react/diff 引入 compareJson：从主入口引入时，生产打包靠 tree-shaking 遮住了问题，一跑本地 dev 就直接报 500 错（react-zoomable-ui 顶层读取 navigator.vendor），换回 5.1 拆出的无 React 入口立刻正常
2. 360px 窄屏发现导航右侧挤出 16px 后改用 visibleFrom="sm"；图默认贴左上角时克制不动共享包，只在网页侧 DiffGraphCanvas.tsx 用 CSS 居中
3. 人工复查抓出 2 处多写的第 6 章 CR-01 旧图提示语：DiffResultPanel.tsx:36（Showing the last successful comparison. 及 stale prop）与 DiffWorkspace.tsx:76（The last successful comparison is still shown below.）；且 B 组原对话上下文窗口已用 229K / 258K（只剩 12%），应基于 595183dd 新开干净对话做 1 轮小修"""

PROMPT_P27_FIX = """当前分支已切到 feat/ch05-03-b（595183dd）。请只做 1 轮定点小修，清理提前带入第 6 章 CR-01 的旧图提示文案：
1. 允许改动范围：仅限 apps/www/src/features/diff/DiffWorkspace.tsx 与 apps/www/src/features/diff/DiffResultPanel.tsx。
2. 具体修改：
   - DiffWorkspace.tsx 第 76 行改为 "Fix it to compare again."（删掉 "The last successful comparison is still shown below."）；
   - DiffResultPanel.tsx 移除 stale prop 以及对应的橙色 "Showing the last successful comparison." 提示条（同步去掉 DiffWorkspace.tsx 调用处的 stale 传参）。
3. 必须保留 REQ-022 行为（输入出错时，上一次有效的合并图继续保留显示不清空），严禁改动其他文件、6 个单输入禁区文件与共享包 packages/jsoncrack-react。

完成后运行 pnpm --filter www lint 与 pnpm --filter www build，并输出 git diff --stat 与 git diff。"""

scene(
    id="p24",
    segment="对照实验",
    label="实跑结果：放手写 vs 划边界，差别有多大",
    title="实跑结果：放手写 vs 划边界，差别有多大？",
    lead="光靠仓库里的需求文档拦不住 AI 加戏，看看四项实跑数字差多少",
    html=(
        '<div class="ch5-ab-wrap ch5-keep-lit">'
        '<div class="ch5-ab-head">'
        '<span data-role="gate" data-reveal="0">对照组 A · 放手写（实跑）</span>'
        '<span class="is-center" data-role="ctx" data-reveal="0">实跑指标</span>'
        '<span data-role="ok" data-reveal="0">实验组 B · 划边界（实跑）</span>'
        "</div>"
        '<div class="ch5-ab-row">'
        '<div class="ch5-ab-cell" data-role="gate" data-reveal="0"><b>19 文件 · +1103 / -33 行</b>，跨包改了共享包 10 个文件</div>'
        '<div class="ch5-ab-dim" data-reveal="0">① 改了多少</div>'
        '<div class="ch5-ab-cell" data-role="ok" data-reveal="0"><b>9 文件 · +449 / -0 行</b>，全在 <code>apps/www</code>，共享包 0 改动</div></div>'
        '<div class="ch5-ab-row">'
        '<div class="ch5-ab-cell" data-role="gate" data-reveal="0">抢跑 5.4 摘要/开关/图例/符号 + 3 按钮 + 双 Monaco + CR-01</div>'
        '<div class="ch5-ab-dim" data-reveal="0">② 有没有加戏</div>'
        '<div class="ch5-ab-cell" data-role="ok" data-reveal="0">只做 <code>TASK-03</code>；人工复核抓出 2 处偷跑的 CR-01 提示语</div></div>'
        '<div class="ch5-ab-cause" data-reveal="1">↓ 多改一倍多代码，干的活变多，时间和钱也跟着翻倍 ↓</div>'
        '<div class="ch5-ab-row">'
        '<div class="ch5-ab-cell" data-role="gate" data-reveal="1"><b>约 37 分钟</b> · 274 步 · <b>770K</b>（625K in + 145K out）</div>'
        '<div class="ch5-ab-dim" data-reveal="1">③ 时间和用量</div>'
        '<div class="ch5-ab-cell" data-role="ok" data-reveal="1"><b>16 分 52 秒</b> · 175 步 · <b>310K</b>（227K in + 83.1K out）</div></div>'
        '<div class="ch5-ab-row">'
        '<div class="ch5-ab-cell" data-role="gate" data-reveal="1"><b>约 ¥2.39（$0.36）</b>· M3.1-Flash · 95% 缓存</div>'
        '<div class="ch5-ab-dim" data-reveal="1">④ 实算花钱</div>'
        '<div class="ch5-ab-cell" data-role="ok" data-reveal="1"><b>约 ¥0.99（$0.15）</b>· 时间、用量、花钱全线省一半多</div></div>'
        "</div>"
        '<div class="p-bar is-light" data-reveal="2" style="padding:7px 16px;font-size:17.5px">就算仓库里有规范，不写任务边界和「先不做」照样写飘：<b>多花 2.2 倍时间、2.5 倍 Token、2.4 倍费用，还跨包改了一大片</b></div>'
    ),
    steps=[
        "先看改了多少和加戏：19 文件跨两包 vs 9 文件单包",
        "再看因果和花钱实账：多干活导致时间、Token、费用全翻倍",
        "记住教训：光有仓库文档不够，Prompt 里还得写清任务边界",
    ],
)


scene(
    id="p24a",
    segment="对照实验",
    label="实跑证据：时间和 Token 差在哪，花了多少钱",
    title="实跑证据：时间和 Token 差在哪，花了多少钱？",
    lead="直接看两次 Codex 面板截图，按 MiniMax-M3.1-Flash（95% 缓存）算清花销",
    html=(
        '<div class="ch5-ab-shots">'
        '<div class="ch5-ab-shot-card" data-role="gate" data-reveal="0">'
        '<div class="ch5-ab-shot-head"><h3>对照组 A · 放手写</h3><span class="p-tag" data-role="gate">约 37 分钟 · 770K · ¥2.39</span></div>'
        '<div class="ch5-ab-shot-img"><a href="external/ab-control-a-usage.png" title="点击放大查看"><img src="external/ab-control-a-usage.png" alt="对照组 A 会话耗时约 37 分钟与 Token usage 770K total（625K input + 145K output）实测截图"></a></div>'
        "</div>"
        '<div class="ch5-ab-shot-card" data-role="ok" data-reveal="1">'
        '<div class="ch5-ab-shot-head"><h3>实验组 B · 划边界</h3><span class="p-tag" data-role="ok">16m 52s · 310K · ¥0.99</span></div>'
        '<div class="ch5-ab-shot-img"><a href="external/ab-guarded-b-usage.jpg" title="点击放大查看"><img src="external/ab-guarded-b-usage.jpg" alt="实验组 B 会话耗时 16m 52s 与 Token usage 310K total（227K input + 83.1K output）实测截图"></a></div>'
        "</div>"
        "</div>"
        '<div class="ch5-foot-dock" data-reveal="2">'
        '<div class="p-bar" style="padding:7px 14px;font-size:17.5px">MiniMax-M3.1-Flash（输入 ¥1 / 缓存读 ¥0.1 / 输出 ¥4 每百万）× 95% 缓存：<b>A 组 ¥2.39（$0.36）vs B 组 ¥0.99（$0.15）</b></div>'
        + pop(
            "MiniMax-M3.1-Flash 实际开销明细（按 95% 缓存命中率）",
            "查看算账明细",
            '<div style="display:flex;flex-direction:column;gap:10px">'
            '<p style="margin:0;font-size:14.5px;color:#243042"><b>统计口径：</b>Codex <code>Session status</code> 的 <code>Token usage</code> 显示的是去掉缓存后的新增输入与输出（<code>blended_total = non_cached_input + output</code>）；按 <b>95% 缓存命中率</b>（未命中占 5%），缓存读取量 = <code>19 × non_cached_input</code></p>'
            '<table class="ch5-ab-cost-table">'
            "<thead><tr><th>指标 / 单价（每 1M）</th><th>对照组 A（3a3b90ec）</th><th>实验组 B（595183dd）</th></tr></thead>"
            "<tbody>"
            "<tr><td>执行时间 / 工具步数</td><td>约 37 分钟 · 274 步</td><td>16 分 52 秒 · 175 步</td></tr>"
            "<tr><td>未命中输入（¥1.00 / $0.15）</td><td>625K → ¥0.625（$0.0938）</td><td>227K → ¥0.227（$0.0341）</td></tr>"
            "<tr><td>推算 95% 缓存读取（¥0.10 / $0.015）</td><td>11.875M → ¥1.1875（$0.1781）</td><td>4.313M → ¥0.4313（$0.0647）</td></tr>"
            "<tr><td>输出（¥4.00 / $0.60）</td><td>145K → ¥0.580（$0.0870）</td><td>83.1K → ¥0.3324（$0.0499）</td></tr>"
            "<tr><td><b>合计实际开销（国内 / 海外）</b></td><td><b>¥2.39 / $0.36</b>（精确 ¥2.3925）</td><td><b>¥0.99 / $0.15</b>（精确 ¥0.9907）</td></tr>"
            "</tbody></table>"
            '<p style="margin:0;font-size:14px;color:#5B6573">Flash 单价很低，这一次差 ¥1.40 看着不多；换成贵 5–15 倍的主力模型，同样 2.4 倍差距就是每次多花几块到几十块</p>'
            "</div>",
        )
        + "</div>"
    ),
    steps=[
        "看 A 组面板：约 37 分钟、770K Token",
        "看 B 组面板：16 分 52 秒、310K Token",
        "按 MiniMax-M3.1-Flash 与 95% 缓存算出实账：¥2.39 vs ¥0.99",
    ],
)


scene(
    id="p25",
    segment="对照实验",
    label="不想靠运气抽卡，真正管用的三句话",
    title="不想靠运气抽卡，真正管用的是哪三句话？",
    lead="加长客套话没用，真正按住 AI 不飘的，是范围禁区、不做清单和出错例子",
    html=(
        '<div class="ch5-gate-flow ch5-keep-lit">'
        '<div class="ch5-gate-end is-dashed" data-reveal="0">'
        '<h3>随便乱改</h3><p>改坏老页面<br>顺手加功能</p></div>'
        f'<div class="ch5-gate-arr" data-reveal="0">{flow_arrow_svg("p25-1", "#D9481C", "0.08s", width=28)}</div>'
        '<div class="ch5-gate-node ch5-stamp-drop" data-role="us" data-reveal="0" style="--delay:0.06s">'
        '<div><span class="p-num">01</span><h3>定范围和禁区</h3>'
        '<p>说清老文件别碰、状态分开，里面代码怎么写交给 AI 定</p></div>'
        '<div class="ch5-gate-stop" data-role="us">拦住：改坏老代码</div></div>'
        '<div class="ch5-gate-node ch5-stamp-drop" data-role="gate" data-reveal="1" style="--delay:0.16s">'
        '<div><span class="p-num">02</span><h3>写明先不做什么</h3>'
        '<p>直接列出先不做缓存、不做详情，按住它顺手加戏的冲动</p></div>'
        '<div class="ch5-gate-stop" data-role="gate">拦住：乱加新功能</div></div>'
        '<div class="ch5-gate-node ch5-stamp-drop" data-role="tool" data-reveal="2" style="--delay:0.26s">'
        '<div><span class="p-num">03</span><h3>给两个出错例子</h3>'
        '<p>点出 <code>c14</code> 留旧图、<code>c16</code> 首次给空白，比叮嘱十句小心管用</p></div>'
        '<div class="ch5-gate-stop" data-role="tool">拦住：报错乱猜</div></div>'
        f'<div class="ch5-gate-arr" data-reveal="2">{flow_arrow_svg("p25-2", "#15803D", "0.24s", width=28)}</div>'
        '<div class="ch5-gate-end" data-role="ok" data-reveal="2">'
        '<h3>改动干净</h3><p>不碰老页面<br>报错全兜住</p></div></div>'
        '<div class="p-bar" data-reveal="2" style="padding:8px 18px;font-size:20px">稳住 AI 不靠把话写长，靠的是：<b>定范围 + 写明不做 + 给具体例子</b></div>'
    ),
    steps=["01 定范围和禁区，不绑死内部写法", "02 写明先不做什么，拦住多余功能", "03 给两个出错例子，稳稳兜住异常"],
)


# ---------- 救场与落地 ----------
scene(
    id="p26",
    segment="救场与落地",
    label="实操 1：接手 B 组代码，三步查完抓漏网",
    title="实操 1：接手 B 组代码，三步查完抓漏网",
    lead="直接切到 feat/ch05-03-b（595183dd），别光听 AI 说做好了，按三步亲手查一遍",
    html=(
        '<div class="ch5-keep-lit" style="display:flex;flex-direction:column;gap:12px">'
        '<div class="ch5-step-flow">'
        '<div class="ch5-step-card is-dark" data-reveal="0">'
        '<div class="ch5-step-head"><span class="ch5-step-num">01</span><h3>先看改了哪</h3></div>'
        '<ul class="ch5-mini-bul">'
        "<li><b>9 文件 +449 行</b>，老页面和共享包一行没碰</li>"
        '<li>换 <code>jsoncrack-react/diff</code> 躲过 500 报错</li>'
        '<li>图居中只改 CSS，360px 补 <code>visibleFrom="sm"</code></li>'
        "</ul></div>"
        f'<div class="ch5-step-arr" data-reveal="1">{flow_arrow_svg("p26-a", "#5A51D1", "0.08s", width=34)}</div>'
        '<div class="ch5-step-card" data-role="ctx" data-reveal="1">'
        '<div class="ch5-step-head"><span class="ch5-step-num">02</span><h3>浏览器点一遍</h3></div>'
        '<ul class="ch5-mini-bul">'
        '<li><code>c14/c15</code> 留住旧图，<b>抓出 2 处多写的 CR-01</b></li>'
        '<li><code>c16</code> 首次出错给空白，<code>c17/c18</code> 超限无外链</li>'
        '<li>没往外发数据，360px 和 <code>/editor</code> 老页都正常</li>'
        "</ul></div>"
        f'<div class="ch5-step-arr" data-reveal="2">{flow_arrow_svg("p26-b", "#15803D", "0.14s", width=34)}</div>'
        '<div class="ch5-step-card" data-role="ok" data-reveal="2">'
        '<div class="ch5-step-head"><span class="ch5-step-num">03</span><h3>跑检查和打包</h3></div>'
        '<ul class="ch5-mini-bul">'
        '<li><code>pnpm --filter www lint</code> 全过</li>'
        '<li><code>www build</code> <b>38/38</b> 静态页（含 <code>/diff</code>）</li>'
        '<li><code>check-diff.ts</code> 23 条脚本全绿</li>'
        "</ul></div></div>"
        '<div class="ch5-foot-dock" data-reveal="2">'
        '<div class="p-bar is-light" style="padding:7px 14px;font-size:17.5px">'
        '三步查完，老页面和共享包一行没碰，只抓出 <b>2 处不该多写的 CR-01 提示语</b>'
        "</div>"
        + pop(
            "B 组实跑改动与 3 个关键发现（feat/ch05-03-b / 595183dd）",
            "查看实跑核查记录",
            '<div style="display:flex;flex-direction:column;gap:10px">'
            '<div class="p-code ch5-code"><div class="p-code-head"><span>git diff --stat 与 3 个关键发现</span><span>feat/ch05-03-b · 16m 52s · 175 步</span></div>'
            f'<pre style="white-space:pre-wrap;font-size:14.5px;line-height:1.48">{escape(P26_RUN_LOG)}</pre></div>'
            '<div class="p-code ch5-code"><div class="p-code-head"><span>对照参考：B 组当时发出的 TASK-03 带护栏 Prompt</span><span>595183dd</span></div>'
            f'<pre style="white-space:pre-wrap;font-size:14px;line-height:1.45">{escape(PROMPT_P23_GUARDED)}</pre></div>'
            "</div>",
        )
        + "</div></div>"
    ),
    repro=repro(
        [
            ("切到 B 组分支看看改了哪些文件，确认老页面和共享包一行没碰", "git checkout feat/ch05-03-b && git diff --stat 5759efcb..595183dd"),
            ("起本地服务点一遍 c03、c14/c15（找那 2 处 CR-01 提示语）、c16、c17/c18、360px 和 /editor", "pnpm dev:www"),
            ("跑通静态检查、全站打包和差异脚本", "pnpm --filter www lint && pnpm --filter www build && node --experimental-strip-types packages/jsoncrack-react/scripts/check-diff.ts"),
        ],
        note="对应演练提交 feat/ch05-03-b（595183dd）；先查完点出那 2 处 CR-01，再到下一页做 1 轮小修",
        label="复现：B 组代码三步核查命令",
    ),
    steps=[
        "01 先看改了哪些文件，顺手看懂 B 组守住边界的两个细节",
        "02 进浏览器逐项点一遍，在 c14/c15 抓出 2 处多写的 CR-01",
        "03 跑完 lint、38 个静态页 build 和 check-diff",
    ],
)


scene(
    id="p27",
    segment="救场与落地",
    label="实操 2：B 组小修 1 轮 vs A 组直接重来",
    title="实操 2：B 组小修 1 轮 vs A 组直接重来",
    lead="文件全对只多 2 处提示语就原地改代码，跨包写乱 19 个文件直接弃用回 5.2",
    html=(
        '<div class="p-pair" style="align-items:stretch">'
        '<div class="ch5-sig-col" data-reveal="0" style="justify-content:space-between">'
        '<div class="p-head" style="margin-bottom:2px;padding:0 4px"><h3 style="font-size:20px;color:#11652F">B 组 · 代码原地小修 1 轮</h3><span class="p-tag" data-role="ok">新开干净会话</span></div>'
        '<div class="p-box is-soft" data-role="ok" style="padding:8px 12px">'
        '<div class="ch5-rule-row" style="grid-template-columns:72px minmax(0,1fr)"><span class="ch5-rule-lbl" style="background:#E3F2E6;color:#11652F">① 看问题</span><span>9 文件全对、老代码没碰，只多 2 处 CR-01（<code>DiffWorkspace:76</code>、<code>DiffResultPanel:36</code>）</span></div>'
        "</div>"
        f'<div class="ch5-sig-arr" style="height:20px">{flow_arrow_svg("p27-b1", "#15803D", "0.08s", width=22, vertical=True)}</div>'
        '<div class="p-box" data-role="ok" style="padding:8px 12px">'
        '<div class="ch5-rule-row" style="grid-template-columns:72px minmax(0,1fr)"><span class="ch5-rule-lbl" style="background:#15803D;color:#fff">② 判对话</span><span>原对话只剩 <b>12%（229K / 258K）</b>，硬续聊容易触发压缩、越改越飘 → 开新对话</span></div>'
        "</div>"
        f'<div class="ch5-sig-arr" style="height:20px">{flow_arrow_svg("p27-b2", "#15803D", "0.16s", width=22, vertical=True)}</div>'
        '<div class="p-box is-soft" data-role="ok" style="padding:8px 12px">'
        '<div class="ch5-rule-row" style="grid-template-columns:72px minmax(0,1fr)"><span class="ch5-rule-lbl" style="background:#E3F2E6;color:#11652F">③ 怎么收</span><span>基于 <code>595183dd</code> 1 轮删 2 处和 <code>stale</code> → 核 diff 过构建 → 提交 5.3 成品</span></div>'
        "</div></div>"
        '<div class="p-join" data-reveal="1"><b>VS</b><span>都是改错<br>两种走法</span></div>'
        '<div class="ch5-sig-col" data-reveal="1" style="justify-content:space-between">'
        '<div class="p-head" style="margin-bottom:2px;padding:0 4px"><h3 style="font-size:20px;color:#A8350F">A 组 · 直接放弃重来</h3><span class="p-tag" data-role="gate">别原地硬拆</span></div>'
        '<div class="p-box is-soft" data-role="gate" style="padding:8px 12px">'
        '<div class="ch5-rule-row" style="grid-template-columns:72px minmax(0,1fr)"><span class="ch5-rule-lbl" style="background:#FCE6DD;color:#A8350F">① 看问题</span><span>改了 19 个文件、跨改共享包 10 个，5.4 功能和 3 个按钮全混在一起</span></div>'
        "</div>"
        f'<div class="ch5-sig-arr" style="height:20px">{flow_arrow_svg("p27-a1", "#D9481C", "0.08s", width=22, vertical=True)}</div>'
        '<div class="p-box" data-role="gate" style="padding:8px 12px">'
        '<div class="ch5-rule-row" style="grid-template-columns:72px minmax(0,1fr)"><span class="ch5-rule-lbl" style="background:#D9481C;color:#fff">② 判对话</span><span>A 对话已跑 <b>274 步、770K</b>，在乱掉的上下文里硬拆只会修好 A 又弄坏 B</span></div>'
        "</div>"
        f'<div class="ch5-sig-arr" style="height:20px">{flow_arrow_svg("p27-a2", "#D9481C", "0.16s", width=22, vertical=True)}</div>'
        '<div class="p-box is-soft" data-role="gate" style="padding:8px 12px">'
        '<div class="ch5-rule-row" style="grid-template-columns:72px minmax(0,1fr)"><span class="ch5-rule-lbl" style="background:#FCE6DD;color:#A8350F">③ 怎么收</span><span>直接丢掉 <code>feat/ch05-03-a</code>，退回 5.2（<code>5759efcb</code>）开新对话发 B 组要求</span></div>'
        "</div></div></div>"
        '<div class="ch5-foot-dock" data-reveal="2">'
        '<div class="p-bar" style="padding:7px 14px;font-size:17.5px">记住一句：<b>原地小修是代码就地改</b>；原对话只剩 12% 空间时别硬接着聊，开新对话指明行号更快更稳</div>'
        + pop(
            "p27 实操：B 组新开干净会话删 2 处 CR-01 的完整 Prompt",
            "查看小修 Prompt",
            '<div style="display:flex;flex-direction:column;gap:10px">'
            '<div class="p-code ch5-code"><div class="p-code-head"><span>在 feat/ch05-03-b（595183dd）上新开 Codex 会话发送</span><span>只改 2 个文件</span></div>'
            f'<pre style="white-space:pre-wrap;font-size:15px;line-height:1.5">{escape(PROMPT_P27_FIX)}</pre></div>'
            '<p style="margin:0;font-size:14.5px;color:#5B6573">提醒：B 组原对话的上下文窗口只剩 12%（229K / 258K），新开一条干净对话能避免触发压缩或越改越飘，1 轮就能改完提交</p>'
            "</div>",
        )
        + "</div>"
    ),
    repro=repro(
        [
            ("确认停在 B 组提交 feat/ch05-03-b（595183dd），新开一条干净的 Codex 对话（别接着原 229K/258K 对话聊）", "git status --short --untracked-files=all"),
            ("发出本页「查看小修 Prompt」里的指令，跑完看 diff 确认只动了 DiffWorkspace.tsx 和 DiffResultPanel.tsx", "git diff --stat && git diff"),
            ("重跑 lint、build 和浏览器 c14/c15（旧图还在但没了 CR-01 提示），全过后再提交为 5.3 成品", "pnpm --filter www lint && pnpm --filter www build"),
        ],
        note="A 组（feat/ch05-03-a）只拿来当反面例子对比，别在上面硬改",
        label="复现：B 组开新对话 1 轮小修定稿",
    ),
    steps=[
        "左列 B 组：只多 2 处 CR-01，基于 595183dd 开新干净会话小修 1 轮",
        "右列 A 组：19 文件跨改共享包，绝不硬拆，直接退回 5.2 重来",
        "分清代码就地改和对话要不要续：原对话只剩 12% 空间就新开一条聊",
    ],
)


scene(
    id="p28",
    segment="救场与落地",
    label="写到一半跑偏或绕弯，怎么第一时间发现",
    title="写到一半跑偏或绕弯，怎么第一时间发现？",
    lead="别等改完十几份文件才收拾，半路盯住两个信号就能当场叫停",
    html=(
        '<div class="ch5-2col" style="display:grid;grid-template-columns:1.05fr 0.95fr;gap:16px;align-items:stretch">'
        '<div class="ch5-sig-col" data-reveal="0">'
        '<div class="p-code ch5-code" style="font-size:14.5px">'
        '<div class="p-code-head"><span>信号 1 · git diff --stat 看出越界</span><span style="color:#A8350F">跑出范围外</span></div>'
        "<pre style='padding:7px 12px'>"
        + code_lines(
            ("", escape("  apps/www/src/pages/diff.tsx                | +46")),
            ("del", escape("! packages/jsoncrack-react/src/diff/DiffGraph| +64  ← A 组跨改共享包")),
            ("del", escape("! packages/jsoncrack-react/src/components/*  | +158 ← 波及 VS Code")),
            ("del", escape("! editor.tsx / package.json                 | 若动老禁区或加包，立刻停")),
        )
        + "</pre></div>"
        f'<div class="ch5-sig-arr">{flow_arrow_svg("p28-v1", "#D9481C", "0.10s", width=24, vertical=True)}</div>'
        '<div class="p-box is-soft" data-role="gate" style="padding:8px 13px">'
        '<p style="font-size:16px;line-height:1.35"><b>立刻叫停：</b>像 A 组冒出共享包，或者碰了老页面、偷装了新包，马上按停</p></div></div>'
        '<div class="ch5-sig-col" data-reveal="1">'
        '<div class="p-box" data-role="agent" style="padding:10px 14px;flex:1;display:flex;flex-direction:column;justify-content:center;gap:8px">'
        '<div class="p-head" style="margin-bottom:0"><h3 style="font-size:20px">信号 2 · 绕弯打补丁（X-Y problem）</h3><span class="p-tag" data-role="agent">常见反例</span></div>'
        '<div class="ch5-quote-bubble" data-role="agent" style="font-size:15.5px;padding:8px 12px">'
        '<q>“因为状态没对齐，<em>为了绕过这个问题</em>，我去共享包 DiffGraph 里加了一层延迟定时器做兼容”</q>'
        "</div></div>"
        f'<div class="ch5-sig-arr">{flow_arrow_svg("p28-v2", "#5A51D1", "0.16s", width=24, vertical=True)}</div>'
        '<div class="p-box is-soft" data-role="agent" style="padding:8px 13px">'
        '<p style="font-size:16px;line-height:1.35;color:#2A2380"><b>立刻叫停：</b>听见「为了绕过…再加一层」立刻打断；像 B 组遇 500 报错，直接换无 React 入口修掉真正原因才对</p>'
        "</div></div></div>"
        '<div class="p-bar" data-reveal="2" style="padding:8px 18px;font-size:19.5px">看到越界文件，或者听见「为了绕过…多加一层」，<b>当场打断</b></div>'
    ),
    popovers=[
        pop("什么是 X-Y problem？", "最隐蔽的翻车套路", "本来你只想修状态更新问题 X，AI 第一遍路子走歪了，为了圆那个错路子又加了一层补丁 Y。接着你陪它去修 Y，最后越改越乱"),
    ],
    steps=["信号 1：git diff --stat 里直接看出 A 组跨包与禁区越界", "信号 2：解释里听到「为了绕过…再加一层」绕弯补丁", "见到这两个苗头当场叫停"],
)


def _track_loop_svg(uid):
    """红轨「兜圈打补丁」单次描边回折箭头：一眼表现修 A 坏 B 的纠缠路径。"""
    return (
        f'<svg viewBox="0 0 52 28" width="52" height="28" aria-hidden="true">'
        "<defs>"
        f'<marker id="ch5-tloop-{uid}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">'
        '<path d="M 1 1 L 9 5 L 1 9 z" fill="#D9481C"/></marker>'
        "</defs>"
        '<path class="ch5-flow-line" pathLength="1" style="--delay:0.12s" '
        'd="M 2 20 C 12 20, 14 5, 25 5 C 34 5, 34 20, 26 20 C 19 20, 22 10, 44 16" '
        f'fill="none" stroke="#D9481C" stroke-width="2.5" stroke-linecap="round" marker-end="url(#ch5-tloop-{uid})"/>'
        "</svg>"
    )


def _reset_back_svg():
    """绿轨起点折返图标：一眼表现先退回干净检查点再往前。"""
    return (
        '<svg viewBox="0 0 18 18" width="16" height="16" aria-hidden="true" style="flex-shrink:0">'
        '<path d="M 6 5 L 2 9 L 6 13" fill="none" stroke="#15803D" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'
        '<path d="M 3 9 L 12 9 C 14.5 9, 16 10.5, 16 13" fill="none" stroke="#15803D" stroke-width="2.2" stroke-linecap="round"/>'
        "</svg>"
    )


scene(
    id="p29",
    segment="救场与落地",
    label="硬打补丁为什么越修越乱",
    title="硬打补丁为什么越修越乱？",
    lead="同样从写歪喊停出发，对比「旧对话硬补」和「退回 5.2 重发」两条路",
    html=(
        '<div class="ch5-keep-lit ch5-tracks-wrap">'
        '<div class="ch5-track is-patch" data-reveal="0">'
        '  <div class="ch5-track-head">'
        '    <div class="ch5-track-title"><span class="ch5-track-badge">硬打补丁</span><span>在错代码和旧对话里硬撑</span></div>'
        '    <span class="ch5-ctx-pill">旧对话：堆满错记录</span>'
        '  </div>'
        '  <div class="ch5-track-flow">'
        '    <div class="ch5-track-node">'
        '      <strong><i class="ch5-track-step">1</i>写歪了</strong>'
        '      <span>丢旧图，还碰了 <code>editor.tsx</code></span>'
        '    </div>'
        f'    <div class="ch5-track-conn"><span>补第 1 遍</span>{flow_arrow_svg("p29-r1", "#D9481C", "0.08s", width=36)}</div>'
        '    <div class="ch5-track-node">'
        '      <strong><i class="ch5-track-step">2</i>想修回「留旧图」</strong>'
        '      <span class="is-bad">✗ 首次报错 <code>c16</code> 坏了</span>'
        '    </div>'
        f'    <div class="ch5-track-conn"><span>兜圈再补</span>{_track_loop_svg("p29-loop")}</div>'
        '    <div class="ch5-track-node">'
        '      <strong><i class="ch5-track-step">3</i>再去救 <code>c16</code></strong>'
        '      <span class="is-bad">✗ <code>useDiff</code> 也改乱了</span>'
        '    </div>'
        f'    <div class="ch5-track-conn">{flow_arrow_svg("p29-r3", "#D9481C", "0.22s", width=26)}</div>'
        '    <div class="ch5-track-node is-end is-patch">'
        '      <strong>✗ 修 A 坏 B，越修越乱</strong>'
        '      <span>旧对话全是错记录，AI 顺着兜圈</span>'
        '    </div>'
        '  </div>'
        '</div>'
        '<div class="ch5-track is-reset" data-reveal="1">'
        '  <div class="ch5-track-head">'
        '    <div class="ch5-track-title"><span class="ch5-track-badge">退回重来</span><span>先退回 5.2 检查点，再开新对话重发</span></div>'
        '    <span class="ch5-ctx-pill">新对话：清零无包袱</span>'
        '  </div>'
        '  <div class="ch5-track-flow">'
        '    <div class="ch5-track-node">'
        f'      <strong><i class="ch5-track-step">1</i>{_reset_back_svg()}<span>退回 5.2</span></strong>'
        '      <span><code>git restore</code> 清掉错代码</span>'
        '    </div>'
        f'    <div class="ch5-track-conn"><span>换新对话</span>{flow_arrow_svg("p29-g1", "#15803D", "0.08s", width=36)}</div>'
        '    <div class="ch5-track-node">'
        '      <strong><i class="ch5-track-step">2</i>开一条干净新对话</strong>'
        '      <span class="is-good">不带前面任何错记录</span>'
        '    </div>'
        f'    <div class="ch5-track-conn"><span>写明规矩</span>{flow_arrow_svg("p29-g2", "#15803D", "0.14s", width=42)}</div>'
        '    <div class="ch5-track-node">'
        '      <strong><i class="ch5-track-step">3</i>把两条规矩写清楚</strong>'
        '      <span>别碰老页面 + 分清 <code>c14/c16</code></span>'
        '    </div>'
        f'    <div class="ch5-track-conn">{flow_arrow_svg("p29-g3", "#15803D", "0.20s", width=26)}</div>'
        '    <div class="ch5-track-node is-end is-reset">'
        '      <strong>✓ 一遍写对</strong>'
        '      <span>报错全对，老页面一行没碰</span>'
        '    </div>'
        '  </div>'
        '</div>'
        '<div class="p-bar" data-reveal="2" style="padding:7px 16px;font-size:18.5px">'
        '写歪的代码删掉不可惜，干净的 5.2 检查点才值钱；<b>旧对话塞满错记录，硬补只会修好 A 又弄坏 B</b>'
        '</div>'
        '</div>'
    ),
    steps=[
        "上轨硬打补丁：在旧对话里连补两遍，修好 A 又弄坏 B",
        "下轨退回重来：退回 5.2 换新对话，写明规矩一遍写对",
        "记住原因：错代码不可惜，旧对话堆满错记录才会越改越乱",
    ],
)


scene(
    id="p29a",
    segment="救场与落地",
    label="喊停后怎么选：原地修还是重来",
    title="喊停后怎么选：原地修还是重来？",
    lead="按顺序看两件事：先看改没越界，再看原地修两轮成不成",
    html=(
        '<div class="ch5-keep-lit ch5-dec-wrap">'
        '<div class="ch5-dec-top" data-reveal="0">'
        '  <div class="p-box ch5-dec-box" data-role="us">'
        '    <div class="p-head" style="margin-bottom:2px"><h3>① 先看改没越界</h3><span class="p-tag" data-role="us">看 diff</span></div>'
        '    <p>碰了老页面或跨包改乱吗？</p>'
        '  </div>'
        '  <div class="ch5-dec-hconn">'
        '    <b>没越界</b>'
        f'    {flow_arrow_svg("p29a-g1", "#15803D", "0.08s", width=62)}'
        '    <small>如 B 组小错</small>'
        '  </div>'
        '  <div class="p-box ch5-dec-box" data-role="ok">'
        '    <div class="p-head" style="margin-bottom:2px"><h3>原地小修</h3><span class="p-tag" data-role="ok">最多 2 轮</span></div>'
        '    <ul class="ch5-dec-list">'
        '      <li>指明文件和行号改（如 B 组删 2 处 CR-01）</li>'
        '      <li>原对话快满了，就新开一条聊</li>'
        '    </ul>'
        '  </div>'
        '  <div class="ch5-dec-hconn">'
        '    <b>修好了</b>'
        f'    {flow_arrow_svg("p29a-g2", "#15803D", "0.16s", width=40)}'
        '  </div>'
        '  <div class="p-box is-soft ch5-dec-box" data-role="ok">'
        '    <div class="p-head" style="margin-bottom:2px"><h3>✓ 查完提交</h3></div>'
        '    <p>看 diff 跑构建，直接收工</p>'
        '  </div>'
        '</div>'
        '<div class="ch5-dec-mid" data-reveal="1">'
        '  <div class="ch5-dec-vdrop">'
        '    <span class="ch5-dec-cond">越界了（如 A 组跨包、碰老页面）</span>'
        f'    {flow_arrow_svg("p29a-d1", "#D9481C", "0.08s", width=22, vertical=True)}'
        '  </div>'
        '  <div></div>'
        '  <div class="ch5-dec-vdrop">'
        '    <span class="ch5-dec-cond">② 修两轮还不行（修 A 坏 B / 连错两次）</span>'
        f'    {flow_arrow_svg("p29a-d2", "#D9481C", "0.14s", width=22, vertical=True)}'
        '  </div>'
        '  <div></div>'
        '  <div></div>'
        '</div>'
        '<div class="p-box ch5-dec-reset" data-role="gate" data-reveal="1">'
        '  <div class="p-head" style="margin-bottom:0">'
        '    <h3 style="font-size:18.5px">立刻停手，退回 5.2 重来</h3>'
        '    <span class="p-tag" data-role="gate">别试第 3 次</span>'
        '  </div>'
        '  <div class="ch5-dec-reset-steps">'
        '    <div class="ch5-dec-step"><b>① 退回代码：</b><code>git restore</code> 回 5.2</div>'
        f'    <div class="ch5-flow-svg" style="display:flex;justify-content:center">{flow_arrow_svg("p29a-r1", "#D9481C", "0.16s", width=22)}</div>'
        '    <div class="ch5-dec-step"><b>② 换新对话：</b>关掉旧对话重开一条</div>'
        f'    <div class="ch5-flow-svg" style="display:flex;justify-content:center">{flow_arrow_svg("p29a-r2", "#D9481C", "0.22s", width=22)}</div>'
        '    <div class="ch5-dec-step"><b>③ 补坑重发：</b>把踩过的坑写进新要求</div>'
        '  </div>'
        '</div>'
        '<div class="p-bar is-light" data-reveal="2" style="padding:7px 16px;font-size:18px">'
        '记住这两条线：<b>没越界的小错，原地最多修两轮；一旦越界或连错两次，马上退回重来</b>'
        '</div>'
        '</div>'
    ),
    steps=[
        "第 1 步看范围：没越界的小错，原地最多修两轮",
        "两条红线：一越界，或修两轮仍修 A 坏 B，立刻退回 5.2 重来",
        "记住这两条分界线",
    ],
)


# ---------- p29b evidence-scene: Anthropic 连改两次直接 /clear ----------
scene(
    id="p29b",
    segment="救场与落地",
    layout="evidence-scene",
    label="连改两次不对，别试第三次",
    title="连改两次不对，别试第三次",
    lead="Anthropic 官方手册也是这么建议的：同一处改两次还不对，别硬撑第三次",
    html=(
        '<div class="p-shot" style="--shot-h:190px" data-reveal="0">'
        '  <div class="p-page">'
        '    <div class="p-page-bar"><i></i><i></i><i></i>code.claude.com · Anthropic · 官方最佳实践</div>'
        '    <img src="external/anthropic-correct-twice-clear.png" alt="Anthropic Claude Code 官方文档建议连改两次没对就执行 /rewind 与 /clear 的原文截图">'
        '  </div>'
        '  <div class="ch5-flow-steps-3" style="margin-top:8px">'
        '    <div class="p-box is-soft" data-role="gate" style="padding:8px 10px;text-align:center">'
        '      <b style="color:#A8350F;font-size:16.5px">① 代码退干净</b>'
        '      <div style="font-size:14.5px;margin-top:2px;color:#243042">用 Git 或 <code>/rewind</code> 退回</div>'
        '    </div>'
        f'    <div class="ch5-flow-svg" style="display:flex;justify-content:center">{flow_arrow_svg("p29b-1", "#D9481C", "0.08s", width=26)}</div>'
        '    <div class="p-box is-soft" data-role="tool" style="padding:8px 10px;text-align:center">'
        '      <b style="color:#0F6E61;font-size:16.5px">② 清掉旧对话</b>'
        '      <div style="font-size:14.5px;margin-top:2px;color:#243042">用 <code>/clear</code> 清掉改错记录</div>'
        '    </div>'
        f'    <div class="ch5-flow-svg" style="display:flex;justify-content:center">{flow_arrow_svg("p29b-2", "#15803D", "0.16s", width=26)}</div>'
        '    <div class="p-box is-soft" data-role="ok" style="padding:8px 10px;text-align:center">'
        '      <b style="color:#11652F;font-size:16.5px">③ 补坑重发</b>'
        '      <div style="font-size:14.5px;margin-top:2px;color:#243042">把踩过的坑写进新要求</div>'
        '    </div>'
        '  </div>'
        '</div>'
    ),
    refs=[
        ref(
            "Anthropic Claude Code 最佳实践：何时 /rewind 与 /clear",
            "https://code.claude.com/docs/en/best-practices",
            "官方文档",
        )
    ],
    steps=["看官方原话：连改两次不对直接退回清空重开，别硬撑第三次"],
)


# ---------- 自检与交接 ----------
scene(
    id="p30",
    segment="自检与交接",
    label="带着什么进入 5.4",
    title="带着什么进入 5.4？",
    lead="记住「写明不做」和「连错两次就重来」，下一节学大改动怎么审",
    html=(
        '<div class="ch5-p20-top">'
        '<div class="ch5-p20-pin" data-reveal="0">'
        '<div class="ch5-takeaway-card"><span class="ch5-takeaway-pin">5.3 记住两句话</span>'
        "<p>写明不做拦加戏<br>连错两次退回重来</p></div></div>"
        '<div class="ch5-p20-exits" data-reveal="1"><h3>这一节留下</h3>'
        '<ul class="p-exits">'
        '<li class="is-pass"><span>跑通验收的独立 <code>/diff</code> 页：错留旧图、超限无外链、老页一行没动</span></li>'
        '<li class="is-pass"><span>稳住 AI 的三句话：定范围禁区、写明先不做、给具体出错例子</span></li>'
        '<li class="is-pass"><span>盯 <code>diff</code> 越界和绕弯补丁，连错两次直接退回重开的规矩</span></li>'
        "</ul></div></div>"
        '<div class="ch5-route-box" data-reveal="2">'
        '<div class="ch5-route-label"><span class="p-tag" data-role="us">下一站 5.4</span>'
        '<span>补完差异摘要、「只看变化」和状态符号，接着搞定「一次改了十几个文件怎么查才敢合进主线」</span></div>'
        '<div class="p-bar is-light" style="padding:8px 16px;font-size:18.5px">核心预告：<b>全量功能验收 · 裸跑 <code>/review</code> 痛点 · 带规范尺子把 AI Review 做好</b></div>'
        "</div>"
    ),
    steps=["5.3 记住两句话", "这一节留下的三样东西", "带着问题进入 5.4 分层 Review"],
)

lesson.write()
