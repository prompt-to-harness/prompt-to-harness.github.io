window.lesson = {
  "title": "从产品运行理解 Harness",
  "chapter": "第 7 章 · Harness",
  "section": "7.4",
  "scenes": [
    {
      "id": "P5-pharness",
      "title": "Workflow 的运行控制与纠错",
      "segment": "运行机制",
      "lead": "",
      "html": "<div class=\"dw dw-canvas\" data-shots=\"overview-harness,context-supply,bounded-exec,dual-check,stop-guard,local-retry,eval-loop\" data-shot-nums=\"1,2,3,4,5,6,7\" data-total-shots=\"8\"><div class=\"p-box dw-embed-box\"><iframe src=\"../../slides/l7-5/materials/harness-canvas.html?shot=overview-harness&amp;embed=1\" title=\"7.4 Harness 无限画布\" loading=\"lazy\"></iframe></div><div class=\"dw-embed-footer\"><span class=\"dw-shot-status\">Harness 无限画布 · 第 1 / 8 镜</span><a class=\"dw-link\" href=\"../../slides/l7-5/materials/harness-canvas.html?shot=overview-harness\" target=\"_blank\" rel=\"noopener\">进入连续画布 ↗</a></div></div><div class=\"dw-read\"><p>检索词决定模型能看到哪些证据。扩词时，程序保留原词 towel，再加入模型补充的说法，避免漏掉原本能查到的任务。</p><p>「Fold a towel」是叠毛巾，「Pick up a folded towel」是拿起叠好的毛巾。两条都能命中 towel，只有第一条符合要求。模型要读原文判断动作，程序则负责限制只读访问、检查表和列、核对数据集编号并查重。</p><p>SQL 报错时，程序把错误交给模型重写一次。核查发现条件用错时，模型指出原因并提出修正，程序按问题类型决定回到哪一步。理解或召回有误就回到第一步，只有查询有误就回到第三步。两条路合计最多走一次，与 SQL 报错重写分开计数。调用次数用完时，回答要说明哪些内容还没查完。</p></div>",
      "steps": [
        "上节课改了流程里的哪一步",
        "搜索词决定模型能看到哪些原文",
        "工具说明和程序各管什么",
        "核对编号和判断动作",
        "调用次数用完，怎么回答用户",
        "SQL 报错，只重写这一条",
        "核查发现问题，回到哪一步"
      ],
      "script": [
        "【定位｜连续画布 · 第 1 镜 · 上节课改了流程里的哪一步｜materials/harness-canvas.html?shot=overview-harness】\n\n上节课跑 D14，要找带手腕摄像头、任务里又提到抽屉的数据集。有条任务把“关抽屉”写成了 CloseDrawer，两个词连在一起，搜 drawer 就漏掉了。后来我们把这两个词拆开，漏掉的那几份数据就找回来了。\n对着这张图看，我们改的是第二步，给模型准备任务原文的那段代码。模型本身没变。\n在 Workflow 里，哪一步调模型，哪一步查库，查到的结果再交给谁，这些安排通常叫作流程编排。还记得 Codex 里的 Harness 吗？每次调用模型前，它都要先把这次用得上的资料准备好。",
        "【定位｜连续画布 · 第 2 镜 · 搜索词决定模型能看到哪些原文｜materials/harness-canvas.html?shot=context-supply】\n\n检索助手也得做这件事。我们在第二步怎么搜，直接决定了模型能看到哪些任务原文。\n上节课我们找叠毛巾的数据，搜 towel，一下出来上万条。后来试着让模型自己换词，它把 towel 换成了 fold the towel 这样的短语。\n假如有条任务写的是 fold a towel，中间就差了一个词。按完整短语去搜，这条就漏了，后面的模型根本看不到它。\nAnthropic 团队也遇到过类似的问题。用户没说要查哪一年的事，Claude 用网页搜索的时候，有时会自己加上一个 2025。这样搜出来的结果，就偏向了这一年。\n所以发现少了几条结果，我会先翻一下日志，看当时到底拿什么词去搜的。",
        "【定位｜连续画布 · 第 3 镜 · 工具说明和程序各管什么｜materials/harness-canvas.html?shot=bounded-exec】\n\n要是用户问的就是 2025 年的事，那搜索词里当然得有这个年份。Anthropic 改了搜索工具的说明，让模型根据用户的问题判断什么时候该加。\n我们这里，扩词有个要求，原来的词得留着。这件事可以直接写进程序。模型只管提新词，程序筛一遍，把合适的加进去。这样原来的 towel 就不会丢。\n看第三步，写 SQL 的是模型，拿着 SQL 去查库的是程序。我们给这个助手开了只读权限，它能查哪些表、哪些列，也由程序来检查。",
        "【定位｜连续画布 · 第 4 镜 · 核对编号和判断动作｜materials/harness-canvas.html?shot=dual-check】\n\n看右边这两句，搜 towel 都能搜到。\n第一句，Fold a towel，把毛巾叠起来。第二句也有个 folded，可毛巾已经叠好了。机器人要做的动作是前面的 Pick up，拿起来。\n假如第二条也混进了名单，程序能查出来吗？它能查出数据集编号不存在，或者同一个编号列了两次。可这条数据的编号完全可能是对的。\n所以第二步要让模型读原文，看机器人做的到底是不是叠毛巾这个动作。到了第四步，再把用户的原话跟查询和证据对一遍，看看有没有漏掉条件。",
        "【定位｜连续画布 · 第 5 镜 · 调用次数用完，怎么回答用户｜materials/harness-canvas.html?shot=stop-guard】\n\n读原文、核查结果，都要调模型。假如还有一批原文没看完，调用次数就用完了，程序得停在这儿。\n这时候，哪怕已经找到了几份数据，也得告诉用户还有哪些没查完。否则用户拿到这份名单，会以为符合条件的就这么多。",
        "【定位｜连续画布 · 第 6 镜 · SQL 报错，只重写这一条｜materials/harness-canvas.html?shot=local-retry】\n\n还有预算的时候，发现错误可以让模型改。图上画了两种情况。先看第三步下面这条橙色的线。\n之前跑 D17，问哪种机器人的数据集最多。有一次，SQL 里引用了一列，前面的查询没把这一列带出来，数据库就报错了。\n程序把这条 SQL 连同报错一起交回给模型。只改出错的这一条，最多改一次。前面理解问题、准备证据的步骤都不用重跑。",
        "【定位｜连续画布 · 第 7 镜 · 核查发现问题，回到哪一步｜materials/harness-canvas.html?shot=eval-loop】\n\n再看上面两条紫线。到了第四步，SQL 已经跑完了，模型对照用户的问题，发现结果不太对。\n比如用户只要每秒 30 帧的数据，名单里却混进了别的帧率。要是第一步就漏掉了 30 帧这个条件，得沿着长线回到第一步。要是第一步记对了，只是 SQL 里少写了这个条件，就走短线，回到第三步。\n模型得指出哪儿出了问题，给出改法。程序根据问题类型选路。这两条紫线加起来最多走一次，跟刚才那次 SQL 报错重写分开算。"
      ],
      "refs": [
        {
          "kind": "live",
          "group": "",
          "text": "Anthropic · 搜索词里多出的年份",
          "url": "https://www.anthropic.com/research/writing-tools-for-agents#:~:text=When%20we%20launched"
        }
      ],
      "teaching": [],
      "source": "index.html#pharness",
      "seconds": 210,
      "layout": "chapter-p5",
      "scriptTarget": [
        "P5-pharness"
      ],
      "chapterPage": 29
    },
    {
      "id": "P5-paxis",
      "title": "Agent 的决定权与运行约束",
      "segment": "决定权",
      "lead": "",
      "html": "<div class=\"dw dw-canvas\" data-shots=\"autonomy-axis\" data-shot-nums=\"8\" data-total-shots=\"8\"><div class=\"p-box dw-embed-box\"><iframe src=\"../../slides/l7-5/materials/harness-canvas.html?shot=autonomy-axis&amp;embed=1\" title=\"7.4 Harness 无限画布\" loading=\"lazy\"></iframe></div><div class=\"dw-embed-footer\"><span class=\"dw-shot-status\">Harness 无限画布 · 第 8 / 8 镜</span><a class=\"dw-link\" href=\"../../slides/l7-5/materials/harness-canvas.html?shot=autonomy-axis\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></div></div><div class=\"dw-read\"><p>下一步需要根据新证据临时调整吗？查询意外返回零行时，可以让模型检查表的关联方式或筛选条件，再决定怎么查。退款流程中，模型读来信判断是否符合规则，后续操作可以由程序按固定分支执行。</p><p>为第 8 课写一份检索助手设计草案。选一个交给 Agent 的决定，说明 Harness 如何限制权限、核对编号和控制预算。预判哪些题能减少漏查，哪些可能反复查询、耗时更长。下一课用相同的题目、数据和预算与 Workflow 对照。</p></div>",
      "steps": [
        "下一步由谁决定 · 数据查询和退款流程"
      ],
      "script": [
        "【定位｜连续画布 · 第 8 镜 · 下一步由谁决定 · 数据查询和退款流程｜materials/harness-canvas.html?shot=autonomy-axis】\n\n还记得前面看过的那份叠毛巾的数据吗？它明明就是每秒 30 帧。假如现在按这两个条件去查，SQL 跑通了，一行也没查到，我肯定会回去看看，是不是哪张表连错了，或者多加了一个条件。\n要不要换个查法，能让模型自己决定吗？\nOpenAI 团队做内部数据助手时，起初给了模型一大堆工具，好几个都能做差不多的事，模型反而难选。把分析步骤写得太细，换道题又容易查错方向。后来他们精简了工具，让模型根据分析目标自己选查法。能查哪些数据，仍然看当前用户的权限。\nGoogle 举过一个退款的例子。查完订单，下一步调哪个工具，可以让模型选。也可以让模型只做一个判断，读完用户来信，对照规则看能不能退。拿到判断结果，程序就知道该发起退款，还是直接关单。\n回到左边这条轴。现在的检索助手，主流程是程序定好的。下一课做成 Agent，就可以让模型看完结果，自己决定还要不要再查。\n假设模型想再查一次。谁来检查权限、执行 SQL，把结果交回来？还是外面的程序，也就是 Harness。我们写好的只读查询、编号检查、调用次数限制，都能接着用。\n课后试着给这个助手写一份设计草案。挑一个你想交给模型的决定，写清楚哪些检查要保留，最担心出什么错，打算怎么测。\n比如我担心它查到零行就反复试。我会挑两类题，一类以前容易漏查，一类库里确实没有。前一类看能多找回几份，后一类看要多花多少时间。先把预期写下来，下节课用同一批题、同一份数据、相同的调用预算，跟现在的 Workflow 做个对照。"
      ],
      "refs": [
        {
          "kind": "live",
          "group": "",
          "text": "OpenAI · 内部数据助手的工具和查法",
          "url": "https://openai.com/index/inside-our-in-house-data-agent/#:~:text=Early%20on%2C%20we%20exposed"
        },
        {
          "kind": "live",
          "group": "",
          "text": "Google · 两种退款流程",
          "url": "https://developers.googleblog.com/why-we-built-adk-20/#:~:text=Spectrum%20of%20Control"
        },
        {
          "kind": "live",
          "group": "Workflows 与 Agents 的架构区分",
          "text": "Anthropic · Building Effective Agents",
          "url": "https://www.anthropic.com/engineering/building-effective-agents"
        },
        {
          "kind": "live",
          "group": "Agent = Model + Harness 原文与架构图",
          "text": "LangChain · The Anatomy of an Agent Harness",
          "url": "https://www.langchain.com/blog/the-anatomy-of-an-agent-harness"
        }
      ],
      "teaching": [],
      "source": "index.html#paxis",
      "seconds": 30,
      "layout": "chapter-p5",
      "scriptTarget": [
        "P5-paxis"
      ],
      "chapterPage": 30
    }
  ],
  "segments": [],
  "topics": [
    {
      "label": "运行机制",
      "seconds": 210
    },
    {
      "label": "决定权",
      "seconds": 30
    }
  ]
};
