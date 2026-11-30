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
    quiz_cards,
    repro,
    sketch_recap,
    teach,
)

lesson = Lesson(
    __file__,
    "5.1",
    "规格写好了，怎么知道第一个任务做对了",
    summary="从一组能当场核对的输入看清差异模型，立住本章工作方式，再用 13 组固定素材期望判断第一个任务的完成边界。",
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

EXPECT_ROWS = [
    ("c02-key-order", True, "对象键换序：差异数 0，全部 unchanged，无顺序变化条目"),
    ("c01-identical", True, "相同输入：差异数 0，全部节点 unchanged"),
    ("c03-nested / c04-crud", False, "差异数 3；c03 的 / 与 /user 带 hasDiffDescendant 不计处"),
    ("c09-array-index", False, "[10,20] → [5,10,20] 差异数 3（0、1 改，2 增），无移动标记"),
    ("c10-type-change", False, '/count 由 1 变为 "1" 记 changed，差异数 1，不单分类型分类'),
    ("c05~c08 子树整增删", False, "新增或删除 /cfg（5 节点）、/list（4 节点）均只在根计 1 处"),
    ("c11~c13 null 等价", False, "null 视同缺失：null↔1 记 added/removed（1 处）；双 null 记 0"),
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

scene(
    id="p08",
    segment="完成边界",
    label="只过两组案例，模型任务算完成了吗",
    title="只过两组案例，模型任务算完成了吗？",
    lead="相同输入和对象键换序都通过了，先对照完整 13 组期望表判断还差什么。",
    html=(
        '<div class="ch5-table">'
        '<div class="is-head"><span>固定素材（c01–c13）</span><span>当前状态</span><span>独立核算期望（取自 index.json 与 AC-01~13）</span></div>'
        + "".join(
            f'<div data-reveal="{0 if done else 1}">'
            f'<span><code>{name}</code></span>'
            f'<span><em style="font-style:normal" class="p-chip" data-role="{"ok" if done else "gate"}">{"已抽查 ✓" if done else "仍须核对"}</em></span>'
            f"<span>{exp}</span></div>"
            for name, done, exp in EXPECT_ROWS
        )
        + "</div>"
        '<div class="p-bar" data-reveal="2">还不算完成：<b>13 组素材</b>全过、无 React 入口能在 Node 下导入、<code>lint / build</code> 通过且禁区零改动才算完成</div>'
    ),
    steps=["已抽查的两组零差异案例", "其余十一组必查规则", "回看入口与 diff 边界"],
)


# ---------- 自检与交接 ----------
scene(
    id="p09",
    segment="自检与交接",
    label="核对结果与期望不符，哪种做法对",
    title="核对结果与期望不符，哪种做法对？",
    lead="跑完 check-diff.ts 后，如果某组输出和 fixtures/index.json 的预期对不上，先自己判断该怎么处理。",
    html=quiz_cards(
        "把脚本里的预期改成当前实现跑出来的结果，让检查先通过",
        "不对。期望来自已批准的 Spec 与人工核算，改期望迁就实现会让检查彻底失效",
        "先核对固定输入、预期基准与 Spec，再排查模型实现或脚本哪里写偏了",
        "对。先确认判断基准无误，再定位代码或脚本偏离，绝不拿错误逻辑自证正确",
        right=2,
    ),
    steps=["暂停比较两种做法", "做法一为什么错", "做法二为什么对"],
)

scene(
    id="p10",
    segment="自检与交接",
    label="带着什么进入 5.2",
    title="带着什么进入 5.2？",
    lead="实现写法可以与讲师不同，但必须能解释固定输入、预期、实际结果与代码改动。",
    html=sketch_recap(
        "本节核心判断",
        ["跑通两个例子", "不等于任务完成", "13 组素材 + 禁区边界都要过"],
        "本节留下",
        [
            "通过 <code>c01</code>–<code>c13</code> 验证的差异模型与无 React 入口",
            "零依赖校验脚本 <code>scripts/check-diff.ts</code>",
            "共享包 <code>lint / build</code> 结果与实施记录",
        ],
        "下一节 5.2",
        "合并图映射（DiffGraph）",
        "拿着已验证的模型，解决被删除的字段怎样画到结果图上",
    ),
    steps=["核心判断", "本节留下的成果", "进入 5.2 合并图"],
)

lesson.write()
