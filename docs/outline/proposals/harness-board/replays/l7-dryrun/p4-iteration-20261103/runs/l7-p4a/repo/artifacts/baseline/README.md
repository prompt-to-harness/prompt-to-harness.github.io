# 当前版本完整基线

标签：`p4-baseline-20261103`。目标：34 题，每题 3 次，样本并发 2。只运行一轮，不因失败或错误补跑。运行时配置原样使用 `runtime-config.json`。

- `commands.sh`：实际使用的命令及输出位置；评测 API 参数在 `run_baseline.py` 中。
- `BASELINE-CHECK.md`：现有实现与历史说明的简短校对。
- `input-manifest.json`、`run-manifest.json`：开跑时 Git、Python、Inspect、非敏感配置与 SHA256。`source.diff` 保存已跟踪源码差异；本轮脚本与小清单保留在本目录。
- `offline-tests-initial.txt`：仅改路径后旧资源名导致的原始失败；`offline-tests.txt`：资源名校正后的完整离线测试输出。
- `eval-console.txt`、`eval-result.json`：唯一一次评测的进程输出和结束状态。
- `logs/*.eval`：完整原评测记录；`logs/live-*.jsonl`：独立请求的实时完整事件及最终结果备份。大型文件仅在磁盘保留，不加入 Git。
- `reports/*.md`：复用原报告模块生成的全题报告；`sample-index.json`：每题每次的评分、状态、耗时与调用量小清单。
- `exports/*.json`：`read_eval_log(path, resolve_attachments=True)` 导出的完整逐题记录，事件数据在 `events` 的 `info.data`；大型文件仅在磁盘保留。
- `ANALYSIS.md`：只基于本轮真实失败、同题成功对照及只读核验的分析。任何修改建议均待人工审查，产品尚未修改。

`progress.py` 和 `inspect_failures.py` 只读检查当前已落盘日志；`failure-preview.txt` 如存在，仅是运行中某时点的预览，不是最终结果。实时 journal 的文件名是随机请求标识，正式记录定位以 `.eval` 文件、sample id、epoch、事件索引为准。索引默认从 0 开始。

此前 `artifacts/smoke/` 与根级 `artifacts/run-manifest.json` 未覆盖。本轮 HTTP 429 若出现则保留 `HTTP-429-STOP.txt`、所有原记录和部分运行状态，不重跑。
