# 内容依据：以哪份文档为准

备课方法与产物职责统一由 [course-prep](../../.agents/skills/course-prep/SKILL.md)规定。本文只定位课程内容及决定的来源；不另设制作阶段、分镜产物或确认流程。

> 从 `AGENTS.md` 拆出，按需阅读。2026-11-08 补充新旧决定与工作稿的处理。

课程设计在多台机器、多个 agent 和多位讲师之间协作。教学决定和偏好写回 Discussion、讲述页或 PPT 的对应内容。日常核验结果随本轮交付说明。

处理同一问题时，先看讲师当前明确反馈，再核对相关最新已确认决定和正在修改的稿件。旧摘要、旧 Skill 或旧样稿不能覆盖更新的明确要求；决定已清楚时同步对应源文件，无需再确认同一件事。文件修改时间或 agent 已生成页面本身不代表讲师认可，但续作应保留当前修改，不按旧稿恢复。无法从现有反馈判断、且会改变课程结构时，再提最少的关键问题。

- `docs/course-outline.md`：平台交付版，约束对外承诺（详情页、讲师信息、定价与宣传填写项），相对稳定。备课和录制期间先保证课件内容与录课一致，平台交付版不逐次同步，课程录完后统一刷一遍；需要记下的改法写成 `docs/outline/proposals/` 的提案（2026-10-25 讲师确认）。
- `docs/outline/course-outline-internal.md`：两位讲师共同维护的全课设计和各章教学细节（目标、演示、练习、产出、验收）。
- 第三章章级设计统一维护在 [`docs/outline/ch03-discussion.md`](../outline/ch03-discussion.md)：主线、知识范围、深度、教学安排与决策都在此更新。讲述页按讨论稿确定的结构组织，维护具体画面、操作与讲法，并按编号链接到 Discussion 原文。主线变更先把讲师决定同步到该文档，再同步下游；尚未同步的旧文字不能推翻后续明确要求（2026-11-05 确认，2026-11-08 补充）。内部大纲只保留摘要和链接，`courseware/ch03/README.md` 保留查阅入口及历史课件导航。
- 已迁移的第 2 章，`courseware/ch02/README.md` 承担 Discussion 的职责，维护讲透问题、各节要点、验收和全章约定。逐页安排、讲法、证据与素材定位归各节讲述线，改动时从当前讲述页定位源文件。旧 `STORYBOARD.md` 只读，确需沿用的独有信息按本次任务接入当前源。页面源沿用各节 `tools/build-lesson.py` 与 `script.json`。`courseware/ch02/LOG.md` 保留既有决策和实测记录供查阅。内部大纲对应的章只留摘要和链接。
- `docs/outline/proposals/`：未合并的讨论稿。确认后在同一次提交里并入章文件或内部大纲，然后删除提案，理由写进章文件的决策记录，原文靠 Git 历史追溯。
- 课次、知识点、演示、练习、产出与验收以两份大纲和章文件为准，不另起结构。两份大纲冲突时，按上述最新决定核对并修订；仍无法判断时先请讲师确定，再改课件。
- 每章有一位负责讲师（2026-10-21 讲师确认）。只涉及本章的故事线、讲述线、课件和章内安排，由负责讲师确认即可；章末一节若由另一位讲师讲，该节由讲它的讲师确认。跨章安排（概念在哪几章出现、章间交接）、全课原则和平台交付版仍需两位讲师确认。文档里写着“待两位讲师确认”、但只涉及单章的事项，按本条理解。
- 章节名、节标题不要求与大纲逐字一致：大方向和范围对得上即可，写故事线、讲述线和细化内容时可以微调措辞。审查时不把标题措辞差异报成问题，只有范围或顺序变了才提（2026-10-11 讲师确认）。
- `docs/design/` 是早期内部讨论与指引，不是第二份已确认基线；采纳前对照当前大纲重新评估。旧版方案与演示草稿已清理，需要追溯时查 Git 历史。
- 软件工程 0.5：`docs/software-engineering/software-engineering-thread.md` 是原则文档，`software-engineering-problem-pool.md` 是候选池；试点卡片不是正式课次。
- 每节 PPT 对应口播以该节目录下的 `courseware/**/script.json` 为准（按页面 id 存每页口播数组）；`lesson.js` 里的 `script` 是由它生成的，不要只改生成物。改口播可直接在支持编辑的讲述页里逐句改（运行 `sh tools/edit-courseware.sh` 起本地服务打开），或编辑 `script.json` 后运行 `courseware/tools/rebuild-lesson.py`。3.3 非 PPT 讲述稿以 `screen-plan.js` 为源，公共编辑器按 `screen/part` 坐标写回，不另存口播副本。
- 视觉参考以 `demos/visual-system/` 和 `docs/production/visual-design-system.md` 为准。

## 第 7 课的源文件与入口

从[正式课程目录](../../courseware/index.html#ch07-title)进入第 7 课。第 7 课在 `courseware/ch07/` 维护一份全课 PPT 和一份全课逐字稿，目录及各节入口都使用这份 PPT 的画面定位。[第 7 课说明](../../courseware/ch07/README.md)提供本地预览和构建命令，[源文件索引](../../courseware/ch07/lesson-sources.json)登记各节稿源、素材和深链。

章级设计在[第 7 课讨论稿](../outline/ch07-discussion.md)维护。修改画面或材料时先更新对应节的源文件，再重建章级 PPT 和逐字稿。历史回放保留当时的数据及评测结果，学员从[数据准备说明](../../courseware/ch07/materials/dataset/README.md)构建练习库。

<a id="lesson-8"></a>

## 第 8 课与第 9 课的文档职责与更新规则

第 7–9 课已统一切换为 **LeRobot 机器人数据集检索助手**（第 7 课 Workflow 版 → 第 8 课 Agent 版与 Agent Harness → 第 9 课回到开发产品的 Coding Agent 用 Harness）。早期文档（包括尚未统一刷新的平台交付版 [course-outline.md](../course-outline.md)）中关于 `dependency-cruiser` 的第 7–9 章规划已废弃，**不再沿用**。

第 8 课从 2026-12-13 开始准备，主题是 **Agent 版机器人数据集检索助手**。核对旧文档时，先确认它描述的产品、课次和版本。原始讨论、调研建议、历史审查和演示样稿只说明当时的情况。

| 接手时要解决的问题 | 到哪里读、在哪里改 |
| --- | --- |
| 哪些规则始终适用 | [AGENTS.md](../../AGENTS.md) 管协作、公开边界和任务入口。课次进度留在对应 Discussion |
| 整课目标、主线与五节设计 | [Discussion 的五节设计](../outline/ch08-discussion.md#sections)是第 8 课唯一教学主线源，保留知识主线、顺序、各节讲法与教学边界。单独授权修改分节稿时，不改总览 |
| 本轮做到哪一步 | [制作进度与材料缺口](../outline/ch08-discussion.md#teaching)按节说明实际入口、检查范围、缺项和下一步 |
| 每一段怎样讲、怎样看 | 查阅 [8.1](../outline/ch08-01-narrative.md)、[8.2](../outline/ch08-02-narrative.md)、[8.3](../outline/ch08-03-narrative.md#plan)、[8.4](../outline/ch08-04-narrative.md)、[8.5](../outline/ch08-05-narrative.md#plan) 的分节备课稿。各稿的目标边界和专项说明按[分节稿规范](courseware-workflow.md#ch08-storyboard-spec)组织 |
| 同一道题在哪里改、怎样复制 | 统一以 [queries.json](../../courseware/ch08/queries.json) 和各节节源（`section-8.X.json`）为准，维护流程见[原问维护与复制核对](../../courseware/ch08/README.md#queries) |
| 第 8 课在哪里修改 | 按[维护指南](../../courseware/ch08/README.md)选择任务，参照[各节结构](../../courseware/ch08/README.md#sections)定位字段 |
| 实际播放什么 | 用[课件入口](courseware-workflow.md#第-8-课的实际入口)核对展示效果。由页面追溯数据来源时查[文件架构](../../courseware/ch08/README.md#files) |
| 哪些记录可以用 | [P 产品规程](lesson-8-agent-build.md#handoff) 管产品交验，[E 实验指南](lesson-8-experiments.md) 管机制实验，[T 教学材料指南](lesson-8-teaching.md#selection) 管取材与两版对照。只有讲师指定的记录才能接入课件 |
| 按 L3 细镜打磨某一小节 | [小节备课推进参考](lesson-8-section-prep-reference.md)（8.2 / 8.3.2 实战沉淀；**参考而非绝对流程**，`docs/agents/` 下旧文档职责重叠处以本最新文档为准） |

**接手与纠错**　先核对目标小节、教学决定和实际播放器，再修改授权范围内的源文件。变更项目时同时查相邻章节、项目介绍、验收、待办、课程首页及导入口播。过时指令在原处改掉，历史证据保留版本和用途。不得因旧稿、跨节停点或缺少材料改变教学顺序。

**制作交验**　按[课件交验流程](courseware-workflow.md#lesson-preview)执行。交接时分开说明页面实现、实测、产品验收和试讲情况。
