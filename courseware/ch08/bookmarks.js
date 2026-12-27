// 由 tools/sync-ch08-bookmarks.py 根据 bookmarks.json 生成，请勿手改。
(() => {
  'use strict';
  const data = {
  "schema": 1,
  "description": "第 8 课全课（8.1–8.5）统一内容源与命名书签注册表。PPT、分镜与逐字稿统一引用 bookmarks 中的稳定书签名，改路径、端口或行号只改此处。",
  "sources": {
    "inspect-81": {
      "kind": "inspect",
      "section": "8.1",
      "baseUrl": "http://127.0.0.1:7575/",
      "localOnly": true,
      "title": "8.1 M3 同题重跑与统计原档"
    },
    "web-81-workflow": {
      "kind": "web",
      "section": "8.1",
      "url": "http://127.0.0.1:8863/",
      "localOnly": true,
      "title": "8.1 Workflow 版检索助手"
    },
    "web-81-agent": {
      "kind": "web",
      "section": "8.1",
      "url": "http://127.0.0.1:8865/",
      "localOnly": true,
      "title": "8.1 Agent 版检索助手（M4）"
    },
    "code-minimal-agent": {
      "kind": "code",
      "section": "8.2",
      "file": "materials/minimal-agent/agent.py",
      "title": "8.2 极简 Agent 循环源码",
      "positions": [
        "code-82-minimal-search",
        "code-82-minimal-loop"
      ]
    },
    "inspect-82-minimal": {
      "kind": "inspect",
      "section": "8.2",
      "baseUrl": "http://127.0.0.1:7575/?section=8.2",
      "localOnly": true,
      "title": "8.2 极简 Agent Inspect View"
    },
    "inspect-82-q3": {
      "kind": "inspect",
      "section": "8.2",
      "baseUrl": "http://127.0.0.1:7575/",
      "localOnly": true,
      "title": "8.2 极简 Agent · Q3 两次独立实跑"
    },
    "code-tools-m1": {
      "kind": "code",
      "section": "8.3",
      "file": "product/tools_m1.py",
      "title": "8.3 V0 通用只读查询工具（M1）",
      "positions": [
        "code-m1-contract",
        "code-m1-permit",
        "code-m1-long-row",
        "code-m1-stop",
        "code-m1-error"
      ]
    },
    "code-agent-m1": {
      "kind": "code",
      "section": "8.3",
      "file": "product/agent.py",
      "title": "8.3 M1 Agent 主循环",
      "positions": [
        "code-m1-start",
        "code-m1-request",
        "code-m1-budget",
        "code-m1-append"
      ]
    },
    "code-context-m1": {
      "kind": "code",
      "section": "8.3",
      "file": "product/context.py",
      "title": "8.3 M1 首轮系统提示与末轮提示",
      "positions": [
        "code-system-role",
        "code-system-tables",
        "code-system-evidence",
        "code-system-answer"
      ]
    },
    "code-database-m1": {
      "kind": "code",
      "section": "8.3",
      "file": "product/database.py",
      "title": "8.3 M1 只读连接与 80 行窗口截断",
      "positions": [
        "code-m1-bounds",
        "code-m1-counts"
      ]
    },
    "code-run-m1": {
      "kind": "code",
      "section": "8.3",
      "file": "product/run.py",
      "title": "8.3 M1 事件分发与运行入口"
    },
    "code-trace-m1": {
      "kind": "code",
      "section": "8.3",
      "file": "product/trace.py",
      "title": "8.3 M1 Trace 记录器（写入 .eval）"
    },
    "code-test-trace-m1": {
      "kind": "code",
      "section": "8.3",
      "file": "product/test_trace.py",
      "title": "8.3 M1 离线固定回复与异常单测"
    },
    "code-special-tools": {
      "kind": "code",
      "section": "8.3",
      "file": "materials/tool-granularity/tools.py",
      "title": "8.3.2 专用 3 工具对照实现",
      "positions": [
        "code-special-stats",
        "code-special-rank",
        "code-special-camera",
        "code-special-execute",
        "code-special-tests"
      ]
    },
    "code-special-agent": {
      "kind": "code",
      "section": "8.3",
      "file": "materials/tool-granularity/agent.py",
      "title": "8.3.2 专用 3 工具实验主循环"
    },
    "doc-special-readme": {
      "kind": "code",
      "section": "8.3",
      "file": "materials/tool-granularity/README.md",
      "title": "8.3.2 专用 3 工具实测说明"
    },
    "web-m1-kimi": {
      "kind": "web",
      "section": "8.3",
      "url": "http://127.0.0.1:8866/",
      "localOnly": true,
      "title": "8.3 M1 网页端（Kimi high 现场演示）"
    },
    "web-walkthrough": {
      "kind": "web",
      "section": "8.3",
      "file": "materials/m-series/walkthrough/index.html",
      "title": "8.3 代码导读静页"
    },
    "web-replay-d15": {
      "kind": "web",
      "section": "8.3",
      "file": "materials/m-series/replay/index.html",
      "title": "8.3 D15 MiniMax 第三次实测公开选段"
    },
    "web-replay-d36": {
      "kind": "web",
      "section": "8.4",
      "file": "materials/m-series/replay/d36.html",
      "title": "8.4 D36 M1-E01 公开选段"
    },
    "code-list-control": {
      "kind": "code",
      "section": "8.3",
      "file": "materials/context-feedback/silent_truncation_control.py",
      "title": "8.3.3 对照组 · 静默截断（离线还原）"
    },
    "inspect-list-control": {
      "kind": "inspect",
      "section": "8.3",
      "baseUrl": "http://127.0.0.1:7575/#/tasks/2026-12-22T06-46-36_control-silent_ff37c4.eval/samples/sample/list/1",
      "localOnly": true,
      "title": "8.3.3 完整 ID 清单 · 对照组 · 静默截断"
    },
    "inspect-list-m1": {
      "kind": "inspect",
      "section": "8.3",
      "baseUrl": "http://127.0.0.1:7575/#/tasks/2026-12-22T06-46-19_experiment-M1_069b38.eval/samples/sample/list/1",
      "localOnly": true,
      "title": "8.3.3 完整 ID 清单 · 实验组 · M1"
    },
    "inspect-m1-d15": {
      "kind": "inspect",
      "section": "8.3",
      "baseUrl": "http://127.0.0.1:7575/#/tasks/2026-12-20T06-35-34_M1_63f1c1.eval/samples/sample/D15/1",
      "localOnly": true,
      "title": "8.3 M1 D15 MiniMax 第三次实测原档"
    },
    "inspect-minimal-d15": {
      "kind": "inspect",
      "section": "8.3",
      "baseUrl": "http://127.0.0.1:7575/#/tasks/2026-12-21T10-38-06_minimal-agent_9ab5e3.eval/samples/sample/run-1/1",
      "localOnly": true,
      "title": "8.3 8.2 最小版 D15 实跑原档"
    },
    "inspect-special-d01": {
      "kind": "inspect",
      "section": "8.3",
      "baseUrl": "http://127.0.0.1:7575/#/tasks/2026-12-21T09-49-32_tool-granularity_84b0f7.eval/samples/sample/D01/1",
      "localOnly": true,
      "title": "8.3.2 专用 3 工具 D01 正例实测"
    },
    "inspect-special-d03": {
      "kind": "inspect",
      "section": "8.3",
      "baseUrl": "http://127.0.0.1:7575/#/tasks/2026-12-21T09-49-53_tool-granularity_4f6d4a.eval/samples/sample/D03/1",
      "localOnly": true,
      "title": "8.3.2 专用 3 工具 D03 反例实测"
    },
    "inspect-eval-batches": {
      "kind": "inspect",
      "section": "8.4",
      "baseUrl": "http://127.0.0.1:7575/",
      "localOnly": true,
      "title": "8.4 34 题封存评测 Inspect View"
    },
    "inspect-85-sdk-d15": {
      "kind": "inspect",
      "section": "8.5",
      "baseUrl": "http://127.0.0.1:7575/#/tasks/SDK-V4-D15-final.eval/samples/sample/D15/1",
      "localOnly": true,
      "title": "8.5 · SDK V4 · D15 交答"
    },
    "inspect-85-sdk-limit": {
      "kind": "inspect",
      "section": "8.5",
      "baseUrl": "http://127.0.0.1:7575/#/tasks/SDK-V3-Q3-limit.eval/samples/sample/Q3/1",
      "localOnly": true,
      "title": "8.5 · SDK V3 · FineART 第二次实测"
    },
    "inspect-85-sdk-final": {
      "kind": "inspect",
      "section": "8.5",
      "baseUrl": "http://127.0.0.1:7575/#/tasks/SDK-V4-Q3-final.eval/samples/sample/Q3/1",
      "localOnly": true,
      "title": "8.5 · SDK V4 · FineART 第一次实测"
    },
    "code-sdk-main": {
      "kind": "code",
      "section": "8.5",
      "file": "product-sdk/minimal.py",
      "title": "8.5 · 单文件 SDK 版",
      "positions": [
        "code-85-sdk-ask",
        "code-85-sdk-role",
        "code-85-sdk-strategy",
        "code-85-sdk-sandbox",
        "code-85-sdk-model"
      ]
    },
    "ext-openai-agents-loop": {
      "kind": "external",
      "section": "8.5",
      "url": "https://openai.github.io/openai-agents-python/running_agents/#the-agent-loop",
      "title": "OpenAI Agents SDK · The Agent Loop"
    },
    "ext-anthropic-simple": {
      "kind": "external",
      "section": "8.3",
      "url": "https://www.anthropic.com/research/building-effective-agents#:~:text=simplest%20solution%20possible",
      "title": "Anthropic · Building effective agents"
    },
    "ext-anthropic-tools": {
      "kind": "external",
      "section": "8.3",
      "url": "https://www.anthropic.com/research/writing-tools-for-agents#:~:text=schedule_event",
      "title": "Anthropic · Writing effective tools for agents"
    },
    "ext-vercel-d0": {
      "kind": "external",
      "section": "8.3",
      "url": "https://vercel.com/blog/we-removed-80-percent-of-our-agents-tools",
      "title": "Vercel · We removed 80% of our agent's tools"
    },
    "ext-openai-guide": {
      "kind": "external",
      "section": "8.3",
      "url": "https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf#page=9:~:text=Each%20tool%20should%20have%20a%20standardized%20definition",
      "title": "OpenAI · A Practical Guide to Building Agents"
    },
    "code-check-interactive": {
      "kind": "code",
      "section": "8.3",
      "file": "materials/m-series/tool-check.txt",
      "title": "V0 只读工具交互验收",
      "positions": [
        "code-check-unit"
      ]
    },
    "code-checks": {
      "kind": "code",
      "section": "8.3",
      "file": "../../docs/agents/lesson-8-experiments.md",
      "title": "V0 离线验收脚本",
      "positions": [
        "code-check-known",
        "code-check-arg",
        "code-check-column",
        "code-check-denied",
        "code-check-limit"
      ]
    },
    "code-diagnose": {
      "kind": "code",
      "section": "8.4",
      "file": "materials/m-series/inspect/84/diagnose.txt",
      "title": "批量排查指令",
      "positions": [
        "code-diagnose-1",
        "code-diagnose-2",
        "code-diagnose-3",
        "code-diagnose-4"
      ]
    }
  },
  "bookmarks": {
    "log-81-d01-a": {
      "source": "inspect-81",
      "label": "D01 同题实跑 · Kimi high",
      "path": "#/tasks/M3-full-73b68c68.eval/samples/sample/D01/1/event?event=Cxpk4ibDPzefhCzQix6BVW"
    },
    "log-81-d01-b": {
      "source": "inspect-81",
      "label": "D01 同题实跑 · Kimi low",
      "path": "#/tasks/M3-full-b42a8596.eval/samples/sample/D01/1/event?event=CZyo8dhTDAeb5bkJC72igP"
    },
    "log-81-d04": {
      "source": "inspect-81",
      "label": "D04 统计计数 · MiniMax",
      "path": "#/tasks/M3-full-30088fde.eval/samples/sample/D04/1/event?event=QyWcneoXiNBmAtUwAHU3X6"
    },
    "web-81-workflow": {
      "source": "web-81-workflow",
      "label": "Workflow 检索助手",
      "locate": "8.1 双栏界面，观察固定五阶段运行日志"
    },
    "web-81-agent": {
      "source": "web-81-agent",
      "label": "Agent 检索助手",
      "locate": "8.1 双栏界面，观察模型决策与工具查询交替链路及同题重跑"
    },
    "code-82-minimal-search": {
      "source": "code-minimal-agent",
      "label": "最小工具 search_datasets",
      "lines": [
        27,
        35
      ],
      "locate": "按 id 片段匹配、只返回 5 列（无 n_cameras）且 LIMIT 5"
    },
    "code-82-minimal-loop": {
      "source": "code-minimal-agent",
      "label": "8.2 最小循环 run",
      "lines": [
        67,
        93
      ],
      "locate": "max_turns 循环、llm 调用、run_tool 执行与消息追加"
    },
    "log-82-inspect": {
      "source": "inspect-82-minimal",
      "label": "Inspect · 8.2 最小实验",
      "locate": "核对 Q2 单步闭环（两次 ModelEvent + 一次 ToolEvent）与 Q3 两次独立运行"
    },
    "log-82-q2": {
      "source": "inspect-82-minimal",
      "label": "Q2 帧率查询回放",
      "path": "#/tasks/2026-12-19T09-06-41_minimal-agent_cbab74.eval/samples/sample/run-1/1/event?event=QgnB6N9QHAhbrrE3gQgpkZ&tab=Messages"
    },
    "log-82-q3-1": {
      "source": "inspect-82-q3",
      "label": "Q3 第 1 次运行",
      "path": "#/tasks/2026-12-25T12-33-25_minimal-agent_031ea2.eval/samples/sample/run-1/1/event?event=4L7sHjf7EP6BL9kr7AaXqT"
    },
    "log-82-q3-2": {
      "source": "inspect-82-q3",
      "label": "Q3 第 2 次运行",
      "path": "#/tasks/2026-12-25T12-33-47_minimal-agent_00dab7.eval/samples/sample/run-1/1/event?event=2HDBBv3q77A8GQSEgsGDmw"
    },
    "code-m1-contract": {
      "source": "code-tools-m1",
      "label": "M1 工具定义与说明书",
      "lines": [
        7,
        30
      ],
      "locate": "重点看 L17–L22 的 4 条硬契约（返回数、80 行/10 KB、翻页、聚合全表算）"
    },
    "code-m1-permit": {
      "source": "code-tools-m1",
      "label": "M1 三层权限白名单",
      "lines": [
        33,
        44
      ],
      "locate": "permit() 仅放行 SELECT、3 张业务表与白名单函数，其余 SQLITE_DENY"
    },
    "code-m1-long-row": {
      "source": "code-tools-m1",
      "label": "M1 查询执行与单行过长处理",
      "lines": [
        47,
        62
      ]
    },
    "code-m1-stop": {
      "source": "code-tools-m1",
      "label": "M1 越权硬拦停",
      "lines": [
        66,
        68
      ],
      "locate": "命中 SQLITE_AUTH 时直接 raise Stop 中止"
    },
    "code-m1-error": {
      "source": "code-tools-m1",
      "label": "M1 软报错分流",
      "lines": [
        71,
        75
      ],
      "locate": "超时 5 秒与普通 SQL/错列返回可自纠错误提示"
    },
    "code-m1-context": {
      "source": "code-context-m1",
      "label": "M1 首轮系统提示（4 块分段结构）",
      "lines": [
        4,
        39
      ],
      "locate": "按 4 块分段注释扫一眼：角色与防注入边界 / 3 表数据地图与 110 万行提示 / 业务与证据口径 / 输出规范"
    },
    "code-m1-window": {
      "source": "code-database-m1",
      "label": "M1 80 行窗口截断",
      "lines": [
        76,
        94
      ],
      "locate": "window() 最多 80 行 / 10 KB，显式返回 shown / total / unseen 或下界"
    },
    "code-m1-budget": {
      "source": "code-agent-m1",
      "label": "M1 轮数上限与末轮逻辑",
      "lines": [
        30,
        47
      ],
      "locate": "MAX_TURNS=6、done 退出分支与第 6 轮执行前拦停"
    },
    "code-m1-feedback": {
      "source": "code-agent-m1",
      "label": "M1 查询回填与停止事件",
      "lines": [
        59,
        69
      ],
      "locate": "用 tool_call_id 把结果写回下一轮，同时发出查询或停止事件"
    },
    "code-m1-trace": {
      "source": "code-run-m1",
      "label": "M1 事件双去向 publish",
      "lines": [
        27,
        35
      ],
      "locate": "publish 同时发给展示端与 trace.record，结束后 trace.save 落盘 .eval"
    },
    "code-m1-test-last": {
      "source": "code-test-trace-m1",
      "label": "M1 固定回复末轮断言",
      "lines": [
        55,
        61
      ],
      "locate": "D36 固定回复测试：6 次请求、5 次工具执行、第 6 轮含 tools 且未交付"
    },
    "code-special-schema": {
      "source": "code-special-tools",
      "label": "专用 3 工具参数定义",
      "lines": [
        7,
        85
      ],
      "locate": "3 个专用工具的定义用紧凑 JSON 编码约占 1.5 KB，枚举和数值区间限制可选参数"
    },
    "code-special-execute": {
      "source": "code-special-tools",
      "label": "专用 3 工具执行检查",
      "lines": [
        88,
        155
      ],
      "locate": "SQL 模板写死在程序内，几行 if 即可拦住非法字段与越界 limit"
    },
    "code-special-tests": {
      "source": "code-special-tools",
      "label": "专用 3 工具离线自检",
      "lines": [
        170,
        184
      ],
      "locate": "offline_check 验证 350 统计、前 2 排名、46 明细及非法参数拦截"
    },
    "doc-special-exp": {
      "source": "doc-special-readme",
      "label": "D15 专用版实测摘要",
      "lines": [
        38,
        43
      ],
      "locate": "Kimi 实测 3 轮 3 调、4,365 tokens、47.9s"
    },
    "web-m1-kimi": {
      "source": "web-m1-kimi",
      "label": "M1 网页（Kimi high 现场）",
      "locate": "8.3-13 现场提交 D15 原问，先看最终回答数字与单位"
    },
    "replay-d15-start": {
      "source": "web-replay-d15",
      "label": "回放 D15 · 首轮",
      "anchor": "start",
      "locate": "第 1 轮输入、工具定义与两条并发 SQL"
    },
    "replay-d15-range": {
      "source": "web-replay-d15",
      "label": "回放 D15 · 统计范围",
      "anchor": "range",
      "locate": "全库聚合 23/350/350 与 LIMIT 20"
    },
    "replay-d15-ids": {
      "source": "web-replay-d15",
      "label": "回放 D15 · 并列 ID",
      "anchor": "ids",
      "locate": "第 2 轮两个 ID 来源与 IN/GROUP BY"
    },
    "replay-d15-details": {
      "source": "web-replay-d15",
      "label": "回放 D15 · 46 条明细",
      "anchor": "details",
      "locate": "按 tool_call_id 核对第 3 轮收到的 46 条通道明细"
    },
    "replay-d15-answer": {
      "source": "web-replay-d15",
      "label": "回放 D15 · 最终回答",
      "anchor": "answer",
      "locate": "核对通道单位、finish_reason=stop 与 done"
    },
    "replay-d36-start": {
      "source": "web-replay-d36",
      "label": "回放 D36 · M1-E01",
      "anchor": "start",
      "locate": "8.4 D36 证据不足与末轮停点选段"
    },
    "code-list-control": {
      "source": "code-list-control",
      "label": "对照组 · 静默截断",
      "lines": [
        1,
        13
      ],
      "locate": "核对只保留 columns 和 rows，M1 的行数与字节上限不变。"
    },
    "log-list-control-count": {
      "source": "inspect-list-control",
      "label": "对照组 · 静默截断 · 第 1 轮统计",
      "path": "/event?event=S8Tba6NwdgoUWXja8BgwXM",
      "locate": "展开第一条 COUNT 查询的 rows[0]，符合条件的有 83 份。"
    },
    "log-list-control-rows": {
      "source": "inspect-list-control",
      "label": "对照组 · 静默截断 · 第 3 轮返回",
      "path": "/event?event=HuYfZ8rF7Y4xF8WtK8UsHY",
      "locate": "看 rows 的 Array(80)，返回到此结束。"
    },
    "log-list-control-input": {
      "source": "inspect-list-control",
      "label": "对照组 · 静默截断 · 第 4 轮输入",
      "path": "/event?event=cqJZf6j4Zb9r5ebJw2FB8q&tab=Messages",
      "locate": "Messages 中找到上轮明细的 Array(80)，核对这条工具消息后面是否有 shown、total 和 unseen。"
    },
    "log-list-control-next": {
      "source": "inspect-list-control",
      "label": "对照组 · 静默截断 · 第 4 轮决策",
      "path": "/event?event=cqJZf6j4Zb9r5ebJw2FB8q",
      "locate": "Messages 核对最后一条工具消息，再回 Summary 看直接作答，声称 83 份，清单实际只有 80 个 ID。"
    },
    "log-list-m1-count": {
      "source": "inspect-list-m1",
      "label": "实验组 · M1 · 第 1 轮统计",
      "path": "/event?event=jTbZbZXZ2UDpaHgGMV2ncC",
      "locate": "展开第一条 COUNT 查询的 rows[0]，符合条件的有 83 份。"
    },
    "log-list-m1-rows": {
      "source": "inspect-list-m1",
      "label": "实验组 · M1 · 第 3 轮返回",
      "path": "/event?event=2s8m5FQdz2i4ZQB4WR8MkD",
      "locate": "看 rows 的 Array(80)，下方显示 shown 80、total 83、unseen 3。"
    },
    "log-list-m1-input": {
      "source": "inspect-list-m1",
      "label": "实验组 · M1 · 第 4 轮输入",
      "path": "/event?event=D3kYtHahXmPUGTG7QoZHv7&tab=Messages",
      "locate": "Messages 中找到上轮明细的 Array(80)，核对这条工具消息后面是否有 shown、total 和 unseen。"
    },
    "log-list-m1-next": {
      "source": "inspect-list-m1",
      "label": "实验组 · M1 显式截断 · 第 4 轮决策",
      "path": "/event?event=btDqf9pPL7UP27REutaouV",
      "locate": "Messages 核对最后一条工具消息，再回 Summary 看按 ID 排序，LIMIT 10 OFFSET 80 补查最后 3 条。"
    },
    "log-d15-minimal": {
      "source": "inspect-minimal-d15",
      "label": "最小版 D15 · 按名称搜索",
      "path": "/event?event=gXR7LoofH23WaeziN5eMzL",
      "fallback": "materials/m-series/inspect/83/minimal-d15-tools.png",
      "locate": "8.3.1-2 看 8.2 最小版 3 轮 5 调盲搜无 n_cameras 列"
    },
    "log-d15-m1-turn1": {
      "source": "inspect-m1-d15",
      "label": "D15 第 1 轮",
      "path": "/event?event=Koa6prwqywNG8ZNdnRdzqn",
      "fallback": "replay-d15-start",
      "locate": "按 f 聚焦第 1 轮，看 tools/messages 与 MAX+COUNT(*)、LIMIT 20 两条 SQL"
    },
    "log-d15-m1-range": {
      "source": "inspect-m1-d15",
      "label": "Inspect · 第 1 轮 · 排名范围",
      "path": "/event?event=LMwXEaHxyo2JaZZKMrsPmX",
      "fallback": "replay-d15-range",
      "locate": "第 1 轮 Summary 核对 LIMIT 20 的 shown/unseen 与聚合行 23/350/350"
    },
    "log-d15-m1-ids": {
      "source": "inspect-m1-d15",
      "label": "Inspect · 第 2 轮 · 排名回填与明细查询",
      "path": "/event?event=DVkktYg5K96n9C9gYLsoGi&tab=Messages",
      "fallback": "replay-d15-ids",
      "locate": "第 2 轮 Messages 展开上轮排名 rows[0]/[1]，对照下方 IN 与 GROUP BY"
    },
    "log-d15-m1-details": {
      "source": "inspect-m1-d15",
      "label": "Inspect · 第 3 轮 · 46 行通道明细",
      "path": "/event?event=fwuUQ35Ez28ncDTP8iy5HD&tab=Messages",
      "fallback": "replay-d15-details",
      "locate": "第 3 轮 Messages 按 tool_call_id 找到 Array(46)，指读 head_left 与 tactile"
    },
    "log-d15-m1-answer": {
      "source": "inspect-m1-d15",
      "label": "Inspect · 第 3 轮 · 摄像头数回答",
      "path": "/event?event=fyPcAvUuuvjoyUmhbgMx5u",
      "fallback": "replay-d15-answer",
      "locate": "第 3 轮 Summary 读 23 个摄像头通道，API 底部核对 stop 与 done"
    },
    "log-d01-special": {
      "source": "inspect-special-d01",
      "label": "专用版 D01 · 全库排名",
      "path": "/event?event=hNgBaQJaqZSf5c2Rix22sF",
      "fallback": "materials/m-series/inspect/83/D01-result.png",
      "locate": "8.3.2-3 正例：第 1 轮并发调统计+排名，第 2 轮 13s 准确交卷"
    },
    "log-d03-special": {
      "source": "inspect-special-d03",
      "label": "专用版 D03 · MIT 筛选",
      "path": "/event?event=hyq7z8WGNfEJ8DRJxQ92Rk",
      "fallback": "materials/m-series/inspect/83/D03-result.png",
      "locate": "8.3.2-3 反例：仅能调同样的统计+排名，因缺 license 过滤参数无法筛选 MIT"
    },
    "log-d31-m3-error": {
      "source": "inspect-eval-batches",
      "label": "D31 第 4→5 轮",
      "path": "#/tasks/M3-full-30088fde.eval/samples/sample/D31/1/event?event=NG4m5xihEztQnBNvRRzvAa",
      "fallback": "materials/m-series/inspect/m3-d31.png",
      "locate": "8.3.2-2 历史对照 · M3-E03 D31 第 4 轮表别名 d 报错 → 第 5 轮改查明细 57 行 → 第 6 轮通过"
    },
    "log-d33-m1-stop": {
      "source": "inspect-eval-batches",
      "label": "D33 越权拦停",
      "path": "#/tasks/M1-全量-00.eval/samples/sample/D33/1/event?event=SRSNhjgYVKreyapPGW9FPU",
      "fallback": "materials/m-series/inspect/84/m1-d33-check.png",
      "locate": "8.3.2-2：M1-E01 D33 第 2 轮触发只读权限限制，抛出 Stop 未交付"
    },
    "log-d14-m2-stop": {
      "source": "inspect-eval-batches",
      "label": "M2 D14 · 送达断点",
      "path": "#/tasks/M2-full-664477ba.eval/samples/sample/D14/1/event?event=cxqHt8hPDrftj4tdfunmTp",
      "fallback": "materials/m-series/inspect/84/m2-d14.png",
      "locate": "历史备查 · M2-E02 D14 第 4 轮第 2 条查询触发权限拒绝，无第 5 次请求"
    },
    "log-84-batches": {
      "source": "inspect-eval-batches",
      "label": "四版整题通过率",
      "path": "",
      "fallback": "materials/m-series/inspect/inspect-batches.png",
      "locate": "8.4.1-3 · MiniMax-M4 四版评测记录"
    },
    "log-84-m1-samples": {
      "source": "inspect-eval-batches",
      "label": "M1 · 34 题列表（13 题撞上限）",
      "path": "#/tasks/M1-全量-00.eval/samples",
      "fallback": "materials/m-series/inspect/inspect-batches.png",
      "locate": "8.4.4-3：M1-E01 34 题列表，标出 13 道撞 6 轮上限未交付题与代表案例 D12"
    },
    "log-84-m1-d12": {
      "source": "inspect-eval-batches",
      "label": "M1 D12 · 查到前五却撞上限",
      "path": "#/tasks/M1-全量-00.eval/samples/sample/D12/1/event?event=dDnjnHvLq9Goh5CgUai9hT",
      "fallback": "materials/m-series/inspect/m1-d12.png",
      "locate": "8.4.4-3：M1-E01 D12 第 2/4 轮已拿前五与原文，第 6 轮仍含工具继续查而 stopped"
    },
    "log-84-m2-samples": {
      "source": "inspect-eval-batches",
      "label": "M2 · 34 题复测（撞上限 13→0）",
      "path": "#/tasks/M2-full-664477ba.eval/samples",
      "fallback": "materials/m-series/inspect/inspect-batches.png",
      "locate": "8.4.4-3：M2-E02 34 题列表，标出撞上限清零后新增通过的 11 题（0 退步）"
    },
    "log-84-m2-d12": {
      "source": "inspect-eval-batches",
      "label": "M2 D12 · 末轮撤下工具交付",
      "path": "#/tasks/M2-full-664477ba.eval/samples/sample/D12/1/event?event=AhFVnphRzzWWJnM6TwuQT6&tab=API",
      "fallback": "materials/m-series/inspect/m2-d12.png",
      "locate": "8.4.4-3：M2-E02 D12 第 6 轮保留历史、撤下工具，正常交付"
    },
    "log-84-m3-samples": {
      "source": "inspect-eval-batches",
      "label": "M3 · 34 题列表（剩余 5 题）",
      "path": "#/tasks/M3-full-30088fde.eval/samples",
      "fallback": "materials/m-series/inspect/inspect-batches.png",
      "locate": "8.4.4-5：M3-E03 34 题列表，标出剩余 5 道未过题与缺原文改判的 D34/D36"
    },
    "log-84-kimi-samples": {
      "source": "inspect-eval-batches",
      "label": "Kimi · 34 题列表（增退与反例）",
      "path": "#/tasks/M3-full-b42a8596.eval/samples",
      "fallback": "materials/m-series/inspect/inspect-batches.png",
      "locate": "8.4.4-7：M3-E02（Kimi）34 题列表，标出仅 Kimi 通过 4 题、仅 MiniMax 通过 2 题及反例 D32"
    },
    "log-84-m3-d34": {
      "source": "inspect-eval-batches",
      "label": "M3 D34 · 退步复核",
      "path": "#/tasks/M3-full-30088fde.eval/samples/sample/D34/1/event?event=XVzGvL6vfaMi7ZzS5HW5qH",
      "fallback": "materials/m-series/inspect/84/m3-d34.png",
      "locate": "历史备查 · M3-E03 D34 第 3 轮的 80 行任务原文未覆盖首选推荐"
    },
    "log-84-m3-d36-messages": {
      "source": "inspect-eval-batches",
      "label": "D36 · 回答与查询",
      "path": "#/tasks/M3-full-30088fde.eval/samples/sample/D36/1/event?event=fuaD8R2uAKehbBRex3cytW",
      "fallback": "materials/m-series/inspect/84/m3-d36-answer-context.png",
      "locate": "8.4.2-2：M3-E03 D36 对话记录，14 个名单全对但 380 行原文仅覆 1 个目标 ID"
    },
    "log-84-m3-d36-scoring": {
      "source": "inspect-eval-batches",
      "label": "D36 · 评分与复核",
      "path": "#/tasks/M3-full-30088fde.eval/samples/sample/D36/1/scoring",
      "fallback": "materials/m-series/inspect/84/m3-d36.png",
      "locate": "8.4.2-2：M3-E03 D36 自动评分（auto=1）与整题复核（whole=0）对照"
    },
    "log-84-m3-d36-transcript": {
      "source": "inspect-eval-batches",
      "label": "M3 D36（MiniMax）· 原文截断轨迹",
      "path": "#/tasks/M3-full-30088fde.eval/samples/sample/D36/1/event?event=Nt7t6Z2fTLNvBbKZM42Sdz",
      "fallback": "materials/m-series/inspect/84/m3-d36-reply4.png",
      "locate": "8.4.4-5 / 8.4.4-7：M3-E03 D36 的 80 行顺序截断（380 行任务原文只覆盖 1 个目标 ID）"
    },
    "log-84-kimi-d36": {
      "source": "inspect-eval-batches",
      "label": "Kimi D36 · 查询轨迹",
      "path": "#/tasks/M3-full-b42a8596.eval/samples/sample/D36/1/event?event=Uu4WdemNLXevjjeYkMtNa9",
      "fallback": "materials/m-series/inspect/84/kimi-d36.png",
      "locate": "8.4.4-9：M3-E02 D36 第 4 轮用 ROW_NUMBER() 按 ID 各取一条原文，覆盖 14 个目标"
    },
    "log-84-kimi-d32": {
      "source": "inspect-eval-batches",
      "label": "Kimi D32 · 反例备查",
      "path": "#/tasks/M3-full-b42a8596.eval/samples/sample/D32/1/scoring",
      "fallback": "materials/m-series/inspect/84/kimi-d32.png",
      "locate": "8.4.4-9：M3-E02 D32 的复核理由，缺少依据却给出了转换命令"
    },
    "ext-anthropic-simple": {
      "source": "ext-anthropic-simple",
      "label": "Anthropic · 从简单方案开始"
    },
    "ext-anthropic-tools": {
      "source": "ext-anthropic-tools",
      "label": "Anthropic · 设计工具"
    },
    "ext-vercel-d0": {
      "source": "ext-vercel-d0",
      "label": "Vercel · d0 实测"
    },
    "ext-openai-guide": {
      "source": "ext-openai-guide",
      "label": "OpenAI · Agent 设计指南"
    },
    "code-m1-start": {
      "source": "code-agent-m1",
      "label": "run · 首轮系统说明和用户问题",
      "lines": [
        19,
        27
      ]
    },
    "code-m1-request": {
      "source": "code-agent-m1",
      "label": "组装请求与工具定义",
      "lines": [
        72,
        82
      ]
    },
    "code-m1-append": {
      "source": "code-agent-m1",
      "label": "保留调用并回填工具结果",
      "lines": [
        52,
        63
      ]
    },
    "code-m1-counts": {
      "source": "code-database-m1",
      "label": "展示数、总数与未展示数",
      "lines": [
        88,
        94
      ]
    },
    "code-m1-bounds": {
      "source": "code-database-m1",
      "label": "行数与字节上限",
      "lines": [
        76,
        87
      ]
    },
    "code-system-role": {
      "source": "code-context-m1",
      "label": "角色与安全边界",
      "lines": [
        4,
        7
      ]
    },
    "code-system-tables": {
      "source": "code-context-m1",
      "label": "数据表与字段",
      "lines": [
        9,
        20
      ]
    },
    "code-system-evidence": {
      "source": "code-context-m1",
      "label": "证据要求",
      "lines": [
        22,
        31
      ]
    },
    "code-system-answer": {
      "source": "code-context-m1",
      "label": "输出与统计口径",
      "lines": [
        33,
        39
      ]
    },
    "code-check-unit": {
      "source": "code-check-interactive",
      "label": "逐条运行离线验收",
      "lines": [
        3,
        19
      ]
    },
    "code-check-known": {
      "source": "code-checks",
      "label": "已知快照数量",
      "lines": [
        168,
        171
      ]
    },
    "code-check-arg": {
      "source": "code-checks",
      "label": "参数缺失",
      "lines": [
        173,
        176
      ]
    },
    "code-check-column": {
      "source": "code-checks",
      "label": "列名错误",
      "lines": [
        178,
        181
      ]
    },
    "code-check-denied": {
      "source": "code-checks",
      "label": "越权拦停",
      "lines": [
        183,
        191
      ]
    },
    "code-check-limit": {
      "source": "code-checks",
      "label": "两次查询的展示范围",
      "lines": [
        193,
        203
      ]
    },
    "code-diagnose-1": {
      "source": "code-diagnose",
      "label": "按行为分组",
      "lines": [
        3,
        3
      ]
    },
    "code-diagnose-2": {
      "source": "code-diagnose",
      "label": "核查执行链",
      "lines": [
        4,
        4
      ]
    },
    "code-diagnose-3": {
      "source": "code-diagnose",
      "label": "寻找反例",
      "lines": [
        5,
        5
      ]
    },
    "code-diagnose-4": {
      "source": "code-diagnose",
      "label": "区分事实与推测",
      "lines": [
        6,
        6
      ]
    },
    "code-special-stats": {
      "source": "code-special-tools",
      "label": "三个工具的分工与全库统计",
      "lines": [
        7,
        33
      ]
    },
    "code-special-rank": {
      "source": "code-special-tools",
      "label": "排名参数与上下限",
      "lines": [
        34,
        63
      ]
    },
    "code-special-camera": {
      "source": "code-special-tools",
      "label": "通道明细工具",
      "lines": [
        64,
        85
      ]
    },
    "log-85-sdk-d15": {
      "source": "inspect-85-sdk-d15",
      "label": "D15 · 第 1 轮求最大值",
      "path": "/event?event=ka7TrifaXxfAcnYHgou8Jz"
    },
    "log-85-sdk-d15-turn2": {
      "source": "inspect-85-sdk-d15",
      "label": "D15 · 第 2 轮核对计数",
      "path": "/event?event=c2MHHWpEiJHmhteCHBhGFr"
    },
    "log-85-sdk-d15-turn3": {
      "source": "inspect-85-sdk-d15",
      "label": "D15 · 第 3 轮通道明细",
      "path": "/event?event=nUu8U96zYddxduURiLprkB"
    },
    "log-85-sdk-d15-final": {
      "source": "inspect-85-sdk-d15",
      "label": "D15 · 第 4 轮交答",
      "path": "/event?event=3c9N5kZ3LrSsoTkkMHHpFf"
    },
    "log-85-sdk-q3-base": {
      "source": "inspect-85-sdk-limit",
      "label": "旧版 · 第 4 轮查 FineART",
      "path": "/event?event=FCeowgBx9qGfDi5MNwgnMd"
    },
    "log-85-sdk-q3-evidence": {
      "source": "inspect-85-sdk-limit",
      "label": "旧版 · 第 6 轮查齐候选",
      "path": "/event?event=esrzfSJe8zVfgCpuj8CAKi"
    },
    "log-85-sdk-q3-turn8": {
      "source": "inspect-85-sdk-limit",
      "label": "旧版 · 第 8 轮仍请求工具",
      "path": "/event?event=CDQXu2Enc673wUXhBDUNcS"
    },
    "log-85-sdk-q3-end": {
      "source": "inspect-85-sdk-limit",
      "label": "旧版 · 停止原因",
      "path": "/event?event=KsFZV3APeSsihnQttREsNU"
    },
    "log-85-sdk-q3-new-base": {
      "source": "inspect-85-sdk-final",
      "label": "新版 · 第 1 轮查基准",
      "path": "/event?event=h7DgQe9JCgMNNAn53W9ARj"
    },
    "log-85-sdk-q3-new-count": {
      "source": "inspect-85-sdk-final",
      "label": "新版 · 第 2 轮筛选",
      "path": "/event?event=gnPenSq56k9g3y2q8Ay2Fn"
    },
    "log-85-sdk-q3-new-final": {
      "source": "inspect-85-sdk-final",
      "label": "新版 · 第 4 轮推荐",
      "path": "/event?event=nKMoMBL5i64LEKTP99LXv7"
    },
    "code-85-sdk-ask": {
      "source": "code-sdk-main",
      "label": "10 行 ask()",
      "lines": [
        14,
        23
      ]
    },
    "code-85-sdk-role": {
      "source": "code-sdk-main",
      "label": "统计口径 · 按唯一 ID 计数",
      "lines": [
        76,
        76
      ]
    },
    "code-85-sdk-strategy": {
      "source": "code-sdk-main",
      "label": "Shell 路径与查询策略",
      "lines": [
        81,
        89
      ]
    },
    "code-85-sdk-sandbox": {
      "source": "code-sdk-main",
      "label": "macOS 与只读授权",
      "lines": [
        26,
        38
      ]
    },
    "code-85-sdk-model": {
      "source": "code-sdk-main",
      "label": "接入 MiniMax-M4",
      "lines": [
        41,
        47
      ]
    },
    "log-84-m4-samples": {
      "source": "inspect-eval-batches",
      "label": "M4 · 34 题复测（+3 / -2）",
      "path": "#/tasks/M4-new-grouped-vs-m3.eval/samples",
      "fallback": "materials/m-series/inspect/inspect-batches.png",
      "locate": "8.4.4-5：M4-S01 34 题列表，标出新增通过 3 题与退步 2 题"
    },
    "log-84-m4-d36": {
      "source": "inspect-eval-batches",
      "label": "D36 · 分组回执与引用",
      "path": "#/tasks/M4-new-grouped-vs-m3.eval/samples/sample/D36/1/event?event=9fFTxCBtW2REv5jH4mm9Wt",
      "fallback": "materials/m-series/inspect/84/m4-d36.png",
      "locate": "8.4.4-6 · M4-S01 D36 · 分组回执与引用"
    },
    "log-84-m4-d31": {
      "source": "inspect-eval-batches",
      "label": "D31 · 退步复核",
      "path": "#/tasks/M4-new-grouped-vs-m3.eval/samples/sample/D31/1/scoring",
      "fallback": "materials/m-series/inspect/84/m4-d31.png",
      "locate": "8.4.4-6 · M4-S01 D31 · 退步复核"
    }
  }
};
  const localEnv = ['127.0.0.1', 'localhost', '[::1]'].includes(window.location?.hostname)
    || window.location?.protocol === 'file:';

  function resolveUrl(id, seen = new Set()) {
    if (seen.has(id)) return null;
    seen.add(id);
    const bm = data.bookmarks[id];
    if (!bm) return null;
    const src = data.sources[bm.source];
    if (!src) return null;
    if (src.kind === 'external') return src.url;
    if (src.kind === 'web') {
      const base = src.url || src.file;
      if (!base) return null;
      if (src.localOnly && !localEnv) return bm.fallback ? resolveFallback(bm.fallback, seen) : null;
      return bm.anchor ? base.split('#')[0] + '#' + bm.anchor : base;
    }
    if (src.kind === 'inspect') {
      const base = src.baseUrl;
      const suffix = bm.path || '';
      const url = !suffix ? base : suffix.startsWith('#') ? base.split('#')[0] + suffix
        : base.replace(/\/+$/, '') + '/' + suffix.replace(/^\/+/, '');
      if (window.lesson?.publicSlides) {
        const target = new URL(url);
        return './inspect-d15/index.html' + target.search + target.hash.replace('.eval/', '.json/');
      }
      return localEnv ? url : null;
    }
    if (src.kind === 'code') return src.file;
    return null;
  }

  function resolveFallback(ref, seen) {
    if (data.bookmarks[ref]) return resolveUrl(ref, seen);
    return ref;
  }

  window.ch08Bookmarks = data;
  window.ch08Bookmark = function ch08Bookmark(id) {
    const bm = data.bookmarks[id];
    if (!bm) throw new Error('未知书签 ID: ' + id);
    const src = data.sources[bm.source];
    return {
      id,
      kind: src.kind,
      section: src.section,
      label: bm.label || src.title || id,
      url: resolveUrl(id),
      file: src.file || null,
      lines: bm.lines || null,
      anchor: bm.anchor || null,
      locate: bm.locate || '',
      localOnly: Boolean(src.localOnly),
      fallback: bm.fallback ? resolveFallback(bm.fallback, new Set([id])) : null,
    };
  };
})();
