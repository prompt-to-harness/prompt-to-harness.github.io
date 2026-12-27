# 8.5 SDK 的轮数上限能保证交答吗？

2026-12-27 · 候选 · [原文核对](../notes/第8课SDK轮数上限/来源.md) · [实测页样稿](../../../courseware/ch08/materials/external/sdk/preview.png)

8.5-3 讲清复用 Runner 后，谁决定最后一轮做什么。建议只在 FineART 时间线下加一句话和 [OpenAI 循环说明](https://openai.github.io/openai-agents-python/running_agents/#the-agent-loop)，原文截图供放大核对。第 8 轮可以直接交答。还要跑第 9 轮，Runner 默认就会抛出异常。这样能接回 8.4 为什么要给交答留一轮。

[异常参考](https://openai.github.io/openai-agents-python/ref/exceptions/#agents.exceptions.MaxTurnsExceeded)只解释异常名，适合备查。8.5-2 已用 D15 解释结果回传，无需再展示整张官方分支表。
