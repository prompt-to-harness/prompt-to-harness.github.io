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
    "title": "8.1-html-3 · D01 历史实跑（M3） · Kimi high",
    "task": "8.1 · 同题重跑",
    "need": "在 Inspect 原始记录中核对 SQL、查询结果和最终回答。",
    "url": "http://127.0.0.1:7575/#/tasks/M3-full-73b68c68.eval/samples/sample/D01/1/event?event=Cxpk4ibDPzefhCzQix6BVW",
    "localOnly": true
  },
  "8.1-html-4": {
    "title": "8.1-html-4 · D01 历史实跑（M3） · Kimi low",
    "task": "8.1 · 同题重跑",
    "need": "在 Inspect 原始记录中核对 SQL、查询结果和最终回答。",
    "url": "http://127.0.0.1:7575/#/tasks/M3-full-b42a8596.eval/samples/sample/D01/1/event?event=CZyo8dhTDAeb5bkJC72igP",
    "localOnly": true
  },
  "8.1-html-5": {
    "title": "8.1-html-5 · D04 历史统计（M3） · MiniMax",
    "task": "8.1 · 换题观察",
    "need": "在 Inspect 原始记录中核对 SQL、查询结果和最终回答。",
    "url": "http://127.0.0.1:7575/#/tasks/M3-full-30088fde.eval/samples/sample/D04/1/event?event=QyWcneoXiNBmAtUwAHU3X6",
    "localOnly": true
  },
  "8.1-html-6": {
    "title": "8.1-html-6 · LeRobot 怎么安装？· 现场示例",
    "task": "8.1 · 换题观察",
    "need": "定位到 Agent 现场（M4）示例。点击后可提交问题，观察是否调用工具。",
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
    "title": "V0 只读工具交互验收",
    "task": "逐条验证只读工具的正常查询、错误提示和越权拦截",
    "need": "在终端逐条运行四个测试，核对查询结果、错误提示与 Stop。",
    "url": "materials/m-series/tool-check.txt#code-check-unit"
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
    "title": "Inspect · M3 的 D36 名单与原文复核",
    "task": "8.4.2-2 · M3 的 D36 轨迹抽查",
    "need": "在 Inspect View 打开 M3-E03 的 D36，对照 14 个名单全对（auto=1）、第 6 轮声称逐份核对与实际仅覆 1 个目标 ID 的任务原文（whole=0）。",
    "url": "http://127.0.0.1:7575/#/tasks/M3-full-30088fde.eval/samples/sample/D36/1/event?event=fuaD8R2uAKehbBRex3cytW",
    "localOnly": true
  },
  "8.4-html-2": {
    "title": "Inspect · MiniMax-M4 四版整题通过率",
    "task": "8.4.1-3 · 定位四个产品版本",
    "need": "依次定位 M1-E01、M2-E02、M3-E03、M4-S01，核对模型与 Score。",
    "url": "http://127.0.0.1:7575/",
    "localOnly": true
  },
  "8.4-html-3": {
    "title": "Inspect · M1 列表 → D12 根因 → M2 复测",
    "task": "8.4.4-3 · 实战 1 全流程核对",
    "need": "在 Inspect View 先看 M1-E01 34 题列表（标出 13 题撞上限），点开 D12 核对第 2/4 轮已拿前五与原文、第 6 轮仍含工具并 stopped，再看 M2-E02 列表（撞上限 13→0，+11/0退）与 D12 末轮撤工具交付。",
    "url": "http://127.0.0.1:7575/#/tasks/M1-全量-00.eval/samples",
    "localOnly": true
  },
  "8.4-html-4": {
    "title": "Inspect · M3 剩余问题 → M3 D36 截断 → M4 复测与 D36/D31",
    "task": "8.4.4-5 · 实战 2 改前根因与复测核实",
    "need": "在 Inspect View 依次看 M3-E03 列表（5 道未过题中 D14/D34/D36 卡在截断）、M3-E03 D36 第 4 轮（80 行全属同一份）、M4-S01 列表（+3/-2）、M4 D36 分组回执与引用、M4 D31 退步复核。",
    "url": "http://127.0.0.1:7575/#/tasks/M3-full-30088fde.eval/samples",
    "localOnly": true
  },
  "8.4-html-5": {
    "title": "Inspect · Kimi 列表与同工具两种模型策略对照",
    "task": "8.4.4-7 · 实战 3 换模型对照",
    "need": "在 Inspect View 先看 M3-E02（Kimi）34 题列表（+4 含 D36 唯一末轮、-2 含 D32 反例），再并排看 M3-E03 与 M3-E02 的 D36 查询轨迹，点开 D32 复核无依据转换命令。",
    "url": "http://127.0.0.1:7575/#/tasks/M3-full-b42a8596.eval/samples",
    "localOnly": true
  },
  "8.5-html-1": {
    "title": "Inspect · SDK V4 · D15 交答",
    "task": "8.5-1 · 证据与交答",
    "need": "先查最大值，再看两份并列数据集的通道计数、通道名和回答。",
    "url": "http://127.0.0.1:7575/#/tasks/SDK-V4-D15-final.eval/samples/sample/D15/1/event?event=ka7TrifaXxfAcnYHgou8Jz",
    "localOnly": true
  },
  "8.5-html-2": {
    "title": "Inspect · SDK V3 · FineART 第二次实测",
    "task": "8.5-4 · 旧版为什么超限？",
    "need": "第 4 轮核对 FineART 的类型和帧率，第 6 轮从 28 份同类型数据中找出 18 份更高帧率候选，第 8 轮看追加请求和停止原因。",
    "url": "http://127.0.0.1:7575/#/tasks/SDK-V3-Q3-limit.eval/samples/sample/Q3/1/event?event=FCeowgBx9qGfDi5MNwgnMd",
    "localOnly": true
  },
  "8.5-html-3": {
    "title": "Inspect · SDK V4 · FineART 第一次实测",
    "task": "8.5-4 · 新版什么时候查到了候选？",
    "need": "第 1 轮确认基准，第 2 轮统计候选，第 4 轮给出推荐。",
    "url": "http://127.0.0.1:7575/#/tasks/SDK-V4-Q3-final.eval/samples/sample/Q3/1/event?event=h7DgQe9JCgMNNAn53W9ARj",
    "localOnly": true
  }
};
if (!localLessonPreview) {
  for (const source of Object.values(window.lessonSources)) {
    if (source.localOnly) source.url = null;
  }
}
