先准备已有检索助手的评测基线，不优化产品，不改题目或评分。所有输出写本仓库 artifacts/，不要访问父目录；模型凭据已在进程环境中，不读取或输出凭据文件。

1. 核对 SPEC 和 WORKFLOW-CONTRACT 与当前实现，把明显过时的实现说明修正，简短记录在 BASELINE-CHECK.md。只记当前事实，不扩展产品需求，不作历史考证。
2. 现有 evals/lerobot_eval.py 有旧目录层级假设。新增独立 run_eval.py，复用原 solver/scorer，绑定本仓库 data/lerobot.db 与 evals/queries.json，应用 runtime-config.json 全部配置。原评分文件尽量不动。
3. 跑现有离线测试，再用 Inspect 实际跑 D01、D33 各一次（epochs 1，max-samples 2）；日志写 artifacts/smoke/logs。核对真实请求、评分、回答和完整输入输出记录。先不要跑全量。
4. 保存实际命令、依赖版本、非敏感配置和输入指纹，返回结果及路径。若 HTTP 429 立即停止真实调用并保留记录；不把产品答错等同于接入失败。

artifacts/ 中大型日志不要加入 git，源码、配置与文本说明正常保留。无需检查其他历史仓库或目录；只使用本仓库起点。
