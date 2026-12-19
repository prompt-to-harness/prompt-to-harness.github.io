// 由 tools/ch08-edit.py 从 courseware/ch08/section-8.2.json 自动生成，不要手改。
window.ch08Storyboard = window.ch08Storyboard || {};
window.ch08Storyboard["8.2"] = [
  {
    "id": "8.2-1",
    "segment": "第一段 · 核心关系",
    "theme": "Agent Loop 是 Agent Harness 的核心逻辑",
    "screenType": "ppt",
    "sources": [
      {
        "id": "8.2-ppt-1",
        "label": "p03ea",
        "pptId": "p03ea"
      }
    ],
    "points": "承接 8.1 的 Agent Harness，顺着图先指清左侧 Agent Loop（决策→行动→观察→再选下一步）与右侧三项支持约束的关系，再聚焦左圈讲明 AI Coding 视角下的学习目的——真实开发可交给 Codex，先拆懂最小版本是为了审查方案、定位问题。",
    "supplement": "第 1 步扫清整图方位与三步闭环轮廓，第 2 步随画面聚焦左圈讲学习动机，具体来回留到下一页用帧率题拆透。",
    "status": "2 步，关系图在第五段复用",
    "pptId": "p03ea"
  },
  {
    "id": "8.2-2",
    "segment": "第二段 · 理解循环",
    "theme": "模型收到工具反馈后可以再次选择",
    "screenType": "ppt",
    "sources": [
      {
        "id": "8.2-ppt-2",
        "label": "p03f",
        "pptId": "p03f"
      }
    ],
    "points": "站在第 7 课基础上直接看完整闭环：用查 FineART 帧率拆开一次来回，点透“用户只提一次问题，程序可以多次调用模型”。对比第 7 课程序写死查库，点出 Agent 的关键差异——模型自己决策提请求、程序执行行动拿到记录（此时模型还看不到）、程序更新上下文再调模型形成观察并再次选择。",
    "supplement": "用帧率题分步展示一次完整的工具往返，不再从零铺垫“模型不知道帧率”。讲完后直接翻到下一页拆解核心循环代码。",
    "status": "3 步，讲完翻至循环代码页",
    "pptId": "p03f"
  },
  {
    "id": "8.2-3",
    "segment": "第三段 · 循环代码",
    "theme": "十几行循环代码串起最小 Agent Harness",
    "screenType": "ppt",
    "sources": [
      {
        "id": "8.2-ppt-3",
        "label": "p03g",
        "pptId": "p03g"
      }
    ],
    "points": "从精简版 minimal-agent/agent.py 拆出核心 for 循环，4 步递进高亮：决策（llm(payload) 与无 tool_calls 正常 stop）→ 行动与运行控制（两道退出门禁写死在代码里、达 max_turns 在执行前截停、run_tool 校验并锁死 db）→ 观察与上下文（请求和工具结果追加回 messages 再进下一轮）→ 合拢定名最小 Agent Harness，强调不背代码只认三个审查位置，并现场审出 max_turns 未送进 messages。",
    "supplement": "代码页省略了 Recorder 与计时代码，完整可运行版就在 courseware/ch08/materials/minimal-agent/agent.py。讲完直接切到 VS Code 与终端跑真机并用 Inspect View 核对。",
    "status": "4 步，讲完切终端跑 Q2 与 Inspect View",
    "pptId": "p03g"
  },
  {
    "id": "8.2-4",
    "segment": "第四段 · 实操核对",
    "theme": "用 Q2 跑通最小 Agent，在 Inspect View 核对一次完整往返",
    "screenType": "terminal",
    "sources": [
      {
        "id": "8.2-terminal-1",
        "label": "运行 Q2 与 Inspect View"
      }
    ],
    "points": "4 镜推进：快扫 agent.py 全貌 → 运行 Q2，核对第一次模型决策 → 核对工具执行与 30 fps 结果 → 核对第二次输入变化与正常结束，把刚拆过的循环代码与真实运行记录一一对上。",
    "supplement": "全程使用仓库内置的 courseware/ch08/materials/minimal-agent/agent.py 与 uv run inspect view。若现场网络异常或模型未调工具，先如实说明现场停点，再打开课前在同目录跑出的 .eval 日志继续核对。",
    "status": "核对单步闭环的两次 ModelEvent 与一次 ToolEvent",
    "promptKey": "Q2",
    "action": "先在 VS Code 打开 courseware/ch08/materials/minimal-agent/agent.py 快扫全貌；到镜 ② 在仓库根目录运行 Q2 命令并启动 Inspect View，依次展开第 1 次 ModelEvent、ToolEvent 与第 2 次 ModelEvent 核对。",
    "paragraphs": [
      "切到 VS Code，先看一眼完整的 agent.py，整个文件不到一百行，只依赖 Python 标准库，再加上旁边这个把调用过程记成 Inspect 日志的小模块。我们不逐行读，只认三个配合刚才那段循环的位置。",
      "第一处是上面的 TOOL 和 search_datasets。真正查库的 Python 函数需要两个参数——数据库 db 和检索词 keyword，而且只读打开、最多返回五行。但发给模型的 TOOL 说明书里，故意只开放了 keyword，把 db 藏在程序侧：模型不直接运行代码，也不能自己换数据库。",
      "第二处是 run_tool：说明书只是引导，动库前代码里写死了白名单校验——工具名不对或者多传了 keyword 以外的参数，直接返回错误提示、不放行查库；校验通过后，程序把锁死的 db 和模型填的检索词拼在一起执行。第三处就是下面的 run，正是刚才 PPT 拆过的那十几行循环，只是顺手把每轮输入输出记成了 Inspect 日志。",
      "现在我们在终端里把这个问题跑一遍：FineART 这个数据集的帧率是多少。跑完以后，终端打印出 reason=stop、给出了回答，并自动生成了一份 .eval 日志。下面打开 Inspect View，把刚才那几秒里模型和程序的来回一层层剥开。",
      "展开第一条模型调用记录 ModelEvent。先看发进去的输入：消息列表里只有用户的原问，旁边挂着刚才那份 search_datasets 工具说明。再看模型的回复：它没有凭空猜帧率，而是返回了一条 tool_calls 请求——选了 search_datasets，把 keyword 填成 FineART，还附带了一个唯一的 id。程序给说明书、模型按约定格式提出调用请求，这就是 Function Calling，对应循环图里的“决策”和 Harness 里的“工具设计”。",
      "往下展开紧接着的 ToolEvent，这就是程序执行 run_tool 留下的记录。传入的词确实是 FineART，通过白名单校验后查库返回了 lerobot/FineART，对应的 fps 是 30，也就是每秒 30 帧——这就是循环图里的“行动”和“运行控制”。",
      "在这里特意停一下：这一刻，程序已经拿到 30 帧了，但模型还完全不知道。“程序查到了”不等于“模型看到了”，数据此时还停在程序这边，要靠下一轮调用送回模型眼前。",
      "再展开第二次 ModelEvent。把它的输入跟第一次对照着看，多出来的正是 messages.append 塞进去的两条消息：上一轮的查询请求，以及带着同一个编号的 tool 返回消息，里面装着 lerobot/FineART 和 30 fps。上一步行动的产出回到下一轮输入里，这就完成了“观察”和“上下文工程”。",
      "注意看两处细节：第一，tools 说明书依然原封不动留在输入里，程序并没有写死“查完一次就必须作答”，而是继续把选择权留给模型；第二，拿到 30 帧以后，模型不再申请工具、直接给出答复，程序记下 stop_reason=stop。记住把两件事分开核对：正常停下来只说明模型没再提请求，答得对不对仍要回到上面的 ToolEvent 逐字段对证。"
    ],
    "shots": [
      {
        "title": "快扫 agent.py 全貌",
        "cue": "VS Code · minimal-agent/agent.py（约 100 行）",
        "frame": "在 VS Code 打开 courseware/ch08/materials/minimal-agent/agent.py，自上而下快速扫过 TOOL（只暴露 keyword）、search_datasets（只读 SQLite + LIMIT 5）、run_tool（工具名与参数白名单校验）和 run（核心循环 + Recorder 落盘），不逐行细讲 HTTP 与 argparse。",
        "start": 0
      },
      {
        "title": "运行 Q2，核对第一次模型决策",
        "cue": "终端运行 Q2 → Inspect View ModelEvent #1",
        "frame": "在终端运行 Q2 命令，待输出 [完成] reason=stop 与 .eval 路径后，打开 Inspect View（uv run inspect view --log-dir lab-runs/ch08-minimal-agent/logs），进入最新日志的 Transcript，展开第 1 次 ModelEvent 的 Input、Tools 与 Output。",
        "start": 3
      },
      {
        "title": "核对工具执行与 30 fps 结果",
        "cue": "Inspect View · ToolEvent（FineART / 30.0）",
        "frame": "继续向下展开紧邻的 ToolEvent，先后指向函数名、参数 keyword=\"FineART\"、返回的 lerobot/FineART 与 fps: 30.0，停两秒强调结果此刻只在程序手里。",
        "start": 5
      },
      {
        "title": "核对第二次输入变化与正常结束",
        "cue": "Inspect View · ModelEvent #2 与 stop_reason",
        "frame": "展开第 2 次 ModelEvent，对比其 Input 与第 1 次的新增两条消息（assistant tool_calls + tool result），同时指出 tools 定义依然存在；最后看模型回复内容与元数据 stop_reason=stop。",
        "start": 7
      }
    ]
  },
  {
    "id": "8.2-5",
    "segment": "第四段 · 实操核对",
    "theme": "用 Q3 独立跑两次，在 Inspect View 对照多步自主运行",
    "screenType": "terminal",
    "sources": [
      {
        "id": "8.2-terminal-2",
        "label": "独立运行两次 Q3 与 Inspect 对照"
      }
    ],
    "points": "用同一段 agent.py 独立运行两次 Q3，在 Inspect View 里切换两份 .eval 日志：先核对 FineART 基准（aloha、30 fps）再核对候选字段；对照两次运行在同一任务下的选择异同；分开核对 stop_reason 与推荐依据；点出单表 LIMIT 5 静默截断与 max_turns 未送给模型的最小版本短板，自然回到关系图。",
    "supplement": "每次运行都会生成独立的 .eval 文件，彼此不共享历史。若现场某次触发 max_turns 截停，正好顺势印证刚才循环代码里“达上限在执行前截停”的硬门禁，再对照另一份正常结束的记录。",
    "status": "每次独立起步，最多 4 轮，对照两份 Inspect 日志",
    "promptKey": "Q3",
    "action": "在终端连续两次运行 Q3 命令（各自生成独立 .eval 日志），刷新 Inspect View 分别点开两份日志：先核对 FineART 基准（aloha / 30 fps）与候选记录，再对比两次运行在拿到候选后的不同选择或一致路径，最后核对 stop_reason 与 LIMIT 5 局限，切回 PPT 8.2-ppt-4（p07b）。",
    "paragraphs": [
      "刚才查 FineART 的帧率，一轮查询就够了。现在我们把问题加难一步，换一道一步查不完的题：我现在用的是 FineART，想换一份帧率更高的数据集试试。机器人类型要跟 FineART 一样，有推荐的吗？。我们把同一句话交给刚才那份 agent.py，在终端里独立跑两次——每次都是全新对话，上一题的结果不会带进来。",
      "跑完以后刷新 Inspect View，列表里多出了两份新的 .eval 日志。我们先点开第一份顺着轨迹看：第一步模型得先查出 FineART 自己的记录，拿到两个基准——机器人类型是 aloha，帧率是 30；紧接着它根据这个基准自己决定下一轮搜什么词去找候选。",
      "核对候选记录的时候有一个细节容易看混：数据集 ID 里带着 aloha，只能算检索线索；真正算不算符合要求，必须把同一条记录里的 robot_type 和 fps 放在一起核对，确认类型确实是 aloha、帧率严格大于 30 才算数。",
      "现在我们切到第二份日志对照着看，就能看到自动循环跑起来以后的特点：同一道题、同一份循环代码，哪怕先拿到了合格候选，模型下一步的做法也不固定——它可能觉得证据够了直接推荐，也可能继续换词补查更多候选，甚至在轮数用完时被 max_turns 硬叫停。程序只管校验执行和更新历史，具体走哪条路，是模型对着当前上下文自己选的。",
      "最后还是要坚持把两件事分开核对：程序为什么停下来，看日志里的 stop_reason；模型推荐得对不对，拿它给出的数据集 ID 回到 ToolEvent 里逐条对证。如果它某次把查回来的几份说成了“全部”，别忘了我们的最小工具里写死了 LIMIT 5 静默截断——每次最多只返回五行，整份快照里到底还有多少份合格记录，模型根本看不到。",
      "十几行循环已经能让模型自己多轮查证、自己决定继续查还是直接答，但也把最小版本的短板暴露得很清楚。下面我们回到 PPT 的关系图，对照真实产品的需求，把还缺的几块理清楚。"
    ]
  },
  {
    "id": "8.2-6",
    "segment": "第五段 · 走向产品",
    "theme": "对照真实产品需求，看最小 Harness 还缺什么",
    "screenType": "ppt",
    "sources": [
      {
        "id": "8.2-ppt-4",
        "label": "p07b",
        "pptId": "p07b"
      }
    ],
    "points": "回到开场关系图指认最小 Agent Harness 的循环与三项最小实现；对照真实产品的多条件检索需求（排名、统计与任务原文核对），依次指出工具、上下文、运行控制的缺口，并结合刚用过的 Inspect 日志顺势补出可观测性，收束最小实验、转入 8.3。",
    "supplement": "画面保持三项设计图，末步口播结合刚演示的 Inspect 日志顺势补上“可观测性”，自然承接 8.3 的四个工程关口。",
    "status": "4 步，依次回到关系图、工具、上下文、运行控制",
    "pptId": "p07b"
  }
];
