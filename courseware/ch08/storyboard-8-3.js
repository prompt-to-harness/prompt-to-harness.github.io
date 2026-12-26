// 由 tools/ch08-edit.py 从 courseware/ch08/section-8.3.json 自动生成，不要手改。
window.ch08Storyboard = window.ch08Storyboard || {};
window.ch08Storyboard["8.3"] = [
  {
    "id": "8.3-1",
    "segment": "第一段 · 定交付条件",
    "theme": "什么是合适的 V0？（起跑边界与控制权划分）",
    "screenType": "ppt",
    "sources": [
      {
        "id": "8.3-ppt-1",
        "label": "p11",
        "pptId": "p11"
      }
    ],
    "points": "立清 8.2 最小 Loop、8.3 V0 与最终产品的关系；用 D15 日志对照看清能力缺口与两份证据；定下 V0 控制权与起跑边界，交棒 8.3.2。",
    "supplement": "3 镜轻量定锚（约 3–4 分钟），第 2 镜放 PPT 真实日志截图标注对照（同模型 MiniMax-M4、同快照、同为 3 轮），不切终端现跑。",
    "status": "3 步",
    "pptId": "p11"
  },
  {
    "id": "8.3-7",
    "segment": "第二段 · 单测只读工具",
    "theme": "同一个工具，不同的查询方式",
    "screenType": "terminal",
    "sources": [
      {
        "id": "8.3-terminal-2",
        "label": "通用工具 · tools_m1.py",
        "url": "product/tools_m1.py#code-m1-contract"
      }
    ],
    "points": "先看工具定义，再核对执行代码：同一个只读工具如何接住不同查询方式。",
    "supplement": "[代码导读](../../courseware/ch08/materials/m-series/walkthrough/index.html#tool-2)；打开 product/tools_m1.py 的 TOOL，遮住实现，指名称、sql 参数、返回说明和分页提示。M1 使用同目录的 tools_m1.py，不打开 M4 的 tools.py。",
    "status": "IDE 主讲 · 导读辅助",
    "promptKey": "D15",
    "action": "PPT（p11options → p11general 步 1/2）→ Inspect AI 日志连续看 3 条（D15 第 1 轮 / D31 自纠 / D33 拦停）→ VS Code 一次扫完 product/tools_m1.py（L17–22 / L37–44 / L60–75）。",
    "paragraphs": [
      "接下来我们进入第一块：受控工具。还是看这道题：摄像头最多的数据集有几个摄像头。8.2 查不到，是因为那只是演示循环的极简版，没有针对业务去设计工具。现在按真实检索需求来设计工具，其实不止一种做法。",
      "图上摆了两套方案，同模型、同数据。左边只给一个通用的 query(sql)，让模型自己写 SQL；右边针对这类需求写了三个专用工具，分别查统计、按字段排名、查通道明细。两边都跑了三轮，也都查出了结果。",
      "既然都能跑通，V0 第一版到底该选哪套？下面我们结合真实日志和代码，先看第一套，再看第二套，最后拍板。",
      "先看第一套通用 query(sql)。自由度放开了，做 V0 重点管三件事：说明书、普通报错、越权拦截。先看说明书——很多人觉得工具描述随便写两句就行，其实模型真会照着它写 SQL。左边这四条核心就干一件事：提前把边界讲死，告诉模型返回有上限、翻页怎么写、以及聚合按全表算不受行数截断。不写清这些，模型很容易把截断结果当成全库。",
      "再看另外两件事，核心是把错误分两类处理。普通 SQL 写错了，程序不能崩溃，也不能甩出一堆报错栈，而是把错因明确返给模型，给它下一轮自纠的机会；但像右边这种查表结构的越权请求，哪怕没改数据也超出了业务范围，必须由代码直接硬拦停，不能靠提示词赌模型听话。",
      "顺着看底部的权限分层。我们这个项目只是只读库，靠只读连接加白名单就够了；以后做改本地代码的 Agent，比如第 9 课的 Coding Agent，要靠沙箱限目录加 Git 随时回退；如果涉及发邮件、删库、付钱这种改不回来的外部操作，执行前必须加人工确认。",
      "光看 PPT 还不够，我们进 Inspect 看真实评测里发生了什么。先看 D15 第一轮：模型拿到工具后，直接写出一条 MAX 加 COUNT(*) 算全库聚合，再配一条 LIMIT 20 拿排名，说明刚才那四句说明书真的起作用了。",
      "再切到三十四题评测里的 D31：第四轮模型在子查询里写错了表别名 d，工具把具体报错原样返了回去；看第五轮，模型读懂报错，自己换写法去查明细，第六轮顺利答对。这就是普通错误允许自纠的价值。",
      "最后看越权拦停：真实评测里确实遇到过模型试图越界查表结构，程序当场把它拦停，没有继续往下跑。至于越权后是直接停掉整个任务，还是只拒绝这一步让它重试，我们留到 8.4 用批量数据去对比，V0 先用最简单的直接停掉。",
      "切到代码，整个 tools_m1.py 不到九十行，从上往下看三块就行。最上面就是刚才那四句工具说明。",
      "中间的 permit 函数做了三层白名单：光把数据库设成只读不够，只读模式下依然能查系统表，所以代码里只放行 SELECT、三张业务表和白名单函数。",
      "下面对应两类报错出口：越权直接 Stop 硬拦；超时、结果过长或普通 SQL 写错，都转成清晰提示正常返回。",
      "总结第一套：一个工具接住各种查询，定义短、换新题不用改代码；代价是模型可能写错 SQL，程序必须把白名单和两类报错兜严实。"
    ]
  },
  {
    "id": "8.3-9",
    "segment": "第二段 · 单测只读工具",
    "theme": "先用已知输入测试只读工具",
    "screenType": "terminal",
    "sources": [
      {
        "id": "8.3-terminal-7",
        "label": "专用工具 · tools.py",
        "url": "materials/tool-granularity/tools.py#code-special-stats"
      }
    ],
    "points": "先用已知输入测试只读工具：正常查询核数（350），普通错误允许修正，越界请求由执行层拒绝。",
    "supplement": "[代码导读](../../courseware/ch08/materials/m-series/walkthrough/index.html#guard)；VS Code · product/tools_m1.py → run_tool、permit → 同目录 database.py 的 open_db。依次看只读连接和四条离线输出；M1 遇到 PRAGMA 越权会直接停止任务。",
    "status": "IDE 主讲 · 导读辅助",
    "promptKey": "D15",
    "action": "PPT（p11specific 步 1 D01 → 步 2 D03 与接入形态）→ VS Code 一次扫完 materials/tool-granularity/tools.py（L14–85 / L98–155 / L172–184）。",
    "paragraphs": [
      "再看第二套专用三工具。它的思路和第一套正好相反：把查询逻辑提前收进代码里，模型只需要选工具、填参数。",
      "看图上这道排名题就能感受到好处：模型不用懂表结构，也不用写 SQL，按预设填好参数就能又快又稳地拿到结果。自由度收紧以后，模型的出错面跟着变小；而且参数范围提前在代码里卡死了，非法输入直接被挡在门外，几乎不用操心越权。",
      "所以做 V0 时，用专用工具本身没有对错。只要业务动作固定，或者涉及高风险写操作，把复杂度收进代码、只给模型留几个受控入口，往往是最稳妥的做法。",
      "但也正因为查询逻辑是提前写死的，一旦需求超出预设，边界立刻就露出来了。看下一道题 D03：许可证是 MIT 的数据集里，下载量最高的五个。只比 D01 多了一个普通条件，数据库里本来就有 license 这一列，第一套通用 SQL 直接就答对了；但专用工具这边，排名参数里根本没有按许可证筛选的入口，返回里也不带许可证字段，模型最后只能老实回答不支持。",
      "这就是开放探索型需求下的问题：还没摸清用户会怎么问就提前拆细工具，很容易覆盖不全。顺着看底部这四个标签，顺带说一句接入形态：查本地库写 Python 函数最轻；调内部或第三方服务用 HTTP API；跨项目复用现成能力接 MCP；本地开发或批处理给命令行工具就行。不管用哪种形态，都要控制工具数量。另外，选通用还是专用也看模型能力——现在的主流模型能稳定写 SQL，我们才敢选第一套；换成能力偏弱的模型，拿来即用的专用工具反而更靠谱。",
      "切代码扫一眼第二套的实现。上面这几十行是三个工具的 Schema，把枚举和数字区间全卡死了——但光这三个工具的定义就占了一千四百多字节，如果为了接住各种新问法，把底层接口一对一拆成几十个碎工具，模型每次请求都要先读一大堆说明书，挑错工具的概率会明显上升。中间的执行函数把 SQL 模板提前写死在程序里，几行 if 就能挡住非法输入。再滚到最底部，这里同样写了一个离线自检函数，一会儿验工具时会呼应到。"
    ]
  },
  {
    "id": "8.3-21",
    "segment": "第二段 · 单测只读工具",
    "theme": "先单独验收只读查询工具",
    "screenType": "ppt",
    "sources": [
      {
        "id": "8.3-ppt-4",
        "label": "p11d",
        "pptId": "p11d"
      }
    ],
    "points": "先验证正常输入、可修正错误和越界处理，再让模型调用工具。步骤：先排除工具本身的问题 → 普通错误可以修正 → 拒绝这一步和停止整个任务 → 工具已能独立执行。",
    "supplement": "停在执行工具（点亮流程图工具部分），下一页接入循环。",
    "status": "4 步",
    "pptId": "p11d"
  },
  {
    "id": "8.3-28",
    "segment": "第三段 · 上下文工程",
    "theme": "每一轮，模型需要看到什么？",
    "screenType": "ppt",
    "sources": [
      {
        "id": "8.3-ppt-5",
        "label": "p11loop",
        "pptId": "p11loop"
      }
    ],
    "points": "首轮先给表结构、数据按需查；随后固定前缀不变，每轮追加调用与结果，引出单次结果体积与历史增长两个问题。",
    "supplement": "比较首轮输入后用教学伪代码走一次正常往返，省略异常处理。",
    "status": "2 步",
    "pptId": "p11loop"
  },
  {
    "id": "8.3-6",
    "segment": "第三段 · 上下文工程",
    "theme": "第一轮先给模型什么？",
    "screenType": "terminal",
    "sources": [
      {
        "id": "8.3-terminal-5",
        "label": "首轮输入 · agent.py",
        "url": "product/agent.py#code-m1-start"
      },
      {
        "id": "8.3-terminal-6",
        "label": "系统说明 · context.py",
        "url": "product/context.py#code-system-tables"
      }
    ],
    "points": "对照伪代码第一行，看系统消息怎样说明表之间的关系和回答需要的证据。",
    "supplement": "[代码导读](../../courseware/ch08/materials/m-series/walkthrough/index.html#context)；打开 agent.py 的 run，指初始 messages 和请求中的 tools.TOOL；切到 context.py，指两张表的关联。这段系统消息由产品发给检索模型，开发对话不出镜。",
    "status": "IDE 主讲 · 导读辅助",
    "promptKey": "D15",
    "action": "打开 agent.py 的 run，指初始 messages 和请求中的 tools.TOOL。切到 context.py，指两张表的关联。",
    "paragraphs": [
      "看 run 开头的两条消息。第一条是系统说明，来自 context.py。第二条是用户的问题，原样放进来。再看 tools.TOOL，这就是刚才读过的 query 工具说明。",
      "打开 context.py。datasets 表里的 n_cameras 记录数量，cameras 表里有每一路通道的名字。两张表怎么连？把 datasets 里的 id 和 cameras 里的 dataset_id 对起来，就能查到同一份数据集的通道。再往下，回答要写清范围、单位和依据。库里读到的文字只能当资料，不能当指令。",
      "哪些信息一开始就给，哪些等用到再查？像这样安排模型每轮能看到的内容，就是在做上下文工程。那一条 SQL 查出了几百行，要全发给模型吗？"
    ]
  },
  {
    "id": "8.3-10",
    "segment": "第三段 · 上下文工程",
    "theme": "大结果怎么送进下一轮？",
    "screenType": "terminal",
    "sources": [
      {
        "id": "8.3-terminal-3",
        "label": "返回窗口 · database.py",
        "url": "product/database.py#code-m1-bounds"
      },
      {
        "id": "8.3-terminal-5",
        "label": "工具结果回填 · agent.py",
        "url": "product/agent.py#code-m1-append"
      }
    ],
    "points": "区分查询范围与展示范围，核对工具结果回填：对比数据库返回行数与工具展示行数，看程序把什么写进消息历史。",
    "supplement": "[代码导读](../../courseware/ch08/materials/m-series/walkthrough/index.html#window)；先看离线对照的 shown，再看 total、unseen；打开 database.py 的 window，回到 agent.py 的 run_tool 和 model_history.append。离线查 350 份最多展示 80 行，第 14 镜再看 MiniMax 选的范围。",
    "status": "IDE 主讲 · 导读辅助",
    "promptKey": "D15",
    "action": "在同一个 >>> 提示符下运行第 5、6 行。对照导读，先指 shown，再展开 total 和 unseen。核对后输入 exit() 退出 Python。切到 database.py 的 window，最后指 agent.py 的 run_tool 和 model_history.append。",
    "paragraphs": [
      "要是几百行全发过去，后面每一轮都得带着它们。上节看工具说明时，我们见过两个上限。现在打开 M1 的代码，看 window 这个函数。它最多放进八十行，内容太长，到了大约十 KB 就会提前停下。",
      "再往下看，程序还会记三个数。shown 是这次给模型看了几行，total 是这条 SQL 查出了几行，unseen 是还有几行没展示。超过五千行，程序就只报一个下界，告诉模型至少还有多少行。",
      "如果工具说明里已经写了上限，每次返回还用得着报这几个数吗？我们把同一次查询的结果分成两份，看看下一轮会发生什么。"
    ]
  },
  {
    "id": "8.3-22",
    "segment": "第三段 · 上下文工程",
    "theme": "只收到 80 行，模型会继续查吗？",
    "screenType": "ppt",
    "sources": [
      {
        "id": "8.3-ppt-6",
        "label": "p11e",
        "pptId": "p11e"
      }
    ],
    "points": "用 83 份数据集的静默截断对照实验验证显式展示范围的作用，并收束 V0 上下文工程边界清单。",
    "supplement": "83 份清单单变量对照（第 3 轮明细回填差 33 字节，第 4 轮决策分歧），再收束 V0 上下文边界清单。",
    "status": "2 步",
    "pptId": "p11e"
  },
  {
    "id": "8.3-23",
    "segment": "第四段 · 运行控制与收尾",
    "theme": "模型一直想查，谁让它停下来？",
    "screenType": "ppt",
    "sources": [
      {
        "id": "8.3-ppt-7",
        "label": "p12",
        "pptId": "p12"
      }
    ],
    "points": "V0 代码硬控最多请求模型 6 次并设超时上限；第 6 轮直接回答则交付，仍要查询则在执行前拦停；末轮撤工具留给 8.4 对照。",
    "supplement": "看完程序结束运行的两种情况（点亮流程图退出部分），再对照只留答案和保留调用过程。",
    "status": "1 步",
    "pptId": "p12"
  },
  {
    "id": "8.3-24",
    "segment": "第四段 · 运行控制与收尾",
    "theme": "一份查询结果，两个去处",
    "screenType": "ppt",
    "sources": [
      {
        "id": "8.3-ppt-8",
        "label": "p12a",
        "pptId": "p12a"
      }
    ],
    "points": "一份结果带 tool_call_id 分走两路：给模型继续判断，给人落盘为 Trace 留存 4 类数据；并在 PPT 中直接看 D15 的 Inspect View 截图。",
    "supplement": "沿运行流程图底部从请求读到交付或停止（点亮流程图记录部分），再打开现场入口。",
    "status": "2 步",
    "pptId": "p12a"
  },
  {
    "id": "8.3-17",
    "segment": "第四段 · 运行控制与收尾",
    "theme": "23 路图像，等于 23 台摄像头吗？",
    "screenType": "ppt",
    "sources": [
      {
        "id": "8.3-ppt-9",
        "label": "p12b",
        "pptId": "p12b"
      }
    ],
    "points": "每份有 3 路常规视觉和 20 路触觉图像，通道数不能直接推成物理相机数。步骤：辨认常规视觉 → 从一根手指数到两只手 → 回到用户的计数口径。",
    "supplement": "指向等式拆解 3 + 20，回到第 3 轮最终回答。",
    "status": "2 步",
    "pptId": "p12b"
  },
  {
    "id": "8.3-19",
    "segment": "第四段 · 运行控制与收尾",
    "theme": "V0 做到了什么，还要评什么？",
    "screenType": "ppt",
    "sources": [
      {
        "id": "8.3-ppt-10",
        "label": "p13",
        "pptId": "p13"
      }
    ],
    "points": "回顾 V0 四项底线的实测依据，点明单题通过不等于整批稳定，守住底线必须用 8.4 整批 34 题真实评测数据说话。",
    "supplement": "展开 34 题，自然进入 8.4。",
    "status": "1 步",
    "pptId": "p13"
  }
];
