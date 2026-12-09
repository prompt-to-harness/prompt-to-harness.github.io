#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""5.5 做着做着卡住了，还有哪些招数可以带走：页面源，生成 lesson.js。

章节约定见 courseware/ch05/README.md；组件见 courseware/ch05/tools/lessonkit.py。
口播唯一来源为同目录 script.json。8 页均为只看不跟做的实战招数演示与小结页。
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
    summary="前四节交卷后，只看不跟做：借 5.4 只读 AI Review 会话与 /diff 页面，演示 /btw（/side）双 Tab 追问、/fork 分叉与 Worktree 选择、Command Center 会话切换与归档、截图画红箭头贴给 AI 定位改法，以及用参谋 session 出选择题拟好正式 Prompt",
    prep=[
        "打开 5.4 整分支只读 AI Review 的已有 Codex 会话（连续用于 p42 演示 /btw 双 Tab 追问、p43 演示 /fork 与 p43a 演示 Command Center 会话切换和归档）",
        "启动 pnpm dev:www 备好 localhost:3000/diff 页面（输入 Before/After 触发 1 difference，提前备好带红箭头的截图用于 p44）",
        "备好参谋 session 开场白模板（可直接复用刚才的 /btw 旁枝或另开一条只读会话）与网页 RGB 色表页签，用于 p45 演示出选择题并组织正式 Prompt",
    ],
)
scene = lesson.scene

UI_SHOT_PROMPT = (
    '/btw [Image #1] 图中箭头所指的 "1 difference"，我希望在 0 difference 的时候 '
    '"difference" 字体是黑色，在大于 0 的时候，变成黄色；请分析我的需求，'
    "使用通俗易懂且简短的大白话告诉我应该怎么改，改哪些代码"
)

ADVISOR_PROMPT = """只读参谋，不要修改任何代码或文件。

我准备在正式 session 里推进这件事：<用大白话写本次任务，例如：修改摘要条上那句 “* difference” 的颜色，要求跟着数字变化>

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
    lead="前四节已交卷，只看不跟做：借 5.4 只读审查会话与 /diff 界面，带走 4 个实战招数",
    html=cover_handoff(
        5,
        "5.1–5.4 已交卷",
        "TASK-01～TASK-04 全部完成并验收",
        "代码、SPEC 与本地检查点已收口；不动交付分支、不再写新功能，CR-01 留到第 6 章",
        "5.5 只看不跟做（不设考题）",
        [
            "借 5.4 AI Review 会话与 <code>/diff</code> 页面实演 3 招：<code>/btw</code>（<code>/side</code>）双 Tab 追问、<code>/fork</code> 分叉与会话归档、截图画箭头贴给 AI 定位改法",
            "再演 1 套双会话工作法：规则多到写不顺 Prompt 时，用只读「参谋 session」翻规范出选择题、帮你组织好正式 Prompt",
        ],
    ),
    steps=["本章位置", "5.1–5.4 留下的完整起点", "这节 4 个实战招数的定位"],
    teaching=teach(
        ("节奏与定位", "这节借 5.4 只读审查会话与 /diff 页面做连贯实操演示，不动 5.4 交付分支，也不设随堂练习或第 6 章考核")
    ),
)


# ---------- 实战招数演示 ----------
scene(
    id="p42",
    segment="实战招数演示",
    label="中途想问个局部问题，怎么不把主会话搞乱",
    title="中途想问个局部问题，怎么不把主会话搞乱？",
    lead="借 5.4 只读审查报告对比：把追问塞回主会话会冲淡规矩，用 /btw（App 端 /side）开右侧双 Tab 零污染",
    html=(
        '<div class="p-pair" style="align-items:stretch">'
        '<div class="p-box" data-role="gate" data-reveal="0" style="padding:11px 14px;display:flex;flex-direction:column;gap:8px">'
        '<div class="p-head"><h3 style="font-size:20px">直接塞回主会话</h3><span class="p-tag" data-role="gate">上下文被污染</span></div>'
        '<div style="display:flex;flex-direction:column;gap:7px;font-size:15px;line-height:1.38">'
        '<div style="padding:6px 10px;border-radius:7px;background:#F6F4EE;border:1px solid #CFCAC0"><b>第 1 轮：</b>5.4 只读审查规则 + 审查报告（意见 1 空字符串键、意见 2 路径碰撞）</div>'
        '<div style="padding:7px 10px;border-radius:7px;background:#FCE6DD;border:1.5px dashed #D9481C;color:#8E2C0C"><b>第 2–8 轮（插曲）：</b>在主会话连追“空字符串键”→ 要大白话例子 → 再问“路径碰撞”，历史被塞满</div>'
        '<div style="padding:6px 10px;border-radius:7px;background:#F6F4EE;border:1px solid #CFCAC0"><b>后续回合：</b><b style="color:#A8350F">开头定死的只读约束和三要素格式被冲淡，AI 容易忘规矩</b></div>'
        "</div></div>"
        '<div class="p-join" data-reveal="1"><b>VS</b><span>同一份报告</span></div>'
        '<div class="p-box" data-role="ok" data-reveal="1" style="padding:11px 14px;display:flex;flex-direction:column;justify-content:space-between;gap:8px">'
        '<div class="p-head"><h3 style="font-size:20px">用 /btw（/side）开右侧双 Tab</h3><span class="p-tag" data-role="ok">像笔记本随手翻</span></div>'
        '<div style="display:flex;flex-direction:column;gap:7px;font-size:15px;line-height:1.38">'
        '<div style="padding:6px 10px;border-radius:7px;background:#F2FBF4;border:1px solid #86EFAC"><b>Tab 1（意见 1）：</b>用 <code>/btw</code> 问清“空字符串键”，没看懂再在同栏追问为何会死循环</div>'
        '<div style="padding:6px 10px;border-radius:7px;background:#F2FBF4;border:1px solid #86EFAC"><b>Tab 2（意见 2）：</b>回主输入框再开一栏独立问“路径碰撞”，两个旁枝互不串味</div>'
        "</div>"
        '<div style="padding:7px 10px;border-radius:8px;border:1.5px dashed #15803D;background:#F2FBF4;font-size:14.5px;line-height:1.4;color:#11652F">'
        "<b>顺手好习惯：</b>中间分隔线可拖动调宽；全问清后按 <code>Ctrl+C</code> 关掉旁枝，主对话历史纹丝不动"
        "</div></div></div>"
        '<div class="ch5-foot-dock" data-reveal="2">'
        '<div class="p-bar" style="padding:7px 14px;font-size:17px">'
        '防黑话尾缀：<b>“回答请通俗易懂且简短，使用大白话，不要用黑话、AI 词汇”</b>'
        "</div>"
        # SHOT S1: external/btw-two-tabs.png
        + pop(
            "实测画面：/btw 右侧分栏双 Tab 追问",
            "看 /btw 双 Tab 实拍",
            '<div style="display:flex;flex-direction:column;gap:8px">'
            '<p style="margin:0;font-size:14.5px;color:#4A5260">左栏 5.4 只读审查报告未受污染，右栏顶部并排意见 1 与意见 2 两个 Tab，右下角可见 <code>^c to archive</code></p>'
            '<a href="external/btw-two-tabs.png" title="点击放大查看" style="display:block">'
            '<img src="external/btw-two-tabs.png" style="display:block;width:100%;height:auto;border-radius:6px;border:1px solid #2C3646" '
            'alt="Codex CLI /btw 右侧分栏双 Tab 实测截图：左栏保留 5.4 只读审查报告，右栏顶部并排两个独立追问 Tab"></a>'
            "</div>",
        )
        + "</div>"
    ),
    steps=[
        "先看反面：在 5.4 审查会话里直接连追术语，会把开头定好的规矩冲淡",
        "切 5.4 审查会话实演：用 /btw 在右侧开双 Tab 分别问清意见 1 与意见 2，加防黑话尾缀",
        "记住核心习惯：零碎追问全放旁枝，用完 Ctrl+C 收起",
    ],
    refs=[
        ref("Slash commands", "https://learn.chatgpt.com/docs/reference/slash-commands", "官方说明"),
        ref("Developer commands", "https://learn.chatgpt.com/docs/developer-commands", "官方说明"),
    ],
    teaching=teach(
        ("录制核验提示", "App 端对应 /side，CLI 端对应 /btw；实操连开两个旁枝 Tab 展示互不干扰的笔记本用法")
    ),
)


scene(
    id="p43",
    segment="实战招数演示",
    label="拿不准方案或想试错，怎么不污染当前对话",
    title="拿不准方案或想试错，怎么不污染当前对话？",
    lead="输入 /fork <新名称> 复制当前上下文另开支线，按需留在当前目录或新开 Git worktree",
    html=(
        '<div class="ch5-fork-stage">'
        '<div class="p-box" data-role="us" data-reveal="0" style="padding:14px 16px;display:flex;flex-direction:column;justify-content:center">'
        '<span class="p-tag" data-role="us">主干上下文</span>'
        '<h3 style="margin:8px 0 6px;font-size:21px">5.4 审查会话已铺好背景</h3>'
        '<p style="font-size:16.5px">已经读完规范、diff 与审查报告；想换个方向试错，又不想把眼前聊好的上下文弄乱，也不想从零重新铺背景</p>'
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
        '<div class="p-head"><h3 style="font-size:20.5px">支线：<code>/fork 第一种修改尝试</code></h3><span class="p-tag" data-role="agent">/fork 命名分叉</span></div>'
        '<p style="font-size:16px">带着名字复制完整历史上下文出去试错；就算在支线里随便问把上下文试乱，原审查对话也丝毫不受影响</p></div>'
        '<div class="p-box is-soft" data-role="ok" data-reveal="2" style="padding:11px 16px">'
        '<div class="p-head"><h3 style="font-size:20.5px">回车后的两档运行位置</h3><span class="p-tag" data-role="ok">按需选隔离</span></div>'
        '<p style="font-size:15.5px;line-height:1.45"><b>1. Use current Git worktree：</b>留在当前目录，只隔离对话历史<br><b>2. Create new Git worktree：</b>另建独立目录，连代码改动一并隔离</p></div>'
        "</div></div>"
        '<div class="ch5-foot-dock" data-reveal="2">'
        '<div class="p-bar is-light" style="padding:7px 14px;font-size:17px">'
        '只试思路选 <b>current worktree</b>（改文件靠 Git 回退）；要隔开代码改动选 <b>new Git worktree</b>（第 7 章细讲）'
        "</div>"
        # SHOT S2: external/fork-worktree-choice.png
        + pop(
            "实测画面：/fork 命名与 Worktree 两档选项",
            "看 /fork 选项实拍",
            '<div style="display:flex;flex-direction:column;gap:8px">'
            '<p style="margin:0;font-size:14.5px;color:#4A5260">输入 <code>/fork 第一种修改尝试</code> 回车后，底部弹出 <code>Use current Git worktree</code> 与 <code>Create new Git worktree</code> 两档选择</p>'
            '<a href="external/fork-worktree-choice.png" title="点击放大查看" style="display:block">'
            '<img src="external/fork-worktree-choice.png" style="display:block;width:100%;height:auto;border-radius:6px;border:1px solid #2C3646" '
            'alt="Codex CLI /fork 回车后弹出 Use current Git worktree 与 Create new Git worktree 两档选择菜单的实测截图"></a>'
            "</div>",
        )
        + "</div>"
    ),
    steps=[
        "先看卡点：直接推翻重来会污染上下文，重开空白会话又太慢",
        "切 5.4 审查会话演 /fork 命名分叉，对比 current 与 new Git worktree 两档选择",
        "划清两层边界：current worktree 只隔离对话历史，new worktree 连文件一起隔开",
    ],
    refs=[
        ref("Slash commands", "https://learn.chatgpt.com/docs/reference/slash-commands", "官方说明"),
    ],
    teaching=teach(
        ("工程事实与课程边界", "选 current worktree 时若支线改了本地代码，丢弃仍需 Git 回退；多目录并行 worktree 协作留到第 7 章展开")
    ),
)


scene(
    id="p43a",
    segment="实战招数演示",
    label="分叉出来的会话多了，怎么切回与清理",
    title="分叉出来的会话多了，怎么切回与清理？",
    lead="按方向键 ← 呼出左侧 Command Center 切回原会话；旧对话优先按 a 归档，慎用 Delete 彻底删除",
    html=(
        '<div class="ch5-cc-stage">'
        '<div class="p-page" data-reveal="0">'
        '  <div class="p-page-bar"><i></i><i></i><i></i>Codex CLI · Command Center 左侧会话列表</div>'
        # SHOT S3: external/command-center-sessions.png
        '  <div class="ch5-ab-shot-img" style="height:265px;background:#0c0c0c;border:none;border-radius:0">'
        '    <a href="external/command-center-sessions.png" title="点击放大查看">'
        '      <img src="external/command-center-sessions.png" '
        '           alt="按方向键左键展开 Command Center 左侧会话列表，红箭头标出新建支线「第一种修改尝试」与原只读审查会话并列，左下角带快捷键提示">'
        "    </a>"
        "  </div>"
        "</div>"
        '<div style="display:flex;flex-direction:column;justify-content:center;gap:12px">'
        '<div class="p-box" data-role="us" data-reveal="1" style="padding:12px 15px">'
        '<div class="p-head"><h3 style="font-size:20px">切回主干：按 <code>←</code> 打开会话列表</h3><span class="p-tag" data-role="us">随时切回</span></div>'
        '<p style="font-size:15.5px;line-height:1.45">支线上下文试乱了，按 <code>←</code> 选中原只读审查会话即可回到干净状态；若当初选了独立 worktree，切换会话时工作目录也会跟着切过去，用完按 <code>Esc</code> 收起边栏</p></div>'
        '<div class="p-box" data-role="gate" data-reveal="2" style="padding:12px 15px">'
        '<div class="p-head"><h3 style="font-size:20px">清理旧会话：优先 <code>a</code> 归档，慎用 <code>Delete</code></h3><span class="p-tag" data-role="gate">防误删踩坑</span></div>'
        '<p style="font-size:15.5px;line-height:1.45">对不用的对话按 <code>a</code> 执行 Archive，会从列表隐藏并顺带清理关联的 worktree，日后需要还能取消归档找回；按 <code>?</code> 可查完整快捷键，彻底删除（<code>Delete</code>）容易丢失关键历史信息，建议隔一两个月再集中清理</p></div>'
        "</div></div>"
        '<div class="p-bar" data-reveal="2" style="padding:8px 16px;font-size:17.5px">'
        "日常记四个快捷键就够：<b><code>←</code> 开会话栏 · <code>a</code> 归档 · <code>?</code> 看快捷键 · <code>Esc</code> 收起</b>"
        "</div>"
    ),
    steps=[
        "按 ← 呼出左侧 Command Center，看清支线与原会话列表",
        "演示切回原审查会话（含关联 worktree 同步切换）并按 Esc 收起",
        "对比 a 归档与 Delete 彻底删除，记住用 Archive 留后路",
    ],
)


scene(
    id="p44",
    segment="实战招数演示",
    label="改界面找不到文件又说不清位置，怎么直接指给 AI 看",
    title="改界面找不到文件又说不清位置，怎么直接指给 AI 看？",
    lead="截 /diff 页面画红箭头指向 1 difference，贴进 /btw 直接定位源码行号与色号建议",
    html=(
        '<div class="ch5-ab-shots">'
        '<div class="ch5-ab-shot-card" data-role="us" data-reveal="0">'
        '<div class="ch5-ab-shot-head"><h3>① 截 /diff 页面，红箭头指明改动点</h3><span class="p-tag" data-role="us">一图顶十句</span></div>'
        # SHOT S4: external/diff-summary-arrow.png
        '<div class="ch5-ab-shot-img" style="height:235px;background:#F8F9FA">'
        '<a href="external/diff-summary-arrow.png" title="点击放大查看"><img src="external/diff-summary-arrow.png" '
        'alt="localhost:3000/diff 页面实拍截图：Before 与 After 对比下显示 1 difference，并用红色箭头指向该处"></a>'
        "</div></div>"
        '<div class="ch5-ab-shot-card" data-role="ok" data-reveal="1">'
        '<div class="ch5-ab-shot-head"><h3>② 贴进 /btw 提问，秒定位源码与色号</h3><span class="p-tag" data-role="ok">[Image #1]</span></div>'
        # SHOT S5: external/btw-image-locate-code.png
        '<div class="ch5-ab-shot-img" style="height:235px;background:#0c0c0c">'
        '<a href="external/btw-image-locate-code.png" title="点击放大查看"><img src="external/btw-image-locate-code.png" '
        'alt="/btw 贴入截图后的分析输出：精确定位 apps/www/src/features/diff/DiffSummaryBar.tsx 第 26 行，并给出 yellow.7 与 orange.8 的白底对比度提醒"></a>'
        "</div></div></div>"
        '<div class="ch5-foot-dock" data-reveal="2">'
        '<div class="p-bar" style="padding:7px 14px;font-size:17.5px">'
        "找不到文件、看不懂样式或定不准色号时，<b>截张图画个箭头贴进对话框，比打三段字准得多</b>"
        "</div>"
        + pop(
            "第 3 招实测贴图提问原句",
            "看贴图提问原句",
            '<div class="p-code"><div class="p-code-head"><span>贴图进 /btw 的大白话提问</span><span>只问改法与文件位置 · 不动交付分支</span></div>'
            f'<pre style="white-space:pre-wrap;font-size:15px;line-height:1.55">{escape(UI_SHOT_PROMPT)}</pre></div>',
        )
        + "</div>"
    ),
    steps=[
        "看 /diff 页面卡点：不知道文件位置、不会改代码也不知道黄色色号，直接截屏画红箭头",
        "切 Codex 在 /btw 里贴图提问，直接定位 DiffSummaryBar.tsx 第 26 行与色号坑",
        "总结适用场景：页面样式与位置靠指认不靠嘴说",
    ],
)


scene(
    id="p45",
    segment="实战招数演示",
    label="怎样用参谋 session 组织好正式 session 的 Prompt",
    title="怎样用参谋 session 组织好正式 Prompt？",
    lead="规则多到人记不全时，先让参谋 session 翻规范出选择题、人拍板后生成干净 Prompt，再交给正式 session",
    html=(
        '<div class="ch5-dual-lane">'
        '<div class="ch5-lane-panel" data-role="ctx" data-reveal="0">'
        '<div class="p-head"><h3 style="font-size:20px">1. 参谋 session</h3><span class="p-tag" data-role="ctx">独立会话或 /btw 旁枝</span></div>'
        '<div class="ch5-doc-chips">'
        '<span class="ch5-doc-chip">SPEC / AC / TASKS</span><span class="ch5-doc-chip">6 文件禁区</span><span class="ch5-doc-chip">git status</span>'
        "</div>"
        '<p style="font-size:15px;margin:0">把大白话想法（如“修改 <code>* difference</code> 颜色”）发给只读参谋，让它通读规范、列清不做清单并把分歧出成选择题</p>'
        '<div class="ch5-noise-band">翻文档、辨冲突、对齐细节的<b>杂音全留在参谋这边</b></div>'
        "</div>"
        '<div class="ch5-lane-gate" data-reveal="1">'
        '<span class="p-tag" data-role="us" style="align-self:flex-start">2. 人答选择题拍板</span>'
        '<div style="display:flex;flex-direction:column;gap:5px;font-size:14.5px;color:#243042">'
        '<div><b>✓</b> 选定色号（对色板定具体色值）</div>'
        '<div><b>✓</b> 确认范围与文案不动边界</div>'
        '<div><b>✓</b> 核对 6 禁区、反例与验收命令</div>'
        "</div>"
        '<div style="display:flex;align-items:center;justify-content:center;gap:4px;font-size:14px;font-weight:700;color:#11652F">'
        "<span>拍板选项 → 产出定稿</span>"
        + flow_arrow_svg("p45-go", "#15803D", "0.14s", width=32)
        + "</div></div>"
        '<div class="ch5-lane-panel" data-role="ok" data-reveal="2">'
        '<div class="p-head"><h3 style="font-size:20px">3. 正式 session</h3><span class="p-tag" data-role="ok">全新干净会话</span></div>'
        '<div class="ch5-miss-chips" style="margin-top:0"><span>目标一句话</span><span>唯一改 DiffSummaryBar</span><span>lint / build</span></div>'
        '<p style="font-size:15px;margin:0">核对生成的五段式短 Prompt 无误后，复制发给新开的正式干活会话，开局干干净净</p>'
        '<div class="ch5-noise-band" style="border-color:#15803D;color:#11652F"><b>对齐与干活彻底拆开：</b>不带前半程翻规范杂音，改得最稳</div>'
        "</div></div>"
        '<div class="ch5-foot-dock" data-reveal="2">'
        '<div class="p-bar is-light" style="font-size:17px">把「硬凑长 Prompt」改成<b>参谋翻规范出题 + 人选定边界拍板 + 正式 session 干净动手</b></div>'
        '<div class="ch5-pop-group">'
        + pop(
            "参谋 session 开场白模板（可直接复制）",
            "查看参谋开场白",
            '<p style="margin:0 0 8px">推进规则多的任务前，先开一条只读参谋 session（或复用 /btw 旁枝）发送下面模板</p>'
            '<div class="p-code"><div class="p-code-head"><span>参谋 session 开场白模板</span><span>只读不改代码 · 专门组织正式 Prompt</span></div>'
            f'<pre style="white-space:pre-wrap;font-size:15px;line-height:1.55">{escape(ADVISOR_PROMPT)}</pre></div>',
        )
        # SHOT S6: external/advisor-choices.png & external/advisor-formal-prompt.png
        + pop(
            "实测对话：参谋出选择题 → 产出五段式正式 Prompt",
            "看参谋实测截图",
            '<div class="ch5-ab-shots" style="gap:10px">'
            '<div class="ch5-ab-shot-card" data-role="ctx">'
            '<div class="ch5-ab-shot-head"><h3>① 参谋列禁区并抛 2 道选择题（Q1 色值 / Q2 文案）</h3></div>'
            '<a href="external/advisor-choices.png" title="点击放大查看" style="display:block">'
            '<img src="external/advisor-choices.png" style="display:block;width:100%;height:auto;border-radius:6px;border:1px solid #2C3646" '
            'alt="参谋 session 实测截图：先用 5 行列出关联规则、6 个单输入禁区与不做清单，再提出 Q1 色值与 Q2 0 差异文案两道选择题"></a>'
            "</div>"
            '<div class="ch5-ab-shot-card" data-role="ok">'
            '<div class="ch5-ab-shot-head"><h3>② 回复 Q1=A ; Q2=A 后产出正式 Prompt</h3></div>'
            '<a href="external/advisor-formal-prompt.png" title="点击放大查看" style="display:block">'
            '<img src="external/advisor-formal-prompt.png" style="display:block;width:100%;height:auto;border-radius:6px;border:1px solid #2C3646" '
            'alt="参谋 session 实测截图：人回复 Q1=A ; Q2=A 拍板后，生成包含目标、基线事实、允许改动范围与禁区清单的正式 Prompt"></a>'
            "</div></div>",
        )
        + "</div></div>"
    ),
    steps=[
        "演示复用 /btw 旁枝（或新开只读会话）发送参谋模板翻规范",
        "人对照需求选定色值与文案边界并核对禁区",
        "查验生成的五段式正式 Prompt（带看开场白与实测截图弹窗）",
    ],
    teaching=teach(
        ("演示边界", "参谋 session 绝不顺手修改生产代码；生成正式 Prompt 后人核对一遍禁区与验收命令，再复制给正式干活会话")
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
        '  <p class="p-shot-note">底层原则与 SDD 一致：把「反复追问理清边界」和「真正动手写代码」拆成两个独立 session，写代码的会话天生干干净净</p>'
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
        "<p>先定不做挡抽卡；连歪两次退回检查点，别惜上下文防 X-Y Problem；大改动走四层漏斗，脚本能查别硬读</p>"
        "</div></div>"
        '<div class="ch5-p20-exits" data-reveal="1">'
        "<h3>随身带走的 4 个实战招数</h3>"
        '<ul class="p-exits">'
        '<li class="is-pass"><code>/btw</code>（<code>/side</code>）右侧双 Tab 问细节与黑话，护住主会话上下文</li>'
        '<li class="is-fix"><code>/fork</code> 带命名分叉并按需选 <code>git worktree</code>，按 <code>←</code> 切回、<code>a</code> 归档防误删</li>'
        '<li class="is-point">界面位置或色号说不清时，截图画箭头贴进对话框直接定位改法</li>'
        '<li class="is-pass">约束多时用 <code>/btw</code> 旁枝或干净参谋 session 先拟 Prompt，再交给正式 session</li>'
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
    steps=["第 5 章最核心的三条习惯（含回看 5.4 四层漏斗）", "随身带走的 4 个实战招数", "带着 5.4 成品进入第 6 章 GSD 框架"],
    teaching=teach(
        ("节奏衔接", "讲述三条核心习惯的第三条时，顺手切回 5.4 四层漏斗页面提示一下即可，紧接着切回本页收束 4 个招数并预告第 6 章")
    ),
)

lesson.write()
