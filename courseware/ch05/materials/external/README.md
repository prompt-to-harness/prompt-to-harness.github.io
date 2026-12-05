# 第 5 章外部一手材料与自绘教学动图台账

所有外部网页截图均直接取自官方原文档或公开一手原帖，仅供课程画面展示与查证出处。两条交互机制动图（`.gif`）均由课程仓脚本基于 Playwright 关键帧与 `ffmpeg` 调色板压缩生成，不包含任何未经验证的实跑终端输出或编造耗时。

## 一、外部一手公开截图

| 文件名 | 落页 | 站点 · 作者 · 发表时间 | 抓取日期 | 用途说明 | 复现命令 |
| --- | --- | --- | --- | --- | --- |
| `lessons/03-dual-input/external/anthropic-correct-twice-clear.png` | 5.3 `p29a` | `code.claude.com` · Anthropic · 官方最佳实践 | 2026-12-02 | 佐证「同一个问题连续改两次还不对，别硬修第三次，直接 `/rewind` 退回 + `/clear` 换干净新指令重开」 | `.venv/bin/python courseware/tools/capture-source.py https://code.claude.com/docs/en/best-practices courseware/ch05/lessons/03-dual-input/external/anthropic-correct-twice-clear.png --text "/rewind" --until "works better almost every time"` |
| `lessons/04-acceptance/external/openai-codex-code-review.png` | 5.4 `p36a` | `learn.chatgpt.com` · OpenAI Codex · 官方文档 | 2026-12-02 | 佐证 `/review` 可选对照基线分支或未提交改动、只读不改工作区并按优先级列发现，必须选对整分支范围且不能代替带规范尺子的审查 | `.venv/bin/python courseware/tools/capture-source.py https://learn.chatgpt.com/docs/code-review courseware/ch05/lessons/04-acceptance/external/openai-codex-code-review.png --text "without changing your working tree"` |
| `lessons/04-acceptance/external/fowler-guides-sensors.png` | 5.4 `p37a` | `martinfowler.com` · Birgitta Böckeler · 2026-04-02 | 2026-12-02 | 佐证确定性计算检查（单测、linter、规则脚本）又快又稳，应尽量交给脚本，把 AI 推理评审留给需要理解语义的环节 | `.venv/bin/python courseware/tools/capture-source.py https://martinfowler.com/articles/harness-engineering.html courseware/ch05/lessons/04-acceptance/external/fowler-guides-sensors.png --text "deterministic and fast, run by the CPU" --until "Slower and more expensive"` |
| `lessons/05-takeaways/external/anthropic-interview-fresh-session.png` | 5.5 `p45a` | `code.claude.com` · Anthropic · 官方最佳实践 | 2026-12-02 | 佐证「先把理清规范的追问与正式动手写代码拆进两个独立会话」这一官方推荐工作法 | 通过 Playwright 定位 `multiple-choice questions` 至 `definition of done` 两段核心说明原文直接截取 |

## 二、自绘教学动态图（GIF）

| 文件名 | 落页 | 表现的核心前后逻辑 |
| --- | --- | --- |
| `lessons/03-dual-input/external/demo-patch-vs-reset.gif` | 5.3 `p29` | 对比「在写歪代码上连补两轮却修好 A 弄坏 B」与「`git restore` 退回 5.2 检查点 + 补清两条边界一次写对」 |
| `lessons/05-takeaways/external/demo-side-chat.gif` | 5.5 `p42` | 演示 `/diff` 主会话保持目标与禁区在顶栏清晰可见，半路小语法报错放进 `/side` / `/btw` 隔墙问完即关、不写入主线历史 |
