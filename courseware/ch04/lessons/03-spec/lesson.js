window.lesson = {
  "title": "如何解决 Brief 遗留问题，并确定行为规范？",
  "chapter": "第 4 章 · SDD",
  "section": "04.03",
  "summary": "用几段小 JSON 看清同一句需求的不同合理做法，由人看过代价后拍板，再让 Agent 起草、人工审查，写出第二份文档 Spec。",
  "scenes": [
    {
      "id": "p26",
      "segment": "开篇",
      "layout": "lesson-cover",
      "label": "如何解决 Brief 遗留问题，并确定行为规范？",
      "title": "写细了，怎么还会跑偏？",
      "lead": "这一节看清同一句需求的不同做法，由人拍板定下规矩，写出第二份文档 Spec。",
      "html": "<ol class=\"p-map\"><li class=\"is-done\"><b>4.1</b>接手工程</li><li class=\"is-done\"><b>4.2</b>形成 Brief</li><li class=\"is-now\"><b>4.3</b>批准 Spec</li><li><b>4.4</b>写验收</li><li><b>4.5</b>拆任务</li><li><b>4.6</b>MCP 工具</li></ol><div class=\"ch4-layers\" data-reveal=\"1\"><div class=\"ch4-layer is-done\"><div class=\"ch4-layer-top\"><h3>Brief</h3><span class=\"ch4-layer-state\">✓</span></div><code>BRIEF.md</code></div><div class=\"ch4-layer is-lit\"><div class=\"ch4-layer-top\"><h3>Spec</h3><span class=\"ch4-layer-state\">本节</span></div><code>SPEC.md</code></div><div class=\"ch4-layer is-todo\"><div class=\"ch4-layer-top\"><h3>Acceptance</h3><span class=\"ch4-layer-state\">后续</span></div><code>ACCEPTANCE.md</code></div><div class=\"ch4-layer is-todo\"><div class=\"ch4-layer-top\"><h3>Plan</h3><span class=\"ch4-layer-state\">后续</span></div><code>PLAN.md</code></div><div class=\"ch4-layer is-todo\"><div class=\"ch4-layer-top\"><h3>Tasks</h3><span class=\"ch4-layer-state\">后续</span></div><code>TASKS.md</code></div></div><div class=\"ch4-handoff\" data-reveal=\"2\"><div class=\"p-box is-soft\" data-role=\"ctx\"><span class=\"p-tag\" data-role=\"ctx\">4.2 接过来</span><h3>Brief 和待定问题</h3><p>需求原稿 · 源码事实 · Open 问题清单</p></div><div class=\"ch4-arrow\" aria-hidden=\"true\"><i>→</i></div><div class=\"p-box\" data-role=\"us\"><span class=\"p-tag\" data-role=\"us\">4.3 要产出</span><ul class=\"ch4-mini-list\"><li>由人拍板的核心规矩与代价</li><li><code>SPEC.md</code>（带 REQ 编号、状态和来源）</li><li>每条 Open 问题的明确去向</li></ul></div></div>",
      "steps": [
        "本章位置",
        "这一节补哪一层",
        "从 Open 问题开始"
      ],
      "script": [
        "【操作提示｜停留课件 p26 第 1 步，指向章节地图上的 4.3；不切窗口】\n\n上一节，我们把需求原稿存进了仓库、带着它查了源码，还写出了第一份文档 Brief。Brief 的最后一节叫 Open 问题，放的都是原文没定下来、又会影响怎么做的关键问题。",
        "【操作提示｜推进第 2 步，指向五层横向条里实心的 Spec】\n\n这一节补五层里的第二层：Spec。它专门回答：到底什么算不同，用户最后在界面上看到什么。",
        "【操作提示｜推进第 3 步，指向右下方本节要产出卡片；讲完进入 p27】\n\n可能有人会想：需求原文写了好几条，Brief 也整理得挺清楚，直接让 AI 写不就行了吗？干嘛还要单独多写一份 Spec？要求写得挺细，为什么还是会跑偏？我们打开上一节的 Open 问题就明白了。"
      ],
      "teaching": [],
      "source": "index.html#p26",
      "seconds": 90
    },
    {
      "id": "p27",
      "segment": "开篇",
      "label": "Open 问题里还剩什么",
      "title": "打开 Brief，Open 问题里还剩什么？",
      "lead": "这页说明怎么看 Brief 里的 Open 问题：先分清它会怎样影响界面结果、有哪些依据，再记住 Agent 的建议只能参考，拍板得由人来做。",
      "html": "<div class=\"ch4-2col\"><div class=\"p-box\" data-role=\"ctx\" data-reveal=\"0\"><span class=\"p-tag\" data-role=\"ctx\">1 · 先看问题和依据</span><h3 style=\"margin:8px 0\">先看清它会影响什么</h3><p style=\"font-size:18.5px;margin:0\">这条会影响界面上什么结果？<br>原文和源码给了什么依据？</p></div><div class=\"p-box\" data-role=\"agent\" data-reveal=\"1\"><span class=\"p-tag\" data-role=\"agent\">2 · 再看 Agent 的建议</span><h3 style=\"margin:8px 0\">建议只是参考，不是拍板</h3><p style=\"font-size:18.5px;margin:0\">界面效果怎么选，由人拍板<br>代码怎么改，留给 4.5 的 Plan</p></div></div><div class=\"ch4-pop-dock\" data-reveal=\"2\" style=\"margin-top:14px;flex-direction:row;align-items:center;justify-content:space-between;flex-wrap:wrap\"><span class=\"p-chip\" data-role=\"us\">从自己的 Brief 找对应主题</span><details class=\"p-pop\"><summary>示例：一条 Open 问题</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>Open 问题：一条实跑片段</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><p style=\"margin:0 0 8px;font-size:17px\">备课时的一个问题；每个人的 Brief 以实际内容为准</p><div><a href=\"assets/brief-open-20261109.png\"><img src=\"assets/brief-open-20261109.png\" alt=\"一次实跑中关于数组对齐的 Open 问题：包含原文出处、现状影响和标为非决定的建议\" style=\"display:block;max-width:100%;max-height:360px;width:auto;height:auto;margin:auto\"></a></div></div></details></div>",
      "steps": [
        "打开 Brief",
        "识别问题和建议",
        "从自己的问题开始"
      ],
      "script": [
        "【操作提示｜停留课件 p27 第 1 步；切到编辑器，打开基线副本中的 docs/specs/BRIEF.md，滚到 Open 问题一节，再切回课件】\n\n先打开上一节写出的 Brief，滚到 Open 问题。每个人的条数和编号可能不太一样，先找出一两条来看：它会影响界面上什么结果？需求原文和源码调查给了什么依据？",
        "【操作提示｜推进第 2 步；切到现场 Brief，指出一条问题，查看是否附有建议，再切回课件】\n\n再看一眼 Agent 有没有在下面写建议。记住：代码怎么改的建议，咱们留给 4.5 的 Plan；但界面效果怎么选，建议只能当参考，最终必须由人拍板。",
        "【操作提示｜推进第 3 步，指向“示例：一条 Open 问题”；讲完进入 p28】\n\n屏幕底下截了一张我备课实跑时的片段，大家可以对照着看。下面咱们拿几段极小的 JSON 试一下，看看同一个问题摆在面前，到底有哪几种说得通的结果。"
      ],
      "teaching": [],
      "source": "index.html#p27",
      "seconds": 90
    },
    {
      "id": "p28",
      "segment": "几种结果",
      "label": "键换序与类型变化",
      "title": "键换了顺序、1 变成 \"1\"，算不算变？",
      "lead": "这页用两组小 JSON 摆出两个分歧：对象键换顺序算不算改、数字 1 变成字符串 \"1\" 算不算变，不同理解会做出截然不同的结果。",
      "html": "<div class=\"ch4-split\" style=\"grid-template-columns:minmax(0,0.94fr) 28px minmax(0,1.22fr);gap:10px 12px;align-items:center\"><div class=\"ch4-2col\" data-reveal=\"0\" style=\"gap:8px\"><div class=\"p-code\" data-role=\"ink\"><div class=\"p-code-head\"><span>Before</span></div><pre style=\"font-size:17.5px;padding:7px 10px\">{&quot;a&quot;:1,&quot;b&quot;:2}</pre></div><div class=\"p-code\" data-role=\"ink\"><div class=\"p-code-head\"><span>After</span></div><pre style=\"font-size:17.5px;padding:7px 10px\">{&quot;b&quot;:2,&quot;a&quot;:1}</pre></div></div><div class=\"ch4-arrow\" data-reveal=\"1\" style=\"min-width:0\"><i>→</i></div><div class=\"ch4-2col\" data-reveal=\"1\" style=\"gap:8px\"><div class=\"p-box\" data-role=\"ctx\" style=\"padding:7px 12px\"><span class=\"p-tag\" data-role=\"ctx\">按字段逐个比</span><h3 style=\"font-size:19.5px;margin:3px 0 2px\">没有差异</h3><p style=\"font-size:17px;margin:0;line-height:1.3\">两个字段的值都没变</p></div><div class=\"p-box\" data-role=\"gate\" style=\"padding:7px 12px\"><span class=\"p-tag\" data-role=\"gate\">按文本逐行比</span><h3 style=\"font-size:19.5px;margin:3px 0 2px\">两行都变了</h3><p style=\"font-size:17px;margin:0;line-height:1.3\">位置换了，两行都不一样</p></div></div><div class=\"ch4-2col\" data-reveal=\"2\" style=\"gap:8px\"><div class=\"p-code\" data-role=\"ink\"><div class=\"p-code-head\"><span>Before</span></div><pre style=\"font-size:17.5px;padding:7px 10px\">{&quot;n&quot;:1}</pre></div><div class=\"p-code\" data-role=\"ink\"><div class=\"p-code-head\"><span>After</span></div><pre style=\"font-size:17.5px;padding:7px 10px\">{&quot;n&quot;:&quot;1&quot;}</pre></div></div><div class=\"ch4-arrow\" data-reveal=\"3\" style=\"min-width:0\"><i>→</i></div><div class=\"ch4-2col\" data-reveal=\"3\" style=\"gap:8px\"><div class=\"p-box\" data-role=\"ctx\" style=\"padding:7px 12px\"><span class=\"p-tag\" data-role=\"ctx\">只看界面显示</span><h3 style=\"font-size:19.5px;margin:3px 0 2px\">看着没变</h3><p style=\"font-size:17px;margin:0;line-height:1.3\">界面上都显示成 1</p></div><div class=\"p-box\" data-role=\"gate\" style=\"padding:7px 12px\"><span class=\"p-tag\" data-role=\"gate\">值和类型一起看</span><h3 style=\"font-size:19.5px;margin:3px 0 2px\">确实变了</h3><p style=\"font-size:17px;margin:0;line-height:1.3\">数字变成了字符串</p></div></div></div><div class=\"p-bar\" data-reveal=\"4\" style=\"margin-top:6px\">原文说：字段顺序“组里意见不太一致”；<code>1</code> 变 <code>\"1\"</code>“这种我们也想知道”</div>",
      "steps": [
        "键换了顺序",
        "两种结论",
        "1 变成 \"1\"",
        "两种结论",
        "原文怎么说"
      ],
      "script": [
        "【操作提示｜停留课件 p28 第 1 步，指向第一组 Before 和 After】\n\n先看第一组小例子：Before 是 a 等于 1、b 等于 2，After 把这两个字段换了个顺序，值一点没变。",
        "【操作提示｜推进第 2 步，指向第一组箭头和两张结论卡】\n\n如果按字段逐个比，a 还是 1、b 还是 2，结论是没有差异；如果按文本一行一行比，两行位置全换了，就变成两行都变了。你发现没有，两种做法都说得通。",
        "【操作提示｜推进第 3 步，指向第二组 Before 和 After】\n\n再看第二组：n 原来是数字 1，现在变成了带引号的字符串 1。",
        "【操作提示｜推进第 4 步，指向第二组箭头和两张结论卡】\n\n只看界面上显示出来的样子，两个都写着 1，看着像没变；如果把值和类型一起看，数字变成字符串，确实变了。",
        "【操作提示｜推进第 5 步，指向底部横条】\n\n回过头翻一眼需求原文：字段顺序那件事，原文写着组里意见不太一致——需求方自己就没定；1 变成字符串 1，原文说这种我们也想知道，但没定死归哪一类变化。"
      ],
      "teaching": [],
      "source": "index.html#p28",
      "seconds": 150
    },
    {
      "id": "p29",
      "segment": "几种结果",
      "label": "数组插入",
      "title": "数组开头插一项，后面怎么对上？",
      "lead": "这页拿数组开头插一项做对比：按位置硬对会算出 3 处差异，先认出同一个元素再对齐只算 1 处，选哪种必须由人定死。",
      "html": "<div class=\"ch4-split\" style=\"--cols:minmax(0,0.78fr) minmax(0,1.08fr) minmax(0,1.08fr);gap:16px;align-items:start\"><div data-reveal=\"0\" style=\"display:flex;flex-direction:column;gap:10px\"><div class=\"p-code\" data-role=\"ink\"><div class=\"p-code-head\"><span>Before</span></div><pre style=\"font-size:17.5px;padding:7px 10px\">[10,20]</pre></div><div class=\"p-code\" data-role=\"ink\"><div class=\"p-code-head\"><span>After</span></div><pre style=\"font-size:17.5px;padding:7px 10px\">[5,10,20]</pre></div></div><div class=\"p-box\" data-role=\"ctx\" data-reveal=\"1\"><span class=\"p-tag\" data-role=\"ctx\">按索引逐项比</span><ul style=\"margin:8px 0;padding-left:20px;font-size:19px;line-height:1.55;font-family:var(--p-mono)\"><li>[0] 10 → 5　changed</li><li>[1] 20 → 10　changed</li><li>[2] + 20　added</li></ul><h3 style=\"font-size:22px;margin:0\">3 处差异</h3></div><div class=\"p-box\" data-role=\"us\" data-reveal=\"2\"><span class=\"p-tag\" data-role=\"us\">先认元素再对齐</span><ul style=\"margin:8px 0;padding-left:20px;font-size:19px;line-height:1.55;font-family:var(--p-mono)\"><li>+ 5　added</li><li>10　不变</li><li>20　不变</li></ul><h3 style=\"font-size:22px;margin:0\">1 处差异</h3></div></div><div class=\"p-bar\" data-reveal=\"3\" style=\"margin-top:14px\">怎么才算<b>“同一个元素”</b>、用哪种对齐办法，必须由人来定</div>",
      "steps": [
        "插入一项",
        "按索引",
        "按元素对齐",
        "怎样算同一个"
      ],
      "script": [
        "【操作提示｜停留课件 p29 第 1 步，指向左侧 Before 和 After】\n\n数组比起来分歧更大。Before 是 10、20，After 只在最前面插了一个 5，变成 5、10、20。",
        "【操作提示｜推进第 2 步，从上到下指“按索引逐项比”一栏】\n\n如果按位置硬对：第 0 位 10 变成 5，第 1 位 20 变成 10，第 2 位多出一个 20。明明只插了一项，图上标出 3 处差异。",
        "【操作提示｜推进第 3 步，指向“先认元素再对齐”一栏】\n\n如果先认出 10 和 20 还是原来的元素，再对齐着比，结果就是开头新增一个 5，一共只有 1 处差异。这个看着是不是更符合直觉？",
        "【操作提示｜推进第 4 步，指向底部横条】\n\n可符合直觉是有代价的：得先定死怎么算“同一个元素”。数字能按值认，要是对象列表呢，按 id 还是按全部字段？上一节 Agent 也在建议里提过 LCS 或业务主键。挑哪一种、这一版做不做，必须由人来定。"
      ],
      "teaching": [],
      "source": "index.html#p29",
      "seconds": 120
    },
    {
      "id": "p30",
      "segment": "几种结果",
      "label": "为什么还会跑偏",
      "title": "要求写得挺细，为什么还是会跑偏？",
      "lead": "这页点破需求写细了还是会跑偏的原因：只要规则留着空白，不同开发者和 Agent 都会按自己的习惯补上，必须先把分歧拍板写死。",
      "html": "<div class=\"p-box\" data-role=\"us\" data-reveal=\"0\" style=\"padding:10px 18px\"><span class=\"p-tag\" data-role=\"us\">需求原文</span><h3 style=\"font-size:22px;margin:6px 0 0\">“把不同的地方高亮出来”　“数组也要支持”</h3></div><div class=\"ch4-fork-cue\" data-reveal=\"1\">↓ 没写死的空白处，谁写就按谁的默认习惯补 ↓</div><div class=\"ch4-3col\" data-reveal=\"1\"><div class=\"p-box\" data-role=\"ink\"><h3 style=\"font-size:21px;margin:0 0 6px\">实现者 A</h3><p style=\"font-size:18px;margin:0\">键序算变化，数组按索引比</p></div><div class=\"p-box\" data-role=\"ink\"><h3 style=\"font-size:21px;margin:0 0 6px\">实现者 B</h3><p style=\"font-size:18px;margin:0\">键序不算，数组按元素对齐</p></div><div class=\"p-box\" data-role=\"agent\"><h3 style=\"font-size:21px;margin:0 0 6px\">Agent</h3><p style=\"font-size:18px;margin:0\">挑它最常见的默认做法补上</p></div></div><div class=\"p-bar\" data-reveal=\"2\" style=\"margin-top:6px\">想不跑偏，只有一条路：看清代价后<b>由人拍板</b>，写成大家都照着做的规矩</div>",
      "steps": [
        "原文写了什么",
        "各自补上默认",
        "由人决定，写成规则"
      ],
      "script": [
        "【操作提示｜停留课件 p30 第 1 步，指向顶部需求原文卡片】\n\n回到这一节开头的问题：要求写得挺细，为什么还是会跑偏？你看原文里写了要高亮不同、要支持数组，可键换顺序算不算变、数组元素怎么对上，原文都没写死。",
        "【操作提示｜推进第 2 步，指向中间引导条和下面三张卡片】\n\n只要文档里留了空白，谁写代码就会按谁的默认习惯去补。实现者 A 可能觉得键序算变化、数组按索引；实现者 B 可能反过来；Agent 也一样，它会挑自己最常见的一套做法直接补上去。",
        "【操作提示｜推进第 3 步，指向底部横条；讲完进入 p31】\n\n想不跑偏只有一条路：人把这几种做法和各自的代价看清楚，当面拍板，写成大家都照着做的规矩。"
      ],
      "teaching": [],
      "source": "index.html#p30",
      "seconds": 90
    },
    {
      "id": "p31",
      "segment": "人来决定",
      "label": "课程怎么定",
      "title": "三个核心问题，课程这样拍板",
      "lead": "这页直接给出三个核心问题的拍板和代价：忽略对象键顺序、数组按索引逐项比、值或类型变了都记为 changed。",
      "html": "<div class=\"p-qlist\" style=\"gap:10px\"><div class=\"p-qrow\" data-reveal=\"0\"><span class=\"p-n\">1</span><div class=\"ch4-dec-row\"><div class=\"ch4-dec-main\"><h3>对象键换了顺序，算不算变？</h3><p><b>拍板：</b>不算，忽略对象键顺序</p></div><div class=\"ch4-dec-cost\"><b>代价或范围：</b>真在意字段顺序的场景这次不管</div></div></div><div class=\"p-qrow\" data-reveal=\"1\"><span class=\"p-n\">2</span><div class=\"ch4-dec-row\"><div class=\"ch4-dec-main\"><h3>数组怎么比？</h3><p><b>拍板：</b>按索引逐项比</p></div><div class=\"ch4-dec-cost\"><b>代价或范围：</b>开头插一项，后面会跟着标成改动；元素对齐和移动检测这次不做</div></div></div><div class=\"p-qrow\" data-reveal=\"2\"><span class=\"p-n\">3</span><div class=\"ch4-dec-row\"><div class=\"ch4-dec-main\"><h3><code>1</code> 变成 <code>\"1\"</code> 怎么算？</h3><p><b>拍板：</b>值或类型变了都记为 changed</p></div><div class=\"ch4-dec-cost\"><b>代价或范围：</b>不再单独细分“只是类型变了”</div></div></div></div>",
      "steps": [
        "键换序",
        "数组",
        "类型变化"
      ],
      "script": [
        "【操作提示｜停留课件 p31 第 1 步，指向第 1 行】\n\n这门课里，我就充当需求负责人，把这几个核心问题一个一个拍板定下来。第一条：对象键换顺序不算差异，直接忽略。我们要认的代价是：真在意字段顺序的场景，这次不管。",
        "【操作提示｜推进第 2 步，指向第 2 行】\n\n第二条：数组按索引逐项比。我故意收窄成按索引，图的是规矩简单、后面也方便我们手算对账。代价刚才看到了：开头插一项，后面全都会标成改动，这个得写进 Spec 说明白；至于按元素对齐和移动检测，这次先不做。",
        "【操作提示｜推进第 3 步，指向第 3 行】\n\n第三条：值变了或者类型变了，统统记为 changed，不再单独分出一个“仅类型变化”。"
      ],
      "teaching": [],
      "source": "index.html#p31",
      "seconds": 90
    },
    {
      "id": "p32",
      "segment": "人来决定",
      "label": "删掉的字段画在哪",
      "title": "删掉的字段，画在哪？",
      "lead": "这页解决删掉的字段画在哪：只画 After 会直接丢掉删除项，所以改成一张合并图，留下 removed 节点，并给父节点挂提醒标记但不算进总数。",
      "html": "<div class=\"ch4-split\" style=\"--cols:minmax(0,0.88fr) minmax(0,0.74fr) minmax(0,1.32fr);gap:14px;align-items:start\"><div data-reveal=\"0\" style=\"display:flex;flex-direction:column;gap:8px\"><div class=\"p-code\" data-role=\"ink\"><div class=\"p-code-head\"><span>Before</span></div><pre style=\"font-size:17.5px;padding:7px 10px\">{&quot;config&quot;:{&quot;retry&quot;:3,&quot;debug&quot;:true}}</pre></div><div class=\"p-code\" data-role=\"ink\"><div class=\"p-code-head\"><span>After</span></div><pre style=\"font-size:17.5px;padding:7px 10px\">{&quot;config&quot;:{&quot;retry&quot;:5}}</pre></div></div><div data-reveal=\"1\"><h3 style=\"font-size:19px;margin:0 0 6px\">只画 After</h3><ul class=\"p-tree\"><li><span class=\"p-path\">config</span><ul><li><span class=\"p-path\">retry: 5</span></li></ul></li></ul><p style=\"font-size:18px;color:var(--p-muted);margin:6px 0 0\">debug 直接不见了</p></div><div data-reveal=\"2\"><h3 style=\"font-size:19px;margin:0 0 6px\">合并图（示意）</h3><ul class=\"p-tree\"><li class=\"is-open\"><span class=\"p-path\">config</span><span class=\"ch4-sym is-anc\">▽ 下面有变化</span><span class=\"ch4-sym is-nocnt\">不计入</span><ul><li class=\"is-target\"><span class=\"p-path\">retry: 3 → 5</span><span class=\"ch4-sym is-chg\">~ changed</span></li><li class=\"is-block\"><span class=\"p-path\">debug: true</span><span class=\"ch4-sym is-rem\">− removed</span></li></ul></li></ul></div></div><div class=\"p-bar\" data-reveal=\"3\" style=\"margin-top:12px\">直接差异算 <b>2 处</b>；config 挂 <code>hasDiffDescendant</code>（连带提醒标记），不计入总数</div><p class=\"source-note\" style=\"margin-top:4px\">合并图为课程示意，JSON Diff 尚未实现</p>",
      "steps": [
        "一个嵌套例子",
        "只画 After",
        "合并图",
        "数一数"
      ],
      "script": [
        "【操作提示｜停留课件 p32 第 1 步，指向左侧 Before 和 After】\n\n怎么比定下来了，还要定怎么画。JSON Crack 是用图展示结构的，看这个嵌套小例子：config 下面，retry 从 3 变成 5，debug 整个被删掉了。",
        "【操作提示｜推进第 2 步，指向中间“只画 After”】\n\n如果图上只画 After，那只剩 config 和 retry，debug 直接不见了——可需求原文第 4 条专门提过，删掉的字段也得能看见。",
        "【操作提示｜推进第 3 步，依次指合并图里的三个节点】\n\n所以咱们要画在一张合并图里：retry 标成 changed；debug 只在 Before 里有，标成 removed 留在图上；config 两边都是对象没改过，还是 unchanged，但给它挂一个连带提醒标记 hasDiffDescendant，意思是“它下面有改动”，方便用户顺着找下去。",
        "【操作提示｜推进第 4 步，指向底部横条】\n\n这样一数，直接差异是 2 处，挂提醒标记的 config 不算进总数里。一共有 added、removed、changed、unchanged 四种直接状态，外加这一个提醒标记。右边这张图是我自己画的示意，功能还没开始写。"
      ],
      "teaching": [],
      "source": "index.html#p32",
      "seconds": 120
    },
    {
      "id": "p33",
      "segment": "人来决定",
      "label": "其余行为",
      "title": "计数、筛选、出错和上限，怎么定？",
      "lead": "这页把剩下的日常规则一次定齐：怎么算总数、只看变化怎么筛、null 和输错怎么处理、节点上限和纯本地运行怎么守。",
      "html": "<div class=\"ch4-rule-groups\"><div class=\"p-box ch4-rule-card\" data-role=\"us\" data-reveal=\"0\"><span class=\"p-tag\" data-role=\"us\">1 · 计数、筛选与 null</span><div class=\"ch4-rule-items\"><div class=\"ch4-rule-item\"><strong>差异计数</strong><span>只数直接差异，父级提醒不计；整块增删只在根算 1 处，子节点照标状态</span></div><div class=\"ch4-rule-item\"><strong>只看变化</strong><span>藏起没变的，留着通往差异的祖先和 <code>removed</code>；总数不变</span></div><div class=\"ch4-rule-item\"><strong>值为 null</strong><span>等同于该路径不存在，按同样增删规则算</span></div></div></div><div class=\"p-box ch4-rule-card\" data-role=\"gate\" data-reveal=\"1\"><span class=\"p-tag\" data-role=\"gate\">2 · 输错与节点上限</span><div class=\"ch4-rule-items\"><div class=\"ch4-rule-item\"><strong>输入出错</strong><span>指明是 Before 还是 After 错，留着上次有效结果；没比过就显示空状态</span></div><div class=\"ch4-rule-item\"><strong>节点上限</strong><span>沿用仓库现有上限，<code>removed</code> 也计入；超限不画图，只提示图太大</span></div></div></div><div class=\"p-box ch4-rule-card\" data-role=\"ctx\" data-reveal=\"2\"><span class=\"p-tag\" data-role=\"ctx\">3 · 本地、可读与暂缓</span><div class=\"ch4-rule-items\"><div class=\"ch4-rule-item\"><strong>本地处理</strong><span>全在浏览器本地算，JSON 内容不发往网络</span></div><div class=\"ch4-rule-item\"><strong>能看能用</strong><span>状态除颜色外必配文字或符号；360px 窄屏也能操作</span></div><div class=\"ch4-rule-item\"><strong>先暂缓</strong><span>VS Code 插件、其他格式标为 <code>Deferred</code></span></div></div></div></div>",
      "steps": [
        "计数、筛选与 null",
        "出错与上限",
        "本地、可辨认与暂缓"
      ],
      "script": [
        "【操作提示｜停留课件 p33 第 1 步，指向第 1 张卡“计数、筛选与 null”】\n\n剩下几件日常一定会碰到的事，写验收前也一起拍板。先看第一组：计数只数直接差异，父级提醒不计，整块对象或数组增删只在根上算 1 处，子节点照样标状态；点“只看变化”时藏起没变的，通往差异的祖先和 removed 留着带路，总数不变；还有字段值为 null，直接当成路径不存在，按同样增删规则算。",
        "【操作提示｜推进第 2 步，指向第 2 张卡“输错与节点上限”】\n\n再看第二组出错和上限：万一输错了 JSON，界面要指明是 Before 还是 After 错，同时保留上一次比对的结果，要是还没比过就显示空状态；节点上限沿用仓库现有的设定，注意 removed 节点也要算进上限里，超限就不画图了，只提示图太大。",
        "【操作提示｜推进第 3 步，指向第 3 张卡“本地、可读与暂缓”】\n\n最后一组：所有比较全在浏览器本地算，JSON 内容不发往网络；各种状态不能光靠颜色区分，必须配上文字或符号，而且 360 像素的手机窄屏也能操作；至于 VS Code 插件和其他格式，先标成 Deferred 暂缓。"
      ],
      "teaching": [],
      "source": "index.html#p33",
      "seconds": 90
    },
    {
      "id": "p34",
      "segment": "写成 Spec",
      "label": "Spec 里写什么",
      "title": "拍完板，Spec 里到底写什么？",
      "lead": "这页画清 Spec 的内容边界：只写用户能看见的效果，不写代码怎么改，并且每条规则都要配上编号、状态和来源。",
      "html": "<div class=\"ch4-split\" style=\"--cols:minmax(0,1fr) 52px minmax(0,1fr)\"><div class=\"p-box\" data-role=\"us\" data-reveal=\"0\"><span class=\"p-tag\" data-role=\"us\">进 Spec · 用户能看到的效果</span><h3 style=\"margin:6px 0\">“对象键顺序不同，不算差异”</h3><p style=\"font-size:18px;margin:0\">拿例子能直接对错，以后换代码写法也不用改这句</p></div><div class=\"ch4-arrow\" data-reveal=\"1\"><span style=\"font-size:24px;font-weight:700\">≠</span></div><div class=\"p-box\" data-role=\"ink\" data-reveal=\"1\"><span class=\"p-tag\" data-role=\"ink\">留给 Plan · 代码怎么改</span><h3 style=\"margin:6px 0\">“在解析函数里先把键排序再比较”</h3><p style=\"font-size:18px;margin:0\">说的是代码做法，留给 4.5 结合源码再定</p></div></div><div class=\"ch4-3col\" style=\"margin-top:12px\" data-reveal=\"2\"><div class=\"p-box\" data-role=\"ctx\"><span class=\"p-tag\" data-role=\"ctx\">编号</span><h3 style=\"font-size:20px;margin:6px 0 0\">REQ-01、REQ-02……</h3></div><div class=\"p-box\" data-role=\"ctx\"><span class=\"p-tag\" data-role=\"ctx\">状态</span><h3 style=\"font-size:20px;margin:6px 0 0\">Approved 已批 · Draft 待定 · Deferred 暂缓</h3></div><div class=\"p-box\" data-role=\"ctx\"><span class=\"p-tag\" data-role=\"ctx\">来源</span><h3 style=\"font-size:20px;margin:6px 0 0\">指回 Brief 哪一节、哪个 Open 问题</h3></div></div>",
      "steps": [
        "行为规则",
        "实现安排",
        "编号、状态、来源"
      ],
      "script": [
        "【操作提示｜停留课件 p34 第 1 步，指向左栏“进 Spec”】\n\n拍完板要写进 Spec 了，写的时候盯紧 4.1 立的那条界线。看左边这句：“对象键顺序不同，不算差异”——用户看得见、拿例子能直接对错，以后代码就算换一种写法，这句规矩也不用改，这就该进 Spec。",
        "【操作提示｜推进第 2 步，指向右栏“留给 Plan”】\n\n看右边这句：“在解析函数里先把键排序再比较”——它说的是代码怎么写，换个改法就得跟着重写。这种实现安排，全部留给 4.5 的 Plan 结合源码定，千万别写进 Spec。",
        "【操作提示｜推进第 3 步，依次指下方三张小卡】\n\n写进 Spec 的每条规则，还要配齐三样标签：一个 REQ 编号，方便后面的验收和任务对应；一个状态——已批是 Approved，还缺决定是 Draft，这次不做是 Deferred；最后标明它来自 Brief 的哪一节或哪个 Open 问题。这样每件事都有交代。"
      ],
      "teaching": [],
      "source": "index.html#p34",
      "seconds": 90
    },
    {
      "id": "p35",
      "segment": "写成 Spec",
      "label": "让 Agent 起草 Spec",
      "title": "让 Agent 起草第二份文档：Spec",
      "lead": "这页说明起草 Spec 的请求要点：把 Brief 和刚拍板的决定清单交给 Agent，要求每条规则带编号、状态和来源，写清 Open 问题去向，不碰代码。",
      "html": "<div class=\"ch4-delegation\"><div class=\"ch4-del-col\" data-reveal=\"0\"><div class=\"p-box ch4-del-card\" data-role=\"ctx\"><span class=\"p-tag\" data-role=\"ctx\" style=\"margin-bottom:2px;align-self:flex-start\">读哪些依据</span><div class=\"ch4-file-stack\"><div class=\"ch4-file-chip\" data-role=\"ctx\"><code>docs/specs/BRIEF.md</code><span>已审过的问题与依据</span></div><div class=\"ch4-file-chip\" data-role=\"ctx\"><code>课程决定清单</code><span>含键序、数组、类型与 null 规则</span></div></div><p class=\"ch4-del-note\">把已拍板的决定逐条写进请求；还没定的标待定</p></div></div><div class=\"ch4-contract\"><div class=\"ch4-contract-row\" data-key=\"依据与目标\" data-reveal=\"0\"><span class=\"ch4-contract-key\">依据与产出</span><span>照我的 Brief，起草 <code>docs/specs/SPEC.md</code></span></div><div class=\"ch4-contract-row\" data-key=\"规则要求\" data-reveal=\"1\"><span class=\"ch4-contract-key\">每条规则</span><span>带 REQ 编号 · 用户能看能验 · 状态 · 来源</span></div><div class=\"ch4-contract-row\" data-key=\"边界分流\" data-reveal=\"2\"><span class=\"ch4-contract-key\">Open 问题</span><span>每条写清去向；没定的留给人，不写代码怎么改</span></div><div class=\"ch4-contract-row\" data-key=\"请求约束\" data-reveal=\"3\"><span class=\"ch4-contract-key\">改完核对</span><span>只新建 <code>SPEC.md</code>，写完跑 <code>git status</code></span></div></div><div class=\"ch4-del-col\"><div class=\"p-box ch4-del-card\" data-role=\"agent\" data-reveal=\"0\"><span class=\"p-tag\" data-role=\"agent\" style=\"margin-bottom:2px;align-self:flex-start\">请 Agent 起草</span><div class=\"ch4-file-stack\"><div class=\"ch4-file-chip\" data-role=\"agent\"><code>docs/specs/SPEC.md</code><span>供下一页逐条审查</span></div></div></div><div class=\"ch4-pop-dock\" data-reveal=\"3\"><span class=\"ch4-pop-dock-hint\">把决定写进请求，示例仅供参考</span><details class=\"p-pop\"><summary>示例：按实际 Brief 调整请求</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>请求表达示例</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><p style=\"margin:0 0 8px;font-size:17px\">按你自己的 Brief 与决定清单改写，下面先给简版表达方式，再附课堂演练时教师使用的完整 Prompt 供参考</p><div class=\"p-code\"><div class=\"p-code-head\"><span>请求示例（简版）</span></div><pre style=\"padding:12px 14px;white-space:pre-wrap;font-size:17px;line-height:1.55\">依据 docs/specs/BRIEF.md 起草 docs/specs/SPEC.md。\n已确认的决定包括：对象键顺序忽略；数组按索引比较；值或类型改变都记为 changed；字段值为 null 按该路径不存在处理；筛选不改变差异数；沿用节点上限。\n每条规则带 REQ 编号、状态和 Brief 来源；尚未决定的保留 Draft，不混入文件名或函数名。</pre></div><p style=\"margin:12px 0 6px;font-size:17px\"><b>课堂演练时教师 Prompt（供参考）</b>：按自己的 Brief 编号与实际决定调整，不必逐字照抄</p><div class=\"p-code\"><div class=\"p-code-head\"><span>课堂演练时教师 Prompt（供参考）</span></div><pre style=\"padding:12px 14px;white-space:pre-wrap;font-size:15.5px;line-height:1.55\">请先阅读 docs/specs/BRIEF.md，再根据这份 Brief 和下面由需求负责人确认的决定清单，起草 docs/specs/SPEC.md。\n\n本次目标是网页版 JSON Diff：同时输入 Before 和 After 两份 JSON，比较并高亮差异，提供差异摘要和“只看变化”。请把已经确认的产品行为写成规则；具体代码放在哪里、改现有页面还是新增入口、使用哪个组件或函数，留给后续 Plan。\n\n规则与状态要求：\n\n1. 每条规则使用 REQ- 编号，描述用户能观察、能够检查的行为。规则正文不规定文件名、组件名或函数名。\n2. 根据已确认的目标或下方明确决定写出的规则，标为 Approved；明确暂缓或本次不做的内容，标为 Deferred；会改变本次产品行为、但尚未决定的内容，标为 Draft，并说明还缺什么决定。\n3. Brief 中 Agent 提出的建议只是建议，不要自动写成 Approved。不要自行补充决定清单未覆盖的行为。\n4. 每条规则注明来源：Brief 的相关小节、Open 问题（OQ 编号），或下面的课程决定；有多个来源时可以同时列出，不要编造出处。\n5. 这里的 Approved 是按已确认决定起草的状态，最终还要由我逐条审查。\n\n课程决定清单：\n\n1. 对象键换序不算差异，忽略对象键顺序。真正关心字段顺序的场景不在本次范围。\n2. 数组按索引逐项比较（索引从 0 开始）。中间插入一项后，后面的项可能显示为改动；按元素对齐（含按 id / 业务主键、LCS）和移动检测是本次非目标。\n3. 同一路径的原始值或类型改变（如 1 变成 &quot;1&quot;）都记为 changed，不再细分“只是类型变了”。（1 与 1.0 等数值字面量是否算变化尚未决定，保留 Draft。）\n4. 差异有 added、removed、changed、unchanged 四种直接状态。结果画在一张合并图里，Before 独有、已删除的节点标为 removed 并保留在图上。\n5. 两侧都存在且容器类型相同的祖先保持 unchanged；如果下层有变化，额外带 hasDiffDescendant 派生标记，用于帮助找到下层变化。只带这个派生标记的祖先不计入差异数。\n6. 差异数统计直接差异。新增或删除一整个对象或数组时，只在它的根计 1 处，其中的子节点仍逐个标为 added 或 removed。\n7. “只看变化”隐藏未变化的节点，但保留通向差异所必需的祖先和 removed 节点；切换筛选不改变差异数。\n8. 字段值为 null 等同于该路径不存在，按同样的增删规则处理。\n9. 输入错误时，指明出错的是 Before 还是 After，并保留最后一次有效的比较结果；还没有成功比较过且输入出错时，显示空状态和错误提示。\n10. 合并图沿用 JSON Crack 现有的节点上限设定，不另定新数值；removed 节点也计入上限。超过上限时不渲染合并图，只提示图太大，不沿用现有提示里的外部产品升级链接。\n11. 比较在浏览器本地完成，JSON 内容不因比较功能发送到网络。\n12. 每种状态除颜色外还有文字或符号可以辨认；在 360px 宽的窗口里，两侧输入、错误提示和结果都能操作。\n13. VS Code 插件、其他数据格式（YAML/XML/CSV）以及结果写回、导出或分享标为 Deferred。\n\n请在 SPEC.md 末尾列一张 Open 问题去向表，逐条列出 Brief 中实际存在的每个 Open 问题（OQ-1 到 OQ-13），并分别说明：\n\n- 哪些部分已由课程决定或 REQ 规则处理；\n- 哪些会改变产品行为的部分仍未决定（保留 Draft，例如浏览器本地存储、节点点击弹窗细节、数值字面量等）；\n- 哪些属于具体实现安排，需要留给后续 Plan（例如入口位置与页面改造落点）。\n\n一个 Open 问题可以对应多条规则，一条规则也可以回应多个问题。对于只处理了一部分的问题，请把已决定和未决定的部分分开写，不要为了凑对应关系自行补决定。\n\n如果 Brief 中的目标、非目标或其他内容与上述决定有冲突，请在 SPEC.md 中列出冲突供我审查，不要自行忽略，也不要修改 Brief。\n\n只新建 docs/specs/SPEC.md，不修改其他文件。完成后运行 git status --short --untracked-files=all 给我看。</pre></div></div></details></div></div></div>",
      "steps": [
        "依据与产出",
        "规则怎么写",
        "Open 问题去向",
        "按实际组织请求"
      ],
      "script": [
        "【操作提示｜停留课件 p35 第 1 步，指向左栏“读哪些依据”与右上产出卡；不切窗口】\n\n现在让 Agent 动手起草第二份文档：Spec。先跟它对齐依据和目标：按 4.2 写好的 BRIEF.md 和我们刚才拍板的清单，去起草 docs/specs/SPEC.md。",
        "【操作提示｜推进第 2 步，指向中间第二行“每条规则”】\n\n再说清楚每条规则怎么写：带上 REQ 编号、只写用户能看能验的效果、标上状态和 Brief 来源，别混进代码怎么改。",
        "【操作提示｜推进第 3 步，指向中间第三行“Open 问题”】\n\n接着交代 Open 问题：Brief 里的每一条都要写清去向，拍板了的对应到 REQ，暂缓的标出来，还没定的继续留给后续人决定。记住，这里让它先标 Approved 是照我们的清单起草，写完还得人审。",
        "【操作提示｜推进第 4 步，必要时点开右侧“请求表达示例”；切到 Codex，在 4.2 的同一会话中结合当前 Brief 和已确认决定组织起草请求；等待回复后切回课件进入 p36】\n\n发请求的时候，照着你自己的 Brief 和刚才的决定清单来组织就行。点开页面右侧按钮，有简版表达和教师用的完整 Prompt 可以参考。确认要求都写上了，咱们切到 Codex 接着同一个会话发出去。"
      ],
      "repro": {
        "label": "跟做：起草 Spec",
        "steps": [
          {
            "text": "打开自己在 4.2 写的 Brief，对照 p31–p33，整理已确认的课程决定与仍未决定的问题。",
            "code": ""
          },
          {
            "text": "把已确认的决定逐条写进发给 Agent 的请求，说明依据、目标文件和规则要求；未决定的标明待定。",
            "code": ""
          },
          {
            "text": "打开得到的 SPEC.md，按下一页的五项逐条审查。",
            "code": ""
          }
        ],
        "note": "请求措辞和问题编号会因 Brief 不同而变化；规则的状态和内容仍需人审。"
      },
      "teaching": [],
      "source": "index.html#p35",
      "seconds": 120
    },
    {
      "id": "p36",
      "segment": "写成 Spec",
      "label": "Spec 审什么",
      "title": "Spec 写好了，怎么审？",
      "lead": "这页列出审 Spec 的三项重点：查 Open 问题是否都有去处、规则里有没有混进代码改法、状态是不是和拍板一致，最后核对只改了文档。",
      "html": "<div class=\"ch4-review-grid\"><div class=\"p-box ch4-doc-outline\" data-role=\"ctx\" data-reveal=\"0\"><span class=\"p-tag\" data-role=\"ctx\" style=\"margin-bottom:0;align-self:flex-start\">docs/specs/SPEC.md（重点审三件事）</span><div class=\"ch4-doc-card\"><code>Open 问题去向表</code><p>已决定对应 REQ；暂缓标 Deferred；没定的写清缺啥</p></div><div class=\"ch4-doc-card\"><code>REQ 规则条目</code><p>用户能看能验，不混进文件名、组件或函数</p></div><p class=\"ch4-del-note\">真没审出问题就继续核对，不必硬编修改</p></div><ol class=\"ch4-review-list\"><li data-reveal=\"0\"><span><b>核对 Open 问题去向</b><small>每条都要有去处，还没定的写清缺哪一步决定</small></span></li><li data-reveal=\"1\"><span><b>核对效果与代码分离</b><small>用户能观察且前后不打架；文件名和函数留给 Plan</small></span></li><li data-reveal=\"2\"><span><b>核对状态和默认做法</b><small>和拍板一致；清单没定的不让 Agent 自己补默认</small></span></li></ol></div><div class=\"ch4-review-foot\" data-reveal=\"3\"><div class=\"p-bar is-light\">审完看 <b>git status</b>：新增只在 docs/specs/</div><details class=\"p-pop\"><summary>示例：差异计数</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>一次实跑：审查差异计数</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><p style=\"margin:0 0 10px;font-size:17px\">2026-11-09 备课实跑；以下是初稿和修改稿的摘录。每次生成的编号和内容可能不同</p><div class=\"ch4-2col\"><div class=\"p-box\" data-role=\"gate\"><span class=\"p-tag\" data-role=\"gate\">初稿</span><h3 style=\"font-size:20px\">两条规则怎样一起算？</h3><p>REQ-014：整棵对象只在根计 1 处，子节点仍标为 added</p><p>REQ-015：差异数“等于直接差异的条数”</p></div><div class=\"p-box\" data-role=\"us\"><span class=\"p-tag\" data-role=\"us\">修改后</span><h3 style=\"font-size:20px\">区分状态和计数</h3><p>子节点仍逐个标状态；整棵新增或删除的子树只贡献 1 处</p><p>再核对摘要与计数规则是否一致</p></div></div></div></details></div>",
      "steps": [
        "Open 问题去向",
        "可观察与实现细节",
        "状态和默认做法",
        "修改并检查"
      ],
      "script": [
        "【操作提示｜停留课件 p36 第 1 步；切到编辑器打开 docs/specs/SPEC.md，找到 Open 问题去向表，对照当前 Brief，再切回课件】\n\nSpec 起草好了，打开文件逐条审。第一步先翻到末尾的 Open 问题去向表，跟自己的 Brief 对一下：每条问题都有去处了吗？还没定的是不是清楚写明了还缺什么决定？",
        "【操作提示｜推进第 2 步；切到当前 SPEC.md，选一条 Approved 规则检查行为和可能混入的实现安排，再切回课件】\n\n第二步查规则正文：挑几条 Approved 规则看看，是不是用户真能观察到、前后有没有互相打架？有没有不小心把文件名、组件名或者函数名混进来？",
        "【操作提示｜推进第 3 步；对照当前的课程决定和 SPEC.md 的状态、Draft，再切回课件】\n\n第三步核对状态：是不是完全按咱们拍板的来？有没有把 Brief 里 Agent 的建议悄悄升级成 Approved，或者清单没定死的地方被它自己补上了默认做法？",
        "【操作提示｜推进第 4 步；切到现场 SPEC.md，对照本次审查结果；在 Codex 中发送下方审查修改 Prompt、核对改后的 SPEC.md 并运行 git status；切回课件进入 p37】\n\n审出问题不用慌，指明哪句不对、依据是什么、怎么改，让 Codex 按意见修。拿我们这次起草的 SPEC.md 来说，我刚才就审出三处要一起收口：第一，术语“直接差异”和 REQ-012、REQ-013 放在一起有字面歧义，要写清整棵对象或数组增删只在根计 1 处，子节点虽标状态但不重复计入；第二，REQ-016 写开启“只看变化”后隐藏所有 unchanged 节点，要补上 REQ-017 保留必要祖先的例外；第三，REQ-038 原先留作 Draft，这里顺手把不能把老功能改坏的底线定下来——新增 JSON Diff 不得破坏现有单份 JSON 查看链路，批准为 Approved，具体入口怎么放仍留给 Plan，方便后面 4.5 拆任务时做单输入回归测试。另外一并确认，CF-1 和 CF-2 都以课程决定为准，BRIEF.md 保持不变。我们把这条修改请求发给 Codex。\n\n【切换｜Codex】\n\n【操作提示｜以下整段为本次审查修改 Prompt，不照念，直接复制发送给 Codex】\n\n请按以下 4 条审查意见修改 docs/specs/SPEC.md，只改 docs/specs/SPEC.md，不要修改 BRIEF.md 或任何代码文件：\n1. 收紧计数口径（术语「直接差异」与 REQ-012）：第 19 行把「直接差异」写成“状态为 added、removed、changed 的节点”，与 REQ-013、REQ-014“整棵对象或数组增删时子节点也标状态，但只在根计 1 处”存在字面歧义。请在术语和 REQ-012 中写明：按 REQ-013 规则统计直接差异，整棵新增或删除的子树只在根计 1 处，其内部子节点虽标为 added 或 removed，但不重复计入差异数。\n2. 补齐筛选例外（REQ-016）：REQ-016 写“开启后，状态为 unchanged 的节点不再显示”，与 REQ-017 保留通向差异所必需的祖先（按 REQ-009 自身为 unchanged）字面冲突。请改为：开启后，除 REQ-017 保留的通向差异所必需的祖先节点外，其余状态为 unchanged 的节点不再显示。\n3. 批准 REQ-038 的行为底线（衔接后续单输入回归）：把 REQ-038 从 Draft 改为 Approved，明确“新增 JSON Diff 功能不得破坏现有的单份 JSON 查看链路”；具体是改造现有页面还是新增独立入口，继续留在 OQ-10 的“留给 Plan”列，规则正文不写文件名或路由。同时更新 §12 Open 问题去向表和规则统计。\n4. 确认 §11 冲突结论：CF-1 按课程决定 3（REQ-002）执行，CF-2 按课程决定 10（REQ-024）执行，在 §11 注明已由需求负责人确认，BRIEF.md 保持不变；其余 Draft（REQ-032~REQ-037）继续保留为 Draft，不要自行补充决定。\n改完后汇总改动点，并运行 git status --short --untracked-files=all 给我看。\n\n【切换｜回课件 p36】\n\n改完后记得再翻开修改处对一遍，确认没定的 Draft 没有被擅自改成批准。页面底部弹窗里放了备课时一次差异计数的修改示例供参考；如果你自己这次没审出问题，也不用硬凑修改。最后跑一眼 git status，确保新增只在 docs/specs 下，这一节同样先不提交。"
      ],
      "repro": {
        "label": "跟做：审查与修改",
        "steps": [
          {
            "text": "打开自己的 SPEC.md，对照 Brief、课程决定和页面上的审查项；先看 Open 问题去向表。",
            "code": ""
          },
          {
            "text": "审出问题时，指出具体内容、对照依据、修改要求和范围，按实际情况交给 Agent 修改。下面附上教师演示时的修正 Prompt（仅供参考，请按自己 SPEC.md 的实际编号与审查结果调整）：",
            "code": "请按以下 4 条审查意见修改 docs/specs/SPEC.md，只改 docs/specs/SPEC.md，不要修改 BRIEF.md 或任何代码文件：\n1. 收紧计数口径（术语「直接差异」与 REQ-012）：第 19 行把「直接差异」写成“状态为 added、removed、changed 的节点”，与 REQ-013、REQ-014“整棵对象或数组增删时子节点也标状态，但只在根计 1 处”存在字面歧义。请在术语和 REQ-012 中写明：按 REQ-013 规则统计直接差异，整棵新增或删除的子树只在根计 1 处，其内部子节点虽标为 added 或 removed，但不重复计入差异数。\n2. 补齐筛选例外（REQ-016）：REQ-016 写“开启后，状态为 unchanged 的节点不再显示”，与 REQ-017 保留通向差异所必需的祖先（按 REQ-009 自身为 unchanged）字面冲突。请改为：开启后，除 REQ-017 保留的通向差异所必需的祖先节点外，其余状态为 unchanged 的节点不再显示。\n3. 批准 REQ-038 的行为底线（衔接后续单输入回归）：把 REQ-038 从 Draft 改为 Approved，明确“新增 JSON Diff 功能不得破坏现有的单份 JSON 查看链路”；具体是改造现有页面还是新增独立入口，继续留在 OQ-10 的“留给 Plan”列，规则正文不写文件名或路由。同时更新 §12 Open 问题去向表和规则统计。\n4. 确认 §11 冲突结论：CF-1 按课程决定 3（REQ-002）执行，CF-2 按课程决定 10（REQ-024）执行，在 §11 注明已由需求负责人确认，BRIEF.md 保持不变；其余 Draft（REQ-032~REQ-037）继续保留为 Draft，不要自行补充决定。\n改完后汇总改动点，并运行 git status --short --untracked-files=all 给我看。"
          },
          {
            "text": "回看修改处与相关规则，确认没定的事项没有被擅自批准，再检查工作区。",
            "code": "git status --short --untracked-files=all"
          }
        ],
        "note": "实际问题和编号可能不同；没有审出问题时继续核对，不必编造修改。"
      },
      "teaching": [],
      "source": "index.html#p36",
      "seconds": 120
    },
    {
      "id": "p37",
      "segment": "自检与交接",
      "label": "哪条该留在 Spec",
      "title": "这两条，哪条该留在 Spec？",
      "lead": "这页拿两条规则练手画界线：说界面效果的「类型不同记为 changed」留在 Spec，说组件和函数怎么调的留给 Plan。",
      "html": "<span class=\"p-pause\" data-reveal=\"0\">暂停 · 先自己判断，再看参考结论</span><div class=\"ch4-quiz-grid\"><div class=\"ch4-qcard\"><div class=\"ch4-qcard-top\"><div class=\"ch4-qcard-id\"><span class=\"ch4-qcard-num\">1</span><span class=\"ch4-qcard-label\">规则一</span></div><span class=\"ch4-qcard-stamp\" data-role=\"ok\" data-reveal=\"1\">✓ 留在 Spec</span></div><p class=\"ch4-qcard-say\">“两个值类型不同，标记为 changed”</p><div class=\"ch4-qcard-ans\" data-role=\"ok\" data-reveal=\"1\"><b>留在 Spec</b>：用户在图上就能看见，也能拿一组输入对出来</div></div><div class=\"ch4-qcard\"><div class=\"ch4-qcard-top\"><div class=\"ch4-qcard-id\"><span class=\"ch4-qcard-num\">2</span><span class=\"ch4-qcard-label\">规则二</span></div><span class=\"ch4-qcard-stamp\" data-role=\"gate\" data-reveal=\"2\">✗ 留给 Plan</span></div><p class=\"ch4-qcard-say\">“在合并图组件里调用比较函数”</p><div class=\"ch4-qcard-ans\" data-role=\"gate\" data-reveal=\"2\"><b>留给 Plan</b>：这说的是代码怎么写；审 Spec 时既要找没定清的边界，也要把混进来的代码安排移出去<br><a href=\"#p34\">回看 Spec 写什么</a></div></div></div>",
      "steps": [
        "两条规则",
        "类型不同",
        "调用比较函数"
      ],
      "script": [
        "【操作提示｜停留课件 p37 第 1 步，指向暂停标记和两条规则；停顿数秒】\n\n停下来判断一下。假如有人写的 Spec 里有下面这两句话，哪一句该留在 Spec？",
        "【操作提示｜推进第 2 步，指向第 1 条的参考判断】\n\n第一句，两个值类型不同，标记为 changed。用户在图上直接看得见，拿两组输入就能对出来，应该留在 Spec。",
        "【操作提示｜推进第 3 步，指向第 2 条的参考判断】\n\n第二句，在合并图组件里调用比较函数。它已经在规定代码怎么写了，得移出去留给 Plan。记住，审 Spec 时两件事一起盯：既找没定清的边界，也把混进来的代码安排移出去。"
      ],
      "teaching": [],
      "source": "index.html#p37",
      "seconds": 90
    },
    {
      "id": "p38",
      "segment": "自检与交接",
      "label": "小结",
      "title": "这一节我们留下了什么",
      "lead": "这页收尾 4.3：盘点审过的 SPEC.md 和 Open 问题去向，总结先看清分歧和代价、再由人拍板写规矩的习惯。",
      "html": "<div class=\"p-sketch\" style=\"align-items:start\"><div data-reveal=\"0\"><h3 style=\"text-align:center\">一个习惯</h3><div class=\"ch4-takeaway-card\"><span class=\"ch4-takeaway-pin\">KEY</span><p>先看几种做法<br>看清代价拍板<br>写成编号规矩</p></div></div><div data-reveal=\"1\"><h3>这一节留下</h3><ul class=\"p-exits\" style=\"gap:10px\"><li class=\"is-pass\"><span>审过的 SPEC.md</span></li><li class=\"is-pass\"><span>每条 Open 问题的去处</span></li></ul></div><div class=\"p-next\" data-reveal=\"2\"><h3>下一节</h3><div class=\"p-box\" data-role=\"us\"><h3>4.4 光靠文字规则，拿什么判对错？</h3><p>用具体输入把规则逐条对一遍</p></div></div></div>",
      "steps": [
        "一个判断",
        "留下的",
        "下一节"
      ],
      "script": [
        "【操作提示｜停留课件 p38 第 1 步，指向左侧重点贴纸卡】\n\n回到开头的问题：为什么要求写得挺细，做出来还是会跑偏？因为再细也会有空白，每个人都会按自己的默认习惯补。只有看清几种做法、认下代价由人拍板，再写成带编号的规矩，才能对齐。",
        "【操作提示｜推进第 2 步，指向“这一节留下”】\n\n走完 4.3，我们手里多了一份审过的 SPEC.md，而且 Brief 里的每一条 Open 问题在里面都有了明确去处。",
        "【操作提示｜推进第 3 步，指向下一节卡片】\n\n不过，文字规矩写得再清楚，不同人读同一句话还是可能算错。下一节 4.4，咱们拿一组具体的 JSON 输入从头到尾手算对一遍，把它变成能重复判对错的验收标准。"
      ],
      "teaching": [],
      "source": "index.html#p38",
      "seconds": 90
    }
  ],
  "segments": [
    {
      "label": "开篇",
      "seconds": 180
    },
    {
      "label": "几种结果",
      "seconds": 360
    },
    {
      "label": "人来决定",
      "seconds": 300
    },
    {
      "label": "写成 Spec",
      "seconds": 330
    },
    {
      "label": "自检与交接",
      "seconds": 180
    }
  ]
};
