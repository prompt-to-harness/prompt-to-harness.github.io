# 第 7 课 · LeRobot 数据集检索助手

安装 [uv](https://docs.astral.sh/uv/getting-started/installation/)，然后用 `cd` 进入包含 `start.py` 的目录。下面以解压到 macOS 的「下载」目录为例：

```sh
cd "$HOME/Downloads/ch07-r5-local"
uv run --no-project --python 3.12 --with pyarrow==26.0.0 python start.py
```

首次启动会联网从 Hugging Face 读取固定版本的元数据并生成 `data/lerobot.db`，包含 350 个数据集。后续启动复用该文件。已在本机建好课程数据库时，可在命令末尾加 `--db "/path/to/lerobot.db"`。

浏览器打开本机产品页后，在弹窗输入自己的 API Key。默认使用 MiniMax 中国站的 `MiniMax-M3.1-Flash`。使用其他支持 OpenAI Chat Completions 的服务时，展开「接口地址和模型」并填写服务商给出的 Base URL 和模型名称。提交查询时，本机服务会用该 Key 请求模型。

若浏览器没有自动打开，访问终端打印的地址。默认端口 8863 已被占用时，可在启动命令末尾加 `--port 8864`。关闭前可从页面顶部更换 Key。按 `Ctrl+C` 停止本机服务，重新启动后再输入 Key。

数据源与许可见 `dataset/license-sources.json`。课程历史回放使用 370 个数据集的快照，学员版结果可能不同。
