# LeRobot 数据集检索助手 · 第 8 课 Agent 版

使用 Python 3.12 标准库和[原需求](REQUIREMENT.md)指定的只读快照。默认直接复用第 7 课唯一数据库 `courseware/ch07/product/data/lerobot.db`；若尚未解压，启动时会自动从 `courseware/ch07/materials/dataset/lerobot.db.gz` 解压到第 7 课目录并核对 SHA-256。

## 在仓库根目录运行

默认使用 MiniMax 接口（`https://api.minimaxi.com/v1`）与 `MiniMax-M4`（`reasoning_effort=high`），支持任意 OpenAI 兼容服务（通过 `LLM_BASE_URL`、`LLM_MODEL`、`LLM_REASONING_EFFORT`、`LLM_API_KEY` 配置；兼容 `MINIMAX_API_KEY` / `KIMI_API_KEY`）：

```sh
read -s "MINIMAX_API_KEY?MiniMax API key: "
export MINIMAX_API_KEY
```

启动本机网页（默认端口 `8865`，可通过 `--port` 修改）：

```sh
python3 courseware/ch08/product/app.py
```

浏览器打开 `http://127.0.0.1:8865/` 即可提问，按 Ctrl+C 停止。

## 批量评测（Inspect AI）

直调 `agent.run()` 跑第 7 课 34 题开发集，结果输出到 `lab-runs/ch08-eval/`：

```sh
uv run python courseware/ch08/product/lerobot_eval.py
uv run inspect view --log-dir lab-runs/ch08-eval
```

## 核心结构

- `snapshot.py`：只读 SQLite 授权器、行数/字节限流（80 行 / 约 10 KB）、不静默截断计数、可行动错误提示与 SHA-256 校验。
- `agent.py`：原生 Function Calling 循环，每问最多 6 次模型请求（前 5 轮可调 `query`，第 6 轮关闭工具强制基于已有证据总结）。
- `service.py`：模型 HTTP 调用（默认 `MiniMax-M4`、`reasoning_effort=high`、单次超时 180 秒）。
- `app.py` + `index.html` / `app.js` / `style.css`：单机本地网页，实时展示答复、查询依据、时间线并支持导出运行记录 JSON。

## 离线单元测试

```sh
python3 -m unittest discover -s courseware/ch08/product -v
```
