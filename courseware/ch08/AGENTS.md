# 第 8 课课件维护规则

进入本目录先按[仓库规则](../../AGENTS.md#第-8-课)核对任务范围。日常备课从[维护指南的任务表](README.md)选入口。

- **全章 PPT 共用一份页序。** 先读[分节接入与跨节验收](README.md#chapter-slides)。各 Agent 只在本节登记展示页、步骤和讲述定位。不得用 URL 参数选择页集、另建独立演示入口或直接增删全章数组。交接前核对普通入口、相邻节和逐字稿回链，导航检查已接入 `make check`。
- **写入边界。** 节源（`section-8.X.json`）、共享原问和自动生成的课件数据（`lesson.js`、`script.json`、`storyboard-*.js`、`lesson-sources.js`）由统一保存程序写入。Agent 只编辑[命令行导出的副本](README.md#commands)，不要在工作区手改这些文件。手写代码和生成片段的边界见[播放器维护入口](README.md#code)。
- **分节稿与总账的双向迭代。** `docs/outline/ch08-0X-narrative.md` 已与 `ch08_sync` 解耦，不参与程序构建与校验，各节互不阻塞。`narrative.md`（规划文档）与 `section-8.X.json`（课件自动生成总账）是双向迭代关系：写逐字稿或做 PPT 深化时允许推翻和改进旧规划，不必死守原稿；发现两者有差异时先判断哪边是最近一次确认的推进成果（拿不准先问讲师），阶段收口时双向对齐并清理旧占位。修改 `docs/outline/` 仍遵守[写入权限](../../docs/outline/README.md#write-permission)。
- **验证。** 按[标准流程](README.md#workflow)在修改前后检查。遇到差异或冲突先按[恢复说明](README.md#recovery)核对，交接前完成[核验清单](README.md#verify)。
