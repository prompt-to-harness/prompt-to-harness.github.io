# LeRobot 数据集检索助手 · 第 8 课 Agent 版

使用 Python 3.12 标准库和[原需求](REQUIREMENT.md)指定的只读快照。默认直接复用第 7 课唯一数据库 `courseware/ch07/product/data/lerobot.db`；若尚未解压，启动时会自动从 `courseware/ch07/materials/dataset/lerobot.db.gz` 解压到第 7 课目录并核对 SHA-256。

## 在仓库根目录运行

默认使用 MiniMax 接口（`https://api.minimaxi.com/v1`）与 `MiniMax-M4`（`reasoning_effort=high`），支持任意 OpenAI 兼容服务（通过 `LLM_BASE_URL`、`LLM_MODEL`、`LLM_REASONING_EFFORT`、`LLM_API_KEY` 配置；兼容 `MINIMAX_API_KEY` / `KIMI_API_KEY`）：

```sh
read -s "MINIMAX_API_KEY?MiniMax API key: "
export MINIMAX_API_KEY
```

启动本机网页（默认 M4、端口 `8865`，可通过 `--version M1|M2|M3|M4` 与 `--port` 修改）：

```sh
python3 courseware/ch08/product/app.py
```

命令行跑单题或带 Inspect 日志启动教学版网页（自动落盘 `.eval` 到 `lab-runs/ch08/logs/`）：

```sh
uv run python courseware/ch08/product/run.py M1 --question '摄像头最多的数据集有几个摄像头？'
uv run python courseware/ch08/product/run.py M1 --web
```

浏览器打开 `http://127.0.0.1:8865/`（或 `run.py --web` 的 `8866`）即可提问，按 Ctrl+C 停止。

## 批量评测（Inspect AI）

直调 `agent.run()` 跑第 7 课 34 题开发集，结果输出到 `lab-runs/ch08-eval/`：

```sh
uv run python courseware/ch08/product/lerobot_eval.py
uv run inspect view --log-dir lab-runs/ch08-eval
```

## 核心结构（全部自包含在同目录）

- [agent.py](agent.py) 控制每问最多 6 次模型请求，支持 `version="M1"|"M2"|"M3"|"M4"`（M1 末轮仍给工具，M2/M3/M4 第 6 轮关工具强制总结）。
- [context.py](context.py) 保存系统提示和最后一轮追加的提示。
- [tools_m1.py](tools_m1.py) 是 8.3 教学版 M1 / M2 的只读 SQL 工具（仅限三张业务表，越权即停，报错透传原话）。
- [tools.py](tools.py) 是默认交付版 M4 的工具，支持可选的 `evidence_terms`，每份最多取三条不同原文，按 ID 轮流返回。省略或传空列表时保留 SQL 顺序。
- [tools_m3.py](tools_m3.py) 保留 M3 工具（开放只读表结构查询，列名报错附合法字段列表，越权返回 `denied` 允许自纠）。
- [database.py](database.py) 校验快照、打开只读连接并限制返回量。明细最多展示 80 行、约 10 KB，同时给出总行数和未展示行数，超过 5000 行时给出下界。
- [service.py](service.py) 调用模型并核对响应模型、用量和公开回复，单次请求超时为 180 秒。
- [trace.py](trace.py) 自包含的 Inspect AI `.eval` 记录器，记录每次请求、调用、交付或中断。
- [app.py](app.py) / [run.py](run.py) 启动本机网页或命令行单题运行，复用同一套前后端和循环代码。

## 离线单元测试

```sh
uv run python -m unittest discover -s courseware/ch08/product -v
```
