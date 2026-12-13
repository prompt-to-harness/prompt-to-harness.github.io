window.lesson = {
  "title": "拿到产品需求，怎样设计初步 workflow",
  "chapter": "第 7 章 · Harness",
  "section": "7.2",
  "scenes": [
    {
      "id": "P3-ppreview",
      "segment": "成品预览",
      "title": "检索助手为什么选中这份数据集？",
      "lead": "用户想找每秒 30 帧的叠毛巾数据。旧快照里查到 21 份，先挑一份看看它满足了哪些条件。",
      "html": "<div class=\"wb-frame\"><div class=\"wb\"><svg class=\"wb-ink\" aria-hidden=\"true\" style=\"left:0;top:104px\" width=\"223\" height=\"244\" viewBox=\"0 0 223 244\">\n<g class=\"wb-pencil\">\n<path d=\"M6 225 Q118 223 214 225\" stroke-width=\"2.7\"/>\n<path d=\"M98 43 Q137 42 164 85L153 101Q127 71 84 65Z\" fill=\"#fffdfa\"/>\n<path d=\"M38 138 L68 46 Q79 27 98 37 Q110 46 103 61L74 152 Z\" fill=\"#fdfbf3\"/>\n<path d=\"M86 77 L64 128\" stroke=\"#b6b0a1\" stroke-width=\"7\"/>\n<circle cx=\"87\" cy=\"50\" r=\"22\" fill=\"#fffdfa\"/><circle cx=\"87\" cy=\"50\" r=\"9\" fill=\"#243042\"/>\n<path d=\"M133 63 L136 51 L169 75 L160 88\" fill=\"#243042\"/>\n<path d=\"M126 74 L154 96 L164 83\" stroke-width=\"2.3\"/>\n<g transform=\"rotate(10 161 94)\"><rect x=\"140\" y=\"78\" width=\"44\" height=\"27\" rx=\"9\" fill=\"#243042\"/><path d=\"M151 105 L140 119 L148 134 L153 131 L149 119 L157 108 M173 105L184 119L175 134L170 131L175 120 L167 108\" fill=\"#fffdfa\"/><path d=\"M153 92H171\" stroke=\"#e8e6d9\" stroke-width=\"3.5\"/></g>\n<path d=\"M37 182L29 153Q26 127 52 122Q78 118 81 143 L77 182Z\" fill=\"#fffdfa\"/>\n<circle cx=\"54\" cy=\"145\" r=\"12\" fill=\"#b7dcd4\"/><circle cx=\"54\" cy=\"145\" r=\"4\" fill=\"#243042\"/>\n<path d=\"M26 177 H81L86 188H21Z\" fill=\"#243042\"/><path d=\"M22 189L16 215 H93L86 188Z\" fill=\"#fffdfa\"/><path d=\"M10 215H98V224H10Z\" fill=\"#243042\"/><path d=\"M35 202H60\" stroke-width=\"4\"/>\n<path d=\"M108 202H197C211 202 215 221 200 224H107Q97 213 108 202Z\" fill=\"#6abbb1\"/>\n<path d=\"M197 212H109M182 204v18M175 203v18\" stroke=\"#174e4c\" stroke-width=\"2\"/>\n<path d=\"M201 181Q208 188 202 202H111Q94 191 109 181Z\" fill=\"#e8f3ed\"/>\n<path d=\"M112 191H204M130 182v18M136 182v18\" stroke-width=\"2\"/>\n<path d=\"M113 181Q119 155 146 134Q165 156 197 169Q205 175 202 181Z\" fill=\"#80cbc2\"/>\n<path d=\"M122 179Q132 159 146 135M131 180Q138 161 147 136M147 135Q146 153 170 168\" stroke-width=\"1.8\"/>\n<path d=\"M191 137l11-5M193 150l14 5M121 124l-9-5\" stroke=\"#0f8a7a\" stroke-width=\"3.4\"/>\n</g></svg><div class=\"wb-at wb-note wb-bold\" style=\"left:237px;top:103px;width:339px;\">用户提问</div><div class=\"wb-at \" style=\"left:235px;top:151px;width:362px;font-size:28px;line-height:1.68\"><blockquote data-quote=\"录制时的原始请求\">找执行<span class=\"wb-key\">叠毛巾</span>任务、<br><span class=\"wb-key\">帧率为三十</span>的数据集，<br>给出名单和来源。</blockquote></div><svg class=\"wb-ink\" style=\"left:545px;top:206px\" width=\"63\" height=\"26\" viewBox=\"0 0 63 26\" aria-hidden=\"true\"><g class=\"wb-pencil\"><path d=\"M0 13Q31 11 63 13m-13-10 13 10-13 10\"/></g></svg><svg class=\"wb-ink\" style=\"left:655px;top:89px\" width=\"472\" height=\"270\" viewBox=\"0 0 472 270\" aria-hidden=\"true\"><g class=\"wb-pencil\"><g stroke-width=\"2.3\"><rect x=\"24\" y=\"-19\" width=\"472\" height=\"270\" rx=\"10\" fill=\"#e7e2d5\" stroke=\"#958b77\" transform=\"rotate(1.5 236.0 135.0)\"/><rect x=\"12\" y=\"-9\" width=\"472\" height=\"270\" rx=\"10\" fill=\"#fffdf8\" stroke=\"#958b77\" transform=\"rotate(0.75 236.0 135.0)\"/><rect width=\"472\" height=\"270\" rx=\"11\" fill=\"#fffdf8\"/></g></g></svg><div class=\"wb-at wb-small\" style=\"left:683px;top:108px;width:290px;\">旧快照查到 <span class=\"wb-hand wb-tool\" style=\"font-size:40px\">21</span> 份</div><div class=\"wb-at wb-small\" style=\"left:994px;top:126px;width:128px;\">其中一份 ↓</div><div class=\"wb-at wb-bold\" style=\"left:683px;top:170px;width:422px;font-size:26px\"><code>aarontung/g1-fold-towel</code></div><svg class=\"wb-ink\" style=\"left:0px;top:0px\" width=\"1168\" height=\"400\" viewBox=\"0 0 1168 400\" aria-hidden=\"true\"><g class=\"wb-pencil\"><path d=\"M682 222H1095\" stroke=\"#c9c2b1\" stroke-width=\"1.6\"/><path d=\"M1065 252l10 10 18-21M1065 307l10 10 18-21\" stroke=\"#15803d\" stroke-width=\"4\"/></g></svg><div class=\"wb-at wb-note\" style=\"left:683px;top:241px;width:126px;\">任务原文</div><div class=\"wb-at wb-note\" style=\"left:683px;top:297px;width:126px;\">视频帧率</div><div class=\"wb-at \" style=\"left:811px;top:234px;width:230px;font-size:26px\"><code><span class=\"wb-key\">fold towel</span></code></div><div class=\"wb-at \" style=\"left:811px;top:290px;width:230px;font-size:26px\"><code><span class=\"wb-key\">30 fps</span></code></div></div></div><div class=\"wb-foot\"><div class=\"dw-launch\">在课程仓库根目录运行<code>uv run courseware/ch07/product/start.py</code></div><div class=\"dw-controls\"><a class=\"dw-link\" href=\"http://127.0.0.1:8863/\" target=\"_blank\" rel=\"noopener\">打开 R5 产品 ↗</a><a class=\"dw-link\" href=\"../../replays/l7-dryrun/p3-practice-20261104/replay/index.html#case=p3-20261104-task&amp;event=24&amp;tab=output\" target=\"_blank\" rel=\"noopener\">查看旧快照的 SQL 记录 ↗</a></div></div>",
      "steps": [
        "检索请求与入选依据"
      ],
      "script": [
        "【定位｜PPT 第 7 页：检索助手为什么选中这份数据集？】\n\n上一节我们看完了需求和 SQLite 数据库，也分清了 Workflow 和 Agent 的差别。这一节我们正式动手把检索助手做出来。先看一眼成品。\n比如我想训练一个叠毛巾的策略，还要求数据是每秒 30 帧。检索助手为什么选中了这份数据集？\n看这份 `aarontung/g1-fold-towel`，任务原文里有一句 `fold towel`，说的就是叠毛巾。再看帧率，正好是 30。两个条件在同一份数据集里都对上了。\n\n【定位｜R5 产品页 · 提问入口｜product_live_url】\n\n用这个检索助手，我可以把刚才的要求直接写在这里，还可以让它把名单和来源一起给我。\n那它怎么从这么多数据集里把符合条件的找出来？我们打开之前保存的一次运行记录。\n\n【定位｜旧快照叠毛巾回放 · 同一次运行的 SQL 结果｜materials/practice-replay.html#case=p3-20261104-task&event=24&tab=output】\n\n这次用旧快照查到了 21 份数据集。刚才那份就在名单里，每一行还有对应的来源。跟做时用上一节自己构建的数据库，查到的结果可能不同。\n帧率可以直接查库。可任务原文有各种各样的写法，谁来判断它说的是不是叠毛巾？这个判断又怎么交给 SQL 去查？这就是我们设计 Workflow 时要想清楚的事。"
      ],
      "teaching": [],
      "source": "index.html#ppreview",
      "seconds": 30,
      "layout": "chapter-p3",
      "scriptTarget": [
        "P3-ppreview-0-0"
      ],
      "refs": [],
      "chapterPage": 7
    },
    {
      "id": "P3-pmethod",
      "segment": "三步流程",
      "title": "从产品需求到第一版，怎么走？",
      "lead": "本节审查方案、实现并验证第一版，下一节用批量评测找出需要改进的地方。",
      "html": "<div class=\"wb-frame\"><div class=\"wb\"><svg class=\"wb-ink\" style=\"left:117px;top:47px\" width=\"127\" height=\"114\" viewBox=\"0 0 100 90\" aria-hidden=\"true\"><g class=\"wb-pencil\">\n      <path d=\"M17 6H65L82 24V85H17Z\" fill=\"#fffdfa\"/><path d=\"M65 7V24H82M29 24H50M29 38H68M29 50H59M29 62H50\"/>\n      <g transform=\"rotate(35 72 57)\"><path d=\"M65 27H78V74L71 86L65 74Z\" fill=\"#ffdf87\"/>\n      <path d=\"M65 36H78M65 73H78M71 83V86\"/></g></g></svg><div class=\"wb-at wb-hand wb-center\" style=\"left:2px;top:187px;width:358px;\">01　定方案</div><div class=\"wb-at wb-center\" style=\"left:2px;top:251px;width:358px;line-height:1.65\">审查 AI 起草的 SPEC<br>核对需求边界与流程设计</div><svg class=\"wb-ink\" style=\"left:521px;top:47px\" width=\"127\" height=\"114\" viewBox=\"0 0 100 90\" aria-hidden=\"true\"><g class=\"wb-pencil\">\n      <rect x=\"5\" y=\"12\" width=\"90\" height=\"60\" rx=\"7\" fill=\"#fffdfa\"/>\n      <path d=\"M5 26H94M16 19H17M25 19H26M34 19H35M50 73V81M29 82H71\"/>\n      <circle cx=\"46\" cy=\"45\" r=\"12\" fill=\"#cef0e8\"/><path d=\"M56 54L65 63\" stroke-width=\"5\"/></g></svg><div class=\"wb-at wb-hand wb-center\" style=\"left:406px;top:187px;width:358px;\">02　做第一版</div><div class=\"wb-at wb-center\" style=\"left:406px;top:251px;width:358px;line-height:1.65\">按方案实现检索助手<br>用典型题跑通关键分支</div><svg class=\"wb-ink\" style=\"left:353px;top:141px\" width=\"60\" height=\"26\" viewBox=\"0 0 60 26\" aria-hidden=\"true\"><g class=\"wb-pencil\"><path d=\"M0 13Q30 11 60 13m-13-10 13 10-13 10\"/></g></svg><svg class=\"wb-ink\" style=\"left:925px;top:47px\" width=\"127\" height=\"114\" viewBox=\"0 0 100 90\" aria-hidden=\"true\"><g class=\"wb-pencil\">\n      <path d=\"M15 9V76H95\"/><path d=\"M26 66V51H39V66M51 66V33H64V66M76 66V40H89V66\" fill=\"#b9ded6\"/>\n      <path d=\"M24 36L52 17L79 23L96 6M86 6H96V16\" stroke=\"#0b6b5f\" stroke-width=\"4\"/></g></svg><div class=\"wb-at wb-hand wb-center\" style=\"left:810px;top:187px;width:358px;\">03　评测与迭代</div><div class=\"wb-at wb-center\" style=\"left:810px;top:251px;width:358px;line-height:1.65\">批量评测，回看运行记录<br>改完再用同一批题复测</div><svg class=\"wb-ink\" style=\"left:757px;top:141px\" width=\"60\" height=\"26\" viewBox=\"0 0 60 26\" aria-hidden=\"true\"><g class=\"wb-pencil\"><path d=\"M0 13Q30 11 60 13m-13-10 13 10-13 10\"/></g></svg><svg class=\"wb-ink\" style=\"left:0px;top:0px\" width=\"1168\" height=\"400\" viewBox=\"0 0 1168 400\" aria-hidden=\"true\"><g class=\"wb-pencil\"><path d=\"M39 348q0 16 16 16H719q16 0 16-16\" stroke=\"#243042\"/><path d=\"M842 348q0 16 16 16H1113q16 0 16-16\" stroke=\"#8e95a2\" stroke-dasharray=\"8 7\"/></g></svg></div></div><div class=\"wb-foot\"><b>本节完成前两步，先审方案，再做出能验证的第一版</b><span>下一节 7.3 · 评测与迭代</span></div>",
      "steps": [
        "定方案、做第一版、评测与迭代"
      ],
      "script": [
        "【定位｜PPT 第 8 页：从产品需求到第一版，怎么走？】\n\n我们分三步做。\n第一步定方案，把需求边界和 Workflow 架构写进 SPEC。\n前面讲过 SPEC 怎么写，这一节重点看 AI 起草的方案，人要怎么审。\n第二步按审过的方案做出第一版，拿几道典型题跑通。\n这两步在 7.2 完成。\n到了 7.3，我们再做批量评测，顺着运行记录找问题，改完再测。\n我们先看这份 SPEC 里的架构图。"
      ],
      "teaching": [],
      "source": "index.html#pmethod",
      "seconds": 30,
      "layout": "chapter-p3",
      "scriptTarget": [
        "P3-pmethod-0-0"
      ],
      "refs": [],
      "chapterPage": 8
    },
    {
      "id": "P3-pc01",
      "segment": "SPEC 拆解",
      "title": "检索 Workflow 的五阶段架构",
      "lead": "用手腕摄像头与抽屉任务的请求走一遍五阶段流程。代码控制分流与纠错，模型负责理解和判断。",
      "html": "<div class=\"dw dw-canvas\"><div class=\"p-box dw-embed-box\"><iframe title=\"检索 Workflow 的五阶段架构\" src=\"../../slides/l7-3/materials/workflow-spec-canvas.html?step=1&amp;embed=1&amp;spec=0\" loading=\"lazy\"></iframe></div><div class=\"dw-embed-footer\"><span>Workflow 无限画布 · 第 1 / 15 镜</span><a class=\"dw-link\" href=\"../../slides/l7-3/materials/workflow-spec-canvas.html?step=1&amp;spec=0\" target=\"_blank\" rel=\"noopener\">进入连续画布 ↗</a></div></div>",
      "steps": [
        "画布镜 1"
      ],
      "script": [
        "【定位｜连续画布 · 第 2 镜 · 同题 · 提问（手腕摄像头与抽屉）｜&compare=query】\n\n我们换一道开发时用过的题。拿库里的真实记录，推演一下这个方案会怎么处理。\n用户问，有哪些数据集带手腕摄像头，而且任务里涉及抽屉？\n这道题和刚才那道很像。一个条件要查摄像头，另一个条件要看任务原文。\n\n【定位｜连续画布 · 第 3 镜 · 架构一（R5 理解与证据准备）｜&compare=current】\n\n第一步先弄清楚，这两个条件得在同一个数据集里同时满足。\n拿库里的一条记录来说，摄像头叫 `wrist_left`，从名字上看，指的是左手腕上的摄像头。那这份数据集里的任务跟抽屉有没有关系呢？\n第二步，代码先用已经确认的摄像头条件缩小范围，再把可能相关的任务原文找出来。这个找候选的过程，我们叫召回。\n比如这份数据集里有一句，意思是“关上左侧的厨房抽屉”。找到这句原文以后，交给模型判断它是不是在做跟抽屉有关的事。\n代码把判断、原文和它所属的数据集一起记下来。\n\n【定位｜连续画布 · 第 3 镜 · 架构一（R5 查询、核查、纠错回线与输出）｜&compare=current】\n\n第三步，模型用这些证据写 SQL，代码校验后执行，把两个条件都满足的数据集找出来。\n第四步，查完再对照原问题，看查询有没有漏掉手腕摄像头这个条件，有没有把“涉及抽屉”缩成“只找关抽屉”。\n如果理解错了，就回到第一步。查询漏了条件，就回到第三步。两条回线共用一次纠错机会，回哪一步由代码决定。\n第五步，给用户看名单和依据。\n你看，模型可以根据问题去做判断。每一步结束以后，接下来有哪些路可以走，代码里都提前定好了。"
      ],
      "teaching": [],
      "source": "index.html#pc01",
      "seconds": 30,
      "layout": "chapter-p3",
      "scriptTarget": [
        "P3-pc01-0-0"
      ],
      "refs": [],
      "chapterPage": 9
    },
    {
      "id": "P3-pc01a",
      "segment": "SPEC 拆解",
      "title": "两种任务匹配方案",
      "lead": "在现有工作流画布上分叉对照早期词语规则方案。当前方案逐条判断召回的任务原文，早期方案依据样本生成匹配规则。",
      "html": "<div class=\"dw dw-canvas dw-canvas-compare\"><div class=\"p-box dw-embed-box\"><iframe title=\"两种任务匹配方案\" src=\"../../slides/l7-3/materials/workflow-spec-canvas.html?step=4&amp;embed=1&amp;spec=0\" loading=\"lazy\"></iframe></div></div>",
      "steps": [
        "画布镜 4"
      ],
      "script": [
        "【定位｜连续画布 · 第 4 镜 · 同题 · 架构二（R5 与 R4 主链对照）｜&compare=legacy】\n\n刚才说我们早期做过一版，后来又重做了。还是这道抽屉题，我们看看两版到底差在哪儿。\n看下面这条路。早期的 R4 先让模型把手腕摄像头和抽屉这两个条件写进查询计划。代码抽一些任务原文给模型看，模型根据样本写出一套词语匹配规则，代码再按规则查库。\n比如规则里有 `drawer`，那句关厨房抽屉的原文就能匹配上。光看这一句，两种方案都行。可要是换个说法，样本里没见过，模型写的规则又没覆盖到，这条任务就可能漏掉。\n我当时回头看这份 SPEC，发现我们把很多判断都提前放在写规则这一步了。等真正查到一条任务，模型已经没机会再结合用户的问题，读一读这句话了。\n\n再看上面的 R5。它也要靠词去找候选。区别是，找到候选以后，模型还能读整句原文，逐条判断是不是符合用户的要求。后面写 SQL 能用上这些判断，回答时也有原文可以核对。\n那我们审方案的时候，就得具体看每一个模块。模型做什么，代码做什么，上一步交过来的信息够不够用？"
      ],
      "teaching": [],
      "source": "index.html#pc01a",
      "seconds": 30,
      "layout": "chapter-p3",
      "scriptTarget": [
        "P3-pc01a-0-0"
      ],
      "refs": [],
      "chapterPage": 10
    },
    {
      "id": "P3-pc02",
      "segment": "SPEC 拆解",
      "title": "检索请求理解的输入",
      "lead": "在画布上查看用户原话与库内取值怎样交给模型。",
      "html": "<div class=\"dw dw-canvas\"><div class=\"p-box dw-embed-box\"><iframe title=\"检索请求理解的输入\" src=\"../../slides/l7-3/materials/workflow-spec-canvas.html?step=5&amp;embed=1&amp;spec=0\" loading=\"lazy\"></iframe></div><div class=\"dw-embed-footer\"><span>Workflow 无限画布 · 第 5 / 15 镜</span><a class=\"dw-link\" href=\"../../slides/l7-3/materials/workflow-spec-canvas.html?step=5&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></div></div><div class=\"dw-read\"><p>在画布上查看用户原话与库内取值怎样交给模型。</p><p><a href=\"../../slides/l7-3/materials/workflow-spec-canvas.html?step=5&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></p></div>",
      "steps": [
        "画布镜 5"
      ],
      "script": [
        "【定位｜连续画布 · 第 5 镜 · ① 理解问题的输入】\n\n先看第一步。要让模型理解这个问题，除了用户原话，还要给它什么？\n用户说的是手腕摄像头，库里写的却是 `wrist_left`。所以代码会把库里的表结构、规模，还有机器人型号、摄像头名称这些字段实际有哪些写法，一起交给模型。\n那任务原文要不要也一起给？任务表有上百万行，全交给模型，光是要读的文字就太多了。\n我们可以先弄清楚用户要找和抽屉有关的任务，再去取相关原文。"
      ],
      "teaching": [],
      "source": "index.html#pc02",
      "seconds": 30,
      "layout": "chapter-p3",
      "scriptTarget": [
        "P3-pc02-0-0"
      ],
      "refs": [],
      "chapterPage": 11
    },
    {
      "id": "P3-pc03",
      "segment": "SPEC 拆解",
      "title": "检索意图的结构化输出",
      "lead": "在画布与 D14 输出 JSON 标注截图上查看 kind 四选一、task_intents 与 interpretation。",
      "html": "<div class=\"dw dw-canvas\"><div class=\"p-box dw-embed-box\"><iframe title=\"检索意图的结构化输出\" src=\"../../slides/l7-3/materials/workflow-spec-canvas.html?step=6&amp;embed=1&amp;spec=0\" loading=\"lazy\"></iframe></div><div class=\"dw-embed-footer\"><span>Workflow 无限画布 · 第 6 / 15 镜</span><a class=\"dw-link\" href=\"../../slides/l7-3/materials/workflow-spec-canvas.html?step=6&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></div></div><div class=\"dw-read\"><p>在画布与 D14 输出 JSON 标注截图上查看 kind 四选一、task_intents 与 interpretation。</p><p><a href=\"../../slides/l7-3/materials/workflow-spec-canvas.html?step=6&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></p></div>",
      "steps": [
        "画布镜 6"
      ],
      "script": [
        "【定位｜连续画布 · 第 6 镜 · ① 理解问题的输出（对照 kind）】\n\n那模型理解完问题，怎么把结果交给下一步？\n我们用这道抽屉题，看看接口契约里给出的 JSON 示例。设计方案的时候，Codex 预先规定了哪些内容，又给模型留了多大的发挥空间？\n先看第一个字段 `kind`。这道题问“有哪些数据集”，所以填的是 `set`，也就是找一组数据集。\n这个字段只能四选一。除了找一组数据集，还可以按条件排名、算一个统计数，或者用 `irrelevant` 标明这个问题跟数据集无关。\n\n比如用户问“LeRobot 怎么安装”，模型把它判成无关，代码就会跳过准备证据、查库和核查，直接到第五步，告诉用户为什么答不了。\n\n另外三种类型决定了查库时要返回什么，最后怎么展示。\n像这道 `set` 类型的题，SQL 要返回数据集 ID。代码再拿着这些 ID 补齐机器人、帧率、摄像头、许可证这些信息，展示成一张表。\n如果是 `ranked`，也要返回数据集 ID，还得保留排在前几名的顺序。\n如果是 `value`，比如问平均帧率，SQL 就要返回一个有列名的数值。只有算完了，才能把这个数填进结果里。没算完就留空，不能拿半截数充数。\n\n我看这份方案的时候，觉得这里还有个可以商量的地方。问题跟数据集有没有关系，决定的是流程怎么走。要名单、排名还是统计数，决定的是结果长什么样。Codex 把这两件事都放进了 `kind`。我觉得拆成两个字段会更清楚。\n\n【定位｜连续画布 · 第 6 镜 · 是否需要任务原文（对照 task_intents）】\n\n第二个字段是 `task_intents`。代码看这个数组里有没有任务意图，来决定要不要去查任务原文。\n像“下载量前三”，光靠下载量这个字段就能排。数组是空的，代码就可以跳到第三步写 SQL。\n抽屉这道题就不行。示例里填了一条任务意图，还给出了 `drawer` 和 `drawers` 两个召回词。代码用这些词找候选原文，再交给模型判断。\n我一开始以为，漏查主要是因为模型给的词不够全，所以当时就针对这一步提了建议。后来跑了整套评测，才发现就算词给对了，也可能有相关原文没被搜到。\n\n【定位｜连续画布 · 第 6 镜 · 两个条件的关系（对照 interpretation）】\n\n第三个字段是 `interpretation`，用来记录模型对用户问题的理解。这个字段规定了要填一个字符串，具体怎么说，交给模型用自然语言来写。\n这里要看它有没有说清楚，同一个数据集既要有手腕摄像头，又要有至少一条任务涉及抽屉。用户没限定是开抽屉还是关抽屉，这两种都得算。\n后面模型写 SQL、核查结果，都要用到这层意思。"
      ],
      "teaching": [],
      "source": "index.html#pc03",
      "seconds": 30,
      "layout": "chapter-p3",
      "scriptTarget": [
        "P3-pc03-0-0"
      ],
      "refs": [],
      "chapterPage": 12
    },
    {
      "id": "P3-pc04",
      "segment": "SPEC 拆解",
      "title": "任务原文召回与证据表",
      "lead": "在画布与 t1 临时表标注截图上查看缩小范围、召回原文、语义判断与三张只读临时表。",
      "html": "<div class=\"dw dw-canvas\"><div class=\"p-box dw-embed-box\"><iframe title=\"任务原文召回与证据表\" src=\"../../slides/l7-3/materials/workflow-spec-canvas.html?step=7&amp;embed=1&amp;spec=0\" loading=\"lazy\"></iframe></div><div class=\"dw-embed-footer\"><span>Workflow 无限画布 · 第 7 / 15 镜</span><a class=\"dw-link\" href=\"../../slides/l7-3/materials/workflow-spec-canvas.html?step=7&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></div></div><div class=\"dw-read\"><p>在画布与 t1 临时表标注截图上查看缩小范围、召回原文、语义判断与三张只读临时表。</p><p><a href=\"../../slides/l7-3/materials/workflow-spec-canvas.html?step=7&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></p></div>",
      "steps": [
        "画布镜 7"
      ],
      "script": [
        "【定位｜连续画布 · 第 7 镜 · ② 从一条抽屉任务原文看 t1 和三张临时表】\n\n理解完问题，下一步就要把判断需要的原文找出来。\n先缩小范围。模型写一条范围查询，代码执行的时候，先排除那些确定不符合摄像头条件的数据集。摄像头名称还拿不准的，得先留着。\n比如库里有一份数据叫 `cadene/droid_1.0.1`，它的摄像头列表里有 `wrist_left`，就会先入围。\n\n范围有了，代码再按 `drawer` 这些召回词，去任务表里找候选原文。\n刚才那句“关上左侧的厨房抽屉”就来自这份数据集。代码把原文去重，给每条原文编一个短编号。接口契约里用 `t1` 代表这句话。这个编号只在这次请求里用，数字 1 表示第一条，跟相关程度没关系。\n\n命中了词，只能说明这句话值得看。接下来模型会分批拿到短编号和整句原文，根据语义判断它跟用户要找的任务有没有关系。\n比如 `t1`，关抽屉当然涉及抽屉，所以示例里给的是 `yes`，还写了判断理由。代码再逐条核对有没有漏判、编号对不对。\n\n这些信息怎么交给后面的 SQL？看这个编号 `t1`，它在三张临时表里都出现了。\n`task_match` 记判断和理由，`task_texts` 记原文，`task_sources` 记这条原文属于哪些数据集。\n模型返回判断和理由时，带上短编号就行。代码可以用这个编号把判断、原文和长长的数据集名重新对上。这三张表由代码写入，模型写的 SQL 可以读，不能改。\n\n当时审到这里，我们确实担心按词找原文会漏，建议把召回词给全，也在回答里说明是怎么找的。至于还有哪些原文会漏，等到 7.3 做批量评测时，我们再顺着记录去查。"
      ],
      "teaching": [],
      "source": "index.html#pc04",
      "seconds": 30,
      "layout": "chapter-p3",
      "scriptTarget": [
        "P3-pc04-0-0"
      ],
      "refs": [],
      "chapterPage": 13
    },
    {
      "id": "P3-pc07",
      "segment": "SPEC 拆解",
      "title": "多条件检索与 SQL 校验",
      "lead": "在画布上查看怎么查两个条件的交集，以及代码怎样限制 SQL 执行。",
      "html": "<div class=\"dw dw-canvas\"><div class=\"p-box dw-embed-box\"><iframe title=\"多条件检索与 SQL 校验\" src=\"../../slides/l7-3/materials/workflow-spec-canvas.html?step=8&amp;embed=1&amp;spec=0\" loading=\"lazy\"></iframe></div><div class=\"dw-embed-footer\"><span>Workflow 无限画布 · 第 8 / 15 镜</span><a class=\"dw-link\" href=\"../../slides/l7-3/materials/workflow-spec-canvas.html?step=8&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></div></div><div class=\"dw-read\"><p>在画布上查看怎么查两个条件的交集，以及代码怎样限制 SQL 执行。</p><p><a href=\"../../slides/l7-3/materials/workflow-spec-canvas.html?step=8&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></p></div>",
      "steps": [
        "画布镜 8"
      ],
      "script": [
        "【定位｜连续画布 · 第 8 镜 · ③ 两个条件取交集与只读 SQL 限制】\n\n有了这些证据，第三步就可以查库了。\n如果只看 `task_match` 里判了 `yes` 的记录，就漏掉了手腕摄像头这个条件。反过来，只查摄像头，又没回答任务的要求。\n所以模型写 SQL 时，得先通过 `task_sources` 找到这些原文属于哪些数据集，再跟满足摄像头条件的数据集取交集。\n最后交给代码执行。同一个数据集里就算有十条任务都跟抽屉有关，也只算一份。代码按数据集 ID 去重，算出数量和这批数据集占全库的比例。\n\n让模型写 SQL，代码就得把执行的边界设清楚。\n这里用只读连接，每次只接受一条只读查询，并让 SQLite 在执行时检查权限。\n还要限制查询时间和取数规模。结果太多时要报告没完成，否则拿着只取到的一部分继续数，用户就会把那个数当成全量结果。\n代码把完整的查询结果留给页面。下一步给模型核查时，可以按剩余的上下文预算，只传一份摘要。"
      ],
      "teaching": [],
      "source": "index.html#pc07",
      "seconds": 30,
      "layout": "chapter-p3",
      "scriptTarget": [
        "P3-pc07-0-0"
      ],
      "refs": [],
      "chapterPage": 14
    },
    {
      "id": "P3-pc08",
      "segment": "SPEC 拆解",
      "title": "检索结果核查与纠错",
      "lead": "在画布上查看代码如何根据核查结果选择回到理解或查询。",
      "html": "<div class=\"dw dw-canvas\"><div class=\"p-box dw-embed-box\"><iframe title=\"检索结果核查与纠错\" src=\"../../slides/l7-3/materials/workflow-spec-canvas.html?step=9&amp;embed=1&amp;spec=0\" loading=\"lazy\"></iframe></div><div class=\"dw-embed-footer\"><span>Workflow 无限画布 · 第 9 / 15 镜</span><a class=\"dw-link\" href=\"../../slides/l7-3/materials/workflow-spec-canvas.html?step=9&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></div></div><div class=\"dw-read\"><p>在画布上查看代码如何根据核查结果选择回到理解或查询。</p><p><a href=\"../../slides/l7-3/materials/workflow-spec-canvas.html?step=9&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></p></div>",
      "steps": [
        "画布镜 9"
      ],
      "script": [
        "【定位｜连续画布 · 第 9 镜 · ④ 结果核查与共用纠错回线】\n\nSQL 跑完了，还得看它有没有答到原来的问题上。\n批次有没有跑完、编号对不对，这些代码能直接查。\n用户说的是“涉及抽屉”，假如中途把它理解成“只要关抽屉”，SQL 执行成功也发现不了。\n这里要让模型对照用户原话、查询和原文，指出是哪一步出了问题。\n\n如果理解错了，就带着意见回第一步。如果理解对了，只是查的时候漏掉了摄像头条件，就回第三步改查询。\n能不能回、还能回几次，由代码决定。两条路共用一次整体纠错机会。\n比如已经回第三步改过一次了，再来核查时发现理解也有问题，就不能再回第一步了。这时就得告诉用户，还有哪些地方没查清楚。"
      ],
      "teaching": [],
      "source": "index.html#pc08",
      "seconds": 30,
      "layout": "chapter-p3",
      "scriptTarget": [
        "P3-pc08-0-0"
      ],
      "refs": [],
      "chapterPage": 15
    },
    {
      "id": "P3-pc09",
      "segment": "SPEC 拆解",
      "title": "检索回答生成与事实核查",
      "lead": "在画布上查看代码生成结果表、模型解释以及代码核对来源与事实。",
      "html": "<div class=\"dw dw-canvas\"><div class=\"p-box dw-embed-box\"><iframe title=\"检索回答生成与事实核查\" src=\"../../slides/l7-3/materials/workflow-spec-canvas.html?step=10&amp;embed=1&amp;spec=0\" loading=\"lazy\"></iframe></div><div class=\"dw-embed-footer\"><span>Workflow 无限画布 · 第 10 / 15 镜</span><a class=\"dw-link\" href=\"../../slides/l7-3/materials/workflow-spec-canvas.html?step=10&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></div></div><div class=\"dw-read\"><p>在画布上查看代码生成结果表、模型解释以及代码核对来源与事实。</p><p><a href=\"../../slides/l7-3/materials/workflow-spec-canvas.html?step=10&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></p></div>",
      "steps": [
        "画布镜 10"
      ],
      "script": [
        "【定位｜连续画布 · 第 10 镜 · ⑤ 结果表、解释与来源核对】\n\n最后用户看到的是一张表和一段解释。\n表里有几份、占全库多少，可以直接用代码算出来的结果。\n模型拿这些结果去解释，为什么用了这个条件，某个数据集凭什么算进来。\n比如刚才那份数据，可以指出 `wrist_left` 和关抽屉那句原文。一个对应手腕摄像头，另一个对应任务要求。还有拿不准的地方，也得说明。\n\n模型写完解释，代码会检查它引用的来源编号能不能找到，单独列出的数字能不能跟查询结果对上。\n校验不过，就把问题交回去改一次。再对不上，页面先把可靠的查询结果和限制展示出来。\n这些检查能帮我们核对编号和数字。至于模型自己写的那段解释说得对不对，还得结合原文来看。"
      ],
      "teaching": [],
      "source": "index.html#pc09",
      "seconds": 30,
      "layout": "chapter-p3",
      "scriptTarget": [
        "P3-pc09-0-0"
      ],
      "refs": [],
      "chapterPage": 16
    },
    {
      "id": "P3-pc10",
      "segment": "SPEC 拆解",
      "title": "请求停止条件与运行日志",
      "lead": "在画布与停机边界标注截图上查看单次超时、429 / 预算耗尽停止与调用日志。",
      "html": "<div class=\"dw dw-canvas\"><div class=\"p-box dw-embed-box\"><iframe title=\"请求停止条件与运行日志\" src=\"../../slides/l7-3/materials/workflow-spec-canvas.html?step=11&amp;embed=1&amp;spec=0\" loading=\"lazy\"></iframe></div><div class=\"dw-embed-footer\"><span>Workflow 无限画布 · 第 11 / 15 镜</span><a class=\"dw-link\" href=\"../../slides/l7-3/materials/workflow-spec-canvas.html?step=11&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></div></div><div class=\"dw-read\"><p>在画布与停机边界标注截图上查看单次超时、429 / 预算耗尽停止与调用日志。</p><p><a href=\"../../slides/l7-3/materials/workflow-spec-canvas.html?step=11&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></p></div>",
      "steps": [
        "画布镜 11"
      ],
      "script": [
        "【定位｜连续画布 · 第 11 镜 · 请求停止条件与日志（预算耗尽的假设情景）】\n\n看完各个节点，再看整次请求怎么收尾。\n带思考的模型一次可能要跑几十秒，这份方案把单次调用的默认超时设成 180 秒。\n整次请求还要管总时间和调用次数。\n\n看右下方接口契约里的例子。这一批有三项要判断，刚判完两项，调用预算就用完了。还有一项没判，程序就得标明这次请求没完成，停止调用模型，保留已经确认的证据。这个时候，不能把手头这几份当成最终的总数。\n遇到模型接口返回 429，说明请求被限流了。这份方案也规定，直接停止这次请求里后续的模型调用。\n\n每一步的输入、输出和耗时都要留在日志里。如果开了缓存，也记下这次有没有直接复用之前的结果。\n将来拿到一条记录，先看它是不是新跑的，再看是理解偏了、证据不够，还是根本没跑完。"
      ],
      "teaching": [],
      "source": "index.html#pc10",
      "seconds": 30,
      "layout": "chapter-p3",
      "scriptTarget": [
        "P3-pc10-0-0"
      ],
      "refs": [],
      "chapterPage": 17
    },
    {
      "id": "P3-psummary",
      "segment": "方法小结",
      "title": "怎样审方案，怎样验第一版？",
      "lead": "先审边界、分工和失败出口，再分开验证代码与真实链路。最后回看排名题的回答。",
      "html": "<div class=\"wb-frame\"><div class=\"wb\"><svg class=\"wb-ink\" style=\"left:7px;top:6px\" width=\"90\" height=\"81\" viewBox=\"0 0 100 90\" aria-hidden=\"true\"><g class=\"wb-pencil\">\n      <path d=\"M17 6H65L82 24V85H17Z\" fill=\"#fffdfa\"/><path d=\"M65 7V24H82M29 24H50M29 38H68M29 50H59M29 62H50\"/>\n      <g transform=\"rotate(35 72 57)\"><path d=\"M65 27H78V74L71 86L65 74Z\" fill=\"#ffdf87\"/>\n      <path d=\"M65 36H78M65 73H78M71 83V86\"/></g></g></svg><div class=\"wb-at wb-hand\" style=\"left:124px;top:29px;width:444px;\">01  定方案，先审三件事</div><svg class=\"wb-ink\" style=\"left:633px;top:6px\" width=\"90\" height=\"81\" viewBox=\"0 0 100 90\" aria-hidden=\"true\"><g class=\"wb-pencil\">\n      <rect x=\"5\" y=\"12\" width=\"90\" height=\"60\" rx=\"7\" fill=\"#fffdfa\"/>\n      <path d=\"M5 26H94M16 19H17M25 19H26M34 19H35M50 73V81M29 82H71\"/>\n      <circle cx=\"46\" cy=\"45\" r=\"12\" fill=\"#cef0e8\"/><path d=\"M56 54L65 63\" stroke-width=\"5\"/></g></svg><div class=\"wb-at wb-hand\" style=\"left:748px;top:29px;width:412px;\">02  做第一版，分两层验</div><svg class=\"wb-ink\" style=\"left:0px;top:0px\" width=\"1168\" height=\"400\" viewBox=\"0 0 1168 400\" aria-hidden=\"true\"><g class=\"wb-pencil\"><path d=\"M589 18V279\" stroke=\"#c9c2b1\" stroke-width=\"2\"/><path d=\"M10 311H1155\" stroke=\"#b8af99\" stroke-width=\"1.6\" stroke-dasharray=\"7 7\"/></g></svg><svg class=\"wb-ink\" style=\"left:0px;top:0px\" width=\"1168\" height=\"400\" viewBox=\"0 0 1168 400\" aria-hidden=\"true\"><g class=\"wb-pencil\"><path d=\"M21 134l8 8 15-18\" stroke=\"#15803d\" stroke-width=\"4\"/></g></svg><div class=\"wb-at wb-bold\" style=\"left:65px;top:119px;width:149px;\">产品边界</div><div class=\"wb-at \" style=\"left:215px;top:119px;width:350px;\">能答什么？缺数据怎么办？</div><svg class=\"wb-ink\" style=\"left:0px;top:0px\" width=\"1168\" height=\"400\" viewBox=\"0 0 1168 400\" aria-hidden=\"true\"><g class=\"wb-pencil\"><path d=\"M21 195l8 8 15-18\" stroke=\"#15803d\" stroke-width=\"4\"/></g></svg><div class=\"wb-at wb-bold\" style=\"left:65px;top:180px;width:149px;\">分工与交接</div><div class=\"wb-at \" style=\"left:215px;top:180px;width:350px;\">下一步能用上这份输出吗？</div><svg class=\"wb-ink\" style=\"left:0px;top:0px\" width=\"1168\" height=\"400\" viewBox=\"0 0 1168 400\" aria-hidden=\"true\"><g class=\"wb-pencil\"><path d=\"M21 256l8 8 15-18\" stroke=\"#15803d\" stroke-width=\"4\"/></g></svg><div class=\"wb-at wb-bold\" style=\"left:65px;top:241px;width:149px;\">失败与日志</div><div class=\"wb-at \" style=\"left:215px;top:241px;width:350px;\">何时停止？留下什么记录？</div><div class=\"wb-at wb-bold\" style=\"left:655px;top:112px;width:496px;\">固定模型返回，检查代码规则</div><div class=\"wb-at wb-note\" style=\"left:655px;top:156px;width:505px;\">SQL 只读限制、两条回线共用一次纠错</div><div class=\"wb-at wb-bold\" style=\"left:655px;top:216px;width:496px;\">接上真实模型，跑三类典型题</div><div class=\"wb-at wb-note\" style=\"left:655px;top:260px;width:505px;\">下载量前三、叠毛巾、前五名与大小</div><div class=\"wb-at wb-small wb-bold\" style=\"left:14px;top:339px;width:300px;\">下载量前三 · 旧快照回放</div><div class=\"wb-at wb-hand\" style=\"left:305px;top:325px;width:856px;\">跳过了任务检索，为什么还在提醒<span class=\"wb-key\">召回遗漏</span>？</div></div></div><div class=\"wb-foot\"><a class=\"dw-link\" href=\"https://docs.langchain.com/oss/python/langgraph/thinking-in-graph-api\" target=\"_blank\" rel=\"noopener\">延伸阅读 · LangGraph 的图设计 ↗</a><a class=\"dw-link\" href=\"../../replays/l7-dryrun/p3-practice-20261104/replay/index.html#case=p3-20261104-rank&amp;event=2&amp;tab=output\" target=\"_blank\" rel=\"noopener\">核对跳过记录与回答 ↗</a></div>",
      "steps": [
        "审方案、验第一版、回看排名题"
      ],
      "script": [
        "【定位｜PPT 第 18 页：怎样审方案，怎样验第一版？】\n\n开头我们把做 Workflow 产品分成三步，这一节走完了前两步。\n回到自己的项目里，怎么判断 AI 起草的方案能不能交给它去做？我会先看三件事。\n\n第一，产品边界定清楚了吗？哪些问题能答，哪些要拒答，数据不全怎么办？\n比如用户问 LeRobot 怎么安装，理解完就可以告诉他超出了检索范围。同时问排名和文件大小，就先给查得到的名单，再说明缺少大小字段。\n\n第二，分工和交接讲清楚了吗？代码和模型各做什么，每一步给模型的上下文够不够，下一步能不能直接用它的输出？\n比如语义判断交给模型，去重和统计交给代码。任务表有上百万行，代码先缩小范围，再召回相关原文交给模型判断。下游代码要按 JSON 字段分流，字段名和取值范围就得提前约定好。\n\n第三，出了问题怎么处理？模型写的 SQL 要限制为只读，执行要有时限和取数上限。纠错和重试要提前设好次数上限。遇到超时或限流，要明确在哪一步停止、怎么告诉用户还有哪些没查完。\n每一步还得保留输入、输出和耗时日志，出了问题才能定位。\n\n这三项审清楚，就可以按方案做第一版了。第一版做出来，分两层验。\n先固定模型的返回，用本地单元测试检查代码负责的规则，比如 SQL 只读校验和纠错次数上限。\n再接真实模型，选几道覆盖不同分支和边界的典型题，看看从提问到回答，整条流程能不能按设计走通。\n那几道题跑通了，回答就都没问题了吗？我们再看一眼刚才那道下载量前三的题。\n\n【定位｜产品页 · 下载量前三回放（对照跳过记录与回答末尾的召回说明）｜materials/practice-replay.html#case=p3-20261104-rank&event=2&tab=output】\n\n结果名单是对的。可你看回答结尾，怎么还有一句“任务检索过程可能存在语义召回遗漏”？\n对照这次的运行记录，查下载量只要排个序，明明跳过了任务检索。这句提醒放在叠毛巾那道题里有道理，放在这里就多余了。\n单靠审文档和跑几道典型题，还是会漏掉一些实际运行中的问题。类似的问题还有多少，又是从哪一步带进来的？\n下一节我们进入第三步“评测与迭代”，用批量评测跑一组题，顺着评测报告和运行记录，把问题逐个找出来，改完再测。"
      ],
      "teaching": [],
      "source": "index.html#psummary",
      "seconds": 30,
      "layout": "chapter-p3",
      "scriptTarget": [
        "P3-psummary-0-0"
      ],
      "refs": [],
      "chapterPage": 18
    }
  ],
  "segments": [],
  "topics": [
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
