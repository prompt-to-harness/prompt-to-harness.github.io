#!/usr/bin/env python3
"""4.2 贴上需求原文，就能直接动手吗？：页面源，生成 lesson.js；连贯内容以分镜为准。

分镜见 ../STORYBOARD.md；页面登记、章节地图与输出见 courseware/ch04/tools/lessonkit.py。
口播在 script.json；生成前先修改这些源文件。需求原文只在 materials/requirement-note/note.md 维护，本页面源读取它。
请求原文与 STORYBOARD“演示请求草案”一致，改动时两处同步。
"""
import re
import sys
from html import escape
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "tools"))
from lessonkit import (  # noqa: E402
    NARROW,
    Lesson,
    cover_handoff,
    pop,
    quiz_cards,
    ref,
    repro,
    review_board,
    sketch_recap,
)

NOTE_FILE = Path(__file__).resolve().parents[3] / "materials/requirement-note/note.md"
NOTE = NOTE_FILE.read_text(encoding="utf-8").strip()
SNAPSHOT = "docs/specs/sources/requirement-note.md"
UPSTREAM = "https://github.com/AykutSarac/jsoncrack.com"
SHA = "e99288b4eff060dcd53428f2a3a5c2f28eecffa6"
FEISHU_NOTE_URL = "https://my.feishu.cn/wiki/TMvww5IMRiiP63kd3QFc6lvhnfh"
# 请求原文与 STORYBOARD“演示请求草案”一致
PROMPT_READ = (
    "用飞书 MCP 读取这篇需求笔记：<需求笔记链接>。如果是知识库链接，先解析节点拿到文档 ID，再读取正文。"
    "把读到的正文原样保存到 docs/specs/sources/requirement-note.md，不要总结，也不要改写。"
    "完成后告诉我：调用了哪些工具、各自返回了什么、文件写在哪里，以及文档标题和读取时间。读取失败就返回具体错误，不要猜测内容。"
)
PROMPT_INVESTIGATE = (
    "需求原文已保存在 docs/specs/sources/requirement-note.md。带着这份需求调查源码，只读不改。"
    "沿“输入 → 解析 → 图数据 → 渲染”找出网页版的最小链路，并回答：用户输入的 JSON 从哪里进入；在哪里被解析成图数据；图怎样渲染；"
    "现有的节点数量上限在哪里设定、是多少；哪些代码同时被网页版和其他客户端使用；仓库现有哪些检查命令可以用来验证改动。"
    "每条结论给出文件路径和行号，不确定的直接说明。不要安装依赖、不要启动服务，也不要修改文件。"
)
PROMPT_BRIEF = (
    "根据 docs/specs/sources/requirement-note.md 和刚才的调查结果，起草 docs/specs/BRIEF.md，"
    "固定七个小节：来源、使用者与场景、目标、非目标、已核实约束、成功信号、Open 问题。"
    "来源写需求笔记的链接、文档标题、读取方式和读取时间；目标只写这次的网页版 JSON Diff；"
    "已核实约束写调查查实的仓库事实和原文里的约束，每条附出处；"
    "原文里没有定下来、会改变实现的地方全部列进 Open 问题，附原文出处，不要替需求方做决定；"
    "你的建议可以写在对应的 Open 问题下面，标明是建议。只新建这一个文件，不修改其他文件，写完运行 git status 给我看。"
)
PROMPT_REVISE = (
    "我审过 docs/specs/BRIEF.md，请按下面的意见修改，只改这个文件："
    "目标只写这次要做的功能，属于约束的要求移到对应小节；"
    "没有原文依据的非目标，标为“待需求方确认”。改完运行 git status 给我看。"
)
BRIEF_SECTIONS = [
    ("来源", "需求原文的链接、文档标题、读取方式和读取时间；直接用课件原文时写明来源"),
    ("使用者与场景", "谁在什么场景下用，现在的做法哪里不方便"),
    ("目标", "这次要做到的功能，只写这一次"),
    ("非目标", "这次明确不做的，每条有原文依据或标为待确认"),
    ("已核实约束", "调查查实的仓库事实与需求约束，每条附出处"),
    ("成功信号", "怎样算做好；暂时不能对账的，留到验收再落实"),
    ("Open 问题", "没定下来、会改变实现的问题，附原文出处；建议标明是建议"),
]
SHORT_PROMPT = "<style>body[data-mode='slides'] #{id} .prompt{{height:auto;min-height:230px;max-height:336px;display:flex;flex-direction:column;overflow:hidden}}body[data-mode='slides'] #{id} .prompt pre{{overflow:auto;flex:1;min-height:0}}</style>"

lesson = Lesson(__file__, "4.2", "贴上需求原文，就能直接动手吗？", summary="用 MCP 把飞书里的需求原文存进仓库，带着需求查代码，把愿望、事实和待定问题分开，写出第一份文档 Brief。")
scene = lesson.scene


def note_parts():
    """把 note.md 拆成标题、提出信息和各二级小节（小节名 → 条目或段落列表）。"""
    title = re.search(r"^# (.+)$", NOTE, re.M).group(1)
    meta = re.findall(r"^\*\*(.+?)\*\*：(.+)$", NOTE, re.M)
    sections = {}
    for block in re.split(r"^## ", NOTE, flags=re.M)[1:]:
        name, _, body = block.partition("\n")
        items = [re.sub(r"^(\d+\.|-)\s*", "", line).strip() for line in body.strip().splitlines() if line.strip()]
        sections[name.strip()] = items
    return title, meta, sections


def inline(text):
    """note.md 里的反引号转成 <code>。"""
    return re.sub(r"`([^`]+)`", r"<code>\1</code>", escape(text, quote=False))


TITLE, META, SECTIONS = note_parts()

# ---------- 开篇 ----------
scene(
    id="p13", segment="开篇", layout="lesson-cover",
    label="贴上需求原文，就能直接动手吗？", title="贴上需求原文，就能直接动手吗？",
    lead="这一节从飞书取回需求原文，带着它查清源码，写出第一份文档 Brief。",
    html=cover_handoff(
        now=2, lit=("Brief",), done=(),
        prev_tag="4.1 接过来", prev_title="同一版代码与五份文档分工",
        prev_desc="对上版本的代码 · 项目简报 · 跑通的示例 · 五层分工",
        next_tag="4.2 要产出",
        deliverables=[
            "原样存进仓库的需求原稿 <code>requirement-note.md</code>",
            "带着源码出处的 <code>BRIEF.md</code>",
            "分清愿望、事实和待定问题的清单",
        ],
    ),
    steps=["本章位置", "这一节补哪一层", "Brief 回答什么"],
)

# ---------- 需求原文 ----------
html_p14 = (
    '<div class="p-box ch4-note-head" data-role="ctx" data-reveal="0">'
    '<div class="ch4-note-head-main"><span class="p-tag" data-role="ctx">背景</span>'
    '<p>平时要对比接口和配置改动前后的 JSON，现在用 JSON Crack 只能来回切着看，很容易漏</p></div>'
    f'<span class="ch4-note-meta">{" · ".join(escape(v) for _, v in META)}</span>'
    '</div>'
    '<div class="ch4-note-split">'
    '<div class="p-box" data-role="us" data-reveal="1">'
    '<div><span class="p-tag" data-role="us">希望做到（8 条）</span></div>'
    '<div class="ch4-note-pills">'
    '<div class="ch4-note-group"><strong>1. 要对比哪些效果</strong>'
    '<p>同时放两份 JSON 高亮不同 · 数组也要支持 · 最好只看变化 · 删掉的字段也要看见 · <code>1</code> 变 <code>"1"</code> 也要看出来</p></div>'
    '<div class="ch4-note-group"><strong>2. 限制和范围</strong>'
    '<p>有内部配置不要上传 · 文件可能几千行 · 先做网页版（以后再看 VS Code 插件）</p></div>'
    '</div></div>'
    '<div class="p-box" data-role="gate" data-reveal="2">'
    '<div><span class="p-tag" data-role="gate">没想清楚 & 末尾一句</span></div>'
    '<div class="ch4-note-pills">'
    '<div class="ch4-note-group"><strong>两件还没定下来</strong>'
    '<p>字段换顺序算不算改？列表中间插一条怎么对上？</p></div>'
    '<div class="ch4-note-group"><strong>怎么算做好</strong><p>能一眼看出改了哪里，联调少翻几次</p></div>'
    '</div>'
    '<div class="ch4-note-urge">“开发同学看完可以直接动手做，有问题再说。”</div>'
    '</div></div>'
    '<div class="ch4-review-foot" data-reveal="3">'
    '<div class="p-bar">它在飞书里，不在仓库里：<b>怎么让 Agent 自己去读？</b></div>'
    + pop("需求笔记完整原文（note.md）", "查看完整原文",
          '<div class="p-code"><pre style="white-space:pre-wrap;overflow-wrap:anywhere;padding:12px 16px;font-size:17px;line-height:1.5">'
          + escape(NOTE) + '</pre></div>')
    + '</div>'
)
scene(
    id="p14", segment="需求原文",
    label="需求方写了什么", title="需求方在飞书里写了什么？",
    lead="这页把需求方写在飞书里的笔记摊开看：里面既有想要的对比效果和限制，也夹着两条他自己都没定下来的问题。",
    html=html_p14,
    steps=["背景", "希望做到", "还没想清楚的", "它在哪里"],
    repro={
        "label": "实验说明：原文链接与本地原稿",
        "steps": [
            {
                "text": "飞书文档原文：可点击打开飞书需求笔记查看，或复制下方链接供飞书 MCP 读取。",
                "code": FEISHU_NOTE_URL,
                "links": [{"text": "打开飞书需求笔记", "url": FEISHU_NOTE_URL}],
            },
            {"text": "未接入飞书 MCP 时，在基线副本的根目录建好存放规格文档的目录。", "code": "mkdir -p docs/specs/sources"},
            {"text": f"把下面的原文原样保存为 {SNAPSHOT}，不要改写。", "code": NOTE},
            {"text": "稍后写 Brief 时，在“来源”一节写明：原文直接取自课程提供的原稿，并记下保存时间。", "code": ""},
        ],
        "note": "讲师现场用飞书 MCP 读取同一份原文；直接把原稿存到本地的同学，后面的调查和 Brief 步骤完全一样。",
    },
)

# ---------- MCP ----------
scene(
    id="p15", segment="需求原文",
    label="MCP 是什么", title="MCP：怎么让 Agent 自己去读飞书？",
    lead="这页介绍怎么用 MCP 让 Agent 自己读飞书：本机跑飞书官方服务，但只给它开两个只读工具，先拿节点 ID，再读正文。",
    html=(
        '<div class="p-flow" style="--n:3;column-gap:56px" data-reveal="0">'
        '<div class="p-node" data-role="agent"><h3>Codex</h3><p>MCP 客户端</p></div>'
        '<div class="p-node" data-role="tool"><h3>lark-mcp</h3><p>飞书官方服务，本机运行</p></div>'
        '<div class="p-node" data-role="ink"><h3>飞书</h3><p>需求笔记所在文档</p></div>'
        '</div>'
        '<div class="p-set is-solid" data-role="tool" data-reveal="1" style="margin-top:8px;padding:8px 16px">'
        '<h3 style="font-size:19px;margin:0 0 5px">只给它列出这两个读取工具：</h3>'
        '<div class="p-items" style="display:flex;flex-direction:column;gap:5px">'
        '<div class="p-item" style="font-size:18px;padding:5px 10px"><code>wiki_v2_space_getNode</code>　先解析知识库节点，拿到文档 ID</div>'
        '<div class="p-item" style="font-size:18px;padding:5px 10px"><code>docx_v1_document_rawContent</code>　再按文档 ID 读出正文</div>'
        '</div></div>'
        '<p data-reveal="2" style="margin:6px 0 0;font-size:18.5px">Agent 自己选要调哪个工具，拿到内容后直接送进对话——跟第 2 章看到的工具返回是一回事</p>'
        '<div class="p-bar" data-reveal="3" style="margin-top:8px">登的是讲师自己的飞书账号，怕改坏或删掉里面的文档，所以<b>只让读，不让改和删</b></div>'
    ),
    steps=["三方", "工具列表", "调用与返回", "只让读，不让改"],
)

# ---------- 读取原文 ----------
scene(
    id="p16", segment="读取原文", layout="prompt-scene", prompt=PROMPT_READ,
    label="让 Agent 读原文", title="让 Agent 读原文，一字不改存进仓库",
    lead="这页说明让 Agent 读取飞书的请求怎么写：先确认只开了两个只读工具，再让它把原文一字不改存进仓库，读不到就报错别乱猜。",
    html=(
        SHORT_PROMPT.format(id="p16") +
        '<style>#p16 .p-notes{gap:5px}#p16 .p-notes li{padding:5px 12px;font-size:17.5px;line-height:1.32}</style>'
        '<div class="demo-notes"><ol class="p-notes">'
        '<li data-reveal="0"><span><b>给清文档链接</b><small>解析节点拿到文档 ID</small></span></li>'
        f'<li data-reveal="1"><span><b>一字不改存下来</b><small>原样存到 {SNAPSHOT}</small></span></li>'
        '<li data-reveal="2"><span><b>把过程报清楚</b><small>调了什么工具、返回了什么、标题和读取时间</small></span></li>'
        '<li class="is-risk" data-reveal="3"><span><b>失败就直接报错</b><small>读不到就说错在哪，不准自己猜内容</small></span></li></ol>'
        '<div class="ch4-pop-dock" data-reveal="3" style="margin-top:4px;padding:5px 12px;flex-direction:row;align-items:center;justify-content:space-between;flex-wrap:wrap">'
        '<span class="ch4-pop-dock-hint">确认服务只列 2 个只读工具</span>'
        + pop("Codex 里的 MCP 服务", "示例画面：/mcp",
              '<a href="assets/codex-mcp-list-20261108.png"><img src="assets/codex-mcp-list-20261108.png" '
              'alt="Codex 输入 /mcp 后列出四个已连接的 MCP 服务，其中 feishu 有 2 个工具" style="display:block;max-width:100%;max-height:360px;width:auto;margin:auto"></a>'
              '<p style="font-size:17px;color:var(--p-muted);margin:8px 0 0">2026-11-08 讲师在基线副本里输入 /mcp 的结果；feishu 是飞书服务，其余三项是 Codex 自带的</p>')
        + '</div></div>'
    ),
    steps=["读哪篇", "原样保存", "说清过程", "失败就报错"],
)

scene(
    id="p17", segment="读取原文",
    label="读到的和原文一样吗", title="读下来的内容，和飞书原文一样吗？",
    lead="这页讲怎么验存到本地的需求原稿：看清两次工具调用的结果，抽一段跟飞书原文比一比，再把五项读取来源记下来。",
    html=(
        '<div class="ch4-2col" style="--cols:minmax(0,1.08fr) minmax(0,1fr);align-items:start">'
        '<ol class="p-watch">'
        '<li data-reveal="0">解析知识库节点<small><code>wiki_v2_space_getNode</code> → 拿到文档 ID</small></li>'
        '<li data-reveal="0">读取文档正文<small><code>docx_v1_document_rawContent</code> → 拿到正文</small></li>'
        f'<li data-reveal="1">抽一段对照原文<small>打开 {SNAPSHOT}，和飞书原文核对</small></li></ol>'
        '<div class="p-set is-solid" data-role="ctx" data-reveal="2" style="padding:12px 18px">'
        '<h3 style="font-size:20px;margin:0 0 8px">记下这五项来源，稍后写进 Brief</h3>'
        '<div class="p-items" style="display:flex;flex-direction:column;gap:6px">'
        + "".join(f'<div class="p-item" style="font-size:18px">{x}</div>' for x in ["文档链接", "文档标题", "读取身份：讲师本人", "读取时间", "读取工具：lark-mcp"])
        + '</div></div></div>'
        '<div class="p-bar is-light" data-reveal="3" style="margin-top:16px">工具返回进了对话，<b>先核对过再拿来用</b></div>'
    ),
    steps=["两次工具调用", "对照原文", "记下来源", "先核对再使用"],
)

# ---------- 原文够不够 ----------
TRIAGE_CARDS = [
    ("us", "“高亮不同 · 支持数组 · 只看变化”", "只是愿望", "只说了想要的效果，没定清具体怎么算"),
    ("ink", "“数据里可能有内部配置，最好不要上传”", "硬约束", "不能碰的红线，必须守住"),
    ("gate", "“字段顺序变了算不算改，组里意见不一致”", "自己也没想清", "需求方都没定，不能靠 AI 自己猜"),
    ("ctx", "“文件可能比较大，几千行的那种”", "得回代码里查", "仓库现有限制是多少，看了源码才知道"),
]
scene(
    id="p18", segment="够不够",
    label="原文够不够决定行为", title="需求原文写得这么细，能直接开工吗？",
    lead="这页把飞书原文拆成四种话：哪些只是愿望、哪些是硬约束、哪些需求方自己也没想清、哪些得查代码才知道，所以还不能直接开工。",
    html=(
        '<div class="ch4-triage-grid">'
        + "".join(
            f'<div class="p-box ch4-triage-card" data-role="{role}" data-reveal="0">'
            f'<div class="ch4-triage-top"><p class="ch4-triage-quote">{quote}</p>'
            f'<span class="p-chip" data-role="{role}" data-reveal="1">{tag}</span></div>'
            f'<p class="ch4-triage-why" data-reveal="1">{why}</p></div>'
            for role, quote, tag, why in TRIAGE_CARDS
        )
        + '</div>'
        '<div class="p-bar" data-reveal="2" style="margin-top:6px">原文还有三个大坑没说清：<b>什么算不同 · 数组怎么对上 · 只看变化时留哪些</b></div>'
    ),
    steps=["逐句读", "这句话是什么", "还没说清的"],
)

# ---------- 调查源码 ----------
scene(
    id="p19", segment="调查源码", layout="prompt-scene", prompt=PROMPT_INVESTIGATE,
    label="带着需求查什么", title="带着需求去查代码，重点看什么？",
    lead="这页列出带着需求查代码的请求要点：让 Agent 顺着输入到渲染的流程，查清节点上限、共用代码和检查命令，每条都要带行号、只读不改。",
    html=(
        SHORT_PROMPT.format(id="p19") +
        '<div class="demo-notes"><ol class="p-notes">'
        '<li data-reveal="0"><span><b>顺着一条主链路查</b><small>输入 → 解析 → 图数据 → 渲染，找网页版入口</small></span></li>'
        '<li data-reveal="1"><span><b>查清三个关键问题</b><small>节点上限在哪、哪些代码共用、有哪些检查命令</small></span></li>'
        '<li data-reveal="2"><span><b>每条都要路径和行号</b><small>拿不准的直接说，方便后面抽查</small></span></li>'
        '<li class="is-risk" data-reveal="3"><span><b>全程只读不改</b><small>不装依赖、不启动服务、不改任何文件</small></span></li></ol></div>'
    ),
    steps=["沿一条链路", "回答几个问题", "附出处", "只读不改"],
)

scene(
    id="p20", segment="调查源码",
    label="调查结论对得上源码吗", title="Agent 查出来的结论，对得上源码吗？",
    lead="这页拿「节点上限」做源码抽查：顺着 Agent 给的路径和行号翻开配置和组件代码，亲眼确认现有限制到底是多少。",
    html=(
        NARROW +
        '<style>#p20 .p-src .p-ln{height:auto;min-height:30px}#p20 .p-src .p-ln code{white-space:pre-wrap;overflow-wrap:anywhere}</style>'
        '<div class="p-walk"><div>'
        '<div class="p-src" data-reveal="1" style="--lh:26px">'
        '<div class="p-fn">apps/www/.env · src/constants/graph.ts（这一版仓库）</div>'
        '<div class="p-ln"><i>1</i><code>NEXT_PUBLIC_NODE_LIMIT=800</code></div>'
        '<div class="p-ln"><i>6</i><code>export const SUPPORTED_LIMIT = +(process.env.NEXT_PUBLIC_NODE_LIMIT as string);</code></div></div>'
        '<div class="p-src" data-reveal="2" style="--lh:26px;margin-top:10px">'
        '<div class="p-fn">packages/jsoncrack-react/src/JSONCrackComponent.tsx（这一版仓库）</div>'
        '<div class="p-ln"><i>182</i><code>const graph = parseGraph(jsonText);</code></div>'
        '<div class="p-ln"><i>192</i><code>if (graph.nodes.length &gt; maxRenderableNodes) {</code></div></div>'
        '</div>'
        '<ol class="p-notes"><li data-reveal="0"><span><b>挑一条关键结论</b><small>先从回复里抓「节点上限」这一条</small></span></li>'
        '<li data-reveal="1"><span><b>查上限在哪定的</b><small>环境变量当中读取，默认值 800</small></span></li>'
        '<li data-reveal="2"><span><b>查在哪拦下来的</b><small>建完图按节点数判断，不是按行数</small></span></li>'
        '<li class="is-risk" data-reveal="3"><span><b>这一步只收事实</b><small>回复里顺嘴提的代码改法，留到 4.5 再说</small></span></li></ol></div>'
    ),
    steps=["挑一条结论", "上限在哪设定", "在哪拦下", "只收事实"],
    refs=[
        ref("apps/www/.env", f"{UPSTREAM}/blob/{SHA}/apps/www/.env#L1", "固定版本原文"),
        ref("graph.ts 第 6 行", f"{UPSTREAM}/blob/{SHA}/apps/www/src/constants/graph.ts#L6", "固定版本原文"),
        ref("JSONCrackComponent.tsx 第 182–192 行", f"{UPSTREAM}/blob/{SHA}/packages/jsoncrack-react/src/JSONCrackComponent.tsx#L182-L192", "固定版本原文"),
    ],
)

# ---------- 三类信息 ----------
scene(
    id="p21", segment="分开三类",
    label="事实与要人决定的", title="查完代码，把信息分成三堆",
    lead="这页把写 Brief 前的材料分成三堆：需求方的愿望、查实的源码事实、以及留给人拍板的待定问题，Agent 提的建议也不能当成定论。",
    html=(
        '<div class="ch4-3col">'
        '<div class="p-box" data-role="us" data-reveal="0" style="display:flex;flex-direction:column;gap:6px">'
        '<span class="p-tag" data-role="us" style="align-self:flex-start">1 · 愿望和目标</span>'
        '<h3 style="margin:4px 0 2px;font-size:21px">同时放两份 JSON，对比后高亮不同</h3>'
        '<p class="ch4-sort-foot">来自：需求原文</p></div>'
        '<div class="p-box" data-role="ctx" data-reveal="1" style="display:flex;flex-direction:column;gap:6px">'
        '<span class="p-tag" data-role="ctx" style="align-self:flex-start">2 · 查清的仓库事实</span>'
        '<h3 style="margin:4px 0 2px;font-size:21px">图数据从哪产生、节点上限在哪定</h3>'
        '<p class="ch4-sort-foot">来自：源码与配置（附行号）</p></div>'
        '<div class="p-box" data-role="gate" data-reveal="2" style="display:flex;flex-direction:column;gap:6px">'
        '<span class="p-tag" data-role="gate" style="align-self:flex-start">3 · 还没定的问题</span>'
        '<h3 style="margin:4px 0 2px;font-size:21px">键换序算不算变、数组怎么对齐、删掉的字段怎么画</h3>'
        '<p class="ch4-sort-foot">归谁定：由人拍板（留给 4.3）</p></div>'
        '</div>'
        '<div class="p-bar" data-reveal="3" style="margin-top:12px">Agent 建议“数组按索引比”：<b>把建议和理由记下，但它依然是待定问题，不算拍板</b></div>'
    ),
    steps=["愿望与目标", "已查实的事实", "未决问题", "Agent 的建议"],
)

# ---------- 形成 Brief ----------
scene(
    id="p22", segment="形成 Brief", layout="prompt-scene", prompt=PROMPT_BRIEF,
    label="让 Agent 起草 Brief", title="让 Agent 起草第一份文档：Brief",
    lead="这页说明起草 Brief 的请求怎么下：只用本地原稿和查清的代码事实，按固定七个小节写 docs/specs/BRIEF.md，没定的全留进 Open 问题。",
    html=(
        SHORT_PROMPT.format(id="p22") +
        '<div class="demo-notes"><ol class="p-notes">'
        '<li data-reveal="0"><span><b>只按两份材料写</b><small>存到本地的需求原稿 + 刚才查清的源码事实</small></span></li>'
        '<li data-reveal="1"><span><b>固定七个小节</b><small>来源、场景、目标、非目标、约束、成功信号、Open 问题</small></span></li>'
        '<li data-reveal="2"><span><b>不准替人拍板</b><small>没定的事全都写进 Open 问题并附出处，建议要标明是建议</small></span></li>'
        '<li class="is-risk" data-reveal="3"><span><b>只新建这一个文件</b><small>不碰代码，写完跑 git status 给我们看</small></span></li></ol></div>'
    ),
    steps=["依据什么", "七个小节", "不替人决定", "只新建一个文件"],
)

scene(
    id="p23", segment="形成 Brief",
    label="Brief 审什么", title="Brief 写好了，怎么审？",
    lead="这页给出审 Brief 的三步清单：核对来源和目标、查非目标和约束有没有依据、确认 Open 问题没被偷偷拍板，最后看 git status 没碰代码。",
    html=review_board(
        doc_tag="docs/specs/BRIEF.md（7 个固定小节）",
        docs=[
            ("来源 · 目标 · 成功信号", "五项来源齐不齐；目标只写这一次要做的功能"),
            ("非目标 · 约束 · Open", "非目标有依据或标待确认；Open 附出处，建议标明"),
        ],
        doc_note="审出问题交给 Agent 按意见改，或自己动手改完再核对",
        checks=[
            (0, "核对来源和目标", "五项来源齐不齐；约束和没把握的话不混进目标"),
            (1, "核对非目标和约束", "每条给出处，没原文依据的标待确认，不替人决定"),
            (2, "核对 Open 问题", "附原文出处；Agent 的建议标清楚，不能直接当规矩"),
        ],
        footer_bar="改完看 <code>git status</code>：新增只在 <b>docs/specs/</b>，这一节先不提交",
    ),
    steps=["来源与目标", "非目标与约束", "Open 问题", "改完看 git status"],
    repro=repro(
        [(f"{name}：{desc}", None) for name, desc in BRIEF_SECTIONS]
        + [("审出问题后，可以把意见交给 Agent 修改，例如下面这条；也可以自己改。", PROMPT_REVISE)],
        note="小节名称固定，内容用你自己的调查结果写；课程不提供完整的参考答案。",
        label="实验说明：Brief 的七个小节"),
)

# ---------- 自检与交接 ----------
scene(
    id="p24", segment="自检与交接",
    label="两句话能当规则或授权吗", title="这两句话，能直接当规矩或开工授权吗？",
    lead="这页拿两句容易踩坑的话来分辨：Agent 的建议不能直接当规矩，需求方一句「可以直接动手」也不能跳过没定清的问题。",
    html=quiz_cards(
        "Agent 建议“数组按索引比较”，能直接写进 Brief 当成定下来的规矩吗？",
        "<b>不能</b>：把建议和理由记下来就行，用不用由人定，留在 Open 问题交给 4.3",
        "原文最后写着“开发同学看完可以直接动手做”，算不算可以跳过待定问题直接开工？",
        '<b>不算</b>：这只是需求方口头说一句，会改变实现的关键问题还没定，就不能动手<br><a href="#p21">回看三堆信息</a>',
        stamps=("✗ 不能当规矩", "✗ 不算授权"),
        labels=("Agent 的建议", "需求方末尾那句"),
        verdicts=(False, False),
    ),
    steps=["两个问题", "Agent 的建议", "原文里的“直接动手”"],
)

scene(
    id="p25", segment="自检与交接",
    label="小结", title="这一节我们留下了什么",
    lead="这页收尾 4.2：盘点本地需求原稿、BRIEF.md 和 Open 问题清单三样成果，记住遇到信息先问清谁说的、凭什么、归谁定。",
    html=sketch_recap(
        "一个习惯", "KEY",
        ["先问谁说的", "再问凭什么", "最后看归谁定"],
        "这一节留下",
        ["原样存进仓库的需求原稿", "带来源和源码事实的 BRIEF.md", "一份待拍板的 Open 问题清单"],
        "下一节", "4.3 如何解决 Brief 遗留问题，并确定行为规范？", "把 Open 问题逐条拍板，定死什么算不同",
    ),
    steps=["一个判断", "留下的", "下一节"],
)

lesson.write()
