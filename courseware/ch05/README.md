# 第 5 章：SDD - 按规格分片实现 JSON Diff

> 状态（2026-11-30）：全章按 `course-prep` 轻量化模式维护，已对齐第 4 章实录提交的规格基线 `course/ch04-baseline`（`bae7d023`）。5.1 已录页（`p01`–`p07`）与 5.2 已录页（`p11`–`p17`）保持原样不动；5.1 `p08` 已改写为「零散木桩 vs 篱笆连成一片成围栏」对照页（只有 13 组 case 串在一起才能证明功能完整），末尾已重构为 `p09` + 新增 `p09a` + `p10`，把 `p05`–`p07` 实操倒带提炼成单任务三招基本功（发短指令指文件、建报错回路让 AI 自修、人定答案加故意改坏验真）并平滑衔接 5.2 `p11`；5.2 `p18` 已升级为“穿墙越界 vs 三道闸门锁死”分步动态 SVG 对照图并直连 `p19`（不再需要剪 `p18` 尾句），`p19`–`p20` 承接纯数据基本功并宣告 5.3 起换挡进入深水区。5.3–5.5 已重构为三个独立工程主题：5.3（`p21`–`p30`）围绕 `/diff` 双输入做临时分支“放手抽卡 vs 守边界”对照、Anti-gacha 三件套与跑偏/XY 绕弯救场；5.4（`p31`–`p40`）围绕功能收尾与整体验收展开大改动四层漏斗 Review、抓 `/review` 幻觉三要素与防过度验证；5.5（`p41`–`p47`）拿掉 Remotion 插件与 `/compact`、`/init` 重复清单，聚焦 4 个高频卡点招数（含另开只读参谋 Agent 理思路起草 Prompt）与大项目中场能力复盘。实操占位页（`p26`、`p27`、`p36`、`p37`）与 5.3 `p24` 临时分支实跑对照数据待正式录制实跑后填入。现有各节 `STORYBOARD.md` 作为历史底稿只读备查，不再双写同步。

## 本章教学核心与全章约定

- **一句话主线**：拿着第 4 章提交的五层规格基线，在 JSON Crack 中按 `TASK-01`～`TASK-04` 一层层实现 JSON Diff：5.1–5.2 立住单任务委托与增量守界基本功，5.3–5.4 正面突破反抽卡对照、跑偏救场、大改动分层 Review、防 AI 幻觉与验证尺度，最后交出通过本章验收的功能，并在 5.5 带走高频卡点招数与大项目中场复盘。
- **两个讲透问题**：
  1. **怎样让单个任务有可检查的完成边界、并在界面复杂度上升时不抽卡不失控？**（5.1–5.2 立住限定范围、零依赖校验与增量守界；5.3 用临时分支“放手抽卡 vs 守边界”对照提炼锁契约、Non-goals、边界反例，并建立原地修与回检查点止损线。）
  2. **多文件大改动怎么 Review 才敢合入？局部通过或规则冲突时怎么处理？**（5.4 用四层漏斗审法筛掉 80% 噪音、拿三要素抓 `/review` 幻觉、按不可逆风险拿捏验证尺度，并用规格回环三分支分流规则偏离、漏案例与人批改 Spec。）
- **全章共用架构锚点图（`diff_arch`）**：上方展示四步切片接线（`5.1 差异模型 src/diff/ + 无 React 入口` → `5.2 合并图映射 DiffGraph.tsx + NodeData 可选字段` → `5.3 双输入与错误 pages/diff.tsx + useDiff` → `5.4 摘要、只看变化与全量验收`），下方虚线框标明全程一行不改的六文件隔离保护区（`parser.ts`、`JSONCrackComponent.tsx`、`pages/editor.tsx`、`features/editor/**`、`useFile.ts`、`useJson.ts`，外加禁止复用的原 `NotSupported.tsx` 与零源码改动的 `apps/vscode`）。
- **规格基线口径**：对齐 `course/ch04-baseline`（`bae7d023`）：32 条 Approved（`REQ-001`～`REQ-031`、`REQ-038`，其中 `REQ-003` 为 `null` 视同路径不存在、`REQ-038` 为不破坏现有单份 JSON 查看链路）、6 条 Draft（`REQ-032`～`REQ-037`，仅 `REQ-032` 在 `TASK-01` 留单一可替换数值比较点，其余本轮不落地）、5 条 Deferred（`REQ-039`～`REQ-043`）；`TASK-01` 离线核对覆盖 `c01`–`c13` 共 13 组素材，`TASK-04` 整体验收覆盖全套 20 组素材、`AC-01`～`AC-23` 及 `www` / `jsoncrack-react` / `vscode` 三端 `lint` 与 `build`；`CR-01` 旧结果可见提示文案与完整测试闭环留给第 6 章。

## 各节入口与当前状态

| 小节 | 展示与阅读 | 逐字稿 | 当前状态 |
| --- | --- | --- | --- |
| 5.1 规格写好了，怎么知道第一个任务做对了 | [PPT](lessons/01-diff-model/index.html?mode=slides#p01) | [讲解全文](lessons/01-diff-model/speaker.html) | `p01`–`p07` 已录页保持不动；`p08` 改为「零散木桩 vs 篱笆连成一片才成围栏」视觉对照；`p09`、`p09a` 与 `p10` 重构为单任务三招通俗基本功倒带复盘并衔接 5.2 `p11` |
| 5.2 字段删掉了，结果图上怎样看见它 | [PPT](lessons/02-merge-graph/index.html?mode=slides#p11) | [讲解全文](lessons/02-merge-graph/speaker.html) | `p11`–`p17` 已录页保持不动；`p18` 已升级为动态架构“穿墙越界 vs 三道闸门”对照 SVG 并直连 `p19`；`p19`–`p20` 改写为基本功收束与后半章换挡预告 |
| 5.3 不设边界会怎么翻车？双输入与跑偏救场 | [PPT](lessons/03-dual-input/index.html?mode=slides#p21) | [讲解全文](lessons/03-dual-input/speaker.html) | `p21`–`p25`、`p28`–`p30` 已重构为反抽卡临时分支对照、Non-goals、识破 XY 绕弯与果断回检查点救场；`p24` 实跑数据及 `p26`–`p27` 实操页待录制补齐 |
| 5.4 改了一大堆怎么敢用？分层 Review 与整体验收 | [PPT](lessons/04-acceptance/index.html?mode=slides#p31) | [讲解全文](lessons/04-acceptance/speaker.html) | `p31`–`p35`、`p38`–`p40` 已重构为大改动四层漏斗 Review、抓 `/review` 幻觉三要素、防过度验证与规格回环分流；`p36`–`p37` 实操页待录制补齐 |
| 5.5 做着做着卡住了，还有哪些招数可以带走 | [PPT](lessons/05-takeaways/index.html?mode=slides#p41) | [讲解全文](lessons/05-takeaways/speaker.html) | 已重设计为 7 页（`p41`–`p47`），拿掉 Remotion 插件与命令清单，聚焦 `/side`、`/fork`、半成品截图、只读参谋 Agent 理思路起草 Prompt 与大项目中场能力复盘 |

## 维护与生成说明

页面源在各节 `tools/build-lesson.py`，章内共用骨架与组件在 [tools/lessonkit.py](tools/lessonkit.py)，章级样式在 [chapter.css](chapter.css)，口播唯一来源在各节 `script.json`。修改源文件后运行 `python3 courseware/tools/rebuild-lesson.py courseware/ch05/lessons/<节目录>` 或直接执行对应 `build-lesson.py`，不要手改生成物 `lesson.js`。
