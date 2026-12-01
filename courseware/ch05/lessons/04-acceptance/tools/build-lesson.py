#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""5.4 改了一大堆怎么敢用？分层 Review 与整体验收：页面源，生成 lesson.js。"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "tools"))
from lessonkit import (  # noqa: E402
    Lesson,
    cover_handoff,
    diff_arch,
    pending,
)

lesson = Lesson(
    __file__,
    "5.4",
    "改了一大堆怎么敢用？分层 Review 与整体验收",
    summary="补齐摘要、「只看变化」与状态符号并完成全量验收；重点掌握多文件大改动的四层漏斗 Review、抓出 /review 幻觉的方法，以及按风险拿捏验证尺度",
    prep=[
        "确认教学分支处于 5.3 检查点，TASK-01~TASK-03 已完成且共享包已最新 build",
        "启动 pnpm dev:www（开发环境上限 2000），准备浏览器 360px 屏幕尺寸、Network 面板与灰度检查",
        "编辑器打开 ACCEPTANCE.md（AC-01~AC-23）、TASKS.md（TASK-04）与全部 20 组素材（含 c23-single-input）",
        "确认终端网络/代理可访问 Google Fonts，避免运行 pnpm --filter www build 时 next/font 拉取字体报错",
    ],
)
scene = lesson.scene


def _spot_arrow(idx, delay="0.12s"):
    return (
        '<svg viewBox="0 0 112 16" aria-hidden="true">'
        "<defs>"
        f'<marker id="ch5-sarr-{idx}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">'
        '<path d="M 1 1 L 9 5 L 1 9 z" fill="#D9481C"/></marker>'
        "</defs>"
        f'<path class="ch5-draw-unit" pathLength="1" style="--delay:{delay}" d="M 4 8 L 102 8" fill="none" stroke="#D9481C" stroke-width="2.6" stroke-linecap="round" marker-end="url(#ch5-sarr-{idx})"/>'
        "</svg>"
    )


def _matrix_row(reveal, cls, name, m1, m2, m3, why):
    rv = f' data-reveal="{reveal}"'
    c = f" {cls}" if cls else ""
    return (
        f'<span class="{c.strip()}"{rv}>{name}</span>'
        f'<span class="p-c{c}" data-mk="{m1}"{rv}></span>'
        f'<span class="p-c{c}" data-mk="{m2}"{rv}></span>'
        f'<span class="p-c{c}" data-mk="{m3}"{rv}></span>'
        f'<span class="{c.strip()}"{rv}>{why}</span>'
    )


# ---------- 开篇 ----------
scene(
    id="p31",
    segment="开篇",
    label="改了一大堆怎么敢用？分层 Review 与整体验收",
    title="改了一大堆，怎么才敢合入？",
    lead="5.4 一边补齐摘要筛选和状态符号，一边解决多文件大改动怎么审、怎么抓 AI Review 幻觉、验证做多重",
    html=cover_handoff(
        4,
        "5.1–5.3 已就位",
        "模型、合并图与 /diff 双输入已通",
        "界面尚缺差异摘要、「只看变化」与符号定稿；四切片累计已跨共享包与网页端十几个文件",
        "5.4 要拿下三件事",
        [
            "功能收尾：补齐摘要、筛选、非纯颜色符号（<code>AC-21</code>）与三端回归",
            "大改动 Review：<b>四层漏斗审法</b>，外加抓出 <code>/review</code> 幻觉三要素",
            "验证尺度：区分<b>高风险硬保护</b>与<b>过度验证</b>，冲突按层级回溯",
        ],
    ),
    steps=["本章位置", "5.1–5.3 已就位", "5.4 要拿下三件事"],
)


# ---------- 收尾锚点 ----------
scene(
    id="p32",
    segment="收尾锚点",
    label="收尾只补三块拼图，为什么现在不敢直接合",
    title="收尾只补三块拼图，为什么现在不敢直接合？",
    lead="最后一片 TASK-04 只补三处可见细节，但四切片攒下的跨包改动量已经让「逐行通读」彻底失灵",
    html=(
        diff_arch(active="ui", done=("model", "graph", "input"), reveal=0)
        + '<div class="ch5-2col" style="display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:stretch">'
        '<div class="p-set" data-role="ctx" data-reveal="1" style="padding:9px 14px">'
        '<h3 style="font-size:19px;margin:0 0 6px">TASK-04 只补这三处细节</h3>'
        '<div class="p-items" style="gap:5px">'
        '<div class="p-item" style="font-size:15.5px;padding:4px 10px"><b>差异摘要：</b>只计直接差异（<code>c03</code> 计 3 非 5），不抢跑 <code>REQ-036</code></div>'
        '<div class="p-item" style="font-size:15.5px;padding:4px 10px"><b>只看变化：</b>保留必要祖先与 <code>removed</code>，切换不改计数</div>'
        '<div class="p-item" style="font-size:15.5px;padding:4px 10px"><b>符号定稿：</b>去色可辨四状态（<code>AC-21</code>），不写 <code>CR-01</code></div>'
        "</div></div>"
        '<div class="p-box" data-role="gate" data-reveal="2" style="padding:10px 16px;display:flex;flex-direction:column;justify-content:space-between;gap:6px">'
        '<div><div class="p-head" style="margin-bottom:4px"><h3 style="font-size:20px">合入前的真实冲突</h3><span class="p-tag" data-role="gate">不敢签收</span></div>'
        '<p class="p-big" style="font-size:23px;color:#A8350F">4 个切片 · 跨两包 · 十几个文件</p></div>'
        '<div class="ch5-miss-chips">'
        '<span class="p-chip" data-role="gate" style="font-size:14.5px">✗ 从头读到尾看麻</span>'
        '<span class="p-chip" data-role="gate" style="font-size:14.5px">✗ 拆碎 commit 割裂</span>'
        '<span class="p-chip" data-role="gate" style="font-size:14.5px">✗ 盲信 AI 总结没底</span>'
        "</div></div></div>"
    ),
    steps=["四切片架构合拢位置", "TASK-04 只补三处可见细节", "面对十几个文件的合入焦虑"],
)


# ---------- 大改动 Review ----------
scene(
    id="p33",
    segment="大改动 Review",
    label="改了十几个文件跟读不动，大改动怎么 Review",
    title="改了十几个文件跟读不动，大改动怎么 Review？",
    lead="别在十几份文件上平均用力：用四层渐窄漏斗逐级过滤，把人的精力全部留给那 20% 核心状态与契约",
    html=(
        '<div class="ch5-funnel ch5-keep-lit">'
        '<div class="ch5-funnel-row" data-reveal="0">'
        '<div class="ch5-funnel-well"><div class="ch5-funnel-tier" data-role="us" style="--w:100%">'
        '<strong>L1 · 30 秒审形状</strong><span>扫 <code>git diff --stat</code> · 落点与依赖</span></div></div>'
        '<div class="ch5-branch-arr">→</div>'
        '<div class="ch5-funnel-out" data-role="us"><b>形状错直接打回</b>，一行代码不读</div></div>'
        '<div class="ch5-funnel-row" data-reveal="0">'
        '<div class="ch5-funnel-well"><div class="ch5-funnel-tier" data-role="tool" style="--w:84%">'
        '<strong>L2 · 跑工具筛错</strong><span>脚本 + 三端 <code>lint/build</code> + 走查</span></div></div>'
        '<div class="ch5-branch-arr">→</div>'
        '<div class="ch5-funnel-out" data-role="tool">确定性检查先筛掉 <b>80% 表面错</b></div></div>'
        '<div class="ch5-funnel-row" data-reveal="1">'
        '<div class="ch5-funnel-well"><div class="ch5-funnel-tier" data-role="gate" style="--w:68%">'
        '<strong>L3 · 精读 20% 核心</strong><span>只逐行看状态流、契约与上限</span></div></div>'
        '<div class="ch5-branch-arr">→</div>'
        '<div class="ch5-funnel-out" data-role="gate">样式 JSX <b>浏览器看</b>，不死磕代码</div></div>'
        '<div class="ch5-funnel-row" data-reveal="1">'
        '<div class="ch5-funnel-well"><div class="ch5-funnel-tier" data-role="agent" style="--w:54%">'
        '<strong>L4 · 反问 AI 自证</strong><span>追问假设与最怕回归点</span></div></div>'
        '<div class="ch5-branch-arr">→</div>'
        '<div class="ch5-funnel-out" data-role="agent">顺着声明<b>定向抽查源码</b></div></div>'
        "</div>"
        '<div class="p-bar" data-reveal="2" style="padding:8px 18px;font-size:19.5px">提交粒度按<b>「可独立验证、可独立回退的完整切片」</b>（5.1–5.4），不为形式硬拆碎 commit</div>'
    ),
    steps=["L1 审形状与 L2 工具先筛 80% 错", "L3 精读 20% 高风险与 L4 反问自证", "按可验证完整切片组织提交"],
)

scene(
    id="p34",
    segment="大改动 Review",
    label="用 /review 让 AI 帮审代码，怎么抓出它的幻觉",
    title="用 /review 让 AI 帮审代码，怎么抓出它的幻觉？",
    lead="把 /review 吐出来的常见假意见摆在桌面上逐行拆穿：AI 只是第一道筛子，人靠三要素拍板",
    html=(
        '<div class="ch5-spot-wrap ch5-keep-lit">'
        '<div class="ch5-spot-row" data-reveal="0">'
        '<div class="ch5-quote-bubble" data-role="agent" style="font-size:16px;padding:8px 13px">'
        '<q>“这里 <code>node.path</code> <em>没有判空</em>，运行时可能抛 TypeError”</q></div>'
        '<div class="ch5-spot-mid"><span class="p-chip" data-role="gate" style="font-size:14.5px">✗ 误报幻觉</span>'
        + _spot_arrow(1, "0.10s")
        + '</div><div class="ch5-spot-truth"><b>真相：</b>只看局部 diff 片段，没看上游类型收窄，虚空挑刺</div></div>'
        '<div class="ch5-spot-row" data-reveal="0">'
        '<div class="ch5-quote-bubble" data-role="agent" style="font-size:16px;padding:8px 13px">'
        '<q>“建议把变量 <code>cnt</code> <em>重命名为 count</em> 以提升可读性”</q></div>'
        '<div class="ch5-spot-mid"><span class="p-chip" data-role="gate" style="font-size:14.5px">✗ 漏报盲区</span>'
        + _spot_arrow(2, "0.28s")
        + '</div><div class="ch5-spot-truth"><b>真相：</b>紧盯命名微瑕，却漏掉 <code>c18</code> 少算 <code>removed</code> 节点上限</div></div>'
        '<div class="ch5-spot-row" data-reveal="1">'
        '<div class="ch5-quote-bubble" data-role="agent" style="font-size:16px;padding:8px 13px">'
        '<q>“整体结构很清晰，<em>微调两处注释</em>后即可合入”</q></div>'
        '<div class="ch5-spot-mid"><span class="p-chip" data-role="gate" style="font-size:14.5px">✗ 迎合敷衍</span>'
        + _spot_arrow(3, "0.46s")
        + '</div><div class="ch5-spot-truth"><b>真相：</b>顺着乐观问法直接放行，放过跨状态重置漏洞</div></div>'
        "</div>"
        '<div class="p-bar" data-reveal="2" style="padding:8px 18px;font-size:19px">防幻觉三要素：每条评论必须给出<b>① 文件行号 + ② 触发输入路径 + ③ 与哪条规则冲突</b>，拿不出就存疑核源码</div>'
    ),
    steps=["拆穿误报幻觉与漏报盲区", "拆穿迎合式敷衍放行", "用三要素反查幻觉，人做最终裁决"],
)


# ---------- 验证尺度 ----------
scene(
    id="p35",
    segment="验证尺度",
    label="是不是每个小改动都要写 23 条验收？防过度验证",
    title="是不是每个小改动都要写 23 条验收？防过度验证",
    lead="用情境×尺度矩阵把保护力气花在刀刃上：哪些必须硬锁死，哪些靠肉眼 5 秒确认更划算",
    html=(
        '<div class="p-matrix ch5-matrix ch5-keep-lit" style="--n:3">'
        '<div class="is-head"><span>改动对象</span><span class="p-c">硬断言</span><span class="p-c">肉眼看</span><span class="p-c">不锁死</span><span>判断依据</span></div>'
        "<div>"
        + _matrix_row(0, "is-key", "<code>/editor</code> 与零外发", "fit", "lack", "lack", "不可逆破坏与隐私底线")
        + "</div><div>"
        + _matrix_row(0, "", "<code>src/diff/</code> 与 <code>c18</code> 上限", "fit", "lack", "lack", "纯规则算法，脚本稳快准")
        + "</div><div>"
        + _matrix_row(0, "", "报错留旧图 / 首次空态", "fit", "fit", "lack", "状态机分支，脚本加走查")
        + "</div><div>"
        + _matrix_row(1, "", "按钮间距、圆角与配色", "over", "fit", "lack", "5 秒看浏览器，写断言易误报")
        + "</div><div>"
        + _matrix_row(1, "", "内部函数名与 DOM 层级", "over", "lack", "fit", "一换写法就红，纯属自我捆绑")
        + "</div>"
        '<div class="p-legend" data-reveal="1">'
        '<span><i data-mk="fit"></i> 刚好</span>'
        '<span><i data-mk="over"></i> 过度保护</span>'
        '<span><i data-mk="lack"></i> 不够</span>'
        "<b>按不可逆风险分层</b></div></div>"
        '<div class="p-bar" data-reveal="2" style="padding:8px 18px;font-size:19px">剪枝准绳：<b>行为没变、只换写法它就红，或维护成本高于拦下的 bug，就是过度保护，果断删</b></div>'
    ),
    steps=["前三行高风险必须硬保护", "后两行不要过度保护", "用一条准绳做减法剪枝"],
)


# ---------- 整体验收 ----------
pending(
    scene,
    "p36",
    "整体验收",
    "发出 TASK-04 收尾与整体验收请求？",
    "实操页占位：正式录制时在 5.3 检查点上发出 TASK-04 摘要、筛选、符号定稿与回归请求",
)

pending(
    scene,
    "p37",
    "整体验收",
    "实测核对：四层漏斗 Review、/review 排幻觉与三端构建？",
    "实操页占位：正式录制时演示按四层漏斗审 diff、核验 /review 评论三要素，并展示 AC-01~23 与三端 lint/build 结果",
)

scene(
    id="p38",
    segment="整体验收",
    label="摘要和筛选能用了，就算功能做完了吗",
    title="摘要和筛选能用了，就算功能做完了吗？",
    lead="每一级检查只兜住它踩的那一级台阶：前面三级全绿，也绝不等于最顶层的整体验收过关",
    html=(
        '<div class="ch5-stairs-wrap ch5-keep-lit">'
        '<div class="p-stairs" style="--n:4;--rise:22px">'
        '<div class="p-stair" style="--i:0" data-reveal="0">'
        '<div class="p-box is-soft" data-role="ctx"><h3>5.1 · 纯函数</h3>'
        '<p><code>check-diff</code> 只保 c01–c13 模型逻辑，不保画布与页面</p></div></div>'
        '<div class="p-stair" style="--i:1" data-reveal="0">'
        '<div class="p-box is-soft" data-role="ctx"><h3>5.2 · 映射与上限</h3>'
        '<p>映射脚本只保图数据与 <code>c18</code>，不保网页交互</p></div></div>'
        '<div class="p-stair" style="--i:2" data-reveal="1">'
        '<div class="p-box is-soft" data-role="ctx"><h3>5.3 + 5.4 前半</h3>'
        '<p>nested 上能读摘要、切开关，未覆全量边界</p></div></div>'
        '<div class="p-stair" style="--i:3" data-reveal="1">'
        '<span class="p-here">这里才算收口</span>'
        '<div class="p-box" data-role="gate"><h3>5.4 后半 · 整体验收</h3>'
        '<p><code>AC-01~23</code>、360px 屏幕尺寸、<code>AC-23</code>、三端构建与 Review</p></div></div>'
        '<div class="p-bar p-base" data-reveal="2">四层检查逐级叠加、<b>不能互相替代</b>；全部过关才算交付第 5 章</div>'
        "</div></div>"
    ),
    steps=["前两级离线脚本台阶", "局部界面台阶 vs 顶层收口台阶", "四层检查逐级叠加不可替代"],
)


# ---------- 自检与交接 ----------
scene(
    id="p39",
    segment="自检与交接",
    label="整体验收对不上预期，该回到哪一层处理",
    title="整体验收对不上预期，该回到哪一层处理？",
    lead="发现偏差不靠改期望迁就代码，沿三条分诊路线回到对应文档或代码层精准处置",
    html=(
        '<div class="ch5-branch-grid ch5-keep-lit">'
        '<div class="ch5-branch-root" data-role="us" data-reveal="0">'
        '<h3>走查发现偏差</h3>'
        '<p>先拿已批准 Spec 做标尺，看问题出在哪一层</p></div>'
        '<div class="ch5-branch-fork" data-reveal="1">'
        '<svg viewBox="0 0 46 210" preserveAspectRatio="none" aria-hidden="true">'
        '<path class="ch5-draw-unit" pathLength="1" style="--delay:0.06s" d="M 2 105 L 18 105 L 18 32 L 44 32" fill="none" stroke="#0F8A7A" stroke-width="2.6" stroke-linecap="round"/>'
        '<path class="ch5-draw-unit" pathLength="1" style="--delay:0.18s" d="M 2 105 L 44 105" fill="none" stroke="#9C8B66" stroke-width="2.6" stroke-linecap="round"/>'
        '<path class="ch5-draw-unit" pathLength="1" style="--delay:0.30s" d="M 2 105 L 18 105 L 18 178 L 44 178" fill="none" stroke="#D9481C" stroke-width="2.6" stroke-linecap="round"/>'
        "</svg></div>"
        '<div class="ch5-branch-lanes" style="gap:7px">'
        '<div class="ch5-branch-lane" data-role="tool" data-reveal="0" style="padding:8px 13px">'
        '<div class="ch5-branch-cond"><strong>① 规则清楚 · 写偏</strong><small>例：摘要把祖先算成 5 非 3</small></div>'
        '<div class="ch5-branch-arr">→</div>'
        '<div class="ch5-branch-step">直接修实现或核对操作步骤</div>'
        '<div class="ch5-branch-arr">→</div>'
        '<div class="ch5-branch-out" style="--c:#0F8A7A">绝不改期望</div></div>'
        '<div class="ch5-branch-lane" data-role="ctx" data-reveal="1" style="padding:8px 13px">'
        '<div class="ch5-branch-cond"><strong>② 规则已定 · 漏案</strong><small>例：筛选漏了被删子树用例</small></div>'
        '<div class="ch5-branch-arr">→</div>'
        '<div class="ch5-branch-step">先补 <code>ACCEPTANCE</code> 与 <code>TASKS</code></div>'
        '<div class="ch5-branch-arr">→</div>'
        '<div class="ch5-branch-out" style="--c:#9C8B66">补齐再回归</div></div>'
        '<div class="ch5-branch-lane" data-role="gate" data-reveal="2" style="padding:8px 13px">'
        '<div class="ch5-branch-cond"><strong>③ 产品行为要改</strong><small>例：保留旧图加提示（<code>CR-01</code>）</small></div>'
        '<div class="ch5-branch-arr">→</div>'
        '<div class="ch5-branch-step">同步改 <code>SPEC → AC → TASKS</code></div>'
        '<div class="ch5-branch-arr">→</div>'
        '<div class="ch5-branch-out" style="--c:#D9481C">须由人批准</div></div>'
        "</div></div>"
        '<div class="p-bar" data-reveal="2" style="padding:8px 18px;font-size:19px">守住底线：<b>没有规格缺口就直接验证，绝不生造问题；确需改产品行为必须由人批准</b></div>'
    ),
    steps=["路线 ①：规则清楚只修代码", "路线 ②：漏了案例先补 AC 与 Tasks", "路线 ③：产品行为要改必须人批"],
)

scene(
    id="p40",
    segment="自检与交接",
    label="带着什么进入 5.5",
    title="带着什么进入 5.5？",
    lead="JSON Diff 在第 5 章的开发、分层 Review 与整体验收至此收口，成果将交接给第 6 章",
    html=(
        '<div class="ch5-p20-top">'
        '<div class="ch5-p20-pin" data-reveal="0">'
        '<div class="ch5-takeaway-card"><span class="ch5-takeaway-pin">大改动收口心法</span>'
        '<p>四层漏斗先筛边界<br>三要素抓死幻觉</p></div></div>'
        '<div class="ch5-p20-exits" data-reveal="1"><h3>交接给第 6 章</h3>'
        '<ul class="p-exits">'
        '<li class="is-pass"><span>通过 <code>AC-01~23</code> 的 JSON Diff 与本地检查点</span></li>'
        '<li class="is-pass"><span>三端 <code>lint/build</code>、分层 Review 与可解释 diff</span></li>'
        '<li class="is-pass"><span>完整的 <code>CH05_IMPLEMENTATION.md</code></span></li>'
        "</ul></div></div>"
        '<div class="ch5-route-box" data-reveal="2">'
        '<div class="ch5-route-label"><span class="p-tag" data-role="tool">下一站 5.5</span>'
        '<span>不再写新功能、不设门禁，轻松带走 4 个高频卡点招数并校准大项目能力坐标</span></div>'
        '<div class="p-bar is-light" style="padding:8px 16px;font-size:18.5px">核心预告：<b><code>/side</code> 保信噪比 · <code>/fork</code> 平行试错 · 半成品截图 · 只读参谋写 Prompt · 中场能力阶梯</b></div>'
        "</div>"
    ),
    steps=["大改动收口心法", "交接给第 6 章的成果", "进入 5.5 招数与复盘"],
)

lesson.write()
