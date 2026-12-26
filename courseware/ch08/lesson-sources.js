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
    "title": "8.1-html-3 · D01 同题实跑 · Kimi high",
    "task": "8.1 · 同题重跑",
    "need": "在 Inspect 原始记录中核对 SQL、查询结果和最终回答。",
    "url": "http://127.0.0.1:7575/#/tasks/M3-full-73b68c68.eval/samples/sample/D01/1/event?event=Cxpk4ibDPzefhCzQix6BVW",
    "localOnly": true
  },
  "8.1-html-4": {
    "title": "8.1-html-4 · D01 同题实跑 · Kimi low",
    "task": "8.1 · 同题重跑",
    "need": "在 Inspect 原始记录中核对 SQL、查询结果和最终回答。",
    "url": "http://127.0.0.1:7575/#/tasks/M3-full-b42a8596.eval/samples/sample/D01/1/event?event=CZyo8dhTDAeb5bkJC72igP",
    "localOnly": true
  },
  "8.1-html-5": {
    "title": "8.1-html-5 · D04 统计计数 · MiniMax",
    "task": "8.1 · 换题观察",
    "need": "在 Inspect 原始记录中核对 SQL、查询结果和最终回答。",
    "url": "http://127.0.0.1:7575/#/tasks/M3-full-30088fde.eval/samples/sample/D04/1/event?event=QyWcneoXiNBmAtUwAHU3X6",
    "localOnly": true
  },
  "8.1-html-6": {
    "title": "8.1-html-6 · LeRobot 怎么安装？· 现场示例",
    "task": "8.1 · 换题观察",
    "need": "定位到 Agent 现场示例。点击后可提交问题，观察是否调用工具。",
    "url": "http://127.0.0.1:8865/#install",
    "localOnly": true
  },
  "8.2-terminal-1": {
    "title": "Q2 最小 Agent 与 Inspect 核对",
    "task": "单步闭环 · minimal-agent/agent.py + Inspect View",
    "need": "在仓库根目录配置 MINIMAX_API_KEY 后运行最小 Agent 查 FineART 帧率，再打开 Inspect View 核对两次 ModelEvent 与一次 ToolEvent。",
    "commands": [
      "uv run python courseware/ch08/materials/minimal-agent/agent.py \"FineART 这个数据集的帧率是多少？\"",
      "open 'http://127.0.0.1:7575/?section=8.2'"
    ]
  },
  "8.2-terminal-2": {
    "title": "Q3 多步自主运行对照",
    "task": "独立跑两次 · minimal-agent/agent.py + Inspect View",
    "need": "在仓库根目录独立运行两次 Q3，随后在 Inspect View 中切换两份 .eval 日志，对照 FineART 基准、候选字段、决策路径、停止原因与最小版本局限。",
    "commands": [
      "uv run python courseware/ch08/materials/minimal-agent/agent.py \"我现在用的是 FineART，想换一份帧率更高的数据集试试。机器人类型要跟 FineART 一样，有推荐的吗？\"",
      "open 'http://127.0.0.1:7575/?section=8.2'"
    ]
  },
  "8.3-terminal-1": {
    "title": "最小工具 · search_datasets",
    "task": "D15 · 最小工具的能力边界",
    "need": "在原文件中定位最小工具 · search_datasets。",
    "url": "materials/minimal-agent/agent.py#code-82-minimal-search"
  },
  "8.3-terminal-2": {
    "title": "通用工具 · tools_m1.py",
    "task": "M1 · 跟着一次查询读代码",
    "need": "在原文件中定位通用工具 · tools_m1.py。",
    "url": "product/tools_m1.py#code-m1-contract"
  },
  "8.3-terminal-3": {
    "title": "返回窗口 · database.py",
    "task": "D15 · 只读权限与返回范围",
    "need": "在原文件中定位返回窗口 · database.py。",
    "url": "product/database.py#code-m1-bounds"
  },
  "8.3-terminal-4": {
    "title": "V0 离线验收脚本与用法",
    "task": "先验收只读工具，再核对两次 80 行",
    "need": "在原文件中定位V0 离线验收脚本与用法。",
    "url": "../../docs/agents/lesson-8-experiments.md#code-check-unit"
  },
  "8.3-terminal-5": {
    "task": "M1 · 首轮输入 · agent.py",
    "title": "首轮输入 · agent.py",
    "need": "在原文件中定位首轮输入 · agent.py。",
    "url": "product/agent.py#code-m1-start"
  },
  "8.3-terminal-6": {
    "task": "M1 · 系统说明 · context.py",
    "title": "系统说明 · context.py",
    "need": "在原文件中定位系统说明 · context.py。",
    "url": "product/context.py#code-system-tables"
  },
  "8.3-terminal-7": {
    "task": "M1 · 专用工具 · tools.py",
    "title": "专用工具 · tools.py",
    "need": "在原文件中定位专用工具 · tools.py。",
    "url": "materials/tool-granularity/tools.py#code-special-stats"
  },
  "8.4-html-1": {
    "title": "Inspect · M3-E03 样本 D36（结果对但依据不足）",
    "task": "8.4.2-2 · D36 轨迹抽查",
    "need": "在 Inspect View 打开 M3-E03 的 D36，对照 14 个名单全对（auto=1）、第 6 轮声称逐份核对与实际仅覆 1 个目标 ID 的任务原文（whole=0）。",
    "url": "http://127.0.0.1:7575/#/tasks/M3-full-30088fde.eval/samples/sample/D36/1/event?event=fuaD8R2uAKehbBRex3cytW",
    "localOnly": true
  },
  "8.4-html-2": {
    "title": "Inspect · 四批 34 题批次总览",
    "task": "8.4.2-5 · 四批总览入口",
    "need": "在 Inspect View 批次总览页定位 M1-E01、M2-E02、M3-E03、M3-E02（Kimi）四批 34 题记录。",
    "url": "http://127.0.0.1:7575/",
    "localOnly": true
  },
  "8.4-html-3": {
    "title": "Inspect · M1 与 M2 末轮撤工具对照（D12）",
    "task": "8.4.4-3 · D12 末轮控制核对",
    "need": "在 Inspect View 对照 M1-E01（第 6 轮仍含 tools 并 stopped）与 M2-E02（第 6 轮无 tools 正常交付），备查 16 轮 D28 退步。",
    "url": "http://127.0.0.1:7575/#/tasks/M1-全量-00.eval/samples/sample/D12/1/event?event=Jobs45FMaFJn98zCUkiQf8",
    "localOnly": true
  },
  "8.4-html-4": {
    "title": "Inspect · M2 D14 送达断点与 M3 D34 退步",
    "task": "8.4.4-6 · D14 与 D34 轨迹核对",
    "need": "在 Inspect View 打开 M2-E02 的 D14（第 4 轮取回 49 个 ID 后因权限拒绝无第 5 轮）与 M3-E03 的 D34（第 3 轮 80 行原文均不属首选推荐）。",
    "url": "http://127.0.0.1:7575/#/tasks/M2-full-664477ba.eval/samples/sample/D14/1/event?event=cxqHt8hPDrftj4tdfunmTp",
    "localOnly": true
  },
  "8.4-html-5": {
    "title": "Inspect · M3 两模型 D36 并排对照（备查 D32）",
    "task": "8.4.4-9 · 同版换模型对照",
    "need": "在 Inspect View 左右并排打开 M3-E03（MiniMax）与 M3-E02（Kimi）的 D36，对比原文覆盖度差异，备查 D32 反例。",
    "url": "http://127.0.0.1:7575/#/tasks/M3-full-30088fde.eval/samples/sample/D36/1/event?event=Nt7t6Z2fTLNvBbKZM42Sdz",
    "localOnly": true
  },
  "8.5-html-1": {
    "title": "Inspect · SDK 版 D15 首次 4 轮实测（32.8 秒完整答对）",
    "task": "8.5-1 · 开篇亮成品",
    "need": "在 Inspect View 打开 SDK-E-D15-MiniMax.eval，查看模型用通用 Shell + sqlite3 在 4 轮内探表结构、聚合排序、核对 23 路通道并完整答对 D15 的全过程。",
    "url": "http://127.0.0.1:7575/#/tasks/SDK-E-D15-MiniMax.eval/samples/sample/D15/1/event?event=c7iPzcUesMr6hspiPMV3t9&tab=Messages",
    "localOnly": true
  },
  "8.5-html-2": {
    "title": "Inspect · SDK 版 FineART Q3 8 轮撞上限（备查）",
    "task": "8.5-3 · 呼应 8.4 末轮收口",
    "need": "在 Inspect View 备查 SDK-E-Q3-MiniMax.eval，核对第 5 轮已拿到证据但第 8 轮撞 MaxTurnsExceeded 未交答的默认行为。",
    "url": "http://127.0.0.1:7575/#/tasks/SDK-E-Q3-MiniMax.eval/samples/sample/Q3/1/event?event=WfgHHEYSfKy8j3kAvyk3ZG",
    "localOnly": true
  }
};
if (!localLessonPreview) {
  for (const source of Object.values(window.lessonSources)) {
    if (source.localOnly) source.url = null;
  }
}
