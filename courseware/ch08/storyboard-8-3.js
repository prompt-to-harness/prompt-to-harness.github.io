// 由 tools/ch08-edit.py 从 courseware/ch08/section-8.3.json 自动生成，不要手改。
window.ch08Storyboard = window.ch08Storyboard || {};
window.ch08Storyboard["8.3"] = [
  {
    "id": "8.3-1",
    "segment": "第一段 · 定交付条件",
    "theme": "多给几轮，能查到摄像头数量吗？",
    "screenType": "ppt",
    "sources": [
      {
        "id": "8.3-ppt-1",
        "label": "p11",
        "pptId": "p11"
      }
    ],
    "points": "先看看工具能查什么、会返回哪些字段，再判断多给几轮有没有用。",
    "supplement": "对照查帧率和找全库最大值，打开最小工具。",
    "status": "3 步",
    "pptId": "p11"
  },
  {
    "id": "8.3-2",
    "segment": "第一段 · 定交付条件",
    "theme": "旧工具能查到哪些信息？",
    "screenType": "terminal",
    "sources": [
      {
        "id": "8.3-terminal-1",
        "label": "辅助导读 · 只看 search_datasets",
        "url": "materials/m-series/walkthrough/index.html#minimal"
      }
    ],
    "points": "看关键词匹配哪一列，查询会返回哪些字段，最多能查到几行。",
    "supplement": "对照 D15 原问看 8.2 的工具定义，不调用模型。",
    "status": "IDE 主讲 · 导读辅助",
    "promptKey": "D15",
    "action": "VS Code · materials/minimal-agent/agent.py → search_datasets。依次看过滤条件、返回字段和五行上限，再回到交付要求。",
    "paragraphs": [
      "看 search_datasets 里的 WHERE。填进去的关键词，只用来匹配数据集的 ID。就算模型猜对了名字，再看 SELECT 后面的五列，有帧率 fps，却没有摄像头数量。",
      "而且结果按 ID 排序，一次最多返回五条。换个关键词，能换一批数据集，但返回的还是这五列。",
      "那我们自己来做这个工具。先别急着加一列。假如有人报了一个数，说这就是全库的最大值，你还想看什么证据？"
    ]
  },
  {
    "id": "8.3-3",
    "segment": "第一段 · 定交付条件",
    "theme": "一个最大值，需要两份证据",
    "screenType": "ppt",
    "sources": [
      {
        "id": "8.3-ppt-2",
        "label": "p11a",
        "pptId": "p11a"
      }
    ],
    "points": "先确认比较了哪些数据集，再看哪些图像通道算了进去。第一版用同一个只读工具完成这两种查询。",
    "supplement": "依次指模型、程序和开发者。",
    "status": "5 步",
    "pptId": "p11a"
  },
  {
    "id": "8.3-5",
    "segment": "第一段 · 定交付条件",
    "theme": "给 Codex 的第一个开发任务",
    "screenType": "ppt",
    "sources": [
      {
        "id": "8.3-ppt-3",
        "label": "p11c",
        "pptId": "p11c"
      }
    ],
    "points": "先让 Codex 交付一个能单独测试的只读工具。程序必须拦住越界操作，拦下之后还可以选择是否让模型重试。",
    "supplement": "课堂任务示例，按交付顺序读已准备的 M1。",
    "status": "7 步",
    "pptId": "p11c"
  },
  {
    "id": "8.3-7",
    "segment": "第二段 · 单测只读工具",
    "theme": "同一个工具，不同的查询方式",
    "screenType": "terminal",
    "sources": [
      {
        "id": "8.3-terminal-2",
        "label": "辅助导读 · query 定义与分工对照",
        "url": "materials/m-series/walkthrough/index.html#tool-2"
      }
    ],
    "points": "先看工具定义，再核对执行代码。",
    "supplement": "M1 使用同目录的 tools_m1.py，不打开 M3 的 tools.py。",
    "status": "IDE 主讲 · 导读辅助",
    "promptKey": "D15",
    "action": "打开 product/tools_m1.py 的 TOOL。遮住实现，指名称、sql 参数、返回说明和分页提示。",
    "paragraphs": [
      "打开 tools_m1.py，先看模型收到的工具说明。工具叫 query，必填参数只有一个，叫 sql。上节课，模型只能填关键词。现在它可以写一条 SQL，自己选表、筛选、排序，还能让数据库直接算最大值。",
      "再看说明里关于返回结果的这一段。工具会告诉模型展示了几行，还有几行没展示。如果想接着读，也写了怎么翻页。可模型能写 SQL，谁来保证它只读允许的表？"
    ]
  },
  {
    "id": "8.3-9",
    "segment": "第二段 · 单测只读工具",
    "theme": "先用已知输入测试只读工具",
    "screenType": "terminal",
    "sources": [
      {
        "id": "8.3-terminal-3",
        "label": "辅助导读 · 执行边界与离线核对",
        "url": "materials/m-series/walkthrough/index.html#guard"
      }
    ],
    "points": "先核对已知的结果，再看哪些错误可以改正，哪些操作会被程序拦住。",
    "supplement": "只展示本地离线核对结果。M1 遇到 PRAGMA 越权会直接停止任务。",
    "status": "IDE 主讲 · 导读辅助",
    "promptKey": "D15",
    "action": "依次看 run_tool、permit、open_db 和 set_authorizer。对照导读中四种输入和工具反馈，下一页在终端逐条验证。",
    "paragraphs": [
      "先看 run_tool，它先检查参数格式。再看 permit，这里规定了哪些操作、哪些表可以放行。切到 database.py，open_db 用只读方式打开数据库。往下这句 set_authorizer 把 permit 交给 SQLite，执行时就按这套规则检查。",
      "下面这四个例子，用的都是同一份本地快照。第一条查 datasets 表的总行数，看看能不能和快照对上。第二条故意漏掉 sql，看看提示里有没有说清楚缺了什么。",
      "第三条在 datasets 表里查 camera 这一列。表里没有这列，所以数据库报了错。工具把原因返回给调用方，接上模型以后，它就有机会改正列名再查。",
      "最后看 PRAGMA。这是 SQLite 提供的一类命令，可以查看数据库信息，也可以调整设置。这里的 table_info 只查看 cameras 表有哪些列、每列是什么类型。它没改数据，M1 却拦住了这次调用，抛出了 Stop。"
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
    "points": "工具能算对已知结果吗？输错参数会有提示吗？越界操作能拦住吗？这三项都可以在接入模型前测试。",
    "supplement": "停在执行工具，下一页接入循环。",
    "status": "4 步",
    "pptId": "p11d"
  },
  {
    "id": "8.3-28",
    "segment": "第三段 · 接通模型循环",
    "theme": "把查询工具接进 Agent Loop",
    "screenType": "ppt",
    "sources": [
      {
        "id": "8.3-ppt-5",
        "label": "p11loop",
        "pptId": "p11loop"
      }
    ],
    "points": "第一轮先告诉模型有哪些字段、表之间怎么关联。每次查询后，程序把结果和调用编号一起写进消息历史，供下一轮使用。",
    "supplement": "比较首轮输入后走一次正常往返。伪代码省略异常处理。",
    "status": "5 步",
    "pptId": "p11loop"
  },
  {
    "id": "8.3-6",
    "segment": "第三段 · 接通模型循环",
    "theme": "第一轮先给模型什么？",
    "screenType": "terminal",
    "sources": [
      {
        "id": "8.3-terminal-2",
        "label": "辅助导读 · run 与 SYSTEM",
        "url": "materials/m-series/walkthrough/index.html#context-2"
      }
    ],
    "points": "对照伪代码第一行，看系统消息怎样说明表之间的关系和回答需要的证据。",
    "supplement": "这段系统消息由产品发给检索模型。开发对话不出镜。",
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
    "segment": "第三段 · 接通模型循环",
    "theme": "同样看到 80 行，后面还有吗？",
    "screenType": "terminal",
    "sources": [
      {
        "id": "8.3-terminal-3",
        "label": "辅助导读 · 返回范围与回填",
        "url": "materials/m-series/walkthrough/index.html#window"
      }
    ],
    "points": "对比数据库返回的行数和工具展示的行数，再看程序把什么写进了消息历史。",
    "supplement": "离线查 350 份数据集，工具最多展示 80 行。第 14 镜再看 MiniMax 选了多大的查询范围。",
    "status": "IDE 主讲 · 导读辅助",
    "promptKey": "D15",
    "action": "在同一个 >>> 提示符下运行第 5、6 行。对照导读，先指 shown，再展开 total 和 unseen。核对后输入 exit() 退出 Python。切到 database.py 的 window，最后指 agent.py 的 run_tool 和 model_history.append。",
    "paragraphs": [
      "要是全发过去，后面每轮都得带着这几百行。回到刚才的终端，接着试第五条和第六条。两次都按摄像头数量从高到低排，数量相同就按 ID 排。第六条只是在第五条 SQL 的末尾加了 LIMIT 80。看 shown，两次都展示了八十行。两条 SQL 用的排序规则完全相同，所以排在前面的也是同一批数据集。",
      "再看后面两列。total 是这条 SQL 返回的总行数，unseen 是其中还没展示的行数。第一次返回三百五十行，还有二百七十行没展示。第二次只返回八十行，工具全展示了，所以 unseen 是零。核对完这两条，我们就可以退出 Python 了。",
      "这八十行的上限写在哪儿？看 database.py 里的 window。每次最多展示八十行，数据量也有大约十 KB 的限制。每行内容越长，能展示的行数就可能越少。回到 agent.py，程序把数据和这几个行数一起写进消息历史。还记得伪代码的最后一行吗？做的就是这件事。"
    ]
  },
  {
    "id": "8.3-22",
    "segment": "第三段 · 接通模型循环",
    "theme": "模型能看到多少行，还能再查几轮？",
    "screenType": "ppt",
    "sources": [
      {
        "id": "8.3-ppt-6",
        "label": "p11e",
        "pptId": "p11e"
      }
    ],
    "points": "先看 SQL 返回了多少行，再看工具展示了多少行。如果模型还想继续查，程序要决定什么时候停。",
    "supplement": "对照两次 80 行，接上回填路径，再选最后一轮的处理方式。",
    "status": "6 步",
    "pptId": "p11e"
  },
  {
    "id": "8.3-11",
    "segment": "第三段 · 接通模型循环",
    "theme": "最后一轮还能查吗？",
    "screenType": "terminal",
    "sources": [
      {
        "id": "8.3-terminal-2",
        "label": "辅助导读 · 最后一轮检查与模拟测试",
        "url": "materials/m-series/walkthrough/index.html#budget-2"
      }
    ],
    "points": "用固定回复演示第六轮的处理。模型还能提出查询，程序会在执行前停下。",
    "supplement": "固定回复只用来走通上限分支，不能预言真模型的选择。",
    "status": "IDE 主讲 · 导读辅助",
    "promptKey": "D36",
    "action": "按导读顺序看 done、MAX_TURNS、build_request 和执行前的轮数检查。在仓库根目录的终端里运行 test_last_request，通过后只看 M1 的断言。测试未通过时先核对输出。",
    "paragraphs": [
      "先看 done 这个分支。模型没有要求调用工具，回答也通过了检查，程序就会把答案发给用户。哪怕模型一次都没查数据库，也可能走到这里。答案有没有依据，还得单独核对。",
      "再看 MAX_TURNS。这里的六次，算的是程序向模型发了几次请求。一次回复里，模型可以提出多条 SQL。调用模型有超时限制，执行查询也有。",
      "第六轮怎么还能提出查询？看 build_request。M1 的 final 一直为假，请求里还带着工具说明。再回到 run，最后一轮只要还有工具调用，程序就会在执行前停下来。",
      "我们换一道题 D36，用事先写好的回复来测。每轮都让它提一条查询。运行 test_last_request。看到 OK 以后，我们只看 M1 的断言。六次请求，五次工具执行。第六次请求还带着工具说明，最终却没有返回答案。"
    ]
  },
  {
    "id": "8.3-23",
    "segment": "第三段 · 接通模型循环",
    "theme": "程序为什么停了？答错了又该查哪里？",
    "screenType": "ppt",
    "sources": [
      {
        "id": "8.3-ppt-7",
        "label": "p12",
        "pptId": "p12"
      }
    ],
    "points": "第六轮仍可提出查询，程序会在执行前停止。如果程序给了答案却答错了，就沿同一次运行的记录往回查。",
    "supplement": "看完程序结束运行的两种情况，再对照只留答案和保留调用过程。",
    "status": "5 步",
    "pptId": "p12"
  },
  {
    "id": "8.3-12",
    "segment": "第三段 · 接通模型循环",
    "theme": "一份查询结果，两个去处",
    "screenType": "terminal",
    "sources": [
      {
        "id": "8.3-terminal-2",
        "label": "辅助导读 · 事件、回填与 Inspect",
        "url": "materials/m-series/walkthrough/index.html#trace"
      }
    ],
    "points": "模型用查询结果继续作答，开发者可以在 Inspect AI 里回看同一次查询。",
    "supplement": "M1 自己组织循环。run.py 分发事件，trace.py 写 Inspect AI 的 .eval 日志。公开记录不含私有推理。",
    "status": "IDE 主讲 · 导读辅助",
    "promptKey": "D15",
    "action": "先指 agent.py 的查询事件和工具消息，再指 run.py 的 publish、trace.save 和 trace.py 的 write_eval_log。",
    "paragraphs": [
      "一份查询结果有两个用处。模型下一轮要用它，我们排查问题时也要用它。",
      "看 agent.py。程序先发出一条查询事件，再把同一份结果和调用编号放进工具消息，写入下一轮要用的历史。",
      "刚才那条事件去哪儿了？看 run.py 里的 publish，它把事件交给网页，也交给记录器。运行结束，trace.save 把记录写进一个 .eval 文件。这份运行记录就叫 Trace。用 Inspect View 打开它，就能回看每次请求、每次工具执行，甚至能查到最后一次查询为什么没执行。"
    ]
  },
  {
    "id": "8.3-24",
    "segment": "第三段 · 接通模型循环",
    "theme": "从一次工具调用追到下一轮输入",
    "screenType": "ppt",
    "sources": [
      {
        "id": "8.3-ppt-8",
        "label": "p12a",
        "pptId": "p12a"
      }
    ],
    "points": "先用调用编号找到对应的工具消息，再对照内容，确认程序把哪些结果发给了模型。",
    "supplement": "沿运行流程图底部从请求读到交付或停止，再打开现场入口。",
    "status": "4 步",
    "pptId": "p12a"
  },
  {
    "id": "8.3-13",
    "segment": "第四段 · 用实际问题验收",
    "theme": "先看用户收到什么",
    "screenType": "web",
    "sources": [
      {
        "id": "8.3-html-2",
        "label": "Kimi high · 打开 M1 产品页"
      }
    ],
    "points": "按网页实际结果讲解。如果没有返回答案，指出程序停在了哪一步。",
    "supplement": "若首次请求即中断，可说「这次停在第一次模型请求，还没执行查询。下面用一份已完成的同题记录，看看完整过程。」现场记录单独保留。",
    "status": "Kimi high · 现场提交一次",
    "promptKey": "D15",
    "action": "确认 M1、现场模型和快照，只提交一次。成功时读实际数字和单位。若中断，读停止原因和已执行查询数，转到之前保存的记录，跳过成功口播。",
    "paragraphs": [
      "网页上运行的是刚才那版 M1，这次用的模型是 Kimi。我们把开头的原问发过去。摄像头最多的数据集有几个摄像头？",
      "看右边的运行日志，模型调用和工具查询是分开计数的。模型一次回复就可能提出好几条查询。等 SQL 出来，我们看看它查了哪些表，有没有去查通道名。",
      "再看左边的最终回答。先记下它给出的数字，特别留意数字后面跟的是什么单位。"
    ]
  },
  {
    "id": "8.3-27",
    "segment": "第四段 · 用实际问题验收",
    "theme": "第一轮提出了哪两条查询？",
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
    "points": "区分现场和之前保存的记录，观察首次请求与两条 SQL。",
    "supplement": "同一份 M1、同一道 D15、同一份快照。后续停点均取自 MiniMax-M4 high 第三次实测。没有原档时使用公开选段。",
    "status": "MiniMax-M4 high · Inspect View 回放",
    "promptKey": "D15",
    "action": "切到预先打开的 MiniMax 第三次实测，核对 D15 和模型名。按 f 聚焦第 1 轮，API → REQUEST 看 tools 和 messages，切 Summary 看两条 SQL。",
    "paragraphs": [
      "刚才是 Kimi 的现场运行。接下来换一份记录。这是之前用 MiniMax 跑同一道题时保存的，程序和数据快照都一样。我们跟着这次查询，看它怎么从一个数字找到对应的通道名。",
      "先看第一轮请求。系统消息里写了两张表怎么关联。可用的工具只有 query，用户问的还是刚才那句话。我们没规定它先查哪张表。",
      "这一轮，模型一次提出了两条 SQL。第一条算全库最大值，第二条按摄像头数量从高到低排，取前二十份。既然有了排名，为什么还要单独算一次最大值呢？"
    ]
  },
  {
    "id": "8.3-14",
    "segment": "第四段 · 用实际问题验收",
    "theme": "一行统计和二十行排名，分别能告诉我们什么？",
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
    "points": "看全库统计，确认比较了多少份数据集。再看排名，找出并列第一的 ID。",
    "supplement": "两次调用由模型在同一轮提出。展开聚合行时按列名读值。",
    "status": "Inspect View 主讲",
    "promptKey": "D15",
    "action": "第 1 轮先看第二条查询的 LIMIT 20、shown 和 unseen，再展开第一条查询的 rows，按列核对最大值、总数和非空数。最后回到排名里的 ID。",
    "paragraphs": [
      "先看第二条。这里的 unseen 又是零了。还记得刚才的八十行吗？这次 SQL 写的是 LIMIT 20，取了二十行，也展示了二十行。从排名能看到最高值，可光看这二十行，我们不知道全库有多少份填了摄像头数量。",
      "再看第一条。它只返回一行，我们从左往右读。最大值是二十三，表里一共三百五十份数据集，填了这个字段的也是三百五十份。这回，统计范围就清楚了。",
      "可光看这一行，知道是哪几份排在最前面吗？还得回到刚才的排名里找 ID。有了 ID，就能接着查，这二十三路分别是什么。"
    ]
  },
  {
    "id": "8.3-15",
    "segment": "第四段 · 用实际问题验收",
    "theme": "第二轮的两个 ID 从哪里来？",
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
    "points": "对照排名和明细查询里的 ID。第二轮的两条 SQL 一起提出，选用的 ID 来自第一轮。",
    "supplement": "两张表分两轮查询。2.1 和 2.2 同轮提出，模型提出 2.2 时还没有收到 2.1 的结果。",
    "status": "Inspect View 主讲",
    "promptKey": "D15",
    "action": "按 j 到第 2 轮，切 Messages。展开 LIMIT 20 的 rows → [0]、[1]，对照下方 IN 和 GROUP BY。",
    "paragraphs": [
      "看第二轮请求。上一轮排名的前两行都在这里，一个 ID 以 Voxel51 开头，另一个以 zekaiwang 开头。两份的 n_cameras 都是二十三。",
      "再看这轮查通道名的 SQL。IN 后面写的正是这两个完整的 ID。程序告诉模型两张表怎么关联，也提供了查询工具。至于先查排名，再拿这两个 ID 查明细，这个顺序是模型自己选的。",
      "这一轮还有一条 SQL，按摄像头数量分组，统计每组有多少份数据集。注意，两条查询是同时提出来的。模型写下这两个 ID 时，分组结果还没回来。这两个 ID 来自上一轮的排名。"
    ]
  },
  {
    "id": "8.3-16",
    "segment": "第四段 · 用实际问题验收",
    "theme": "46 条明细都进入下一轮了吗？",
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
    "points": "按相同调用编号核对下一轮收到的行数、ID 和通道名。",
    "supplement": "核对送达和覆盖范围。仅凭消息记录无法判断模型理解了哪些内容。",
    "status": "Inspect View 主讲",
    "promptKey": "D15",
    "action": "在第 2 轮确认两份并列、明细共 46 行，记下明细调用编号。按 j 到第 3 轮 Messages，用 tool_call_id 找到对应消息。核对行数、两个 ID 和 head_left，再切到通道分类图。",
    "paragraphs": [
      "现在看分组结果。二十三这一组，刚好有两份数据集。也就是说，刚才选的两个 ID 已经包括了所有并列第一的数据集。再看通道明细，工具一共查到四十六行。",
      "刚才图里用 call_07 举例。现在记下这次查明细的调用编号，到第三轮请求里找同一个编号。找到了。看这条工具消息，total 和 shown 都是四十六，unseen 是零。四十六行全都发给了模型。",
      "再按 ID 看这四十六行。前二十三行属于第一份，后二十三行属于第二份。两份里都有 head_left 这个名字。我们挑一份，看看另外那些名字都代表什么。"
    ]
  },
  {
    "id": "8.3-17",
    "segment": "第四段 · 用实际问题验收",
    "theme": "这 23 路图像是怎么数出来的？",
    "screenType": "ppt",
    "sources": [
      {
        "id": "8.3-ppt-9",
        "label": "p12b",
        "pptId": "p12b"
      }
    ],
    "points": "并列第一的两份数据集，各有 3 路常规视觉图像和 20 路触觉图像。仅凭通道名，还不能确定机器人装了多少台相机。",
    "supplement": "指向等式，回到第三轮最终回答。",
    "status": "3 步",
    "pptId": "p12b"
  },
  {
    "id": "8.3-18",
    "segment": "第四段 · 用实际问题验收",
    "theme": "核对答案，再核对结束原因",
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
    "points": "先核对回答里的数字和单位，再看模型和程序分别是怎么结束的。",
    "supplement": "三次请求、四条 SQL 和一次 done 都属于这份记录。",
    "status": "Inspect View 主讲",
    "promptKey": "D15",
    "action": "回到第 3 轮 Summary，读最终回答中的数字和单位。核对 finish_reason 为 stop、程序记录为 done，再回到 PPT 的验收清单。",
    "paragraphs": [
      "回到第三轮。回答里说，最多二十三个摄像头通道，有两份数据集达到了这个数。它用的是通道这个单位，跟我们刚核对的明细一致。",
      "那我们能说，全库最多只有三路常规视觉图像吗？还不能。我们只核对了这两份的明细。去掉触觉图像以后，排名可能就变了，得重新统计。",
      "最后看这次运行怎么结束的。前两轮各提出两条 SQL，第三轮直接回答。合起来，三次模型请求，四条查询。stop 表示模型答完了，done 表示程序已经把答案交出去了。那这个二十三能不能信？还得看刚才那行全库统计和四十六条通道明细。"
    ]
  },
  {
    "id": "8.3-19",
    "segment": "第四段 · 用实际问题验收",
    "theme": "第一版做好了，怎么验收？",
    "screenType": "ppt",
    "sources": [
      {
        "id": "8.3-ppt-10",
        "label": "p13",
        "pptId": "p13"
      }
    ],
    "points": "先检查实现，再单独测试工具，最后用一道真实问题核对整次运行。要知道哪些设计值得改，还得多看一些题。",
    "supplement": "展开 34 题，进入 8.4。",
    "status": "4 步",
    "pptId": "p13"
  }
];
