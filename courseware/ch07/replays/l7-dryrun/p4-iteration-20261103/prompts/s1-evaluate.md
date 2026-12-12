两题接入已由人核对。现在记录当前版本的完整基线，不优化产品、不改题或评分。

上一步已完成评测入口和两题真实运行；准备阶段耗时较长，已由人中断，原始交互保留。BASELINE-CHECK.md 及 SPEC/WORKFLOW-CONTRACT 的当前实现校对若尚未完成，先简短补齐，不扩展产品需求。

先把 tests/test_web_trace.py 中旧 product-site 路径改到本仓库实际 static 目录，保留原测试要求；离线测试通过后，只运行一次完整评测：34 题，每题 3 次，并发 2，runtime-config.json 不变，标签 p4-baseline-20261103。使用 run_eval.py，日志写 artifacts/baseline/logs。artifacts/baseline/logs/ 与大型逐题导出文件加入 .gitignore，源码、说明和小清单保留。完整保留全部成功、失败与错误；若产品接口返回 HTTP 429，停止而不是重跑删掉失败。

已验证的依赖为 Python 3.12、inspect-ai 0.3.287。干净沙箱的可用命令环境是 HOME=/tmp/l7p4a/home UV_CACHE_DIR=/tmp/l7p4a/uvcache UV_PYTHON_INSTALL_DIR=/[local-user]/.local/share/uv/python，uv run --no-project --offline --python 3.12 --with inspect-ai==0.3.287。不要再扫描依赖缓存。读取日志使用 read_eval_log(path, resolve_attachments=True)，产品完整事件在 sample.events 的 info.data 中。

评测后复用 evals/report.py 生成覆盖所有题的报告（只把该模块的 LOGS、REPORTS 全局路径绑定到本轮 artifacts/baseline，评分逻辑不改）。保存实际命令、git 版本、每个 Python 源文件、数据、题集、评分器和配置的 SHA256。命令的输出与配置清单放本轮目录，不覆盖接入检查。

接着只分析这批实际失败记录，暂不改产品。请按影响用户的表现与已有证据归类，选出值得优先修正的 2–3 项。每项附原问题、实际与预期差异、完整原记录的事件定位、原因证据与仍不确定的地方；必要时写只读脚本核对数据库和实现。成功与失败混合的题，要对照两种记录。建议应作用于一类问题，不写题号或答案特例。将分析写入 artifacts/baseline/ANALYSIS.md，返回推荐的本轮单项修改以及如何检验，等人审查后再实施。
