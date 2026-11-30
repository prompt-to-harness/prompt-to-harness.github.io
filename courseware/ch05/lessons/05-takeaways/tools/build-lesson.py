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
from lessonkit import Lesson, cover_handoff, pop, ref, sketch_recap, teach  # noqa: E402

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
    lead="主会话正在推进实现时，把临时报错或 API 疑问放到侧聊解决，守住主线上下文的信噪比",
    html=(
        '<div class="ch5-timeline">'
        '<div class="ch5-tl-spine" data-reveal="0">'
        '<span class="p-tag" data-role="us" style="align-self:flex-start">主会话记录 · 保持高信噪比</span>'
        '<div class="ch5-tl-step"><b>1. 正在实现当前切片</b> · 已铺好契约目标与 Non-goals 边界</div>'
        '<div class="ch5-tl-step"><b>2. 不让琐碎排查污染主线</b> · 避免十轮报错试探稀释约束注意力</div>'
        '<div class="ch5-tl-step" data-reveal="2"><b>3. 拿到答案回到主线继续写</b> · 主会话脉络始终干净连贯</div>'
        "</div>"
        '<div class="ch5-tl-bridge" data-reveal="1" aria-hidden="true">↔</div>'
        '<div class="p-box" data-role="tool" data-reveal="1" style="padding:16px 20px">'
        '<div class="p-head"><h3>侧聊窗口</h3><span class="p-tag" data-role="tool">/side · CLI /btw</span></div>'
        '<p style="font-size:19px">临时问一句报错含义、API 参数或类型写法，就地拿到局部解答，<b>不写入主会话历史</b></p>'
        "</div></div>"
        '<div class="p-bar" data-reveal="2">最值钱的不是命令本身，而是<b>别让十轮旁枝末节把开头写好的边界挤出注意力</b></div>'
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
    lead="用 /fork 把当前上下文复制到新会话试另一种架构写法，试歪了直接丢弃，原对话分毫不乱",
    html=(
        '<div class="ch5-fork-wrap">'
        '<div class="p-box" data-role="us" data-reveal="0" style="padding:16px 20px">'
        '<span class="p-tag" data-role="us">当前对话主干</span>'
        '<h3 style="margin:8px 0 6px">已有上下文与进展</h3>'
        '<p style="font-size:19px">做到中途拿不准两种状态写法，又不想在原对话里来回推翻、把上下文搅成一团</p>'
        "</div>"
        '<div class="ch5-tl-bridge" data-reveal="1" aria-hidden="true">→</div>'
        '<div class="ch5-fork-branches">'
        '<div class="p-box" data-role="agent" data-reveal="1" style="padding:12px 16px">'
        '<div class="p-head"><h3 style="font-size:22px">分出新会话：试替代写法</h3><span class="p-tag" data-role="agent">/fork 复制</span></div>'
        '<p style="font-size:18.5px">继承当前背景在新会话放手尝试，不理想直接丢弃，绝不在原主线打补丁</p></div>'
        '<div class="p-box is-soft" data-role="ok" data-reveal="2" style="padding:12px 16px">'
        '<div class="p-head"><h3 style="font-size:22px">原对话记录：完好留在原处</h3><span class="p-tag" data-role="ok">零成本退回</span></div>'
        '<p style="font-size:18.5px">呼应 5.3 的止损原则：把试错成本锁在分支里，主线记录随时可用</p></div>'
        "</div></div>"
        '<div class="p-bar is-light" data-reveal="2">桌面版说明：<code>/fork</code> 复制本地对话或 worktree；<code>/worktree</code> 的多工作区隔离实验留到第 7 章展开</div>'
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
    lead="用自然语言描述空间布局极易抽卡；功能做到一半时，直接截下眼前的半成品画面贴进原对话校准",
    html=(
        '<div class="ch5-2col" style="display:grid;grid-template-columns:0.84fr 1.16fr;gap:20px;align-items:stretch">'
        '<div class="p-box is-soft" data-role="ctx" data-reveal="0" style="padding:16px 20px">'
        '<span class="p-tag" data-role="ctx">第 1 章已讲过 · 入门识图</span>'
        '<h3 style="margin:8px 0 6px">拿外部素材给 AI 初识</h3>'
        '<p style="font-size:19px">起步阶段把参考图或报错截图交给 AI 识别信息；入门用法留在第 1 章，这里不重复</p></div>'
        '<div class="p-box" data-role="us" data-reveal="1" style="padding:16px 20px">'
        '<div class="p-head"><h3>开发卡点：截半成品按画面改</h3><span class="p-tag" data-role="us">本节用法</span></div>'
        '<div class="ch5-stack-list">'
        '<div class="ch5-stack-item"><b>1. 截当前半成品</b> · 浏览器跑起刚做完的页面，截下真实错位画面</div>'
        '<div class="ch5-stack-item"><b>2. 贴入原对话</b> · 直接丢进正在实现该功能的同一条会话</div>'
        '<div class="ch5-stack-item"><b>3. 指位置直改</b> · 圈出留白太挤或遮挡区域，让它对照画面调布局</div>'
        "</div></div></div>"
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
    lead="文档太长读不进去、记不清禁区时，另开一个只读参谋会话帮你翻材料、问清分歧、起草指令，人核对后再发给执行会话",
    html=(
        '<div class="p-flow" style="--n:3">'
        '<div class="p-node" data-role="ctx" data-reveal="0">'
        '<span class="p-num">01</span><h3>另开只读参谋</h3>'
        '<p>先声明绝不改代码；丢进大白话想法，让它读规格文档与当前状态，提炼关联约束、禁区与待拍板点</p></div>'
        '<div class="p-node" data-role="us" data-reveal="1">'
        '<span class="p-num">02</span><h3>人花 30 秒拍板</h3>'
        '<p>跳过硬啃长文档，只核对三项：禁区漏没漏、未决项有没有被偷拍板、验收是不是真实命令</p></div>'
        '<div class="p-node" data-role="ok" data-reveal="2">'
        '<span class="p-num">03</span><h3>贴给干净执行会话</h3>'
        '<p>把定稿短 Prompt 发给新会话专心改代码；翻文档的杂音留在参谋会话，不污染执行上下文</p></div></div>'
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
        '<div class="p-flow" style="--n:3">'
        '<div class="p-node" data-role="ctx" data-reveal="0">'
        '<span class="p-num">1–3 章</span><h3>从零做小型产品</h3>'
        '<p>个人主页与小游戏；用 Vibe Coding 迭代、浏览器实测与 Plugin 交付单人站点</p></div>'
        '<div class="p-node" data-role="us" data-reveal="1">'
        '<span class="p-num">4–5 章 · 当前位置</span><h3>中型仓库可控加功能</h3>'
        '<p>靠五层规格、Non-goals、分层 Review 与检查点止损，在陌生开源仓库稳稳加功能且不伤旧链</p></div>'
        '<div class="p-node" data-role="tool" data-reveal="2">'
        '<span class="p-num">6–9 章 · 后续拼图</span><h3>大项目框架与 Harness</h3>'
        '<p>第 6 章用 GSD 接管测试闭环与变更；7–9 章建代码地图、Worktree 与自动门禁，让多人多会话不退化</p></div></div>'
        '<div class="p-bar" data-reveal="2">大型项目不是靠更聪明的单次 Prompt，而是<b>「架构隔离 + 分片规格 + 分层 Review + 项目 Harness」</b>逐层叠出来</div>'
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
    html=sketch_recap(
        "第 5 章三条实战心法",
        ["写死 Non-goals 防抽卡", "方向歪了果断回检查点", "分层 Review 专盯高风险"],
        "本节随身招数",
        [
            "<code>/side</code>（CLI <code>/btw</code>）保主线信噪比",
            "<code>/fork</code> 复制对话平行试错不乱主干",
            "半成品截图贴回原对话按画面调 UI",
            "另开只读参谋会话翻文档、理思路起草 Prompt",
        ],
        "本章到此结束",
        "交接给第 6 章的成果",
        "沿用 5.4 已验收的 JSON Diff、分层 Review 结论与本地检查点；CR-01 留第 6 章用 GSD 接管",
    ),
    steps=["第 5 章三条实战心法", "随身招数与参谋流程", "第 5 章收官与第 6 章交接"],
    teaching=teach(
        ("收尾口播补充边界", "口播顺带提一句：配合 /diff 跑内置 /review 可作第一道筛子（但需按 5.4 三要素防幻觉、不能代替规格验收），以及 /memories 按版本与账号可用性配置。")
    ),
)

lesson.write()
