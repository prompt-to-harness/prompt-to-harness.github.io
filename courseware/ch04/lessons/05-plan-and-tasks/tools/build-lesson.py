#!/usr/bin/env python3
"""4.5 都定清楚了，为什么不一次写完：页面源，生成 lesson.js；连贯内容以分镜为准。

分镜见 ../STORYBOARD.md；页面登记、章节地图与第 4 章视觉组件见 courseware/ch04/tools/lessonkit.py。
口播在 script.json；生成前先修改这些源文件。
实跑请求保存在分镜；页面展示组织请求的要素、审查观察点和一次备课实跑说明，不预写 Agent 回复。
"""
import sys
from html import escape
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "tools"))
from lessonkit import (  # noqa: E402
    Lesson,
    cover_handoff,
    layer_strip,
    pop,
    quiz_cards,
    repro,
    review_board,
    sketch_recap,
    spec_delegation,
)

lesson = Lesson(
    __file__,
    "4.5",
    "都定清楚了，为什么不一次写完",
    summary="比对两种代码改法并写下计划，按先后依赖拆成能检查的小任务，写出 Plan、Tasks 和完整对应表，提交规格文档，交给第 5 章。",
)
scene = lesson.scene

TASKS = [
    ("us", "TASK-01", "差异模型", "按路径对齐，算状态、总数和父级提醒", "固定素材跑纯逻辑"),
    ("ctx", "TASK-02", "合并图映射", "接到现有图，留着 removed 和必要祖先", "图数据能表达状态与筛选"),
    ("tool", "TASK-03", "双输入与报错", "接 Before/After、单侧报错和上次有效结果", "正常比对、报错与恢复"),
    ("ok", "TASK-04", "摘要筛选验收", "接摘要、只看变化、非纯色和整体验收", "全套验收 + 老功能回归"),
]

PROMPT_P55_TEACHER = """请先阅读已经审过的 docs/specs/SPEC.md（32 条 Approved：REQ-001~REQ-031 与 REQ-038）、docs/specs/ACCEPTANCE.md（23 条验收案例 AC-01~AC-23）、docs/specs/fixtures/README.md，以及 docs/specs/BRIEF.md 里「已核实约束」中的仓库事实。不要再重复走一遍从输入到渲染的源码导览。

请先针对这次实施做一轮很薄的影响面核对：这次方案会改到哪些具体位置、入口落在哪里（同时守住 REQ-038 不破坏现有单份 JSON 查看链路）、用什么命令和方式验证。没有源码依据，就不要把文件路径和命令写进计划。

然后比较两种改法：一种是在界面里直接比较两份 JSON 并生成展示；另一种是先形成独立的差异模型，再映射到现有图数据。请根据刚才核对到的依据做出选择，说明取舍，不要在没有依据时预先认定只能选哪一种。

在此之后，起草 docs/specs/PLAN.md 和 docs/specs/TASKS.md，并补全已批准需求、验收案例与任务的完整对应关系。

这一步只新建 docs/specs/PLAN.md 和 docs/specs/TASKS.md，不要修改生产代码，不要修改 BRIEF.md、SPEC.md、ACCEPTANCE.md 和 docs/specs/fixtures/，也不要执行 git commit。

要求：
1. PLAN.md 写清所选方案、取舍原因、影响范围（附源码依据）、验证入口、风险和回退安排，以及入口改造落点（回应 SPEC §13 OQ-10 留给 Plan 的部分）。只换适配位置就更新 Plan 和相关任务即可；不要在计划里改变已经批准的产品行为。
2. 按依赖把实施拆成 4 项可检查的任务，写进 TASKS.md（正式编号可按 TASK-01~TASK-04）：
   - 差异模型（含键序忽略、数组按索引、类型变化、REQ-003 的 null 规则、直接状态、派生标记与计数，用固定素材核对纯逻辑）；
   - 合并图映射（将差异模型映射到现有图数据，保留 removed 节点与必要祖先，并按 2000 上限含 removed 节点核对超限）；
   - 双输入与错误状态（接入 Before / After 两侧输入、单侧出错指明哪一侧、保留上次有效结果、首次即错空状态与本地处理验证）；
   - 摘要、筛选与整体验收（接入差异摘要、「只看变化」、非纯颜色文字或符号、360px 窄屏，完成当前整体验收并回归 REQ-038 / AC-23 原有单输入路径）。
   后一项承接前一项已确认的结果。每项任务写清：输入、允许改动范围、依赖、对应的 REQ-* 与 AC-*（引用实际编号）、验证方法与完成标准。
3. 完整的 REQ-* ↔ AC-* ↔ TASK-* 对应追踪表集中写在 TASKS.md，确保全部 32 条 Approved 需求与 23 条 AC 都有落点，尤其把「忽略对象键顺序」（REQ-001 → AC-02 → c02-key-order）从规则一路串通到相关任务。各文档用编号引用，不靠复制大段正文保持一致。
4. 尚未决定的 6 条 Draft（REQ-032~REQ-037，如 1 与 1.0 数值字面量、浏览器本地存储、节点点击详情、独立差异清单、摘要扩展内容、大输入验收规模）在文档中单独列出交给我决定，不要写成实现决定；5 条 Deferred（REQ-039~REQ-043，VS Code 插件、其他数据格式、写回导出分享、元素对齐与移动检测、字段顺序敏感场景）与浏览器扩展不纳入本次任务。
5. 写完后检查追踪表一致性，并运行 git status --short --untracked-files=all 给我看。"""

PROMPT_P56_REVISE = """请按以下 3 条审查意见修改 docs/specs/PLAN.md 和 docs/specs/TASKS.md，只改这两个文件，不要修改生产代码，不要修改 BRIEF.md、SPEC.md、ACCEPTANCE.md 和 docs/specs/fixtures/，也不要执行 git commit：
1. 修正 REQ-032 写串笔误：docs/specs/TASKS.md 第 85 行（TASK-01 完成标准）写成“键序忽略的判定集中在一个可单独替换的函数里（因为 REQ-032 仍是 Draft，见 §5）”，把已批准的 REQ-001（键序忽略）和未决定的 REQ-032（1 与 1.0 数值字面量）写串了；第 372 行（§7.3）也顺带把 REQ-001 写成了“落到单个可替换函数”。请修正这两处：REQ-001 是已批准规则，按 SPEC 执行即可；需要留出可替换判定点的是 REQ-032（数值字面量比较）。
2. 不要替 REQ-032 预设“字面量不同算变化”的实现决定：docs/specs/PLAN.md 第 157 行（风险 R-5）和 docs/specs/TASKS.md 第 273 行（§5 REQ-032）都写了“临时默认按字面量不同即算变化”。请删去这一预设：REQ-032 尚未决定，且标准 JSON 解析中 1 与 1.0 本就是数值相等，不要在本轮强行按字面量拆成变化；改为注明“在 TASK-01 留出数值比较的单一判定点，待需求负责人决定后再补对应行为与验收，本轮不写死 1 与 1.0 的字面量断言”。
3. 收清 TASK-02 上限参数的跨包口径：docs/specs/TASKS.md 第 145 行（TASK-02 完成标准）写“上限数值取自 apps/www/src/constants/graph.ts:6 的同一个 SUPPORTED_LIMIT”，但 TASK-02 位于共享包 packages/jsoncrack-react 且禁止改动 apps/**。请改为明确“共享包映射与 DiffGraph 通过参数接收上限数值，不另定硬编码默认值；由 TASK-03 在 apps/www 接入时传入 apps/www/src/constants/graph.ts:6 的 SUPPORTED_LIMIT”。
另外确认 PLAN §3 末尾的待确认项：新页面 /diff 的搜索索引策略保持默认（按 /editor 模式可索引）即可，可注明已确认。
改完后汇总改动点，并运行 git status --short --untracked-files=all 给我看。"""


# ---------- 开篇 ----------
scene(
    id="p49",
    segment="开篇",
    layout="lesson-cover",
    label="都定清楚了，为什么不一次写完",
    title="为什么不一次写完？",
    lead="这一节定好代码怎么改、拆成能一步步检查的小任务，写出 Plan 和 Tasks。",
    html=cover_handoff(
        5,
        lit=("Plan",),
        done=("Brief", "Spec", "Acceptance"),
        prev_tag="4.4 接过来",
        prev_title="规矩、验收与固定素材",
        prev_desc="打开自己的 <code>SPEC.md</code>、<code>ACCEPTANCE.md</code> 和 <code>docs/specs/fixtures/</code>",
        next_tag="4.5 要产出",
        deliverables=[
            "有源码依据的 <code>PLAN.md</code> 和分好边界的 <code>TASKS.md</code>",
            "集中串起来的 <code>REQ ↔ AC ↔ TASK</code> 对应表",
            "由人提交定好版的规格文档，先不动代码",
        ],
    ),
    steps=["本章位置", "这一节补哪一层", "从自己的规格和验收开始"],
)


# ---------- 为什么写计划 ----------
scene(
    id="p50",
    segment="为什么写计划",
    label="为什么不能拼成一个长请求",
    title="规矩都齐了，干嘛不拼成一个长请求直接写？",
    lead="这页解释为什么不把整个功能塞进一条长请求一次写完：改动面太大容易丢规矩、难定位，先定方案再拆小任务才能做一块验一块。",
    html=(
        '<div class="ch4-split">'
        '<div class="p-box" data-role="gate" data-reveal="0" style="padding:14px 18px">'
        '<div class="p-head"><h3>全塞进一个长请求</h3><span class="p-tag" data-role="gate">改动面太大</span></div>'
        '<div class="ch4-tangle">'
        "<span>差异计算</span><span>合并图数据</span><span>双输入状态</span><span>筛选与摘要</span>"
        "</div>"
        '<div class="ch4-risk-pill" data-reveal="1">活儿一长就容易触发上下文压缩——前面写死的规矩悄悄丢掉，一处跑偏连错在哪都难查</div>'
        "</div>"
        '<div class="ch4-arrow" data-reveal="2"><span>改用</span><i>→</i></div>'
        '<div class="p-box" data-role="us" data-reveal="2" style="padding:14px 18px">'
        '<div class="p-head"><h3>先定方案，再拆小任务</h3><span class="p-tag" data-role="us">步步能验</span></div>'
        '<ol class="ch4-step-list">'
        "<li><span><b>看清改哪里</b>：先对清楚这次要碰哪些文件和入口</span></li>"
        "<li><span><b>做一块验一块</b>：每做完一小块，立刻拿对应验收例子对一遍</span></li>"
        "<li><span><b>随时能回退</b>：单步改动小，哪步不对退回重来就行</span></li>"
        "</ol></div></div>"
        '<div class="p-bar is-light" data-reveal="2">直接接着 <b>Brief 里查实的仓库事实</b>往下做，不用再重走一遍源码导览</div>'
    ),
    steps=["一个长请求", "约束可能被冲淡", "还要看清改哪里"],
)

scene(
    id="p51",
    segment="为什么写计划",
    label="两种改法，该怎么选",
    title="两种改法，选哪一种？",
    lead="这页对比两种代码改法：在界面里边算边画太容易互相牵连，课程选「先算差异模型、再映射到现有图」，方便先用素材验清纯逻辑。",
    html=(
        '<div class="ch4-2col" data-reveal="0">'
        '<div class="p-box is-dashed ch4-opt" data-role="gate">'
        '<div class="p-head"><h3>改法一 · 界面里边算边画</h3><span class="p-tag" data-role="gate">算和画绑死</span></div>'
        '<div class="ch4-pipe">'
        '<span class="ch4-pipe-node">Before / After</span><span class="ch4-pipe-arr">→</span>'
        '<span class="ch4-pipe-node is-bad">UI 里直接比较 ＋ 画图</span></div>'
        '<div class="ch4-opt-meta"><span><b>验证</b> 必须起整个页面</span><span><b>风险</b> 改规矩或换画法互相牵连</span></div></div>'
        '<div class="p-box ch4-opt" data-role="tool">'
        '<div class="p-head"><h3>改法二 · 先算模型再画图</h3><span class="p-tag" data-role="tool">算和画分开</span></div>'
        '<div class="ch4-pipe">'
        '<span class="ch4-pipe-node">双输入</span><span class="ch4-pipe-arr">→</span>'
        '<span class="ch4-pipe-node is-good">差异模型</span><span class="ch4-pipe-arr">→</span>'
        '<span class="ch4-pipe-node is-good">合并图映射</span><span class="ch4-pipe-arr">→</span>'
        '<span class="ch4-pipe-node">现有图</span></div>'
        '<div class="ch4-opt-meta"><span><b>验证</b> 纯逻辑先跑素材</span><span><b>好处</b> 算对了再往图上接</span></div></div></div>'
        '<div class="p-box is-soft ch4-verdict-box" data-role="us" data-reveal="1">'
        '<span class="p-tag" data-role="us">课程选择</span>'
        "<p><b>先拿固定素材验清「算得对不对」，再往现有图上接</b>——这是对照源码后的选择，路径和命令有源码依据再进 Plan</p></div>"
        '<div class="p-bar" data-reveal="2"><code>PLAN.md</code> 记方案、取舍、影响范围、风险和回退：换改法更新 <b>Plan</b>；改规矩回 <b>Spec</b>；没定的留给人</div>'
    ),
    steps=["两种改法", "课程倾向", "Plan 写什么"],
)


# ---------- 拆成四项任务 ----------
scene(
    id="p52",
    segment="拆成四项任务",
    label="怎样拆成可检查的任务",
    title="怎么把方案拆成四个能检查的小任务？",
    lead="这页把方案按先后依赖拆成四项小任务：从差异模型、合并图映射、双输入报错到摘要筛选验收，每做完一块都有明确验法。",
    html=(
        layer_strip(lit=("Tasks",), done=("Brief", "Spec", "Acceptance", "Plan"), compact=True, reveal=0)
        + '<div class="ch4-task-chain" data-reveal="1">'
        + "".join(
            f'<div class="ch4-task-card" data-role="{role}">'
            f'<div><span class="ch4-task-num">{num}</span><h3>{title}</h3>'
            f'<p class="ch4-task-scope">{scope}</p></div>'
            f'<div class="ch4-task-verify"><b>怎么验：</b>{verify}</div></div>'
            for role, num, title, scope, verify in TASKS
        )
        + "</div>"
        '<div class="p-bar" data-reveal="2">后一项接着前一项测通的结果做；每项写清<b>输入、范围、依赖、对应 REQ/AC、验证和完成标准</b></div>'
    ),
    steps=["点亮 Tasks", "范围和验证", "依赖与写法"],
)

scene(
    id="p53",
    segment="拆成四项任务",
    label="一条规则怎样走到任务",
    title="一条规矩，是怎么一路走到任务的？",
    lead="这页拿「忽略对象键顺序」从头串到尾：看一条规矩怎么靠编号连到验收例子，再落到模型任务和整体验收里。",
    html=(
        '<div class="ch4-rule-banner" data-reveal="0">'
        "<span>示例追踪规矩：<b>忽略对象键顺序</b></span>"
        '<code>{"a":1,"b":2} ↔ {"b":2,"a":1} → 0 差异</code></div>'
        '<div class="ch4-trace-chain">'
        '<div class="ch4-trace-step" data-role="ctx" data-reveal="0">'
        '<div><div class="ch4-trace-head"><span class="ch4-trace-id">1 · REQ-*</span></div>'
        "<h3>Spec 定规矩</h3><p>拍板：对象键换顺序不算差异</p></div>"
        '<span class="ch4-trace-file">SPEC.md</span></div>'
        '<div class="ch4-trace-step" data-role="tool" data-reveal="0">'
        '<div><div class="ch4-trace-head"><span class="ch4-trace-id">2 · AC-*</span></div>'
        "<h3>验收配例子</h3><p>固定换序素材，预期 0 差异</p></div>"
        '<span class="ch4-trace-file">ACCEPTANCE.md + fixtures/</span></div>'
        '<div class="ch4-trace-step" data-role="us" data-reveal="1">'
        '<div><div class="ch4-trace-head"><span class="ch4-trace-id">3 · TASK-01</span></div>'
        "<h3>差异模型先验</h3><p>纯逻辑先跑通这组固定素材</p></div>"
        '<span class="ch4-trace-file">TASKS.md · 模型任务</span></div>'
        '<div class="ch4-trace-step" data-role="ok" data-reveal="1">'
        '<div><div class="ch4-trace-head"><span class="ch4-trace-id">4 · TASK-04</span></div>'
        "<h3>整体验收再对</h3><p>确认界面总数和展示都遵守</p></div>"
        '<span class="ch4-trace-file">TASKS.md · 整体验收</span></div></div>'
        '<div class="p-bar" data-reveal="2">完整对应表集中写在 <b>TASKS.md</b>：文档间靠编号互相指，改一条规矩就能找出下游例子和任务</div>'
    ),
    steps=["Spec 到 Acceptance", "再走到任务和验收", "对应关系写在 TASKS.md"],
)

scene(
    id="p54",
    segment="拆成四项任务",
    label="模型案例通过了就算完成吗",
    title="差异模型的例子全过了，能算整个功能完成吗？",
    lead="这页借一道小判断强调分段验收的边界：差异模型测试全过只算第一项任务完工，后面三项和老功能回归都得逐项验完。",
    html=(
        '<span class="p-pause" data-reveal="0">暂停 · 先自己判断，再看参考结论</span>'
        '<div class="ch4-judge-grid">'
        '<div class="p-box ch4-judge-q" data-role="us" data-reveal="0">'
        '<div><span class="p-tag" data-role="us">先自己判断</span>'
        "<h3>差异模型的几个例子全跑通了，能不能把整个 JSON Diff 功能标成完成？</h3></div>"
        '<div class="ch4-mini-progress">'
        '<span class="ch4-mp-item is-pass">✓ 差异模型</span>'
        '<span class="ch4-mp-item is-wait">○ 合并图映射</span>'
        '<span class="ch4-mp-item is-wait">○ 双输入与报错</span>'
        '<span class="ch4-mp-item is-wait">○ 摘要筛选验收</span></div></div>'
        '<div class="ch4-judge-right">'
        '<div class="p-box ch4-judge-verdict" data-role="gate" data-reveal="1">'
        '<div class="p-head"><h3>✗ 不能算整个功能完成</h3><span class="p-tag" data-role="gate">结论</span></div>'
        "<p>这只证明当前<b>差异模型任务</b>做对了，不等于整套功能完工</p></div>"
        '<div class="p-box is-soft ch4-judge-verdict" data-role="ctx" data-reveal="2">'
        '<div class="p-head"><h3>还得继续把后面三段做完</h3><span class="p-tag" data-role="ctx">剩余验证</span></div>'
        "<p>合并图映射、双输入与报错恢复、摘要筛选和老功能回归，都要按各自任务和 AC 逐项验过</p></div>"
        "</div></div>"
    ),
    steps=["先判断", "不能只算模型完成", "其余任务还要验证"],
)


# ---------- 起草与审查 ----------
scene(
    id="p55",
    segment="起草与审查",
    label="让 Agent 起草计划和任务",
    title="让 Agent 起草 Plan 和 Tasks",
    lead="这页列出起草 Plan 和 Tasks 的请求要点：拿着前面三份文档，让 Agent 先查清楚改动影响、比对两种改法，再写出计划和任务清单，生产代码一行不动。",
    html=spec_delegation(
        inputs=[
            ("SPEC.md", "已批准的行为规矩"),
            ("ACCEPTANCE.md + fixtures/", "已手算的例子与固定素材"),
            ("BRIEF.md · 已核实约束", "4.2 查实的仓库事实"),
        ],
        inputs_note="不重复走一遍 4.2 的源码导览",
        elements=[
            (1, "ctx", "先核影响", "对清楚这次改动位置、入口和验证方式；没源码依据不写进 Plan"),
            (1, "goal", "比对改法", "比对界面直比和先模型再映射并说清取舍，不预先写死选哪个"),
            (2, "limit", "立住边界", "只写文档，<b>不改生产代码</b>，不动已审的 Brief / Spec / Acceptance"),
            (2, "done", "留出未定", "剩下的 Draft 细则（如 <code>1</code> 与 <code>1.0</code>）交给人；插件与别格式不入任务"),
        ],
        output_title="起草两份文件",
        output_files=[
            ("PLAN.md", "所选方案、取舍、影响范围、风险与回退"),
            ("TASKS.md", "四项有边界任务 ＋ 完整 REQ↔AC↔TASK 对应表"),
        ],
        pop_title="组织请求表达示例（按自己的文档调整）",
        pop_label="查看组织示例",
        pop_body=(
            '<p style="margin:0 0 8px;font-size:17px">按你自己的文档与编号改写，下面先给简版表达方式，再附课堂演练时教师使用的完整 Prompt 供参考</p>'
            '<div class="p-code"><div class="p-code-head"><span>发给 Agent 的组织参考（简版）</span><span>按实际文档与编号调整</span></div>'
            '<pre style="padding:12px 14px;white-space:pre-wrap;font-size:17px;line-height:1.55">'
            "请先阅读已审过的 docs/specs/SPEC.md、docs/specs/ACCEPTANCE.md，以及 docs/specs/BRIEF.md 里已核实的仓库事实（不要再走一遍从输入到渲染的导览）。\n\n"
            "先针对这次实施做一轮很薄的影响面核对，再比较「界面直接比较」与「独立差异模型再映射」两种改法并说明取舍；没有源码依据，不要把路径和命令写进计划。\n\n"
            "随后起草 docs/specs/PLAN.md 与 docs/specs/TASKS.md，补全已批准需求、验收案例与任务的对应关系（至少把「忽略对象键顺序」串通）。只写规格，不改生产代码，不动既有文档与素材；剩余未决细则列出交给我。写完运行 git status --short --untracked-files=all。</pre></div>"
            '<p style="margin:12px 0 6px;font-size:17px"><b>课堂演练时教师 Prompt（供参考）</b>：按自己的 Spec / Acceptance 编号与实际内容调整，不必逐字照抄</p>'
            '<div class="p-code"><div class="p-code-head"><span>课堂演练时教师 Prompt（供参考）</span></div>'
            '<pre style="padding:12px 14px;white-space:pre-wrap;font-size:15.5px;line-height:1.55">'
            + escape(PROMPT_P55_TEACHER)
            + "</pre></div>"
        ),
        pop_hint="按自己文档组织措辞，点击可看完整表达示例",
    ),
    steps=["依据与产出", "先核对，再选择", "范围与未决事项", "按实际组织请求"],
    repro=repro(
        [
            ("在基线副本根目录发送，保留已有的 docs/specs/（不要清空）。打开已审过的 Spec、Acceptance，以及 Brief 里已核实的仓库事实，组织起草请求。", None),
            ("先核对该实施的影响面，再比较两种改法，然后起草 PLAN.md 和 TASKS.md，并补全对应关系。只写规格，不改生产代码，也不要改已经审过的 Brief、Spec、Acceptance 和固定素材。", None),
            ("打开得到的 PLAN.md 和 TASKS.md，按下一页的观察点抽查。", None),
        ],
        note="请求措辞和编号会因自己的文档不同而变化；没定的行为仍需人决定。",
        label="跟做：起草计划和任务",
    ),
)

scene(
    id="p56",
    segment="起草与审查",
    label="计划和任务审什么",
    title="计划和任务写好了，怎么审？怎么交？",
    lead="这页讲怎么审和交 Plan 与 Tasks：打开正文抽查改法依据、任务依赖和对应表，确认没碰生产代码后，把五份文档一起提交。",
    html=review_board(
        doc_tag="打开实际文件对照",
        docs=[
            ("docs/specs/PLAN.md", "方案取舍 · 影响范围 · 验证入口 · 风险与回退"),
            ("docs/specs/TASKS.md", "四项任务 · 依赖与验证 · REQ↔AC↔TASK 追踪"),
        ],
        doc_note="别只听对话里那句“已完成”，逐项打开正文查",
        checks=[
            (0, "抽查方案", "取舍和影响范围说清了吗？路径和命令有没有源码依据"),
            (1, "抽查任务", "四项任务的依赖、验证和完成标准够不够检查？后一项是不是接着前一项"),
            (2, "抽查对应表", "挑一条已批规矩（如忽略键序），看能不能走到例子和任务；没定的留给人"),
        ],
        footer_bar="审完看 <code>git status</code>：改动只在 <b>docs/specs/</b>；确认后<b>由人提交规格文档</b>，先不写代码",
        example_pop=pop(
            "一次实跑：审查与修改示例",
            "示例：备课实跑",
            '<p style="margin:0 0 8px;font-size:17px">以下为教师演示时的审查修改 Prompt（仅供参考；每次生成的编号和内容可能不同，请按自己的实际抽查结果调整，没有审出问题时也不必编造修改）</p>'
            '<div class="p-code"><div class="p-code-head"><span>课堂演练时教师修正 Prompt（供参考）</span></div>'
            '<pre style="padding:12px 14px;white-space:pre-wrap;font-size:15.5px;line-height:1.55">'
            + escape(PROMPT_P56_REVISE)
            + '</pre></div>',
        ),
    ),
    steps=["抽查方案", "抽查任务", "抽查对应关系", "检查工作区并提交"],
    repro=repro(
        [
            ("打开自己的 PLAN.md 和 TASKS.md，先抽查所选方案的取舍、影响范围，以及路径和命令有没有源码依据。", None),
            ("再抽查四项任务的依赖、验证和完成标准，并抽一条已批准需求，看能不能走到对应的案例和任务。", None),
            ("审出问题时，指出实际内容和依据，请 Agent 修改后再回看。没有问题时继续核对，不必编造修改。审完运行 git status，确认后由人提交规格文档，不要让 Agent 先提交。", "git status --short --untracked-files=all"),
        ],
        note="实际问题和编号可能不同；没有审出问题时也不必编造修改。本节提交只含规格和素材，不改生产代码。",
        label="跟做：审查并提交规格基线",
    ),
)


# ---------- 自检与交接 ----------
scene(
    id="p57",
    segment="自检与交接",
    label="哪段能当实施计划",
    title="这两段话，哪段能当实施计划？",
    lead="这页对比两段计划写法：光说「全部做完照验收测」没法下手，写清改法、任务边界、验法和检查点的，才算能执行的实施计划。",
    html=(
        quiz_cards(
            "“把 JSON Diff 全部实现完，对照验收就行。”",
            "没说清怎么改、改哪里、怎么分段验和回退，没法按任务检查",
            "“先做差异模型，再映射到现有图；四项任务按依赖验证：模型先跑固定素材；映射留着 removed 与必要祖先；双输入处理单侧报错并保留上次结果；摘要、筛选与老功能通过整体验收。”",
            '方案、范围、任务边界和验证全清楚，能检查也能留检查点 · <a href="#p51">回看改法</a> · <a href="#p52">回看拆任务</a>',
            right=2,
            stamps=("✗ 不能当计划", "✓ 能当计划"),
            labels=("候选一", "候选二"),
        )
        + '<p class="source-note">教学对照文字，不是某一份实际计划</p>'
    ),
    steps=["两段文字", "第一段", "第二段"],
)

scene(
    id="p58",
    segment="自检与交接",
    label="小结",
    title="这一节我们留下了什么",
    lead="这页给 4.1 到 4.5 收尾：五份规格文档已经定版提交、代码一行没动，下一章就可以拿着任务清单从 TASK-01 正式开工。",
    html=sketch_recap(
        "核心判断",
        "回答开篇",
        ["依然用 Prompt 发起", "但干活依据换成", "随时能查的规格文档"],
        "这一节留下",
        [
            "<code>PLAN.md</code> 和 <code>TASKS.md</code>",
            "需求、验收与任务的完整对应表",
            "五份文档已提交（代码一行未改）",
        ],
        "下一章",
        "第 5 章 · 按任务实现",
        "拿着提交好的规格文档从 TASK-01 动手；4.6 工具经验不打断交接",
    ),
    steps=["一个判断", "留下的", "交给第 5 章"],
)

lesson.write()
