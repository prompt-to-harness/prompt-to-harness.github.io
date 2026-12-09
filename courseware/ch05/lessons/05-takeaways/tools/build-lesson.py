#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""5.5 做着做着卡住了，还有哪些招数可以带走：页面源，生成 lesson.js。

章节约定见 courseware/ch05/README.md；组件见 courseware/ch05/tools/lessonkit.py。
口播唯一来源为同目录 script.json。7 页均为只看不跟做的实战招数演示与小结页。
"""
import sys
from html import escape
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "tools"))
from lessonkit import (  # noqa: E402
    Lesson,
    cover_handoff,
    flow_arrow_svg,
    pop,
    ref,
    teach,
)

lesson = Lesson(
    __file__,
    "5.5",
    "做着做着卡住了，还有哪些招数可以带走",
    summary="前四节交卷后，只看不跟做：借 5.1–5.4 真实开发与 Review 卡点，在独立副本上演示 /side（/btw）、/fork、截 /diff 半成品改 UI，以及如何用只读参谋 session 组织好正式 session 要用的 Prompt",
    prep=[
        "准备基于 5.1–5.4 节点的独立临时演示副本（绝不动 5.4 已验收的 JSON Diff 交付分支）",
        "提前打开 5.4 整分支只读 AI Review 的已有会话（连续用于 p42 演示 /side 或 /btw 与 p43 演示 /fork），按录制版本核验入口，并启动 pnpm dev:www 备好 localhost:3000/diff 页面",
        "备好「参谋 session 组织正式 Prompt」演示：一条只读会话可读取 docs/specs/ 与 git status（不改代码），另备一条全新空白会话作为正式 session",
    ],
)
scene = lesson.scene

ADVISOR_PROMPT = """只读参谋，不要修改任何代码或文件。

我准备在正式 session 里推进这件事：<用大白话写本次任务，例如 TASK-04 补差异摘要与「只看变化」开关>

请先通读 docs/specs/（SPEC.md、ACCEPTANCE.md、TASKS.md）与当前 git status，再按下面三步输出：
1. 5 行以内列出关联规则、6 个单输入禁区文件和本次不做清单
2. 如有 1–2 处未写清或需要我拍板的边界与分歧，用选择题列出来等我确认
3. 等我确认后，按「目标一句话 / 允许改动范围 / 禁区与不做清单 / 边界反例 / 验收命令」组织一段可直接复制发给「正式 session」的干净短 Prompt"""


# ---------- 开篇 ----------
scene(
    id="p41",
    segment="开篇",
    label="做着做着卡住了，还有哪些招数可以带走",
    title="卡住了，还有哪些招数？",
    lead="前四节已交卷，只看不跟做：借 5.1–5.4 的真实开发与 Review 卡点，带走 4 个实战招数",
    html=cover_handoff(
        5,
        "5.1–5.4 已交卷",
        "TASK-01～TASK-04 全部完成并验收",
        "差异模型、合并图、/diff 双输入与整体验收已留好检查点；CR-01 留给第 6 章，这一节不动交付分支、不再写新功能",
        "5.5 只看不跟做（不设考题）",
        [
            "借 5.1–5.4 真实卡点实演 3 招：<code>/side</code>（<code>/btw</code>）旁枝问局部问题、<code>/fork</code> 分叉试写法、截 <code>/diff</code> 半成品画面改 UI",
            "再演 1 套双会话工作法：如何用只读「参谋 session」理清规范并组织好「正式 session」要用的 Prompt",
        ],
    ),
    steps=["本章位置", "5.1–5.4 留下的完整起点", "这节 4 个实战招数的定位"],
    teaching=teach(
        ("节奏与定位", "这节用独立演示副本借前四节任务场景做实战演练，不当命令百科念，不改动 5.4 交付分支，也不设随堂练习、测试题或第 6 章考核")
    ),
)


# ---------- 实战招数演示 ----------
scene(
    id="p42",
    segment="实战招数演示",
    label="中途想问个局部问题，怎么不把主会话搞乱",
    title="中途想问个局部问题，怎么不把主会话搞乱？",
    lead="借 5.4 AI Review 对话对比：把局部追问塞回主会话会冲乱开头约束，用 /side（/btw）隔开则主线零污染",
    html=(
        '<div class="p-pair" style="align-items:stretch">'
        '<div class="p-box" data-role="gate" data-reveal="0" style="padding:11px 14px;display:flex;flex-direction:column;gap:8px">'
        '<div class="p-head"><h3 style="font-size:20px">直接塞回主会话</h3><span class="p-tag" data-role="gate">上下文被冲乱</span></div>'
        '<div style="display:flex;flex-direction:column;gap:7px;font-size:15px;line-height:1.38">'
        '<div style="padding:6px 10px;border-radius:7px;background:#F6F4EE;border:1px solid #CFCAC0"><b>第 1 轮：</b>5.4 只读 Review 规则 + <code>SPEC</code> / 6 文件禁区 + 审查报告</div>'
        '<div style="padding:7px 10px;border-radius:7px;background:#FCE6DD;border:1.5px dashed #D9481C;color:#8E2C0C"><b>第 2–8 轮（插曲）：</b>追问 <code>paths.ts</code> 自指映射 → 问 <code>useMemo</code> 卡死 → 要例子，7 轮追问塞满历史</div>'
        '<div style="padding:6px 10px;border-radius:7px;background:#F6F4EE;border:1px solid #CFCAC0"><b>第 9 轮：</b>回主线继续核对分支 → <b style="color:#A8350F">开头只读与三要素约束被挤远，AI 容易忘规矩</b></div>'
        "</div></div>"
        '<div class="p-join" data-reveal="1"><b>VS</b><span>同一卡点</span></div>'
        '<div class="p-box" data-role="ok" data-reveal="1" style="padding:11px 14px;display:flex;flex-direction:column;justify-content:space-between;gap:8px">'
        '<div class="p-head"><h3 style="font-size:20px">用 /side（/btw）隔开</h3><span class="p-tag" data-role="ok">主线零污染</span></div>'
        '<div style="display:flex;flex-direction:column;gap:7px;font-size:15px;line-height:1.38">'
        '<div style="padding:6px 10px;border-radius:7px;background:#F6F4EE;border:1px solid #CFCAC0"><b>第 1 轮：</b>5.4 只读 Review 规则 + <code>SPEC</code> / 6 文件禁区 + 审查报告</div>'
        '<div style="padding:6px 10px;border-radius:7px;background:#F2FBF4;border:1px solid #86EFAC"><b>第 2 轮：</b>回主线继续核对分支 → <b style="color:#11652F">开头约束与审查报告紧贴眼前</b></div>'
        "</div>"
        '<div style="padding:7px 10px;border-radius:8px;border:1.5px dashed #15803D;background:#F2FBF4;font-size:14.5px;line-height:1.4;color:#11652F">'
        "<b>/side · /btw 临时旁枝：</b>基于当前上下文，在旁边问清 <code>paths.ts</code> 死循环和 <code>useMemo</code> 阻塞，拿走答案直接关闭，不写进主线历史"
        "</div></div></div>"
        '<div class="p-bar" data-reveal="2" style="padding:7px 16px;font-size:18px">'
        "核心不是背命令，而是<b>别让零碎追问或排错写进主会话历史，把开头约束挤出注意力</b>"
        "</div>"
    ),
    steps=[
        "先看反面：在 5.4 Review 对话里直接连追七八轮，会怎么冲乱开头约束",
        "再看正面：切回 5.4 Review 会话，用 /side 或 /btw 在旁枝问清报告里的 bug 根因",
        "记住核心机制：不让零碎追问写进主线历史",
    ],
    refs=[
        ref("Slash commands", "https://learn.chatgpt.com/docs/reference/slash-commands", "官方说明"),
        ref("Developer commands", "https://learn.chatgpt.com/docs/developer-commands", "官方说明"),
    ],
    teaching=teach(
        ("录制核验提示", "打开 5.4 整分支只读 AI Review 的已有会话，按录制版本提前核对 /side（或 CLI 里 /btw）的实际入口与交互，只展示能看到当前上下文且不写回主线历史这一核心现象，不改动第 5 章分支")
    ),
)


scene(
    id="p43",
    segment="实战招数演示",
    label="拿不准两种写法，怎么低成本平行试错",
    title="拿不准两种写法，怎么低成本平行试错？",
    lead="接着 5.4 AI Review 对话试两种修法：用 /fork 复制对话试方案 B，记住它只隔离对话历史",
    html=(
        '<div class="ch5-fork-stage">'
        '<div class="p-box" data-role="us" data-reveal="0" style="padding:14px 16px;display:flex;flex-direction:column;justify-content:center">'
        '<span class="p-tag" data-role="us">主干上下文</span>'
        '<h3 style="margin:8px 0 6px;font-size:21px">5.4 Review 已读完规范与 28 文件</h3>'
        '<p style="font-size:17px">想对比 <code>paths.ts</code> 两种修法（改路径编码 vs 只加环检测），但不想在原审查对话里来回推翻</p>'
        "</div>"
        '<div style="display:flex;align-items:center;justify-content:center" data-reveal="1" aria-hidden="true">'
        '<svg width="64" height="176" viewBox="0 0 64 176">'
        '<path class="ch5-draw-unit" pathLength="1" d="M2 88h22c14 0 14-46 30-46h4" fill="none" stroke="#6D28D9" stroke-width="2.8" stroke-linecap="round"/>'
        '<path d="M53 36l9 6-9 6z" fill="#6D28D9"/>'
        '<path class="ch5-draw-unit" pathLength="1" d="M2 88h22c14 0 14 46 30 46h4" fill="none" stroke="#15803D" stroke-width="2.8" stroke-linecap="round"/>'
        '<path d="M53 128l9 6-9 6z" fill="#15803D"/>'
        "</svg></div>"
        '<div style="display:flex;flex-direction:column;justify-content:center;gap:12px">'
        '<div class="p-box" data-role="agent" data-reveal="1" style="padding:11px 16px">'
        '<div class="p-head"><h3 style="font-size:21px">实验支线：/fork 复制对话试方案 B</h3><span class="p-tag" data-role="agent">/fork 复制</span></div>'
        '<p style="font-size:16.5px">继承整份规范与审查上下文另开支线试推另一套修法；不满意直接关掉，不污染原审查记录</p></div>'
        '<div class="p-box is-soft" data-role="ok" data-reveal="2" style="padding:11px 16px">'
        '<div class="p-head"><h3 style="font-size:21px">原 Review 对话：历史留在原地</h3><span class="p-tag" data-role="ok">随时切回</span></div>'
        '<p style="font-size:16.5px">不采纳支线时随时切回原会话继续推进，前面铺好的规范、diff 与审查报告全都干净在场</p></div>'
        "</div></div>"
        '<div class="p-bar is-light" data-reveal="2">划清两层隔离：<code>/fork</code> 只隔离<b>对话历史</b>；若支线改了本地代码，丢弃时仍需 Git 回退——多目录文件隔离的 <code>/worktree</code> 留到第 7 章细讲</div>'
    ),
    steps=[
        "接着 5.4 AI Review 会话看拿不准两种修法的卡点",
        "在 5.4 Review 会话里演示 /fork 复制支线对比另一种修法",
        "划清边界：/fork 隔离对话历史，代码回退靠 Git 或第 7 章 /worktree",
    ],
    refs=[
        ref("Slash commands", "https://learn.chatgpt.com/docs/reference/slash-commands", "官方说明"),
    ],
    teaching=teach(
        ("工程事实与课程边界", "直接承接 p42 打开的 5.4 AI Review 会话执行 /fork，并在支线里做只读方案对比（不动 5.4 交付代码）；同时务必向学员说清：/fork 复制并隔离的是对话上下文，不等于自动隔离磁盘文件；同目录支线改坏代码时靠 Git 检查点回退，多目录隔离的 /worktree 留到第 7 章正课")
    ),
)


scene(
    id="p44",
    segment="实战招数演示",
    label="调界面嘴说越调越歪，怎么按眼前画面直接改",
    title="调界面嘴说越调越歪，怎么按眼前画面直接改？",
    lead="借 TASK-04 调 /diff 顶栏与开关挤压，直接截半成品画框贴回对话改对齐",
    html=(
        '<div class="p-page" data-reveal="0">'
        '  <div class="p-page-bar"><i></i><i></i><i></i>localhost:3000/diff · TASK-04 界面半成品（问题框出）</div>'
        '  <div class="ch5-mock-ui">'
        '    <div class="ch5-mock-ring">'
        '      <span>顶栏挤压：<code>3 处差异</code> 摘要条与 <code>只看变化</code> 开关重叠遮挡</span>'
        '      <span class="p-tag" data-role="gate">红框圈出贴回对话</span>'
        "    </div>"
        '    <div class="ch5-mock-pane"><b>Before JSON</b><br>{ "user": { "age": 20 }, "active": true }</div>'
        '    <div class="ch5-mock-pane"><b>After JSON</b><br>{ "user": { "age": 21 }, "role": "student" }</div>'
        "  </div>"
        "</div>"
        '<div class="p-bar" data-reveal="1" style="padding:8px 16px;font-size:18px">'
        "贴图配 1 句人话：<b>“按红框把摘要条和「只看变化」开关拆成两行对齐”</b>"
        "</div>"
        '<div class="ch5-2col" style="display:grid;grid-template-columns:1fr 1fr;gap:12px" data-reveal="2">'
        '<div class="p-box is-soft" data-role="ctx" style="padding:9px 14px">'
        '<p style="font-size:15.5px;line-height:1.4"><b>跟第 1 章的区别：</b>第 1 章是开局拿外部参考图照着写；这招是做到一半截<b>你自己刚跑起来的半成品画面</b>现场微调</p>'
        "</div>"
        '<div class="p-box" data-role="ok" style="padding:9px 14px">'
        '<p style="font-size:15.5px;line-height:1.4"><b>一图顶十句：</b>不用去背样式类名，圈出遮挡或挤在一起的区域贴回去，往往比写三段描述准十倍</p>'
        "</div></div>"
    ),
    steps=[
        "借 TASK-04 /diff 页面看嘴说调界面为什么越调越歪",
        "切浏览器与 Codex 演示截半成品画红框贴回对话改对齐",
        "对照第 1 章参考图：这招专治做到一半的半成品微调",
    ],
    teaching=teach(
        ("录制降级预案", "按录制版本提前验证图片贴入对话能力；若受限于环境不便贴图，取消现场贴图动作，保留页面示例与口播说明即可")
    ),
)


scene(
    id="p45",
    segment="实战招数演示",
    label="怎样用参谋 session 组织好正式 session 的 Prompt",
    title="怎样用参谋 session 组织好正式 Prompt？",
    lead="先让只读参谋 session 翻规范理清边界、人审 30 秒拍板，再把定稿 Prompt 发给干净的正式 session",
    html=(
        '<div class="ch5-dual-lane">'
        '<div class="ch5-lane-panel" data-role="ctx" data-reveal="0">'
        '<div class="p-head"><h3 style="font-size:20px">1. 参谋 session</h3><span class="p-tag" data-role="ctx">只读不改代码</span></div>'
        '<div class="ch5-doc-chips">'
        '<span class="ch5-doc-chip">SPEC / AC / TASKS</span><span class="ch5-doc-chip">6 文件禁区</span><span class="ch5-doc-chip">git status</span>'
        "</div>"
        '<p style="font-size:15.5px;margin:0">把大白话目标发给参谋，让它通读规范与现状、列清禁区和 1–2 道待拍板选择题，直接起草正式 Prompt</p>'
        '<div class="ch5-noise-band">翻文档、辨冲突、反复追问的<b>杂音全留在参谋 session</b></div>'
        "</div>"
        '<div class="ch5-lane-gate" data-reveal="1">'
        '<span class="p-tag" data-role="us" style="align-self:flex-start">2. 人花 30 秒拍板</span>'
        '<div style="display:flex;flex-direction:column;gap:5px;font-size:15px;color:#243042">'
        '<div><b>✓</b> 范围与 6 文件禁区漏没漏</div>'
        '<div><b>✓</b> 未定项与不做清单没被 AI 猜</div>'
        '<div><b>✓</b> 验收命令和反例具体可跑</div>'
        "</div>"
        '<div style="display:flex;align-items:center;justify-content:center;gap:4px;font-size:14px;font-weight:700;color:#11652F">'
        "<span>定稿干净短 Prompt</span>"
        + flow_arrow_svg("p45-go", "#15803D", "0.14s", width=32)
        + "</div></div>"
        '<div class="ch5-lane-panel" data-role="ok" data-reveal="2">'
        '<div class="p-head"><h3 style="font-size:20px">3. 正式 session</h3><span class="p-tag" data-role="ok">全新干净会话</span></div>'
        '<div class="ch5-miss-chips" style="margin-top:0"><span>目标一句话</span><span>禁区与不做清单</span><span>实测验收命令</span></div>'
        '<p style="font-size:15.5px;margin:0">把拍板定稿的短 Prompt 发给新开的正式 session 写代码，上下文一开局就干干净净</p>'
        '<div class="ch5-noise-band" style="border-color:#15803D;color:#11652F"><b>对齐和动手彻底拆开：</b>不带前半程翻文档杂音，正式 session 改得最稳</div>'
        "</div></div>"
        '<div class="ch5-foot-dock" data-reveal="2">'
        '<div class="p-bar is-light">把「硬凑长 Prompt」改成<b>参谋 session 组织草稿 + 人审 30 秒 + 正式 session 干净执行</b></div>'
        + pop(
            "参谋 session 开场白模板（可直接复制）",
            "查看参谋开场白",
            '<p style="margin:0 0 8px">推进 TASK-04 这类约束多的任务前，先开一条只读参谋 session 发送下面模板</p>'
            '<div class="p-code"><div class="p-code-head"><span>参谋 session 开场白模板</span><span>只读不改代码 · 专门组织正式 Prompt</span></div>'
            f'<pre style="white-space:pre-wrap;font-size:15px;line-height:1.55">{escape(ADVISOR_PROMPT)}</pre></div>',
        )
        + "</div>"
    ),
    steps=[
        "切 Codex 演示参谋 session 翻规范、提选择题并起草 Prompt",
        "人花 30 秒核对禁区、未定项与验收标准并拍板",
        "复制定稿短 Prompt 发给全新正式 session（带看开场白弹窗）",
    ],
    teaching=teach(
        ("演示边界", "参谋 session 绝不顺手修改生产代码；起草出的正式 Prompt 必须先由人核对禁区与不做清单，再贴进正式 session")
    ),
)


# ---------- p45a evidence-scene: Anthropic 访谈定 SPEC -> 开干净新会话去写 ----------
scene(
    id="p45a",
    segment="实战招数演示",
    layout="evidence-scene",
    label="官方一手建议：先让模型提问定规范，再新开会话写代码",
    title="先访谈出 SPEC，再开新会话去写",
    lead="先让 AI 追问定出 SPEC.md，再另开干净新会话写代码",
    html=(
        '<div class="p-shot" style="--shot-h:175px" data-reveal="0">'
        '  <div class="p-page">'
        '    <div class="p-page-bar"><i></i><i></i><i></i>code.claude.com · Anthropic · 官方最佳实践</div>'
        '    <img src="external/anthropic-interview-fresh-session.png" alt="Anthropic 官方最佳实践建议先让 AI 采访出 SPEC.md 再开全新会话照着实现的原文截图">'
        "  </div>"
        '  <p class="p-shot-note">底层原则完全一致：把「反复追问理清边界」和「真正动手写代码」拆成两个独立 session，写代码的会话天生干干净净</p>'
        "</div>"
    ),
    refs=[
        ref(
            "Anthropic Claude Code 最佳实践（先访谈定规范，再开新会话写代码）",
            "https://code.claude.com/docs/en/best-practices",
            "官方文档",
        )
    ],
    steps=["看 Anthropic 官方原话：先聊清楚定出 SPEC.md，再开全新干净会话去干活"],
)


# ---------- 小结 ----------
scene(
    id="p46",
    segment="小结",
    label="带着什么离开第 5 章",
    title="带着什么离开第 5 章？",
    lead="带走第 5 章的三条核心习惯与 4 个实战招数，拿着成品进第 6 章",
    html=(
        '<div class="ch5-p20-top">'
        '<div class="ch5-p20-pin" data-reveal="0">'
        '<div class="ch5-takeaway-card" data-role="us">'
        '<span class="ch5-takeaway-pin">第 5 章 · 三条核心习惯</span>'
        "<p>不做清单挡抽卡，连歪两次退回检查点，大改动用四层漏斗过一遍</p>"
        "</div></div>"
        '<div class="ch5-p20-exits" data-reveal="1">'
        "<h3>随身带走的 4 个实战招数</h3>"
        '<ul class="p-exits">'
        '<li class="is-pass"><code>/side /btw</code> 旁枝问局部问题，护住主会话目标与禁区</li>'
        '<li class="is-fix"><code>/fork</code> 复制对话试替代写法，改了文件仍靠 Git 或 <code>/worktree</code> 隔离</li>'
        '<li class="is-point">截 <code>/diff</code> 半成品画框贴回对话，按眼前画面直接改界面</li>'
        '<li class="is-pass">参谋 session 只读翻规范组织 Prompt，再发给干净正式 session 执行</li>'
        "</ul></div></div>"
        '<div class="ch5-route-box" data-reveal="2">'
        '<div class="ch5-route-label">'
        '<span class="p-tag" data-role="ok">交接出口 · 下一站</span>'
        "<span>5.5 不加考题 · 直接拿 5.4 做完的完整成品进第 6 章</span></div>"
        '<div class="ch5-route-flow">'
        '<div class="ch5-route-node is-done" data-role="ctx">'
        '<div class="ch5-route-head"><span class="ch5-route-num">5.4 成品</span><strong>JSON Diff + Review</strong></div>'
        "<p>5.4 已经过完整套验收并提交了干净的本地检查点</p></div>"
        f'<div class="ch5-route-arrow" aria-hidden="true">{flow_arrow_svg("p46-1", "#9C8B66", "0.10s", width=44)}</div>'
        '<div class="ch5-route-node is-now" data-role="tool">'
        '<div class="ch5-route-head"><span class="ch5-route-num">第 6 章</span><strong>框架 GSD 接管</strong></div>'
        "<p>把过去靠人手盯规范、跑检验的繁琐动作交给框架自动管理</p></div>"
        f'<div class="ch5-route-arrow" aria-hidden="true">{flow_arrow_svg("p46-2", "#9C8B66", "0.22s", width=44)}</div>'
        '<div class="ch5-route-node is-done" data-role="ok">'
        '<div class="ch5-route-head"><span class="ch5-route-num">首战练习</span><strong>产品规则变更 CR-01</strong></div>'
        "<p>在一次真实的产品变更和二次验收里检验整套方法</p></div>"
        "</div></div>"
    ),
    steps=["第 5 章最核心的三条习惯", "随身带走的 4 个实战招数", "带着 5.4 成品进入第 6 章 GSD 框架"],
    teaching=teach(
        ("收尾口播提醒", "口播最后顺便提一句：平时配合 /diff 跑一跑内置 /review 当初筛很好用，但真假依然按 5.4 的三要素核实；/memories 只作轻量备忘，不能代替仓库正文规范")
    ),
)

lesson.write()
