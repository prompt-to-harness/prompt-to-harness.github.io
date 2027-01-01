# 9.2 工程落地与走到 Goal

> 2026-12-27 · 已落入统一课件与逐字稿页：[PPT 入口](../../courseware/ch09/index.html?mode=slides#p26) · [逐字稿页](../../courseware/ch09/speaker.html#p26-step-1) · [数据源](../../courseware/ch09/lesson.js)。尚未完成录前试讲。

[第 9 课教学设计](ch09-discussion.md#part-2) · [复用策略与整体结构](ch09-discussion.md#structure) · [下一节：9.3 下半场](ch09-03-narrative.md)

## 一、本节定位

承接 [9.1 三轴框架收束](ch09-01-narrative.md)，完整复用[《从 Ultrathink 到 Goal》](https://miaodx.com/LIP/share/ultrathink-to-goal/#26) P26–P35，展示这套三轴框架在真实项目中的落地路径：用 `roboharness` 证据包压缩长程审查瓶颈、用 Claude Routines 接走固定维护职责、用“60 分边界”与四象限决定哪类任务配哪种 Harness，最后走到 2026 年 5 月的 `/goal` 入口与产品内建失败模态复盘，自然引出 [9.3 下半场](ch09-03-narrative.md)。

## 二、页面与逐字稿对应（10 页 · `p26`–`p35`）

| 页码 | 编号 | 目录标题 | 对应原课件 / 核心内容 | 逐字稿锚点 |
| --- | --- | --- | --- | --- |
| `p26` | `9.2-ppt-1` | 三个实践场景与瓶颈移位 | 复用 U2G-P26：`roboharness` / Claude Routines / 60 分边界总览 | [speaker.html#p26-step-1](../../courseware/ch09/speaker.html#p26-step-1) |
| `p27` | `9.2-ppt-2` | roboharness 长跑证据包 | 复用 U2G-P27：4 小时无人值守运行 → 证据包 → 5 分钟人工决策 | [speaker.html#p27-step-1](../../courseware/ch09/speaker.html#p27-step-1) |
| `p28` | `9.2-ppt-3` | G1 仿真证据包实图 | 复用 U2G-P28：Meshcat / MuJoCo 跨仿真对照与四阶段 grasp 实图 | [speaker.html#p28-step-1](../../courseware/ch09/speaker.html#p28-step-1) |
| `p29` | `9.2-ppt-4` | Claude Routines 云端实证 | 复用 U2G-P29：`auto_pr` / `issue_label` / `pr_again` / `daily_duty` 云端实证 | [speaker.html#p29-step-1](../../courseware/ch09/speaker.html#p29-step-1) |
| `p30` | `9.2-ppt-5` | Claude Routines 流水线 | 复用 U2G-P30：触发 → 封装 → 干净上下文 → 三态自评 → 交棒边界 | [speaker.html#p30-step-1](../../courseware/ch09/speaker.html#p30-step-1) |
| `p31` | `9.2-ppt-6` | “60 分”任务工具匹配边界 | 复用 U2G-P31：云端交棒触发条件与 `mattpocock/skills` / GSD / `roboharness` 选型 | [speaker.html#p31-step-1](../../courseware/ch09/speaker.html#p31-step-1) |
| `p32` | `9.2-ppt-7` | 任务与 Harness 选型四象限 | 复用 U2G-P32：任务清晰度 × 验证风险四象限落地判断 | [speaker.html#p32-step-1](../../courseware/ch09/speaker.html#p32-step-1) |
| `p33` | `9.2-ppt-8` | 走到 2026-05：表面回归 Vibe | 复用 U2G-P33（校准 2026-05 节点）：表面回到 Vibe，底层工程化更重 | [speaker.html#p33-step-1](../../courseware/ch09/speaker.html#p33-step-1) |
| `p34` | `9.2-ppt-9` | `/goal` 双端产品入口 | 复用 U2G-P34：Codex 0.128.0（objective loop）与 Claude Code 2.1.139（exit condition） | [speaker.html#p34-step-1](../../courseware/ch09/speaker.html#p34-step-1) |
| `p35` | `9.2-ppt-10` | 产品内建的新失败模态 | 复用 U2G-P35：Anthropic 2026-04-23 质量复盘收束上半场，引出 9.3 下半场 | [speaker.html#p35-step-1](../../courseware/ch09/speaker.html#p35-step-1) |
