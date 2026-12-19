# LeRobot 数据集检索助手 · 第 8 课 Agent 版

使用 Python 3.12 标准库和[原需求](REQUIREMENT.md)指定的只读快照。默认直接复用第 7 课唯一数据库 `courseware/ch07/product/data/lerobot.db`；若尚未解压，启动时会自动从 `courseware/ch07/materials/dataset/lerobot.db.gz` 解压到第 7 课目录并核对 SHA-256。

## 在仓库根目录运行

先配置 MiniMax API Key（与 0.2 和 8.2 一致，优先读 `MINIMAX_API_KEY`，也兼容 `LLM_API_KEY`）：

```sh
read -s "MINIMAX_API_KEY?MiniMax API key: "
export MINIMAX_API_KEY
```

启动本机网页（默认端口 `8865`，可通过 `--port` 修改）：

```sh
python3 courseware/ch08/product/app.py
```

浏览器打开 `http://127.0.0.1:8865/` 即可提问，按 Ctrl+C 停止。

## 核心结构

- `snapshot.py`：只读 SQLite 授权器、行数/字节限流（80 行 / 约 10 KB）、不静默截断计数、可行动错误提示与 SHA-256 校验。
- `agent.py`：原生 Function Calling 循环，每问最多 6 次模型请求（前 5 轮可调 `query`，第 6 轮关闭工具强制基于已有证据总结）。
- `service.py`：模型 HTTP 调用（默认 `MiniMax-M4`、`reasoning_effort=high`、单次超时 180 秒）。
- `app.py` + `index.html` / `app.js` / `style.css`：单机本地网页，实时展示答复、查询依据、时间线并支持导出运行记录 JSON。

## 离线单元测试

```sh
python3 -m unittest discover -s courseware/ch08/product -v
```
