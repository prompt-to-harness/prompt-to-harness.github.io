# 第 8 课外部佐证

| 文件 | 原文 | 截取日期 | 用途与状态 |
| --- | --- | --- | --- |
| minimax-history.png（已撤下） | [MiniMax · OpenAI SDK](https://platform.minimax.io/docs/api-reference/text-openai-api) | 2026-12-20 | 不用。8.2 聚焦工具结果如何进入下一次输入，模型特有字段会分散注意力。 |
| [design/simple.png](design/simple.png) | [Anthropic · Building effective agents](https://www.anthropic.com/research/building-effective-agents#:~:text=simplest%20solution%20possible) | 2026-12-20 | 已采用，8.3 P3 第 1 步，从简单方案起步 |
| [design/tools.png](design/tools.png) | [Anthropic · Writing effective tools for agents](https://www.anthropic.com/research/writing-tools-for-agents#:~:text=schedule_event) | 2026-12-20 | 已采用，8.3 P4 第 1 步（与 aci.png 合并双卡），固定流程可封装成一次调用 |
| [design/overlap.png](design/overlap.png) | [Anthropic · Writing effective tools for agents](https://www.anthropic.com/research/writing-tools-for-agents#:~:text=Too%20many%20tools%20or%20overlapping%20tools) | 2026-12-20 | 8.3 精简后暂不单独出镜，观点并入 P4 口播，原图保留备查 |
| [design/aci.png](design/aci.png) | [Anthropic · Building effective agents](https://www.anthropic.com/research/building-effective-agents#:~:text=based%20on%20the%20description%20and%20parameters) | 2026-12-20 | 已采用，8.3 P4 第 1 步（与 tools.png 合并双卡），从模型视角设计接口（ACI） |
| [design/errors.png](design/errors.png) | [Anthropic · Writing effective tools for agents](https://www.anthropic.com/research/writing-tools-for-agents#:~:text=specific%20and%20actionable%20improvements) | 2026-12-20 | 8.3 精简后暂不单独出镜，观点并入 P4 与 8.3-9 口播，原图保留备查 |
| [design/demand.png](design/demand.png) | [Anthropic · Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents#:~:text=maintain%20lightweight%20identifiers) | 2026-12-20 | 8.3 精简后暂不单独出镜，由 P5 首轮地图与按需查图直接承接，原图保留备查 |
| [design/range.png](design/range.png) | [Anthropic · Writing effective tools for agents](https://www.anthropic.com/research/writing-tools-for-agents#:~:text=some%20combination%20of%20pagination) | 2026-12-20 | 8.3 精简后暂不单独出镜，由 P5 真实 350/80/270 对比直接承接，原图保留备查 |
| [design/context.png](design/context.png) | [LangChain · Context Engineering for Agents](https://www.langchain.com/blog/context-engineering-for-agents#:~:text=General%20categories%20of%20context%20engineering) | 2026-12-20 | 已采用，8.3 P5 第 4 步，拓展 · 上下文工程的四类做法 |
| [design/access.png](design/access.png) | [OWASP · Excessive Agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/#:~:text=Limit%20the%20permissions%20that%20LLM%20extensions) | 2026-12-20 | 8.3 精简后暂不单独出镜，由 8.3-9 实测与 P6 主图承接，原图保留备查 |
| [design/sandbox.png](design/sandbox.png) | [Anthropic · Claude Code sandboxing](https://www.anthropic.com/research/claude-code-sandboxing#:~:text=only%20access%20or%20modify%20specific%20directories) | 2026-12-20 | 已采用，8.3 P6 第 3 步（与 approval.png 合并双卡），写本地文件：沙箱隔离目录与网络 |
| [design/approval.png](design/approval.png) | [OWASP · Excessive Agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/#:~:text=approve%20high-impact%20actions%20before) | 2026-12-20 | 已采用，8.3 P6 第 3 步（与 sandbox.png 合并双卡），高影响外部动作：执行前由人确认 |
| [design/trace.png](design/trace.png) | [OpenAI Agents SDK · Tracing](https://openai.github.io/openai-agents-python/tracing/#:~:text=built-in%20tracing) | 2026-12-20 | 已采用，8.3 P7 第 1 步，一次运行中的模型调用、工具执行与检查 |
| [design/eval.png](design/eval.png) | [Anthropic · Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) | 2026-12-20 | 8.3 已撤下，留作 8.4 评测资料候选 |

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
