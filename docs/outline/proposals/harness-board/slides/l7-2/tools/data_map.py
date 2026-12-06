"""第 7 课第 2 节“机器人数据长什么样”（pdata）：一块白板，从上往下讲。

370 个数据集（分布图）→ 其中一个数据集（Hugging Face 数据集页的截图，标注一条条数据）
→ 一条数据（时间条：几百个时刻）→ 一个时刻里（三路画面、状态、动作）→ 数据集的说明 info.json（机器人型号在这一层）
→ 任务描述（叠毛巾共用一句；分支：每条一句的、一句对应一批的、没写的）→ 拉远连起来看，两样说明标亮。
顺序照讲师 2026-10-29 口述的逐字稿。说明里写法各不相同、产品要做到什么，放在第 3 节设计时讲（2026-10-27 讲师评论）。
讲到哪块画哪块，箭头从上一块里的那个东西指到下一块，镜头跟过去。
主线上的块讲过就留着；分支（每条一句的、各种写法）只在自己那一步出现，讲完就收起。每块按它要表达的关系选图：
数量差异用分布图，真实长什么样用截图标注，“由多少个时刻组成”用时间条，“里面有什么”用拆解图。
数字全部来自 data_map_facts.json（make_data_map_facts.py 从快照和固定版本的原始文件算出）；
截图由 capture_hf.py 截下，存在不进 git 的私有目录。
"""
import json
import math
from pathlib import Path

from kit import pill, svg

F = {k: v["value"] for k, v in json.loads(Path(__file__).with_name("data_map_facts.json").read_text())["facts"].items()}
lengths = F["towel_episode_lengths"]
_, robot, fps, n_ep, n_fr, _, n_cam, _ = F["towel_row"][0]
fps = int(fps)
n_state, n_action = F["towel_features"]["observation.state"][0], F["towel_features"]["action"][0]
droid_ep, droid_tasks = F["droid_row"][0]
N = F["datasets"]
TOWEL = "RoboCOIN/Agilex_Cobot_Magic_fold_towel_brown"
DROID = "jnogga/droid_success"
SHOT = "materials/episode-preview.svg"
SHOT_W, SHOT_H = 824, 690  # 截图的 CSS 像素尺寸（存的是 2 倍图）


def num(n):
    return f"{n:,}"


def on(a, b=""):
    """白板上的一块：第 a 到第 b 步显示（b 省略表示到最后）。"""
    return f'<g data-on="{a}-{b}">'


def at(x, y, body):
    return f'<g transform="translate({x},{y})">{body}</g>'


def title(x, y, big, small=""):
    s = f'<text class="s" x="{x}" y="{y + 30}" style="font-size:18px">{small}</text>' if small else ""
    return f'<text class="t" x="{x}" y="{y}" style="fill:#243042;font-size:30px">{big}</text>{s}'


def arrow(d, label="", lx=0, ly=0, anchor="start"):
    lab = f'<text x="{lx}" y="{ly}" text-anchor="{anchor}" style="font-weight:700;font-size:20px">{label}</text>' if label else ""
    # 抖动滤镜按包围盒取范围，箭头不能画成纯水平或纯竖直线，否则整条被裁掉
    return f'<path class="ln" d="{d}" marker-end="url(#x-ar)" style="stroke-width:3;filter:url(#p-rough)"/>{lab}'


def ring(x, y, w, h, role="gate"):
    return f'<g data-role="{role}"><rect class="ring" x="{x - 4}" y="{y - 4}" width="{w + 8}" height="{h + 8}" rx="8" style="stroke-dasharray:none;stroke-width:4"/></g>'


# 第一块：370 个数据集按里面有多少条数据排开（对数刻度），每个点一个数据集
PX0, PXW, PBASE = 40, 1088, 270
def px(n):
    return PX0 + PXW * math.log10(n) / 6
stack, dots = {}, []
for d, e in sorted(F["episodes_all"], key=lambda r: r[1]):
    if e <= 0:
        continue
    b = int((px(e) - PX0) // 9)
    k = stack.get(b, 0)
    stack[b] = k + 1
    dots.append((PX0 + b * 9 + 4.5, k, d))
gap = min(5.4, 170 / max(stack.values()))
dot = {d: (x, PBASE - 6 - k * gap) for x, k, d in dots}
r_dot = min(2.6, gap / 2 - .2)
grey = "".join(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r_dot:.2f}"/>' for d, (x, y) in dot.items() if d not in (TOWEL, DROID))
(tx, ty), (dx, dy) = dot[TOWEL], dot[DROID]
ep_lo, ep_mid, ep_hi = F["spread_total_episodes"]
cam_lo, cam_mid, cam_hi = F["spread_n_cameras"]
axis = "".join(f'<path class="ln" d="M{px(10 ** i):.1f} {PBASE} V{PBASE + 8}" style="stroke-width:1.5"/>'
               f'<text class="s" x="{px(10 ** i):.1f}" y="{PBASE + 30}" text-anchor="middle" style="font-size:16px">{lab}</text>'
               for i, lab in enumerate(["1 条", "10", "100", "1千", "1万", "10万", "100万 条"]))
many = (
    title(PX0, 36, f"我们收录的 {N} 个数据集", "每个点是一个数据集，往右是里面的数据条数更多（对数刻度）")
    + f'<g style="fill:#8A93A3">{grey}</g><path class="ln" d="M{PX0} {PBASE} H{PX0 + PXW}" style="stroke-width:1.5"/>' + axis
    + f'<g data-role="tool"><circle class="n" cx="{tx:.1f}" cy="{ty:.1f}" r="7"/></g>'
    f'<text x="{tx + 12:.1f}" y="{ty - 14:.1f}" style="fill:#0B6B5F;font-weight:700;font-size:20px">叠毛巾：{n_ep} 条</text>'
    + f'<g data-role="ink"><circle class="n" cx="{dx:.1f}" cy="{dy:.1f}" r="7"/></g>'
    f'<text x="{dx:.1f}" y="{dy - 16:.1f}" text-anchor="middle" style="font-weight:700;font-size:20px">droid_success：{num(droid_ep)} 条</text>'
    + f'<text class="s" x="{PX0 + PXW}" y="96" text-anchor="end" style="font-size:18px">少的 {ep_lo} 条，多的 {num(ep_hi)} 条，中位数 {ep_mid} 条</text>'
)

# 第二块：叠毛巾的数据集页（截图），标出“一条条数据”和任务描述
SX, SY = 0, 440
def s(x, y):
    return SX + x, SY + y
shot = (f'<image href="{SHOT}" x="{SX}" y="{SY}" width="{SHOT_W}" height="{SHOT_H}"/>'
        f'<rect x="{SX}" y="{SY}" width="{SHOT_W}" height="{SHOT_H}" rx="6" style="fill:none;stroke:#C9CCD3;stroke-width:2"/>')
CX = 880  # 截图右边的批注
note_episodes = (
    ring(*s(0, 236), 256, 420) + ring(*s(505, 209), 307, 22)
    + f'<path class="ln dash" d="M{SX + 260} {SY + 300} C{CX - 120} {SY + 300} {CX - 100} {SY + 120} {CX - 10} {SY + 110}" style="stroke-width:2"/>'
    + f'<path class="ln dash" d="M{SX + 816} {SY + 219} C{CX - 30} {SY + 219} {CX - 40} {SY + 110} {CX - 10} {SY + 104}" style="stroke-width:2"/>'
    + f'<text x="{CX}" y="{SY + 100}" style="font-weight:700;font-size:26px">这一个数据集里有 {n_ep} 条数据</text>'
    f'<text class="s" x="{CX}" y="{SY + 134}" style="font-size:20px">一条（episode）= 机器人从头到尾做一次的完整录制</text>'
    f'<text class="s" x="{CX}" y="{SY + 164}" style="font-size:20px">每条长短不一：{min(lengths)}–{max(lengths)} 个时刻</text>'
)
note_task = (
    ring(*s(10, 209), 105, 22, "tool")
    + f'<path class="ln dash" d="M{SX + 120} {SY + 219} C{SX + 300} {SY + 180} {CX - 120} {SY + 250} {CX - 10} {SY + 250}" style="stroke-width:2;stroke:#0F8A7A"/>'
    + f'<text x="{CX}" y="{SY + 256}" style="font-weight:700;font-size:26px;fill:#0B6B5F">任务描述只有 1 句：{F["towel_tasks"]}</text>'
    f'<text class="s" x="{CX}" y="{SY + 290}" style="font-size:20px">{n_ep} 条数据做的都是这件事，共用这一句</text>'
)

# 第二块旁边：也有每条数据各写一句描述的（RoboTwin_clean），再看 370 个数据集里各种情况有多少
WX, WY = 1700, 430
t_robot, t_ep, t_tasks = F["twin_row"][0]
PAT = dict(F["task_patterns"])
PAT_ORDER = [("one", "只有 1 句", "tool"), ("batch", "几句到几千句，一句对应一批", "ctx"), ("each", "差不多每条一句", "agent"), ("none", "没写", "ink")]
pat_total = sum(PAT.values())
bar, legend, x = [], [], 0
for key, label, role in PAT_ORDER:
    w = 1100 * PAT.get(key, 0) / pat_total
    bar.append(f'<g data-role="{role}"><rect class="n" x="{x:.1f}" y="314" width="{max(w, 3):.1f}" height="34" style="stroke-width:1.5;filter:none"/></g>')
    x += w
lx = 0
for key, label, role in PAT_ORDER:
    text = f"{label} {PAT.get(key, 0)} 个"
    legend.append(f'<g data-role="{role}"><rect class="n" x="{lx}" y="364" width="16" height="16" rx="3" style="filter:none"/></g>'
                  f'<text x="{lx + 24}" y="378" style="font-size:18px">{text}</text>')
    lx += 24 + len(text) * 17 + 34
each = (
    title(0, 36, "也有每条数据各写一句的", f"RoboTwin_clean：同样是 {t_robot} 双臂，{num(t_ep)} 条数据，{num(t_tasks)} 句描述")
    + "".join(f'<g data-role="ink"><rect class="n" x="0" y="{78 + i * 44}" width="84" height="34" rx="6" style="stroke-width:1.4"/></g>'
              f'<text x="42" y="{95 + i * 44}" text-anchor="middle" dominant-baseline="central" style="font-size:17px">第 {k} 条</text>'
              f'<path class="ln" d="M90 {95 + i * 44} C100 {93 + i * 44} 110 {93 + i * 44} 118 {95 + i * 44}" marker-end="url(#x-ar)" style="stroke-width:1.8"/>'
              f'<text class="m" x="126" y="{95 + i * 44}" dominant-baseline="central" style="font-size:16px">{task}</text>'
              for i, (k, task) in enumerate(F["twin_first_tasks"]))
    + '<text class="s" x="42" y="268" text-anchor="middle" style="font-size:22px">⋮</text>'
    + f'<text x="0" y="302" style="font-weight:700;font-size:20px">{N} 个数据集里各是哪种（不含说明没填条数的 {F["episodes_zero"]} 个）</text>'
    + "".join(bar) + "".join(legend)
)
link_each = arrow(f"M1470 {SY + 250} C1540 {SY + 250} 1550 {WY + 60} {WX - 12} {WY + 60}", "不是所有数据集都这样", 1440, SY + 300)


def esc(text):
    return text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


# 第三块：一条数据 = 一串时刻（时间条）
TX, TY = 960, 840
secs = lengths[0] / fps
STRIP = 1088
strip = (
    title(40, 36, f"一条数据：{lengths[0]} 个时刻", f"第 0 条，每秒记 {fps} 个时刻，约 {secs:.0f} 秒")
    + f'<g data-role="ink"><rect class="n" x="40" y="110" width="{STRIP}" height="96" rx="6" style="stroke-width:1.6"/></g>'
    + "".join(f'<path d="M{40 + STRIP * i / lengths[0]:.1f} 114 V202" style="stroke:#C9CCD3;stroke-width:1"/>' for i in range(0, lengths[0], 6))
    + "".join(f'<path class="ln" d="M{40 + STRIP * k * fps / lengths[0]:.1f} 206 V218" style="stroke-width:1.5"/>'
              f'<text class="s" x="{40 + STRIP * k * fps / lengths[0]:.1f}" y="242" text-anchor="middle" style="font-size:16px">{k} 秒</text>'
              for k in range(0, int(secs) + 1, 4))
    + f'<g data-role="tool"><rect class="n" x="40" y="104" width="9" height="108" rx="2"/></g>'
    + f'<path class="ln" d="M46 216 Q56 270 90 276"/><text x="98" y="282" style="fill:#0B6B5F;font-weight:700;font-size:20px">一个时刻 = 1/{fps} 秒</text>'
)
shot_slider = ring(*s(267, 405), 545, 31)
link_strip = arrow(f"M{SX + 818} {SY + 421} C{TX - 60} {SY + 421} {TX - 40} {TY + 158} {TX + 30} {TY + 158}")

# 第四块：一个时刻里有什么（画面直接从截图里裁出来）
MX, MY = 960, 1240
def crop(x, y, w, h, vx):
    return (f'<svg x="{x}" y="{y}" width="{w}" height="{h}" viewBox="{vx} 267 175 131" preserveAspectRatio="xMidYMid slice">'
            f'<image href="{SHOT}" width="{SHOT_W}" height="{SHOT_H}"/></svg>'
            f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="4" style="fill:none;stroke:#9C8B66;stroke-width:2"/>')


def cells(x, y, n, role):
    return f'<g data-role="{role}">' + "".join(f'<rect class="n" x="{x + i * 18}" y="{y}" width="15" height="30" rx="2" style="stroke-width:1.3;filter:none"/>' for i in range(n)) + "</g>"


moment = (
    title(40, 36, "一个时刻里", "同一瞬间同时记下三样东西")
    + crop(40, 76, 160, 120, 269) + crop(212, 76, 160, 120, 452) + crop(384, 76, 160, 120, 636)
    + '<text x="120" y="222" text-anchor="middle" style="font-size:18px;fill:#6E6043">头部摄像头</text>'
    '<text x="378" y="222" text-anchor="middle" style="font-size:18px;fill:#6E6043">两只手腕的摄像头</text>'
    + f'<text x="600" y="92" style="font-weight:700;font-size:20px">状态：{n_state} 个数</text><text class="s" x="760" y="92" style="font-size:17px">关节角度、手的位置、夹爪开合</text>'
    + cells(600, 104, n_state, "tool")
    + f'<text x="600" y="176" style="font-weight:700;font-size:20px">动作：{n_action} 个数</text><text class="s" x="760" y="176" style="font-size:17px">这一刻要去的目标</text>'
    + cells(600, 188, n_action, "agent")
    + '<text class="s" x="40" y="292" style="font-size:20px">训练学的就是：</text>'
    + pill("ctx", 186, 266, 120, "看到画面", 42) + '<text x="316" y="296" style="font-size:24px">+</text>'
    + pill("tool", 340, 266, 120, "知道状态", 42) + '<text x="470" y="296" style="font-size:24px">+</text>'
    + pill("us", 494, 266, 120, "读懂任务", 42) + '<path class="ln" d="M622 287 C644 285 654 285 674 287" marker-end="url(#x-ar)"/>'
    + pill("agent", 682, 266, 140, "该做的动作", 42)
)
shot_inside = ring(*s(267, 247), 545, 153, "ctx") + ring(*s(257, 450), 567, 206, "tool")
link_moment = arrow(f"M{SX + 828} {SY + 560} C{MX - 60} {SY + 560} {MX - 60} {MY + 150} {MX + 30} {MY + 150}")
link_shot = arrow(f"M{tx:.0f} {ty + 10:.0f} C{tx:.0f} 360 300 360 300 {SY - 8}", f"点开叠毛巾这一个", tx + 14, 372)

# 数据集的说明：叠毛巾 info.json 的节选，机器人型号在这一层（值都来自 data_map_facts.json）
IX, IY = 1300, 0
cams_towel = [c for (c,) in F["towel_cameras"]]
info_lines = [f'"robot_type": "{robot}",', f'"fps": {fps},', f'"total_episodes": {n_ep},', '"features": {']
info_lines += [f'  "observation.images.{c}": …,' for c in cams_towel] + ['  …', '}']
info = (
    title(0, 36, "数据集的说明：info.json", "机器人型号、帧率、条数、摄像头都写在这一层，一个数据集一份")
    + f'<g data-role="ink"><rect class="n" x="0" y="70" width="640" height="{60 + 30 * len(info_lines)}" rx="10" style="stroke-width:1.6;fill:#FFFDF7"/></g>'
    + '<text class="s" x="20" y="98" style="font-size:16px">叠毛巾的 info.json（节选）</text>'
    + "".join(f'<text class="m" x="20" y="{130 + i * 30}" style="font-size:18px">{esc(t)}</text>' for i, t in enumerate(info_lines))
    + ring(14, 112, 316, 26) + '<text x="352" y="132" style="font-weight:700;font-size:20px;fill:#A8350F">机器人型号</text>'
)
INFO_H = 60 + 30 * len(info_lines)
link_info = arrow(f"M1060 {SY + 66} C1080 {SY - 60} 1180 280 {IX - 12} 260", "这个数据集的说明", 1080, SY - 40)
# 拉远时标亮两样说明：info.json 和任务描述
both = (ring(IX, IY + 70, 640, INFO_H, "ok") + ring(CX - 12, SY + 222, 610, 80, "ok"))

board = (
    on(0) + many + "</g>"
    + on(1) + link_shot + shot + note_episodes + "</g>"
    + on(2) + shot_slider + link_strip + at(TX, TY, strip) + "</g>"
    + on(3) + shot_inside + link_moment + at(MX, MY, moment) + "</g>"
    + on(4) + link_info + at(IX, IY, info) + "</g>"
    + on(5) + note_task + "</g>"
    + on(6, 6) + link_each + at(WX, WY, each) + "</g>"  # 分支：讲完就收起
    + on(7) + both + "</g>"
)
# 每一步镜头框住白板上的哪块 (x, y, w, h)；全屏时按屏幕比例重新算
CAMS = [(0, 0, 1168, 340), (-20, 400, 1560, 740), (-20, 660, 2170, 540), (-20, 900, 2170, 720), (960, -10, 1040, 590),
        (-20, 400, 1560, 740), (1380, 415, 1500, 400), (-20, -20, 2140, 1600)]
STEPS = [f"{N} 个数据集", "一个数据集", "一条数据", "一个时刻里", "数据集的说明", "任务描述", "每条一句的", "连起来看"]


def html():
    style = ('<style>.x-canvas{position:relative}.x-canvas [data-cams]{transform-box:view-box;transform-origin:0 0}'
             '.x-canvas.x-ready [data-on]{transition:opacity .45s ease}.x-canvas.x-ready [data-cams]{transition:transform .8s ease}'
             '.x-canvas .x-off{opacity:0;pointer-events:none}.x-canvas svg{overflow:hidden}'
             '@media(prefers-reduced-motion:reduce){.x-canvas [data-on],.x-canvas [data-cams]{transition:none}}</style>')
    world = f"<g data-on=\"0-\" data-cams='{json.dumps(CAMS)}'>{board}</g>"
    return (style + '<div class="x-canvas">'
            + svg(340, world, f"从上往下：收录的 {N} 个数据集按数据条数排开；叠毛巾这个数据集有 {n_ep} 条数据、共用一句任务描述；"
                              f"一条数据是 {lengths[0]} 个时刻的连续录制；一个时刻里有三路画面、{n_state} 个数的状态和 {n_action} 个数的动作")
            + "</div>")
