window.lesson = {
  "title": "字段删掉了，结果图上怎样看见它",
  "chapter": "第 5 章 · SDD",
  "section": "05.02",
  "summary": "从 c03 嵌套例子里被删掉的字段出发，看清只拿 After 画图为什么会丢，再把两侧拼进独立合并图组件并验通结构、只看变化与节点上限",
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
      "label": "字段删掉了，图上怎么看见它",
      "title": "删掉的字段，图上怎么看？",
      "lead": "5.1 算出了差异数据；这一节把它们变成图，让删掉的字段也能看见",
      "html": "<ol class=\"p-map\"><li class=\"is-done\"><b>5.1</b>差异模型</li><li class=\"is-now\"><b>5.2</b>合并图</li><li><b>5.3</b>双输入</li><li><b>5.4</b>整体验收</li><li><b>5.5</b>可带走的招数</li></ol><div class=\"ch5-cover-grid\"><div class=\"p-box is-soft\" data-role=\"ctx\" data-reveal=\"1\"><span class=\"p-tag\" data-role=\"ctx\">5.1 已就位</span><h3>按路径算好的差异数据</h3><p>已经能算出增删改和总数，但还没法直接交给画布去画</p></div><div class=\"ch5-cover-arrow\" data-reveal=\"2\" aria-hidden=\"true\"><svg viewBox=\"0 0 46 22\" width=\"46\" height=\"22\"><defs><marker id=\"ch5-cov-arr-2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#243042\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.08s\" d=\"M 3 11 L 37 11\" fill=\"none\" stroke=\"#243042\" stroke-width=\"3\" stroke-linecap=\"round\" marker-end=\"url(#ch5-cov-arr-2)\"/></svg></div><div class=\"p-box\" data-role=\"us\" data-reveal=\"2\"><span class=\"p-tag\" data-role=\"us\">5.2 做完留下</span><ul class=\"ch5-mini-list\"><li>合并图生成、只看变化筛选，外加含 <code>removed</code> 的上限检查</li><li>不动老画布，新建独立的 <code>DiffGraph.tsx</code></li><li>加完新案例的 <code>check-diff.ts</code> 和 <code>lint / build</code> 全绿</li></ul></div></div>",
      "steps": [
        "本章位置",
        "5.1 已就位",
        "5.2 做完留下"
      ],
      "script": [
        "【操作提示｜停留课件第 1 页第 1 步，指向顶部五节路线图的 5.2；不切窗口】\n\n上一节我们算出了新增、删除和修改，不过它们现在还只是内存里的数据，JSON Crack 还不能直接拿去画图。",
        "【操作提示｜推进第 2 步，指向左侧“5.1 已就位”卡片；不切窗口】\n\n动手之前先确认一下起点：当前还在同一条分支上，13 组老检查全绿。打开仓库里的合并图任务和 PLAN 第 2.1 节的设计方案，在我的文档里这一步叫 TASK-02。",
        "【操作提示｜推进第 3 步，指向右侧“5.2 做完留下”卡片；讲完进入下一页】\n\n这一节做完，我们要把算出来的差异拼成一张合并图，搭出独立的 DiffGraph 画布，再把节点上限检查接进来。那被删掉的字段，画图时怎么才能看见它？我们看仓库里 c03 这组嵌套例子。"
      ],
      "teaching": [],
      "source": "index.html#p11",
      "seconds": 90
    },
    {
      "id": "p12",
      "segment": "被删的字段",
      "label": "只拿 After 画图，被删的字段去哪了",
      "title": "只拿 After 画图，被删的字段去哪了？",
      "lead": "看 c03 这组嵌套例子：只在 Before 里的 /active，按老办法画图会怎样",
      "html": "<div class=\"ch5-keep-lit ch5-p12-grid\"><div style=\"display:flex;flex-direction:column;gap:10px;min-width:0\"><div class=\"ch5-p12-pair\" data-reveal=\"0\"><div class=\"p-code ch5-code\"><div class=\"p-code-head\"><span>Before</span><span>c03-nested</span></div><pre><span style=\"display:block\">{</span><span style=\"display:block\">  &quot;user&quot;: { &quot;name&quot;: &quot;Lin&quot;, &quot;age&quot;: 20 },</span><span class=\"del\">  &quot;active&quot;: true</span><span style=\"display:block\">}</span></pre></div><div class=\"p-code ch5-code\"><div class=\"p-code-head\"><span>After</span><span>c03-nested</span></div><pre><span style=\"display:block\">{</span><span style=\"display:block\">  &quot;user&quot;: { &quot;name&quot;: &quot;Lin&quot;, &quot;age&quot;: 21 },</span><span class=\"add\">  &quot;role&quot;: &quot;student&quot;</span><span style=\"display:block\">}</span></pre></div></div><div class=\"p-bar is-light\" data-reveal=\"1\" style=\"font-size:18.5px;padding:8px 14px\"><code>/active</code> 只在左边的 <b>Before</b> 里有，右边的 <b>After</b> 里已经没它了</div></div><div data-reveal=\"2\" style=\"display:flex;align-items:center;justify-content:center\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 34 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p12-mid\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.08s\" d=\"M 2 11 L 26 11\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p12-mid)\"/></svg></div><div data-reveal=\"2\"><svg class=\"ch5-svg-stage\" viewBox=\"0 0 360 220\" role=\"img\" aria-label=\"只拿 After 画图，user 和 role 能画出来，active 直接丢了\"><g filter=\"url(#p-rough)\"><rect x=\"6\" y=\"6\" width=\"348\" height=\"208\" rx=\"12\" fill=\"#FFFDF7\" stroke=\"#9C8B66\" stroke-width=\"2.2\"/></g><text x=\"20\" y=\"32\" style=\"font-family:var(--p-body)\" font-size=\"16\" font-weight=\"700\" fill=\"#243042\">老办法：只拿 After 画图</text><rect x=\"20\" y=\"48\" width=\"146\" height=\"44\" rx=\"8\" fill=\"#E8EAEE\" stroke=\"#243042\" stroke-width=\"1.8\"/><text x=\"93\" y=\"75\" text-anchor=\"middle\" style=\"font-family:var(--p-mono)\" font-size=\"15\" font-weight=\"700\" fill=\"#243042\">user (age: 21)</text><rect x=\"190\" y=\"48\" width=\"148\" height=\"44\" rx=\"8\" fill=\"#E3F2E6\" stroke=\"#15803D\" stroke-width=\"1.8\"/><text x=\"264\" y=\"75\" text-anchor=\"middle\" style=\"font-family:var(--p-mono)\" font-size=\"15\" font-weight=\"700\" fill=\"#11652F\">role: \"student\"</text><rect x=\"20\" y=\"114\" width=\"168\" height=\"46\" rx=\"8\" fill=\"#FCE6DD\" stroke=\"#D9481C\" stroke-width=\"2\" stroke-dasharray=\"6 4\"/><text x=\"104\" y=\"142\" text-anchor=\"middle\" style=\"font-family:var(--p-mono);text-decoration:line-through\" font-size=\"15\" fill=\"#A8350F\">active: true</text><g class=\"ch5-stamp-drop\" style=\"--delay:0.15s\"><rect x=\"202\" y=\"114\" width=\"136\" height=\"46\" rx=\"10\" fill=\"#FCE6DD\" stroke=\"#D9481C\" stroke-width=\"2.2\"/><text x=\"270\" y=\"143\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"17\" font-weight=\"700\" fill=\"#A8350F\">✗ 直接丢了</text></g><text x=\"20\" y=\"194\" style=\"font-family:var(--p-body)\" font-size=\"14.5\" font-weight=\"700\" fill=\"#6E6043\">REQ-008 要求：删掉的要标 removed 留在图上</text></svg></div></div><p class=\"source-note\">实际例子：docs/specs/fixtures/c03-nested.before.json / after.json</p>",
      "steps": [
        "看清 c03 嵌套输入",
        "/active 只在 Before 里",
        "只拿 After 画图会直接丢失它"
      ],
      "script": [
        "【操作提示｜停留课件第 2 页第 1 步，指向左侧 Before 与 After 两份 JSON；不切窗口】\n\n看左边 c03 这组输入：Before 里有 user 和 active，After 里把 age 改成了 21、加了一个 role，顺手把 active 删掉了。",
        "【操作提示｜推进第 2 步，指向高亮连线与 /active 标记；不切窗口】\n\n盯住 /active 这个字段：它只在改动前的 Before 里出现，改动后的 After 里已经没它了。",
        "【操作提示｜推进第 3 步，指向右侧“只拿 After 画图”小图与落下的红章；讲完进入下一页】\n\n你想想看：JSON Crack 原来每次只拿一份 JSON 去画图。如果直接拿 After 去画，图上根本找不到 /active，直接就丢了。而第 4 章的规则 REQ-008 明确写着：删掉的字段必须标成 removed 留在图上。"
      ],
      "teaching": [],
      "source": "index.html#p12",
      "seconds": 90
    },
    {
      "id": "p13",
      "segment": "被删的字段",
      "label": "怎么在一张图里同时看见增、删、改",
      "title": "怎么在一张图里同时看见增、删、改？",
      "lead": "把两边拼成同一份图数据，再新建一个独立画布组件，老画布一行不动",
      "html": "<div class=\"ch5-keep-lit\" style=\"display:flex;flex-direction:column;gap:10px\"><div class=\"p-pair\"><div data-reveal=\"0\"><div class=\"p-head\" style=\"margin-bottom:5px\"><h3 style=\"font-size:20px;margin:0\">老办法（只看 After）</h3><span class=\"p-chip\" data-role=\"gate\">/active 丢了</span></div><ul class=\"p-tree ch5-tree\"><li><span class=\"p-path\">user</span><ul><li><span class=\"p-path\">name: Lin</span></li><li><span class=\"p-path\">age: 21</span></li></ul></li><li><span class=\"p-path\">role: student</span></li><li style=\"border:1.5px dashed #D9481C;border-radius:6px;padding:2px 8px;margin-top:4px;background:#FCE6DD;color:#A8350F\"><span style=\"text-decoration:line-through\">active: true</span> · <b>找不到了</b></li></ul></div><div class=\"p-join\" data-reveal=\"1\"><span>拼合两边</span><svg class=\"ch5-flow-svg\" viewBox=\"0 0 68 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p13-join\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#0F8A7A\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.08s\" d=\"M 2 11 L 60 11\" fill=\"none\" stroke=\"#0F8A7A\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p13-join)\"/></svg></div><div data-reveal=\"1\"><div class=\"p-head\" style=\"margin-bottom:5px\"><h3 style=\"font-size:20px;margin:0\">新合并图（DiffGraph 来画）</h3><span class=\"p-chip\" data-role=\"ok\">四种状态都在</span></div><ul class=\"p-tree ch5-tree\"><li class=\"is-open\"><span class=\"p-path\">user</span><span class=\"ch5-sym is-anc\">= unchanged · 下层有变化</span><ul><li><span class=\"p-path\">name: Lin</span></li><li class=\"is-target\"><span class=\"p-path\">age: 20 → 21</span><span class=\"ch5-sym is-chg\">~ changed</span></li></ul></li><li class=\"is-block\"><span class=\"p-path\">active: true</span><span class=\"ch5-sym is-rem\">− removed</span></li><li class=\"is-allow\"><span class=\"p-path\">role: student</span><span class=\"ch5-sym is-add\">+ added</span></li></ul></div></div><div class=\"ch5-p12-pair\" data-reveal=\"2\"><div class=\"p-box is-soft\" data-role=\"gate\" style=\"padding:9px 14px\"><span class=\"p-tag\" data-role=\"gate\" style=\"font-size:14.5px;padding:3px 9px;margin-bottom:4px\">老画布一行不动</span><p style=\"font-size:17px;line-height:1.36\"><code>JSONCrackComponent</code> 原封不动，单输入和 VS Code 端照常跑</p></div><div class=\"p-box\" data-role=\"ok\" style=\"padding:9px 14px\"><span class=\"p-tag\" data-role=\"ok\" style=\"font-size:14.5px;padding:3px 9px;margin-bottom:4px\">新建 DiffGraph.tsx</span><p style=\"font-size:17px;line-height:1.36\">复用同一套节点组件，只给 <code>NodeData</code> 加两个可选状态字段</p></div></div></div>",
      "steps": [
        "只看 After 会丢掉 /active",
        "拼合两边把删掉的补回图里",
        "老画布不动，新建独立 DiffGraph"
      ],
      "script": [
        "【操作提示｜停留课件第 3 页第 1 步，指向左侧“只看 After 画图”树；不切窗口】\n\n对照一下左边：只拿 After 去画树，user 和 role 都在，/active 那一块是空的，已经丢了。",
        "【操作提示｜推进第 2 步，顺着“拼合两边”箭头指向右侧合并图树；不切窗口】\n\n所以这一步要做的，就是把 Before 和 After 拼到同一套图数据里：/active 从左边补回来，标上 removed；/role 标上 added；/user/age 标成 changed；外层的 /user 自己没变，但要带一个“下层有变化”的标记。",
        "【操作提示｜推进第 3 步，指向底部“老画布不动 vs 新画布 DiffGraph”对照条；讲完进入下一页】\n\n落到代码文件上，我们不改老画布 JSONCrackComponent.tsx，而是专门新建一个 DiffGraph.tsx。它直接复用老的节点和连线组件，只在节点数据 NodeData 上加两个可选字段，不传的时候老界面和 VS Code 端照常跑。"
      ],
      "teaching": [],
      "source": "index.html#p13",
      "seconds": 90
    },
    {
      "id": "p14",
      "segment": "被删的字段",
      "label": "合并图里，哪些节点必须留下来",
      "title": "合并图里，哪些节点必须留下来？",
      "lead": "先守住两条图数据规则：整块删除不能只留空壳，“只看变化”要留住上级路径",
      "html": "<div class=\"ch5-keep-lit\" style=\"display:flex;flex-direction:column;gap:12px\"><div class=\"ch5-p14-grid\"><div class=\"p-box is-soft\" data-role=\"gate\" data-reveal=\"0\" style=\"padding:10px 14px;display:flex;flex-direction:column;gap:8px\"><div class=\"p-head\" style=\"margin-bottom:0\"><h3 style=\"font-size:20px\">① 整块删除：里面全都要留</h3><span class=\"p-tag\" data-role=\"gate\" style=\"font-size:14px;padding:3px 9px\">不能只留空壳</span></div><div class=\"ch5-p14-sub\"><div class=\"ch5-case-card\"><div class=\"ch5-case-head\"><span><code>c06</code> · 整块对象删除</span><span class=\"ch5-case-tag is-rem\">子节点全留</span></div><ul class=\"p-tree ch5-case-tree\"><li><span class=\"p-path\">keep: 1</span></li><li class=\"is-block\"><span class=\"p-path\">cfg</span><span class=\"ch5-sym is-rem\">− removed</span><ul><li class=\"is-block\"><span class=\"p-path\">host: \"h\", port: 80</span><span class=\"ch5-sym is-rem\">−</span></li><li class=\"is-block\"><span class=\"p-path\">tls: { on: true }</span><span class=\"ch5-sym is-rem\">−</span></li></ul></li></ul></div><div class=\"ch5-case-card\"><div class=\"ch5-case-head\"><span><code>c08</code> · 整块数组删除</span><span class=\"ch5-case-tag is-rem\">元素全留</span></div><ul class=\"p-tree ch5-case-tree\"><li><span class=\"p-path\">keep: 1</span></li><li class=\"is-block\"><span class=\"p-path\">list</span><span class=\"ch5-sym is-rem\">− removed</span><ul><li class=\"is-block\"><span class=\"p-path\">[0]: 1</span><span class=\"ch5-sym is-rem\">−</span></li><li class=\"is-block\"><span class=\"p-path\">[1]: 2</span><span class=\"ch5-sym is-rem\">−</span></li><li class=\"is-block\"><span class=\"p-path\">[2]: 3</span><span class=\"ch5-sym is-rem\">−</span></li></ul></li></ul></div></div></div><div class=\"p-box is-soft\" data-role=\"ok\" data-reveal=\"1\" style=\"padding:10px 14px;display:flex;flex-direction:column;gap:8px\"><div class=\"p-head\" style=\"margin-bottom:0\"><h3 style=\"font-size:20px\">② 只看变化：留上级和删掉的</h3><span class=\"p-tag\" data-role=\"ok\" style=\"font-size:14px;padding:3px 9px\">才知道改了谁</span></div><div class=\"ch5-case-card\"><div class=\"ch5-case-head\"><span><code>c03</code> · 只看变化怎么筛</span><span class=\"ch5-case-tag is-vis\">留上级 + 删</span></div><ul class=\"p-tree ch5-case-tree\"><li class=\"is-open\"><span class=\"p-path\">user</span><span class=\"ch5-sym is-anc\">= unchanged · 下层有变化</span><ul><li class=\"is-dim\"><span class=\"p-path\">name: Lin</span><span class=\"p-note\">没变 → 藏起</span></li><li class=\"is-target\"><span class=\"p-path\">age: 20 → 21</span><span class=\"ch5-sym is-chg\">~ changed</span></li></ul></li><li class=\"is-block\"><span class=\"p-path\">active: true</span><span class=\"ch5-sym is-rem\">− removed</span></li><li class=\"is-allow\"><span class=\"p-path\">role: student</span><span class=\"ch5-sym is-add\">+ added</span></li></ul></div></div></div><div class=\"p-bar is-light\" data-reveal=\"2\" style=\"font-size:18.5px;padding:8px 16px\">本节只把这两套数据算对；图标最终长啥样、网页开关按钮都留给 5.3 和 5.4</div></div>",
      "steps": [
        "① 整块删除，子节点全部留下",
        "② 只看变化，留住上级路径和删除项",
        "画面图标与按钮留给后续小节"
      ],
      "script": [
        "【操作提示｜停留课件第 4 页第 1 步，指向左侧 c06 与 c08 两张被删子树卡片；不切窗口】\n\n图数据拼出来后，先守住两条核心规则。第一条，整块删掉时不能只留一个空壳。看左边 c06 整块删掉一个对象 cfg，和 c08 整块删掉一个数组 list，里面的每一层子字段都要一起标上 removed 留在图上。",
        "【操作提示｜推进第 2 步，指向右侧 c03 “只看变化”筛选树；不切窗口】\n\n第二条，打开“只看变化”时，不能只把孤零零的变了的末尾字段留下来。像 c03 里，没变的 name 可以藏起来，但外层的 user 必须留着，不然用户不知道 age 属于谁；被删掉的 active 更要留着，这样才能看清删了什么。",
        "【操作提示｜推进第 3 步，指向底部边界说明条；讲完进入下一页】\n\n注意本节只把这两套图数据和筛选逻辑算对；至于页面上图标怎么排版、筛选开关怎么点，都留给 5.3 和 5.4。不过还有第三个问题：如果文件太大、节点太多画不下，怎么算才不会漏？"
      ],
      "teaching": [],
      "source": "index.html#p14",
      "seconds": 90
    },
    {
      "id": "p14a",
      "segment": "被删的字段",
      "label": "节点太多画不下，怎么算才不会漏",
      "title": "节点太多画不下，怎么算才不会漏？",
      "lead": "上限 2000 由外部传进来，而且数节点时必须把删掉的也算进去",
      "html": "<div class=\"ch5-keep-lit\" style=\"display:flex;flex-direction:column;gap:10px\"><svg class=\"ch5-svg-stage\" viewBox=\"0 0 1120 278\" role=\"img\" aria-label=\"节点上限 2000 红线对比：c19 为 101 正常，c17 为 2102 超限，c18 先到 1901 再加上 150 个删除节点变成 2051 冲破红线\"><g filter=\"url(#p-rough)\"><rect x=\"4\" y=\"4\" width=\"1112\" height=\"270\" rx=\"14\" fill=\"#FFFDF7\" stroke=\"#9C8B66\" stroke-width=\"2.2\"/></g><rect x=\"260\" y=\"18\" width=\"690\" height=\"238\" rx=\"8\" fill=\"#F6F3EB\"/><line x1=\"870\" y1=\"14\" x2=\"870\" y2=\"262\" stroke=\"#D9481C\" stroke-width=\"3\" stroke-dasharray=\"7 5\"/><rect x=\"802\" y=\"10\" width=\"136\" height=\"28\" rx=\"14\" fill=\"#D9481C\"/><text x=\"870\" y=\"29\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"14.5\" font-weight=\"700\" fill=\"#fff\">上限 2000 红线</text><g data-reveal=\"0\"><text x=\"24\" y=\"76\" style=\"font-family:var(--p-mono)\" font-size=\"17\" font-weight=\"700\" fill=\"#243042\">c19 · 小文件</text><text x=\"24\" y=\"98\" style=\"font-family:var(--p-body)\" font-size=\"14.5\" fill=\"#4A5260\">一共 101 个节点</text><rect class=\"ch5-meter-fill\" style=\"--delay:0.06s\" x=\"260\" y=\"64\" width=\"44\" height=\"28\" rx=\"6\" fill=\"#15803D\"/><text x=\"316\" y=\"84\" style=\"font-family:var(--p-body)\" font-size=\"16\" font-weight=\"700\" fill=\"#11652F\">101 → ✓ 正常画图</text><text x=\"24\" y=\"138\" style=\"font-family:var(--p-mono)\" font-size=\"17\" font-weight=\"700\" fill=\"#243042\">c17 · 超大文件</text><text x=\"24\" y=\"160\" style=\"font-family:var(--p-body)\" font-size=\"14.5\" fill=\"#4A5260\">合并后 2102 个节点</text><rect class=\"ch5-meter-fill\" style=\"--delay:0.16s\" x=\"260\" y=\"126\" width=\"642\" height=\"28\" rx=\"6\" fill=\"#D9481C\"/><g class=\"ch5-stamp-drop\" style=\"--delay:0.35s\"><rect x=\"916\" y=\"123\" width=\"178\" height=\"34\" rx=\"8\" fill=\"#FCE6DD\" stroke=\"#D9481C\" stroke-width=\"2\"/><text x=\"1005\" y=\"145\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"15.5\" font-weight=\"700\" fill=\"#A8350F\">2102 · ✗ 超限不画</text></g></g><g data-reveal=\"1\"><text x=\"24\" y=\"208\" style=\"font-family:var(--p-mono)\" font-size=\"17\" font-weight=\"700\" fill=\"#243042\">c18 · 容易漏算</text><text x=\"24\" y=\"230\" style=\"font-family:var(--p-body)\" font-size=\"14.5\" fill=\"#A8350F\">REQ-025 必考坑</text><rect class=\"ch5-meter-fill\" style=\"--delay:0.08s\" x=\"260\" y=\"196\" width=\"580\" height=\"30\" rx=\"6\" fill=\"#0F8A7A\"/><text x=\"550\" y=\"216\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"15\" font-weight=\"700\" fill=\"#fff\">只看 After = 1901（看着没超？）</text></g><g data-reveal=\"2\"><rect class=\"ch5-meter-fill\" style=\"--delay:0.08s\" x=\"840\" y=\"196\" width=\"50\" height=\"30\" rx=\"4\" fill=\"#D9481C\"/><g class=\"ch5-stamp-drop\" style=\"--delay:0.28s\"><rect x=\"904\" y=\"190\" width=\"196\" height=\"42\" rx=\"9\" fill=\"#D9481C\"/><text x=\"1002\" y=\"209\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"14.5\" font-weight=\"700\" fill=\"#fff\">+150 removed = 2051</text><text x=\"1002\" y=\"226\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"13.5\" fill=\"#FFD76A\">✗ 冲过线，必须判超限</text></g></g></svg><div class=\"p-bar\" data-reveal=\"2\" style=\"padding:8px 18px;font-size:19px\">删掉的节点也要画在图上，漏算会把页面卡死；<b>上限 2000 由调用方传参进来，不在共享包写死</b></div></div>",
      "steps": [
        "c19 安全过关，c17 直接超限",
        "c18 只看 After 只有 1901，看似安全",
        "加上 150 个删除节点变成 2051，冲破红线"
      ],
      "script": [
        "【操作提示｜停留课件第 5 页第 1 步，指向动态水位图里的 2000 红线，以及 c19、c17 两条进度条；不切窗口】\n\n这一页专门看节点上限怎么卡。我们把上限 2000 作为参数传进来：c19 只有 101 个节点，绿条稳稳停在红线左边，正常画图；c17 一共 2102 个节点，红条直接冲过 2000 红线，直接判超限、不画图。",
        "【操作提示｜推进第 2 步，指向 c18 先停在 1901 的绿条；不切窗口】\n\n最容易写错的是 c18 这组例子。你先看 After 那一侧，只有 1901 个节点，停在 2000 红线前面，看着好像没超对不对？",
        "【操作提示｜推进第 3 步，指向 c18 接着拉出的 +150 removed 红段与冲线红章；讲完进入下一页】\n\n别忘了，删掉的节点也是要画在合并图上的！把这 150 个 removed 节点加上去，总数一下变成 2051，直接冲破 2000 红线。按 REQ-025，这种情况必须判超限，不然一画图页面就卡死了。而且上限 2000 一定要靠调用方传参数进来，不能在共享包里写死。"
      ],
      "teaching": [],
      "source": "index.html#p14a",
      "seconds": 90
    },
    {
      "id": "p15",
      "segment": "发指令",
      "label": "动手前：只扩这一层，多防哪两个新坑",
      "title": "动手前：只扩这一层，多防哪两个新坑？",
      "lead": "怎么写短指令第一章和 5.1 都讲过了，这里直接看 5.2 要改哪、多防什么",
      "html": "<div class=\"ch5-keep-lit\" style=\"display:flex;flex-direction:column;gap:9px\"><div data-reveal=\"0\"><div style=\"margin-bottom:5px\"><span class=\"ch5-step-pill\" data-role=\"us\">5.1 锁稳不动，只往 5.2 这一层扩出合并图和 DiffGraph.tsx，网页端一行不动</span></div><div class=\"ch5-arch\"><div class=\"ch5-arch-chain\"><div class=\"ch5-arch-node is-done\" data-role=\"ok\"><div><div class=\"ch5-arch-top\"><span><code>src/diff/ · 不带 React</code></span><span class=\"ch5-arch-badge\">✓ 已验证</span></div><h3>5.1 差异模型</h3></div><p>按路径比对、处理 null，配脚本自查</p></div><div class=\"ch5-arch-node is-active\" data-role=\"us\"><div><div class=\"ch5-arch-top\"><span><code>DiffGraph + 节点状态</code></span><span class=\"ch5-arch-badge\">本节实现</span></div><h3>5.2 合并图</h3></div><p>留住删除项、算可见范围、卡住上限</p></div><div class=\"ch5-arch-node is-todo\" data-role=\"ctx\"><div><div class=\"ch5-arch-top\"><span><code>pages/diff + useDiff</code></span><span class=\"ch5-arch-badge\">后续任务</span></div><h3>5.3 双输入页面</h3></div><p>独立页面、出错留旧图、超限不跳外链</p></div><div class=\"ch5-arch-node is-todo\" data-role=\"ctx\"><div><div class=\"ch5-arch-top\"><span><code>图标定稿 · 全套验收</code></span><span class=\"ch5-arch-badge\">后续任务</span></div><h3>5.4 摘要 · 筛选 · 验收</h3></div><p>补齐摘要筛选，三端检查全通过</p></div></div><div class=\"ch5-arch-guard\"><b>隔离保护（全程不动）：</b><span><code>parser.ts</code></span> · <span><code>JSONCrackComponent</code></span> · <span><code>pages/editor</code></span> · <span><code>features/editor</code></span> · <span><code>useFile / useJson</code></span></div></div></div><div class=\"ch5-p12-pair\"><div class=\"p-box\" data-role=\"gate\" data-reveal=\"1\" style=\"padding:10px 14px\"><div class=\"p-head\" style=\"margin-bottom:4px\"><h3 style=\"font-size:20px\">新坑 1 · 别污染纯逻辑入口</h3><span class=\"p-tag\" data-role=\"gate\" style=\"font-size:14.5px;padding:3px 9px\">保住 5.1</span></div><p style=\"font-size:17px;line-height:1.38\"><code>DiffGraph</code> 只走主入口，<code>./diff</code> 继续零 React；节点加可选字段时同步更新 <code>propsAreEqual</code></p></div><div class=\"p-box\" data-role=\"tool\" data-reveal=\"2\" style=\"padding:10px 14px\"><div class=\"p-head\" style=\"margin-bottom:4px\"><h3 style=\"font-size:20px\">新坑 2 · 别写死上限、别抢跑网页</h3><span class=\"p-tag\" data-role=\"tool\" style=\"font-size:14.5px;padding:3px 9px\">传参 + 留白</span></div><p style=\"font-size:17px;line-height:1.38\">上限由外部传参、把 <code>removed</code> 算进去；网页开关、图标最终样式留给 5.3 和 5.4</p></div></div><div class=\"ch5-foot-dock\" data-reveal=\"2\"><div class=\"p-bar is-light\" style=\"font-size:18px;padding:6px 14px\">怎么写清楚需求前面讲过，5.2 只把这两个新坑写进短指令就能直接开干</div><details class=\"p-pop\"><summary>查看 5.2 Prompt 要点速查</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>TASK-02 Prompt 要点速查（完整原文见下一页）</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><ol class=\"ch5-short-list\"><li data-role=\"ctx\"><b>① 接上 5.1 继续做</b><span>读 <code>TASK-02</code>、<code>PLAN §2.1</code> 和 5.1 写好的 <code>src/diff/</code>，直接往下扩</span></li><li data-role=\"us\"><b>② 保住无 React 入口</b><span><code>DiffGraph.tsx</code> 只从主入口导出，严禁塞进 <code>./diff</code>；同步改好 <code>propsAreEqual</code></span></li><li data-role=\"agent\"><b>③ 删掉的留住，网页先不做</b><span>合并图留住整块被删子树，只看变化留住上级；网页开关和图标最终排版留给 5.3–5.4</span></li><li data-role=\"gate\"><b>④ 上限传参 + 算进删除</b><span>上限 <code>2000</code> 必须由参数传进来，不读环境变量；数节点必须算上 <code>removed</code></span></li><li data-role=\"ok\"><b>⑤ 接着扩脚本跑检查</b><span>在原来的 <code>check-diff.ts</code> 上补齐新案例，顺序跑通 <code>lint</code> → <code>build</code> → <code>check-diff.ts</code></span></li></ol><p class=\"ch5-el-foot\">按自己仓库的文档编号微调即可，实际发给 Codex 的完整短指令见下一页</p></div></details></div></div>",
      "steps": [
        "只扩 5.2 这一层，禁区不动",
        "防新坑 1：别把 React 混进 ./diff",
        "防新坑 2：上限传参，不抢跑网页"
      ],
      "script": [
        "【操作提示｜停留课件第 6 页第 1 步，指向架构图中点亮的 5.2 模块和底部六文件禁区；不切窗口】\n\n怎么写短指令，第一章和上一节都讲过了，这里不再重复套路，直接看 5.2 只扩哪一层、多防哪两个新坑。看架构图：5.1 的模型不动，我们只往 5.2 这一层扩出合并图和 DiffGraph.tsx，底下这 6 个老文件还有网页端 apps/www 一行不动。",
        "【操作提示｜推进第 2 步，指向左下角“新坑 1”卡片；不切窗口】\n\n第一个要防的新坑，是别把 React 混进上一节拆出来的纯逻辑入口。DiffGraph.tsx 只能从主入口导出，./diff 这个纯逻辑入口必须继续零 React；另外给老节点组件加可选字段时，记得同步改一下 propsAreEqual，别影响老界面更新。",
        "【操作提示｜推进第 3 步，指向右下角“新坑 2”卡片，点开底部「查看 5.2 Prompt 要点速查」扫一眼后收起；讲完进入下一页】\n\n第二个新坑，是别在共享包里写死节点上限 2000，也别顺手把网页端、筛选开关或者弹窗一起写了，那些留到 5.3、5.4 再做。把这几点交代进短指令里，我们直接看实操。"
      ],
      "teaching": [],
      "source": "index.html#p15",
      "seconds": 90
    },
    {
      "id": "p16",
      "segment": "发指令",
      "label": "核对 5.1 起点，发出 TASK-02 指令",
      "title": "核对 5.1 起点，发出 TASK-02 指令",
      "lead": "同样按「01 查起点 → 02 发短指令 → 03 盯新防线」三步切入实操",
      "html": "<div class=\"ch5-keep-lit\" style=\"display:flex;flex-direction:column;gap:12px\"><div class=\"ch5-step-flow\"><div class=\"ch5-step-card is-dark\" data-reveal=\"0\"><div class=\"ch5-step-head\"><span class=\"ch5-step-num\">01</span><h3>查起点</h3></div><ul class=\"ch5-mini-bul\"><li>停在 5.1 做完提交（<code>ff7b7b54</code>）</li><li><code>git status --short</code> 为空</li><li>13 组老检查全绿</li><li>新开一条干净的 Codex 对话</li></ul></div><div class=\"ch5-step-arr\" data-reveal=\"1\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 34 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p16-a1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#5A51D1\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.08s\" d=\"M 2 11 L 26 11\" fill=\"none\" stroke=\"#5A51D1\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p16-a1)\"/></svg></div><div class=\"ch5-step-card\" data-role=\"agent\" data-reveal=\"1\"><div class=\"ch5-step-head\"><span class=\"ch5-step-num\">02</span><h3>发短指令</h3></div><ul class=\"ch5-mini-bul\"><li><b>接上层：</b>读 TASK-02 和 5.1 代码</li><li><b>补新坑：</b>不混 React、上限传参</li><li><b>扩脚本：</b>在原脚本后加新案例</li></ul></div><div class=\"ch5-step-arr\" data-reveal=\"2\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 34 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p16-a2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#0F8A7A\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.12s\" d=\"M 2 11 L 26 11\" fill=\"none\" stroke=\"#0F8A7A\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p16-a2)\"/></svg></div><div class=\"ch5-step-card\" data-role=\"tool\" data-reveal=\"2\"><div class=\"ch5-step-head\"><span class=\"ch5-step-num\">03</span><h3>盯新防线</h3></div><ul class=\"ch5-mini-bul\"><li>先读规格和老节点组件再动工</li><li>没碰老画布外壳和网页端</li><li><code>./diff</code> 零 React 且 <code>c18</code> 判超限</li></ul></div></div><div class=\"ch5-foot-dock\" data-reveal=\"1\"><div class=\"p-bar is-light\">短指令靠 5.1 检查点和仓库规格兜底，不用把细节全贴进聊天</div><details class=\"p-pop\"><summary>查看完整 Prompt 原文</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>本次演练发送的 TASK-02 完整 Prompt（供参考）</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><p style=\"margin:0 0 8px\">按自己仓库里的任务章节与规则编号改写，以下为本次演练发出的完整短 Prompt</p><div class=\"p-code\"><div class=\"p-code-head\"><span>本次演练实际发出的 TASK-02 短 Prompt</span><span>按自己的 TASKS.md 章节号调整</span></div><pre style=\"white-space:pre-wrap;font-size:15.5px;line-height:1.55\">请阅读 docs/specs/TASKS.md 的 §0（全程禁止改动）、§2（TASK-02）、§5（Draft 边界）和 §6（非目标），并按 §2「输入」表自行查阅关联的 SPEC.md、ACCEPTANCE.md、PLAN.md、fixtures/README.md 与 index.json，以及 5.1 已实现的 packages/jsoncrack-react/src/diff/** 和 scripts/check-diff.ts。\n\n请**只完成 TASK-02（合并图映射与独立 DiffGraph 组件）**，严格遵守允许改动范围、禁止改动清单与完成标准，不引入任何新依赖或测试框架；状态标记的最终文字/符号样式留给 TASK-04，节点点击详情（REQ-034）与 apps/** 界面改动本轮不做。\n\n额外补充四点源码约束：\n1. 保持无 React 子入口（PLAN 风险 R-1）：纯逻辑合并图映射、可见集计算与上限判定从 packages/jsoncrack-react/src/diff/index.ts（&quot;./diff&quot;）导出；带 React 的 DiffGraph.tsx 只能从主入口 src/index.ts（&quot;.&quot;）导出，严禁进入 src/diff/index.ts，确保 dist/diff.js 保持零 React 依赖。\n2. 对齐节点口径与组件透传：节点数严格遵循 docs/specs/fixtures/README.md §1（对象标量属性作为父节点 NodeData.text 中的 NodeRow 行，不单独成节点；合并图节点数 = Before 侧节点数 + 仅 After 独有的 added 节点数）。给 NodeData 与 NodeRow 新增可选差异状态及 hasDiffDescendant 字段，不改变既有字段语义；在 CustomNode.tsx、ObjectNode.tsx、TextNode.tsx 透传可选状态时，统一从 nodeProps.properties 取完整 NodeData，并同步更新 ObjectNode.tsx / TextNode.tsx 的 propsAreEqual，确保不传差异字段时行为与改动前完全一致。\n3. 节点上限完全参数化：合并图映射函数与 DiffGraph 的上限数值必须由参数显式传入，共享包内不硬编码默认值、不读取环境变量；节点计数必须计入 removed 节点（c18-limit-removed 合并图 2051 节点在上限 2000 下必须判超限）。\n4. 增量扩展 packages/jsoncrack-react/scripts/check-diff.ts（保留 TASK-01 全部 13 组素材断言，继续直接导入构建产物 ../dist/diff.js 且只用 Node 原生可运行语法）：新增合并图节点/边断言（c05–c08 整棵增删子树保留、c03 与 c06「只看变化」可见集）与显式传参上限 2000 的上限断言（c19 正常构图、c17 与 c18 均判超限）；断言预期直接取自 fixtures/README.md、index.json 与 ACCEPTANCE.md，不要调用待测逻辑生成期望。\n\n完成后按顺序跑通：pnpm --filter jsoncrack-react lint、pnpm --filter jsoncrack-react build、node packages/jsoncrack-react/scripts/check-diff.ts，并附上 git diff --stat、git status --short --untracked-files=all 和命令实测输出。</pre></div></div></details></div></div>",
      "steps": [
        "01 查 5.1 起点、开新对话",
        "02 发短指令切到 Codex 实操",
        "03 盯紧三条新防线"
      ],
      "script": [
        "【操作提示｜停留课件第 7 页第 1 步，指向左侧“01 查起点”卡片；切到终端确认起点后切回课件】\n\n同样按“查起点、发指令、盯信号”切入实操。第一步核对一下：代码停在 5.1 做完提交的状态，git status 是空的，13 组老检查全绿，然后新开一条干净的 Codex 对话。",
        "【操作提示｜推进第 2 步，顺着箭头指向中间“02 发短指令”卡片，点开底部「查看完整 Prompt 原文」展示后，切到 Codex 发送指令】\n\n第二步发指令，思路和上一节一样：先让它自己去读 TASK-02 规则和 5.1 刚写好的代码；接着重点补上两个新坑——DiffGraph 只走主入口保住纯逻辑入口、上限由参数传进来且把删除节点算进去、同步更新 propsAreEqual；最后让它在原 check-diff.ts 上继续往后加新案例，跑通老的三条命令。完整指令在弹窗里，我们发给 Codex。\n\n【切换｜Codex】\n\n【操作提示｜直接发送本页弹窗中的 TASK-02 完整 Prompt，不逐字照念】\n\n【切换｜回课件】\n\n有 5.1 的代码和仓库文档打底，短指令只需要把新规则和新坑点透，AI 就不会跑偏。",
        "【操作提示｜推进第 3 步，顺着箭头指向右侧“03 盯新防线”卡片；切到 Codex 扫一眼读文件过程后切回课件，进入下一页】\n\n发完指令盯紧三个信号：第一，先读规格和老节点组件源码再动工；第二，改动锁在共享包里，没有碰老画布外壳和网页端；第三，DiffGraph 没混进 ./diff，c18 算上 150 个删除节点必须判超限。"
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
      "segment": "验收过关",
      "label": "映射做完了，按哪三步验过关",
      "title": "映射做完了，按哪三步验过关？",
      "lead": "按「查改动 → 跑命令 → 核对关键项与下游」三步验完才算过关",
      "html": "<div class=\"ch5-keep-lit\" style=\"display:flex;flex-direction:column;gap:10px\"><div class=\"ch5-verify-grid\"><div class=\"ch5-verify-col\"><div data-reveal=\"0\"><div class=\"ch5-verify-badge\" data-role=\"us\"><i>01</i><span>查改动范围</span></div><div class=\"p-code ch5-code\" style=\"font-size:15px;line-height:1.4\"><div class=\"p-code-head\"><span>7 改 · 3 新（本次实操实测）</span><span class=\"ch5-stamp-drop\" style=\"color:#11652F;font-weight:700;--delay:0.15s\">✓ 禁区与网页一行没动</span></div><pre><span style=\"display:block\">M  src/types.ts (+18) · CustomNode / ObjectNode / TextNode</span><span style=\"display:block\">M  src/diff/index.ts · src/index.ts · check-diff.ts (+444)</span><span style=\"display:block\">?? src/diff/merged.ts · visible.ts（纯逻辑走 ./diff）</span><span style=\"display:block\">?? src/diff/DiffGraph.tsx（带 React，只走主入口）</span></pre></div></div><div class=\"p-box\" data-role=\"tool\" data-reveal=\"2\" style=\"padding:10px 14px\"><div class=\"ch5-verify-badge\" data-role=\"tool\" style=\"margin-bottom:4px\"><i>03</i><span>核对关键项和老产品回归</span></div><p style=\"font-size:17px;line-height:1.42\"><code>c18</code> 含 150 个删除节点共 <b>2051 节点</b>判超限且不产图；顺手跑通 <code>vscode</code> 构建与 <code>www</code> 检查，老功能零波及</p></div></div><div class=\"ch5-verify-col\" data-reveal=\"1\"><div class=\"ch5-verify-badge\" data-role=\"ok\"><i>02</i><span>按顺序跑三条验收命令</span></div><div class=\"p-term ch5-term\" style=\"flex:1\"><span class=\"cmd\">$ pnpm --filter jsoncrack-react lint</span><span class=\"warn\">首跑抓出 16 处格式错 → 修完重跑 exit=0</span><span class=\"cmd\">$ pnpm --filter jsoncrack-react build</span><span class=\"ok\">24 modules · dist/diff.js 与纯逻辑块零 React</span><span class=\"cmd\">$ node packages/jsoncrack-react/scripts/check-diff.ts</span><span class=\"ok\">✓ 13 老模型 + 5 合并图 + 2 只看变化 + 3 上限全过</span></div></div></div><div class=\"ch5-foot-dock\" data-reveal=\"3\"><div class=\"p-bar is-light\">禁区没碰 + 子入口零 React + c18 判超限 + 全部检查全绿，四条齐了才过关</div><details class=\"p-pop\"><summary>查看演练实测输出</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>本次演练实测输出记录（已脱敏）</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><p style=\"margin:0 0 8px\">文件拆分与实现细节可以不同，核对的是禁区零改动、./diff 零 React、被删子树保留及 c18 含 removed 判超限</p><div class=\"p-code\"><div class=\"p-code-head\"><span>git diff --stat · git status · 三命令与下游回归（本次演练）</span><span>已去除本机路径前缀</span></div><pre style=\"white-space:pre-wrap;font-size:14.5px;line-height:1.5\">===== git diff --stat =====\n packages/jsoncrack-react/scripts/check-diff.ts     | 444 ++++++++++++++++++++-\n .../jsoncrack-react/src/components/CustomNode.tsx  |  11 +-\n .../jsoncrack-react/src/components/ObjectNode.tsx  |   6 +\n .../jsoncrack-react/src/components/TextNode.tsx    |   9 +-\n packages/jsoncrack-react/src/diff/index.ts         |   6 +\n packages/jsoncrack-react/src/index.ts              |   6 +\n packages/jsoncrack-react/src/types.ts              |  18 +-\n 7 files changed, 490 insertions(+), 10 deletions(-)\n\n===== git status --short --untracked-files=all =====\n M packages/jsoncrack-react/scripts/check-diff.ts\n M packages/jsoncrack-react/src/components/CustomNode.tsx\n M packages/jsoncrack-react/src/components/ObjectNode.tsx\n M packages/jsoncrack-react/src/components/TextNode.tsx\n M packages/jsoncrack-react/src/diff/index.ts\n M packages/jsoncrack-react/src/index.ts\n M packages/jsoncrack-react/src/types.ts\n?? packages/jsoncrack-react/src/diff/DiffGraph.tsx\n?? packages/jsoncrack-react/src/diff/merged.ts\n?? packages/jsoncrack-react/src/diff/visible.ts\n\n===== 1) pnpm --filter jsoncrack-react lint =====\n# 首跑捕获 DiffGraph.tsx、merged.ts 共 16 处 Prettier 格式错 → 格式化修复后重跑：\n&gt; tsc -p tsconfig.build.json --noEmit &amp;&amp; eslint src &amp;&amp; prettier --check src\nAll matched files use Prettier code style!\n\n===== 2) pnpm --filter jsoncrack-react build =====\nvite v6.4.1 building for production...\n✓ 24 modules transformed.\ndist/index.css           3.35 kB │ gzip: 1.20 kB\ndist/diff.js             0.44 kB │ gzip: 0.28 kB\ndist/index-Cy5bBnA8.js  12.63 kB │ gzip: 3.56 kB\ndist/index.js           26.70 kB │ gzip: 7.57 kB\n✓ built in 136ms\n# dist/diff.js 与共享纯逻辑 chunk 经扫描确认零 React / reaflow 依赖\n\n===== 3) node packages/jsoncrack-react/scripts/check-diff.ts =====\n# 注：补强「超限不产出节点与边」断言后，未重编产物前曾立即拦下 4 条失败，重编后全绿：\n差异模型校验通过：13 个素材（AC-01~AC-13 的模型侧预期）\n合并图映射校验通过：5 个素材的节点/边（AC-03、AC-05~AC-08）\n  ✓ c03-nested（AC-03）合并图节点数 = 2\n  ✓ c05-object-added（AC-05）合并图节点数 = 3\n  ✓ c06-object-removed（AC-06）合并图节点数 = 3\n  ✓ c07-array-added（AC-07）合并图节点数 = 4\n  ✓ c08-array-removed（AC-08）合并图节点数 = 4\n只看变化可见集校验通过：2 个素材（AC-03、AC-06）\n  ✓ c03-nested（AC-03）可见路径 = 5 条\n  ✓ c06-object-removed（AC-06）可见路径 = 6 条\n节点上限校验通过：3 个素材（上限 2000 显式传入）\n  ✓ c19-limit-under（AC-19）合并图节点数 = 101，超限 = false\n  ✓ c17-limit-over（AC-17）合并图节点数 = 2102，超限 = true\n  ✓ c18-limit-removed（AC-18）合并图节点数 = 2051，超限 = true\n\n===== 4) 下游回归与禁区核验 =====\npnpm --filter vscode lint  → All matched files use Prettier code style!\npnpm --filter vscode build → Compiled successfully\npnpm --filter www lint     → All matched files use Prettier code style!\n禁区核对：src/parser.ts、src/JSONCrackComponent.tsx、apps/** 零改动</pre></div></div></details></div></div>",
      "steps": [
        "01 先查改动范围和禁区",
        "02 亲手跑通三条命令",
        "03 盯住 c18 和老产品回归",
        "四条齐了才算过关"
      ],
      "script": [
        "【操作提示｜停留课件第 8 页第 1 步，指向左上角“01 查改动范围”卡片与绿章；切到终端对照 git diff 后切回课件】\n\nCodex 汇报做完后，还是按三步亲自验。第一步看改动范围：老文件改了 7 个，新增了 merged.ts、visible.ts 和 DiffGraph.tsx 3 个文件，加的都是新逻辑。老解析器、老画布和网页端一行没动。",
        "【操作提示｜推进第 2 步，指向右侧“02 跑三条命令”深色终端卡；对照三条输出】\n\n第二步跑三条验收命令。第一条 lint 首跑抓出 16 处格式错，格式化修完再跑通过；第二条 build 正常编出无 React 的 dist/diff.js；第三条跑扩展后的 check-diff.ts，不仅 5.1 原来的 13 组老例子全绿，新增的 5 组被删子树、2 组只看变化和 3 组上限也全部通过。",
        "【操作提示｜推进第 3 步，指向左下角“03 盯关键项和下游回归”卡片；不切窗口】\n\n第三步重点盯两个地方：一个是 c18 算上 150 个删除节点共 2051 个，确认它判超限且不产图；另外我顺手跑了一遍 vscode 端构建和 www 端 lint，确认共享包加了可选字段，一点都没波及现有产品。",
        "【操作提示｜推进第 4 步，指向底部结论条与演练实测输出弹窗；讲完进入下一页】\n\n改动范围干净、./diff 没混进 React、c18 判超限、13 组老检查加新检查全绿，TASK-02 才算过关。完整终端记录在右下角弹窗里。不过在收尾 5.2 之前，有一个增量开发最容易踩的大坑，必须单独拿出来提醒一下。"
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
      "segment": "验收过关",
      "label": "接着上一轮往下改，最容易踩什么雷",
      "title": "接着上一轮往下改，最容易踩什么雷？",
      "lead": "只盯新功能跑通时，越界改动会顺着依赖悄悄改坏旧防线；必须用三道闸门一起守住",
      "html": "<div class=\"ch5-2col\" style=\"display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:stretch\"><div class=\"ch5-svg-card\" data-role=\"gate\" data-reveal=\"0\"><div class=\"ch5-svg-head\"><h3>只盯「新功能跑通」</h3><span class=\"p-tag\" data-role=\"gate\">✗ 表面绿 · 底下穿墙</span></div><svg class=\"ch5-svg-stage\" viewBox=\"0 0 560 242\" role=\"img\" aria-label=\"只盯新功能跑通导致三条红色越界线穿墙破坏旧防线\"><defs><marker id=\"ch5-arr-red\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><g filter=\"url(#p-rough)\"><rect x=\"110\" y=\"6\" width=\"340\" height=\"58\" rx=\"11\" fill=\"#EDEBFB\" stroke=\"#5A51D1\" stroke-width=\"2.4\"/></g><text x=\"126\" y=\"30\" style=\"font-family:var(--p-body)\" font-size=\"16.5\" font-weight=\"700\" fill=\"#2A2380\">5.2 合并图 + DiffGraph</text><text x=\"126\" y=\"52\" style=\"font-family:var(--p-body)\" font-size=\"14.5\" fill=\"#5A51D1\">Agent 汇报：新功能已跑通</text><rect x=\"358\" y=\"15\" width=\"80\" height=\"26\" rx=\"13\" fill=\"#E3F2E6\" stroke=\"#15803D\" stroke-width=\"1.8\"/><text x=\"398\" y=\"33\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"14.5\" font-weight=\"700\" fill=\"#11652F\">✓ 全绿</text><line x1=\"10\" y1=\"108\" x2=\"550\" y2=\"108\" stroke=\"#9C8B66\" stroke-width=\"2\" stroke-dasharray=\"7 5\"/><g filter=\"url(#p-rough)\"><rect x=\"6\" y=\"148\" width=\"170\" height=\"86\" rx=\"10\" fill=\"#FCE6DD\" stroke=\"#D9481C\" stroke-width=\"2.2\"/><rect x=\"195\" y=\"148\" width=\"170\" height=\"86\" rx=\"10\" fill=\"#FCE6DD\" stroke=\"#D9481C\" stroke-width=\"2.2\"/><rect x=\"384\" y=\"148\" width=\"170\" height=\"86\" rx=\"10\" fill=\"#FCE6DD\" stroke=\"#D9481C\" stroke-width=\"2.2\"/></g><text x=\"91\" y=\"174\" text-anchor=\"middle\" style=\"font-family:var(--p-mono)\" font-size=\"15.5\" font-weight=\"700\" fill=\"#243042\">./diff 入口</text><text x=\"91\" y=\"198\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"16\" font-weight=\"700\" fill=\"#AC3615\">混入 React</text><text x=\"91\" y=\"221\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"14.5\" fill=\"#AC3615\">✗ 破隔离</text><text x=\"280\" y=\"174\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"15.5\" font-weight=\"700\" fill=\"#243042\">13 组老检查</text><text x=\"280\" y=\"198\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"16\" font-weight=\"700\" fill=\"#AC3615\">悄悄被改坏</text><text x=\"280\" y=\"221\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"14.5\" fill=\"#AC3615\">✗ 失防线</text><text x=\"469\" y=\"174\" text-anchor=\"middle\" style=\"font-family:var(--p-mono)\" font-size=\"15.5\" font-weight=\"700\" fill=\"#243042\">原画布 / www</text><text x=\"469\" y=\"198\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"16\" font-weight=\"700\" fill=\"#AC3615\">顺手改旧盘</text><text x=\"469\" y=\"221\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"14.5\" fill=\"#AC3615\">✗ 越禁区</text><path class=\"ch5-breach-path\" style=\"--dash:150;--delay:0.12s\" d=\"M 195 64 C 175 102, 112 104, 91 142\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"3.2\" stroke-linecap=\"round\" marker-end=\"url(#ch5-arr-red)\"/><path class=\"ch5-breach-path\" style=\"--dash:90;--delay:0.38s\" d=\"M 280 64 L 280 142\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"3.2\" stroke-linecap=\"round\" marker-end=\"url(#ch5-arr-red)\"/><path class=\"ch5-breach-path\" style=\"--dash:150;--delay:0.62s\" d=\"M 365 64 C 385 102, 448 104, 469 142\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"3.2\" stroke-linecap=\"round\" marker-end=\"url(#ch5-arr-red)\"/><g class=\"ch5-breach-mark\" style=\"--delay:0.46s\"><circle cx=\"142\" cy=\"108\" r=\"11\" fill=\"#D9481C\"/><text x=\"142\" y=\"113\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"14\" font-weight=\"700\" fill=\"#fff\">✗</text></g><g class=\"ch5-breach-mark\" style=\"--delay:0.66s\"><circle cx=\"280\" cy=\"108\" r=\"11\" fill=\"#D9481C\"/><text x=\"280\" y=\"113\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"14\" font-weight=\"700\" fill=\"#fff\">✗</text></g><g class=\"ch5-breach-mark\" style=\"--delay:0.88s\"><circle cx=\"418\" cy=\"108\" r=\"11\" fill=\"#D9481C\"/><text x=\"418\" y=\"113\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"14\" font-weight=\"700\" fill=\"#fff\">✗</text></g></svg></div><div class=\"ch5-svg-card\" data-role=\"ok\" data-reveal=\"1\"><div class=\"ch5-svg-head\"><h3>新功能与旧防线一起验</h3><span class=\"p-tag\" data-role=\"ok\">✓ 扩一层 · 锁旧界</span></div><svg class=\"ch5-svg-stage\" viewBox=\"0 0 560 242\" role=\"img\" aria-label=\"三道安检闸门锁死边界并护住旧防线\"><defs><marker id=\"ch5-arr-green\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#15803D\"/></marker></defs><g filter=\"url(#p-rough)\"><rect x=\"110\" y=\"6\" width=\"340\" height=\"58\" rx=\"11\" fill=\"#E3F2E6\" stroke=\"#15803D\" stroke-width=\"2.4\"/></g><text x=\"280\" y=\"30\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"17\" font-weight=\"700\" fill=\"#11652F\">5.2 合并图 + DiffGraph</text><text x=\"280\" y=\"52\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"14.5\" fill=\"#11652F\">只在允许目录往外扩</text><path class=\"ch5-lock-path\" style=\"--dash:170;--delay:0.10s\" d=\"M 195 64 C 175 82, 112 80, 91 92 L 91 142\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-arr-green)\"/><path class=\"ch5-lock-path\" style=\"--dash:90;--delay:0.32s\" d=\"M 280 64 L 280 142\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-arr-green)\"/><path class=\"ch5-lock-path\" style=\"--dash:170;--delay:0.54s\" d=\"M 365 64 C 385 82, 448 80, 469 92 L 469 142\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-arr-green)\"/><rect x=\"14\" y=\"92\" width=\"154\" height=\"32\" rx=\"16\" fill=\"#0F8A7A\"/><text x=\"91\" y=\"113\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"15\" font-weight=\"700\" fill=\"#fff\">查子入口零 React</text><rect x=\"203\" y=\"92\" width=\"154\" height=\"32\" rx=\"16\" fill=\"#0F8A7A\"/><text x=\"280\" y=\"113\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"15\" font-weight=\"700\" fill=\"#fff\">重跑 13 组老检查</text><rect x=\"392\" y=\"92\" width=\"154\" height=\"32\" rx=\"16\" fill=\"#0F8A7A\"/><text x=\"469\" y=\"113\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"15\" font-weight=\"700\" fill=\"#fff\">查 diff 禁区留白</text><g filter=\"url(#p-rough)\"><rect x=\"6\" y=\"148\" width=\"170\" height=\"86\" rx=\"10\" fill=\"#E3F2E6\" stroke=\"#15803D\" stroke-width=\"2.2\"/><rect x=\"195\" y=\"148\" width=\"170\" height=\"86\" rx=\"10\" fill=\"#E3F2E6\" stroke=\"#15803D\" stroke-width=\"2.2\"/><rect x=\"384\" y=\"148\" width=\"170\" height=\"86\" rx=\"10\" fill=\"#F2EDE1\" stroke=\"#9C8B66\" stroke-width=\"2.2\" stroke-dasharray=\"7 5\"/></g><text x=\"91\" y=\"174\" text-anchor=\"middle\" style=\"font-family:var(--p-mono)\" font-size=\"15.5\" font-weight=\"700\" fill=\"#243042\">./diff 入口</text><text x=\"91\" y=\"198\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"16\" font-weight=\"700\" fill=\"#11652F\">无 React 污染</text><text x=\"91\" y=\"221\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"14.5\" fill=\"#11652F\">✓ 隔离守住</text><text x=\"280\" y=\"174\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"15.5\" font-weight=\"700\" fill=\"#243042\">13 组老检查</text><text x=\"280\" y=\"198\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"16\" font-weight=\"700\" fill=\"#11652F\">一条不少全绿</text><text x=\"280\" y=\"221\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"14.5\" fill=\"#11652F\">✓ 地基稳固</text><text x=\"469\" y=\"174\" text-anchor=\"middle\" style=\"font-family:var(--p-mono)\" font-size=\"15.5\" font-weight=\"700\" fill=\"#243042\">原画布 / www</text><text x=\"469\" y=\"198\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"16\" font-weight=\"700\" fill=\"#6E6043\">零改动继续留白</text><text x=\"469\" y=\"221\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"14.5\" fill=\"#6E6043\">✓ 留 5.3–5.4</text></svg></div></div><div class=\"p-bar is-light\" data-reveal=\"2\" style=\"padding:8px 18px;font-size:20px\">多轮 Vibe Coding 不是「一轮轮往上堆代码」，而是<b>每次只扩一层、同时锁住前面每一层的边界</b></div>",
      "steps": [
        "只盯新功能：三条红线穿墙改坏旧防线",
        "三道安检闸门：扩一层同时锁住旧界",
        "每次只扩一层、守住前几层边界"
      ],
      "script": [
        "【操作提示｜停留课件第 9 页第 1 步，指向左侧动态图里的假绿灯与三条穿墙红线；不切窗口】\n\n5.2 是我们第一次让 Agent 在上一轮代码上接着改，最容易踩的雷，就是只盯着新功能能不能跑通。很多时候你看着 5.2 的新检查全绿了，结果回过头一看，它改的时候顺手把 5.1 的老规则或老防线穿墙改坏了。",
        "【操作提示｜推进第 2 步，指向右侧三道青绿色安检闸门与受保护模块；不切窗口】\n\n所以做增量开发，过关时必须同时立住三道闸门：第一，查一下 5.1 拆出来的无 React 入口，确保没把 React 组件混进来；第二，把上一轮 13 组老检查原封不动再跑一遍全绿；第三，扫一遍 git diff，确认没越界改坏老画布和网页端。用大白话说，就是跑通 5.2 的同时，5.1 的检查也必须一条不少全过。",
        "【操作提示｜推进第 3 步，指向底部结论条；讲完进入下一页】\n\n记住这句话：多轮 Vibe Coding 不是一轮轮往上堆代码，而是每次只扩一层、同时锁住前面每一层的边界。前两节在纯数据层我们用这套办法走得很顺，但真进到网页界面和大改动后，还稳得住吗？我们看下一页。"
      ],
      "teaching": [],
      "source": "index.html#p18",
      "seconds": 90
    },
    {
      "id": "p19",
      "segment": "复盘与换挡",
      "label": "纯数据很顺，到了真实界面还稳得住吗",
      "title": "纯数据很顺，到了真实界面还稳得住吗？",
      "lead": "前两节练稳的三条顺风前提，一跨进网页界面和多文件改动就会失效，直接撞出后半章三大难题",
      "html": "<div class=\"ch5-shift-wrap\"><div class=\"ch5-shift-head\"><span data-role=\"ok\" data-reveal=\"0\">5.1–5.2 浅水区前提 · 纯数据层</span><span class=\"ch5-shift-hmid\" data-role=\"ctx\" data-reveal=\"1\">跨进界面 / 多文件后</span><span data-role=\"gate\" data-reveal=\"1\">撞出的深水区难题</span></div><div class=\"ch5-shift-row\"><div class=\"ch5-shift-cell\" data-role=\"ok\" data-reveal=\"0\"><div class=\"ch5-shift-top\"><strong>规则写死 · 短指令就稳</strong></div><small>纯函数输入输出明确，几乎没有留白</small></div><div class=\"ch5-shift-mid\" data-reveal=\"1\"><span class=\"ch5-shift-var\">界面交互留白多</span><svg class=\"ch5-shift-arrow\" viewBox=\"0 0 142 18\" aria-hidden=\"true\"><defs><marker id=\"ch5-arr-shift-1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><path class=\"ch5-shift-path\" style=\"--dash:132;--delay:0.10s\" d=\"M 4 9 L 130 9\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"3\" stroke-linecap=\"round\" marker-end=\"url(#ch5-arr-shift-1)\"/></svg></div><div class=\"ch5-shift-cell\" data-role=\"gate\" data-reveal=\"1\"><div class=\"ch5-shift-top\"><strong>① 抽卡加戏 · 写歪难收场</strong><span class=\"p-chip\" data-role=\"gate\">5.3 解决</span></div><small>AI 爱顺手改旧盘，或绕弯治标埋雷</small></div></div><div class=\"ch5-shift-row\"><div class=\"ch5-shift-cell\" data-role=\"ok\" data-reveal=\"0\"><div class=\"ch5-shift-top\"><strong>改动小 · 脚本加 diff 扫完</strong></div><small>单包只改几份文件，逐行看也跟得住</small></div><div class=\"ch5-shift-mid\" data-reveal=\"1\"><span class=\"ch5-shift-var\">跨包改十几个文件</span><svg class=\"ch5-shift-arrow\" viewBox=\"0 0 142 18\" aria-hidden=\"true\"><defs><marker id=\"ch5-arr-shift-2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><path class=\"ch5-shift-path\" style=\"--dash:132;--delay:0.32s\" d=\"M 4 9 L 130 9\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"3\" stroke-linecap=\"round\" marker-end=\"url(#ch5-arr-shift-2)\"/></svg></div><div class=\"ch5-shift-cell\" data-role=\"gate\" data-reveal=\"1\"><div class=\"ch5-shift-top\"><strong>② 跟读不动 · /review 会幻觉</strong><span class=\"p-chip\" data-role=\"gate\">5.4 解决</span></div><small>人眼硬读看麻，盲信 AI Review 又不敢合</small></div></div><div class=\"ch5-shift-row\"><div class=\"ch5-shift-cell\" data-role=\"ok\" data-reveal=\"0\"><div class=\"ch5-shift-top\"><strong>例子固定 · 答案条条锁死</strong></div><small>13 组纯数据输入全靠硬校验兜底</small></div><div class=\"ch5-shift-mid\" data-reveal=\"1\"><span class=\"ch5-shift-var\">UI 细节频繁调整</span><svg class=\"ch5-shift-arrow\" viewBox=\"0 0 142 18\" aria-hidden=\"true\"><defs><marker id=\"ch5-arr-shift-3\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><path class=\"ch5-shift-path\" style=\"--dash:132;--delay:0.54s\" d=\"M 4 9 L 130 9\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"3\" stroke-linecap=\"round\" marker-end=\"url(#ch5-arr-shift-3)\"/></svg></div><div class=\"ch5-shift-cell\" data-role=\"gate\" data-reveal=\"1\"><div class=\"ch5-shift-top\"><strong>③ 过度保护 · 改两行全红</strong><span class=\"p-chip\" data-role=\"gate\">5.4 解决</span></div><small>不按风险分层反而把日常迭代拖死</small></div></div></div><div class=\"p-bar\" data-reveal=\"2\" style=\"padding:8px 18px;font-size:20px\">从 5.3 起不再重复演示怎么写短指令，顺着这三条线逐个打通真实工程深水区</div>",
      "steps": [
        "5.1–5.2 成立的三条前提",
        "环境一变，撞出三大深水区难题",
        "5.3 起顺着三条线各个击破"
      ],
      "script": [
        "【操作提示｜停留课件第 10 页第 1 步，从上到下扫过左侧绿色三条“浅水区前提”；不切窗口】\n\n回头看 5.1 和 5.2，这两节都跑在纯数据层，有三条顺风前提：规则写得死死的，短指令就很稳；一共只改几个文件，自己扫一眼 diff 就能看完；13 组例子输入输出固定，脚本条条卡死就行。",
        "【操作提示｜推进第 2 步，顺着中间条件箭头指向右侧三大深水区难题；不切窗口】\n\n可是一旦跨进网页界面、一次改十几个文件，这三条前提一换，立马撞出三个大难题：第一，界面交互留白多，不设边界 AI 就容易抽卡加戏，写歪了怎么止损救场；第二，一次改十几个文件，肉眼跟读不动，让 AI 自己 Review 又怕它产生幻觉胡说；第三，界面细节改来改去，哪些地方必须硬保护，哪些测太死会把自己拖住。",
        "【操作提示｜推进第 3 步，指向底部结论条；讲完进入下一页】\n\n所以从 5.3 开始，我们不再重复演示怎么写短指令了，直接顺着这三条线，把真实工程里的深水区难题一个个打通。"
      ],
      "teaching": [],
      "source": "index.html#p19",
      "seconds": 90
    },
    {
      "id": "p20",
      "segment": "复盘与换挡",
      "label": "带着什么进入后半章",
      "title": "带着什么进入后半章？",
      "lead": "合并图和 DiffGraph 已就位且老画布一行没改；后半章按三个工程难题推进",
      "html": "<div class=\"ch5-p20-top\"><div class=\"ch5-p20-pin\" data-reveal=\"0\"><div class=\"ch5-takeaway-card\"><span class=\"ch5-takeaway-pin\">5.2 核心结论</span><p>增量开发新功能时<br>必须守住旧功能不被破坏</p></div></div><div class=\"ch5-p20-exits\" data-reveal=\"1\"><h3>本节留下</h3><ul class=\"p-exits\"><li class=\"is-pass\"><span>合并图、只看变化与 <code>c17</code>–<code>c19</code> 上限检查</span></li><li class=\"is-pass\"><span>独立的 <code>DiffGraph.tsx</code>，老画布一行没动</span></li><li class=\"is-pass\"><span>单任务和增量守界的基本功</span></li></ul></div></div><div class=\"ch5-route-box\" data-reveal=\"2\"><div class=\"ch5-route-label\"><span class=\"p-tag\" data-role=\"us\">后半章换挡路线</span><span>不再重复演示写 Prompt，按三个工程难题逐节推进</span></div><div class=\"ch5-route-flow\"><div class=\"ch5-route-node\" data-role=\"gate\"><div class=\"ch5-route-head\"><span class=\"ch5-route-num\">5.3</span><strong>防抽卡与救场</strong></div><p>借做双输入对比「抽卡」和「守规矩」<br>翻车了怎么救回来</p></div><div class=\"ch5-route-arrow\" aria-hidden=\"true\"><svg viewBox=\"0 0 48 20\"><defs><marker id=\"ch5-arr-r1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#243042\"/></marker></defs><path class=\"ch5-shift-path\" style=\"--dash:40;--delay:0.12s\" d=\"M 4 10 L 38 10\" fill=\"none\" stroke=\"#243042\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-arr-r1)\"/></svg></div><div class=\"ch5-route-node\" data-role=\"us\"><div class=\"ch5-route-head\"><span class=\"ch5-route-num\">5.4</span><strong>分层审和整体验收</strong></div><p>改了一大堆怎么审、怎么抓 AI 瞎审<br>哪些该硬卡，哪些别过度保护</p></div><div class=\"ch5-route-arrow\" aria-hidden=\"true\"><svg viewBox=\"0 0 48 20\"><defs><marker id=\"ch5-arr-r2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#243042\"/></marker></defs><path class=\"ch5-shift-path\" style=\"--dash:40;--delay:0.36s\" d=\"M 4 10 L 38 10\" fill=\"none\" stroke=\"#243042\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-arr-r2)\"/></svg></div><div class=\"ch5-route-node\" data-role=\"tool\"><div class=\"ch5-route-head\"><span class=\"ch5-route-num\">5.5</span><strong>卡点招数与复盘</strong></div><p>带走 4 个卡住时马上能用的实用招数<br>看看学到这里能搞定多大的项目</p></div></div></div>",
      "steps": [
        "5.2 核心结论",
        "本节留下的成果",
        "后半章换挡路线"
      ],
      "script": [
        "【操作提示｜停留课件第 11 页第 1 步，指向左侧“5.2 核心结论”贴纸；不切窗口】\n\n5.2 最重要的一句话就贴在这里：增量开发新功能时，必须守住旧功能不被破坏。",
        "【操作提示｜推进第 2 步，指向右上角“本节留下”清单；不切窗口】\n\n到这里，纯数据层和画布壳子已经全部就位：仓库里留好了合并图生成、只看变化筛选、c17 到 c19 上限检查，而且原画布一行没改，同时带走了单任务和增量守界的基本功。",
        "【操作提示｜推进第 3 步，顺着下方三站流程图依次指向 5.3、5.4、5.5 节点】\n\n带着这些家伙进入后半章：5.3 借着做双输入网页，现场对比“放手抽卡”和“守规矩”的差别，再讲翻车了怎么救场；5.4 讲改了一大堆文件怎么分层 Review、怎么抓 AI 瞎审、验证做多重；5.5 再送上几个卡住时马上能用的实用招数，看看学到这里能搞定多大的项目。"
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
      "label": "被删的字段",
      "seconds": 360
    },
    {
      "label": "发指令",
      "seconds": 180
    },
    {
      "label": "验收过关",
      "seconds": 210
    },
    {
      "label": "复盘与换挡",
      "seconds": 180
    }
  ]
};
