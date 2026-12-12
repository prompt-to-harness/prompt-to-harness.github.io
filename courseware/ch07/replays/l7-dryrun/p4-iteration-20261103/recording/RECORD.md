# 11月3日历史迭代：已绑定与待补

2026-11-06只读核验更新。原始请求、模型输出和评分保持原样；本次只导出、校验和补链接，不运行产品。下表的接入与评测是历史记录，不冒充当前7份拟用请求的执行结果。讲师尚未试讲。

| 阶段 | 实际材料 | 当前结论 |
| --- | --- | --- |
| 保存起点 | start/、artifacts/source-manifest.json、l7-p4a-start、repo/SPEC.md、WORKFLOW-CONTRACT.md、artifacts/baseline/BASELINE-CHECK.md | 8个产品Python文件与P3实操固定版一致；21项运行输入指纹一致；旧设计与实现差异已另列，最终录课SPEC仍待确定 |
| 接入检查 | s0两次原始交互、smoke/index.html、l7-p4a-s0 | 两题2/2；首次路径错误、第二次准备被中断；备课方核对回答与阶段记录。不是当前拟用的假模型离线接入 |
| 离线检查 | repo/artifacts/baseline/offline-tests.txt | 历史49/49；仅校正旧静态资源路径，未优化产品 |
| 完整基线 | prompts/s1-evaluate.md、repo/artifacts/baseline/logs/*.eval、recording/baseline/ | 已完成：34题各3次，79/102。全量102条本次补导出，不再写正在运行 |
| AI整批分析 | s1.1.jsonl、failure-evidence.json | 交互未正常结束；局部证据覆盖18/23次失败。完整ANALYSIS.md、全量人工复核与优先项缺失 |
| 选项与诊断 | 未找到本批决定和后续请求 | 独立历史D14只示范方法，不作本批修复项 |
| 实现与离线验证 | 未找到候选改动、检查点或完整交互 | 尚未实施 |
| 同条件复测 | 未找到本批候选版报告 | 尚未运行 |
| 去留决定 | 未找到同轮逐题比较和采用依据 | 尚未作决定；11月4日独立查询构造实验不拼接进来 |

recording/index.html为可点击导航，bindings.json为该导航的说明源。repo指runs/l7-p4a/repo。历史三遍不能截取最佳一遍冒充当前单轮；后续录制仍按每题每版一次、相同条件、保留全部结果。
