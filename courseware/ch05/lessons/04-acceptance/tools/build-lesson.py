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
    flow_arrow_svg,
    pop,
    ref,
    repro,
)

lesson = Lesson(
    __file__,
    "5.4",
    "改了一大堆怎么敢用？分层 Review 与整体验收",
    summary="补齐摘要、「只看变化」与状态符号并走完全套验收；重点掌握改了一堆文件怎么按四层漏斗快速 Review、用三要素抓出 /review 假意见，以及哪些检查用脚本锁死、哪些省掉",
    prep=[
        "确认教学分支停在 5.3 检查点，TASK-01~TASK-03 已完成且共享包已最新 build",
        "启动 pnpm dev:www（开发环境上限 2000），准备浏览器 360px 窄屏、Network 面板与灰度检查",
        "编辑器打开 ACCEPTANCE.md（AC-01~AC-23）、TASKS.md（TASK-04）与全部 20 组素材（含 c23-single-input）",
        "确认网络/代理可访问 Google Fonts，避免 pnpm --filter www build 时 next/font 拉字体报错",
    ],
)
scene = lesson.scene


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
    lead="5.4 一边把摘要、筛选和状态符号补全，一边正面解决三件烦心事：十几个文件怎么审、AI 审查怎么抓假意见、检查做多重才不累",
    html=cover_handoff(
        4,
        "5.1–5.3 已就位",
        "模型、合并图与 /diff 双输入都已跑通",
        "界面还差差异摘要、「只看变化」开关与符号定稿；前几步攒下来，已经横跨共享包与网页端十几个文件",
        "5.4 要拿下三件事",
        [
            "功能收尾：补齐摘要、筛选、去掉颜色也能认出的符号（<code>AC-21</code>）与三端回归",
            "大改动 Review：<b>四层漏斗快速审法</b>，外加用三要素抓出 <code>/review</code> 假意见",
            "拿捏检查力度：分清<b>不能出事的硬检查</b>与<b>多此一举的过度检查</b>，发现问题按层级找源头",
        ],
    ),
    steps=["本章位置", "5.1–5.3 已就位", "5.4 要拿下三件事"],
)


# ---------- 收尾锚点 ----------
scene(
    id="p32",
    segment="收尾锚点",
    label="收尾只补三处界面细节，为什么现在还不敢直接合",
    title="收尾只补三处细节，为什么现在还不敢直接合？",
    lead="TASK-04 本身只补三块小东西，但前四步攒下跨两包十几个文件的改动量，从头读到尾早就看不动了",
    html=(
        diff_arch(active="ui", done=("model", "graph", "input"), reveal=0)
        + '<div class="ch5-2col" style="display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:stretch">'
        '<div class="p-set" data-role="ctx" data-reveal="1" style="padding:9px 14px">'
        '<h3 style="font-size:19px;margin:0 0 6px">TASK-04 只补这三处细节</h3>'
        '<div class="p-items" style="gap:5px">'
        '<div class="p-item" style="font-size:15.5px;padding:4px 10px"><b>差异摘要：</b>只数直接改动（<code>c03</code> 算 3 不算 5），不抢做 <code>REQ-036</code></div>'
        '<div class="p-item" style="font-size:15.5px;padding:4px 10px"><b>只看变化：</b>保留必要父节点与 <code>removed</code>，切开关不改数字</div>'
        '<div class="p-item" style="font-size:15.5px;padding:4px 10px"><b>符号定稿：</b>灰度下也能辨认四状态（<code>AC-21</code>），不写 <code>CR-01</code></div>'
        "</div></div>"
        '<div class="p-box" data-role="gate" data-reveal="2" style="padding:10px 16px;display:flex;flex-direction:column;justify-content:space-between;gap:6px">'
        '<div><div class="p-head" style="margin-bottom:4px"><h3 style="font-size:20px">合进主线前最真实的纠结</h3><span class="p-tag" data-role="gate">不敢拍板</span></div>'
        '<p class="p-big" style="font-size:23px;color:#A8350F">4 步累积 · 跨 2 个包 · 十几个文件</p></div>'
        '<div class="ch5-miss-chips">'
        '<span class="p-chip" data-role="gate" style="font-size:14.5px">✗ 逐行硬读早看花眼</span>'
        '<span class="p-chip" data-role="gate" style="font-size:14.5px">✗ 硬拆小提交反割裂</span>'
        '<span class="p-chip" data-role="gate" style="font-size:14.5px">✗ 全信 AI 总结心里虚</span>'
        "</div></div></div>"
    ),
    steps=["UI 收尾在架构里的位置", "TASK-04 要补的三处细节", "十几个文件改完后不敢签字的痛点"],
)


# ---------- 大改动 Review ----------
scene(
    id="p33",
    segment="大改动 Review",
    label="改了十几个文件硬读不动，大改动怎么 Review",
    title="改了十几个文件硬读不动，大改动怎么 Review？",
    lead="别在十几个文件里平均用力：按四层漏斗从粗到细筛一遍，把人的眼力全留给最关键那 20% 核心规则",
    html=(
        '<div class="ch5-funnel ch5-keep-lit">'
        '<div class="ch5-funnel-row" data-reveal="0">'
        '<div class="ch5-funnel-well"><div class="ch5-funnel-tier ch5-stamp-drop" data-role="us" style="--w:100%;--delay:0.04s">'
        '<strong>L1 · 30 秒看形状</strong><span>扫 <code>git diff --stat</code> · 有没有碰禁区或加包</span></div></div>'
        f'<div class="ch5-branch-arr">{flow_arrow_svg("p33-1", "#243042", "0.08s", width=26)}</div>'
        '<div class="ch5-funnel-out" data-role="us"><b>形状不对直接打回</b>，代码一行不读</div></div>'
        '<div class="ch5-funnel-row" data-reveal="0">'
        '<div class="ch5-funnel-well"><div class="ch5-funnel-tier ch5-stamp-drop" data-role="tool" style="--w:84%;--delay:0.12s">'
        '<strong>L2 · 跑工具先筛</strong><span>校验脚本 + 三端 <code>lint/build</code> + 页面走查</span></div></div>'
        f'<div class="ch5-branch-arr">{flow_arrow_svg("p33-2", "#2F6FED", "0.14s", width=26)}</div>'
        '<div class="ch5-funnel-out" data-role="tool">自动工具先帮你拦掉 <b>80% 表面错</b></div></div>'
        '<div class="ch5-funnel-row" data-reveal="1">'
        '<div class="ch5-funnel-well"><div class="ch5-funnel-tier ch5-stamp-drop" data-role="gate" style="--w:68%;--delay:0.20s">'
        '<strong>L3 · 精读 20% 核心</strong><span>只盯死状态切换、计数规则与上限逻辑</span></div></div>'
        f'<div class="ch5-branch-arr">{flow_arrow_svg("p33-3", "#D9481C", "0.20s", width=26)}</div>'
        '<div class="ch5-funnel-out" data-role="gate">按钮间距与样式<b>去浏览器看</b>，别在源码死磕</div></div>'
        '<div class="ch5-funnel-row" data-reveal="1">'
        '<div class="ch5-funnel-well"><div class="ch5-funnel-tier ch5-stamp-drop" data-role="agent" style="--w:54%;--delay:0.28s">'
        '<strong>L4 · 反问 AI 自证</strong><span>追问假设与最怕哪一处改崩</span></div></div>'
        f'<div class="ch5-branch-arr">{flow_arrow_svg("p33-4", "#6D28D9", "0.26s", width=26)}</div>'
        '<div class="ch5-funnel-out" data-role="agent">顺着回答<b>定向抽看对应源码</b></div></div>'
        "</div>"
        '<div class="p-bar" data-reveal="2" style="padding:8px 18px;font-size:19.5px">提交拆分原则：按<b>「能单独跑通、能单独撤回的小功能块」</b>（5.1–5.4），别为了凑数强拆碎 commit</div>'
    ),
    steps=["L1 先看形状与 L2 工具先筛 80% 错", "L3 精读 20% 核心逻辑与 L4 反问自证", "按可单独验证和撤回的小功能块提交"],
)


scene(
    id="p34",
    segment="大改动 Review",
    label="用 /review 让 AI 帮审代码，怎么抓出它的假意见",
    title="用 /review 让 AI 帮审代码，怎么抓出它的假意见？",
    lead="把 /review 常吐出来的三种假把式摆到桌面上：AI 只是先帮你过第一遍，真伪全靠三要素当场验",
    html=(
        '<div class="ch5-spot-wrap ch5-keep-lit">'
        '<div class="ch5-spot-row" data-reveal="0">'
        '<div class="ch5-quote-bubble" data-role="agent" style="font-size:16px;padding:8px 13px">'
        '<q>“这里 <code>node.path</code> <em>没有判空</em>，运行时可能抛 TypeError”</q></div>'
        '<div class="ch5-spot-mid"><span class="p-chip" data-role="gate" style="font-size:14.5px">✗ 瞎报空错</span>'
        + flow_arrow_svg("p34-1", "#D9481C", "0.10s", width=92)
        + '</div><div class="ch5-spot-truth ch5-stamp-drop" style="--delay:0.12s"><b>真相：</b>只扫了眼前几行 diff，没看上游类型已经收窄，纯属虚空挑刺</div></div>'
        '<div class="ch5-spot-row" data-reveal="0">'
        '<div class="ch5-quote-bubble" data-role="agent" style="font-size:16px;padding:8px 13px">'
        '<q>“建议把变量 <code>cnt</code> <em>重命名为 count</em> 以提升可读性”</q></div>'
        '<div class="ch5-spot-mid"><span class="p-chip" data-role="gate" style="font-size:14.5px">✗ 抓小放大却漏真虫</span>'
        + flow_arrow_svg("p34-2", "#D9481C", "0.22s", width=92)
        + '</div><div class="ch5-spot-truth ch5-stamp-drop" style="--delay:0.24s"><b>真相：</b>盯着变量名字小题大做，却漏掉 <code>c18</code> 少算 <code>removed</code> 节点上限</div></div>'
        '<div class="ch5-spot-row" data-reveal="1">'
        '<div class="ch5-quote-bubble" data-role="agent" style="font-size:16px;padding:8px 13px">'
        '<q>“整体结构很清晰，<em>微调两处注释</em>后即可合入”</q></div>'
        '<div class="ch5-spot-mid"><span class="p-chip" data-role="gate" style="font-size:14.5px">✗ 顺嘴敷衍放行</span>'
        + flow_arrow_svg("p34-3", "#D9481C", "0.34s", width=92)
        + '</div><div class="ch5-spot-truth ch5-stamp-drop" style="--delay:0.36s"><b>真相：</b>顺着你乐观的提问直接说好话，放过状态切换没清空的坑</div></div>'
        "</div>"
        '<div class="p-bar" data-reveal="2" style="padding:8px 18px;font-size:19px">抓假意见三要素：每条评论必须给出<b>① 文件行号 + ② 触发输入路径 + ③ 撞了哪条规则</b>，拿不出就存疑核源码</div>'
    ),
    steps=["拆穿瞎报空错与抓小放大漏大 bug", "拆穿顺嘴说好话的敷衍放行", "必须拿出三要素才信，拍板权始终在人"],
)


# ---------- p34a evidence-scene: OpenAI Codex /review ----------
scene(
    id="p34a",
    segment="大改动 Review",
    layout="evidence-scene",
    label="一手文档看清 /review 到底干了什么",
    title="/review 只是只读初筛，不替你担责",
    lead="输入 /review 后，Codex 会另起一位不碰工作区的独立审查员，对比 diff 按优先级列问题——它是高效率初筛器，最后拍板还得按三要素看源码",
    html=(
        '<div class="p-shot" style="--shot-h:145px" data-reveal="0">'
        '  <div class="p-page">'
        '    <div class="p-page-bar"><i></i><i></i><i></i>learn.chatgpt.com · OpenAI Codex · 官方文档</div>'
        '    <img src="external/openai-codex-code-review.png" alt="OpenAI Codex 官方文档说明 /review 会起用只读审查员扫描选中 diff 并输出优先级建议">'
        '  </div>'
        '  <p class="p-shot-note">一句话记住：/review 专门替你扫一遍大改动、排个轻重顺序，但不能拿它一句「可以合了」当最终合格证</p>'
        '</div>'
    ),
    refs=[
        ref(
            "OpenAI Codex Code Review 官方说明",
            "https://learn.chatgpt.com/docs/code-review",
            "官方文档",
        )
    ],
    steps=["看 Codex 官方文档原话：明确 /review 是无改动的初筛助手"],
)


# ---------- 检查力度 ----------
scene(
    id="p35",
    segment="检查力度",
    label="是不是改一点点都要写 23 条验收？防止检查过头",
    title="是不是改一点点都要写 23 条验收？别查过头",
    lead="把力气用在刀刃上：哪些地方必须靠自动脚本死守，哪些靠肉眼在浏览器看 5 秒更划算",
    html=(
        '<div class="p-matrix ch5-matrix ch5-keep-lit" style="--n:3">'
        '<div class="is-head"><span>改动部位</span><span class="p-c">自动脚本查</span><span class="p-c">肉眼看</span><span class="p-c">不锁死</span><span>这样选的原因</span></div>'
        "<div>"
        + _matrix_row(0, "is-key", "<code>/editor</code> 与禁止外发", "fit", "lack", "lack", "老页面不能改坏，隐私也不能漏")
        + "</div><div>"
        + _matrix_row(0, "", "<code>src/diff/</code> 与 <code>c18</code> 上限", "fit", "lack", "lack", "纯计算规则，脚本跑一遍又快又准")
        + "</div><div>"
        + _matrix_row(0, "", "报错留旧图 / 首次空态", "fit", "fit", "lack", "界面状态切换，脚本配浏览器走查")
        + "</div><div>"
        + _matrix_row(1, "", "按钮间距、圆角与颜色", "over", "fit", "lack", "肉眼 5 秒看清，写死像素断言极易误报")
        + "</div><div>"
        + _matrix_row(1, "", "内部函数名与 DOM 层级", "over", "lack", "fit", "只要一换写法测试就红，纯粹自找麻烦")
        + "</div>"
        '<div class="p-legend" data-reveal="1">'
        '<span><i data-mk="fit"></i> 刚好</span>'
        '<span><i data-mk="over"></i> 查过头了</span>'
        '<span><i data-mk="lack"></i> 还不够</span>'
        "<b>按出错后果选检查方式</b></div></div>"
        '<div class="p-bar" data-reveal="2" style="padding:8px 18px;font-size:19px">一条删减铁律：<b>功能根本没坏、换个内部写法测试却亮红灯，或写测试比修 bug 还费劲，就是查过头了，果断删</b></div>'
    ),
    steps=["前三行出事成本高，必须死守脚本或双保险", "后两行不要写死断言为难自己", "一条大白话删减标准"],
)


# ---------- p35a evidence-scene: Martin Fowler Guides and Sensors ----------
scene(
    id="p35a",
    segment="检查力度",
    layout="evidence-scene",
    label="行业一线归纳：脚本算 vs 大模型猜的分工边界",
    title="确定的规则交给脚本，别都丢给 AI 审",
    lead="Birgitta Böckeler 把工程里的自动检验分成两类：确定性脚本毫秒级出结果且百分百稳定；大模型评审（LLM-as-judge）又慢又不稳定，只适合审需要理解语义的事",
    html=(
        '<div class="p-shot" style="--shot-h:210px" data-reveal="0">'
        '  <div class="p-page">'
        '    <div class="p-page-bar"><i></i><i></i><i></i>martinfowler.com · Birgitta Böckeler · 2026-04-02</div>'
        '    <img src="external/fowler-guides-sensors.png" alt="Martin Fowler 文章中关于确定性计算检查与大模型推理检查区别的原文截图">'
        '  </div>'
        '  <p class="p-shot-note">看清区别：能跑单测、linter 和边界脚本解决的规则，永远比让 AI 用嘴巴审一遍更稳更快更省钱</p>'
        '</div>'
    ),
    refs=[
        ref(
            "Martin Fowler: Harness engineering for coding agent users",
            "https://martinfowler.com/articles/harness-engineering.html",
            "权威工程文章",
        )
    ],
    steps=["看 Birgitta Böckeler 原文：把确定的交给脚本，把需要语境的才交给 AI 审"],
)


# ---------- 整体验收 ----------
scene(
    id="p36",
    segment="整体验收",
    label="实操演练 1：发出 TASK-04 收尾与整体验收请求（待录制填入）",
    title="实操演练 1：发出 TASK-04 收尾与整体验收请求",
    lead="录制时在 5.3 检查点上发出补摘要、只看变化与去色可辨符号的请求，跑完把实况补进下方",
    html=(
        '<div class="ch5-step-flow" data-reveal="0">'
        '<div class="ch5-step-box" style="--c:#2F6FED" data-reveal="0">'
        '<div class="ch5-step-badge"><i>1</i>站稳 5.3 起点</div>'
        '<p>确认 5.3 双输入已提交，准备切入最后一段界面收尾</p>'
        '</div>'
        f'<div class="ch5-step-arr" data-reveal="0">{flow_arrow_svg("p36-a", "#2F6FED", "0.08s")}</div>'
        '<div class="ch5-step-box" style="--c:#D9481C" data-reveal="0">'
        '<div class="ch5-step-badge"><i>2</i>发 TASK-04 指令</div>'
        '<p>补摘要计数、只看变化开关，以及灰度可辨符号（AC-21）</p>'
        '</div>'
        f'<div class="ch5-step-arr" data-reveal="1">{flow_arrow_svg("p36-b", "#15803D", "0.14s")}</div>'
        '<div class="ch5-step-box" style="--c:#15803D" data-reveal="1">'
        '<div class="ch5-step-badge"><i>3</i>进四层核查</div>'
        '<p><span class="ch5-pending-tag">待录制实跑后填入</span><br>贴出实际发出指令与改出 diff</p>'
        '</div>'
        '</div>'
        '<div class="p-bar is-light" data-reveal="1" style="padding:8px 16px;font-size:18px">'
        '<span class="ch5-pending-tag">待录制实跑后填入</span>　待现场录屏跑通 TASK-04 后，把真实 Prompt 文本与修改清单补充进来'
        '</div>'
    ),
    repro=repro(
        [
            ("确认停在 5.3 检查点且工作区干净", "git status --short --untracked-files=all"),
            ("TASK-04 生成完毕立刻拉形状", "git diff --stat"),
        ],
        note="实际 TASK-04 Prompt 与生成记录待录屏后回填",
        label="复现：5.4 TASK-04 实操核对命令",
    ),
    steps=["带看 TASK-04 实操三步骨架：站稳起点、发出请求、准备核查", "标记真实实跑日志待录制完成后填入"],
)


scene(
    id="p37",
    segment="整体验收",
    label="实操演练 2：四层漏斗、排幻觉与三端构建实测（待录制填入）",
    title="实操演练 2：四层漏斗扫 diff、抓假意见与三端构建",
    lead="录制现场演示完四层审查、核查 /review 评论与全量 AC-01~23 构建后，把真实输出写进三栏",
    html=(
        '<div class="ch5-verify-grid is-3col">'
        '<div class="ch5-verify-col" style="--c:#243042" data-reveal="0">'
        '<div class="ch5-verify-badge"><i>1</i>四层漏斗看 diff</div>'
        '<p><span class="ch5-pending-tag">待录制实跑后填入</span></p>'
        '<p>记录 L1~L4 现场走查范围：哪些一眼跳过，哪些逐行精读</p>'
        '</div>'
        '<div class="ch5-verify-col" style="--c:#2F6FED" data-reveal="0">'
        '<div class="ch5-verify-badge"><i>2</i>/review 三要素验真</div>'
        '<p><span class="ch5-pending-tag">待录制实跑后填入</span></p>'
        '<p>填写真实挑出的误报 / 真问题，核对行号、输入与规格条</p>'
        '</div>'
        '<div class="ch5-verify-col" style="--c:#176B53" data-reveal="0">'
        '<div class="ch5-verify-badge"><i>3</i>AC-01~23 与三端构建</div>'
        '<p><span class="ch5-pending-tag">待录制实跑后填入</span></p>'
        '<p>记录三端 <code class="p-mono">lint / build</code>、360px 窄屏与全套走查结果</p>'
        '</div>'
        '</div>'
        '<div class="p-bar is-light" data-reveal="1" style="padding:8px 16px;font-size:18px">'
        '<span class="ch5-pending-tag">待录制实跑后填入</span>　本页三栏结果待正式录屏实测后原样回填，不预先编造测试通过记录'
        '</div>'
    ),
    steps=["说明四层审查、/review 排假与全量构建的三栏检验位", "标记实跑证据待录制后补填，接着看逐级验收台阶"],
)


scene(
    id="p38",
    segment="整体验收",
    label="摘要和开关都能点了，就算整章做完了吗",
    title="摘要和开关都能点了，就算整章做完了吗？",
    lead="每一级检验只管得住它自己那一级：底下一两关绿了，不代表顶层整体验收就过关了",
    html=(
        '<div class="ch5-stairs-wrap ch5-keep-lit">'
        '<div class="p-stairs" style="--n:4;--rise:22px">'
        '<div class="p-stair" style="--i:0" data-reveal="0">'
        '<div class="p-box is-soft" data-role="ctx"><h3>5.1 · 纯函数</h3>'
        '<p><code>check-diff</code> 只保 c01–c13 计算对不对，不保画图与页面</p></div></div>'
        '<div class="p-stair" style="--i:1" data-reveal="0">'
        '<div class="p-box is-soft" data-role="ctx"><h3>5.2 · 映射与上限</h3>'
        '<p>映射脚本只保节点和 <code>c18</code> 上限，不管网页交互</p></div></div>'
        '<div class="p-stair" style="--i:2" data-reveal="1">'
        '<div class="p-box is-soft" data-role="ctx"><h3>5.3 + 5.4 前半</h3>'
        '<p>能用样例看到摘要、切换开关，还没测遍全部边界与窄屏</p></div></div>'
        '<div class="p-stair" style="--i:3" data-reveal="1">'
        '<span class="p-here">这级才算全过</span>'
        '<div class="p-box" data-role="gate"><h3>5.4 后半 · 整体验收</h3>'
        '<p><code>AC-01~23</code>、360px 窄屏、<code>AC-23</code>、三端构建加 Review</p></div></div>'
        '<div class="p-bar p-base" data-reveal="2">四级检查一层叠一层、<b>谁也替不了谁</b>；全部跑过才算交出第 5 章成品</div>'
        "</div></div>"
    ),
    steps=["前两级离线脚本只能保局部", "局部点通不等于全量边界全通", "四级层层叠加、缺一不可"],
)


# ---------- 自检与交接 ----------
scene(
    id="p39",
    segment="自检与交接",
    label="验收发现和预期对不上，该回哪一层改",
    title="验收发现和预期对不上，该回哪一层改？",
    lead="碰到问题别图省事去改测试期望迁就烂代码：先看清问题出在实现、漏了案例，还是产品规则真要变",
    html=(
        '<div class="ch5-branch-grid ch5-keep-lit">'
        '<div class="ch5-branch-root" data-role="us" data-reveal="0">'
        '<h3>验收发现偏差</h3>'
        '<p>先拿定好的 Spec 当尺子，分清问题出在哪</p></div>'
        '<div class="ch5-branch-fork" data-reveal="1">'
        '<svg viewBox="0 0 46 210" preserveAspectRatio="none" aria-hidden="true">'
        '<path class="ch5-draw-unit" pathLength="1" style="--delay:0.06s" d="M 2 105 L 18 105 L 18 32 L 44 32" fill="none" stroke="#0F8A7A" stroke-width="2.6" stroke-linecap="round"/>'
        '<path class="ch5-draw-unit" pathLength="1" style="--delay:0.18s" d="M 2 105 L 44 105" fill="none" stroke="#9C8B66" stroke-width="2.6" stroke-linecap="round"/>'
        '<path class="ch5-draw-unit" pathLength="1" style="--delay:0.30s" d="M 2 105 L 18 105 L 18 178 L 44 178" fill="none" stroke="#D9481C" stroke-width="2.6" stroke-linecap="round"/>'
        "</svg></div>"
        '<div class="ch5-branch-lanes" style="gap:7px">'
        '<div class="ch5-branch-lane" data-role="tool" data-reveal="0" style="padding:8px 13px">'
        '<div class="ch5-branch-cond"><strong>① 规则清楚 · 代码写偏</strong><small>例：摘要把祖先算成 5 非 3</small></div>'
        '<div class="ch5-branch-arr">→</div>'
        '<div class="ch5-branch-step">老实改代码或核对操作步骤</div>'
        '<div class="ch5-branch-arr">→</div>'
        '<div class="ch5-branch-out" style="--c:#0F8A7A">绝不偷改验收标准</div></div>'
        '<div class="ch5-branch-lane" data-role="ctx" data-reveal="1" style="padding:8px 13px">'
        '<div class="ch5-branch-cond"><strong>② 规则定了 · 漏了案例</strong><small>例：筛选漏测被删子树</small></div>'
        '<div class="ch5-branch-arr">→</div>'
        '<div class="ch5-branch-step">先补 <code>ACCEPTANCE</code> 与 <code>TASKS</code></div>'
        '<div class="ch5-branch-arr">→</div>'
        '<div class="ch5-branch-out" style="--c:#9C8B66">补齐测试再过一遍</div></div>'
        '<div class="ch5-branch-lane" data-role="gate" data-reveal="2" style="padding:8px 13px">'
        '<div class="ch5-branch-cond"><strong>③ 产品行为真要变</strong><small>例：保留旧图加提示（<code>CR-01</code>）</small></div>'
        '<div class="ch5-branch-arr">→</div>'
        '<div class="ch5-branch-step">按级改 <code>SPEC → AC → TASKS</code></div>'
        '<div class="ch5-branch-arr">→</div>'
        '<div class="ch5-branch-out" style="--c:#D9481C">必须由人点头批准</div></div>'
        "</div></div>"
        '<div class="p-bar" data-reveal="2" style="padding:8px 18px;font-size:19px">底线只有一条：<b>文档和规格没缺口就直接测、绝不生造需求；真想改产品行为必须人点头</b></div>'
    ),
    steps=["路线 ①：规则清楚只修代码", "路线 ②：漏了测试样本先补 AC 与 Tasks", "路线 ③：要改产品行为必须人拍板"],
)


scene(
    id="p40",
    segment="自检与交接",
    label="带着什么进入 5.5",
    title="带着什么进入 5.5？",
    lead="JSON Diff 在第 5 章的开发、分层 Review 与整体验收全部交卷，下一步进第 6 章前先轻松收尾",
    html=(
        '<div class="ch5-p20-top">'
        '<div class="ch5-p20-pin" data-reveal="0">'
        '<div class="ch5-takeaway-card"><span class="ch5-takeaway-pin">大改动验收心法</span>'
        '<p>四层漏斗先筛边界<br>三要素验出假意见</p></div></div>'
        '<div class="ch5-p20-exits" data-reveal="1"><h3>交接给第 6 章的成品</h3>'
        '<ul class="p-exits">'
        '<li class="is-pass"><span>通过 <code>AC-01~23</code> 的 JSON Diff 与本地检查点</span></li>'
        '<li class="is-pass"><span>三端 <code>lint/build</code>、分层 Review 与看得懂的 diff</span></li>'
        '<li class="is-pass"><span>写全的 <code>CH05_IMPLEMENTATION.md</code></span></li>'
        "</ul></div></div>"
        '<div class="ch5-route-box" data-reveal="2">'
        '<div class="ch5-route-label"><span class="p-tag" data-role="tool">下一站 5.5</span>'
        '<span>不再加新功能、不加新测试题，轻松带走 4 个日常救场招数并算清楚你现在学到哪了</span></div>'
        '<div class="p-bar is-light" style="padding:8px 16px;font-size:18.5px">核心预告：<b><code>/side</code> 保主线干净 · <code>/fork</code> 平行试错 · 截半成品图改 UI · 只读参谋写 Prompt · 中场能力定位</b></div>'
        "</div>"
    ),
    steps=["大改动验收心法", "交接给第 6 章的完整成品", "进入 5.5 招数与中场复盘"],
)

lesson.write()
