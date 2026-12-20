// 原问见 queries.json。网页地址只按分镜里的内容源编号登记，PPT、逐字稿与素材清单共用。
// previewLabel 标明当前只能预演。正式现场页交付后再移除，并核对分镜所需的记录。
const localLessonPreview = ["127.0.0.1", "localhost", "[::1]"].includes(window.location?.hostname)
  || window.location?.protocol === "file:";
// 登记表保持标准 JSON，本机课件服务按分镜编号读取同一份产品地址。
window.lessonSources = {
  "8.1-html-1": {
    "title": "8.1-html-1 · Workflow 检索助手",
    "task": "8.1 · 本机产品（①）",
    "need": "本机实跑页，默认端口 8863。与 Agent 共用双栏界面与三个示例：D01、D04 和「LeRobot 怎么安装？」。",
    "localOnly": true,
    "url": "http://127.0.0.1:8863/"
  },
  "8.1-html-2": {
    "title": "8.1-html-2 · Agent 检索助手",
    "task": "8.1 · 本机产品（②）",
    "need": "本机实跑页，默认端口 8865。与 Workflow 共用同一份数据集快照、双栏界面与三个示例：D01、D04 和「LeRobot 怎么安装？」。",
    "localOnly": true,
    "url": "http://127.0.0.1:8865/"
  },
  "8.1-html-3": {
    "title": "8.1-html-3 · Agent 同题重跑快照 #1（预设）",
    "task": "8.1 · 同题重跑（③）",
    "need": "现场可直接在 Agent 网页重跑 D01 或 D04；如需离线对照可另存重跑快照 HTML。",
    "url": null
  },
  "8.1-html-4": {
    "title": "8.1-html-4 · Agent 同题重跑快照 #2（预设）",
    "task": "8.1 · 同题重跑（预设）",
    "need": "预设重跑位置，按需补跑快照 HTML。",
    "url": null
  },
  "8.1-html-5": {
    "title": "8.1-html-5 · D04 统计计数对照快照（预设）",
    "task": "8.1 · 换题观察（④）",
    "need": "现场可直接点击两版网页的 D04 示例；如需离线回放可另存快照 HTML。",
    "url": null
  },
  "8.1-html-6": {
    "title": "8.1-html-6 · LeRobot 安装无关题对照快照（预设）",
    "task": "8.1 · 换题观察（⑤ 预设）",
    "need": "现场可直接点击两版网页的「LeRobot 怎么安装？」示例；如需离线回放可另存快照 HTML。",
    "url": null
  },
  "8.2-terminal-1": {
    "title": "Q2 最小 Agent 与 Inspect 核对",
    "task": "单步闭环 · minimal-agent/agent.py + Inspect View",
    "need": "在仓库根目录配置 MINIMAX_API_KEY 后运行最小 Agent 查 FineART 帧率，再打开 Inspect View 核对两次 ModelEvent 与一次 ToolEvent。",
    "commands": [
      "uv run python courseware/ch08/materials/minimal-agent/agent.py \"FineART 这个数据集的帧率是多少？\"",
      "uv run inspect view --log-dir lab-runs/ch08-minimal-agent/logs"
    ]
  },
  "8.2-terminal-2": {
    "title": "Q3 多步自主运行对照",
    "task": "独立跑两次 · minimal-agent/agent.py + Inspect View",
    "need": "在仓库根目录独立运行两次 Q3，随后在 Inspect View 中切换两份 .eval 日志，对照 FineART 基准、候选字段、决策路径、停止原因与最小版本局限。",
    "commands": [
      "uv run python courseware/ch08/materials/minimal-agent/agent.py \"我现在用的是 FineART，想换一份帧率更高的数据集试试。机器人类型要跟 FineART 一样，有推荐的吗？\"",
      "uv run inspect view --log-dir lab-runs/ch08-minimal-agent/logs"
    ]
  },
  "8.3-terminal-1": {
    "title": "最小工具的能力边界",
    "task": "D15 · 最小工具的能力边界",
    "need": "VS Code 打开 materials/minimal-agent/agent.py 的 search_datasets。导读供复看。",
    "url": "materials/m-series/walkthrough/index.html#minimal"
  },
  "8.3-terminal-2": {
    "title": "跟着一次查询读 M1",
    "task": "M1 · 跟着一次查询读代码",
    "need": "VS Code 打开 M1，先测只读工具，再接模型循环。导读供定位，离线核对与模拟测试命令可在弹窗复制。",
    "url": "materials/m-series/walkthrough/index.html#tool-2"
  },
  "8.3-terminal-3": {
    "title": "只读权限与返回范围",
    "task": "D15 · 只读权限与返回范围",
    "need": "在 VS Code 集成终端核对返回范围和只读权限。点「离线核对命令」可复制同一组只读检查。",
    "url": "materials/m-series/walkthrough/index.html#guard"
  },
  "8.3-html-2": {
    "title": "M1 检索助手 · Kimi high 现场演示",
    "task": "D15 · 在网页提交一次原问",
    "need": "录前在本机配置 KIMI_API_KEY，从仓库根目录运行，保持终端开启。核对页头 kimi-k3.1-pro · high，录屏避开配置窗口。点击「查询」会调用 Kimi，可能产生费用。",
    "url": "http://127.0.0.1:8866/",
    "localOnly": true,
    "commands": [
      "(\n  unset MINIMAX_API_KEY\n  export LLM_API_KEY=\"${KIMI_API_KEY:?请先在本机配置 KIMI_API_KEY}\"\n  export LLM_BASE_URL=https://api.moonshot.cn/v1\n  export LLM_MODEL=kimi-k3.1-pro\n  export LLM_REASONING_EFFORT=high\n  uv run --locked python courseware/ch08/product/run.py M1 --web\n)"
    ]
  },
  "8.3-html-3": {
    "title": "MiniMax-M4 high · D15 第三次实测选段",
    "task": "D15 · MiniMax 第三次实测回放",
    "need": "同一份 Inspect 日志的公开选段。沿方向键依次核对三次请求、四条查询和用户收到的回答。",
    "url": "materials/m-series/replay/index.html#start"
  },
  "8.3-html-6": {
    "title": "Inspect View · MiniMax-M4 high 第三次实测",
    "task": "D15 · 逐轮核对 MiniMax 记录",
    "need": "录前在另一终端将 M1_LOG_DIR 指向仅含 MiniMax 第三次实测原档的目录，勿选 Kimi 现场日志。打开 D15，按 f 聚焦，j / k 切换轮次。无原档时打开下方公开选段。",
    "url": "http://127.0.0.1:7689/",
    "localOnly": true,
    "commands": [
      "uv run --locked inspect view --log-dir \"${M1_LOG_DIR:?请先指定 D15 原档目录}\" --port 7689"
    ]
  },
  "8.3-html-7": {
    "title": "Kimi high · 现场跑 D15",
    "task": "D15 · 先现场运行，再逐轮回放",
    "need": "在 M1 产品页提交一次原问。看过网页的实际结果，再进入 MiniMax 第三次实测。",
    "url": "./materials.html?story=8.3-13"
  },
  "8.3-terminal-4": {
    "title": "M1 离线核对脚本与用法",
    "task": "先验收只读工具，再核对两次 80 行",
    "need": "在仓库根目录打开终端，运行启动命令，看到 >>> 后逐行输入，可自行修改 SQL。前四项核对工具反馈，末两行比较查询范围。只读本地快照，无需模型密钥。",
    "url": "materials/m-series/walkthrough/index.html?cmd=checks#guard-4"
  },
  "initialReport": {
    "title": "首评总览",
    "task": "T4 · P5",
    "need": "首评 B0、V0、题集和评分版本，纳入失败与中断的总表，附决策机会、程序干预的分母和逐题入口。",
    "url": null
  },
  "selectedCase": {
    "title": "单题记录",
    "task": "T4 · P5",
    "need": "从总表关联原问、评分、样本编号、runId 与 seq，区分 P4 试用和 P5 正式记录。",
    "url": null
  },
  "gradedAnswer": {
    "title": "回答与判分",
    "task": "T4 · P5",
    "need": "同题最终展示、原始回答、评分输入、判分规则和判分解释，确认部分回答口径。",
    "url": null
  },
  "candidateEvidence": {
    "title": "候选原文",
    "task": "T4 · P6",
    "need": "按同版只读快照核对候选范围、原文编号、动作语义和答案，记录人工复核依据。",
    "url": null
  },
  "beforeDecision": {
    "title": "决策前输入",
    "task": "T4 · P6",
    "need": "同一次决策前的完整请求、当前可用工具、约束和预算。首屏隐藏后续输出和判分。",
    "url": null
  },
  "stopEvents": {
    "title": "请求与退出",
    "task": "T4 · P6",
    "need": "同一 runId 的申请、实际执行、程序是否改写、预算、退出原因和最终状态。",
    "url": null
  },
  "stateMessage": {
    "title": "状态与消息",
    "task": "T4 · P6",
    "need": "原始状态、判读输出、消息组装位置、完整发送请求与历史消息，检查是否有同义线索。",
    "url": null
  },
  "feedbackTest": {
    "title": "反馈对照",
    "task": "T4 · 独立实验",
    "need": "在同一状态分支，固定模型配置、工具定义与实现、完整历史、预算和快照。分组保留逐轮输入与行动，检查信息泄漏和重复运行差异。",
    "url": null
  },
  "feedbackDiff": {
    "title": "反馈改动",
    "task": "T5 · P7",
    "need": "仅有实际修改时取材。保留父版本、候选版本、消息组装位置和单项差异，没有改动则跳过本页。",
    "url": null
  },
  "messageChecks": {
    "title": "请求样本",
    "task": "T5 · P7",
    "need": "实际修改对应的稳定状态样本、改前与改后请求、测试断言和结果，包括刚好判完的边界。",
    "url": null
  },
  "retestBatch": {
    "title": "复测对照",
    "task": "T5 · P7",
    "need": "同条件全量复测、原题与退步题的两版轨迹、准确率、运行时长、调用量、费用及去留依据。实际无改动则跳过。",
    "url": null
  }
};
if (!localLessonPreview) {
  for (const source of Object.values(window.lessonSources)) {
    if (source.localOnly) source.url = null;
  }
}
