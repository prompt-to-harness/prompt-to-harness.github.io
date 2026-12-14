// 原问见 queries.json。首页跳过未配置的附加页，其余空地址打开该步预演页。
window.lessonSources = {
  "comparison": {
    "title": "Workflow 检索助手",
    "task": "8.1 · 本机产品",
    "need": "启动本机 Workflow 服务后打开空白产品页。确认输入框为空、模型调用为 0，再粘贴杯子题并发送。Agent 和课前回放地址待补。",
    "url": ["127.0.0.1", "localhost", "[::1]"].includes(window.location?.hostname) || window.location?.protocol === "file:"
      ? "http://127.0.0.1:8863/" : null,
    "additionalPages": [
      {"title": "Agent · 现场提问", "url": null},
      {"title": "Agent · 杯子题回放", "url": null},
      {"title": "Agent · 帧率题回放", "url": null},
      {"title": "Agent · 同一发布者比较题回放", "url": null}
    ]
  },
  "liveWorkflow": {
    "title": "现场 · Workflow",
    "task": "T6 · 现场",
    "need": "用网页任务编号、原问和版本定位同一次运行。补齐完整路径、答复和停止原因，展开准备证据时的原文判断和程序安排。",
    "url": null
  },
  "liveAgent": {
    "title": "现场 · Agent",
    "task": "T6 · 现场",
    "need": "核对网页任务与运行编号。补齐实际路径、答复和停止原因，选一次行动，对照反馈、可选做法、模型请求和程序执行。仅有执行记录时保留选择权疑问。",
    "url": null
  },
  "inspectFps": {
    "title": "帧率题",
    "task": "T6 · 课前换题",
    "need": "保留同一版 Agent 的原问、版本、运行编号、模块、工具和参数、实际执行与停止原因。核对按 ID 排序后第三条记录的 ID 和帧率，缺少依据时标明缺口。",
    "url": null
  },
  "inspectCup": {
    "title": "杯子题",
    "task": "T6 · 课前换题",
    "need": "另取同一版 Agent 的课前记录，标明原问、版本、运行编号、模块、工具调用顺序和停止原因。定位动作原文或缺口，与现场记录分开。",
    "url": null
  },
  "inspectRepeat": {
    "title": "同题 · 第一次运行",
    "task": "独立重跑 · 课前",
    "need": "固定 Q3 比较题、版本、快照、模型配置、预算和初始上下文。另起会话，单独登记运行编号，和 T6 单次评测分开。从第一条请求追到停止位置。保留运行编号、模块、调用顺序和返回内容。",
    "url": null
  },
  "inspectRepeat2": {
    "title": "同题 · 第二次运行",
    "task": "独立重跑 · 课前",
    "need": "固定 Q3 比较题、版本、快照、模型配置、预算和初始上下文。另起会话，单独登记运行编号，和 T6 单次评测分开。与第一次对齐共同步骤。比较请求参数、程序实际执行和返回内容，定位首次差异或一致到停止的位置。",
    "url": null
  },
  "inspectRepeat3": {
    "title": "同题 · 第三次运行",
    "task": "独立重跑 · 课前",
    "need": "固定 Q3 比较题、版本、快照、模型配置、预算和初始上下文。另起会话，单独登记运行编号，和 T6 单次评测分开。与前两次对齐，核对首次差异或共同路径和停止位置。即使三次一致也保留记录。",
    "url": null
  },
  "noTool": {
    "title": "单次请求",
    "task": "T2 · E1",
    "need": "只发原问的完整输入和响应，标出是否包含任何本地事实。",
    "url": null
  },
  "toolDefinition": {
    "title": "工具定义",
    "task": "T2 · E2",
    "need": "可用工具的真实定义、参数约束、返回范围和增加工具后的请求。",
    "url": null
  },
  "toolCall": {
    "title": "调用请求",
    "task": "T2 · E2",
    "need": "模型实际响应、工具调用名、参数和调用标识。若未调用，保留现场，另需获准的完整往返记录。",
    "url": null
  },
  "execute": {
    "title": "工具执行",
    "task": "T2 · E3",
    "need": "同一请求对应的程序校验、只读查询、实际参数与执行状态。",
    "url": null
  },
  "returned": {
    "title": "工具返回",
    "task": "T2 · E3",
    "need": "返回原文与字段、顺序、截断情况及工具标识，保留空结果情形。",
    "url": null
  },
  "feedback": {
    "title": "回传与回答",
    "task": "T2 · E4",
    "need": "前后两次模型输入、调用标识配对、回传内容和最终回答，标出遗漏或裁剪的字段。",
    "url": null
  },
  "auto": {
    "title": "自动循环",
    "task": "T2 · E5",
    "need": "同题另起运行，准备最小循环代码、模型请求和工具执行序列，注明调用次数与退出条件。",
    "url": null
  },
  "initial": {
    "title": "比较任务",
    "task": "T2 · E6",
    "need": "Q3 待补跑。每次新开对话，保留完整原问、工具定义、首次请求和返回。核对第三条记录所属的发布者。",
    "url": null
  },
  "decision": {
    "title": "决策前输入",
    "task": "T2 · E6",
    "need": "对齐同条件独立运行中的可比决策点，保留完整历史、可用工具、余量和已回传证据。核对能否确认该发布者名下按完整 ID 升序排列的首条记录。",
    "url": null
  },
  "nextChoice": {
    "title": "行动与停止",
    "task": "T2 · E6",
    "need": "核对模型选择、程序执行、停止原因及两条记录的帧率差。相同路径照实保留。只有对齐了决策前的输入，才能比较当时的选择。",
    "url": null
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
