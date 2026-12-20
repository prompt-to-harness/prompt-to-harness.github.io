<a id="agent-mechanism"></a>

# 8.2 备课讲述 · Agent Loop 是 Agent Harness 的核心逻辑

> 2026-12-19 · [核心分镜与内容源](#ch08-82-ppt)是本节出镜顺序、画面定位和逐字稿目录的唯一来源。全程使用仓库内置的 [minimal-agent/agent.py](../../courseware/ch08/materials/minimal-agent/agent.py) 与 Inspect View（替代旧版 `present.py` 终端分步脚本与静态文本备份），尚未试讲。

[第 8 课备课入口](ch08-discussion.md#teaching) · [目标与边界](#t2-design) · [五段六镜](#route) · [专项制作要求](#recording-proposal)

[开场 PPT](../../courseware/ch08/index.html?mode=slides&step=0#p03ea) · [循环代码 PPT](../../courseware/ch08/index.html?mode=slides&step=0#p03g) · [逐字稿](../../courseware/ch08/speaker.html#p03ea-step-1) · [实操入口](../../courseware/ch08/materials.html?story=8.2-4) · [独立阅读](../../courseware/ch08/index.html?mode=scroll#p03ea)

<a id="design"></a>
<a id="t2-design"></a>

## 一、本节目标与边界

- **明确 AI Coding 视角下的学习动机。** 实际开发中，我们可以把需求和数据库直接交给 Codex 去设计和实现 Agent。但当 Codex 交回一份方案、或者 Agent 跑偏时，开发者凭什么判断设计是否合理、该让它查哪里？本节先把 Agent 缩小到最简形式，看清它怎样运转，为后续审查方案和排查问题建立坐标系。
- **承接 8.1 的 Agent Harness。** [上节结尾](ch08-01-narrative.md#ch08-81-ppt)立起了 Agent Harness 的框架并留下疑问：在一次具体查询里，这套机制怎样运转？本节先在 PPT 上拆清 Agent Loop 的三步闭环与几行核心循环代码，再用仓库内置的极简 `agent.py` 真机跑通 Q2 与 Q3，并在 Inspect View 中逐事件核对每轮输入、工具执行与返回。
- **讲清核心关系。** Agent Harness 是支持和约束模型自主行动的运行框架。它的核心逻辑是 Agent Loop（Agent 循环）。模型根据当前信息选择下一步，程序检查请求、执行工具并把结果送回模型，模型据此再次选择。把循环、只读查询工具、消息历史和退出规则放在一起，就构成了本节的最小 Harness。
- **学员能做什么（学习深度边界）。** 不要求背诵循环代码。换一段陌生的 Agent 实现或运行记录，能回答三个判断问题：① 下一步行动是谁选的？② 模型做选择前实际看到了什么？③ 程序怎样执行、限制或拒绝这个选择？能分开解释循环为何停止、证据能否支持答复，并说出回到真实产品检索需求还缺什么。
- **讲到哪里就停（两条顺序的边界）。** 讲师演示机制，学员能读懂并用于判断即可。知识讲解从最小实验起步，产品开发从真实需求和数据起步，两者代码独立，8.3 不拿最小实验代码硬改。[8.3](ch08-03-narrative.md)带着本节建立的判断依据，从需求和数据重新出发，与 Codex 讨论、审查并实现检索助手的工具、上下文、运行控制与可观测性，[8.4](ch08-04-narrative.md)再用产品记录判断实际效果。

<a id="walkthrough"></a>
<a id="ch08-82-ppt"></a>
<a id="route"></a>
<a id="t2-cases"></a>

## 二、核心分镜与内容源

分镜按教学意图编号。本节由 4 页 PPT 与 2 段实操（`minimal-agent/agent.py` + Inspect View）组成。下表由 `courseware/ch08/tools/sync-storyboard.py` 读取。

<!-- storyboard:start section=8.2 -->
| 分镜 ID | 讲述段（目录） | 分镜主题（本条讲什么） | 画面类型 | 对应内容源 | 要点展开 | 补充说明（非出镜完整逻辑） | 状态与备注 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `8.2-1` | 第一段 · 核心关系 | Agent Loop 是 Agent Harness 的核心逻辑 | `PPT` | `8.2-ppt-1`（`p03ea`） | 承接 8.1 的 Agent Harness，顺着图先指清左侧 Agent Loop（决策→行动→观察→再选下一步）与右侧三项支持约束的关系，再聚焦左圈讲明 AI Coding 视角下的学习目的——真实开发可交给 Codex，先拆懂最小版本是为了审查方案、定位问题。 | 第 1 步认清循环和三项支持约束。第 2 步聚焦左圈，呼应第 2 课的“一句话，几次请求”，指向 OpenAI 原文，追问工具结果怎样回到模型。 | 2 步，关系图在第五段复用 |
| `8.2-2` | 第二段 · 理解循环 | 模型收到工具反馈后可以再次选择 | `PPT` | `8.2-ppt-2`（`p03f`） | 站在第 7 课基础上直接看完整闭环：用查 FineART 帧率拆开一次来回，点透“用户只提一次问题，程序可以多次调用模型”。对比第 7 课程序写死查库，点出 Agent 的关键差异——模型自己**决策**提请求、程序执行**行动**拿到记录（此时模型还看不到）、程序更新上下文再调模型形成**观察**并再次选择。 | 沿 Q2 追踪 30 fps。行动时结果先回到程序，观察时第 2 次调用才带上这个数值。随后翻到循环代码页。 | 5 步，讲完翻至循环代码页 |
| `8.2-3` | 第三段 · 循环代码 | 九行伪代码看懂最小 Agent Harness | `PPT` | `8.2-ppt-3`（`p03g`） | 从精简版 `minimal-agent/agent.py` 拆出核心 `for` 循环，13 步展开：决策（`llm(messages, tools=[TOOL])` 与无 `tool_calls` 正常 `stop`）→ 行动与运行控制（用 range(max_turns) 限制轮数、`run_tool` 校验并执行请求）→ 观察与上下文（请求和工具结果追加回 `messages` 再进下一轮）→ 合拢定名最小 Agent Harness，归纳三个审查问题 → 用九步展示 FineART 查询中 messages 的变化。 | 教学伪代码隐藏接口格式，省略末轮工具检查、`Recorder` 与计时代码，完整可运行版就在 `courseware/ch08/materials/minimal-agent/agent.py`。讲完直接切到 VS Code 与终端跑真机并用 Inspect View 核对。 | 13 步，讲完切终端跑 Q2 与 Inspect View |
| `8.2-4` | 第四段 · 实操核对 | 用 Q2 跑通最小 Agent，在 Inspect View 核对一次完整往返 | `终端` | `8.2-terminal-1`（运行 Q2 与 Inspect View） | 4 镜推进：快扫 agent.py 全貌 → 运行 Q2，核对第一次模型决策 → 核对工具执行与 30 fps 结果 → 核对第二次输入变化与正常结束，把刚拆过的循环代码与真实运行记录一一对上。 | 全程使用仓库内置的 `courseware/ch08/materials/minimal-agent/agent.py` 与 `uv run inspect view`。若现场网络异常或模型未调工具，先如实说明现场停点，再打开课前在同目录跑出的 `.eval` 日志继续核对。 | 核对单步闭环的两次 ModelEvent 与一次 ToolEvent |
| `8.2-5` | 第四段 · 实操核对 | 用 Q3 独立跑两次，在 Inspect View 对照多步自主运行 | `终端` | `8.2-terminal-2`（独立运行两次 Q3 与 Inspect 对照） | 用同一段 `agent.py` 独立运行两次 Q3，在 Inspect View 里切换两份 `.eval` 日志：先核对 FineART 基准（`aloha`、30 fps）再核对候选字段；对照两次运行在同一任务下的选择异同；分开核对 `stop_reason` 与推荐依据；点出单表 `LIMIT 5` 静默截断的最小版本短板，自然回到关系图。 | 每次运行都会生成独立的 `.eval` 文件，彼此不共享历史。若现场某次触发 `max_turns` 截停，回指源码中的末轮判断，再对照另一份正常结束的记录。 | 每次独立起步，最多 4 轮，对照两份 Inspect 日志 |
| `8.2-6` | 第五段 · 走向产品 | 对照真实产品需求，看最小 Harness 还缺什么 | `PPT` | `8.2-ppt-4`（`p07b`） | 回到开场关系图指认最小 Agent Harness 的循环与三项最小实现；对照真实产品的多条件检索需求（排名、统计与任务原文核对），依次指出工具、上下文、运行控制的缺口，并结合刚用过的 Inspect 日志顺势补出可观测性，收束最小实验、转入 8.3。 | 画面保持三项设计图，末步口播结合刚演示的 Inspect 日志顺势补上“可观测性”，自然承接 8.3 的四个工程关口。 | 4 步，依次回到关系图、工具、上下文、运行控制 |
<!-- storyboard:end -->

<a id="recording-proposal"></a>

## 三、专项制作要求

[三张开场与机制图](#loop-overview) · [极简 Agent 运行与 Inspect 准备](#terminal-launch) · [实操停点与异常处理](#terminal-proposal) · [回到关系图](#loop-recap) · [录制与独立阅读](#reading-order)

<a id="opening"></a>
<a id="loop-overview"></a>
<a id="three-ideas"></a>

### 三张图完成“概念 → 往返 → 代码”三级推进

1. **[关系图（p03ea）](../../courseware/ch08/index.html?mode=slides&step=0#p03ea)**：第 1 步全亮指认外框 Agent Harness、左侧 Agent Loop 与右侧三项支持约束；第 2 步聚焦左圈，呼应第 2 课“一句话，几次请求”。指向页底的 [OpenAI 循环原图所在文章](https://openai.com/zh-Hans-CN/index/unrolling-the-codex-agent-loop/)，从使用 Codex 转到开发检索助手，追问工具调用后那根回到模型的箭头里，程序做了什么。
2. **[循环图（p03f）](../../courseware/ch08/index.html?mode=slides&step=0#p03f)**：气泡复用 Q2 原问。用户只问一次，程序两次调用模型。用右方向键依次推进「决策」「行动」「观察」，左方向键可逐步回看，先看模型提出查询请求，再看 30 fps 沿绿色箭头回到程序，最后看同一数值随第 2 次调用进入模型输入。
3. **[循环代码页（p03g）](../../courseware/ch08/index.html?mode=slides&step=0#p03g)**：直接从 [agent.py](../../courseware/ch08/materials/minimal-agent/agent.py) 提炼核心循环，略去日志、计时和末轮工具检查，左栏代码、右栏三卡分步高亮——决策（紫）→ 行动与运行控制（绿/橙红，用 range(max_turns) 限制轮数）→ 观察与上下文（暖棕）→ 合拢定名最小 Harness → 用 FineART 查询示例联动代码和消息历史，两次模型回复和工具结果都先单独展示，再追加到消息历史，第二轮调用时模型才读到工具结果。

| 认知 | 在循环图与代码页指哪里 | 学员要能说清什么 |
| --- | --- | --- |
| **决策（Decision）** | 紫色模型节点 / `llm(messages, tools=[TOOL])` 与无 `tool_calls` 退出 | 模型根据 `messages` 与 `[TOOL]` 决定继续查还是直接答；循环里不写死下一步查什么 |
| **行动（Action）** | 绿色查询分支 / `run_tool(call)` 与 range(max_turns) | 程序限制循环轮数，校验通过后用只读工具 执行查询；结果先回到程序手里 |
| **观察（Observation）** | 橙色回线 / `messages.append(...)` 回到下一轮模型调用 | 程序把请求和带 `tool_call_id` 的工具结果追加回历史，下一轮调用才真正进入模型视野 |

<a id="terminal-launch"></a>

### 极简 Agent 运行与 Inspect View 准备

- **代码与数据位置。** 直接使用仓库内置的 [courseware/ch08/materials/minimal-agent/agent.py](../../courseware/ch08/materials/minimal-agent/agent.py)（约 100 行，详见同目录 [README.md](../../courseware/ch08/materials/minimal-agent/README.md)）。首次运行自动解压第 7 课只读数据库 `courseware/ch07/materials/dataset/lerobot.db.gz` 到 `lab-runs/ch08-minimal-agent/lerobot.db`，日志自动写入 `lab-runs/ch08-minimal-agent/logs/`（已在 `.gitignore` 忽略）。
- **录前环境。** 在仓库根目录的终端里配置 `MINIMAX_API_KEY`（或 `LLM_API_KEY`），默认模型为 `MiniMax-M4`（避免在镜头中暴露密钥）。录前先预跑 1 次 Q2 与 2 次 Q3 留作同目录课前 `.eval` 兜底日志，并预先确认 `uv run inspect view --log-dir lab-runs/ch08-minimal-agent/logs` 可在浏览器正常打开。

| 实操入口 | 仓库根目录命令 | Inspect View 核对重点 |
| --- | --- | --- |
| [Q2 单步闭环](../../courseware/ch08/materials.html?story=8.2-4) | `uv run python courseware/ch08/materials/minimal-agent/agent.py "FineART 这个数据集的帧率是多少？"` | `ModelEvent #1`（只有原问 + `tools`，发出 `tool_calls`）→ `ToolEvent`（`lerobot/FineART`、`fps=30.0`）→ `ModelEvent #2`（新增两条消息、`tools` 仍在、`stop_reason=stop`） |
| [Q3 多步对照](../../courseware/ch08/materials.html?story=8.2-5) | `uv run python courseware/ch08/materials/minimal-agent/agent.py "我现在用的是 FineART，想换一份帧率更高的数据集试试。机器人类型要跟 FineART 一样，有推荐的吗？"`（独立跑两次） | 切换两份 `.eval`：核对 FineART 基准（`aloha`、30 fps）与候选记录、观察选择异同、分开核对 `stop_reason` 与推荐依据、指出 `LIMIT 5` 静默截断短板 |

<a id="terminal-proposal"></a>

### 实操停点与异常处理

**Q2 单步闭环（4 镜画面定位表）：**

| 停点 | 镜号与标题 | 画面与代码/终端定位 | 这一镜要看清什么 |
| --- | --- | --- | --- |
| Q2（8.2-4） | ① 快扫 agent.py 全貌 | VS Code · `minimal-agent/agent.py`（约 100 行） | 只认三处：`TOOL` 只开放 `keyword` 藏住 `db`、`run_tool` 做白名单校验、`run` 就是刚才的循环加日志落盘 |
| Q2（8.2-4） | ② 运行 Q2，核对第一次模型决策 | 终端运行 Q2 → Inspect View `ModelEvent #1` | 首轮输入只有原问与 `tools`；模型通过 Function Calling 主动返回 `tool_calls`（决策） |
| Q2（8.2-4） | ③ 核对工具执行与 30 fps 结果 | Inspect View · `ToolEvent`（FineART / 30.0） | 核对 `tool_call_id`、数据集 ID 与 `fps=30`，强调“程序查到了 ≠ 模型看到了” |
| Q2（8.2-4） | ④ 核对第二次输入变化与正常结束 | Inspect View · `ModelEvent #2` 与 `stop_reason` | 输入新增 `assistant` 请求与 `tool` 返回（观察/上下文）；`tools` 仍在；分开核对 `stop` 与证据 |

**Q3 多步对照与现场异常兜底。** 两次运行各自生成独立 `.eval` 文件，绝不把两次运行拼成一次讲。若现场某次运行触发 `max_turns`，回指源码中的末轮判断，并如实说明未生成最终回答；若遇到网络异常、模型未调工具或需要对照更清晰的路径差异，先说明现场停点，再在 Inspect View 里切到课前同命令跑出的 `.eval` 日志继续核对。

<a id="loop-recap"></a>
<a id="mechanism-to-harness"></a>

### [回到关系图（p07b）](../../courseware/ch08/index.html?mode=slides&step=0#p07b)，把四个关口交给 8.3

| 画面 | 从最小实验带回来什么 | 回到真实产品检索需求要追问什么 |
| --- | --- | --- |
| 关系图 | 循环代码与 Inspect 轨迹完整走通了决策、行动、观察与再选下一步 | 把轮数翻倍，单表 `LIMIT 5` 最小工具能完成排名、统计和任务原文核对吗？ |
| 工具 | 只能按 ID 片段查 `datasets` 单表，最多返回 5 行且静默截断 | 怎样从真实任务目标反推工具能力与返回契约？ |
| 上下文 | 请求和工具结果追加回 `messages`，但工具没有说明还有多少条未展示 | 截断或未查完时，下一轮怎样看到已查范围和未查部分？ |
| 运行控制（+可观测性） | 白名单校验参数、锁死只读 `db`、限制轮数上限，并用 Inspect 记录每轮事件 | 哪些约束必须写死在程序里？怎样让 Trace 从 V0 起就完整可查？ |

进入 [8.3](ch08-03-narrative.md) 后，不再拿不到一百行的最小实验代码硬改，而是回到真实的多条件自然语言检索需求与只读数据结构，在控制权边界、工具设计、上下文工程与可观测性四个关口与 Codex 讨论并审查方案。

<a id="reading-order"></a>
<a id="depth"></a>

### 录制、逐字稿与独立阅读衔接

- **录制。** PPT 出镜 `p03ea`、`p03f`、`p03g`、`p07b` 四页，中间切 VS Code / 终端 / Inspect View 完成 Q2 与 Q3 实操，无须额外 `productbuild` 工作树或独立回放脚本。
- **逐字稿与素材页。** 目录按五段六镜组织；`8.2-4` 与 `8.2-5` 的可复制命令、原问与逐镜说明均集中在 [素材清单](../../courseware/ch08/materials.html#section-8.2)。
- **独立阅读。** 复用同一套四页 PPT；阅读模式下 `p03g` 末帧直接展示完整高亮循环代码与 Q2/Q3 运行命令，学员可按仓库内置的 `agent.py` 自行复现并用 Inspect View 查看调用轨迹。
