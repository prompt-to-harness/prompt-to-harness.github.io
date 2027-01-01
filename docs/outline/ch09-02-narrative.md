# 9.2 上半年：先建系统，走到 Goal

> 2027-01-01 · 已落入统一课件与逐字稿页：[PPT 入口](../../courseware/ch09/index.html?mode=slides#p15) · [逐字稿页](../../courseware/ch09/speaker.html#p15-step-1) · [数据源](../../courseware/ch09/lesson.js)。尚未完成录前试讲。

[第 9 课教学设计](ch09-discussion.md#part-2) · [上一节：9.1 开篇定调](ch09-01-narrative.md) · [下一节：9.3 下半年做减法](ch09-03-narrative.md)

## 一、本节定位

浓缩复用[《从 Ultrathink 到 Goal》](https://miaodx.com/LIP/share/ultrathink-to-goal/#1)核心节点并补齐 Claude Code × Codex 双端一手版本对照，共 11 页：从 Vibe 走向持久化产物（Plan Mode / Hooks / Subagent / 进度状态四节点与社区 SDD 流派），用 `p20` 将第 7–8 课四块运行模块映射到 Skill / Context / Verification 三条演进轴并逐一展开，再用云端固定调度（Claude Routines / Cloud Scheduled Tasks 实证、多厂商跟进与超界交回本地边界）及选型四象限落到工程判断，最后走到 `/goal` 双端入口与 Anthropic 质量复盘，引出 9.3 下半年的重审与做减法。

## 二、页面与逐字稿对应（11 页 · `p15`–`p35`）

| 页码 | 编号 | 目录标题 | 对应来源 / 核心内容 | 逐字稿锚点 |
| --- | --- | --- | --- | --- |
| `p15` | `9.2-ppt-1` | 产品承认 Artifact 一等地位 | 双端版本对照：Plan Mode（CC `1.0.33` / Codex `0.94`）、Hooks（CC `1.0.38` / Codex `0.114`）、Subagent（CC `1.0.41` / Codex `0.85`）、`/todos` 与计划状态（CC `1.0.94` / Codex `0.42`）。口播对照 JSON Diff 首次输错和成功比较后再输错两种情况，讲清规格如何交接。 | [speaker.html#p15-step-1](../../courseware/ch09/speaker.html#p15-step-1) |
| `p16` | `9.2-ppt-2` | 社区 SDD 方法论收敛 | 复用 U2G-P16：Spec-Kit / OpenSpec / BMAD、GSD / gstack、Superpowers / skills 三类流派 | [speaker.html#p16-step-1](../../courseware/ch09/speaker.html#p16-step-1) |
| `p20` | `9.2-ppt-3` | 把 Harness 拆成三条演进轴 | 新增总览页：将第 7–8 课四块运行模块映射到 Skill / Context / Verification 三轴（运行控制沉底做硬底线） | [speaker.html#p20-step-1](../../courseware/ch09/speaker.html#p20-step-1) |
| `p21` | `9.2-ppt-4` | Skill 轴：能力封装与调度 | 复用 U2G-P21：MCP → Claude Skills → Codex Skills → Routines 与 Boris 定位 | [speaker.html#p21-step-1](../../courseware/ch09/speaker.html#p21-step-1) |
| `p22` | `9.2-ppt-5` | Context 轴：高信号 Token | Anthropic 原则与双端版本对照：`@import` / `AGENTS.md`（CC `0.2.107` / Codex `0.24`）→ Subagent（CC `1.0.41` / Codex `0.85`）→ Auto Compact（Codex `0.40`）→ 记忆提纯（Codex `0.97` / 离线复盘）。口播回到 JSON Diff，说明“报错前有没有成功比较过”如何改变判断。 | [speaker.html#p22-step-1](../../courseware/ch09/speaker.html#p22-step-1) |
| `p23` | `9.2-ppt-6` | Verification 轴：证据闭环 | 复用 U2G-P23（精简为单步、补证据包举例）：人肉看 → 循环内查 → 独立评审 → 证据闭环 | [speaker.html#p23-step-1](../../courseware/ch09/speaker.html#p23-step-1) |
| `p29` | `9.2-ppt-7` | Claude Routines 云端实证 | 复用 U2G-P29（合并原 `p30` 超界交回本地边界）：`auto_pr` / `issue_label` / `pr_again` / `daily_duty` 三份实证截图，注明现已更名 Cloud Scheduled Tasks 且多厂商同向跟进（Codex / Cursor / GitHub Automations） | [speaker.html#p29-step-1](../../courseware/ch09/speaker.html#p29-step-1) |
| `p32` | `9.2-ppt-8` | 任务与 Harness 选型四象限 | 复用 U2G-P32：任务清晰度 × 验证风险四象限落地判断 | [speaker.html#p32-step-1](../../courseware/ch09/speaker.html#p32-step-1) |
| `p33` | `9.2-ppt-9` | 走到 Goal：表面回归 Vibe | 复用 U2G-P33：表面回到一句目标的 Vibe，底层工程化反而更重 | [speaker.html#p33-step-1](../../courseware/ch09/speaker.html#p33-step-1) |
| `p34` | `9.2-ppt-10` | `/goal` 双端产品入口 | 复用 U2G-P34：Codex `0.128.0`（Objective Loop）与 Claude Code `2.1.139`（Exit Condition）截图对照 | [speaker.html#p34-step-1](../../courseware/ch09/speaker.html#p34-step-1) |
| `p35` | `9.2-ppt-11` | 产品内建的新失败模态 | 复用 U2G-P35：Anthropic 质量复盘（默认推理强度与 thinking-history 清理 Bug），收束上半场引出 9.3 | [speaker.html#p35-step-1](../../courseware/ch09/speaker.html#p35-step-1) |
