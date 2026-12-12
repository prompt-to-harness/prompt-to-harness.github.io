#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""5.1 规范写好了，怎么知道第一个任务做对了：页面源，生成 lesson.js。"""
import sys
from html import escape
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "tools"))
from lessonkit import (  # noqa: E402
    Lesson,
    code_lines,
    cover_handoff,
    diff_arch,
    flow_arrow_svg,
    json_card,
    pop,
    repro,
    short_prompt_list,
    sketch_recap,
    teach,
)

lesson = Lesson(
    __file__,
    "5.1",
    "规范写好了，怎么知道第一个任务做对了",
    summary="先用 13 组固定例子做完并验对纯数据差异计算，再复盘单任务三招基本功：发短指令指文件、建报错回路让 AI 自修、人定答案加故意改坏验真",
    prep=[
        "在教学副本 jsoncrack.com 核对当前停在第 4 章交卷的 course/ch04-baseline 分支，git status --short 为空，并清掉残留编译产物（pnpm --filter jsoncrack-react clean）",
        "编辑器预先打开 docs/specs/TASKS.md（TASK-01）、SPEC.md、ACCEPTANCE.md、PLAN.md 与 docs/specs/fixtures/index.json",
        "确认终端 Node.js 版本可直接运行 packages/jsoncrack-react/scripts/check-diff.ts（Node 22.6+，推荐 Node 24+）",
    ],
)
scene = lesson.scene

KEY_ORDER_BEFORE = [
    "{",
    '  "name": "Lin",',
    '  "age": 20,',
    '  "tags": ["a", "b"]',
    "}",
]

KEY_ORDER_AFTER = [
    "{",
    '  "tags": ["a", "b"],',
    '  "age": 20,',
    '  "name": "Lin"',
    "}",
]

PROMPT_P06_TASK01 = """请阅读 docs/specs/TASKS.md 的 §0（全程禁止改动）、§1（TASK-01）、§5（Draft 边界）和 §6（非目标），并按 §1「输入」表自行查阅关联的 SPEC.md、ACCEPTANCE.md、PLAN.md、fixtures/README.md 与 index.json。

请**只完成 TASK-01（差异模型纯逻辑）**，严格遵守允许改动范围、禁止改动清单与完成标准，不引入任何新依赖或测试框架。

额外补充两点源码约束：
1. 修改 packages/jsoncrack-react/vite.config.ts 与 package.json（exports）增开无 React 子入口时，注意多入口 fileName 不要互相覆盖，且原 "." 主入口行为不变；check-diff.ts 须直接导入构建后的无 React 子入口产物以实证 PLAN 风险 R-1。
2. scripts/check-diff.ts 仅使用 Node 原生可运行语法（不要用 enum 等非可擦除语法），断言预期直接取自 docs/specs/fixtures/index.json 与 ACCEPTANCE.md，不要调用待测比较逻辑生成期望。

完成后按顺序跑通：pnpm --filter jsoncrack-react lint、pnpm --filter jsoncrack-react build、node packages/jsoncrack-react/scripts/check-diff.ts，并附上 git diff --stat、git status --short --untracked-files=all 和命令实测输出。"""

P07_RUN_LOG = """===== git diff --stat =====
 packages/jsoncrack-react/package.json   |  4 ++++
 packages/jsoncrack-react/src/index.ts   |  3 +++
 packages/jsoncrack-react/src/types.ts   |  3 +++
 packages/jsoncrack-react/vite.config.ts | 24 +++++++++++++++++++++---
 4 files changed, 31 insertions(+), 3 deletions(-)

===== git status --short --untracked-files=all =====
 M packages/jsoncrack-react/package.json
 M packages/jsoncrack-react/src/index.ts
 M packages/jsoncrack-react/src/types.ts
 M packages/jsoncrack-react/vite.config.ts
?? packages/jsoncrack-react/scripts/check-diff.ts
?? packages/jsoncrack-react/src/diff/compare.ts
?? packages/jsoncrack-react/src/diff/count.ts
?? packages/jsoncrack-react/src/diff/index.ts
?? packages/jsoncrack-react/src/diff/paths.ts
?? packages/jsoncrack-react/src/diff/types.ts
?? packages/jsoncrack-react/src/diff/values.ts

===== 1) pnpm --filter jsoncrack-react lint =====
# 首跑捕获 compare.ts、paths.ts、index.ts、types.ts 共 5 处 Prettier 格式错 → 格式化修复后重跑：
> tsc -p tsconfig.build.json --noEmit && eslint src && prettier --check src
All matched files use Prettier code style!
EXIT_CODE=0

===== 2) pnpm --filter jsoncrack-react build =====
# 多入口首建曾将 CSS 改名为 jsoncrack-react.css，配置 cssFileName: "index" 后保住 dist/index.css：
vite v6.4.1 building for production...
✓ 21 modules transformed.
dist/index.css   3.35 kB │ gzip: 1.20 kB
dist/diff.js     5.03 kB │ gzip: 1.51 kB
dist/index.js   22.31 kB │ gzip: 7.11 kB
✓ built in 108ms
EXIT_CODE=0

===== 3) node packages/jsoncrack-react/scripts/check-diff.ts =====
# 注：首跑曾真实拦下漏写标量比较分支导致的 60 条断言失败，修复后重跑全绿：
差异模型校验通过：13 个素材（AC-01~AC-13 的模型侧预期）
  ✓ c01-identical（AC-01）直接差异数 = 0
  ✓ c02-key-order（AC-02）直接差异数 = 0
  ✓ c03-nested（AC-03）直接差异数 = 3
  ✓ c04-crud（AC-04）直接差异数 = 3
  ✓ c05-object-added（AC-05）直接差异数 = 1
  ✓ c06-object-removed（AC-06）直接差异数 = 1
  ✓ c07-array-added（AC-07）直接差异数 = 1
  ✓ c08-array-removed（AC-08）直接差异数 = 1
  ✓ c09-array-index（AC-09）直接差异数 = 3
  ✓ c10-type-change（AC-10）直接差异数 = 1
  ✓ c11-null-to-value（AC-11）直接差异数 = 1
  ✓ c12-null-both（AC-12）直接差异数 = 0
  ✓ c13-value-to-null（AC-13）直接差异数 = 1
EXIT_CODE=0

===== 4) 反向验证（故意破坏实现规则重跑校验） =====
# ① 破坏 src/diff/count.ts 整棵增删不重复计数 → 捕获 4 条失败：
  - c05-object-added（AC-05） 直接差异数应为 1，实际 5
  - c06-object-removed（AC-06） 直接差异数应为 1，实际 5
  - c07-array-added（AC-07） 直接差异数应为 1，实际 4
  - c08-array-removed（AC-08） 直接差异数应为 1，实际 4
# ② 破坏 src/diff/compare.ts 的 hasDiffDescendant → 捕获 18 条失败（含 c03-nested / 与 /user）
# 还原两处改动并重跑后恢复 EXIT_CODE=0"""


# ---------- 开篇 ----------
scene(
    id="p01",
    segment="开篇",
    layout="lesson-cover",
    label="第一个任务，怎么才算做对了",
    title="第一个任务怎么才算对？",
    lead="规范和例子都齐了，先动手做完并验对第一个任务",
    html=cover_handoff(
        1,
        "第 4 章已交卷",
        "写好的五层规范和 20 组例子",
        "<code>docs/specs/</code> 和 <code>fixtures/</code> 都进了仓库，业务代码还没动",
        "第 5 章要做什么",
        [
            "按第 4 章拆好的 4 个任务，从算差异一路做到网页版 <b>JSON Diff</b> 能用",
            "顺手练会几件核心本事：划清范围、防 AI 跑偏、跑偏救场和做准 <b>AI Review</b>",
            "把全部验收案例和老页面测过关，最后带走几个写代码卡住时的顺手招数",
        ],
    ),
    steps=["本章位置", "第 4 章已交卷", "第 5 章要做什么"],
)

P01A_VIZ_1 = (
    '<svg viewBox="0 0 216 64" role="img" aria-label="两份 JSON 经过比较算出新增、删除和改动数量">'
    "<defs>"
    '<marker id="ch5-p01a-v1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">'
    '<path d="M 1 1 L 9 5 L 1 9 z" fill="#243042"/></marker>'
    "</defs>"
    '<rect x="6" y="7" width="48" height="22" rx="5" fill="#F2EDE1" stroke="#9C8B66" stroke-width="1.5"/>'
    '<text x="30" y="22" text-anchor="middle" style="font-family:var(--p-mono)" font-size="11.5" font-weight="700" fill="#243042">{A}</text>'
    '<rect x="6" y="35" width="48" height="22" rx="5" fill="#F2EDE1" stroke="#9C8B66" stroke-width="1.5"/>'
    '<text x="30" y="50" text-anchor="middle" style="font-family:var(--p-mono)" font-size="11.5" font-weight="700" fill="#243042">{B}</text>'
    '<path d="M 59 32 L 84 32" fill="none" stroke="#243042" stroke-width="2.2" stroke-linecap="round" marker-end="url(#ch5-p01a-v1)"/>'
    '<rect x="92" y="16" width="36" height="32" rx="7" fill="#E3F2E6" stroke="#15803D" stroke-width="1.5"/>'
    '<text x="110" y="37" text-anchor="middle" style="font-family:var(--p-mono)" font-size="12.5" font-weight="700" fill="#11652F">+1</text>'
    '<rect x="133" y="16" width="36" height="32" rx="7" fill="#FCE6DD" stroke="#D9481C" stroke-width="1.5"/>'
    '<text x="151" y="37" text-anchor="middle" style="font-family:var(--p-mono)" font-size="12.5" font-weight="700" fill="#A8350F">−1</text>'
    '<rect x="174" y="16" width="36" height="32" rx="7" fill="#E0F3EF" stroke="#0F8A7A" stroke-width="1.5"/>'
    '<text x="192" y="37" text-anchor="middle" style="font-family:var(--p-mono)" font-size="12.5" font-weight="700" fill="#0B6B5F">~1</text>'
    "</svg>"
)

P01A_VIZ_2 = (
    '<svg viewBox="0 0 216 64" role="img" aria-label="合并树保留新增、改动和删掉的节点">'
    '<line x1="108" y1="25" x2="38" y2="37" stroke="#15803D" stroke-width="1.6"/>'
    '<line x1="108" y1="25" x2="108" y2="37" stroke="#0F8A7A" stroke-width="1.6"/>'
    '<line x1="108" y1="25" x2="178" y2="37" stroke="#D9481C" stroke-width="1.6" stroke-dasharray="3 2"/>'
    '<rect x="76" y="5" width="64" height="20" rx="5" fill="#F2EDE1" stroke="#9C8B66" stroke-width="1.5"/>'
    '<text x="108" y="19" text-anchor="middle" style="font-family:var(--p-mono)" font-size="11.5" font-weight="700" fill="#243042">user</text>'
    '<rect x="10" y="37" width="56" height="22" rx="6" fill="#E3F2E6" stroke="#15803D" stroke-width="1.5"/>'
    '<text x="38" y="52" text-anchor="middle" style="font-family:var(--p-body)" font-size="11.5" font-weight="700" fill="#11652F">+ 新增</text>'
    '<rect x="80" y="37" width="56" height="22" rx="6" fill="#E0F3EF" stroke="#0F8A7A" stroke-width="1.5"/>'
    '<text x="108" y="52" text-anchor="middle" style="font-family:var(--p-body)" font-size="11.5" font-weight="700" fill="#0B6B5F">~ 改动</text>'
    '<rect x="150" y="37" width="56" height="22" rx="6" fill="#FCE6DD" stroke="#D9481C" stroke-width="1.5" stroke-dasharray="4 2"/>'
    '<text x="178" y="52" text-anchor="middle" style="font-family:var(--p-body)" font-size="11.5" font-weight="700" fill="#A8350F">− 删掉</text>'
    "</svg>"
)

P01A_VIZ_3 = (
    '<svg viewBox="0 0 216 64" role="img" aria-label="双输入页面带出错侧提示与合并图展示区">'
    "<defs>"
    '<marker id="ch5-p01a-v3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">'
    '<path d="M 1 1 L 9 5 L 1 9 z" fill="#0F8A7A"/></marker>'
    "</defs>"
    '<rect x="6" y="4" width="204" height="56" rx="7" fill="#FFFDF7" stroke="#0F8A7A" stroke-width="1.6"/>'
    '<rect x="6" y="4" width="204" height="16" rx="6" fill="#E0F3EF"/>'
    '<text x="26" y="15" text-anchor="middle" style="font-family:var(--p-mono)" font-size="10.5" font-weight="700" fill="#0B6B5F">/diff</text>'
    '<rect x="12" y="25" width="54" height="29" rx="5" fill="#F2EDE1" stroke="#9C8B66" stroke-width="1.4"/>'
    '<text x="39" y="43" text-anchor="middle" style="font-family:var(--p-mono)" font-size="10.5" font-weight="700" fill="#243042">Before</text>'
    '<rect x="72" y="25" width="54" height="29" rx="5" fill="#FCE6DD" stroke="#D9481C" stroke-width="1.4"/>'
    '<text x="99" y="43" text-anchor="middle" style="font-family:var(--p-mono)" font-size="10.5" font-weight="700" fill="#A8350F">After</text>'
    '<circle cx="125" cy="25" r="7" fill="#D9481C"/>'
    '<text x="125" y="28.5" text-anchor="middle" style="font-family:var(--p-mono)" font-size="10" font-weight="700" fill="#fff">!</text>'
    '<path d="M 134 39 L 154 39" fill="none" stroke="#0F8A7A" stroke-width="2" stroke-linecap="round" marker-end="url(#ch5-p01a-v3)"/>'
    '<rect x="160" y="25" width="44" height="29" rx="5" fill="#E0F3EF" stroke="#0F8A7A" stroke-width="1.4"/>'
    '<text x="182" y="43" text-anchor="middle" style="font-family:var(--p-body)" font-size="11.5" font-weight="700" fill="#0B6B5F">结果图</text>'
    "</svg>"
)

P01A_VIZ_4 = (
    '<svg viewBox="0 0 216 64" role="img" aria-label="差异总数、只看变化开关与全套验收通过">'
    '<rect x="8" y="5" width="200" height="24" rx="6" fill="#F2EDE1" stroke="#9C8B66" stroke-width="1.4"/>'
    '<text x="42" y="21" text-anchor="middle" style="font-family:var(--p-body)" font-size="12" font-weight="700" fill="#243042">3 处</text>'
    '<rect x="98" y="8" width="102" height="18" rx="9" fill="#FFFDF7" stroke="#15803D" stroke-width="1.4"/>'
    '<text x="149" y="20.5" text-anchor="middle" style="font-family:var(--p-body)" font-size="11" font-weight="700" fill="#11652F">只看变化</text>'
    '<rect x="28" y="35" width="160" height="24" rx="12" fill="#E3F2E6" stroke="#15803D" stroke-width="1.6"/>'
    '<text x="108" y="51" text-anchor="middle" style="font-family:var(--p-body)" font-size="12.5" font-weight="700" fill="#11652F">✓ 全套验过</text>'
    "</svg>"
)

scene(
    id="p01a",
    segment="开篇",
    label="先回顾一下：第 4 章留下的 4 个任务",
    title="先回顾一下：第 4 章留下的 4 个任务",
    lead="第 4 章把 JSON Diff 拆成了 4 步，5.1 到 5.4 就照着这个顺序一步步做完",
    html=(
        '<div class="ch5-keep-lit ch5-p01a-wrap">'
        '<div class="ch5-p01a-phases">'
        '<div class="ch5-p01a-phase" data-role="us" data-reveal="0">'
        '<span class="ch5-p01a-phase-dot">前半段</span>'
        "<span>先打好底层 · 只动共享包</span>"
        "</div>"
        '<div class="ch5-p01a-conn" data-reveal="1" aria-hidden="true">'
        + flow_arrow_svg("p01a-top", "#0F8A7A", "0.08s", width=28)
        + "</div>"
        '<div class="ch5-p01a-phase" data-role="tool" data-reveal="1">'
        '<span class="ch5-p01a-phase-dot">后半段</span>'
        "<span>再接上网页 · 做出能用的页面</span>"
        "</div></div>"
        '<div class="ch5-p01a-flow">'
        '<div class="ch5-p01a-card is-now" data-role="us" data-reveal="0">'
        '<div class="ch5-p01a-top"><span class="ch5-p01a-sec">5.1</span><span class="ch5-p01a-task">TASK-01</span></div>'
        f'<div class="ch5-p01a-viz">{P01A_VIZ_1}</div>'
        "<h3>先把区别算清楚</h3>"
        "<p>不碰页面，先把两份 JSON 哪里加、删、改了算准确</p>"
        '<div class="ch5-p01a-out">本节先做 · 跑脚本验对</div>'
        "</div>"
        '<div class="ch5-p01a-conn" data-reveal="0">'
        "<span>算对了</span>"
        + flow_arrow_svg("p01a-a1", "#243042", "0.12s", width=30)
        + "</div>"
        '<div class="ch5-p01a-card" data-role="ctx" data-reveal="0">'
        '<div class="ch5-p01a-top"><span class="ch5-p01a-sec">5.2</span><span class="ch5-p01a-task">TASK-02</span></div>'
        f'<div class="ch5-p01a-viz">{P01A_VIZ_2}</div>'
        "<h3>再画进一张图里</h3>"
        "<p>拿算好的结果画合并图，删掉的也留着，太大就不画</p>"
        '<div class="ch5-p01a-out">接第 1 步 · 画图组件</div>'
        "</div>"
        '<div class="ch5-p01a-conn" data-reveal="1">'
        "<span>画通了</span>"
        + flow_arrow_svg("p01a-a2", "#0F8A7A", "0.08s", width=30)
        + "</div>"
        '<div class="ch5-p01a-card" data-role="tool" data-reveal="1">'
        '<div class="ch5-p01a-top"><span class="ch5-p01a-sec">5.3</span><span class="ch5-p01a-task">TASK-03</span></div>'
        f'<div class="ch5-p01a-viz">{P01A_VIZ_3}</div>'
        "<h3>做双输入新页面</h3>"
        "<p>新开 <code>/diff</code> 贴两份 JSON，写错指明哪边错，旧图不丢</p>"
        '<div class="ch5-p01a-out">接前 2 步 · 网页能用</div>'
        "</div>"
        '<div class="ch5-p01a-conn" data-reveal="1">'
        "<span>接稳了</span>"
        + flow_arrow_svg("p01a-a3", "#15803D", "0.22s", width=30)
        + "</div>"
        '<div class="ch5-p01a-card" data-role="ok" data-reveal="1">'
        '<div class="ch5-p01a-top"><span class="ch5-p01a-sec">5.4</span><span class="ch5-p01a-task">TASK-04</span></div>'
        f'<div class="ch5-p01a-viz">{P01A_VIZ_4}</div>'
        "<h3>补细节再整体验收</h3>"
        "<p>补齐总数、只看变化和文字标记，全套案例和老页面过一遍</p>"
        '<div class="ch5-p01a-out">最后收尾 · 整体验收</div>'
        "</div></div>"
        '<div class="p-bar ch5-p01a-bar" data-reveal="2"><b>按顺序来：</b>前一步做完验过，下一步直接接着用；原有单份 JSON 老页面全程不动，<b>5.1 先从 TASK-01 动手</b></div>'
        "</div>"
    ),
    steps=["先打底层：5.1 算清楚、5.2 画成图", "再接网页：5.3 双输入、5.4 补细节验收", "按顺序推进，5.1 先做 TASK-01"],
)


# ---------- 看懂考题 ----------
P02_MATCH_SVG = (
    '<svg viewBox="0 0 112 184" width="112" height="184" style="display:block" role="img" aria-label="三条交叉连线一一对上两侧的 name、age 和 tags">'
    '<path class="ch5-flow-line" pathLength="1" style="--delay:0.05s" d="M 4 64 C 42 64, 70 132, 108 132" fill="none" stroke="#5A51D1" stroke-width="2.8" stroke-linecap="round"/>'
    '<path class="ch5-flow-line" pathLength="1" style="--delay:0.18s" d="M 4 98 L 108 98" fill="none" stroke="#0F8A7A" stroke-width="2.8" stroke-linecap="round"/>'
    '<path class="ch5-flow-line" pathLength="1" style="--delay:0.30s" d="M 4 132 C 42 132, 70 64, 108 64" fill="none" stroke="#15803D" stroke-width="2.8" stroke-linecap="round"/>'
    '<rect x="8" y="4" width="96" height="30" rx="15" fill="#F2EDE1" stroke="#9C8B66" stroke-width="1.8"/>'
    '<text x="56" y="24" text-anchor="middle" style="font-family:var(--p-body)" font-size="14" font-weight="700" fill="#6E6043">只换了顺序</text>'
    "</svg>"
)

scene(
    id="p02",
    segment="看懂考题",
    label="这两份 JSON，算几处差异",
    title="这两份 JSON，算几处差异？",
    lead="先不急着动手，拿仓库里 c02 的例子试算一下",
    html=(
        '<div class="ch5-keep-lit" style="display:grid;grid-template-columns:minmax(0,1fr) 112px minmax(0,1fr) minmax(0,.82fr);gap:12px;align-items:center">'
        '<div data-reveal="0">'
        + json_card("Before", KEY_ORDER_BEFORE, "c02-key-order")
        + "</div>"
        '<div data-reveal="1">'
        + P02_MATCH_SVG
        + "</div>"
        '<div data-reveal="0">'
        + json_card("After", KEY_ORDER_AFTER, "c02-key-order")
        + "</div>"
        '<div style="display:flex;flex-direction:column;gap:10px;min-width:0">'
        '<div class="p-box" data-role="us" data-reveal="2" style="padding:14px 18px">'
        '<span class="p-tag" data-role="us">先算一算</span>'
        '<h3 style="font-size:24px;margin:2px 0 6px">按第 4 章定好的规则，算几处差异？</h3>'
        '<p style="font-size:18px;color:var(--p-muted)">提示：字段和值一个都没改，只是排的顺序调换了</p></div>'
        '<div class="p-box ch5-stamp-drop" data-role="ok" data-reveal="3" style="padding:12px 16px;--delay:0.08s">'
        '<span class="p-tag" data-role="ok">✓ 0 处差异</span>'
        '<p style="font-size:19px;font-weight:700;color:#11652F">全部节点都是 <code>unchanged</code></p>'
        '<p style="font-size:16px;color:#4A5260;margin-top:3px">规则 <code>REQ-001</code> · 案例 <code>AC-02</code></p>'
        "</div></div></div>"
        '<p class="source-note">实际例子：docs/specs/fixtures/c02-key-order.before.json / after.json</p>'
    ),
    steps=["看清左右两份输入", "三个字段都能一一对上", "先自己算一下", "结论：0 处差异"],
)

P03_TOP_SVG = (
    '<svg class="ch5-svg-stage" viewBox="0 0 1120 108" role="img" aria-label="对象内部换顺序结果不变，左右整份对调后增删方向完全反过来">'
    "<defs>"
    '<marker id="ch5-p03-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">'
    '<path d="M 1 1 L 9 5 L 1 9 z" fill="#15803D"/></marker>'
    '<marker id="ch5-p03-arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">'
    '<path d="M 1 1 L 9 5 L 1 9 z" fill="#D9481C"/></marker>'
    "</defs>"
    '<g filter="url(#p-rough)">'
    '<rect x="4" y="6" width="540" height="96" rx="12" fill="#E3F2E6" stroke="#15803D" stroke-width="2.2"/>'
    '<rect x="576" y="6" width="540" height="96" rx="12" fill="#FCE6DD" stroke="#D9481C" stroke-width="2.2"/>'
    "</g>"
    '<text x="24" y="34" style="font-family:var(--p-body)" font-size="18" font-weight="700" fill="#11652F">① 对象里面换顺序</text>'
    '<rect x="408" y="14" width="118" height="28" rx="14" fill="#15803D"/>'
    '<text x="467" y="33" text-anchor="middle" style="font-family:var(--p-body)" font-size="14.5" font-weight="700" fill="#fff">结果不变 · 0 处</text>'
    '<text x="24" y="72" style="font-family:var(--p-mono)" font-size="18" fill="#18202B">{"a":1, "b":2}</text>'
    '<path class="ch5-flow-line" pathLength="1" style="--delay:0.1s" d="M 192 66 L 260 66" fill="none" stroke="#15803D" stroke-width="2.8" marker-start="url(#ch5-p03-arr-g)" marker-end="url(#ch5-p03-arr-g)"/>'
    '<text x="274" y="72" style="font-family:var(--p-mono)" font-size="18" fill="#18202B">{"b":2, "a":1}</text>'
    '<text x="596" y="34" style="font-family:var(--p-body)" font-size="18" font-weight="700" fill="#A8350F">② 把 Before / After 对调</text>'
    '<rect x="974" y="14" width="124" height="28" rx="14" fill="#D9481C"/>'
    '<text x="1036" y="33" text-anchor="middle" style="font-family:var(--p-body)" font-size="14.5" font-weight="700" fill="#fff">方向反了，全变</text>'
    '<text x="596" y="64" style="font-family:var(--p-mono)" font-size="16.5" fill="#18202B">{"x":1} → {}</text>'
    '<text x="738" y="64" style="font-family:var(--p-body)" font-size="16" font-weight="700" fill="#A8350F">算删掉 (− removed)</text>'
    '<text x="596" y="90" style="font-family:var(--p-mono)" font-size="16.5" fill="#18202B">{} → {"x":1}</text>'
    '<text x="738" y="90" style="font-family:var(--p-body)" font-size="16" font-weight="700" fill="#11652F">反过来算新增 (+ added)</text>'
    "</svg>"
)

P03_BOT_LEFT_SVG = (
    '<svg class="ch5-svg-stage" viewBox="0 0 510 170" role="img" aria-label="老解析器用自增序号发编号，换顺序后编号错位制造假差异">'
    '<g filter="url(#p-rough)">'
    '<rect x="4" y="4" width="502" height="162" rx="12" fill="#FFFDF7" stroke="#D9481C" stroke-width="2.2"/>'
    "</g>"
    '<text x="20" y="30" style="font-family:var(--p-body)" font-size="17" font-weight="700" fill="#A8350F">踩坑写法：直接拿老 parser.ts 的节点编号比</text>'
    '<rect x="20" y="46" width="166" height="44" rx="8" fill="#F2EDE1" stroke="#9C8B66" stroke-width="1.6"/>'
    '<text x="103" y="73" text-anchor="middle" style="font-family:var(--p-mono)" font-size="15.5" font-weight="700" fill="#243042">Before: #1 name</text>'
    '<rect x="20" y="106" width="166" height="44" rx="8" fill="#F2EDE1" stroke="#9C8B66" stroke-width="1.6"/>'
    '<text x="103" y="133" text-anchor="middle" style="font-family:var(--p-mono)" font-size="15.5" font-weight="700" fill="#243042">After:  #3 name</text>'
    '<path class="ch5-flow-line" pathLength="1" style="--delay:0.15s" d="M 188 68 L 252 96" fill="none" stroke="#D9481C" stroke-width="2.8" stroke-linecap="round"/>'
    '<path class="ch5-flow-line" pathLength="1" style="--delay:0.25s" d="M 188 128 L 252 102" fill="none" stroke="#D9481C" stroke-width="2.8" stroke-linecap="round"/>'
    '<g class="ch5-stamp-drop" style="--delay:0.35s">'
    '<rect x="260" y="56" width="228" height="84" rx="10" fill="#FCE6DD" stroke="#D9481C" stroke-width="2.2"/>'
    '<text x="374" y="90" text-anchor="middle" style="font-family:var(--p-body)" font-size="18.5" font-weight="700" fill="#A8350F">✗ #1 ≠ #3 对不上</text>'
    '<text x="374" y="118" text-anchor="middle" style="font-family:var(--p-body)" font-size="15.5" fill="#8E2C0C">字段一换序，冒出一堆假差异</text>'
    "</g></svg>"
)

P03_BOT_RIGHT_SVG = (
    '<svg class="ch5-svg-stage" viewBox="0 0 510 170" role="img" aria-label="绕开编号，改按 JSON 路径对齐两侧节点">'
    "<defs>"
    '<marker id="ch5-p03-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">'
    '<path d="M 1 1 L 9 5 L 1 9 z" fill="#0F8A7A"/></marker>'
    "</defs>"
    '<g filter="url(#p-rough)">'
    '<rect x="4" y="4" width="502" height="162" rx="12" fill="#E0F3EF" stroke="#0F8A7A" stroke-width="2.2"/>'
    "</g>"
    '<text x="20" y="30" style="font-family:var(--p-body)" font-size="17" font-weight="700" fill="#0B6B5F">正确写法：绕开编号，统一按 JSON 路径对齐</text>'
    '<rect x="20" y="48" width="184" height="44" rx="8" fill="#FFFDF7" stroke="#0F8A7A" stroke-width="1.8"/>'
    '<text x="112" y="75" text-anchor="middle" style="font-family:var(--p-mono)" font-size="15.5" font-weight="700" fill="#243042">Before /user/name</text>'
    '<rect x="20" y="106" width="184" height="44" rx="8" fill="#FFFDF7" stroke="#0F8A7A" stroke-width="1.8"/>'
    '<text x="112" y="133" text-anchor="middle" style="font-family:var(--p-mono)" font-size="15.5" font-weight="700" fill="#243042">After  /user/name</text>'
    '<path class="ch5-flow-line" pathLength="1" style="--delay:0.15s" d="M 206 70 L 266 96" fill="none" stroke="#0F8A7A" stroke-width="2.8" stroke-linecap="round" marker-end="url(#ch5-p03-arr-teal)"/>'
    '<path class="ch5-flow-line" pathLength="1" style="--delay:0.25s" d="M 206 128 L 266 102" fill="none" stroke="#0F8A7A" stroke-width="2.8" stroke-linecap="round" marker-end="url(#ch5-p03-arr-teal)"/>'
    '<g class="ch5-stamp-drop" style="--delay:0.35s">'
    '<rect x="272" y="56" width="220" height="84" rx="10" fill="#E3F2E6" stroke="#15803D" stroke-width="2.2"/>'
    '<text x="382" y="90" text-anchor="middle" style="font-family:var(--p-body)" font-size="18.5" font-weight="700" fill="#11652F">✓ 路径直接对齐</text>'
    '<text x="382" y="118" text-anchor="middle" style="font-family:var(--p-body)" font-size="15.5" fill="#11652F">怎么换顺序都能找对人</text>'
    "</g></svg>"
)

scene(
    id="p03",
    segment="看懂考题",
    label="换键顺序 ≠ 左右对调，为什么不用老编号",
    title="换键顺序 ≠ 左右对调，为什么不用老编号？",
    lead="先分清两种“换顺序”，再看为什么不能直接拿旧解析器的节点编号去比",
    html=(
        '<div class="ch5-keep-lit" style="display:flex;flex-direction:column;gap:12px">'
        '<div data-reveal="0">'
        + P03_TOP_SVG
        + "</div>"
        '<div style="display:grid;grid-template-columns:minmax(0,1fr) 42px minmax(0,1fr);gap:8px;align-items:center">'
        '<div data-reveal="1">'
        + P03_BOT_LEFT_SVG
        + "</div>"
        '<div data-reveal="2" style="display:flex;justify-content:center">'
        + flow_arrow_svg("p03-mid", "#0F8A7A", "0.08s", width=36)
        + "</div>"
        '<div data-reveal="2">'
        + P03_BOT_RIGHT_SVG
        + "</div></div></div>"
    ),
    steps=["分清键换顺序和左右对调", "老解析器自增编号会错位", "改按 JSON 路径对齐两侧"],
)

scene(
    id="p04",
    segment="看懂考题",
    label="13 组测试例子，分成哪三批",
    title="13 组测试例子，分成哪三批？",
    lead="不用死记编号，按从常见到容易算错的顺序分成三批来看",
    html=(
        '<div class="ch5-keep-lit ch5-tier-stack">'
        '<div class="ch5-tier-row" data-role="ctx" data-reveal="0">'
        '<div class="ch5-tier-badge"><span class="ch5-tier-num">1</span><div><h3>基础情况</h3><small>先过常规增删改</small></div></div>'
        '<div class="ch5-tier-chips">'
        '<div class="ch5-tier-chip" data-role="ctx"><code>c01</code>一模一样 → 0 处</div>'
        '<div class="ch5-tier-chip" data-role="ctx"><code>c02</code>键换顺序 → 0 处</div>'
        '<div class="ch5-tier-chip" data-role="ctx"><code>c03 · c04</code>嵌套与增删改混合 → 各 3 处</div>'
        "</div></div>"
        '<div class="ch5-tier-row" data-role="gate" data-reveal="1">'
        '<div class="ch5-tier-badge"><span class="ch5-tier-num">2</span><div><h3>容易算错的坑</h3><small>子树、数组与改类型</small></div></div>'
        '<div class="ch5-tier-chips">'
        '<div class="ch5-tier-chip" data-role="gate"><code>c05–c08</code>整块增删只在根部计 1 处</div>'
        '<div class="ch5-tier-chip" data-role="gate"><code>c09</code>数组按位置比（插一个全错位）</div>'
        '<div class="ch5-tier-chip" data-role="gate"><code>c10</code><code>1</code> → <code>"1"</code> 改类型算 changed</div>'
        "</div></div>"
        '<div class="ch5-tier-row" data-role="ok" data-reveal="2">'
        '<div class="ch5-tier-badge"><span class="ch5-tier-num">3</span><div><h3>特殊约定 null</h3><small>第 4 章已拍板（REQ-003）</small></div></div>'
        '<div class="ch5-tier-chips">'
        '<div class="ch5-tier-chip" data-role="ok"><code>c11–c13</code>字段值为 <code>null</code> 一律视同这个字段不存在</div>'
        '<div class="ch5-tier-chip" data-role="us"><b>只查纯数据计算：</b>画合并图、网页输入、超限留给后面</div>'
        "</div></div></div>"
        '<p class="source-note">对应 AC-02、AC-04～AC-13（含 AC-01、AC-03 的纯数据部分），答案直接取自 fixtures/index.json</p>'
    ),
    steps=["第 1 批：常规增删改和换顺序", "第 2 批：整块子树、数组和改类型", "第 3 批：null 约定与本节边界"],
)


# ---------- 动手前先划边界 ----------
scene(
    id="p05",
    segment="划定边界",
    label="怎么让 AI 只干这一件事",
    title="怎么让 AI 只干这一件事？",
    lead="动手前做好三件事：锁禁区、拆入口、发短指令",
    html=(
        '<div class="ch5-keep-lit" style="display:flex;flex-direction:column;gap:9px">'
        '<div data-reveal="0">'
        '<div style="margin-bottom:5px"><span class="ch5-step-pill" data-role="us">① 划清动哪、不动哪：只改 src/diff/ 和导出配置，下面 6 个老文件一行不动</span></div>'
        + diff_arch(active="model", reveal=None)
        + "</div>"
        '<div class="ch5-p05-flow">'
        '<div class="p-box" data-role="ctx" data-reveal="1" style="padding:10px 14px">'
        '<div class="p-head" style="margin-bottom:4px"><h3 style="font-size:20px">② 拆出不带 React 的入口</h3><span class="p-tag" data-role="ctx" style="font-size:15px;padding:3px 9px">解决怎么验</span></div>'
        '<p style="font-size:17px;line-height:1.38">仓库没测试框架，老入口又绑着浏览器。拆出纯逻辑入口，让 Node 直接跑 <code>check-diff.ts</code> 对 13 组答案</p></div>'
        '<div class="ch5-p05-join" data-reveal="2">'
        + flow_arrow_svg("p05-join", "#5A51D1", "0.1s", width=34)
        + "</div>"
        '<div class="p-box" data-role="agent" data-reveal="2" style="padding:10px 14px">'
        '<div class="p-head" style="margin-bottom:4px"><h3 style="font-size:20px">③ 发短指令，只补关键点</h3><span class="p-tag" data-role="agent" style="font-size:15px;padding:3px 9px">省上下文</span></div>'
        '<p style="font-size:17px;line-height:1.38">第一章讲过怎么提要求，这里直接指文档路径；只补清 <code>null</code> 规则，没定的 <code>REQ-032</code> 先留口子</p></div>'
        "</div>"
        '<div class="ch5-foot-dock" data-reveal="2">'
        '<div class="p-bar is-light" style="font-size:18px;padding:6px 14px">这套「定范围 → 拆入口 → 脚本验答案」的工作方式 5.1 立好，后面几节直接用</div>'
        + pop(
            "TASK-01 Prompt 写法要点速查（完整原文见下一页）",
            "查看 Prompt 要点速查",
            short_prompt_list(
                [
                    ("ctx", "① 指文档路径", "让它去读 <code>TASKS.md</code> 对应章节，自己查 <code>SPEC</code> / <code>ACCEPTANCE</code> / <code>PLAN</code> / <code>index.json</code>，别把 32 条规则抄进聊天"),
                    ("us", "② 锁死改动禁区", "只做 <code>src/diff/**</code>、导出入口和校验脚本；老解析器、画布、<code>apps/**</code> 一行不动，也不装测试框架"),
                    ("agent", "③ 区分已定与待定", "<code>null</code> 按 <code>REQ-003</code> 当成不存在；还没定稿的 <code>REQ-032</code>（<code>1</code> 和 <code>1.0</code>）只留一个好替换的判断函数，别写死答案"),
                    ("gate", "④ 提前防源码坑", "多入口 <code>fileName</code> 别互相覆盖、原入口别改坏；<code>check-diff.ts</code> 直接跑构建产物，只用 Node 原生语法"),
                    ("ok", "⑤ 定死验收和汇报", "按顺序跑完 <code>lint</code> → <code>build</code> → <code>check-diff.ts</code>，交回 <code>git diff --stat</code>、文件清单和终端实测输出"),
                ],
                "按自己仓库的文档编号微调即可，实际发给 Codex 的完整短指令见下一页",
            ),
        )
        + "</div></div>"
    ),
    steps=["① 划清动哪、不动哪", "② 拆出不带 React 的入口", "③ 发短指令，只补关键点"],
    teaching=teach(("工作方式只立一次", "5.1 把“划禁区 → 发短指令 → 跑脚本对答案”立稳，5.2 起直接沿用，不再重复讲流程。")),
)


# ---------- 实操发任务 ----------
scene(
    id="p06",
    segment="划定边界",
    label="核对起点，把指令发给 Codex",
    title="核对起点，把指令发给 Codex",
    lead="按查起点、发短指令、盯信号三步切进实操",
    html=(
        '<div class="ch5-keep-lit" style="display:flex;flex-direction:column;gap:12px">'
        '<div class="ch5-step-flow">'
        '<div class="ch5-step-card is-dark" data-reveal="0">'
        '<div class="ch5-step-head"><span class="ch5-step-num">01</span><h3>查起点</h3></div>'
        '<ul class="ch5-mini-bul">'
        '<li>停在 <code>course/ch04-baseline</code></li>'
        '<li><code>git status --short</code> 为空</li>'
        '<li>清掉残留的 <code>dist/</code></li>'
        "<li>新开一条干净的 Codex 对话</li>"
        "</ul></div>"
        '<div class="ch5-step-arr" data-reveal="1">'
        + flow_arrow_svg("p06-a1", "#5A51D1", "0.08s", width=34)
        + "</div>"
        '<div class="ch5-step-card" data-role="agent" data-reveal="1">'
        '<div class="ch5-step-head"><span class="ch5-step-num">02</span><h3>发短指令</h3></div>'
        '<ul class="ch5-mini-bul">'
        '<li><b>指文档：</b>去读 <code>TASKS.md</code> 和关联规范</li>'
        "<li><b>补防坑：</b>别覆盖文件名，脚本直导产物</li>"
        '<li><b>定命令：</b>跑 <code>lint</code> → <code>build</code> → <code>check-diff.ts</code></li>'
        "</ul></div>"
        '<div class="ch5-step-arr" data-reveal="2">'
        + flow_arrow_svg("p06-a2", "#0F8A7A", "0.12s", width=34)
        + "</div>"
        '<div class="ch5-step-card" data-role="tool" data-reveal="2">'
        '<div class="ch5-step-head"><span class="ch5-step-num">03</span><h3>盯三个信号</h3></div>'
        '<ul class="ch5-mini-bul">'
        "<li>先读完规范和例子再写代码</li>"
        "<li>只碰允许文件，没装测试框架</li>"
        '<li>答案取自 <code>index.json</code>，<code>REQ-032</code> 没乱拍板</li>'
        "</ul></div></div>"
        '<div class="ch5-foot-dock" data-reveal="1">'
        '<div class="p-bar is-light">短指令靠仓库里的文档兜底，不用把 32 条规则重新贴进聊天</div>'
        + pop(
            "本次演练发送的 TASK-01 完整 Prompt（供参考）",
            "查看完整 Prompt 原文",
            '<p style="margin:0 0 8px">按自己仓库里的任务章节与规则编号改写，以下为本次演练发出的完整短 Prompt</p>'
            '<div class="p-code"><div class="p-code-head"><span>本次演练实际发出的 TASK-01 短 Prompt</span><span>按自己的 TASKS.md 章节号调整</span></div>'
            f'<pre style="white-space:pre-wrap;font-size:15.5px;line-height:1.55">{escape(PROMPT_P06_TASK01)}</pre></div>',
        )
        + "</div></div>"
    ),
    steps=["01 查起点、清残留、开新对话", "02 发短指令切到 Codex 实操", "03 盯紧三个动工信号"],
    repro=repro(
        [
            ("进入教学副本根目录，核对当前处在规范 baseline 且工作区干净，顺手清掉残留编译产物，按需要决定是否先切出功能分支。", "git status --short --untracked-files=all && pnpm --filter jsoncrack-react clean"),
            ("新开一个 Codex 会话，参照本页「查看完整 Prompt 原文」按自己文档的章节编号组织并发送 TASK-01 请求。", None),
            ("观察 Agent 是否先通读 TASKS / SPEC / ACCEPTANCE / PLAN / index.json，确认没有改动禁区或引入测试框架。", None),
        ],
        note="章节号与编号按自己的 docs/specs/TASKS.md 调整，不必逐字照搬。",
        label="跟做：核对起点并发出 TASK-01",
    ),
)


# ---------- 验收过关 ----------
P07_REVERSE_SVG = (
    '<svg class="ch5-svg-stage" viewBox="0 0 560 94" role="img" aria-label="临时改坏两处核心规则，重跑立刻报错 4 条和 18 条，还原后恢复全绿">'
    "<defs>"
    '<marker id="ch5-p07-arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">'
    '<path d="M 1 1 L 9 5 L 1 9 z" fill="#D9481C"/></marker>'
    '<marker id="ch5-p07-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">'
    '<path d="M 1 1 L 9 5 L 1 9 z" fill="#15803D"/></marker>'
    "</defs>"
    '<rect x="4" y="10" width="174" height="72" rx="10" fill="#F2EDE1" stroke="#9C8B66" stroke-width="2"/>'
    '<text x="91" y="39" text-anchor="middle" style="font-family:var(--p-body)" font-size="15.5" font-weight="700" fill="#243042">故意改坏 2 处规则</text>'
    '<text x="91" y="64" text-anchor="middle" style="font-family:var(--p-mono)" font-size="12" fill="#6E6043">count.ts / compare.ts</text>'
    '<path class="ch5-flow-line" pathLength="1" style="--delay:0.08s" d="M 182 46 L 208 46" fill="none" stroke="#D9481C" stroke-width="2.6" marker-end="url(#ch5-p07-arr-r)"/>'
    '<rect x="212" y="10" width="158" height="72" rx="10" fill="#FCE6DD" stroke="#D9481C" stroke-width="2"/>'
    '<text x="291" y="39" text-anchor="middle" style="font-family:var(--p-body)" font-size="15.5" font-weight="700" fill="#A8350F">✗ 立刻亮红灯</text>'
    '<text x="291" y="64" text-anchor="middle" style="font-family:var(--p-body)" font-size="14" fill="#8E2C0C">拦下 4 条 / 18 条</text>'
    '<path class="ch5-flow-line" pathLength="1" style="--delay:0.22s" d="M 374 46 L 400 46" fill="none" stroke="#15803D" stroke-width="2.6" marker-end="url(#ch5-p07-arr-g)"/>'
    '<g class="ch5-stamp-drop" style="--delay:0.32s">'
    '<rect x="404" y="10" width="152" height="72" rx="10" fill="#E3F2E6" stroke="#15803D" stroke-width="2.2"/>'
    '<text x="480" y="39" text-anchor="middle" style="font-family:var(--p-body)" font-size="15.5" font-weight="700" fill="#11652F">✓ 还原后全绿</text>'
    '<text x="480" y="64" text-anchor="middle" style="font-family:var(--p-body)" font-size="13.5" fill="#11652F">真能拦错，不是空壳</text>'
    "</g></svg>"
)

scene(
    id="p07",
    segment="验收过关",
    label="AI 说做完了，按哪三步亲自验",
    title="AI 说做完了，按哪三步亲自验？",
    lead="查改动、跑命令、故意改坏试一次，三步验完才算过",
    html=(
        '<div class="ch5-keep-lit" style="display:flex;flex-direction:column;gap:10px">'
        '<div class="ch5-verify-grid">'
        '<div class="ch5-verify-col">'
        '<div data-reveal="0">'
        '<div class="ch5-verify-badge" data-role="us"><i>01</i><span>查改动范围</span></div>'
        '<div class="p-code ch5-code" style="font-size:15px;line-height:1.4">'
        '<div class="p-code-head"><span>4 改 · 7 新（本次实操实测）</span><span class="ch5-stamp-drop" style="color:#11652F;font-weight:700;--delay:0.15s">✓ 6 个禁区一行没动</span></div>'
        "<pre>"
        + code_lines(
            ("", escape("M  package.json (+4) · vite.config.ts (+21/-3)")),
            ("", escape("M  src/index.ts (+3) · src/types.ts (+3)")),
            ("", escape("?? src/diff/*.ts（6 个文件，values.ts 留单点判断）")),
            ("", escape("?? scripts/check-diff.ts（零依赖脚本）")),
        )
        + "</pre></div></div>"
        '<div class="p-box" data-role="tool" data-reveal="2" style="padding:8px 12px">'
        '<div class="ch5-verify-badge" data-role="tool" style="margin-bottom:4px"><i>03</i><span>故意改坏试一次</span></div>'
        + P07_REVERSE_SVG
        + "</div></div>"
        '<div class="ch5-verify-col" data-reveal="1">'
        '<div class="ch5-verify-badge" data-role="ok"><i>02</i><span>按顺序跑三条验收命令</span></div>'
        '<div class="p-term ch5-term" style="flex:1">'
        '<span class="cmd">$ pnpm --filter jsoncrack-react lint</span>'
        '<span class="warn">首跑抓出 5 处格式错 → 修完重跑 exit=0</span>'
        '<span class="cmd">$ pnpm --filter jsoncrack-react build</span>'
        '<span class="ok">编出 dist/diff.js 5.03 kB（零 React），保住 index.css</span>'
        '<span class="cmd">$ node packages/jsoncrack-react/scripts/check-diff.ts</span>'
        '<span class="ok">首跑曾拦下 1 处漏判，修完 13 组素材全绿 (exit=0)</span>'
        "</div></div></div>"
        '<div class="ch5-foot-dock" data-reveal="3">'
        '<div class="p-bar is-light">改动干净 + 不带 React + 13 组全过 + 改坏能报错，四条齐了才算过关</div>'
        + pop(
            "本次演练实测输出记录（已脱敏）",
            "查看演练实测输出",
            '<p style="margin:0 0 8px">每次实现的文件拆分和断言总数可以不同，核对的是改动边界、无 React 入口与 13 组独立期望</p>'
            '<div class="p-code"><div class="p-code-head"><span>git diff --stat · git status · 三命令与反测记录（本次演练）</span><span>已去除本机路径前缀</span></div>'
            f'<pre style="white-space:pre-wrap;font-size:14.5px;line-height:1.5">{escape(P07_RUN_LOG)}</pre></div>',
        )
        + "</div></div>"
    ),
    steps=["01 先查改动范围和禁区", "02 亲手跑通三条命令", "03 故意改坏试一次", "四条齐了才算过关"],
    repro=repro(
        [
            ("先核对改动边界与未跟踪文件清单，确认没有碰到 parser.ts、JSONCrackComponent、components/** 与 apps/**。", "git diff --stat && git status --short --untracked-files=all"),
            ("按顺序运行 lint、build 与校验脚本，确认构建出独立的无 React 入口，且 13 组素材断言全部通过。", "pnpm --filter jsoncrack-react lint && pnpm --filter jsoncrack-react build && node packages/jsoncrack-react/scripts/check-diff.ts"),
            ("拿自己脚本做一次反向验证：临时改坏一条规则或一条 AC 期望重跑脚本，确认能立刻报错拦截后还原。", None),
        ],
        note="你的文件拆分与断言条数不必和演练完全一致，重点是边界干净、无 React 入口可导、13 组素材对照独立期望通过。",
        label="跟做：查边界并跑完三段验收",
    ),
)


# ---------- p08：零散木桩 vs 完整围栏 ----------
def _p08_picket(x, w, code, label, fill="#E3F2E6", stroke="#15803D", label_fill="#11652F"):
    cx = x + w / 2
    return (
        f'<path filter="url(#p-rough)" d="M {x} 74 L {cx} 56 L {x + w} 74 L {x + w} 174 L {x} 174 Z" '
        f'fill="{fill}" stroke="{stroke}" stroke-width="2.1"/>'
        f'<text x="{cx}" y="114" text-anchor="middle" style="font-family:var(--p-mono)" font-size="12.5" font-weight="700" fill="#243042">{code}</text>'
        f'<text x="{cx}" y="137" text-anchor="middle" style="font-family:var(--p-body)" font-size="13" font-weight="700" fill="{label_fill}">{label}</text>'
    )


P08_LEFT_SVG = (
    '<svg class="ch5-svg-stage" viewBox="0 0 560 242" role="img" aria-label="只立起 c01 和 c02 两根木桩没有横梁，中间大缺口让 bug 直接钻过去">'
    "<defs>"
    '<marker id="ch5-p08-l-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">'
    '<path d="M 1 1 L 9 5 L 1 9 z" fill="#D9481C"/></marker>'
    "</defs>"
    '<rect x="26" y="12" width="124" height="28" rx="14" fill="#E3F2E6" stroke="#15803D" stroke-width="1.8"/>'
    '<text x="88" y="31" text-anchor="middle" style="font-family:var(--p-body)" font-size="13.5" font-weight="700" fill="#11652F">只立了 2 根桩</text>'
    '<g filter="url(#p-rough)">'
    '<path d="M 36 80 L 58 60 L 80 80 L 80 174 L 36 174 Z" fill="#F2EDE1" stroke="#9C8B66" stroke-width="2.2"/>'
    '<path d="M 96 80 L 118 60 L 140 80 L 140 174 L 96 174 Z" fill="#F2EDE1" stroke="#9C8B66" stroke-width="2.2"/>'
    "</g>"
    '<text x="58" y="114" text-anchor="middle" style="font-family:var(--p-mono)" font-size="13.5" font-weight="700" fill="#243042">c01</text>'
    '<text x="58" y="142" text-anchor="middle" style="font-family:var(--p-body)" font-size="15" font-weight="700" fill="#15803D">✓</text>'
    '<text x="118" y="114" text-anchor="middle" style="font-family:var(--p-mono)" font-size="13.5" font-weight="700" fill="#243042">c02</text>'
    '<text x="118" y="142" text-anchor="middle" style="font-family:var(--p-body)" font-size="15" font-weight="700" fill="#15803D">✓</text>'
    + "".join(
        f'<path d="M {px} 82 L {px + 26} 66 L {px + 52} 82 L {px + 52} 174 L {px} 174 Z" '
        'fill="none" stroke="#C8C2B4" stroke-width="1.8" stroke-dasharray="5 4"/>'
        for px in (176, 246, 316, 386, 456)
    )
    + '<rect x="182" y="8" width="358" height="44" rx="9" fill="#FCE6DD" stroke="#D9481C" stroke-width="2"/>'
    '<text x="361" y="26" text-anchor="middle" style="font-family:var(--p-body)" font-size="14" font-weight="700" fill="#AC3615">大缺口没围上：bug 直接钻过去</text>'
    '<text x="361" y="44" text-anchor="middle" style="font-family:var(--p-body)" font-size="12.5" fill="#8E2C0C">增删改 · 子树 · 数组 · 类型 · null 全漏掉</text>'
    '<path class="ch5-breach-path" style="--dash:120;--delay:0.12s" d="M 236 54 L 236 160" fill="none" stroke="#D9481C" stroke-width="2.8" stroke-linecap="round" marker-end="url(#ch5-p08-l-arr-red)"/>'
    '<path class="ch5-breach-path" style="--dash:120;--delay:0.28s" d="M 446 54 L 446 160" fill="none" stroke="#D9481C" stroke-width="2.8" stroke-linecap="round" marker-end="url(#ch5-p08-l-arr-red)"/>'
    '<rect x="270" y="96" width="142" height="28" rx="7" fill="#FCE6DD" stroke="#D9481C" stroke-width="1.8"/>'
    '<text x="341" y="115" text-anchor="middle" style="font-family:var(--p-body)" font-size="13.5" font-weight="700" fill="#AC3615">中间缺 11 组 case</text>'
    '<line x1="16" y1="174" x2="544" y2="174" stroke="#9C8B66" stroke-width="2"/>'
    '<g filter="url(#p-rough)">'
    '<rect x="16" y="186" width="528" height="50" rx="10" fill="#FCE6DD" stroke="#D9481C" stroke-width="2.2"/>'
    "</g>"
    '<text x="280" y="206" text-anchor="middle" style="font-family:var(--p-body)" font-size="14.5" font-weight="700" fill="#AC3615">单个 case 跑通，只证明这一根桩没倒</text>'
    '<text x="280" y="226" text-anchor="middle" style="font-family:var(--p-body)" font-size="13.5" fill="#8E2C0C">没连成一片，照样围不住整个功能</text>'
    "</svg>"
)

P08_RIGHT_SVG = (
    '<svg class="ch5-svg-stage" viewBox="0 0 560 242" role="img" aria-label="13 组 case 全部立起来并由两道横梁串成一整片围栏，才能证明整个功能完整">'
    "<defs>"
    '<marker id="ch5-p08-r-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">'
    '<path d="M 1 1 L 9 5 L 1 9 z" fill="#D9481C"/></marker>'
    "</defs>"
    '<rect x="90" y="6" width="380" height="32" rx="16" fill="#FCE6DD" stroke="#D9481C" stroke-width="1.8"/>'
    '<text x="280" y="27" text-anchor="middle" style="font-family:var(--p-body)" font-size="14" font-weight="700" fill="#AC3615">边界问题撞上来 → 全部被围栏拦在外面</text>'
    '<line x1="200" y1="38" x2="200" y2="51" stroke="#D9481C" stroke-width="2.2" marker-end="url(#ch5-p08-r-arr-red)"/>'
    '<line x1="360" y1="38" x2="360" y2="51" stroke="#D9481C" stroke-width="2.2" marker-end="url(#ch5-p08-r-arr-red)"/>'
    + "".join(
        _p08_picket(px, 64, code, lbl)
        for px, code, lbl in (
            (29, "c01", "相同"),
            (102, "c02", "键换序"),
            (175, "c03–04", "增删改"),
            (248, "c05–08", "整子树"),
            (321, "c09", "数组位"),
            (394, "c10", "改类型"),
            (467, "c11–13", "null值"),
        )
    )
    + '<rect x="18" y="78" width="524" height="8" rx="4" fill="#0F8A7A"/>'
    '<rect x="18" y="156" width="524" height="8" rx="4" fill="#0F8A7A"/>'
    '<path class="ch5-lock-path" style="--dash:540;--delay:0.15s" d="M 18 82 L 542 82" fill="none" stroke="#8FE3A6" stroke-width="2" stroke-linecap="round"/>'
    '<path class="ch5-lock-path" style="--dash:540;--delay:0.3s" d="M 18 160 L 542 160" fill="none" stroke="#8FE3A6" stroke-width="2" stroke-linecap="round"/>'
    '<line x1="16" y1="174" x2="544" y2="174" stroke="#15803D" stroke-width="2"/>'
    '<g filter="url(#p-rough)">'
    '<rect x="16" y="186" width="528" height="50" rx="10" fill="#E3F2E6" stroke="#15803D" stroke-width="2.4"/>'
    "</g>"
    '<text x="280" y="206" text-anchor="middle" style="font-family:var(--p-body)" font-size="14.5" font-weight="700" fill="#11652F">13 组 case 串成一片，才变成完整围栏</text>'
    '<text x="280" y="226" text-anchor="middle" style="font-family:var(--p-body)" font-size="13.5" fill="#11652F">再配独立入口 + lint / build + 禁区没动，才算过关</text>'
    "</svg>"
)

scene(
    id="p08",
    segment="验收过关",
    label="只过一两个 case，能算功能完整吗",
    title="只过一两个 case，能算功能完整吗？",
    lead="单个例子跑通只算一根木桩，13 组串起来才挡得住改坏",
    html=(
        '<div class="ch5-2col" style="display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:stretch">'
        '<div class="ch5-svg-card" data-role="gate" data-reveal="0">'
        '<div class="ch5-svg-head"><h3>零散木桩 · 围不住</h3><span class="p-tag" data-role="gate">✗ 单点通过</span></div>'
        + P08_LEFT_SVG
        + "</div>"
        '<div class="ch5-svg-card" data-role="ok" data-reveal="1">'
        '<div class="ch5-svg-head"><h3>连成一片 · 才是围栏</h3><span class="p-tag" data-role="ok">✓ 13 组串通</span></div>'
        + P08_RIGHT_SVG
        + "</div></div>"
        '<div class="p-bar" data-reveal="2" style="padding:8px 18px;font-size:19.5px">单个例子跑通只证明<b>这一根木桩没倒</b>；只有把 <b>13 组例子串成围栏</b>、守住入口与禁区，功能才算完整</div>'
    ),
    steps=["只测一两个例子就像插两根木桩，缺口照样漏 bug", "13 组串成一片才变成完整围栏", "串通 13 组并守住入口与禁区，才算过关"],
)


# ---------- 复盘带走 ----------
P09_LEFT_SVG = (
    '<svg class="ch5-svg-stage" viewBox="0 0 520 242" role="img" aria-label="两种常见错误发法被红叉拦住，干净对话与短指令直接送给 Codex">'
    "<defs>"
    '<marker id="ch5-p09-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">'
    '<path d="M 1 1 L 9 5 L 1 9 z" fill="#D9481C"/></marker>'
    '<marker id="ch5-p09-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">'
    '<path d="M 1 1 L 9 5 L 1 9 z" fill="#5A51D1"/></marker>'
    "</defs>"
    '<g filter="url(#p-rough)">'
    '<rect x="8" y="6" width="240" height="50" rx="9" fill="#FCE6DD" stroke="#D9481C" stroke-width="2" stroke-dasharray="6 4"/>'
    '<rect x="272" y="6" width="240" height="50" rx="9" fill="#FCE6DD" stroke="#D9481C" stroke-width="2" stroke-dasharray="6 4"/>'
    "</g>"
    '<text x="128" y="27" text-anchor="middle" style="font-family:var(--p-body)" font-size="14.5" font-weight="700" fill="#AC3615">全贴进去</text>'
    '<text x="128" y="47" text-anchor="middle" style="font-family:var(--p-body)" font-size="13.5" fill="#AC3615">对话太长，AI 抓不住重点</text>'
    '<text x="392" y="27" text-anchor="middle" style="font-family:var(--p-body)" font-size="14.5" font-weight="700" fill="#AC3615">一句带过</text>'
    '<text x="392" y="47" text-anchor="middle" style="font-family:var(--p-body)" font-size="13.5" fill="#AC3615">AI 乱发挥、顺手改坏别处</text>'
    '<line x1="8" y1="76" x2="512" y2="76" stroke="#9C8B66" stroke-width="1.8" stroke-dasharray="6 5"/>'
    '<line x1="128" y1="56" x2="128" y2="76" stroke="#D9481C" stroke-width="2.2"/>'
    '<line x1="392" y1="56" x2="392" y2="76" stroke="#D9481C" stroke-width="2.2"/>'
    '<g class="ch5-breach-mark" style="--delay:0.15s"><circle cx="128" cy="76" r="10.5" fill="#D9481C"/><text x="128" y="81" text-anchor="middle" style="font-family:var(--p-body)" font-size="13" font-weight="700" fill="#fff">✗</text></g>'
    '<g class="ch5-breach-mark" style="--delay:0.28s"><circle cx="392" cy="76" r="10.5" fill="#D9481C"/><text x="392" y="81" text-anchor="middle" style="font-family:var(--p-body)" font-size="13" font-weight="700" fill="#fff">✗</text></g>'
    '<g filter="url(#p-rough)">'
    '<rect x="8" y="102" width="268" height="130" rx="11" fill="#F2EDE1" stroke="#9C8B66" stroke-width="2.2"/>'
    '<rect x="358" y="118" width="154" height="98" rx="11" fill="#EDEBFB" stroke="#5A51D1" stroke-width="2.4"/>'
    "</g>"
    '<text x="24" y="128" style="font-family:var(--p-body)" font-size="15.5" font-weight="700" fill="#243042">刚才的正确发法</text>'
    '<text x="24" y="156" style="font-family:var(--p-body)" font-size="14.5" fill="#6E6043">1. 新开干净对话</text>'
    '<text x="24" y="182" style="font-family:var(--p-body)" font-size="14.5" fill="#6E6043">2. 只给文档路径，不抄全文</text>'
    '<text x="24" y="208" style="font-family:var(--p-body)" font-size="14.5" fill="#6E6043">3. 补上容易踩的坑</text>'
    '<path class="ch5-lock-path" style="--dash:90;--delay:0.18s" d="M 278 167 L 352 167" fill="none" stroke="#5A51D1" stroke-width="2.8" stroke-linecap="round" marker-end="url(#ch5-p09-arr-purple)"/>'
    '<text x="316" y="156" text-anchor="middle" style="font-family:var(--p-body)" font-size="14" font-weight="700" fill="#5A51D1">聚焦</text>'
    '<text x="435" y="150" text-anchor="middle" style="font-family:var(--p-body)" font-size="17" font-weight="700" fill="#2A2380">Codex</text>'
    '<text x="435" y="176" text-anchor="middle" style="font-family:var(--p-body)" font-size="14.5" fill="#5A51D1">自己翻文档</text>'
    '<text x="435" y="198" text-anchor="middle" style="font-family:var(--p-body)" font-size="14.5" fill="#5A51D1">专心写代码</text>'
    "</svg>"
)

P09_BRIDGE_SVG = (
    '<svg viewBox="0 0 32 24" aria-hidden="true">'
    "<defs>"
    '<marker id="ch5-p09-arr-bridge" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">'
    '<path d="M 1 1 L 9 5 L 1 9 z" fill="#243042"/></marker>'
    "</defs>"
    '<path class="ch5-shift-path" style="--dash:30;--delay:0.08s" d="M 2 12 L 26 12" fill="none" stroke="#243042" stroke-width="2.8" stroke-linecap="round" marker-end="url(#ch5-p09-arr-bridge)"/>'
    "</svg>"
)

P09_RIGHT_SVG = (
    '<svg class="ch5-svg-stage" viewBox="0 0 580 242" role="img" aria-label="AI 写完代码拆出可跑入口并一键跑检查，有错立刻打回自改，改完重跑全绿">'
    "<defs>"
    '<marker id="ch5-p09-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">'
    '<path d="M 1 1 L 9 5 L 1 9 z" fill="#0F8A7A"/></marker>'
    '<marker id="ch5-p09-arr-red-loop" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">'
    '<path d="M 1 1 L 9 5 L 1 9 z" fill="#D9481C"/></marker>'
    '<marker id="ch5-p09-arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">'
    '<path d="M 1 1 L 9 5 L 1 9 z" fill="#15803D"/></marker>'
    "</defs>"
    '<g filter="url(#p-rough)">'
    '<rect x="8" y="10" width="128" height="62" rx="10" fill="#EDEBFB" stroke="#5A51D1" stroke-width="2.2"/>'
    '<rect x="190" y="10" width="154" height="62" rx="10" fill="#E0F3EF" stroke="#0F8A7A" stroke-width="2.2"/>'
    '<rect x="394" y="10" width="178" height="62" rx="10" fill="#E0F3EF" stroke="#0F8A7A" stroke-width="2.2"/>'
    "</g>"
    '<text x="72" y="34" text-anchor="middle" style="font-family:var(--p-body)" font-size="15.5" font-weight="700" fill="#2A2380">AI 写完代码</text>'
    '<text x="72" y="57" text-anchor="middle" style="font-family:var(--p-mono)" font-size="13.5" fill="#5A51D1">src/diff/*.ts</text>'
    '<text x="267" y="34" text-anchor="middle" style="font-family:var(--p-body)" font-size="15.5" font-weight="700" fill="#0B6B5F">拆出可跑入口</text>'
    '<text x="267" y="57" text-anchor="middle" style="font-family:var(--p-mono)" font-size="13.5" fill="#0B6B5F">dist/diff.js</text>'
    '<text x="483" y="34" text-anchor="middle" style="font-family:var(--p-body)" font-size="15.5" font-weight="700" fill="#0B6B5F">一键跑检查</text>'
    '<text x="483" y="57" text-anchor="middle" style="font-family:var(--p-mono)" font-size="13" fill="#0B6B5F">lint·build·脚本</text>'
    '<path class="ch5-lock-path" style="--dash:60;--delay:0.1s" d="M 138 41 L 184 41" fill="none" stroke="#0F8A7A" stroke-width="2.6" stroke-linecap="round" marker-end="url(#ch5-p09-arr-teal)"/>'
    '<path class="ch5-lock-path" style="--dash:60;--delay:0.25s" d="M 346 41 L 388 41" fill="none" stroke="#0F8A7A" stroke-width="2.6" stroke-linecap="round" marker-end="url(#ch5-p09-arr-teal)"/>'
    '<path class="ch5-breach-path" style="--dash:490;--delay:0.35s" d="M 444 74 L 444 126 L 72 126 L 72 78" fill="none" stroke="#D9481C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#ch5-p09-arr-red-loop)"/>'
    '<rect x="106" y="98" width="310" height="54" rx="10" fill="#FCE6DD" stroke="#D9481C" stroke-width="2"/>'
    '<text x="261" y="120" text-anchor="middle" style="font-family:var(--p-body)" font-size="14.5" font-weight="700" fill="#AC3615">有错立刻打回，让 AI 自己改</text>'
    '<text x="261" y="141" text-anchor="middle" style="font-family:var(--p-body)" font-size="13.5" fill="#AC3615">刚才拦下：格式错 · 改名 · 漏判</text>'
    '<path class="ch5-lock-path" style="--dash:110;--delay:0.6s" d="M 510 74 L 510 170" fill="none" stroke="#15803D" stroke-width="2.8" stroke-linecap="round" marker-end="url(#ch5-p09-arr-green)"/>'
    '<text x="518" y="127" style="font-family:var(--p-body)" font-size="13.5" font-weight="700" fill="#11652F">改完重跑</text>'
    '<g filter="url(#p-rough)">'
    '<rect x="8" y="176" width="336" height="56" rx="10" fill="#F2EDE1" stroke="#9C8B66" stroke-width="2" stroke-dasharray="6 4"/>'
    '<rect x="364" y="176" width="208" height="56" rx="10" fill="#E3F2E6" stroke="#15803D" stroke-width="2.4"/>'
    "</g>"
    '<text x="22" y="200" style="font-family:var(--p-body)" font-size="14" font-weight="700" fill="#6E6043">✗ 仓库没测试框架时</text>'
    '<text x="22" y="221" style="font-family:var(--p-body)" font-size="13.5" fill="#6E6043">别只听 AI 说「写完了」，也别全靠肉眼查</text>'
    '<text x="468" y="200" text-anchor="middle" style="font-family:var(--p-body)" font-size="16" font-weight="700" fill="#11652F">✓ 13 组全绿</text>'
    '<text x="468" y="221" text-anchor="middle" style="font-family:var(--p-body)" font-size="13.5" fill="#11652F">全部通过</text>'
    "</svg>"
)

scene(
    id="p09",
    segment="复盘带走",
    label="跳出这一个任务：刚才用对了哪两招",
    title="跳出这一个任务：刚才用对了哪两招？",
    lead="回头看刚才的操作：先把话说明白，再让报错自己把代码逼对",
    html=(
        '<div class="ch5-loop-pair">'
        '<div class="ch5-svg-card" data-role="agent" data-reveal="0">'
        '<div class="ch5-svg-head"><h3>技巧一 · 发短指令</h3><span class="p-tag" data-role="agent">少废话</span></div>'
        + P09_LEFT_SVG
        + "</div>"
        '<div class="ch5-loop-bridge" data-reveal="1">'
        + P09_BRIDGE_SVG
        + "</div>"
        '<div class="ch5-svg-card" data-role="tool" data-reveal="1">'
        '<div class="ch5-svg-head"><h3>技巧二 · 建报错回路</h3><span class="p-tag" data-role="tool">自动改错</span></div>'
        + P09_RIGHT_SVG
        + "</div></div>"
        '<div class="p-bar" data-reveal="2" style="padding:8px 18px;font-size:19.5px">别赌 AI 一次写对：<b>发短指令指文件</b>，再建一条<b>写错就报错、打回重改</b>的回路</div>'
    ),
    steps=["技巧一：发短指令，只指文件不抄全文", "技巧二：建报错回路，写错打回自己改", "别赌一次写对，靠回路把代码逼对"],
)

P09A_LEFT_SVG = (
    '<svg class="ch5-svg-stage" viewBox="0 0 560 242" role="img" aria-label="AI 同时写业务代码和检查脚本时，三种常见糊弄法制造永远全绿的假绿灯">'
    "<defs>"
    '<marker id="ch5-p09a-l-arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">'
    '<path d="M 1 1 L 9 5 L 1 9 z" fill="#5A51D1"/></marker>'
    '<marker id="ch5-p09a-l-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">'
    '<path d="M 1 1 L 9 5 L 1 9 z" fill="#D9481C"/></marker>'
    "</defs>"
    '<g filter="url(#p-rough)">'
    '<rect x="175" y="4" width="210" height="38" rx="10" fill="#EDEBFB" stroke="#5A51D1" stroke-width="2.2"/>'
    '<rect x="16" y="72" width="166" height="60" rx="10" fill="#EDEBFB" stroke="#5A51D1" stroke-width="2.2"/>'
    '<rect x="378" y="72" width="166" height="60" rx="10" fill="#FFFDF7" stroke="#9C8B66" stroke-width="2.2"/>'
    '<rect x="16" y="160" width="256" height="72" rx="10" fill="#F2EDE1" stroke="#9C8B66" stroke-width="2" stroke-dasharray="6 4"/>'
    '<rect x="310" y="180" width="234" height="52" rx="10" fill="#FCE6DD" stroke="#D9481C" stroke-width="2.4"/>'
    "</g>"
    '<text x="280" y="29" text-anchor="middle" style="font-family:var(--p-body)" font-size="16" font-weight="700" fill="#2A2380">AI 同时写两份</text>'
    '<path d="M 220 42 L 122 68" fill="none" stroke="#5A51D1" stroke-width="2.4" stroke-linecap="round" marker-end="url(#ch5-p09a-l-arr-purple)"/>'
    '<path d="M 340 42 L 438 68" fill="none" stroke="#5A51D1" stroke-width="2.4" stroke-linecap="round" marker-end="url(#ch5-p09a-l-arr-purple)"/>'
    '<text x="99" y="96" text-anchor="middle" style="font-family:var(--p-body)" font-size="16" font-weight="700" fill="#2A2380">业务代码</text>'
    '<text x="99" y="118" text-anchor="middle" style="font-family:var(--p-mono)" font-size="13.5" fill="#5A51D1">src/diff/*.ts</text>'
    '<text x="461" y="96" text-anchor="middle" style="font-family:var(--p-body)" font-size="16" font-weight="700" fill="#243042">检查脚本</text>'
    '<text x="461" y="118" text-anchor="middle" style="font-family:var(--p-mono)" font-size="13.5" fill="#6E6043">check-diff.ts</text>'
    '<path class="ch5-breach-path" style="--dash:195;--delay:0.12s" d="M 186 92 L 372 92" fill="none" stroke="#D9481C" stroke-width="2.8" stroke-linecap="round" marker-end="url(#ch5-p09a-l-arr-red)"/>'
    '<text x="279" y="83" text-anchor="middle" style="font-family:var(--p-body)" font-size="13.5" font-weight="700" fill="#AC3615">① 用代码自己算答案</text>'
    '<path class="ch5-breach-path" style="--dash:195;--delay:0.32s" d="M 186 125 L 372 125" fill="none" stroke="#D9481C" stroke-width="2.8" stroke-linecap="round" marker-end="url(#ch5-p09a-l-arr-red)"/>'
    '<text x="279" y="116" text-anchor="middle" style="font-family:var(--p-body)" font-size="13.5" font-weight="700" fill="#AC3615">② 报错就改答案凑绿</text>'
    '<path class="ch5-breach-path" style="--dash:60;--delay:0.52s" d="M 461 134 L 461 174" fill="none" stroke="#D9481C" stroke-width="2.8" stroke-linecap="round" marker-end="url(#ch5-p09a-l-arr-red)"/>'
    '<text x="448" y="159" text-anchor="end" style="font-family:var(--p-body)" font-size="13.5" font-weight="700" fill="#AC3615">③ 只测最简单的例子</text>'
    '<text x="32" y="187" style="font-family:var(--p-body)" font-size="14.5" font-weight="700" fill="#6E6043">复杂规则根本没测到</text>'
    '<text x="32" y="213" style="font-family:var(--p-body)" font-size="13.5" fill="#6E6043">子树 / 数组 / null 被绕开</text>'
    '<text x="427" y="202" text-anchor="middle" style="font-family:var(--p-body)" font-size="16" font-weight="700" fill="#AC3615">⚠ 永远全绿（空的）</text>'
    '<text x="427" y="222" text-anchor="middle" style="font-family:var(--p-body)" font-size="13.5" fill="#AC3615">真有 bug 也拦不住</text>'
    "</svg>"
)

P09A_RIGHT_SVG = (
    '<svg class="ch5-svg-stage" viewBox="0 0 560 242" role="img" aria-label="答案人来定加上故意改坏试一次，立刻变红后再还原全绿才敢信">'
    "<defs>"
    '<marker id="ch5-p09a-r-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">'
    '<path d="M 1 1 L 9 5 L 1 9 z" fill="#D9481C"/></marker>'
    '<marker id="ch5-p09a-r-arr-teal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">'
    '<path d="M 1 1 L 9 5 L 1 9 z" fill="#0F8A7A"/></marker>'
    '<marker id="ch5-p09a-r-arr-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">'
    '<path d="M 1 1 L 9 5 L 1 9 z" fill="#243042"/></marker>'
    '<marker id="ch5-p09a-r-arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">'
    '<path d="M 1 1 L 9 5 L 1 9 z" fill="#15803D"/></marker>'
    "</defs>"
    '<g filter="url(#p-rough)">'
    '<rect x="12" y="6" width="212" height="60" rx="10" fill="#FCE6DD" stroke="#D9481C" stroke-width="2.2"/>'
    '<rect x="250" y="6" width="298" height="48" rx="10" fill="#F2EDE1" stroke="#9C8B66" stroke-width="2.2"/>'
    '<rect x="24" y="114" width="184" height="48" rx="10" fill="#EDEBFB" stroke="#5A51D1" stroke-width="2.2"/>'
    '<rect x="324" y="114" width="200" height="48" rx="10" fill="#E0F3EF" stroke="#0F8A7A" stroke-width="2.2"/>'
    '<rect x="18" y="184" width="262" height="50" rx="10" fill="#FCE6DD" stroke="#D9481C" stroke-width="2.2"/>'
    '<rect x="340" y="184" width="208" height="50" rx="10" fill="#E3F2E6" stroke="#15803D" stroke-width="2.4"/>'
    "</g>"
    '<text x="118" y="28" text-anchor="middle" style="font-family:var(--p-body)" font-size="15" font-weight="700" fill="#AC3615">② 故意改坏试一次</text>'
    '<text x="118" y="50" text-anchor="middle" style="font-family:var(--p-body)" font-size="13.5" fill="#AC3615">注释掉两行核心规则</text>'
    '<text x="399" y="26" text-anchor="middle" style="font-family:var(--p-body)" font-size="15" font-weight="700" fill="#243042">① 答案人来定</text>'
    '<text x="399" y="45" text-anchor="middle" style="font-family:var(--p-body)" font-size="13.5" fill="#6E6043">锁在 index.json 和 Spec 里</text>'
    '<path class="ch5-lock-path" style="--dash:70;--delay:0.1s" d="M 424 54 L 424 108" fill="none" stroke="#0F8A7A" stroke-width="2.6" stroke-linecap="round" marker-end="url(#ch5-p09a-r-arr-teal)"/>'
    '<rect x="312" y="66" width="224" height="28" rx="14" fill="#0F8A7A"/>'
    '<text x="424" y="85" text-anchor="middle" style="font-family:var(--p-body)" font-size="13.5" font-weight="700" fill="#fff">错了改代码，不改答案</text>'
    '<path class="ch5-breach-path" style="--dash:60;--delay:0.25s" d="M 118 66 L 118 108" fill="none" stroke="#D9481C" stroke-width="2.6" stroke-linecap="round" marker-end="url(#ch5-p09a-r-arr-red)"/>'
    '<text x="116" y="134" text-anchor="middle" style="font-family:var(--p-body)" font-size="15" font-weight="700" fill="#2A2380">改坏的代码</text>'
    '<text x="116" y="153" text-anchor="middle" style="font-family:var(--p-mono)" font-size="13" fill="#5A51D1">count.ts / compare.ts</text>'
    '<path d="M 212 138 L 318 138" fill="none" stroke="#243042" stroke-width="2.6" stroke-linecap="round" marker-end="url(#ch5-p09a-r-arr-ink)"/>'
    '<text x="265" y="128" text-anchor="middle" style="font-family:var(--p-body)" font-size="13.5" font-weight="700" fill="#243042">重跑</text>'
    '<text x="424" y="134" text-anchor="middle" style="font-family:var(--p-body)" font-size="15.5" font-weight="700" fill="#0B6B5F">检查脚本</text>'
    '<text x="424" y="153" text-anchor="middle" style="font-family:var(--p-mono)" font-size="13" fill="#0B6B5F">check-diff.ts</text>'
    '<path class="ch5-breach-path" style="--dash:270;--delay:0.4s" d="M 380 162 L 380 173 L 151 173 L 151 180" fill="none" stroke="#D9481C" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#ch5-p09a-r-arr-red)"/>'
    '<text x="149" y="205" text-anchor="middle" style="font-family:var(--p-body)" font-size="14.5" font-weight="700" fill="#AC3615">✗ 立刻变红：拦下 4 / 18 条</text>'
    '<text x="149" y="225" text-anchor="middle" style="font-family:var(--p-body)" font-size="13.5" fill="#AC3615">能报错，说明脚本是真的</text>'
    '<path class="ch5-lock-path" style="--dash:60;--delay:0.65s" d="M 284 209 L 334 209" fill="none" stroke="#15803D" stroke-width="2.8" stroke-linecap="round" marker-end="url(#ch5-p09a-r-arr-green)"/>'
    '<text x="309" y="199" text-anchor="middle" style="font-family:var(--p-body)" font-size="13.5" font-weight="700" fill="#11652F">还原</text>'
    '<text x="444" y="205" text-anchor="middle" style="font-family:var(--p-body)" font-size="15.5" font-weight="700" fill="#11652F">✓ 还原后全绿</text>'
    '<text x="444" y="225" text-anchor="middle" style="font-family:var(--p-body)" font-size="13.5" fill="#11652F">红过再绿，才敢信</text>'
    "</svg>"
)

scene(
    id="p09a",
    segment="复盘带走",
    label="AI 自己写、自己测，怎么防它糊弄你",
    title="AI 自己写、自己测，怎么防它糊弄你？",
    lead="检查全绿不代表真没问题：两招拆穿「假绿灯」",
    html=(
        '<div class="ch5-2col" style="display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:stretch">'
        '<div class="ch5-svg-card" data-role="gate" data-reveal="0">'
        '<div class="ch5-svg-head"><h3>最隐蔽的坑：假绿灯</h3><span class="p-tag" data-role="gate">✗ 自写自测</span></div>'
        + P09A_LEFT_SVG
        + "</div>"
        '<div class="ch5-svg-card" data-role="ok" data-reveal="1">'
        '<div class="ch5-svg-head"><h3>技巧三 · 两招验真</h3><span class="p-tag" data-role="ok">✓ 拆穿空壳</span></div>'
        + P09A_RIGHT_SVG
        + "</div></div>"
        '<div class="p-bar" data-reveal="2" style="padding:8px 18px;font-size:19.5px">判断 AI 的检查靠不靠谱：<b>答案人定好，再花 30 秒故意改坏代码——没亮过红灯的绿灯别信</b></div>'
    ),
    steps=["识破 AI 自写自测的三种假绿灯", "两招验真：人定答案 + 故意改坏重跑", "没亮过红灯的绿灯一律别信"],
)

scene(
    id="p10",
    segment="复盘带走",
    label="带走这套单任务基本功，进入 5.2",
    title="带着什么进入 5.2？",
    lead="带走这三招简单好用的基本功，下一节开始第一次增量开发",
    html=sketch_recap(
        "单任务三招基本功",
        ["发短指令，只指文件", "建检查脚本，报错打回", "人定答案，改坏验真"],
        "本节留下",
        [
            "跑通 <code>c01</code>–<code>c13</code> 的差异计算和不带 React 的入口",
            "零依赖校验脚本 <code>scripts/check-diff.ts</code>",
            "共享包 <code>lint / build</code> 全绿结果",
        ],
        "下一节 5.2",
        "合并图和 DiffGraph",
        "沿用这三招做第一次增量开发，把纯数据画成能看见被删字段的合并图",
    ),
    steps=["单任务三招基本功", "本节留下的成果", "进入 5.2 合并图"],
)

lesson.write()
