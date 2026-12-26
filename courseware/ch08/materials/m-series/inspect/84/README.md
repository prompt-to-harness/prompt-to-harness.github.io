# 8.4.1–8.4.3 Inspect 取材

形如 `m3-d36.png` 的评分截图保留 Inspect Scoring 页的题号、批次、原问和 whole 评分。带 `-reason` 的图片只截同一页的 Explanation 原文。M1、M2、M3 分别指 MiniMax 的 M1-E01、M2-E02、M3-E03。

## 8.4.2 使用的原始记录

- **单题验收**　M3-E03 的 D36 第 6 轮在 Messages 中展开最终回答。[名单](m3-d36-answer-context.png)和[核对声明](m3-d36-claim-context.png)分别对应课件中的 `answer-count` 和 `answer-claim`。14 个 ID 都正确，原文只覆盖其中 1 个。380 行是对本次运行 5 次返回任务原文的查询合计，详见[案例](../../cases.md#evidence)。
- **逐轮记录**　同一题的第 4 轮 [REPLY](m3-d36-reply4.png) 请求按数据集计数，[QUERY](m3-d36-query-result.png) 返回 14 条统计记录，第 5 轮 [REQUEST](m3-d36-input.png) 的工具消息带有同一调用编号和 14 条记录。点击 COUNT 和两处 shown 可看各段原图。阅读模式另附调用编号与[停止原因和用量](m3-d36-delivery.png)。
- **整批质量**　M3-E03 的 [D34](m3-d34.png) 和 [D36](m3-d36.png) 都从程序判对改判为整题未过。课堂以 D36 为例。
- **比较代价**　用[逐题 CSV](../../results.csv)的 `id` 配对旧版 M2-E02 和新版 M3-E03。全批 34 题的 `queries` 分别合计 268、262 次。只取两版 `whole` 都为 1 的 26 题，分别为 181、183 次。

## 8.4.3 从整批记录定位断点

- **排查顺序**　按[逐题 CSV](../../results.csv)的 `stop` 字段统计 M1-E01 的 34 题。18 题未交付，分别有 2 题权限拦截、13 题到达请求上限、3 题服务异常。阅读模式附有 [D33 的拦截](m1-d33-check.png)、[D12 的末轮请求](m1-d12.png)和[通过题 D37 的额外推断](m1-d37-check.png)，可逐项核对。
- **单题定位**　[M2-E02 D14 第 4 轮](m2-d14-turn4.png)的三个局部来自同一张 Inspect Transcript 截图。第一项查询返回 49 行，原始记录的首列是 49 个不同的 ID。[第二项触发权限限制](m2-d14.png)，运行止于第 4 轮，模型没有机会在下一轮读到第一项的结果。
- **人机协作**　[只读排查指令](diagnose.txt)是教学示例。M1-E01 的 14 题进入第 6 轮，其中 13 题仍申请查询，另 1 题直接交付。对照 [D12](m1-d12-terminal.png) 和 [D37](m1-d37-terminal.png) 的末轮 REPLY 及随后的 STOPPED、DONE 事件。回复的 `reason` 说明模型选择了什么动作，交付状态由程序的后续事件确认。

## 8.4.4 分组取证与回归

讲师端将正式对照原档 `M4-new-grouped-vs-m3.eval` 放在本机 Inspect 目录。D36 依次看第三轮参数、覆盖字段、第六轮引用、复核。D31 从评分跳到待确认项。公开版仅保留这两组原文选段 [D36](m4-d36.png)、[D31](m4-d31.png)。

## 其他批次与备查素材

- [M1 D12](m1-d12.png) 与 [M2 D12](m2-d12.png) 对照末轮未交付和正常交付。
- [M2 D36](m2-d36.png) 名单正确，原文只覆盖 2 份。
- [M2 D14](m2-d14.png) 第 4 轮第二项查询被拦截。49 个 ID 和未送达的判断见[运行记录核对](../../cases.md)。
- [四批成绩](../inspect-batches.png)与[逐题数据](../../results.csv)用于总览。保留 Inspect 的 Tasks 导航及状态、任务、模型与评分四列，仅展示 MiniMax-M4 记录，按 M1 至 M4 排列。M4 仅 D12 补测，三次尝试是教学示例。
- [模型对照](../../evaluation.md#models)按两批共同通过的 27 题比较查询数。逐题 CSV 只含 MiniMax，Kimi 需查 M3-E02 日志。
- M3-E02 · Kimi 的 [D36](kimi-d36.png) 和 [D32](kimi-d32.png) 分别用于核对原文覆盖和缺少依据的命令。
- M2 D36 的 [最终回答节选](m2-d36-answer.png)与[第 4 轮分组查询](m2-d36-query.png)来自 Inspect Messages。2 份原文的覆盖数来自整题复核。
