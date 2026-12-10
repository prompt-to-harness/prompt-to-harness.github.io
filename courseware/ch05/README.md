# 第 5 章：SDD - 逐步为 JSON Crack 添加 Diff 对比功能

> 状态（2026-12-05）：全章按 `course-prep` 轻量化模式维护，已对齐第 4 章实录提交的规范起点 `course/ch04-baseline`（`bae7d023`）。5.1（`p01`–`p10` 含 `p01a`、`p09a`）与 5.2（`p11`–`p20` 含新增拆分页 `p14a`）已完成全量口播大白话润色与前半段动态视觉重构：保留 `TASK-01`/`TASK-02` Prompt 原文、实测日志及 `jsoncrack.com` 对应实现（`ff7b7b54` / `5759efcb`）不变，拆散大块纯文字框为分步流式图解与动态水位条，5.2 轻量化不再重复讲 Prompt 五要素。5.3（`p21`–`p30` 含 `p23a`、`p24a`、`p29a`、`p29b`）已完成 `feat/ch05-03-a` vs `feat/ch05-03-b` 实跑对照回填（含前端页面红绿批注实拍、脱敏耗时与 Token 面板截图及 MiniMax-M3.1-Flash 95% 缓存费用明细），并重构 `p26`–`p29a` 为「`p26` 接手 B 组三步核查抓 2 处 CR-01 + `p27` 基于 `595183dd` 新开干净会话原地小修 1 轮（避开仅剩 12% 上下文窗口的原对话）vs A 组放弃重来 + `p28` 接入 A 组真实跨包越界 diff + `p29` 上下双轨机制对比 + `p29a` 行动决策树 + `p29b` Anthropic 官方背书」；5.4（`p31`–`p40`，含 `p36a`、`p37a`）已按「先做完 `TASK-04` 与全功能验收 → 再做好整分支 AI Review」双主线全面重构：补齐裸跑 `/review` 反面演示、四层漏斗分工与四步高质量 AI Review 模板，待正式录制补全实操截图/日志；5.5（`p41`–`p43`、`p43a`、`p44`、`p45`、`p45a`、`p46`）已按实际录屏调整为 8 页，完成画面文案、版式、口播同步，并已补齐 6 组（7 张）实操复现截图：借 5.4 只读审查会话与 `/diff` 界面实演 `/btw`（`/side`）双 Tab 追问、`/fork` 命名分叉与 Worktree 两档选择、`Command Center` 会话切换与归档、截图画红箭头贴给 AI 定位改法，以及用参谋 session 出选择题拟好正式 Prompt。5.4 实操演练具体输出待正式录制实跑后更新。现有各节 `STORYBOARD.md` 作为历史底稿只读备查，不再双写同步。

## 本章教学核心与全章约定

- **一句话主线**：拿着第 4 章提交的五层规范，在 JSON Crack 中按 `TASK-01`～`TASK-04` 一层层实现 JSON Diff：5.1–5.2 立住单任务委托与增量守界基本功，5.3–5.4 正面突破反抽卡对照、跑偏救场、全功能验收与整分支高质量 AI Review，最后交出通过本章验收的功能，并在 5.5 借 `TASK-01`～`TASK-04` 卡点带走 4 个实战招数。
- **两个讲透问题**：
  1. **怎样让单个任务有可检查的完成边界、并在界面复杂度上升时不抽卡不失控？**（5.1–5.2 立住限定范围、零依赖校验与增量守界；5.3 用临时分支“放手抽卡 vs 守边界”对照提炼锁契约、Non-goals、边界反例，并建立原地修与回检查点止损线。）
  2. **多文件改完、功能也验完了，怎么做 AI Review 才敢合入？局部通过或规则冲突时怎么处理？**（5.4 先补齐 `TASK-04` 并做全量验收与规范回环三分支分流，再先裸跑 `/review` 揭露无约束审查的误报、漏报与敷衍放行，进而用四层漏斗分工 + 独立只读审整分支 + 带规范尺子 + 三要素源码验真把 AI Review 做好。）
- **全章共用架构锚点图（`diff_arch`）**：上方展示四步模块化接线（`5.1 差异模型 src/diff/ + 不带 React 入口` → `5.2 合并图 DiffGraph.tsx + NodeData 可选字段` → `5.3 双输入与错误 pages/diff.tsx + useDiff` → `5.4 摘要、只看变化与全量验收`），下方虚线框标明全程一行不改的六文件隔离保护区（`parser.ts`、`JSONCrackComponent.tsx`、`pages/editor.tsx`、`features/editor/**`、`useFile.ts`、`useJson.ts`，外加禁止复用的原 `NotSupported.tsx` 与零源码改动的 `apps/vscode`）。
- **规范基线口径**：对齐 `course/ch04-baseline`（`bae7d023`）：32 条 Approved（`REQ-001`～`REQ-031`、`REQ-038`，其中 `REQ-003` 为 `null` 视同路径不存在、`REQ-038` 为不破坏现有单份 JSON 查看链路）、6 条 Draft（`REQ-032`～`REQ-037`，仅 `REQ-032` 在 `TASK-01` 留单一可替换数值比较点，其余本轮不落地）、5 条 Deferred（`REQ-039`～`REQ-043`）；`TASK-01` 离线核对覆盖 `c01`–`c13` 共 13 组素材，`TASK-04` 整体验收覆盖全套 20 组素材、`AC-01`～`AC-23` 及 `www` / `jsoncrack-react` / `vscode` 三端 `lint` 与 `build`；`CR-01` 旧结果可见提示文案与完整测试闭环留给第 6 章。

## 各节入口与当前状态

| 小节 | 展示与阅读 | 逐字稿 | 当前状态 |
| --- | --- | --- | --- |
| 5.1 规范写好了，怎么知道第一个任务做对了 | [PPT](lessons/01-diff-model/index.html?mode=slides#p01) | [讲解全文](lessons/01-diff-model/speaker.html) | 已完成全量口播大白话润色与前半段（`p01`–`p07`）动态图解重做；保留 Prompt/实测记录与 `p08`–`p10` 视觉骨架并顺滑衔接 5.2 |
| 5.2 字段删掉了，结果图上怎样看见它 | [PPT](lessons/02-merge-graph/index.html?mode=slides#p11) | [讲解全文](lessons/02-merge-graph/speaker.html) | 已完成全量口播大白话润色、新增上限水位拆分页 `p14a` 与 `p15` 轻量化改写；保留 Prompt/实测记录与 `p18`–`p20` 视觉骨架 |
| 5.3 不设边界会怎么翻车？双输入与跑偏救场 | [PPT](lessons/03-dual-input/index.html?mode=slides#p21) | [讲解全文](lessons/03-dual-input/speaker.html) | 已更新为 14 页（`p21`–`p23`、`p23a`、`p24`、`p24a`、`p25`–`p29`、`p29a`、`p29b`、`p30`）：补齐同目标 A/B 示例 Prompt，回填前端实拍红绿批注页 `p23a`、耗时/Token 与 MiniMax-M3.1-Flash 开销明细，并重构 `p26`–`p29b` 为「`p26` 接手 B 组三步核查抓 2 处 CR-01 + `p27` 新开干净会话原地小修 1 轮 vs A 组放弃重来 + `p28` 接入 A 组真实跨包越界 diff + `p29` 上下双轨机制对比 + `p29a` 行动决策树 + `p29b` Anthropic 官方背书」 |
| 5.4 功能做完了怎么敢合？整体验收与 AI Review | [PPT](lessons/04-acceptance/index.html?mode=slides#p31) | [讲解全文](lessons/04-acceptance/speaker.html) | 已按双主线重构并完成大白话与流程视觉升级（`p31`–`p36`、`p36a`、`p37`、`p37a`、`p38`–`p40`）：前半补完 `TASK-04` 三处界面、走完 23 条验收与三端构建；后半先裸跑 `/review` 揭露误报与漏报痛点，再通过四层漏斗分工与「换窗口、带规矩、要三样证据、人看代码拍板」四步流程做准 AI Review |
| 5.5 做着做着卡住了，还有哪些招数可以带走 | [PPT](lessons/05-takeaways/index.html?mode=slides#p41) | [讲解全文](lessons/05-takeaways/speaker.html) | 已对齐 5.5 实录调整为 8 页（`p41`–`p43`、`p43a`、`p44`、`p45`、`p45a`、`p46`）：文字、口播与 6 组（7 张）实操复现截图已全部同步到位（`/btw` 双 Tab、`/fork` 与 Worktree 选择、会话切换与归档、红箭头截图定位、参谋出选择题拟正式 Prompt） |

## 维护与生成说明

页面源在各节 `tools/build-lesson.py`，章内共用骨架与组件在 [tools/lessonkit.py](tools/lessonkit.py)，章级样式在 [chapter.css](chapter.css)，口播唯一来源在各节 `script.json`。修改源文件后运行 `python3 courseware/tools/rebuild-lesson.py courseware/ch05/lessons/<节目录>` 或直接执行对应 `build-lesson.py`，不要手改生成物 `lesson.js`。
