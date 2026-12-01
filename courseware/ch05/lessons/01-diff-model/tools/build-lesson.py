#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""5.1 规格写好了，怎么知道第一个任务做对了：页面源，生成 lesson.js。"""
import sys
from html import escape
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "tools"))
from lessonkit import (  # noqa: E402
    Lesson,
    code_lines,
    cover_handoff,
    diff_arch,
    json_card,
    pop,
    repro,
    sketch_recap,
    teach,
)

lesson = Lesson(
    __file__,
    "5.1",
    "规格写好了，怎么知道第一个任务做对了",
    summary="先用 13 组固定素材完成并核对差异模型，再倒带复盘单任务三招基本功：发短指令指文件、建报错回路让 AI 自修、人定答案加故意改坏验真",
    prep=[
        "在教学副本 jsoncrack.com 核对当前位于第 4 章提交的规格基线（course/ch04-baseline），git status --short 为空，并清理 .gitignore 忽略的编译残留（如 pnpm --filter jsoncrack-react clean）",
        "编辑器预先打开 docs/specs/TASKS.md（TASK-01）、SPEC.md、ACCEPTANCE.md、PLAN.md 与 docs/specs/fixtures/index.json",
        "确认终端 Node.js 版本可直接执行 packages/jsoncrack-react/scripts/check-diff.ts（Node 22.6+，推荐 Node 24+）",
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

FIXTURE_CARDS = [
    ("ctx", "c01-identical", "完全一致 → 0 处差异"),
    ("ctx", "c02-key-order", "对象键换序 → 0 处差异"),
    ("us", "c03 · c04 嵌套与混合", "nested / crud 增删改 → 3 处"),
    ("us", "c09-array-index", "[10,20] → [5,10,20] → 3 处"),
]

FIXTURE_CARDS_ROW2 = [
    ("tool", "c10-type-change", '1 → "1" 记 changed → 1 处'),
    ("tool", "c05~c08 子树整增删", "对象 / 数组子树仅根计 → 1 处"),
    ("ok", "c11~c13 null 等价", "null 视同路径不存在（REQ-003）"),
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
    label="规格写好了，怎么知道第一个任务做对了",
    title="怎么知道第一个任务做对了？",
    lead="上一章提交了规格基线，生产代码还没有 JSON Diff；这一节先完成并核对第一个任务",
    html=cover_handoff(
        1,
        "第 4 章已就位",
        "已提交的五层规格与 20 组固定素材",
        "<code>docs/specs/</code> 与 <code>fixtures/</code> 已入库，生产代码尚未改动",
        "5.1 完成后留下",
        [
            "纯函数差异模型与不引入 React 的包导出入口",
            "零依赖 <code>scripts/check-diff.ts</code> 核对 <b>13 组</b>素材通过",
            "共享包 <code>lint / build</code> 通过与实施记录初稿",
        ],
    ),
    steps=["本章位置", "第 4 章已就位", "本节要留下什么"],
)


# ---------- 可核对的输入 ----------
scene(
    id="p02",
    segment="可核对的输入",
    label="这组输入，差异该是多少",
    title="这组输入，差异该是多少？",
    lead="先不讲任务步骤，打开 docs/specs/fixtures/c02-key-order.*，按已批准规则判断比较结果。",
    html=(
        '<div class="ch5-2col" style="display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,.7fr);gap:20px;align-items:stretch">'
        '<div class="ch5-2col" style="display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:stretch" data-reveal="0">'
        + json_card("Before", KEY_ORDER_BEFORE, "c02-key-order.before.json")
        + json_card("After", KEY_ORDER_AFTER, "c02-key-order.after.json")
        + "</div>"
        '<div class="p-box" data-role="us" data-reveal="2" style="display:flex;flex-direction:column;justify-content:center;padding:16px 20px">'
        '<span class="p-tag" data-role="us">请先判断</span>'
        '<h3 style="font-size:25px;margin:4px 0 8px">按已批准的 Spec，差异数是几？</h3>'
        '<p style="font-size:19px;color:var(--p-muted)">提示：回想 4.3 对字段顺序的决定</p></div></div>'
        '<div class="p-bar is-light" data-reveal="1">两份 JSON 的字段集合与值完全一致，只是 <code>name</code>、<code>age</code>、<code>tags</code> 的<b>键顺序</b>调换了</div>'
        '<div class="p-bar" data-reveal="3">差异数为 <b>0</b>，全部节点为 <code>unchanged</code>，不产生任何增删改（<code>REQ-001</code> · <code>AC-02</code>）</div>'
        '<p class="source-note">实际素材：docs/specs/fixtures/c02-key-order.before.json / after.json</p>'
    ),
    steps=["固定输入 Before 与 After", "只是键顺序不同", "先自己判断", "差异数为 0"],
)

scene(
    id="p03",
    segment="可核对的输入",
    label="检查键顺序，还是对调两侧",
    title="检查键顺序，还是对调两侧？",
    lead="分清对象内部键换序与对调 Before / After 的区别，并看清为什么不能复用现有解析器的节点 id。",
    html=(
        '<div class="ch5-2col" style="display:grid;grid-template-columns:1fr 1fr;gap:20px" data-reveal="0">'
        '<div class="p-box" data-role="ctx" style="padding:14px 18px"><div class="p-head"><h3>对象内部键换序</h3><span class="p-tag" data-role="ctx">结果不变</span></div>'
        '<p style="font-family:var(--p-mono);font-size:18px">{"a":1,"b":2} ↔ {"b":2,"a":1}</p>'
        '<p style="margin-top:6px">两侧同路径取值相同，差异数恒为 <b>0</b></p></div>'
        '<div class="p-box" data-role="gate" style="padding:14px 18px"><div class="p-head"><h3>对调 Before 与 After</h3><span class="p-tag" data-role="gate">方向反转</span></div>'
        '<p style="font-family:var(--p-mono);font-size:18px">{"x":1} → {} 为 removed；反过来是 added</p>'
        '<p style="margin-top:6px">不能笼统写成「输入顺序不影响结果」</p></div></div>'
        '<div class="p-pair" style="margin-top:4px">'
        '<div class="p-box is-soft" data-role="gate" data-reveal="1" style="padding:12px 16px">'
        '<span class="p-tag" data-role="gate">现有 parser.ts 的风险</span>'
        '<p style="font-size:19.5px">用自增序号发放节点 <code>id</code>（<code>nodeId++</code>），两次解析同路径也会拿到不同编号</p></div>'
        '<div class="p-join" data-reveal="2"><span>改用</span><i class="p-arrow"></i></div>'
        '<div class="p-box" data-role="tool" data-reveal="2" style="padding:12px 16px">'
        '<span class="p-tag" data-role="tool">差异模型做法</span>'
        '<p style="font-size:19.5px">绕开节点 <code>id</code>，统一按 <code>/user/name</code> 这样的 <b>JSON 路径</b>对齐两侧</p></div></div>'
    ),
    steps=["键换序 vs 对调两侧", "parser.ts 自增 id 风险", "按 JSON 路径对齐"],
)

scene(
    id="p04",
    segment="可核对的输入",
    label="除了键换序，模型还要覆盖哪些情况",
    title="除了键换序，模型还要覆盖哪些情况？",
    lead="键换序只验证了一条规则；当前基线上 TASK-01 要用 13 组固定素材核对七类比较规则。",
    html=(
        '<div class="ch5-fx-grid" data-reveal="0">'
        + "".join(
            f'<div class="ch5-fx-card" data-role="{r}"><code>{n}</code><span>{d}</span></div>'
            for r, n, d in FIXTURE_CARDS
        )
        + "</div>"
        '<div class="ch5-fx-grid" style="grid-template-columns:repeat(3,minmax(0,1fr))" data-reveal="1">'
        + "".join(
            f'<div class="ch5-fx-card" data-role="{r}"><code>{n}</code><span>{d}</span></div>'
            for r, n, d in FIXTURE_CARDS_ROW2
        )
        + "</div>"
        '<div class="p-bar" data-reveal="2">TASK-01 共 <b>13 组素材（c01–c13）</b>，只核对纯函数与无 React 入口；合并图、双输入、超限留后续任务</div>'
        '<p class="source-note">对应 AC-02、AC-04～AC-13（含 AC-01、AC-03 模型侧），预期直接取自 fixtures/index.json</p>'
    ),
    steps=["四类基础与数组比较规则", "三类类型、子树与 null 规则", "13 组素材核对边界"],
)


# ---------- 本章怎么干活 ----------
scene(
    id="p05",
    segment="本章怎么干活",
    label="怎样让 Agent 只完成这一个任务",
    title="怎样让 Agent 只完成这一个任务？",
    lead="先在全章架构图里锁死修改边界，再明确零依赖校验入口与委托请求要素。",
    html=(
        diff_arch(active="model", reveal=0)
        + '<div class="ch5-2col" style="display:grid;grid-template-columns:1fr 1.15fr;gap:14px;align-items:stretch">'
        '<div class="p-box" data-role="ctx" data-reveal="1" style="padding:10px 16px">'
        '<div class="p-head"><h3 style="font-size:21px">无 React 入口 + 零依赖脚本</h3><span class="p-tag" data-role="ctx">怎么验</span></div>'
        '<p style="font-size:18px;line-height:1.4">Node 下跑 <code>scripts/check-diff.ts</code> 对照 <code>index.json</code> 断言 <b>13 组素材</b>，再跑共享包 <code>lint / build</code></p></div>'
        '<div class="p-box" data-role="agent" data-reveal="2" style="padding:10px 16px">'
        '<div class="p-head"><h3 style="font-size:21px">请求要素与未决收敛</h3><span class="p-tag" data-role="agent">怎么派</span></div>'
        '<p style="font-size:18px;line-height:1.4">带齐 <code>TASK-01</code>、禁止改动表与 <code>c01</code>–<code>c13</code>；<code>null</code> 按 <code>REQ-003</code> 视同缺失，<code>REQ-032</code>（<code>1</code> vs <code>1.0</code>）留单一比较点</p></div></div>'
        '<div class="ch5-foot-dock" data-reveal="2">'
        '<div class="p-bar is-light" style="font-size:18px;padding:7px 14px">任务级工作方式 5.1 只立一次：定范围 → 派任务 → 零依赖核对 → 查 diff，5.2–5.4 直接沿用</div>'
        + pop(
            "TASK-01 Prompt 书写要素（完整短 Prompt 示例见 p06）",
            "查看请求要素参考",
            '<div class="ch5-el-grid">'
            '<div class="ch5-el-card" data-role="ctx">'
            '<div class="ch5-el-top"><h4>① 规格入口与任务边界</h4><span class="p-chip" data-role="ctx">指准入口</span></div>'
            '<p><b>写什么：</b>指到 <code>docs/specs/TASKS.md</code>（禁区、TASK-01、Draft、非目标），按输入表自查 <code>SPEC</code> / <code>ACCEPTANCE</code> / <code>PLAN</code> / <code>index.json</code></p>'
            '<p><b>为什么：</b>规则与 13 组素材已入库，指入口比贴入 32 条规则省上下文，也避免与文档打架</p>'
            '</div>'
            '<div class="ch5-el-card" data-role="us">'
            '<div class="ch5-el-top"><h4>② 单点任务与改动禁区</h4><span class="p-chip" data-role="us">锁死范围</span></div>'
            '<p><b>写什么：</b>只做纯逻辑差异模型（<code>src/diff/**</code>、导出入口与脚本），禁改 <code>parser.ts</code>、<code>JSONCrackComponent</code>、<code>components/**</code>、<code>apps/**</code>，不加测试框架</p>'
            '<p><b>为什么：</b>写清允许面和禁区，防止顺手改现有解析器、破坏主入口或装入新依赖污染基线</p>'
            '</div>'
            '<div class="ch5-el-card" data-role="agent">'
            '<div class="ch5-el-top"><h4>③ 已定规则与 Draft 留白</h4><span class="p-chip" data-role="agent">区分未决</span></div>'
            '<p><b>写什么：</b><code>null</code> 按 <code>REQ-003</code> 视同缺失；仍属 Draft 的 <code>REQ-032</code>（<code>1</code> 与 <code>1.0</code>）只留单一可替换比较点，不写死断言</p>'
            '<p><b>为什么：</b>防止 Agent 替需求负责人拍板固化未决条款，也方便后续规则定稿时单点替换</p>'
            '</div>'
            '<div class="ch5-el-card" data-role="gate">'
            '<div class="ch5-el-top"><h4>④ 源码级工程防坑约束</h4><span class="p-chip" data-role="gate">补齐硬约束</span></div>'
            '<p><b>写什么：</b>多入口 <code>fileName</code> 互不覆盖且原 <code>"."</code> 入口不变；<code>check-diff.ts</code> 直导产物、仅用原生语法（不用 <code>enum</code>），断言直取 <code>index.json</code> 与 AC</p>'
            '<p><b>为什么：</b>规格书侧重产品行为，提前写清构建、语法与防自证循环细节可避免首轮返工</p>'
            '</div>'
            '<div class="ch5-el-card is-wide" data-role="ok">'
            '<div class="ch5-el-top"><h4>⑤ 验收命令与回报证据</h4><span class="p-chip" data-role="ok">定死收口</span></div>'
            '<p><b>写什么：</b>定死命令顺序（共享包 <code>lint</code> → <code>build</code> → <code>node packages/jsoncrack-react/scripts/check-diff.ts</code> 覆 <code>c01</code>–<code>c13</code>），回报 <code>git diff --stat</code>、<code>git status --short --untracked-files=all</code> 与实测输出</p>'
            '<p><b>为什么：</b>让「已完成」落到可核对的改动清单与终端证据上，直接衔接 <code>p07</code> 核对，而不只看口头总结</p>'
            '</div>'
            '</div>'
            '<p class="ch5-el-foot">以上五项是组织 TASK-01 请求的书写要素，按自己仓库的文档章节号调整即可；本次演练发出的完整短 Prompt 原文见下一页 <code>p06</code></p>',
        )
        + "</div>"
    ),
    steps=["锁死架构与六文件禁区", "无 React 子入口与零依赖脚本", "委托要素与 REQ-032 边界"],
    teaching=teach(("工作方式只立一次", "5.1 用这一页把“定范围 → 委托 → 零依赖预期核对 → 查 diff”立住，5.2–5.4 直接沿用，不再重复讲流程定义。")),
)

scene(
    id="p06",
    segment="本章怎么干活",
    label="当前副本对得上起点吗？请求该怎么发出",
    title="当前副本对得上起点吗？请求该怎么发出？",
    lead="先核对规格基线与干净工作区，再用短指令把 Codex 指向 TASKS.md 及关联规格，发完盯紧三个动工信号。",
    html=(
        '<div class="ch5-handoff">'
        '<div class="ch5-handoff-card" data-reveal="0">'
        '<div><h3>切到实操 · TASK-01</h3>'
        '<p>在干净的规格基线上启动纯逻辑差异模型</p></div>'
        '<div><span class="p-env">course/ch04-baseline</span>'
        '<span class="p-env">git status --short → 空</span>'
        '<span class="p-env">新开 Codex 会话</span></div>'
        '<div class="ch5-handoff-note">确认 <code>docs/specs/</code> 与 <code>fixtures/</code> 就位，顺手清理残留 <code>dist/</code> 再开工</div>'
        "</div>"
        '<div style="display:flex;flex-direction:column;gap:7px;min-width:0">'
        '<div class="p-box" data-role="agent" data-reveal="1" style="padding:8px 14px">'
        '<div class="p-head" style="margin-bottom:3px"><h3 style="font-size:20px">短指令结构（不复述规格正文）</h3>'
        '<span class="p-tag" data-role="agent" style="font-size:16px;padding:4px 9px">指向规格</span></div>'
        '<p style="font-size:17px;line-height:1.34"><b>指入口：</b>读 <code>TASKS.md</code> §0/§1/§5/§6，按输入表自查 <code>SPEC</code> / <code>ACCEPTANCE</code> / <code>PLAN</code> / <code>fixtures</code></p>'
        '<p style="font-size:17px;line-height:1.34;margin-top:2px"><b>补约束：</b>多入口 <code>fileName</code> 互不覆盖；<code>check-diff.ts</code> 直导 <code>dist/diff.js</code> 且只用原生语法</p>'
        '<p style="font-size:17px;line-height:1.34;margin-top:2px"><b>定命令：</b>顺序跑 <code>lint</code> → <code>build</code> → <code>check-diff.ts</code>，附 <code>git diff --stat</code> 与 <code>git status</code></p>'
        "</div>"
        '<ol class="p-watch ch5-watch" data-reveal="2">'
        "<li><div>先读齐规格再动工<small>依次读完 TASKS / SPEC / ACCEPTANCE / PLAN / index.json，不凭猜测写代码</small></div></li>"
        "<li><div>只触碰允许修改清单<small>改动集中在 src/diff/**、入口配置与脚本，不碰禁区也不加测试框架</small></div></li>"
        "<li><div>独立期望与 Draft 留白<small>断言取自 index.json 与 AC；REQ-032 留单一比较点不拍板</small></div></li>"
        "</ol></div></div>"
        '<div class="ch5-foot-dock" data-reveal="1">'
        '<div class="p-bar is-light">短指令靠仓库里的规格兜底，不必把 32 条规则重新贴进对话</div>'
        + pop(
            "本次演练发送的 TASK-01 完整 Prompt（供参考）",
            "查看完整 Prompt 原文",
            '<p style="margin:0 0 8px">按自己仓库里的任务章节与规则编号改写，以下为本次演练发出的完整短 Prompt</p>'
            '<div class="p-code"><div class="p-code-head"><span>本次演练实际发出的 TASK-01 短 Prompt</span><span>按自己的 TASKS.md 章节号调整</span></div>'
            f'<pre style="white-space:pre-wrap;font-size:15.5px;line-height:1.55">{escape(PROMPT_P06_TASK01)}</pre></div>',
        )
        + "</div>"
    ),
    steps=["核对起点与新开会话", "用短指令指向规格发任务", "盯紧三个动工信号"],
    repro=repro(
        [
            ("进入教学副本根目录，核对当前处在规格基线且工作区干净，顺手清掉残留编译产物，按需要决定是否先切出功能分支。", "git status --short --untracked-files=all && pnpm --filter jsoncrack-react clean"),
            ("新开一个 Codex 会话，参照本页「查看完整 Prompt 原文」按自己文档的章节编号组织并发送 TASK-01 请求。", None),
            ("观察 Agent 是否先通读 TASKS / SPEC / ACCEPTANCE / PLAN / index.json，确认没有改动禁区或引入测试框架。", None),
        ],
        note="章节号与编号按自己的 docs/specs/TASKS.md 调整，不必逐字照搬。",
        label="跟做：核对起点并发出 TASK-01",
    ),
)


# ---------- 完成边界 ----------
scene(
    id="p07",
    segment="完成边界",
    label="怎样判断这一次做到了完成边界",
    title="怎样判断这一次做到了完成边界？",
    lead="不拿 Agent 的完成说明当验收：先查改动边界与禁区，再看三命令实测闭环，并用反向验证确认断言非空转。",
    html=(
        '<div class="ch5-2col" style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.06fr);gap:16px;align-items:stretch">'
        '<div style="display:flex;flex-direction:column;gap:10px;min-width:0">'
        '<div class="p-code ch5-code" data-reveal="0" style="font-size:15.5px;line-height:1.42">'
        '<div class="p-code-head"><span>① 改动边界（本次演练实测）</span><span>4 改 · 7 新 · 0 禁区</span></div>'
        "<pre>"
        + code_lines(
            ("", escape("M  package.json (+4) · vite.config.ts (+21/-3)")),
            ("", escape("M  src/index.ts (+3) · src/types.ts (+3)")),
            ("", escape("?? src/diff/*.ts（6 文件，含 values.ts 数值比较点 isSameNumber）")),
            ("", escape("?? scripts/check-diff.ts（零依赖，直导 dist/diff.js）")),
            ("add", escape("禁区核对：parser.ts / JSONCrackComponent / apps/** 零改动")),
        )
        + "</pre></div>"
        '<div class="p-box" data-role="tool" data-reveal="2" style="padding:10px 14px">'
        '<div class="p-head" style="margin-bottom:4px"><h3 style="font-size:20px">③ 反向验证：故意改坏规则重跑</h3>'
        '<span class="p-tag" data-role="tool">防空转</span></div>'
        '<p style="font-size:17.5px;line-height:1.42">故意改坏 <code>count.ts</code> 子树计数与 <code>compare.ts</code> 派生标记 → 分别立刻报错 <b>4 条 / 18 条</b>，实证脚本真能拦错</p>'
        "</div></div>"
        '<div class="p-term ch5-term" data-reveal="1">'
        '<span class="dim"># ② 三段命令实测闭环（本次演练）</span>'
        '<span class="cmd">$ pnpm --filter jsoncrack-react lint</span>'
        '<span class="warn">首跑捕获 5 处 Prettier 格式错 → 格式化重跑 exit=0</span>'
        '<span class="cmd">$ pnpm --filter jsoncrack-react build</span>'
        '<span class="ok">dist/diff.js 5.03 kB（零 React import）· index.css 3.35 kB</span>'
        '<span class="cmd">$ node packages/jsoncrack-react/scripts/check-diff.ts</span>'
        '<span class="ok">✓ 13 个素材（c01–c13）逐条核对通过 (exit=0)</span>'
        "</div></div>"
        '<div class="ch5-foot-dock" data-reveal="3">'
        '<div class="p-bar is-light">只看「已完成」不算数：<b>改动边界</b>、<b>无 React 产物</b>、<b>13 组独立断言</b>与<b>反测拦错</b>四项同过才收口</div>'
        + pop(
            "本次演练实测输出记录（已脱敏）",
            "查看演练实测输出",
            '<p style="margin:0 0 8px">每次实现的文件拆分和断言总数可以不同，核对的是改动边界、无 React 入口与 13 组独立期望</p>'
            '<div class="p-code"><div class="p-code-head"><span>git diff --stat · git status · 三命令与反测记录（本次演练）</span><span>已去除本机路径前缀</span></div>'
            f'<pre style="white-space:pre-wrap;font-size:14.5px;line-height:1.5">{escape(P07_RUN_LOG)}</pre></div>',
        )
        + "</div>"
    ),
    steps=["先查改动边界与禁区", "再看三段命令实测闭环", "用反向验证确认断言非空转", "按四项硬证据收口"],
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
    segment="完成边界",
    label="只过一两个 case，能算功能完整吗",
    title="只过一两个 case，能算功能完整吗？",
    lead="每个 case 单独跑通，只像立起一根木桩；把 13 组串成一片，才叫围栏",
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
        '<div class="p-bar" data-reveal="2" style="padding:8px 18px;font-size:19.5px">单个 case 跑通只证明<b>这一根木桩没倒</b>；只有把 <b>13 组 case 串成围栏</b>、守住入口与禁区，功能才算完整</div>'
    ),
    steps=["单测几个 case 就像插几根木桩，缺口照样漏 bug", "13 组串成一片才变成完整围栏", "串通 13 组并守住入口与禁区，功能才算完整"],
)


# ---------- 技巧与交接 ----------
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
    '<text x="24" y="128" style="font-family:var(--p-body)" font-size="15.5" font-weight="700" fill="#243042">p06 正确发法</text>'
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
    '<text x="261" y="141" text-anchor="middle" style="font-family:var(--p-body)" font-size="13.5" fill="#AC3615">p07 拦下：格式错 · 改名 · 漏判</text>'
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
    segment="技巧与交接",
    label="跳出 TASK-01：刚才用对了哪两招",
    title="跳出 TASK-01：刚才用对了哪两招？",
    lead="把 p05–p07 倒回去看：先把话说明白，再让报错自己把代码逼对",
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
    segment="技巧与交接",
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
    segment="技巧与交接",
    label="带走这套单任务基本功，进入 5.2",
    title="带着什么进入 5.2？",
    lead="带走这三招简单好用的基本功，下一节开始第一次增量开发",
    html=sketch_recap(
        "单任务三招基本功",
        ["发短指令，只指文件", "建检查脚本，报错打回", "人定答案，改坏验真"],
        "本节留下",
        [
            "通过 <code>c01</code>–<code>c13</code> 验证的差异模型与无 React 入口",
            "零依赖校验脚本 <code>scripts/check-diff.ts</code>",
            "共享包 <code>lint / build</code> 结果与实施记录",
        ],
        "下一节 5.2",
        "合并图映射（DiffGraph）",
        "沿用这三招做首次增量开发，把纯数据画成能看见删除字段的合并图",
    ),
    steps=["单任务三招基本功", "本节留下的成果", "进入 5.2 合并图"],
)

lesson.write()
