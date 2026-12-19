# 8.2 极简 Agent Loop（含 Inspect AI 日志落盘）

用于 8.2 演示最小 Agent Loop（1 个只读查库工具 + 原生循环），跑完自动生成标准 `.eval` 日志并用 Inspect View 查看每轮模型输入、工具调用和返回。

- `agent.py`：核心极简 Agent（约 85 行，直接复用第 7 课的 `courseware/ch07/materials/dataset/lerobot.db.gz`）。
- `log_inspect.py`：自动解压第 7 课只读数据库到 `lab-runs/ch08-minimal-agent/lerobot.db`，并将每轮 `ModelEvent` / `ToolEvent` 落盘到 `lab-runs/ch08-minimal-agent/logs/`（`lab-runs/` 已在 `.gitignore` 忽略）。

## 在仓库根目录运行

先设置模型环境变量（支持 OpenAI 兼容 Chat Completions 接口）：

```sh
export LLM_BASE_URL="你的接口地址"
export LLM_API_KEY="你的密钥"
export LLM_MODEL="MiniMax-M4"
```

运行 Q2（自动解压并使用第 7 课数据库，无需传 `--db`）：

```sh
uv run python courseware/ch08/materials/minimal-agent/agent.py \
  "FineART 这个数据集的帧率是多少？"
```

运行 Q3：

```sh
uv run python courseware/ch08/materials/minimal-agent/agent.py \
  "我现在用的是 FineART，想换一份帧率更高的数据集试试。机器人类型要跟 FineART 一样，有推荐的吗？"
```

用 Inspect View 查看调用细节：

```sh
uv run inspect view --log-dir lab-runs/ch08-minimal-agent/logs
```
