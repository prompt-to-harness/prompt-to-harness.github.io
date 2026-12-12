#!/usr/bin/env python3
"""6.1 已有规范，为什么还要再接一套框架：页面源，生成 lesson.js；连贯内容以分镜为准。

分镜见 ../STORYBOARD.md；页面登记、章节地图、外部截图与重画图内联见 courseware/ch06/tools/lessonkit.py。
口播在 script.json；生成前先修改这些源文件。
非实操页已完成视觉重设计与图文佐证接入（含 p03a、p05a）；p06、p07 先占位，待备课实跑后再写。
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "tools"))
from lessonkit import Lesson, anchor, code_lines, redrawn, ref, repro, shot  # noqa: E402

GSD_REPO = "https://github.com/open-gsd/gsd-core"
GSD_TAG = "v1.24.0"
GSD_SHA = "9302bb79b05978f2f061cbaf0cfe4e9929dac960"
ALL_LAYERS = ("Brief", "Spec", "Acceptance", "Plan", "Tasks")

lesson = Lesson(
    __file__, "6.1", "已有规范，为什么还要再接一套框架",
    summary="先用一页回顾第 4、5 章已经是规范驱动，再认清 GSD 是用来接手已有规范的社区实现，立住不能另起规划覆盖已有文档的边界。",
    prep=[
        "在通过第 5 章验收的 JSON Crack 课程副本上确认 git status --short 无未提交改动，docs/specs/ 五份规范齐全。",
        "确认本机 node --version 为 v24+、npm --version 为 10+，满足 @opengsd/gsd-core@1.24.0 的运行门槛。",
        "开录前单独检查 npx @opengsd/gsd-core@1.24.0 --codex --local 的写入目录与权限声明，不在上屏命令中改用 @latest。",
        "若当前录制环境 Sub-agent 派发受限，提前备好标明来源的回放记录，并在口播中如实区分实际派发与降级观察。",
    ],
)
scene = lesson.scene


def pending(pid, segment, question, note):
    scene(
        id=pid, segment=segment,
        label=question.rstrip("？"), title=question,
        lead="待演练后补入本次真实请求与运行记录",
        html=f'<div class="p-bar is-light" data-reveal="0">{note}</div>',
        steps=["待演练后制作"],
    )


# ---------- 开篇 ----------
scene(
    id="p01", segment="开篇", layout="lesson-cover",
    label="已有规范，为什么还要再接一套框架",
    title="已有规范，为什么还要再接一套框架？",
    lead="第 4、5 章已经留下五层规范和通过验收的 JSON Diff；这一章在已有项目上接入工作流，不推倒重来",
    html=(
        '<div class="p-pair" style="grid-template-columns:1fr auto 1fr" data-reveal="0">'
        '<div class="p-box" data-role="ctx" style="padding:14px 18px">'
        '<div class="p-head"><h3>第 4、5 章已交出</h3><span class="p-tag" data-role="ctx">既有成果</span></div>'
        '<p><code>docs/specs/</code> 五层规范 ＋ 已验收的 JSON Diff</p></div>'
        '<div class="p-join"><span>第 6 章接着做</span><i class="p-arrow"></i></div>'
        '<div class="p-box" data-role="us" style="padding:14px 18px">'
        '<div class="p-head"><h3>接入社区工作流</h3><span class="p-tag" data-role="us">增量变更</span></div>'
        '<p>组织摸底、验证与规则变更，不从零再建一套</p></div></div>'
        + '<div class="p-bar" data-reveal="1" style="margin-top:16px">本节问题：手里已有规范，为什么还要再接一套框架？先认清名字和边界，再上手</div>'
    ),
    steps=["第 4、5 章交出什么", "本节问题"],
)

P01A_SVG_CH4 = (
    '<svg viewBox="0 0 300 84" role="img" aria-label="把模糊想法整理成五层规范和二十组标准例子">'
    "<defs>"
    '<marker id="ch6-p01a-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">'
    '<path d="M 1 1 L 9 5 L 1 9 z" fill="#9C8B66"/></marker>'
    "</defs>"
    '<rect x="6" y="21" width="66" height="42" rx="7" fill="#F2EDE1" stroke="#9C8B66" stroke-width="1.5" stroke-dasharray="3 2"/>'
    '<text x="39" y="46" text-anchor="middle" style="font-family:var(--p-body)" font-size="12" font-weight="700" fill="#6E6043">模糊想法</text>'
    '<path d="M 76 42 L 96 42" fill="none" stroke="#9C8B66" stroke-width="2" stroke-linecap="round" marker-end="url(#ch6-p01a-m1)"/>'
    '<rect x="102" y="6" width="110" height="72" rx="8" fill="#FFFDF7" stroke="#9C8B66" stroke-width="1.6"/>'
    '<text x="157" y="21" text-anchor="middle" style="font-family:var(--p-body)" font-size="11.5" font-weight="700" fill="#6E6043">五层规范</text>'
    '<rect x="112" y="45" width="14" height="14" rx="2.5" fill="#E8EAEE" stroke="#9C8B66" stroke-width="1.1"/>'
    '<rect x="130" y="41" width="14" height="18" rx="2.5" fill="#F2EDE1" stroke="#9C8B66" stroke-width="1.1"/>'
    '<rect x="148" y="37" width="14" height="22" rx="2.5" fill="#E0F3EF" stroke="#0F8A7A" stroke-width="1.1"/>'
    '<rect x="166" y="33" width="14" height="26" rx="2.5" fill="#E3F2E6" stroke="#15803D" stroke-width="1.1"/>'
    '<rect x="184" y="29" width="14" height="30" rx="2.5" fill="#E3F2E6" stroke="#15803D" stroke-width="1.3"/>'
    '<text x="157" y="72" text-anchor="middle" style="font-family:var(--p-mono)" font-size="9.5" font-weight="700" fill="#6E6043">Brief → Tasks</text>'
    '<rect x="220" y="16" width="74" height="52" rx="8" fill="#E3F2E6" stroke="#15803D" stroke-width="1.6"/>'
    '<text x="257" y="39" text-anchor="middle" style="font-family:var(--p-body)" font-size="13" font-weight="700" fill="#11652F">20 组</text>'
    '<text x="257" y="56" text-anchor="middle" style="font-family:var(--p-body)" font-size="11.5" font-weight="700" fill="#11652F">标准例子</text>'
    "</svg>"
)

P01A_SVG_CH5 = (
    '<svg viewBox="0 0 300 84" role="img" aria-label="按四个任务顺序做出 JSON Diff 且老页面一行没碰">'
    "<defs>"
    '<marker id="ch6-p01a-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">'
    '<path d="M 1 1 L 9 5 L 1 9 z" fill="#0F8A7A"/></marker>'
    "</defs>"
    '<rect x="6" y="10" width="60" height="36" rx="6" fill="#E0F3EF" stroke="#0F8A7A" stroke-width="1.5"/>'
    '<text x="36" y="32" text-anchor="middle" style="font-family:var(--p-body)" font-size="11.5" font-weight="700" fill="#0B6B5F">1 算差异</text>'
    '<path d="M 68 28 L 76 28" fill="none" stroke="#0F8A7A" stroke-width="1.8" marker-end="url(#ch6-p01a-m2)"/>'
    '<rect x="80" y="10" width="60" height="36" rx="6" fill="#E0F3EF" stroke="#0F8A7A" stroke-width="1.5"/>'
    '<text x="110" y="32" text-anchor="middle" style="font-family:var(--p-body)" font-size="11.5" font-weight="700" fill="#0B6B5F">2 画成图</text>'
    '<path d="M 142 28 L 150 28" fill="none" stroke="#0F8A7A" stroke-width="1.8" marker-end="url(#ch6-p01a-m2)"/>'
    '<rect x="154" y="10" width="64" height="36" rx="6" fill="#E0F3EF" stroke="#0F8A7A" stroke-width="1.5"/>'
    '<text x="186" y="32" text-anchor="middle" style="font-family:var(--p-mono)" font-size="11" font-weight="700" fill="#0B6B5F">3 /diff</text>'
    '<path d="M 220 28 L 228 28" fill="none" stroke="#0F8A7A" stroke-width="1.8" marker-end="url(#ch6-p01a-m2)"/>'
    '<rect x="232" y="10" width="62" height="36" rx="6" fill="#E3F2E6" stroke="#15803D" stroke-width="1.6"/>'
    '<text x="263" y="32" text-anchor="middle" style="font-family:var(--p-body)" font-size="11.5" font-weight="700" fill="#11652F">4 验过关</text>'
    '<rect x="6" y="54" width="288" height="22" rx="6" fill="#F2EDE1" stroke="#9C8B66" stroke-width="1.4" stroke-dasharray="3 2"/>'
    '<text x="150" y="69" text-anchor="middle" style="font-family:var(--p-body)" font-size="11.5" font-weight="700" fill="#6E6043">原有单份 JSON 老页面 · 一行没碰 ✓</text>'
    "</svg>"
)

P01A_SVG_NOW = (
    '<svg viewBox="0 0 300 84" role="img" aria-label="已有五层规范、JSON Diff 和干净提交，还缺固定流程">'
    '<rect x="6" y="10" width="52" height="28" rx="6" fill="#15803D"/>'
    '<text x="32" y="28" text-anchor="middle" style="font-family:var(--p-body)" font-size="11.5" font-weight="700" fill="#fff">已有 ✓</text>'
    '<rect x="64" y="10" width="72" height="28" rx="6" fill="#E3F2E6" stroke="#15803D" stroke-width="1.5"/>'
    '<text x="100" y="28" text-anchor="middle" style="font-family:var(--p-body)" font-size="11.5" font-weight="700" fill="#11652F">五层规范</text>'
    '<rect x="142" y="10" width="76" height="28" rx="6" fill="#E3F2E6" stroke="#15803D" stroke-width="1.5"/>'
    '<text x="180" y="28" text-anchor="middle" style="font-family:var(--p-mono)" font-size="11" font-weight="700" fill="#11652F">JSON Diff</text>'
    '<rect x="224" y="10" width="70" height="28" rx="6" fill="#E3F2E6" stroke="#15803D" stroke-width="1.5"/>'
    '<text x="259" y="28" text-anchor="middle" style="font-family:var(--p-body)" font-size="11.5" font-weight="700" fill="#11652F">干净提交</text>'
    '<rect x="6" y="46" width="52" height="28" rx="6" fill="#D9481C"/>'
    '<text x="32" y="64" text-anchor="middle" style="font-family:var(--p-body)" font-size="11.5" font-weight="700" fill="#fff">还缺 !</text>'
    '<rect x="64" y="46" width="230" height="28" rx="6" fill="#FCE6DD" stroke="#D9481C" stroke-width="1.5" stroke-dasharray="4 2"/>'
    '<text x="179" y="64" text-anchor="middle" style="font-family:var(--p-body)" font-size="11.5" font-weight="700" fill="#AC3615">后续改规则、补测试的固定流程</text>'
    "</svg>"
)


def p01a_arrow(uid, color="#243042"):
    return (
        f'<svg viewBox="0 0 44 20" aria-hidden="true">'
        "<defs>"
        f'<marker id="ch6-p01a-arr-{uid}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">'
        f'<path d="M 1 1 L 9 5 L 1 9 z" fill="{color}"/></marker>'
        "</defs>"
        f'<path d="M 3 10 L 34 10" fill="none" stroke="{color}" stroke-width="2.8" stroke-linecap="round" marker-end="url(#ch6-p01a-arr-{uid})"/>'
        "</svg>"
    )


scene(
    id="p01a", segment="开篇",
    label="先盘一下：第 4、5 章做完了什么",
    title="先盘一下：第 4、5 章做完了什么？",
    lead="按先后顺序理清：第 4 章把规矩定死，第 5 章把功能做完，现在手里已经有现成工程",
    html=(
        '<div class="ch6-keep-lit ch6-p01a-wrap">'
        '<div class="ch6-p01a-flow">'
        '<div class="ch6-p01a-card" data-role="ctx" data-reveal="0">'
        '<div class="ch6-p01a-top"><span class="ch6-p01a-step">第 1 步</span><span class="ch6-p01a-chap">第 4 章</span></div>'
        f'<div class="ch6-p01a-viz">{P01A_SVG_CH4}</div>'
        '<h3>先定好规矩和例子</h3>'
        '<div class="ch6-p01a-chips">'
        '<div class="ch6-p01a-chip"><code>docs/specs/</code> 五层规范</div>'
        '<div class="ch6-p01a-chip"><code>fixtures/</code> 20 组标准例子</div>'
        '<div class="ch6-p01a-chip">此时还没改业务代码</div>'
        '</div></div>'
        '<div class="ch6-p01a-conn" data-reveal="1"><span>照着做</span>' + p01a_arrow("a1", "#9C8B66") + '</div>'
        '<div class="ch6-p01a-card" data-role="tool" data-reveal="1">'
        '<div class="ch6-p01a-top"><span class="ch6-p01a-step">第 2 步</span><span class="ch6-p01a-chap">第 5 章</span></div>'
        f'<div class="ch6-p01a-viz">{P01A_SVG_CH5}</div>'
        '<h3>按 4 个任务做出 /diff</h3>'
        '<div class="ch6-p01a-chips">'
        '<div class="ch6-p01a-chip">功能跑通，老页面没碰</div>'
        '<div class="ch6-p01a-chip">过了自查脚本和三端构建</div>'
        '<div class="ch6-p01a-chip">做完 AI Review，留干净提交</div>'
        '</div></div>'
        '<div class="ch6-p01a-conn" data-reveal="2"><span>现在手里</span>' + p01a_arrow("a2", "#15803D") + '</div>'
        '<div class="ch6-p01a-card is-now" data-role="ok" data-reveal="2">'
        '<div class="ch6-p01a-top"><span class="ch6-p01a-step">现在起点</span><span class="ch6-p01a-chap">进第 6 章</span></div>'
        f'<div class="ch6-p01a-viz">{P01A_SVG_NOW}</div>'
        '<h3>家底全齐，差套续跑流程</h3>'
        '<div class="ch6-p01a-chips">'
        '<div class="ch6-p01a-chip is-ok">五层规范和标准例子都在</div>'
        '<div class="ch6-p01a-chip is-ok">/diff 功能和干净提交也在</div>'
        '<div class="ch6-p01a-chip is-gap">改规则补测试，缺固定流程</div>'
        '</div></div></div>'
        '<div class="p-bar ch6-p01a-bar" data-reveal="2"><b>不推倒重来：</b>拿着手里现成的规矩和代码接着干 —— 先给前两章这套做法起个正式名字</div>'
        '</div>'
    ),
    steps=["第 1 步 · 第 4 章定规矩", "第 2 步 · 第 5 章做完功能", "现在手里有什么、还缺什么"],
)


# ---------- 认清 SDD 与 GSD ----------
scene(
    id="p02", segment="认清 SDD 与 GSD",
    label="前面两章在做的，为什么叫 SDD",
    title="前面两章在做的，为什么叫 SDD？",
    lead="先写清规矩再改代码，这套先后顺序本身就叫规范驱动开发（SDD）",
    html=(
        anchor(style="stairs", mini=True, done=ALL_LAYERS, reveal=0)
        + '<div class="ch6-keep-lit ch6-p01a-wrap" style="margin-top:8px">'
        '<div class="ch6-p01a-flow">'
        '<div class="ch6-p01a-card ch6-compact-card" data-role="ctx" data-reveal="0">'
        '<div class="ch6-p01a-top"><span class="ch6-p01a-step">第 1 步</span><span class="ch6-p01a-chap">先定规矩</span></div>'
        '<h3>先把做成什么样写清楚</h3>'
        '<div class="ch6-p01a-chips">'
        '<div class="ch6-p01a-chip">规矩和 20 组例子写进 <code>docs/specs/</code></div>'
        '<div class="ch6-p01a-chip">人看过拍板了，再去碰业务代码</div>'
        '</div></div>'
        '<div class="ch6-p01a-conn" data-reveal="1"><span>再动手</span>' + p01a_arrow("p02a1", "#9C8B66") + '</div>'
        '<div class="ch6-p01a-card ch6-compact-card" data-role="tool" data-reveal="1">'
        '<div class="ch6-p01a-top"><span class="ch6-p01a-step">第 2 步</span><span class="ch6-p01a-chap">照单写码</span></div>'
        '<h3>按拆好的任务一步步做</h3>'
        '<div class="ch6-p01a-chips">'
        '<div class="ch6-p01a-chip">第 5 章按 4 个任务做出 <code>/diff</code></div>'
        '<div class="ch6-p01a-chip is-ok">不绑特定框架，这套顺序就叫 SDD</div>'
        '</div></div>'
        '<div class="ch6-p01a-conn" data-reveal="2"><span>换工具</span>' + p01a_arrow("p02a2", "#15803D") + '</div>'
        '<div class="ch6-p01a-card ch6-compact-card is-now" data-role="ok" data-reveal="2">'
        '<div class="ch6-p01a-top"><span class="ch6-p01a-step">第 3 步</span><span class="ch6-p01a-chap">规矩继续用</span></div>'
        '<h3>写好的文档不推翻重写</h3>'
        '<div class="ch6-p01a-chips">'
        '<div class="ch6-p01a-chip is-ok"><code>docs/specs/</code> 里的规矩一直算数</div>'
        '<div class="ch6-p01a-chip">接新工具只是换跑法，不是重定需求</div>'
        '</div></div></div>'
        '<div class="p-bar is-light ch6-p01a-bar" data-reveal="2"><b>一句话记住 SDD：</b>核心是“先定规矩、人拍板后再写代码”的先后顺序 —— 那接下来要接的 <b>GSD</b> 是干什么的</div>'
        '</div>'
    ),
    steps=["第 1 步：先定清规矩", "第 2 步：照单写代码就是 SDD", "第 3 步：接新工具也不重写规范"],
)

P03_SVG_PAIN = (
    '<svg viewBox="0 0 320 56" style="max-height:70px;width:auto" role="img" aria-label="同一个长窗口连聊十几轮容易忘掉老规矩和漏掉检查项">'
    "<defs>"
    '<marker id="ch6-p03-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">'
    '<path d="M 1 1 L 9 5 L 1 9 z" fill="#D9481C"/></marker>'
    "</defs>"
    '<rect x="4" y="4" width="122" height="48" rx="7" fill="#FFFDF7" stroke="#D9481C" stroke-width="1.5"/>'
    '<text x="65" y="22" text-anchor="middle" style="font-family:var(--p-body)" font-size="11.5" font-weight="700" fill="#A8350F">同一个长窗口</text>'
    '<text x="65" y="42" text-anchor="middle" style="font-family:var(--p-body)" font-size="10.5" fill="#5B6573">连聊十几轮…</text>'
    '<path d="M 131 28 L 151 28" fill="none" stroke="#D9481C" stroke-width="2" stroke-linecap="round" marker-end="url(#ch6-p03-m1)"/>'
    '<rect x="157" y="4" width="159" height="22" rx="5" fill="#FCE6DD" stroke="#D9481C" stroke-width="1.3" stroke-dasharray="3 2"/>'
    '<text x="236" y="19" text-anchor="middle" style="font-family:var(--p-body)" font-size="11" font-weight="700" fill="#A8350F">聊长了忘掉老规矩</text>'
    '<rect x="157" y="30" width="159" height="22" rx="5" fill="#FCE6DD" stroke="#D9481C" stroke-width="1.3" stroke-dasharray="3 2"/>'
    '<text x="236" y="45" text-anchor="middle" style="font-family:var(--p-body)" font-size="11" font-weight="700" fill="#A8350F">改完容易漏掉检查项</text>'
    "</svg>"
)

P03_SVG_GSD = (
    '<svg viewBox="0 0 320 56" style="max-height:70px;width:auto" role="img" aria-label="GSD 把摸底、拆计划、新窗口写码和逐项核对串成固定步骤">'
    "<defs>"
    '<marker id="ch6-p03-m2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">'
    '<path d="M 1 1 L 9 5 L 1 9 z" fill="#0F8A7A"/></marker>'
    "</defs>"
    '<rect x="4" y="4" width="66" height="24" rx="5" fill="#E0F3EF" stroke="#0F8A7A" stroke-width="1.3"/>'
    '<text x="37" y="20" text-anchor="middle" style="font-family:var(--p-body)" font-size="10.5" font-weight="700" fill="#0B6B5F">1 摸底</text>'
    '<path d="M 72 16 L 82 16" fill="none" stroke="#0F8A7A" stroke-width="1.5" marker-end="url(#ch6-p03-m2)"/>'
    '<rect x="86" y="4" width="68" height="24" rx="5" fill="#E0F3EF" stroke="#0F8A7A" stroke-width="1.3"/>'
    '<text x="120" y="20" text-anchor="middle" style="font-family:var(--p-body)" font-size="10.5" font-weight="700" fill="#0B6B5F">2 拆计划</text>'
    '<path d="M 156 16 L 166 16" fill="none" stroke="#0F8A7A" stroke-width="1.5" marker-end="url(#ch6-p03-m2)"/>'
    '<rect x="170" y="4" width="72" height="24" rx="5" fill="#E0F3EF" stroke="#0F8A7A" stroke-width="1.3"/>'
    '<text x="206" y="20" text-anchor="middle" style="font-family:var(--p-body)" font-size="10.5" font-weight="700" fill="#0B6B5F">3 新窗写码</text>'
    '<path d="M 244 16 L 252 16" fill="none" stroke="#0F8A7A" stroke-width="1.5" marker-end="url(#ch6-p03-m2)"/>'
    '<rect x="256" y="4" width="60" height="24" rx="5" fill="#E3F2E6" stroke="#15803D" stroke-width="1.4"/>'
    '<text x="286" y="20" text-anchor="middle" style="font-family:var(--p-body)" font-size="10.5" font-weight="700" fill="#11652F">4 核对</text>'
    '<rect x="4" y="33" width="312" height="19" rx="5" fill="#F2EDE1" stroke="#9C8B66" stroke-width="1.2"/>'
    '<text x="160" y="46" text-anchor="middle" style="font-family:var(--p-body)" font-size="10.5" font-weight="700" fill="#6E6043">靠文档接力记进度 · 不把主窗口聊糊涂</text>'
    "</svg>"
)

scene(
    id="p03", segment="认清 SDD 与 GSD",
    label="那么 GSD 是什么", title="那么 GSD 是什么？",
    lead="把摸底代码、拆计划、写代码和验结果串成固定步骤的开源工作流工具",
    html=(
        '<div class="ch6-keep-lit ch6-p01a-wrap" style="gap:5px">'
        '<div class="ch6-two-flow">'
        '<div class="ch6-p01a-card ch6-compact-card" data-role="gate" data-reveal="0" style="padding:6px 10px;gap:4px">'
        '<div class="ch6-p01a-top"><span class="ch6-p01a-step">第 1 步 · 先看痛点</span><span class="ch6-p01a-chap">纯靠人工盯</span></div>'
        f'<div class="ch6-p01a-viz" style="display:flex;justify-content:center">{P03_SVG_PAIN}</div>'
        '<h3>一个长窗口聊到底容易乱</h3>'
        '<div class="ch6-p01a-chips">'
        '<div class="ch6-p01a-chip">后面改规则、补测试，每次都要人从头盯</div>'
        '<div class="ch6-p01a-chip is-gap">对话越积越长，AI 容易顾头不顾尾</div>'
        '</div></div>'
        '<div class="ch6-p01a-conn" data-reveal="1"><span>接套工具</span>' + p01a_arrow("p03a1", "#0F8A7A") + '</div>'
        '<div class="ch6-p01a-card ch6-compact-card" data-role="tool" data-reveal="1" style="padding:6px 10px;gap:4px">'
        '<div class="ch6-p01a-top"><span class="ch6-p01a-step">第 2 步 · 再看 GSD</span><span class="ch6-p01a-chap">开源流水线</span></div>'
        f'<div class="ch6-p01a-viz" style="display:flex;justify-content:center">{P03_SVG_GSD}</div>'
        '<h3>把 SDD 做成现成的固定步骤</h3>'
        '<div class="ch6-p01a-chips">'
        '<div class="ch6-p01a-chip is-ok">开源社区的工作流工具，不是另一份新需求</div>'
        '<div class="ch6-p01a-chip">按固定步骤拆活派单，帮主窗口减负</div>'
        '</div></div></div>'
        '<div class="p-code" data-reveal="2" style="font-size:16px;line-height:1.32">'
        '<div class="p-code-head" style="padding:3px 12px;font-size:15px"><span>课程统一用固定版本（先看清权限再装，不追 @latest）</span><span>MIT · Node.js &gt;= 24</span></div>'
        f'<pre style="padding:4px 12px">{code_lines(("", f"repo:   open-gsd/gsd-core ({GSD_TAG})   commit: {GSD_SHA}"), ("hl", "底线:   录制前须实机跑通安装与派发，未实测前不宣称已走通"))}</pre></div>'
        '</div>'
    ),
    steps=["先看纯靠人工盯长窗口的痛点", "再看 GSD 怎样串成固定步骤", "锁死固定版本 v1.24.0"],
    repro=repro([
        ("在安装前先核对本机 Node.js 与 npm 版本（GSD 1.24.0 发布包要求 Node.js 24+、npm 10+）。", "node --version\nnpm --version"),
        ("查看固定版本包信息与许可证声明，不使用浮动的 @latest。", "npm view @opengsd/gsd-core@1.24.0 version license engines"),
        ("在 JSON Crack 课程副本根目录做本地安装示例；安装后需新开 Codex CLI 会话。正式实操留在 p06 演练。", "npx @opengsd/gsd-core@1.24.0 --codex --local"),
    ], note="本折叠框仅供核对固定版本与环境门槛；本页只做概念定位，尚不执行安装。", label="参考命令：版本核对与本地安装"),
    refs=[
        ref(f"GSD Core {GSD_TAG} Release", f"{GSD_REPO}/releases/tag/{GSD_TAG}", "版本依据"),
    ],
)

P03A_STEPS = [
    ("商量好", "Discuss", "时间戳不同，算不算差异？",
     '<path fill="#a8dcd6" d="M7 8L49 6Q54 6 54 12V34H25L13 44V34H6Z"/>'
     '<path d="M15 18H42M16 25H30"/><path fill="#ffdf91" d="M34 25L68 26V49H62L63 57L51 49H33Z"/><path d="M41 37H59"/>'),
    ("拆任务", "Plan", "先读配置，再改比较逻辑，最后补测试",
     '<path fill="#fffdf7" d="M14 8L59 6L61 55L16 57Z"/><path fill="#ffda80" d="M26 4H47V14H26Z"/>'
     '<path d="M35 23H51M35 34H52M35 45H48"/><path stroke="#087967" d="M21 22l3 3 6-7M21 33l3 3 6-7M22 44l3 3 6-7"/>'),
    ("写代码", "Execute", "只跳过时间戳，其他字段照常比",
     '<path fill="#bcdafa" d="M9 45L10 9L62 8L63 45Z"/><path fill="#fffdf7" d="M3 45H69L63 53H10Z"/>'
     '<path d="M26 20L18 27L26 34M46 20L54 27L46 34M39 17L33 37"/>'),
    ("做检查", "Verify", "时间戳忽略了，价格变了还能查出来吗？",
     '<path fill="#ffc78d" d="M42 39L48 33L66 51Q67 58 59 58Z"/><circle cx="30" cy="25" r="21" fill="#fffdf7"/>'
     '<path stroke="#087967" stroke-width="4" d="M19 25L27 33L41 17"/>'),
    ("交付", "Ship", "两项都通过了，再提交改动",
     '<path fill="#ffda91" d="M9 16L35 4L62 15V44L36 57L9 44Z"/><path d="M9 16L36 28L62 15M36 28V57M22 10L49 22V32"/>'
     '<circle cx="56" cy="44" r="13" fill="#087967"/><path stroke="white" d="M49 44L54 49L63 39"/>'),
]


def p03a_flow():
    actions = "".join(
        f'<div class="gsd-action" data-reveal="{i}">'
        f'<svg aria-hidden="true" viewBox="0 0 72 62">{icon}</svg>'
        f'<b>{i} {name}</b><small>{term}</small></div>'
        for i, (name, term, _, icon) in enumerate(P03A_STEPS, 1)
    )
    lines = "".join(
        f'<span data-reveal="{i}">{line}</span>'
        for i, (_, _, line, _) in enumerate(P03A_STEPS, 1)
    )
    records = "".join(
        f'<span data-reveal="{i}">{name}</span>'
        for i, name in enumerate(("讨论记录", "任务清单", "完成记录", "检查结果"), 1)
    )
    return (
        '<div class="p03a-loop">'
        f'<div class="gsd-lines">{lines}<span data-reveal="6">下一个功能，再从商量开始</span></div>'
        f'<div class="gsd-actions">{actions}</div>'
        '<div class="gsd-back" data-reveal="4">没过，改了再查</div>'
        f'<div class="gsd-records">{records}</div>'
        '<div class="gsd-takeaway" data-reveal="6">每一步都写下来，换个 AI 也能接着干</div>'
        '</div>'
    )


scene(
    id="p03a", segment="认清 SDD 与 GSD", layout="evidence-scene",
    label="官方仓库怎么定位 GSD Core",
    title="官方仓库怎么定位 GSD Core？",
    lead="假如要让 JSON Diff 忽略时间戳，GSD 会怎么做？",
    html=(
        '<div class="p03a-grid">'
        '<div class="p03a-shot">'
        + shot(
            "external/github-gsd-core-overview.png",
            "github.com · open-gsd/gsd-core · v1.24.0",
            "GSD Core 官方 README 中 What is GSD Core 与 How it works 截图",
            height=356,
            reveal=0,
        )
        + '</div>'
        + p03a_flow()
        + '</div>'
        '<div class="p-bar is-light" data-reveal="6">本章用 <b>v1.24.0</b>，只走一轮，做一次小改动</div>'
    ),
    steps=["看官方 README"] + [step[0] for step in P03A_STEPS] + ["换个 AI 怎么接着做"],
    refs=[
        ref("GSD Core 官方 README", f"{GSD_REPO}/tree/{GSD_SHA}#what-is-gsd-core", "官方说明"),
    ],
)

P04_SVG_SPECS = (
    '<svg viewBox="0 0 300 62" role="img" aria-label="docs/specs 五份文档是当家宪法，连同已验过的 diff 功能一起接手">'
    '<rect x="4" y="6" width="182" height="50" rx="7" fill="#E3F2E6" stroke="#15803D" stroke-width="1.5"/>'
    '<text x="95" y="25" text-anchor="middle" style="font-family:var(--p-mono)" font-size="11.5" font-weight="700" fill="#11652F">docs/specs/ 五份文档</text>'
    '<text x="95" y="46" text-anchor="middle" style="font-family:var(--p-body)" font-size="11" fill="#11652F">当家“宪法” · 唯一需求依据</text>'
    '<rect x="194" y="6" width="102" height="50" rx="7" fill="#FFFDF7" stroke="#15803D" stroke-width="1.4"/>'
    '<text x="245" y="25" text-anchor="middle" style="font-family:var(--p-mono)" font-size="11.5" font-weight="700" fill="#11652F">/diff 功能</text>'
    '<text x="245" y="46" text-anchor="middle" style="font-family:var(--p-body)" font-size="11" fill="#5B6573">第 5 章已验过</text>'
    "</svg>"
)

P04_SVG_PLANNING = (
    '<svg viewBox="0 0 300 62" role="img" aria-label=".planning 目录只记施工进度和步骤，不准越界替换原规范">'
    '<rect x="4" y="5" width="292" height="27" rx="6" fill="#FFFDF7" stroke="#243042" stroke-width="1.4"/>'
    '<text x="150" y="23" text-anchor="middle" style="font-family:var(--p-body)" font-size="11.5" font-weight="700" fill="#243042">.planning/ 只记施工进度和步骤</text>'
    '<rect x="4" y="36" width="292" height="22" rx="6" fill="#FCE6DD" stroke="#D9481C" stroke-width="1.4" stroke-dasharray="4 2"/>'
    '<text x="150" y="51" text-anchor="middle" style="font-family:var(--p-body)" font-size="11" font-weight="700" fill="#A8350F">红线：不替代、不新增需求、不重拆旧功能</text>'
    "</svg>"
)

scene(
    id="p04", segment="认清 SDD 与 GSD",
    label="GSD 是来代替，还是接收原有规范",
    title="GSD 是来代替，还是接收原有规范？",
    lead="先说清 SDD 与 GSD 冲不冲突，再定死原规范当家、工具跑腿的规矩",
    html=(
        '<div class="ch6-keep-lit ch6-p01a-wrap" style="gap:9px">'
        '<div class="ch6-top-strip" data-reveal="0">'
        '<div class="ch6-strip-left">'
        '<span class="ch6-p01a-step">第 1 步 · 冲不冲突</span>'
        '<span class="ch6-pill is-ctx">SDD：先定规矩的做法</span>'
        '<span style="font-weight:700;color:#243042">+</span>'
        '<span class="ch6-pill is-tool">GSD：拆活派单的工具</span>'
        '<span class="ch6-pill is-ok">✓ 方向一致不冲突</span>'
        '</div>'
        '<div class="ch6-strip-right">'
        '<span class="ch6-pill is-warn">! 但不立规矩直接进场会“抢活”</span>'
        '</div></div>'
        '<div class="ch6-handoff-grid">'
        '<div class="ch6-p01a-card ch6-compact-card" data-role="ok" data-reveal="1">'
        '<div class="ch6-p01a-top"><span class="ch6-p01a-step">第 2 步 · 谁当家</span><span class="ch6-p01a-chap">唯一需求依据</span></div>'
        f'<div class="ch6-p01a-viz">{P04_SVG_SPECS}</div>'
        '<h3>原规范和已做完的代码继续算数</h3>'
        '<div class="ch6-p01a-chips">'
        '<div class="ch6-p01a-chip is-ok"><code>docs/specs/</code> 五份文档仍是唯一需求依据</div>'
        '<div class="ch6-p01a-chip is-ok">改规则只往原文档追加，不推倒重写</div>'
        '<div class="ch6-p01a-chip">连同已验过的 JSON Diff 与提交检查点一起接手</div>'
        '</div></div>'
        '<div class="ch6-gate-mid">'
        '<div class="ch6-gate-badge is-allow" data-reveal="1"><b>单向接收 →</b><span>读入原规范</span></div>'
        '<div class="ch6-gate-badge is-block" data-reveal="2"><b>✕ 严禁代替</b><span>不准反向覆盖</span></div>'
        '</div>'
        '<div class="ch6-p01a-card ch6-compact-card" data-role="gate" data-reveal="2">'
        '<div class="ch6-p01a-top"><span class="ch6-p01a-step">第 3 步 · 谁跑腿</span><span class="ch6-p01a-chap">三条红线</span></div>'
        f'<div class="ch6-p01a-viz">{P04_SVG_PLANNING}</div>'
        '<h3>工具目录只记进度，三条红线不碰</h3>'
        '<div class="ch6-p01a-chips">'
        '<div class="ch6-p01a-chip is-stop">不准另编一套规划，替掉 <code>docs/specs/</code></div>'
        '<div class="ch6-p01a-chip is-stop">不准把工具生成的流程文件当成新需求</div>'
        '<div class="ch6-p01a-chip is-stop">不准把已做完的 JSON Diff 重列成新任务</div>'
        '</div></div></div></div>'
    ),
    steps=["第 1 步：底层不冲突，但半途进场要防抢活", "第 2 步：单向接收 docs/specs/ 与现有代码", "第 3 步：.planning/ 只记进度，严守三条红线"],
)

P04A_SVG_LABOR = (
    '<svg viewBox="0 0 300 50" role="img" aria-label="GSD 替你派子窗口摸底、自动建档排版、换新窗口执行">'
    "<defs>"
    '<marker id="ch6-p04a-m1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">'
    '<path d="M 1 1 L 9 5 L 1 9 z" fill="#0F8A7A"/></marker>'
    "</defs>"
    '<rect x="4" y="4" width="84" height="42" rx="6" fill="#E0F3EF" stroke="#0F8A7A" stroke-width="1.4"/>'
    '<text x="46" y="21" text-anchor="middle" style="font-family:var(--p-body)" font-size="11" font-weight="700" fill="#0B6B5F">1 子窗口</text>'
    '<text x="46" y="39" text-anchor="middle" style="font-family:var(--p-body)" font-size="10" fill="#0B6B5F">摸底老代码</text>'
    '<path d="M 90 25 L 103 25" fill="none" stroke="#0F8A7A" stroke-width="1.7" marker-end="url(#ch6-p04a-m1)"/>'
    '<rect x="107" y="4" width="84" height="42" rx="6" fill="#E0F3EF" stroke="#0F8A7A" stroke-width="1.4"/>'
    '<text x="149" y="21" text-anchor="middle" style="font-family:var(--p-body)" font-size="11" font-weight="700" fill="#0B6B5F">2 自动建</text>'
    '<text x="149" y="39" text-anchor="middle" style="font-family:var(--p-body)" font-size="10" fill="#0B6B5F">排版与目录</text>'
    '<path d="M 193 25 L 206 25" fill="none" stroke="#0F8A7A" stroke-width="1.7" marker-end="url(#ch6-p04a-m1)"/>'
    '<rect x="210" y="4" width="86" height="42" rx="6" fill="#E3F2E6" stroke="#15803D" stroke-width="1.5"/>'
    '<text x="253" y="21" text-anchor="middle" style="font-family:var(--p-body)" font-size="11" font-weight="700" fill="#11652F">3 换新窗</text>'
    '<text x="253" y="39" text-anchor="middle" style="font-family:var(--p-body)" font-size="10" fill="#11652F">防聊糊涂</text>'
    "</svg>"
)

P04A_SVG_BRAIN = (
    '<svg viewBox="0 0 300 50" role="img" aria-label="人必须亲自聊死边界、划定禁区和定反例验收">'
    '<rect x="4" y="4" width="90" height="42" rx="6" fill="#E8EAEE" stroke="#243042" stroke-width="1.5"/>'
    '<text x="49" y="21" text-anchor="middle" style="font-family:var(--p-body)" font-size="11" font-weight="700" fill="#243042">1 聊边界</text>'
    '<text x="49" y="39" text-anchor="middle" style="font-family:var(--p-body)" font-size="10" fill="#5B6573">报错怎么弹</text>'
    '<rect x="105" y="4" width="90" height="42" rx="6" fill="#FCE6DD" stroke="#D9481C" stroke-width="1.5" stroke-dasharray="3 2"/>'
    '<text x="150" y="21" text-anchor="middle" style="font-family:var(--p-body)" font-size="11" font-weight="700" fill="#A8350F">2 划禁区</text>'
    '<text x="150" y="39" text-anchor="middle" style="font-family:var(--p-body)" font-size="10" fill="#A8350F">哪些不准改</text>'
    '<rect x="206" y="4" width="90" height="42" rx="6" fill="#E8EAEE" stroke="#243042" stroke-width="1.5"/>'
    '<text x="251" y="21" text-anchor="middle" style="font-family:var(--p-body)" font-size="11" font-weight="700" fill="#243042">3 定反例</text>'
    '<text x="251" y="39" text-anchor="middle" style="font-family:var(--p-body)" font-size="10" fill="#5B6573">亲自来验收</text>'
    "</svg>"
)

scene(
    id="p04a", segment="认清 SDD 与 GSD",
    label="新项目直接上 GSD，还用聊规范吗",
    title="新项目直接上 GSD，还用聊规范吗？",
    lead="大项目可以直接用 GSD 省掉建档体力活，但一步步聊清边界的脑力活省不掉",
    html=(
        '<div class="ch6-keep-lit ch6-p01a-wrap" style="gap:6px">'
        '<div class="ch6-top-strip" data-reveal="0" style="padding:5px 12px">'
        '<div class="ch6-strip-left">'
        '<span class="ch6-p01a-step">第 1 步 · 看活大小</span>'
        '<span class="ch6-pill is-ok">✓ 中大型新项目 / 陌生老仓库：可直接用 GSD 起手</span>'
        '</div>'
        '<div class="ch6-strip-right">'
        '<span class="ch6-pill is-ctx">○ 改几行的小活：直接说清要求更快</span>'
        '</div></div>'
        '<div class="ch6-handoff-grid">'
        '<div class="ch6-p01a-card ch6-compact-card" data-role="tool" data-reveal="1" style="padding:7px 11px;gap:5px">'
        '<div class="ch6-p01a-top"><span class="ch6-p01a-step">第 2 步 · 能省掉的</span><span class="ch6-p01a-chap">机器干体力活</span></div>'
        f'<div class="ch6-p01a-viz">{P04A_SVG_LABOR}</div>'
        '<h3>摸底、排版、切窗口交给 GSD</h3>'
        '<div class="ch6-p01a-chips">'
        '<div class="ch6-p01a-chip is-ok">派子窗口把陌生代码库先摸个底</div>'
        '<div class="ch6-p01a-chip is-ok">按现成目录排版建档，不用手建五个文件</div>'
        '<div class="ch6-p01a-chip is-ok">每步换干净窗口派活，防长对话变糊涂</div>'
        '</div></div>'
        '<div class="ch6-gate-mid" data-reveal="2">'
        '<div class="ch6-gate-badge is-neq"><span>省体力</span><strong>≠</strong><span>省拍板</span></div>'
        '</div>'
        '<div class="ch6-p01a-card ch6-compact-card is-now" data-role="us" data-reveal="2" style="padding:7px 11px;gap:5px">'
        '<div class="ch6-p01a-top"><span class="ch6-p01a-step">第 3 步 · 省不掉的</span><span class="ch6-p01a-chap">人干脑力活</span></div>'
        f'<div class="ch6-p01a-viz">{P04A_SVG_BRAIN}</div>'
        '<h3>一步步聊透规矩、亲自拍板省不掉</h3>'
        '<div class="ch6-p01a-chips">'
        '<div class="ch6-p01a-chip is-gap">一步步聊死业务边界（比如报错怎么提示）</div>'
        '<div class="ch6-p01a-chip is-gap">拍板什么不做、哪些老文件一行不准碰</div>'
        '<div class="ch6-p01a-chip is-gap">亲自定验收例子，守住每道人工检查关</div>'
        '</div></div></div>'
        '<div class="p-bar ch6-p01a-bar" data-reveal="2" style="padding:6px 14px;font-size:18px">第 4 章练的本事就是方向盘：<b>不聊透规矩就一路回车</b>，GSD 只会更快地写出工整却跑偏的代码</div>'
        '</div>'
    ),
    steps=["第 1 步：看项目大小决定上不上 GSD", "第 2 步：GSD 能替你省掉哪些体力活", "第 3 步：聊透边界的脑力活半步省不掉"],
)


# ---------- 第一次上手 ----------
scene(
    id="p05", segment="第一次上手",
    label="第一次上手，先看什么、不做什么",
    title="第一次上手，先看什么、不做什么？",
    lead="动手前先核对四项前置条件，这节只做只读摸底，不改规范也不改生产代码",
    html=(
        '<div class="p-bar is-light" data-reveal="0" style="font-size:20px">上手前四项检查点：<b>v1.24.0 版本与权限</b> · <b>第 5 章检查点可定位</b> · <b>docs/specs/ 完好</b> · <b>工作区干净</b></div>'
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:22px;margin-top:12px">'
        '<div class="p-box" data-role="tool" data-reveal="1" style="padding:16px 20px">'
        '<div class="p-head"><h3>本节只做（只读摸底）</h3><span class="p-tag" data-role="tool">6.1 范围</span></div>'
        '<ul class="p-exits" style="margin-top:10px;gap:8px">'
        '<li class="is-pass" style="font-size:20px">运行 <code>$gsd-onboard</code> 认识现有仓库</li>'
        '<li class="is-pass" style="font-size:20px">发起一次实际 mapper 调查，生产代码只读</li>'
        '<li class="is-pass" style="font-size:20px">主 Agent 抽查源码出处与跨文档结论</li></ul></div>'
        '<div class="p-box" data-role="gate" data-reveal="2" style="padding:16px 20px">'
        '<div class="p-head"><h3>本节不做（留给后续）</h3><span class="p-tag" data-role="gate">严守边界</span></div>'
        '<ul class="p-exits" style="margin-top:10px;gap:8px">'
        '<li class="is-stop" style="font-size:20px">不执行完整规范导入，不提前批准 CR-01</li>'
        '<li class="is-stop" style="font-size:20px">不修改任何生产代码或已有五层规范</li>'
        '<li class="is-stop" style="font-size:20px">不把已验收功能重拆成全套待开发任务</li></ul></div></div>'
    ),
    steps=["上手前四项检查点", "本节只做只读摸底", "本节不越界改代码"],
)

scene(
    id="p05a", segment="第一次上手",
    label="四个 mapper 怎么分工，谁来核对",
    title="四个 mapper 怎么分工，谁来核对？",
    lead="GSD 把代码调查拆给四个独立角色写入七份文档，但主 Agent 和人仍要抽查源码依据",
    html=redrawn(
        "gsd-workflow",
        "gsd-mapper-roles",
        style="course",
        max_height=306,
        source="据 open-gsd/gsd-core v1.24.0 固定提交 codebase mapper 分区设计与 OpenAI Codex Subagents 文档绘制；Brooks/Conway 为协作成本类比",
    ),
    steps=["左侧源码只读与规范禁改", "四个角色分区写七份文档", "主 Agent 与人抽查把关"],
    refs=[
        ref("Codex 官方文档：Subagents", "https://learn.chatgpt.com/codex/agent-configuration/subagents", "官方依据"),
        ref(f"GSD Core {GSD_TAG} 固定源码", f"{GSD_REPO}/tree/{GSD_SHA}", "框架源码"),
    ],
)

pending(
    "p06", "第一次上手",
    "当前副本对得上起点吗？第一次接触该怎么发出？",
    "待备课实跑后再写；不预写 Agent 回答或运行结果",
)

pending(
    "p07", "第一次上手",
    "怎样判断这次上手没有把已有规范覆盖掉？",
    "待备课实跑后再写；不预写 Agent 回答或运行结果",
)


# ---------- 判断与自检 ----------
scene(
    id="p08", segment="判断与自检",
    label="摸底做完了，现在就能改规则吗",
    title="摸底做完了，现在就能改规则吗？",
    lead="先看清我们现在处在第 6 章四步路线里的哪一步，再判断能不能直接动手改代码",
    html=(
        '<div class="p-box" data-role="us" data-reveal="0" style="padding:12px 18px">'
        '<div class="p-head"><h3 style="font-size:24px">学员判断：摸底文档生成好了，现在就能直接改规则和代码吗？</h3><span class="p-tag" data-role="us">先想一步</span></div></div>'
        '<div class="p-flow" style="--n:4;column-gap:32px;margin-top:12px" data-reveal="1">'
        '<div class="p-node" data-role="ok"><span class="p-num">6.1 · 当前停在这</span><h3>认清边界与摸底</h3><p>规范未丢，完成只读抽查</p></div>'
        '<div class="p-node" data-role="ctx" style="opacity:.65"><span class="p-num">6.2 · 下一步</span><h3>明确 CR-01 并建流</h3><p>导入规范，排验证矩阵</p></div>'
        '<div class="p-node" data-role="ctx" style="opacity:.65"><span class="p-num">6.3 · 再下一步</span><h3>验收工作流</h3><p>核对去向，拦住跑偏</p></div>'
        '<div class="p-node" data-role="ctx" style="opacity:.65"><span class="p-num">6.4 · 最后实施</span><h3>红绿测试与 UAT</h3><p>最小修改并人工验收</p></div></div>'
        '<div class="p-bar" data-reveal="2" style="margin-top:12px"><b>还不可以</b>：本节只完成定位与只读摸底；指向 CR-01 的工作流要到 6.2 才建立</div>'
    ),
    steps=["先做判断", "看清四步路线位置", "本节还不改规则"],
)

scene(
    id="p09", segment="判断与自检",
    label="初始化多出一套规划文档，怎么处理",
    title="初始化多出一套规划文档，怎么处理？",
    lead="如果框架初始化时生成了新的规划文档，先暂停比较下面两种做法哪一种守住了原有规范",
    html=(
        '<span class="p-pause" data-reveal="0">暂停 · 先比较两种做法，自己选定再往下看</span>'
        '<div class="p-quiz" style="margin-top:12px">'
        '<div class="p-q" data-role="gate">'
        '<div class="p-say">做法 A：用框架新生成的规划覆盖原来的五层规范，后面全按新的走</div>'
        '<span class="p-stamp" data-role="gate" data-reveal="1">✗ 越界覆盖</span>'
        '<div style="margin-top:8px;font-size:19px;color:#A8350F" data-reveal="1">已批准的 <code>docs/specs/</code> 是需求依据，覆盖后会丢失前面锁定的产品边界</div></div>'
        '<div class="p-q" data-role="ok">'
        '<div class="p-say">做法 B：保留已有规范作为需求依据，把新生成的材料当成待核对的工作资产</div>'
        '<span class="p-stamp" data-role="ok" data-reveal="2">✓ 守住依据</span>'
        '<div style="margin-top:8px;font-size:19px;color:#11652F" data-reveal="2">框架产物只管辅助调查与执行进度，每一条都须对回既有规范核对</div></div></div>'
    ),
    steps=["暂停比较两种做法", "做法 A：越界覆盖", "做法 B：守住既有依据"],
)

scene(
    id="p10", segment="小结",
    label="带着什么进入 6.2", title="带着什么进入 6.2？",
    lead="记住这节的核心判断与三项结果，下一节去明确 CR-01 并把工作流建起来",
    html=(
        '<div class="p-sketch">'
        '<div class="p-ribbon" data-reveal="0">6.1 小结 · 先守住原有规范，再接社区框架</div>'
        '<div data-reveal="0"><h3 style="text-align:center">一个核心判断</h3>'
        '<div class="p-star" style="width:220px;font-size:22px">再接一套框架<br>是为了接手规范<br>不是另起炉灶</div></div>'
        '<div data-reveal="1"><h3>本节留下的</h3><ul class="p-exits" style="gap:10px">'
        '<li class="is-pass" style="font-size:21px">SDD 与 GSD 的角色定位</li>'
        '<li class="is-pass" style="font-size:21px">不覆盖 <code>docs/specs/</code> 的硬边界</li>'
        '<li class="is-pass" style="font-size:21px">固定版本与一次经抽查的摸底</li></ul></div>'
        '<div class="p-next" data-reveal="2"><h3>下一节</h3><div class="p-box" data-role="us">'
        '<h3>6.2 构建工作流</h3>'
        '<p>亮出目标 CR-01，把已有规范接进 GSD 工作流</p></div></div>'
        '</div>'
    ),
    steps=["一个核心判断", "本节留下的", "下一节 6.2"],
)

lesson.write()
