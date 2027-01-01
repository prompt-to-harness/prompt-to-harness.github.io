# 9.1 开篇定调与演进框架

> 2026-12-27 · 已落入统一课件与逐字稿页：[PPT 入口](../../courseware/ch09/index.html?mode=slides#p01) · [逐字稿页](../../courseware/ch09/speaker.html#p01-step-1) · [数据源](../../courseware/ch09/lesson.js)。尚未完成录前试讲。

[第 9 课教学设计](ch09-discussion.md#part-1) · [复用策略与整体结构](ch09-discussion.md#structure)

## 一、本节定位

沿 2025 年底到 2026 年底的时间线完成整课开篇定调与上半场演进框架：先用第 8 课两维实测建立“模型能力与 Harness 相辅相成、边界随升级移动”的直觉，顺滑完成从“产品内 Agent”到“开发用 Coding Agent”的视角切换；复用[《从 Ultrathink 到 Goal》](https://miaodx.com/LIP/share/ultrathink-to-goal/#1) Slide 03–09 立住三问标尺与上下半场时间锚点；随后一口气讲透 Vibe → SDD → Harness 三轴（Slide 10–25），以三轴收束完成本节，引出 [9.2 工程落地与走到 Goal](ch09-02-narrative.md)。

## 二、页面与逐字稿对应（23 页 · `p01`–`p07` + `p10`–`p25`）

| 页码 | 编号 | 目录标题 | 对应原课件 / 改动 | 逐字稿锚点 |
| --- | --- | --- | --- | --- |
| `p01` | `9.1-ppt-1` | 2026 全年演进总览 | 替换 Slide 01，立住上下半场总主线 | [speaker.html#p01-step-1](../../courseware/ch09/speaker.html#p01-step-1) |
| `p02` | `9.1-ppt-2` | 第 8 课两维实测对照 | 替换 Slide 02：Inspect 四版实图（`MiniMax-M4` M1→M4）+ 固定 M3 换 `Kimi` 对照（第 6 轮收口 18 次→1 次） | [speaker.html#p02-step-1](../../courseware/ch09/speaker.html#p02-step-1) |
| `p03` | `9.1-ppt-3` | 社区信号与工程瓶颈移位 | 复用 Slide 03–05：Karpathy 原帖 + HumanLayer 文章截图 + 三类工程体感 | [speaker.html#p03-step-1](../../courseware/ch09/speaker.html#p03-step-1) |
| `p04` | `9.1-ppt-4` | 同模型不同 Harness 实证 | 复用 Slide 06–07：25.7pp 与 Endor Labs / Meta-Harness / ForgeCode 三组数据 | [speaker.html#p04-step-1](../../courseware/ch09/speaker.html#p04-step-1) |
| `p05` | `9.1-ppt-5` | 拆解 Harness 的三个维度 | 复用 Slide 08：Skill（行动入口）/ Context（信息入口）/ Verification（退出条件） | [speaker.html#p05-step-1](../../courseware/ch09/speaker.html#p05-step-1) |
| `p06` | `9.1-ppt-6` | 2026 上半年：先建系统 | 复用 Slide 09：四段主线 + 五层接管 + Claude Code / Codex `/goal` 实图 | [speaker.html#p06-step-1](../../courseware/ch09/speaker.html#p06-step-1) |
| `p07` | `9.1-ppt-7` | 2026 下半年：重审与做减法 | 新增 Slide 09b：Boris Lex #507 截图 + Anthropic 12/16 + MiniMax 12/08 信号，衔接 `p10` Vibe 段 | [speaker.html#p07-step-1](../../courseware/ch09/speaker.html#p07-step-1) |
| `p10` | `9.1-ppt-8` | Vibe 段：责任全在人手里 | 复用 U2G-P10，口播轻提个人主页经历 | [speaker.html#p10-step-1](../../courseware/ch09/speaker.html#p10-step-1) |
| `p11` | `9.1-ppt-9` | 0.2 时代的三维人工承担 | 复用 U2G-P11：Skill / Context / Verification 三维人工职责 | [speaker.html#p11-step-1](../../courseware/ch09/speaker.html#p11-step-1) |
| `p12` | `9.1-ppt-10` | 一次性 Prompt 与社区 Hack | 复用 U2G-P12：早期手工做法成为后续产品内建原型 | [speaker.html#p12-step-1](../../courseware/ch09/speaker.html#p12-step-1) |
| `p13` | `9.1-ppt-11` | SDD 段：转向 Artifact 驱动 | 复用 U2G-P13，口播轻提 JSON Diff 项目经历 | [speaker.html#p13-step-1](../../courseware/ch09/speaker.html#p13-step-1) |
| `p14` | `9.1-ppt-12` | Durable Artifacts 成为接口 | 复用 U2G-P14：spec / plan / todos / state 持久落盘 | [speaker.html#p14-step-1](../../courseware/ch09/speaker.html#p14-step-1) |
| `p15` | `9.1-ppt-13` | 1.0.x 承认 Artifact 一等地位 | 复用 U2G-P15：Plan mode / Hooks / Subagent / `/todos` | [speaker.html#p15-step-1](../../courseware/ch09/speaker.html#p15-step-1) |
| `p16` | `9.1-ppt-14` | 社区 SDD 方法论收敛 | 复用 U2G-P16：Spec-Kit / OpenSpec / GSD / gstack / Superpowers | [speaker.html#p16-step-1](../../courseware/ch09/speaker.html#p16-step-1) |
| `p17` | `9.1-ppt-15` | SDD 是 Harness 的输入层 | 复用 U2G-P17：Artifact 交给 Runtime 执行、隔离与验证 | [speaker.html#p17-step-1](../../courseware/ch09/speaker.html#p17-step-1) |
| `p18` | `9.1-ppt-16` | Harness 段：三轴工程化 | 复用 U2G-P18：承接 SDD 进入三轴主干 | [speaker.html#p18-step-1](../../courseware/ch09/speaker.html#p18-step-1) |
| `p19` | `9.1-ppt-17` | 生成成本归零后的三轴瓶颈 | 复用 U2G-P19：Skill / Context / Verification 重新框定 Harness | [speaker.html#p19-step-1](../../courseware/ch09/speaker.html#p19-step-1) |
| `p20` | `9.1-ppt-18` | 三轴责任转移总览 | 复用 U2G-P20：人手动承担 → Harness 显式化 → 产品内建 | [speaker.html#p20-step-1](../../courseware/ch09/speaker.html#p20-step-1) |
| `p21` | `9.1-ppt-19` | Skill 轴：能力封装与调度 | 复用 U2G-P21：Prompt → Skills → Claude Routines | [speaker.html#p21-step-1](../../courseware/ch09/speaker.html#p21-step-1) |
| `p22` | `9.1-ppt-20` | Context 轴：高信号 Token | 复用 U2G-P22：Transcript → `@import` / Subagent / Compact / 蒸馏 | [speaker.html#p22-step-1](../../courseware/ch09/speaker.html#p22-step-1) |
| `p23` | `9.1-ppt-21` | Verification 轴：证据闭环 | 复用 U2G-P23：人工审查 → In-loop → Fresh Evaluator → Evidence Loop | [speaker.html#p23-step-1](../../courseware/ch09/speaker.html#p23-step-1) |
| `p24` | `9.1-ppt-22` | 社区工程纪律封装 | 复用 U2G-P24：mattpocock/skills 与 gstack（为 9.3 埋伏笔） | [speaker.html#p24-step-1](../../courseware/ch09/speaker.html#p24-step-1) |
| `p25` | `9.1-ppt-23` | 三轴演进收束 | 复用 U2G-P25：收束 9.1 框架，引出 9.2 工程落地 | [speaker.html#p25-step-1](../../courseware/ch09/speaker.html#p25-step-1) |
