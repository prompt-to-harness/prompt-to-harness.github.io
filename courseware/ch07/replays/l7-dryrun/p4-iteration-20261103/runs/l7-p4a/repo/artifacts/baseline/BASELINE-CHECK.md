# 当前实现基线核对

2026-11-03。本轮只记录当前行为，不调整产品、题集、评分或 runtime-config.json。两题接入已由人核对；此前中断交互和 artifacts/smoke 原日志保持原样。

- run_eval.py 绑定本仓库 data/lerobot.db、evals/queries.json，复用原 solver/scorer；本轮只将 ARTIFACTS 绑定到 artifacts/baseline，避免覆盖接入清单。
- SPEC 是行为目标，不能视为当前实现已全部满足。当前入口为 workflow.ask，网页、CLI 与评测共用；Store 只读打开快照，执行 SQL 权限检查；Model 有预算、超时及请求内 429 锁定。
- WORKFLOW-CONTRACT 的“设计稿、尚未实现”是历史状态，不能当作当前状态；实现已有 understand → prepare → query → check → answer、局部重试、一次整体纠错、代码组装结果与完整 trace。
- 当前理解接口使用 value_criteria；取值分批判断和补证在 prepare_values/prepare_values_evidence，而非旧契约中理解阶段直接输出 value_judgments。
- 当前任务检索实现为 taskindex.py 的内存 FTS5、词形处理、概念分组、共现扩词、放大确认、按数据集首个肯定证据停止、尾部覆盖及预留预算控制；旧契约逐文本全部判断的叙述不能直接当作当前实现。运行参数以 runtime-config.json 为准。
- 当前静态页面为 static/index.html、app.js、style.css、workflow-panel.js/css。旧 product-site 测试路径和资源名已校正；资源可访问、外部脚本、无内联样式、禁止 data.js 的要求保留。
- 离线测试只验证模拟路径，不证明真实语义、召回、完整性或页面实际可用性；浏览器人工验收未做。真实结果以本轮日志为准。
