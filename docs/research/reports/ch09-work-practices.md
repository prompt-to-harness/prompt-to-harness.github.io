# 第 9 章收尾 · AI 是我们的加速器，你想先试哪一步？

2027-01-01 · 9.4 备课候选。选取截至 2026 年底的公开实践，未做产品横评或试讲。

**建议沿用本地 p47a 的位置和一页两步，给学员看一张大图，只讲一个小故事。** p47 已经给了 15 个持续关注的信息源，p48 要把学员送到自己的项目里。留在两页之间的这个问题很具体——“我平时总想做、又嫌麻烦的那件事，有哪一步可以请 AI 帮忙？”

[两步样页和逐字稿](../../../courseware/ch09/materials/external/work-practices/preview.html) · [播放器预览图](../../../courseware/ch09/materials/external/work-practices/p47a-preview.png) · [逐条核对和扩展阅读](../notes/ch09-work-practices/sources.md)

## 一张图可以很多内容，口播只走一条线

让学员回到自己做过的 JSON Diff。同学在群里说，右边都报错了，为什么下面还留着一张旧图？第一次就输错，和上一次比成功后再输错，验收结果不同。这个区别在 p15、p22 已经讲过。这里再多问一步，**如果程序行为完全符合规格，但用的人依然误会了，谁能看出问题？**

| 趋势 | 从资料里选一个细节 | 这周可以试的最小动作 |
| --- | --- | --- |
| 从聊天里接到任务 | [飞书 CodeM](https://project.feishu.cn/home/news/feishu-codem) 把讨论接到提审。[Orca Bots](https://orca.dev/docs/bots/use-cases#fix-a-bug-someone-reports-in-slack) 的示例先复现，确认后再修。两家把确认放在不同位置。 | 取一条脱敏反馈，让 Agent 只整理复现步骤和还缺的信息。先别改代码。 |
| 同时比较不同的做法 | [Orca](https://orca.dev/docs/recipes/parallel-agents#steps) 从同一个起点开工作树，比较不同改法。[Qoder](https://docs.qoder.com/zh/qoder/execution-environments#worktree) 也能隔开目录。 | 一版放大图上方的提示，一版把提示放进图里。同样跑两条验收，最后只保留一个方案。 |
| 离开工位，事情仍能推进 | [OpenAI 的 dot 委派 Codex 做清单](https://developers.openai.com/training/walkthroughs/dots/work-and-codex#build-a-checklist-app-with-codex)，[Stripe Minions](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents) 准备测试和待审代码。 | 写明只在测试项目跑两组输入，留下操作记录和结果，停在合并、发布之前。 |
| 在实际界面上判断 | [Skydive](https://learn.chatgpt.com/docs/features/skydive#interrupt-and-steer) 能按语音或文字操作桌面，人可中途纠偏。[TraeWork](https://docs.trae.cn/work_html-artifacts) 可以在 HTML 预览中圈出想改的位置。 | 把两个版本交给最初反馈的同学，不做提示，请他指出哪次比较产生了屏幕上的图。 |

四栏是四种可以分别借用的做法。上面这段是课程设想的综合案例，各工具没有被串成一套实际部署的系统。学员在现有项目里只用 Codex 也能尝试最后一列，不必注册新服务。

### 最适合收尾的意外发现

[OpenAI 的清单教程](https://developers.openai.com/training/walkthroughs/dots/work-and-codex#ask-your-dot-to-review-the-results) 里，清掉一个已完成事项后，另一个事项还在，刷新页面却消失了。用户可能希望它留下。[一位用 Skydive 和 Codex 做工作清单的开发者](https://pristren.com/blog/building-a-workflow-library-with-skydive/) 遇到了另一面，重开后旧勾选仍在，反而需要补一个重置按钮。

**同样是“上次的东西还在”，什么时候是优点，什么时候是 Bug？** 这是两个独立案例，恰好和 JSON Diff 的旧图呼应。可以用它替换一个例子，不建议在结尾再讲一轮工具。

## 哪些汇总图值得留给学员

| 图或文档 | 推荐用法 |
| --- | --- |
| [Tw93 工作方式对照图](../../../courseware/ch09/materials/external/work-practices/tw93-modes.png) · [原文](https://tw93.fun/2026-03-21/agent#多-agent-如何组织) | 首选讲解图。从左侧逐轮指挥看到右侧异步分工，最后看谁来审查结果。 |
| [AI CodeOps 工具全景图](../../../courseware/ch09/materials/external/work-practices/aicodeops-map.png) · [出处与许可](https://aicodeops.dev/research/ai-devtools-landscape-2026) | 71 项、10 类，2026-10-24 快照。适合课后放大，能看到除了生成代码，还有评审、测试与治理。图中文字太密，不建议整张塞进 PPT。 |
| [Orca 示例界面](../../../courseware/ch09/materials/external/work-practices/orca-demo.png) · [原文](https://orca.dev/docs/bots/use-cases) | 右栏的发布选择是人需要介入的地方。图内是演示数据。 |
| [Awesome Agent Orchestrators](https://github.com/andyrewlee/awesome-agent-orchestrators#contents) · [大型仓库、长任务与并行](https://xabcnews.com/agents/parallel) | 想试并行时，先区分读日志和改同一个仓库，再查对应工具。 |
| [Workstak 横表](https://workstak.co/agents#matrix-heading) · [AI Coding Landscape](https://cleverhack.com/ai-coding-landscape) | 适合找新方向。先挑自己需要的一列，再回官方文档核实；不作排名或购买依据。 |

## 对本地稿的建议

- Bots 结合上下文优先指 [Orca Bots](https://orca.dev/docs/bots)。另有 [Grok Team Bots](https://grok.com/news/grok-bot-1-0)，飞书也有多种机器人方案。OpenAI 的 dot 和 Skydive 分别适合举后台委派、当场协作的例子。
- 并行栏标 Qoder，把 QoderWork 放到聊天接入栏。一个对话一个窗口，仍可能在改同一份文件。群聊准入、目录权限和是否能合并也应分别考虑。
- 规则跨工具复用可以放回 p22 的 Context 讨论。收尾这页用独立的一栏看界面和用户反馈，减少口播术语。
- 当前 p39 的“三页”与新增 p47a 后的四页不一致。建议去掉页数，接成“最后，咱们带走一套排错办法，看看去哪里找新做法，再挑一件能用在自己项目里的事。”
- p47a 收在“你最想帮身边的谁，把哪件麻烦事变简单一点？” p48 接回需求、验收和持续维护，再道别。若要把结尾读得更短，可直接用下段。

> AI 是我们的加速器。这九课带大家入了门。以前一个想法，光想想得花几个周末，可能就被搁下了。现在也许今晚就能做出第一版，明天拿给真正需要它的人试一试。等他指出一个你从没想到的问题，你就知道，下一步该学什么了。
