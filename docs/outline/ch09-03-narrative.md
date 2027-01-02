# 9.3 下半年：重审与做减法

> 2027-01-02 · 已落入统一课件与逐字稿页：[PPT 入口](../../courseware/ch09/index.html?mode=slides#p36) · [逐字稿页](../../courseware/ch09/speaker.html#p36-step-1) · [数据源](../../courseware/ch09/lesson.js)。尚未完成录前试讲。

[第 9 课教学设计](ch09-discussion.md#part-3) · [上一节：9.2 上半年与 Goal](ch09-02-narrative.md) · [下一节：9.4 统一收尾](ch09-04-narrative.md)

## 一、本节定位

承接上半场 `p35`，用 6 页收束 2026 下半年的核心转折：打破“Harness 是一次性装修”的错觉，再与 9.2 的 `p21`–`p23` 镜像对应，用三页分别拆透下半年 Skill 轴（gstack 360 次实测去留与收窄触发）、Context 轴（按目录范围放置与团队共享上下文）和 Verification 轴（Anthropic 一夜 50 多轮审改护栏与 OpenAI Afterlight 自动回归），最后明确“会变薄的一层”和“不会变的一层”，收束到建系统与做减法的共同本质——开发者角色持续上移。

## 二、页面与逐字稿对应（6 页 · `p36`–`p39`）

| 页码 | 编号 | 目录标题 | 核心内容与一手依据 | 逐字稿锚点 |
| --- | --- | --- | --- | --- |
| `p36` | `9.3-ppt-1` | 拐点：Harness 是有生命周期的活系统 | Boris 转向高层目标。回扣第 8 课换 Kimi 后末轮兜底从 18 次降到 1 次，追问低频规则该留还是该删，引出对照实验。 | [speaker.html#p36-step-1](../../courseware/ch09/speaker.html#p36-step-1) |
| `p37` | `9.3-ppt-2` | Skill 轴：实测去留与收窄触发 | ① 回访 gstack 360 次对照实验（18 Bug × 20 次）：`/investigate` 通过率跨零且单次修复 `$0.86 → $1.24`（+43%）被删，保留实测有效的 `/review`；② 以 JSON Diff 浏览器验收为例收窄触发条件，保留项目特有的边界用例与脚本。 | [① 实测去留](../../courseware/ch09/speaker.html#p37-step-1) · [② 收窄触发](../../courseware/ch09/speaker.html#p37-step-2) |
| `p37a` | `9.3-ppt-3` | Context 轴：按范围放置与团队共享 | ① 以 Anthropic 根目录认证函数污染账单/搜索模块为反例，将模块约定下沉进对应目录；② 以 Cursor 多人项目为例，将需求、任务记录与验收标准上升为团队共享上下文。 | [① 目录范围](../../courseware/ch09/speaker.html#p37a-step-1) · [② 团队共享](../../courseware/ch09/speaker.html#p37a-step-2) |
| `p37b` | `9.3-ppt-4` | Verification 轴：审查护栏与自动回归 | ① 拆解 Anthropic 一夜审改 50 多轮（约 59% 问题首轮已存在），通过满 3 轮提醒重审方案与后续只复查新增改动加护栏；② 以 OpenAI Afterlight 穿过门口闪烁写入浏览器测试接入 CI 为例，沉淀自动回归防线。 | [① 审查护栏](../../courseware/ch09/speaker.html#p37b-step-1) · [② 自动回归](../../courseware/ch09/speaker.html#p37b-step-2) |
| `p38` | `9.3-ppt-5` | 分层：哪些会变薄，哪些不会变 | 左：教模型一步步做的微操提示与旧补丁会变薄；右：产品意图边界、权限/Hook/CI 红线与独立端到端验证闭环不会变 | [speaker.html#p38-step-1](../../courseware/ch09/speaker.html#p38-step-1) |
| `p39` | `9.3-ppt-6` | 建系统与做减法，本质是同一件事 | 早期补短板 → 上半场搭脚手架 → 下半场角色上移，衔接 9.4 统一收尾 | [speaker.html#p39-step-1](../../courseware/ch09/speaker.html#p39-step-1) |
