# 第 6 章：用 GSD 构建测试闭环并完成规则变更

> 状态（2026-12-13）：章级故事线第二版与 6.1–6.5「本节内容」已确认，并同步内部大纲。讲师确认本章采用**零新增依赖验证方案**（Node.js 24+ 内置 `node:test` + `node:assert` 配合仓库既有 `lint` / `build` 与浏览器回归走查，不改写 JSON Crack 上游依赖锁文件）。6.1–6.5 全部非实操页已完成视觉重设计、公开一手资料截图（`p03a`、`p15a`、`p45a`）与课程图示接入及口播打磨。6.2 实操已录至讨论收尾，6.3 接着排任务、审计划。其他小节的录制状态沿用各节记录。

本目录保存小节备课稿。章级故事线见 [2026-11-14 第 6 章 Storyboard](../../docs/outline/proposals/2026-11-14-ch06-storyboard.md)。

| 小节 | 内容入口 | 当前制作阶段 |
| --- | --- | --- |
| 6.1 已有规范，为什么还要再接一套框架 | [STORYBOARD](lessons/01-sdd-and-gsd/STORYBOARD.md) | 14 页（含 `p01a` 第 4、5 章回顾页、`p03a` 公开说明与五步循环页、`p04a` 新项目使用取舍页、`p05a` mapper 分工图）；非实操页已完成视觉重设计与口播打磨；p06、p07 仍为实操占位 |
| 6.2 怎样在当前仓库把 GSD 工作流建起来 | [讲述页](lessons/02-build-workflow/speaker.html) · [课件](lessons/02-build-workflow/index.html) | 18 页。p16 更新五份规范，p17 至 p17c 讲七份导入受阻后改用四份清单，p17d 至 p19 核对三组讨论和 `01-CONTEXT.md`。p20 收在讨论完成，任务还没排 |
| 6.3 怎样判断这条 GSD 流程符合预期 | [讲述页](lessons/03-review-workflow/speaker.html) · [课件](lessons/03-review-workflow/index.html) | 12 页。p21 接上节的讨论，用 `$gsd-plan-phase 1` 排任务，再查遗漏和改动范围。p24 保留核对问题，等实操后补结果。 |
| 6.4 用核验过的流程完成 CR-01 与人工验收 | [课件](lessons/04-cr01-and-uat/index.html) · [讲稿](lessons/04-cr01-and-uat/speaker.html) | 12 页，先写测试、检查修改，再做人工验收。第 5、7、11 页（p34、p35、p37）为实操占位 |
| 6.5 ChatGPT 应用有哪些实用技巧值得带走 | [STORYBOARD](lessons/05-chatgpt-tricks/STORYBOARD.md) | 11 页（含项目隔离对照、对话分支树、Chat Bar 示意、`p45a` 官方桌面工作台截图页、`p46` 定时任务隔离墙图、`p48` 手机 Remote 双通路图）；已完成视觉重设计与口播打磨，待录制前按版本核验可演示项 |

## 外部佐证与图表（6.1–6.5）

总索引与复现命令见 [materials/external/README.md](materials/external/README.md)。

| 讲透问题 | 材料或图元 | 形式 | 用在哪页 |
| --- | --- | --- | --- |
| Q6.1：SDD 与 GSD 是什么关系，怎样接手已有规范 | `open-gsd/gsd-core` 固定提交 README（What is GSD Core & How it works）与 `gsd-five-step-loop-wide` 五步循环图 | 证据页：截图 + 课程手绘 SVG + `live` 原文链接 | 6.1 `p03a` |
| Q6.1：调查分工与主 Agent 核验边界 | `gsd-mapper-roles`（四角色七文档分区 + 主 Agent 抽查）配 OpenAI Codex Subagents 官方文档链接 | 课程手绘 SVG（三步揭示）+ `live` 链接 | 6.1 `p05a` |
| Q6.2：已有规范怎样交给 GSD | 五份规范分别补什么、如何导入并讨论第一阶段的做法 | 文档对照与命令流程图 + GSD Core 源码链接 | 6.2 `p15`、`p18`、`p16` 至 `p19` |
| Q6.2：零新增依赖下怎样选定自动验证方式 | Node.js 官方文档 `Test runner (node:test)` 说明与断言示例 | 证据页：截图 + `live` 原文链接 | 6.2 `p15a` |
| Q6.3：为什么只问办法会问偏 | `xyproblem.info` | 保留原文链接，不单设截图页 | 6.3 `p26` |
| Q6.3：怎么排查提示过早消失 | 对照只修好一边的例子 | 四步流程和两种处理方式 | 6.3 `p27`、`p28` |
| Q6.4：测试能发现漏掉的提示吗 | 原来没有提示与已有提示两种情况 | 双列对照 | 6.4 `p33` |
| Q6.4：怎样人工验收 | 连续五步比较与首次输入错误 | 输入和结果变化图 | 6.4 `p36`、`p36a` |
| Q6.4：测试通过后为什么还要人工验收 | Martin Fowler *Exploratory Testing* | 提示位置对比 + `live` 原文链接 | 6.4 `p38` |
| Q6.5：分清 ChatGPT 桌面工作台与课程术语 | OpenAI 官方文档 `learn.chatgpt.com/codex/app` 桌面工作台合流界面 | 证据页：截图 + `live` 原文链接 | 6.5 `p45a` |
| Q6.5：定时任务的项目文件隔离限制与手机通路 | `scheduled-task-wall`（触发源与同项目文件隔离墙）、`mobile-remote-paths`（桌面 Remote 与云端双通路） | 课程手绘 SVG（三步揭示）+ 官方说明 `live` 链接 | 6.5 `p46`、`p48` |

## 文件分工

6.2 与 6.3 的分工见[内部大纲](../../docs/outline/course-outline-internal.md#62-明确-cr-01并构建-gsd-工作流)。实际页序、讲法和操作从各节讲述页查看，旧 `STORYBOARD.md` 仅供查阅。

页面由各节 `tools/build-lesson.py` 读取同目录 `script.json` 生成 `lesson.js`。共用骨架在 [`tools/lessonkit.py`](tools/lessonkit.py)。改源文件后运行 `python3 courseware/tools/rebuild-lesson.py courseware/ch06/lessons/<节目录>`。不要手改 `lesson.js`。

## 硬约束（各节共用）

- GSD 固定为 `open-gsd/gsd-core v1.24.0`，commit `9302bb79b05978f2f061cbaf0cfe4e9929dac960`，MIT。未实测前，不能宣称实操已经走通。
- 不能另起一套规划覆盖已有五层文档；权威需求仍留在课程副本的 `docs/specs/`。
- **零新增依赖验证（2026-11-18 确认）**：衔接第 5 章不在 JSON Crack 上游仓库预装第三方测试框架的约定，自动验证优先采用 Node.js 24+ 内置 `node:test` 与 `node:assert` 搭配仓库既有 `lint` / `build` 与浏览器恢复路径回归，不改写上游 `package.json` 或 `pnpm-lock.yaml` 引入未批准依赖。
- 本章指定目标仍是 CR-01：在「输入非法时保留上次有效结果」之上，给出可见提示「上次有效结果（当前输入无效）」。四个验收案例沿用内部大纲 `AC-CR01-1` 至 `AC-CR01-4`。
- 对第五章的输入只写成检查点，不写死尚未存在的 commit、测试名单、文件路径或运行数字。CR-01 在真实实现里是缺口还是已有等价提示，等第五章实跑后再如实记录，不在分镜里预选分支。
- 5.5 不是进入第 6 章的门禁。第 7 章从独立仓库冷启动，不复制 `.planning/`。
- 课程术语里可选编码界面应称 Codex App，不要用「ChatGPT App」代指它。6.5 讲的是 ChatGPT 应用本身（网页、桌面、手机）。
- 平台交付版按 2026-10-25 约定，备课期间不逐次同步。
