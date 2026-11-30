window.lesson = {
  "title": "字段删掉了，结果图上怎样看见它",
  "chapter": "第 5 章 · SDD",
  "section": "05.02",
  "summary": "从同一组嵌套素材里被删掉的字段出发，看清只按 After 构图为什么看不见它，再把两侧映射到独立合并图组件并核对结构与上限判定。",
  "prep": [
    "确认教学副本处于 5.1 完成提交（讲师示例为 ff7b7b54），check-diff.ts（c01–c13）已通过且 git status --short 为空",
    "编辑器定位 docs/specs/TASKS.md（TASK-02）、PLAN.md §2.1 及 fixtures/c03-nested、c05~c08、c17~c19",
    "核对开发环境节点上限 2000（c17=2102、c18=2051 含 150 removed、c19=101）均由参数传入共享包"
  ],
  "scenes": [
    {
      "id": "p11",
      "segment": "开篇",
      "layout": "lesson-cover",
      "label": "字段删掉了，结果图上怎样看见它",
      "title": "图上怎样看见被删掉的字段？",
      "lead": "5.1 已验证纯函数差异模型；这一节把两侧差异映射到图数据，并建立独立合并图外壳",
      "html": "<ol class=\"p-map\"><li class=\"is-done\"><b>5.1</b>差异模型</li><li class=\"is-now\"><b>5.2</b>合并图</li><li><b>5.3</b>双输入</li><li><b>5.4</b>整体验收</li><li><b>5.5</b>可带走的招数</li></ol><div class=\"ch5-cover-grid\"><div class=\"p-box is-soft\" data-role=\"ctx\" data-reveal=\"1\"><span class=\"p-tag\" data-role=\"ctx\">5.1 已就位</span><h3>按路径对齐的纯函数差异模型</h3><p>已能算出直接状态、差异数与祖先标记，但尚未生成合并图与 <code>DiffGraph</code></p></div><div class=\"ch5-cover-arrow\" data-reveal=\"2\" aria-hidden=\"true\">→</div><div class=\"p-box\" data-role=\"us\" data-reveal=\"2\"><span class=\"p-tag\" data-role=\"us\">5.2 完成后留下</span><ul class=\"ch5-mini-list\"><li>合并图映射、可见集计算与含 <code>removed</code> 上限判定</li><li>不动 <code>JSONCrackComponent</code> 的独立 <code>DiffGraph.tsx</code></li><li>扩展后的 <code>check-diff.ts</code> 与共享包 <code>lint / build</code></li></ul></div></div>",
      "steps": [
        "本章位置",
        "5.1 已就位",
        "本节要留下什么"
      ],
      "script": [
        "【操作提示｜停留课件 p11 第 1 步，指向五节路线图的 5.2；不切窗口】\n\n上一节我们做好了差异模型，能按路径算出新增、删除和修改。但这些状态还只是纯数据，没有变成 JSON Crack 能渲染的图数据。",
        "【操作提示｜推进第 2 步，指向左侧“5.1 已就位”卡片；不切窗口】\n\n确认当前仍在同一条功能分支上、check-diff.ts 13 组素材检查全部通过后，打开合并图映射任务和 Plan 第 2.1 节的共享包设计。讲师演示对应基线上的 TASK-02。",
        "【操作提示｜推进第 3 步，指向右侧“本节交付”卡片；讲完进入 p12】\n\n这一节我们来做 Task-02 合并图映射，我们要把 差异模型 映射成 合并图的节点和边，搭出独立的 DiffGraph 外壳，并把节点上限的判定 接在数据层。字段删掉了，结果图上怎样看见它？我们直接来看规格里的嵌套基准素材 c03-nested。"
      ],
      "teaching": [],
      "source": "index.html#p11",
      "seconds": 90
    },
    {
      "id": "p12",
      "segment": "被删掉的字段",
      "label": "只拿 After 构图，被删字段去哪了",
      "title": "只拿 After 构图，被删字段去哪了？",
      "lead": "打开 docs/specs/fixtures/c03-nested.*，先看只存在于 Before 的 /active 在单侧构图下会怎样。",
      "html": "<div class=\"ch5-2col\" style=\"display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,.7fr);gap:20px;align-items:stretch\"><div class=\"ch5-2col\" style=\"display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:stretch\" data-reveal=\"0\"><div class=\"p-code ch5-code\"><div class=\"p-code-head\"><span>Before</span><span>c03-nested.before.json</span></div><pre><span style=\"display:block\">{</span><span style=\"display:block\">  &quot;user&quot;: { &quot;name&quot;: &quot;Lin&quot;, &quot;age&quot;: 20 },</span><span class=\"del\">  &quot;active&quot;: true</span><span style=\"display:block\">}</span></pre></div><div class=\"p-code ch5-code\"><div class=\"p-code-head\"><span>After</span><span>c03-nested.after.json</span></div><pre><span style=\"display:block\">{</span><span style=\"display:block\">  &quot;user&quot;: { &quot;name&quot;: &quot;Lin&quot;, &quot;age&quot;: 21 },</span><span class=\"add\">  &quot;role&quot;: &quot;student&quot;</span><span style=\"display:block\">}</span></pre></div></div><div class=\"p-box\" data-role=\"us\" data-reveal=\"2\" style=\"display:flex;flex-direction:column;justify-content:center;padding:16px 20px\"><span class=\"p-tag\" data-role=\"us\">请先判断</span><h3 style=\"font-size:24px;margin:4px 0 8px\">只拿 After 解析构图，图上找得到 <code>/active</code> 吗？</h3><p style=\"font-size:19px;color:var(--p-muted)\">找不到——它不在 After 里，单侧解析会直接丢失删除项</p></div></div><div class=\"p-bar is-light\" data-reveal=\"1\"><code>/active</code> 只存在于 <b>Before</b>；已批准规则要求它作为 <code>removed</code> 保留在合并图上（<code>REQ-008</code> · <code>AC-03</code>）</div><p class=\"source-note\">实际素材：docs/specs/fixtures/c03-nested.before.json / after.json</p>",
      "steps": [
        "嵌套素材 Before 与 After",
        "/active 只存在于 Before",
        "单侧构图会丢失删除项"
      ],
      "script": [
        "【操作提示｜停留课件 p12 第 1 步，指向左侧 Before 与 After 嵌套输入；不切窗口】\n\nBefore 里有 user 和 active，After 里改了 age、加了 role，删掉了 active。",
        "【操作提示｜推进第 2 步，指向底部 /active 说明条；不切窗口】\n\n注意 /active 这个字段：它只存在于改动前的 Before 里，改动后的 After 里根本没有它。",
        "【操作提示｜推进第 3 步，指向右侧判断框，停顿两秒；讲完进入 p13】\n\n先判断一下：JSON Crack 原本只解析一份 JSON 来构图，如果直接拿 After 去构图，这个被删掉的 /active 在图上哪里？答案很直接——它根本不会出现。而 REQ-008 要求删除节点必须标为 removed 留在合并图上。"
      ],
      "teaching": [],
      "source": "index.html#p12",
      "seconds": 90
    },
    {
      "id": "p13",
      "segment": "被删掉的字段",
      "label": "怎样在一张图上同时看见增删改",
      "title": "怎样在一张图上同时看见增删改？",
      "lead": "对照现有单侧构图与合并图映射，看 Before 独有节点与祖先路径怎样投影到同一份图数据。",
      "html": "<div class=\"p-pair\"><div data-reveal=\"0\"><div class=\"p-head\" style=\"margin-bottom:6px\"><h3 style=\"font-size:21px;margin:0\">现有单输入构图（只看 After）</h3><span class=\"p-chip\" data-role=\"gate\">/active 消失</span></div><ul class=\"p-tree ch5-tree\"><li><span class=\"p-path\">user</span><ul><li><span class=\"p-path\">name: Lin</span></li><li><span class=\"p-path\">age: 21</span></li></ul></li><li><span class=\"p-path\">role: student</span></li></ul></div><div class=\"p-join\" data-reveal=\"1\"><span>投影两侧</span><i class=\"p-arrow\"></i></div><div data-reveal=\"1\"><div class=\"p-head\" style=\"margin-bottom:6px\"><h3 style=\"font-size:21px;margin:0\">合并图数据（DiffGraph 消费）</h3><span class=\"p-chip\" data-role=\"ok\">保留四状态</span></div><ul class=\"p-tree ch5-tree\"><li class=\"is-open\"><span class=\"p-path\">user</span><span class=\"ch5-sym is-anc\">= unchanged · 下层有变化</span><ul><li><span class=\"p-path\">name: Lin</span></li><li class=\"is-target\"><span class=\"p-path\">age: 20 → 21</span><span class=\"ch5-sym is-chg\">~ changed</span></li></ul></li><li class=\"is-block\"><span class=\"p-path\">active: true</span><span class=\"ch5-sym is-rem\">− removed</span></li><li class=\"is-allow\"><span class=\"p-path\">role: student</span><span class=\"ch5-sym is-add\">+ added</span></li></ul></div></div><div class=\"p-bar\" data-reveal=\"2\">不改 <code>JSONCrackComponent</code> 原外壳，新建 <code>DiffGraph.tsx</code> 复用同一套节点与连边组件渲染合并图</div><p class=\"source-note\">NodeData 新增可选差异状态与 hasDiffDescendant 字段，缺省不传时单输入与 VS Code 端保持原样</p>",
      "steps": [
        "只看 After 会丢节点",
        "投影两侧生成合并图数据",
        "新建 DiffGraph 复用节点组件"
      ],
      "script": [
        "【操作提示｜停留课件 p13 第 1 步，指向左侧“只按 After 构图”；不切窗口】\n\n看左边的单侧构图：因为现有解析只为输入里存在的路径生成节点，即便差异模型算出了 /active 是 removed，只从 After 构图也一定会丢失这个节点。",
        "【操作提示｜推进第 2 步，指向中间箭头与右侧合并图结构树；不切窗口】\n\n再看右边我们要构造的合并图数据：把两侧投影成同一套节点和边，/active 从 Before 补回并标上 removed，/role 标为 added，/user/age 标为 changed，/user 容器保持 unchanged 并带上 下层有变化的 标记。",
        "【操作提示｜推进第 3 步，指向底部结论条；讲完进入 p14】\n\n工程落点上按 Plan 的设计：不改既有的 JSONCrackComponent.tsx 外壳，而是新建独立的 DiffGraph 组件，内部继续复用同一套 CustomNode 和 CustomEdge，在 NodeData 上新增可选状态字段并向下透传。"
      ],
      "teaching": [],
      "source": "index.html#p13",
      "seconds": 90
    },
    {
      "id": "p14",
      "segment": "被删掉的字段",
      "label": "本节检查到哪一步，才算映射做完",
      "title": "本节检查到哪一步，才算映射做完？",
      "lead": "对照 c06、c08、c03 三组真实素材，明确合并图子树保留、可见集合与上限判定的核对口径，并与网页界面交互划清边界。",
      "html": "<div class=\"ch5-case-grid\"><div class=\"ch5-case-card\" data-reveal=\"0\"><div class=\"ch5-case-head\"><span><code>c06</code> · 整棵对象删除</span><span class=\"ch5-case-tag is-rem\">子树全留</span></div><div class=\"ch5-case-json\"><div class=\"ch5-case-row\"><span class=\"ch5-case-side\">Before</span><span class=\"ch5-case-src\">{\"keep\":1, <span class=\"is-del\">\"cfg\":{\"host\":\"h\",</span><br><span class=\"is-del\">\"port\":80,\"tls\":{\"on\":true}}</span>}</span></div><div class=\"ch5-case-row\"><span class=\"ch5-case-side\">After</span><span class=\"ch5-case-src\">{\"keep\":1}</span></div></div><ul class=\"p-tree ch5-case-tree\"><li><span class=\"p-path\">keep: 1</span></li><li class=\"is-block\"><span class=\"p-path\">cfg</span><span class=\"ch5-sym is-rem\">− removed</span><ul><li class=\"is-block\"><span class=\"p-path\">host: \"h\", port: 80</span><span class=\"ch5-sym is-rem\">−</span></li><li class=\"is-block\"><span class=\"p-path\">tls: { on: true }</span><span class=\"ch5-sym is-rem\">−</span></li></ul></li></ul></div><div class=\"ch5-case-card\" data-reveal=\"0\"><div class=\"ch5-case-head\"><span><code>c08</code> · 整棵数组删除</span><span class=\"ch5-case-tag is-rem\">元素全留</span></div><div class=\"ch5-case-json\"><div class=\"ch5-case-row\"><span class=\"ch5-case-side\">Before</span><span class=\"ch5-case-src\">{\"keep\":1, <span class=\"is-del\">\"list\":[1,2,3]</span>}</span></div><div class=\"ch5-case-row\"><span class=\"ch5-case-side\">After</span><span class=\"ch5-case-src\">{\"keep\":1}</span></div></div><ul class=\"p-tree ch5-case-tree\"><li><span class=\"p-path\">keep: 1</span></li><li class=\"is-block\"><span class=\"p-path\">list</span><span class=\"ch5-sym is-rem\">− removed</span><ul><li class=\"is-block\"><span class=\"p-path\">[0]: 1</span><span class=\"ch5-sym is-rem\">−</span></li><li class=\"is-block\"><span class=\"p-path\">[1]: 2</span><span class=\"ch5-sym is-rem\">−</span></li><li class=\"is-block\"><span class=\"p-path\">[2]: 3</span><span class=\"ch5-sym is-rem\">−</span></li></ul></li></ul></div><div class=\"ch5-case-card\" data-reveal=\"1\"><div class=\"ch5-case-head\"><span><code>c03</code> · 只看变化可见集</span><span class=\"ch5-case-tag is-vis\">留祖先+删</span></div><div class=\"ch5-case-json\"><div class=\"ch5-case-row\"><span class=\"ch5-case-side\">Before</span><span class=\"ch5-case-src\">{\"user\":{\"name\":\"Lin\",\"age\":<span class=\"is-chg\">20</span>},<br><span class=\"is-del\">\"active\":true</span>}</span></div><div class=\"ch5-case-row\"><span class=\"ch5-case-side\">After</span><span class=\"ch5-case-src\">{\"user\":{\"name\":\"Lin\",\"age\":<span class=\"is-chg\">21</span>},<br><span class=\"is-add\">\"role\":\"student\"</span>}</span></div></div><ul class=\"p-tree ch5-case-tree\"><li class=\"is-open\"><span class=\"p-path\">user</span><span class=\"ch5-sym is-anc\">= unchanged · 下层有变化</span><ul><li class=\"is-dim\"><span class=\"p-path\">name: Lin</span><span class=\"p-note\">筛选隐藏</span></li><li class=\"is-target\"><span class=\"p-path\">age: 20 → 21</span><span class=\"ch5-sym is-chg\">~ changed</span></li></ul></li><li class=\"is-block\"><span class=\"p-path\">active: true</span><span class=\"ch5-sym is-rem\">− removed</span></li><li class=\"is-allow\"><span class=\"p-path\">role: student</span><span class=\"ch5-sym is-add\">+ added</span></li></ul></div></div><div class=\"p-box ch5-limit-bar\" data-role=\"tool\" data-reveal=\"2\"><span class=\"p-tag\" data-role=\"tool\" style=\"margin:0;font-size:15.5px;padding:4px 10px\">2 · 上限判定（参数 2000）</span><div class=\"ch5-limit-items\"><span><code>c19</code> 101 节点 <b class=\"is-ok\">✓ 正常构图</b></span><span><code>c17</code> 2102 节点 <b class=\"is-err\">✗ 超限</b></span><span><code>c18</code> 1901 + 150 <code>removed</code> = 2051 <b class=\"is-err\">✗ 必须判超限（REQ-025）</b></span></div></div><div class=\"p-bar ch5-p14-bar\" data-reveal=\"3\">本节只验<b>数据映射、可见集与超限判定</b>；状态符号定稿、网页开关与超限提示框留给后续任务</div><p class=\"source-note\">实际素材：docs/specs/fixtures/c06-object-removed.*、c08-array-removed.*、c03-nested.* 与 c17–c19</p>",
      "steps": [
        "c06 与 c08 被删子树全留",
        "c03 只看变化可见集合",
        "removed 计入上限判定",
        "界面提示与交互留后续任务"
      ],
      "script": [
        "【操作提示｜停留课件 p14 第 1 步，依次指向左侧 c06 与中间 c08 两张案例卡片；不切窗口】\n\n映射做完后，我们在图数据层核对两件事。第一件是合并图结构与「只看变化」的可见集合：先看左边 c06 和中间 c08，整棵被删掉的对象或数组子树，里面的子节点必须全部保留在图数据里，不能只留一个空壳。",
        "【操作提示｜推进第 2 步，指向右侧 c03 案例卡片的「只看变化」可见集合树；不切窗口】\n\n再看右边 c03 的「只看变化」可见集合：筛选时必须保留通向差异的必要祖先 /user 以及被删掉的 /active，只把完全未变化的 /user/name 隐藏掉。",
        "【操作提示｜推进第 3 步，指向中间「2 · 上限判定」横条中的 c19、c17 与 c18；不切窗口】\n\n第二是在数据层核对节点上限判定。把上限数值 2000 作为参数传给映射和 DiffGraph：c19 只有 101 个节点可以正常构图；c17 合并后 2102 个节点判超限；最关键是 c18，After 一侧只有 1901 个节点看似没超限，但算上 150 个 removed 节点一共 2051 个，必须判为超限。",
        "【操作提示｜推进第 4 步，指向底部任务边界条；讲完进入 p15】\n\n注意本节的边界：这里核对的是数据映射、可见集合和超限判定逻辑，状态符号的最终视觉样式、网页筛选开关和无外链超限提示框，留给后面两节完成。"
      ],
      "teaching": [],
      "source": "index.html#p14",
      "seconds": 120
    },
    {
      "id": "p15",
      "segment": "怎样发出请求",
      "label": "怎样只做图数据映射，不顺手改界面",
      "title": "怎样只做图数据映射，不顺手改界面？",
      "lead": "在架构图上锁定 DiffGraph 与可选字段改动，不碰原画布外壳与网页端。",
      "html": "<div class=\"ch5-arch\" data-reveal=\"0\"><div class=\"ch5-arch-chain\"><div class=\"ch5-arch-node is-done\" data-role=\"ok\"><div><div class=\"ch5-arch-top\"><span><code>src/diff/ · 无 React</code></span><span class=\"ch5-arch-badge\">✓ 已验证</span></div><h3>5.1 差异模型</h3></div><p>路径比较、null 视同缺失与 check-diff</p></div><div class=\"ch5-arch-node is-active\" data-role=\"us\"><div><div class=\"ch5-arch-top\"><span><code>DiffGraph + NodeData</code></span><span class=\"ch5-arch-badge\">本节实现</span></div><h3>5.2 合并图映射</h3></div><p>保留 removed、可见集与上限</p></div><div class=\"ch5-arch-node is-todo\" data-role=\"ctx\"><div><div class=\"ch5-arch-top\"><span><code>pages/diff + useDiff</code></span><span class=\"ch5-arch-badge\">后续任务</span></div><h3>5.3 双输入与错误</h3></div><p>独立路由、内存态与报错保留</p></div><div class=\"ch5-arch-node is-todo\" data-role=\"ctx\"><div><div class=\"ch5-arch-top\"><span><code>符号定稿 · AC-01~23</code></span><span class=\"ch5-arch-badge\">后续任务</span></div><h3>5.4 摘要 · 筛选 · 验收</h3></div><p>补齐摘要与筛选，走完三端 lint/build</p></div></div><div class=\"ch5-arch-guard\"><b>隔离保护（全程不动）：</b><span><code>parser.ts</code></span> · <span><code>JSONCrackComponent</code></span> · <span><code>pages/editor</code></span> · <span><code>features/editor</code></span> · <span><code>useFile / useJson</code></span></div></div><div class=\"ch5-2col\" style=\"display:grid;grid-template-columns:1fr 1.15fr;gap:14px;align-items:stretch\"><div class=\"p-box\" data-role=\"ctx\" data-reveal=\"1\" style=\"padding:10px 16px\"><div class=\"p-head\"><h3 style=\"font-size:21px\">扩展脚本 + 共享包构建</h3><span class=\"p-tag\" data-role=\"ctx\">怎么验</span></div><p style=\"font-size:18px;line-height:1.4\">扩展 <code>scripts/check-diff.ts</code> 断言 <code>c05</code>–<code>c08</code>、可见集与 <code>c17</code>–<code>c19</code>；跑共享包 <code>lint / build</code></p></div><div class=\"p-box\" data-role=\"agent\" data-reveal=\"2\" style=\"padding:10px 16px\"><div class=\"p-head\"><h3 style=\"font-size:21px\">新增 DiffGraph，不动原组件外壳</h3><span class=\"p-tag\" data-role=\"agent\">怎么派</span></div><p style=\"font-size:18px;line-height:1.4\"><code>NodeData</code> 增可选状态并在节点组件透传；上限由调用方传参，共享包不写死默认值（待 <b>5.4</b> 定稿符号形态）</p></div></div><div class=\"ch5-foot-dock\" data-reveal=\"2\"><div class=\"p-bar is-light\" style=\"font-size:18px;padding:7px 14px\">本节只落合并图映射、可见集与独立 DiffGraph，网页交互与状态符号定稿留给 5.3–5.4</div><details class=\"p-pop\"><summary>查看请求要素参考</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>TASK-02 Prompt 书写要素（完整短 Prompt 示例见 p16）</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div class=\"ch5-el-grid\"><div class=\"ch5-el-card\" data-role=\"ctx\"><div class=\"ch5-el-top\"><h4>① 规格入口与 5.1 衔接</h4><span class=\"p-chip\" data-role=\"ctx\">指准入口</span></div><p><b>写什么：</b>指到 <code>docs/specs/TASKS.md</code> 的 <code>TASK-02</code>、全程禁区与 <code>PLAN.md §2.1</code>，要求复用 5.1 差异模型并自查 <code>c03</code>、<code>c05</code>–<code>c08</code>、<code>c17</code>–<code>c19</code></p><p><b>为什么：</b>在 5.1 成果上增量推进，指准入口文档比在对话里复述映射细节省上下文，也不与规格打架</p></div><div class=\"ch5-el-card\" data-role=\"us\"><div class=\"ch5-el-top\"><h4>② 允许落点与单输入隔离</h4><span class=\"p-chip\" data-role=\"us\">锁死范围</span></div><p><b>写什么：</b>只改 <code>src/diff/**</code>、新增 <code>DiffGraph.tsx</code>、<code>types.ts</code> 为 <code>NodeData</code> 增可选状态并透传；<code>DiffGraph</code> 只从 <code>src/index.ts</code> 导出，保持 <code>src/diff/index.ts</code>（<code>./diff</code>）零 React 依赖；禁改 <code>parser.ts</code>、<code>JSONCrackComponent.tsx</code> 与 <code>apps/**</code></p><p><b>为什么：</b>保住 5.1 无 React 子入口与单输入 / VS Code 零影响，防止 Agent 顺手改原外壳或提前动网页端</p></div><div class=\"ch5-el-card\" data-role=\"agent\"><div class=\"ch5-el-top\"><h4>③ 合并图保留与阶段留白</h4><span class=\"p-chip\" data-role=\"agent\">划清阶段</span></div><p><b>写什么：</b>明确合并图保留 <code>removed</code> 与整棵被删子树、可见集保留必要祖先与删除项；同时交代符号定稿、筛选开关与超限弹窗留给 5.3–5.4</p><p><b>为什么：</b>防止只按 After 构图丢失删除项，也防止 Agent 越界提前把后续界面交互和样式一起做完</p></div><div class=\"ch5-el-card\" data-role=\"gate\"><div class=\"ch5-el-top\"><h4>④ 参数化上限与防漏计约束</h4><span class=\"p-chip\" data-role=\"gate\">防复用坑</span></div><p><b>写什么：</b>节点上限一律由函数与组件参数接收（共享包不写死默认值、不读环境变量），且节点计数必须把 <code>removed</code> 算进去（如 <code>c18</code> 达 <code>2051</code> 须判超限）</p><p><b>为什么：</b>避免共享包耦合 <code>apps/www</code> 环境配置，也防止漏算 <code>removed</code> 导致 <code>c18</code> 误判为未超限</p></div><div class=\"ch5-el-card is-wide\" data-role=\"ok\"><div class=\"ch5-el-top\"><h4>⑤ 扩展验证与回报证据</h4><span class=\"p-chip\" data-role=\"ok\">定死收口</span></div><p><b>写什么：</b>扩展 <code>scripts/check-diff.ts</code>（显式传参上限 <code>2000</code>）覆盖 <code>c05</code>–<code>c08</code>、可见集与 <code>c17</code>–<code>c19</code>，顺序跑通共享包 <code>lint</code> → <code>build</code> → <code>check-diff.ts</code>，回报 <code>git diff --stat</code> 与实测输出</p><p><b>为什么：</b>把「映射完成」落到节点/边数据断言、构建产物与禁区零改动证据上，直接衔接 <code>p17</code> 核对</p></div></div><p class=\"ch5-el-foot\">以上五项是组织 TASK-02 请求的书写要素，按自己仓库的文档章节号调整即可；具体发出的完整短 Prompt 原文见下一页 <code>p16</code></p></div></details></div>",
      "steps": [
        "锁定 DiffGraph 与可选字段边界",
        "扩展 check-diff 与共享包构建",
        "委托要素与参数化上限"
      ],
      "script": [
        "【操作提示｜停留课件 p15 第 1 步，指向架构图中点亮的 5.2 节点与底部六文件禁区；不切窗口】\n\n对照架构图锁定改动范围：我们在共享包 diff 目录新增映射和 DiffGraph.tsx，给 NodeData 加上可选的状态字段并在节点组件透传，状态符号的最终排版留待 5.4 定稿；既有 JSONCrackComponent.tsx 和 parser.ts 一律不动，网页端 apps/www 也暂不改动。",
        "【操作提示｜推进第 2 步，指向左下角验证卡片；不切窗口】\n\n根据 TASK-02 的规划，验证脚本直接扩展 scripts/check-diff.ts，覆盖 c05 到 c08 被删子树、可见集合，以及传参上限 2000 的 c17 到 c19，再跑通共享包的 lint 和 build。",
        "【操作提示｜推进第 3 步，指向右下角卡片并点开「查看请求要素参考」弹窗，扫过五项要素后收起；讲完进入 p16】\n\n组织 TASK-02 的 prompt 同样沿用 5.1 立下的五要素结构，重点写透本节三个关键点：第一，基于 5.1 差异模型增量改动，只碰 src/diff/ 和独立 DiffGraph.tsx，不动原有画布逻辑；第二，明确 合并图 保留 removed 节点 与 被删子树，同时明确不做 视觉符号 和 网页交互 等功能，这些留给 5.3 和 5.4 小节；第三，节点上限必须由参数传入，共享包里边不 hard code 默认值、不读环境变量，并且计数一定要把 removed 节点算进去。"
      ],
      "teaching": [],
      "source": "index.html#p15",
      "seconds": 90
    },
    {
      "id": "p16",
      "segment": "怎样发出请求",
      "label": "当前副本对得上起点吗？请求该怎么发出",
      "title": "当前副本对得上起点吗？请求该怎么发出？",
      "lead": "先核对 5.1 检查点与干净工作区，再用短指令把 Codex 指向 TASK-02 与关联规格，发完盯紧三个动工信号。",
      "html": "<div class=\"ch5-handoff\"><div class=\"ch5-handoff-card\" data-reveal=\"0\"><div><h3>切到实操 · TASK-02</h3><p>在 5.1 差异模型基线上构建合并图映射与 DiffGraph</p></div><div><span class=\"p-env\">5.1 已提交（ff7b7b54）</span><span class=\"p-env\">git status --short → 空</span><span class=\"p-env\">新开 Codex 会话</span></div><div class=\"ch5-handoff-note\">确认 5.1 <code>check-diff.ts</code> 13 组素材已绿，再增量推进映射层</div></div><div style=\"display:flex;flex-direction:column;gap:7px;min-width:0\"><div class=\"p-box\" data-role=\"agent\" data-reveal=\"1\" style=\"padding:8px 14px\"><div class=\"p-head\" style=\"margin-bottom:3px\"><h3 style=\"font-size:20px\">短指令结构（不复述规格正文）</h3><span class=\"p-tag\" data-role=\"agent\" style=\"font-size:16px;padding:4px 9px\">指向规格</span></div><p style=\"font-size:17px;line-height:1.34\"><b>指入口：</b>读 <code>TASKS.md</code> §0/§2/§5/§6，复用 5.1 模型并自查 <code>SPEC</code> / <code>ACCEPTANCE</code> / <code>PLAN</code> / <code>fixtures</code></p><p style=\"font-size:17px;line-height:1.34;margin-top:2px\"><b>补约束：</b><code>DiffGraph</code> 只从主入口导出保住 <code>./diff</code> 零 React；上限参数化；同步更新 <code>propsAreEqual</code></p><p style=\"font-size:17px;line-height:1.34;margin-top:2px\"><b>定命令：</b>扩展 <code>check-diff.ts</code> 覆 <code>c05</code>–<code>c08</code> 与 <code>c17</code>–<code>c19</code>，顺序跑 <code>lint</code> → <code>build</code> → <code>check-diff.ts</code></p></div><ol class=\"p-watch ch5-watch\" data-reveal=\"2\"><li><div>先读齐规格与现有节点组件再动工<small>通读 TASK-02、PLAN §2.1、5.1 diff 源码与 CustomNode/ObjectNode，不凭猜测写映射</small></div></li><li><div>只触碰共享包允许范围<small>改动落在 src/diff/**、DiffGraph.tsx 与节点透传，不碰 parser.ts、JSONCrackComponent 与 apps/**</small></div></li><li><div>守住无 React 入口与参数化上限<small>DiffGraph 不进 src/diff/index.ts；上限由参数接收且 c18（2051 含 removed）必判超限</small></div></li></ol></div></div><div class=\"ch5-foot-dock\" data-reveal=\"1\"><div class=\"p-bar is-light\">短指令靠 5.1 检查点与仓库规格兜底，不必把映射细节整段贴进对话</div><details class=\"p-pop\"><summary>查看完整 Prompt 原文</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>本次演练发送的 TASK-02 完整 Prompt（供参考）</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><p style=\"margin:0 0 8px\">按自己仓库里的任务章节与规则编号改写，以下为本次演练发出的完整短 Prompt</p><div class=\"p-code\"><div class=\"p-code-head\"><span>本次演练实际发出的 TASK-02 短 Prompt</span><span>按自己的 TASKS.md 章节号调整</span></div><pre style=\"white-space:pre-wrap;font-size:15.5px;line-height:1.55\">请阅读 docs/specs/TASKS.md 的 §0（全程禁止改动）、§2（TASK-02）、§5（Draft 边界）和 §6（非目标），并按 §2「输入」表自行查阅关联的 SPEC.md、ACCEPTANCE.md、PLAN.md、fixtures/README.md 与 index.json，以及 5.1 已实现的 packages/jsoncrack-react/src/diff/** 和 scripts/check-diff.ts。\n\n请**只完成 TASK-02（合并图映射与独立 DiffGraph 组件）**，严格遵守允许改动范围、禁止改动清单与完成标准，不引入任何新依赖或测试框架；状态标记的最终文字/符号样式留给 TASK-04，节点点击详情（REQ-034）与 apps/** 界面改动本轮不做。\n\n额外补充四点源码约束：\n1. 保持无 React 子入口（PLAN 风险 R-1）：纯逻辑合并图映射、可见集计算与上限判定从 packages/jsoncrack-react/src/diff/index.ts（&quot;./diff&quot;）导出；带 React 的 DiffGraph.tsx 只能从主入口 src/index.ts（&quot;.&quot;）导出，严禁进入 src/diff/index.ts，确保 dist/diff.js 保持零 React 依赖。\n2. 对齐节点口径与组件透传：节点数严格遵循 docs/specs/fixtures/README.md §1（对象标量属性作为父节点 NodeData.text 中的 NodeRow 行，不单独成节点；合并图节点数 = Before 侧节点数 + 仅 After 独有的 added 节点数）。给 NodeData 与 NodeRow 新增可选差异状态及 hasDiffDescendant 字段，不改变既有字段语义；在 CustomNode.tsx、ObjectNode.tsx、TextNode.tsx 透传可选状态时，统一从 nodeProps.properties 取完整 NodeData，并同步更新 ObjectNode.tsx / TextNode.tsx 的 propsAreEqual，确保不传差异字段时行为与改动前完全一致。\n3. 节点上限完全参数化：合并图映射函数与 DiffGraph 的上限数值必须由参数显式传入，共享包内不硬编码默认值、不读取环境变量；节点计数必须计入 removed 节点（c18-limit-removed 合并图 2051 节点在上限 2000 下必须判超限）。\n4. 增量扩展 packages/jsoncrack-react/scripts/check-diff.ts（保留 TASK-01 全部 13 组素材断言，继续直接导入构建产物 ../dist/diff.js 且只用 Node 原生可运行语法）：新增合并图节点/边断言（c05–c08 整棵增删子树保留、c03 与 c06「只看变化」可见集）与显式传参上限 2000 的上限断言（c19 正常构图、c17 与 c18 均判超限）；断言预期直接取自 fixtures/README.md、index.json 与 ACCEPTANCE.md，不要调用待测逻辑生成期望。\n\n完成后按顺序跑通：pnpm --filter jsoncrack-react lint、pnpm --filter jsoncrack-react build、node packages/jsoncrack-react/scripts/check-diff.ts，并附上 git diff --stat、git status --short --untracked-files=all 和命令实测输出。</pre></div></div></details></div>",
      "steps": [
        "核对 5.1 起点与新开会话",
        "用短指令指向规格发任务",
        "盯紧三个动工信号"
      ],
      "script": [
        "【操作提示｜停留课件 p16 第 1 步，指向左侧起点卡；切到终端核对 5.1 基线与干净工作区后切回课件】\n\nok 我们动手之前还是要确认下：确认仓库停在 5.1 提交后的干净基线，git status 为空，13 组模型校验已经跑通。接着新开一个干净的 Codex 会话，不带上一节的聊天包袱。",
        "【操作提示｜推进第 2 步，指向右侧上方短指令结构卡；点开底部「查看完整 Prompt 原文」展示要点，再切到 Codex 发送指令】\n\n来看这次发给 Codex 的 prompt，思路和 5.1 一样，只抓三层：第一，指入口，让它直接去读仓库里的任务清单、关联规格和上一节刚写好的差异模型；第二，补坑，把提前在源码里查到的几个雷区说清楚——别把带 React 的画布组件混进纯逻辑子入口、按现有节点口径透传可选状态、节点上限由外部传参且把删除节点算进去；第三，定收口，让它在原校验脚本上增量补齐新案例，并按顺序跑通检查和构建。完整原文放在弹窗里供参考，我们直接发给 Codex。\n\n【切换｜Codex】\n\n【操作提示｜直接发送本页弹窗中的 TASK-02 短 Prompt，不逐字照念】\n\n【切换｜回课件 p16】\n\n短指令不用逐条抄规格，也不用把代码细节全贴进对话，靠 5.1 检查点和仓库里的规格文件就能兜住方向。",
        "【操作提示｜推进第 3 步，指向右侧下方三条观察信号；切到 Codex 扫一眼读规格轨迹再切回课件，进入 p17】\n\n发完指令后，等待期间盯紧右下方三条信号：先看它有没有通读规格和现有节点组件再动手；再看改动是不是锁在共享包允许范围里，没有碰原画布外壳和网页端；最后看它有没有守住无 React 子入口和参数化上限，特别是带删除节点的超限案例必须拦住。"
      ],
      "repro": {
        "label": "跟做：核对起点并发出 TASK-02",
        "steps": [
          {
            "text": "核对工作区停在 5.1 完成提交且干净，确认 5.1 差异模型校验脚本全部通过。",
            "code": "git status --short --untracked-files=all && node packages/jsoncrack-react/scripts/check-diff.ts"
          },
          {
            "text": "新开一个 Codex 会话，参照本页「查看完整 Prompt 原文」按自己文档的章节编号组织并发送 TASK-02 请求。",
            "code": ""
          },
          {
            "text": "观察 Agent 是否先通读规格与节点组件源码，确认未碰禁区且 DiffGraph 未进入无 React 子入口。",
            "code": ""
          }
        ],
        "note": "章节号与编号按自己的 docs/specs/TASKS.md 调整，不必逐字照搬。"
      },
      "teaching": [],
      "source": "index.html#p16",
      "seconds": 90
    },
    {
      "id": "p17",
      "segment": "完成边界",
      "label": "怎样判断映射做到了完成边界",
      "title": "怎样判断映射做到了完成边界？",
      "lead": "不拿 Agent 的完成说明当验收：先查改动边界与无 React 入口，再看三段实测闭环，重点核对 c18 含 removed 判超限。",
      "html": "<div class=\"ch5-2col\" style=\"display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.06fr);gap:16px;align-items:stretch\"><div style=\"display:flex;flex-direction:column;gap:10px;min-width:0\"><div class=\"p-code ch5-code\" data-reveal=\"0\" style=\"font-size:15.5px;line-height:1.42\"><div class=\"p-code-head\"><span>① 改动边界（本次演练实测）</span><span>7 改 · 3 新 · 0 禁区</span></div><pre><span style=\"display:block\">M  src/types.ts (+18) · CustomNode / ObjectNode / TextNode</span><span style=\"display:block\">M  src/diff/index.ts · src/index.ts · check-diff.ts (+444)</span><span style=\"display:block\">?? src/diff/merged.ts · visible.ts（纯逻辑，./diff 导出）</span><span style=\"display:block\">?? src/diff/DiffGraph.tsx（带 React，仅主入口导出）</span><span class=\"add\">禁区核对：parser.ts / JSONCrackComponent / apps/** 零改动</span></pre></div><div class=\"p-box\" data-role=\"tool\" data-reveal=\"2\" style=\"padding:10px 14px\"><div class=\"p-head\" style=\"margin-bottom:4px\"><h3 style=\"font-size:20px\">③ 关键判据与下游回归</h3><span class=\"p-tag\" data-role=\"tool\">硬判据</span></div><p style=\"font-size:17.5px;line-height:1.42\"><code>c18</code> 含 150 个 <code>removed</code> 共 <b>2051 节点</b>判超限且不产图；<code>dist/diff.js</code> 零 React 依赖，<code>vscode</code> 构建与 <code>www lint</code> 全过</p></div></div><div class=\"p-term ch5-term\" data-reveal=\"1\"><span class=\"dim\"># ② 三段命令实测闭环（本次演练）</span><span class=\"cmd\">$ pnpm --filter jsoncrack-react lint</span><span class=\"warn\">首跑捕获 16 处 Prettier 格式错 → 格式化重跑 exit=0</span><span class=\"cmd\">$ pnpm --filter jsoncrack-react build</span><span class=\"ok\">24 modules · dist/diff.js + 纯逻辑 chunk（零 React）</span><span class=\"cmd\">$ node packages/jsoncrack-react/scripts/check-diff.ts</span><span class=\"ok\">✓ 13 模型 + 5 合并图 + 2 可见集 + 3 上限全过 (exit=0)</span></div></div><div class=\"ch5-foot-dock\" data-reveal=\"3\"><div class=\"p-bar is-light\">只看「已完成」不算数：<b>禁区零改动</b>、<b>子入口零 React</b>、<b>c18 判超限</b>与<b>三命令全绿</b>齐备才收口</div><details class=\"p-pop\"><summary>查看演练实测输出</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>本次演练实测输出记录（已脱敏）</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><p style=\"margin:0 0 8px\">文件拆分与实现细节可以不同，核对的是禁区零改动、./diff 零 React、被删子树保留及 c18 含 removed 判超限</p><div class=\"p-code\"><div class=\"p-code-head\"><span>git diff --stat · git status · 三命令与下游回归（本次演练）</span><span>已去除本机路径前缀</span></div><pre style=\"white-space:pre-wrap;font-size:14.5px;line-height:1.5\">===== git diff --stat =====\n packages/jsoncrack-react/scripts/check-diff.ts     | 444 ++++++++++++++++++++-\n .../jsoncrack-react/src/components/CustomNode.tsx  |  11 +-\n .../jsoncrack-react/src/components/ObjectNode.tsx  |   6 +\n .../jsoncrack-react/src/components/TextNode.tsx    |   9 +-\n packages/jsoncrack-react/src/diff/index.ts         |   6 +\n packages/jsoncrack-react/src/index.ts              |   6 +\n packages/jsoncrack-react/src/types.ts              |  18 +-\n 7 files changed, 490 insertions(+), 10 deletions(-)\n\n===== git status --short --untracked-files=all =====\n M packages/jsoncrack-react/scripts/check-diff.ts\n M packages/jsoncrack-react/src/components/CustomNode.tsx\n M packages/jsoncrack-react/src/components/ObjectNode.tsx\n M packages/jsoncrack-react/src/components/TextNode.tsx\n M packages/jsoncrack-react/src/diff/index.ts\n M packages/jsoncrack-react/src/index.ts\n M packages/jsoncrack-react/src/types.ts\n?? packages/jsoncrack-react/src/diff/DiffGraph.tsx\n?? packages/jsoncrack-react/src/diff/merged.ts\n?? packages/jsoncrack-react/src/diff/visible.ts\n\n===== 1) pnpm --filter jsoncrack-react lint =====\n# 首跑捕获 DiffGraph.tsx、merged.ts 共 16 处 Prettier 格式错 → 格式化修复后重跑：\n&gt; tsc -p tsconfig.build.json --noEmit &amp;&amp; eslint src &amp;&amp; prettier --check src\nAll matched files use Prettier code style!\n\n===== 2) pnpm --filter jsoncrack-react build =====\nvite v6.4.1 building for production...\n✓ 24 modules transformed.\ndist/index.css           3.35 kB │ gzip: 1.20 kB\ndist/diff.js             0.44 kB │ gzip: 0.28 kB\ndist/index-Cy5bBnA8.js  12.63 kB │ gzip: 3.56 kB\ndist/index.js           26.70 kB │ gzip: 7.57 kB\n✓ built in 136ms\n# dist/diff.js 与共享纯逻辑 chunk 经扫描确认零 React / reaflow 依赖\n\n===== 3) node packages/jsoncrack-react/scripts/check-diff.ts =====\n# 注：补强「超限不产出节点与边」断言后，未重编产物前曾立即拦下 4 条失败，重编后全绿：\n差异模型校验通过：13 个素材（AC-01~AC-13 的模型侧预期）\n合并图映射校验通过：5 个素材的节点/边（AC-03、AC-05~AC-08）\n  ✓ c03-nested（AC-03）合并图节点数 = 2\n  ✓ c05-object-added（AC-05）合并图节点数 = 3\n  ✓ c06-object-removed（AC-06）合并图节点数 = 3\n  ✓ c07-array-added（AC-07）合并图节点数 = 4\n  ✓ c08-array-removed（AC-08）合并图节点数 = 4\n只看变化可见集校验通过：2 个素材（AC-03、AC-06）\n  ✓ c03-nested（AC-03）可见路径 = 5 条\n  ✓ c06-object-removed（AC-06）可见路径 = 6 条\n节点上限校验通过：3 个素材（上限 2000 显式传入）\n  ✓ c19-limit-under（AC-19）合并图节点数 = 101，超限 = false\n  ✓ c17-limit-over（AC-17）合并图节点数 = 2102，超限 = true\n  ✓ c18-limit-removed（AC-18）合并图节点数 = 2051，超限 = true\n\n===== 4) 下游回归与禁区核验 =====\npnpm --filter vscode lint  → All matched files use Prettier code style!\npnpm --filter vscode build → Compiled successfully\npnpm --filter www lint     → All matched files use Prettier code style!\n禁区核对：src/parser.ts、src/JSONCrackComponent.tsx、apps/** 零改动</pre></div></div></details></div>",
      "steps": [
        "先查改动边界与禁区",
        "再看三段命令实测闭环",
        "核对 c18 判据与下游回归",
        "按四项硬证据收口"
      ],
      "script": [
        "【操作提示｜停留课件 p17 第 1 步，指向左上角改动边界卡；切到终端对照 git diff --stat 与 git status 后切回课件】\n\nCodex 汇报做完后，照样先核对改动边界，不直接信口头总结。看左上角本次实测结果：改动集中在共享包的映射层、节点状态透传、独立画布组件和校验脚本上，原有解析器、旧画布外壳和网页端一行没碰；纯逻辑映射继续留在无 React 子入口，带 React 的画布组件只走主入口，没有把两边混在一起。",
        "【操作提示｜推进第 2 步，指向右侧深色终端卡；按 lint、build、check-diff.ts 顺序对照实测输出】\n\n边界没越界，再看右侧三段命令闭环。第一条 lint 首跑抓出 16 处格式问题，格式化后重跑通过；第二条 build 正常产出无 React 的 diff 入口和共享纯逻辑分块，原主入口样式也没变；第三条跑扩展后的校验脚本，不仅 5.1 原来的 13 组模型全绿，新增的 5 组映射结构、2 组可见集和 3 组上限素材也全部通过。",
        "【操作提示｜推进第 3 步，指向左下角硬判据卡片；不切窗口】\n\n重点盯一下左下角这几个硬判据：最关键的 c18 算上 150 个删除节点一共 2051 个，脚本确认它判了超限而且不再产出图数据；同时验证了无 React 子入口干净无污染，另外顺手跑了插件端构建和网页端静态检查，确认共享包新增可选字段没有破坏现有用户。",
        "【操作提示｜推进第 4 步，指向底部结论条与演练输出弹窗；讲完进入 p18】\n\n四项硬证据齐备——禁区零改动、子入口零 React、c18 判超限、三段命令全绿，才算把映射任务收口。完整终端日志放在右下角弹窗里供对照。收口前再回头确认一个容易踩的核对误区：为什么只在 After 里找节点，永远验不出删除规则？我们看下一页。"
      ],
      "repro": {
        "label": "跟做：查边界并跑完映射验收",
        "steps": [
          {
            "text": "核对改动边界与未跟踪文件清单，确认 parser.ts、JSONCrackComponent.tsx 与 apps/** 零改动，且 DiffGraph 未进入无 React 子入口。",
            "code": "git diff --stat && git status --short --untracked-files=all"
          },
          {
            "text": "按顺序运行 lint、build 与扩展后的 check-diff.ts，确认 13 组模型、5 组映射、2 组可见集与 c17–c19 上限断言全过。",
            "code": "pnpm --filter jsoncrack-react lint && pnpm --filter jsoncrack-react build && node packages/jsoncrack-react/scripts/check-diff.ts"
          },
          {
            "text": "确认 c18-limit-removed（2051 节点）判超限且不产图，并做一轮下游回归检查确认未波及现有端。",
            "code": "pnpm --filter vscode lint && pnpm --filter www lint"
          }
        ],
        "note": "文件拆分不必和演练完全一致，重点是禁区零改动、./diff 零 React、removed 子树保留且 c18 判超限。"
      },
      "teaching": [],
      "source": "index.html#p17",
      "seconds": 120
    },
    {
      "id": "p18",
      "segment": "完成边界",
      "label": "只在 After 里找节点，为何验不出删除",
      "title": "只在 After 里找节点，为何验不出删除？",
      "lead": "对照错误的单侧核对与正确的合并图数据核对，守住本节的验收边界。",
      "html": "<div class=\"ch5-2col\" style=\"display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:stretch\"><div class=\"p-box\" data-role=\"gate\" data-reveal=\"0\" style=\"padding:16px 20px\"><div class=\"p-head\"><h3>只查 After 输入或单侧树</h3><span class=\"p-tag\" data-role=\"gate\">✗ 查不到删除</span></div><p style=\"font-size:19.5px\">被删字段的原始键值只来自 <b>Before</b>；在 After 里找不到节点，绝不能反推「删除项不必保留」</p></div><div class=\"p-box\" data-role=\"ok\" data-reveal=\"1\" style=\"padding:16px 20px\"><div class=\"p-head\"><h3>查映射产出的 NodeData / EdgeData</h3><span class=\"p-tag\" data-role=\"ok\">✓ 证据成立</span></div><p style=\"font-size:19.5px\">直接核实 <code>/active</code> 与被删子树节点存在、标为 <code>removed</code>，连边正确，且 <code>c18</code>（2051 节点）判为超限</p></div></div><div class=\"p-bar is-light\" data-reveal=\"2\">另一条边界：图数据能算出可见集合与超限结果 <b>不等于</b>「只看变化」界面和超限提示框已验收</div>",
      "steps": [
        "只查 After 为何失效",
        "核对映射节点、连边与上限",
        "数据就绪不等于界面已验收"
      ],
      "script": [
        "【操作提示｜停留课件 p18 第 1 步，指向左侧错误核对方式；停顿两秒】\n\n映射写完后，先做一个判断：如果只在 After 那份 JSON 里找节点，为什么永远没法核对删除规则？",
        "【操作提示｜推进第 2 步，指向右侧正确核对方式；不切窗口】\n\n因为被删节点的原始键值只存在于 Before。核对删除必须直接检查映射产出的 NodeData 和 EdgeData，确认 /active 和被删子树都在节点列表里、状态标为 removed，而且 c18 这类包含大量删除节点的案例确实被计入了上限。",
        "【操作提示｜推进第 3 步，指向底部提示条；讲完进入 p19】\n\n同时记住另一条边界：哪怕脚本里已经算对了可见集合和超限判定，也只证明底层数据达标，不能提前把网页端界面交互标成已验收。"
      ],
      "teaching": [],
      "source": "index.html#p18",
      "seconds": 90
    },
    {
      "id": "p19",
      "segment": "自检与交接",
      "label": "图数据算出了可见集合，哪种判断对",
      "title": "图数据算出了可见集合，哪种判断对？",
      "lead": "脚本已经确认映射数据能算出「只看变化」的可见节点集合，先判断该怎样记录验收状态。",
      "html": "<span class=\"p-pause\" data-reveal=\"0\">暂停 · 先自己判断，再看参考结论</span><div class=\"ch5-quiz-grid\"><div class=\"ch5-qcard\"><div class=\"ch5-qcard-head\"><span class=\"ch5-qcard-num\">1</span><p class=\"ch5-qcard-say\">直接把「只看变化」标记为验收通过，后面不用再查</p></div><span class=\"p-stamp\" data-role=\"gate\" data-reveal=\"1\">✗ 做法不对</span><div class=\"ch5-qcard-ans\" data-role=\"gate\" data-reveal=\"1\">不对。本节只验证了底层图数据结构，不能替代后续任务的开关交互与界面渲染走查</div></div><div class=\"ch5-qcard\"><div class=\"ch5-qcard-head\"><span class=\"ch5-qcard-num\">2</span><p class=\"ch5-qcard-say\">只确认图数据已具备筛选所需的祖先与状态信息，开关与网页走查留到 5.4</p></div><span class=\"p-stamp\" data-role=\"ok\" data-reveal=\"2\">✓ 做法正确</span><div class=\"ch5-qcard-ans\" data-role=\"ok\" data-reveal=\"2\">对。数据层核对只证明映射达标，端到端筛选体验要等 5.4 接上界面后再验收</div></div></div>",
      "steps": [
        "暂停比较两种判断",
        "判断一为什么错",
        "判断二为什么对"
      ],
      "script": [
        "【操作提示｜停留课件 p19 第 1 步，指向暂停提示与两张做法卡；停顿三秒】\n\n脚本已经验证图数据能算出筛选后的可见集合了。面对这个结果，下面两种做法哪一种对？先自己判断。",
        "【操作提示｜推进第 2 步，指向左侧卡片盖章与解析；不切窗口】\n\n做法一直接宣布「只看变化」验收通过。这把底层数据核对当成了用户界面验收，跳过开关交互和页面渲染检查，属于越界签收。",
        "【操作提示｜推进第 3 步，指向右侧卡片盖章与解析；讲完进入 p20】\n\n做法二只确认当前图数据已具备筛选所需的祖先和状态信息，把开关交互与端到端走查留到 5.4 界面接通后再验。每一层测试只为它实际覆盖的对象背书。"
      ],
      "teaching": [],
      "source": "index.html#p19",
      "seconds": 90
    },
    {
      "id": "p20",
      "segment": "自检与交接",
      "label": "带着什么进入 5.3",
      "title": "带着什么进入 5.3？",
      "lead": "共享包已经能产出带四种状态的合并图与 DiffGraph 组件，且原画布组件零改动。",
      "html": "<div class=\"p-sketch\" style=\"align-items:start\"><div data-reveal=\"0\"><h3 style=\"text-align:center\">本节核心判断</h3><div class=\"ch5-takeaway-card\"><span class=\"ch5-takeaway-pin\">记住这件事</span><p>删除节点来自 Before<br>两侧投影进同一份合并图<br>removed 节点必须计入上限</p></div></div><div data-reveal=\"1\"><h3>本节留下</h3><ul class=\"p-exits\" style=\"gap:10px\"><li class=\"is-pass\"><span>合并图映射、可见集计算与 <code>c17</code>–<code>c19</code> 上限断言</span></li><li class=\"is-pass\"><span>独立的 <code>DiffGraph.tsx</code> 与 <code>NodeData</code> 可选状态</span></li><li class=\"is-pass\"><span>原 <code>JSONCrackComponent</code> 零改动的构建结果</span></li></ul></div><div class=\"p-next\" data-reveal=\"2\"><h3>下一节 5.3</h3><div class=\"p-box\" data-role=\"us\"><h3>独立路由双输入与报错</h3><p>在 apps/www 新增 /diff 页面接入双输入，看一边出错时已有结果该怎么办</p></div></div></div>",
      "steps": [
        "核心判断",
        "本节留下的成果",
        "进入 5.3 双输入"
      ],
      "script": [
        "【操作提示｜停留课件 p20 第 1 步，指向左侧重点贴纸；不切窗口】\n\n小结一下 5.2：被删除的节点来自 Before，必须把两侧投影进同一份合并图数据，并且把 removed 节点计入节点数量上限。",
        "【操作提示｜推进第 2 步，指向中间“本节留下”清单；不切窗口】\n\n本节完成后，共享包里已经有了合并图映射、可见集计算、含 removed 上限断言的 check-diff.ts，以及对原画布组件零改动的独立 DiffGraph.tsx。",
        "【操作提示｜推进第 3 步，指向右侧下一节预告卡】\n\n现在核心计算、映射和合并图组件都准备好了，但网页端还只有单输入编辑器。下一节 5.3，我们在网页版新建独立的 /diff 路由接入双输入，看看一边输入写错时，已经算出来的结果该怎么办。"
      ],
      "teaching": [],
      "source": "index.html#p20",
      "seconds": 90
    }
  ],
  "segments": [
    {
      "label": "开篇",
      "seconds": 90
    },
    {
      "label": "被删掉的字段",
      "seconds": 300
    },
    {
      "label": "怎样发出请求",
      "seconds": 180
    },
    {
      "label": "完成边界",
      "seconds": 210
    },
    {
      "label": "自检与交接",
      "seconds": 180
    }
  ]
};
