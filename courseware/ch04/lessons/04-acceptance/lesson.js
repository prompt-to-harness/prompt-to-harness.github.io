window.lesson = {
  "title": "光靠文字规则，拿什么判对错",
  "chapter": "第 4 章 · SDD",
  "section": "04.04",
  "summary": "拿一组嵌套 JSON 手算一遍路径、状态和计数，写成能反复对账的例子，补齐一组覆盖，再让 Agent 起草第三份文档 Acceptance。",
  "scenes": [
    {
      "id": "p39",
      "segment": "开篇",
      "layout": "lesson-cover",
      "label": "光靠文字规则，拿什么判对错",
      "title": "光靠文字，拿什么判对错？",
      "lead": "这一节把定好的文字规矩变成能反复对账的例子和素材，写出文档 Acceptance。",
      "html": "<ol class=\"p-map\"><li class=\"is-done\"><b>4.1</b>接手工程</li><li class=\"is-done\"><b>4.2</b>形成 Brief</li><li class=\"is-done\"><b>4.3</b>批准 Spec</li><li class=\"is-now\"><b>4.4</b>写验收</li><li><b>4.5</b>拆任务</li><li><b>4.6</b>MCP 工具</li></ol><div class=\"ch4-layers\" data-reveal=\"1\"><div class=\"ch4-layer is-done\"><div class=\"ch4-layer-top\"><h3>Brief</h3><span class=\"ch4-layer-state\">✓</span></div><code>BRIEF.md</code></div><div class=\"ch4-layer is-done\"><div class=\"ch4-layer-top\"><h3>Spec</h3><span class=\"ch4-layer-state\">✓</span></div><code>SPEC.md</code></div><div class=\"ch4-layer is-lit\"><div class=\"ch4-layer-top\"><h3>Acceptance</h3><span class=\"ch4-layer-state\">本节</span></div><code>ACCEPTANCE.md</code></div><div class=\"ch4-layer is-todo\"><div class=\"ch4-layer-top\"><h3>Plan</h3><span class=\"ch4-layer-state\">后续</span></div><code>PLAN.md</code></div><div class=\"ch4-layer is-todo\"><div class=\"ch4-layer-top\"><h3>Tasks</h3><span class=\"ch4-layer-state\">后续</span></div><code>TASKS.md</code></div></div><div class=\"ch4-handoff\" data-reveal=\"2\"><div class=\"p-box is-soft\" data-role=\"ctx\"><span class=\"p-tag\" data-role=\"ctx\">4.3 接过来</span><h3>审过的 SPEC.md</h3><p>核心规矩 · 代价范围 · Open 问题去向</p></div><div class=\"ch4-arrow\" aria-hidden=\"true\"><i>→</i></div><div class=\"p-box\" data-role=\"us\"><span class=\"p-tag\" data-role=\"us\">4.4 要产出</span><ul class=\"ch4-mini-list\"><li>按规矩手算出来的嵌套例子</li><li><code>ACCEPTANCE.md</code>（Given–When–Then）</li><li>固定测试素材 <code>docs/specs/fixtures/</code></li></ul></div></div>",
      "steps": [
        "本章位置",
        "这一节补哪一层",
        "从自己的 Spec 开始"
      ],
      "script": [
        "【操作提示｜停留课件 p39 第 1 步，指向章节地图上的 4.4；不切窗口】\n\n上一节，我们把人拍板定下的规矩写进了 SPEC.md。",
        "【操作提示｜推进第 2 步，指向五层横向条里实心的 Acceptance】\n\n这一节补五层里的第三层：Acceptance。它专门回答：给一组输入，怎么判程序写得对不对。",
        "【操作提示｜推进第 3 步，指向右下方本节要产出卡片；讲完进入 p40】\n\n每个人的规则编号可能不太一样，先打开自己那份 Spec。这一节我们要产出 ACCEPTANCE.md 和固定测试素材。不过，Spec 里明明已经写了文字规则，为什么还要单独写验收？我们从一句看似很清楚的规矩看起。"
      ],
      "teaching": [],
      "source": "index.html#p39",
      "seconds": 90
    },
    {
      "id": "p40",
      "segment": "手工核算",
      "label": "这句话够不够",
      "title": "只显示变化，并统计差异数量",
      "lead": "这页拿「只显示变化并统计差异数量」这句规矩和一组嵌套 JSON 起头，说明光靠文字还不够，得先亲手算一遍答案。",
      "html": "<div class=\"p-box\" data-role=\"us\" data-reveal=\"0\" style=\"padding:10px 18px\"><span class=\"p-tag\" data-role=\"us\">一句规矩</span><h3 style=\"font-size:22px;margin:6px 0 0\">“只显示变化，并统计差异数量”</h3></div><style>#p40 .p40-trees{display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:stretch;min-width:0}#p40 .p40-trees>div{display:flex;flex-direction:column;min-width:0}#p40 .p40-trees .p-tree{flex:1;padding:8px 12px;font-size:17.5px;line-height:1.4}#p40 .p-tree li{padding:1px 0}#p40 .p-tree ul{padding-left:22px;margin-left:8px}@media(max-width:760px){body[data-mode=\"scroll\"] #p40 .p40-trees{grid-template-columns:minmax(0,1fr)}}</style><div class=\"ch4-split\" style=\"--cols:minmax(0,1.25fr) minmax(0,0.75fr);gap:18px;margin-top:12px\"><div class=\"p40-trees\" data-reveal=\"1\"><div><h3 style=\"font-size:18px;margin:0 0 6px\">Before</h3><ul class=\"p-tree\"><li><span class=\"p-path\">user</span><ul><li><span class=\"p-path\">name: Lin</span></li><li><span class=\"p-path\">age: 20</span></li></ul></li><li><span class=\"p-path\">active: true</span></li></ul></div><div><h3 style=\"font-size:18px;margin:0 0 6px\">After</h3><ul class=\"p-tree\"><li><span class=\"p-path\">user</span><ul><li><span class=\"p-path\">name: Lin</span></li><li><span class=\"p-path\">age: 21</span></li></ul></li><li><span class=\"p-path\">role: student</span></li></ul></div></div><div class=\"p-box\" data-role=\"us\" data-reveal=\"2\" style=\"display:flex;flex-direction:column;justify-content:center;padding:14px 18px\"><span class=\"p-tag\" data-role=\"us\">先自己算一下</span><h3 style=\"font-size:22px;margin:8px 0 0;line-height:1.38\">哪几处变了，各是什么状态？</h3><p style=\"margin:8px 0 0;font-size:18px;color:var(--p-muted)\">先停几秒想想，下一页对答案</p></div></div><p class=\"source-note\" style=\"margin-top:6px\">教学小例子，按已定规矩手算；JSON Diff 尚未实现</p>",
      "steps": [
        "一句规则",
        "一对结构树",
        "先自己判断"
      ],
      "script": [
        "【操作提示｜停留课件 p40 第 1 步，指向顶部“一句规矩”卡片】\n\n“只显示变化，并统计差异数量。”这句话听着挺清楚，可光靠这一句，程序跑出来的结果对不对，你还真判不出来。",
        "【操作提示｜推进第 2 步，指向左侧两棵结构树】\n\n咱们拿这组小的嵌套 JSON 试试看：Before 在左，After 在右，对照着看一眼两边有哪些字段不一样。",
        "【操作提示｜推进第 3 步，指向右侧“先自己算一下”卡片；留出几秒停顿，再进入 p41】\n\n先暂停几秒，照着 4.3 拍板的规矩自己算一遍：哪几处变了、各是什么状态、一共算几处差异？想好了咱们下一页对答案。"
      ],
      "teaching": [],
      "source": "index.html#p40",
      "seconds": 90
    },
    {
      "id": "p41",
      "segment": "手工核算",
      "label": "哪些地方变了",
      "title": "这组 JSON 里，哪几处变了？",
      "lead": "这页把刚才那组嵌套 JSON 的手算结果摊出来：一共 3 处直接差异，父节点 /user 只挂提醒标记带路，不算进总数。",
      "html": "<style>#p41 .p41-trees{display:grid;grid-template-columns:1fr 1fr;gap:12px;align-items:stretch;min-width:0}#p41 .p41-trees>div{display:flex;flex-direction:column;min-width:0}#p41 .p41-trees .p-tree{flex:1;padding:6px 10px;font-size:17px;line-height:1.35}#p41 .p-tree li{padding:1px 0}#p41 .p-tree ul{padding-left:20px;margin-left:6px}#p41 .p-matrix span{padding:5px 10px}@media(max-width:760px){body[data-mode=\"scroll\"] #p41 .p41-trees{grid-template-columns:minmax(0,1fr)}}</style><div class=\"ch4-split\" style=\"--cols:minmax(0,0.88fr) minmax(0,1.12fr);gap:16px;align-items:start\"><div class=\"p41-trees\" data-reveal=\"0\"><div><h3 style=\"font-size:18px;margin:0 0 6px\">Before</h3><ul class=\"p-tree\"><li><span class=\"p-path\">user</span><ul><li><span class=\"p-path\">name: Lin</span></li><li><span class=\"p-path\">age: 20</span></li></ul></li><li><span class=\"p-path\">active: true</span></li></ul></div><div><h3 style=\"font-size:18px;margin:0 0 6px\">After</h3><ul class=\"p-tree\"><li><span class=\"p-path\">user</span><ul><li><span class=\"p-path\">name: Lin</span></li><li><span class=\"p-path\">age: 21</span></li></ul></li><li><span class=\"p-path\">role: student</span></li></ul></div></div><div><div class=\"p-matrix\" style=\"grid-template-columns:minmax(0,0.9fr) minmax(0,1.15fr) minmax(0,1.1fr)\" data-reveal=\"0\"><div class=\"is-head\"><span>路径</span><span>状态</span><span>原因</span></div><div><span style=\"font-family:var(--p-mono);font-size:17px\">/user/age</span><span><span class=\"ch4-sym is-chg\">~ changed</span></span><span style=\"font-size:17.5px\">20 变成 21</span></div><div><span style=\"font-family:var(--p-mono);font-size:17px\">/active</span><span><span class=\"ch4-sym is-rem\">− removed</span></span><span style=\"font-size:17.5px\">只在 Before 里有</span></div><div><span style=\"font-family:var(--p-mono);font-size:17px\">/role</span><span><span class=\"ch4-sym is-add\">+ added</span></span><span style=\"font-size:17.5px\">只在 After 里有</span></div></div><div class=\"p-box is-soft\" data-role=\"ctx\" data-reveal=\"1\" style=\"padding:8px 12px;margin-top:8px\"><div style=\"display:flex;align-items:center;gap:8px;flex-wrap:wrap\"><span class=\"p-tag\" data-role=\"ctx\">/user</span><span class=\"ch4-sym is-anc\">▽ hasDiffDescendant</span><span class=\"ch4-sym is-nocnt\">不计入</span></div><p style=\"margin:5px 0 0;font-size:17.5px\">对象本身是 <code>unchanged</code>，只挂连带提醒标记带路，不计入总数</p></div></div></div><div class=\"p-bar\" data-reveal=\"2\" style=\"margin-top:8px\">直接差异一共 <b>3 处</b>（还没打开“只看变化”）</div><p class=\"source-note\" style=\"margin-top:4px\">按已定规矩手算；JSON Diff 尚未实现</p>",
      "steps": [
        "三条路径",
        "/user 怎么计",
        "共 3 处"
      ],
      "script": [
        "【操作提示｜停留课件 p41 第 1 步，从上到下指右侧表里的三行路径】\n\n来对一下答案：/user/age 从 20 变成 21，算 changed；/active 只在 Before 里有，算 removed；/role 只在 After 里有，算 added。",
        "【操作提示｜推进第 2 步，指向 /user 的说明卡】\n\n那 /user 呢？两边都是对象，它本身没有改，状态还是 unchanged；但因为下面有改动，给它挂个连带提醒标记 hasDiffDescendant 帮人带路，它不计入总数。",
        "【操作提示｜推进第 3 步，指向底部横条】\n\n所以直接差异一共是 3 处。注意，这是还没打开“只看变化”之前的手算结果。"
      ],
      "teaching": [],
      "source": "index.html#p41",
      "seconds": 90
    },
    {
      "id": "p42",
      "segment": "手工核算",
      "label": "筛选后计数变不变",
      "title": "“只看变化”留下了 /user，差异数变不变？",
      "lead": "这页看打开「只看变化」后的画面：没变的 /user/name 藏起来，/user 留着帮忙定位，但差异总数还是 3 处不变。",
      "html": "<style>#p42 .p-tree{padding:8px 14px;font-size:17px;line-height:1.38}</style><div class=\"ch4-split\" style=\"--cols:minmax(0,1.16fr) minmax(0,0.84fr)\"><div class=\"ch4-stack\"><div data-reveal=\"0\"><h3 style=\"font-size:19px;margin:0 0 8px\">只看变化（示意）</h3><ul class=\"p-tree\"><li class=\"is-open\"><span class=\"p-path\">user</span><span class=\"ch4-sym is-anc\">▽ 下面有变化</span><span class=\"ch4-sym is-nocnt\">保留定位</span><ul><li class=\"is-dim\"><span class=\"p-path\">name: Lin</span><span class=\"ch4-sym is-nocnt\">隐藏</span></li><li class=\"is-target\"><span class=\"p-path\">age: 20 → 21</span><span class=\"ch4-sym is-chg\">~ changed</span></li></ul></li><li class=\"is-block\"><span class=\"p-path\">active: true</span><span class=\"ch4-sym is-rem\">− removed</span></li><li class=\"is-allow\"><span class=\"p-path\">role: student</span><span class=\"ch4-sym is-add\">+ added</span></li></ul></div></div><div class=\"ch4-stack\"><div class=\"p-box\" data-role=\"us\" data-reveal=\"1\" style=\"padding:12px 16px\"><span class=\"p-tag\" data-role=\"us\">先自己判断</span><h3 style=\"font-size:21px;margin:8px 0 0\">图上留着 <code>/user</code>，差异数要不要从 3 变成 4？</h3></div><div class=\"p-box\" data-role=\"ok\" data-reveal=\"2\" style=\"padding:12px 16px\"><span class=\"p-tag\" data-role=\"ok\">✓ 不用，还是 3 处</span><p style=\"font-size:18px;margin:8px 0 0\">留着 <code>/user</code> 只是帮人顺着找到 <code>/user/age</code>，筛选前后计数规矩不变</p></div></div></div><p class=\"source-note\" style=\"margin-top:8px\">合并图为课程示意，JSON Diff 尚未实现</p>",
      "steps": [
        "筛选后留下什么",
        "先判断计数",
        "仍为 3"
      ],
      "script": [
        "【操作提示｜停留课件 p42 第 1 步，依次指合并图里留下的节点和被隐藏的 /user/name】\n\n接着打开“只看变化”。刚才那三条差异当然还留在图上；/user 为了给 /user/age 带路，也得留下；只有没变的 /user/name 藏起来。右边这张合并图还是咱们画的示意，功能还没写。",
        "【操作提示｜推进第 2 步，指向“先自己判断”问题卡；停顿数秒】\n\n现在考你一个小问题：筛选之后图上留着 /user，那差异总数要不要从 3 变成 4？",
        "【操作提示｜推进第 3 步，指向右下角结论卡；讲完进入 p43】\n\n不用，还是 3 处！留着 /user 只是帮人顺着找到 /user/age，筛选前后的计数规矩一模一样。"
      ],
      "teaching": [],
      "source": "index.html#p42",
      "seconds": 90
    },
    {
      "id": "p43",
      "segment": "写成验收",
      "label": "写成可核对的案例",
      "title": "怎么把刚才的手算，写成能反复对账的例子？",
      "lead": "这页把刚才的手算装进 Given–When–Then 模板：固定输入、操作和预期结果，写进 ACCEPTANCE.md 并把测试 JSON 存进 fixtures 目录。",
      "html": "<div class=\"ch4-2col-wide\" style=\"--cols:minmax(0,1.32fr) minmax(0,0.88fr);gap:14px;align-items:start\"><div class=\"ch4-gwt\" data-reveal=\"0\"><div class=\"ch4-gwt-row\"><span class=\"p-tag\" data-role=\"ctx\">Given · 给定</span><span style=\"font-size:18px\">刚才那组固定的 Before 和 After，“只看变化”先关着</span></div><div class=\"ch4-gwt-row\"><span class=\"p-tag\" data-role=\"tool\">When · 操作</span><span style=\"font-size:18px\">执行比较，再打开“只看变化”</span></div><div class=\"ch4-gwt-row\"><span class=\"p-tag\" data-role=\"ok\">Then · 预期</span><span style=\"font-size:17.5px\"><code>/user/age</code> 为 <code>changed</code>、<code>/active</code> 为 <code>removed</code>、<code>/role</code> 为 <code>added</code>；总数是 3 且筛选前后不变；<code>/user</code> 留着、<code>/user/name</code> 藏起</span></div></div><div class=\"ch4-stack\"><div class=\"p-box\" data-role=\"ctx\" data-reveal=\"1\"><span class=\"p-tag\" data-role=\"ctx\">写进哪份文档</span><h3 style=\"font-size:21px;margin:6px 0 4px\"><code>ACCEPTANCE.md</code></h3><p style=\"font-size:18px;margin:0\">编上 <code>AC-*</code> 号，指回自己 Spec 里的 <code>REQ-*</code></p></div><div class=\"p-box\" data-role=\"ctx\" data-reveal=\"2\"><span class=\"p-tag\" data-role=\"ctx\">固定素材放哪</span><h3 style=\"font-size:21px;margin:6px 0 4px\"><code>docs/specs/fixtures/</code></h3><p style=\"font-size:18px;margin:0\">把测试 JSON 存进仓库，别只写一句“结果应该正确”</p></div></div></div>",
      "steps": [
        "Given–When–Then",
        "编号和关联",
        "固定素材放哪里"
      ],
      "script": [
        "【操作提示｜停留课件 p43 第 1 步，指向左侧 Given–When–Then 三行】\n\n刚才这套手算不能只停在嘴上，得写下来让别人也能照着重测。把固定输入放在 Given，操作步骤放在 When，最后每条路径是什么状态、总数是多少、谁留谁藏全写进 Then——这就是一条可反复对账的 Acceptance 例子。",
        "【操作提示｜推进第 2 步，指向右上“写进哪份文档”卡片】\n\n写进 ACCEPTANCE.md 的每条例子，都要编一个 AC 号，并指回自己 Spec 里对应的 REQ 编号，这样以后哪条规则改了，立刻能找到受影响的验收。",
        "【操作提示｜推进第 3 步，指向右下“固定素材放哪”卡片】\n\n至于那对固定的 JSON 输入，别只糊弄一句“结果应该正确”，要真存进 docs/specs/fixtures/ 文件夹里，跟规格文档放在一起，以后谁来验都拿同一份输入测。"
      ],
      "teaching": [],
      "source": "index.html#p43",
      "seconds": 90
    },
    {
      "id": "p44",
      "segment": "写成验收",
      "label": "一条案例够不够",
      "title": "光靠这一个例子，能盖住全部规矩吗？",
      "lead": "这页盘点需要补齐的全部验收覆盖：除了嵌套例子，还要补上换序、数组、null、输错报错、节点上限、纯本地和界面可读这几类。",
      "html": "<style>#p44 .ch4-rule-card{padding:9px 13px;gap:6px}#p44 .ch4-rule-items{gap:5px}#p44 .ch4-rule-item{padding-top:5px}#p44 .ch4-rule-item span{font-size:17px;line-height:1.34}</style><div class=\"ch4-rule-groups\"><div class=\"p-box ch4-rule-card\" data-role=\"us\" data-reveal=\"0\"><span class=\"p-tag\" data-role=\"us\">1 · 正常比对</span><div class=\"ch4-rule-items\"><div class=\"ch4-rule-item\"><strong>相同与键换序</strong><span>差异数全为 0</span></div><div class=\"ch4-rule-item\"><strong>增删改与嵌套</strong><span>对状态、计数和筛选；整块增删只在根算 1 处</span></div><div class=\"ch4-rule-item\"><strong>数组按索引</strong><span><code>[10,20]</code> → <code>[5,10,20]</code>，2 处 changed + 1 处 added 共 3 处，不报移动</span></div></div></div><div class=\"p-box ch4-rule-card\" data-role=\"gate\" data-reveal=\"1\"><span class=\"p-tag\" data-role=\"gate\">2 · 边界、报错与上限</span><div class=\"ch4-rule-items\"><div class=\"ch4-rule-item\"><strong>类型与 null</strong><span>类型变化记 <code>changed</code>；<code>null</code> 按路径不存在处理并配专门例子</span></div><div class=\"ch4-rule-item\"><strong>非法输入</strong><span>指明 Before 还是 After 错，保留上次有效结果</span></div><div class=\"ch4-rule-item\"><strong>节点上限</strong><span>按 <code>dev:www</code> 的 2000 算，<code>removed</code> 计入；超限不画图，只提示图太大</span></div></div></div><div class=\"p-box ch4-rule-card\" data-role=\"ctx\" data-reveal=\"2\"><span class=\"p-tag\" data-role=\"ctx\">3 · 窄屏、可读与本地</span><div class=\"ch4-rule-items\"><div class=\"ch4-rule-item\"><strong>窄屏与非纯色</strong><span>360px 窄屏能用；状态必配文字或符号（键盘非必做）</span></div><div class=\"ch4-rule-item\"><strong>本地处理</strong><span>只查这次比较有没有把 JSON 发往网络</span></div></div></div></div><div class=\"p-bar\" data-reveal=\"3\" style=\"margin-top:4px\">前面几组过了还<b>不算验收完</b>：报错、上限、窄屏、非纯色和本地处理都得逐项过关</div>",
      "steps": [
        "常见案例",
        "类型、错误与上限",
        "窄屏与本地处理",
        "几个案例通过就算完成吗"
      ],
      "script": [
        "【操作提示｜停留课件 p44 第 1 步，指向第 1 张卡“正常比对”】\n\n不过，光靠这一个嵌套例子肯定盖不住全部规矩。咱们回到 Spec 分三组补齐：第一组看正常比对——相同输入和只改键顺序，总数都是 0；增删改和嵌套，整块增删只在根算 1 处；数组按索引比，10、20 变成 5、10、20 是两处 changed 加一处 added 共 3 处，不报移动。",
        "【操作提示｜推进第 2 步，指向第 2 张卡“边界、报错与上限”】\n\n第二组看边界、报错和上限：类型变了记 changed，字段值为 null 按路径不存在处理并配专门例子；输错了要分清 Before 还是 After 错、留着上次结果；节点上限按本地运行 pnpm dev:www 环境的 2000 算，注意 removed 节点也算在内，超限不画图只提示图太大。",
        "【操作提示｜推进第 3 步，指向第 3 张卡“窄屏、可读与本地”】\n\n第三组看界面和使用红线：360 像素手机窄屏要能操作，状态不能光靠颜色，必须配文字或符号；本地处理只查这次比较有没有把 JSON 发往网络，页面上别的不相干请求不算违反。",
        "【操作提示｜推进第 4 步，指向底部横条】\n\n问大家一个问题：以后写代码时，假如第一组的相同输入、键换序和数组例子全跑通了，能不能宣布功能验收通过？肯定不行！报错恢复、节点上限、窄屏、非纯色和本地处理，每一组都得拿各自例子测过才算。"
      ],
      "teaching": [],
      "source": "index.html#p44",
      "seconds": 120
    },
    {
      "id": "p45",
      "segment": "写成验收",
      "label": "让 Agent 起草验收",
      "title": "让 Agent 起草第三份文档：Acceptance",
      "lead": "这页说明起草 Acceptance 的请求要点：让 Agent 照着审过的 Spec 和手算边界，写出带编号对应关系的验收文档和固定素材，先不改代码。",
      "html": "<div class=\"ch4-delegation\"><div class=\"ch4-del-col\" data-reveal=\"0\"><div class=\"p-box ch4-del-card\" data-role=\"ctx\"><span class=\"p-tag\" data-role=\"ctx\" style=\"margin-bottom:2px;align-self:flex-start\">读哪些依据</span><div class=\"ch4-file-stack\"><div class=\"ch4-file-chip\" data-role=\"ctx\"><code>docs/specs/SPEC.md</code><span>已审过且已批准的 REQ-*</span></div><div class=\"ch4-file-chip\" data-role=\"ctx\"><code>p41–p44 手算</code><span>路径、状态、计数与 8 组边界</span></div></div><p class=\"ch4-del-note\">若发现规则前后打架，先回 4.3 把 Spec 审清楚</p></div></div><div class=\"ch4-contract\"><div class=\"ch4-contract-row\" data-key=\"依据与目标\" data-reveal=\"0\"><span class=\"ch4-contract-key\">依据与产出</span><span>按已审过的 <code>SPEC.md</code> 起草验收和固定素材</span></div><div class=\"ch4-contract-row\" data-key=\"案例写法\" data-reveal=\"1\"><span class=\"ch4-contract-key\">每条例子</span><span>Given / When / Then 固定，指回实际存在的 <code>REQ-*</code></span></div><div class=\"ch4-contract-row\" data-key=\"改动范围\" data-reveal=\"2\"><span class=\"ch4-contract-key\">范围与未定</span><span>只写文档和素材，不改代码；没定的交给人</span></div><div class=\"ch4-contract-row\" data-key=\"请求参考\" data-reveal=\"3\"><span class=\"ch4-contract-key\">按实际调整</span><span>打开真实文件抽查，别只听一句“已完成”</span></div></div><div class=\"ch4-del-col\"><div class=\"p-box ch4-del-card\" data-role=\"agent\" data-reveal=\"0\"><span class=\"p-tag\" data-role=\"agent\" style=\"margin-bottom:2px;align-self:flex-start\">请 Agent 起草</span><div class=\"ch4-file-stack\"><div class=\"ch4-file-chip\" data-role=\"agent\"><code>docs/specs/ACCEPTANCE.md</code><span>含 AC-* 与预期</span></div><div class=\"ch4-file-chip\" data-role=\"agent\"><code>docs/specs/fixtures/</code><span>固定测试 JSON 输入</span></div></div></div><div class=\"ch4-pop-dock\" data-reveal=\"3\"><span class=\"ch4-pop-dock-hint\">把 Spec 依据与范围写进请求，示例仅供参考</span><details class=\"p-pop\"><summary>示例：按实际 Spec 调整</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>请求表达示例</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><p style=\"margin:0 0 8px;font-size:17px\">按你自己的 Spec 与规则编号改写，下面先给简版表达方式，再附课堂演练时教师使用的完整 Prompt 供参考</p><div class=\"p-code\"><div class=\"p-code-head\"><span>请求示例（简版）</span></div><pre style=\"padding:12px 14px;white-space:pre-wrap;font-size:17px;line-height:1.55\">依据已审过的 docs/specs/SPEC.md 起草 docs/specs/ACCEPTANCE.md 和 docs/specs/fixtures/。\n每条案例写清固定输入、动作和预期，并关联实际存在的 REQ-*。\n只写规格和验收素材，不修改生产代码；尚未决定的行为留给人决定。</pre></div><p style=\"margin:12px 0 6px;font-size:17px\"><b>课堂演练时教师 Prompt（供参考）</b>：按自己的 Spec 编号与实际规则调整，不必逐字照抄</p><div class=\"p-code\"><div class=\"p-code-head\"><span>课堂演练时教师 Prompt（供参考）</span></div><pre style=\"padding:12px 14px;white-space:pre-wrap;font-size:15.5px;line-height:1.55\">请先阅读已经审过的 docs/specs/SPEC.md，根据其中已批准（Approved）的 32 条规则（REQ-001~REQ-031 与 REQ-038），起草 docs/specs/ACCEPTANCE.md，并在 docs/specs/fixtures/ 下保存固定素材与素材索引。同时建立实际存在的 REQ-* 与 AC-* 的对应关系。\n\n这一步只新建 docs/specs/ACCEPTANCE.md 和 docs/specs/fixtures/ 下的文件，不要修改生产代码，也不要修改 docs/specs/BRIEF.md、docs/specs/SPEC.md 或 docs/specs/sources/requirement-note.md。\n\n要求：\n1. 每条验收案例使用 Given–When–Then 写清固定输入、操作步骤和可核算的预期；JSON 路径统一用斜杠形式（例如 /user/age、/active、/role，根路径写成 /），不要混用点号写法。\n2. 每条案例关联 SPEC.md 中实际存在的 REQ-*，不要编造编号。一个案例可以同时核对多条规则。\n3. 只为 32 条 Approved 规则固定验收标准。6 条 Draft（REQ-032~REQ-037，如 1 与 1.0、本地存储、节点点击详情等）与 5 条 Deferred（REQ-039~REQ-043）单独列出留给人决定，不要自行补成标准答案，也不要改动状态。\n4. 纳入下面这对已经手算过的嵌套案例，并保存对应 fixture：\n   Before：{&quot;user&quot;:{&quot;name&quot;:&quot;Lin&quot;,&quot;age&quot;:20},&quot;active&quot;:true}\n   After：{&quot;user&quot;:{&quot;name&quot;:&quot;Lin&quot;,&quot;age&quot;:21},&quot;role&quot;:&quot;student&quot;}\n   预期按已批准规则核算：/user/age 为 changed、/active 为 removed、/role 为 added，/user 为 unchanged 且带 hasDiffDescendant 不计入差异数；直接差异共 3 处；开启“只看变化”后保留 /user、隐藏 /user/name、差异数仍为 3。\n5. 扩展到一组验收，覆盖全部 Approved 规则：\n   - 相同输入与只改对象键顺序（差异数都为 0）；\n   - 增删改与整棵对象或数组增删（只在根计 1 处，内部子节点仍逐个标为 added / removed）；\n   - 数组按索引比较：[10,20] → [5,10,20]（两处 changed、一处 added，共 3 处，不报告移动）；\n   - 类型变化（如 1 变成 &quot;1&quot; 统一记为 changed）与字段值为 null 等同于路径不存在（REQ-003），固定对应案例；\n   - 非法输入：分别验证 Before 出错、After 出错（保留上次有效结果），以及首次比较即出错（显示空状态和错误提示），改回合法输入后恢复正常比较；\n   - 窄屏与可辨认：360px 宽窗口中两侧输入、错误提示和结果都能操作与查看；每种状态除颜色外还有文字或符号（键盘操作未在 SPEC 批准，不写为必做组）；\n   - 本地处理：只核对本次比较和切换“只看变化”时，两份 JSON 内容没有因比较功能被发送到网络（页面上其他无关请求不视为违反）；\n   - 原有单输入链路兼容（REQ-038）：核对新增 JSON Diff 功能后，原有单份 JSON 输入与可视化查看保持可用。\n6. 节点上限案例按 pnpm dev:www 环境的 2000 核算，removed 节点也计入上限；准备低于上限与超过上限的可重现对照素材（写清节点数估算口径，不把行数直接当节点数），超过上限时只提示图太大、不渲染合并图，且不出现指向外部产品的升级链接。\n7. 在 ACCEPTANCE.md 中附上 REQ-* 与 AC-* 的覆盖对应表，检查全部 32 条 Approved 规则至少各有 1 条对应 AC-*，且每条 AC-* 都能指回需求并真正在核对那条行为。完成后运行 git status --short --untracked-files=all 给我看。</pre></div></div></details></div></div></div>",
      "steps": [
        "依据与产出",
        "案例怎么写",
        "范围与未决事项",
        "按实际组织请求"
      ],
      "script": [
        "【操作提示｜停留课件 p45 第 1 步，指向左栏“读哪些依据”和右上产出卡；不切窗口】\n\n思路理顺了，现在让 Agent 帮我们把这批例子落盘。发请求前先说清依据和产出：拿着上一节审好的 SPEC.md，起草 ACCEPTANCE.md，并在 fixtures 目录下存好固定素材。",
        "【操作提示｜推进第 2 步，指向中间“每条例子”】\n\n第二条说清例子怎么写：每条都要用 Given–When–Then 固定下输入、动作和预期，并且指回自己 Spec 里真正存在的 REQ 编号，不准它瞎编。",
        "【操作提示｜推进第 3 步，指向中间“范围与未定”】\n\n第三条划清范围：只准写验收文档和素材，一行生产代码都不许动；Spec 里还没定下来的 Draft 行为单独列出来留给人，别让 Agent 替你编成标准答案。",
        "【操作提示｜推进第 4 步，必要时点开右侧“请求表达示例”；切到 Codex，在 4.2 到 4.3 的同一会话中结合当前 Spec 组织起草请求；等待回复后切回课件进入 p46】\n\n具体怎么写请求，照着你自己的 Spec 来组织就行。点开页面右下角按钮，有简版示例和教师用的完整 Prompt 可以参考。确认要求都带上了，切到 Codex 接着同一个会话发出去。"
      ],
      "repro": {
        "label": "跟做：起草验收",
        "steps": [
          {
            "text": "打开自己在上一节审过的 SPEC.md，对照怎样写成案例、以及案例组那两页，整理要覆盖的已批准规则和仍未决定的问题。",
            "code": ""
          },
          {
            "text": "向 Agent 说明依据、目标文件和案例要求，按本次实际内容组织起草请求。只写规格和验收素材，不改生产代码。",
            "code": ""
          },
          {
            "text": "打开得到的 ACCEPTANCE.md 和 fixtures，按下一页的观察点抽查。",
            "code": ""
          }
        ],
        "note": "请求措辞和编号会因 Spec 不同而变化；没定的行为仍需人决定。"
      },
      "teaching": [],
      "source": "index.html#p45",
      "seconds": 120
    },
    {
      "id": "p46",
      "segment": "写成验收",
      "label": "验收文档审什么",
      "title": "验收文档写好了，怎么审？",
      "lead": "这页列出审 Acceptance 的三步抽查：核对嵌套例子是否和手算一致、边界报错能否照着重测、每条已批规则是否都配齐了验收。",
      "html": "<div class=\"ch4-review-grid\"><div class=\"p-box ch4-doc-outline\" data-role=\"ctx\" data-reveal=\"0\"><span class=\"p-tag\" data-role=\"ctx\" style=\"margin-bottom:0;align-self:flex-start\">ACCEPTANCE.md + fixtures/</span><div class=\"ch4-doc-card\"><code>docs/specs/ACCEPTANCE.md</code><p>Given/When/Then 清楚，指回实际的 REQ-*</p></div><div class=\"ch4-doc-card\"><code>docs/specs/fixtures/</code><p>输入输出固定能重现，路径写法前后一致</p></div><p class=\"ch4-del-note\">发现和规矩冲突，先回 4.3 把 Spec 审清</p></div><ol class=\"ch4-review-list\"><li data-reveal=\"0\"><span><b>抽查嵌套例子</b><small>路径、状态、计数和筛选是不是和手算一致</small></span></li><li data-reveal=\"1\"><span><b>抽查报错或边界</b><small>前置、动作和预期能不能照着重做一遍</small></span></li><li data-reveal=\"2\"><span><b>检查规则覆盖</b><small>每条已批规则都有对应 AC，且真在验那条行为</small></span></li></ol></div><div class=\"ch4-review-foot\" data-reveal=\"3\"><div class=\"p-bar is-light\">审完看 <b>git status</b>：新增只在 docs/specs/；本节不提交</div><details class=\"p-pop\"><summary>示例：路径与口径</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>一次实跑：路径写法和本地处理口径</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><p style=\"margin:0 0 10px;font-size:17px\">2026-11-10 备课实跑；以下是初稿和修改稿的摘录。每次生成的编号和内容可能不同</p><div class=\"ch4-2col\"><div class=\"p-box\" data-role=\"gate\"><span class=\"p-tag\" data-role=\"gate\">初稿</span><h3 style=\"font-size:20px\">路径和口径</h3><p>路径写成 <code>user.age</code></p><p>本地处理写成“没有因比较产生的请求”</p></div><div class=\"p-box\" data-role=\"us\"><span class=\"p-tag\" data-role=\"us\">修改后</span><h3 style=\"font-size:20px\">统一写法，收紧核对范围</h3><p>路径统一成 <code>/user/age</code>，根为 <code>/</code></p><p>只核对此次比较有没有把 JSON 内容发出去</p></div></div></div></details></div>",
      "steps": [
        "嵌套案例",
        "错误或边界",
        "覆盖检查",
        "修改并检查"
      ],
      "script": [
        "【操作提示｜停留课件 p46 第 1 步；切到编辑器打开 docs/specs/ACCEPTANCE.md 和对应的嵌套素材，对照前面的手算，再切回课件】\n\n验收起草完了，老规矩，先打开真实文件抽查，别光听它回一句“已完成”。第一步先翻到那组嵌套例子，路径、状态、计数和筛选结果，跟咱们前面手算的对一对，看有没有偏差。",
        "【操作提示｜推进第 2 步；切到一个错误或边界案例，核对前置、动作和预期，再切回课件】\n\n第二步再挑一个报错或边界例子，看看前置条件、操作步骤和预期写得够不够具体，换个人拿去能不能照着重做一遍。",
        "【操作提示｜推进第 3 步；对照自己的 Spec 和 ACCEPTANCE.md 的覆盖关系，再切回课件】\n\n第三步查覆盖表：Spec 里每条 Approved 规则是不是都有对应 AC，而且那条 AC 是不是真的在验那条行为，而不是走过场。",
        "【操作提示｜推进第 4 步；切到现场 ACCEPTANCE.md 和 fixtures/README.md，对照本次审查结果；在 Codex 中发送下方审查修改 Prompt、核对改后的文件并运行 git status；切回课件进入 p47】\n\n查出问题直接按条让 Codex 修。拿我们这次起草的验收文件来说，刚才抽查出三处要一起修掉：第一，ACCEPTANCE.md 开头写着不验收的内容“见第 4 节”，实际正文里是第 3 节，这是节号笔误；第二，AC-17 的预期里多加了一句“提示中可读出实际节点数或上限值”，但 SPEC 里只要求超限时提示图太大、不带外部升级链接，没强制显示具体数字，验收不能替 Spec 多加要求，这条要删掉；第三，fixtures/README.md 里写 c17、c18 有 4000 行上下，实际这两个文件只有 2000 行左右，按真实行数核实修正。我们把这三条修改意见发给 Codex。\n\n【切换｜Codex】\n\n【操作提示｜以下整段为本次审查修改 Prompt，不照念，直接复制发送给 Codex】\n\n请按以下 3 条审查意见修改 docs/specs/ACCEPTANCE.md 和 docs/specs/fixtures/README.md，只改这两个文件，不要修改 BRIEF.md、SPEC.md、其他素材文件或任何生产代码：\n1. 修正节号笔误：docs/specs/ACCEPTANCE.md 第 3 行写了“见第 4 节”，实际文末对应章节是“## 3. 本次不验收的范围”，请改为“见第 3 节”。\n2. 收紧 AC-17 的预期边界：docs/specs/ACCEPTANCE.md 中 AC-17 的 Then 第 4 条写了“提示中可读出实际节点数或上限值”，但 SPEC.md 的 REQ-026、REQ-027 只要求超限时“不渲染合并图、只提示图太大、不出现外部产品升级链接”，没有强制要求展示具体数字。请删去这条多出来的断言，不要在验收里替 Spec 加要求。\n3. 修正素材行数说明：docs/specs/fixtures/README.md 第 29 行写“c17 / c18 的 JSON 文件有 4000 行上下”，实际这几个文件只有 2000 行左右。请按文件实际行数核实后改成准确表述，保留“节点数 ≠ 行数”的说明。\n改完后汇总改动点，并运行 git status --short --untracked-files=all 给我看。\n\n【切换｜回课件 p46】\n\n改完记得回看一遍改动的地方。页面弹窗里放了备课时修路径写法和本地处理口径的例子供参考；你自己的结果和编号可能不同，没查出问题也不用硬改。如果发现验收和已批准的规矩打架，先回 4.3 把 Spec 审清楚。最后看一眼 git status，确保新增只在 docs/specs 下，这一节也先不提交。"
      ],
      "repro": {
        "label": "跟做：审查与修改",
        "steps": [
          {
            "text": "打开自己的 ACCEPTANCE.md 和固定素材，先抽查嵌套案例的路径、状态、计数和筛选，对照前面的手算。",
            "code": ""
          },
          {
            "text": "再抽一个错误或边界案例，看前置、动作和预期是否足以重做；再检查已批准规则是否都有对应案例。",
            "code": ""
          },
          {
            "text": "审出问题时，指出具体内容、对照依据、修改要求和范围，按实际情况交给 Agent 修改。回看修改处，再检查工作区。",
            "code": "git status --short --untracked-files=all"
          }
        ],
        "note": "实际问题和编号可能不同；没有审出问题时继续核对，不必编造修改。有冲突先回到上一节把规则审清楚。本节不提交。"
      },
      "teaching": [],
      "source": "index.html#p46",
      "seconds": 120
    },
    {
      "id": "p47",
      "segment": "自检与交接",
      "label": "哪段能当验收案例",
      "title": "这两段话，哪段能当验收标准？",
      "lead": "这页对比两段验收写法：只说「结果应该正确」没法测，写死具体路径、状态、差异数和显隐结果的，才算能反复复查的验收标准。",
      "html": "<span class=\"p-pause\" data-reveal=\"0\">暂停 · 先自己判断，再看参考结论</span><div class=\"ch4-quiz-grid\"><div class=\"ch4-qcard\"><div class=\"ch4-qcard-top\"><div class=\"ch4-qcard-id\"><span class=\"ch4-qcard-num\">1</span><span class=\"ch4-qcard-label\">第一段</span></div><span class=\"ch4-qcard-stamp\" data-role=\"gate\" data-reveal=\"1\">✗ 不能当</span></div><p class=\"ch4-qcard-say\">“比较这两份 JSON，筛选后结果应该正确。”</p><div class=\"ch4-qcard-ans\" data-role=\"gate\" data-reveal=\"1\"><b>不能当</b>：没写明哪几条路径、什么状态、差异数是几，谁也没法照着验</div></div><div class=\"ch4-qcard\"><div class=\"ch4-qcard-top\"><div class=\"ch4-qcard-id\"><span class=\"ch4-qcard-num\">2</span><span class=\"ch4-qcard-label\">第二段</span></div><span class=\"ch4-qcard-stamp\" data-role=\"ok\" data-reveal=\"2\">✓ 能当</span></div><p class=\"ch4-qcard-say\">“<code>/user/age</code> 为 <code>changed</code>，<code>/active</code> 为 <code>removed</code>，<code>/role</code> 为 <code>added</code>；差异数为 3，筛选前后不变；<code>/user</code> 留着，<code>/user/name</code> 藏起。”</p><div class=\"ch4-qcard-ans\" data-role=\"ok\" data-reveal=\"2\"><b>能当</b>：输入和动作对上以后，任何人都能按同样条件复查一遍<br><a href=\"#p43\">回看怎么写例子</a></div></div></div>",
      "steps": [
        "两段文字",
        "第一段",
        "第二段"
      ],
      "script": [
        "【操作提示｜停留课件 p47 第 1 步，指向暂停标记和两段文字；停顿数秒】\n\n停下来考考自己：屏幕上有两段话，哪一段才能真正拿来当验收标准？",
        "【操作提示｜推进第 2 步，指向第 1 段的参考判断】\n\n第一段只说“比较这两份 JSON，筛选后结果应该正确”。哪几条路径、什么状态、差异数是几全没写，测的人根本没法判，不能当。",
        "【操作提示｜推进第 3 步，指向第 2 段的参考判断】\n\n第二段把每条路径的状态、总数 3 且筛选不变、谁留谁藏写得明明白白。输入和动作对上以后，任何人都能按同样条件复查一遍，这段才算合格。"
      ],
      "teaching": [],
      "source": "index.html#p47",
      "seconds": 90
    },
    {
      "id": "p48",
      "segment": "自检与交接",
      "label": "小结",
      "title": "这一节我们留下了什么",
      "lead": "这页收尾 4.4：盘点手算对过的 ACCEPTANCE.md、固定素材和对应表，总结用固定输入和预期来判对错的习惯。",
      "html": "<div class=\"p-sketch\" style=\"align-items:start\"><div data-reveal=\"0\"><h3 style=\"text-align:center\">一个习惯</h3><div class=\"ch4-takeaway-card\"><span class=\"ch4-takeaway-pin\">KEY</span><p>固定输入<br>固定动作和预期<br>谁测都一个结果</p></div></div><div data-reveal=\"1\"><h3>这一节留下</h3><ul class=\"p-exits\" style=\"gap:10px\"><li class=\"is-pass\"><span>手算对过的 ACCEPTANCE.md</span></li><li class=\"is-pass\"><span>固定素材 docs/specs/fixtures/</span></li><li class=\"is-pass\"><span>REQ-* 和 AC-* 的对应表</span></li></ul></div><div class=\"p-next\" data-reveal=\"2\"><h3>下一节</h3><div class=\"p-box\" data-role=\"us\"><h3>4.5 都定清楚了，为什么不一次写完？</h3><p>定代码改法、拆小任务，最后一起提交</p></div></div></div>",
      "steps": [
        "一个判断",
        "留下的",
        "下一节"
      ],
      "script": [
        "【操作提示｜停留课件 p48 第 1 步，指向左侧重点贴纸卡】\n\n回到开头的问题：光靠文字规则，拿什么判对错？靠的就是固定输入、固定动作和固定预期，谁来测都只有一个结果。",
        "【操作提示｜推进第 2 步，指向“这一节留下”】\n\n这一节我们在仓库里留下了手算对过的 ACCEPTANCE.md、存进 fixtures 的固定素材，还有一条条对上的 REQ 和 AC 关系表。Spec 里还没定的规矩，继续留给人决定。",
        "【操作提示｜推进第 3 步，指向下一节卡片】\n\n需求、规矩和验收例子都备齐了，为什么不直接让 AI 一把把功能全写完？下一节 4.5，我们就来定怎么改代码、怎么拆任务，最后把这整套规格一起提交。"
      ],
      "teaching": [],
      "source": "index.html#p48",
      "seconds": 90
    }
  ],
  "segments": [
    {
      "label": "开篇",
      "seconds": 90
    },
    {
      "label": "手工核算",
      "seconds": 270
    },
    {
      "label": "写成验收",
      "seconds": 450
    },
    {
      "label": "自检与交接",
      "seconds": 180
    }
  ]
};
