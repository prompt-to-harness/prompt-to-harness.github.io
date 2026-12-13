# 第 7 课外部佐证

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
