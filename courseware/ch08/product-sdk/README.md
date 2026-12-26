# 8.5 参考实现 · OpenAI Agents SDK 独立版（`product-sdk`）

> 封存自 `codex/lerobot-sdk-e`（标签 `a02/pilot-04-sdk-shell`，基于 `openai-agents` `0.27.0`）。本目录与手写版 `courseware/ch08/product/` 完全隔离，仅包含公开源码与离线验证脚本，不含数据库快照、密钥与运行日志原件。

## 文件说明

| 文件 | 角色 | 课堂对应 |
| --- | --- | --- |
| [main.py](main.py) | 14 行核心 `ask()`：绑定通用 `Shell`、声明 `Agent`、交由 `Runner.run` 执行 | **8.5-2**：揭示通用 Harness 可共用 |
| [REQUIREMENT.md](REQUIREMENT.md) & [support/prompt.py](support/prompt.py) | 直接把业务需求与检索口径注入 `instructions()` | **8.5-2**：零自定义数据库工具，业务需求直入提示词 |
| [support/isolate.py](support/isolate.py) | `sandbox-exec` 只读隔离、白名单命令（仅 `sqlite3/head/tail/grep/wc`）、10 秒与 64KB 截断 | **8.5-3**：通用 Shell 背后的业务安全边界定制 |
| [support/limits.py](support/limits.py) & [support/runtime.py](support/runtime.py) | 模型与轮数配置、关闭默认远程追踪、本地公开审计钩子 | **8.5-3**：业务运行约束与可观测性定制 |
| [offline.py](offline.py)、[probe.py](probe.py)、[terminal.py](terminal.py)、[terminal_check.py](terminal_check.py) | 离线模拟验证、单题入口、终端回放与自检脚本 | 独立离线核验（不调用真实模型） |

## 离线验证（不调用真实模型）

仅单独执行 SDK 需要 macOS 的 sandbox-exec、httpx2 和 `openai-agents==0.27.0`，并将第 7 课只读快照 `lerobot.db` 放置于 `data/lerobot.db`（已被 `.gitignore` 忽略，不提交）：

```sh
python -IB offline.py
python -IB terminal_check.py
```

## Inspect AI 讲师回放入口

两份回放已随课提供。录前在仓库根目录运行以下命令。

```sh
sh tools/edit-courseware.sh --ch08
```

- **主案例**：`SDK-E-D15-MiniMax.eval`（D15「摄像头最多的数据集有几个摄像头？」，4 轮、6 条命令、32.8 秒、完整答对）
- **备查案例**：`SDK-E-Q3-MiniMax.eval`（FineART 题，第 5 轮拿到证据，第 8 轮撞 `MaxTurnsExceeded` 未交答，用于呼应 8.4 末轮收口）
