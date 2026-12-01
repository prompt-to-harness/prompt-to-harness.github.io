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
    pending,
    repro,
)

lesson = Lesson(
    __file__,
    "5.3",
    "不设边界会怎么翻车？双输入与跑偏救场",
    summary="用 /diff 双输入任务做「放手抽卡 vs 守边界」实跑对照，提炼反抽卡三件套，掌握识破 Plan 外蔓延与 X-Y problem、果断回检查点救场的方法，同时做出独立 /diff 对比页、写错留旧图与本地超限提示",
    prep=[
        "确认教学分支停在 5.2 检查点，TASK-01 模型与 TASK-02 合并图映射 / DiffGraph 已完成且共享包已最新 build",
        "准备在 JSON Crack 仓库开独立临时分支 exp/vibe-diff-control 运行松散 Prompt 对照实验，录完丢弃临时分支、保持主功能分支干净",
        "准备启动 pnpm dev:www 本地服务，编辑器定位 docs/specs/TASKS.md（TASK-03）、PLAN.md §3 与 fixtures/c03、c14~c18",
        "确认终端网络/代理可访问 Google Fonts，避免运行 pnpm --filter www build 时 next/font 拉取字体报错",
    ],
)
scene = lesson.scene


def _arrow_svg(idx, color, delay="0.12s"):
    return (
        '<svg viewBox="0 0 28 18" aria-hidden="true">'
        "<defs>"
        f'<marker id="ch5-garr-{idx}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">'
        f'<path d="M 1 1 L 9 5 L 1 9 z" fill="{color}"/></marker>'
        "</defs>"
        f'<path class="ch5-draw-unit" pathLength="1" style="--delay:{delay}" d="M 2 9 L 22 9" fill="none" stroke="{color}" stroke-width="2.6" stroke-linecap="round" marker-end="url(#ch5-garr-{idx})"/>'
        "</svg>"
    )


# ---------- 开篇 ----------
scene(
    id="p21",
    segment="开篇",
    layout="lesson-cover",
    label="不设边界会怎么翻车？双输入与跑偏救场",
    title="不设边界会怎么翻车？",
    lead="5.3 不再讲 Prompt 套路，直接用 /diff 双输入实战，搞定对照、救场与网页落地",
    html=(
        chapter_map(3)
        + '<div class="ch5-p21-bridge" data-reveal="1">'
        '<span class="p-tag" data-role="ctx">5.1–5.2 已就位</span>'
        '<span><b>底层差异计算和画图组件已经锁稳</b>；一进入网页双输入和交互，AI 就容易自由发挥、写歪甚至改坏旧页面</span>'
        "</div>"
        '<div class="ch5-p21-goals-wrap" data-reveal="2">'
        '<div class="ch5-p21-goals-head">'
        '<span class="p-tag" data-role="us">5.3 要搞定三件事</span>'
        "<span>一条主线把「为什么立边界 → 写歪怎么救 → 网页做出来」三件事全部落地</span>"
        "</div>"
        '<div class="ch5-p21-goals">'
        '<div class="ch5-p21-card" data-role="tool">'
        '<span class="ch5-p21-num">01 · 实跑对照</span>'
        "<h3>对比「抽卡」和「守规矩」</h3>"
        "<p>同仓库同需求实跑对照，亲眼看清不立边界会怎么写歪，总结出防抽卡三招</p>"
        "</div>"
        '<div class="ch5-p21-card" data-role="gate">'
        '<span class="ch5-p21-num">02 · 翻车救场</span>'
        "<h3>抓出跑偏与 X-Y problem</h3>"
        "<p>识破顺手加戏和绕弯治标，学会判断什么时候限轮小修、什么时候直接回退重来</p>"
        "</div>"
        '<div class="ch5-p21-card" data-role="ok">'
        '<span class="ch5-p21-num">03 · 网页落地</span>'
        "<h3>做出独立的 <code>/diff</code> 对比页</h3>"
        "<p>贴两份 JSON 就能实时对比，写错保留上次结果图、超限只给页内提示不跳外链，不碰旧页面</p>"
        "</div>"
        "</div></div>"
    ),
    steps=["本章位置", "5.1–5.2 已就位", "5.3 要搞定三件事"],
)


# ---------- 任务边界 ----------
scene(
    id="p22",
    segment="任务边界",
    label="30 秒定死双输入切片：改什么、绝不碰什么",
    title="30 秒定死双输入切片：改什么、绝不碰什么？",
    lead="用目录树标清改动落点与单输入禁区，再用集合框锁死状态线与 Non-goals 留白",
    html=(
        diff_arch(active="input", done=("model", "graph"), reveal=0)
        + '<div class="ch5-2col" style="display:grid;grid-template-columns:1.06fr 0.94fr;gap:14px;align-items:stretch">'
        '<div data-reveal="1">'
        '<ul class="p-tree" style="padding:8px 14px;font-size:15.5px;line-height:1.38">'
        '<li class="is-open"><span class="p-path">apps/www/src</span><span class="p-note">绿改红禁 · 物理隔离</span>'
        '<ul style="padding-left:20px;margin-left:8px">'
        '<li class="is-allow"><span class="p-path">pages/diff.tsx · features/diff/ · useDiff.ts</span><span class="p-note">✓ 新增独立路由与内存态</span></li>'
        '<li class="is-block"><span class="p-path">pages/editor.tsx · useFile.ts · useJson.ts</span><span class="p-note">✗ 单输入禁区零改动</span></li>'
        '<li class="is-block"><span class="p-path">NotSupported.tsx（含外部升级链接）</span><span class="p-note">✗ 禁复用 · 需自建无外链框</span></li>'
        "</ul></li></ul></div>"
        '<div class="p-set" data-role="gate" data-reveal="2" style="padding:9px 14px">'
        '<h3 style="font-size:19px;margin:0 0 6px">本节只落 3 条线 · 明确 Non-goals</h3>'
        '<div class="p-items" style="gap:5px">'
        '<div class="p-item" style="font-size:15.5px;padding:4px 10px"><b>状态分离：</b>报错指向出错侧并保留旧图（<code>c14/15</code>），<code>c16</code> 空态</div>'
        '<div class="p-item is-wrong" style="font-size:15.5px;padding:4px 10px">✕ 不做 <code>REQ-033</code> 本地持久化 · 不做 <code>REQ-034</code> 节点详情</div>'
        '<div class="p-item is-wrong" style="font-size:15.5px;padding:4px 10px">✕ 不抢跑 5.4 摘要筛选 · 不写第 6 章 <code>CR-01</code> 提示文案</div>'
        "</div></div></div>"
    ),
    steps=["双输入切片在架构中的位置", "目录树标出绿改红禁文件", "集合框锁死状态线与 Non-goals"],
)


# ---------- 对照实验 ----------
scene(
    id="p23",
    segment="对照实验",
    label="放手让 AI「加个 Diff 页面」，会抽到什么卡",
    title="放手让 AI「加个 Diff 页面」，会抽到什么卡？",
    lead="在独立临时分支 exp/vibe-diff-control 用松散指令实跑一次，和守边界委托正面对照",
    html=(
        '<div class="p-pair" style="align-items:stretch">'
        '<div class="p-box" data-role="gate" data-reveal="0" style="padding:12px 16px;display:flex;flex-direction:column;justify-content:space-between;gap:8px">'
        '<div><div class="p-head" style="margin-bottom:6px"><h3 style="font-size:21px">对照组 A · 放手 Vibe 抽卡</h3><span class="p-tag" data-role="gate">临时分支</span></div>'
        '<div class="ch5-quote-bubble" data-role="gate" style="font-size:16.5px;padding:9px 13px">'
        '<q>“帮我在 JSON Crack 网页版加个 JSON Diff 功能，支持输两份 JSON 看增删改，<em>报错时别崩</em>，顺便检查下”</q>'
        "</div></div>"
        '<div class="ch5-miss-chips">'
        '<span class="p-chip" data-role="gate" style="font-size:14.5px">✗ 无文件落点</span>'
        '<span class="p-chip" data-role="gate" style="font-size:14.5px">✗ 无禁区清单</span>'
        '<span class="p-chip" data-role="gate" style="font-size:14.5px">✗ 无 Non-goals</span>'
        '<span class="p-chip" data-role="gate" style="font-size:14.5px">✗ 无边界反例</span>'
        "</div></div>"
        '<div class="p-join" data-reveal="1"><b>VS</b><span>同仓库<br>同模型</span></div>'
        '<div class="p-box" data-role="ok" data-reveal="1" style="padding:12px 16px;display:flex;flex-direction:column;justify-content:space-between;gap:8px">'
        '<div><div class="p-head" style="margin-bottom:6px"><h3 style="font-size:21px">实验组 B · SDD 守边界</h3><span class="p-tag" data-role="ok">主功能分支</span></div>'
        '<div class="p-code ch5-code" style="font-size:15px"><pre style="padding:7px 10px">读 TASKS §3 / PLAN §3 与共享包\n锁死 6 文件 + NotSupported 禁区\n补 c14 留旧图、c16 首次空态反例</pre></div></div>'
        '<div class="ch5-miss-chips">'
        '<span class="p-chip" data-role="ok" style="font-size:14.5px">✓ 入口可查</span>'
        '<span class="p-chip" data-role="ok" style="font-size:14.5px">✓ 物理隔离</span>'
        '<span class="p-chip" data-role="ok" style="font-size:14.5px">✓ 禁加戏</span>'
        '<span class="p-chip" data-role="ok" style="font-size:14.5px">✓ 极端可控</span>'
        "</div></div></div>"
        '<div class="p-bar" data-reveal="2" style="padding:8px 18px;font-size:19.5px">盯紧四条对照指标：<b>单输入禁区 · 超限外链 · 出错留旧图 · Plan 外加戏</b></div>'
    ),
    steps=["对照组 A：只说愿望的松散指令", "实验组 B：带护栏的 SDD 委托", "盯紧四条结构化对照指标"],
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
    lead="同维度四轨水平对齐：从改动面到极端交互，一眼看出「能跑起来」与「敢合入主干」的分叉点",
    html=(
        '<div class="ch5-ab-wrap ch5-keep-lit">'
        '<div class="ch5-ab-head">'
        '<span data-role="gate" data-reveal="0">对照组 A · 放手抽卡常见风险</span>'
        '<span class="is-center" data-role="ctx" data-reveal="0">对齐维度</span>'
        '<span data-role="ok" data-reveal="1">实验组 B · 守边界硬要求</span>'
        "</div>"
        '<div class="ch5-ab-row">'
        '<div class="ch5-ab-cell" data-role="gate" data-reveal="0">顺手改 <code>editor.tsx</code> / <code>useJson</code>，甚至装新 diff 依赖</div>'
        '<div class="ch5-ab-dim" data-reveal="0">① 改动边界</div>'
        '<div class="ch5-ab-cell" data-role="ok" data-reveal="1">只增 <code>/diff</code> 与内存态 <code>useDiff</code>，六文件零改动</div></div>'
        '<div class="ch5-ab-row">'
        '<div class="ch5-ab-cell" data-role="gate" data-reveal="0">直接复用 <code>NotSupported.tsx</code>，把产品外链带进页面</div>'
        '<div class="ch5-ab-dim" data-reveal="0">② 超限提示</div>'
        '<div class="ch5-ab-cell" data-role="ok" data-reveal="1">自建无外链提示组件，显式传入 <code>SUPPORTED_LIMIT</code></div></div>'
        '<div class="ch5-ab-row">'
        '<div class="ch5-ab-cell" data-role="gate" data-reveal="1">一报错就清空旧图，或首次报错也摆出假示例</div>'
        '<div class="ch5-ab-dim" data-reveal="1">③ 错误与旧图</div>'
        '<div class="ch5-ab-cell" data-role="ok" data-reveal="1">两态严格分离：<code>c14/15</code> 留旧图、<code>c16</code> 首次空态</div></div>'
        '<div class="ch5-ab-row">'
        '<div class="ch5-ab-cell" data-role="gate" data-reveal="1">热心加 localStorage 缓存、分享按钮或自造样式</div>'
        '<div class="ch5-ab-dim" data-reveal="1">④ 范围与留白</div>'
        '<div class="ch5-ab-cell" data-role="ok" data-reveal="1">守住 <code>Non-goals</code>，未决项与 5.4/第 6 章能力留白</div></div>'
        "</div>"
        '<div class="p-bar is-light" data-reveal="2" style="padding:7px 16px;font-size:18px">本页四轨实跑 <code>git diff --stat</code> 与对照截屏，待临时分支录制实跑后现场填入</div>'
    ),
    steps=["改动边界与超限提示分叉", "错误状态与 Non-goals 范围分叉", "结合临时分支实跑结果对照"],
)

scene(
    id="p25",
    segment="对照实验",
    label="不想靠运气抽卡，真正管用的约束是什么",
    title="不想靠运气抽卡，真正管用的约束是什么？",
    lead="把对话堆字数换成三道物理收敛闸门：让发散的 AI 输出穿过杠杆，变成稳稳落地的切片",
    html=(
        '<div class="ch5-gate-flow ch5-keep-lit">'
        '<div class="ch5-gate-end is-dashed" data-role="gate" data-reveal="0">'
        '<h3>发散抽卡</h3><p>凭猜测改旧盘<br>顺手加戏</p></div>'
        '<div class="ch5-gate-arr" data-reveal="0">' + _arrow_svg("p25-1", "#D9481C", "0.08s") + "</div>"
        '<div class="ch5-gate-node" data-role="us" data-reveal="0">'
        '<div><span class="p-num">01</span><h3>锁契约</h3>'
        '<p>定状态分离与禁区文件，写法拆包留给 AI 发挥</p></div>'
        '<div class="ch5-gate-stop" data-role="us">拦住：接口写歪</div></div>'
        '<div class="ch5-gate-node" data-role="gate" data-reveal="1">'
        '<div><span class="p-num">02</span><h3>写 Non-goals</h3>'
        '<p>明文列清「绝不做什么」，按住热心扩展冲动</p></div>'
        '<div class="ch5-gate-stop" data-role="gate">拦住：Plan 外加戏</div></div>'
        '<div class="ch5-gate-node" data-role="tool" data-reveal="2">'
        '<div><span class="p-num">03</span><h3>给边界反例</h3>'
        '<p>贴 <code>c14</code> 留旧图与 <code>c16</code> 空态，胜过十句空泛要求</p></div>'
        '<div class="ch5-gate-stop" data-role="tool">拦住：异常瞎猜</div></div>'
        '<div class="ch5-gate-arr" data-reveal="2">' + _arrow_svg("p25-2", "#15803D", "0.24s") + "</div>"
        '<div class="ch5-gate-end" data-role="ok" data-reveal="2">'
        '<h3>稳定产出</h3><p>边界干净<br>极端可控</p></div></div>'
        '<div class="p-bar" data-reveal="2" style="padding:8px 18px;font-size:20px">反抽卡三件套：<b>可验证契约 + 显式 Non-goals + 边界反例</b>，靠仓库规格兜底而非对话堆字数</div>'
    ),
    steps=["01 锁契约不锁写法", "02 显式写 Non-goals 拦加戏", "03 给边界反例收束成稳定产出"],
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
    lead="工程失控很少等到最后一步才爆：盯紧中途两件真实证物——diff 里的越界行与思考里的绕弯话术",
    html=(
        '<div class="ch5-2col" style="display:grid;grid-template-columns:1.05fr 0.95fr;gap:16px;align-items:stretch">'
        '<div style="display:flex;flex-direction:column;gap:8px;min-width:0" data-reveal="0">'
        '<div class="p-code ch5-code" style="font-size:15px">'
        '<div class="p-code-head"><span>信号一 · git diff --stat 抓现行</span><span style="color:#A8350F">Plan 外蔓延</span></div>'
        "<pre style='padding:7px 12px'>"
        + code_lines(
            ("", escape("  apps/www/src/pages/diff.tsx       | +68")),
            ("", escape("  apps/www/src/features/diff/useDiff| +42")),
            ("del", escape("! apps/www/src/pages/editor.tsx     | +19  ← 碰禁区")),
            ("del", escape("! apps/www/package.json             | +3   ← 加依赖")),
        )
        + "</pre></div>"
        '<div class="p-box is-soft" data-role="gate" style="padding:8px 13px">'
        '<p style="font-size:16.5px;line-height:1.35"><b>当场抓手：</b>出现白名单外文件或新增依赖，立刻按停</p></div></div>'
        '<div style="display:flex;flex-direction:column;gap:8px;min-width:0" data-reveal="1">'
        '<div class="p-box" data-role="agent" style="padding:11px 15px;flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:8px">'
        '<div class="p-head" style="margin-bottom:0"><h3 style="font-size:21px">信号二 · X-Y problem</h3><span class="p-tag" data-role="agent">治标埋雷</span></div>'
        '<div class="ch5-quote-bubble" data-role="agent" style="font-size:16px;padding:9px 13px">'
        '<q>“因为状态没对齐，<em>为了绕过这个问题</em>，我去共享包 DiffGraph 里加了一层延迟定时器做兼容”</q>'
        "</div>"
        '<p style="font-size:16.5px;line-height:1.36;color:#2A2380"><b>当场抓手：</b>听到「为了绕过…额外加兼容层」，说明它在修手段而非修 <code>useDiff</code> 根因</p>'
        "</div></div></div>"
        '<div class="p-bar" data-reveal="2" style="padding:8px 18px;font-size:19.5px">看到越界文件或 X-Y problem 绕弯话术<b>当场打断</b>，绝不等它改完十几份文件再回头收拾</div>'
    ),
    steps=["信号一：diff 里抓出越界行", "信号二：思考输出里抓 X-Y problem", "看到苗头当场打断"],
)

scene(
    id="p29",
    segment="救场与落地",
    label="真的翻车了怎么救？原地修，还是直接回退重来",
    title="真的翻车了怎么救？原地修，还是直接回退重来？",
    lead="别在错架构上连续打补丁：用一条分流决策线，看清什么时候限两轮修、什么时候立刻清空重来",
    html=(
        '<div class="ch5-branch-grid ch5-keep-lit">'
        '<div class="ch5-branch-root" data-role="us" data-reveal="0">'
        '<h3>发现写偏 / 翻车</h3>'
        '<p>先看落点、禁区与前两轮是否越修越乱，再选路线</p></div>'
        '<div class="ch5-branch-fork" data-reveal="1">'
        '<svg viewBox="0 0 46 200" preserveAspectRatio="none" aria-hidden="true">'
        '<path class="ch5-draw-unit" pathLength="1" style="--delay:0.08s" d="M 2 100 L 18 100 L 18 46 L 44 46" fill="none" stroke="#0F8A7A" stroke-width="2.8" stroke-linecap="round"/>'
        '<path class="ch5-draw-unit" pathLength="1" style="--delay:0.22s" d="M 2 100 L 18 100 L 18 154 L 44 154" fill="none" stroke="#D9481C" stroke-width="2.8" stroke-linecap="round"/>'
        "</svg></div>"
        '<div class="ch5-branch-lanes">'
        '<div class="ch5-branch-lane" data-role="tool" data-reveal="0">'
        '<div class="ch5-branch-cond"><strong>路线 A · 原地纠偏</strong><small>落点对 · 禁区零改动 · 仅漏 1–2 个边界</small></div>'
        '<div class="ch5-branch-arr">→</div>'
        '<div class="ch5-branch-step">给出精准复现输入与期望，<b>限 1–2 轮</b>定修</div>'
        '<div class="ch5-branch-arr">→</div>'
        '<div class="ch5-branch-out" style="--c:#0F8A7A">✓ 复验过关</div></div>'
        '<div class="ch5-branch-lane" data-role="gate" data-reveal="1">'
        '<div class="ch5-branch-cond"><strong>路线 B · 回检查点重来</strong><small>碰禁区 / 状态搅乱 / 连补两轮修 A 坏 B</small></div>'
        '<div class="ch5-branch-arr">→</div>'
        '<div class="ch5-branch-step"><code>git restore</code> 回 5.2 检查点，把坑补成 2 句约束</div>'
        '<div class="ch5-branch-arr">→</div>'
        '<div class="ch5-branch-out" style="--c:#D9481C">↺ 新会话重跑</div></div>'
        "</div></div>"
        '<div class="p-bar" data-reveal="2" style="padding:8px 18px;font-size:19.5px">记住：<b>AI 吐出来的代码不值钱，干净的 Git 检查点与补齐后的约束才值钱</b></div>'
    ),
    steps=["路线 A：满足三条件才原地修", "路线 B：踩线立刻回检查点重来", "AI 代码不值钱，检查点才值钱"],
)


# ---------- 自检与交接 ----------
scene(
    id="p30",
    segment="自检与交接",
    label="带着什么进入 5.4",
    title="带着什么进入 5.4？",
    lead="双输入 /diff 与报错保留已落地，同时带走了反抽卡三道闸门与翻车回检查点的止损线",
    html=(
        '<div class="ch5-p20-top">'
        '<div class="ch5-p20-pin" data-reveal="0">'
        '<div class="ch5-takeaway-card"><span class="ch5-takeaway-pin">5.3 核心心法</span>'
        '<p>Non-goals 拦加戏<br>方向歪了回检查点重来</p></div></div>'
        '<div class="ch5-p20-exits" data-reveal="1"><h3>本节留下</h3>'
        '<ul class="p-exits">'
        '<li class="is-pass"><span>独立 <code>/diff</code> 对比页：写错留上次图、超限只给页内提示不跳外链</span></li>'
        '<li class="is-pass"><span>通过走查的 <code>AC-14~18</code>、<code>AC-20</code> 与禁区零改动</span></li>'
        '<li class="is-pass"><span>反抽卡三件套与两轮止损重跑线</span></li>'
        "</ul></div></div>"
        '<div class="ch5-route-box" data-reveal="2">'
        '<div class="ch5-route-label"><span class="p-tag" data-role="us">下一站 5.4</span>'
        '<span>补齐摘要、筛选与符号定稿，正面解决「改了一大堆文件怎么敢合入」</span></div>'
        '<div class="p-bar is-light" style="padding:8px 16px;font-size:18.5px">核心预告：<b>四层漏斗分层 Review · 抓出 <code>/review</code> 幻觉三要素 · 按不可逆风险防过度验证</b></div>'
        "</div>"
    ),
    steps=["本节核心心法", "本节留下的成果", "进入 5.4 分层 Review"],
)

lesson.write()
