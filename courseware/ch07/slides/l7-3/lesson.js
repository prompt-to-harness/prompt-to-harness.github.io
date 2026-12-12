window.lesson = {
  "title": "设计初步 workflow",
  "chapter": "第 7 课 · Workflow（PPT 草稿）",
  "section": "07.02",
  "summary": "从成品和三步流程进入 SPEC，先对照两版架构，再逐模块审查，最后验证第一版并总结经验。",
  "scenes": [
    {
      "id": "ppreview",
      "segment": "成品预览",
      "title": "检索助手的回答和依据",
      "lead": "成品给出数据集名单和来源，并保留任务原文与 SQL。本次历史回放使用旧快照。",
      "html": "<div class=\"dw\"><div class=\"dw-preview\"><blockquote data-quote=\"录制时的原始请求\" class=\"p-box dw-preview-question\">找执行叠毛巾任务、帧率为三十的数据集，给出名单和来源。</blockquote><div class=\"p-join dw-m-arrow\" aria-hidden=\"true\"><span class=\"p-arrow\"></span></div><section class=\"p-box dw-preview-outcomes\"><h3>查到 <strong>21</strong> 份数据集</h3><p>返回名单和来源</p><p class=\"dw-preview-source\">运行记录保留任务原文与 SQL</p></section></div><div class=\"dw-controls\"><a class=\"dw-link\" href=\"http://127.0.0.1:8863/\" target=\"_blank\" rel=\"noopener\" data-r5-preview>打开本地成品网页 ↗</a><a class=\"dw-link\" href=\"materials/practice-replay.html#case=p3-20261104-task&amp;event=24&amp;tab=output\" target=\"_blank\" rel=\"noopener\">回放这次检索（旧快照）↗</a></div><p role=\"status\" data-r5-status hidden></p></div>",
      "steps": [
        "最终成品预览"
      ],
      "script": [
        "【定位｜PPT 第 1 页：检索助手成品预览】\n\n上一节我们看完了需求和 SQLite 数据库，也分清了 Workflow 和 Agent 的差别。\n这一节我们正式动手把检索助手做出来。\n先看一眼成品。这是用旧快照保存的真实回放，跟做时用上一节刚自建的数据库。\n\n【定位｜产品页 · 叠毛巾回放（提问、结果表与右侧查询记录）｜materials/practice-replay.html#case=p3-20261104-task&event=24&tab=output】\n\n比如我想训练一个叠毛巾的策略，还要求数据是 30 帧。\n我在这里问一句，就能看到符合这两个条件的数据集名单，可以点进去看来源，也可以按帧率、摄像头和许可证比较这些数据。\n右边还能看到这次用了哪条查询、找到了哪些任务原文。\n等会儿看架构的时候，我们就能对上这些步骤是从哪里来的。"
      ],
      "teaching": [],
      "source": "index.html#ppreview",
      "seconds": 30
    },
    {
      "id": "pmethod",
      "segment": "三步流程",
      "title": "用 AI 做 Workflow 产品的三步流程",
      "lead": "7.2 完成定方案与做出第一版，7.3 专门做批量评测与数据驱动迭代。",
      "html": "<div class=\"dw dw-method\"><div class=\"dw-m-scopes\"><div class=\"dw-m-scope s72\">7.2 本节完成（前两步）</div><div class=\"dw-m-scope s73\">7.3 下一节（第三步）</div></div><div class=\"dw-m-flow\"><div class=\"p-box dw-m-card is-hi\"><div class=\"dw-m-top\"><span class=\"dw-m-num\">01</span><span class=\"dw-m-badge\">人审 SPEC</span></div><h3>定方案</h3><p>把需求边界和 Workflow 架构写进 SPEC，审查 AI 起草的方案</p></div><div class=\"p-join dw-m-arrow\" aria-hidden=\"true\"><span class=\"p-arrow\"></span></div><div class=\"p-box dw-m-card\"><div class=\"dw-m-top\"><span class=\"dw-m-num\">02</span><span class=\"dw-m-badge\">典型题过关</span></div><h3>做第一版</h3><p>按审过的 SPEC 做出第一版，用几道典型题跑通</p></div><div class=\"p-join dw-m-arrow\" aria-hidden=\"true\"><span class=\"p-arrow\"></span></div><div class=\"p-box dw-m-card is-next\"><div class=\"dw-m-top\"><span class=\"dw-m-num\">03</span><span class=\"dw-m-badge\">同题复测</span></div><h3>评测与迭代</h3><p>做批量评测，顺着运行记录找问题，改完再测</p></div></div></div><div class=\"dw-read\"><p>7.2 先审查 AI 起草的 SPEC，再按审过的方案做出第一版，用几道典型题跑通。7.3 接入批量评测，顺着运行记录找问题，改完同题复测。</p></div>",
      "steps": [
        "定方案、做第一版、评测与迭代"
      ],
      "script": [
        "【定位｜PPT 第 2 页：定方案、做第一版、评测与迭代三步流程】\n\n我们分三步做。\n第一步定方案，把需求边界和 Workflow 架构写进 SPEC。\n前面讲过 SPEC 怎么写，这一节重点看 AI 起草的方案，人要怎么审。\n第二步按审过的方案做出第一版，拿几道典型题跑通。\n这两步在 7.2 完成。\n到了 7.3，我们再做批量评测，顺着运行记录找问题，改完再测。\n现在我们打开这份 SPEC，从架构图开始看。"
      ],
      "teaching": [],
      "source": "index.html#pmethod",
      "seconds": 30
    },
    {
      "id": "pc01",
      "segment": "SPEC 拆解",
      "title": "用原文判断任务，查完再核对",
      "lead": "用手腕摄像头与抽屉任务的请求走一遍五阶段流程。代码控制分流与纠错，模型负责理解和判断。",
      "html": "<div class=\"dw dw-canvas\"><div class=\"p-box dw-embed-box\"><iframe title=\"五阶段固定流程\" src=\"materials/workflow-spec-canvas.html?step=1&amp;embed=1&amp;spec=0\" loading=\"lazy\"></iframe></div><div class=\"dw-embed-footer\"><span>Workflow 无限画布 · 第 1 / 15 镜</span><a class=\"dw-link\" href=\"materials/workflow-spec-canvas.html?step=1&amp;spec=0\" target=\"_blank\" rel=\"noopener\">进入连续画布 ↗</a></div></div>",
      "steps": [
        "画布镜 1"
      ],
      "script": [
        "【定位｜连续画布 · 第 2 镜 · 同题 · 提问（手腕摄像头与抽屉）｜&compare=query】\n\n我们用一道真实的题来理解 Codex 设计的流程。\n用户问，有哪些数据集带手腕摄像头，而且任务里涉及抽屉？\n\n【定位｜连续画布 · 第 3 镜 · 同题 · 架构一（R5 理解与证据准备）｜&compare=current】\n\n第一步先弄清楚这两个条件要同时满足。\n代码可以先用已经确认的摄像头条件缩小范围，再找相关的任务原文。\n库里有一份数据，摄像头叫 `wrist_left`，任务里有一句「关上左侧的厨房抽屉」。\n这句原文找到以后，交给模型判断它是不是在做跟抽屉有关的事。\n代码把判断、原文和它所属的数据集一起记下来。\n\n【定位｜连续画布 · 第 3 镜 · 同题 · 架构一（R5 查询、核查、纠错回线与输出）｜&compare=current】\n\n接下来，模型用这些证据写 SQL，代码校验后执行，把两个条件都满足的数据集找出来。\n查完再对照原问题，看名单有没有漏掉手腕摄像头这个条件，有没有把「涉及抽屉」缩成「只找关抽屉」。\n如果是理解错了，就回理解。\n查询漏了条件，就回查询。\n两条回线共用一次纠错机会，回哪一步由代码决定。\n最后给用户看名单和依据。\n这里各个环节之间的流转，以及每一个环节完成之后，下一步的选择有哪些，都是提前预设好的逻辑。"
      ],
      "teaching": [],
      "source": "index.html#pc01",
      "seconds": 30
    },
    {
      "id": "pc01a",
      "segment": "SPEC 拆解",
      "title": "同一道题：原文判断 vs 词语规则",
      "lead": "在现有工作流画布上分叉对照早期词语规则方案。当前方案逐条判断召回的任务原文，早期方案依据样本生成匹配规则。",
      "html": "<div class=\"dw dw-canvas dw-canvas-compare\"><div class=\"p-box dw-embed-box\"><iframe title=\"同题对照：原文判断 vs 词语规则\" src=\"materials/workflow-spec-canvas.html?step=4&amp;embed=1&amp;spec=0\" loading=\"lazy\"></iframe></div></div>",
      "steps": [
        "画布镜 4"
      ],
      "script": [
        "【定位｜连续画布 · 第 4 镜 · 同题 · 架构二（R5 与 R4 主链对照）｜&compare=legacy】\n\n前面我们有提到，我们有做过一个不是那么好的架构的版本，我们可以看一下这个不好的架构到底是不好在哪里？\n老的架构是模型先把手腕摄像头和抽屉这两个条件写到查询计划里面，有了查询计划之后，它会先对数据库里面的内容进行抽样。\n这个和上面讲到的架构就有很大的差别。\n上面的架构是先缩小范围、把相关的原文都召回出来再逐批判断，而这里抽样就会有很大的随机性。\n抽样的样本结合已有的一套语言的规则，输出一套查询的计划，这个规则是提前写死的，这套规则能覆盖哪些说法，取决于样本和模型写出的词。\n换一种说法，如果规则没覆盖到，这条任务就可能漏掉。\n这里我看了一下之前的 spec 的文档，是因为模型自己拟定了一些任务，它把这些任务就当成了所有的可能性。\n然后它针对于这些可能性制定了一套它觉得最全的规划，相当于它把大模型本身根据用户的问题实时地去制定计划的灵活性很大程度给阉割了。\n\n回到上面，模型先是通过前面两个步骤召回了它所需要的信息，通过这些信息再去做判断，再去写计划。\n这样就会灵活很多。\n我们可以深度地来看一下它每一个模块，大模型都承担什么职责，代码都承担什么职责。"
      ],
      "teaching": [],
      "source": "index.html#pc01a",
      "seconds": 30
    },
    {
      "id": "pc02",
      "segment": "SPEC 拆解",
      "title": "理解问题的输入",
      "lead": "在画布上查看用户原话与库内取值怎样交给模型。",
      "html": "<div class=\"dw dw-canvas\"><div class=\"p-box dw-embed-box\"><iframe title=\"理解问题的输入\" src=\"materials/workflow-spec-canvas.html?step=5&amp;embed=1&amp;spec=0\" loading=\"lazy\"></iframe></div><div class=\"dw-embed-footer\"><span>Workflow 无限画布 · 第 5 / 15 镜</span><a class=\"dw-link\" href=\"materials/workflow-spec-canvas.html?step=5&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></div></div><div class=\"dw-read\"><p>在画布上查看用户原话与库内取值怎样交给模型。</p><p><a href=\"materials/workflow-spec-canvas.html?step=5&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></p></div>",
      "steps": [
        "画布镜 5"
      ],
      "script": [
        "【定位｜连续画布 · 第 5 镜 · ① 理解问题的输入】\n\n第一步给模型的，一部分是用户原话，另一部分是数据库里的表结构、规模和枚举取值，比如机器人型号的写法和摄像头名称。\n\n因为原始的任务里面有具体的场景描述，需要带上抽屉。\n但是任务表太长了，在第一步的时候并没有把它给到大模型。\n等弄清楚用户要找和抽屉有关的任务，再去取相关原文。"
      ],
      "teaching": [],
      "source": "index.html#pc02",
      "seconds": 30
    },
    {
      "id": "pc03",
      "segment": "SPEC 拆解",
      "title": "理解问题的输出",
      "lead": "在画布与 D14 输出 JSON 标注截图上查看 kind 四选一、task_intents 与 interpretation。",
      "html": "<div class=\"dw dw-canvas\"><div class=\"p-box dw-embed-box\"><iframe title=\"理解问题的输出\" src=\"materials/workflow-spec-canvas.html?step=6&amp;embed=1&amp;spec=0\" loading=\"lazy\"></iframe></div><div class=\"dw-embed-footer\"><span>Workflow 无限画布 · 第 6 / 15 镜</span><a class=\"dw-link\" href=\"materials/workflow-spec-canvas.html?step=6&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></div></div><div class=\"dw-read\"><p>在画布与 D14 输出 JSON 标注截图上查看 kind 四选一、task_intents 与 interpretation。</p><p><a href=\"materials/workflow-spec-canvas.html?step=6&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></p></div>",
      "steps": [
        "画布镜 6"
      ],
      "script": [
        "【定位｜连续画布 · 第 6 镜 · ① 理解问题的输出（D14 JSON 截图与三字段）】\n\n模型拿到以上上下文之后，它会输出一个 JSON，画布下方这张截图就是这次抽屉题的真实输出结构。\n这个 JSON 的格式，有一些是 Codex 提前设计好的，有一些是能够让模型有现场发挥的空间的。\n\n第一个它要输出的字段是 `kind`，这里的 `kind` 是指当前任务属于哪个类型。\nCodex 提前设计了四种类型，分别是找一组数据集、按条件排个名、算一个统计数，以及跟数据集完全无关。\n模型在这里只能四选一，不能自己随意生成。\n\n如果用户问的是“LeRobot 怎么安装”这种跟数据集明显无关的问题，模型把它判成无关，代码就会走画布最上面那条线，直接跳过后面的取原文和查库，直达最后一步告诉用户答不了。\n\n另外三种类型不影响分流，但会对后面查库和最终结果的返回格式有影响。\n在查库这一步，如果是 `set` 或者 `ranked` 类型的问题，像眼前这道“手腕摄像头加抽屉”的题，后面写 SQL 就要求返回数据集 ID；而如果是 `value` 统计题，后面查库返回的就是一个命名数值列。\n\n到了最终返回结果的时候，`set` 类型返回的是确定匹配的数据集 ID 列表，代码再拿着这些 ID 补齐机器人、帧率、摄像头、许可证这些信息，在页面上展示成一张数据集表格；\n如果是 `ranked` 排名题，同样返回数据集 ID，只是要保留排好序的前几名；\n而如果是 `value` 统计题，最终结果里填的是精确计算出来的数字，页面上直接展示数字和占比，如果没算完就得留空，不能拿半截数充数。\n\n方案里对不同类型问题的返回结构做了明确的说明。\nCodex 这里其实把“跟数据集有没有关系”的分流，和“最终结果长什么样”的格式约定，揉在了同一个 `kind` 字段里。\n严格来说拆成两个字段会更干净。\n\n第二个字段是 `task_intents`。代码看这个数组里有没有任务意图，来决定要不要查任务表。像“下载量前三”，数组是空的，代码就跳到第三步写 SQL。\n这道题要找任务里涉及抽屉的数据集，模型就填一条任务意图，再给出 `drawer` 和 `drawers` 两个召回词。代码先走第二步，用这些词找候选原文，再交给模型判断。\n我一开始以为主要会漏在模型给词这一步，所以只针对这里给了建议。\n后来跑了整套评测，才发现，就算词给对了，也可能有相关原文没被搜到。\n我们在设计架构的时候，总是会有一些点考虑不到。\n\n第三个字段是 `interpretation`，记录模型对用户问题的理解。它被定成了字符串，模型用自然语言写下条件和它们之间的关系。"
      ],
      "teaching": [],
      "source": "index.html#pc03",
      "seconds": 30
    },
    {
      "id": "pc04",
      "segment": "SPEC 拆解",
      "title": "准备抽屉任务证据与原文交接",
      "lead": "在画布与 t1 临时表标注截图上查看缩小范围、召回原文、语义判断与三张只读临时表。",
      "html": "<div class=\"dw dw-canvas\"><div class=\"p-box dw-embed-box\"><iframe title=\"准备抽屉任务证据与原文交接\" src=\"materials/workflow-spec-canvas.html?step=7&amp;embed=1&amp;spec=0\" loading=\"lazy\"></iframe></div><div class=\"dw-embed-footer\"><span>Workflow 无限画布 · 第 7 / 15 镜</span><a class=\"dw-link\" href=\"materials/workflow-spec-canvas.html?step=7&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></div></div><div class=\"dw-read\"><p>在画布与 t1 临时表标注截图上查看缩小范围、召回原文、语义判断与三张只读临时表。</p><p><a href=\"materials/workflow-spec-canvas.html?step=7&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></p></div>",
      "steps": [
        "画布镜 7"
      ],
      "script": [
        "【定位｜连续画布 · 第 7 镜 · ② 准备抽屉任务证据与原文交接（t1 与三张临时表截图）】\n\n理解完问题，下一步就是通过任务描述筛选出和抽屉相关的数据。\n\n第一步先缩小范围。\n模型用上一步已经确认的手腕摄像头名称写范围 SQL，把不相关的先筛掉。\n比如库里有一份真实数据 `cadene/droid_1.0.1`，它的摄像头列表里有 `wrist_left`，就会先入围。\n\n范围有了，代码再按上一步给的 `drawer` 等召回词，去任务表里找相关的候选原文。\n比如刚才那份数据里，有一句「关上左侧的厨房抽屉」。\n词命中只说明这条原文值得看，代码会先给去重后的原文编一个请求内的短编号 `t1`——注意这只是第一条文本的编号，不是相关度分级。\n\n接下来交给模型分批判断。\n模型拿到短编号和整句原文，根据语义判断它是不是真的涉及抽屉；像 `t1` 这一条，就会返回一个 `yes` 和判断理由。\n代码逐条核对有没有漏判、编号对不对。\n\n核对完之后，代码把结果写进三张只读临时表，就像下面截图里规定的：\n`task_match` 记判断和理由，`task_texts` 记任务原文，`task_sources` 记这条原文属于哪些数据集。\n这样每次给模型传短编号就行，长的数据集名由代码接回去。\n后面查库时，模型写的 SQL 只能读这些临时表，再把满足摄像头和抽屉两个条件的数据集取交集。\n\n当时审到这里，我们确实担心按词找原文会漏，也提了把召回词给全、回答里说明检索口径这些建议，没有一上来再加别的检索方式。\n但后来跑评测证明，这些建议其实并不彻底，具体漏在了哪，等 7.3 拿数据实测的时候再看。"
      ],
      "teaching": [],
      "source": "index.html#pc04",
      "seconds": 30
    },
    {
      "id": "pc07",
      "segment": "SPEC 拆解",
      "title": "查询两个条件并校验 SQL",
      "lead": "在画布上查看怎么查两个条件的交集，以及代码怎样限制 SQL 执行。",
      "html": "<div class=\"dw dw-canvas\"><div class=\"p-box dw-embed-box\"><iframe title=\"查询两个条件并校验 SQL\" src=\"materials/workflow-spec-canvas.html?step=8&amp;embed=1&amp;spec=0\" loading=\"lazy\"></iframe></div><div class=\"dw-embed-footer\"><span>Workflow 无限画布 · 第 8 / 15 镜</span><a class=\"dw-link\" href=\"materials/workflow-spec-canvas.html?step=8&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></div></div><div class=\"dw-read\"><p>在画布上查看怎么查两个条件的交集，以及代码怎样限制 SQL 执行。</p><p><a href=\"materials/workflow-spec-canvas.html?step=8&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></p></div>",
      "steps": [
        "画布镜 8"
      ],
      "script": [
        "【定位｜连续画布 · 第 8 镜 · ③ 查询与只读 SQL 限制】\n\n证据准备好，再交给下一步查库。\n有任务条件，就让模型写 SQL，把原文判断和别的筛选条件合起来。\n比如只用「抽屉」这一个判断，会漏掉手腕摄像头的要求。\n反过来，只查摄像头又没回答任务的要求。\n最后交给代码执行，名单按数据集 ID 去重，数量和比例也由代码算。\n\n让模型写 SQL，代码就得把执行的边界设清楚。\n这里用只读连接，只接受单条只读查询，并让 SQLite 在执行时检查权限。\n还要限制查询时间和取数规模。\n结果太多时要报告没完成，否则拿着只取到的一部分继续数，会让用户把那个数当成全量结果。\n完整结果由代码留给页面，给下一步的模型可以只带在预算内的摘要。"
      ],
      "teaching": [],
      "source": "index.html#pc07",
      "seconds": 30
    },
    {
      "id": "pc08",
      "segment": "SPEC 拆解",
      "title": "核对结果，再决定是否纠错",
      "lead": "在画布上查看代码如何根据核查结果选择回到理解或查询。",
      "html": "<div class=\"dw dw-canvas\"><div class=\"p-box dw-embed-box\"><iframe title=\"核对结果，再决定是否纠错\" src=\"materials/workflow-spec-canvas.html?step=9&amp;embed=1&amp;spec=0\" loading=\"lazy\"></iframe></div><div class=\"dw-embed-footer\"><span>Workflow 无限画布 · 第 9 / 15 镜</span><a class=\"dw-link\" href=\"materials/workflow-spec-canvas.html?step=9&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></div></div><div class=\"dw-read\"><p>在画布上查看代码如何根据核查结果选择回到理解或查询。</p><p><a href=\"materials/workflow-spec-canvas.html?step=9&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></p></div>",
      "steps": [
        "画布镜 9"
      ],
      "script": [
        "【定位｜连续画布 · 第 9 镜 · ④ 结果核查与共用纠错回线】\n\nSQL 跑完了，还得看它有没有答到原来的问题上。\n批次有没有跑完、编号对不对，这些代码能直接查。\n用户说的是「涉及抽屉」，假如中途把它理解成「只要关抽屉」，SQL 执行成功也发现不了。\n这里要让模型对照用户原话、查询和原文，指出是哪一步出了问题。\n\n如果理解错了，带着意见回第一步；如果理解对了，只是查的时候漏了条件，就回查询。\n能不能回、还能回几次由代码决定。\n两条路共用一次纠错机会，这样模型反复给出修改意见时，程序也知道什么时候停。"
      ],
      "teaching": [],
      "source": "index.html#pc08",
      "seconds": 30
    },
    {
      "id": "pc09",
      "segment": "SPEC 拆解",
      "title": "结果、解释与来源核对",
      "lead": "在画布上查看代码生成结果表、模型解释以及代码核对来源与事实。",
      "html": "<div class=\"dw dw-canvas\"><div class=\"p-box dw-embed-box\"><iframe title=\"结果、解释与来源核对\" src=\"materials/workflow-spec-canvas.html?step=10&amp;embed=1&amp;spec=0\" loading=\"lazy\"></iframe></div><div class=\"dw-embed-footer\"><span>Workflow 无限画布 · 第 10 / 15 镜</span><a class=\"dw-link\" href=\"materials/workflow-spec-canvas.html?step=10&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></div></div><div class=\"dw-read\"><p>在画布上查看代码生成结果表、模型解释以及代码核对来源与事实。</p><p><a href=\"materials/workflow-spec-canvas.html?step=10&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></p></div>",
      "steps": [
        "画布镜 10"
      ],
      "script": [
        "【定位｜连续画布 · 第 10 镜 · ⑤ 结果表、解释与来源核对】\n\n最后用户看到的是一张表和一段解释。\n表里有几份、占全库多少，可以直接用代码结果。\n模型拿这些结果去解释，为什么用了这个条件，某个数据集凭什么算进来。\n比如刚才那份数据，可以指出 `wrist_left` 和关抽屉那句原文，也可以说明还有哪些地方拿不准。\n\n代码会校验解释提交的来源编号，以及单独列出的数字字段能不能跟结果对上。\n校验不过，就把问题交回去改一次；再对不上，页面先把可靠的查询结果和限制展示出来。\n这样我们知道哪些信息已经有证据，哪些解释还需要检查。"
      ],
      "teaching": [],
      "source": "index.html#pc09",
      "seconds": 30
    },
    {
      "id": "pc10",
      "segment": "SPEC 拆解",
      "title": "请求的停止条件与日志",
      "lead": "在画布与停机边界标注截图上查看单次超时、429 / 预算耗尽停止与调用日志。",
      "html": "<div class=\"dw dw-canvas\"><div class=\"p-box dw-embed-box\"><iframe title=\"请求的停止条件与日志\" src=\"materials/workflow-spec-canvas.html?step=11&amp;embed=1&amp;spec=0\" loading=\"lazy\"></iframe></div><div class=\"dw-embed-footer\"><span>Workflow 无限画布 · 第 11 / 15 镜</span><a class=\"dw-link\" href=\"materials/workflow-spec-canvas.html?step=11&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></div></div><div class=\"dw-read\"><p>在画布与停机边界标注截图上查看单次超时、429 / 预算耗尽停止与调用日志。</p><p><a href=\"materials/workflow-spec-canvas.html?step=11&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></p></div>",
      "steps": [
        "画布镜 11"
      ],
      "script": [
        "【定位｜连续画布 · 第 11 镜 · 超时、429 与预算终止（停机边界截图）与日志】\n\n看完各个节点，再看整次请求怎么收尾。\n带思考的模型一次可能要跑几十秒，这份方案把单次调用的默认超时设成 180 秒。\n\n整次请求还要管总时间和调用次数。\n像画布下方截图里规定的那样，比如一批任务还没判完，预算已经用完，程序得立刻停下来，如实标记未完成，告诉用户目前确认了哪些，还有什么没查清。\n遇到模型接口 429 限流，也是直接停。\n\n每一步的输入、输出和耗时都要留在日志里。\n如果开了缓存，也记下这次有没有直接复用之前的结果。\n这样将来拿到一条记录，先知道它是不是新跑的，再看是理解偏了、证据不够，还是根本没跑完。"
      ],
      "teaching": [],
      "source": "index.html#pc10",
      "seconds": 30
    },
    {
      "id": "psummary",
      "segment": "方法小结",
      "title": "定方案与做第一版的实操经验",
      "lead": "定方案审产品边界、分工交接与安全日志，做第一版分单测和典型题两层验证。",
      "html": "<div class=\"dw dw-summary\"><div class=\"dw-sum-grid\"><section class=\"p-box dw-sum-col is-spec\"><div class=\"dw-sum-head\"><span class=\"dw-m-num\">01</span><h3>定方案</h3><span class=\"dw-m-badge\">人审 SPEC</span></div><dl class=\"dw-sum-checks\"><div><dt>产品边界</dt><dd>能答什么、哪些拒答、缺数据时怎么回答</dd></div><div><dt>分工与交接</dt><dd>代码与模型职责、上下文范围、下游输出格式</dd></div><div><dt>安全、失败与日志</dt><dd>SQL 只读限流、纠错上限、停止说明与步骤日志</dd></div></dl><p class=\"dw-sum-outcome\">三项核对清楚就开始实现</p></section><section class=\"p-box dw-sum-col\"><div class=\"dw-sum-head\"><span class=\"dw-m-num\">02</span><h3>做第一版</h3><span class=\"dw-m-badge\">分开验证</span></div><dl class=\"dw-sum-checks\"><div><dt>先测代码层</dt><dd>固定模型返回，用本地单测验证 SQL 限制与纠错上限</dd></div><div><dt>再测真实链路</dt><dd>接真实模型跑排名、任务判断、部分可答三类典型题</dd></div></dl><p class=\"dw-sum-outcome\">典型题跑通，说明第一版实现了方案要求</p></section></div><div class=\"dw-sum-next\"><span class=\"dw-m-num\">03</span><strong>7.3 评测与迭代</strong><span>批量评测 · 查运行记录 · 同题复测</span></div><div class=\"dw-sum-refs\"><span>延伸阅读</span><a class=\"dw-link\" href=\"https://docs.langchain.com/oss/python/langgraph/thinking-in-graph-api\" target=\"_blank\" rel=\"noopener\">LangGraph · Thinking in the Graph API ↗</a></div></div><div class=\"dw-read\"><p>第一步定方案（人审 SPEC），重点核对三件事：一是产品边界，明确能答什么、哪些拒答以及缺数据时怎么回答；二是分工与交接，定清代码和模型各做什么、每步给模型的上下文是否够用、下游依赖的输出格式是否明确；三是安全限制、失败处理与日志，落实 SQL 只读与超时限流、纠错次数上限、未完成说明及每步日志。三项核对清楚即可开工，召回词数量等细节留待第一版跑起来后用数据测。</p><p>第二步做第一版，把代码验证和模型验证分开：先固定模型返回跑本地单元测试，把 SQL 只读校验、纠错上限等代码规则测完；再接真实模型跑跳过任务表的排名题、完整任务题和缺字段的部分可答题。7.3 用批量评测和运行记录找问题，改完同题复测。</p></div>",
      "steps": [
        "定方案与做第一版实操经验"
      ],
      "script": [
        "【定位｜PPT 第 13 页：定方案与做第一版的实操经验】\n\n开头我们把做 Workflow 产品分成三步，这一节走完了前两步。\n这里总结几条可以直接用到自己项目里的实操经验。\n\n第一步是定方案，审方案时重点看三件事。\n第一，先定产品边界：哪些问题能答、哪些拒答、数据不全怎么处理。\n比如用户问 LeRobot 怎么安装，理解阶段直接分流拒答；同时问排名和文件大小，先给查得到的名单，再说明缺少大小字段。\n\n第二，审分工与交接：代码和模型各做什么，每一步给模型的上下文够不够，输出格式能不能让下一步直接接。\n比如语义判断交给模型，去重和统计交给代码；上百万行任务表不能全塞给模型，要先缩小范围、召回相关原文再判断；下游要按 JSON 字段分流，字段名和取值范围就要定清楚。\n\n第三，审安全限制、失败处理和日志。\n模型写的 SQL 必须限制为只读，并加上超时和取数上限；纠错和重试提前设好次数上限，遇到超时或限流，要明确在哪一步停止、怎么告诉用户还有哪些没查完；每一步保留输入、输出和耗时日志，出问题才能定位。\n\n确定大的方案后，不需要等到方案。\n用本地单元测试把代码负责的规则测完，比如 SQL 只读校验和纠错次数上限。\n确认代码逻辑没问题后，再接真实模型，选几道覆盖不同分支和边界的典型题跑通。\n\n【定位｜产品页 · 下载量前三回放（跳过记录与末尾任务召回说明）｜materials/practice-replay.html#case=p3-20261104-rank&event=2&tab=output】\n\n不过，典型题跑通只说明主流程按方案实现了，单靠审文档和跑几道题，还是会漏掉一些实际运行中的问题。\n比如刚才“下载量前三”这道题，结果名单是对的，但回答结尾却带了一句任务召回的限制说明。\n看运行记录，这条请求明明跳过了任务准备，这句话就不该出现。\n类似的问题还有多少，又是从哪一步带进来的？\n下一节我们进入第三步「评测与迭代」，用批量评测跑一组题，顺着评测报告和运行记录，把问题逐个找出来、改完再测。"
      ],
      "teaching": [],
      "source": "index.html#psummary",
      "seconds": 30
    }
  ],
  "segments": [
    {
      "label": "成品预览",
      "seconds": 30
    },
    {
      "label": "三步流程",
      "seconds": 30
    },
    {
      "label": "SPEC 拆解",
      "seconds": 270
    },
    {
      "label": "方法小结",
      "seconds": 30
    }
  ]
};
