# 第 7 课第四节：真实迭代记录（2026-11-03）

讲师明确授权从评测、分析、修改到复测跑通，并据实回填操作与逐字稿。沿用已完成产品，不从零重建、不预设失败或涨分。

起点采用 r5/holdout-20261102/product 的固定代码与静态资源（11 月 1 日同版 34×3 为 78/102，11 月 2 日额外问题 13/18）；历史分数只说明来源，本轮重新评测。数据来自课程同一快照，来源与哈希见 artifacts/source-manifest.json。r5/README 里旧“暂停试跑”记录早于当前基线，本轮遵循讲师最新授权与 BASELINE。

准备接入时使用干净 Codex CLI（MiniMax-M3.1-Flash-Preview）；后续分析与实施使用独立的订阅版 Codex gpt-6.1-sol，原始交互单独保留。产品固定 MiniMax-M3.1-Flash-Preview、temperature 0.1、reasoning medium、300 秒/48 调用，每题三次，样本并发 2。课程评测集与评分不变。额外问题不交给分析或实施 Codex。

原始请求在 prompts/，完整交互和最后回复在 runs/l7-p4a/log/，实现版本在 runs/l7-p4a/repo/，Inspect 日志与导出材料在 runs/l7-p4a/repo/artifacts/，顶层 artifacts/ 保存备课方清单与归档。每次修改单独保留检查点；两题接入检查已于 11 月 3 日 22:16–22:17 完成：2/2，通过 9 次真实模型调用，逐题回放见 recording/smoke/index.html。父会话核对过回答与完整事件；现有离线测试最初 48/49 通过，另一项指向旧 product-site 路径；只校正该测试路径及实际静态资源名后，父会话用 Python 3.12 复跑 49/49 通过。

已核实的路径：direct-v1 没有自带 SPEC.md，原始设计在 r5/start/SPEC.md 与 WORKFLOW-CONTRACT.md；课堂 SPEC 为后来整理的讲稿，不冒充此版本工程约定。本轮先让 Codex 核对源代码和已有设计，更新实现状态说明后固定起点。

首次 s0 请求误将输出目录放到 repo 外，触发 workspace-write 限制；在产品运行前中断，保留原交互，v2 改用 repo/artifacts/。这是备课操作错误，不作为产品故障案例。

环境预检经验已记入 dryrun skill：干净 HOME 下将评测子命令的 HOME 与 UV_CACHE_DIR 指到可写临时目录，固定 Python 3.12 与 Inspect 0.3.287；不改产品。后续调度 Codex 改用已有登录的订阅引擎，产品调用仍固定 MiniMax-M3.1-Flash-Preview。此轮属于备课实际迭代，不冒充学员 MiniMax coding agent 的完整复现。

## 2026-11-06只读补核：基线已完成，分析未交回

原Inspect已在11月4日13:57:33（北京时间）完成：34题各3次，79/102，三遍29、24、26/34；23次未通过，涉及13题。Inspect错误0，但产品error运行14次、uncertain运行2次。原始模型结果和评分不改。

本次补导出全部102条原始样本及报告到recording/baseline/，并在recording/index.html补接实际请求、最后原始消息、核验和缺口。s1无turn.completed或最终回复；reports为空，ANALYSIS.md与sample-index.json未找到。failure-evidence.json仅覆盖18/23次未通过，另5次未覆盖，不能当整批分析。当前还没有同轮选项、修复、复测与去留记录。

这是历史三遍资料；当前课堂每题每版一次的约定不变。本次未运行产品、模型或新试跑。
