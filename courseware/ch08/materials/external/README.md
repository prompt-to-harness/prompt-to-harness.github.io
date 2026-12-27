# 第 8 课外部佐证

| 文件 | 原文 | 截取日期 | 用途与状态 |
| --- | --- | --- | --- |
| [sdk/choice.png](sdk/choice.png) | [六套官方资料](../../../../docs/research/notes/第8课AgentSDK选型/来源.md) | 2026-12-27 | 8.5-2 已采用。D15 回放后展示四例，p28choice 的四个名称和底部两条官方文档链接均可读。图为原样稿。 |
| [sdk/openai-max-turns.png](sdk/openai-max-turns.png) | [OpenAI · The agent loop](https://openai.github.io/openai-agents-python/running_agents/#the-agent-loop) | 2026-12-27 | 备查，本轮聚焦选型，不加超限说明。1536×104。8.5-4 [样稿](sdk/preview.png)在 1280×720 下中文和底部链接清晰，未遮挡时间线或材料入口。原图留作放大核对。 |
| minimax-history.png（已撤下） | [MiniMax · OpenAI SDK](https://platform.minimax.io/docs/api-reference/text-openai-api) | 2026-12-20 | 不用。8.2 聚焦工具结果如何进入下一次输入，模型特有字段会分散注意力。 |
| [design/simple.png](design/simple.png) | [Anthropic · Building effective agents](https://www.anthropic.com/research/building-effective-agents#:~:text=simplest%20solution%20possible) | 2026-12-20 | 8.3 P3 阅读模式原文链接，截图留作备查 |
| [design/tools.png](design/tools.png) | [Anthropic · Writing effective tools for agents](https://www.anthropic.com/research/writing-tools-for-agents#:~:text=schedule_event) | 2026-12-20 | 8.3 P4 阅读模式原文链接，截图留作备查 |
| [design/overlap.png](design/overlap.png) | [Anthropic · Writing effective tools for agents](https://www.anthropic.com/research/writing-tools-for-agents#:~:text=Too%20many%20tools%20or%20overlapping%20tools) | 2026-12-20 | 8.3 备课参考，不单独出镜 |
| [design/aci.png](design/aci.png) | [Anthropic · Building effective agents](https://www.anthropic.com/research/building-effective-agents#:~:text=based%20on%20the%20description%20and%20parameters) | 2026-12-20 | 8.3 P4 阅读模式原文链接，截图留作备查 |
| [design/errors.png](design/errors.png) | [Anthropic · Writing effective tools for agents](https://www.anthropic.com/research/writing-tools-for-agents#:~:text=specific%20and%20actionable%20improvements) | 2026-12-20 | 8.3 备课参考，不单独出镜 |
| [design/demand.png](design/demand.png) | [Anthropic · Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents#:~:text=maintain%20lightweight%20identifiers) | 2026-12-20 | 8.3 P9、P12 按需取数，P12 可放大原文 |
| [design/range.png](design/range.png) | [Anthropic · Writing effective tools for agents](https://www.anthropic.com/research/writing-tools-for-agents#:~:text=some%20combination%20of%20pagination) | 2026-12-20 | 8.3 备课参考，不单独出镜 |
| [design/context.png](design/context.png) | [LangChain · Context Engineering for Agents](https://www.langchain.com/blog/context-engineering-for-agents#:~:text=General%20categories%20of%20context%20engineering) | 2026-12-20 | 8.3 P11、P12 长任务策略，P12 可放大四类方法图 |
| [design/access.png](design/access.png) | [OWASP · Excessive Agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/#:~:text=Limit%20the%20permissions%20that%20LLM%20extensions) | 2026-12-20 | 8.3 备课参考，不单独出镜 |
| [design/sandbox.png](design/sandbox.png) | [Anthropic · Claude Code sandboxing](https://www.anthropic.com/research/claude-code-sandboxing#:~:text=only%20access%20or%20modify%20specific%20directories) | 2026-12-20 | 8.3 P7 阅读模式原文链接，截图留作备查 |
| [design/approval.png](design/approval.png) | [OWASP · Excessive Agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/#:~:text=approve%20high-impact%20actions%20before) | 2026-12-20 | 8.3 P7 阅读模式原文链接，截图留作备查 |
| [design/trace.png](design/trace.png) | [OpenAI Agents SDK · Tracing](https://openai.github.io/openai-agents-python/tracing/#:~:text=built-in%20tracing) | 2026-12-20 | 8.3 P14 运行记录，材料菜单提供原文和截图 |
| [design/eval.png](design/eval.png) | [Anthropic · Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) | 2026-12-20 | 8.4 标准验证流程页参考证据 |
| [design/langchain-harness.png](design/langchain-harness.png) | [LangChain · Improving Deep Agents with Harness Engineering](https://www.langchain.com/blog/improving-deep-agents-with-harness-engineering) | 2026-12-20 | 8.4 社区共识展板（收敛与迭代提分参考） |
| [design/anthropic-harness-evolution.png](design/anthropic-harness-evolution.png) | [Anthropic · Harness design for long-running application development](https://www.anthropic.com/engineering/harness-design-long-running-apps) | 2026-12-22 | 8.4 社区共识展板（模型升级后重审旧假设） |
| [design/anthropic-long-running-table.png](design/anthropic-long-running-table.png) | [Anthropic · Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents) | 2026-12-22 | 备课参考（已从 8.5 末页撤下，避免与第 9 课主线提前绑定） |

### 在仓库根目录重新截取引文

```sh
out=courseware/ch08/materials/external/design
uv run courseware/tools/capture-source.py https://www.anthropic.com/research/building-effective-agents "$out/simple.png" --text 'simplest solution possible' --pad 10
uv run courseware/tools/capture-source.py https://www.anthropic.com/research/writing-tools-for-agents "$out/tools.png" --text schedule_event --pad 10
uv run courseware/tools/capture-source.py https://www.anthropic.com/research/writing-tools-for-agents "$out/overlap.png" --text 'Too many tools or overlapping tools' --pad 10
uv run courseware/tools/capture-source.py https://www.anthropic.com/research/building-effective-agents "$out/aci.png" --text 'based on the description and parameters' --pad 10
uv run courseware/tools/capture-source.py https://www.anthropic.com/research/writing-tools-for-agents "$out/errors.png" --text 'specific and actionable improvements' --pad 10
uv run courseware/tools/capture-source.py https://www.anthropic.com/research/effective-context-engineering-for-ai-agents "$out/demand.png" --text 'maintain lightweight identifiers' --pad 10
uv run courseware/tools/capture-source.py https://www.anthropic.com/research/writing-tools-for-agents "$out/range.png" --text 'some combination of pagination' --pad 10
uv run courseware/tools/capture-source.py https://www.langchain.com/blog/context-engineering-for-agents "$out/context.png" --selector 'figure:has-text("General categories") img'
uv run courseware/tools/capture-source.py https://genai.owasp.org/llmrisk/llm062025-excessive-agency/ "$out/access.png" --text 'Limit the permissions that LLM extensions' --pad 10
uv run courseware/tools/capture-source.py https://www.anthropic.com/research/claude-code-sandboxing "$out/sandbox.png" --selector 'ol:has-text("only access or modify specific directories")' --pad 10
uv run courseware/tools/capture-source.py https://genai.owasp.org/llmrisk/llm062025-excessive-agency/ "$out/approval.png" --text 'approve high-impact actions before' --pad 10
uv run courseware/tools/capture-source.py https://openai.github.io/openai-agents-python/tracing/ "$out/trace.png" --text 'built-in tracing' --pad 10 --width 720
uv run courseware/tools/capture-source.py https://www.anthropic.com/research/demystifying-evals-for-ai-agents "$out/eval.png" --text 'grade what the agent produced' --pad 10
```

重截 8.5 候选原文

```bash
uv run courseware/tools/capture-source.py https://openai.github.io/openai-agents-python/running_agents/ courseware/ch08/materials/external/sdk/openai-max-turns.png --text 'another turn would exceed' --width 800 --pad 8
```
