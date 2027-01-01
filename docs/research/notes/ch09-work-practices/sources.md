# 9.4 · 公开实践逐条核对

2027-01-01 核对，选材截至 2026 年底。回答 p47a 的问题——**同一个项目里，我能把哪一步交给 AI，又要在什么地方亲自判断？** [回到调研报告](../../reports/ch09-work-practices.md)

下表“已核”表示读过原文。厂商的工作流、教学示例、个人实测分开标注。未在本课程账号实际接入机器人、调用付费功能或比较运行效果。“滚动”表示文档未见固定发布日期。示例之间没有默认互通关系。

## 群里出现问题，谁来接手

| 已核原文 | 作者 / 日期 | 能讲的具体动作 | 适用范围 |
| --- | --- | --- | --- |
| [飞书发布原生 AI 研发智能体 CodeM](https://project.feishu.cn/home/news/feishu-codem#:~:text=全流程闭环) | 飞书项目 · 2026-07-15 | 群里 @，结合对话、项目和文档梳理需求，修改并验证。经确认后上传提审，更新项目状态。 | 产品说明。把“提审”读成“自动合并”会误导。 |
| [Lark Coding Agent Bridge 实践](https://www.feishu.cn/content/article/7647408304896953549#:~:text=交互式飞书卡片) | 飞书获 Zara 授权整理 · 2026-06-04 | 将本地 Claude Code 或 Codex 接回飞书，用卡片做选择和确认。 | 作者的桥接方案。多个对话仍可能使用同一工作目录。 |
| [OpenClaw 飞书插件](https://github.com/larksuite/openclaw-lark) | 飞书 Lark 团队 · 滚动 | 可以配置群和私聊的准入策略，针对不同群绑定技能。 | 渠道接入层。限制谁能发消息与限制进程能读写哪些目录是两个问题。 |
| [企业微信智能机器人接入指南](https://www.codebuddy.cn/docs/cli/wecom-bot-setup#_6-消息处理流程和状态指示) | 腾讯 CodeBuddy Code · 2026-12-23 更新 | 群消息驱动本机 CLI。需要权限时，卡片显示命令摘要供人确认。 | 交互卡可关闭，文字也可确认。要复核实际操作。 |
| [IM 频道](https://docs.qoder.com/zh/qoderwork/im-channels) | QoderWork · 滚动 | 从 IM 接到任务，回桌面继续处理，结果回到原会话。 | 这是会话管理。Git 工作树隔离另查下方 Qoder 文档。 |
| [Introducing Vercel for Slack](https://vercel.com/blog/introducing-vercel-for-slack#answers-in-one-place-speed-up-the-whole-team) | Bryan Hunter 等 · 2026-08-19 | 以结账错误升高为例，把发布、相关 PR 和文件联系起来，在原讨论串给出排查报告。 | 官方演示。先核对时间和改动，再判断因果。 |
| [Introducing Grok Bot 1.0](https://grok.com/news/grok-bot-1-0) | Grok 团队 · 2026-11-11 | Team Bots 可在 Slack 或 Teams 共享。官方示意里研究 Bot 把反馈交给文案 Bot。 | “Bots”有多种用法。和 Orca 并列时首选下方 Orca Bots，另列此例消歧。 |

## 两件事一起做，改动会不会互相影响

| 已核原文 | 作者 / 日期 | 能讲的具体动作 | 适用范围 |
| --- | --- | --- | --- |
| [Race three agents on the same task](https://orca.dev/docs/recipes/parallel-agents#steps) | Orca / stablyai · 滚动 | 同一起点、不同 worktree，同一道任务跑几种方案，最后比较差异选一份。 | 并行探索的范例。小改动可能不值得多跑。 |
| [amux · How it works](https://github.com/andyrewlee/amux#how-it-works) | andyrewlee · 滚动 | tmux 保留会话，Git worktree 隔开文件。 | 此处特指该仓库，同名项目实现可能不同。 |
| [Introducing the Codex app](https://openai.com/index/introducing-the-codex-app/#:~:text=It%20also%20includes%20built-in%20support%20for%20worktrees) | OpenAI · 2026-02-02 | 同一仓库的会话可以用多个工作树分别试改，再看差异。 | 课程工具就能试。不保证合并后无冲突。 |
| [本地工作区与 Worktree](https://docs.qoder.com/zh/qoder/execution-environments#worktree) | Qoder · 滚动 | 可复用或新建工作树，检查新目录包含的配置和改动。 | PPT 讲此功能用 Qoder 这个产品名。 |
| [工作树](https://docs.trae.cn/ide_worktree?lang=zh) | TRAE IDE · 滚动 | 给不同任务创建目录和分支，做完再处理合并。 | 多开窗口本身不等于文件隔离。 |
| [Git 集成和并行开发](https://www.codebuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Worktree-Task) | 腾讯 WorkBuddy · 滚动 | 创建独立 Worktree Task，核对分支标识及起点。 | 留意基础分支尚未提交的本地修改。 |
| [Feidex](https://github.com/yuhuan417/feidex#worktree-工作区) | yuhuan417 · 滚动 | 一个飞书机器人在不同群处理不同任务，分别绑定工作区。 | 第三方项目，用户要显式选择或建立隔离目录。 |

## 人离开工位，任务推进到哪一步

| 已核原文 | 作者 / 日期 | 能讲的具体动作 | 适用范围 |
| --- | --- | --- | --- |
| [Bot use cases · Slack 报障](https://orca.dev/docs/bots/use-cases#fix-a-bug-someone-reports-in-slack) | Orca · 滚动 | 示例中的 Scout 先在独立工作树复现和定位，等人同意再修，带回测试和 PR。 | 官方示例。页首另有 Linear 演示图，图中等人决定的是如何发布。两处不是同一次运行。 |
| [Bots quickstart](https://orca.dev/docs/bots) | Orca · 滚动 | 通过聊天、GitHub 等接任务，也可按计划运行，交给用户自己的编程 Agent。 | 示例依赖已接好的工具和可用机器，和云端托管区分开。 |
| [Introducing dots](https://openai.com/index/introducing-dots/) | OpenAI · 2026-09-29，12-14 更新 | dot 有云电脑，能持续跟进工作。OpenAI 举过 Slack 里发现 Bug 后开始调查的例子。 | dot 是单个助手，dots 为复数。执行范围由已接入的工具、权限和审批规则决定。 |
| [Hand off tasks to ChatGPT and Codex](https://developers.openai.com/training/walkthroughs/dots/work-and-codex#build-a-checklist-app-with-codex) | OpenAI · 滚动 | 让 dot 委派 Codex 做清单。勾掉一项再清除，另一项应留下。教程随后追问刷新后是否还在。 | 教学示例。清除完成项和刷新后保留数据是两条验收标准。 |
| [Minions](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents#:~:text=A%20typical%20minion%20run) | Alistair Gray / Stripe · 2026-02-09 | Slack 里派一个边界明确的小任务，后台完成修改、跑 CI、准备 PR，工程师再评审。 | 公司自建系统。课上借鉴交付形式，不承诺复现其吞吐。 |

## 直接看着界面协作，怎么验收

| 已核原文 | 作者 / 日期 | 能讲的具体动作 | 适用范围 |
| --- | --- | --- | --- |
| [Meet Skydive](https://openai.com/index/meet-skydive/) · [实时改方向](https://learn.chatgpt.com/docs/features/skydive#interrupt-and-steer) | OpenAI · 2026-12-14，12-18 更新。使用指南滚动 | 通过文字或语音指导桌面操作，看着结果随时纠偏。 | 和后台推进区分开。用测试数据演示，操作有外部影响时停下确认。 |
| [Workflow Library 原型](https://pristren.com/blog/building-a-workflow-library-with-skydive/) | Mahmudul Haque Qudrati · 2026-12-15 | 作者让 Codex 做网页，借 Skydive 检查重开后勾选仍保留，补单份清单的重置按钮，再点一次复核。 | 作者的本地实测。保留勾选是否合理取决于目标。网页检索可读，复查浏览器连接失败。 |
| [HTML 产物](https://docs.trae.cn/work_html-artifacts#:~:text=截图修改) | TraeWork · 滚动 | 在 HTML 预览里直接圈出区域并附修改意见。 | 适用于预览中的 HTML，不能据此推断全桌面控制。 |
| [Cursor agents can now control their own computers](https://cursor.com/blog/agent-computer-use) | Cursor · 2026-02-24 | 在云端虚拟机中测试改动，带回视频、截图和日志供人检查。 | 录屏能说明走过的路径，仍要检查没走过的边界情况。 |

## 核对范围

本地浏览器复查了 Orca 两个段落、飞书 CodeM 首图与说明、Qoder 工作树、企微消息流程、Vercel、OpenAI 教程和 Skydive 使用指南。OpenAI 部分发布页和 V2EX 在普通 Chromium 中显示验证页，另有部分站点加载超时。这些正文通过公开网页检索核对，不把它们当作已验证的现场跳转。录制可直接用样稿，不依赖现场联网。

补充核对了 Anthropic 滚动文档 [Use Claude Code with Chrome](https://code.claude.com/docs/en/chrome#example-workflows)。可在可见的 Chrome 页面上执行操作和验证，注意复用已有登录状态。样稿的“看屏幕验收”并列了桌面控制、局部预览反馈和真实浏览器测试三类路径，能力各有范围。

## 社区汇总和选图

| 已核原文 | 日期 / 来源性质 | 适合用来做什么 |
| --- | --- | --- |
| [Tw93 · 你不知道的 Agent](https://tw93.fun/2026-03-21/agent#多-agent-如何组织) | 2026-03-21 · 作者图解 | “多 Agent 如何组织”第一张图对比同步指挥和异步委派。讲清目标交出去后，为什么还要有可复查的结果。 |
| [Tw93 · 20 条 AI Coding 最佳实践](https://v2ex.com/t/1252719) | 2026-10-29 · 作者社区帖 | “编码”第 3 条把目录隔离、分别提交和合并后重测放在一起。个人经验，按项目判断。 |
| [AI CodeOps · The AI dev-tools landscape 2026](https://aicodeops.dev/research/ai-devtools-landscape-2026) | 站点核对日 2026-10-24 · 厂商目录，CC BY 4.0 | [SVG 全图](https://aicodeops.dev/research/charts/ai-devtools-landscape-2026.svg) 按十类排了 71 项，含测试、审查和依赖治理。适合放大查阅，名单不代表年底可用性。 |
| [andyrewlee · Awesome Agent Orchestrators](https://github.com/andyrewlee/awesome-agent-orchestrators#contents) | 滚动 · 开源目录 | 先查终端或桌面多会话，再查负责任务协调的工具。也可用来核对 Orca 和 amux 对应的仓库。 |
| [cleverhack · AI Coding Landscape](https://cleverhack.com/ai-coding-landscape) | 2026-12-31 版 · 社区选编 | 按 CLI、IDE、应用构建等分类，适合找项目入口和近期变更，版本细节需回查。 |
| [Workstak · Quick capability matrix](https://workstak.co/agents#matrix-heading) | 2026-12-23 核对 · 第三方选编 | 同表含 Grok Bot、ChatGPT Dots、Skydive。只推荐看“定时或事件”和“桌面或浏览器”这两列，价格和隐私声明以原厂为准。 |
| [Harness Hub · State of Harness 2026](https://www.harness-hub.org/reports/2026) | 2026-12-26 · 社区报告 | PDF [第 40–41 页](https://www.harness-hub.org/reports/state-of-harness-2026.pdf#page=40) 是分层图，[第 51–52 页](https://www.harness-hub.org/reports/state-of-harness-2026.pdf#page=51) 看并行、后台执行何时进入产品。适合备课查时间线。 |
| [XABC · 大型仓库、长任务与并行](https://xabcnews.com/agents/parallel#:~:text=先选并行方式) | 2027-01-01 页内核对日 · 社区表格 | 按查日志、并行实现等任务选方法。与官方 [Claude Code](https://code.claude.com/docs/zh-CN/agents) 和 [Codex](https://learn.chatgpt.com/docs/environments/git-worktrees) 文档交叉核对。 |
| [Podium · ADE Comparison](https://adecomparison.com/compare/) | 2026-12-29 数据 · 厂商维护 | 选择 2–4 个工作台按能力对照。只作为筛选入口，未实测评分或排序。 |
