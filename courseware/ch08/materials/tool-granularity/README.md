# 8.3.2 工具粒度对照实验 · 手写专用 3 工具版

用于 8.3 第二段（工具设计与权限边界）的独立机制对照实验。与正式产品目录 [courseware/ch08/product/](../../product/) 完全解耦，不修改 M1/M2/M3，也不计入 8.4 的 34 题整批评测。

## 实验定位：三版手写工具同题对照（D15）

用同一道开发集原问 **D15**（`摄像头最多的数据集有几个摄像头？`）、同一份 350 份只读快照和原生 Function Calling 手写循环，对照三种工具粒度：

| 版本 | 代码入口 | 工具定义 | D15 实跑表现 | 权限与扩展取舍 |
| --- | --- | --- | --- | --- |
| **① 8.2 极简版** | [minimal-agent/agent.py](../minimal-agent/agent.py) | 1 个 `search_datasets(keyword)` | 做不了（返回列无 `n_cameras`、按 ID 搜且 `LIMIT 5`） | 能力不足，增加轮数也补不上缺口 |
| **② 8.3 V0 通用版（M1）** | [product/tools_m1.py](../../product/tools_m1.py) | 1 个通用只读 `query(sql)` | 能完成；换新问法无需改工具代码 | 自由度高，必须在执行层加只读连接 + `permit` 白名单硬控 |
| **③ 专用 3 工具版（本目录）** | [tools.py](tools.py)（工具定义与执行）· [agent.py](agent.py)（运行入口） | 3 个结构化函数：`get_dataset_stats`、`rank_datasets`、`get_camera_channels`（Schema 共 1,484 字节） | 能完成且零 SQL 语法风险 | 权限天然锁死在白名单枚举里；但每多一种问法就要加新工具/改脚本，易引发 Tool Bloat |

## 在仓库根目录运行

先做离线工具自检（不调用模型，自动复用第 7 课只读快照 `courseware/ch07/materials/dataset/lerobot.db.gz`）：

```sh
uv run --locked python courseware/ch08/materials/tool-granularity/agent.py --offline-check
```

用真实模型运行 D15（默认识别 `KIMI_API_KEY` 走 `https://api.moonshot.cn/v1` + `kimi-k3.1-pro`，也兼容 `MINIMAX_API_KEY` 或 `LLM_API_KEY`）：

```sh
uv run --locked python courseware/ch08/materials/tool-granularity/agent.py \
  "摄像头最多的数据集有几个摄像头？"
```

查看自动落盘的 Inspect AI `.eval` 日志（`lab-runs/` 已在 `.gitignore` 忽略，不提交原始日志）：

```sh
uv run --locked inspect view --log-dir lab-runs/ch08-tool-granularity/logs
```

## 2026-12-21 Kimi 实测摘要（单题机制对照）

- **实验条件**：`kimi-k3.1-pro`、350 份只读快照、D15 原问、`max_turns=6`。
- **运行轨迹**：**3 轮请求、3 次工具调用、4,365 tokens、耗时 47.9s**。
  - 第 1 轮（并发调用）：`get_dataset_stats({"metric": "n_cameras"})`（确认 350/350、最大 23）+ `rank_datasets({"sort_by": "n_cameras", "order": "desc", "limit": 1})`（取回 `Voxel51/trex-dataset-23ep`）。
  - 第 2 轮：`get_camera_channels({"dataset_ids": ["Voxel51/trex-dataset-23ep"]})`（取回 23 条通道明细）。
  - 第 3 轮：正常交卷，给出全库范围 350/350、最大值 23，并准确拆出 3 路常规视觉 + 20 路触觉图像。
- **观察边界**：单次实跑仅说明专用 3 工具版可跑通 D15 且零 SQL 越权风险，不代表整批题表现或成本更优。另观察到模型在 `rank_datasets` 中自行传入 `limit=1`，因此只查了并列第一的其中一份（漏掉 `zekaiwang/trex_dataset`）——说明拆细工具能锁住接口边界，但参数选择仍需靠 Trace 核验。
