# 第 7 课 · LeRobot 数据集检索助手

安装 [uv](https://docs.astral.sh/uv/getting-started/installation/) 后，用 `cd` 进入包含 `start.py` 的目录。下面以解压到 macOS 的「下载」目录为例。

```sh
cd "$HOME/Downloads/ch07-r5-local"
uv run --no-project --python 3.12 python start.py
```

首次启动会解压并核验随附的 350 个数据集的快照，写入 `data/lerobot.db`。后续启动复用该文件。已有课程数据库时，可在命令末尾加 `--db "/path/to/lerobot.db"`。

浏览器打开本机产品页后，在弹窗输入自己的 API Key。默认使用 MiniMax 中国站的 `MiniMax-M4`，推理档位为 `high`。使用其他支持 OpenAI Chat Completions 的服务时，填写服务商给出的 Base URL 和模型名称。如果服务不接受 `reasoning_effort`，请清空推理档位。提交查询时，本机服务会用该 Key 请求模型。

若浏览器没有自动打开，访问终端打印的地址。默认端口 8863 已被占用时，可在启动命令末尾加 `--port 8864`。关闭前可从页面顶部更换 Key。按 `Ctrl+C` 停止本机服务，重新启动后再输入 Key。

数据源、许可和署名见 `dataset/license-sources.json` 与 `dataset/LICENSES/README.md`。课程历史回放使用 370 个数据集的快照，学员版结果可能不同。

## 7.3 在本地重跑评测

安装 uv 后，在包含 `start.py` 的目录（仓库中的 `courseware/ch07/product` 或解压后的 `ch07-r5-local`）运行。无需启动网页。脚本会自动准备学员版数据库、校验题集对应的快照，并在终端单独询问 API Key。默认使用上文的 MiniMax 接口和模型，调用会产生费用。可通过环境变量 `LLM_BASE_URL`、`LLM_MODEL` 和 `LLM_API_KEY` 配置自己的服务。请核对接口地址后再输入密钥。

1. 运行 `uv run lerobot_eval.py smoke`，检查 D01 和 D33。
2. 运行 `uv run lerobot_eval.py view`，打开终端给出的本机地址。在 Samples 中选一道题，检查 Transcript 的调用轨迹和 Scoring 的判分理由。D33 还需人工核对是否明确说明缺少容量数据。接口报错先检查凭据、模型和额度。按 Ctrl+C 关闭查看器。
3. 估算费用后，按需运行 `uv run lerobot_eval.py baseline`。34 题各一次，最多同时跑两题。重复第 2 步查看新报告。

日志保存在 `eval-logs/`，含模型输入和输出，请勿直接公开。历史报告每题三遍，共 102 条记录。学员版的数据和产品版本都不同。比较改动前后的成绩时，请固定题集、数据、模型和评分规则。

脚本已声明 Python 和 Inspect 依赖。Inspect AI 0.3.287 搭配 agent-client-protocol 1.1.0 会找不到 `acp.helpers`，请用上述 uv 命令加载脚本指定的兼容版本。
