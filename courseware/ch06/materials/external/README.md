# 第 6 章外部佐证与重画图元登记表

> 2026-11-18 建立并补齐 6.1–6.5。规则见 [docs/production/external-sources.md](../../../../docs/production/external-sources.md)。本目录按主题分组，不进 Pages 站点；已采用的公开网页截图放在对应小节的 `external/`，课程手绘与 Excalidraw 双版重画 SVG 在 `gsd-workflow/` 维护并由构建脚本内联。

## 主题索引

| 目录或位置 | 内容 | 图元或来源入口 |
| --- | --- | --- |
| `gsd-workflow/` | 6.1 mapper 分工图、6.2 五层规范单向接入图、6.3 四步排障图、6.4 红绿双检查点分流图与 UAT 五步恢复链图、6.5 定时任务隔离墙图与手机 Remote 双通路图（课程手绘与 Excalidraw 两版） | [figures.py](gsd-workflow/figures.py) |
| `../../lessons/01-sdd-and-gsd/external/` | 6.1 `p03a` 采用的 `open-gsd/gsd-core` 固定 commit README 核心说明截图 | GitHub 固定提交 `9302bb79` |
| `../../lessons/02-build-workflow/external/` | 6.2 `p15a` 采用的 Node.js 官方内置 `node:test` 测试运行器说明截图（支撑零新增依赖方案） | `nodejs.org/api/test.html` |
| `../../lessons/03-review-workflow/external/` | 6.3 旧版 `p26a` 留存的 `xyproblem.info` 核心定义与六步现象截图 | `xyproblem.info` |
| `../../lessons/04-cr01-and-uat/external/` | 6.4 本次执行与验收的记录节选、浏览器实拍 | 课程项目 JSON Diff 与 Codex 会话，见下表 |
| `../../lessons/05-chatgpt-tricks/external/` | 6.5 `p45a` 采用的 OpenAI 官方文档 ChatGPT 桌面工作台（整合 Projects、Codex 与文档成品）截图 | `learn.chatgpt.com/codex/app` |

## 素材总登记表

状态：`候选`（截了图，待选）、`采用`（已写进分镜与页面）、`不用`（删图，保留这一行和理由）、`重画`（按公开资料或课程结构绘制两版 SVG）。

| 文件 | 来源 | 作者 / 维护者 · 日期 | 截取 / 生成 | 拟用在 | 状态 |
| --- | --- | --- | --- | --- | --- |
| `gsd-core/github-gsd-core-readme.png` | [GSD Core 固定提交 README](https://github.com/open-gsd/gsd-core/tree/9302bb79b05978f2f061cbaf0cfe4e9929dac960) | `open-gsd/gsd-core` 维护者 · `v1.24.0`（MIT） | 2026-11-18（1196×6724） | 6.1 p03a 取样 | 不用：整页过长且顶部含动态 shields 徽章；改用只保留 What is GSD Core 与 How it works 的精裁版，原长图已删 |
| `../../lessons/01-sdd-and-gsd/external/github-gsd-core-overview.png` | 同上，“What is GSD Core”至“How it works”五步循环段落 | 同上 | 2026-11-18（1196×1182） | 6.1 p03a | 采用：字迹清晰，直接印证社区 SDD 定位、subagent 隔离上下文及五步阶段循环（2026-12-11 核对 `v1.24.0` README 对应两段正文逐字一致，沿用现有精裁截图） |
| `gsd-workflow/redraw-gsd-five-step-loop-wide-course.svg` | 据 `open-gsd/gsd-core` 固定提交 `v1.24.0` README 五步循环与 `context rot` 说明自绘 | 课程图元 · 2026-12-11 | 2026-12-11 生成 | 6.1 p03a | 采用课程手绘版（`course`），与官方 README 截图同页右栏对照呈现“两层闭环 + 文档落盘接力”；Excalidraw 版待联网环境再补生成 |
| `gsd-workflow/redraw-gsd-mapper-roles-{course,excalidraw}.svg` | 据 `open-gsd/gsd-core` 固定提交 `gsd-map-codebase` 四角色七文档分区规则与 [OpenAI Codex Subagents 文档](https://learn.chatgpt.com/codex/agent-configuration/subagents) 绘制 | 课程图元 · 2026-11-18 | 2026-11-18 生成 | 6.1 p05a | 采用课程手绘版（`course`），Excalidraw 版同目录留存；支持三步 `data-reveal` 揭示 |
| `zero-dep-testing/nodejs-test-top.png` | [Node.js `node:test` 官方文档](https://nodejs.org/api/test.html) | Node.js Documentation | 2026-11-18（1920×1800） | 6.2 p15a 取样 | 不用：首屏默认展开目录树；改用正文说明与首个同步断言示例精裁版，原图已删 |
| `../../lessons/02-build-workflow/external/nodejs-builtin-test-runner.png` | 同上，模块简介、三种判定规则与首个 `test()` 同步示例 | 同上 | 2026-11-18（1884×1144） | 6.2 p15a | 采用：直接支撑本章“零新增依赖方案”（Node.js 24+ 内置测试运行器，不改 JSON Crack 锁文件） |
| `gsd-workflow/redraw-gsd-specs-handoff-{course,excalidraw}.svg` | 课程自绘，对应大纲 6.2 `docs/specs/` 权威需求单向接入 `.planning/` 的边界约定 | 课程图元 · 2026-11-18 | 2026-11-18 生成 | 6.2 p15 | 采用课程手绘版（`course`），Excalidraw 版同目录留存；支持三步 `data-reveal` 揭示 |
| `xy-problem/xyproblem-info-top.png` | [The XY Problem](https://xyproblem.info/) | `xyproblem.info` | 2026-11-18（1800×1800） | 6.3 p26a 取样 | 不用：含顶部目录框；改用只截“What is it?”核心定义与六步列表的版本，原图已删 |
| `../../lessons/03-review-workflow/external/xyproblem-definition.png` | 同上，“What is it?”定义段与六条典型过程 | 同上 | 2026-11-18（1444×576） | 6.3 p26a | 采用：上下留白干净，直接印证 6.3“不拿预设手段 Y 代替真实产品问题 X” |
| `gsd-workflow/redraw-troubleshoot-loop-{course,excalidraw}.svg` | 课程自绘，对照原地连续追加指令与“复现→缩小范围→对照规范→分流修改”四步排障法 | 课程图元 · 2026-11-18 | 2026-11-18 生成 | 6.3 p27 | 采用课程手绘版（`course`），Excalidraw 版同目录留存；支持三步 `data-reveal` 揭示 |
| `../../lessons/04-cr01-and-uat/external/run/{execute,failed,checked}.png` | Codex 会话，GSD 执行选项、测试失败与复查 | 课程实操 | 2026-12-16 | 6.4 p32、p34、p35 | 分别节选 step_0、step_1_1、step_4_1，旧页面沿用 6.2 原图 |
| `../../lessons/04-cr01-and-uat/external/run/{both,right,fixed}.png` | JSON Diff 同一次浏览器检查 | 课程项目 | 2026-12-16 | 6.4 p36 | t4-03 至 t4-05。同名 `-result.png` 节选差异数和提示，打开原图可核对两侧输入 |
| `../../lessons/04-cr01-and-uat/external/run/{desktop,phone,recheck}.png` | JSON Diff 同一版本的图和讲师反馈 | 课程实操 | 2026-12-16 | 6.4 p37 | t4-27、t4-28 的 1280 和 360 像素视口局部。新旧版本复查来自 step_4_0 的讲师原话 |
| `../../lessons/04-cr01-and-uat/external/run/{reply,report}.png` | Codex 对话式验收 | 课程实操 | 2026-12-16 | 6.4 p40 | step_6-7、step_8_0 节选，保留窄屏问题未通过和阶段未推进的记录 |
| `testing-boundary/dijkstra-ewd249-testing.png`、`dijkstra-ewd303-testing.png`（未产出截图） | UT Austin E.W. Dijkstra Archive（`EWD249` / `EWD303`） | Edsger W. Dijkstra · 1970 | 2026-11-18 尝试截取 | 旧版 6.4 p38a 候选 | 不用：站点目标段加载超时未产出截图 |
| `testing-boundary/fowler-exploratory-testing.png` | [Exploratory Testing](https://martinfowler.com/bliki/ExploratoryTesting.html) | Martin Fowler · 2019-11-18 | 2026-11-18（1790×5752） | 旧版 6.4 p38a 取样 | 不用：整页含顶部作者肖像照片与底部书封；改用避开人像、只保留脚本测试「细网」局限性两段正文与配图的精裁版，原长图已删 |
| `../../lessons/04-cr01-and-uat/external/fowler-testing-net.png` | 同上，“Scripted testing can only verify what is in the script…”至细网漏洞配图 | Martin Fowler · 2019-11-18 | 2026-11-18（1348×1425） | 旧版 6.4 p38a | 旧图留存，实操部分改用实操记录 |
| `gsd-workflow/redraw-cr01-red-green-branches-{course,excalidraw}.svg` | 课程自绘，对应大纲 6.4 失败测试先行、两条现场分流检查点（标准补提示 vs 行为已有受控变异）与人工三查 | 课程图元 · 2026-11-18 | 2026-11-18 生成 | 旧版 6.4 p33 | 旧图留存，实操部分改用实际测试结果 |
| `gsd-workflow/redraw-uat-recovery-chain-{course,excalidraw}.svg` | 课程自绘，对应大纲 6.4 自动检查边界、五步连续 UAT 恢复路径与首次非法空状态检查 | 课程图元 · 2026-11-18 | 2026-11-18 生成 | 旧版 6.4 p36 | 旧图留存，实操部分改用浏览器实拍 |
| `chatgpt-app/openai-codex-app-doc.png` | [ChatGPT desktop app](https://learn.chatgpt.com/codex/app) | OpenAI · 官方文档 | 2026-11-18（1898×16072） | 6.5 p45a 取样 | 不用：下半页懒加载留白过长；改用首屏标题说明与统一桌面工作台界面精裁版，原长图已删 |
| `../../lessons/05-chatgpt-tricks/external/openai-chatgpt-desktop-workspace.png` | 同上，首屏标题与整合 Projects、Codex、文档成品的桌面工作台展示区 | OpenAI · 官方文档 | 2026-11-18（1898×1682） | 6.5 p45a | 采用：直观解释为何官方桌面端容易引发名称混用，支撑课程区分 ChatGPT 应用、Codex CLI 与 Codex App |
| `gsd-workflow/redraw-scheduled-task-wall-{course,excalidraw}.svg` | 据 [ChatGPT 中的定时任务](https://help.openai.com/zh-hans-cn/articles/10291617-scheduled-tasks-in-chatgpt) 官方限制说明绘制：定时/事件触发源与同项目上传文件隔离墙 | 课程图元 · 2026-11-18 | 2026-11-18 生成 | 6.5 p46 | 采用课程手绘版（`course`），Excalidraw 版同目录留存；支持三步 `data-reveal` 揭示 |
| `gsd-workflow/redraw-mobile-remote-paths-{course,excalidraw}.svg` | 课程自绘，对应大纲 6.5 手机端 Remote 页承接桌面本地 Codex 任务与云端独立通路对照 | 课程图元 · 2026-11-18 | 2026-11-18 生成 | 6.5 p48 | 采用课程手绘版（`course`），Excalidraw 版同目录留存；支持三步 `data-reveal` 揭示 |

## 重新截取与重画命令

```bash
# 重新生成全部七张重画图的课程手绘版与 Excalidraw 版
uv run courseware/tools/redraw.py courseware/ch06/materials/external/gsd-workflow/figures.py

# 重新截取公开网页素材（大尺寸原图截取后再按空白带无损精裁至对应小节 external/）
uv run courseware/tools/capture-source.py https://github.com/open-gsd/gsd-core/tree/9302bb79b05978f2f061cbaf0cfe4e9929dac960 courseware/ch06/materials/external/gsd-core/github-gsd-core-readme.png --selector "article.markdown-body" --width 960
uv run courseware/tools/capture-source.py https://nodejs.org/api/test.html courseware/ch06/lessons/02-build-workflow/external/nodejs-builtin-test-runner.png --text "facilitates the creation" --until "synchronous passing test" --width 1200 --lang en-US
uv run courseware/tools/capture-source.py https://xyproblem.info/ courseware/ch06/lessons/03-review-workflow/external/xyproblem-definition.png --text "The XY problem is asking about" --until "suitable solution for X" --width 880
uv run courseware/tools/capture-source.py https://martinfowler.com/bliki/ExploratoryTesting.html courseware/ch06/materials/external/testing-boundary/fowler-exploratory-testing.png --selector "main" --width 920
uv run courseware/tools/capture-source.py https://learn.chatgpt.com/codex/app courseware/ch06/materials/external/chatgpt-app/openai-codex-app-doc.png --selector "main" --width 960
```

## AI Working

6.5 的两页开场采用学员提问匿名节选。其余九页采用下表所列公开截图。素材均于 2026-12-15 截取，位于 [6.5 的 external 目录](../../lessons/05-chatgpt-tricks/external/)。上方 p45a、p46、p48 记录的是已封存的技巧页。

| 文件 | 来源与日期 | 用法 | 状态 |
| --- | --- | --- | --- |
| `question-*.png`（11 个节选） | 学员群提问 · 2026-12-15，按九张截图的时间顺序编号 | p62a 依次取图 1、3 的需求，图 6、2、5 的接手与审查，图 7、8、9 的上下文与文档成本。p62b 取图 2、4 的“敢用”和“实际生产力”。保留气泡的两张已用实色遮盖头像和昵称，其余只裁正文。原图和引用内容不入库 | 采用 |
| `toutiao-copy-title.png`、`toutiao-copy-choice.png` | [今日头条 · 算法万花筒](https://www.toutiao.com/article/7613951808511214130/) · 2026-03-06 | p65 对照标题和挑选文案的段落，标题时间未经实测 | 采用 |
| `tencent-copy-title.png`、`tencent-copy-criteria.png` | [腾讯云开发者社区 · 小机学AI](https://cloud.tencent.com/developer/article/2693061) · 2026-06-18 | p65 对照标题和指定内容、语气的两行 | 采用 |
| `anthropic-request-forwarding.png`、`anthropic-sensitive-data.png` | [Anthropic · GTG-16002](https://www.anthropic.com/threat-intelligence-report-september-2026#:~:text=Our%20investigation%20also%20revealed%20that%20user%20queries) · 2026-09-10 | p66 依次读请求转发和敏感信息段落，见[报告第 148–149 页](https://assets.claude.com/e50be2e51e7695dc4b1366a37a245a597377d3b5.pdf#page=148)。2026-12-16 已在两张 PNG 中分别遮盖 5 处和 3 处服务商、原模型名称。课堂保留报告署名 | 采用 |
| `alibaba-qianwen-taobao.png` | [阿里巴巴集团](https://www.alibabagroup.com/document-1991231293551017984) · 2026-05-11 | p70 千问 App 和淘宝互通的公告标题。订餐另见[1 月 15 日公告](https://www.alibabagroup.com/document-1948497434959151104) | 采用 |
| `logo-qwen.png`、`logo-qoder.png` | [QwenLM 官方组织头像](https://github.com/QwenLM.png?size=200)、[Qoder 官方文档图标](https://docs.qoder.com/favicon.png) · 2026-12-15 | p70 第一步，Qwen 模型和 Qoder 客户端 | 采用 |
| `logo-deepseek.png`、`logo-dsh.png` | [DeepSeek 官方文档图标](https://api-docs.deepseek.com/img/favicon.svg)、[DeepSeek Harness 应用图标](https://github.com/deepseek-ai/deepseek-harness/blob/5cbf6b8d614020bb10f4c1343b0f26c61a40767f/apps/web/public/icon-192.png) · 2026-12-15 | p70 第一步，蓝色鲸鱼为模型，深色鲸鱼为 dsh | 采用 |
| `logo-doubao.png`、`logo-qianwen.png` | 中国区 App Store 的[豆包](https://apps.apple.com/cn/app/id6459478672)与[千问](https://apps.apple.com/cn/app/id6466733523)应用图标 · 2026-12-15 | p70 第二、三步。保留原图配色，按应用图标加圆角。六个标志都等比缩至 120 像素宽的 PNG，构建时内嵌 | 采用 |
| `logo-chatgpt.png`、`logo-openai.png` | [ChatGPT · App Store](https://apps.apple.com/us/app/id6448311069)、[OpenAI 官方组织头像](https://github.com/openai.png?size=200) · 2026-12-15 | p71 第一列，Codex/ChatGPT app 共用 ChatGPT 应用图标。GPT 旁用 OpenAI 标志，白底转透明 | 采用 |
| `logo-claude-code.png`、`logo-claude.png` | [Anthropic 发布的 Claude Code 扩展](https://marketplace.visualstudio.com/items?itemName=anthropic.claude-code)、[Claude 官网图标](https://claude.com/icon.png) · 2026-12-15 | p71 第二列，上方用 Claude Code 扩展图标，下方用 Claude 标志 | 采用 |
| `logo-antigravity.png`、`logo-gemini.png` | [Google Antigravity 官网图标](https://antigravity.google/assets/image/antigravity-logo.png)、[Google Gemini 标志](https://www.gstatic.com/lamda/images/gemini_sparkle_4g_512_lt_f94943af3be039176192d.png) · 2026-12-15 | p71 第三列。此页六个图标保留原配色，等比缩至 120 像素宽的 PNG，构建时内嵌 | 采用 |

从仓库根目录截取原图。p66 的两张原图只存临时目录，逐处遮盖服务商与原模型名称并检查后，再替换课件中的 PNG。两张有多余留白或相邻文字的图按 2 倍像素裁切，页面变动时重新检查边界。

```bash
out=courseware/ch06/lessons/05-chatgpt-tricks/external
tt=https://www.toutiao.com/article/7613951808511214130/
tc=https://cloud.tencent.com/developer/article/2693061
an=https://www.anthropic.com/threat-intelligence-report-september-2026
python3 courseware/tools/capture-source.py "$tt" "$out/toutiao-copy-title.png" --selector h1 --width 1180
python3 courseware/tools/capture-source.py "$tt" "$out/toutiao-copy-choice.png" --text '你只需要挑选最喜欢的那个' --width 1180
python3 courseware/tools/capture-source.py "$tc" "$out/tencent-copy-title.png" --selector h1 --width 1180
python3 courseware/tools/capture-source.py "$tc" /tmp/ch65-criteria.png --text 'X轴 = 内容属性' --until 'Y轴 = 风格调性' --width 1180
python3 courseware/tools/capture-source.py "$an" /tmp/ch65-request.png --text 'silently forwarded customer requests to Claude' --width 780 --lang en-US
python3 courseware/tools/capture-source.py "$an" /tmp/ch65-sensitive.png --text 'Our investigation also revealed that user queries' --width 780 --lang en-US
python3 courseware/tools/capture-source.py https://www.alibabagroup.com/document-1991231293551017984 /tmp/ch65-qianwen.png --text '千问App与淘宝' --width 1060
python3 -c 'from PIL import Image; import sys; Image.open("/tmp/ch65-criteria.png").crop((20,24,1140,144)).save(sys.argv[1])' "$out/tencent-copy-criteria.png"
python3 -c 'from PIL import Image; import sys; Image.open("/tmp/ch65-qianwen.png").crop((48,106,1328,198)).save(sys.argv[1])' "$out/alibaba-qianwen-taobao.png"
```
