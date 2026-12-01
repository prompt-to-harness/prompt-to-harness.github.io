#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""5.5 做着做着卡住了，还有哪些招数可以带走：页面源，生成 lesson.js。

章节约定见 courseware/ch05/README.md；组件见 courseware/ch05/tools/lessonkit.py。
口播唯一来源为同目录 script.json。七页均为只看不跟做的经验分享与中场复盘页。
"""
import sys
from html import escape
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "tools"))
from lessonkit import Lesson, cover_handoff, pop, ref, teach  # noqa: E402

lesson = Lesson(
    __file__,
    "5.5",
    "做着做着卡住了，还有哪些招数可以带走",
    summary="前四节完成 JSON Diff 并收口后，只看不跟做：带走 4 个高频卡点招数（含另开只读参谋 Agent 理思路起草 Prompt），再做一次大项目中场复盘，看清学到第 5 章能做什么与后续章节补哪两块拼图",
    prep=[
        "使用独立小练习目录或课前准备的短片段 / 截图演示，严禁改动第 5 章 JSON Diff 教学分支",
        "按录制版本的 Codex CLI 与可选 Codex App 逐项核验 /side（或 /btw）、/fork 与半成品截图贴入对话按画面改界面；缺失项从现场演示拿掉，改用口播加官方说明，不临场换未证实的替代操作",
        "准备演示「另开只读参谋 Agent 理思路起草 Prompt」：新开一条只读 Codex 会话指向已有规格文档目录，严禁写入生产代码，仅用于提炼约束与生成执行指令草稿",
    ],
)
scene = lesson.scene

ADVISOR_PROMPT = """只读调研，不要修改任何代码或文件。

我想做这件事：<用大白话写你的需求或卡住的地方>

请先通读 docs/specs/ 下的相关文档和当前 git status，再按下面三步输出：
1. 5 行以内列出和这件事相关的已有规则、Non-goals 与禁止修改文件
2. 如果发现 1–2 个文档没写清或需要我拍板的点，用选择题列出来等我确认
3. 等我确认后，帮我起草一段可直接发给「干净执行会话」的短 Prompt（包含入口路径、禁区、Non-goals 与验收命令）"""


# ---------- 开篇 ----------
scene(
    id="p41",
    segment="开篇",
    label="做着做着卡住了，还有哪些招数可以带走",
    title="卡住了，还有哪些招数？",
    lead="前四节已完成 JSON Diff 开发与验收；只看不跟做，带走 4 个卡点招数并校准大项目能力坐标",
    html=cover_handoff(
        5,
        "5.1–5.4 已收口",
        "JSON Diff 实现、分层 Review 与整章验收",
        "已留下通过验收的功能、Review 结论与本地检查点；CR-01 留第 6 章，本节不再写新功能",
        "5.5 只看不跟做（非门禁）",
        [
            "高频卡点招数：侧聊保信噪比、分叉试错、半成品截图改 UI、另开只读参谋理思路写 Prompt",
            "大项目中场复盘：学完前 5 章在真实项目能做什么，6–9 章还补哪两块拼图",
        ],
    ),
    steps=["本章位置", "5.1–5.4 留下的验收起点", "高频招数与中场复盘定位"],
    teaching=teach(
        ("节奏与定位", "本节聚焦高频开发卡点的真实应对与中场能力校准，不做命令说明书，不设练习、自检题或第 6 章门禁。")
    ),
)


# ---------- 高频卡点招数 ----------
scene(
    id="p42",
    segment="高频卡点招数",
    label="卡在局部报错，怎么不把主会话搞乱",
    title="卡在局部报错，怎么不把主会话搞乱？",
    lead="主会话正在推进实现时，把临时报错或 API 疑问放进侧聊隔离带，守住主线上下文的信噪比",
    html=(
        '<div class="ch5-side-stage">'
        '<div class="ch5-side-lane">'
        '<div class="ch5-side-step" data-reveal="0"><strong>1. 主会话 · 铺好边界</strong><small>契约目标 + Non-goals 仍在视线顶部</small></div>'
        '<div style="display:flex;align-items:center;justify-content:center" data-reveal="0" aria-hidden="true">'
        '<svg width="30" height="22" viewBox="0 0 30 22"><path class="ch5-draw-unit" pathLength="1" d="M2 11h18" fill="none" stroke="#243042" stroke-width="2.5" stroke-linecap="round"/><path d="M18 5l10 6-10 6z" fill="#243042"/></svg>'
        "</div>"
        '<div class="ch5-side-step" data-reveal="0"><strong>2. 卡点 · 突遇局部疑问</strong><small>单句 API 用法或小语法报错</small></div>'
        '<div style="display:flex;align-items:center;justify-content:center" data-reveal="2" aria-hidden="true">'
        '<svg width="30" height="22" viewBox="0 0 30 22"><path class="ch5-draw-unit" pathLength="1" d="M2 11h18" fill="none" stroke="#15803D" stroke-width="2.5" stroke-linecap="round"/><path d="M18 5l10 6-10 6z" fill="#15803D"/></svg>'
        "</div>"
        '<div class="ch5-side-step" data-reveal="2"><strong>3. 主线恢复 · 约束零稀释</strong><small>带着结论继续写，脉络始终干净</small></div>'
        "</div>"
        '<div class="ch5-side-wall" data-reveal="1"><span>🚧 历史隔离带 · 绝不把 10 轮报错试探塞回主会话历史</span></div>'
        '<div class="ch5-side-bot" data-reveal="1">'
        '<div class="p-box" data-role="tool" style="padding:10px 14px">'
        '<div class="p-head"><h3 style="font-size:21px">侧聊旁路窗口</h3><span class="p-tag" data-role="tool">/side · CLI /btw</span></div>'
        '<p style="font-size:16.5px">就地问清报错含义或参数写法，<b>拿到答案即关闭，不写入主会话历史</b></p></div>'
        '<div style="display:flex;flex-direction:column;align-items:center;justify-content:center" aria-hidden="true">'
        '<svg width="44" height="44" viewBox="0 0 44 44"><path class="ch5-draw-unit" pathLength="1" d="M4 26h22a8 8 0 0 0 8-8V8" fill="none" stroke="#15803D" stroke-width="2.5" stroke-linecap="round"/><path d="M28 11l6-9 6 9z" fill="#15803D"/></svg>'
        '<span style="font-size:12.5px;font-weight:700;color:#11652F">带回结论</span>'
        "</div>"
        '<div class="p-box is-soft" data-role="ok" data-reveal="2" style="padding:10px 14px">'
        '<span class="p-tag" data-role="ok">保护对象</span>'
        '<p style="font-size:16px;margin-top:6px">保住的不是命令，而是开头契约的<b>注意力配额</b></p></div>'
        "</div></div>"
        '<div class="p-bar" data-reveal="2">最值钱的不是记住命令，而是<b>别让十轮旁枝末节把开头写好的边界挤出注意力</b></div>'
    ),
    steps=["主会话正在推进实现", "用 /side 或 /btw 旁问不进主史", "守住主线上下文信噪比"],
    refs=[
        ref("Slash commands", "https://learn.chatgpt.com/docs/reference/slash-commands", "官方说明"),
        ref("Developer commands", "https://learn.chatgpt.com/docs/developer-commands", "官方说明"),
    ],
    teaching=teach(
        ("录制核验提示", "只看「主会话还在、局部问题问到旁边」这一现象，不展开命令百科；演示短片段在独立小练习目录核验后嵌入。")
    ),
)

scene(
    id="p43",
    segment="高频卡点招数",
    label="拿不准两种写法，怎么低成本平行试错",
    title="拿不准两种写法，怎么低成本平行试错？",
    lead="用 /fork 从主干上下文分出实验支线试替代写法，试歪直接丢弃，原对话主干分毫不乱",
    html=(
        '<div class="ch5-fork-stage">'
        '<div class="p-box" data-role="us" data-reveal="0" style="padding:14px 16px;display:flex;flex-direction:column;justify-content:center">'
        '<span class="p-tag" data-role="us">主干上下文</span>'
        '<h3 style="margin:8px 0 6px;font-size:21px">已铺十几轮背景</h3>'
        '<p style="font-size:17px">想试另一种状态管理写法，但绝不在原对话里来回推翻、搅乱上下文</p>'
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
        '<div class="p-head"><h3 style="font-size:21px">实验支线：放手试替代写法</h3><span class="p-tag" data-role="agent">/fork 复制</span></div>'
        '<p style="font-size:16.5px">继承当前上下文另开分支验证，试歪了<b>直接丢弃</b>，绝不在原主线打补丁</p></div>'
        '<div class="p-box is-soft" data-role="ok" data-reveal="2" style="padding:11px 16px">'
        '<div class="p-head"><h3 style="font-size:21px">原对话主干：零污染留在原处</h3><span class="p-tag" data-role="ok">零成本退回</span></div>'
        '<p style="font-size:16.5px">呼应 5.3 检查点止损思想：把试错风险锁在支线里，主线记录随时可用</p></div>'
        "</div></div>"
        '<div class="p-bar is-light" data-reveal="2">桌面版说明：<code>/fork</code> 复制本地对话或 worktree；<code>/worktree</code> 多工作区隔离留到第 7 章展开</div>'
    ),
    steps=["遇到拿不准的架构分叉", "用 /fork 复制到新会话平行试错", "试歪了直接丢弃并保留原主线"],
    refs=[
        ref("Slash commands", "https://learn.chatgpt.com/docs/reference/slash-commands", "官方说明"),
    ],
    teaching=teach(("课程边界", "不在本节演示 /worktree 或展开多工作区隔离实验，该主题留给第 7 章正课。")),
)

scene(
    id="p44",
    segment="高频卡点招数",
    label="调界面文字越说越歪，怎么按眼前画面改",
    title="调界面文字越说越歪，怎么按眼前画面改？",
    lead="文字盲描空间布局最容易抽卡；功能做到一半时，直接把眼前半成品画面框出问题贴回原对话",
    html=(
        '<div class="p-pair" style="grid-template-columns:0.92fr 1.08fr;gap:18px;align-items:stretch">'
        '<div class="p-box is-soft" data-role="ctx" data-reveal="0" style="padding:14px 18px;display:flex;flex-direction:column;justify-content:space-between">'
        '<div><span class="p-tag" data-role="ctx">纯文字描述 × 容易抽卡</span>'
        '<h3 style="margin:6px 0 8px;font-size:21px">文字盲调 → 越改越歪</h3>'
        '<div class="ch5-quote-bubble">“上面那个框往左挪一点，别挡住右边按钮”</div></div>'
        '<div style="padding:8px 12px;border-radius:8px;background:#FFFDF7;border:1px solid #C8C2B4;font-size:15.5px;color:#4A5260">'
        '<b>对照第 1 章：</b>起步拿外部参考图识图；<b>本节：</b>功能做到一半截眼前页面现场调</div>'
        "</div>"
        '<div style="display:flex;flex-direction:column;gap:8px" data-reveal="1">'
        '<div class="p-page">'
        '<div class="p-page-bar"><i></i><i></i><i></i><em>localhost:3000 · 半成品现场截图</em></div>'
        '<div class="ch5-mock-ui">'
        '<div class="ch5-mock-pane"><b>diff-pane</b><br/>+ added key<br/>- old value</div>'
        '<div class="ch5-mock-pane"><b>preview-bar</b><br/>[切换格式] <span style="color:#A8350F">⚠ 按钮挤出边界</span></div>'
        '<div class="ch5-mock-ring"><span>⭕ 圈出遮挡 / 留白过挤区域</span><span>直接贴回当前对话</span></div>'
        "</div></div>"
        '<div class="ch5-miss-chips" style="margin-top:0"><span>1. 跑起半成品截真图</span><span>2. 贴入原实现对话</span><span>3. 指明位置直接修</span></div>'
        "</div></div>"
        '<div class="p-bar" data-reveal="2">自然语言说「往左挪一点、别挡住」最容易抽卡；<b>一张半成品截图比写三段描述准十倍</b></div>'
    ),
    steps=["对照第 1 章入门识图", "半成品截图贴入对话三步法", "为什么看图改比纯文字描述稳"],
    teaching=teach(
        ("录制降级预案", "若录制环境无法把图片贴进对话并按画面修改，将该项从现场演示拿掉，改为口播加官方说明，不临场换未证实的替代操作。")
    ),
)

scene(
    id="p45",
    segment="高频卡点招数",
    label="忘了约束写不出 Prompt，怎么办",
    title="忘了约束写不出 Prompt，怎么办？",
    lead="把「写 Prompt」拆成两道物理隔离的会话：只读参谋消化长文档并反问，人 30 秒拍板后再交给干净执行会话",
    html=(
        '<div class="ch5-dual-lane">'
        '<div class="ch5-lane-panel" data-role="ctx" data-reveal="0">'
        '<div class="p-head"><h3 style="font-size:20px">1. 只读参谋会话</h3><span class="p-tag" data-role="ctx">绝不改代码</span></div>'
        '<div class="ch5-doc-chips">'
        '<span class="ch5-doc-chip">5 层规格</span><span class="ch5-doc-chip">Non-goals</span><span class="ch5-doc-chip">git status</span>'
        "</div>"
        '<p style="font-size:15.5px;margin:0">接收大白话想法，自己去翻仓库文档与变更状态，整理关联禁区和待拍板选择题</p>'
        '<div class="ch5-noise-band">翻文档、辨冲突、问分歧的<b>全部杂音留在这里</b>，绝不带进执行会话</div>'
        "</div>"
        '<div class="ch5-lane-gate" data-reveal="1">'
        '<span class="p-tag" data-role="us" style="align-self:flex-start">2. 人花 30 秒拍板</span>'
        '<div style="display:flex;flex-direction:column;gap:5px;font-size:15px;color:#243042">'
        '<div><b>✓</b> 禁区与 Non-goals 漏没漏</div>'
        '<div><b>✓</b> 未决项没被偷拍板</div>'
        '<div><b>✓</b> 验收是真实命令或现象</div>'
        "</div>"
        '<div style="display:flex;align-items:center;justify-content:center;gap:4px;font-size:14px;font-weight:700;color:#11652F">'
        '<span>定稿短 Prompt</span>'
        '<svg width="34" height="16" viewBox="0 0 34 16"><path class="ch5-draw-unit" pathLength="1" d="M2 8h22" fill="none" stroke="#15803D" stroke-width="2.5" stroke-linecap="round"/><path d="M22 3l10 5-10 5z" fill="#15803D"/></svg>'
        "</div></div>"
        '<div class="ch5-lane-panel" data-role="ok" data-reveal="2">'
        '<div class="p-head"><h3 style="font-size:20px">3. 干净执行会话</h3><span class="p-tag" data-role="ok">零杂音上下文</span></div>'
        '<div class="ch5-miss-chips" style="margin-top:0"><span>目标一句话</span><span>明确禁区</span><span>实测验收</span></div>'
        '<p style="font-size:15.5px;margin:0">新开独立会话只收审核后的短指令，把注意力全部留给精准改代码</p>'
        '<div class="ch5-noise-band" style="border-color:#15803D;color:#11652F"><b>高信噪比执行：</b>不带翻文档杂音，一轮稳稳落盘</div>'
        "</div></div>"
        '<div class="ch5-foot-dock" data-reveal="2">'
        '<div class="p-bar is-light">把「写 Prompt」拆成<b>只读梳理 + 人工拍板 + 干净执行</b>，从硬啃文档变成审清单</div>'
        + pop(
            "只读参谋 Agent 开场白参考（现场可直接发）",
            "查看参谋开场白",
            '<p style="margin:0 0 8px">遇到忘了约束、规格读不进去时，新开一个独立只读会话发送以下模板</p>'
            '<div class="p-code"><div class="p-code-head"><span>只读参谋开场白模板</span><span>严禁写代码 · 只理思路与起草 Prompt</span></div>'
            f'<pre style="white-space:pre-wrap;font-size:15px;line-height:1.55">{escape(ADVISOR_PROMPT)}</pre></div>',
        )
        + "</div>"
    ),
    steps=["另开只读参谋读文档理思路", "人花 30 秒拍板与三项核对", "把定稿指令发给干净执行会话"],
    teaching=teach(
        ("演示边界", "用只读参谋 Agent 帮人梳理现有文档并起草 Prompt，严禁在参谋会话里顺手改代码；发执行前必须人工核对禁区与待拍板项。")
    ),
)


# ---------- 中场复盘 ----------
scene(
    id="p46",
    segment="中场复盘",
    label="学完前 5 章，在真实大项目里能做什么？还缺什么",
    title="学完前 5 章，在真实大项目里能做什么？还缺什么？",
    lead="做一次能力预期校准：前 5 章已经把「中型陌生仓库单兵可控开发」打通，后面 6–9 章补齐团队工程与 Harness",
    html=(
        '<div class="ch5-stairs-wrap">'
        '<div class="p-stairs" style="--n:3;--rise:36px">'
        '<div class="p-stair" style="--i:0" data-reveal="0">'
        '<div class="p-box is-soft" data-role="ctx" style="padding:12px 16px">'
        '<span class="p-tag" data-role="ctx">1–3 章 · 起步台阶</span>'
        '<h3 style="margin:6px 0 4px;font-size:21px">从零做小型产品</h3>'
        '<p style="font-size:16px">个人主页与小游戏；用 Vibe Coding 迭代、浏览器实测与 Plugin 交付单人站点</p>'
        "</div></div>"
        '<div class="p-stair" style="--i:1" data-reveal="1">'
        '<span class="p-here">今天你在这里</span>'
        '<div class="p-box" data-role="us" style="padding:12px 16px">'
        '<span class="p-tag" data-role="us">4–5 章 · 当前坐标</span>'
        '<h3 style="margin:6px 0 4px;font-size:21px">中型仓库可控加功能</h3>'
        '<p style="font-size:16px">靠五层规格、Non-goals、分层 Review 与检查点止损，在陌生仓库稳加功能且不伤旧链</p>'
        "</div></div>"
        '<div class="p-stair" style="--i:2" data-reveal="2">'
        '<div class="p-box" data-role="tool" style="padding:12px 16px">'
        '<span class="p-tag" data-role="tool">6–9 章 · 后续拼图</span>'
        '<h3 style="margin:6px 0 4px;font-size:21px">大项目框架与 Harness</h3>'
        '<p style="font-size:16px">第 6 章用 GSD 接管变更与测试闭环；7–9 章建代码地图、Worktree 与自动门禁</p>'
        "</div></div>"
        '<div class="p-base p-bar" data-reveal="2">大型项目靠的不是更聪明的单次 Prompt，而是<b>「架构隔离 + 分片规格 + 分层 Review + 项目 Harness」</b>逐层叠出来</div>'
        "</div></div>"
    ),
    steps=["1–3 章能力边界：从零做小产品", "4–5 章当前坐标：中型陌生仓库可控交付", "6–9 章补齐拼图：工程框架与 Harness"],
)


# ---------- 小结 ----------
scene(
    id="p47",
    segment="小结",
    label="带着什么离开第 5 章",
    title="带着什么离开第 5 章？",
    lead="记住这章最值钱的三条实战习惯，随手带走 4 个卡点招数；带着 5.4 的验收成果进入第 6 章",
    html=(
        '<div class="ch5-p20-top">'
        '<div class="ch5-p20-pin" data-reveal="0">'
        '<div class="ch5-takeaway-card" data-role="us">'
        '<span class="ch5-takeaway-pin">第 5 章 · 核心心法</span>'
        "<p>用 Non-goals 拦住抽卡，方向歪了果断回检查点，大改动分层 Review</p>"
        "</div></div>"
        '<div class="ch5-p20-exits" data-reveal="1">'
        "<h3>随身带走的 4 个救场招数</h3>"
        '<ul class="p-exits">'
        '<li class="is-pass"><code>/side /btw</code> 旁问报错，保住主线注意力配额</li>'
        '<li class="is-fix"><code>/fork</code> 平行试错，试歪直接丢、主干分毫不乱</li>'
        '<li class="is-point">半成品截图按画面调 UI；忘了约束开只读参谋理清单</li>'
        '<li class="is-stop"><code>/review</code> 按 5.4 三要素核实再信；<code>/memories</code> 不替仓库文档</li>'
        "</ul></div></div>"
        '<div class="ch5-route-box" data-reveal="2">'
        '<div class="ch5-route-label">'
        '<span class="p-tag" data-role="ok">交接出口 · 下一站</span>'
        "<span>5.5 不设新门禁 · 带着 5.4 验收成品稳稳进入第 6 章</span></div>"
        '<div class="ch5-route-flow">'
        '<div class="ch5-route-node is-done" data-role="ctx">'
        '<div class="ch5-route-head"><span class="ch5-route-num">5.4 成果</span><strong>JSON Diff + Review</strong></div>'
        "<p>5.4 已完成整体验收与本地检查点，契约证据完备</p></div>"
        '<div class="ch5-route-arrow" aria-hidden="true">'
        '<svg width="48" height="22" viewBox="0 0 48 22"><path class="ch5-draw-unit" pathLength="1" d="M2 11h37" fill="none" stroke="#9C8B66" stroke-width="2.5" stroke-dasharray="5 4" stroke-linecap="round"/><path d="M35 5l11 6-11 6z" fill="#9C8B66"/></svg>'
        "</div>"
        '<div class="ch5-route-node is-now" data-role="tool">'
        '<div class="ch5-route-head"><span class="ch5-route-num">第 6 章</span><strong>框架 GSD 接手</strong></div>'
        "<p>把人工盯规格、盯测试闭环的动作交给工程框架接管</p></div>"
        '<div class="ch5-route-arrow" aria-hidden="true">'
        '<svg width="48" height="22" viewBox="0 0 48 22"><path class="ch5-draw-unit" pathLength="1" d="M2 11h37" fill="none" stroke="#9C8B66" stroke-width="2.5" stroke-dasharray="5 4" stroke-linecap="round"/><path d="M35 5l11 6-11 6z" fill="#9C8B66"/></svg>'
        "</div>"
        '<div class="ch5-route-node is-done" data-role="ok">'
        '<div class="ch5-route-head"><span class="ch5-route-num">首战任务</span><strong>规则变更 CR-01</strong></div>'
        "<p>在真实变更与增量验收里检验这套闭环</p></div>"
        "</div></div>"
    ),
    steps=["第 5 章三条实战心法", "随身招数与参谋流程", "第 5 章收官与第 6 章交接"],
    teaching=teach(
        ("收尾口播补充边界", "口播顺带提一句：配合 /diff 跑内置 /review 可作第一道筛子（但需按 5.4 三要素防幻觉、不能代替规格验收），以及 /memories 按版本与账号可用性配置。")
    ),
)

lesson.write()
