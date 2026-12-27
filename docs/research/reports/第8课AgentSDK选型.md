# 8.5 为什么选 OpenAI Agents SDK

[原文核对](../notes/第8课AgentSDK选型/来源.md) · [选型页样稿](../../../courseware/ch08/materials/external/sdk/choice.png) · 2026-12-27 候选

建议接在 D15 回放与 ask() 源码之间，用约 30 秒介绍四个例子。按能组织模型和工具多轮工作的 SDK 或框架选例，另有 Google ADK 和 LangChain 可供延伸。各家能力重叠，不作市场总数统计。

## 建议口播

刚才跑了四轮，调了六次 Shell。这样的循环有不少现成实现。想把 Claude Code 的工具带进应用，可以看 Claude Agent SDK。想让模型写 Python 代码来调工具，可以看 smolagents。用 TypeScript 开发，也有 Vercel AI SDK。

这次选 OpenAI Agents SDK，有个地方很适合做对照。我们可以继续用 Python，模型还是 MiniMax-M4，查的也是同一份数据库。之前自己写的循环，现在调用一次 Runner.run 就能跑起来。那数据库只读、最多跑八轮，这些规矩写在哪儿？我们打开 ask() 看看。
