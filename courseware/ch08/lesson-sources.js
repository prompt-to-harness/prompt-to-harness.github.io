// 原问见 queries.json。8.1 内容源按 8.1-html-1～6 同名登记；未填入真实地址前，点击自动落到干净的纯文字说明页。
const localLessonPreview = ["127.0.0.1", "localhost", "[::1]"].includes(window.location?.hostname)
  || window.location?.protocol === "file:";
window.lessonSources = {
  "8.1-html-1": {
    "title": "8.1-html-1 · Workflow 空白产品页",
    "task": "8.1 · 本机产品（①）",
    "need": "启动本机 Workflow 服务后打开空白产品页，确认输入框为空、模型调用为 0，再粘贴 Q1 提交并查看侧栏。",
    "url": localLessonPreview ? "http://127.0.0.1:8863/" : null
  },
  "8.1-html-2": {
    "title": "8.1-html-2 · Agent 空白产品页",
    "task": "8.1 · 产品现场（②）",
    "need": "等 Agent 产品 P4 网页与侧栏验收确定后接入（离线模拟样例参考本机 127.0.0.1:8865）。提交 Q1 后核对答复与侧栏一步行动，保留页面不刷新。",
    "url": null
  },
  "8.1-html-3": {
    "title": "8.1-html-3 · Agent Q1 同题重跑快照 #1",
    "task": "8.1 · 同题重跑（③）",
    "need": "等产品确定后补跑快照 HTML（同名保存为 snapshots/8.1-html-3.html 或填地址），与 ② 对照首次差异或一致到停止。",
    "url": null
  },
  "8.1-html-4": {
    "title": "8.1-html-4 · Agent Q1 同题重跑快照 #2（预设）",
    "task": "8.1 · 同题重跑（预设）",
    "need": "预设重跑位置，等产品确定后按需补跑快照 HTML。",
    "url": null
  },
  "8.1-html-5": {
    "title": "8.1-html-5 · Agent Q2 帧率换题快照 #1",
    "task": "8.1 · 换题观察（④）",
    "need": "等产品确定后补跑 Q2 帧率题快照 HTML，对照不同任务下所需证据与运行链路的变化。",
    "url": null
  },
  "8.1-html-6": {
    "title": "8.1-html-6 · Agent Q3 比较换题快照 #2（预设）",
    "task": "8.1 · 换题观察（⑤ 预设）",
    "need": "预设换题位置，等产品确定后按需补跑 Q3 比较题快照 HTML。",
    "url": null
  },
  "comparison": {
    "title": "Workflow 检索助手",
    "task": "8.1 · 本机产品",
    "need": "启动本机 Workflow 服务后打开空白产品页。Agent 与回放快照见 8.1-html-2～6，未接入前点「网页演示分镜」打开干净的纯文字说明页。",
    "url": localLessonPreview ? "http://127.0.0.1:8863/" : null,
    "additionalPages": [
      {"title": "8.1-html-2 · Agent 现场提问", "url": null},
      {"title": "8.1-html-3 · Agent Q1 同题重跑 #1", "url": null},
      {"title": "8.1-html-4 · Agent Q1 同题重跑 #2", "url": null},
      {"title": "8.1-html-5 · Agent Q2 帧率换题", "url": null},
      {"title": "8.1-html-6 · Agent Q3 比较换题", "url": null}
    ]
  },
  "8.2-terminal-1": {
    "title": "Q2 工具调用实验",
    "task": "E2–E4 · 同一次运行",
    "need": "现场输入一次 Q2。依次停在模型提出请求、程序拿到记录、结果进入下一次输入的位置。三次都沿用同一终端与请求编号。"
  },
  "8.2-terminal-2": {
    "title": "最小 Agent 的循环代码",
    "task": "E5 · 只读代码",
    "need": "打开实验的自动循环，定位模型调用、两处退出条件和历史更新。此处只读代码，不重跑帧率题。"
  },
  "8.2-terminal-3": {
    "title": "Q3 第一次独立运行",
    "task": "E6 · 回放一",
    "need": "待讲师指定第一份 Q3 回放。先遮住下一步回复，核对输入中的证据和可用工具，另查程序剩余额度。"
  },
  "8.2-terminal-4": {
    "title": "Q3 第二次独立运行",
    "task": "E6 · 回放二",
    "need": "待讲师指定第二份 Q3 回放。核对两次的原问、版本和条件，对读请求、执行和停止原因。路径一致也如实呈现。"
  },
  "cupTask": {
    "title": "杯子任务",
    "task": "T3 · P2",
    "need": "核对产品需求、可用字段和原始任务文本，录制前用实际机器人值与脱敏原文替换教学样例。",
    "url": null
  },
  "toolSketch": {
    "title": "接口草图",
    "task": "T3 · P2",
    "need": "取工具划分的备选设计、最终选择、接口定义和主要风险。比较时核对两种方案的权限、底层能力、返回口径一致。",
    "url": null
  },
  "toolComparison": {
    "title": "工具划分对照",
    "task": "T3 · 独立对照（按需）",
    "need": "若比较合并和拆分两种方案，补齐等价操作、相同输入与预算下的请求、纠错及答案对照。",
    "url": null
  },
  "scopeFixture": {
    "title": "三条样本",
    "task": "T3 · P3",
    "need": "准备独立可核对的工具测试样本、范围条件、手工预期及依据。包含范围外同词命中的反例。",
    "url": null
  },
  "scopeTest": {
    "title": "补查测试",
    "task": "T3 · P3",
    "need": "准备生产工具的离线调用、实际响应、独立断言、复跑命令和执行记录，核实无额外业务调用。",
    "url": null
  },
  "scopeErrors": {
    "title": "反例测试",
    "task": "T7 · P3",
    "need": "补齐空结果、缺少参数、非法改条件和跨任务复用范围的检查，保留错误反馈及未执行依据。",
    "url": null
  },
  "quotaStop": {
    "title": "停止记录",
    "task": "T7 · P4",
    "need": "准备可控响应的边界测试，对齐剩余预算、停止前请求、程序实际动作及用户看到的限制说明。",
    "url": null
  },
  "contextInputs": {
    "title": "两份消息",
    "task": "T3 · P2 / P4",
    "need": "对齐同一事件下的原始返回、筛选逻辑与最终请求，注明被汇总、省略或截断的字段。",
    "url": null
  },
  "feedbackPair": {
    "title": "反馈对照",
    "task": "T3 · P4",
    "need": "准备固定状态下的消息构造调用和两条输出，检查完整请求，包括其他消息里是否已有同一线索。",
    "url": null
  },
  "messageCheck": {
    "title": "消息测试",
    "task": "T7 · P4",
    "need": "准备不接模型的消息组装检查，展示程序状态与最终发送内容的断言，包含权限、目标及未决项。",
    "url": null
  },
  "trialInspect": {
    "title": "试用 Inspect",
    "task": "T3 · P4",
    "need": "试用版本、原问、运行编号、事件编号、工具返回和下一轮模型的完整输入。",
    "url": null
  },
  "trialAction": {
    "title": "请求与执行",
    "task": "T7 · P4",
    "need": "接续上一步同一次试用，按标识保留模型提议、校验、执行或拒绝、实际反馈与程序干预原因。",
    "url": null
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
