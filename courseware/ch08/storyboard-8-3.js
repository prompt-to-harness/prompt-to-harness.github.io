// 由 tools/ch08-edit.py 从 courseware/ch08/section-8.3.json 自动生成，不要手改。
window.ch08Storyboard = window.ch08Storyboard || {};
window.ch08Storyboard["8.3"] = [
  {
    "id": "8.3-1",
    "segment": "第一段 · 最小工具的局限",
    "theme": "最小工具查不到摄像头数量",
    "screenType": "ppt",
    "sources": [
      {
        "id": "8.3-ppt-1",
        "label": "p11",
        "pptId": "p11"
      }
    ],
    "points": "增加轮数只能多试几次。要拿到缺失字段，先检查工具能接触哪些数据，以及返回了多少结果。",
    "supplement": "点开最小工具，核对能查和能返回的字段。",
    "status": "3 步",
    "pptId": "p11"
  },
  {
    "id": "8.3-2",
    "segment": "第一段 · 最小工具的局限",
    "theme": "四轮改成四十轮，能查到摄像头数量吗？",
    "screenType": "terminal",
    "sources": [
      {
        "id": "8.3-terminal-1",
        "label": "辅助导读 · 只看 search_datasets",
        "url": "materials/m-series/walkthrough/index.html#minimal"
      }
    ],
    "points": "对照 WHERE、SELECT、LIMIT，找出工具允许观察的范围。",
    "supplement": "对照 D15 原问看 8.2 的工具定义，不调用模型。",
    "status": "IDE 主讲 · 导读辅助",
    "promptKey": "D15",
    "action": "VS Code · materials/minimal-agent/agent.py → search_datasets。依次看过滤条件、返回字段和五行上限，再回到交付要求。",
    "paragraphs": [
      "切回上节课在 VS Code 里看过的 search_datasets。先看 WHERE 这一行，模型传进来的关键词，只能在数据集的 ID 里去匹配。",
      "再看 SELECT。返回的就这五列：ID、机器人类型、帧率、episode 数和许可证。就算模型运气好，正好搜到了摄像头最多的那一份，工具也不会把摄像头数量给它。",
      "最后看末尾的 LIMIT 5。结果按 ID 排，最多只给五条，后面还有多少也没提。就算把循环从 4 轮改成 40 轮，模型只是多了猜名字的机会。它既看不到摄像头数量，也没法让这个工具算出全库的最大值。",
      "上节课我们站在旁边，看懂了模型是怎么选下一步的。这节课换个位置，站到写程序的人这边来看。模型能选哪些动作，其实都是开发者提前设计好的。",
      "咱们先把代码合上。假设现在有人直接报给你一个数字，你凭什么相信，它就是整个库里最大的？"
    ]
  },
  {
    "id": "8.3-3",
    "segment": "第二段 · 从答案倒推设计",
    "theme": "从交付目标倒推查法与边界",
    "screenType": "ppt",
    "sources": [
      {
        "id": "8.3-ppt-2",
        "label": "p11a",
        "pptId": "p11a"
      }
    ],
    "points": "先约定最大值、统计范围和口径证据；具体查法留给模型选择，只读权限与预算由程序逐次检查。",
    "supplement": "从顶部验收条件过渡到两条可选查法，再落到程序边界。",
    "status": "3 步",
    "pptId": "p11a"
  },
  {
    "id": "8.3-5",
    "segment": "第二段 · 从答案倒推设计",
    "theme": "第一版 Agent Harness 总装图",
    "screenType": "ppt",
    "sources": [
      {
        "id": "8.3-ppt-3",
        "label": "p11c",
        "pptId": "p11c"
      }
    ],
    "points": "从简单方案起步。工具能取证，上下文能传回依据，程序能守住边界，过程可以回查。",
    "supplement": "指出两条出口和底部 Trace 线，转入第三段按四关读 M1 代码。",
    "status": "5 步",
    "pptId": "p11c"
  },
  {
    "id": "8.3-7",
    "segment": "第三段 · 沿四关审查代码",
    "theme": "关口一 · 同样一个工具，模型多了哪些选择？",
    "screenType": "terminal",
    "sources": [
      {
        "id": "8.3-terminal-2",
        "label": "辅助导读 · query 定义与分工对照",
        "url": "materials/m-series/walkthrough/index.html#tool"
      }
    ],
    "points": "对比 8.2 关键词工具、M1 的 query(sql) 与备选专用工具 read_cameras 的分工取舍。",
    "supplement": "M1 使用同目录的 tools_m1.py，不打开 M3 的 tools.py。",
    "status": "IDE 主讲 · 导读辅助",
    "promptKey": "D15",
    "action": "VS Code · courseware/ch08/product/agent.py → build_request → 同目录 tools_m1.py 的 TOOL。读名称、说明和参数。",
    "paragraphs": [
      "先看第一关，工具设计。在 VS Code 里打开 product 目录下的 agent.py，从 build_request 跳进同目录的 tools_m1.py。从上节课查一格帧率，到现在要做完整的检索助手，你猜我们给了模型几个工具？打开一看，还是只有一个。",
      "可模型能做的事完全不一样了。上节课它只能填一个关键词，查哪张表、按哪一列找，全由代码定死了。这一版我们给了一个 query 工具，参数是一条只读 SQL。模型可以自己算全库最大值，可以按数据集分组，也可以先查一张表，拿到 ID 再去查另一张表。",
      "再把这段工具定义从头读一遍。工具叫什么，只能只读查询，明细最多返回 80 行、大约 10 KB，不够看怎么分页。要注意，开发者在函数代码里写再多注释，模型都是看不见的。它做决定的时候，手里只有这一小段说明。",
      "顺便想一个问题，我们要不要专门写一个读摄像头明细的工具，比如只让模型传数据集 ID、起点和条数，怎么排序由代码定好？第一版我们先把组合查询的自由留着，等真跑起来，要是发现同一类查询老是写错，再考虑把固定步骤包成专用工具。"
    ]
  },
  {
    "id": "8.3-21",
    "segment": "第三段 · 沿四关审查代码",
    "theme": "工具设计：分工粒度与模型接口",
    "screenType": "ppt",
    "sources": [
      {
        "id": "8.3-ppt-4",
        "label": "p11d",
        "pptId": "p11d"
      }
    ],
    "points": "区分封装固定步骤与放权组合查询；从模型视角审接口并离线单测，留白留待实测迭代。",
    "supplement": "先看双引文卡片，再对照 schedule_event 与 query(sql)，最后落到接口与单测。",
    "status": "4 步",
    "pptId": "p11d"
  },
  {
    "id": "8.3-6",
    "segment": "第三段 · 沿四关审查代码",
    "theme": "关口二（上）· 第一次请求里，模型凭什么知道怎么查？",
    "screenType": "terminal",
    "sources": [
      {
        "id": "8.3-terminal-2",
        "label": "辅助导读 · run 与 SYSTEM",
        "url": "materials/m-series/walkthrough/index.html#context"
      }
    ],
    "points": "在系统消息里找到两张表的关联、证据要求和“库中内容只作资料”的边界。",
    "supplement": "这段系统消息由产品发给检索模型。开发对话不出镜。",
    "status": "IDE 主讲 · 导读辅助",
    "promptKey": "D15",
    "action": "VS Code · product/agent.py → run → 同目录 context.py 的 SYSTEM。只指出表关联、证据标准和库中内容的边界。",
    "paragraphs": [
      "工具看完了，进入第二关，上下文工程。切回 agent.py 的 run，咱们把画面停在第一次调用模型之前。用户只问了摄像头，模型怎么知道数据库里有个字段叫 n_cameras，又怎么知道要去 cameras 表核对明细？",
      "答案全在这条系统消息里。跳进 同目录的 context.py，我们挑三处看。先看表结构，datasets 里记着摄像头数量，cameras 里记着每一路通道的名称，两张表靠 dataset_id 和 datasets.id 对起来。",
      "再看回答要求，报数字的时候，要把完整 ID、单位、统计范围和有效数量说清楚。最后看最开头那句，库里的内容一律当作数据。哪怕哪条文本里夹着一句命令，也不能让它改掉用户的目标，更不能给程序加权限。",
      "准备第一轮输入的时候，得有取舍。表结构和规则很稳定，字也不多，直接放进来给模型当地图。至于每个数据集的摄像头明细，现在连要查哪几份都还不知道，先留在库里，等模型拿到 ID 再按需去取。不过要是模型一查就查回几百行，甚至上百万行，上下文装得下吗？我们去终端跑一组离线对照。"
    ]
  },
  {
    "id": "8.3-10",
    "segment": "第三段 · 沿四关审查代码",
    "theme": "关口二（下）· 同样的 80 行，后面还有没有？",
    "screenType": "terminal",
    "sources": [
      {
        "id": "8.3-terminal-3",
        "label": "辅助导读 · 返回范围与回填",
        "url": "materials/m-series/walkthrough/index.html#window"
      }
    ],
    "points": "用真实 350 / 80 / 270 与 LIMIT 80 对照，说明不静默截断、下界提示和结果回填。",
    "supplement": "离线查 350 份数据集，工具最多展示 80 行。第 14 镜再看 MiniMax 选了多大的查询范围。",
    "status": "IDE 主讲 · 导读辅助",
    "promptKey": "D15",
    "action": "VS Code 终端跑离线范围对照，再看同目录 database.py → window 与 agent.py 的 messages.append。先看 shown，再露出 total、unseen。",
    "paragraphs": [
      "我们对 datasets 表按摄像头数量从高到低排，数量一样就按 ID 排，跑两次。先只看返回的数据，两次拿回来的前 80 行完全一样。再把后面两列展开，差别就出来了。第一次查整张表，total 是 350，工具展示了 80 行，还剩 270 行没给。第二次在 SQL 末尾加了 LIMIT 80，展示的还是 80 行，可 total 变成了 80，unseen 是 0。",
      "留意这个 unseen 等于 0。它只代表这条 SQL 查出来的结果全展示了，不代表整个库都看完了。所以结果被截断的时候，程序不能什么都不说，一定要把展示了多少、后面还有多少写清楚。",
      "打开 database.py 里的 window 看看代码。明细最多带回 80 行，大小控制在 10 KB 左右。要是查到像 110 万行 tasks 表那种大结果，数超过 5000 行，程序就不再硬往下数了，改成告诉模型至少还有多少行，也就是 at_least，防止大表把程序拖慢甚至崩掉。至于算总数、算最大值这种聚合，依然由 SQLite 在全表上精确算完。",
      "最后看回 agent.py 的 messages.append。工具返回的 ID 和范围，就从这里接进消息历史，下一轮模型才能接着往下查。"
    ]
  },
  {
    "id": "8.3-22",
    "segment": "第三段 · 沿四关审查代码",
    "theme": "上下文工程：按需查询与返回范围",
    "screenType": "ppt",
    "sources": [
      {
        "id": "8.3-ppt-5",
        "label": "p11e",
        "pptId": "p11e"
      }
    ],
    "points": "首轮给地图、明细按需取；用真实 350/80/270 分清 SQL 范围与工具返回范围；最后轻拓四分类。",
    "supplement": "第 2 步直接复用刚跑过的 350 / 80 / 270，末步用 LangChain 彩图轻拓。",
    "status": "4 步",
    "pptId": "p11e"
  },
  {
    "id": "8.3-9",
    "segment": "第三段 · 沿四关审查代码",
    "theme": "关口三（上）· 程序在哪里拦住越界的 SQL？",
    "screenType": "terminal",
    "sources": [
      {
        "id": "8.3-terminal-3",
        "label": "辅助导读 · 执行边界与离线核对",
        "url": "materials/m-series/walkthrough/index.html#guard"
      }
    ],
    "points": "在执行层确认只读拦截；用四条离线输入区分参数错、列错和越权，点出 M1 留给 8.4 的旋钮。",
    "supplement": "只展示本地离线核对结果。M1 遇到 PRAGMA 越权会直接停止任务。",
    "status": "IDE 主讲 · 导读辅助",
    "promptKey": "D15",
    "action": "VS Code · product/tools_m1.py → run_tool、permit → 同目录 database.py 的 open_db。依次看只读连接和四条离线输出。",
    "paragraphs": [
      "下面看第三关，运行控制。前面我们在工具说明里写着“只读”，可万一模型没听话呢？真能拦住它的代码在哪一行？审查 Codex 写出来的程序，一定要追到这里。",
      "打开 tools_m1.py 的 permit 和同目录 database.py 的 open_db。数据库本身是用只读模式打开的，还挂上了 SQLite 的 authorizer，把能读的表锁死在三张业务表，能用的函数也走了白名单，单条查询超过 5 秒还会直接打断。模型可以随便提 SQL，真正能不能执行，权力握在程序手里。",
      "我们离线传给工具四条输入，一次看明白。第一条正常查总数，返回 350。第二条传个空对象，漏掉了 sql，工具直接提示参数怎么填。再看后面两条，都是 SQL 报错，但程序的处理完全不同。",
      "第三条，故意在 datasets 表里查 camera 这一列，数据库报 no such column: camera。程序把这条报错当成工具结果送回给模型，任务照常继续。这里顺带说一句，M1 目前只是把数据库原话传了回去，还没顺手附上合法的列名列表，后面 8.4 我们再看要不要补上。",
      "第四条，用 PRAGMA 去查一下表结构。这回撞上了白名单，程序直接抛出 Stop，把整次任务停掉了。其实“拦住这一步”和“停掉整个任务”是两个决定。第一版为了稳妥，选了越界就直接停。这样收得太紧会不会误伤正常查证？咱们记在心里，8.4 跑整批评测的时候马上能看到。"
    ]
  },
  {
    "id": "8.3-11",
    "segment": "第三段 · 沿四关审查代码",
    "theme": "关口三（下）· 程序知道该停，模型收到提示了吗？",
    "screenType": "terminal",
    "sources": [
      {
        "id": "8.3-terminal-2",
        "label": "辅助导读 · 末轮检查与模拟测试",
        "url": "materials/m-series/walkthrough/index.html#budget"
      }
    ],
    "points": "区分请求次数、单轮条数与超时上限；看清 M1 第 6 轮仍给工具的留白。",
    "supplement": "固定回复只用来走通上限分支，不能预言真模型的选择。",
    "status": "IDE 主讲 · 导读辅助",
    "promptKey": "D15",
    "action": "VS Code · product/agent.py → run 的 MAX_TURNS 分支，对照同目录 test_trace.py 模拟测试的 6 次请求、5 次执行和未交付结果。",
    "paragraphs": [
      "管完权限，还要管预算。看 agent.py 里的 MAX_TURNS，设成了 6。这里数的是请求模型的次数，前五轮里，模型一轮最多可以提 8 条 SQL。另外，单次模型请求超时是 180 秒，单条 SQL 超时是 5 秒。",
      "再看两条退出路径。第一条，模型没有再提工具调用，直接给了通过检查的公开回答，程序发出 done，正常结束。不过要注意，哪怕模型一次库都没查，只要输出格式没问题，也能走到这里，所以收到回答之后还得核对依据。",
      "第二条有意思了。假如走到第 6 轮，模型还想再查一条 SQL，程序在执行之前就直接停了。可往上看 build_request，M1 在第 6 轮依然把查询工具挂给了模型。也就是说，程序心里清楚已经不能再查了，却没告诉模型该收尾交卷。",
      "我们用固定回复跑一遍离线模拟，结果是 6 次模型请求、5 次工具执行，最后没有交付。这说明上限代码确实起作用了。至于真实模型跑起来会不会老撞到这个上限，同样留个记号，8.4 整批一测就清楚。"
    ]
  },
  {
    "id": "8.3-23",
    "segment": "第三段 · 沿四关审查代码",
    "theme": "运行控制：执行层边界与停止条件",
    "screenType": "ppt",
    "sources": [
      {
        "id": "8.3-ppt-6",
        "label": "p12",
        "pptId": "p12"
      }
    ],
    "points": "权限和预算落在执行层；分清放行、反馈修正、拒绝或停止三条路；轻拓写操作沙箱与人工确认。",
    "supplement": "把权限检查、M1 留白与写操作拓展收在一页 3 步内。",
    "status": "3 步",
    "pptId": "p12"
  },
  {
    "id": "8.3-12",
    "segment": "第三段 · 沿四关审查代码",
    "theme": "关口四 · 回答里的数字，从哪里查起？",
    "screenType": "terminal",
    "sources": [
      {
        "id": "8.3-terminal-2",
        "label": "辅助导读 · 事件、回填与 Inspect",
        "url": "materials/m-series/walkthrough/index.html#trace"
      }
    ],
    "points": "同一条工具结果分流到 emit 与 messages.append，用 tool_call_id 核对实际送达，异常中断同样落盘。",
    "supplement": "对照 emit、messages.append 和 Trace.record，点出截断或未执行调用的记录。",
    "status": "IDE 主讲 · 导读辅助",
    "promptKey": "D15",
    "action": "VS Code · product/agent.py → emit、messages.append → 同目录 trace.py 的 Trace.record。",
    "paragraphs": [
      "最后一关，可观测性。前面三关读的都是代码，只知道程序允许做什么。真跑起来以后，用户要是追问“你这个数把哪些摄像头算进去了”，我们从哪儿查起？",
      "看 agent.py 这两行，同一份查询结果分成了两条线。上面的 emit 发出事件，给网页展示和记录器保存。下面的 messages.append 把它放进消息历史，准备发给下一轮模型。想确认模型是不是真的看到了，不能光看工具日志，得打开下一轮实际发出的请求，拿着 tool_call_id 把两头对上。",
      "再看 同目录的 trace.py，这就是从第一版就建好的 Trace。顺利跑完当然要记，更关键的是半路出状况也要留底。比如模型答到一半被截断了，或者提了工具调用却因为超限没跑成，程序都会把当时的请求、花掉的用量、还有没拿到结果的调用编号记下来。同时把密钥和私有推理滤掉，不让不该看的内容漏出来。"
    ]
  },
  {
    "id": "8.3-24",
    "segment": "第三段 · 沿四关审查代码",
    "theme": "可观测性：从执行结果追到下轮输入",
    "screenType": "ppt",
    "sources": [
      {
        "id": "8.3-ppt-7",
        "label": "p12a",
        "pptId": "p12a"
      }
    ],
    "points": "区分开发者日志与模型实际输入，用 tool_call_id 串起全链路与异常停点，转入真机运行。",
    "supplement": "沿记录线读到“用户所见”，切到 M1 产品页现场提交 D15。",
    "status": "3 步",
    "pptId": "p12a"
  },
  {
    "id": "8.3-13",
    "segment": "第四段 · 现场运行与逐轮回放",
    "theme": "Kimi 现场检索，用户能看到什么？",
    "screenType": "web",
    "sources": [
      {
        "id": "8.3-html-2",
        "label": "Kimi high · 打开 M1 产品页"
      }
    ],
    "points": "在 M1 页面提交 D15 原问。对照右侧运行日志和左侧最终回答，看查了什么、用户能确认什么。",
    "supplement": "现场结果不确定：若 Kimi 已查 cameras 并说明触觉通道，直接顺接“接下来打开另一份把两张表拆在两轮查的完整轨迹，追看明细是怎么送进模型的”；若只查 datasets 或中断，如实点出后转第 27 镜。",
    "status": "Kimi high · 现场提交一次",
    "promptKey": "D15",
    "action": "确认页头模型和 350 份快照。粘贴原问，点一次「查询」。等待时看右侧调用次数和 SQL，结束后读左侧结果。保留页面，切到第 27 镜。",
    "paragraphs": [
      "这个页面和 8.1 里见到的一样，现在背后跑的是刚才刚看过的第一版 M1，接的是 Kimi，推理档位选了 high。我们就把原问直接发出去：摄像头最多的数据集有几个摄像头？",
      "点查询。等结果的时候看右边运行日志，这里把模型调用和工具查询分开计数。一次请求里模型可以提好几条 SQL，拿到结果还能决定要不要接着查。",
      "等 SQL 出来，留意它查了哪些表和列。datasets 里的 n_cameras 能看到数量，要是想知道这些数具体算了什么，还得看它有没有去翻 cameras 表的通道名。",
      "好，结果出来了，我们读一下左边的最终回答。数字是多少，单位怎么写的，给了什么依据？不过光看网页，我们还看不到每一步模型到底收到了哪些原始数据。下面切进 Inspect View，拆开一份完整记录细看。"
    ]
  },
  {
    "id": "8.3-27",
    "segment": "第四段 · 现场运行与逐轮回放",
    "theme": "MiniMax 第三次实测，模型从哪里开始查？",
    "screenType": "web",
    "sources": [
      {
        "id": "8.3-html-6",
        "label": "Inspect View · MiniMax 第 1 轮"
      },
      {
        "id": "8.3-html-3",
        "label": "公开选段 · 第一轮输入与两次调用",
        "url": "materials/m-series/replay/index.html#start"
      }
    ],
    "points": "切换到另一份运行记录。先核对 M1 的原问、系统消息和工具，再看 MiniMax 首轮提出的两条 SQL。",
    "supplement": "同一份 M1、同一道 D15、同一份快照。后续停点均取自 MiniMax-M4 high 第三次实测。没有原档时使用公开选段。",
    "status": "MiniMax-M4 high · Inspect View 回放",
    "promptKey": "D15",
    "action": "切到预先打开的 MiniMax 第三次实测，核对 D15 和模型名。按 f 聚焦第 1 轮，API → REQUEST 看 tools 和 messages，切 Summary 看两条 SQL。",
    "paragraphs": [
      "刚才网页上现场跑的是 Kimi。现在切到 Inspect View，换一份备课时保存下来的记录。代码、题目和数据快照全都没变，模型是 MiniMax-M4 high，这是五次复跑里的第三次。",
      "为什么挑这一条？因为它把查数量和查明细拆在了两轮，正好能清楚看到第二轮用的两个 ID 是从哪儿来的。按 f，先只看第一轮。",
      "打开 API 看一下请求。工具只有 query，系统消息里交代了表结构，用户只问了 D15 这句话，我们并没有指定它先查哪张表。",
      "切回 Summary，看下面的两条 SQL。第一轮里模型同时提了两次调用，第一条算全库最大值，第二条按摄像头数量降序看排在前面的数据集。"
    ]
  },
  {
    "id": "8.3-14",
    "segment": "第四段 · 现场运行与逐轮回放",
    "theme": "只列出前 20 份，怎么知道全库最大值？",
    "screenType": "web",
    "sources": [
      {
        "id": "8.3-html-6",
        "label": "Inspect View · MiniMax 第 1 轮"
      },
      {
        "id": "8.3-html-3",
        "label": "公开选段 · 全库聚合与前 20 份",
        "url": "materials/m-series/replay/index.html#range"
      }
    ],
    "points": "比较两条 SQL 的统计范围和返回行数。全库聚合给出最大值，排名提供可追查的 ID。",
    "supplement": "两次调用由模型在同一轮提出。展开聚合行时按列名读值。",
    "status": "Inspect View 主讲",
    "promptKey": "D15",
    "action": "留在第 1 轮 Summary。先看第二条 LIMIT 20 的 shown、unseen，再展开第一条 rows → [0]，按 columns 读三个值。",
    "paragraphs": [
      "先看第二条查询，按数量降序只要前 20 份。shown 是 20，unseen 是 0。还记得前面刚讲的吗？这个 0 只说明这 20 行都展示完了，还说明不了全库一共有多少份，有没有缺失。",
      "往上看第一条全库聚合，展开 rows 的第一行。最大值是 23，全库一共 350 份，n_cameras 有值的也是 350 份。这条 SQL 没加 LIMIT，返回的只有一行，算的时候扫了整张表。",
      "那前 20 份排名起了什么作用？它把具体的数据集 ID 带回来了。现在 23 已经拿到了，可库里的一个“摄像头”到底是怎么算的？"
    ]
  },
  {
    "id": "8.3-15",
    "segment": "第四段 · 现场运行与逐轮回放",
    "theme": "模型已经拿到 23，为什么还查另一张表？",
    "screenType": "web",
    "sources": [
      {
        "id": "8.3-html-6",
        "label": "Inspect View · MiniMax 第 2 轮"
      },
      {
        "id": "8.3-html-3",
        "label": "公开选段 · 从排名中的 ID 到明细查询",
        "url": "materials/m-series/replay/index.html#ids"
      }
    ],
    "points": "按调用编号找到第二轮输入里的排名结果。用两个完整 ID 对应模型随后选择的 cameras 查询。",
    "supplement": "两张表分两轮查询。2.1 和 2.2 同轮提出，模型提出 2.2 时还没有收到 2.1 的结果。",
    "status": "Inspect View 主讲",
    "promptKey": "D15",
    "action": "按 j 到第 2 轮，切 Messages。展开 LIMIT 20 的 rows → [0]、[1]，对照下方 IN 和 GROUP BY。",
    "paragraphs": [
      "按 j 进到第二轮，打开 Messages。找到上一轮排出来的 20 行，前两行一个是 Voxel51 开头，一个是 zekaiwang 开头，数量都是 23。",
      "再往下看这一轮模型写的 SQL。IN 条件里填的正好就是刚才那两个完整 ID，这回它要去查 cameras 表，把通道名和字段名取回来。",
      "对应回我们前面的设计，系统消息给了表关系，工具把 ID 带回来，程序把结果接进下一轮输入。至于挑哪两个 ID 去核对明细，是模型自己选的。",
      "同一轮里，它还顺手提了另一条按数量分组的查询，数一下每一档有几份数据集。注意这两条是一起发出去的，选那两个 ID 的时候，它依据的是第一轮的排名。"
    ]
  },
  {
    "id": "8.3-16",
    "segment": "第四段 · 现场运行与逐轮回放",
    "theme": "46 条明细都送到模型了吗？",
    "screenType": "web",
    "sources": [
      {
        "id": "8.3-html-6",
        "label": "Inspect View · MiniMax 第 3 轮"
      },
      {
        "id": "8.3-html-3",
        "label": "公开选段 · 按调用编号核对第三轮输入",
        "url": "materials/m-series/replay/index.html#details"
      }
    ],
    "points": "分组结果确认两份并列。比较第二轮工具调用和第三轮实际输入，核对 46 行明细已送达。",
    "supplement": "核对送达和覆盖范围。仅凭消息记录无法判断模型理解了哪些内容。",
    "status": "Inspect View 主讲",
    "promptKey": "D15",
    "action": "第 2 轮看分组确认 2 份并列、明细 shown=46；按 j 到第 3 轮 Messages，按 tool_call_id 找到 Array(46)，展开首尾指读 head_left 和 tactile 字段，再切 P8。",
    "paragraphs": [
      "看分组结果，23 这一档正好 2 份，刚才选的两个 ID 把并列第一的全包进去了。",
      "再看明细查询，工具一共查到 46 行。照前面说的，工具日志里看到 46 行还不算数，我们按 j 进到第三轮 Messages，确认它真的进了模型输入。",
      "顺着调用编号找到这条工具消息，shown 是 46，total 是 46，unseen 是 0，一条没少，全送到模型手里了。",
      "因为 SQL 排好了序，前 23 行是第一份，后 23 行是第二份。两份开头都有 head_left，后面全带着 tactile，也就是触觉的意思。我们切回 PPT，把这 23 个名字归一下类。"
    ]
  },
  {
    "id": "8.3-17",
    "segment": "第四段 · 现场运行与逐轮回放",
    "theme": "23 路图像包含 3 路常规视觉与 20 路触觉",
    "screenType": "ppt",
    "sources": [
      {
        "id": "8.3-ppt-8",
        "label": "p12b",
        "pptId": "p12b"
      }
    ],
    "points": "用头部、手腕和十指触觉记录解释统计口径，区分图像通道数与物理摄像头台数。",
    "supplement": "两份数据集的 23 个通道名逐一相同。画面按同次返回名称归类。",
    "status": "3 步",
    "pptId": "p12b"
  },
  {
    "id": "8.3-18",
    "segment": "第四段 · 现场运行与逐轮回放",
    "theme": "模型怎样结束这次检索？",
    "screenType": "web",
    "sources": [
      {
        "id": "8.3-html-6",
        "label": "Inspect View · MiniMax 第 3 轮"
      },
      {
        "id": "8.3-html-3",
        "label": "公开选段 · 最终回答与正常交付",
        "url": "materials/m-series/replay/index.html#answer"
      }
    ],
    "points": "对照第三轮回复与 done，核对全库最大值、并列份数、统计口径和未确认的结论。",
    "supplement": "三次请求、四条 SQL 和一次 done 都属于这份记录。",
    "status": "Inspect View 主讲",
    "promptKey": "D15",
    "action": "切回第 3 轮 Summary 读正文。API 底部核对 finish_reason 和 kind，回 PPT 翻到 P9。",
    "paragraphs": [
      "回到第三轮 Summary。看回答第一句，最多 23 个摄像头通道，共 2 个数据集达到该值。单位说得很准。",
      "那如果用户只想知道常规视觉相机呢？因为这次只读了这两份的明细，换种口径全库排名可能会变。回答里也挺克制，把这件事留给了另一次统计，没有乱下结论。",
      "算一下全程，一共 3 次模型请求、4 条 SQL，第三轮直接交出正文。打开 API 最下面核对一下，模型结束原因是 stop，程序记的是 done。",
      "一道真题从头到尾跑通了。回到开发者的位置，如果是 Codex 把这版代码交给你，你要验收哪几步，才放心收下来？"
    ]
  },
  {
    "id": "8.3-19",
    "segment": "第五段 · 交验第一版",
    "theme": "第一版验收三步与交付物",
    "screenType": "ppt",
    "sources": [
      {
        "id": "8.3-ppt-9",
        "label": "p13",
        "pptId": "p13"
      }
    ],
    "points": "按读代码、测工具、看回放三步验收，收下代码、测试结果和 Trace 记录，带着 34 题与留白进入 8.4。",
    "supplement": "此时可核对 D15 参考值 23，并带着 M1 留出的两项短板衔接 8.4。",
    "status": "4 步",
    "pptId": "p13"
  }
];
