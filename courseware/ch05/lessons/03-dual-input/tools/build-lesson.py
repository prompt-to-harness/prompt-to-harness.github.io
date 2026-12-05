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
    lead="做 /diff 双输入页面：先比放手写和划边界差在哪，再做出页面，最后学写歪怎么救",
    html=(
        chapter_map(3)
        + '<div class="ch5-p21-bridge" data-reveal="1">'
        '<span class="p-tag" data-role="ctx">5.1–5.2 已就位</span>'
        '<span><b>底层算差异和画图都已就位</b>；一进网页交互，不先划清边界，AI 很容易到处加戏、顺手改坏老页面</span>'
        "</div>"
        '<div class="ch5-p21-goals-wrap" data-reveal="2">'
        '<div class="ch5-p21-goals-head">'
        '<span class="p-tag" data-role="us">5.3 按顺序做三件事</span>'
        "<span>先比清差别 → 再划好边界做出来 → 写歪了知道怎么救</span>"
        "</div>"
        '<div class="ch5-p21-flow">'
        '<div class="ch5-p21-card" data-role="tool">'
        '<span class="ch5-p21-num">01 · 先做对比</span>'
        "<h3>比「放手写」和「划边界」</h3>"
        "<p>同一个需求跑两遍，看清不写「先不做」会多改多少代码、多花多少钱</p>"
        "</div>"
        f'<div class="ch5-step-arr">{flow_arrow_svg("p21-a1", "#5A51D1", "0.10s", width=28)}</div>'
        '<div class="ch5-p21-card" data-role="ok">'
        '<span class="ch5-p21-num">02 · 做出 /diff 页</span>'
        "<h3>加上三道边界跑通任务</h3>"
        "<p>贴两份 JSON 实时对比，出错保留旧图、超限无外链，老页面一行不动</p>"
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
1. useDiff.ts 必须从 jsoncrack-react/diff 导入 compareJson：从主入口导入时 dev SSR 报 500（react-zoomable-ui 读取 navigator.vendor），正好印证 5.1/5.2 拆出无 React 子入口的价值
2. 导航入口沿用 visibleFrom="sm"，360px 窄屏无横向溢出
3. 人工复核发现 1 处多写的提示语：DiffResultPanel.tsx / DiffWorkspace.tsx 带入了第 6 章的「Showing the last successful comparison.」（CR-01），按 p29 规则原地小修 1 轮去掉即可"""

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
        '<div class="ch5-ab-cell" data-role="gate" data-reveal="0">抢跑 5.4 摘要/开关/图例/符号 + 3 按钮 + 自编 1500 上限</div>'
        '<div class="ch5-ab-dim" data-reveal="0">② 有没有加戏</div>'
        '<div class="ch5-ab-cell" data-role="ok" data-reveal="0">只做 <code>TASK-03</code>；人工复核只抓出 1 句多写的 CR-01 提示语</div></div>'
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
    label="发出 TASK-03：怎么边跑边盯住它不跑偏",
    title="实操演练 1：发出 TASK-03，怎么边跑边盯住它不跑偏？",
    lead="从 5.2 检查点出发，按查起点、发指令、看 diff 三步把 /diff 做出来",
    html=(
        '<div class="ch5-keep-lit" style="display:flex;flex-direction:column;gap:12px">'
        '<div class="ch5-step-flow">'
        '<div class="ch5-step-card is-dark" data-reveal="0">'
        '<div class="ch5-step-head"><span class="ch5-step-num">01</span><h3>核对起点</h3></div>'
        '<ul class="ch5-mini-bul">'
        '<li>停在 5.2 提交（<code>5759efcb</code>）</li>'
        '<li><code>git status --short</code> 为空</li>'
        "<li>新开一条干净的 Codex 对话</li>"
        "</ul></div>"
        f'<div class="ch5-step-arr" data-reveal="1">{flow_arrow_svg("p26-a", "#5A51D1", "0.08s", width=34)}</div>'
        '<div class="ch5-step-card" data-role="agent" data-reveal="1">'
        '<div class="ch5-step-head"><span class="ch5-step-num">02</span><h3>发带边界指令</h3></div>'
        '<ul class="ch5-mini-bul">'
        '<li>只新开 <code>/diff</code> 和 <code>useDiff</code></li>'
        '<li>锁死 6 个老文件和 <code>NotSupported</code></li>'
        '<li>写明不做项，附上 <code>c14</code> / <code>c16</code></li>'
        "</ul></div>"
        f'<div class="ch5-step-arr" data-reveal="2">{flow_arrow_svg("p26-b", "#15803D", "0.14s", width=34)}</div>'
        '<div class="ch5-step-card" data-role="ok" data-reveal="2">'
        '<div class="ch5-step-head"><span class="ch5-step-num">03</span><h3>跑完看 diff</h3></div>'
        '<ul class="ch5-mini-bul">'
        "<li><b>9 文件 +449 行</b>，共享包 0 改动</li>"
        "<li>复核只抓出 1 句多写的 CR-01</li>"
        '<li>无 React 入口顺手挡掉 SSR 500</li>'
        "</ul></div></div>"
        '<div class="ch5-foot-dock" data-reveal="2">'
        '<div class="p-bar is-light" style="padding:7px 14px;font-size:17.5px">'
        'B 组实测撞出意外收获：用 <code>jsoncrack-react/diff</code> 躲过 SSR 500 报错，正好证明 5.1 拆无 React 入口有用'
        "</div>"
        + pop(
            "B 组实跑 Prompt 与过程记录（feat/ch05-03-b / 595183dd）",
            "查看实跑记录",
            '<div style="display:flex;flex-direction:column;gap:10px">'
            '<div class="p-code ch5-code"><div class="p-code-head"><span>实际发出的 TASK-03 带护栏 Prompt</span><span>16m 52s · 175 步</span></div>'
            f'<pre style="white-space:pre-wrap;font-size:14.5px;line-height:1.48">{escape(PROMPT_P23_GUARDED)}</pre></div>'
            '<div class="p-code ch5-code"><div class="p-code-head"><span>git diff --stat 与关键决策记录</span><span>feat/ch05-03-b</span></div>'
            f'<pre style="white-space:pre-wrap;font-size:14.5px;line-height:1.48">{escape(P26_RUN_LOG)}</pre></div>'
            "</div>",
        )
        + "</div></div>"
    ),
    repro=repro(
        [
            ("确认停在 5.2 检查点", "git status --short --untracked-files=all"),
            ("Codex 跑完后立刻核查改了哪些文件", "git diff --stat && git status --short --untracked-files=all"),
        ],
        note="对应本次演练提交 feat/ch05-03-b（595183dd）；若现场跑完发现带入 CR-01 文案，按 p29 原地小修 1 轮去掉",
        label="复现：5.3 TASK-03 实操核对命令",
    ),
    steps=["01 核对 5.2 起点并开新对话", "02 发出带三道边界的 TASK-03 指令", "03 看 diff 结果和无 React 入口防 500 收获"],
)


scene(
    id="p27",
    segment="救场与落地",
    label="核对 /diff 落地：先查改动，再点页面，最后跑构建",
    title="实操演练 2：/diff 上线后的三步真实核查",
    lead="别光听 AI 说「做好了」，按顺序查改动、点页面、跑命令才算数",
    html=(
        '<div class="ch5-keep-lit" style="display:flex;flex-direction:column;gap:12px">'
        '<div class="ch5-step-flow">'
        '<div class="ch5-step-card" data-role="us" data-reveal="0">'
        '<div class="ch5-step-head"><span class="ch5-step-num">01</span><h3>先查改动范围</h3></div>'
        '<ul class="ch5-mini-bul">'
        "<li><b>9 文件 +449 / -0 行</b>，共享包 0 改动</li>"
        '<li>6 个老文件和 <code>NotSupported</code> 0 改动</li>'
        "<li>小修 1 轮去掉多写的 CR-01 提示语</li>"
        "</ul></div>"
        f'<div class="ch5-step-arr" data-reveal="1">{flow_arrow_svg("p27-a", "#2F6FED", "0.08s", width=34)}</div>'
        '<div class="ch5-step-card" data-role="ctx" data-reveal="1">'
        '<div class="ch5-step-head"><span class="ch5-step-num">02</span><h3>浏览器逐项点一遍</h3></div>'
        '<ul class="ch5-mini-bul">'
        '<li><code>c14/c15</code> 指明哪边错，旧图还在</li>'
        '<li><code>c16</code> 首次空白，<code>c17/c18</code> 超限无外链</li>'
        '<li><code>AC-20</code> 无外发、360px 和 <code>/editor</code> 正常</li>'
        "</ul></div>"
        f'<div class="ch5-step-arr" data-reveal="2">{flow_arrow_svg("p27-b", "#15803D", "0.14s", width=34)}</div>'
        '<div class="ch5-step-card" data-role="ok" data-reveal="2">'
        '<div class="ch5-step-head"><span class="ch5-step-num">03</span><h3>跑检查与构建</h3></div>'
        '<ul class="ch5-mini-bul">'
        '<li><code>pnpm --filter www lint</code> 全过</li>'
        '<li><code>www build</code> <b>38/38</b> 静态页（含 <code>/diff</code>）</li>'
        '<li><code>check-diff.ts</code> 23 条校验全绿</li>'
        "</ul></div></div>"
        '<div class="p-bar is-light" data-reveal="2" style="padding:8px 16px;font-size:18px">'
        '以上数据均来自 <code>feat/ch05-03-b</code>（<code>595183dd</code>）实测：看 <code>diff</code> + 点页面 + 跑构建，不凭 AI 口头汇报'
        "</div></div>"
    ),
    steps=["01 先查改动范围，顺手删掉多写的 CR-01", "02 进浏览器走完 AC-14~20、360px 和老页回归", "03 跑通 www lint、38 个静态页 build 和 check-diff"],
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
        '<div class="p-code ch5-code" style="font-size:15px">'
        '<div class="p-code-head"><span>信号 1 · git diff --stat 看出越界</span><span style="color:#A8350F">跑出范围外</span></div>'
        "<pre style='padding:7px 12px'>"
        + code_lines(
            ("", escape("  apps/www/src/pages/diff.tsx       | +68")),
            ("", escape("  apps/www/src/features/diff/useDiff| +42")),
            ("del", escape("! apps/www/src/pages/editor.tsx     | +19  ← 动了禁区")),
            ("del", escape("! apps/www/package.json             | +3   ← 擅自加包")),
        )
        + "</pre></div>"
        f'<div class="ch5-sig-arr">{flow_arrow_svg("p28-v1", "#D9481C", "0.10s", width=24, vertical=True)}</div>'
        '<div class="p-box is-soft" data-role="gate" style="padding:8px 13px">'
        '<p style="font-size:16px;line-height:1.35"><b>立刻叫停：</b>只要名单外的文件动了，或者偷装了新包，当场按停</p></div></div>'
        '<div class="ch5-sig-col" data-reveal="1">'
        '<div class="p-box" data-role="agent" style="padding:10px 14px;flex:1;display:flex;flex-direction:column;justify-content:center;gap:8px">'
        '<div class="p-head" style="margin-bottom:0"><h3 style="font-size:20px">信号 2 · 绕弯打补丁（X-Y problem）</h3><span class="p-tag" data-role="agent">越补越乱</span></div>'
        '<div class="ch5-quote-bubble" data-role="agent" style="font-size:15.5px;padding:8px 12px">'
        '<q>“因为状态没对齐，<em>为了绕过这个问题</em>，我去共享包 DiffGraph 里加了一层延迟定时器做兼容”</q>'
        "</div></div>"
        f'<div class="ch5-sig-arr">{flow_arrow_svg("p28-v2", "#5A51D1", "0.16s", width=24, vertical=True)}</div>'
        '<div class="p-box is-soft" data-role="agent" style="padding:8px 13px">'
        '<p style="font-size:16px;line-height:1.35;color:#2A2380"><b>立刻叫停：</b>听到「为了绕过…再加一层」，说明在凑假补丁，不是在修 <code>useDiff</code> 本身</p>'
        "</div></div></div>"
        '<div class="p-bar" data-reveal="2" style="padding:8px 18px;font-size:19.5px">看到越界文件，或者听见「为了绕过…多加一层」，<b>当场打断</b></div>'
    ),
    popovers=[
        pop("什么是 X-Y problem？", "最隐蔽的翻车套路", "本来你只想修状态更新问题 X，AI 第一遍路子走歪了，为了圆那个错路子又加了一层补丁 Y。接着你陪它去修 Y，最后越改越乱"),
    ],
    steps=["信号 1：git diff --stat 里直接看出越界改动", "信号 2：解释里听到「为了绕过…再加一层」绕弯补丁", "见到这两个苗头当场叫停"],
)


scene(
    id="p29",
    segment="救场与落地",
    label="真的写歪了怎么救？原地小修 vs 退回重来",
    title="真的写歪了怎么救？直接看「硬补丁」和「退回重来」的区别",
    lead="连改两遍还是越修越乱时，退回干净检查点开新对话比硬补快得多",
    html=(
        '<div class="ch5-gif-frame" data-reveal="0">'
        '  <img src="external/demo-patch-vs-reset.gif" alt="在错代码上连续打补丁越修越乱 vs git restore 回 5.2 检查点加边界一次通过的动态对比">'
        '  <div class="ch5-gif-cap">'
        '    <span>左 A 路：在错代码上硬补 2 轮，修好 A 又弄坏 B</span>'
        '    <span>右 B 路：git restore 回检查点 + 新对话补 2 条边界一次过</span>'
        '  </div>'
        '</div>'
        '<div class="ch5-2col" style="display:grid;grid-template-columns:1fr 1fr;gap:12px" data-reveal="1">'
        '<div class="p-box is-soft" data-role="tool" style="padding:9px 14px">'
        '<div class="p-head" style="margin-bottom:5px"><h3 style="font-size:18.5px">什么时候能原地修？</h3><span class="p-tag" data-role="ok">限 1–2 轮</span></div>'
        '<div class="ch5-rule-rows">'
        '<div class="ch5-rule-row"><span class="ch5-rule-lbl">看情况</span><span>文件全对、没碰禁区，只差 1 条小边界或 1 句提示语</span></div>'
        '<div class="ch5-rule-row"><span class="ch5-rule-lbl">怎么做</span><span>把具体报错指给它，原地改完重验即可</span></div>'
        "</div></div>"
        '<div class="p-box" data-role="gate" style="padding:9px 14px">'
        '<div class="p-head" style="margin-bottom:5px"><h3 style="font-size:18.5px">什么时候必须重来？</h3><span class="p-tag" data-role="gate">别试第 3 次</span></div>'
        '<div class="ch5-rule-rows">'
        '<div class="ch5-rule-row"><span class="ch5-rule-lbl">看情况</span><span>碰了禁区、状态搅乱，或改两遍修好 A 又弄坏 B</span></div>'
        '<div class="ch5-rule-row"><span class="ch5-rule-lbl">怎么做</span><span><code class="p-mono">git restore</code> 回 5.2，带新学到的 2 条边界开新对话重跑</span></div>'
        "</div></div></div>"
    ),
    steps=["看动图对比：硬打补丁为什么容易修 A 坏 B", "分清「限 1–2 轮原地修」和「直接退回检查点重开」的分界线"],
)


# ---------- p29a evidence-scene: Anthropic 连改两次直接 /clear ----------
scene(
    id="p29a",
    segment="救场与落地",
    layout="evidence-scene",
    label="连改两次不对，别试第三次",
    title="连改两次不对，别试第三次",
    lead="Anthropic 官方手册也是同款建议：同一处改两次还不对，退回代码清空重开",
    html=(
        '<div class="p-shot" style="--shot-h:200px" data-reveal="0">'
        '  <div class="p-page">'
        '    <div class="p-page-bar"><i></i><i></i><i></i>code.claude.com · Anthropic · 官方最佳实践</div>'
        '    <img src="external/anthropic-correct-twice-clear.png" alt="Anthropic Claude Code 官方文档建议连改两次没对就执行 /rewind 与 /clear 的原文截图">'
        '  </div>'
        '  <p class="p-shot-note">记住两步：先用 Git 或 /rewind 把代码退回干净点，再用 /clear 开一条新对话，把踩过的坑写进新要求重发</p>'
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
        '<div class="p-bar is-light" style="padding:8px 16px;font-size:18.5px">核心预告：<b>四层漏斗快速审 diff · 拆穿 <code>/review</code> 假意见三要素 · 哪些该写死脚本、哪些别过度检查</b></div>'
        "</div>"
    ),
    steps=["5.3 记住两句话", "这一节留下的三样东西", "带着问题进入 5.4 分层 Review"],
)

lesson.write()
