#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""5.2 字段删掉了，结果图上怎样看见它：页面源，生成 lesson.js。"""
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
    sym_badge,
)

lesson = Lesson(
    __file__,
    "5.2",
    "字段删掉了，结果图上怎样看见它",
    summary="从同一组嵌套素材里被删掉的字段出发，看清只按 After 构图为什么看不见它，再把两侧映射到独立合并图组件并核对结构与上限判定。",
    prep=[
        "确认教学副本处于 5.1 完成提交（讲师示例为 ff7b7b54），check-diff.ts（c01–c13）已通过且 git status --short 为空",
        "编辑器定位 docs/specs/TASKS.md（TASK-02）、PLAN.md §2.1 及 fixtures/c03-nested、c05~c08、c17~c19",
        "核对开发环境节点上限 2000（c17=2102、c18=2051 含 150 removed、c19=101）均由参数传入共享包",
    ],
)
scene = lesson.scene

NESTED_BEFORE = [
    "{",
    '  "user": { "name": "Lin", "age": 20 },',
    ("del", '  "active": true'),
    "}",
]

NESTED_AFTER = [
    "{",
    '  "user": { "name": "Lin", "age": 21 },',
    ("add", '  "role": "student"'),
    "}",
]

TREE_ONLY_AFTER = (
    '<ul class="p-tree ch5-tree">'
    '<li><span class="p-path">user</span>'
    "<ul>"
    '<li><span class="p-path">name: Lin</span></li>'
    '<li><span class="p-path">age: 21</span></li>'
    "</ul></li>"
    '<li><span class="p-path">role: student</span></li>'
    "</ul>"
)

TREE_MERGE = (
    '<ul class="p-tree ch5-tree">'
    f'<li class="is-open"><span class="p-path">user</span>{sym_badge("anc")}'
    "<ul>"
    '<li><span class="p-path">name: Lin</span></li>'
    f'<li class="is-target"><span class="p-path">age: 20 → 21</span>{sym_badge("chg")}</li>'
    "</ul></li>"
    f'<li class="is-block"><span class="p-path">active: true</span>{sym_badge("rem")}</li>'
    f'<li class="is-allow"><span class="p-path">role: student</span>{sym_badge("add")}</li>'
    "</ul>"
)

TREE_VISIBLE = (
    '<ul class="p-tree ch5-tree">'
    f'<li class="is-open"><span class="p-path">user</span>{sym_badge("anc")}'
    "<ul>"
    '<li class="is-dim"><span class="p-path">name: Lin</span><span class="p-note">筛选隐藏</span></li>'
    f'<li class="is-target"><span class="p-path">age: 20 → 21</span>{sym_badge("chg")}</li>'
    "</ul></li>"
    f'<li class="is-block"><span class="p-path">active: true</span>{sym_badge("rem")}</li>'
    f'<li class="is-allow"><span class="p-path">role: student</span>{sym_badge("add")}</li>'
    "</ul>"
)

PROMPT_P16_TASK02 = """请阅读 docs/specs/TASKS.md 的 §0（全程禁止改动）、§2（TASK-02）、§5（Draft 边界）和 §6（非目标），并按 §2「输入」表自行查阅关联的 SPEC.md、ACCEPTANCE.md、PLAN.md、fixtures/README.md 与 index.json，以及 5.1 已实现的 packages/jsoncrack-react/src/diff/** 和 scripts/check-diff.ts。

请**只完成 TASK-02（合并图映射与独立 DiffGraph 组件）**，严格遵守允许改动范围、禁止改动清单与完成标准，不引入任何新依赖或测试框架；状态标记的最终文字/符号样式留给 TASK-04，节点点击详情（REQ-034）与 apps/** 界面改动本轮不做。

额外补充四点源码约束：
1. 保持无 React 子入口（PLAN 风险 R-1）：纯逻辑合并图映射、可见集计算与上限判定从 packages/jsoncrack-react/src/diff/index.ts（"./diff"）导出；带 React 的 DiffGraph.tsx 只能从主入口 src/index.ts（"."）导出，严禁进入 src/diff/index.ts，确保 dist/diff.js 保持零 React 依赖。
2. 对齐节点口径与组件透传：节点数严格遵循 docs/specs/fixtures/README.md §1（对象标量属性作为父节点 NodeData.text 中的 NodeRow 行，不单独成节点；合并图节点数 = Before 侧节点数 + 仅 After 独有的 added 节点数）。给 NodeData 与 NodeRow 新增可选差异状态及 hasDiffDescendant 字段，不改变既有字段语义；在 CustomNode.tsx、ObjectNode.tsx、TextNode.tsx 透传可选状态时，统一从 nodeProps.properties 取完整 NodeData，并同步更新 ObjectNode.tsx / TextNode.tsx 的 propsAreEqual，确保不传差异字段时行为与改动前完全一致。
3. 节点上限完全参数化：合并图映射函数与 DiffGraph 的上限数值必须由参数显式传入，共享包内不硬编码默认值、不读取环境变量；节点计数必须计入 removed 节点（c18-limit-removed 合并图 2051 节点在上限 2000 下必须判超限）。
4. 增量扩展 packages/jsoncrack-react/scripts/check-diff.ts（保留 TASK-01 全部 13 组素材断言，继续直接导入构建产物 ../dist/diff.js 且只用 Node 原生可运行语法）：新增合并图节点/边断言（c05–c08 整棵增删子树保留、c03 与 c06「只看变化」可见集）与显式传参上限 2000 的上限断言（c19 正常构图、c17 与 c18 均判超限）；断言预期直接取自 fixtures/README.md、index.json 与 ACCEPTANCE.md，不要调用待测逻辑生成期望。

完成后按顺序跑通：pnpm --filter jsoncrack-react lint、pnpm --filter jsoncrack-react build、node packages/jsoncrack-react/scripts/check-diff.ts，并附上 git diff --stat、git status --short --untracked-files=all 和命令实测输出。"""

P17_RUN_LOG = """===== git diff --stat =====
 packages/jsoncrack-react/scripts/check-diff.ts     | 444 ++++++++++++++++++++-
 .../jsoncrack-react/src/components/CustomNode.tsx  |  11 +-
 .../jsoncrack-react/src/components/ObjectNode.tsx  |   6 +
 .../jsoncrack-react/src/components/TextNode.tsx    |   9 +-
 packages/jsoncrack-react/src/diff/index.ts         |   6 +
 packages/jsoncrack-react/src/index.ts              |   6 +
 packages/jsoncrack-react/src/types.ts              |  18 +-
 7 files changed, 490 insertions(+), 10 deletions(-)

===== git status --short --untracked-files=all =====
 M packages/jsoncrack-react/scripts/check-diff.ts
 M packages/jsoncrack-react/src/components/CustomNode.tsx
 M packages/jsoncrack-react/src/components/ObjectNode.tsx
 M packages/jsoncrack-react/src/components/TextNode.tsx
 M packages/jsoncrack-react/src/diff/index.ts
 M packages/jsoncrack-react/src/index.ts
 M packages/jsoncrack-react/src/types.ts
?? packages/jsoncrack-react/src/diff/DiffGraph.tsx
?? packages/jsoncrack-react/src/diff/merged.ts
?? packages/jsoncrack-react/src/diff/visible.ts

===== 1) pnpm --filter jsoncrack-react lint =====
# 首跑捕获 DiffGraph.tsx、merged.ts 共 16 处 Prettier 格式错 → 格式化修复后重跑：
> tsc -p tsconfig.build.json --noEmit && eslint src && prettier --check src
All matched files use Prettier code style!

===== 2) pnpm --filter jsoncrack-react build =====
vite v6.4.1 building for production...
✓ 24 modules transformed.
dist/index.css           3.35 kB │ gzip: 1.20 kB
dist/diff.js             0.44 kB │ gzip: 0.28 kB
dist/index-Cy5bBnA8.js  12.63 kB │ gzip: 3.56 kB
dist/index.js           26.70 kB │ gzip: 7.57 kB
✓ built in 136ms
# dist/diff.js 与共享纯逻辑 chunk 经扫描确认零 React / reaflow 依赖

===== 3) node packages/jsoncrack-react/scripts/check-diff.ts =====
# 注：补强「超限不产出节点与边」断言后，未重编产物前曾立即拦下 4 条失败，重编后全绿：
差异模型校验通过：13 个素材（AC-01~AC-13 的模型侧预期）
合并图映射校验通过：5 个素材的节点/边（AC-03、AC-05~AC-08）
  ✓ c03-nested（AC-03）合并图节点数 = 2
  ✓ c05-object-added（AC-05）合并图节点数 = 3
  ✓ c06-object-removed（AC-06）合并图节点数 = 3
  ✓ c07-array-added（AC-07）合并图节点数 = 4
  ✓ c08-array-removed（AC-08）合并图节点数 = 4
只看变化可见集校验通过：2 个素材（AC-03、AC-06）
  ✓ c03-nested（AC-03）可见路径 = 5 条
  ✓ c06-object-removed（AC-06）可见路径 = 6 条
节点上限校验通过：3 个素材（上限 2000 显式传入）
  ✓ c19-limit-under（AC-19）合并图节点数 = 101，超限 = false
  ✓ c17-limit-over（AC-17）合并图节点数 = 2102，超限 = true
  ✓ c18-limit-removed（AC-18）合并图节点数 = 2051，超限 = true

===== 4) 下游回归与禁区核验 =====
pnpm --filter vscode lint  → All matched files use Prettier code style!
pnpm --filter vscode build → Compiled successfully
pnpm --filter www lint     → All matched files use Prettier code style!
禁区核对：src/parser.ts、src/JSONCrackComponent.tsx、apps/** 零改动"""


# ---------- 开篇 ----------
scene(
    id="p11",
    segment="开篇",
    layout="lesson-cover",
    label="字段删掉了，结果图上怎样看见它",
    title="图上怎样看见被删掉的字段？",
    lead="5.1 已验证纯函数差异模型；这一节把两侧差异映射到图数据，并建立独立合并图外壳",
    html=cover_handoff(
        2,
        "5.1 已就位",
        "按路径对齐的纯函数差异模型",
        "已能算出直接状态、差异数与祖先标记，但尚未生成合并图与 <code>DiffGraph</code>",
        "5.2 完成后留下",
        [
            "合并图映射、可见集计算与含 <code>removed</code> 上限判定",
            "不动 <code>JSONCrackComponent</code> 的独立 <code>DiffGraph.tsx</code>",
            "扩展后的 <code>check-diff.ts</code> 与共享包 <code>lint / build</code>",
        ],
    ),
    steps=["本章位置", "5.1 已就位", "本节要留下什么"],
)


# ---------- 被删掉的字段 ----------
scene(
    id="p12",
    segment="被删掉的字段",
    label="只拿 After 构图，被删字段去哪了",
    title="只拿 After 构图，被删字段去哪了？",
    lead="打开 docs/specs/fixtures/c03-nested.*，先看只存在于 Before 的 /active 在单侧构图下会怎样。",
    html=(
        '<div class="ch5-2col" style="display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,.7fr);gap:20px;align-items:stretch">'
        '<div class="ch5-2col" style="display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:stretch" data-reveal="0">'
        + json_card("Before", NESTED_BEFORE, "c03-nested.before.json")
        + json_card("After", NESTED_AFTER, "c03-nested.after.json")
        + "</div>"
        '<div class="p-box" data-role="us" data-reveal="2" style="display:flex;flex-direction:column;justify-content:center;padding:16px 20px">'
        '<span class="p-tag" data-role="us">请先判断</span>'
        '<h3 style="font-size:24px;margin:4px 0 8px">只拿 After 解析构图，图上找得到 <code>/active</code> 吗？</h3>'
        '<p style="font-size:19px;color:var(--p-muted)">找不到——它不在 After 里，单侧解析会直接丢失删除项</p></div></div>'
        '<div class="p-bar is-light" data-reveal="1"><code>/active</code> 只存在于 <b>Before</b>；已批准规则要求它作为 <code>removed</code> 保留在合并图上（<code>REQ-008</code> · <code>AC-03</code>）</div>'
        '<p class="source-note">实际素材：docs/specs/fixtures/c03-nested.before.json / after.json</p>'
    ),
    steps=["嵌套素材 Before 与 After", "/active 只存在于 Before", "单侧构图会丢失删除项"],
)

scene(
    id="p13",
    segment="被删掉的字段",
    label="怎样在一张图上同时看见增删改",
    title="怎样在一张图上同时看见增删改？",
    lead="对照现有单侧构图与合并图映射，看 Before 独有节点与祖先路径怎样投影到同一份图数据。",
    html=(
        '<div class="p-pair">'
        '<div data-reveal="0">'
        '<div class="p-head" style="margin-bottom:6px"><h3 style="font-size:21px;margin:0">现有单输入构图（只看 After）</h3><span class="p-chip" data-role="gate">/active 消失</span></div>'
        + TREE_ONLY_AFTER
        + "</div>"
        '<div class="p-join" data-reveal="1"><span>投影两侧</span><i class="p-arrow"></i></div>'
        '<div data-reveal="1">'
        '<div class="p-head" style="margin-bottom:6px"><h3 style="font-size:21px;margin:0">合并图数据（DiffGraph 消费）</h3><span class="p-chip" data-role="ok">保留四状态</span></div>'
        + TREE_MERGE
        + "</div></div>"
        '<div class="p-bar" data-reveal="2">不改 <code>JSONCrackComponent</code> 原外壳，新建 <code>DiffGraph.tsx</code> 复用同一套节点与连边组件渲染合并图</div>'
        '<p class="source-note">NodeData 新增可选差异状态与 hasDiffDescendant 字段，缺省不传时单输入与 VS Code 端保持原样</p>'
    ),
    steps=["只看 After 会丢节点", "投影两侧生成合并图数据", "新建 DiffGraph 复用节点组件"],
)

P14_C06_CARD = (
    '<div class="ch5-case-card" data-reveal="0">'
    '<div class="ch5-case-head"><span><code>c06</code> · 整棵对象删除</span><span class="ch5-case-tag is-rem">子树全留</span></div>'
    '<div class="ch5-case-json">'
    '<div class="ch5-case-row"><span class="ch5-case-side">Before</span><span class="ch5-case-src">{"keep":1, <span class="is-del">"cfg":{"host":"h",</span><br><span class="is-del">"port":80,"tls":{"on":true}}</span>}</span></div>'
    '<div class="ch5-case-row"><span class="ch5-case-side">After</span><span class="ch5-case-src">{"keep":1}</span></div>'
    "</div>"
    '<ul class="p-tree ch5-case-tree">'
    '<li><span class="p-path">keep: 1</span></li>'
    f'<li class="is-block"><span class="p-path">cfg</span>{sym_badge("rem")}'
    "<ul>"
    f'<li class="is-block"><span class="p-path">host: "h", port: 80</span>{sym_badge("rem", "−")}</li>'
    f'<li class="is-block"><span class="p-path">tls: {{ on: true }}</span>{sym_badge("rem", "−")}</li>'
    "</ul></li></ul></div>"
)

P14_C08_CARD = (
    '<div class="ch5-case-card" data-reveal="0">'
    '<div class="ch5-case-head"><span><code>c08</code> · 整棵数组删除</span><span class="ch5-case-tag is-rem">元素全留</span></div>'
    '<div class="ch5-case-json">'
    '<div class="ch5-case-row"><span class="ch5-case-side">Before</span><span class="ch5-case-src">{"keep":1, <span class="is-del">"list":[1,2,3]</span>}</span></div>'
    '<div class="ch5-case-row"><span class="ch5-case-side">After</span><span class="ch5-case-src">{"keep":1}</span></div>'
    "</div>"
    '<ul class="p-tree ch5-case-tree">'
    '<li><span class="p-path">keep: 1</span></li>'
    f'<li class="is-block"><span class="p-path">list</span>{sym_badge("rem")}'
    "<ul>"
    f'<li class="is-block"><span class="p-path">[0]: 1</span>{sym_badge("rem", "−")}</li>'
    f'<li class="is-block"><span class="p-path">[1]: 2</span>{sym_badge("rem", "−")}</li>'
    f'<li class="is-block"><span class="p-path">[2]: 3</span>{sym_badge("rem", "−")}</li>'
    "</ul></li></ul></div>"
)

P14_C03_CARD = (
    '<div class="ch5-case-card" data-reveal="1">'
    '<div class="ch5-case-head"><span><code>c03</code> · 只看变化可见集</span><span class="ch5-case-tag is-vis">留祖先+删</span></div>'
    '<div class="ch5-case-json">'
    '<div class="ch5-case-row"><span class="ch5-case-side">Before</span><span class="ch5-case-src">{"user":{"name":"Lin","age":<span class="is-chg">20</span>},<br><span class="is-del">"active":true</span>}</span></div>'
    '<div class="ch5-case-row"><span class="ch5-case-side">After</span><span class="ch5-case-src">{"user":{"name":"Lin","age":<span class="is-chg">21</span>},<br><span class="is-add">"role":"student"</span>}</span></div>'
    "</div>"
    '<ul class="p-tree ch5-case-tree">'
    f'<li class="is-open"><span class="p-path">user</span>{sym_badge("anc")}'
    "<ul>"
    '<li class="is-dim"><span class="p-path">name: Lin</span><span class="p-note">筛选隐藏</span></li>'
    f'<li class="is-target"><span class="p-path">age: 20 → 21</span>{sym_badge("chg")}</li>'
    "</ul></li>"
    f'<li class="is-block"><span class="p-path">active: true</span>{sym_badge("rem")}</li>'
    f'<li class="is-allow"><span class="p-path">role: student</span>{sym_badge("add")}</li>'
    "</ul></div>"
)

scene(
    id="p14",
    segment="被删掉的字段",
    label="本节检查到哪一步，才算映射做完",
    title="本节检查到哪一步，才算映射做完？",
    lead="对照 c06、c08、c03 三组真实素材，明确合并图子树保留、可见集合与上限判定的核对口径，并与网页界面交互划清边界。",
    html=(
        '<div class="ch5-case-grid">'
        + P14_C06_CARD
        + P14_C08_CARD
        + P14_C03_CARD
        + "</div>"
        '<div class="p-box ch5-limit-bar" data-role="tool" data-reveal="2">'
        '<span class="p-tag" data-role="tool" style="margin:0;font-size:15.5px;padding:4px 10px">2 · 上限判定（参数 2000）</span>'
        '<div class="ch5-limit-items">'
        '<span><code>c19</code> 101 节点 <b class="is-ok">✓ 正常构图</b></span>'
        '<span><code>c17</code> 2102 节点 <b class="is-err">✗ 超限</b></span>'
        '<span><code>c18</code> 1901 + 150 <code>removed</code> = 2051 <b class="is-err">✗ 必须判超限（REQ-025）</b></span>'
        "</div></div>"
        '<div class="p-bar ch5-p14-bar" data-reveal="3">本节只验<b>数据映射、可见集与超限判定</b>；状态符号定稿、网页开关与超限提示框留给后续任务</div>'
        '<p class="source-note">实际素材：docs/specs/fixtures/c06-object-removed.*、c08-array-removed.*、c03-nested.* 与 c17–c19</p>'
    ),
    steps=["c06 与 c08 被删子树全留", "c03 只看变化可见集合", "removed 计入上限判定", "界面提示与交互留后续任务"],
)


# ---------- 怎样发出请求 ----------
scene(
    id="p15",
    segment="怎样发出请求",
    label="怎样只做图数据映射，不顺手改界面",
    title="怎样只做图数据映射，不顺手改界面？",
    lead="在架构图上锁定 DiffGraph 与可选字段改动，不碰原画布外壳与网页端。",
    html=(
        diff_arch(active="graph", done=("model",), reveal=0)
        + '<div class="ch5-2col" style="display:grid;grid-template-columns:1fr 1.15fr;gap:14px;align-items:stretch">'
        '<div class="p-box" data-role="ctx" data-reveal="1" style="padding:10px 16px">'
        '<div class="p-head"><h3 style="font-size:21px">扩展脚本 + 共享包构建</h3><span class="p-tag" data-role="ctx">怎么验</span></div>'
        '<p style="font-size:18px;line-height:1.4">扩展 <code>scripts/check-diff.ts</code> 断言 <code>c05</code>–<code>c08</code>、可见集与 <code>c17</code>–<code>c19</code>；跑共享包 <code>lint / build</code></p></div>'
        '<div class="p-box" data-role="agent" data-reveal="2" style="padding:10px 16px">'
        '<div class="p-head"><h3 style="font-size:21px">新增 DiffGraph，不动原组件外壳</h3><span class="p-tag" data-role="agent">怎么派</span></div>'
        '<p style="font-size:18px;line-height:1.4"><code>NodeData</code> 增可选状态并在节点组件透传；上限由调用方传参，共享包不写死默认值（待 <b>5.4</b> 定稿符号形态）</p></div></div>'
        '<div class="ch5-foot-dock" data-reveal="2">'
        '<div class="p-bar is-light" style="font-size:18px;padding:7px 14px">本节只落合并图映射、可见集与独立 DiffGraph，网页交互与状态符号定稿留给 5.3–5.4</div>'
        + pop(
            "TASK-02 Prompt 书写要素（完整短 Prompt 示例见 p16）",
            "查看请求要素参考",
            '<div class="ch5-el-grid">'
            '<div class="ch5-el-card" data-role="ctx">'
            '<div class="ch5-el-top"><h4>① 规格入口与 5.1 衔接</h4><span class="p-chip" data-role="ctx">指准入口</span></div>'
            '<p><b>写什么：</b>指到 <code>docs/specs/TASKS.md</code> 的 <code>TASK-02</code>、全程禁区与 <code>PLAN.md §2.1</code>，要求复用 5.1 差异模型并自查 <code>c03</code>、<code>c05</code>–<code>c08</code>、<code>c17</code>–<code>c19</code></p>'
            '<p><b>为什么：</b>在 5.1 成果上增量推进，指准入口文档比在对话里复述映射细节省上下文，也不与规格打架</p>'
            '</div>'
            '<div class="ch5-el-card" data-role="us">'
            '<div class="ch5-el-top"><h4>② 允许落点与单输入隔离</h4><span class="p-chip" data-role="us">锁死范围</span></div>'
            '<p><b>写什么：</b>只改 <code>src/diff/**</code>、新增 <code>DiffGraph.tsx</code>、<code>types.ts</code> 为 <code>NodeData</code> 增可选状态并透传；<code>DiffGraph</code> 只从 <code>src/index.ts</code> 导出，保持 <code>src/diff/index.ts</code>（<code>./diff</code>）零 React 依赖；禁改 <code>parser.ts</code>、<code>JSONCrackComponent.tsx</code> 与 <code>apps/**</code></p>'
            '<p><b>为什么：</b>保住 5.1 无 React 子入口与单输入 / VS Code 零影响，防止 Agent 顺手改原外壳或提前动网页端</p>'
            '</div>'
            '<div class="ch5-el-card" data-role="agent">'
            '<div class="ch5-el-top"><h4>③ 合并图保留与阶段留白</h4><span class="p-chip" data-role="agent">划清阶段</span></div>'
            '<p><b>写什么：</b>明确合并图保留 <code>removed</code> 与整棵被删子树、可见集保留必要祖先与删除项；同时交代符号定稿、筛选开关与超限弹窗留给 5.3–5.4</p>'
            '<p><b>为什么：</b>防止只按 After 构图丢失删除项，也防止 Agent 越界提前把后续界面交互和样式一起做完</p>'
            '</div>'
            '<div class="ch5-el-card" data-role="gate">'
            '<div class="ch5-el-top"><h4>④ 参数化上限与防漏计约束</h4><span class="p-chip" data-role="gate">防复用坑</span></div>'
            '<p><b>写什么：</b>节点上限一律由函数与组件参数接收（共享包不写死默认值、不读环境变量），且节点计数必须把 <code>removed</code> 算进去（如 <code>c18</code> 达 <code>2051</code> 须判超限）</p>'
            '<p><b>为什么：</b>避免共享包耦合 <code>apps/www</code> 环境配置，也防止漏算 <code>removed</code> 导致 <code>c18</code> 误判为未超限</p>'
            '</div>'
            '<div class="ch5-el-card is-wide" data-role="ok">'
            '<div class="ch5-el-top"><h4>⑤ 扩展验证与回报证据</h4><span class="p-chip" data-role="ok">定死收口</span></div>'
            '<p><b>写什么：</b>扩展 <code>scripts/check-diff.ts</code>（显式传参上限 <code>2000</code>）覆盖 <code>c05</code>–<code>c08</code>、可见集与 <code>c17</code>–<code>c19</code>，顺序跑通共享包 <code>lint</code> → <code>build</code> → <code>check-diff.ts</code>，回报 <code>git diff --stat</code> 与实测输出</p>'
            '<p><b>为什么：</b>把「映射完成」落到节点/边数据断言、构建产物与禁区零改动证据上，直接衔接 <code>p17</code> 核对</p>'
            '</div>'
            '</div>'
            '<p class="ch5-el-foot">以上五项是组织 TASK-02 请求的书写要素，按自己仓库的文档章节号调整即可；具体发出的完整短 Prompt 原文见下一页 <code>p16</code></p>',
        )
        + "</div>"
    ),
    steps=["锁定 DiffGraph 与可选字段边界", "扩展 check-diff 与共享包构建", "委托要素与参数化上限"],
)

scene(
    id="p16",
    segment="怎样发出请求",
    label="当前副本对得上起点吗？请求该怎么发出",
    title="当前副本对得上起点吗？请求该怎么发出？",
    lead="先核对 5.1 检查点与干净工作区，再用短指令把 Codex 指向 TASK-02 与关联规格，发完盯紧三个动工信号。",
    html=(
        '<div class="ch5-handoff">'
        '<div class="ch5-handoff-card" data-reveal="0">'
        '<div><h3>切到实操 · TASK-02</h3>'
        '<p>在 5.1 差异模型基线上构建合并图映射与 DiffGraph</p></div>'
        '<div><span class="p-env">5.1 已提交（ff7b7b54）</span>'
        '<span class="p-env">git status --short → 空</span>'
        '<span class="p-env">新开 Codex 会话</span></div>'
        '<div class="ch5-handoff-note">确认 5.1 <code>check-diff.ts</code> 13 组素材已绿，再增量推进映射层</div>'
        "</div>"
        '<div style="display:flex;flex-direction:column;gap:7px;min-width:0">'
        '<div class="p-box" data-role="agent" data-reveal="1" style="padding:8px 14px">'
        '<div class="p-head" style="margin-bottom:3px"><h3 style="font-size:20px">短指令结构（不复述规格正文）</h3>'
        '<span class="p-tag" data-role="agent" style="font-size:16px;padding:4px 9px">指向规格</span></div>'
        '<p style="font-size:17px;line-height:1.34"><b>指入口：</b>读 <code>TASKS.md</code> §0/§2/§5/§6，复用 5.1 模型并自查 <code>SPEC</code> / <code>ACCEPTANCE</code> / <code>PLAN</code> / <code>fixtures</code></p>'
        '<p style="font-size:17px;line-height:1.34;margin-top:2px"><b>补约束：</b><code>DiffGraph</code> 只从主入口导出保住 <code>./diff</code> 零 React；上限参数化；同步更新 <code>propsAreEqual</code></p>'
        '<p style="font-size:17px;line-height:1.34;margin-top:2px"><b>定命令：</b>扩展 <code>check-diff.ts</code> 覆 <code>c05</code>–<code>c08</code> 与 <code>c17</code>–<code>c19</code>，顺序跑 <code>lint</code> → <code>build</code> → <code>check-diff.ts</code></p>'
        "</div>"
        '<ol class="p-watch ch5-watch" data-reveal="2">'
        "<li><div>先读齐规格与现有节点组件再动工<small>通读 TASK-02、PLAN §2.1、5.1 diff 源码与 CustomNode/ObjectNode，不凭猜测写映射</small></div></li>"
        "<li><div>只触碰共享包允许范围<small>改动落在 src/diff/**、DiffGraph.tsx 与节点透传，不碰 parser.ts、JSONCrackComponent 与 apps/**</small></div></li>"
        "<li><div>守住无 React 入口与参数化上限<small>DiffGraph 不进 src/diff/index.ts；上限由参数接收且 c18（2051 含 removed）必判超限</small></div></li>"
        "</ol></div></div>"
        '<div class="ch5-foot-dock" data-reveal="1">'
        '<div class="p-bar is-light">短指令靠 5.1 检查点与仓库规格兜底，不必把映射细节整段贴进对话</div>'
        + pop(
            "本次演练发送的 TASK-02 完整 Prompt（供参考）",
            "查看完整 Prompt 原文",
            '<p style="margin:0 0 8px">按自己仓库里的任务章节与规则编号改写，以下为本次演练发出的完整短 Prompt</p>'
            '<div class="p-code"><div class="p-code-head"><span>本次演练实际发出的 TASK-02 短 Prompt</span><span>按自己的 TASKS.md 章节号调整</span></div>'
            f'<pre style="white-space:pre-wrap;font-size:15.5px;line-height:1.55">{escape(PROMPT_P16_TASK02)}</pre></div>',
        )
        + "</div>"
    ),
    steps=["核对 5.1 起点与新开会话", "用短指令指向规格发任务", "盯紧三个动工信号"],
    repro=repro(
        [
            ("核对工作区停在 5.1 完成提交且干净，确认 5.1 差异模型校验脚本全部通过。", "git status --short --untracked-files=all && node packages/jsoncrack-react/scripts/check-diff.ts"),
            ("新开一个 Codex 会话，参照本页「查看完整 Prompt 原文」按自己文档的章节编号组织并发送 TASK-02 请求。", None),
            ("观察 Agent 是否先通读规格与节点组件源码，确认未碰禁区且 DiffGraph 未进入无 React 子入口。", None),
        ],
        note="章节号与编号按自己的 docs/specs/TASKS.md 调整，不必逐字照搬。",
        label="跟做：核对起点并发出 TASK-02",
    ),
)


# ---------- 完成边界 ----------
scene(
    id="p17",
    segment="完成边界",
    label="怎样判断映射做到了完成边界",
    title="怎样判断映射做到了完成边界？",
    lead="不拿 Agent 的完成说明当验收：先查改动边界与无 React 入口，再看三段实测闭环，重点核对 c18 含 removed 判超限。",
    html=(
        '<div class="ch5-2col" style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.06fr);gap:16px;align-items:stretch">'
        '<div style="display:flex;flex-direction:column;gap:10px;min-width:0">'
        '<div class="p-code ch5-code" data-reveal="0" style="font-size:15.5px;line-height:1.42">'
        '<div class="p-code-head"><span>① 改动边界（本次演练实测）</span><span>7 改 · 3 新 · 0 禁区</span></div>'
        "<pre>"
        + code_lines(
            ("", escape("M  src/types.ts (+18) · CustomNode / ObjectNode / TextNode")),
            ("", escape("M  src/diff/index.ts · src/index.ts · check-diff.ts (+444)")),
            ("", escape("?? src/diff/merged.ts · visible.ts（纯逻辑，./diff 导出）")),
            ("", escape("?? src/diff/DiffGraph.tsx（带 React，仅主入口导出）")),
            ("add", escape("禁区核对：parser.ts / JSONCrackComponent / apps/** 零改动")),
        )
        + "</pre></div>"
        '<div class="p-box" data-role="tool" data-reveal="2" style="padding:10px 14px">'
        '<div class="p-head" style="margin-bottom:4px"><h3 style="font-size:20px">③ 关键判据与下游回归</h3>'
        '<span class="p-tag" data-role="tool">硬判据</span></div>'
        '<p style="font-size:17.5px;line-height:1.42"><code>c18</code> 含 150 个 <code>removed</code> 共 <b>2051 节点</b>判超限且不产图；<code>dist/diff.js</code> 零 React 依赖，<code>vscode</code> 构建与 <code>www lint</code> 全过</p>'
        "</div></div>"
        '<div class="p-term ch5-term" data-reveal="1">'
        '<span class="dim"># ② 三段命令实测闭环（本次演练）</span>'
        '<span class="cmd">$ pnpm --filter jsoncrack-react lint</span>'
        '<span class="warn">首跑捕获 16 处 Prettier 格式错 → 格式化重跑 exit=0</span>'
        '<span class="cmd">$ pnpm --filter jsoncrack-react build</span>'
        '<span class="ok">24 modules · dist/diff.js + 纯逻辑 chunk（零 React）</span>'
        '<span class="cmd">$ node packages/jsoncrack-react/scripts/check-diff.ts</span>'
        '<span class="ok">✓ 13 模型 + 5 合并图 + 2 可见集 + 3 上限全过 (exit=0)</span>'
        "</div></div>"
        '<div class="ch5-foot-dock" data-reveal="3">'
        '<div class="p-bar is-light">只看「已完成」不算数：<b>禁区零改动</b>、<b>子入口零 React</b>、<b>c18 判超限</b>与<b>三命令全绿</b>齐备才收口</div>'
        + pop(
            "本次演练实测输出记录（已脱敏）",
            "查看演练实测输出",
            '<p style="margin:0 0 8px">文件拆分与实现细节可以不同，核对的是禁区零改动、./diff 零 React、被删子树保留及 c18 含 removed 判超限</p>'
            '<div class="p-code"><div class="p-code-head"><span>git diff --stat · git status · 三命令与下游回归（本次演练）</span><span>已去除本机路径前缀</span></div>'
            f'<pre style="white-space:pre-wrap;font-size:14.5px;line-height:1.5">{escape(P17_RUN_LOG)}</pre></div>',
        )
        + "</div>"
    ),
    steps=["先查改动边界与禁区", "再看三段命令实测闭环", "核对 c18 判据与下游回归", "按四项硬证据收口"],
    repro=repro(
        [
            ("核对改动边界与未跟踪文件清单，确认 parser.ts、JSONCrackComponent.tsx 与 apps/** 零改动，且 DiffGraph 未进入无 React 子入口。", "git diff --stat && git status --short --untracked-files=all"),
            ("按顺序运行 lint、build 与扩展后的 check-diff.ts，确认 13 组模型、5 组映射、2 组可见集与 c17–c19 上限断言全过。", "pnpm --filter jsoncrack-react lint && pnpm --filter jsoncrack-react build && node packages/jsoncrack-react/scripts/check-diff.ts"),
            ("确认 c18-limit-removed（2051 节点）判超限且不产图，并做一轮下游回归检查确认未波及现有端。", "pnpm --filter vscode lint && pnpm --filter www lint"),
        ],
        note="文件拆分不必和演练完全一致，重点是禁区零改动、./diff 零 React、removed 子树保留且 c18 判超限。",
        label="跟做：查边界并跑完映射验收",
    ),
)

P18_BREACH_SVG = (
    '<svg class="ch5-svg-stage" viewBox="0 0 560 242" role="img" aria-label="只盯新功能跑通导致三条红色越界线穿墙破坏旧防线">'
    "<defs>"
    '<marker id="ch5-arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">'
    '<path d="M 1 1 L 9 5 L 1 9 z" fill="#D9481C"/></marker>'
    "</defs>"
    '<g filter="url(#p-rough)">'
    '<rect x="110" y="6" width="340" height="58" rx="11" fill="#EDEBFB" stroke="#5A51D1" stroke-width="2.4"/>'
    "</g>"
    '<text x="126" y="30" style="font-family:var(--p-body)" font-size="16.5" font-weight="700" fill="#2A2380">5.2 DiffGraph + 映射</text>'
    '<text x="126" y="52" style="font-family:var(--p-body)" font-size="14.5" fill="#5A51D1">Agent 汇报：新功能已跑通</text>'
    '<rect x="358" y="15" width="80" height="26" rx="13" fill="#E3F2E6" stroke="#15803D" stroke-width="1.8"/>'
    '<text x="398" y="33" text-anchor="middle" style="font-family:var(--p-body)" font-size="14.5" font-weight="700" fill="#11652F">✓ 全绿</text>'
    '<line x1="10" y1="108" x2="550" y2="108" stroke="#9C8B66" stroke-width="2" stroke-dasharray="7 5"/>'
    '<g filter="url(#p-rough)">'
    '<rect x="6" y="148" width="170" height="86" rx="10" fill="#FCE6DD" stroke="#D9481C" stroke-width="2.2"/>'
    '<rect x="195" y="148" width="170" height="86" rx="10" fill="#FCE6DD" stroke="#D9481C" stroke-width="2.2"/>'
    '<rect x="384" y="148" width="170" height="86" rx="10" fill="#FCE6DD" stroke="#D9481C" stroke-width="2.2"/>'
    "</g>"
    '<text x="91" y="174" text-anchor="middle" style="font-family:var(--p-mono)" font-size="15.5" font-weight="700" fill="#243042">./diff 入口</text>'
    '<text x="91" y="198" text-anchor="middle" style="font-family:var(--p-body)" font-size="16" font-weight="700" fill="#AC3615">混入 React</text>'
    '<text x="91" y="221" text-anchor="middle" style="font-family:var(--p-body)" font-size="14.5" fill="#AC3615">✗ 破隔离</text>'
    '<text x="280" y="174" text-anchor="middle" style="font-family:var(--p-body)" font-size="15.5" font-weight="700" fill="#243042">13 组旧断言</text>'
    '<text x="280" y="198" text-anchor="middle" style="font-family:var(--p-body)" font-size="16" font-weight="700" fill="#AC3615">悄悄被改弱</text>'
    '<text x="280" y="221" text-anchor="middle" style="font-family:var(--p-body)" font-size="14.5" fill="#AC3615">✗ 失防线</text>'
    '<text x="469" y="174" text-anchor="middle" style="font-family:var(--p-mono)" font-size="15.5" font-weight="700" fill="#243042">原画布 / www</text>'
    '<text x="469" y="198" text-anchor="middle" style="font-family:var(--p-body)" font-size="16" font-weight="700" fill="#AC3615">顺手改旧盘</text>'
    '<text x="469" y="221" text-anchor="middle" style="font-family:var(--p-body)" font-size="14.5" fill="#AC3615">✗ 越禁区</text>'
    '<path class="ch5-breach-path" style="--dash:150;--delay:0.12s" d="M 195 64 C 175 102, 112 104, 91 142" fill="none" stroke="#D9481C" stroke-width="3.2" stroke-linecap="round" marker-end="url(#ch5-arr-red)"/>'
    '<path class="ch5-breach-path" style="--dash:90;--delay:0.38s" d="M 280 64 L 280 142" fill="none" stroke="#D9481C" stroke-width="3.2" stroke-linecap="round" marker-end="url(#ch5-arr-red)"/>'
    '<path class="ch5-breach-path" style="--dash:150;--delay:0.62s" d="M 365 64 C 385 102, 448 104, 469 142" fill="none" stroke="#D9481C" stroke-width="3.2" stroke-linecap="round" marker-end="url(#ch5-arr-red)"/>'
    '<g class="ch5-breach-mark" style="--delay:0.46s"><circle cx="142" cy="108" r="11" fill="#D9481C"/><text x="142" y="113" text-anchor="middle" style="font-family:var(--p-body)" font-size="14" font-weight="700" fill="#fff">✗</text></g>'
    '<g class="ch5-breach-mark" style="--delay:0.66s"><circle cx="280" cy="108" r="11" fill="#D9481C"/><text x="280" y="113" text-anchor="middle" style="font-family:var(--p-body)" font-size="14" font-weight="700" fill="#fff">✗</text></g>'
    '<g class="ch5-breach-mark" style="--delay:0.88s"><circle cx="418" cy="108" r="11" fill="#D9481C"/><text x="418" y="113" text-anchor="middle" style="font-family:var(--p-body)" font-size="14" font-weight="700" fill="#fff">✗</text></g>'
    "</svg>"
)

P18_GUARD_SVG = (
    '<svg class="ch5-svg-stage" viewBox="0 0 560 242" role="img" aria-label="三道安检闸门锁死边界并护住旧防线">'
    "<defs>"
    '<marker id="ch5-arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">'
    '<path d="M 1 1 L 9 5 L 1 9 z" fill="#15803D"/></marker>'
    "</defs>"
    '<g filter="url(#p-rough)">'
    '<rect x="110" y="6" width="340" height="58" rx="11" fill="#E3F2E6" stroke="#15803D" stroke-width="2.4"/>'
    "</g>"
    '<text x="280" y="30" text-anchor="middle" style="font-family:var(--p-body)" font-size="17" font-weight="700" fill="#11652F">5.2 DiffGraph + 映射</text>'
    '<text x="280" y="52" text-anchor="middle" style="font-family:var(--p-body)" font-size="14.5" fill="#11652F">只在允许目录增量落点</text>'
    '<path class="ch5-lock-path" style="--dash:170;--delay:0.10s" d="M 195 64 C 175 82, 112 80, 91 92 L 91 142" fill="none" stroke="#15803D" stroke-width="2.8" stroke-linecap="round" marker-end="url(#ch5-arr-green)"/>'
    '<path class="ch5-lock-path" style="--dash:90;--delay:0.32s" d="M 280 64 L 280 142" fill="none" stroke="#15803D" stroke-width="2.8" stroke-linecap="round" marker-end="url(#ch5-arr-green)"/>'
    '<path class="ch5-lock-path" style="--dash:170;--delay:0.54s" d="M 365 64 C 385 82, 448 80, 469 92 L 469 142" fill="none" stroke="#15803D" stroke-width="2.8" stroke-linecap="round" marker-end="url(#ch5-arr-green)"/>'
    '<rect x="14" y="92" width="154" height="32" rx="16" fill="#0F8A7A"/>'
    '<text x="91" y="113" text-anchor="middle" style="font-family:var(--p-body)" font-size="15" font-weight="700" fill="#fff">查子入口零 React</text>'
    '<rect x="203" y="92" width="154" height="32" rx="16" fill="#0F8A7A"/>'
    '<text x="280" y="113" text-anchor="middle" style="font-family:var(--p-body)" font-size="15" font-weight="700" fill="#fff">复验 13 组旧断言</text>'
    '<rect x="392" y="92" width="154" height="32" rx="16" fill="#0F8A7A"/>'
    '<text x="469" y="113" text-anchor="middle" style="font-family:var(--p-body)" font-size="15" font-weight="700" fill="#fff">查 diff 禁区留白</text>'
    '<g filter="url(#p-rough)">'
    '<rect x="6" y="148" width="170" height="86" rx="10" fill="#E3F2E6" stroke="#15803D" stroke-width="2.2"/>'
    '<rect x="195" y="148" width="170" height="86" rx="10" fill="#E3F2E6" stroke="#15803D" stroke-width="2.2"/>'
    '<rect x="384" y="148" width="170" height="86" rx="10" fill="#F2EDE1" stroke="#9C8B66" stroke-width="2.2" stroke-dasharray="7 5"/>'
    "</g>"
    '<text x="91" y="174" text-anchor="middle" style="font-family:var(--p-mono)" font-size="15.5" font-weight="700" fill="#243042">./diff 入口</text>'
    '<text x="91" y="198" text-anchor="middle" style="font-family:var(--p-body)" font-size="16" font-weight="700" fill="#11652F">无 React 污染</text>'
    '<text x="91" y="221" text-anchor="middle" style="font-family:var(--p-body)" font-size="14.5" fill="#11652F">✓ 隔离守住</text>'
    '<text x="280" y="174" text-anchor="middle" style="font-family:var(--p-body)" font-size="15.5" font-weight="700" fill="#243042">13 组旧断言</text>'
    '<text x="280" y="198" text-anchor="middle" style="font-family:var(--p-body)" font-size="16" font-weight="700" fill="#11652F">一条不少全绿</text>'
    '<text x="280" y="221" text-anchor="middle" style="font-family:var(--p-body)" font-size="14.5" fill="#11652F">✓ 地基稳固</text>'
    '<text x="469" y="174" text-anchor="middle" style="font-family:var(--p-mono)" font-size="15.5" font-weight="700" fill="#243042">原画布 / www</text>'
    '<text x="469" y="198" text-anchor="middle" style="font-family:var(--p-body)" font-size="16" font-weight="700" fill="#6E6043">零改动继续留白</text>'
    '<text x="469" y="221" text-anchor="middle" style="font-family:var(--p-body)" font-size="14.5" fill="#6E6043">✓ 留 5.3–5.4</text>'
    "</svg>"
)

scene(
    id="p18",
    segment="完成边界",
    label="增量交给 Agent，最容易踩什么雷",
    title="增量交给 Agent，最容易踩什么雷？",
    lead="只盯新功能跑通时，越界改动会顺着依赖悄悄穿破旧防线；必须用三道检查闸门锁死边界",
    html=(
        '<div class="ch5-2col" style="display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:stretch">'
        '<div class="ch5-svg-card" data-role="gate" data-reveal="0">'
        '<div class="ch5-svg-head"><h3>只盯「新功能跑通」</h3><span class="p-tag" data-role="gate">✗ 表面绿 · 底下穿墙</span></div>'
        + P18_BREACH_SVG
        + "</div>"
        '<div class="ch5-svg-card" data-role="ok" data-reveal="1">'
        '<div class="ch5-svg-head"><h3>新功能与旧防线一起验</h3><span class="p-tag" data-role="ok">✓ 扩一层 · 锁旧界</span></div>'
        + P18_GUARD_SVG
        + "</div></div>"
        '<div class="p-bar is-light" data-reveal="2" style="padding:8px 18px;font-size:20px">Vibe Coding 增量开发不是「一轮轮往上堆代码」，而是<b>每次只扩一层、同时锁住前面每一层的边界</b></div>'
    ),
    steps=["只盯新功能：三条红线穿墙破坏旧防线", "三道安检闸门：扩一层同时锁住旧界", "每次只扩一层、守住前几层边界"],
)


# ---------- 自检与交接 ----------
def _shift_arrow(idx, label, delay):
    return (
        '<div class="ch5-shift-mid" data-reveal="1">'
        f'<span class="ch5-shift-var">{label}</span>'
        '<svg class="ch5-shift-arrow" viewBox="0 0 142 18" aria-hidden="true">'
        "<defs>"
        f'<marker id="ch5-arr-shift-{idx}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">'
        '<path d="M 1 1 L 9 5 L 1 9 z" fill="#D9481C"/></marker>'
        "</defs>"
        f'<path class="ch5-shift-path" style="--dash:132;--delay:{delay}" d="M 4 9 L 130 9" fill="none" stroke="#D9481C" stroke-width="3" stroke-linecap="round" marker-end="url(#ch5-arr-shift-{idx})"/>'
        "</svg></div>"
    )


def _shift_row(idx, left_title, left_sub, var_label, delay, right_title, right_tag, right_sub):
    return (
        '<div class="ch5-shift-row">'
        '<div class="ch5-shift-cell" data-role="ok" data-reveal="0">'
        f'<div class="ch5-shift-top"><strong>{left_title}</strong></div>'
        f"<small>{left_sub}</small></div>"
        + _shift_arrow(idx, var_label, delay)
        + '<div class="ch5-shift-cell" data-role="gate" data-reveal="1">'
        f'<div class="ch5-shift-top"><strong>{right_title}</strong><span class="p-chip" data-role="gate">{right_tag}</span></div>'
        f"<small>{right_sub}</small></div></div>"
    )


scene(
    id="p19",
    segment="自检与交接",
    label="纯逻辑很顺，到了真实界面还稳得住吗",
    title="纯逻辑很顺，到了真实界面还稳得住吗？",
    lead="前两节练稳的三条前提，一跨进网页界面和多文件改动就会同时失效，直接撞出后半章三大难题",
    html=(
        '<div class="ch5-shift-wrap">'
        '<div class="ch5-shift-head">'
        '<span data-role="ok" data-reveal="0">5.1–5.2 浅水区前提 · 纯数据层</span>'
        '<span class="ch5-shift-hmid" data-role="ctx" data-reveal="1">跨进界面 / 多文件后</span>'
        '<span data-role="gate" data-reveal="1">撞出的深水区难题</span>'
        "</div>"
        + _shift_row(
            1,
            "规则写死 · 短指令就稳",
            "纯函数输入输出明确，几乎没有留白",
            "界面交互留白多",
            "0.10s",
            "① 抽卡加戏 · 写歪难收场",
            "5.3 解决",
            "AI 爱顺手改旧盘，或 XY 绕弯治标埋雷",
        )
        + _shift_row(
            2,
            "改动小 · 脚本加 diff 扫完",
            "单包只改几份文件，逐行看也跟得住",
            "跨包改十几个文件",
            "0.32s",
            "② 跟读不动 · /review 会幻觉",
            "5.4 解决",
            "人眼硬读看麻，盲信 AI Review 又不敢合",
        )
        + _shift_row(
            3,
            "素材固定 · 断言条条锁死",
            "13 组纯数据输入全靠硬校验兜底",
            "UI 细节频繁调整",
            "0.54s",
            "③ 过度保护 · 改两行全红",
            "5.4 解决",
            "不按风险分层反而把日常迭代拖死",
        )
        + "</div>"
        '<div class="p-bar" data-reveal="2" style="padding:8px 18px;font-size:20px">从 5.3 起不再重复演示「写五要素 Prompt」，顺着这三条因果线逐个打通真实工程深水区</div>'
    ),
    steps=["5.1–5.2 成立的三条前提", "变量一变，撞出三大深水区难题", "5.3 起顺着因果线各个击破"],
)

def _route_arrow(idx, delay):
    return (
        '<div class="ch5-route-arrow" aria-hidden="true">'
        '<svg viewBox="0 0 48 20">'
        "<defs>"
        f'<marker id="ch5-arr-r{idx}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">'
        '<path d="M 1 1 L 9 5 L 1 9 z" fill="#243042"/></marker>'
        "</defs>"
        f'<path class="ch5-shift-path" style="--dash:40;--delay:{delay}" d="M 4 10 L 38 10" fill="none" stroke="#243042" stroke-width="2.8" stroke-linecap="round" marker-end="url(#ch5-arr-r{idx})"/>'
        "</svg></div>"
    )


scene(
    id="p20",
    segment="自检与交接",
    label="带着什么进入后半章",
    title="带着什么进入后半章？",
    lead="共享包合并图与 DiffGraph 已落地且原画布零改动；后半章按三个独立工程主题推进",
    html=(
        '<div class="ch5-p20-top">'
        '<div class="ch5-p20-pin" data-reveal="0">'
        '<div class="ch5-takeaway-card"><span class="ch5-takeaway-pin">5.2 核心结论</span>'
        '<p>增量开发新功能时<br>必须守住旧功能不被破坏</p></div></div>'
        '<div class="ch5-p20-exits" data-reveal="1"><h3>本节留下</h3>'
        '<ul class="p-exits">'
        '<li class="is-pass"><span>合并图映射、可见集与 <code>c17</code>–<code>c19</code> 断言</span></li>'
        '<li class="is-pass"><span>独立的 <code>DiffGraph.tsx</code> 与原画布零改动</span></li>'
        '<li class="is-pass"><span>单任务委托与增量守界的基本功</span></li>'
        "</ul></div></div>"
        '<div class="ch5-route-box" data-reveal="2">'
        '<div class="ch5-route-label">'
        '<span class="p-tag" data-role="us">后半章换挡路线</span>'
        '<span>不再重复演示写 Prompt，按三个工程难题逐节推进</span>'
        "</div>"
        '<div class="ch5-route-flow">'
        '<div class="ch5-route-node" data-role="gate">'
        '<div class="ch5-route-head"><span class="ch5-route-num">5.3</span><strong>防抽卡与救场</strong></div>'
        "<p>借 diff 功能对比 '抽卡' 和 '守规矩' ；<br>翻车了怎么挽回</p></div>"
        + _route_arrow(1, "0.12s")
        + '<div class="ch5-route-node" data-role="us">'
        '<div class="ch5-route-head"><span class="ch5-route-num">5.4</span><strong>分层 Review 与收口</strong></div>'
        "<p>改了一大堆怎么审、怎么抓 AI 瞎审；<br>哪些该硬验，哪些别过度保护</p></div>"
        + _route_arrow(2, "0.36s")
        + '<div class="ch5-route-node" data-role="tool">'
        '<div class="ch5-route-head"><span class="ch5-route-num">5.5</span><strong>卡点招数与复盘</strong></div>'
        "<p>带走 4 个卡住时马上能用的顺手招数；<br>看看学到这里，能搞定多大的项目</p></div>"
        "</div></div>"
    ),
    steps=["5.2 核心结论", "本节留下的成果", "后半章换挡路线"],
)

lesson.write()
