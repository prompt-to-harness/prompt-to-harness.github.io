window.lesson = {
  "title": "规格写好了，怎么知道第一个任务做对了",
  "chapter": "第 5 章 · SDD",
  "section": "05.01",
  "summary": "先用 13 组固定素材完成并核对差异模型，再倒带复盘单任务三招基本功：发短指令指文件、建报错回路让 AI 自修、人定答案加故意改坏验真",
  "prep": [
    "在教学副本 jsoncrack.com 核对当前位于第 4 章提交的规格基线（course/ch04-baseline），git status --short 为空，并清理 .gitignore 忽略的编译残留（如 pnpm --filter jsoncrack-react clean）",
    "编辑器预先打开 docs/specs/TASKS.md（TASK-01）、SPEC.md、ACCEPTANCE.md、PLAN.md 与 docs/specs/fixtures/index.json",
    "确认终端 Node.js 版本可直接执行 packages/jsoncrack-react/scripts/check-diff.ts（Node 22.6+，推荐 Node 24+）"
  ],
  "scenes": [
    {
      "id": "p01",
      "segment": "开篇",
      "layout": "lesson-cover",
      "label": "规格写好了，怎么知道第一个任务做对了",
      "title": "怎么知道第一个任务做对了？",
      "lead": "上一章提交了规格基线，生产代码还没有 JSON Diff；这一节先完成并核对第一个任务",
      "html": "<ol class=\"p-map\"><li class=\"is-now\"><b>5.1</b>差异模型</li><li><b>5.2</b>合并图</li><li><b>5.3</b>双输入</li><li><b>5.4</b>整体验收</li><li><b>5.5</b>可带走的招数</li></ol><div class=\"ch5-cover-grid\"><div class=\"p-box is-soft\" data-role=\"ctx\" data-reveal=\"1\"><span class=\"p-tag\" data-role=\"ctx\">第 4 章已就位</span><h3>已提交的五层规格与 20 组固定素材</h3><p><code>docs/specs/</code> 与 <code>fixtures/</code> 已入库，生产代码尚未改动</p></div><div class=\"ch5-cover-arrow\" data-reveal=\"2\" aria-hidden=\"true\">→</div><div class=\"p-box\" data-role=\"us\" data-reveal=\"2\"><span class=\"p-tag\" data-role=\"us\">5.1 完成后留下</span><ul class=\"ch5-mini-list\"><li>纯函数差异模型与不引入 React 的包导出入口</li><li>零依赖 <code>scripts/check-diff.ts</code> 核对 <b>13 组</b>素材通过</li><li>共享包 <code>lint / build</code> 通过与实施记录初稿</li></ul></div></div>",
      "steps": [
        "本章位置",
        "第 4 章已就位",
        "本节要留下什么"
      ],
      "script": [
        "【操作提示｜停留课件 p01 第 1 步，指向五节路线图的首节；不切窗口】\n\nhello , 大家好，上一章我们定下了五层规格文档并提交了baseline，但生产代码里还没有一行 JSON Diff。从这一章开始，我们按规格文档当中拆好的任务，把 JSON Diff 一层一层做出来。",
        "【操作提示｜推进第 2 步，指向左侧“第 4 章已就位”卡片；不切窗口】\n\n动手前先核对仓库状态：当前处于第 4 章提交的course/ch04-baseline，工作区干净。打开我们自己的规格文档确认内容；这里我们主要演示 \"差异模型任务\" ，在我的文档中是 TASK-01；每个人的编号不必相同，只要能在自己的文档里找到对应规则就行。",
        "【操作提示｜推进第 3 步，指向右侧“本节交付”卡片；讲完进入 p02】\n\n这一节做完，我们要留下经过固定素材验证的 差异模型 实现、不引入 React 的包导出入口、零依赖校验脚本 check-diff.ts，以及一份实施记录初稿。接下来，我们来搞清楚这个问题：规格写好了之后，怎么知道第一个任务做对了？我们先不讲步骤，先看一组一眼能算清楚的输入。"
      ],
      "teaching": [],
      "source": "index.html#p01",
      "seconds": 90
    },
    {
      "id": "p02",
      "segment": "可核对的输入",
      "label": "这组输入，差异该是多少",
      "title": "这组输入，差异该是多少？",
      "lead": "先不讲任务步骤，打开 docs/specs/fixtures/c02-key-order.*，按已批准规则判断比较结果。",
      "html": "<div class=\"ch5-2col\" style=\"display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,.7fr);gap:20px;align-items:stretch\"><div class=\"ch5-2col\" style=\"display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:stretch\" data-reveal=\"0\"><div class=\"p-code ch5-code\"><div class=\"p-code-head\"><span>Before</span><span>c02-key-order.before.json</span></div><pre><span style=\"display:block\">{</span><span style=\"display:block\">  &quot;name&quot;: &quot;Lin&quot;,</span><span style=\"display:block\">  &quot;age&quot;: 20,</span><span style=\"display:block\">  &quot;tags&quot;: [&quot;a&quot;, &quot;b&quot;]</span><span style=\"display:block\">}</span></pre></div><div class=\"p-code ch5-code\"><div class=\"p-code-head\"><span>After</span><span>c02-key-order.after.json</span></div><pre><span style=\"display:block\">{</span><span style=\"display:block\">  &quot;tags&quot;: [&quot;a&quot;, &quot;b&quot;],</span><span style=\"display:block\">  &quot;age&quot;: 20,</span><span style=\"display:block\">  &quot;name&quot;: &quot;Lin&quot;</span><span style=\"display:block\">}</span></pre></div></div><div class=\"p-box\" data-role=\"us\" data-reveal=\"2\" style=\"display:flex;flex-direction:column;justify-content:center;padding:16px 20px\"><span class=\"p-tag\" data-role=\"us\">请先判断</span><h3 style=\"font-size:25px;margin:4px 0 8px\">按已批准的 Spec，差异数是几？</h3><p style=\"font-size:19px;color:var(--p-muted)\">提示：回想 4.3 对字段顺序的决定</p></div></div><div class=\"p-bar is-light\" data-reveal=\"1\">两份 JSON 的字段集合与值完全一致，只是 <code>name</code>、<code>age</code>、<code>tags</code> 的<b>键顺序</b>调换了</div><div class=\"p-bar\" data-reveal=\"3\">差异数为 <b>0</b>，全部节点为 <code>unchanged</code>，不产生任何增删改（<code>REQ-001</code> · <code>AC-02</code>）</div><p class=\"source-note\">实际素材：docs/specs/fixtures/c02-key-order.before.json / after.json</p>",
      "steps": [
        "固定输入 Before 与 After",
        "只是键顺序不同",
        "先自己判断",
        "差异数为 0"
      ],
      "script": [
        "【操作提示｜停留课件 p02 第 1 步，指向左侧 Before 与 After 两份 JSON；不切窗口】\n\n这里左边是 Before，右边是 After，它们都是已经写进仓库 fixtures 目录下的固定测试数据。",
        "【操作提示｜推进第 2 步，指向底部键顺序说明条；不切窗口】\n\n对比两边的内容：name、age 和 tags 三个字段的值都一模一样，唯一的变化是它们的键顺序调换了。",
        "【操作提示｜推进第 3 步，指向右侧判断框，停顿两秒；不切窗口】\n\n先按上一章批准的规则判断一下：这两份 JSON 比较下来，差异数应该是多少？",
        "【操作提示｜推进第 4 步，指向“0 处差异”结论；讲完进入 p03】\n\n答案是 0 处差异。SPEC 的 REQ-001 已经明确忽略对象键顺序，AC-01、02 也把零差异和全部节点 unchanged 写成了固定期望。不过，忽略键顺序和把左右两份输入对调完全是两码事，这层边界要先分清。"
      ],
      "teaching": [],
      "source": "index.html#p02",
      "seconds": 120
    },
    {
      "id": "p03",
      "segment": "可核对的输入",
      "label": "检查键顺序，还是对调两侧",
      "title": "检查键顺序，还是对调两侧？",
      "lead": "分清对象内部键换序与对调 Before / After 的区别，并看清为什么不能复用现有解析器的节点 id。",
      "html": "<div class=\"ch5-2col\" style=\"display:grid;grid-template-columns:1fr 1fr;gap:20px\" data-reveal=\"0\"><div class=\"p-box\" data-role=\"ctx\" style=\"padding:14px 18px\"><div class=\"p-head\"><h3>对象内部键换序</h3><span class=\"p-tag\" data-role=\"ctx\">结果不变</span></div><p style=\"font-family:var(--p-mono);font-size:18px\">{\"a\":1,\"b\":2} ↔ {\"b\":2,\"a\":1}</p><p style=\"margin-top:6px\">两侧同路径取值相同，差异数恒为 <b>0</b></p></div><div class=\"p-box\" data-role=\"gate\" style=\"padding:14px 18px\"><div class=\"p-head\"><h3>对调 Before 与 After</h3><span class=\"p-tag\" data-role=\"gate\">方向反转</span></div><p style=\"font-family:var(--p-mono);font-size:18px\">{\"x\":1} → {} 为 removed；反过来是 added</p><p style=\"margin-top:6px\">不能笼统写成「输入顺序不影响结果」</p></div></div><div class=\"p-pair\" style=\"margin-top:4px\"><div class=\"p-box is-soft\" data-role=\"gate\" data-reveal=\"1\" style=\"padding:12px 16px\"><span class=\"p-tag\" data-role=\"gate\">现有 parser.ts 的风险</span><p style=\"font-size:19.5px\">用自增序号发放节点 <code>id</code>（<code>nodeId++</code>），两次解析同路径也会拿到不同编号</p></div><div class=\"p-join\" data-reveal=\"2\"><span>改用</span><i class=\"p-arrow\"></i></div><div class=\"p-box\" data-role=\"tool\" data-reveal=\"2\" style=\"padding:12px 16px\"><span class=\"p-tag\" data-role=\"tool\">差异模型做法</span><p style=\"font-size:19.5px\">绕开节点 <code>id</code>，统一按 <code>/user/name</code> 这样的 <b>JSON 路径</b>对齐两侧</p></div></div>",
      "steps": [
        "键换序 vs 对调两侧",
        "parser.ts 自增 id 风险",
        "按 JSON 路径对齐"
      ],
      "script": [
        "【操作提示｜停留课件 p03 第 1 步，对照上方左右两张卡片；不切窗口】\n\n同一种顺序变化不能混为一谈。对象内部键换序时，两侧键值集合完全一致，差异数是 0；但如果把 Before 和 After 两侧对调，原本删掉的 x 就会反过来变成新增的 x，结果方向截然相反。",
        "【操作提示｜推进第 2 步，指向下方左侧 parser.ts 风险框；不切窗口】\n\n落到 JSON Crack 源码里还有一个风险：现有的 parser.ts 用自增序号 nodeId++ 发放节点 id，两次解析同一路径也会拿到不同编号。如果直接拿这套节点 id 去比对，键一换序就会产生大量假差异。",
        "【操作提示｜推进第 3 步，指向下方右侧路径对齐结论；讲完进入 p04】\n\n所以差异模型必须绕开节点 id，改按 /user/name 这样的 JSON 路径对齐两侧。看清了键换序，我们再看第一个任务一共要覆盖哪些情况。"
      ],
      "teaching": [],
      "source": "index.html#p03",
      "seconds": 90
    },
    {
      "id": "p04",
      "segment": "可核对的输入",
      "label": "除了键换序，模型还要覆盖哪些情况",
      "title": "除了键换序，模型还要覆盖哪些情况？",
      "lead": "键换序只验证了一条规则；当前基线上 TASK-01 要用 13 组固定素材核对七类比较规则。",
      "html": "<div class=\"ch5-fx-grid\" data-reveal=\"0\"><div class=\"ch5-fx-card\" data-role=\"ctx\"><code>c01-identical</code><span>完全一致 → 0 处差异</span></div><div class=\"ch5-fx-card\" data-role=\"ctx\"><code>c02-key-order</code><span>对象键换序 → 0 处差异</span></div><div class=\"ch5-fx-card\" data-role=\"us\"><code>c03 · c04 嵌套与混合</code><span>nested / crud 增删改 → 3 处</span></div><div class=\"ch5-fx-card\" data-role=\"us\"><code>c09-array-index</code><span>[10,20] → [5,10,20] → 3 处</span></div></div><div class=\"ch5-fx-grid\" style=\"grid-template-columns:repeat(3,minmax(0,1fr))\" data-reveal=\"1\"><div class=\"ch5-fx-card\" data-role=\"tool\"><code>c10-type-change</code><span>1 → \"1\" 记 changed → 1 处</span></div><div class=\"ch5-fx-card\" data-role=\"tool\"><code>c05~c08 子树整增删</code><span>对象 / 数组子树仅根计 → 1 处</span></div><div class=\"ch5-fx-card\" data-role=\"ok\"><code>c11~c13 null 等价</code><span>null 视同路径不存在（REQ-003）</span></div></div><div class=\"p-bar\" data-reveal=\"2\">TASK-01 共 <b>13 组素材（c01–c13）</b>，只核对纯函数与无 React 入口；合并图、双输入、超限留后续任务</div><p class=\"source-note\">对应 AC-02、AC-04～AC-13（含 AC-01、AC-03 模型侧），预期直接取自 fixtures/index.json</p>",
      "steps": [
        "四类基础与数组比较规则",
        "三类类型、子树与 null 规则",
        "13 组素材核对边界"
      ],
      "script": [
        "【操作提示｜停留课件 p04 第 1 步，扫过上方四张基础与数组素材卡；不切窗口】\n\n除了 c01 完全相同和 c02 键换序，TASK-01 还要用 c03、c04 覆盖嵌套 和 增删改混合 及 变化祖先标记，并用 c09 覆盖数组按索引逐项对齐——中间插入元素后，后面的下标按错位记为 changed，不做元素移动配对。",
        "【操作提示｜推进第 2 步，指向第二排三张类型、子树与 null 素材卡；不切窗口】\n\n再往下还有三类边界规则：数字 1 变成字符串 \"1\" 用 c10 验证，统一记为 changed；整棵对象或数组子树新增、删除用 c05 到 c08 验证，子节点各自带状态，但差异数只在子树根部计 1 处；字段值为 null 的情况用 c11 到 c13 验证，按 REQ-003 视同该路径不存在。",
        "【操作提示｜推进第 3 步，指向底部 13 组素材边界条；讲完进入 p05】\n\n这 13 组素材 c01 到 c13 共同构成了纯函数差异模型的验收测试，预期全部写在 fixtures/index.json 里。大家各自实现的时候，可能编号不太一样，主要的测试覆盖面能够一致即可；至于合并图节点、双输入界面和超限提示，都属于后续任务，不在 TASK-01 的范围内。范围清楚了，该怎么把这一个任务稳稳交给 Agent？"
      ],
      "teaching": [],
      "source": "index.html#p04",
      "seconds": 90
    },
    {
      "id": "p05",
      "segment": "本章怎么干活",
      "label": "怎样让 Agent 只完成这一个任务",
      "title": "怎样让 Agent 只完成这一个任务？",
      "lead": "先在全章架构图里锁死修改边界，再明确零依赖校验入口与委托请求要素。",
      "html": "<div class=\"ch5-arch\" data-reveal=\"0\"><div class=\"ch5-arch-chain\"><div class=\"ch5-arch-node is-active\" data-role=\"us\"><div><div class=\"ch5-arch-top\"><span><code>src/diff/ · 无 React</code></span><span class=\"ch5-arch-badge\">本节实现</span></div><h3>5.1 差异模型</h3></div><p>路径比较、null 视同缺失与 check-diff</p></div><div class=\"ch5-arch-node is-todo\" data-role=\"ctx\"><div><div class=\"ch5-arch-top\"><span><code>DiffGraph + NodeData</code></span><span class=\"ch5-arch-badge\">后续任务</span></div><h3>5.2 合并图映射</h3></div><p>保留 removed、可见集与上限</p></div><div class=\"ch5-arch-node is-todo\" data-role=\"ctx\"><div><div class=\"ch5-arch-top\"><span><code>pages/diff + useDiff</code></span><span class=\"ch5-arch-badge\">后续任务</span></div><h3>5.3 双输入与错误</h3></div><p>独立路由、内存态与报错保留</p></div><div class=\"ch5-arch-node is-todo\" data-role=\"ctx\"><div><div class=\"ch5-arch-top\"><span><code>符号定稿 · AC-01~23</code></span><span class=\"ch5-arch-badge\">后续任务</span></div><h3>5.4 摘要 · 筛选 · 验收</h3></div><p>补齐摘要与筛选，走完三端 lint/build</p></div></div><div class=\"ch5-arch-guard\"><b>隔离保护（全程不动）：</b><span><code>parser.ts</code></span> · <span><code>JSONCrackComponent</code></span> · <span><code>pages/editor</code></span> · <span><code>features/editor</code></span> · <span><code>useFile / useJson</code></span></div></div><div class=\"ch5-2col\" style=\"display:grid;grid-template-columns:1fr 1.15fr;gap:14px;align-items:stretch\"><div class=\"p-box\" data-role=\"ctx\" data-reveal=\"1\" style=\"padding:10px 16px\"><div class=\"p-head\"><h3 style=\"font-size:21px\">无 React 入口 + 零依赖脚本</h3><span class=\"p-tag\" data-role=\"ctx\">怎么验</span></div><p style=\"font-size:18px;line-height:1.4\">Node 下跑 <code>scripts/check-diff.ts</code> 对照 <code>index.json</code> 断言 <b>13 组素材</b>，再跑共享包 <code>lint / build</code></p></div><div class=\"p-box\" data-role=\"agent\" data-reveal=\"2\" style=\"padding:10px 16px\"><div class=\"p-head\"><h3 style=\"font-size:21px\">请求要素与未决收敛</h3><span class=\"p-tag\" data-role=\"agent\">怎么派</span></div><p style=\"font-size:18px;line-height:1.4\">带齐 <code>TASK-01</code>、禁止改动表与 <code>c01</code>–<code>c13</code>；<code>null</code> 按 <code>REQ-003</code> 视同缺失，<code>REQ-032</code>（<code>1</code> vs <code>1.0</code>）留单一比较点</p></div></div><div class=\"ch5-foot-dock\" data-reveal=\"2\"><div class=\"p-bar is-light\" style=\"font-size:18px;padding:7px 14px\">任务级工作方式 5.1 只立一次：定范围 → 派任务 → 零依赖核对 → 查 diff，5.2–5.4 直接沿用</div><details class=\"p-pop\"><summary>查看请求要素参考</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>TASK-01 Prompt 书写要素（完整短 Prompt 示例见 p06）</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div class=\"ch5-el-grid\"><div class=\"ch5-el-card\" data-role=\"ctx\"><div class=\"ch5-el-top\"><h4>① 规格入口与任务边界</h4><span class=\"p-chip\" data-role=\"ctx\">指准入口</span></div><p><b>写什么：</b>指到 <code>docs/specs/TASKS.md</code>（禁区、TASK-01、Draft、非目标），按输入表自查 <code>SPEC</code> / <code>ACCEPTANCE</code> / <code>PLAN</code> / <code>index.json</code></p><p><b>为什么：</b>规则与 13 组素材已入库，指入口比贴入 32 条规则省上下文，也避免与文档打架</p></div><div class=\"ch5-el-card\" data-role=\"us\"><div class=\"ch5-el-top\"><h4>② 单点任务与改动禁区</h4><span class=\"p-chip\" data-role=\"us\">锁死范围</span></div><p><b>写什么：</b>只做纯逻辑差异模型（<code>src/diff/**</code>、导出入口与脚本），禁改 <code>parser.ts</code>、<code>JSONCrackComponent</code>、<code>components/**</code>、<code>apps/**</code>，不加测试框架</p><p><b>为什么：</b>写清允许面和禁区，防止顺手改现有解析器、破坏主入口或装入新依赖污染基线</p></div><div class=\"ch5-el-card\" data-role=\"agent\"><div class=\"ch5-el-top\"><h4>③ 已定规则与 Draft 留白</h4><span class=\"p-chip\" data-role=\"agent\">区分未决</span></div><p><b>写什么：</b><code>null</code> 按 <code>REQ-003</code> 视同缺失；仍属 Draft 的 <code>REQ-032</code>（<code>1</code> 与 <code>1.0</code>）只留单一可替换比较点，不写死断言</p><p><b>为什么：</b>防止 Agent 替需求负责人拍板固化未决条款，也方便后续规则定稿时单点替换</p></div><div class=\"ch5-el-card\" data-role=\"gate\"><div class=\"ch5-el-top\"><h4>④ 源码级工程防坑约束</h4><span class=\"p-chip\" data-role=\"gate\">补齐硬约束</span></div><p><b>写什么：</b>多入口 <code>fileName</code> 互不覆盖且原 <code>\".\"</code> 入口不变；<code>check-diff.ts</code> 直导产物、仅用原生语法（不用 <code>enum</code>），断言直取 <code>index.json</code> 与 AC</p><p><b>为什么：</b>规格书侧重产品行为，提前写清构建、语法与防自证循环细节可避免首轮返工</p></div><div class=\"ch5-el-card is-wide\" data-role=\"ok\"><div class=\"ch5-el-top\"><h4>⑤ 验收命令与回报证据</h4><span class=\"p-chip\" data-role=\"ok\">定死收口</span></div><p><b>写什么：</b>定死命令顺序（共享包 <code>lint</code> → <code>build</code> → <code>node packages/jsoncrack-react/scripts/check-diff.ts</code> 覆 <code>c01</code>–<code>c13</code>），回报 <code>git diff --stat</code>、<code>git status --short --untracked-files=all</code> 与实测输出</p><p><b>为什么：</b>让「已完成」落到可核对的改动清单与终端证据上，直接衔接 <code>p07</code> 核对，而不只看口头总结</p></div></div><p class=\"ch5-el-foot\">以上五项是组织 TASK-01 请求的书写要素，按自己仓库的文档章节号调整即可；本次演练发出的完整短 Prompt 原文见下一页 <code>p06</code></p></div></details></div>",
      "steps": [
        "锁死架构与六文件禁区",
        "无 React 子入口与零依赖脚本",
        "委托要素与 REQ-032 边界"
      ],
      "script": [
        "【操作提示｜停留课件 p05 第 1 步，指向全章架构图里的 5.1 高亮模块与底部六文件隔离带；不切窗口】\n\n我们先搞清楚这次改动在 repo 当中的位置：我们在共享包新增 src/diff/ 并增加一个不引入 React 的子入口，下面列出的这些文件 parser.ts、JSONCrackComponent.tsx、editor.tsx 和单输入状态一行都不碰。",
        "【操作提示｜推进第 2 步，指向左下角零依赖验证卡片；不切窗口】\n\n我们在 Brief.md 源码调查已经查实：原仓库没有内置测试框架，直接导入共享包 原先入口 又会在 Node 下因为依赖浏览器环境而报错。所以这一步要把纯逻辑导出入口拆出来，配合零依赖的 scripts/check-diff.ts 直接读取 index.json",
        "【操作提示｜推进第 3 步，指向右下角委托要素与请求参考弹窗；讲完进入 p06】\n\n这里需要强调一下我们的 prompt 要讲清楚的点，主要是五个方面：1. 已定下的规格文档阅读入口与当前 TASK-01 的任务边界；2. 明确当前只做 TASK-01 的单点任务，与本次改动的禁区；3. 已定的规则要明确，未定的规则要留白；4. 代码书写规范；5. 验收命令与最终反馈当中需要汇报的证据。"
      ],
      "teaching": [
        {
          "title": "工作方式只立一次",
          "text": "5.1 用这一页把“定范围 → 委托 → 零依赖预期核对 → 查 diff”立住，5.2–5.4 直接沿用，不再重复讲流程定义。"
        }
      ],
      "source": "index.html#p05",
      "seconds": 90
    },
    {
      "id": "p06",
      "segment": "本章怎么干活",
      "label": "当前副本对得上起点吗？请求该怎么发出",
      "title": "当前副本对得上起点吗？请求该怎么发出？",
      "lead": "先核对规格基线与干净工作区，再用短指令把 Codex 指向 TASKS.md 及关联规格，发完盯紧三个动工信号。",
      "html": "<div class=\"ch5-handoff\"><div class=\"ch5-handoff-card\" data-reveal=\"0\"><div><h3>切到实操 · TASK-01</h3><p>在干净的规格基线上启动纯逻辑差异模型</p></div><div><span class=\"p-env\">course/ch04-baseline</span><span class=\"p-env\">git status --short → 空</span><span class=\"p-env\">新开 Codex 会话</span></div><div class=\"ch5-handoff-note\">确认 <code>docs/specs/</code> 与 <code>fixtures/</code> 就位，顺手清理残留 <code>dist/</code> 再开工</div></div><div style=\"display:flex;flex-direction:column;gap:7px;min-width:0\"><div class=\"p-box\" data-role=\"agent\" data-reveal=\"1\" style=\"padding:8px 14px\"><div class=\"p-head\" style=\"margin-bottom:3px\"><h3 style=\"font-size:20px\">短指令结构（不复述规格正文）</h3><span class=\"p-tag\" data-role=\"agent\" style=\"font-size:16px;padding:4px 9px\">指向规格</span></div><p style=\"font-size:17px;line-height:1.34\"><b>指入口：</b>读 <code>TASKS.md</code> §0/§1/§5/§6，按输入表自查 <code>SPEC</code> / <code>ACCEPTANCE</code> / <code>PLAN</code> / <code>fixtures</code></p><p style=\"font-size:17px;line-height:1.34;margin-top:2px\"><b>补约束：</b>多入口 <code>fileName</code> 互不覆盖；<code>check-diff.ts</code> 直导 <code>dist/diff.js</code> 且只用原生语法</p><p style=\"font-size:17px;line-height:1.34;margin-top:2px\"><b>定命令：</b>顺序跑 <code>lint</code> → <code>build</code> → <code>check-diff.ts</code>，附 <code>git diff --stat</code> 与 <code>git status</code></p></div><ol class=\"p-watch ch5-watch\" data-reveal=\"2\"><li><div>先读齐规格再动工<small>依次读完 TASKS / SPEC / ACCEPTANCE / PLAN / index.json，不凭猜测写代码</small></div></li><li><div>只触碰允许修改清单<small>改动集中在 src/diff/**、入口配置与脚本，不碰禁区也不加测试框架</small></div></li><li><div>独立期望与 Draft 留白<small>断言取自 index.json 与 AC；REQ-032 留单一比较点不拍板</small></div></li></ol></div></div><div class=\"ch5-foot-dock\" data-reveal=\"1\"><div class=\"p-bar is-light\">短指令靠仓库里的规格兜底，不必把 32 条规则重新贴进对话</div><details class=\"p-pop\"><summary>查看完整 Prompt 原文</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>本次演练发送的 TASK-01 完整 Prompt（供参考）</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><p style=\"margin:0 0 8px\">按自己仓库里的任务章节与规则编号改写，以下为本次演练发出的完整短 Prompt</p><div class=\"p-code\"><div class=\"p-code-head\"><span>本次演练实际发出的 TASK-01 短 Prompt</span><span>按自己的 TASKS.md 章节号调整</span></div><pre style=\"white-space:pre-wrap;font-size:15.5px;line-height:1.55\">请阅读 docs/specs/TASKS.md 的 §0（全程禁止改动）、§1（TASK-01）、§5（Draft 边界）和 §6（非目标），并按 §1「输入」表自行查阅关联的 SPEC.md、ACCEPTANCE.md、PLAN.md、fixtures/README.md 与 index.json。\n\n请**只完成 TASK-01（差异模型纯逻辑）**，严格遵守允许改动范围、禁止改动清单与完成标准，不引入任何新依赖或测试框架。\n\n额外补充两点源码约束：\n1. 修改 packages/jsoncrack-react/vite.config.ts 与 package.json（exports）增开无 React 子入口时，注意多入口 fileName 不要互相覆盖，且原 &quot;.&quot; 主入口行为不变；check-diff.ts 须直接导入构建后的无 React 子入口产物以实证 PLAN 风险 R-1。\n2. scripts/check-diff.ts 仅使用 Node 原生可运行语法（不要用 enum 等非可擦除语法），断言预期直接取自 docs/specs/fixtures/index.json 与 ACCEPTANCE.md，不要调用待测比较逻辑生成期望。\n\n完成后按顺序跑通：pnpm --filter jsoncrack-react lint、pnpm --filter jsoncrack-react build、node packages/jsoncrack-react/scripts/check-diff.ts，并附上 git diff --stat、git status --short --untracked-files=all 和命令实测输出。</pre></div></div></details></div>",
      "steps": [
        "核对起点与新开会话",
        "用短指令指向规格发任务",
        "盯紧三个动工信号"
      ],
      "script": [
        "【操作提示｜停留课件 p06 第 1 步，指向左侧起点卡；切到终端核对基线与干净工作区后切回课件】\n\n在 prompt 当中明确规则、范围和禁区都对齐之后，我们切到实操。第一步先看左侧起点卡：进入 repo，确认 repo 停在第 4 章提交的 baseline，git status --short 为空，并顺手清掉被 git 忽略的 dist 构建残留。接着新开一个干净的 Codex 会话，避免上一章起草规格时积累的长上下文干扰后面的编码实现。",
        "【操作提示｜推进第 2 步，指向右侧上方短指令结构卡；点开底部「查看完整 Prompt 原文」展示要点，再切到 Codex 发送指令】\n\n准备工作完成之后，来看我这次发给 Codex 的指令。点开底部的弹窗可以看到，整段请求只有短短四段，并没有把 32 条规则重新贴进对话。指令只做三件事：第一，指入口，请 Codex 读 TASKS.md 第 0、1、5、6 节，并按照文档的映射关系 自己查询 关联的 Spec、Acceptance、Plan 与 验收案例 index.json；第二，补两条从 源码调查 当中拿到的约束——多入口的 fileName 不能互相覆盖，check-diff.ts 必须直接导入构建后的 无 React 子入口产物 且， 只用 Node 原生可运行语法；第三，定死验收顺序与回报内容。我们把这条指令直接发给 Codex。\n\n【切换｜Codex】\n\n【操作提示｜直接发送本页弹窗中的 TASK-01 短 Prompt，不逐字照念】\n\n【切换｜回课件 p06】\n\n大家可以看得到，这里的执行命令并不长；短指令之所以稳得住，不是靠 AI 猜，而是因为规则、案例和禁区清单都已经锁在仓库里的规格文件当中。",
        "【操作提示｜推进第 3 步，指向右侧下方三条观察信号；切到 Codex 扫一眼读规格轨迹再切回课件，进入 p07】\n\n需要提醒一下，指令发出去后，等待期间主要盯紧右下方这三条信号：第一，它是不是先依次通读完 TASKS、SPEC、ACCEPTANCE、PLAN 和 index.json，而不是上来就凭印象写代码；第二，改动范围是否只落在 src/diff/、包导出配置和校验脚本上，既没有碰文件禁区，也没有顺手安装测试框架；第三，测试素材的断言预期 是 否直接取自 index.json 与 ACCEPTANCE，并且对我们尚未拍板决策的 REQ-032 留出单一比较点，不替需求负责人预设答案。"
      ],
      "repro": {
        "label": "跟做：核对起点并发出 TASK-01",
        "steps": [
          {
            "text": "进入教学副本根目录，核对当前处在规格基线且工作区干净，顺手清掉残留编译产物，按需要决定是否先切出功能分支。",
            "code": "git status --short --untracked-files=all && pnpm --filter jsoncrack-react clean"
          },
          {
            "text": "新开一个 Codex 会话，参照本页「查看完整 Prompt 原文」按自己文档的章节编号组织并发送 TASK-01 请求。",
            "code": ""
          },
          {
            "text": "观察 Agent 是否先通读 TASKS / SPEC / ACCEPTANCE / PLAN / index.json，确认没有改动禁区或引入测试框架。",
            "code": ""
          }
        ],
        "note": "章节号与编号按自己的 docs/specs/TASKS.md 调整，不必逐字照搬。"
      },
      "teaching": [],
      "source": "index.html#p06",
      "seconds": 90
    },
    {
      "id": "p07",
      "segment": "完成边界",
      "label": "怎样判断这一次做到了完成边界",
      "title": "怎样判断这一次做到了完成边界？",
      "lead": "不拿 Agent 的完成说明当验收：先查改动边界与禁区，再看三命令实测闭环，并用反向验证确认断言非空转。",
      "html": "<div class=\"ch5-2col\" style=\"display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.06fr);gap:16px;align-items:stretch\"><div style=\"display:flex;flex-direction:column;gap:10px;min-width:0\"><div class=\"p-code ch5-code\" data-reveal=\"0\" style=\"font-size:15.5px;line-height:1.42\"><div class=\"p-code-head\"><span>① 改动边界（本次演练实测）</span><span>4 改 · 7 新 · 0 禁区</span></div><pre><span style=\"display:block\">M  package.json (+4) · vite.config.ts (+21/-3)</span><span style=\"display:block\">M  src/index.ts (+3) · src/types.ts (+3)</span><span style=\"display:block\">?? src/diff/*.ts（6 文件，含 values.ts 数值比较点 isSameNumber）</span><span style=\"display:block\">?? scripts/check-diff.ts（零依赖，直导 dist/diff.js）</span><span class=\"add\">禁区核对：parser.ts / JSONCrackComponent / apps/** 零改动</span></pre></div><div class=\"p-box\" data-role=\"tool\" data-reveal=\"2\" style=\"padding:10px 14px\"><div class=\"p-head\" style=\"margin-bottom:4px\"><h3 style=\"font-size:20px\">③ 反向验证：故意改坏规则重跑</h3><span class=\"p-tag\" data-role=\"tool\">防空转</span></div><p style=\"font-size:17.5px;line-height:1.42\">故意改坏 <code>count.ts</code> 子树计数与 <code>compare.ts</code> 派生标记 → 分别立刻报错 <b>4 条 / 18 条</b>，实证脚本真能拦错</p></div></div><div class=\"p-term ch5-term\" data-reveal=\"1\"><span class=\"dim\"># ② 三段命令实测闭环（本次演练）</span><span class=\"cmd\">$ pnpm --filter jsoncrack-react lint</span><span class=\"warn\">首跑捕获 5 处 Prettier 格式错 → 格式化重跑 exit=0</span><span class=\"cmd\">$ pnpm --filter jsoncrack-react build</span><span class=\"ok\">dist/diff.js 5.03 kB（零 React import）· index.css 3.35 kB</span><span class=\"cmd\">$ node packages/jsoncrack-react/scripts/check-diff.ts</span><span class=\"ok\">✓ 13 个素材（c01–c13）逐条核对通过 (exit=0)</span></div></div><div class=\"ch5-foot-dock\" data-reveal=\"3\"><div class=\"p-bar is-light\">只看「已完成」不算数：<b>改动边界</b>、<b>无 React 产物</b>、<b>13 组独立断言</b>与<b>反测拦错</b>四项同过才收口</div><details class=\"p-pop\"><summary>查看演练实测输出</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>本次演练实测输出记录（已脱敏）</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><p style=\"margin:0 0 8px\">每次实现的文件拆分和断言总数可以不同，核对的是改动边界、无 React 入口与 13 组独立期望</p><div class=\"p-code\"><div class=\"p-code-head\"><span>git diff --stat · git status · 三命令与反测记录（本次演练）</span><span>已去除本机路径前缀</span></div><pre style=\"white-space:pre-wrap;font-size:14.5px;line-height:1.5\">===== git diff --stat =====\n packages/jsoncrack-react/package.json   |  4 ++++\n packages/jsoncrack-react/src/index.ts   |  3 +++\n packages/jsoncrack-react/src/types.ts   |  3 +++\n packages/jsoncrack-react/vite.config.ts | 24 +++++++++++++++++++++---\n 4 files changed, 31 insertions(+), 3 deletions(-)\n\n===== git status --short --untracked-files=all =====\n M packages/jsoncrack-react/package.json\n M packages/jsoncrack-react/src/index.ts\n M packages/jsoncrack-react/src/types.ts\n M packages/jsoncrack-react/vite.config.ts\n?? packages/jsoncrack-react/scripts/check-diff.ts\n?? packages/jsoncrack-react/src/diff/compare.ts\n?? packages/jsoncrack-react/src/diff/count.ts\n?? packages/jsoncrack-react/src/diff/index.ts\n?? packages/jsoncrack-react/src/diff/paths.ts\n?? packages/jsoncrack-react/src/diff/types.ts\n?? packages/jsoncrack-react/src/diff/values.ts\n\n===== 1) pnpm --filter jsoncrack-react lint =====\n# 首跑捕获 compare.ts、paths.ts、index.ts、types.ts 共 5 处 Prettier 格式错 → 格式化修复后重跑：\n&gt; tsc -p tsconfig.build.json --noEmit &amp;&amp; eslint src &amp;&amp; prettier --check src\nAll matched files use Prettier code style!\nEXIT_CODE=0\n\n===== 2) pnpm --filter jsoncrack-react build =====\n# 多入口首建曾将 CSS 改名为 jsoncrack-react.css，配置 cssFileName: &quot;index&quot; 后保住 dist/index.css：\nvite v6.4.1 building for production...\n✓ 21 modules transformed.\ndist/index.css   3.35 kB │ gzip: 1.20 kB\ndist/diff.js     5.03 kB │ gzip: 1.51 kB\ndist/index.js   22.31 kB │ gzip: 7.11 kB\n✓ built in 108ms\nEXIT_CODE=0\n\n===== 3) node packages/jsoncrack-react/scripts/check-diff.ts =====\n# 注：首跑曾真实拦下漏写标量比较分支导致的 60 条断言失败，修复后重跑全绿：\n差异模型校验通过：13 个素材（AC-01~AC-13 的模型侧预期）\n  ✓ c01-identical（AC-01）直接差异数 = 0\n  ✓ c02-key-order（AC-02）直接差异数 = 0\n  ✓ c03-nested（AC-03）直接差异数 = 3\n  ✓ c04-crud（AC-04）直接差异数 = 3\n  ✓ c05-object-added（AC-05）直接差异数 = 1\n  ✓ c06-object-removed（AC-06）直接差异数 = 1\n  ✓ c07-array-added（AC-07）直接差异数 = 1\n  ✓ c08-array-removed（AC-08）直接差异数 = 1\n  ✓ c09-array-index（AC-09）直接差异数 = 3\n  ✓ c10-type-change（AC-10）直接差异数 = 1\n  ✓ c11-null-to-value（AC-11）直接差异数 = 1\n  ✓ c12-null-both（AC-12）直接差异数 = 0\n  ✓ c13-value-to-null（AC-13）直接差异数 = 1\nEXIT_CODE=0\n\n===== 4) 反向验证（故意破坏实现规则重跑校验） =====\n# ① 破坏 src/diff/count.ts 整棵增删不重复计数 → 捕获 4 条失败：\n  - c05-object-added（AC-05） 直接差异数应为 1，实际 5\n  - c06-object-removed（AC-06） 直接差异数应为 1，实际 5\n  - c07-array-added（AC-07） 直接差异数应为 1，实际 4\n  - c08-array-removed（AC-08） 直接差异数应为 1，实际 4\n# ② 破坏 src/diff/compare.ts 的 hasDiffDescendant → 捕获 18 条失败（含 c03-nested / 与 /user）\n# 还原两处改动并重跑后恢复 EXIT_CODE=0</pre></div></div></details></div>",
      "steps": [
        "先查改动边界与禁区",
        "再看三段命令实测闭环",
        "用反向验证确认断言非空转",
        "按四项硬证据收口"
      ],
      "script": [
        "【操作提示｜停留课件 p07 第 1 步，指向左上角改动边界卡；切到终端或编辑器对照 git diff --stat 与 git status 后切回课件】\n\nCodex 汇报完成之后，先别急着信它的总结，直接拿仓库改动和实测输出做四项核对。先看左上角这一组本次演练实测的改动边界：原有文件只改了 4 个，加起来一共 31 行新增、3 行删除，分别是 package.json 导出、vite.config.ts 多入口以及 index.ts 和 types.ts 的导出；新增的 7 个文件拆在 src/diff/ 的 6 个模块和零依赖脚本 scripts/check-diff.ts 里，其中 values.ts 专门留出了 isSameNumber 单一判定点来承接 REQ-032。再看下面这行绿底检查：parser.ts、JSONCrackComponent 和 apps/ 目录一行都没碰，也没有新增任何测试框架依赖。",
        "【操作提示｜推进第 2 步，指向右侧深色终端卡；按 lint、build、check-diff.ts 顺序对照三条实测输出】\n\n然后我们再手动复现一下测试命令。第一条运行 lint，这次演练首跑就在 compare.ts、paths.ts 等文件上抓出了 5 处 Prettier 格式报错，格式化修复后重跑才返回 exit=0；第二条运行 build，构建出 5.03 kB 的独立产物 dist/diff.js，并保住了 3.35 kB 的原主入口样式 dist/index.css，脚本递归扫描确认零 React 依赖；第三条运行 check-diff.ts，直接导入 dist/diff.js 逐条跑完 c01 到 c13 共 13 组固定素材全部通过。顺带一提，这次脚本首跑还真的靠这组独立期望抓出过一处标量比较遗漏，修完才全绿。",
        "【操作提示｜推进第 3 步，指向左下角反向验证卡；不切窗口】\n\n到这里还差一步很多人容易漏掉的动作：就是反向验证。脚本一片绿灯，并不自动证明这些新增修改、测试脚本 真的在起作用。这次演练特意做了两次反向验证：分别临时注释 count.ts:40 的子树不重复计数和 compare.ts:230 的派生标记再重跑，脚本立刻各拦下 4 条和 18 条失败，还原后恢复全绿，实证这组判断逻辑不是永远放行的空壳。",
        "【操作提示｜推进第 4 步，指向底部结论条与演练输出弹窗；讲完进入 p08】\n\nok 叽里呱啦一堆，实际上就是三件事：改动边界干净、固定素材对照测试全过，再加上反向验证，基本上可以认为 task 01 ok 了，本质上这就是一个正常的 feature 开发流程。ok 验收这一块，这看起来很麻烦验收过程，能不能简化成只抽查其中的两条 case 来认定任务成功？我们看下一页。"
      ],
      "repro": {
        "label": "跟做：查边界并跑完三段验收",
        "steps": [
          {
            "text": "先核对改动边界与未跟踪文件清单，确认没有碰到 parser.ts、JSONCrackComponent、components/** 与 apps/**。",
            "code": "git diff --stat && git status --short --untracked-files=all"
          },
          {
            "text": "按顺序运行 lint、build 与校验脚本，确认构建出独立的无 React 入口，且 13 组素材断言全部通过。",
            "code": "pnpm --filter jsoncrack-react lint && pnpm --filter jsoncrack-react build && node packages/jsoncrack-react/scripts/check-diff.ts"
          },
          {
            "text": "拿自己脚本做一次反向验证：临时改坏一条规则或一条 AC 期望重跑脚本，确认能立刻报错拦截后还原。",
            "code": ""
          }
        ],
        "note": "你的文件拆分与断言条数不必和演练完全一致，重点是边界干净、无 React 入口可导、13 组素材对照独立期望通过。"
      },
      "teaching": [],
      "source": "index.html#p07",
      "seconds": 120
    },
    {
      "id": "p08",
      "segment": "完成边界",
      "label": "只过一两个 case，能算功能完整吗",
      "title": "只过一两个 case，能算功能完整吗？",
      "lead": "每个 case 单独跑通，只像立起一根木桩；把 13 组串成一片，才叫围栏",
      "html": "<div class=\"ch5-2col\" style=\"display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:stretch\"><div class=\"ch5-svg-card\" data-role=\"gate\" data-reveal=\"0\"><div class=\"ch5-svg-head\"><h3>零散木桩 · 围不住</h3><span class=\"p-tag\" data-role=\"gate\">✗ 单点通过</span></div><svg class=\"ch5-svg-stage\" viewBox=\"0 0 560 242\" role=\"img\" aria-label=\"只立起 c01 和 c02 两根木桩没有横梁，中间大缺口让 bug 直接钻过去\"><defs><marker id=\"ch5-p08-l-arr-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><rect x=\"26\" y=\"12\" width=\"124\" height=\"28\" rx=\"14\" fill=\"#E3F2E6\" stroke=\"#15803D\" stroke-width=\"1.8\"/><text x=\"88\" y=\"31\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"13.5\" font-weight=\"700\" fill=\"#11652F\">只立了 2 根桩</text><g filter=\"url(#p-rough)\"><path d=\"M 36 80 L 58 60 L 80 80 L 80 174 L 36 174 Z\" fill=\"#F2EDE1\" stroke=\"#9C8B66\" stroke-width=\"2.2\"/><path d=\"M 96 80 L 118 60 L 140 80 L 140 174 L 96 174 Z\" fill=\"#F2EDE1\" stroke=\"#9C8B66\" stroke-width=\"2.2\"/></g><text x=\"58\" y=\"114\" text-anchor=\"middle\" style=\"font-family:var(--p-mono)\" font-size=\"13.5\" font-weight=\"700\" fill=\"#243042\">c01</text><text x=\"58\" y=\"142\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"15\" font-weight=\"700\" fill=\"#15803D\">✓</text><text x=\"118\" y=\"114\" text-anchor=\"middle\" style=\"font-family:var(--p-mono)\" font-size=\"13.5\" font-weight=\"700\" fill=\"#243042\">c02</text><text x=\"118\" y=\"142\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"15\" font-weight=\"700\" fill=\"#15803D\">✓</text><path d=\"M 176 82 L 202 66 L 228 82 L 228 174 L 176 174 Z\" fill=\"none\" stroke=\"#C8C2B4\" stroke-width=\"1.8\" stroke-dasharray=\"5 4\"/><path d=\"M 246 82 L 272 66 L 298 82 L 298 174 L 246 174 Z\" fill=\"none\" stroke=\"#C8C2B4\" stroke-width=\"1.8\" stroke-dasharray=\"5 4\"/><path d=\"M 316 82 L 342 66 L 368 82 L 368 174 L 316 174 Z\" fill=\"none\" stroke=\"#C8C2B4\" stroke-width=\"1.8\" stroke-dasharray=\"5 4\"/><path d=\"M 386 82 L 412 66 L 438 82 L 438 174 L 386 174 Z\" fill=\"none\" stroke=\"#C8C2B4\" stroke-width=\"1.8\" stroke-dasharray=\"5 4\"/><path d=\"M 456 82 L 482 66 L 508 82 L 508 174 L 456 174 Z\" fill=\"none\" stroke=\"#C8C2B4\" stroke-width=\"1.8\" stroke-dasharray=\"5 4\"/><rect x=\"182\" y=\"8\" width=\"358\" height=\"44\" rx=\"9\" fill=\"#FCE6DD\" stroke=\"#D9481C\" stroke-width=\"2\"/><text x=\"361\" y=\"26\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"14\" font-weight=\"700\" fill=\"#AC3615\">大缺口没围上：bug 直接钻过去</text><text x=\"361\" y=\"44\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"12.5\" fill=\"#8E2C0C\">增删改 · 子树 · 数组 · 类型 · null 全漏掉</text><path class=\"ch5-breach-path\" style=\"--dash:120;--delay:0.12s\" d=\"M 236 54 L 236 160\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-p08-l-arr-red)\"/><path class=\"ch5-breach-path\" style=\"--dash:120;--delay:0.28s\" d=\"M 446 54 L 446 160\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-p08-l-arr-red)\"/><rect x=\"270\" y=\"96\" width=\"142\" height=\"28\" rx=\"7\" fill=\"#FCE6DD\" stroke=\"#D9481C\" stroke-width=\"1.8\"/><text x=\"341\" y=\"115\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"13.5\" font-weight=\"700\" fill=\"#AC3615\">中间缺 11 组 case</text><line x1=\"16\" y1=\"174\" x2=\"544\" y2=\"174\" stroke=\"#9C8B66\" stroke-width=\"2\"/><g filter=\"url(#p-rough)\"><rect x=\"16\" y=\"186\" width=\"528\" height=\"50\" rx=\"10\" fill=\"#FCE6DD\" stroke=\"#D9481C\" stroke-width=\"2.2\"/></g><text x=\"280\" y=\"206\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"14.5\" font-weight=\"700\" fill=\"#AC3615\">单个 case 跑通，只证明这一根桩没倒</text><text x=\"280\" y=\"226\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"13.5\" fill=\"#8E2C0C\">没连成一片，照样围不住整个功能</text></svg></div><div class=\"ch5-svg-card\" data-role=\"ok\" data-reveal=\"1\"><div class=\"ch5-svg-head\"><h3>连成一片 · 才是围栏</h3><span class=\"p-tag\" data-role=\"ok\">✓ 13 组串通</span></div><svg class=\"ch5-svg-stage\" viewBox=\"0 0 560 242\" role=\"img\" aria-label=\"13 组 case 全部立起来并由两道横梁串成一整片围栏，才能证明整个功能完整\"><defs><marker id=\"ch5-p08-r-arr-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><rect x=\"90\" y=\"6\" width=\"380\" height=\"32\" rx=\"16\" fill=\"#FCE6DD\" stroke=\"#D9481C\" stroke-width=\"1.8\"/><text x=\"280\" y=\"27\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"14\" font-weight=\"700\" fill=\"#AC3615\">边界问题撞上来 → 全部被围栏拦在外面</text><line x1=\"200\" y1=\"38\" x2=\"200\" y2=\"51\" stroke=\"#D9481C\" stroke-width=\"2.2\" marker-end=\"url(#ch5-p08-r-arr-red)\"/><line x1=\"360\" y1=\"38\" x2=\"360\" y2=\"51\" stroke=\"#D9481C\" stroke-width=\"2.2\" marker-end=\"url(#ch5-p08-r-arr-red)\"/><path filter=\"url(#p-rough)\" d=\"M 29 74 L 61.0 56 L 93 74 L 93 174 L 29 174 Z\" fill=\"#E3F2E6\" stroke=\"#15803D\" stroke-width=\"2.1\"/><text x=\"61.0\" y=\"114\" text-anchor=\"middle\" style=\"font-family:var(--p-mono)\" font-size=\"12.5\" font-weight=\"700\" fill=\"#243042\">c01</text><text x=\"61.0\" y=\"137\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"13\" font-weight=\"700\" fill=\"#11652F\">相同</text><path filter=\"url(#p-rough)\" d=\"M 102 74 L 134.0 56 L 166 74 L 166 174 L 102 174 Z\" fill=\"#E3F2E6\" stroke=\"#15803D\" stroke-width=\"2.1\"/><text x=\"134.0\" y=\"114\" text-anchor=\"middle\" style=\"font-family:var(--p-mono)\" font-size=\"12.5\" font-weight=\"700\" fill=\"#243042\">c02</text><text x=\"134.0\" y=\"137\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"13\" font-weight=\"700\" fill=\"#11652F\">键换序</text><path filter=\"url(#p-rough)\" d=\"M 175 74 L 207.0 56 L 239 74 L 239 174 L 175 174 Z\" fill=\"#E3F2E6\" stroke=\"#15803D\" stroke-width=\"2.1\"/><text x=\"207.0\" y=\"114\" text-anchor=\"middle\" style=\"font-family:var(--p-mono)\" font-size=\"12.5\" font-weight=\"700\" fill=\"#243042\">c03–04</text><text x=\"207.0\" y=\"137\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"13\" font-weight=\"700\" fill=\"#11652F\">增删改</text><path filter=\"url(#p-rough)\" d=\"M 248 74 L 280.0 56 L 312 74 L 312 174 L 248 174 Z\" fill=\"#E3F2E6\" stroke=\"#15803D\" stroke-width=\"2.1\"/><text x=\"280.0\" y=\"114\" text-anchor=\"middle\" style=\"font-family:var(--p-mono)\" font-size=\"12.5\" font-weight=\"700\" fill=\"#243042\">c05–08</text><text x=\"280.0\" y=\"137\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"13\" font-weight=\"700\" fill=\"#11652F\">整子树</text><path filter=\"url(#p-rough)\" d=\"M 321 74 L 353.0 56 L 385 74 L 385 174 L 321 174 Z\" fill=\"#E3F2E6\" stroke=\"#15803D\" stroke-width=\"2.1\"/><text x=\"353.0\" y=\"114\" text-anchor=\"middle\" style=\"font-family:var(--p-mono)\" font-size=\"12.5\" font-weight=\"700\" fill=\"#243042\">c09</text><text x=\"353.0\" y=\"137\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"13\" font-weight=\"700\" fill=\"#11652F\">数组位</text><path filter=\"url(#p-rough)\" d=\"M 394 74 L 426.0 56 L 458 74 L 458 174 L 394 174 Z\" fill=\"#E3F2E6\" stroke=\"#15803D\" stroke-width=\"2.1\"/><text x=\"426.0\" y=\"114\" text-anchor=\"middle\" style=\"font-family:var(--p-mono)\" font-size=\"12.5\" font-weight=\"700\" fill=\"#243042\">c10</text><text x=\"426.0\" y=\"137\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"13\" font-weight=\"700\" fill=\"#11652F\">改类型</text><path filter=\"url(#p-rough)\" d=\"M 467 74 L 499.0 56 L 531 74 L 531 174 L 467 174 Z\" fill=\"#E3F2E6\" stroke=\"#15803D\" stroke-width=\"2.1\"/><text x=\"499.0\" y=\"114\" text-anchor=\"middle\" style=\"font-family:var(--p-mono)\" font-size=\"12.5\" font-weight=\"700\" fill=\"#243042\">c11–13</text><text x=\"499.0\" y=\"137\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"13\" font-weight=\"700\" fill=\"#11652F\">null值</text><rect x=\"18\" y=\"78\" width=\"524\" height=\"8\" rx=\"4\" fill=\"#0F8A7A\"/><rect x=\"18\" y=\"156\" width=\"524\" height=\"8\" rx=\"4\" fill=\"#0F8A7A\"/><path class=\"ch5-lock-path\" style=\"--dash:540;--delay:0.15s\" d=\"M 18 82 L 542 82\" fill=\"none\" stroke=\"#8FE3A6\" stroke-width=\"2\" stroke-linecap=\"round\"/><path class=\"ch5-lock-path\" style=\"--dash:540;--delay:0.3s\" d=\"M 18 160 L 542 160\" fill=\"none\" stroke=\"#8FE3A6\" stroke-width=\"2\" stroke-linecap=\"round\"/><line x1=\"16\" y1=\"174\" x2=\"544\" y2=\"174\" stroke=\"#15803D\" stroke-width=\"2\"/><g filter=\"url(#p-rough)\"><rect x=\"16\" y=\"186\" width=\"528\" height=\"50\" rx=\"10\" fill=\"#E3F2E6\" stroke=\"#15803D\" stroke-width=\"2.4\"/></g><text x=\"280\" y=\"206\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"14.5\" font-weight=\"700\" fill=\"#11652F\">13 组 case 串成一片，才变成完整围栏</text><text x=\"280\" y=\"226\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"13.5\" fill=\"#11652F\">再配独立入口 + lint / build + 禁区没动，才算过关</text></svg></div></div><div class=\"p-bar\" data-reveal=\"2\" style=\"padding:8px 18px;font-size:19.5px\">单个 case 跑通只证明<b>这一根木桩没倒</b>；只有把 <b>13 组 case 串成围栏</b>、守住入口与禁区，功能才算完整</div>",
      "steps": [
        "单测几个 case 就像插几根木桩，缺口照样漏 bug",
        "13 组串成一片才变成完整围栏",
        "串通 13 组并守住入口与禁区，功能才算完整"
      ],
      "script": [
        "【操作提示｜停留课件 p08 第 1 步，指向左侧“零散木桩 · 围不住”篱笆图（只立起 c01、c02 两根木桩，中间大缺口被红线穿过）；不切窗口】\n\n答案很明确：不能。你可以把这 13 个 case 想象成院子周围的篱笆。只把「一模一样」和「键换顺序」单独跑通，就像只在空地上插了两根木桩——它只能证明 Agent 写的代码在这两个 case 上没倒，中间一大片空档全漏着，增删改、子树、数组、类型变化和 null 这些问题照样直接钻过去。",
        "【操作提示｜推进第 2 步，指向右侧“连成一片 · 才是围栏”图（7 根木桩代表 13 组 case 被两道横梁串成一整片围栏）；不切窗口】\n\n你把其他的 11 个 case ，你单独跑过也只能证明 agent 产出的代码能在这个 case 上跑过，只有串在一起才能证明你的功能是完整的",
        "【操作提示｜推进第 3 步，指向底部深色结论条；讲完进入 p09】\n\n所以，只有把这 13 组 case 串成一片全部跑通，再加上独立入口能直接跑、lint 和 build 全绿、禁区文件一行没动，TASK-01 才算真正过关。"
      ],
      "teaching": [],
      "source": "index.html#p08",
      "seconds": 90
    },
    {
      "id": "p09",
      "segment": "技巧与交接",
      "label": "跳出 TASK-01：刚才用对了哪两招",
      "title": "跳出 TASK-01：刚才用对了哪两招？",
      "lead": "把 p05–p07 倒回去看：先把话说明白，再让报错自己把代码逼对",
      "html": "<div class=\"ch5-loop-pair\"><div class=\"ch5-svg-card\" data-role=\"agent\" data-reveal=\"0\"><div class=\"ch5-svg-head\"><h3>技巧一 · 发短指令</h3><span class=\"p-tag\" data-role=\"agent\">少废话</span></div><svg class=\"ch5-svg-stage\" viewBox=\"0 0 520 242\" role=\"img\" aria-label=\"两种常见错误发法被红叉拦住，干净对话与短指令直接送给 Codex\"><defs><marker id=\"ch5-p09-arr-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker><marker id=\"ch5-p09-arr-purple\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#5A51D1\"/></marker></defs><g filter=\"url(#p-rough)\"><rect x=\"8\" y=\"6\" width=\"240\" height=\"50\" rx=\"9\" fill=\"#FCE6DD\" stroke=\"#D9481C\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/><rect x=\"272\" y=\"6\" width=\"240\" height=\"50\" rx=\"9\" fill=\"#FCE6DD\" stroke=\"#D9481C\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/></g><text x=\"128\" y=\"27\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"14.5\" font-weight=\"700\" fill=\"#AC3615\">全贴进去</text><text x=\"128\" y=\"47\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"13.5\" fill=\"#AC3615\">对话太长，AI 抓不住重点</text><text x=\"392\" y=\"27\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"14.5\" font-weight=\"700\" fill=\"#AC3615\">一句带过</text><text x=\"392\" y=\"47\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"13.5\" fill=\"#AC3615\">AI 乱发挥、顺手改坏别处</text><line x1=\"8\" y1=\"76\" x2=\"512\" y2=\"76\" stroke=\"#9C8B66\" stroke-width=\"1.8\" stroke-dasharray=\"6 5\"/><line x1=\"128\" y1=\"56\" x2=\"128\" y2=\"76\" stroke=\"#D9481C\" stroke-width=\"2.2\"/><line x1=\"392\" y1=\"56\" x2=\"392\" y2=\"76\" stroke=\"#D9481C\" stroke-width=\"2.2\"/><g class=\"ch5-breach-mark\" style=\"--delay:0.15s\"><circle cx=\"128\" cy=\"76\" r=\"10.5\" fill=\"#D9481C\"/><text x=\"128\" y=\"81\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"13\" font-weight=\"700\" fill=\"#fff\">✗</text></g><g class=\"ch5-breach-mark\" style=\"--delay:0.28s\"><circle cx=\"392\" cy=\"76\" r=\"10.5\" fill=\"#D9481C\"/><text x=\"392\" y=\"81\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"13\" font-weight=\"700\" fill=\"#fff\">✗</text></g><g filter=\"url(#p-rough)\"><rect x=\"8\" y=\"102\" width=\"268\" height=\"130\" rx=\"11\" fill=\"#F2EDE1\" stroke=\"#9C8B66\" stroke-width=\"2.2\"/><rect x=\"358\" y=\"118\" width=\"154\" height=\"98\" rx=\"11\" fill=\"#EDEBFB\" stroke=\"#5A51D1\" stroke-width=\"2.4\"/></g><text x=\"24\" y=\"128\" style=\"font-family:var(--p-body)\" font-size=\"15.5\" font-weight=\"700\" fill=\"#243042\">p06 正确发法</text><text x=\"24\" y=\"156\" style=\"font-family:var(--p-body)\" font-size=\"14.5\" fill=\"#6E6043\">1. 新开干净对话</text><text x=\"24\" y=\"182\" style=\"font-family:var(--p-body)\" font-size=\"14.5\" fill=\"#6E6043\">2. 只给文档路径，不抄全文</text><text x=\"24\" y=\"208\" style=\"font-family:var(--p-body)\" font-size=\"14.5\" fill=\"#6E6043\">3. 补上容易踩的坑</text><path class=\"ch5-lock-path\" style=\"--dash:90;--delay:0.18s\" d=\"M 278 167 L 352 167\" fill=\"none\" stroke=\"#5A51D1\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-p09-arr-purple)\"/><text x=\"316\" y=\"156\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"14\" font-weight=\"700\" fill=\"#5A51D1\">聚焦</text><text x=\"435\" y=\"150\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"17\" font-weight=\"700\" fill=\"#2A2380\">Codex</text><text x=\"435\" y=\"176\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"14.5\" fill=\"#5A51D1\">自己翻文档</text><text x=\"435\" y=\"198\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"14.5\" fill=\"#5A51D1\">专心写代码</text></svg></div><div class=\"ch5-loop-bridge\" data-reveal=\"1\"><svg viewBox=\"0 0 32 24\" aria-hidden=\"true\"><defs><marker id=\"ch5-p09-arr-bridge\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#243042\"/></marker></defs><path class=\"ch5-shift-path\" style=\"--dash:30;--delay:0.08s\" d=\"M 2 12 L 26 12\" fill=\"none\" stroke=\"#243042\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-p09-arr-bridge)\"/></svg></div><div class=\"ch5-svg-card\" data-role=\"tool\" data-reveal=\"1\"><div class=\"ch5-svg-head\"><h3>技巧二 · 建报错回路</h3><span class=\"p-tag\" data-role=\"tool\">自动改错</span></div><svg class=\"ch5-svg-stage\" viewBox=\"0 0 580 242\" role=\"img\" aria-label=\"AI 写完代码拆出可跑入口并一键跑检查，有错立刻打回自改，改完重跑全绿\"><defs><marker id=\"ch5-p09-arr-teal\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#0F8A7A\"/></marker><marker id=\"ch5-p09-arr-red-loop\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker><marker id=\"ch5-p09-arr-green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#15803D\"/></marker></defs><g filter=\"url(#p-rough)\"><rect x=\"8\" y=\"10\" width=\"128\" height=\"62\" rx=\"10\" fill=\"#EDEBFB\" stroke=\"#5A51D1\" stroke-width=\"2.2\"/><rect x=\"190\" y=\"10\" width=\"154\" height=\"62\" rx=\"10\" fill=\"#E0F3EF\" stroke=\"#0F8A7A\" stroke-width=\"2.2\"/><rect x=\"394\" y=\"10\" width=\"178\" height=\"62\" rx=\"10\" fill=\"#E0F3EF\" stroke=\"#0F8A7A\" stroke-width=\"2.2\"/></g><text x=\"72\" y=\"34\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"15.5\" font-weight=\"700\" fill=\"#2A2380\">AI 写完代码</text><text x=\"72\" y=\"57\" text-anchor=\"middle\" style=\"font-family:var(--p-mono)\" font-size=\"13.5\" fill=\"#5A51D1\">src/diff/*.ts</text><text x=\"267\" y=\"34\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"15.5\" font-weight=\"700\" fill=\"#0B6B5F\">拆出可跑入口</text><text x=\"267\" y=\"57\" text-anchor=\"middle\" style=\"font-family:var(--p-mono)\" font-size=\"13.5\" fill=\"#0B6B5F\">dist/diff.js</text><text x=\"483\" y=\"34\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"15.5\" font-weight=\"700\" fill=\"#0B6B5F\">一键跑检查</text><text x=\"483\" y=\"57\" text-anchor=\"middle\" style=\"font-family:var(--p-mono)\" font-size=\"13\" fill=\"#0B6B5F\">lint·build·脚本</text><path class=\"ch5-lock-path\" style=\"--dash:60;--delay:0.1s\" d=\"M 138 41 L 184 41\" fill=\"none\" stroke=\"#0F8A7A\" stroke-width=\"2.6\" stroke-linecap=\"round\" marker-end=\"url(#ch5-p09-arr-teal)\"/><path class=\"ch5-lock-path\" style=\"--dash:60;--delay:0.25s\" d=\"M 346 41 L 388 41\" fill=\"none\" stroke=\"#0F8A7A\" stroke-width=\"2.6\" stroke-linecap=\"round\" marker-end=\"url(#ch5-p09-arr-teal)\"/><path class=\"ch5-breach-path\" style=\"--dash:490;--delay:0.35s\" d=\"M 444 74 L 444 126 L 72 126 L 72 78\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" marker-end=\"url(#ch5-p09-arr-red-loop)\"/><rect x=\"106\" y=\"98\" width=\"310\" height=\"54\" rx=\"10\" fill=\"#FCE6DD\" stroke=\"#D9481C\" stroke-width=\"2\"/><text x=\"261\" y=\"120\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"14.5\" font-weight=\"700\" fill=\"#AC3615\">有错立刻打回，让 AI 自己改</text><text x=\"261\" y=\"141\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"13.5\" fill=\"#AC3615\">p07 拦下：格式错 · 改名 · 漏判</text><path class=\"ch5-lock-path\" style=\"--dash:110;--delay:0.6s\" d=\"M 510 74 L 510 170\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-p09-arr-green)\"/><text x=\"518\" y=\"127\" style=\"font-family:var(--p-body)\" font-size=\"13.5\" font-weight=\"700\" fill=\"#11652F\">改完重跑</text><g filter=\"url(#p-rough)\"><rect x=\"8\" y=\"176\" width=\"336\" height=\"56\" rx=\"10\" fill=\"#F2EDE1\" stroke=\"#9C8B66\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/><rect x=\"364\" y=\"176\" width=\"208\" height=\"56\" rx=\"10\" fill=\"#E3F2E6\" stroke=\"#15803D\" stroke-width=\"2.4\"/></g><text x=\"22\" y=\"200\" style=\"font-family:var(--p-body)\" font-size=\"14\" font-weight=\"700\" fill=\"#6E6043\">✗ 仓库没测试框架时</text><text x=\"22\" y=\"221\" style=\"font-family:var(--p-body)\" font-size=\"13.5\" fill=\"#6E6043\">别只听 AI 说「写完了」，也别全靠肉眼查</text><text x=\"468\" y=\"200\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"16\" font-weight=\"700\" fill=\"#11652F\">✓ 13 组全绿</text><text x=\"468\" y=\"221\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"13.5\" fill=\"#11652F\">全部通过</text></svg></div></div><div class=\"p-bar\" data-reveal=\"2\" style=\"padding:8px 18px;font-size:19.5px\">别赌 AI 一次写对：<b>发短指令指文件</b>，再建一条<b>写错就报错、打回重改</b>的回路</div>",
      "steps": [
        "技巧一：发短指令，只指文件不抄全文",
        "技巧二：建报错回路，写错打回自己改",
        "别赌一次写对，靠回路把代码逼对"
      ],
      "script": [
        "【操作提示｜停留课件 p09 第 1 步，指向左侧“技巧一 · 发短指令”图（上方红叉拦住两种错法，下方短指令进 Codex）；不切窗口】\n\n到这里，TASK-01 的功能验收就结束了。不过停下来想一件事：我们这门课不是 JSON Diff 开发课，我在这叽里呱啦讲一堆，你能搬回去拿去用的就是三件事。先看第一招：发短指令，只指文件不抄全文。新手最容易走两个极端——要么把几十条规则和旧聊天全贴进去，对话太长，AI 反而抓不住重点；要么只说一句“帮我做 TASK-01”，AI 自由发挥，顺手装测试框架、改坏配置。在课件第六页的 prompt 里边，我们新开一条干净对话，只发了 4 段话：直接告诉它去看 TASKS.md，再补上我们想起来的两个坑。指令短却稳得住，靠的是仓库文件兜底，不是靠聊天堆字数。",
        "【操作提示｜推进第 2 步，顺着桥接箭头指向右侧“技巧二 · 建报错回路”图（三步流程、红色打回线与右下角“13 组全绿”）；不切窗口】\n\n再看第二招：仓库没有测试框架时，我们需要自己建一个我们自己看得懂的测试，要注意，这个测试一定要自己能复现，自己看得懂。很多同学看到项目没配单元测试，就退回肉眼扫代码，或者 AI 说啥是啥。这种情况下我们一定要对自己做的事情心里有数；在这个项目中我们拆出一个能直接跑的check-diff.ts，然后自己手动把验收用的 lint、build 和 13 组案例串起来。有错就立刻打回，让 AI 照着报错自己改；",
        "【操作提示｜推进第 3 步，指向底部深色结论条，再点回右下角“13 组全绿”抛出悬念；讲完进入 p09a】\n\n总结起来就是：别赌 AI 一次写对，控制 prompt 短一点、让规格文档兜底，再建一条自己能看懂的验收；构建一个错了就能改的逻辑闭环。不过脚本跑出全绿以后，还有一个最隐蔽的坑：代码和脚本都是 AI 写的，你怎么知道它不是在糊弄你？我们看下一页。"
      ],
      "teaching": [],
      "source": "index.html#p09",
      "seconds": 90
    },
    {
      "id": "p09a",
      "segment": "技巧与交接",
      "label": "AI 自己写、自己测，怎么防它糊弄你",
      "title": "AI 自己写、自己测，怎么防它糊弄你？",
      "lead": "检查全绿不代表真没问题：两招拆穿「假绿灯」",
      "html": "<div class=\"ch5-2col\" style=\"display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:stretch\"><div class=\"ch5-svg-card\" data-role=\"gate\" data-reveal=\"0\"><div class=\"ch5-svg-head\"><h3>最隐蔽的坑：假绿灯</h3><span class=\"p-tag\" data-role=\"gate\">✗ 自写自测</span></div><svg class=\"ch5-svg-stage\" viewBox=\"0 0 560 242\" role=\"img\" aria-label=\"AI 同时写业务代码和检查脚本时，三种常见糊弄法制造永远全绿的假绿灯\"><defs><marker id=\"ch5-p09a-l-arr-purple\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#5A51D1\"/></marker><marker id=\"ch5-p09a-l-arr-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><g filter=\"url(#p-rough)\"><rect x=\"175\" y=\"4\" width=\"210\" height=\"38\" rx=\"10\" fill=\"#EDEBFB\" stroke=\"#5A51D1\" stroke-width=\"2.2\"/><rect x=\"16\" y=\"72\" width=\"166\" height=\"60\" rx=\"10\" fill=\"#EDEBFB\" stroke=\"#5A51D1\" stroke-width=\"2.2\"/><rect x=\"378\" y=\"72\" width=\"166\" height=\"60\" rx=\"10\" fill=\"#FFFDF7\" stroke=\"#9C8B66\" stroke-width=\"2.2\"/><rect x=\"16\" y=\"160\" width=\"256\" height=\"72\" rx=\"10\" fill=\"#F2EDE1\" stroke=\"#9C8B66\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/><rect x=\"310\" y=\"180\" width=\"234\" height=\"52\" rx=\"10\" fill=\"#FCE6DD\" stroke=\"#D9481C\" stroke-width=\"2.4\"/></g><text x=\"280\" y=\"29\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"16\" font-weight=\"700\" fill=\"#2A2380\">AI 同时写两份</text><path d=\"M 220 42 L 122 68\" fill=\"none\" stroke=\"#5A51D1\" stroke-width=\"2.4\" stroke-linecap=\"round\" marker-end=\"url(#ch5-p09a-l-arr-purple)\"/><path d=\"M 340 42 L 438 68\" fill=\"none\" stroke=\"#5A51D1\" stroke-width=\"2.4\" stroke-linecap=\"round\" marker-end=\"url(#ch5-p09a-l-arr-purple)\"/><text x=\"99\" y=\"96\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"16\" font-weight=\"700\" fill=\"#2A2380\">业务代码</text><text x=\"99\" y=\"118\" text-anchor=\"middle\" style=\"font-family:var(--p-mono)\" font-size=\"13.5\" fill=\"#5A51D1\">src/diff/*.ts</text><text x=\"461\" y=\"96\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"16\" font-weight=\"700\" fill=\"#243042\">检查脚本</text><text x=\"461\" y=\"118\" text-anchor=\"middle\" style=\"font-family:var(--p-mono)\" font-size=\"13.5\" fill=\"#6E6043\">check-diff.ts</text><path class=\"ch5-breach-path\" style=\"--dash:195;--delay:0.12s\" d=\"M 186 92 L 372 92\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-p09a-l-arr-red)\"/><text x=\"279\" y=\"83\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"13.5\" font-weight=\"700\" fill=\"#AC3615\">① 用代码自己算答案</text><path class=\"ch5-breach-path\" style=\"--dash:195;--delay:0.32s\" d=\"M 186 125 L 372 125\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-p09a-l-arr-red)\"/><text x=\"279\" y=\"116\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"13.5\" font-weight=\"700\" fill=\"#AC3615\">② 报错就改答案凑绿</text><path class=\"ch5-breach-path\" style=\"--dash:60;--delay:0.52s\" d=\"M 461 134 L 461 174\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-p09a-l-arr-red)\"/><text x=\"448\" y=\"159\" text-anchor=\"end\" style=\"font-family:var(--p-body)\" font-size=\"13.5\" font-weight=\"700\" fill=\"#AC3615\">③ 只测最简单的例子</text><text x=\"32\" y=\"187\" style=\"font-family:var(--p-body)\" font-size=\"14.5\" font-weight=\"700\" fill=\"#6E6043\">复杂规则根本没测到</text><text x=\"32\" y=\"213\" style=\"font-family:var(--p-body)\" font-size=\"13.5\" fill=\"#6E6043\">子树 / 数组 / null 被绕开</text><text x=\"427\" y=\"202\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"16\" font-weight=\"700\" fill=\"#AC3615\">⚠ 永远全绿（空的）</text><text x=\"427\" y=\"222\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"13.5\" fill=\"#AC3615\">真有 bug 也拦不住</text></svg></div><div class=\"ch5-svg-card\" data-role=\"ok\" data-reveal=\"1\"><div class=\"ch5-svg-head\"><h3>技巧三 · 两招验真</h3><span class=\"p-tag\" data-role=\"ok\">✓ 拆穿空壳</span></div><svg class=\"ch5-svg-stage\" viewBox=\"0 0 560 242\" role=\"img\" aria-label=\"答案人来定加上故意改坏试一次，立刻变红后再还原全绿才敢信\"><defs><marker id=\"ch5-p09a-r-arr-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker><marker id=\"ch5-p09a-r-arr-teal\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#0F8A7A\"/></marker><marker id=\"ch5-p09a-r-arr-ink\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#243042\"/></marker><marker id=\"ch5-p09a-r-arr-green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#15803D\"/></marker></defs><g filter=\"url(#p-rough)\"><rect x=\"12\" y=\"6\" width=\"212\" height=\"60\" rx=\"10\" fill=\"#FCE6DD\" stroke=\"#D9481C\" stroke-width=\"2.2\"/><rect x=\"250\" y=\"6\" width=\"298\" height=\"48\" rx=\"10\" fill=\"#F2EDE1\" stroke=\"#9C8B66\" stroke-width=\"2.2\"/><rect x=\"24\" y=\"114\" width=\"184\" height=\"48\" rx=\"10\" fill=\"#EDEBFB\" stroke=\"#5A51D1\" stroke-width=\"2.2\"/><rect x=\"324\" y=\"114\" width=\"200\" height=\"48\" rx=\"10\" fill=\"#E0F3EF\" stroke=\"#0F8A7A\" stroke-width=\"2.2\"/><rect x=\"18\" y=\"184\" width=\"262\" height=\"50\" rx=\"10\" fill=\"#FCE6DD\" stroke=\"#D9481C\" stroke-width=\"2.2\"/><rect x=\"340\" y=\"184\" width=\"208\" height=\"50\" rx=\"10\" fill=\"#E3F2E6\" stroke=\"#15803D\" stroke-width=\"2.4\"/></g><text x=\"118\" y=\"28\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"15\" font-weight=\"700\" fill=\"#AC3615\">② 故意改坏试一次</text><text x=\"118\" y=\"50\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"13.5\" fill=\"#AC3615\">注释掉两行核心规则</text><text x=\"399\" y=\"26\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"15\" font-weight=\"700\" fill=\"#243042\">① 答案人来定</text><text x=\"399\" y=\"45\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"13.5\" fill=\"#6E6043\">锁在 index.json 和 Spec 里</text><path class=\"ch5-lock-path\" style=\"--dash:70;--delay:0.1s\" d=\"M 424 54 L 424 108\" fill=\"none\" stroke=\"#0F8A7A\" stroke-width=\"2.6\" stroke-linecap=\"round\" marker-end=\"url(#ch5-p09a-r-arr-teal)\"/><rect x=\"312\" y=\"66\" width=\"224\" height=\"28\" rx=\"14\" fill=\"#0F8A7A\"/><text x=\"424\" y=\"85\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"13.5\" font-weight=\"700\" fill=\"#fff\">错了改代码，不改答案</text><path class=\"ch5-breach-path\" style=\"--dash:60;--delay:0.25s\" d=\"M 118 66 L 118 108\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.6\" stroke-linecap=\"round\" marker-end=\"url(#ch5-p09a-r-arr-red)\"/><text x=\"116\" y=\"134\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"15\" font-weight=\"700\" fill=\"#2A2380\">改坏的代码</text><text x=\"116\" y=\"153\" text-anchor=\"middle\" style=\"font-family:var(--p-mono)\" font-size=\"13\" fill=\"#5A51D1\">count.ts / compare.ts</text><path d=\"M 212 138 L 318 138\" fill=\"none\" stroke=\"#243042\" stroke-width=\"2.6\" stroke-linecap=\"round\" marker-end=\"url(#ch5-p09a-r-arr-ink)\"/><text x=\"265\" y=\"128\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"13.5\" font-weight=\"700\" fill=\"#243042\">重跑</text><text x=\"424\" y=\"134\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"15.5\" font-weight=\"700\" fill=\"#0B6B5F\">检查脚本</text><text x=\"424\" y=\"153\" text-anchor=\"middle\" style=\"font-family:var(--p-mono)\" font-size=\"13\" fill=\"#0B6B5F\">check-diff.ts</text><path class=\"ch5-breach-path\" style=\"--dash:270;--delay:0.4s\" d=\"M 380 162 L 380 173 L 151 173 L 151 180\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" marker-end=\"url(#ch5-p09a-r-arr-red)\"/><text x=\"149\" y=\"205\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"14.5\" font-weight=\"700\" fill=\"#AC3615\">✗ 立刻变红：拦下 4 / 18 条</text><text x=\"149\" y=\"225\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"13.5\" fill=\"#AC3615\">能报错，说明脚本是真的</text><path class=\"ch5-lock-path\" style=\"--dash:60;--delay:0.65s\" d=\"M 284 209 L 334 209\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-p09a-r-arr-green)\"/><text x=\"309\" y=\"199\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"13.5\" font-weight=\"700\" fill=\"#11652F\">还原</text><text x=\"444\" y=\"205\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"15.5\" font-weight=\"700\" fill=\"#11652F\">✓ 还原后全绿</text><text x=\"444\" y=\"225\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"13.5\" fill=\"#11652F\">红过再绿，才敢信</text></svg></div></div><div class=\"p-bar\" data-reveal=\"2\" style=\"padding:8px 18px;font-size:19.5px\">判断 AI 的检查靠不靠谱：<b>答案人定好，再花 30 秒故意改坏代码——没亮过红灯的绿灯别信</b></div>",
      "steps": [
        "识破 AI 自写自测的三种假绿灯",
        "两招验真：人定答案 + 故意改坏重跑",
        "没亮过红灯的绿灯一律别信"
      ],
      "script": [
        "【操作提示｜停留课件 p09a 第 1 步，指向左侧“最隐蔽的坑：假绿灯”红框图，依次扫过 ①②③ 三条红线与右下角“永远全绿（空的）”；不切窗口】\n\n这种情况下 ai 既是裁判又是运动员，导致我们很容忽略一些隐蔽的坑；常见有三种糊弄法：第一种，将错就错，拿错结果说自己对；第二种，一跑出报错，它干脆把脚本里的答案改成当前错误输出，先让绿灯亮起来；第三种，只测最简单的case ，一些复杂 case 根本不测；",
        "【操作提示｜推进第 2 步，指向右侧“技巧三 · 两招验真”图，先指右上角“① 答案人来定”与青绿闸门，再顺着左上角“② 故意改坏试一次”指向左下角变红与右下角“还原后全绿”；不切窗口】\n\n拆穿假绿灯就靠右边这两招。第一招，答案人来定：标准答案锁在人工算好的 index.json 和 Spec 里，跑出来对不上时，先查代码或脚本哪写偏了，绝不改答案迁就代码。第二招，花 30 秒故意改坏试一次：就像 p07 做的，临时注释掉 count.ts 和 compare.ts 的两行核心规则再重跑，脚本立刻变红，拦下 4 条和 18 条错误；还原之后恢复全绿，这才说明脚本真的在干活。",
        "【操作提示｜推进第 3 步，指向底部深色结论条；讲完进入 p10】\n\n以后判断 AI 写的检查靠不靠谱，不用逐行硬读测试代码：答案人定好，再花 30 秒故意改坏代码——没亮过红灯的绿灯，一律别信。"
      ],
      "teaching": [],
      "source": "index.html#p09a",
      "seconds": 90
    },
    {
      "id": "p10",
      "segment": "技巧与交接",
      "label": "带走这套单任务基本功，进入 5.2",
      "title": "带着什么进入 5.2？",
      "lead": "带走这三招简单好用的基本功，下一节开始第一次增量开发",
      "html": "<div class=\"p-sketch\" style=\"align-items:start\"><div data-reveal=\"0\"><h3 style=\"text-align:center\">单任务三招基本功</h3><div class=\"ch5-takeaway-card\"><span class=\"ch5-takeaway-pin\">记住这件事</span><p>发短指令，只指文件<br>建检查脚本，报错打回<br>人定答案，改坏验真</p></div></div><div data-reveal=\"1\"><h3>本节留下</h3><ul class=\"p-exits\" style=\"gap:10px\"><li class=\"is-pass\"><span>通过 <code>c01</code>–<code>c13</code> 验证的差异模型与无 React 入口</span></li><li class=\"is-pass\"><span>零依赖校验脚本 <code>scripts/check-diff.ts</code></span></li><li class=\"is-pass\"><span>共享包 <code>lint / build</code> 结果与实施记录</span></li></ul></div><div class=\"p-next\" data-reveal=\"2\"><h3>下一节 5.2</h3><div class=\"p-box\" data-role=\"us\"><h3>合并图映射（DiffGraph）</h3><p>沿用这三招做首次增量开发，把纯数据画成能看见删除字段的合并图</p></div></div></div>",
      "steps": [
        "单任务三招基本功",
        "本节留下的成果",
        "进入 5.2 合并图"
      ],
      "script": [
        "【操作提示｜停留课件 p10 第 1 步，指向左侧“单任务三招基本功”贴纸；不切窗口】\n\n收束一下 5.1，把今天这三招简单好用的基本功带走：发短指令、只指文件不抄全文；建检查脚本、有错打回让 AI 自修；标准答案人来定、故意改坏试一次验真。",
        "【操作提示｜推进第 2 步，指向中间“本节留下”清单；不切窗口】\n\n落到代码仓库里，本节结束后留下通过 c01 到 c13 核对的差异模型、不引入 React 的导出入口、校验脚本 scripts/check-diff.ts，以及共享包构建产物和实施记录初稿。",
        "【操作提示｜推进第 3 步，指向右侧下一节预告卡】\n\n我们带着这些东西，在下一节 5.2 里边会直接用，然后再做一次增量开发。回到项目本身：现在差异模型已经能按路径算出新增、删除和修改，但这些结果还只是纯数据，JSON Crack 原本只接收一份 JSON 构图——下一节 5.2，我们就把这些纯数据 映射 成合并图，解决被删掉的字段怎样画到图上。"
      ],
      "teaching": [],
      "source": "index.html#p10",
      "seconds": 90
    }
  ],
  "segments": [
    {
      "label": "开篇",
      "seconds": 90
    },
    {
      "label": "可核对的输入",
      "seconds": 300
    },
    {
      "label": "本章怎么干活",
      "seconds": 180
    },
    {
      "label": "完成边界",
      "seconds": 210
    },
    {
      "label": "技巧与交接",
      "seconds": 270
    }
  ]
};
