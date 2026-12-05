#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""5.4 功能做完了怎么敢合？整体验收与 AI Review：页面源，生成 lesson.js。"""
import sys
from html import escape
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "tools"))
from lessonkit import (  # noqa: E402
    Lesson,
    chapter_map,
    diff_arch,
    flow_arrow_svg,
    pop,
    ref,
    repro,
    teach,
)

lesson = Lesson(
    __file__,
    "5.4",
    "功能做完了怎么敢合？整体验收与 AI Review",
    summary="先补完 TASK-04 最后三处界面并走完全部验收，再看随手跑 /review 为啥心里没底，用四步把 AI 审查用准才敢合进主线",
    prep=[
        "确认教学分支停在 5.3 检查点（feat/ch05-03-b），TASK-01~TASK-03 已完成且共享包已最新 build",
        "启动 pnpm dev:www（开发环境上限 2000），准备浏览器 360px 窄屏、Network 面板与黑白对比检查",
        "编辑器打开 docs/specs/SPEC.md、ACCEPTANCE.md（AC-01~AC-23）、TASKS.md（TASK-04）与全套 20 组素材",
        "准备两段终端演示：1）在实现完成分支直接裸跑 /review 展示噪音与漏报；2）新开只读窗口带上规范对照 course/ch04-baseline 重审整分支",
        "确认网络/代理可访问 Google Fonts，避免 pnpm --filter www build 时 next/font 拉字体报错",
    ],
)
scene = lesson.scene


PROMPT_TASK04 = """请先阅读 docs/specs/TASKS.md 的 §0（全程禁止改动）、§4（TASK-04）、§5（Draft 边界）和 §6（非目标），以及 SPEC.md、ACCEPTANCE.md（AC-01~AC-23）与 docs/specs/fixtures/。

只完成 TASK-04，在已有 /diff 页面上补齐最后三处收尾并走完全套功能验收：
1. 允许改动范围：仅修改 apps/www/src/pages/diff.tsx、apps/www/src/features/diff/**、apps/www/src/store/useDiff.ts 与必要的样式，补齐差异摘要区、「只看变化」开关和去色可辨的状态符号（AC-21）。
2. 严禁触碰单输入 6 个禁区文件（editor.tsx、features/editor/**、useFile.ts、useJson.ts、parser.ts、JSONCrackComponent.tsx）；严禁复用带外链的 NotSupported.tsx；不引入新依赖。
3. 本次不做清单：不抢做按状态分类统计（REQ-036）、不做点击节点查看新旧值（REQ-034）、不实现隐藏内容二次展开（REQ-033）、不提前添加第 6 章的「当前展示上次有效结果」提示语（CR-01）。
4. 关键界面验收点：
   - c03-nested 差异摘要显示为 3（不是 5）；c06-subtree 差异数为 2
   - 打开「只看变化」时保留 /user 父节点与 removed 节点，差异数保持 3；关闭后恢复全部节点
   - 灰度模式下仅靠符号与文字可区分 added / removed / changed / unchanged（AC-21）
   - 2000 节点上限生效且无外部产品升级外链（c17、c18 含 removed 节点判超限，c19 正常）
   - 加完新组件后重测 360px 窄屏不溢出、切换开关时 Network 无 JSON 外发（AC-20），走完 AC-01~23 与单输入 5 条老链路回归。

完成后运行共享包构建与三端 lint/build（pnpm --filter jsoncrack-react build && pnpm --filter www lint && pnpm --filter www build && pnpm --filter vscode lint），并输出 git diff --stat。"""


PROMPT_AI_REVIEW = """请作为只读代码审查员，对照第 4 章规范基线审阅当前分支的完整改动（仅输出审查报告，不要修改任何文件）。

审查范围与对照命令：
- 运行 git diff --stat course/ch04-baseline...HEAD 与 git diff course/ch04-baseline...HEAD
- 对照 docs/specs/SPEC.md（Approved 规则）、ACCEPTANCE.md（AC-01~AC-23）与 TASKS.md §0 禁区清单。

审查重点（跳过变量命名、代码风格等无关紧要的挑刺）：
1. 6 个单输入禁区文件与 NotSupported.tsx 是否存在任何越界改动，是否引入未批准依赖；
2. 差异计算（含 null 与键换序）、2000 节点上限（含 removed 计数）、双输入错误留旧图、差异摘要与「只看变化」是否存在边界漏判或状态未清空；
3. 是否抢做了未批准的 Draft 项（REQ-033~036）或第 6 章的 CR-01 提示语。

输出格式强制要求：
- 每条意见必须同时给出：① 文件名与行号、② 具体的触发输入或操作路径、③ 违背的 SPEC / AC 条款编号，以及严重度（Blocking / Warning）。
- 拿不出以上三要素的内容不要写入；如果没有发现真实阻塞项，请明确写「未发现 Blocking 问题」，不要硬凑建议。"""


# ---------- 开篇 ----------
scene(
    id="p31",
    segment="开篇",
    layout="lesson-cover",
    label="功能做完了怎么敢合？整体验收与 AI Review",
    title="功能做完了，怎么才敢合入？",
    lead="先补齐最后三处界面、走完所有功能验收，再把整分支 AI Review 真正做扎实",
    html=(
        chapter_map(4)
        + '<div style="display:flex;flex-direction:column;gap:10px">'
        '<div class="ch5-p21-bridge" data-reveal="1">'
        '<span class="p-tag" data-role="ctx">5.1–5.3 已做好</span>'
        '<span><b>算差异、画图和 /diff 双输入都通了</b>；只差三处界面收尾，但前前后后已经动了十几个文件</span>'
        "</div>"
        '<div class="ch5-p21-goals-wrap" data-reveal="2">'
        '<div class="ch5-p21-goals-head">'
        '<span class="p-tag" data-role="us">5.4 按顺序干两件事</span>'
        "<span>先彻底做完并验过功能 → 再把 AI 审查真正用准</span>"
        "</div>"
        '<div class="ch5-p31-flow">'
        '<div class="ch5-p21-card" data-role="ok">'
        '<span class="ch5-p21-num">01 · 先做完并验透</span>'
        "<h3>补齐 TASK-04，走完全部验收</h3>"
        "<p>把差异摘要、开关和黑白符号接上去，再走完 23 条验收、老页面回归和三端构建</p>"
        "</div>"
        f'<div class="ch5-step-arr">{flow_arrow_svg("p31-a1", "#15803D", "0.12s", width=34)}</div>'
        '<div class="ch5-p21-card" data-role="agent">'
        '<span class="ch5-p21-num">02 · 再把 AI Review 做好</span>'
        "<h3>从裸跑翻车到靠谱审查</h3>"
        "<p>先看随手敲 /review 为啥心里没底，再学四步做法让 AI 真正帮你查出真问题</p>"
        "</div>"
        "</div></div></div>"
    ),
    steps=["本章位置", "5.1–5.3 已做好", "5.4 按顺序干两件事"],
)


# ---------- TASK-04 与全量验收 ----------
scene(
    id="p32",
    segment="TASK-04 与全量验收",
    label="TASK-04 只差哪三处？动手前先划死边界",
    title="TASK-04 只差三处细节？先划清边界",
    lead="接上最后三处界面细节，同时按住不提前做第 6 章和没定下来的功能",
    html=(
        '<div style="display:flex;flex-direction:column;gap:7px">'
        + diff_arch(active="ui", done=("model", "graph", "input"), reveal=0)
        + '<div class="ch5-p22-grid">'
        '<div class="ch5-p22-col" data-reveal="1" style="gap:4px">'
        '<div class="ch5-p22-col-head"><span class="p-tag" data-role="ok">① 这次只补这三处</span><span>接完就收工</span></div>'
        '<div class="ch5-p22-sub" style="--c:#15803D;--cl:#F2FBF4;--ct:#11652F;flex:1;justify-content:center;padding:4px 9px">'
        '<div class="p-items" style="gap:3px">'
        '<div class="p-item" style="font-size:14.5px;padding:2px 8px"><b>差异摘要：</b>只数直接改动（<code>c03</code> 算 3，<code>c06</code> 算 2）</div>'
        '<div class="p-item" style="font-size:14.5px;padding:2px 8px"><b>只看变化：</b>留住父节点和删掉的项，数字不变</div>'
        '<div class="p-item" style="font-size:14.5px;padding:2px 8px"><b>状态符号：</b>变成黑白也能靠符号和字认出来</div>'
        "</div></div></div>"
        f'<div class="ch5-step-arr" data-reveal="1">{flow_arrow_svg("p32-a1", "#243042", "0.12s", width=28)}</div>'
        '<div class="ch5-p22-col" data-reveal="2" style="gap:4px">'
        '<div class="ch5-p22-col-head"><span class="p-tag" data-role="gate">② 同时划死三条不做</span><span>越到最后越别手滑</span></div>'
        '<div class="ch5-p22-sub" style="--c:#D9481C;--cl:#FFF6F3;--ct:#A8350F;flex:1;justify-content:center;padding:4px 9px">'
        '<div class="p-items" style="gap:3px">'
        '<div class="p-item" style="font-size:14.5px;padding:2px 8px"><b>老文件零触碰：</b>六个老页面和带外链提示一行不碰</div>'
        '<div class="p-item" style="font-size:14.5px;padding:2px 8px"><b>不做未定样式：</b>不提前加分类计数和点节点看详情</div>'
        '<div class="p-item" style="font-size:14.5px;padding:2px 8px"><b>不抢第 6 章：</b>不加「当前展示上次有效结果」提示语</div>'
        "</div></div></div></div>"
        '<div class="ch5-foot-dock" data-reveal="2">'
        '<div class="p-bar is-light" style="padding:5px 14px;font-size:16.5px">收尾一样要写死不做清单，别临门一脚顺手改坏老页面</div>'
        + pop(
            "TASK-04 带边界参考 Prompt（按自己规格编号调整）",
            "查看 TASK-04 Prompt",
            '<div class="p-code ch5-code"><div class="p-code-head"><span>TASK-04 带护栏指令示例</span><span>只改 Diff 视图</span></div>'
            f'<pre style="white-space:pre-wrap;font-size:14px;line-height:1.45">{escape(PROMPT_TASK04)}</pre></div>',
        )
        + "</div></div>"
    ),
    steps=["最后收尾在整章里的位置", "① 这次只补这三处界面细节", "② 同时划死三条不做边界"],
)


scene(
    id="p33",
    segment="TASK-04 与全量验收",
    label="实操 1：补齐 TASK-04 并走完全部验收",
    title="实操 1：补齐 TASK-04 与全功能验收",
    lead="接上最后三处界面后，在浏览器和终端把全部功能从头到尾点一遍",
    html=(
        '<div class="ch5-keep-lit" style="display:flex;flex-direction:column;gap:12px">'
        '<div class="ch5-step-flow">'
        '<div class="ch5-step-card is-dark" data-reveal="0">'
        '<div class="ch5-step-head"><span class="ch5-step-num">01</span><h3>站稳起点发指令</h3></div>'
        '<ul class="ch5-mini-bul">'
        '<li>停在 5.3 提交，工作区是干净的</li>'
        '<li>发出带不做清单的 <code>TASK-04</code> 指令</li>'
        '<li>跑完马上看 <code>git diff --stat</code></li>'
        "</ul></div>"
        f'<div class="ch5-step-arr" data-reveal="1">{flow_arrow_svg("p33-a", "#5A51D1", "0.08s", width=34)}</div>'
        '<div class="ch5-step-card" data-role="ctx" data-reveal="1">'
        '<div class="ch5-step-head"><span class="ch5-step-num">02</span><h3>点通三处新界面</h3></div>'
        '<ul class="ch5-mini-bul">'
        '<li><code>c03</code> 算 3 不算 5，<code>c06</code> 算 2</li>'
        '<li>开「只看变化」留父节点和删除项</li>'
        '<li>切成黑白也能认出四种状态</li>'
        "</ul></div>"
        f'<div class="ch5-step-arr" data-reveal="2">{flow_arrow_svg("p33-b", "#15803D", "0.14s", width=34)}</div>'
        '<div class="ch5-step-card" data-role="ok" data-reveal="2">'
        '<div class="ch5-step-head"><span class="ch5-step-num">03</span><h3>全接上后再测一遍</h3></div>'
        '<ul class="ch5-mini-bul">'
        '<li>重测 360px 窄屏和开关不发请求</li>'
        '<li>走完 23 条验收和 5 条老页面链路</li>'
        '<li>三端 <code>lint / build</code> 全部跑绿</li>'
        "</ul></div></div>"
        '<div class="p-bar is-light" data-reveal="2" style="padding:8px 16px;font-size:18px">'
        '以浏览器亲手点过、终端跑绿为准，<b>别光听 AI 说「全部做好了」就放行</b>'
        "</div></div>"
    ),
    repro=repro(
        [
            ("确认停在 5.3 检查点且工作区干净", "git status --short --untracked-files=all"),
            ("TASK-04 写完立刻查改动文件范围", "git diff --stat"),
            ("跑通共享包、网页与插件三端检查和构建", "pnpm --filter jsoncrack-react build && pnpm --filter www lint && pnpm --filter www build && pnpm --filter vscode lint"),
        ],
        note="界面回归需覆盖 360px 窄屏、黑白模式、Network 无 JSON 外发（AC-20）以及单输入 Graph / Tree / 导入弹窗 / ?json= / widget",
        label="复现：5.4 TASK-04 与全量验收命令",
    ),
    teaching=teach(
        ("录制实操提示", "第 1 步发出 TASK-04 指令并看 diff；第 2 步切入 localhost:3000/diff 实测摘要、开关与黑白模式；第 3 步重测 360px 窄屏、Network 面板与三端构建输出")
    ),
    steps=["01 站稳起点并发出 TASK-04 指令", "02 浏览器点通摘要、开关和黑白符号", "03 全接上后重测窄屏、老页面和三端构建"],
)


scene(
    id="p34",
    segment="TASK-04 与全量验收",
    label="摘要和开关都能点了，就算全验收完了吗",
    title="摘要和开关都能点了，就算全验收完了吗？",
    lead="每一级检查只管得住自己那一小块，新界面全接上后必须从头到尾再验一遍",
    html=(
        '<div class="ch5-stairs-wrap ch5-keep-lit">'
        '<div class="p-stairs" style="--n:4;--rise:22px">'
        '<div class="p-stair" style="--i:0" data-reveal="0">'
        '<div class="p-box is-soft" data-role="ctx"><h3>5.1 · 算差异</h3>'
        '<p>脚本只保 <code>c01–c13</code> 算法算得对，不管画图和网页</p></div></div>'
        '<div class="p-stair" style="--i:1" data-reveal="0">'
        '<div class="p-box is-soft" data-role="ctx"><h3>5.2 · 合并图</h3>'
        '<p>脚本只保删除节点和 <code>c18</code> 2000 上限，不管点界面</p></div></div>'
        '<div class="p-stair" style="--i:2" data-reveal="1">'
        '<div class="p-box is-soft" data-role="ctx"><h3>5.3 + 5.4 前半</h3>'
        '<p>新加了摘要条和开关，360px 窄屏和黑白显示还没重测</p></div></div>'
        '<div class="p-stair" style="--i:3" data-reveal="1">'
        '<span class="p-here">这级才算全过</span>'
        '<div class="p-box" data-role="gate"><h3>5.4 · 全量验收</h3>'
        '<p>23 条验收、360px 窄屏、黑白认得出、老页面和三端构建</p></div></div>'
        '<div class="p-bar p-base" data-reveal="2">四级检查一级压一级、<b>谁也替不了谁</b>；最顶上过了才算真验收完</div>'
        "</div></div>"
    ),
    steps=["前两级脚本只管得住局部逻辑", "新界面接上后局部能点不等于边界全通", "四级叠加全跑过，功能验收才算交卷"],
)


scene(
    id="p35",
    segment="TASK-04 与全量验收",
    label="验收对不上预期，该回哪一层改",
    title="验收对不上预期，该回哪一层改？",
    lead="查出结果不对时别偷改测试答案凑数，拿定好的 Spec 对一下，分清三种情况",
    html=(
        '<div class="ch5-branch-grid ch5-keep-lit">'
        '<div class="ch5-branch-root" data-role="us" data-reveal="0">'
        '<h3>验收对不上</h3>'
        '<p>拿定好的 Spec 当尺子，分清错在哪</p></div>'
        '<div class="ch5-branch-fork" data-reveal="1">'
        '<svg viewBox="0 0 46 210" preserveAspectRatio="none" aria-hidden="true">'
        '<path class="ch5-draw-unit" pathLength="1" style="--delay:0.06s" d="M 2 105 L 18 105 L 18 32 L 44 32" fill="none" stroke="#0F8A7A" stroke-width="2.6" stroke-linecap="round"/>'
        '<path class="ch5-draw-unit" pathLength="1" style="--delay:0.18s" d="M 2 105 L 44 105" fill="none" stroke="#9C8B66" stroke-width="2.6" stroke-linecap="round"/>'
        '<path class="ch5-draw-unit" pathLength="1" style="--delay:0.30s" d="M 2 105 L 18 105 L 18 178 L 44 178" fill="none" stroke="#D9481C" stroke-width="2.6" stroke-linecap="round"/>'
        "</svg></div>"
        '<div class="ch5-branch-lanes" style="gap:7px">'
        '<div class="ch5-branch-lane" data-role="tool" data-reveal="0" style="padding:8px 13px">'
        '<div class="ch5-branch-cond"><strong>① 规矩清楚 · 代码写歪</strong><small>例：摘要把父节点算成 5</small></div>'
        '<div class="ch5-branch-arr">→</div>'
        '<div class="ch5-branch-step">老实改代码或核对操作步骤</div>'
        '<div class="ch5-branch-arr">→</div>'
        '<div class="ch5-branch-out" style="--c:#0F8A7A">绝不偷改验收答案</div></div>'
        '<div class="ch5-branch-lane" data-role="ctx" data-reveal="1" style="padding:8px 13px">'
        '<div class="ch5-branch-cond"><strong>② 规矩定了 · 漏了例子</strong><small>例：筛选漏测整棵删除子树</small></div>'
        '<div class="ch5-branch-arr">→</div>'
        '<div class="ch5-branch-step">先补进 <code>ACCEPTANCE</code> 与 <code>TASKS</code></div>'
        '<div class="ch5-branch-arr">→</div>'
        '<div class="ch5-branch-out" style="--c:#9C8B66">补齐例子再重测</div></div>'
        '<div class="ch5-branch-lane" data-role="gate" data-reveal="2" style="padding:8px 13px">'
        '<div class="ch5-branch-cond"><strong>③ 产品想法真要改</strong><small>例：留旧图时加提示语</small></div>'
        '<div class="ch5-branch-arr">→</div>'
        '<div class="ch5-branch-step">按顺序改 <code>SPEC → AC → TASKS</code></div>'
        '<div class="ch5-branch-arr">→</div>'
        '<div class="ch5-branch-out" style="--c:#D9481C">必须人点头拍板</div></div>'
        "</div></div>"
        '<div class="p-bar" data-reveal="2" style="padding:8px 18px;font-size:19px">底线就一条：<b>规矩没问题就直接测，别乱加需求；真要改产品必须人点头</b></div>'
    ),
    steps=["情况 ①：规矩清楚只改代码", "情况 ②：漏了例子先补验收和任务", "情况 ③：要改产品想法必须人拍板，再进下半场 AI Review"],
)


# ---------- 把 AI Review 做好 ----------
scene(
    id="p36",
    segment="把 AI Review 做好",
    label="实操 2：裸跑 /review，为什么给不了信心",
    title="实操 2：裸跑 /review，为什么给不了信心？",
    lead="不加任何要求直接敲一次 /review，看它吐出的三种结果为什么让人心里照样没底",
    html=(
        '<div class="ch5-spot-wrap ch5-keep-lit">'
        '<div class="ch5-spot-row" data-reveal="0">'
        '<div class="ch5-quote-bubble" data-role="agent" style="font-size:15.5px;padding:8px 13px">'
        '<q>“这里 <code>node.path</code> <em>没有判空</em>，运行时可能抛 TypeError”</q></div>'
        '<div class="ch5-spot-mid"><span class="p-chip" data-role="gate" style="font-size:14.5px">✗ 瞎报空错</span>'
        + flow_arrow_svg("p36-1", "#D9481C", "0.10s", width=92)
        + '</div><div class="ch5-spot-truth ch5-stamp-drop" style="--delay:0.12s"><b>真相：</b>只扫了眼前几行改动，没看前面早就判过类型，害你白查</div></div>'
        '<div class="ch5-spot-row" data-reveal="0">'
        '<div class="ch5-quote-bubble" data-role="agent" style="font-size:15.5px;padding:8px 13px">'
        '<q>“建议把变量 <code>cnt</code> <em>重命名为 count</em> 以提升可读性”</q></div>'
        '<div class="ch5-spot-mid"><span class="p-chip" data-role="gate" style="font-size:14.5px">✗ 挑小细节漏大坑</span>'
        + flow_arrow_svg("p36-2", "#D9481C", "0.22s", width=92)
        + '</div><div class="ch5-spot-truth ch5-stamp-drop" style="--delay:0.24s"><b>真相：</b>没给它业务规矩，盯着变量名挑刺半天，却漏掉 <code>c18</code> 少算删除节点</div></div>'
        '<div class="ch5-spot-row" data-reveal="1">'
        '<div class="ch5-quote-bubble" data-role="agent" style="font-size:15.5px;padding:8px 13px">'
        '<q>“整体结构很清晰，<em>微调两处注释</em>后即可合入”</q></div>'
        '<div class="ch5-spot-mid"><span class="p-chip" data-role="gate" style="font-size:14.5px">✗ 顺嘴直接放行</span>'
        + flow_arrow_svg("p36-3", "#D9481C", "0.34s", width=92)
        + '</div><div class="ch5-spot-truth ch5-stamp-drop" style="--delay:0.36s"><b>真相：</b>在写代码的原窗口问「能合了吧」，它顺着说好话，放过状态没清空的坑</div></div>'
        "</div>"
        '<div class="p-bar" data-reveal="2" style="padding:8px 18px;font-size:18.5px">什么要求都不写的 /review，误报、漏报和敷衍混在一起，<b>哪怕列了五条建议也还是不敢合</b></div>'
    ),
    repro=repro(
        [
            ("先拉出从第 4 章起点到当前分支的改动规模", "git diff --stat course/ch04-baseline...HEAD"),
            ("对照演示：在 Codex 里直接输入 /review（不给额外规范约束），观察其输出", "/review"),
        ],
        note="重点对照裸跑 /review 与带规矩重审的区别，看清误报、挑小细节与原窗口顺嘴放行",
        label="复现：5.4 裸跑 /review 反面演示",
    ),
    teaching=teach(
        ("演示重点", "本页重点是现场跑一次不加约束的 /review，让学员直观看到随手跑出来的 AI Review 既会误报噪音、又会漏业务真 bug，给不了信心")
    ),
    steps=["现场裸跑 /review，拆穿瞎报空错与挑小细节漏大坑", "拆穿原窗口顺嘴说好话放行", "为什么随手跑的 AI Review 给不了信心"],
)


scene(
    id="p36a",
    segment="把 AI Review 做好",
    layout="evidence-scene",
    label="/review 到底干了什么？先看官方文档",
    title="/review 只是只读初筛，不会自带规矩",
    lead="它能选「对比原分支」或「未提交改动」扫一遍，但不会替你定标准，更不替你拍板",
    html=(
        '<div class="p-shot" style="--shot-h:145px" data-reveal="0">'
        '  <div class="p-page">'
        '    <div class="p-page-bar"><i></i><i></i><i></i>learn.chatgpt.com · OpenAI Codex · 官方文档</div>'
        '    <img src="external/openai-codex-code-review.png" alt="OpenAI Codex 官方文档说明输入 /review 可选对照原分支或未提交改动，在不修改工作区的前提下按优先级输出发现">'
        '  </div>'
        '  <p class="p-shot-note">看清两点：全做完后要选「对比原分支」才看得见四步总改动；它只读扫一遍不带业务规矩，照样会漏会偏</p>'
        '</div>'
    ),
    refs=[
        ref(
            "OpenAI Codex Code Review 官方说明",
            "https://learn.chatgpt.com/docs/code-review",
            "官方文档",
        )
    ],
    steps=["看 Codex 官方原话：选对审查范围，认清它不会自带业务规矩"],
)


scene(
    id="p37",
    segment="把 AI Review 做好",
    label="怎么把 Review 做好？第一步：四层漏斗先分工",
    title="怎么把 Review 做好？第一步：四层漏斗先分工",
    lead="别把所有检查全塞给 AI，先让命令和脚本拦掉 80% 噪音，再把 AI 用在刀刃上",
    html=(
        '<div class="ch5-funnel ch5-keep-lit">'
        '<div class="ch5-funnel-row" data-reveal="0">'
        '<div class="ch5-funnel-well"><div class="ch5-funnel-tier ch5-stamp-drop" data-role="us" style="--w:100%;--delay:0.04s">'
        '<strong>L1 · 30 秒看形状</strong><span>扫第 4 章起点到现在的 <code>git diff --stat</code></span></div></div>'
        f'<div class="ch5-branch-arr">{flow_arrow_svg("p37-1", "#243042", "0.08s", width=26)}</div>'
        '<div class="ch5-funnel-out" data-role="us"><b>碰了老文件直接打回</b>，代码一行不读</div></div>'
        '<div class="ch5-funnel-row" data-reveal="0">'
        '<div class="ch5-funnel-well"><div class="ch5-funnel-tier ch5-stamp-drop" data-role="tool" style="--w:84%;--delay:0.12s">'
        '<strong>L2 · 跑脚本和构建</strong><span><code>check-diff</code> 脚本 + 三端 <code>lint / build</code></span></div></div>'
        f'<div class="ch5-branch-arr">{flow_arrow_svg("p37-2", "#2F6FED", "0.14s", width=26)}</div>'
        '<div class="ch5-funnel-out" data-role="tool">机器先拦掉 <b>80% 低级错</b>，别让 AI 猜</div></div>'
        '<div class="ch5-funnel-row" data-reveal="1">'
        '<div class="ch5-funnel-well"><div class="ch5-funnel-tier ch5-stamp-drop" data-role="agent" style="--w:68%;--delay:0.20s">'
        '<strong>L3 · 定向 AI Review</strong><span>新开只读窗口 + 带规矩，专找跨文件逻辑坑</span></div></div>'
        f'<div class="ch5-branch-arr">{flow_arrow_svg("p37-3", "#6D28D9", "0.20s", width=26)}</div>'
        '<div class="ch5-funnel-out" data-role="agent">让 AI 专查脚本查不出来的<b>逻辑漏洞</b></div></div>'
        '<div class="ch5-funnel-row" data-reveal="1">'
        '<div class="ch5-funnel-well"><div class="ch5-funnel-tier ch5-stamp-drop" data-role="gate" style="--w:54%;--delay:0.28s">'
        '<strong>L4 · 人看核心拍板</strong><span>核实 AI 疑点 + 精读 20% 核心</span></div></div>'
        f'<div class="ch5-branch-arr">{flow_arrow_svg("p37-4", "#D9481C", "0.26s", width=26)}</div>'
        '<div class="ch5-funnel-out" data-role="gate">样式去浏览器看，最后<b>只能由人拍板</b></div></div>'
        "</div>"
        '<div class="p-bar" data-reveal="2" style="padding:8px 18px;font-size:19px">提交也按<b>「能单独跑通、能单独撤回的小块」</b>来分（5.1–5.4），别硬拆碎半成品</div>'
    ),
    steps=["L1 看形状与 L2 跑脚本先拦掉 80% 错", "L3 让 AI 专查跨文件逻辑坑，L4 人看核心并拍板", "按能单独跑通和撤回的小块整理提交"],
)


scene(
    id="p37a",
    segment="把 AI Review 做好",
    layout="evidence-scene",
    label="机器能算准的交给脚本，别全丢给 AI 审",
    title="机器能算准的交给脚本，别全丢给 AI 审",
    lead="Martin Fowler 网站一线总结：CPU 几毫秒能算准的事，别丢给又慢又不稳的大模型去猜",
    html=(
        '<div class="p-shot" style="--shot-h:210px" data-reveal="0">'
        '  <div class="p-page">'
        '    <div class="p-page-bar"><i></i><i></i><i></i>martinfowler.com · Birgitta Böckeler · 2026-04-02</div>'
        '    <img src="external/fowler-guides-sensors.png" alt="Martin Fowler 文章中关于机器计算检查与 AI 推理审查区别的原文截图">'
        '  </div>'
        '  <p class="p-shot-note">分工清了 AI 才好用：脚本和构建守住 L2 硬规矩；L3 的 AI Review 专心找前后文件对不上的逻辑坑</p>'
        '</div>'
    ),
    refs=[
        ref(
            "Martin Fowler: Harness engineering for coding agent users",
            "https://martinfowler.com/articles/harness-engineering.html",
            "权威工程文章",
        )
    ],
    steps=["看 Birgitta Böckeler 原话：机器算得准的交给脚本，看上下文的事才交给 AI"],
)


scene(
    id="p38",
    segment="把 AI Review 做好",
    label="怎么把 AI Review 做好？四步把噪音变成真抓虫",
    title="怎么把 AI Review 做好？四步把噪音变成真抓虫",
    lead="从随手裸跑升级到靠谱的 AI 审查，按顺序走完这四步就行",
    html=(
        '<div class="ch5-4step-flow ch5-keep-lit">'
        '<div class="ch5-gate-node ch5-stamp-drop" data-role="us" data-reveal="0" style="--delay:0.04s">'
        '<div><span class="p-num">01</span><h3>换个窗口</h3>'
        '<p>新开只读窗口，对比第 4 章起点 <code>course/ch04-baseline</code> 审整条分支</p></div>'
        '<div class="ch5-gate-stop" data-role="us">挡住：原窗口说好话</div></div>'
        f'<div class="ch5-gate-arr" data-reveal="0">{flow_arrow_svg("p38-1", "#243042", "0.08s", width=22)}</div>'
        '<div class="ch5-gate-node ch5-stamp-drop" data-role="tool" data-reveal="0" style="--delay:0.12s">'
        '<div><span class="p-num">02</span><h3>带上规矩</h3>'
        '<p>把 <code>SPEC</code>、验收清单和老文件禁区一起发给它</p></div>'
        '<div class="ch5-gate-stop" data-role="tool">挡住：只挑小错漏大虫</div></div>'
        f'<div class="ch5-gate-arr" data-reveal="1">{flow_arrow_svg("p38-2", "#2F6FED", "0.14s", width=22)}</div>'
        '<div class="ch5-gate-node ch5-stamp-drop" data-role="agent" data-reveal="1" style="--delay:0.20s">'
        '<div><span class="p-num">03</span><h3>要它给证据</h3>'
        '<p>禁挑命名；每条必给行号 + 触发输入 + 撞了哪条规矩</p></div>'
        '<div class="ch5-gate-stop" data-role="agent">挡住：虚空瞎报假错</div></div>'
        f'<div class="ch5-gate-arr" data-reveal="1">{flow_arrow_svg("p38-3", "#D9481C", "0.22s", width=22)}</div>'
        '<div class="ch5-gate-node ch5-stamp-drop" data-role="gate" data-reveal="1" style="--delay:0.28s">'
        '<div><span class="p-num">04</span><h3>人看代码拍板</h3>'
        '<p>缺证据先存疑；翻对应代码确认，改、打回或补测</p></div>'
        '<div class="ch5-gate-stop" data-role="gate">挡住：盲信 AI 放行</div></div>'
        "</div>"
        '<div class="ch5-foot-dock" data-reveal="2">'
        '<div class="p-bar" style="padding:7px 14px;font-size:17.5px">做好 AI Review 就四步：<b>换窗口审整分支 → 带规矩 → 要三样证据 → 人看代码拍板</b></div>'
        + pop(
            "高质量整分支 AI Review 指令模板（新开只读会话发送）",
            "查看 Review 模板",
            '<div class="p-code ch5-code"><div class="p-code-head"><span>整分支 AI Review 提示模板</span><span>只读不改文件 · 拿得出三要素才报</span></div>'
            f'<pre style="white-space:pre-wrap;font-size:14px;line-height:1.45">{escape(PROMPT_AI_REVIEW)}</pre></div>',
        )
        + "</div>"
    ),
    steps=["01 换只读窗口审整分支 + 02 把规矩发给它", "03 强制要三样证据 + 04 人翻代码自己拍板", "带走可直接套用的 Review 指令模板"],
)


scene(
    id="p39",
    segment="把 AI Review 做好",
    label="实操 3：带上规矩重审整分支并逐条验真",
    title="实操 3：带规矩重审整分支并逐条验真",
    lead="对照刚才裸跑 /review 的结果，用四层漏斗加规范尺子重审一遍并拍板收尾",
    html=(
        '<div class="ch5-keep-lit" style="display:flex;flex-direction:column;gap:12px">'
        '<div class="ch5-step-flow">'
        '<div class="ch5-step-card is-dark" data-reveal="0">'
        '<div class="ch5-step-head"><span class="ch5-step-num">01</span><h3>先过形状和构建</h3></div>'
        '<ul class="ch5-mini-bul">'
        '<li>拉第 4 章起点至今的 <code>diff</code> 统计</li>'
        '<li>核对 6 个老文件一行没动</li>'
        '<li>确认脚本和三端构建全绿</li>'
        "</ul></div>"
        f'<div class="ch5-step-arr" data-reveal="1">{flow_arrow_svg("p39-a", "#5A51D1", "0.08s", width=34)}</div>'
        '<div class="ch5-step-card" data-role="agent" data-reveal="1">'
        '<div class="ch5-step-head"><span class="ch5-step-num">02</span><h3>新窗口带规矩重审</h3></div>'
        '<ul class="ch5-mini-bul">'
        '<li>新开只读窗口发 <code>p38</code> 审查模板</li>'
        '<li>带上 <code>SPEC</code>、验收和禁区名单</li>'
        '<li>对照 <code>p36</code> 看噪音怎么全消失</li>'
        "</ul></div>"
        f'<div class="ch5-step-arr" data-reveal="2">{flow_arrow_svg("p39-b", "#15803D", "0.14s", width=34)}</div>'
        '<div class="ch5-step-card" data-role="ok" data-reveal="2">'
        '<div class="ch5-step-head"><span class="ch5-step-num">03</span><h3>拿三样证据核源码</h3></div>'
        '<ul class="ch5-mini-bul">'
        '<li>逐条核对行号、输入和规矩</li>'
        '<li>真 bug 原地修完重测，误报打回</li>'
        '<li>没问题后提交本地检查点</li>'
        "</ul></div></div>"
        '<div class="p-bar is-light" data-reveal="2" style="padding:8px 16px;font-size:18px">'
        '前后一对比就懂了：<b>裸跑 /review 心里发虚，给足规矩和证据要求，AI 才能真帮你把关</b>'
        "</div></div>"
    ),
    repro=repro(
        [
            ("L1：查看第 4 章起点至今整分支的改动文件清单", "git diff --stat course/ch04-baseline...HEAD"),
            ("L3：新开只读 Codex 会话，粘贴 p38「查看 Review 模板」中的完整指令执行整分支审查", "codex（新开只读会话）"),
            ("L4：人工验真并处理完真问题后，核对工作区干净并提交本章检查点", "git status --short --untracked-files=all"),
        ],
        note="演示时与 p36 裸跑 /review 的输出同屏对照，直观展示噪音下降与命中真边界的区别",
        label="复现：5.4 高质量整分支 Review 实操步骤",
    ),
    teaching=teach(
        ("录制实操提示", "先展示 p36 裸跑输出与本次带规矩重审输出的差异；再挑出 1 条有三要素的真疑点和 1 条被过滤/打回的误报，现场翻源码裁决")
    ),
    steps=["01 先过形状和三端构建", "02 新开只读窗口带规矩重审整分支", "03 拿三样证据翻源码拍板并提交"],
)


# ---------- 小结与交接 ----------
scene(
    id="p40",
    segment="小结与交接",
    label="带着什么进入 5.5",
    title="带着什么进入 5.5？",
    lead="JSON Diff 全功能验收与整分支 AI Review 全部做完，下一步轻松带走救场小招数",
    html=(
        '<div class="ch5-p20-top">'
        '<div class="ch5-p20-pin" data-reveal="0">'
        '<div class="ch5-takeaway-card"><span class="ch5-takeaway-pin">5.4 记住两句话</span>'
        '<p>全量验收不省步<br>AI 审查带规矩验真</p></div></div>'
        '<div class="ch5-p20-exits" data-reveal="1"><h3>留给第 6 章的三样东西</h3>'
        '<ul class="p-exits">'
        '<li class="is-pass"><span>跑通 23 条验收的完整 JSON Diff 和干净提交</span></li>'
        '<li class="is-pass"><span>三端构建全过、整分支 AI Review 和看得懂的改动</span></li>'
        '<li class="is-pass"><span>写全的 <code>CH05_IMPLEMENTATION.md</code></span></li>'
        "</ul></div></div>"
        '<div class="ch5-route-box" data-reveal="2">'
        '<div class="ch5-route-label"><span class="p-tag" data-role="tool">下一站 5.5</span>'
        '<span>不再加新功能、不加新考题，借 5.1–5.4 真实卡点带走 4 个实战招数</span></div>'
        '<div class="p-bar is-light" style="padding:8px 16px;font-size:18.5px">核心预告：<b><code>/side</code> 旁枝问报错 · <code>/fork</code> 分叉试错 · 截 <code>/diff</code> 半成品改 UI · 参谋 session 组织正式 Prompt</b></div>'
        "</div>"
    ),
    steps=["5.4 记住两句话", "留给第 6 章的三样东西", "进入 5.5 实战招数演示"],
)

lesson.write()
