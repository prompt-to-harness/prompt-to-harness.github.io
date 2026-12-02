window.lesson = {
  "title": "都定清楚了，为什么不一次写完",
  "chapter": "第 4 章 · SDD",
  "section": "04.05",
  "summary": "比对两种代码改法并写下计划，按先后依赖拆成能检查的小任务，写出 Plan、Tasks 和完整对应表，提交规格文档，交给第 5 章。",
  "scenes": [
    {
      "id": "p49",
      "segment": "开篇",
      "layout": "lesson-cover",
      "label": "都定清楚了，为什么不一次写完",
      "title": "为什么不一次写完？",
      "lead": "这一节定好代码怎么改、拆成能一步步检查的小任务，写出 Plan 和 Tasks。",
      "html": "<ol class=\"p-map\"><li class=\"is-done\"><b>4.1</b>接手工程</li><li class=\"is-done\"><b>4.2</b>形成 Brief</li><li class=\"is-done\"><b>4.3</b>批准 Spec</li><li class=\"is-done\"><b>4.4</b>写验收</li><li class=\"is-now\"><b>4.5</b>拆任务</li><li><b>4.6</b>MCP 工具</li></ol><div class=\"ch4-layers\" data-reveal=\"1\"><div class=\"ch4-layer is-done\"><div class=\"ch4-layer-top\"><h3>Brief</h3><span class=\"ch4-layer-state\">✓</span></div><code>BRIEF.md</code></div><div class=\"ch4-layer is-done\"><div class=\"ch4-layer-top\"><h3>Spec</h3><span class=\"ch4-layer-state\">✓</span></div><code>SPEC.md</code></div><div class=\"ch4-layer is-done\"><div class=\"ch4-layer-top\"><h3>Acceptance</h3><span class=\"ch4-layer-state\">✓</span></div><code>ACCEPTANCE.md</code></div><div class=\"ch4-layer is-lit\"><div class=\"ch4-layer-top\"><h3>Plan</h3><span class=\"ch4-layer-state\">本节</span></div><code>PLAN.md</code></div><div class=\"ch4-layer is-todo\"><div class=\"ch4-layer-top\"><h3>Tasks</h3><span class=\"ch4-layer-state\">后续</span></div><code>TASKS.md</code></div></div><div class=\"ch4-handoff\" data-reveal=\"2\"><div class=\"p-box is-soft\" data-role=\"ctx\"><span class=\"p-tag\" data-role=\"ctx\">4.4 接过来</span><h3>规矩、验收与固定素材</h3><p>打开自己的 <code>SPEC.md</code>、<code>ACCEPTANCE.md</code> 和 <code>docs/specs/fixtures/</code></p></div><div class=\"ch4-arrow\" aria-hidden=\"true\"><i>→</i></div><div class=\"p-box\" data-role=\"us\"><span class=\"p-tag\" data-role=\"us\">4.5 要产出</span><ul class=\"ch4-mini-list\"><li>有源码依据的 <code>PLAN.md</code> 和分好边界的 <code>TASKS.md</code></li><li>集中串起来的 <code>REQ ↔ AC ↔ TASK</code> 对应表</li><li>由人提交定好版的规格文档，先不动代码</li></ul></div></div>",
      "steps": [
        "本章位置",
        "这一节补哪一层",
        "从自己的规格和验收开始"
      ],
      "script": [
        "【操作提示｜停留课件 p49 第 1 步，指向章节地图上的 4.5；不切窗口】\n\n前几节，我们把 SPEC.md、ACCEPTANCE.md，还有测试案例全部准备好了。",
        "【操作提示｜推进第 2 步，指向五层横向条里实心的 Plan】\n\n这一节补最后两层：Plan 和 Tasks。它们专门回答：到了这个仓库里，代码到底怎么改、分成几步做。Tasks 这一层，咱们拆任务的时候再点亮。",
        "【操作提示｜推进第 3 步，指向底部“要产出”卡片；讲完进入 p50】\n\n先打开自己的 Spec、Acceptance 和测试案例。这一节咱们要写出 PLAN.md 和 TASKS.md，最后把五份规格文档一起提交。不过规则和例子都定清楚了，为什么不直接让 AI 一次全写完？咱们先看大家最容易想到的做法。"
      ],
      "teaching": [],
      "source": "index.html#p49",
      "seconds": 90
    },
    {
      "id": "p50",
      "segment": "为什么写计划",
      "label": "为什么不能拼成一个长请求",
      "title": "规矩都齐了，干嘛不拼成一个长请求直接写？",
      "lead": "这页解释为什么不把整个功能塞进一条长请求一次写完：改动面太大容易丢规矩、难定位，先定方案再拆小任务才能做一块验一块。",
      "html": "<div class=\"ch4-split\"><div class=\"p-box\" data-role=\"gate\" data-reveal=\"0\" style=\"padding:14px 18px\"><div class=\"p-head\"><h3>全塞进一个长请求</h3><span class=\"p-tag\" data-role=\"gate\">改动面太大</span></div><div class=\"ch4-tangle\"><span>差异计算</span><span>合并图数据</span><span>双输入状态</span><span>筛选与摘要</span></div><div class=\"ch4-risk-pill\" data-reveal=\"1\">活儿一长就容易触发上下文压缩——前面写死的规矩悄悄丢掉，一处跑偏连错在哪都难查</div></div><div class=\"ch4-arrow\" data-reveal=\"2\"><span>改用</span><i>→</i></div><div class=\"p-box\" data-role=\"us\" data-reveal=\"2\" style=\"padding:14px 18px\"><div class=\"p-head\"><h3>先定方案，再拆小任务</h3><span class=\"p-tag\" data-role=\"us\">步步能验</span></div><ol class=\"ch4-step-list\"><li><span><b>看清改哪里</b>：先对清楚这次要碰哪些文件和入口</span></li><li><span><b>做一块验一块</b>：每做完一小块，立刻拿对应验收例子对一遍</span></li><li><span><b>随时能回退</b>：单步改动小，哪步不对退回重来就行</span></li></ol></div></div><div class=\"p-bar is-light\" data-reveal=\"2\">直接接着 <b>Brief 里查实的仓库事实</b>往下做，不用再重走一遍源码导览</div>",
      "steps": [
        "一个长请求",
        "约束可能被冲淡",
        "还要看清改哪里"
      ],
      "script": [
        "【操作提示｜停留课件 p50 第 1 步，指向左侧“全塞进一个长请求”及四个方块】\n\n既然规矩和验收全齐了，很多人第一反应就是：我把它们拼成一个超级长的请求，让 AI 一口气把功能全写完，行不行？",
        "【操作提示｜推进第 2 步，指向左侧底部的红色风险提示条】\n\n不是发不出去，而是把差异计算、合并图、双输入、筛选摘要全搅在一块，一次长对话太不稳。活儿一长，过程中很容易触发自动压缩上下文，前面写死的规矩悄悄被挤掉、忘掉，写到一半行为飘了，错在哪一步都查不出来。",
        "【操作提示｜推进第 3 步，指向右侧“先定方案，再拆小任务”三条和底部横条；讲完进入 p51】\n\n更稳的做法是先定方案、再拆小任务：先看清会碰哪些文件，做完一块拿对应的验收例子对一遍，哪步不对随时能退回重来。而且这次咱们直接接着 Brief 里已经查清的仓库事实往下做，不用再重走一遍源码导览。"
      ],
      "teaching": [],
      "source": "index.html#p50",
      "seconds": 90
    },
    {
      "id": "p51",
      "segment": "为什么写计划",
      "label": "两种改法，该怎么选",
      "title": "两种改法，选哪一种？",
      "lead": "这页对比两种代码改法：在界面里边算边画太容易互相牵连，课程选「先算差异模型、再映射到现有图」，方便先用素材验清纯逻辑。",
      "html": "<div class=\"ch4-2col\" data-reveal=\"0\"><div class=\"p-box is-dashed ch4-opt\" data-role=\"gate\"><div class=\"p-head\"><h3>改法一 · 界面里边算边画</h3><span class=\"p-tag\" data-role=\"gate\">算和画绑死</span></div><div class=\"ch4-pipe\"><span class=\"ch4-pipe-node\">Before / After</span><span class=\"ch4-pipe-arr\">→</span><span class=\"ch4-pipe-node is-bad\">UI 里直接比较 ＋ 画图</span></div><div class=\"ch4-opt-meta\"><span><b>验证</b> 必须起整个页面</span><span><b>风险</b> 改规矩或换画法互相牵连</span></div></div><div class=\"p-box ch4-opt\" data-role=\"tool\"><div class=\"p-head\"><h3>改法二 · 先算模型再画图</h3><span class=\"p-tag\" data-role=\"tool\">算和画分开</span></div><div class=\"ch4-pipe\"><span class=\"ch4-pipe-node\">双输入</span><span class=\"ch4-pipe-arr\">→</span><span class=\"ch4-pipe-node is-good\">差异模型</span><span class=\"ch4-pipe-arr\">→</span><span class=\"ch4-pipe-node is-good\">合并图映射</span><span class=\"ch4-pipe-arr\">→</span><span class=\"ch4-pipe-node\">现有图</span></div><div class=\"ch4-opt-meta\"><span><b>验证</b> 纯逻辑先跑素材</span><span><b>好处</b> 算对了再往图上接</span></div></div></div><div class=\"p-box is-soft ch4-verdict-box\" data-role=\"us\" data-reveal=\"1\"><span class=\"p-tag\" data-role=\"us\">课程选择</span><p><b>先拿固定素材验清「算得对不对」，再往现有图上接</b>——这是对照源码后的选择，路径和命令有源码依据再进 Plan</p></div><div class=\"p-bar\" data-reveal=\"2\"><code>PLAN.md</code> 记方案、取舍、影响范围、风险和回退：换改法更新 <b>Plan</b>；改规矩回 <b>Spec</b>；没定的留给人</div>",
      "steps": [
        "两种改法",
        "课程倾向",
        "Plan 写什么"
      ],
      "script": [
        "【操作提示｜停留课件 p51 第 1 步，指向并排的两种改法】\n\n动手拆任务前，先比对两种改法。改法一是直接在界面里比较两份 JSON 并画图，算和画绑死在一起；改法二就是先把计算差异这个动作独立出来，做成一个差异模型，再映射到现有图上，算和画分开。两种改法要改的文件、怎么验证、改起来牵不牵连，差别很大。",
        "【操作提示｜推进第 2 步，指向“课程选择”卡】\n\n课程这里选的是改法二：先拿测试案例把“算得对不对”验清楚，再往现有图上接。注意，这是对照源码调用关系做出的选择，不是凭空拍脑袋；没查到源码依据，就别把文件路径和命令写进 Plan 里。",
        "【操作提示｜推进第 3 步，指向底部横条；讲完进入 p52】\n\n定下方案后，PLAN.md 要记清楚选了什么、为什么选、影响范围、风险和回退办法。以后如果只是想换个前端的按钮啥的，改 Plan 就好；可如果要改已经拍板的规矩——比如数组怎么对上——必须回 Spec 由人决定，再同步改验收。"
      ],
      "teaching": [],
      "source": "index.html#p51",
      "seconds": 90
    },
    {
      "id": "p52",
      "segment": "拆成四项任务",
      "label": "怎样拆成可检查的任务",
      "title": "怎么把方案拆成四个能检查的小任务？",
      "lead": "这页把方案按先后依赖拆成四项小任务：从差异模型、合并图映射、双输入报错到摘要筛选验收，每做完一块都有明确验法。",
      "html": "<div class=\"ch4-layers is-compact\" data-reveal=\"0\"><div class=\"ch4-layer is-done\"><h3>Brief</h3><span class=\"ch4-layer-state\">✓</span></div><div class=\"ch4-layer is-done\"><h3>Spec</h3><span class=\"ch4-layer-state\">✓</span></div><div class=\"ch4-layer is-done\"><h3>Acceptance</h3><span class=\"ch4-layer-state\">✓</span></div><div class=\"ch4-layer is-done\"><h3>Plan</h3><span class=\"ch4-layer-state\">✓</span></div><div class=\"ch4-layer is-lit\"><h3>Tasks</h3><span class=\"ch4-layer-state\">本节</span></div></div><div class=\"ch4-task-chain\" data-reveal=\"1\"><div class=\"ch4-task-card\" data-role=\"us\"><div><span class=\"ch4-task-num\">TASK-01</span><h3>差异模型</h3><p class=\"ch4-task-scope\">按路径对齐，算状态、总数和父级提醒</p></div><div class=\"ch4-task-verify\"><b>怎么验：</b>固定素材跑纯逻辑</div></div><div class=\"ch4-task-card\" data-role=\"ctx\"><div><span class=\"ch4-task-num\">TASK-02</span><h3>合并图映射</h3><p class=\"ch4-task-scope\">接到现有图，留着 removed 和必要祖先</p></div><div class=\"ch4-task-verify\"><b>怎么验：</b>图数据能表达状态与筛选</div></div><div class=\"ch4-task-card\" data-role=\"tool\"><div><span class=\"ch4-task-num\">TASK-03</span><h3>双输入与报错</h3><p class=\"ch4-task-scope\">接 Before/After、单侧报错和上次有效结果</p></div><div class=\"ch4-task-verify\"><b>怎么验：</b>正常比对、报错与恢复</div></div><div class=\"ch4-task-card\" data-role=\"ok\"><div><span class=\"ch4-task-num\">TASK-04</span><h3>摘要筛选验收</h3><p class=\"ch4-task-scope\">接摘要、只看变化、非纯色和整体验收</p></div><div class=\"ch4-task-verify\"><b>怎么验：</b>全套验收 + 老功能回归</div></div></div><div class=\"p-bar\" data-reveal=\"2\">后一项接着前一项测通的结果做；每项写清<b>输入、范围、依赖、对应 REQ/AC、验证和完成标准</b></div>",
      "steps": [
        "点亮 Tasks",
        "范围和验证",
        "依赖与写法"
      ],
      "script": [
        "【操作提示｜停留课件 p52 第 1 步，指向五层条里实心的 Tasks 和四张任务卡标题】\n\n方案定了，接下来按时间顺序，将方案拆成四项任务写进 TASKS.md：第一项差异模型、第二项合并图映射，就是before 和 after 合并在一起之后，怎么搞清楚哪个节点来自 befor ，哪个节点来自 after 、第三项双输入与报错，就是json crack 只支持输入一个 json，我们要加入第二个 json 的输入入口，同时还有错误输入时的报错逻辑、第四项摘要筛选与整体验收，就是 “只看变化”按钮和最终的项目验收。正式编号等文件写出来再定。",
        "【操作提示｜推进第 2 步，从左到右依次指四张任务卡】\n\n看清每一步各自管什么：差异模型搞定数据层的对比逻辑；合并图映射需要把数据层的对比结果可视化；双输入搞定前端输入 Before 和 After，并处理报错逻辑；最后第四项把\"只看变化\"按钮搞定，顺便跑全套验收和老功能回归测试。",
        "【操作提示｜推进第 3 步，指向底部横条；讲完进入 p53】\n\n这四步按顺序往前推，后一项接着前一项测通的结果往下做。每个任务里都要写清输入、允许改的范围、依赖、对应的 REQ 和 AC、怎么验证，以及做到什么程度才算过。至于 VS Code 插件、浏览器扩展和其他数据格式，这次统统不放进任务里。"
      ],
      "teaching": [],
      "source": "index.html#p52",
      "seconds": 90
    },
    {
      "id": "p53",
      "segment": "拆成四项任务",
      "label": "一条规则怎样走到任务",
      "title": "一条规矩，是怎么一路走到任务的？",
      "lead": "这页拿「忽略对象键顺序」从头串到尾：看一条规矩怎么靠编号连到验收例子，再落到模型任务和整体验收里。",
      "html": "<div class=\"ch4-rule-banner\" data-reveal=\"0\"><span>示例追踪规矩：<b>忽略对象键顺序</b></span><code>{\"a\":1,\"b\":2} ↔ {\"b\":2,\"a\":1} → 0 差异</code></div><div class=\"ch4-trace-chain\"><div class=\"ch4-trace-step\" data-role=\"ctx\" data-reveal=\"0\"><div><div class=\"ch4-trace-head\"><span class=\"ch4-trace-id\">1 · REQ-*</span></div><h3>Spec 定规矩</h3><p>拍板：对象键换顺序不算差异</p></div><span class=\"ch4-trace-file\">SPEC.md</span></div><div class=\"ch4-trace-step\" data-role=\"tool\" data-reveal=\"0\"><div><div class=\"ch4-trace-head\"><span class=\"ch4-trace-id\">2 · AC-*</span></div><h3>验收配例子</h3><p>固定换序素材，预期 0 差异</p></div><span class=\"ch4-trace-file\">ACCEPTANCE.md + fixtures/</span></div><div class=\"ch4-trace-step\" data-role=\"us\" data-reveal=\"1\"><div><div class=\"ch4-trace-head\"><span class=\"ch4-trace-id\">3 · TASK-01</span></div><h3>差异模型先验</h3><p>纯逻辑先跑通这组固定素材</p></div><span class=\"ch4-trace-file\">TASKS.md · 模型任务</span></div><div class=\"ch4-trace-step\" data-role=\"ok\" data-reveal=\"1\"><div><div class=\"ch4-trace-head\"><span class=\"ch4-trace-id\">4 · TASK-04</span></div><h3>整体验收再对</h3><p>确认界面总数和展示都遵守</p></div><span class=\"ch4-trace-file\">TASKS.md · 整体验收</span></div></div><div class=\"p-bar\" data-reveal=\"2\">完整对应表集中写在 <b>TASKS.md</b>：文档间靠编号互相指，改一条规矩就能找出下游例子和任务</div>",
      "steps": [
        "Spec 到 Acceptance",
        "再走到任务和验收",
        "对应关系写在 TASKS.md"
      ],
      "script": [
        "【操作提示｜停留课件 p53 第 1 步，指向顶部示例规矩和前两步卡片】\n\n为了看清这几份文档是怎么串在一起对上号的，咱们拿“忽略对象键顺序”这一条从头走一遍。Spec 里先拍板：键换顺序不算差异；Acceptance 针对这个规则设置了若干个测试案例，预期 0 差异。",
        "【操作提示｜推进第 2 步，指向后两步卡片】\n\n到了 TASKS.md，TASK-01 做差异模型时直接引用这条规则 和 测试案例来把代码逻辑跑通；最后 TASK-04 整体验收再对一次。以后哪天要改这条需求，顺着编号就能把要重测的例子和任务全找出来。",
        "【操作提示｜推进第 3 步，指向底部横条；讲完进入 p54】\n\n完整的 REQ、AC 和 TASK 对应表，集中写在 TASKS.md 里。各文档之间靠编号互相指，而不是把大段正文抄来抄去。每个人的具体编号可能不一样，只要自己文档里的对应关系能自圆其说就行。"
      ],
      "teaching": [],
      "source": "index.html#p53",
      "seconds": 90
    },
    {
      "id": "p54",
      "segment": "拆成四项任务",
      "label": "模型案例通过了就算完成吗",
      "title": "差异模型的例子全过了，能算整个功能完成吗？",
      "lead": "这页借一道小判断强调分段验收的边界：差异模型测试全过只算第一项任务完工，后面三项和老功能回归都得逐项验完。",
      "html": "<span class=\"p-pause\" data-reveal=\"0\">暂停 · 先自己判断，再看参考结论</span><div class=\"ch4-judge-grid\"><div class=\"p-box ch4-judge-q\" data-role=\"us\" data-reveal=\"0\"><div><span class=\"p-tag\" data-role=\"us\">先自己判断</span><h3>差异模型的几个例子全跑通了，能不能把整个 JSON Diff 功能标成完成？</h3></div><div class=\"ch4-mini-progress\"><span class=\"ch4-mp-item is-pass\">✓ 差异模型</span><span class=\"ch4-mp-item is-wait\">○ 合并图映射</span><span class=\"ch4-mp-item is-wait\">○ 双输入与报错</span><span class=\"ch4-mp-item is-wait\">○ 摘要筛选验收</span></div></div><div class=\"ch4-judge-right\"><div class=\"p-box ch4-judge-verdict\" data-role=\"gate\" data-reveal=\"1\"><div class=\"p-head\"><h3>✗ 不能算整个功能完成</h3><span class=\"p-tag\" data-role=\"gate\">结论</span></div><p>这只证明当前<b>差异模型任务</b>做对了，不等于整套功能完工</p></div><div class=\"p-box is-soft ch4-judge-verdict\" data-role=\"ctx\" data-reveal=\"2\"><div class=\"p-head\"><h3>还得继续把后面三段做完</h3><span class=\"p-tag\" data-role=\"ctx\">剩余验证</span></div><p>合并图映射、双输入与报错恢复、摘要筛选和老功能回归，都要按各自任务和 AC 逐项验过</p></div></div></div>",
      "steps": [
        "先判断",
        "不能只算模型完成",
        "其余任务还要验证"
      ],
      "script": [
        "【操作提示｜停留课件 p54 第 1 步，指向左侧问题和四格进度；停顿数秒】\n\n停下来考考自己：如果后面写代码时，差异模型的几个例子全跑通了，能不能就把整个 JSON Diff 功能标成“已完成”？",
        "【操作提示｜推进第 2 步，指向右上结论卡】\n\n当然不能。它只证明差异模型这一个任务做对了，离整个功能完工还差得远。",
        "【操作提示｜推进第 3 步，指向右下剩余验证卡；讲完进入 p55】\n\n后面的合并图映射、双输入和报错恢复、摘要筛选还有老功能回归，每一段都有自己的任务和验收例子，必须逐项测过才算真做完。"
      ],
      "teaching": [],
      "source": "index.html#p54",
      "seconds": 90
    },
    {
      "id": "p55",
      "segment": "起草与审查",
      "label": "让 Agent 起草计划和任务",
      "title": "让 Agent 起草 Plan 和 Tasks",
      "lead": "这页列出起草 Plan 和 Tasks 的请求要点：拿着前面三份文档，让 Agent 先查清楚改动影响、比对两种改法，再写出计划和任务清单，生产代码一行不动。",
      "html": "<div class=\"ch4-delegation\"><div class=\"ch4-del-col\" data-reveal=\"0\"><div class=\"p-box ch4-del-card\" data-role=\"ctx\"><span class=\"p-tag\" data-role=\"ctx\" style=\"margin-bottom:2px;align-self:flex-start\">读哪些依据</span><div class=\"ch4-file-stack\"><div class=\"ch4-file-chip\" data-role=\"ctx\"><code>SPEC.md</code><span>已批准的行为规矩</span></div><div class=\"ch4-file-chip\" data-role=\"ctx\"><code>ACCEPTANCE.md + fixtures/</code><span>已手算的例子与固定素材</span></div><div class=\"ch4-file-chip\" data-role=\"ctx\"><code>BRIEF.md · 已核实约束</code><span>4.2 查实的仓库事实</span></div></div><p class=\"ch4-del-note\">不重复走一遍 4.2 的源码导览</p></div></div><div class=\"ch4-contract\"><div class=\"ch4-contract-row\" data-key=\"ctx\" data-reveal=\"1\"><span class=\"ch4-contract-key\">先核影响</span><span>对清楚这次改动位置、入口和验证方式；没源码依据不写进 Plan</span></div><div class=\"ch4-contract-row\" data-key=\"goal\" data-reveal=\"1\"><span class=\"ch4-contract-key\">比对改法</span><span>比对界面直比和先模型再映射并说清取舍，不预先写死选哪个</span></div><div class=\"ch4-contract-row\" data-key=\"limit\" data-reveal=\"2\"><span class=\"ch4-contract-key\">立住边界</span><span>只写文档，<b>不改生产代码</b>，不动已审的 Brief / Spec / Acceptance</span></div><div class=\"ch4-contract-row\" data-key=\"done\" data-reveal=\"2\"><span class=\"ch4-contract-key\">留出未定</span><span>剩下的 Draft 细则（如 <code>1</code> 与 <code>1.0</code>）交给人；插件与别格式不入任务</span></div></div><div class=\"ch4-del-col\"><div class=\"p-box ch4-del-card\" data-role=\"agent\" data-reveal=\"0\"><span class=\"p-tag\" data-role=\"agent\" style=\"margin-bottom:2px;align-self:flex-start\">起草两份文件</span><div class=\"ch4-file-stack\"><div class=\"ch4-file-chip\" data-role=\"agent\"><code>PLAN.md</code><span>所选方案、取舍、影响范围、风险与回退</span></div><div class=\"ch4-file-chip\" data-role=\"agent\"><code>TASKS.md</code><span>四项有边界任务 ＋ 完整 REQ↔AC↔TASK 对应表</span></div></div></div><div class=\"ch4-pop-dock\" data-reveal=\"3\"><span class=\"ch4-pop-dock-hint\">按自己文档组织措辞，点击可看完整表达示例</span><details class=\"p-pop\"><summary>查看组织示例</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>组织请求表达示例（按自己的文档调整）</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><p style=\"margin:0 0 8px;font-size:17px\">按你自己的文档与编号改写，下面先给简版表达方式，再附课堂演练时教师使用的完整 Prompt 供参考</p><div class=\"p-code\"><div class=\"p-code-head\"><span>发给 Agent 的组织参考（简版）</span><span>按实际文档与编号调整</span></div><pre style=\"padding:12px 14px;white-space:pre-wrap;font-size:17px;line-height:1.55\">请先阅读已审过的 docs/specs/SPEC.md、docs/specs/ACCEPTANCE.md，以及 docs/specs/BRIEF.md 里已核实的仓库事实（不要再走一遍从输入到渲染的导览）。\n\n先针对这次实施做一轮很薄的影响面核对，再比较「界面直接比较」与「独立差异模型再映射」两种改法并说明取舍；没有源码依据，不要把路径和命令写进计划。\n\n随后起草 docs/specs/PLAN.md 与 docs/specs/TASKS.md，补全已批准需求、验收案例与任务的对应关系（至少把「忽略对象键顺序」串通）。只写规格，不改生产代码，不动既有文档与素材；剩余未决细则列出交给我。写完运行 git status --short --untracked-files=all。</pre></div><p style=\"margin:12px 0 6px;font-size:17px\"><b>课堂演练时教师 Prompt（供参考）</b>：按自己的 Spec / Acceptance 编号与实际内容调整，不必逐字照抄</p><div class=\"p-code\"><div class=\"p-code-head\"><span>课堂演练时教师 Prompt（供参考）</span></div><pre style=\"padding:12px 14px;white-space:pre-wrap;font-size:15.5px;line-height:1.55\">请先阅读已经审过的 docs/specs/SPEC.md（32 条 Approved：REQ-001~REQ-031 与 REQ-038）、docs/specs/ACCEPTANCE.md（23 条验收案例 AC-01~AC-23）、docs/specs/fixtures/README.md，以及 docs/specs/BRIEF.md 里「已核实约束」中的仓库事实。不要再重复走一遍从输入到渲染的源码导览。\n\n请先针对这次实施做一轮很薄的影响面核对：这次方案会改到哪些具体位置、入口落在哪里（同时守住 REQ-038 不破坏现有单份 JSON 查看链路）、用什么命令和方式验证。没有源码依据，就不要把文件路径和命令写进计划。\n\n然后比较两种改法：一种是在界面里直接比较两份 JSON 并生成展示；另一种是先形成独立的差异模型，再映射到现有图数据。请根据刚才核对到的依据做出选择，说明取舍，不要在没有依据时预先认定只能选哪一种。\n\n在此之后，起草 docs/specs/PLAN.md 和 docs/specs/TASKS.md，并补全已批准需求、验收案例与任务的完整对应关系。\n\n这一步只新建 docs/specs/PLAN.md 和 docs/specs/TASKS.md，不要修改生产代码，不要修改 BRIEF.md、SPEC.md、ACCEPTANCE.md 和 docs/specs/fixtures/，也不要执行 git commit。\n\n要求：\n1. PLAN.md 写清所选方案、取舍原因、影响范围（附源码依据）、验证入口、风险和回退安排，以及入口改造落点（回应 SPEC §13 OQ-10 留给 Plan 的部分）。只换适配位置就更新 Plan 和相关任务即可；不要在计划里改变已经批准的产品行为。\n2. 按依赖把实施拆成 4 项可检查的任务，写进 TASKS.md（正式编号可按 TASK-01~TASK-04）：\n   - 差异模型（含键序忽略、数组按索引、类型变化、REQ-003 的 null 规则、直接状态、派生标记与计数，用固定素材核对纯逻辑）；\n   - 合并图映射（将差异模型映射到现有图数据，保留 removed 节点与必要祖先，并按 2000 上限含 removed 节点核对超限）；\n   - 双输入与错误状态（接入 Before / After 两侧输入、单侧出错指明哪一侧、保留上次有效结果、首次即错空状态与本地处理验证）；\n   - 摘要、筛选与整体验收（接入差异摘要、「只看变化」、非纯颜色文字或符号、360px 窄屏，完成当前整体验收并回归 REQ-038 / AC-23 原有单输入路径）。\n   后一项承接前一项已确认的结果。每项任务写清：输入、允许改动范围、依赖、对应的 REQ-* 与 AC-*（引用实际编号）、验证方法与完成标准。\n3. 完整的 REQ-* ↔ AC-* ↔ TASK-* 对应追踪表集中写在 TASKS.md，确保全部 32 条 Approved 需求与 23 条 AC 都有落点，尤其把「忽略对象键顺序」（REQ-001 → AC-02 → c02-key-order）从规则一路串通到相关任务。各文档用编号引用，不靠复制大段正文保持一致。\n4. 尚未决定的 6 条 Draft（REQ-032~REQ-037，如 1 与 1.0 数值字面量、浏览器本地存储、节点点击详情、独立差异清单、摘要扩展内容、大输入验收规模）在文档中单独列出交给我决定，不要写成实现决定；5 条 Deferred（REQ-039~REQ-043，VS Code 插件、其他数据格式、写回导出分享、元素对齐与移动检测、字段顺序敏感场景）与浏览器扩展不纳入本次任务。\n5. 写完后检查追踪表一致性，并运行 git status --short --untracked-files=all 给我看。</pre></div></div></details></div></div></div>",
      "steps": [
        "依据与产出",
        "先核对，再选择",
        "范围与未决事项",
        "按实际组织请求"
      ],
      "script": [
        "【操作提示｜停留课件 p55 第 1 步，指向左栏输入依据和右栏产出两份文件；不切窗口】\n\n思路清楚了，现在让 Agent 起草最后两份文档：PLAN.md 和 TASKS.md。发请求前先把依据摆清楚：审过的 SPEC.md、ACCEPTANCE.md，加上 Brief 里已经核实的仓库事实。别让它再从头走一遍源码导览浪费上下文。",
        "【操作提示｜推进第 2 步，指向中栏上方两条“先核影响”和“比对改法”】\n\n接着要求它做两件事：先薄薄核对一遍这次会修改的代码文件，没代码依据不准乱写路径和命令；再要求他比对一下前面提到的两种改法并说明取舍，然后你来拍板，记得一定要让他说清楚两种方案的取舍，然后你再来拍板。",
        "【操作提示｜推进第 3 步，指向中栏下方的“立住边界”和“留出未定”】\n\n边界也要卡死：只写文档，不许动代码，也不准回改已经审过的 Brief、Spec、Acceptance 和测试案例。Spec 里还留着待定的 Draft 细则——比如 1 和 1.0 算不算变化——列出来交给人决定，不准写成实现决定。",
        "【操作提示｜推进第 4 步，指向右侧“查看组织示例”按钮；切到 Codex，在前面几节一直在用的同一会话中结合当前文档组织起草请求；从基线副本根目录发送，保留已有的 docs/specs/；等待回复后切回课件进入 p56】\n\n具体措辞按照你自己的文档来写就行。点开页面右下角按钮有一份完整示例可以参考，记得让它把 REQ、AC、TASK 对应表集中写进 TASKS.md，至少把“忽略对象键顺序”串通，写完跑一下 git status。好，咱们切到 Codex 接着同一个会话发出去。"
      ],
      "repro": {
        "label": "跟做：起草计划和任务",
        "steps": [
          {
            "text": "在基线副本根目录发送，保留已有的 docs/specs/（不要清空）。打开已审过的 Spec、Acceptance，以及 Brief 里已核实的仓库事实，组织起草请求。",
            "code": ""
          },
          {
            "text": "先核对该实施的影响面，再比较两种改法，然后起草 PLAN.md 和 TASKS.md，并补全对应关系。只写规格，不改生产代码，也不要改已经审过的 Brief、Spec、Acceptance 和固定素材。",
            "code": ""
          },
          {
            "text": "打开得到的 PLAN.md 和 TASKS.md，按下一页的观察点抽查。",
            "code": ""
          }
        ],
        "note": "请求措辞和编号会因自己的文档不同而变化；没定的行为仍需人决定。"
      },
      "teaching": [],
      "source": "index.html#p55",
      "seconds": 120
    },
    {
      "id": "p56",
      "segment": "起草与审查",
      "label": "计划和任务审什么",
      "title": "计划和任务写好了，怎么审？怎么交？",
      "lead": "这页讲怎么审和交 Plan 与 Tasks：打开正文抽查改法依据、任务依赖和对应表，确认没碰生产代码后，把五份文档一起提交。",
      "html": "<div class=\"ch4-review-grid\"><div class=\"p-box ch4-doc-outline\" data-role=\"ctx\" data-reveal=\"0\"><span class=\"p-tag\" data-role=\"ctx\" style=\"margin-bottom:0;align-self:flex-start\">打开实际文件对照</span><div class=\"ch4-doc-card\"><code>docs/specs/PLAN.md</code><p>方案取舍 · 影响范围 · 验证入口 · 风险与回退</p></div><div class=\"ch4-doc-card\"><code>docs/specs/TASKS.md</code><p>四项任务 · 依赖与验证 · REQ↔AC↔TASK 追踪</p></div><p class=\"ch4-del-note\">别只听对话里那句“已完成”，逐项打开正文查</p></div><ol class=\"ch4-review-list\"><li data-reveal=\"0\"><span><b>抽查方案</b><small>取舍和影响范围说清了吗？路径和命令有没有源码依据</small></span></li><li data-reveal=\"1\"><span><b>抽查任务</b><small>四项任务的依赖、验证和完成标准够不够检查？后一项是不是接着前一项</small></span></li><li data-reveal=\"2\"><span><b>抽查对应表</b><small>挑一条已批规矩（如忽略键序），看能不能走到例子和任务；没定的留给人</small></span></li></ol></div><div class=\"ch4-review-foot\" data-reveal=\"3\"><div class=\"p-bar is-light\">审完看 <code>git status</code>：改动只在 <b>docs/specs/</b>；确认后<b>由人提交规格文档</b>，先不写代码</div><details class=\"p-pop\"><summary>示例：备课实跑</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>一次实跑：审查与修改示例</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><p style=\"margin:0 0 8px;font-size:17px\">以下为教师演示时的审查修改 Prompt（仅供参考；每次生成的编号和内容可能不同，请按自己的实际抽查结果调整，没有审出问题时也不必编造修改）</p><div class=\"p-code\"><div class=\"p-code-head\"><span>课堂演练时教师修正 Prompt（供参考）</span></div><pre style=\"padding:12px 14px;white-space:pre-wrap;font-size:15.5px;line-height:1.55\">请按以下 3 条审查意见修改 docs/specs/PLAN.md 和 docs/specs/TASKS.md，只改这两个文件，不要修改生产代码，不要修改 BRIEF.md、SPEC.md、ACCEPTANCE.md 和 docs/specs/fixtures/，也不要执行 git commit：\n1. 修正 REQ-032 写串笔误：docs/specs/TASKS.md 第 85 行（TASK-01 完成标准）写成“键序忽略的判定集中在一个可单独替换的函数里（因为 REQ-032 仍是 Draft，见 §5）”，把已批准的 REQ-001（键序忽略）和未决定的 REQ-032（1 与 1.0 数值字面量）写串了；第 372 行（§7.3）也顺带把 REQ-001 写成了“落到单个可替换函数”。请修正这两处：REQ-001 是已批准规则，按 SPEC 执行即可；需要留出可替换判定点的是 REQ-032（数值字面量比较）。\n2. 不要替 REQ-032 预设“字面量不同算变化”的实现决定：docs/specs/PLAN.md 第 157 行（风险 R-5）和 docs/specs/TASKS.md 第 273 行（§5 REQ-032）都写了“临时默认按字面量不同即算变化”。请删去这一预设：REQ-032 尚未决定，且标准 JSON 解析中 1 与 1.0 本就是数值相等，不要在本轮强行按字面量拆成变化；改为注明“在 TASK-01 留出数值比较的单一判定点，待需求负责人决定后再补对应行为与验收，本轮不写死 1 与 1.0 的字面量断言”。\n3. 收清 TASK-02 上限参数的跨包口径：docs/specs/TASKS.md 第 145 行（TASK-02 完成标准）写“上限数值取自 apps/www/src/constants/graph.ts:6 的同一个 SUPPORTED_LIMIT”，但 TASK-02 位于共享包 packages/jsoncrack-react 且禁止改动 apps/**。请改为明确“共享包映射与 DiffGraph 通过参数接收上限数值，不另定硬编码默认值；由 TASK-03 在 apps/www 接入时传入 apps/www/src/constants/graph.ts:6 的 SUPPORTED_LIMIT”。\n另外确认 PLAN §3 末尾的待确认项：新页面 /diff 的搜索索引策略保持默认（按 /editor 模式可索引）即可，可注明已确认。\n改完后汇总改动点，并运行 git status --short --untracked-files=all 给我看。</pre></div></div></details></div>",
      "steps": [
        "抽查方案",
        "抽查任务",
        "抽查对应关系",
        "检查工作区并提交"
      ],
      "script": [
        "【操作提示｜停留课件 p56 第 1 步；切到编辑器打开 docs/specs/PLAN.md 和 TASKS.md，对照自己的 Spec、Acceptance 和已核实的仓库事实，再切回课件】\n\n计划和任务起草好了，还是老规矩，打开文件抽查，别只看一句“已完成”。第一步先看 PLAN.md：方案取舍和影响范围说清了吗？里面列的文件路径和验证命令是不是真有源码依据？",
        "【操作提示｜推进第 2 步；切到 TASKS.md 核对这些任务，再切回课件】\n\n第二步抽查 TASKS.md 里的四项任务：依赖顺序、验证方法和完成标准够不够明确，后一项是不是接着前一项测通的结果往下做。",
        "【操作提示｜推进第 3 步；对照自己的文档和 TASKS.md 里的对应关系，再切回课件】\n\n第三步查对应表：挑一条已批准的需求——比如“忽略对象键顺序”——看看能不能从规则一路走到例子和任务；那些还没定的 Draft 行为是不是安安静静留给人，没被偷偷拍板。",
        "【操作提示｜推进第 4 步；切到现场 PLAN.md 和 TASKS.md，对照本次审查结果；在 Codex 中发送下方审查修改 Prompt、核对改后的文件并运行 git status；确认后由人手动提交规格基线，不要让 Agent 先提交；切回课件进入 p57】\n\n审出问题就逐条指明让 Codex 改。拿我们这次生成的 PLAN.md 和 TASKS.md 来说，刚才抽查出三处典型问题要一起修掉：第一，TASKS.md 里把未决定的 REQ-032 写串成了“键序忽略”，实际“键序忽略”是已经批准的 REQ-001，REQ-032 是 1 和 1.0 的数值问题；刚才长会话中途压缩过一次上下文，这种笔误不打开原文核对很容易漏掉。第二，PLAN.md 和 TASKS.md 里替 REQ-032 预设了“字面量不同即算变化”的临时默认，既越界替 Draft 拍了板，又和常规 JSON 解析相反，改成留待需求负责人决定、本轮不写死字面量比较。这就是笔误之后常见的第二类问题——Agent 偷偷做了你不知道的决定；第三，这是一个很难发现的代码边界问题：TASK-02 写着直接去网页应用里取节点上限，但这一步只改共享包，不该反过来依赖网页代码；我们改成由组件通过参数接收上限，等 TASK-03 接入网页时再传进去。另外确认一下，新页面 /diff 的索引策略保持默认即可。我们把这条修改请求发给 Codex。\n\n【切换｜Codex】\n\n【操作提示｜以下整段为本次审查修改 Prompt，不照念，直接复制发送给 Codex】\n\n请按以下 3 条审查意见修改 docs/specs/PLAN.md 和 docs/specs/TASKS.md，只改这两个文件，不要修改生产代码，不要修改 BRIEF.md、SPEC.md、ACCEPTANCE.md 和 docs/specs/fixtures/，也不要执行 git commit：\n1. 修正 REQ-032 写串笔误：docs/specs/TASKS.md 第 85 行（TASK-01 完成标准）写成“键序忽略的判定集中在一个可单独替换的函数里（因为 REQ-032 仍是 Draft，见 §5）”，把已批准的 REQ-001（键序忽略）和未决定的 REQ-032（1 与 1.0 数值字面量）写串了；第 372 行（§7.3）也顺带把 REQ-001 写成了“落到单个可替换函数”。请修正这两处：REQ-001 是已批准规则，按 SPEC 执行即可；需要留出可替换判定点的是 REQ-032（数值字面量比较）。\n2. 不要替 REQ-032 预设“字面量不同算变化”的实现决定：docs/specs/PLAN.md 第 157 行（风险 R-5）和 docs/specs/TASKS.md 第 273 行（§5 REQ-032）都写了“临时默认按字面量不同即算变化”。请删去这一预设：REQ-032 尚未决定，且标准 JSON 解析中 1 与 1.0 本就是数值相等，不要在本轮强行按字面量拆成变化；改为注明“在 TASK-01 留出数值比较的单一判定点，待需求负责人决定后再补对应行为与验收，本轮不写死 1 与 1.0 的字面量断言”。\n3. 收清 TASK-02 上限参数的跨包口径：docs/specs/TASKS.md 第 145 行（TASK-02 完成标准）写“上限数值取自 apps/www/src/constants/graph.ts:6 的同一个 SUPPORTED_LIMIT”，但 TASK-02 位于共享包 packages/jsoncrack-react 且禁止改动 apps/**。请改为明确“共享包映射与 DiffGraph 通过参数接收上限数值，不另定硬编码默认值；由 TASK-03 在 apps/www 接入时传入 apps/www/src/constants/graph.ts:6 的 SUPPORTED_LIMIT”。\n另外确认 PLAN §3 末尾的待确认项：新页面 /diff 的搜索索引策略保持默认（按 /editor 模式可索引）即可，可注明已确认。\n改完后汇总改动点，并运行 git status --short --untracked-files=all 给我看。\n\n【切换｜回课件 p56】\n\n改完记得回头打开修改处再过一遍，确认工作区只在 docs/specs/ 下面有改动、生产代码一行没动。都确认没问题了，由我们人自己把这五份规格文档和测试案例做一次提交，别让 Agent 先提交。页面右下角弹窗放了这次演示的审查修改 Prompt 供参考，你没发现问题也不用硬编修改。"
      ],
      "repro": {
        "label": "跟做：审查并提交规格基线",
        "steps": [
          {
            "text": "打开自己的 PLAN.md 和 TASKS.md，先抽查所选方案的取舍、影响范围，以及路径和命令有没有源码依据。",
            "code": ""
          },
          {
            "text": "再抽查四项任务的依赖、验证和完成标准，并抽一条已批准需求，看能不能走到对应的案例和任务。",
            "code": ""
          },
          {
            "text": "审出问题时，指出实际内容和依据，请 Agent 修改后再回看。没有问题时继续核对，不必编造修改。审完运行 git status，确认后由人提交规格文档，不要让 Agent 先提交。",
            "code": "git status --short --untracked-files=all"
          }
        ],
        "note": "实际问题和编号可能不同；没有审出问题时也不必编造修改。本节提交只含规格和素材，不改生产代码。"
      },
      "teaching": [],
      "source": "index.html#p56",
      "seconds": 120
    },
    {
      "id": "p57",
      "segment": "自检与交接",
      "label": "哪段能当实施计划",
      "title": "这两段话，哪段能当实施计划？",
      "lead": "这页对比两段计划写法：光说「全部做完照验收测」没法下手，写清改法、任务边界、验法和检查点的，才算能执行的实施计划。",
      "html": "<span class=\"p-pause\" data-reveal=\"0\">暂停 · 先自己判断，再看参考结论</span><div class=\"ch4-quiz-grid\"><div class=\"ch4-qcard\"><div class=\"ch4-qcard-top\"><div class=\"ch4-qcard-id\"><span class=\"ch4-qcard-num\">1</span><span class=\"ch4-qcard-label\">候选一</span></div><span class=\"ch4-qcard-stamp\" data-role=\"gate\" data-reveal=\"1\">✗ 不能当计划</span></div><p class=\"ch4-qcard-say\">“把 JSON Diff 全部实现完，对照验收就行。”</p><div class=\"ch4-qcard-ans\" data-role=\"gate\" data-reveal=\"1\">没说清怎么改、改哪里、怎么分段验和回退，没法按任务检查</div></div><div class=\"ch4-qcard\"><div class=\"ch4-qcard-top\"><div class=\"ch4-qcard-id\"><span class=\"ch4-qcard-num\">2</span><span class=\"ch4-qcard-label\">候选二</span></div><span class=\"ch4-qcard-stamp\" data-role=\"ok\" data-reveal=\"2\">✓ 能当计划</span></div><p class=\"ch4-qcard-say\">“先做差异模型，再映射到现有图；四项任务按依赖验证：模型先跑固定素材；映射留着 removed 与必要祖先；双输入处理单侧报错并保留上次结果；摘要、筛选与老功能通过整体验收。”</p><div class=\"ch4-qcard-ans\" data-role=\"ok\" data-reveal=\"2\">方案、范围、任务边界和验证全清楚，能检查也能留检查点 · <a href=\"#p51\">回看改法</a> · <a href=\"#p52\">回看拆任务</a></div></div></div><p class=\"source-note\">教学对照文字，不是某一份实际计划</p>",
      "steps": [
        "两段文字",
        "第一段",
        "第二段"
      ],
      "script": [
        "【操作提示｜停留课件 p57 第 1 步，指向暂停标记和两段文字；停顿数秒】\n\n其实我还是推荐大家了解下 plan & task 文档当中的实现逻辑，你可以不懂代码，但是你得搞清楚每一个任务当中的逻辑是什么。停下来做最后一道判断：下面这两段话，哪一段才能当成真正能落地的实施计划？",
        "【操作提示｜推进第 2 步，指向第 1 段的参考判断】\n\n第一段只说“把 JSON Diff 全部实现完，对照验收就行”。既没说怎么改、改哪里，也没说怎么分段验证和回退，根本没法按任务检查。",
        "【操作提示｜推进第 3 步，指向第 2 段的参考判断】\n\n第二段把先做差异模型、再映射到现有图，以及四项各自有边界、有验证的任务说得清清楚楚。能查、能验、还能留检查点，这一段才算实施计划。"
      ],
      "teaching": [],
      "source": "index.html#p57",
      "seconds": 90
    },
    {
      "id": "p58",
      "segment": "自检与交接",
      "label": "小结",
      "title": "这一节我们留下了什么",
      "lead": "这页给 4.1 到 4.5 收尾：五份规格文档已经定版提交、代码一行没动，下一章就可以拿着任务清单从 TASK-01 正式开工。",
      "html": "<div class=\"p-sketch\" style=\"align-items:start\"><div data-reveal=\"0\"><h3 style=\"text-align:center\">核心判断</h3><div class=\"ch4-takeaway-card\"><span class=\"ch4-takeaway-pin\">回答开篇</span><p>依然用 Prompt 发起<br>但干活依据换成<br>随时能查的规格文档</p></div></div><div data-reveal=\"1\"><h3>这一节留下</h3><ul class=\"p-exits\" style=\"gap:10px\"><li class=\"is-pass\"><span><code>PLAN.md</code> 和 <code>TASKS.md</code></span></li><li class=\"is-pass\"><span>需求、验收与任务的完整对应表</span></li><li class=\"is-pass\"><span>五份文档已提交（代码一行未改）</span></li></ul></div><div class=\"p-next\" data-reveal=\"2\"><h3>下一章</h3><div class=\"p-box\" data-role=\"us\"><h3>第 5 章 · 按任务实现</h3><p>拿着提交好的规格文档从 TASK-01 动手；4.6 工具经验不打断交接</p></div></div></div>",
      "steps": [
        "一个判断",
        "留下的",
        "交给第 5 章"
      ],
      "script": [
        "【操作提示｜停留课件 p58 第 1 步，指向左侧重点贴纸卡】\n\n回到这一节开头的问题：规矩和验收都定清楚了，为什么不一次写完？因为长请求容易压丢约束、也不好定位排查。以后咱们依然用 Prompt 发起任务，但干活的依据必须是这一套随时能查、跟着版本走的规格文档。",
        "【操作提示｜推进第 2 步，指向“这一节留下”】\n\n走完 4.5，我们又多了 PLAN.md、TASKS.md，以及需求、验收和任务的完整对应表。五份规格文档已经定版提交，还没决定的细则继续留给人，生产代码依然一行没动。",
        "【操作提示｜推进第 3 步，指向下一章卡片】\n\n整条规格主线到这里就交接给第 5 章了，下一章我们从 TASK-01 正式写代码。至于 4.6 的工具经验分享，它是独立的补充，不打断这次交接。"
      ],
      "teaching": [],
      "source": "index.html#p58",
      "seconds": 90
    }
  ],
  "segments": [
    {
      "label": "开篇",
      "seconds": 90
    },
    {
      "label": "为什么写计划",
      "seconds": 180
    },
    {
      "label": "拆成四项任务",
      "seconds": 270
    },
    {
      "label": "起草与审查",
      "seconds": 240
    },
    {
      "label": "自检与交接",
      "seconds": 180
    }
  ]
};
