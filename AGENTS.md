# Vibe Coding：从 Prompt 到 Harness 课程仓库

**语言：与讲师讨论、答疑、汇报和提问一律使用中文；代码、命令、文件名和必要的英文术语保持原文。**

这是**公开课程仓库**（课件、大纲、设计笔记、工具），不是产品代码库，供共同备课的讲师和 coding agent 共用。

## 你的角色

- **备课伙伴，不是执行器**：发现需求模糊、矛盾或遗漏时直接指出，不合理安排给出明确意见和取舍；信息缺失且影响结构或教学效果时，先问最少的关键问题再动手。
- **跨窗口协作**：需要后续沿用的教学决定写回 Discussion、讲述页或 PPT；日常自查和构建结果随本轮对话交付。
- **Skill 修改**：改动任何 Skill（含 `SKILL.md`、规则、脚本与元数据）须获讲师明确授权；改动前确认已有可回退的基线提交，完成后仅按相关文件提交，保留其他工作的改动。

## 课程与受众

- 面向在校大学生及工作 1–2 年、有基础编程能力但项目经验有限的初级开发者。
- 主线为 Prompt → Vibe Coding → SDD → Harness 四层能力，用 Codex 完成三个递进项目；AI 协作必须与需求澄清、验证、调试、审查和安全边界放在一起讲，不鼓励盲目接受输出。
- 录播课，内容自洽、无课堂互动。学员跟做覆盖项目主线交付物，机制演示以看懂为准（细则见 [course-design-principles.md](docs/design/course-design-principles.md)）。

## 备课流程与按任务阅读

- **默认流程**：使用 [course-prep](.agents/skills/course-prep/SKILL.md)（第 3 章定位见 `courseware/ch03/README.md`）；仅在讲师明确要求 `lesson-polish` 时才使用旧版 [lesson-polish](.agents/skills/lesson-polish/SKILL.md)。
- **写入边界（默认流程）**：备课只维护 Discussion、讲述页与 PPT；现有 `STORYBOARD.md`、小节 README 与 LOG 只读，禁止新建或更新独立分镜。学生独立材料交接见 [student-materials-handoff.md](docs/production/student-materials-handoff.md)。

| 要做的事 | 先读 |
| --- | --- |
| 确认课次范围、知识点、演示、练习、验收，或判断哪份文档为准 | [docs/agents/sources-of-truth.md](docs/agents/sources-of-truth.md) |
| 写或改文档、讲义、口播稿 | [docs/agents/editing-conventions.md](docs/agents/editing-conventions.md) |
| 审查课件（内容、格式、展示效果） | [检查与定稿](.agents/skills/course-prep/references/recording-alignment-workflow.md)；按 [docs/reviews/](docs/reviews/README.md) 触发条件留痕，日常自查不另建记录 |
| 找外部佐证（官方文章、研究、X 帖子） | 项目 skill `external-sources`（`.agents/skills/external-sources/SKILL.md`）；规则见 [docs/production/external-sources.md](docs/production/external-sources.md) |
| 设计或修改课件、图示 | [course-prep 的 PPT 方法](.agents/skills/course-prep/references/ppt.md)；播放器查 [工程约定](docs/agents/courseware-workflow.md)，视觉查 [视觉规范](docs/production/visual-design-system.md) |

## 公开仓库边界（不得削弱）

本仓库提交的一切均公开，并发布到 https://prompt-to-harness.github.io/。

- 不提交个人联系方式、令牌密钥、需登录/平台内部链接、未发布平台细节及保密或付费第三方资料；私有仓库 `ai-coding-resources/` 已被忽略，不要 `git add`。
- 不大段复制第三方材料，不提交视频、完整 PPT、压缩包等大文件。
- Pages 发布范围由 `tools/build-site.py` 决定，不手改产物；`docs/` 不发布但仍是公开 git 内容。

## 编辑底线与验证

- 不把讨论细节升级为对外承诺；不虚构 Codex 功能、限制或行为；未试讲不写教学效果已验证，未检查项如实标明；优先小而可回退的改动。
- 推送前运行 `make check`（首次运行 `make setup`）；2.1 静态查看器由 `make viewers` 生成，不手改、不提交。

## 第 8 课

- **权限与无 skill 试行**：第 8 课的 Discussion 和各节备课稿默认只读，只改讲师[明确授权的文档与内容](docs/outline/README.md#write-permission)；第 8 课试行无 skill 备课，不加载或调用任何 skill，直接用仓库文档、原始资料和检查脚本核对留档。
- **入口与推进**：先读 [Discussion](docs/outline/ch08-discussion.md) 主线与四节设计，再查[文档职责](docs/agents/sources-of-truth.md#lesson-8)。维护课件先看[本课写入规则](courseware/ch08/AGENTS.md)，按[维护指南](courseware/ch08/README.md)选择操作。
- 按依赖并行推进 [P 产品](docs/agents/lesson-8-agent-build.md)、[E 实验](docs/agents/lesson-8-experiments.md)、[T 教学材料](docs/agents/lesson-8-teaching.md)（查[各节进度](docs/outline/ch08-discussion.md#teaching)）。产品与实验代码只在 `productbuild` 独立工作树开发。
