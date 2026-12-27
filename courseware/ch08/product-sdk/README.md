# 8.5 用 OpenAI Agents SDK 实现数据集检索助手

[唯一的实现文件 minimal.py](minimal.py) 包含检索要求、Agent 定义、运行配置和 MiniMax-M4 接入。先看文件开头的 `ask()`，再看 `run_config()` 里的只读授权和 `INSTRUCTIONS` 末尾的查询策略。

## 运行单题

在装有 `sandbox-exec` 和 `sqlite3` 的 macOS 上，使用 Python 3.12，在当前目录执行以下步骤。

1. 安装依赖 `python3 -m pip install openai-agents==0.27.0`。
2. 把[第 7 课的快照](../../ch07/materials/dataset/README.md)放到 `data/lerobot.db`，在本机环境中配置 `MINIMAX_API_KEY`。
3. 执行 `python3 -IB minimal.py`，输入「摄像头最多的数据集有几个摄像头？」。

运行会调用 MiniMax-M4，问题、指令、本机数据库路径和工具结果会发给模型服务。只在受控演示环境运行。SDK 的 UnixLocal 在 macOS 上通过 `sandbox-exec` 限制文件访问，示例只给数据库文件额外的只读授权。Shell 仍可联网、写入临时工作区。Linux 上该后端不提供同等的文件隔离，示例会在调用模型前退出。

## 从 D15 到 FineART

新版（V4）将 8.3 的 SYSTEM 拆成 ROLE 和 INSTRUCTIONS 的前半段，再补充 Shell 用法和查询策略。旧版（V3）使用完整需求文档和旧查询策略。两版都用 MiniMax-M4 和同一份快照，最多回复 8 轮，末轮仍可请求工具。

## Inspect AI 讲师回放入口

录前在仓库根目录运行 `sh tools/edit-courseware.sh --ch08`，从课件打开以下三份记录。

| 实测记录 | 回放重点 | 结果 |
|---|---|---|
| [新版 D15 第三次](../materials/inspect/SDK-V4-D15-final.eval) | 第 1 轮查最大值，第 2 轮核对计数，第 3 轮看通道名 | 第 4 轮交答，3 次 Shell 调用，17.89 秒 |
| [旧版 FineART 第二次](../materials/inspect/SDK-V3-Q3-limit.eval) | 第 4 轮确认 aloha、30 fps，第 6 轮找到 18 份 50 fps 候选 | 第 8 轮仍请求工具，MaxTurnsExceeded，52.8 秒，未交答 |
| [新版 FineART 第一次](../materials/inspect/SDK-V4-Q3-final.eval) | 第 1 轮确认基准，第 2 轮统计候选，第 3 轮核对明细 | 第 4 轮交答，5 次 Shell 调用，37.65 秒 |

FineART 各跑三次，旧版用了 8、8、8 轮，第二次超限。新版用了 4、7、5 轮，均交答。对照选取了新版最快的一次。数据说明、路径用法和查询策略都有变化，无法单独归因于某一条提示。

回放由实验时单独采集的公开请求和响应转换而来。路径已匿名化，工具定义仅保留名称，时间按相对耗时还原，工具返回取自下一轮请求。单独运行 minimal.py 不生成回放。旧版 SDK-E 的 D15 和 FineART 记录作为历史材料保留。
