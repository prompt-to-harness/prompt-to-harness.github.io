# 9.3 下半场：从 Goal 往后看（2026 年 5–12 月）

> 2026-12-27 · 已落入统一课件与逐字稿页：[PPT 入口](../../courseware/ch09/index.html?mode=slides#p36) · [逐字稿页](../../courseware/ch09/speaker.html#p36-step-1) · [数据源](../../courseware/ch09/lesson.js)。尚未完成录前试讲。

[第 9 课教学设计](ch09-discussion.md#part-3) · [从 Goal 往后看调研](../research/reports/从Goal往后看AI编程实践.md) · [十五个信息源季度追踪](../research/reports/AI编程十五个信息源季度追踪.md)

## 一、本节定位

承接上半场 `p35`（截至 2026 年 5 月的 `/goal` 与产品内建失败模态），在肯定上半年底座依然成立的前提下，拆解 2026 年 5–12 月社区真把 Harness 用进日常和团队项目后撞上的三个工程现场：存量系统如何用亚秒级 JSON 契约做规格与回归（Shopify）、静态证据包拍不到的动态问题如何沉淀为自动回归（OpenAI 走廊门槛闪烁）、以及自动审查失控、Skill 变贵与旧规则过时之后如何用实测和工程机制动态维护 Harness（Anthropic 50+ 轮复盘、gstack 360 次对照、Lydia Hallie / Tw93 规则复测）。

## 二、页面与逐字稿对应（10 页 · 20 个分步）

| 页码 | 目录标题 | 核心内容与一手依据 | 逐字稿锚点 |
| --- | --- | --- | --- |
| `p36` | 5 月之后，问题换了方向 | 确认上半场底座成立，点出 5–12 月三个具体工程现场 | [speaker.html#p36-step-1](../../courseware/ch09/speaker.html#p36-step-1) |
| `p37` | 同一个人，年初和年底的对照 | Boris Cherny 1 月 vs 12 月工作流对照（含端到端自测原帖截图）+ Anthropic 78%/14% 与 Katelyn 团队等待视角 | [speaker.html#p37-step-1](../../courseware/ch09/speaker.html#p37-step-1) |
| `p38` | Shopify：把存量行为写成亚秒级 JSON 规格 | Ruby → Rust 迁移：集成测试与请求回放转跨语言 JSON 契约、`714,00 SEK` 精度、40 分钟 → 亚秒级 | [speaker.html#p38-step-1](../../courseware/ch09/speaker.html#p38-step-1) |
| `p39` | 规格能管住行为，但管不住一切 | 共享留言板防抢活、`known_failure` 反向检查、全绿仍可能重复造轮子的架构边界 | [speaker.html#p39-step-1](../../courseware/ch09/speaker.html#p39-step-1) |
| `p40` | 当 proof pack 拍不到问题：走廊门槛的闪烁 | OpenAI Thomas Ricouard：静态截图盲区 → 定位补动作、去噪、固定机位双向比、留作回归在新房间复现抓错 | [speaker.html#p40-step-1](../../courseware/ch09/speaker.html#p40-step-1) |
| `p41` | Verification 轴的下一步 | 证据包（看清这一次）× 自动化回归（守住每一次）两层配合与修完前多做的三步沉淀 | [speaker.html#p41-step-1](../../courseware/ch09/speaker.html#p41-step-1) |
| `p42` | 审查者也会失控：一夜 50 多轮审改 | Anthropic 50+ 轮自动审改复盘：双轨评测集（漏报/误报）、3 轮重评与缩域、缩小 CLI 启动路径 + Linear 红区双人审 | [speaker.html#p42-step-1](../../courseware/ch09/speaker.html#p42-step-1) |
| `p43` | Skill 也要看实测：回访 gstack | 18 bug × 20 次对照：`/investigate` 通过率跨零且单次修复 `$0.86 → $1.24 (+43%)` 被删；精简保留 `/review` + Stage-0 检查 | [speaker.html#p43-step-1](../../courseware/ch09/speaker.html#p43-step-1) |
| `p44` | 规则也会过时：怎么判断该留还是该删 | Lydia Hallie 认证辅助函数反噬例 + 模型升级后隔离回放复测（OpenAI）+ 删改后临时暗号验加载范围（Tw93） | [speaker.html#p44-step-1](../../courseware/ch09/speaker.html#p44-step-1) |
| `p45` | 不是否定上半年，而是动态维护 Harness | 该加照样加 / 该收敢于收 / 权限、Hook、CI 与高风险人工把关锁死工程机制，衔接收尾 | [speaker.html#p45-step-1](../../courseware/ch09/speaker.html#p45-step-1) |
