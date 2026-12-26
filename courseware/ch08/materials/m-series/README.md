# 8.3、8.4 备课材料 · LeRobot 检索助手 M1 → M2 → M3 → M4

2026-12-26 · 讲师备课用，尚未试讲。[实现说明](implementation.md) · [34 题逐题对照](evaluation.md) · [备课案例](cases.md) · [逐题数据](results.csv)

所有可运行代码（M1 至 M4 循环、工具、只读快照、网页服务、Inspect 记录器与单测）均已统一收拢在自包含目录 [courseware/ch08/product/](../../product/) 下，无需还原脚本或跨目录导入；本目录保留静态导读、回放选段与 8.4 评测记录。

## 运行教学版

**[8.3 分节稿](../../../../docs/outline/ch08-03-narrative.md#plan)用教学版 M1 和[开发集 D15 原问](../../../ch07/materials/dataset/evals/queries.json#L233)「摄像头最多的数据集有几个摄像头？」** 先在 VS Code 审查 [product/](../../product/) 源码，[代码导读](walkthrough/index.html)供定位和离线核对。第四段先看 Kimi 现场答题，再切到 MiniMax 的一份既有记录拆解。

<a id="kimi"></a>

### 8.3-13 · 启动 Kimi 网页演示

录前在本机配置 `KIMI_API_KEY`，不展示密钥。课件默认启动 8866，可直接打开下方产品页。仅在没有启动课件、需单独演示 M1 时从仓库根目录运行以下命令。

```sh
(
  unset MINIMAX_API_KEY
  export LLM_API_KEY="${KIMI_API_KEY:?请先在本机配置 KIMI_API_KEY}"
  export LLM_BASE_URL=https://api.moonshot.cn/v1
  export LLM_MODEL=kimi-k3.1-pro
  export LLM_REASONING_EFFORT=high
  uv run --locked python courseware/ch08/product/run.py M1 --web
)
```

打开[本机产品页](http://127.0.0.1:8866/)，确认页头显示 `kimi-k3.1-pro · high`。输入 D15 原问，点一次「查询」会调用真实模型，可能产生费用。看「运行日志」和「最终回答」，以当次路径、证据和交付状态为准。若中断，说明页面显示的原因，再切回放。

### 8.3-27、8.3-14 至 8.3-18 · 回放 MiniMax 第三次实测

明确说明已换到同题的另一条记录。在 Inspect View 打开 MiniMax-M4 high 第三次实测，沿三次模型请求和四条 SQL 追到第三轮收到的 46 条通道明细。第 17 镜用[通道归类页](../../index.html?mode=slides&step=0#p12b)解释口径，再回第三轮看回答。定位原档和各镜见[录前准备](../../../../docs/agents/lesson-8-experiments.md#prep)，无原档时使用[脱敏回放](replay/index.html#start)。

### 独立运行与测试

三个版本共用 [product/agent.py](../../product/agent.py)，都在同一个目录内直接对照阅读：

| 版本 | 在 `product/` 里看哪里 | 在 Inspect 里核对什么 |
| --- | --- | --- |
| M1 | [tools_m1.py](../../product/tools_m1.py) 允许模型写只读 SQL，[database.py](../../product/database.py) 控制访问和返回量 | 全库统计和前 20 条各能说明什么？模型收到哪两份数据集的通道明细？ |
| M2 | 第六次不再执行查询，[agent.py](../../product/agent.py) 的 `build_request` 撤掉工具并追加 [FINAL_PROMPT](../../product/context.py) | 走到第六次时，检查请求中是否还有工具、第五轮证据是否保留 |
| M3 | 对比同目录 [tools_m3.py](../../product/tools_m3.py)：报错返回可用字段，开放只读表结构查询，越权返回 `denied` | 出现错误时，检查下一轮收到的反馈和模型随后选择的动作 |
| M4（默认） | [tools.py](../../product/tools.py) 按数据集轮流取证 | 核对展示行数、覆盖份数与回答引用 |

如需另跑，在仓库根目录配置 `MINIMAX_API_KEY` 或 `LLM_API_KEY` 后运行第一条命令（按需将 `M1` 换成 `M2`、`M3` 或 `M4`）：

```sh
uv run --locked python courseware/ch08/product/run.py M1 D15
uv run --locked inspect view --log-dir lab-runs/ch08/logs
```

**离线核对与单测**（不调用模型）：

```sh
uv run --locked python -m unittest discover -s courseware/ch08/product -v
uv run --locked python courseware/ch08/materials/m-series/summary.py
```

D15 的离线工具权限与返回范围核对见[录前准备](../../../../docs/agents/lesson-8-experiments.md#offline)。

## 封存批次 34 题评测成绩（8.4 取材）

**8.4 先看整批，再解释机制。** [验证记录](evaluation.md#verification)按四版同一批 34 题审查末轮控制、工具权限与原文覆盖。单条轨迹只解释运行经过。不同模型配置另看[固定 M3 的整批对照](evaluation.md#models)。

| 版本 | 改动定位 | MiniMax-M4 high 批次 | 交付 | 整题通过 |
| --- | --- | --- | ---: | ---: |
| M1 | [agent.py](../../product/agent.py) + [tools_m1.py](../../product/tools_m1.py) | M1-E01 | 16/34 | 16/34（47.1%） |
| M2 | [agent.py](../../product/agent.py) 第 6 轮关工具追加 `FINAL_PROMPT` | M2-E02 | 33/34 | 27/34（79.4%） |
| M3 | [tools_m3.py](../../product/tools_m3.py) 开放只读结构查询与可恢复错误反馈 | M3-E03 | 33/34 | 29/34（85.3%） |
| M4 | [tools.py](../../product/tools.py) 分组取证 | M4-S01 | 34/34 | 30/34（88.2%） |

M2 多交付了 17 题，其中 11 题整题通过。M3 的交付数持平，新增通过 3 题，退步 1 题。M4 首轮 D12 超时，单题补测后新增通过 3 题、退步 2 题，证据不足组未达标，不能把全部分差归到代码改动上。历史封存提交如需追溯，直接查 Git 历史即可。
