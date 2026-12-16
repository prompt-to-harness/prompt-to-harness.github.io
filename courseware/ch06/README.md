# 第 6 章：用 GSD 构建测试闭环并完成规则变更

> 状态（2026-12-16）  6.5 从学员提问引出 AI Working 的四步思路，原版封存于 Git 提交 `020feb9`。6.1–6.4 沿用已确认的章级分工和零新增依赖验证方案。6.2 实操已录至讨论收尾，6.3 接着排任务、审计划。6.4 先回放执行与验收，再用“只改好右边”回顾第六章。其他小节的录制状态沿用各节记录。

本章当前安排见[内部大纲](../../docs/outline/course-outline-internal.md#ch06-qa)。[2026-11-14 章级故事线](../../docs/outline/proposals/2026-11-14-ch06-storyboard.md)保留旧版讨论。

| 小节 | 内容入口 | 当前制作阶段 |
| --- | --- | --- |
| 6.1 已有规范，为什么还要再接一套框架 | [STORYBOARD](lessons/01-sdd-and-gsd/STORYBOARD.md) | 14 页（含 `p01a` 第 4、5 章回顾页、`p03a` 公开说明与五步循环页、`p04a` 新项目使用取舍页、`p05a` mapper 分工图）；非实操页已完成视觉重设计与口播打磨；p06、p07 仍为实操占位 |
| 6.2 怎样在当前仓库把 GSD 工作流建起来 | [讲述页](lessons/02-build-workflow/speaker.html) · [课件](lessons/02-build-workflow/index.html) | 18 页。p16 更新五份规范，p17 至 p17c 讲七份导入受阻后改用四份清单，p17d 至 p19 核对三组讨论和 `01-CONTEXT.md`。p20 收在讨论完成，任务还没排 |
| 6.3 怎样判断这条 GSD 流程符合预期 | [讲述页](lessons/03-review-workflow/speaker.html) · [课件](lessons/03-review-workflow/index.html) | 13 页。p21 用 `$gsd-plan-phase 1` 排任务。p24 拿新旧两条验收查任务，p24a 看改动范围、执行顺序和暂停条件，实操后补核对结果。p31 回顾做过的事和三招，用两边输错却只报一边的例子引出 6.4。 |
| 6.4 用核验过的流程完成 CR-01 与人工验收 | [讲述页](lessons/04-cr01-and-uat/speaker.html) · [课件](lessons/04-cr01-and-uat/index.html) | 12 页。前六页回放执行与验收。后六页从[加一句提示，至于这么麻烦吗？](lessons/04-cr01-and-uat/index.html?mode=slides#p41)出发，回顾 GSD 怎么接手已有项目，再看换了工具如何沿用 SDD |
| 6.5 如何重构 AI Working 思路 | [讲述页](lessons/05-chatgpt-tricks/speaker.html) · [课件](lessons/05-chatgpt-tricks/index.html) | 11 页（p62a、p62b、p63–p71）。学员的共同问题、四步思路、两处提醒、高校报销的 Skill 工作流、讲师的工具搭配。无实操 |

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
| Q6.4：改功能前为什么停 | 原页面和 GSD 的测试结果 | 六步手绘图、报错原图、改前改后的测试对照 | 6.4 `p32`、`p34`、`p35` |
| Q6.4：只改好右边时哪句话消失 | 同一页连续三次输入 | 两边都错、只改右边、两边都改好 | 6.4 `p36` |
| Q6.4：窄屏问题怎么记 | 宽屏和窄屏实拍、讲师复查、GSD 验收记录 | 看右边的节点，核对两次回复和最终结果 | 6.4 `p37`、`p40` |
| Q6.4：一句话漏了什么 | 旧页面、改后的提示与原来的四条验收 | 用“只改好右边”分清报错和旧图提示 | 6.4 `p41` 至 `p43` |
| Q6.4：换了工具还能怎么做 | 六步回顾、任务大小对照、第四至第六章 | 假设增加导出按钮，用同一条要求指导开发和验收 | 6.4 `p44` 至 `p46` |
| Q6.5：怎么让 AI 把事做对，自己也能省点力 | 学员群提问匿名节选 | 分组看原话，对照结果与人的投入 | 6.5 `p62a`、`p62b` |
| Q6.5：文案标题省去了什么 | 今日头条与腾讯云开发者社区的标题、正文对照 | 原文截图片段和原文链接 | 6.5 `p65` |
| Q6.5：材料会发给谁 | Anthropic 2026 年 9 月报告 GTG-16002 | 两处原文截图和报告链接 | 6.5 `p66` |
| Q6.5：哪些步骤可以合成一个 Skill | 复用四步图，展示报销依赖和缩放差别 | 分步 SVG 示意 | 6.5 `p63`、`p67–p69` |
| Q6.5：工具能接哪些服务 | 阿里巴巴千问与淘宝互通公告 | 标题截图和原文链接 | 6.5 `p70` |

## 文件分工

6.2 与 6.3 的分工见[内部大纲](../../docs/outline/course-outline-internal.md#62-明确-cr-01并构建-gsd-工作流)。实际页序、讲法和操作从各节讲述页查看，旧 `STORYBOARD.md` 仅供查阅。

页面由各节 `tools/build-lesson.py` 读取同目录 `script.json` 生成 `lesson.js`。共用骨架在 [`tools/lessonkit.py`](tools/lessonkit.py)。改源文件后运行 `python3 courseware/tools/rebuild-lesson.py courseware/ch06/lessons/<节目录>`。不要手改 `lesson.js`。

## 硬约束（各节共用）

- GSD 固定为 `open-gsd/gsd-core v1.24.0`，commit `9302bb79b05978f2f061cbaf0cfe4e9929dac960`，MIT。未实测前，不能宣称实操已经走通。
- 不能另起一套规划覆盖已有五层文档；权威需求仍留在课程副本的 `docs/specs/`。
- **零新增依赖验证（2026-11-18 确认）**：衔接第 5 章不在 JSON Crack 上游仓库预装第三方测试框架的约定，自动验证优先采用 Node.js 24+ 内置 `node:test` 与 `node:assert` 搭配仓库既有 `lint` / `build` 与浏览器恢复路径回归，不改写上游 `package.json` 或 `pnpm-lock.yaml` 引入未批准依赖。
- 本章指定目标仍是 CR-01：在「输入非法时保留上次有效结果」之上，给出可见提示「上次有效结果（当前输入无效）」。四个验收案例沿用内部大纲 `AC-CR01-1` 至 `AC-CR01-4`。
- 6.4 用 6.3 审过的计划。此次 18 条自动化测试全部通过，验收记录共 7 项，6 项通过、1 项有问题。旧的窄屏问题单独跟进，阶段未通过。跟做按自己的实际结果判断。
- 5.5 不是进入第 6 章的门禁。第 7 章从独立仓库冷启动，不复制 `.planning/`。
- 课程里用 Codex App 指编码图形界面。6.5 的工具选择和打磨时间是讲师个人经验。群聊只用已遮盖或裁掉身份信息的提问片段，原图不入库。其他画面用公开原文截图和报销示意图，不上传真实业务文件。
- 平台交付版按 2026-10-25 约定，备课期间不逐次同步。
