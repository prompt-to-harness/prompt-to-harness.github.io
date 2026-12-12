#!/usr/bin/env python3
"""第 7 课第 1 节：三课关系、产品与数据。

用 uv run python 运行本脚本，使 zip(strict=True) 使用仓库指定的 Python。
每页的依据写在该页 teaching 中。
"""
import re
import sys
from html import escape
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from kit import Lesson, node, ref, svg, teach  # noqa: E402
from flow import back, canvas, cx, flow, on  # noqa: E402

lesson = Lesson(__file__, "7.1", "三课关系、产品与数据", summary="从前课Harness回顾进入检索助手，明确三课关系、真实数据与检索边界。")
scene = lesson.scene

BEA = "https://www.anthropic.com/engineering/building-effective-agents"

# p01：第 2 课第 1 节 p09 的请求带（宽度按实测字符数），加上 p14 的“提出调用 → 执行 → 下一次请求”，最后列出四个问题
# 实测：系统指令 16979、工具定义约 17767（9 个）、Skills 列表 12431、环境信息约 622、权限说明 341 字符，我们的话 34 字
strip = (
    '<g data-reveal="0">'
    '<g data-role="agent"><rect class="n" x="20" y="40" width="380" height="64" rx="12"/><text class="t" x="210" y="72" text-anchor="middle" dominant-baseline="central">系统指令 ≈1.7 万字符</text></g>'
    '<g data-role="tool"><rect class="n" x="408" y="40" width="396" height="64" rx="12"/><text class="t" x="606" y="72" text-anchor="middle" dominant-baseline="central">工具定义 9 个 ≈1.8 万</text></g>'
    '<g data-role="ctx"><rect class="n" x="812" y="40" width="270" height="64" rx="12"/><text class="t" x="947" y="72" text-anchor="middle" dominant-baseline="central">Skills 列表 ≈1.2 万</text></g>'
    '<g data-role="ink"><rect class="n" x="1090" y="40" width="18" height="64" rx="5"/></g>'
    '<g data-role="gate"><rect class="n" x="1114" y="40" width="14" height="64" rx="5"/></g>'
    '<g data-role="us"><rect class="n" x="1134" y="40" width="10" height="64" rx="4" style="fill:#243042"/></g>'
    '<text class="s" x="1110" y="128" text-anchor="end">环境 · 权限 · 我们写的</text>'
    '</g>'
    '<g data-reveal="1">'
    '<path class="ln" d="M20 26 V14 H1128 V26"/><text class="t" x="574" y="0" text-anchor="middle" style="fill:#243042">Harness 组装进来的</text>'
    '<text x="1110" y="156" text-anchor="end" style="font-weight:700">我们写的只有最右一小格：34 字</text>'
    '</g>'
    '<g data-reveal="2">'
    '<path class="ln" d="M606 106 C604 130 608 150 606 166" marker-end="url(#x-ar)"/>'
    + node("agent", 120, 172, 250, 74, "模型决定：读这个文件")
    + node("tool", 420, 172, 220, 74, "Harness 执行")
    + node("ctx", 690, 172, 300, 74, "结果放进下一次请求")
    + '<path class="ln" d="M370 209 C385 207 400 207 414 209" marker-end="url(#x-ar)"/><path class="ln" d="M640 209 C655 207 670 207 684 209" marker-end="url(#x-ar)"/>'
    '</g>'
    '<g data-reveal="3">'
    '<text class="t" x="584" y="276" text-anchor="middle" style="fill:#243042">Harness 在做的四件事</text>'
    + node("ctx", 0, 292, 280, 64, "组装 Context", "系统指令、Skills、环境")
    + node("tool", 292, 292, 280, 64, "提供并执行工具", "工具定义，由 Harness 执行")
    + node("gate", 584, 292, 280, 64, "执行前检查权限", "权限：受限调用先问人")
    + node("ink", 876, 292, 280, 64, "决定何时结束", "不再提出调用，这一轮就结束")
    + '</g>'
)

scene(
    id="p01", segment="认识 Harness",
    label="外面那一圈", title="Codex 能读文件、跑命令，靠的是模型外面那一圈：Harness",
    lead="模型本身只读进一段输入、写出一段输出。第 2 课拆开过 Codex 发给模型的一次请求：我们写的话只占最后一小格，其余都是外面那一层组装进来的；模型决定要读哪个文件，也是它去执行。Harness 在做的就是四件事。",
    html=svg(362, strip, "请求按大小排开：系统指令、工具定义、Skills 列表占了几乎全部，我们写的话只有最右一小格；模型决定调用什么，Harness 执行，结果放进下一次请求；Harness 在做的四件事：组装 Context、提供并执行工具、执行前检查权限、决定何时结束"),
    steps=["请求按大小排开", "Harness 组装进来的", "下一步由模型决定", "Harness 做的四件事"],
    refs=[ref("Building effective agents", BEA + "#building-blocks-workflows-and-agents", "背景阅读")],
    teaching=teach(
        ("底子", "第 2 课第 1 节 p09（请求按大小排开、六块配色）和 p14（提出调用 → Harness 执行 → 下一次请求）。数字沿用 p09 的实测：讲师环境 2026-10-02 一次运行。改动：两页合成一页，加“Harness 组装进来的”括号，最后一步列出四个问题，各写出在 Codex 里落在哪。"),
    ),
)

# p02：上排是第 7 课的 workflow（从 flow.py 画，和第 2 节第 2 页同一条流程），下排是第 8 课 agent 的循环，最下面一条光谱
Y = 66
wf, xs = flow([["ctx", "und", "sql", "run", "ans"]], Y)
x0 = xs[0]
AY = 228


def unit(x, y, role, label, w=120):
    return node(role, x, y, w, 60, label)


agent_row = (
    '<text x="0" y="200" style="font-weight:700;font-size:22px">第 8 课 · agent：模型决定下一步</text>'
    '<g data-role="us"><rect class="n" x="0" y="242" width="84" height="40" rx="20"/><text x="42" y="262" text-anchor="middle" dominant-baseline="central">问题</text></g>'
    '<path class="ln" d="M88 262 C200 260 300 260 404 262" marker-end="url(#x-ar)"/>'
    + unit(410, AY, "agent", "模型") + unit(660, AY, "tool", "工具")
    + '<path class="ln" d="M534 246 C580 222 620 222 654 246" marker-end="url(#x-ar)"/><path class="ln" d="M654 274 C620 300 580 300 534 274" marker-end="url(#x-ar)"/>'
    '<text x="594" y="244" text-anchor="middle" style="font-size:16px;fill:var(--p-muted)">调用</text><text x="594" y="318" text-anchor="middle" style="font-size:16px;fill:var(--p-muted)">真实结果</text>'
    '<path class="ln dash" d="M480 226 C540 172 980 172 1064 244" marker-end="url(#x-ar)"/>'
    '<text x="860" y="166" text-anchor="middle" style="font-size:16px;fill:var(--p-muted)">模型判断够了才停（外面限定最多几步）</text>'
    '<g data-role="ok"><rect class="n" x="1068" y="242" width="96" height="40" rx="20"/><text x="1116" y="262" text-anchor="middle" dominant-baseline="central">答案</text></g>'
)
two = (
    '<text x="0" y="20" style="font-weight:700;font-size:22px">第 7 课 · workflow：路线由代码写好</text>'
    + wf
    + back(x0, "run", "sql", Y - 34, Y, dash=True)
    + f'<text x="{(cx(x0, "run") + cx(x0, "sql")) / 2 + 150:.1f}" y="{Y - 22}" style="font-size:16px;fill:var(--p-muted)">校验不过，代码让它重写一次</text>'
    + "</g>"  # 收住外面的 on(0)
)
page2 = on(0) + two + on(1) + agent_row + "</g>"

scene(
    id="p02", segment="三课关系",
    label="两种做法", title="同一个检索助手做两遍：第 7 课用 workflow，第 8 课用 agent",
    lead="同一个检索助手做两遍：第 7 课先用固定流程的 workflow，第 8 课再把下一步决定权放给模型做成 agent。先从每一步都看得见的 workflow 入手更好理解，第 8 课再过渡到完整的 agent 与 Harness。",
    html=canvas(335, page2, "上排：第 7 课的 workflow，取真实写法、理解问题、写查询、校验查库、写回答，校验不过由代码让模型重写一次；下排：第 8 课的 agent，模型和工具来回调用，模型判断够了才停"),
    steps=["第 7 课：workflow", "第 8 课：agent"],
    refs=[
        ref("Evaluator-optimizer", BEA + "#workflow-evaluator-optimizer", "workflow 也可以有循环", kind="read"),
        ref("Agents", BEA + "#agents", "agent 的画法", kind="read"),
    ],
    teaching=teach(
        ("底子", "上排从 slides/flow.py 画，和第 2 节第 2 页“取数据之前，先让模型理解问题”的流程一致；下排照 Anthropic《Building effective agents》agent 图的画法（模型和环境来回、拿真实结果判断进展、停止条件）。"),
    ),
)

# Product/data pages share this lesson and its sole script source.
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "l7-2/tools"))
import data_map
# p03：一个人、一句话 → 还没打开的检索助手 → 几百个数据集里挑出的那几份
cards = []
picked = {(1, 3), (2, 7), (3, 1), (4, 6), (0, 8), (5, 4)}
for r in range(6):
    for c in range(9):
        role = "ok" if (r, c) in picked else "ink"
        cards.append(f'<g data-role="{role}"><rect class="n" x="{846 + c * 28}" y="{70 + r * 24}" width="22" height="17" rx="3" style="stroke-width:{2 if role == "ok" else 1.3}"/></g>')
product = (
    '<g data-reveal="0">'
    '<g data-role="us"><circle class="n" cx="70" cy="104" r="26" style="fill:#243042"/><rect class="n" x="34" y="138" width="72" height="70" rx="26" style="fill:#243042"/></g>'
    '<text class="s" x="70" y="240" text-anchor="middle">做机器人训练的人</text>'
    '<g data-role="ink"><path class="n" d="M140 52 H560 Q576 52 576 68 V196 Q576 212 560 212 H190 L160 240 L166 212 H140 Q124 212 124 196 V68 Q124 52 140 52 Z"/></g>'
    '<text x="148" y="94" style="font-size:22px">想把几份 SO-100 /</text>'
    '<text x="148" y="128" style="font-size:22px">SO-101 的数据合起来训练，</text>'
    '<text x="148" y="162" style="font-size:22px">哪些是 30 fps、</text>'
    '<text x="148" y="196" style="font-size:22px">带手腕摄像头的？</text>'
    '</g>'
    '<g data-reveal="1">'
    '<path class="ln" d="M586 132 H614" marker-end="url(#x-ar)"/>'
    '<g data-role="ink"><rect class="n" x="622" y="80" width="170" height="104" rx="14" style="stroke-dasharray:9 6"/></g>'
    '<text class="t" x="707" y="116" text-anchor="middle" style="fill:#243042">检索助手</text>'
    '<text class="t" x="707" y="158" text-anchor="middle" style="fill:#243042;font-size:36px">?</text>'
    '<path class="ln" d="M800 132 H834" marker-end="url(#x-ar)"/>'
    '</g>'
    '<g data-reveal="2">' + "".join(cards) +
    '<text class="s" x="968" y="232" text-anchor="middle">一大批数据集里，挑出符合的</text>'
    '<text x="968" y="264" text-anchor="middle" style="fill:#11652F;font-weight:700">每份都能点回原页面</text>'
    '</g>'
)

scene(
    id="p03", segment="要做的产品",
    label="要做的产品", title="第 7、8 课做一个帮人找训练数据的产品",
    lead="做机器人训练的人，手上有一个训练任务，要从 Hugging Face 上公开的一大批数据集里挑出能用的那几份。第 7、8 课要做的同一个产品，从他的一句话开始。",
    html=svg(280, product, "一个做机器人训练的人说出一句需求，交给还没打开的检索助手，从一大批数据集里挑出符合条件的几份，每份都能点回原页面"),
    steps=["一个人，一句话", "交给检索助手", "挑出的那几份"],
    refs=[ref("Hugging Face · LeRobot 数据集", "https://huggingface.co/datasets?other=LeRobot", "数据来源", kind="read")],
    teaching=teach(
        ("底子", "这页没有现成的第三方图。检索助手画成一个还没打开的框，第 2 节从头设计时把它打开。那句话是第 3 段演示成品时用的真实提问，第 2 节也用它。"),
    ),
)

# pdata：数据长什么样。白板上的树状层次图，画法和数字见 data_map.py
TW = "https://huggingface.co/datasets/RoboCOIN/Agilex_Cobot_Magic_fold_towel_brown/blob/63618b9facde6b8c56d3b05685031c616acd423b/"
TW_VIDEO = ("https://huggingface.co/datasets/RoboCOIN/Agilex_Cobot_Magic_fold_towel_brown/resolve/63618b9facde6b8c56d3b05685031c616acd423b/"
            "videos/chunk-000/observation.images.cam_head_rgb/episode_000000.mp4")

scene(
    id="pdata", segment="认识数据",
    label="看懂数据", title="看懂数据，才知道这个产品要找的是什么",
    lead="先看清一个数据集里装着什么：一条条数据，每条几百个时刻，每个时刻是画面、状态和动作。机器人型号、帧率、摄像头写在数据集的说明 info.json 里，每条数据还配了任务描述，写法各不相同。",
    html=data_map.html(),
    steps=data_map.STEPS,
    refs=[ref("叠毛巾 · 数据集页", "https://huggingface.co/datasets/RoboCOIN/Agilex_Cobot_Magic_fold_towel_brown", "截图出处"),
          ref("叠毛巾 · info.json", TW + "meta/info.json", "整包说明"),
          ref("叠毛巾 · episodes.jsonl", TW + "meta/episodes.jsonl", "每条数据的目录")],
    teaching=teach(
        ("收录范围", "从 2026-10-22 的 Hugging Face LeRobot 候选中重新锁定 350 个。来源许可明确，固定版本的说明和任务文件均可匿名获取。"),
        ("底子", "第二块用 Hugging Face 叠毛巾数据集页上的 Episodes Preview 截图做标注：左边是一条条数据（每条写了时长和帧数），中间是三路摄像头和播放条，下面是状态和动作的曲线，正好是要讲的几层。层级关系和 LeRobot 数据格式说明一致（数据集 → episode → frame，每帧有 observation 和 action）。每块按要表达的关系选图：数量差异用分布图，“由多少个时刻组成”用时间条，“里面有什么”用拆解图。例子用 RoboCOIN 叠毛巾：数据条数、摄像头、任务描述条数都取自当前课程快照。"),
        ("顺序", "照讲师 2026-10-29 口述的逐字稿：数据集 → 一条数据 → 一个时刻 → 说明（info.json）→ 任务描述。描述的各种写法放到第 2 节“数据是什么样”。"),
        ("数字来源", "全部来自 tools/data_map_facts.json，由 tools/make_data_map_facts.py 从快照 lerobot.db 和叠毛巾固定版本的 info.json、episodes.jsonl 算出。分布图和描述情况的比例条都不含录制条数为 0 的 2 个数据集，比例条的分母是 348。说明节选里的值取自叠毛巾固定版本的 info.json。"),
        ("截图", "白板使用 Hugging Face 公开数据集页的 Episodes Preview 局部截图，保留原页链接。三路画面来自 BAAI RoboCOIN 数据集，数据集许可为 Apache 2.0。"),
        ("全屏", "白板右上角的“全屏”按钮把白板铺满屏幕，底部的上一步、下一步照常可用，按 Esc 或再点一次退出。"),
    ),
)

# 同一个叠毛巾数据集在课程 SQLite 中的真实记录。
towel_id, towel_robot, towel_fps, towel_episodes, *_ = data_map.F["towel_row"][0]
short_towel_id = f"…{towel_id[-17:]}"


def snapshot_table(name, description, columns, rows, link_href=None, link_text=None):
    headers = "".join(f'<th scope="col"><code>{column}</code></th>' for column in columns)
    records = []
    for row in rows:
        cells = []
        for column, value in zip(columns, row, strict=True):
            title = f' title="{escape(towel_id)}"' if column in {"id", "dataset_id"} else ""
            cells.append(f'<td data-column="{column}"><code{title}>{escape(str(value))}</code></td>')
        records.append(f'<tr>{"".join(cells)}</tr>')
    link = (
        f'<a class="snapshot-open" href="{link_href}" target="_blank" rel="noopener">{link_text}</a>'
        if link_href and link_text
        else ""
    )
    return (
        f'<table><caption><span class="snapshot-cap"><span><code>{name}</code> · {description}</span>{link}</span></caption>'
        f'<thead><tr>{headers}</tr></thead><tbody>{"".join(records)}</tbody></table>'
    )


snapshot_style = """
<style>
body[data-mode='slides'] #pdatabase .scene-content{top:178px;height:460px}
.snapshot-tables{display:grid;gap:14px;width:100%;min-width:0}
.snapshot-tables table{width:100%;border-collapse:separate;border-spacing:0;table-layout:fixed;
  border:1px solid #c9c4b7;border-radius:8px;overflow:hidden;background:#fffdf7;text-align:left}
.snapshot-tables caption{text-align:left;padding:0 0 8px;font-weight:700;font-size:20px;color:var(--p-ink)}
.snapshot-cap{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.snapshot-open{display:inline-flex;align-items:center;padding:3px 11px;border-radius:999px;
  border:1px solid #195a46;background:#e6f2ec;color:#195a46;font-size:15px;font-weight:600;
  text-decoration:none;white-space:nowrap;line-height:1.45}
.snapshot-open:hover{background:#195a46;color:#fff}
.snapshot-tables th,.snapshot-tables td{padding:8px 14px;font-size:19px;line-height:1.45;
  border-bottom:1px solid #e0dbcf;overflow-wrap:anywhere}
.snapshot-tables th{background:#ede9df;font-weight:700}
.snapshot-tables tr:last-child td{border-bottom:0}
.snapshot-tables th:first-child,.snapshot-tables td:first-child{width:52%;background:#fff1bf}
.snapshot-tables > table th:nth-child(4){width:19%}
.snapshot-meta{margin:-4px 0 4px;font-size:16px;color:var(--p-muted);line-height:1.5}
.snapshot-tables .snapshot-children{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,1fr);
  gap:14px 24px;align-items:start}
.snapshot-tables .snapshot-key{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;
  gap:10px;flex-wrap:wrap;margin:2px 0 0;font-size:16px;color:var(--p-muted);line-height:1.5}
@media(max-width:740px){
  body[data-mode='scroll'] .snapshot-tables .snapshot-children{grid-template-columns:1fr}
  body[data-mode='scroll'] .snapshot-tables th,body[data-mode='scroll'] .snapshot-tables td{
    padding:6px 8px;font-size:15px}
  body[data-mode='scroll'] .snapshot-children :is(th,td):first-child{width:49%}
  body[data-mode='scroll'] .snapshot-tables > table > thead{position:absolute;width:1px;height:1px;
    overflow:hidden;clip-path:inset(50%)}
  body[data-mode='scroll'] .snapshot-tables > table :is(tbody,tr){display:block}
  body[data-mode='scroll'] .snapshot-tables > table td{display:grid;width:auto;
    grid-template-columns:8.5em minmax(0,1fr);gap:8px}
  body[data-mode='scroll'] .snapshot-tables > table td::before{content:attr(data-column);font-weight:700}
  body[data-mode='scroll'] .snapshot-tables > table td:not(:last-child){border-bottom:1px solid #e0dbcf}
}
</style>
"""
snapshot_html = (
    snapshot_style + '<div class="snapshot-tables">'
    + snapshot_table(
        "datasets", f"数据集主表（{data_map.N:,} 行 · 20 列）", ("id", "robot_type", "fps", "total_episodes"),
        [(towel_id, towel_robot, format(towel_fps, "g"), towel_episodes)],
        "materials/snapshot-tables.html#datasets", "打开主表 ↗",
    )
    + '<p class="snapshot-meta">另含：Hub 平台信息（下载 / 点赞 / 许可 / 标签 / 论文）· 录制与信号参数（总帧数 / 版本 / 动作状态维度）· 摄像头与任务计数</p>'
    + '<div class="snapshot-children" data-reveal="1">'
    + snapshot_table(
        "cameras", "摄像头（1,268 行）", ("dataset_id", "camera"),
        [(short_towel_id, camera) for (camera,) in data_map.F["towel_cameras"]],
        "materials/snapshot-tables.html#cameras", "打开摄像头表 ↗",
    )
    + snapshot_table(
        "tasks", "任务原文（1,099,826 行）", ("dataset_id", "task"),
        [(short_towel_id, data_map.F["towel_tasks"])],
        "materials/snapshot-tables.html#tasks", "打开任务表 ↗",
    )
    + '<p class="snapshot-key">'
    + '<span>黄色列按同一数据集 ID 对应 · 仅收 Hub 元数据 / info.json / 任务原文（未清洗），不含视频、每帧数值、README、分辨率与大小（GB）</span>'
    + '<a class="snapshot-open" href="materials/snapshot-tables.html#boundary" target="_blank" rel="noopener">对照 HF 原始数据 ↗</a>'
    + '</p></div></div>'
)

scene(
    id="pdatabase", segment="认识数据",
    label="SQLite 里的三张表", title="检索库用三张表保存数据集说明",
    html=snapshot_html,
    steps=["数据集主表中的一行与字段范围", "按数据集 ID 关联摄像头表、任务表与数据边界"],
    teaching=teach(
        ("取材", "叠毛巾例子的同一数据集。直接引用课程 SQLite 的 towel_row、towel_cameras、towel_tasks 查询结果；三个按钮分别打开快照表格查看器，任务表提供真实样本。"),
    ),
)

# pfind：回到 p03 的三段式骨架，把用户条件对应到数据库里的字段。
SO_IDS = [r[0] for r in data_map.F["so_match"]]
PURPLE, TEAL, AMBER = "#5A51D1", "#0B6B5F", "#A8350F"


def qbox(x, y, w, h, color, fill):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="7" style="fill:{fill};stroke:{color};stroke-width:2.2;filter:url(#p-rough)"/>'


def tag_row(y, h, key, label, muted=False):
    stroke = "#C9CCD3" if muted else "#8A93A3"
    dash = ";stroke-dasharray:6 5" if muted else ""
    fill = "#FAF8F2" if muted else "#FFFFFF"
    kcolor = "#6E7787" if muted else "#243042"
    lcolor = "#8A93A3" if muted else "#525C6E"
    cy = y + h / 2
    return (
        f'<rect x="456" y="{y}" width="332" height="{h}" rx="8" style="fill:{fill};stroke:{stroke};stroke-width:1.5{dash}"/>'
        f'<text class="m" x="472" y="{cy}" dominant-baseline="central" style="font-size:17px;fill:{kcolor};font-weight:{"400" if muted else "700"}">{key}</text>'
        f'<text x="772" y="{cy}" text-anchor="end" dominant-baseline="central" style="font-size:16px;fill:{lcolor}">{label}</text>'
    )


person_pfind = (
    '<g data-role="us">'
    '<circle class="n" cx="38" cy="118" r="20" style="fill:#243042"/>'
    '<rect class="n" x="12" y="144" width="52" height="54" rx="20" style="fill:#243042"/>'
    '</g>'
    '<text class="s" x="38" y="220" text-anchor="middle" style="font-size:16px">用户</text>'
)
bubble = (
    '<g data-role="ink"><path class="n" d="M100 36 H362 Q378 36 378 52 V252 Q378 268 362 268 H100 Q84 268 84 252 V178 L66 164 L84 152 V52 Q84 36 100 36 Z"/></g>'
    '<text x="104" y="74" style="font-size:20px">想把几份</text>'
    '<text x="104" y="114" style="font-size:20px">SO-100 / SO-101</text>'
    '<text x="104" y="154" style="font-size:20px">的数据合起来训练，</text>'
    '<text x="104" y="194" style="font-size:20px">哪些是 30 fps、</text>'
    '<text x="104" y="234" style="font-size:20px">带手腕摄像头的？</text>'
)
assistant_box = (
    '<g data-role="ink"><rect class="n" x="428" y="24" width="384" height="304" rx="14" style="stroke-width:2;fill:#FFFDF7"/></g>'
    f'<text class="t" x="456" y="58" style="font-size:21px;fill:#243042">检索助手</text>'
    f'<text class="s" x="788" y="58" text-anchor="end" style="font-size:15px">{data_map.N} 份数据集说明</text>'
    + tag_row(84, 42, "robot_type", "机器人型号")
    + tag_row(134, 42, "fps", "帧率")
    + tag_row(184, 42, "cameras.camera", "摄像头名称")
    + tag_row(236, 36, "total_episodes", "录制条数等参数", muted=True)
    + tag_row(280, 36, "tasks.task", "任务原文", muted=True)
)
matched = "".join(
    f'<g data-role="ok"><rect class="n" x="{876 + (i % 5) * 56}" y="{88 + (i // 5) * 46}" width="44" height="34" rx="4" style="stroke-width:2"/></g>'
    for i in range(len(SO_IDS))
)
find = (
    '<g data-reveal="0">'
    + person_pfind
    + bubble
    + '<path class="ln" d="M384 134 H420" marker-end="url(#x-ar)"/>'
    + assistant_box
    + '</g>'
    '<g data-reveal="1">'
    + qbox(98, 92, 162, 32, PURPLE, "rgba(90,81,209,0.10)")
    + qbox(166, 172, 62, 32, TEAL, "rgba(11,107,95,0.10)")
    + qbox(122, 212, 104, 32, AMBER, "rgba(168,53,15,0.10)")
    + f'<path class="ln" d="M260 108 C332 106 390 106 450 105" marker-end="url(#x-ar)" style="stroke:{PURPLE};stroke-width:2.2"/>'
    + f'<path class="ln" d="M228 180 C316 176 382 158 450 155" marker-end="url(#x-ar)" style="stroke:{TEAL};stroke-width:2.2"/>'
    + f'<path class="ln" d="M174 244 C182 262 340 256 450 206" marker-end="url(#x-ar)" style="stroke:{AMBER};stroke-width:2.2"/>'
    + f'<rect x="456" y="84" width="332" height="42" rx="8" style="fill:none;stroke:{PURPLE};stroke-width:2.6;filter:url(#p-rough)"/>'
    + f'<rect x="456" y="134" width="332" height="42" rx="8" style="fill:none;stroke:{TEAL};stroke-width:2.6;filter:url(#p-rough)"/>'
    + f'<rect x="456" y="184" width="332" height="42" rx="8" style="fill:none;stroke:{AMBER};stroke-width:2.6;filter:url(#p-rough)"/>'
    + '</g>'
    '<g data-reveal="2">'
    + '<path class="ln" d="M820 176 C836 174 848 174 864 176" marker-end="url(#x-ar)"/>'
    + matched
    + f'<text x="1010" y="256" text-anchor="middle" style="font-weight:700;font-size:22px;fill:#11652F">查库参考结果：{len(SO_IDS)} 份</text>'
    + '<text class="s" x="1010" y="288" text-anchor="middle">每份都能点回原页面核对</text>'
    + '</g>'
)

scene(
    id="pfind", segment="认识数据",
    label="把用户条件对应到数据库", title="开场的检索需求对应库里的三个条件",
    lead="把 SO 系列、30 fps 和手腕摄像头分别对应到库里的型号、帧率和摄像头名称。按已核对的取值执行固定查询，得到 14 份参考结果。",
    html=svg(340, find, f"回到开场产品图：左侧用户提问拆出 SO-100 / SO-101、30 fps 和手腕摄像头三个条件；中间依次对应 robot_type、fps 和 cameras.camera；右侧是按核对过的条件查库得到的 {len(SO_IDS)} 份参考结果"),
    steps=["回到开场的需求", "把三个条件对应到库里的字段", f"查库参考结果：{len(SO_IDS)} 份"],
    teaching=teach(
        ("底子", "直接沿用 p03 的三段式骨架（用户+提问 → 检索助手 → 筛选结果），把 p03 里的问号打开成统一抽象后的检索标签清单，左侧用方框标出 query 拆解的条件，避免与 p03 视觉雷同。"),
        ("数字来源", f"tools/data_map_facts.json 的 so_match：SO 系列五种写法、fps = 30、有摄像头名含 wrist，共 {len(SO_IDS)} 个。"),
    ),
)


order = ["p01", "p03", "p02", "pdata", "pdatabase", "pfind"]
lesson.scenes.sort(key=lambda page: order.index(page["id"]))
# Reading follows the same edited narration and transitions.
for page in lesson.scenes:
    spoken = [re.sub(r"【[^】]*】", "", t).strip() for t in page["script"]]
    page["html"] += '<div class="merged-reading">' + "".join("<p>" + escape(t).replace("\n", "<br>") + "</p>" for t in spoken) + "</div>"
    page["lead"] = ""
lesson.write()
