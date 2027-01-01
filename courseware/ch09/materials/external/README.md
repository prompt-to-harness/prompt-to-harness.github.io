# 第 9 课外部参考资料索引

遵循 [external-sources.md](../../../../docs/production/external-sources.md)。已采用的截图位于 `courseware/ch09/external/`，候选素材按主题另列。

## 9.1 · 开篇定调（`p03`）

| 上屏文件 | 来源 | 作者与发布日期 | 截取日期 | 使用页面 | 状态 |
| --- | --- | --- | --- | --- | --- |
| `../../external/karpathy-behind.png` | [X 原帖](https://x.com/karpathy/status/2004607146781278521)（官方嵌入页，裁去互动栏） | Andrej Karpathy · 2025-12-27 | 2026-12-26 | 9.1 `p03` | 采用 |
| `../../external/boris-2026-12-goals.png` | [X 原帖（6/ not too prescriptive）](https://x.com/bcherny/status/2135821793848156191)（裁去父帖与互动栏） | Boris Cherny · 2026-12-24 | 2026-12-26 | 9.1 `p03` | 采用 |

## 9.2 · 上半年：先建系统，走到 Goal（复用《从 Ultrathink 到 Goal》实图）

| 上屏文件 | 来源与说明 | 使用页面 | 状态 |
| --- | --- | --- | --- |
| `../../external/u2g/routines-calendar.png` | Claude Routines `daily_duty` 定时触发记录 | 9.2 `p29` | 采用 |
| `../../external/u2g/routines-issue-label-list.png` | Claude Routines `issue_label` 自动分类结果 | 9.2 `p29` | 采用 |
| `../../external/u2g/routines-pr-example.png` | Claude Routines `auto_pr` 云端产出 PR 实图 | 9.2 `p29` | 采用 |
| `../../external/u2g/goal_codex.png` | Codex 0.128.0 `/goal <objective>` 界面实图 | 9.2 `p34` | 采用 |
| `../../external/u2g/goal_claude.png` | Claude Code 2.1.139 `/goal` 更新日志实图 | 9.2 `p34` | 采用 |

## 9.4 · 一件小事，四种做法（`p47a` 候选）

讲透问题是“同一个项目里，我能把哪一步交给 AI，又要在什么地方亲自判断？” 详见[调研报告](../../../../docs/research/reports/ch09-work-practices.md)和[来源笔记](../../../../docs/research/notes/ch09-work-practices/sources.md)。下列素材于 2027-01-01 截取并复看，未并入正式播放器。

| 文件 | 作者、来源与日期 | 状态和读图位置 |
| --- | --- | --- |
| [work-practices/tw93-modes.png](work-practices/tw93-modes.png) | Tw93，[多 Agent 如何组织](https://tw93.fun/2026-03-21/agent#多-agent-如何组织)，2026-03-21 | 候选，740×436。同步指挥与异步委派对照，英文小字适合单独打开。 |
| [work-practices/aicodeops-map.png](work-practices/aicodeops-map.png) | AI CodeOps，[The AI dev-tools landscape 2026](https://aicodeops.dev/research/ai-devtools-landscape-2026)，2026-10-24 核对，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，原 SVG 等比截屏，保留署名 | 候选，1600×920。课后放大阅读，未放进正式幻灯片。 |
| [work-practices/orca-demo.png](work-practices/orca-demo.png) | Orca，[Bot use cases](https://orca.dev/docs/bots/use-cases)，未署日期 | 候选，820×548。首图为 Linear 演示数据，右栏可见发布选择。 |
| [work-practices/preview.html](work-practices/preview.html) · [实机画面](work-practices/p47a-preview.png) | 课程原创，2027-01-01。数据与逐字稿见 [p47a.js](work-practices/p47a.js) | 候选。沿用本地 p47a 的一页两步，独立样页可点原文。播放器样稿以 1280×784 录制模式复核，讲师框关闭，第二步六个来源链接同排，两步与逐字稿对应。 |

从仓库根目录复截三张候选图。

```bash
out=courseware/ch09/materials/external/work-practices
uv run courseware/tools/capture-source.py 'https://tw93.fun/2026-03-21/agent' "$out/tw93-modes.png" --selector 'img[alt*="AI 工作模式变化"]' --width 1060 --scale 1
uv run courseware/tools/capture-source.py 'https://aicodeops.dev/research/charts/ai-devtools-landscape-2026.svg' "$out/aicodeops-map.png" --selector svg --width 1600 --scale 1
uv run courseware/tools/capture-source.py 'https://orca.dev/docs/bots/use-cases' "$out/orca-demo.png" --selector figure --width 1360 --scale 1
```

样稿复现时，在浏览器预览的 `lesson.js` 响应末尾临时拼入 `work-practices/p47a.js` 与 `Object.assign(window.lesson.scenes.find(s => s.id === 'p47a'), window.practicePreview)`。打开 `index.html?mode=slides&step=1#p47a`，按 R 进入录制模式截图。直接打开独立样页即可对照两步内容，无需改动正式课件。

[飞书 CodeM](https://project.feishu.cn/home/news/feishu-codem) 产品截图含侧栏头像，保留原文入口。[Workstak 横表](https://workstak.co/agents#matrix-heading) 在窄视口截取会缺左栏，保留交互网页。两者均未保留截图。
