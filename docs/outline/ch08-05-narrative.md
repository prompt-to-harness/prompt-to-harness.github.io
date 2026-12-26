<a id="sdk-reuse"></a>

# 8.5 从手写 Loop 到 Agent SDK · 复用通用 Harness，聚焦业务定制

> 2026-12-25 · 本节已完成分镜、正式节源 [section-8.5.json](../../courseware/ch08/section-8.5.json)、4 页 PPT（[p28–p30, p27](../../courseware/ch08/index.html?mode=slides#p28)）、[参考源码](../../courseware/ch08/product-sdk/README.md)与本机 Inspect `.eval` 原档（端口 `7697`）。尚未试讲。

[第 8 课教学设计](ch08-discussion.md#sdk-reuse) · [承接 8.4 迭代验证](ch08-04-narrative.md#verify) · [核心分镜与内容源](#plan) · [素材与实测定位](#materials) · [参考与图表](#references)

## 一、本节目标与边界

**核心问题**　前面三节我们从零手写了 Agent Loop 与工具协议。真实做产品时，是不是每次都要从零造轮子？换用成熟的 Agent SDK 之后，哪些通用 Harness 能力可以直接复用，开发者又该把精力集中在哪些业务定制上？

**核心立意**　不同 Agent 产品背后的底层 Harness（循环调度、工具调用协议、消息历史回填、通用执行能力）有大量共通部分，完全可以共用。Agent SDK 把这套通用 Harness 底座封装起来，让开发者不再重复造轮子，而是把精力集中在真正有业务价值的定制化处理（业务口径、安全边界、运行审计与业务评测）上。

**组织原则**　**以 Inspect AI 运行回放与 VS Code 真代码为主（占 80% 以上画面），PPT 仅保留最后 2 页作对照收口与跨课衔接**，不靠 PPT 干讲概念。沿用 8.3 的同一道原题 [D15](../../courseware/ch07/materials/dataset/evals/queries.json#L233)（「摄像头最多的数据集有几个摄像头？」），用最小认知负担呈现最直接的对比冲击力。

**学完能做什么**　面对一个新的 Agent 产品需求，能判断哪些底层能力可以直接交由成熟 Agent SDK 复用、哪些安全边界与业务规则必须由自己定制；当 SDK 的默认通用行为（如撞轮数上限直接抛异常）不贴合业务时，能用 8.2–8.4 的 Harness 知识定位原因并决定如何定制。

**明确不讲**　不展开 OpenAI Agents SDK 的完整 API 生态（Handoffs、Guardrails、Sessions、Hosted Tools 等至多一句带过）；不做手写版与 SDK 版的 34 题全量打分对比；不讲 A02 历史试作（A/B/C 版）的演化过程；不在课堂上修改 14 行 `main.py` 去叠加末轮收口实现（保持零手写循环的干净形态，仅在口播中用 FineART 撞上限案例呼应 8.4）。

<a id="plan"></a>

## 二、核心分镜与内容源

- **画面节奏**：共 **5 镜**（1 次 `网页（Inspect）` + 2 次 `终端（VS Code）` + 2 页 `PPT`），整体约 8–9 分钟。
- **开篇策略**：不从概念引入，直接用 Inspect AI 展示“我们也用 SDK 做了一版 LeRobot 检索助手”的真实运行流程，再用 14 行代码制造反差、引出“通用 Harness 共用 + 业务定制”的核心结论。

| 镜号 | 画面类型 | 本镜目标 | 画面呈现内容 | 口播重点 |
| --- | --- | --- | --- | --- |
| **8.5-1** | `网页`（Inspect） | **开篇亮成品**：同一道摄像头题，看 SDK 版真实运行流程 | 在 Inspect View 打开 SDK 版运行 D15「摄像头最多的数据集有几个摄像头？」的真实记录（首次实验：4 轮、32.8 秒、完整答对）；依次扫过模型自己用 `sqlite3` 探表结构、查最大值、核对通道明细与最终答复 | 直接承接 8.3 原题，先看效果：同样能多步查库、核对口径并完整答对，底层换成了 OpenAI Agents SDK。抛出引子：“同样跑出这个效果，这次我们写了多少行 Agent 代码、专门开发了几个数据库工具？” |
| **8.5-2** | `终端`（VS Code） | **揭秘 14 行代码**：点破通用 Harness 是可以共用的 | 全屏展示 `products/lerobot-agent-arch02-e/main.py`（核心 `ask()` 仅 14 行：`Shell()` + `Agent(...)` + `Runner.run(...)`）；随后切一眼 `REQUIREMENT.md` 与 `support/prompt.py` | 揭示反差：零手写 Agent Loop、零自定义数据库查询工具，业务需求主要通过 `REQUIREMENT.md` 提示词表达。点破核心认知：**不同 Agent 产品背后的循环调度、工具协议、结果回填与通用 Shell 能力高度共通，完全可以交给成熟 SDK 共用** |
| **8.5-3** | `终端`（VS Code） | **看清业务定制**：有了通用底座，精力花在哪里 | 顺着左侧文件树快速点开两处：① `support/isolate.py`（`BINS` 白名单仅 `sqlite3/head/tail/grep/wc`、`sandbox-exec` 只读隔离、10 秒 / 64KB 截断）；② `support/limits.py` 与 `support/runtime.py`（模型配置、轮数上限、关闭默认远程追踪、本地审计钩子） | 讲清共用底座之后的真正工作量在**业务定制**：给了通用 Shell 就必须锁死只读沙箱与命令白名单；按业务接入模型与审计日志。**30 秒呼应 8.4**：口述 FineART 题（前 5 轮已拿到证据，但第 8 轮撞 SDK 默认 `MaxTurnsExceeded` 未交答）——SDK 提供的是通用默认行为，真要上线时，末轮收口、业务口径约束与业务评测仍需按 8.2–8.4 的原理做针对性定制 |
| **8.5-4** | `PPT`（`8.5-ppt-1`） | **一页对照收口**：手搭版 8.3 vs SDK 版 8.5 | 6 行分工对照表（Agent Loop / 工具调用协议 / 工具结果回填 / 数据库查询工具 / SQL 查询逻辑 / 业务需求表达：8.3 手搭版 vs 8.5 SDK 版），底部一句带走结论 | 凝练全节金句：**前面几节亲手搭一遍，是为了看透原理；实际工作中有了这些理解，就可以更放心地复用成熟 SDK 的通用 Harness，把精力集中在真正有业务价值的定制与评测上** |
| **8.5-5** | `PPT`（`8.5-ppt-2`） | **整课升维**：从通用 SDK 过渡到第 9 课 Coding Agent | 承接原 `8.4.4-12` 极简构图：标题一句话完成过渡；主体 80% 放 **Anthropic 官方长程 Agent 4 行表**；底部脚标：`验收门禁（1、3）+ 状态外置（2、4） → 下一课实战` | 30 秒轻快收束第 8 课并衔接第 9 课：既然通用 Harness 可以共用，那么“写代码开发产品”这件事本身，Codex 就是一套更强大的现成通用 Coding Agent Harness——下一课看怎样围绕自己的项目做好工程定制 |

<a id="materials"></a>

## 三、素材与实测定位

### 1. 代码来源（已封存）

- **参考分支与标签**：`codex/lerobot-sdk-e`（标签 `a02/pilot-04-sdk-shell`，提交 `9315985`），基于 `openai-agents` `0.27.0`。
- **目录**：`products/lerobot-agent-arch02-e/`
  - `main.py`（核心 `ask()` 14 行，课堂 `8.5-2` 主画面）
  - `REQUIREMENT.md`、`support/prompt.py`（业务需求直入提示词，课堂 `8.5-2` 辅画面）
  - `support/isolate.py`、`support/limits.py`、`support/runtime.py`（只读沙箱、命令白名单、追踪关闭与运行约束，课堂 `8.5-3` 画面）

### 2. 实验记录摘要（3 题 4 次有效 MiniMax-M4 实测）

| 题目 | 拿到足够证据 | 实际运行轮次 | 最终结果 | 课堂用途 |
| --- | --- | --- | --- | --- |
| **摄像头最多的数据集（D15）· 首次** | 第 2 轮 | 4 轮（32.8 秒） | 完整答对 | **`8.5-1` 主案例**（Inspect View 回放） |
| **FineART 同类型、更高帧率的数据集** | 第 4–5 轮 | 8 轮 | 已查到答案，撞 `MaxTurnsExceeded` 未交答 | **`8.5-3` 口播呼应 8.4**（说明 SDK 通用默认行为与业务定制边界，不展开日志） |
| 把杯子放到桌上的数据集 | 第 3 / 5 轮 | 8 轮 | 主答案正确，附加统计有误 | 备课核对依据，不出镜 |
| 摄像头题 · 第二次演示 | 第 2 / 4 轮 | 6 轮 | 主答案正确，附加解释有误 | 备课核对依据，不出镜 |

### 3. 已就绪入口与录前核对

- **Inspect `.eval` 原档（已转换并核验）**：已由原始公开运行日志转换生成至本机 `lab-runs/ch08/8.5-sdk/`（不入公开 git），并在 [tools/ch08-inspect.py](../../tools/ch08-inspect.py) 登记端口 `7697`：
  - `SDK-E-D15-MiniMax.eval`（4 轮、6 条命令、32.752s、14,721 tokens、`stop=final`）
  - `SDK-E-Q3-MiniMax.eval`（8 轮、8 条命令、49.726s、40,724 tokens、`stop=MaxTurnsExceeded`）
  - 录前启动命令：`uv run --locked python tools/ch08-inspect.py --port 7697`
- **参考源码（已收编公开目录）**：已从 `codex/lerobot-sdk-e` 提取干净参考实现至 [courseware/ch08/product-sdk/](../../courseware/ch08/product-sdk/README.md)（不含数据库、密钥与原档日志），并在 [bookmarks.json](../../courseware/ch08/bookmarks.json) 完成行号与 Inspect 事件书签登记。
- **课件与逐字稿入口**：[PPT 从 p28 开始](../../courseware/ch08/index.html?mode=slides#p28) · [逐字稿](../../courseware/ch08/speaker.html#p19sdk-step-1) · [素材清单](../../courseware/ch08/materials.html#section-8.5)。

<a id="references"></a>

## 四、外部参考原文

| 来源与原文链接 | 对应镜号 | 用途说明 |
| --- | --- | --- |
| [OpenAI Agents SDK · The Agent Loop](https://openai.github.io/openai-agents-python/running_agents/#the-agent-loop) | **8.5-2** / **8.5-3** | 官方对 `Runner.run` 循环机制与 `max_turns` 抛出 `MaxTurnsExceeded` 默认行为的说明 |
| [Anthropic · Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)（2025-11） | **8.5-5** | 文末「Future work」前的 **4 行官方总结表**（从原 `8.4.4-12` 顺延至此，作为第 8 课统一收束并衔接第 9 课） |
