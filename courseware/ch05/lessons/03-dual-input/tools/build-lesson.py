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
    summary="在临时分支用 /diff 双输入做「放手抽卡 vs 守边界」对比实验，看清不立边界怎么改歪，总结防抽卡三招、抓出越界改动与 X-Y 绕弯，并学会果断回检查点重开",
    prep=[
        "确认教学分支停在 5.2 检查点，TASK-01 模型与 TASK-02 合并图 / DiffGraph 已完成且共享包已最新 build",
        "准备在 JSON Crack 仓库开临时对照分支 exp/vibe-diff-control 跑松散 Prompt 实验，录完删掉临时分支，保持主分支干净",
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
    lead="5.3 直接上 /diff 双输入实战：先看放手写会歪成什么样，再学歪了以后怎么花最少代价救回来",
    html=(
        chapter_map(3)
        + '<div class="ch5-p21-bridge" data-reveal="1">'
        '<span class="p-tag" data-role="ctx">5.1–5.2 已就位</span>'
        '<span><b>底层差异计算和画图组件已经锁稳</b>；一进入网页双输入和交互，AI 就很容易自由发挥、顺手改坏旁边的旧页面</span>'
        "</div>"
        '<div class="ch5-p21-goals-wrap" data-reveal="2">'
        '<div class="ch5-p21-goals-head">'
        '<span class="p-tag" data-role="us">5.3 要搞定三件事</span>'
        "<span>一条主线把「先划边界 → 写歪怎么救 → 独立页面做出」全串起来</span>"
        "</div>"
        '<div class="ch5-p21-goals">'
        '<div class="ch5-p21-card" data-role="tool">'
        '<span class="ch5-p21-num">01 · 对比实验</span>'
        "<h3>对比「放手抽卡」和「守规矩」</h3>"
        "<p>同一个仓库同一个需求跑两遍，亲眼看清不立「不做清单」会歪在哪</p>"
        "</div>"
        '<div class="ch5-p21-card" data-role="gate">'
        '<span class="ch5-p21-num">02 · 翻车救场</span>'
        "<h3>抓出越界改动与绕弯补丁</h3>"
        "<p>看懂什么时候顺手小修一两轮，什么时候马上回检查点重新来过</p>"
        "</div>"
        '<div class="ch5-p21-card" data-role="ok">'
        '<span class="ch5-p21-num">03 · 网页上线</span>'
        "<h3>做出独立的 <code>/diff</code> 对比页</h3>"
        "<p>贴两份 JSON 就能实时对比，报错保留旧图、超限页内给提示、单输入旧页零改动</p>"
        "</div>"
        "</div></div>"
    ),
    steps=["本章位置", "5.1–5.2 已就位", "5.3 要搞定三件事"],
)


# ---------- 任务边界 ----------
scene(
    id="p22",
    segment="任务边界",
    label="30 秒定死双输入范围：改什么、绝不碰什么",
    title="30 秒定死双输入范围：改什么、绝不碰什么？",
    lead="先用目录树把允许动的新页面和绝不能碰的旧编辑器隔开，再写明「这次先不做什么」",
    html=(
        diff_arch(active="input", done=("model", "graph"), reveal=0)
        + '<div class="ch5-2col" style="display:grid;grid-template-columns:1.06fr 0.94fr;gap:14px;align-items:stretch">'
        '<div data-reveal="1">'
        '<ul class="p-tree" style="padding:8px 14px;font-size:15.5px;line-height:1.38">'
        '<li class="is-open"><span class="p-path">apps/www/src</span><span class="p-note">绿改红禁 · 划清界线</span>'
        '<ul style="padding-left:20px;margin-left:8px">'
        '<li class="is-allow"><span class="p-path">pages/diff.tsx · features/diff/ · useDiff.ts</span><span class="p-note">✓ 只动这套新页面与内存态</span></li>'
        '<li class="is-block"><span class="p-path">pages/editor.tsx · useFile.ts · useJson.ts</span><span class="p-note">✗ 单输入旧页绝对别碰</span></li>'
        '<li class="is-block"><span class="p-path">NotSupported.tsx（带外部升级链接）</span><span class="p-note">✗ 禁直接复用 · 须自建无外链提示框</span></li>'
        "</ul></li></ul></div>"
        '<div class="p-set" data-role="gate" data-reveal="2" style="padding:9px 14px">'
        '<h3 style="font-size:19px;margin:0 0 6px">本节只做 3 件事 · 写死不做清单</h3>'
        '<div class="p-items" style="gap:5px">'
        '<div class="p-item" style="font-size:15.5px;padding:4px 10px"><b>两态分开：</b>后续改错留着旧图并报侧错（<code>c14/15</code>），首次改错给空态（<code>c16</code>）</div>'
        '<div class="p-item is-wrong" style="font-size:15.5px;padding:4px 10px">✕ 不做 <code>REQ-033</code> 本地保存 · 不做 <code>REQ-034</code> 节点点击详情</div>'
        '<div class="p-item is-wrong" style="font-size:15.5px;padding:4px 10px">✕ 不抢做 5.4 摘要筛选 · 不加第 6 章 <code>CR-01</code> 文案</div>'
        "</div></div></div>"
    ),
    popovers=[
        pop("Non-goals / 不做清单", "为什么一定要写这一条？", "AI 常会把「顺手帮你想到的功能」一并写了。提前写明这次哪些先不做，比写十句「请保持克制」管用得多"),
    ],
    steps=["双输入在整章里的位置", "目录树分清绿改与红禁文件", "写出 3 条边界与不做清单"],
)


# ---------- 对照实验 ----------
scene(
    id="p23",
    segment="对照实验",
    label="放手让 AI「加个 Diff 页面」，会抽到什么卡",
    title="放手让 AI「加个 Diff 页面」，会抽到什么卡？",
    lead="开一个临时分支 exp/vibe-diff-control，拿只写愿望的松散指令跑一次，和守边界做法正面比一比",
    html=(
        '<div class="p-pair" style="align-items:stretch">'
        '<div class="p-box" data-role="gate" data-reveal="0" style="padding:12px 16px;display:flex;flex-direction:column;justify-content:space-between;gap:8px">'
        '<div><div class="p-head" style="margin-bottom:6px"><h3 style="font-size:21px">对照组 A · 放手抽卡</h3><span class="p-tag" data-role="gate">临时分支</span></div>'
        '<div class="ch5-quote-bubble" data-role="gate" style="font-size:16.5px;padding:9px 13px">'
        '<q>“帮我在 JSON Crack 网页版加个 JSON Diff 功能，支持输两份 JSON 看增删改，<em>报错时别崩</em>，顺便检查下”</q>'
        "</div></div>"
        '<div class="ch5-miss-chips">'
        '<span class="p-chip" data-role="gate" style="font-size:14.5px">✗ 没指定放哪文件</span>'
        '<span class="p-chip" data-role="gate" style="font-size:14.5px">✗ 没说哪些文件别碰</span>'
        '<span class="p-chip" data-role="gate" style="font-size:14.5px">✗ 没写不做清单</span>'
        '<span class="p-chip" data-role="gate" style="font-size:14.5px">✗ 没给报错反例</span>'
        "</div></div>"
        '<div class="p-join" data-reveal="1"><b>VS</b><span>同仓库<br>同模型</span></div>'
        '<div class="p-box" data-role="ok" data-reveal="1" style="padding:12px 16px;display:flex;flex-direction:column;justify-content:space-between;gap:8px">'
        '<div><div class="p-head" style="margin-bottom:6px"><h3 style="font-size:21px">实验组 B · 按边界指令</h3><span class="p-tag" data-role="ok">主功能分支</span></div>'
        '<div class="p-code ch5-code" style="font-size:15px"><pre style="padding:7px 10px">先读 TASKS §3 / PLAN §3 与共享包\n锁死 6 个禁区文件 + 禁止直接用 NotSupported\n附上 c14 留旧图、c16 首次空态两个边界样本</pre></div></div>'
        '<div class="ch5-miss-chips">'
        '<span class="p-chip" data-role="ok" style="font-size:14.5px">✓ 起点明确</span>'
        '<span class="p-chip" data-role="ok" style="font-size:14.5px">✓ 禁区锁死</span>'
        '<span class="p-chip" data-role="ok" style="font-size:14.5px">✓ 不乱加功能</span>'
        '<span class="p-chip" data-role="ok" style="font-size:14.5px">✓ 异常有据可查</span>'
        "</div></div></div>"
        '<div class="p-bar" data-reveal="2" style="padding:8px 18px;font-size:19.5px">只盯四个关键点：<b>单输入别碰 · 超限不跳外链 · 报错留旧图 · 不多加多余功能</b></div>'
    ),
    steps=["对照组 A：只说愿望不给边界", "实验组 B：带范围与反例的标准做法", "盯紧四项核心对照检查点"],
    repro=repro(
        [
            ("从 5.2 检查点开一条临时分支，专门跑松散 Prompt 实验", "git checkout -b exp/vibe-diff-control"),
            ("跑完立刻看改动统计，检查有没有动禁区或引入多余代码", "git diff --stat && git status --short --untracked-files=all"),
            ("记录结果后切回主功能分支并删除临时分支", "git checkout - && git branch -D exp/vibe-diff-control"),
        ],
        note="实验只放在临时分支跑，绝不弄乱第 5 章主功能分支",
        label="复现：临时分支抽卡对照实验",
    ),
)


# ---------- p23a evidence-scene: Karpathy Vibe Coding ----------
scene(
    id="p23a",
    segment="对照实验",
    layout="evidence-scene",
    label="为什么只靠「跟着感觉聊」会在真项目里失控",
    title="「忘掉代码」只适合小玩具",
    lead="在从零写小 Demo 时可以不管实现细节，但放进已有大型仓库叠功能，不管边界和 diff 马上会改坏现有链路",
    html=(
        '<div class="p-shot" style="--shot-h:330px" data-reveal="0">'
        '  <div class="p-page">'
        '    <div class="p-page-bar"><i></i><i></i><i></i>x.com · Andrej Karpathy · 2025-02-02</div>'
        '    <img src="external/x-karpathy-vibe-coding.png" alt="Andrej Karpathy 在 X 上提出 Vibe Coding 的原帖截图">'
        '  </div>'
        '  <p class="p-shot-note">原帖说的是「顺着感觉写、忘了代码存在」；搬进已有十几个模块的项目后，没划禁区就会顺手改坏旁边页面</p>'
        '</div>'
    ),
    refs=[
        ref(
            "Andrej Karpathy 提出 Vibe Coding 的原帖",
            "https://x.com/karpathy/status/1886192184808149383",
            "一手原帖",
        )
    ],
    steps=["看 Karpathy 原帖，认清不划边界「放手写」的适用边界"],
)


scene(
    id="p24",
    segment="对照实验",
    label="对比尺度：放手写 vs 守边界，差别出在哪",
    title="对比尺度：放手写 vs 守边界，差别出在哪？",
    lead="先定下这四项对比标尺；临时分支现场实跑的 git diff 行数与截图，正式录制后再原样填实",
    html=(
        '<div class="ch5-ab-wrap ch5-keep-lit">'
        '<div class="ch5-ab-head">'
        '<span data-role="gate" data-reveal="0">对照组 A · 放手抽卡常见风险</span>'
        '<span class="is-center" data-role="ctx" data-reveal="0">检查项目</span>'
        '<span data-role="ok" data-reveal="1">实验组 B · 守边界硬要求</span>'
        "</div>"
        '<div class="ch5-ab-row">'
        '<div class="ch5-ab-cell" data-role="gate" data-reveal="0">容易顺手改 <code>editor.tsx</code> / <code>useJson</code>，甚至新装 diff 库</div>'
        '<div class="ch5-ab-dim" data-reveal="0">① 改了哪些文件</div>'
        '<div class="ch5-ab-cell" data-role="ok" data-reveal="1">只加 <code>/diff</code> 与 <code>useDiff</code>，单输入 6 个老文件零改动</div></div>'
        '<div class="ch5-ab-row">'
        '<div class="ch5-ab-cell" data-role="gate" data-reveal="0">直接拿现有 <code>NotSupported.tsx</code> 顶替，把付费升级外链带进页内</div>'
        '<div class="ch5-ab-dim" data-reveal="0">② 超限提示</div>'
        '<div class="ch5-ab-cell" data-role="ok" data-reveal="1">自建无外链提示框，外部传入节点上限 <code>SUPPORTED_LIMIT</code></div></div>'
        '<div class="ch5-ab-row">'
        '<div class="ch5-ab-cell" data-role="gate" data-reveal="1">一贴错 JSON 就把旧图清空，或首次贴错还乱塞假示例</div>'
        '<div class="ch5-ab-dim" data-reveal="1">③ 写错时画面</div>'
        '<div class="ch5-ab-cell" data-role="ok" data-reveal="1">两态分明：<code>c14/15</code> 留旧图、<code>c16</code> 首次贴错给空状态</div></div>'
        '<div class="ch5-ab-row">'
        '<div class="ch5-ab-cell" data-role="gate" data-reveal="1">实跑 diff：<span class="ch5-pending-tag">待录制实跑后填入</span></div>'
        '<div class="ch5-ab-dim" data-reveal="1">④ 实际改动面</div>'
        '<div class="ch5-ab-cell" data-role="ok" data-reveal="1">实际 diff：<span class="ch5-pending-tag">待录制实跑后填入</span></div></div>'
        "</div>"
        '<div class="p-bar is-light" data-reveal="2" style="padding:7px 16px;font-size:18px">第四行实跑 <code>git diff --stat</code> 与对照截屏，录制现场跑完临时分支后再原样填入，绝不提前编造</div>'
    ),
    steps=["先看前两项：改动文件与超限外链", "再看第三项写错时旧图策略与待填真实 diff 位", "准备看真正能防抽卡的三道护栏"],
)


scene(
    id="p25",
    segment="对照实验",
    label="不想靠运气抽卡，真正管用的三道护栏",
    title="不想靠运气抽卡，真正管用的是哪三句话？",
    lead="光靠加长客套话没用；真正能卡死模型不飘的，是规则、不做清单和具体反例这三道防线",
    html=(
        '<div class="ch5-gate-flow ch5-keep-lit">'
        '<div class="ch5-gate-end is-dashed" data-reveal="0">'
        '<h3>随意发散</h3><p>顺手改老代码<br>多余加需求</p></div>'
        f'<div class="ch5-gate-arr" data-reveal="0">{flow_arrow_svg("p25-1", "#D9481C", "0.08s", width=28)}</div>'
        '<div class="ch5-gate-node ch5-stamp-drop" data-role="us" data-reveal="0" style="--delay:0.06s">'
        '<div><span class="p-num">01</span><h3>说清规则与禁区</h3>'
        '<p>讲明「禁碰单输入文件」和状态分离，具体函数拆分留给 AI 自己定</p></div>'
        '<div class="ch5-gate-stop" data-role="us">挡住：接口写歪</div></div>'
        '<div class="ch5-gate-node ch5-stamp-drop" data-role="gate" data-reveal="1" style="--delay:0.16s">'
        '<div><span class="p-num">02</span><h3>列明不做清单</h3>'
        '<p>明确写出「先不做缓存、先不做详情」，直接按住模型乱加戏的冲动</p></div>'
        '<div class="ch5-gate-stop" data-role="gate">挡住：多余加功能</div></div>'
        '<div class="ch5-gate-node ch5-stamp-drop" data-role="tool" data-reveal="2" style="--delay:0.26s">'
        '<div><span class="p-num">03</span><h3>附上边界反例</h3>'
        '<p>点出 <code>c14</code> 留旧图和 <code>c16</code> 空状态，比十句「请小心处理」管用十倍</p></div>'
        '<div class="ch5-gate-stop" data-role="tool">挡住：异常瞎猜</div></div>'
        f'<div class="ch5-gate-arr" data-reveal="2">{flow_arrow_svg("p25-2", "#15803D", "0.24s", width=28)}</div>'
        '<div class="ch5-gate-end" data-role="ok" data-reveal="2">'
        '<h3>改动干净</h3><p>不碰老页面<br>异常全兜住</p></div></div>'
        '<div class="p-bar" data-reveal="2" style="padding:8px 18px;font-size:20px">防抽卡核心不是多写字，而是：<b>规则 + 不做清单 + 具体反例</b>三件套</div>'
    ),
    steps=["01 说清规则与禁区，不绑死细节", "02 写明不做清单拦多余功能", "03 贴两个边界反例稳稳收住"],
)


# ---------- 救场与落地 ----------
scene(
    id="p26",
    segment="救场与落地",
    label="发出 TASK-03：怎样边看 diff 边盯防它跑偏",
    title="实操演练 1：发完 TASK-03，怎样边看边防它跑偏？",
    lead="录制时切回 5.2 干净检查点发出带不做清单的 TASK-03 指令，实跑后把真实过程和命令输出填入本页",
    html=(
        '<div class="ch5-step-flow" data-reveal="0">'
        '<div class="ch5-step-box" style="--c:#2F6FED" data-reveal="0">'
        '<div class="ch5-step-badge"><i>1</i>检查干净起点</div>'
        '<p>回到 5.2 检查点，核对 <code class="p-mono">git status --short</code> 为空</p>'
        '</div>'
        f'<div class="ch5-step-arr" data-reveal="0">{flow_arrow_svg("p26-a", "#2F6FED", "0.08s")}</div>'
        '<div class="ch5-step-box" style="--c:#D9481C" data-reveal="0">'
        '<div class="ch5-step-badge"><i>2</i>发带护栏请求</div>'
        '<p>写清只改 <code class="p-mono">/diff</code>，禁碰单输入 6 文件与 <code class="p-mono">NotSupported</code></p>'
        '</div>'
        f'<div class="ch5-step-arr" data-reveal="1">{flow_arrow_svg("p26-b", "#15803D", "0.14s")}</div>'
        '<div class="ch5-step-box" style="--c:#15803D" data-reveal="1">'
        '<div class="ch5-step-badge"><i>3</i>边做边看 diff</div>'
        '<p><span class="ch5-pending-tag">待录制实跑后填入</span><br>盯着是否先读规格，有无多改文件</p>'
        '</div>'
        '</div>'
        '<div class="p-bar is-light" data-reveal="1" style="padding:8px 16px;font-size:18px">'
        '<span class="ch5-pending-tag">待录制实跑后填入</span>　此处后续补上实跑 Prompt 截图、执行过程及有没有中途踩线纠偏'
        '</div>'
    ),
    repro=repro(
        [
            ("确认停在 5.2 检查点", "git status --short --untracked-files=all"),
            ("Codex 跑完后立刻核查改了哪些文件", "git diff --stat"),
        ],
        note="实际发出的 Prompt 文本与实跑记录待录屏后补入",
        label="复现：5.3 TASK-03 实操核对命令",
    ),
    steps=["带看 1-2-3 实操骨架：起点、发指令、看 diff", "标明实跑输出待录制完成后补填"],
)


scene(
    id="p27",
    segment="救场与落地",
    label="核对 /diff 落地：报错留旧图、首次空态与禁区检查",
    title="实操演练 2：/diff 上线后的三项真实核查",
    lead="录制现场在 dev:www 验证 c14–c18、检查单输入文件与 build；真实结果录完再写进来",
    html=(
        '<div class="ch5-verify-grid is-3col">'
        '<div class="ch5-verify-col" style="--c:#243042" data-reveal="0">'
        '<div class="ch5-verify-badge"><i>1</i>禁区零改动核对</div>'
        '<p><span class="ch5-pending-tag">待录制实跑后填入</span></p>'
        '<p>用 <code class="p-mono">git diff --stat</code> 验证旧编辑器、useFile、useJson 零改动</p>'
        '</div>'
        '<div class="ch5-verify-col" style="--c:#2F6FED" data-reveal="0">'
        '<div class="ch5-verify-badge"><i>2</i>AC-14~18 与 AC-20 走查</div>'
        '<p><span class="ch5-pending-tag">待录制实跑后填入</span></p>'
        '<p>核实报错保留旧图、首次空态、页内超限提示不跳外链</p>'
        '</div>'
        '<div class="ch5-verify-col" style="--c:#176B53" data-reveal="0">'
        '<div class="ch5-verify-badge"><i>3</i>www 端检查与构建</div>'
        '<p><span class="ch5-pending-tag">待录制实跑后填入</span></p>'
        '<p>记录 <code class="p-mono">pnpm --filter www lint / build</code> 实测输出</p>'
        '</div>'
        '</div>'
        '<div class="p-bar is-light" data-reveal="1" style="padding:8px 16px;font-size:18px">'
        '<span class="ch5-pending-tag">待录制实跑后填入</span>　录屏实测跑通后再回填三格实况，保证每条输出都有真实运行依据'
        '</div>'
    ),
    steps=["展示禁区检查、浏览器行为与 www 构建三栏验收位", "说明实跑结果将在录制后回填，继续看写歪后的救场信号"],
)


scene(
    id="p28",
    segment="救场与落地",
    label="写到一半跑偏或绕弯，怎么第一时间识破",
    title="写到一半跑偏或绕弯，怎么第一时间识破？",
    lead="失控很少等到最后才爆；只要盯紧中途两件事——diff 里出现禁区文件、思考输出里出现绕弯补丁",
    html=(
        '<div class="ch5-2col" style="display:grid;grid-template-columns:1.05fr 0.95fr;gap:16px;align-items:stretch">'
        '<div style="display:flex;flex-direction:column;gap:8px;min-width:0" data-reveal="0">'
        '<div class="p-code ch5-code" style="font-size:15px">'
        '<div class="p-code-head"><span>信号一 · git diff --stat 抓现行</span><span style="color:#A8350F">跑出范围外</span></div>'
        "<pre style='padding:7px 12px'>"
        + code_lines(
            ("", escape("  apps/www/src/pages/diff.tsx       | +68")),
            ("", escape("  apps/www/src/features/diff/useDiff| +42")),
            ("del", escape("! apps/www/src/pages/editor.tsx     | +19  ← 动了禁区")),
            ("del", escape("! apps/www/package.json             | +3   ← 擅自加包")),
        )
        + "</pre></div>"
        '<div class="p-box is-soft" data-role="gate" style="padding:8px 13px">'
        '<p style="font-size:16.5px;line-height:1.35"><b>当场做法：</b>看到名单以外的文件或新增依赖，立刻按停</p></div></div>'
        '<div style="display:flex;flex-direction:column;gap:8px;min-width:0" data-reveal="1">'
        '<div class="p-box" data-role="agent" style="padding:11px 15px;flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:8px">'
        '<div class="p-head" style="margin-bottom:0"><h3 style="font-size:21px">信号二 · X-Y problem</h3><span class="p-tag" data-role="agent">治标埋雷</span></div>'
        '<div class="ch5-quote-bubble" data-role="agent" style="font-size:16px;padding:9px 13px">'
        '<q>“因为状态没对齐，<em>为了绕过这个问题</em>，我去共享包 DiffGraph 里加了一层延迟定时器做兼容”</q>'
        "</div>"
        '<p style="font-size:16.5px;line-height:1.36;color:#2A2380"><b>当场抓手：</b>听到「为了绕过…再多加一层兼容」，说明在凑假补丁，不是在修 <code>useDiff</code> 真正问题</p>'
        "</div></div></div>"
        '<div class="p-bar" data-reveal="2" style="padding:8px 18px;font-size:19.5px">见到越界文件或「绕弯凑补丁」话术<b>马上打断</b>，绝不等它改乱十几份文件再回头收拾</div>'
    ),
    popovers=[
        pop("什么是 X-Y problem？", "最隐蔽的翻车套路", "本来你只想修状态更新问题 X，AI 第一遍用错了路子，为了圆那个错路子又发明了一层补丁 Y。接着你陪它绕去修 Y，最后越修越离谱"),
    ],
    steps=["信号一：git diff --stat 里直接抓出越界行", "信号二：思考输出里抓 X-Y problem 绕弯补丁", "见到苗头当场叫停"],
)


scene(
    id="p29",
    segment="救场与落地",
    label="真的翻车了怎么救？打补丁 vs 退回重来",
    title="真的翻车了怎么救？直接看「硬补丁」和「回检查点重跑」的区别",
    lead="别心疼那几轮报错代码：连续修两遍还越改越乱时，退回干净检查点 + 新开对话反而最快收工",
    html=(
        '<div class="ch5-gif-frame" data-reveal="0">'
        '  <img src="external/demo-patch-vs-reset.gif" alt="在错代码上连续打补丁越修越乱 vs git restore 回 5.2 检查点加边界一次通过的动态对比">'
        '  <div class="ch5-gif-cap">'
        '    <span>左 A 路：在错代码上硬补 2 轮，修好 A 又弄坏 B</span>'
        '    <span>右 B 路：git restore 回检查点 + 新会话补 2 条边界一次过</span>'
        '  </div>'
        '</div>'
        '<div class="ch5-2col" style="display:grid;grid-template-columns:1fr 1fr;gap:12px" data-reveal="1">'
        '<div class="p-box is-soft" data-role="tool" style="padding:9px 14px">'
        '<div class="p-head" style="margin-bottom:3px"><h3 style="font-size:18.5px">什么时候能原地修？</h3><span class="p-tag" data-role="ok">限 1–2 轮</span></div>'
        '<p style="font-size:15.5px;line-height:1.38">改的文件全对、禁区零改动，只漏了 1 条小边界或提示文案，给精确报错直接改</p>'
        '</div>'
        '<div class="p-box" data-role="gate" style="padding:9px 14px">'
        '<div class="p-head" style="margin-bottom:3px"><h3 style="font-size:18.5px">什么时候必须重来？</h3><span class="p-tag" data-role="gate">别再打第 3 个补丁</span></div>'
        '<p style="font-size:15.5px;line-height:1.38">碰了禁区、状态搅乱、连修两轮修 A 坏 B——用 <code class="p-mono">git restore</code> 回检查点，带着新学到的 2 句边界开新会话重跑</p>'
        '</div></div>'
    ),
    steps=["对照动图看打补丁为什么容易修 A 坏 B", "分清「限 1–2 轮原地修」和「直接回检查点重开」的界线"],
)


# ---------- p29a evidence-scene: Anthropic 连改两次直接 /clear ----------
scene(
    id="p29a",
    segment="救场与落地",
    layout="evidence-scene",
    label="官方一手背书：连改两次不对，别再补第三次",
    title="连改两次不对，别赌第三次",
    lead="连工具官方都反复强调：对话里塞着前两回的报错尝试时，模型每次都会继续顺着错思路接，不如 /rewind 退回并 /clear 重开",
    html=(
        '<div class="p-shot" style="--shot-h:200px" data-reveal="0">'
        '  <div class="p-page">'
        '    <div class="p-page-bar"><i></i><i></i><i></i>code.claude.com · Anthropic · 官方最佳实践</div>'
        '    <img src="external/anthropic-correct-twice-clear.png" alt="Anthropic Claude Code 官方文档建议连改两次没对就执行 /rewind 与 /clear 的原文截图">'
        '  </div>'
        '  <p class="p-shot-note">记住：先用 Git 或 /rewind 把代码退回干净点，再用 /clear 换一条干净对话，把踩过的坑写成边界重发一遍</p>'
        '</div>'
    ),
    refs=[
        ref(
            "Anthropic Claude Code 最佳实践：何时 /rewind 与 /clear",
            "https://code.claude.com/docs/en/best-practices",
            "官方文档",
        )
    ],
    steps=["对照官方原话：连改两次不对直接清掉重开，不赌第三次"],
)


# ---------- 自检与交接 ----------
scene(
    id="p30",
    segment="自检与交接",
    label="带着什么进入 5.4",
    title="带着什么进入 5.4？",
    lead="双输入 /diff 和报错保留边界已经搭稳，同时带走防抽卡三句话与翻车退回检查点的止损线",
    html=(
        '<div class="ch5-p20-top">'
        '<div class="ch5-p20-pin" data-reveal="0">'
        '<div class="ch5-takeaway-card"><span class="ch5-takeaway-pin">5.3 核心心法</span>'
        '<p>不做清单拦加戏<br>连歪两次回检查点</p></div></div>'
        '<div class="ch5-p20-exits" data-reveal="1"><h3>本节留下</h3>'
        '<ul class="p-exits">'
        '<li class="is-pass"><span>独立 <code>/diff</code> 对比页规划与交互底稿：错保留旧图、超限不跳外链</span></li>'
        '<li class="is-pass"><span>防抽卡三道护栏：说清规则、写不做清单、贴具体反例</span></li>'
        '<li class="is-pass"><span>看 <code>diff</code> 越界 + X-Y 绕弯抓包，以及连错两轮退回重来铁律</span></li>'
        "</ul></div></div>"
        '<div class="ch5-route-box" data-reveal="2">'
        '<div class="ch5-route-label"><span class="p-tag" data-role="us">下一站 5.4</span>'
        '<span>补完摘要、只看变化与符号，正面搞定「一次改了十几个文件怎么才敢合进主线」</span></div>'
        '<div class="p-bar is-light" style="padding:8px 16px;font-size:18.5px">核心预告：<b>四层漏斗快速审 diff · 抓出 <code>/review</code> 假意见三要素 · 哪些该写死脚本、哪些省掉</b></div>'
        "</div>"
    ),
    steps=["本节核心心法", "本节留下的东西", "带着问题进入 5.4 分层 Review"],
)

lesson.write()
