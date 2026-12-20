# 第 8 课 · 知识实验指南（E）

> 2026-12-20 · [8.3 录前准备](#prep) · [8.3 离线核对](#offline) · 本文维护机制实验的依赖、观察点与交验证据。按[8.2 讲述顺序](../outline/ch08-02-narrative.md#route)取材，[录制案例](../outline/ch08-02-narrative.md#t2-cases)由讲师指定。实验只说明指定条件下的运行行为，产品另按[开发规程](lesson-8-agent-build.md)验收。

## 接到实验任务

真实实验遵守[统一模型与逐轮日志约定](lesson-8-agent-build.md#round-log)，使用 `MiniMax-M4`。[8.3 的 Kimi 网页演示](#prep)单独标明，不计入批量评测。每轮先保存输入和旧版本，逐文件记明改了什么、为什么改、怎样核对。即使只换配置，仍单建 `LOG.md`，关联实际请求和响应模型、运行日志、失败及重试记录。

1. 助手 Codex 先核对要解释的问题和已有证据。产品已有清晰的测试或轨迹时可以直接引用。需要单独观察机制、改变条件做对照时，再开 E 任务。
2. 按[工作树边界](lesson-8-agent-build.md#workspace)和[四要素提示词](lesson-8-agent-build.md#prompt)交给独立开发 Codex。写明 E 编号、只允许改变的条件、输入版本、观察点和停止条件。按输入就绪情况安排，各实验之间没有统一的先后顺序。
3. 实验代码和说明单独放在 `productbuild` 的 `products/lerobot-experiments/` 下。用到产品工具或轨迹时，指定可复现的版本和输入。不得改产品文件、共用可写日志或让产品依赖实验。
4. 开发 Codex 按任务交回，助手独立复核后按[交验格式](lesson-8-agent-build.md#review)单独汇报。实验待审或需要补证据，只影响依赖它的材料。涉及产品行为的疑点交给 P 核验。

**与 8.2 讲述对齐。** 派发前从[原问表](../../courseware/ch08/queries.json)取 E1–E5 的 Q2 或 E6 的 Q3，按[终端取值说明](#setup)核对完整文本。记录题号与源版本，连同原文交给实验方。实验代码无需读课件目录。

## E1–E5 · 从单次调用到最小循环

原阶段 1 是一个独立实验，E1–E5 是五个观察点。只取已通过 P0 的需求和只读数据的独立副本，真实调用时另需模型环境。可以先用模拟响应自测。无需产品 SPEC、网页、Workflow 工程或评测集。

| 观察点 | 增加的操作 | 停下来核对什么 |
| --- | --- | --- |
| E1 | 直接调用一次模型 | 不提供工具时，模型实际收到了什么、返回了什么 |
| E2 | 手动试查 coffee，再给 Q2 加一个可选工具 | 模型有没有提出请求，函数、参数和编号是什么。人工查询已完成，模型提出的查询尚未执行 |
| E3 | 手动执行请求 | 数据库实际返回什么。此时模型尚未收到结果 |
| E4 | 把结果交回模型 | 请求标识是否对应，消息历史与下一次输出怎样变化 |
| E5 | 从原问另起，自动循环 | 每轮请求、执行、回传和实际停止原因 |

8.2 用 Q2 查 FineART 的帧率。E2–E4 在同一次运行中沿工具请求编号核对两次模型输入。若模型没有请求工具，如实记录并跳过相应步骤。分别核对机制是否运行、回答能否被数据支持。不把这次使用的工具、提示词或观察到的错误预设为产品设计。

<a id="e6"></a>

## E6 · 同一段循环会怎样选择下一步？

8.2 的 E5 只读循环源码。E6 复用这段循环，单独编号，每次都从新对话开始。

**当前教学任务 · [Q3 推荐替代数据集](#q3)。** 同一条 FineART 记录足以回答 Q2，却只给出了 Q3 的筛选条件。用 `--loop-only` 从完整 Q3 独立运行多次，固定起始信息、快照、工具、模型和预算，不带入 Q2 的结果。先查模型何时收到 FineART 的机器人类型和帧率，再看它如何寻找候选。对齐决策前输入，定位共同路径或首次分歧。若继续查，核对新增了哪些符合条件的记录。

**实验验收。** 他人能从记录复原每次运行的路径，核实各次输入和条件是否可比，分别数清模型调用、工具请求和实际执行，指出首个分歧或确认没有分歧。回答正误和终止原因分别给出证据。若条件混杂、缺少回传或无法确认模型，记录缺口，不能用来解释选择差异。

**教学选材。** 展示动态路径需要同一循环下至少两条行动顺序或结构确有差异的真实记录。若仅有措辞、参数变化或程序超时，保留实验结论，另找证据。单次运行无法证明稳定性，也不能从记录推断模型内部的思考过程。讲师根据实测再定案例，录制时区分现场结果、历史回放与离线模拟。

## 按需补充的对照实验

8.3 用[教学版 M1 现场演示，再回看同题记录](#prep)。工具粒度和反馈内容可以另外做对照，结果独立于课堂演示与整批评测。

<a id="tool-granularity"></a>

### 工具粒度对照

[8.3 的工具设计](../outline/ch08-03-narrative.md#tool-design)借社区案例说明工具怎样分配工作。若要判断专用接口是否值得做，可以对照 `query(sql)` 与按数据集找候选、按 ID 读明细的工具。两边使用同一只读快照、底层能力、调用协议、返回限制、模型和预算，只变接口粒度。问题按[评测开发集](../../courseware/ch07/materials/dataset/evals/queries.json)原样取用。

记录每种方案的填参错误、实际调用、依据、交付、耗时和用量。两边没有差别也保留结果。若要验证工具描述的效果，另做一次只改说明的对照。实验代码放在 `productbuild` 的独立实验目录，不改产品和正式评测输入。

<a id="context-validation"></a>

### 反馈信息对照 · 待独立实验

[8.3 上下文工程](../outline/ch08-03-narrative.md#context-engineering)需要核实模型收到了什么。[8.4 行为分析](../outline/ch08-04-narrative.md#decision-clip)进一步追问，未决提示会不会影响下一步选择。

从同一个尚有未决项的决策时刻出发。固定用户问题、模型及配置、工具定义与实现、数据库、已完成的查证、可用动作和实际剩余预算。仅改变反馈中展示的信息。核对其他消息和历史里是否还保留了被省去的字段，避免模型从别处直接读到相同线索。

| 版本 | 提供给决策模型的反馈 | 希望核对的现象 |
| --- | --- | --- |
| A | “本次没有找到匹配项” | 是否在仍有未决项时申请结束 |
| B | 在 A 的基础上说明还有未判读记录 | 是否继续查证，接着查什么 |
| C | 在 B 的基础上补充已用词、未决范围和剩余预算 | 是否调整条件、检索词或查法，新增证据是否值得额外开销 |

先记录每组的第一项行动和参数，再追到程序实际执行、证据变化、停止与回答。三组如果采取了相同的合理行动，也要保留结果。若 C 有变化，只能先说明这组附加信息与行动差异的关系。要判断某个字段的作用，再单独改变该字段复核。一次对照不能说明稳定性。

这项对照独立准备，派发时再登记实验编号。8.2 的 E6 用最小循环观察路径差异，这里要验证的是产品中某项反馈设计。独立实验与产品首评分开，不改正式评测输入。

<a id="e7-e9"></a>
<a id="prep"></a>

## 8.3 · M1 录前准备与证据定位

对应 [8.3 分节稿的五段 22 镜、9 页 PPT](../outline/ch08-03-narrative.md#plan)，沿用[开发集 D15 原问](../../courseware/ch07/materials/dataset/evals/queries.json#L233)「摄像头最多的数据集有几个摄像头？」。先做[离线核对](#offline)，再按下表准备窗口。镜号对应分镜 ID 的末段，按[素材清单](../../courseware/ch08/materials.html#section-8.3)顺序播放。第三段按四关依次走 **7 → 21 → 6 → 10 → 22 → 9 → 11 → 23 → 12 → 24**，第四段依次为 **13 → 27 → 14–18**。

### 先分清三个窗口

| 窗口 | 定位与操作 | 录制边界 |
| --- | --- | --- |
| VS Code 主讲，[代码导读](../../courseware/ch08/materials/m-series/walkthrough/index.html#minimal) · 第 2 镜与第三段 | 从最小工具切到自包含目录 [courseware/ch08/product/](../../courseware/ch08/product/)：`agent.py → run`、同目录 [`tools_m1.py`](../../courseware/ch08/product/tools_m1.py)、[`context.py`](../../courseware/ch08/product/context.py)、[`database.py`](../../courseware/ch08/product/database.py)、[`trace.py`](../../courseware/ch08/product/trace.py) | `product/tools.py` 属于 M3。M1 的 `final` 始终为假，不向本轮消息追加 `FINAL_PROMPT`。后续版本的差异留到 8.4 |
| [产品页](http://127.0.0.1:8866/) · 第 13 镜 | 录前在仓库根目录执行 [Kimi 启动命令](../../courseware/ch08/materials/m-series/README.md#kimi)，确认教学版 M1 和页头 `kimi-k3.1-pro · high`。现场输入 D15 原问并点一次「查询」 | 提交会调用真实模型，可能产生费用。不要展示密钥或配置窗口。看「运行日志」和「最终回答」，如实说明这次查了什么、是否交付。若中断，说明当前停点后转第 27 镜 |
| Inspect View 主讲，备用[公开选段](../../courseware/ch08/materials/m-series/replay/index.html#start) · 第 27 镜及第 14–18 镜 | 2026-12-20，教学版 M1，MiniMax-M4 high，350 份快照，D15 五次独立复跑中的第三次。第 19 镜交验时可回看[最终回答](../../courseware/ch08/materials/m-series/replay/index.html#answer) | 先说明已切到另一条记录。按 f 聚焦单轮，j / k 切换。第 17 镜切 P11，再回第三轮 Summary。该记录来自命令行，`done` 代表交出正文。Kimi 现场页面只对应第 13 镜 |

**核对原档。** MiniMax 第三次实测的 `.eval` 文件 SHA-256 为 `a176a814f4739db113b7aba3eaf2d9d71b5f3e53f2236aa9ed0f30fb1d27613d`。在另一终端将 `M1_LOG_DIR` 指向仅含这份原档的本机目录，运行 `uv run --locked inspect view --log-dir "$M1_LOG_DIR" --port 7689`。核对任务 `ch08-M1`、样本 `D15`、三次模型请求、四次工具调用和一次 `done`。原档只在本机保留，没有原档时使用脱敏选段。

**分清其他记录。** 用 `uv run --locked inspect view --log-dir lab-runs/ch08/logs` 查现场新记录，实际查询和回答都可能不同。8.4 使用封存批次，M1-E01 的 D15 有四轮、七次查询。[M1-E01 的 D36 选段](../../courseware/ch08/materials/m-series/replay/d36.html#start)也留给 8.4。

### 用 MiniMax 第三次实测对齐回放的六个停点

第 27 镜从 API 的 REQUEST 切到 Summary。第 14 镜展开聚合行。第 15、16 镜在 Messages 展开 rows，下标从 0 开始，查看 `[22]` 和 `[23]` 的 ID 变化。第 17 镜切到[通道归类页](../../courseware/ch08/index.html?mode=slides&step=0#p12b)。第 18 镜回第三轮 Summary，再看 API 的 stop 和 done。下表链接供复看。

按模型请求数轮次，`1.2` 代表第 1 轮的第 2 条查询。看 `ToolEvent` 的结果，再用相同调用编号在下一次 `ModelEvent.call.request.messages` 中查找对应的工具消息。

| 停点 | 在原记录中找什么 | 画面保留什么 |
| --- | --- | --- |
| [27 · 首轮请求](../../courseware/ch08/materials/m-series/replay/index.html#start) | 原问、系统消息、工具定义和两次调用 | 模型拿到表的关联关系，自行选择先查 `datasets` |
| [14 · 统计范围](../../courseware/ch08/materials/m-series/replay/index.html#range) | `1.1` 的 `MAX`、`COUNT(*)` 和 `COUNT(n_cameras)`，`1.2` 的 `LIMIT 20` | 最大值 23，总数与非空数均为 350。第二条显示 20 行、`unseen=0`，只说明这条 SQL 返回的 20 行都已展示 |
| [15 · 下一步](../../courseware/ch08/materials/m-series/replay/index.html#ids) | 第二次请求中 `1.2` 的结果，第二轮的分组和明细查询 | 对照 `Voxel51/trex-dataset-23ep` 和 `zekaiwang/trex_dataset` 两个 ID，找到 `2.2` 的 `IN` 条件 |
| [16 · 跨表核对](../../courseware/ch08/materials/m-series/replay/index.html#details) | `2.1` 分组显示 23 对应两份，`2.2` 在 `cameras` 取回 46 条明细 | 按 `dataset_id` 对应两份数据，各 23 条。在第三次请求中确认明细已送达 |
| [17 · 解释数字](../../courseware/ch08/materials/m-series/replay/index.html#meaning) | 按 `camera` 名称归类 | 每份有 3 路常规视觉和 20 路触觉图像。此处只核实了两个 ID 的通道构成 |
| [18 · 正常交付](../../courseware/ch08/materials/m-series/replay/index.html#answer) | 第三轮没有新的工具调用，查看公开回复和 `done` | 最大值对应快照的通道计数。全库按常规视觉相机统计的最大值仍未确认 |

**第 17 镜录前备查。** 模型只查了快照，讲师可另读[原版数据集卡](https://huggingface.co/datasets/zekaiwang/trex_dataset#collection-setup)和[同源子集卡](https://huggingface.co/datasets/Voxel51/trex-dataset-23ep#source-data)，确认 20 路触觉图像来自 10 个指尖传感器各自的 `raw` 和 `deform` 两路输出。

**异常记录。** 查同目录 [`product/trace.py`](../../courseware/ch08/product/trace.py) 写入的补充事件。`no_public_reply` 保留请求、已有用量与失败原因，`no_tool_result` 列出没有对应结果的调用编号，`stopped` 说明停止原因。

<a id="offline"></a>

### 8.3-21（P4 第 4 步）· 工具离线交互单测

在 VS Code 集成终端切进 `courseware/ch08/product/` 启动交互式 Python，预加载数据库与 M1 工具（无需额外脚手架脚本）：

```sh
cd courseware/ch08/product
uv run --locked python -i -c "from app import ensure_db; ensure_db(); from tools_m1 import query, run_tool"
```

讲到 P4 第 4 步「接入模型前先单测」时，在终端依次执行（或用 VS Code `Shift+Enter` 逐条发送）四条交互用例，对照已知查询、`run_tool` 正常调用、缺参提示与越权拦截：

```python
# 1. 已知结果对数（预期 rows: [[350]]）
query("SELECT count(*) FROM datasets")

# 2. run_tool 成功案例（返回 SQL 与结果对象）
run_tool({"function": {"arguments": '{"sql": "SELECT count(*) FROM datasets"}'}}, lambda: False)

# 3. 故意漏传参数（提示参数应为仅含 sql 字符串的 JSON 对象）
run_tool({"function": {"arguments": "{}"}}, lambda: False)

# 4. 越权写操作拦截，再查行数确认数据库未改（预期抛出 Stop: 查询超出只读权限，行数仍为 [[350]]）
query("DELETE FROM datasets")
query("SELECT count(*) FROM datasets")["rows"]
```

### 第 09–12 镜的离线核对

从仓库根目录运行。第一段只读第 7 课快照，首次使用可能解压数据库。一次备好结果，录制时第 09 镜看错误处理，第 10 镜只揭开两行范围，无需打开数据库客户端。

```sh
uv run --locked python -B - <<'PY'
import sys
sys.path.insert(0, "courseware/ch08/product")
from tools_m1 import query, run_tool
from app import ensure_db
from database import Stop

ensure_db()
assert query("SELECT count(*) FROM datasets")["rows"] == [[350]]
print("快照", 350)
_, bad = run_tool({"function": {"arguments": "{}"}}, lambda: False)
assert "error" in bad
print("参数错误", bad["error"])
column = query("SELECT camera FROM datasets")
assert "no such column: camera" in column["error"]
print("普通错误", column["error"])
try:
    query("PRAGMA table_info(cameras)")
except Stop as error:
    assert str(error) == "查询超出只读权限"
    print("授权拒绝", error)
else:
    raise AssertionError("M1 应拒绝这次结构查询")

sql = """SELECT id, n_cameras
FROM datasets
ORDER BY n_cameras DESC, id"""
full, limited = query(sql), query(sql + " LIMIT 80")
assert full["rows"] == limited["rows"]
for result, expected in [(full, (80, 350, 270)), (limited, (80, 80, 0))]:
    actual = tuple(result[k] for k in ("shown", "total", "unseen"))
    assert actual == expected
    print("shown / total / unseen", *actual)
PY
```

再运行 `uv run --locked python -m unittest discover -s courseware/ch08/product -v`。`test_trace.py` 模拟回复并回读真实 Inspect 日志。第 11 镜只展示 M1 的末轮断言，第 12 镜可查看回复截断时留下的记录。测试沿用 D36 固定输入，仅验证覆盖到的分支。D15 第三次实测正常结束，未触发末轮上限。

### 讲解深度与原文切点

- **工具设计。** 8.3-7 看 `query(sql)` 定义与备选 `read_cameras` 分工，P4 用 `tools.png` + `aci.png` 双卡正面对比 `schedule_event`（封装固定步骤）与 `query(sql)`（放权组合查询），并强调接模型前先离线单测。MCP / Skill 与 Agent SDK 选型不在 8.3 展开。
- **上下文工程。** 8.3-6 看 `SYSTEM` 首轮地图，8.3-10 跑 `350 / 80 / 270` 与 `LIMIT 80` 离线对照，P5 用真实数字收束并由 LangChain 四分类彩图轻拓。第 17 镜（P8）用两个 ID 的通道明细解释答案口径。P3–P7 精简合并后的[7 张原文截图](../../courseware/ch08/materials/external/README.md)已登记，录前核对图文和跳转。
- **复盘**以本次证据能支持的结论为止。单次路径不当作标准答案。整批成绩、改动前后对照、M2 和 M3 的具体实现交给 8.4。

讲师查阅　[控制权与写操作隔离](../research/reports/第8课控制权边界与写操作隔离调研.md) · [工具设计](../research/reports/第8课Tool-Design与工具形态调研.md) · [上下文工程](../research/reports/第8课Context-Engineering与长任务上下文调研.md) · [可观测性与评测](../research/reports/第8课Trace可观测性与评测生态调研.md)。调研中的其他实现仅供理解设计选择。

<a id="experiments"></a>

## 交回与接续

每次保留实验编号与轮次、代码版本、复现方法、输入与对照条件、逐步输出、失败和未测项。真实运行、离线模拟和历史回放分开标注。完整日志与审核原件留在私有材料区，向[教学材料负责人](lesson-8-teaching.md#selection)提供经核对的片段位置、可说明的现象和局限。

### T2.2 · FineART 现场与极简 Agent 核对

**2026-12-19 更新。** 8.2 现场演示已完全切换至仓库内置的 [courseware/ch08/materials/minimal-agent/agent.py](../../courseware/ch08/materials/minimal-agent/agent.py) + Inspect View（详见同目录 [README.md](../../courseware/ch08/materials/minimal-agent/README.md) 与 [8.2 分节稿](../outline/ch08-02-narrative.md#terminal-launch)），旧版 `present.py` 终端分步脚本、`tools/ch08-backups/` 与 `courseware/ch08/terminal-output/*.txt` 静态文本备份已清理。录前用新脚本预跑 1 次 Q2 与 2 次 Q3，Inspect View 同目录自动留存 `.eval` 兜底日志。

| 分镜 | 现场入口 | Inspect View 核对重点 |
| --- | --- | --- |
| `8.2-4` | 仓库根目录运行 `minimal-agent/agent.py` 提问 Q2 | `ModelEvent #1`（决策）→ `ToolEvent`（行动，30 fps）→ `ModelEvent #2`（观察与 `stop_reason=stop`） |
| `8.2-5` | 仓库根目录独立运行两次 `minimal-agent/agent.py` 提问 Q3 | 切换两份 `.eval` 对照 FineART 基准、候选字段、路径异同、`stop_reason` 与 `LIMIT 5` 静默截断 |

**历史取材归档（旧版 `present.py` 实跑数据参考）。** 以下为 2026-12-15 换题阶段的原始实跑核对记录（原静态备份已随 8.2 切换清理，原始 JSONL 留存在私有区 `e-fineart-live-r1/runs/`）：

按[终端三段分镜](../outline/ch08-02-narrative.md#terminal-proposal)核对。2026-12-15 用 [P0 快照](lesson-8-agent-build.md#handoff)和同版实验代码实跑 Q2 三次、Q3 五次。23 次模型请求和回执均为 `MiniMax-M4`，共提出 46 项工具请求，实际执行 28 项。下表行号对应私有区 `e-fineart-live-r1/runs/` 下各运行编号的 JSONL。完整核对见该轮 `audit/verified.json` 和 `ANSWERS.md`。[录制记录由讲师指定](lesson-8-teaching.md#selection)。

| 运行 | 核对位置 | 观察与边界 |
| --- | --- | --- |
| Q2-01 至 03 | 第 2–3 行请求，第 4–5 行执行，第 6–7 行回传与答复 | 三次均查 `FineART` 一次，第二次模型调用才收到记录，均答出 30 fps |
| Q3-03、04 | 第 5 行返回 FineART，第 9 行返回 `aloha` 查询的五条记录，第 10 行对读第三次模型输入 | 仅重编工具请求编号后，两份输入相同。此时均已有三条合格候选，程序还允许调用模型两次，含本次。模型没有收到剩余额度 |
| Q3-03 | 第 11 行答复 | 推荐有字段依据，但将已见的三条说成快照中全部合格记录，独立查库有 18 条 |
| Q3-04 | 第 11 行提出三项请求，第 12–17 行依次执行，第 18 行一起回传，第 19 行答复 | 补查 `trossen`、`bimanual`、`mobile` 没有新增合格候选。推荐有字段依据，机器人具体构型仍需另核 |
| Q3-01、05 | 各自末两行 | 第四次模型回复仍请求工具。程序以 `max_turns` 停止，未执行新请求 |
| Q3-02 | 第 9–10 行 | 一次回复提出五项请求，超过单轮四项上限。程序拒绝整批，以 `invalid_call_count` 停止 |

Q3 五次中只有 03、04 正常结束，两次都推荐先试 `lerobot/aloha_mobile_cabinet`。结论限于这批实验。对读时分开检查停止原因、推荐依据和附加说明。旧题见[历史归档](#e6-archive)。

<a id="setup"></a>

## 8.2 实验复核备查（从分节稿下沉）

### 8.2 极简 Agent 运行命令（现行）

详见 [courseware/ch08/materials/minimal-agent/README.md](../../courseware/ch08/materials/minimal-agent/README.md) 与 [8.2 专项制作要求](../outline/ch08-02-narrative.md#terminal-launch)。在仓库根目录配置 `MINIMAX_API_KEY` 后直接运行：

- **Q2 单步运行**：`uv run python courseware/ch08/materials/minimal-agent/agent.py "FineART 这个数据集的帧率是多少？"`
- **Q3 多步对照**：`uv run python courseware/ch08/materials/minimal-agent/agent.py "我现在用的是 FineART，想换一份帧率更高的数据集试试。机器人类型要跟 FineART 一样，有推荐的吗？"`（独立运行两次）
- **Inspect View 查看轨迹**：`uv run inspect view --log-dir lab-runs/ch08-minimal-agent/logs`

<a id="e5"></a>
<a id="q3"></a>
<a id="data-check"></a>

### Q2 / 循环代码 / Q3 数据与代码核对要点

- **Q2 帧率**　350 条快照中，按 ID 片段查 `FineART` 只命中 `lerobot/FineART`，`robot_type` 为 `aloha`，帧率 30 fps。
- **Q3 推荐**　给出一条有依据的推荐即可。逐条核对推荐的 ID 是否实际回传，`robot_type` 是否为 `aloha`，`fps` 是否严格大于 30。工具只按 ID 片段查，一次最多返回五条。查 `aloha` 的前两条类型为空、帧率 25 fps，后三条 `lerobot/aloha_mobile_cabinet`、`lerobot/aloha_mobile_shrimp`、`lerobot/aloha_mobile_wipe_wine` 均为 `aloha`、50 fps。全库数量由独立核对得到，模型不能凭这五条断言查全。
- **核心循环代码核对**：[minimal-agent/agent.py](../../courseware/ch08/materials/minimal-agent/agent.py) 中 `messages = [{"role": "user", "content": question}]` → `for turn in range(1, max_turns + 1)` → `llm(payload)` → 无 `tool_calls` 时 `reason = "stop"` 退出 / `turn == max_turns` 时直接 `break`（最后一次新请求未执行）→ `run_tool(db, call)` 并将 `role="tool"` 消息追加回 `messages`。

<a id="experiment-to-product"></a>

### 六个实验观察点与产品的对应关系

实验与产品共用 350 条只读快照与 `MiniMax-M4`，工程上分别维护；产品从 P0 独立设计，不依赖实验代码。

| 实验与知识点 | 学员看懂的标准 | 产品侧要解决的问题 | 核验来源 |
| --- | --- | --- | --- |
| E1 单次调用 · 信息边界 | 区分原问条件与待查本地事实 | 首次请求保留目标、条件与答复规则 | P2、P4 首次输入 |
| E2 工具定义 · 行动选择 | 区分工具定义与模型请求，确认尚未查库 | 查属性/读原文/计算的接口划分与约束 | P2、P3、P4 请求 |
| E3 执行工具 · 权限与行动 | 找到校验与查库结果，确认模型未看到 | 只读范围、非法参数拒绝与结果准确 | P3 无模型测试、P4 |
| E4 回传结果 · 反馈 | 用 `tool_call_id` 对读前后两次输入 | 决定原文、已查范围、未决项如何回传 | P2、P4 原始与送达消息 |
| E5 自动循环 · 继续与停止 | 区分正常 `stop` 与 `max_turns` 截停 | 预算控制、异常处理与网页回看停止原因 | P4 可控测试与回放 |
| E6 路径对照 · 自主性与局限 | 定位共同输入下的首次分歧或共同路径 | 评估补查是否合理、影响范围与改动收益 | P4–P7 评测与复测 |

<a id="e6-archive"></a>

### 历史归档 · 不用于当前 FineART 题

- **旧 Q2、Q3**　旧 Q2 按 ID 升序取含 `aloha` 的前三条，旧 Q3 再比较第三条与同发布者首条的帧率。`e-terminal-live-r1` 留存一次旧 Q2 和五次旧 Q3。更早的 E1–E5 用 `productbuild` 提交 `cb611f7`，见 `e1-e5-r2/runs/live-01.jsonl` 第 2–3 行（E1）、4–10 行（E2–E4）、11–17 行（E5）。**已撤回的 `stage-1-r1` 禁用。**
- **E6 旧题 `shrimp`**　核对 `lerobot/aloha_mobile_shrimp`（50 fps）与 `lerobot/FineART`（30 fps），差 20 fps。用 `e6-r1/submitted/agent.py` 冻结版，四轮共 12 次正常停止，11 次完整答对，32 次模型调用、21 次工具执行。第 1、3 轮 A 组第 10 行仅重编请求编号后输入一致，第 11 行分别选择补查 `lerobot/` 与说明证据不足。第 3 轮 C 组第 3–10 行可复核同轮两个请求依次执行、一起回传。第 4 轮 A、B、C 三组分别查 2、1、0 次。见 `e6-r2-r4/REPORT.md` 和 `compare.txt`。

**旧题改变起始证据的对照方法**

1. **运行前固定条件。** 相同的任务、代码版本、只读快照、工具定义与实现、模型、超时和轮次上限。仅改变起始信息，A、B、C 分别给出空白、部分和完整的快照摘录。独立核对摘录与答案依据，保存完整输入。不给出行动顺序，不强制调用工具。
2. **逐组运行。** 使用实验目录 `minimal-agent/` 中 `agent.py --loop-only`，沿用 E5 的消息处理和退出规则。每组单独记录全部模型输入输出、工具请求和执行结果、回传内容、最终答案、停止原因及用量。保留相同路径、失败和中止，重试另编号。
3. **逐个决定做对照。** 先核对每轮实际可见的消息，再找出模型第一次选择不同动作的位置。区分直接回答、发出请求、回传后继续查询以及程序限制引起的退出。若讲反馈怎样影响下一步，追查后续参数或回答中引用的值最早何时出现、何时送入模型。最后单独查证回答。
