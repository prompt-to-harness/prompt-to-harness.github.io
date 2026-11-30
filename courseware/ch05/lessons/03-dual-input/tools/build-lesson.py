#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""5.3 不设边界会怎么翻车？双输入与跑偏救场：页面源，生成 lesson.js。"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "tools"))
from lessonkit import (  # noqa: E402
    Lesson,
    cover_handoff,
    diff_arch,
    json_card,
    pending,
    repro,
    sketch_recap,
)

lesson = Lesson(
    __file__,
    "5.3",
    "不设边界会怎么翻车？双输入与跑偏救场",
    summary="用 /diff 双输入任务做「放手抽卡 vs 守边界」实跑对照，提炼反抽卡三件套，掌握识破 Plan 外蔓延与 XY 绕弯、果断回检查点救场的方法，同时落地独立 /diff 路由与报错保留",
    prep=[
        "确认教学分支停在 5.2 检查点，TASK-01 模型与 TASK-02 合并图映射 / DiffGraph 已完成且共享包已最新 build",
        "准备在 JSON Crack 仓库开独立临时分支 exp/vibe-diff-control 运行松散 Prompt 对照实验，录完丢弃临时分支、保持主功能分支干净",
        "准备启动 pnpm dev:www 本地服务，编辑器定位 docs/specs/TASKS.md（TASK-03）、PLAN.md §3 与 fixtures/c03、c14~c18",
        "确认终端网络/代理可访问 Google Fonts，避免运行 pnpm --filter www build 时 next/font 拉取字体报错",
    ],
)
scene = lesson.scene

LOOSE_PROMPT = [
    "帮我在 JSON Crack 网页版加一个",
    "JSON Diff 对比功能，支持同时",
    "输入两份 JSON 看增删改，输入",
    "报错时不要崩，做完顺便检查下",
]


# ---------- 开篇 ----------
scene(
    id="p21",
    segment="开篇",
    layout="lesson-cover",
    label="不设边界会怎么翻车？双输入与跑偏救场",
    title="不设边界会怎么翻车？",
    lead="5.3 不再重复讲 Prompt 套路，而是用 /diff 双输入任务做实跑对照，解决抽卡与翻车救场",
    html=cover_handoff(
        3,
        "5.1–5.2 已就位",
        "共享包已有差异模型、映射与 DiffGraph",
        "纯数据层已经用脚本锁死；一进入网页双输入和交互，AI 就容易自由发挥、写歪甚至改坏旧页面",
        "5.3 要搞定两件事",
        [
            "实跑对照：<b>放手抽卡 vs 守边界</b>，提炼反抽卡三件套",
            "救场决策：识破 <b>Plan 外加戏</b>与 <b>XY 绕弯</b>，判断原地修还是回退重来",
            "产品落地：独立路由 <code>/diff</code>、内存态 <code>useDiff</code>、报错保留与无外链超限",
        ],
    ),
    steps=["本章位置", "5.1–5.2 已就位", "5.3 要搞定两件事"],
)


# ---------- 任务边界 ----------
scene(
    id="p22",
    segment="任务边界",
    label="30 秒定死双输入切片：改什么、绝不碰什么",
    title="30 秒定死双输入切片：改什么、绝不碰什么？",
    lead="跳过五要素模板复述，直接用架构图和 Non-goals 把 TASK-03 的改动边界与留白线画死",
    html=(
        diff_arch(active="input", done=("model", "graph"), reveal=0)
        + '<div class="ch5-2col" style="display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:stretch">'
        '<div class="p-box" data-role="ok" data-reveal="1" style="padding:10px 16px">'
        '<div class="p-head"><h3 style="font-size:21px">本节只做这三件事</h3><span class="p-tag" data-role="ok">TASK-03 目标</span></div>'
        '<p style="font-size:17.5px;line-height:1.4">1. 新增独立 <code>pages/diff.tsx</code>、<code>features/diff</code> 与内存态 <code>useDiff.ts</code><br>'
        '2. 报错指向出错侧并保留上次有效图（<code>c14/15</code>），首次即错显示空态（<code>c16</code>）<br>'
        '3. 传入 <code>SUPPORTED_LIMIT</code>，自建无外链超限提示，全程零外发（<code>AC-20</code>）</p></div>'
        '<div class="p-box" data-role="gate" data-reveal="2" style="padding:10px 16px">'
        '<div class="p-head"><h3 style="font-size:21px">明确 Non-goals（绝不做什么）</h3><span class="p-tag" data-role="gate">反加戏防线</span></div>'
        '<p style="font-size:17.5px;line-height:1.4">• <b>绝不碰单输入与旧弹窗：</b><code>editor.tsx</code>、<code>useFile/useJson</code>、<code>NotSupported.tsx</code> 零改动<br>'
        '• <b>绝不抢跑未决项：</b>不做本地持久化（<code>REQ-033</code>）、不做节点详情弹窗（<code>REQ-034</code>）<br>'
        '• <b>绝不越章：</b>不做摘要筛选（留 5.4），不写第 6 章 <code>CR-01</code> 提示文案</p></div></div>'
    ),
    steps=["双输入切片在架构中的位置", "本节只做三件事", "明确 Non-goals 绝不做什么"],
)


# ---------- 对照实验 ----------
scene(
    id="p23",
    segment="对照实验",
    label="放手让 AI「加个 Diff 页面」，会抽到什么卡",
    title="放手让 AI「加个 Diff 页面」，会抽到什么卡？",
    lead="在独立临时分支 exp/vibe-diff-control 用新手常见的松散 Prompt 实跑一次，和守边界做法正面对照",
    html=(
        '<div class="ch5-2col" style="display:grid;grid-template-columns:1fr 1.05fr;gap:16px;align-items:stretch">'
        '<div style="display:flex;flex-direction:column;gap:8px;min-width:0" data-reveal="0">'
        + json_card("对照组 A · 临时分支 exp/vibe-diff-control", LOOSE_PROMPT, "放手 Vibe 抽卡", error=True)
        + '<div class="p-box is-soft" data-role="gate" style="padding:10px 14px">'
        '<p style="font-size:17px;line-height:1.38"><b>典型特征：</b>只说愿望，不给文件落点、不写禁区、不给错误状态反例，把规则决定权全交给模型猜</p></div>'
        "</div>"
        '<div class="p-box" data-role="ok" data-reveal="1" style="padding:12px 16px;display:flex;flex-direction:column;justify-content:space-between">'
        '<div><div class="p-head"><h3 style="font-size:21px">实验组 B · 主功能分支守边界做法</h3><span class="p-tag" data-role="ok">SDD 委托</span></div>'
        '<ul class="ch5-mini-list" style="margin-top:8px;gap:8px">'
        '<li><b>指准入口：</b>先读 <code>TASKS.md §3</code>、<code>PLAN.md §3</code> 与既有共享包</li>'
        '<li><b>锁死禁区：</b>六文件 + <code>NotSupported.tsx</code> 禁改，仅内存态 <code>useDiff</code></li>'
        '<li><b>写死 Non-goals：</b>不做持久化、节点详情、摘要筛选与 <code>CR-01</code></li>'
        '<li><b>给边界反例：</b><code>c14/15</code> 报错留旧图，<code>c16</code> 首次即错显示空态</li>'
        "</ul></div>"
        '<p style="font-size:16.5px;color:#11652F;margin:8px 0 0">重点比较的不是「能不能跑起来」，而是<b>改动边界与极端状态是否可控</b></p>'
        "</div></div>"
        '<div class="p-bar" data-reveal="2">盯紧四条对照指标：<b>单输入禁区有没有被碰 · 超限有没有带外链 · 出错是否清空旧图 · 有没有加 Plan 外功能</b></div>'
    ),
    steps=["对照组 A：临时分支松散 Prompt", "实验组 B：守边界委托做法", "盯紧四条对照指标"],
    repro=repro(
        [
            ("在 JSON Crack 仓库从 5.2 检查点开出临时隔离分支，专门跑松散 Prompt 对照实验", "git checkout -b exp/vibe-diff-control"),
            ("在新会话发送对照 Prompt 后，用改动统计和关键字检索核对是否触碰禁区或引入外链", "git diff --stat && git status --short --untracked-files=all"),
            ("记录对照结果后切回主功能分支并清理临时分支，保证主线干净", "git checkout - && git branch -D exp/vibe-diff-control"),
        ],
        note="对照实验只在临时分支跑，绝不污染第 5 章主功能分支",
        label="复现：临时分支抽卡对照实验",
    ),
)

scene(
    id="p24",
    segment="对照实验",
    label="实跑对照：放手做 vs 守边界，差别出在哪",
    title="实跑对照：放手做 vs 守边界，差别出在哪？",
    lead="对照实验关注四个结构性分叉点，从文件改动面到极端交互逐项看清放手抽卡为什么不敢合入",
    html=(
        '<div class="p-grid" style="--n:2;gap:12px 16px">'
        '<div class="p-box" data-role="gate" data-reveal="0" style="padding:11px 16px">'
        '<div class="p-head"><h3 style="font-size:21px">① 改动范围与单输入禁区</h3><span class="p-tag" data-role="gate">易连带伤旧链</span></div>'
        '<p style="font-size:17.5px;line-height:1.38"><b>放手做常见风险：</b>顺手改 <code>editor.tsx</code> 或 <code>useJson.ts</code>，或装新 diff 依赖<br>'
        '<b>守边界硬要求：</b>只增 <code>/diff</code> 路由与 <code>useDiff</code>，六文件零改动</p></div>'
        '<div class="p-box" data-role="gate" data-reveal="0" style="padding:11px 16px">'
        '<div class="p-head"><h3 style="font-size:21px">② 超限提示与外部链接</h3><span class="p-tag" data-role="gate">易踩复用坑</span></div>'
        '<p style="font-size:17.5px;line-height:1.38"><b>放手做常见风险：</b>图省事直接复用原 <code>NotSupported.tsx</code>，把外链带进新页面<br>'
        '<b>守边界硬要求：</b>自建无外链提示框，显式传入 <code>SUPPORTED_LIMIT</code></p></div>'
        '<div class="p-box" data-role="tool" data-reveal="1" style="padding:11px 16px">'
        '<div class="p-head"><h3 style="font-size:21px">③ 报错保留与首次即错空态</h3><span class="p-tag" data-role="tool">易混淆两态</span></div>'
        '<p style="font-size:17.5px;line-height:1.38"><b>放手做常见风险：</b>要么解析一报错就清空旧图，要么首开报错也塞假示例<br>'
        '<b>守边界硬要求：</b>错误态与上次有效结果分离（<code>c14/15</code> 留旧图、<code>c16</code> 空态）</p></div>'
        '<div class="p-box" data-role="agent" data-reveal="1" style="padding:11px 16px">'
        '<div class="p-head"><h3 style="font-size:21px">④ Plan 外加戏与未决项</h3><span class="p-tag" data-role="agent">易顺手做满</span></div>'
        '<p style="font-size:17.5px;line-height:1.38"><b>放手做常见风险：</b>热心加上 localStorage 缓存、分享按钮或自造状态样式<br>'
        '<b>守边界硬要求：</b>守住 <code>Non-goals</code>，未决项留白，不把无关改动混进切片</p></div></div>'
        '<div class="p-bar is-light" data-reveal="2">本页四项对照的实跑 <code>git diff --stat</code> 与画面截取，待临时分支录制实跑后现场对照填入</div>'
    ),
    steps=["改动面与禁区、超限外链对比", "报错保留与 Plan 外加戏对比", "结合临时分支实跑结果对照"],
)

scene(
    id="p25",
    segment="对照实验",
    label="不想靠运气抽卡，真正管用的约束是什么",
    title="不想靠运气抽卡，真正管用的约束是什么？",
    lead="反抽卡不是把 Prompt 写到两千字、事无巨细指挥每一行代码，而是抓准三个决定输出可控性的杠杆",
    html=(
        '<div class="p-flow" style="--n:3">'
        '<div class="p-node" data-role="us" data-reveal="0">'
        '<span class="p-num">01</span><h3>锁契约，不锁写法</h3>'
        '<p>定死状态分离、只读边界与禁改文件；组件怎么拆留给 Agent 发挥</p></div>'
        '<div class="p-node" data-role="gate" data-reveal="1">'
        '<span class="p-num">02</span><h3>显式写 Non-goals</h3>'
        '<p>告诉它「绝不做什么」比只说「要做什么」更能拦住热心加戏</p></div>'
        '<div class="p-node" data-role="ok" data-reveal="2">'
        '<span class="p-num">03</span><h3>给最小边界反例</h3>'
        '<p>贴 <code>c14</code> 留旧图与 <code>c16</code> 空态，比写「做好错误处理」稳十倍</p></div></div>'
        '<div class="p-bar" data-reveal="2">反抽卡三件套：<b>可验证契约 + 显式 Non-goals + 边界反例</b>，用仓库文档兜底而非对话堆字数</div>'
    ),
    steps=["01 锁契约不锁写法", "02 显式写 Non-goals", "03 给最小边界反例与总结"],
)


# ---------- 救场与落地 ----------
pending(
    scene,
    "p26",
    "救场与落地",
    "发出 TASK-03：怎样盯着它不跑偏？",
    "实操页占位：正式录制时在 5.2 检查点上发出带 Non-goals 的 TASK-03 请求，重点观察是否先读规格与禁区清单",
)

pending(
    scene,
    "p27",
    "救场与落地",
    "核对 /diff 落地：报错保留、首次空态与禁区零改动？",
    "实操页占位：正式录制时在 dev:www 走查 AC-14~18、AC-20、www lint/build 与 git diff --stat",
)

scene(
    id="p28",
    segment="救场与落地",
    label="写到一半跑偏或绕弯，怎么第一时间识破",
    title="写到一半跑偏或绕弯，怎么第一时间识破？",
    lead="工程失控很少在最后一步才发生，多数早在中途就露出了两个明显信号，看到就该立刻叫停",
    html=(
        '<div class="ch5-2col" style="display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:stretch">'
        '<div class="p-box" data-role="gate" data-reveal="0" style="padding:14px 18px">'
        '<div class="p-head"><h3 style="font-size:22px">信号一 · Plan 外蔓延</h3><span class="p-tag" data-role="gate">热心加戏</span></div>'
        '<div style="display:flex;flex-direction:column;gap:8px;margin-top:8px;font-size:17.5px;line-height:1.4">'
        '<p style="margin:0"><b>典型表现：</b>顺手美化无关页面、塞进 localStorage 历史、改写 <code>editor.tsx</code></p>'
        '<p style="margin:0"><b>核对抓手：</b>扫一眼 <code>git diff --stat</code> 与 <code>git status</code>，只要出现白名单外的文件或新增依赖，立刻打断</p>'
        "</div></div>"
        '<div class="p-box" data-role="agent" data-reveal="1" style="padding:14px 18px">'
        '<div class="p-head"><h3 style="font-size:22px">信号二 · XY 绕弯</h3><span class="p-tag" data-role="agent">治标埋雷</span></div>'
        '<div style="display:flex;flex-direction:column;gap:8px;margin-top:8px;font-size:17.5px;line-height:1.4">'
        '<p style="margin:0"><b>典型表现：</b><code>useDiff</code> 状态没分离，却去改共享包 <code>DiffGraph</code> 或加硬编码延迟兜底</p>'
        '<p style="margin:0"><b>核对抓手：</b>一旦听到 Agent 解释「为了绕过某问题额外加了一层兼容」，说明它在修手段而非修根因</p>'
        "</div></div></div>"
        '<div class="p-bar" data-reveal="2">看到跑偏或绕弯信号<b>当场打断</b>，绝不等它改完十几份文件再回头收拾</div>'
    ),
    steps=["识破信号一：Plan 外蔓延", "识破信号二：XY 绕弯", "看到苗头当场打断"],
)

scene(
    id="p29",
    segment="救场与落地",
    label="真的翻车了怎么救？原地修，还是直接回退重来",
    title="真的翻车了怎么救？原地修，还是直接回退重来？",
    lead="新手最大的沉没成本陷阱是「舍不得删 AI 刚写完的代码」，结果在错架构上连补五轮越修越烂",
    html=(
        '<div class="ch5-2col" style="display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:stretch">'
        '<div class="p-box" data-role="tool" data-reveal="0" style="padding:14px 18px">'
        '<div class="p-head"><h3 style="font-size:22px">满足三条件 · 原地纠偏</h3><span class="p-tag" data-role="tool">限 1–2 轮</span></div>'
        '<ul class="ch5-mini-list" style="margin-top:8px;gap:8px">'
        '<li>文件落点与状态架构都对，禁区一行未碰</li>'
        '<li>只是漏了 1–2 个边界条件（例如首次即错没清图）</li>'
        '<li>给出精准输入与期望现象，限 1–2 轮修完并复验</li>'
        "</ul></div>"
        '<div class="p-box" data-role="gate" data-reveal="1" style="padding:14px 18px">'
        '<div class="p-head"><h3 style="font-size:22px">踩中任一条 · 果断回退重来</h3><span class="p-tag" data-role="gate">git restore</span></div>'
        '<div style="display:flex;flex-direction:column;gap:8px;margin-top:8px;font-size:17.5px;line-height:1.4">'
        '<p style="margin:0"><b>何时直接放弃：</b>碰了禁区、状态搅成一团，或连补两轮出现「修 A 坏 B」</p>'
        '<p style="margin:0"><b>正确救场动作：</b>用 <code>git restore</code> / 清理未跟踪文件回到 5.2 检查点，把刚刚踩到的坑写成 2 句约束，新开干净会话重跑</p>'
        "</div></div></div>"
        '<div class="p-bar" data-reveal="2">记住：<b>AI 吐出来的代码不值钱，干净的 Git 检查点与补齐后的约束才值钱</b></div>'
    ),
    steps=["什么时候适合原地纠偏", "什么时候果断回检查点重来", "AI 代码不值钱，检查点才值钱"],
)


# ---------- 自检与交接 ----------
scene(
    id="p30",
    segment="自检与交接",
    label="带着什么进入 5.4",
    title="带着什么进入 5.4？",
    lead="双输入 /diff 与报错保留已落地，同时带走了反抽卡三件套与翻车回退的止损线",
    html=sketch_recap(
        "本节核心心法",
        ["用 Non-goals 拦住加戏", "识破 XY 绕弯当场打断", "方向歪了果断回检查点"],
        "本节留下",
        [
            "独立路由 <code>/diff</code>、内存态 <code>useDiff</code> 与无外链超限",
            "通过走查的 <code>AC-14~18</code>、<code>AC-20</code> 与禁区零改动",
            "反抽卡约束与两轮止损重跑经验",
        ],
        "下一节 5.4",
        "大改动 Review 与整体验收",
        "补齐摘要、筛选与符号定稿后，解决「改了一大堆文件怎么审才敢合入」和防 AI 幻觉",
    ),
    steps=["本节核心心法", "本节留下的成果", "进入 5.4 分层 Review"],
)

lesson.write()
