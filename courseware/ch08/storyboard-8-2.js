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
    "supplement": "第 1 步认清循环和三项支持约束。第 2 步聚焦左圈，呼应第 2 课的“一句话，几次请求”，指向 OpenAI 原文，追问工具结果怎样回到模型。",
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
    "supplement": "沿 Q2 追踪 30 fps。行动时结果先回到程序，观察时第 2 次调用才带上这个数值。随后翻到循环代码页。",
    "status": "5 步，讲完翻至循环代码页",
    "pptId": "p03f"
  },
  {
    "id": "8.2-3",
    "segment": "第三段 · 循环代码",
    "theme": "九行伪代码看懂最小 Agent Harness",
    "screenType": "ppt",
    "sources": [
      {
        "id": "8.2-ppt-3",
        "label": "p03g",
        "pptId": "p03g"
      }
    ],
    "points": "从精简版 minimal-agent/agent.py 拆出核心 for 循环，13 步展开：决策（llm(messages, tools=[TOOL]) 与无 tool_calls 正常 stop）→ 行动与运行控制（用 range(max_turns) 限制轮数、run_tool 校验并执行请求）→ 观察与上下文（请求和工具结果追加回 messages 再进下一轮）→ 合拢定名最小 Agent Harness，归纳三个审查问题 → 用九步展示 FineART 查询中 messages 的变化。",
    "supplement": "教学伪代码隐藏接口格式，省略末轮工具检查、Recorder 与计时代码，完整可运行版就在 courseware/ch08/materials/minimal-agent/agent.py。讲完直接切到 VS Code 与终端跑真机并用 Inspect View 核对。",
    "status": "13 步，讲完切终端跑 Q2 与 Inspect View",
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
      "切到 VS Code，看看完整的 agent.py。整个文件一百行左右，旁边还有个小模块，负责把调用过程记成 Inspect 日志。我们不逐行读，挑三个地方看。",
      "先看 search_datasets。这个函数要传两个参数，数据库 db 和检索词 keyword。可往上看，给模型的 TOOL 里只有 keyword。用哪个库，程序已经定好了。这个库只读，每次最多返回五行。",
      "第二处是 run_tool。假如模型自己加个 db 参数呢？这里会返回一条错误提示，根本走不到查库那一步。工具名不对也一样。检查通过了，程序才会用自己指定的库和模型给的检索词去查。最后看 run，跟刚才的伪代码比，这里还多了一个判断。到了最后一轮，模型再提查询请求，程序就停了。因为查完也没有下一轮能把结果送回去了。",
      "我们在终端里跑一下。FineART 这个数据集的帧率是多少？ 看这里，reason 是 stop，下面是回答和 .eval 日志的路径。打开 Inspect View，看看刚才发生了什么。",
      "展开第一条 ModelEvent。输入里只有一条用户消息，旁边是 search_datasets 的工具说明。再看回复里的 tool_calls，模型选了这个工具，keyword 填的是 FineART。像这样，程序给出工具说明，模型按约定的格式提出调用请求，就叫 Function Calling。留意这个请求的 id，待会儿还要用它。",
      "往下看 ToolEvent。程序拿 FineART 去查，返回了 lerobot/FineART 这条记录，fps 是 30。这就对应图上那条绿色的返回箭头。",
      "到这儿能确认程序查到了。那怎么知道模型也看到了？",
      "展开第二条 ModelEvent，看输入。比第一次多了两条消息，前一条是模型的查询请求，后一条是工具返回的结果。把 tool_call_id 跟刚才的请求编号对一下，能对上。再看内容，lerobot/FineART，30 fps，也在这里。",
      "再看一眼，tools 还在。程序没规定查一次就得回答，模型可以接着查。这次它直接给出了答案，没再提工具请求，所以日志里记的是 stop。至于帧率答得对不对，还得回头跟 ToolEvent 里的数对一下。"
    ],
    "shots": [
      {
        "title": "快扫 agent.py 全貌",
        "cue": "VS Code · minimal-agent/agent.py（约 100 行）",
        "frame": "在 VS Code 打开 courseware/ch08/materials/minimal-agent/agent.py，自上而下快速扫过 TOOL（只暴露 keyword）、search_datasets（只读 SQLite + LIMIT 5）、run_tool（工具名与参数白名单校验）和 run（指一下 if turn == max_turns，再看 Recorder 落盘），不逐行细讲 HTTP 与 argparse。",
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
    "points": "用同一段 agent.py 独立运行两次 Q3，在 Inspect View 里切换两份 .eval 日志：先核对 FineART 基准（aloha、30 fps）再核对候选字段；对照两次运行在同一任务下的选择异同；分开核对 stop_reason 与推荐依据；点出单表 LIMIT 5 静默截断的最小版本短板，自然回到关系图。",
    "supplement": "每次运行都会生成独立的 .eval 文件，彼此不共享历史。若现场某次触发 max_turns 截停，回指源码中的末轮判断，再对照另一份正常结束的记录。",
    "status": "每次独立起步，最多 4 轮，对照两份 Inspect 日志",
    "promptKey": "Q3",
    "action": "在终端连续两次运行 Q3 命令（各自生成独立 .eval 日志），刷新 Inspect View 分别点开两份日志：先核对 FineART 基准（aloha / 30 fps）与候选记录，再对比两次运行在拿到候选后的不同选择或一致路径，最后核对 stop_reason 与 LIMIT 5 局限，切回 PPT 8.2-ppt-4（p07b）。",
    "paragraphs": [
      "刚才查一次就拿到了帧率。现在换个问法。我现在用的是 FineART，想换一份帧率更高的数据集试试。机器人类型要跟 FineART 一样，有推荐的吗？ 同一个问题，我们用刚才的 agent.py 独立跑两次。每次都从头开始，上一题查到的帧率也不会带过来。",
      "刷新 Inspect View，先打开第一份日志。找一下 FineART 这条记录，机器人类型是 aloha，帧率是每秒 30 帧。记住这两个条件，再看模型用了什么词去找候选。",
      "核对候选记录的时候有一个细节容易看混：数据集 ID 里带着 aloha，只能算检索线索；真正算不算符合要求，必须把同一条记录里的 robot_type 和 fps 放在一起核对，确认类型确实是 aloha、帧率严格大于 30 才算数。",
      "再打开第二份日志，对照着看。两次用的检索词一样吗？拿到合适的候选以后，是直接推荐，还是又换了个词接着查？两次也可能走得一样。怎么知道这一步是谁选的？看看每一轮模型发回来的请求，再对照程序实际执行的查询。",
      "最后看这次运行的 stop_reason。是模型没再提请求，还是四轮用完了，程序叫停了？再拿推荐的数据集 ID 回到 ToolEvent，逐条核对。还有个地方得小心。代码里写了 LIMIT 5，一次最多返回五条，工具也没说后面还有没有。哪怕这五条都符合要求，也不能说整个库里就这五条。",
      "好，我们回到刚才那张图。要拿这个小程序去做真正的检索助手，还缺什么？"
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
