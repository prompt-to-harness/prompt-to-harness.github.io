# 第 7 课外部佐证

## 7.5 工程经验分享 · Skill 候选

[选材与演示](../../../../docs/research/reports/ch07-7.5-skills.md) · 2026-12-21 截取。日期列为固定版本中相应文件的最后提交日（UTC）。以第 7 课播放器的 1280 × 720 画布临时排版，例子由课程自拟，正式课件未接入。

| 原文与署名 | 原段 | 位置与状态 | 样稿检查 |
| --- | --- | --- | --- |
| [Anthropic · playground · 2026-01-29](https://github.com/anthropics/claude-plugins-official/blob/c9308d8f85c0dd11919e9c9620743e5246980241/plugins/playground/skills/playground/SKILL.md#L27-L34) | [1700 × 98](skill-sharing/anthropic-playground.png) | 调回圆角默认值后，候选 | [样稿](skill-sharing/preview-playground.png) 两行正文清楚，底部原文链接完整 |
| [Vercel Labs · dogfood · 2026-09-10](https://github.com/vercel-labs/agent-browser/blob/04a1760c08d130cb8d2da1073d1f9cb5a7b6503d/skill-data/dogfood/SKILL.md#L194-L200) | [1700 × 146](skill-sharing/vercel-dogfood.png) | 对照正常报名和取消后误报成功，候选 | [样稿](skill-sharing/preview-dogfood.png) 三行正文清楚，示例与原文分开，链接未越界 |

重截命令（已完成环境准备）

```sh
uv run --locked --no-sync courseware/tools/capture-source.py 'https://github.com/anthropics/claude-plugins-official/blob/c9308d8f85c0dd11919e9c9620743e5246980241/plugins/playground/skills/playground/SKILL.md' courseware/ch07/materials/external/skill-sharing/anthropic-playground.png --selector 'article li:has-text("Only mentions non-default choices")' --width 980 --wait 2
uv run --locked --no-sync courseware/tools/capture-source.py 'https://github.com/vercel-labs/agent-browser/blob/04a1760c08d130cb8d2da1073d1f9cb5a7b6503d/skill-data/dogfood/SKILL.md' courseware/ch07/materials/external/skill-sharing/vercel-dogfood.png --selector 'article li:has-text("Every issue needs proof")' --width 980 --wait 2
```

## 7.4 追加查询的边界

[7.4 选材建议](../../../../docs/research/reports/ch07-7.4-agent-limits.md) · 2026-12-13 截取。以下均为候选，未接入冻结稿。

| 原文及署名 | 截图 | 位置与状态 | 本地课件页临时渲染，1280 × 720 |
| --- | --- | --- | --- |
| [Anthropic · Jeremy Hadfield 等 · 2025-06-13](https://www.anthropic.com/research/multi-agent-research-system) | [原段 1328 × 304](agent-limits/anthropic-oversearch.png) | 第 7 镜后，候选 | [样稿](agent-limits/preview-oversearch.png) 原段清晰，底部链接完整 |
| [Anthropic · Mikaela Grace 等 · 2026-01-09](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) | [原段 1328 × 658](agent-limits/anthropic-search-evals.png) | 设计题前，候选 | [样稿](agent-limits/preview-search-evals.png) 英文可读但较密，讲首句和右侧两问，链接无溢出 |

重截命令

```sh
uv run courseware/tools/capture-source.py https://www.anthropic.com/research/multi-agent-research-system courseware/ch07/materials/external/agent-limits/anthropic-oversearch.png --text 'Early agents made errors' --pad 4
uv run courseware/tools/capture-source.py https://www.anthropic.com/research/demystifying-evals-for-ai-agents courseware/ch07/materials/external/agent-limits/anthropic-search-evals.png --text 'The challenge was preventing the model' --pad 4 --wait 7
```

## SQL 查询与控制权

| 原文及署名 | 截图 | 位置与状态 | 1280 × 720 样稿 |
| --- | --- | --- | --- |
| [LangChain 文档团队 · 未标发布日期](https://docs.langchain.com/oss/python/langgraph/sql-agent#5-implement-the-agent) | [原段 2048 × 170](sql-control/langgraph-sql-routing.png)，2026-12-13 截取 | 第 7、8 镜之间，候选 | [样稿](sql-control/preview-sql-routing.png) 原文可读，底部链接完整，无溢出 |

```sh
uv run courseware/tools/capture-source.py https://docs.langchain.com/oss/python/langgraph/sql-agent courseware/ch07/materials/external/sql-control/langgraph-sql-routing.png --selector 'span[data-as="p"]:has-text("We can now assemble these steps")' --width 1280 --wait 5
```
