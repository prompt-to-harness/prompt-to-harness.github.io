# 第 9 课 · 从 Prompt 到 Harness：先建系统，再靠验证做减法

> 2027-01-02 · 当前第 9 课定稿为 **26 页精简版**（约 30–35 分钟）：沿用[《从 Ultrathink 到 Goal》](https://miaodx.com/LIP/share/ultrathink-to-goal/#1)的核心节点并补齐 Claude Code × Codex 双端一手版本对照作为上半场主干，结合 2026 年下半年一手实测与三轴独立页演进收束下半场“重审与做减法”，最后从开发工具的变化回到学员自己的成长。本稿为当前章级设计基线（非对外报名承诺），已完成页面、逐字稿与首页接入，待录前试讲。

[整体结构与策略](#structure) · [各段内容设计](#sections) · [教学决策](#decisions) · [制作进度](#teaching) · [文档入口](#sources)

## 一、课程定位与教学目标

本课作为全九课收官，站在使用 Coding Agent 的开发者一侧，沿 **2025 年底 → 2026 上半年（先建系统、走到 Goal）→ 2026 下半年（重审与做减法）** 的演进时间线，回答一个核心问题：**随着模型和工具接手越来越多工作，责任移交的边界在哪里，哪些判断必须留在人手里？**

- **开篇定调（9.1）**：点明 Coding Agent 本质也是 Agent 产品（模型基座 + 产品自带/开发者自建两层 Harness），用第 8 课两维实测与社区信号（Karpathy / Boris Cherny）立住全年主线。
- **上半场（9.2 先建系统，走到 Goal）**：复用《从 Ultrathink 到 Goal》核心节点，串起 `1.0.x` 持久化产物、社区 SDD、承接第 7–8 课的 Harness 三轴（Skill / Context / Verification）、Claude Routines 与选型四象限，走到 `/goal` 入口与产品内建失败模态。
- **下半场（9.3 重审与做减法）**：说明 Harness 是有生命周期的活系统，用 gstack 360 次对照实验证明规则与 Skill 也要靠实测决定去留，分清会变薄的微操提示与不变的工程底线。
- **统一收尾（9.4）**　排错四问和 15 个一手信息源留给学员日常使用。看过四种工具能怎样加快工作，再问做完项目后自己有哪些进步。从个人主页、JSON Diff 和检索助手中各选一个判断，请 AI 据实追问，再把这种复盘用到工作和生活里。

**与前课的关系**：不另开新的 Codex / LeRobot 实操线；通过 `p02`（第 8 课两维实测）与 `p20`（第 7–8 课四块模块映射到本课三条轴）和前课自然衔接。

<a id="structure"></a>

## 二、整体结构（26 页精简定稿）

| 段落 | 页码与页数 | 核心推进 | 对应索引 |
| --- | --- | --- | --- |
| **9.1 开篇定调** | `p01, p01a, p02, p03, p03a`（5 页） | 全年总览 → 模型基座 + 两层 Harness → 第 8 课两维实测 → Karpathy / Boris 双 X 原帖 → 上下半年与双端视角过渡 | [ch09-01-narrative.md](ch09-01-narrative.md) |
| **9.2 上半年：先建系统，走到 Goal** | `p15, p16, p20, p21, p22, p23, p29, p32, p33, p34, p35`（11 页） | 双端持久化产物节点 → 社区 SDD → 三轴总览（承接第 7–8 课）→ Skill / Context / Verification 三轴（含双端版本对照）→ 云端固定调度实证与边界 → 选型四象限 → 走到 Goal、`/goal` 双端对照与质量复盘 | [ch09-02-narrative.md](ch09-02-narrative.md) |
| **9.3 下半年：重审与做减法** | `p36, p37, p37a, p37b, p38, p39`（6 页） | Harness 生命周期拐点 → 下半年三轴各 1 页（Skill 实测去留与窄触发 / Context 目录范围与团队共享 / Verification 审查护栏与自动回归）→ 会变薄 vs 不变分层 → 本质收束 | [ch09-03-narrative.md](ch09-03-narrative.md) |
| **9.4 统一收尾** | `p46, p47, p47a, p48`（4 页） | 排错四问 → 一手信息源 → AI 帮我做得更快，我学会了什么 → 回看三个项目，带着自己的问题去做下一个项目 | [ch09-04-narrative.md](ch09-04-narrative.md) |

<a id="sections"></a>

## 三、各段内容设计

<a id="part-1"></a>

### 9.1 开篇定调（5 页：`p01`, `p01a`, `p02`, `p03`, `p03a`）

- 用 `p01` 立住上下半场主线，用 `p01a` 建立底层视角：Coding Agent 的效果由“模型基座 + 产品自带 Harness + 开发者自建 Harness”共同决定，三者持续变动决定最佳实践也会变动。
- 用 `p02` 回看第 8 课两维实测（固定 MiniMax 改 Harness：M1 16/34 → M4 30/34；固定 M3 换 Kimi：通过 29→31 且第 6 轮收口 18 次 → 1 次），直观展示“底座跨门槛后旧兜底会退场”。
- 用 `p03` 展示 Karpathy（2025-12-27）与 Boris Cherny（2026-12-24）原帖截图，点出一年间从写代码到给高层目标的体感变化；`p03a` 切入上下半场拆解。

<a id="part-2"></a>

### 9.2 上半年：先建系统，走到 Goal（11 页：`p15`, `p16`, `p20`–`p23`, `p29`, `p32`–`p35`）

- **从 Vibe 到 SDD（`p15`–`p16`）**：由 Vibe 复杂度瓶颈引入 Claude Code × Codex 四组双端节点（Plan Mode `1.0.33`/`0.94`、Hooks `1.0.38`/`0.114`、Subagent `1.0.41`/`0.85`、`/todos` 与计划工具 `1.0.94`/`0.42`）与社区三类 SDD 流派，说明持久化产物（Artifact）成为关键接口。
- **三轴工程化（`p20`–`p23`）**：`p20` 先把第 7–8 课的“受控工具 / 上下文工程 / 运行控制 / 评测”映射到本课的 **Skill / Context / Verification 三条轴**（权限、沙箱与轮数沉在底层做硬底线）；随后逐页展开 Skill 轴、Context 轴（补齐 Codex `0.24` / `0.85` / `0.40` / `0.97` 对照）与 Verification 轴（聚焦独立评审与证据包闭环）。
- **云端调度与选型（`p29`, `p32`）**：用 Claude Routines 实证（并点出 Codex 后台自动化同向演进与超界交回本地边界，删去与 `p29` 重复且引入生僻三态枚举的 `p30`）说明固定职责云端化；用“任务清晰度 × 验证风险”四象限收束选型判断。
- **走到 Goal 与新失败模态（`p33`–`p35`）**：展示“表面回归 Vibe、底层工程化更重”的趋势、Codex 与 Claude Code 的 `/goal` 双端入口，并以 Anthropic 质量复盘（默认推理强度与 thinking-history Bug）自然引出下半年重审。

<a id="part-3"></a>

### 9.3 下半年：重审与做减法（6 页：`p36`, `p37`, `p37a`, `p37b`, `p38`, `p39`）

- **拐点（`p36`）**：借 Boris 的转变说明模型升级后旧规则可能成为束缚。回扣第 8 课换 Kimi 后仅在叠毛巾这题触发末轮兜底，说明仅凭触发频率无法判断规则能否删除，引出对照实验。
- **Skill 轴下半场（`p37`）**：先回访社区项目 gstack 的 360 次对照实验（18 个真实 Bug × 20 次尝试），带 `/investigate` 通过率 50.0% vs 47.2%（95% 区间跨零）而单次成功修复成本从 \$0.86 涨到 \$1.24（+43%），果断删除并精简保留实测有效的 `/review`；再以 JSON Diff 浏览器验收说明保留流程也要收窄触发条件，留下项目特有的边界用例与脚本。
- **Context 轴下半场（`p37a`）**：与 9.2 的 `p22` 对称展开两步——局部约定按目录就近放置（以 Anthropic 根目录认证辅助函数污染账单/搜索模块为反例，拆分根目录与 `auth/` 目录），全局需求与验收标准则通过如 Cursor 多人项目等机制在团队与多 Agent 间共享。
- **Verification 轴下半场（`p37b`）**：与 9.2 的 `p23` 对称展开两步——先拆解 [Anthropic 一夜审改 50 多轮的复盘](https://claude.dev/blog/solving-code-review-at-anthropic/#how-we-make-the-reviewer-better)（约 59% 问题首轮已存在，通过满 3 轮提醒重审方案与后续只复查新增改动加护栏），再用 OpenAI Afterlight 穿过门口闪烁写入浏览器测试接入 CI 的案例，说明把真实故障沉淀为自动回归测试。
- **分层与收束（`p38`–`p39`）**：区分会随模型变薄的“微操提示与旧补丁”和长期不变的“目标边界 + 权限/Hook/CI 底线 + 独立验证闭环”；说明建系统与做减法本质一致，开发者重心持续上移。

<a id="part-4"></a>

### 9.4 统一收尾（4 页：`p46`, `p47`, `p47a`, `p48`）

- **日常排错四问（`p46`）**：三轴诊断（看到了什么 / 能调什么 / 谁在判定完成）+ 下半年新增第四问 Drift（旧规则或 Skill 是否过时）。
- **持续关注清单（`p47`）**：8 位一线开发者 + 7 家模型与工具团队共 15 个 X 信息源，强调带着真实项目问题看一手复盘与更新日志，完整清单见 [ch09-x-follow-list.md](../research/ch09-x-follow-list.md)。
- **AI 是加速器（`p47a`）**　并行、聊天协作、后台执行和桌面协作各选一个用途，保留权限、验证和项目规则的边界。用 [Brett Marlin 的跑步应用自测](https://brettmarlin.substack.com/p/my-ai-wont-let-me-ship-what-i-dont#:~:text=The%20Flashcard%20Moment)转到学习。应用已经能跑，作者却答不上自己设计的 Prompt 为什么按这个顺序组合。
- **聊了这么多 AI，咱们也聊聊自己（`p48`）**　先让学员对照三个项目讲清需求取舍、验证方法和 Harness 的去留。再从自己的记录出发，请 AI 像导师一样追问、找盲区、建议下一次练习。结合工作中的代码审查和涂阿燃的年终信谈生活中的取舍。只用允许分享的记录，分清观察和猜测，决定权留给自己。回扣 Karpathy 的焦虑，用查天气的小工具举例，看能不能把 JSON Diff 里练过的判断带到下一件事上。以学员自己的下一个项目收尾。

<a id="decisions"></a>

## 四、教学原则与关键决策

- 第 9 章录制时关闭讲师框，按关闭状态检查画面。`p15` 和 `p22` 的版本对照留在画面供查阅，口播沿用 JSON Diff 的两种输入错误场景，分别讲规格交接和上下文取舍。
- **精简锁定 24 页与双端视角（2027-01-01 确认）**：保留高密度主干；补齐 `p15`/`p22` 的 Claude Code × Codex 一手 GitHub release 版本对照，删去与 `p29` 重复的 `p30`（合并超界交回本地边界到 `p29`），并将 `p23` 精简为单步证据闭环总结。
- **口播与画面口径统一（2027-01-01 确认）**：清理 `p01`（`Ultrathink`）、`p15`（`Transcript`）、`p37a`（未讲的 `Auto 审批`）、`p47`（“衡效”）、`p48`（`Non-goals`）等画口脱节与生硬缩写，`p47` 课后资料指向仓库公开 GitHub 链接以兼容静态站发布。
- **一手案例与证据边界**：只采已核实的一手来源；单个团队经验用于说明判断方法和取舍条件，不推导为唯一标准配置。
- **录播自洽**：不假设学员听过原分享，单课完整成立。

<a id="teaching"></a>

## 五、制作进度

| 段落 | 当前状态 | 入口与索引 | 下一步 |
| --- | --- | --- | --- |
| 9.1 开篇定调（5 页） | 页面、逐字稿与首页入口均已落位 | [PPT](../../courseware/ch09/index.html?mode=slides#p01) · [逐字稿](../../courseware/ch09/speaker.html#p01-step-1) · [索引](ch09-01-narrative.md) | 录前试讲 |
| 9.2 上半年与 Goal（11 页） | 页面、逐字稿与双端版本对照均已落位 | [PPT](../../courseware/ch09/index.html?mode=slides#p15) · [逐字稿](../../courseware/ch09/speaker.html#p15-step-1) · [索引](ch09-02-narrative.md) | 录前试讲 |
| 9.3 下半年做减法（6 页） | 页面、逐字稿与下半场三轴独立页（`p37` / `p37a` / `p37b`）已落位 | [PPT](../../courseware/ch09/index.html?mode=slides#p36) · [逐字稿](../../courseware/ch09/speaker.html#p36-step-1) · [索引](ch09-03-narrative.md) | 录前试讲 |
| 9.4 统一收尾（4 页） | 排错四问、关注清单、工具趋势、两则社区自述和三个项目的复盘已接入，末图暂用并肩复盘版 | [PPT](../../courseware/ch09/index.html?mode=slides#p46) · [逐字稿](../../courseware/ch09/speaker.html#p46-step-1) · [索引](ch09-04-narrative.md) | 讲师选图与录前试讲 |

<a id="sources"></a>

## 六、相关文档入口

- **课件与逐字稿**：[全课 PPT](../../courseware/ch09/index.html?mode=slides) · [全课逐字稿](../../courseware/ch09/speaker.html) · [脚本源](../../courseware/ch09/script.json) · [页面源](../../courseware/ch09/lesson.js)
- **课后资料**：[第 9 课 · AI 编程 X（推特）关注清单](../research/ch09-x-follow-list.md)
- **复用主干**：原分享[《从 Ultrathink 到 Goal》](https://miaodx.com/LIP/share/ultrathink-to-goal/#1)
- **课程大纲**：[内部大纲](course-outline-internal.md) · [平台大纲](../course-outline.md)
