# 第 5 章：SDD - 一步步做出 JSON Diff

> 状态（2026-12-05）：全章按 `course-prep` 轻量化模式维护，已对齐第 4 章实录提交的规范起点 `course/ch04-baseline`（`bae7d023`）。5.1（`p01`–`p10` 含 `p09a`）与 5.2（`p11`–`p20` 含新增拆分页 `p14a`）已完成全量口播大白话润色与前半段动态视觉重构：保留 `TASK-01`/`TASK-02` Prompt 原文、实测日志及 `jsoncrack.com` 对应实现（`ff7b7b54` / `5759efcb`）不变，拆散大块纯文字框为分步流式图解与动态水位条，5.2 轻量化不再重复讲 Prompt 五要素。5.3（`p21`–`p30` 含 `p23a`、`p24a`、`p29a`）已完成 `feat/ch05-03-a` vs `feat/ch05-03-b` 实跑对照回填（含前端页面红绿批注实拍、脱敏耗时与 Token 面板截图及 MiniMax-M3.1-Flash 95% 缓存费用明细）；5.4（`p31`–`p40`）围绕功能收尾与整体验收展开大改动四层漏斗 Review、抓 `/review` 幻觉三要素与防过度验证；5.5（`p41`–`p47`）拿掉 Remotion 插件与 `/compact`、`/init` 重复清单，聚焦 4 个高频卡点招数（含另开只读参谋 Agent 理思路起草 Prompt）与大项目中场能力复盘。5.4 实操占位页（`p36`、`p37`）待正式录制实跑后填入。现有各节 `STORYBOARD.md` 作为历史底稿只读备查，不再双写同步。

## 本章教学核心与全章约定

- **一句话主线**：拿着第 4 章提交的五层规范，在 JSON Crack 中按 `TASK-01`～`TASK-04` 一层层实现 JSON Diff：5.1–5.2 立住单任务委托与增量守界基本功，5.3–5.4 正面突破反抽卡对照、跑偏救场、大改动分层 Review、防 AI 幻觉与验证尺度，最后交出通过本章验收的功能，并在 5.5 带走高频卡点招数与大项目中场复盘。
- **两个讲透问题**：
  1. **怎样让单个任务有可检查的完成边界、并在界面复杂度上升时不抽卡不失控？**（5.1–5.2 立住限定范围、零依赖校验与增量守界；5.3 用临时分支“放手抽卡 vs 守边界”对照提炼锁契约、Non-goals、边界反例，并建立原地修与回检查点止损线。）
  2. **多文件大改动怎么 Review 才敢合入？局部通过或规则冲突时怎么处理？**（5.4 用四层漏斗审法筛掉 80% 噪音、拿三要素抓 `/review` 幻觉、按不可逆风险拿捏验证尺度，并用规范回环三分支分流规则偏离、漏案例与人批改 Spec。）
- **全章共用架构锚点图（`diff_arch`）**：上方展示四步模块化接线（`5.1 差异模型 src/diff/ + 不带 React 入口` → `5.2 合并图 DiffGraph.tsx + NodeData 可选字段` → `5.3 双输入与错误 pages/diff.tsx + useDiff` → `5.4 摘要、只看变化与全量验收`），下方虚线框标明全程一行不改的六文件隔离保护区（`parser.ts`、`JSONCrackComponent.tsx`、`pages/editor.tsx`、`features/editor/**`、`useFile.ts`、`useJson.ts`，外加禁止复用的原 `NotSupported.tsx` 与零源码改动的 `apps/vscode`）。
- **规范基线口径**：对齐 `course/ch04-baseline`（`bae7d023`）：32 条 Approved（`REQ-001`～`REQ-031`、`REQ-038`，其中 `REQ-003` 为 `null` 视同路径不存在、`REQ-038` 为不破坏现有单份 JSON 查看链路）、6 条 Draft（`REQ-032`～`REQ-037`，仅 `REQ-032` 在 `TASK-01` 留单一可替换数值比较点，其余本轮不落地）、5 条 Deferred（`REQ-039`～`REQ-043`）；`TASK-01` 离线核对覆盖 `c01`–`c13` 共 13 组素材，`TASK-04` 整体验收覆盖全套 20 组素材、`AC-01`～`AC-23` 及 `www` / `jsoncrack-react` / `vscode` 三端 `lint` 与 `build`；`CR-01` 旧结果可见提示文案与完整测试闭环留给第 6 章。

## 各节入口与当前状态

| 小节 | 展示与阅读 | 逐字稿 | 当前状态 |
| --- | --- | --- | --- |
| 5.1 规范写好了，怎么知道第一个任务做对了 | [PPT](lessons/01-diff-model/index.html?mode=slides#p01) | [讲解全文](lessons/01-diff-model/speaker.html) | 已完成全量口播大白话润色与前半段（`p01`–`p07`）动态图解重做；保留 Prompt/实测记录与 `p08`–`p10` 视觉骨架并顺滑衔接 5.2 |
| 5.2 字段删掉了，结果图上怎样看见它 | [PPT](lessons/02-merge-graph/index.html?mode=slides#p11) | [讲解全文](lessons/02-merge-graph/speaker.html) | 已完成全量口播大白话润色、新增上限水位拆分页 `p14a` 与 `p15` 轻量化改写；保留 Prompt/实测记录与 `p18`–`p20` 视觉骨架 |
| 5.3 不设边界会怎么翻车？双输入与跑偏救场 | [PPT](lessons/03-dual-input/index.html?mode=slides#p21) | [讲解全文](lessons/03-dual-input/speaker.html) | 已更新为 13 页（`p21`–`p23`、`p23a`、`p24`、`p24a`、`p25`–`p29`、`p29a`、`p30`）：补齐同目标 A/B 示例 Prompt，并回填前端实拍红绿批注页 `p23a`、`feat/ch05-03-a` vs `feat/ch05-03-b` 实跑改动规模、耗时/Token 脱敏截图、MiniMax-M3.1-Flash（95% 缓存）开销对比及 `p26`–`p27` 实测数据 |
| 5.4 改了一大堆怎么敢用？分层 Review 与整体验收 | [PPT](lessons/04-acceptance/index.html?mode=slides#p31) | [讲解全文](lessons/04-acceptance/speaker.html) | 已重构为 12 页（`p31`–`p34`、`p34a`、`p35`、`p35a`、`p36`–`p40`）：语言大白话化，四层漏斗与 `/review` 抓假意见加顺序动效，补上 Codex `/review` 官方文档与 Martin Fowler 文章一手截图；`p36`–`p37` 实操模板待录制补齐 |
| 5.5 做着做着卡住了，还有哪些招数可以带走 | [PPT](lessons/05-takeaways/index.html?mode=slides#p41) | [讲解全文](lessons/05-takeaways/speaker.html) | 已重构为 8 页（`p41`–`p45`、`p45a`、`p46`–`p47`）：语言大白话化，补入 `/side` 隔离与半成品截图改 UI 两条教学动图、Anthropic「先访谈定 SPEC 再开干净新会话」官方截图，以及中场能力台阶盘点 |

## 维护与生成说明

页面源在各节 `tools/build-lesson.py`，章内共用骨架与组件在 [tools/lessonkit.py](tools/lessonkit.py)，章级样式在 [chapter.css](chapter.css)，口播唯一来源在各节 `script.json`。修改源文件后运行 `python3 courseware/tools/rebuild-lesson.py courseware/ch05/lessons/<节目录>` 或直接执行对应 `build-lesson.py`，不要手改生成物 `lesson.js`。
