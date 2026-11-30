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
    sketch_recap,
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
    lead="最后一片 TASK-04 只补摘要、筛选和符号样式，但横跨四切片的改动量已经大到逐行硬读会看麻",
    html=(
        diff_arch(active="ui", done=("model", "graph", "input"), reveal=0)
        + '<div class="ch5-2col" style="display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:stretch">'
        '<div class="p-box" data-role="ctx" data-reveal="1" style="padding:10px 16px">'
        '<div class="p-head"><h3 style="font-size:21px">前半段补齐三处可见细节</h3><span class="p-tag" data-role="ctx">TASK-04</span></div>'
        '<p style="font-size:17px;line-height:1.38">1. <b>差异摘要：</b>只计直接差异处，祖先标记不重复算（如 <code>c03</code> 计 3 非 5）<br>'
        '2. <b>只看变化：</b>保留必要祖先与 <code>removed</code>，隐藏无关叶子，切换不改计数<br>'
        '3. <b>符号定稿：</b>去色下四状态可辨（<code>AC-21</code>），不抢跑 <code>REQ-036</code> 与 <code>CR-01</code></p></div>'
        '<div class="p-box" data-role="gate" data-reveal="2" style="padding:10px 16px">'
        '<div class="p-head"><h3 style="font-size:21px">合入前的真实工程焦虑</h3><span class="p-tag" data-role="gate">不敢签收</span></div>'
        '<p style="font-size:17px;line-height:1.38">• 改动横跨共享包、节点组件与网页端十几个文件，从第一行硬读到最后一行根本看不过来<br>'
        '• 拆成一堆按文件切碎的小 commit 只会割裂上下文，既难看懂也不好回退<br>'
        '• 只听 AI 口头总结「全过了」，或跑一次 <code>/review</code> 就放行，心里完全没底</p></div></div>'
    ),
    steps=["四切片架构合拢位置", "TASK-04 补齐三处可见细节", "合入前的真实工程焦虑"],
)


# ---------- 大改动 Review ----------
scene(
    id="p33",
    segment="大改动 Review",
    label="改了十几个文件跟读不动，大改动怎么 Review",
    title="改了十几个文件跟读不动，大改动怎么 Review？",
    lead="不要按行平均用力：用四层漏斗从外到内筛一遍，把人的精力全部留给那 20% 真正要命的状态和契约",
    html=(
        '<div class="p-grid" style="--n:4;gap:12px">'
        '<div class="p-box" data-role="us" data-reveal="0" style="padding:11px 13px">'
        '<span class="p-tag" data-role="us" style="font-size:15.5px;padding:4px 9px;margin-bottom:6px">L1 · 30 秒</span>'
        '<h3 style="font-size:19.5px;margin:2px 0 6px">审形状与边界</h3>'
        '<p style="font-size:16.5px;line-height:1.36">先看 <code>git diff --stat</code>：禁区零改动、无意外依赖、职责落点对；形状不对直接打回，一行代码不用读</p></div>'
        '<div class="p-box" data-role="tool" data-reveal="0" style="padding:11px 13px">'
        '<span class="p-tag" data-role="tool" style="font-size:15.5px;padding:4px 9px;margin-bottom:6px">L2 · 跑工具</span>'
        '<h3 style="font-size:19.5px;margin:2px 0 6px">审实测输出</h3>'
        '<p style="font-size:16.5px;line-height:1.36">跑校验脚本、三端 <code>lint/build</code> 与核心操作走查，让确定性检查先筛掉 80% 表面错</p></div>'
        '<div class="p-box" data-role="gate" data-reveal="1" style="padding:11px 13px">'
        '<span class="p-tag" data-role="gate" style="font-size:15.5px;padding:4px 9px;margin-bottom:6px">L3 · 精读 20%</span>'
        '<h3 style="font-size:19.5px;margin:2px 0 6px">只盯高风险核心</h3>'
        '<p style="font-size:16.5px;line-height:1.36">人逐行精读状态流（<code>useDiff</code>）、公共契约与上限边界；样板 JSX/样式用浏览器看，不死磕代码行</p></div>'
        '<div class="p-box" data-role="agent" data-reveal="1" style="padding:11px 13px">'
        '<span class="p-tag" data-role="agent" style="font-size:15.5px;padding:4px 9px;margin-bottom:6px">L4 · 反问 AI</span>'
        '<h3 style="font-size:19.5px;margin:2px 0 6px">让它自证假设</h3>'
        '<p style="font-size:16.5px;line-height:1.36">让 Agent 列出改了哪些关键状态、做了哪几条假设、最怕哪出回归，人顺着清单核源码</p></div></div>'
        '<div class="p-bar" data-reveal="2">提交粒度按<b>「可独立验证、可独立回退的完整切片」</b>（如 5.1–5.4 四切片），不为形式硬拆碎 commit</div>'
    ),
    steps=["L1 审形状与 L2 审实测输出", "L3 精读高风险与 L4 反问自证", "按可验证切片控制提交粒度"],
)

scene(
    id="p34",
    segment="大改动 Review",
    label="用 /review 让 AI 帮审代码，怎么抓出它的幻觉",
    title="用 /review 让 AI 帮审代码，怎么抓出它的幻觉？",
    lead="AI Review 能帮你快速扫出盲区，但它也会一本正经地胡说或漏掉业务硬伤，必须拿三要素反查",
    html=(
        '<div class="p-grid" style="--n:3;gap:14px">'
        '<div class="p-box" data-role="gate" data-reveal="0" style="padding:12px 15px">'
        '<div class="p-head"><h3 style="font-size:20.5px">① 误报幻觉</h3><span class="p-tag" data-role="gate" style="font-size:15px;padding:4px 9px">虚空挑刺</span></div>'
        '<p style="font-size:17px;line-height:1.4">只看局部 diff 片段，忽略上游类型守卫或参数约束，凭空编出「这里可能空指针」的假警告</p></div>'
        '<div class="p-box" data-role="agent" data-reveal="0" style="padding:12px 15px">'
        '<div class="p-head"><h3 style="font-size:20.5px">② 漏报盲区</h3><span class="p-tag" data-role="agent" style="font-size:15px;padding:4px 9px">业务失明</span></div>'
        '<p style="font-size:17px;line-height:1.4">擅长挑变量命名和格式，却常看不出跨模块契约违背——比如 <code>c18</code> 漏算 <code>removed</code> 节点上限</p></div>'
        '<div class="p-box" data-role="ctx" data-reveal="1" style="padding:12px 15px">'
        '<div class="p-head"><h3 style="font-size:20.5px">③ 迎合敷衍</h3><span class="p-tag" data-role="ctx" style="font-size:15px;padding:4px 9px">顺话放行</span></div>'
        '<p style="font-size:17px;line-height:1.4">问法带着「帮我看看是不是能合了」，它常只给两条无关痛痒的风格建议，放过状态漏洞</p></div></div>'
        '<div class="p-bar" data-reveal="2">防幻觉三要素：每条意见必须给出<b>「具体文件行号 + 触发输入路径 + 与哪条规则冲突」</b>——AI 是第一道筛子，人做最终裁决</div>'
    ),
    steps=["识破误报幻觉与漏报盲区", "警惕迎合式敷衍放行", "防幻觉三要素与人做最终裁决"],
)


# ---------- 验证尺度 ----------
scene(
    id="p35",
    segment="验证尺度",
    label="是不是每个小改动都要写 23 条验收？防过度验证",
    title="是不是每个小改动都要写 23 条验收？防过度验证",
    lead="学完 SDD 最容易走入另一个极端：把所有细节都焊死在测试和规矩里，改两行样式也要修十个断言",
    html=(
        '<div class="ch5-2col" style="display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:stretch">'
        '<div class="p-box" data-role="ok" data-reveal="0" style="padding:13px 18px">'
        '<div class="p-head"><h3 style="font-size:22px">必须硬保护 · 硬验证</h3><span class="p-tag" data-role="ok">不可妥协</span></div>'
        '<ul class="ch5-mini-list" style="margin-top:8px;gap:8px">'
        '<li><b>不可逆破坏点：</b>原有 <code>/editor</code> 链路无回归、JSON 数据零外发</li>'
        '<li><b>核心纯逻辑与边界：</b><code>src/diff/</code> 算法、子树计数、<code>c18</code> 节点上限</li>'
        '<li><b>关键状态机转换：</b>报错归属、保留上次有效图、首次即错空状态</li>'
        "</ul></div>"
        '<div class="p-box" data-role="gate" data-reveal="1" style="padding:13px 18px">'
        '<div class="p-head"><h3 style="font-size:22px">不要过度保护 · 过度验证</h3><span class="p-tag" data-role="gate">反繁文缛节</span></div>'
        '<div style="display:flex;flex-direction:column;gap:8px;margin-top:8px;font-size:17.5px;line-height:1.4">'
        '<p style="margin:0">• <b>易变 UI 细节：</b>按钮间距、圆角配色，5 秒肉眼在浏览器看比写脆弱断言划算得多</p>'
        '<p style="margin:0">• <b>内部私有实现：</b>别写死内部函数名、私有 state 或 DOM 嵌套层级</p>'
        '<p style="margin:0">• <b>一错加一规：</b>不为一个偶发小错就往规矩里永久叠三条补丁</p>'
        "</div></div></div>"
        '<div class="p-bar" data-reveal="2">一条准绳：<b>行为没变、只换写法它就红，或维护成本高于它拦下的 bug，就是过度保护，果断删</b></div>'
    ),
    steps=["哪些地方必须硬保护", "哪些地方不要过度验证", "判断过度保护的一条准绳"],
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
    lead="对照四层检查各自的覆盖面，看清为什么局部界面跑通不能代替整体验收",
    html=(
        '<div class="p-grid" style="--n:4;gap:14px">'
        '<div class="p-box is-soft" data-role="ctx" data-reveal="0" style="padding:12px 14px">'
        '<span class="p-tag" data-role="ctx">5.1 check-diff</span>'
        '<h3 style="font-size:21px;margin:4px 0">只保纯函数</h3>'
        '<p style="font-size:18px">证明 c01–c13 模型逻辑，不保画布与页面</p></div>'
        '<div class="p-box is-soft" data-role="ctx" data-reveal="0" style="padding:12px 14px">'
        '<span class="p-tag" data-role="ctx">5.2 映射脚本</span>'
        '<h3 style="font-size:21px;margin:4px 0">只保图数据与上限</h3>'
        '<p style="font-size:18px">证明节点结构与 c18 超限，不保网页交互</p></div>'
        '<div class="p-box is-soft" data-role="ctx" data-reveal="1" style="padding:12px 14px">'
        '<span class="p-tag" data-role="ctx">5.3 + 5.4 前半</span>'
        '<h3 style="font-size:21px;margin:4px 0">只保局部界面</h3>'
        '<p style="font-size:18px">nested 上能读摘要和切开关，未覆全量边界</p></div>'
        '<div class="p-box" data-role="gate" data-reveal="1" style="padding:12px 14px">'
        '<span class="p-tag" data-role="gate">5.4 后半必查</span>'
        '<h3 style="font-size:21px;margin:4px 0">整体验收收口</h3>'
        '<p style="font-size:18px">AC-01~23、360px 屏幕尺寸、AC-23、三端构建与 Review</p></div></div>'
        '<div class="p-bar" data-reveal="2">四层检查各司其职、<b>不能互相替代</b>；全套 <code>AC-01~23</code>、三端 <code>lint/build</code> 与分层 Review 全过才算完成</div>'
    ),
    steps=["前两节离线脚本边界", "界面局部接通 vs 全量收口", "四层检查不可互相替代"],
)


# ---------- 自检与交接 ----------
scene(
    id="p39",
    segment="自检与交接",
    label="整体验收对不上预期，该回到哪一层处理",
    title="整体验收对不上预期，该回到哪一层处理？",
    lead="整体验收一旦对不上规则，不靠拍脑袋改期望迁就代码，而是按真实原因分流回到对应层",
    html=(
        '<div class="p-grid" style="--n:3;gap:14px">'
        '<div class="p-box" data-role="tool" data-reveal="0" style="padding:12px 15px">'
        '<span class="p-tag" data-role="tool" style="margin-bottom:6px">① 规则清楚 · 实现偏离</span>'
        '<h3 style="font-size:20px;margin:2px 0 6px">修代码，绝不改期望</h3>'
        '<p style="font-size:17px;line-height:1.4">例：摘要把 <code>c03</code> 祖先算进去变成 5 而不是 3。规格清楚，直接修实现或核对步骤，绝不改期望迁就代码</p></div>'
        '<div class="p-box" data-role="ctx" data-reveal="1" style="padding:12px 15px">'
        '<span class="p-tag" data-role="ctx" style="margin-bottom:6px">② 规则已定 · 漏了案例</span>'
        '<h3 style="font-size:20px;margin:2px 0 6px">先补 AC 与 Tasks</h3>'
        '<p style="font-size:17px;line-height:1.4">例：「只看变化」规则已定，但验收表漏了一组被删子树案例。先补 <code>ACCEPTANCE</code> 与 <code>TASKS</code> 再回归</p></div>'
        '<div class="p-box" data-role="gate" data-reveal="2" style="padding:12px 15px">'
        '<span class="p-tag" data-role="gate" style="margin-bottom:6px">③ 产品行为本身要改</span>'
        '<h3 style="font-size:20px;margin:2px 0 6px">人批同步四层文档</h3>'
        '<p style="font-size:17px;line-height:1.4">例：保留旧结果时要求加可见提示文本（第 6 章 <code>CR-01</code>）。必须由人批准并同步 <code>SPEC → AC → TASKS</code></p></div></div>'
        '<div class="p-bar" data-reveal="2">守住这一条：<b>没有规格缺口就直接验证，不生造问题；确需改产品行为必须由人批准</b></div>'
    ),
    steps=["规则清楚实现偏离：修代码", "规则已定漏案例：补 AC 与 Tasks", "行为要改：人批同步 Spec"],
)

scene(
    id="p40",
    segment="自检与交接",
    label="带着什么进入 5.5",
    title="带着什么进入 5.5？",
    lead="JSON Diff 在第 5 章的开发、分层 Review 与整体验收至此收口，成果将交接给第 6 章",
    html=sketch_recap(
        "大改动收口心法",
        ["四层漏斗先筛形状边界", "/review 必须追问三要素", "只硬保护不可逆高风险"],
        "交接给第 6 章",
        [
            "通过 <code>AC-01~23</code> 的 JSON Diff 与本地检查点",
            "三端 <code>lint/build</code>、分层 Review 与可解释 diff",
            "完整的 <code>CH05_IMPLEMENTATION.md</code>",
        ],
        "下一节 5.5",
        "高频卡点招数与中场复盘",
        "不再写新功能、不设门禁，带走 3 个实战高频招数并校准大项目中场能力坐标",
    ),
    steps=["大改动收口心法", "交接给第 6 章的成果", "进入 5.5 招数与复盘"],
)

lesson.write()
