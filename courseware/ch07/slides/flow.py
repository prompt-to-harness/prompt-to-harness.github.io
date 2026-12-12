"""第 7 课 workflow 流程图的唯一来源：框、步骤、出口和回线在这里定义，各节草稿都从这里画。

产品方案调整时只改这里（框的名字、谁做、出口、回头的位置），第 3 节的设计页、第 6 节的 Harness 页、
第 10 节的总结，以及之后第 8 课和 agent 对照的页，画出来的都是同一条流程。
各步交给模型还是代码，照 dryrun skill“要做成的产品”里第 7 课的架构。

画布约定：on(a, b) 包一层，只在第 a 到第 b 步显示（../canvas.js）；框随步骤滑动用 data-tf（flow.js）。
用到这个文件的节，index.html 里要加载 ../canvas.js 和 ../flow.js。
"""
import json

from kit import node, pill, svg


def product_flow(x=0, y=0, highlight=False, annotate=False, labels=True):
    """分阶段的成品流程；P3 架构与 P5 回顾使用同一空间布局。"""
    keys = {'理解问题':'understand', '准备证据':'evidence', '代码核对、汇总':'merge',
            '写查询':'query', '校验、查库':'execute', '检查结果':'check',
            '写回答':'answer', '不在产品范围':'outside'}
    def mark(key, body):
        return f'<g data-flow-part="{key}">{body}</g>' if annotate else body
    def at(xx,yy,w,title,sub,role):
        return mark(keys[title], node(role,x+xx,y+yy,w,72,title,sub))
    def edge(path, key='forward'):
        return mark(key, '<path class="ln" d="'+path+'" marker-end="url(#x-ar)"/>')
    body=at(15,55,230,'理解问题','条件与口径','agent')
    body+=at(295,55,260,'准备证据','全部写法 → 编号分批判断','agent')
    body+=at(295,175,260,'代码核对、汇总','待确认项补证据后再判','tool')
    body+=at(605,55,230,'写查询','关联对照表','agent')
    body+=at(605,175,230,'校验、查库','只读执行','tool')
    body+=at(905,55,245,'检查结果','对照用户原话','agent')
    body+=at(905,175,245,'写回答','依据确定的结果','agent')
    body+=edge('M250 90 Q270 88 290 90')+edge('M425 130 Q427 150 425 170')
    body+=edge('M560 210 Q585 208 585 150 Q585 90 600 90')
    body+=edge('M720 130 Q722 150 720 170')
    body+=edge('M840 210 Q875 208 875 150 Q875 90 900 90')
    body+=edge('M1027 130 Q1029 150 1027 170', 'answer-exit')
    body+=edge('M1027 50 C1027 5 130 5 130 50', 'model-return')
    body+=edge('M840 180 C865 140 865 125 840 110', 'code-retry')
    if labels:
        body+=mark('model-return', note(x+580,y+12,['模型决定是否回头；最多一次'],size=18))
        body+=mark('code-retry', note(x+715,y+285,['校验不过：带报错重写，最多一次'],size=18))
    body+=at(15,175,230,'不在产品范围','直接说明不支持','gate')
    body+=edge('M130 130 Q132 150 130 170', 'route')
    return body

# ── 画布的通用零件 ────────────────────────────────────────────────


def on(a, b="", tf=None, cls=""):
    """画布里的一层：第 a 到第 b 步显示；tf 为每一步的 transform 列表。"""
    t = f" data-tf='{json.dumps(tf)}'" if tf else ""
    c = f' class="{cls}"' if cls else ""
    return f'<g data-on="{a}-{b}"{t}{c}>'


CANVAS_CSS = (
    '<style>.x-canvas [data-tf]{transform-box:view-box;transform-origin:0 0}.x-canvas.x-ready [data-on]{transition:opacity .45s ease}.x-canvas.x-ready [data-tf]{transition:opacity .45s ease,transform .7s ease}'
    '.x-canvas .x-svg .t{font-size:23px}.x-canvas .x-off{opacity:0;pointer-events:none}.x-canvas .x-dim{opacity:.3}.x-canvas .x-dim.x-off{opacity:0}'
    '@media(prefers-reduced-motion:reduce){.x-canvas [data-on]{transition:none}}</style>'
)


def canvas(h, body, label):
    return CANVAS_CSS + '<div class="x-canvas">' + svg(h, body, label) + "</div>"


def ask(text, y=4):
    """用户的提问：灰色气泡。"""
    size = 22 if len(text) < 30 else 19  # 长句缩小字号，不压到右上角的“全屏”按钮
    w = max(700, (size + 1) * len(text) + 60)
    return (f'<g data-role="us"><rect class="n" x="{584 - w / 2:.0f}" y="{y}" width="{w:.0f}" height="46" rx="23"/></g>'
            f'<text x="584" y="{y + 23}" text-anchor="middle" dominant-baseline="central" style="font-size:{size}px;font-weight:700">{text}</text>')


def note(x, y, lines, anchor="middle", color="var(--p-muted)", size=19):
    return "".join(f'<text x="{x}" y="{y + i * 28}" text-anchor="{anchor}" style="fill:{color};font-size:{size}px">{t}</text>' for i, t in enumerate(lines))


def tag(x, y, text, color="#2A2380"):
    """模式名（Anthropic 文章里的叫法）或一句短标注。"""
    return f'<text x="{x:.1f}" y="{y}" text-anchor="middle" style="fill:{color};font-size:17px;font-weight:700;letter-spacing:.02em">{text}</text>'


def arrow(x1, y1, x2, y2, cls="ln"):
    return f'<path class="{cls}" d="M{x1:.1f} {y1:.1f} L{x2:.1f} {y2:.1f}" marker-end="url(#x-ar)"/>'


# ── workflow 的框 ─────────────────────────────────────────────────
# 一排流程：问题在最左、答案在最右，中间的框按这一版有几个框居中排开；加框时其余的框滑开
BW, BH, GAP = 132, 72, 20
L0, R0 = 92, 1060
BOX = {
    "ctx": ("tool", "取真实写法", "代码"),
    "und": ("agent", "理解问题", "模型"),
    "get": ("tool", "取数据", "代码"),
    "sql": ("agent", "写查询", "模型"),
    "run": ("tool", "校验、查库", "代码"),
    "chk": ("agent", "检查结果", "模型"),
    "ans": ("agent", "写回答", "模型"),
}
MAIN = ["ctx", "und", "sql", "run", "chk", "ans"]  # 这次要做的产品：答到数据集这一层


def slots(keys):
    width = len(keys) * BW + (len(keys) - 1) * GAP
    x0 = L0 + (R0 - L0 - width) / 2
    return {k: x0 + i * (BW + GAP) for i, k in enumerate(keys)}


def cx(x, k):
    return x[k] + BW / 2


def flow(versions, y):
    """versions：这一页每一步的流程版本（框的列表）。框在第一次出现的那步淡入、不再出现时淡出，之后跟着滑动。
    返回 (svg 片段, 每一步的位置)。"""
    xs = [slots(v) for v in versions]
    last = len(versions) - 1
    out = pill("us", 0, y + BH / 2 - 23, 84, "问题") + pill("ok", R0 + 8, y + BH / 2 - 23, 96, "答案")
    for key in BOX:
        idx = [i for i, v in enumerate(versions) if key in v]
        if not idx:
            continue
        role, title, sub = BOX[key]
        x0 = xs[idx[0]][key]
        tf = [f"translate({x[key] - x0:.1f}px,0px)" if key in x else "" for x in xs]
        end = "" if idx[-1] == last else idx[-1]
        out += on(idx[0], end, tf) + node(role, x0, y, BW, BH, title, sub) + "</g>"
    for i, (v, x) in enumerate(zip(versions, xs)):
        pts = [L0] + [p for k in v for p in (x[k], x[k] + BW)] + [R0]
        out += on(i, i if i < last else "") + "".join(arrow(pts[j] + 4, y + BH / 2, pts[j + 1] - 6, y + BH / 2) for j in range(0, len(pts), 2)) + "</g>"
    return out, xs


def back(x, a, b, top, y, color="#243042", dash=False):
    """从框 a 的顶上回到框 b 的顶上（流程那一排的顶边在 y）。"""
    xa, xb = cx(x, a), cx(x, b)
    cls = "ln dash" if dash else "ln"
    return (f'<path class="{cls}" d="M{xa:.1f} {y - 6} C{xa:.1f} {top} {xb:.1f} {top} {xb + 6:.1f} {y - 8}" '
            f'marker-end="url(#x-ar)" style="stroke:{color}"/>')


# ── 流程上的回线、出口和扩展 ─────────────────────────────────────
LOOP_COLOR = "#5A51D1"


def parts(xf, y):
    """MAIN 那一排排好以后（位置 xf、顶边 y），各部分的 svg 片段：
    retry 校验不过回到写查询；loop 检查结果回到理解问题（评估-优化）；chk_exit 查不到 / 答不了；
    route_out 理解问题时判为明显不相关、直接答不了（路由，D8）；ask_user 追问用户（扩展）；row2 查到每一条数据（并行，扩展）；ring 圈出 MAIN。"""
    ex = y + BH + 20  # 出口那一排
    ux, kx = cx(xf, "und"), cx(xf, "chk")
    r2 = y + BH + 120  # 第二排的中线
    c0, c1, c2 = 560, 735, 905
    return {
        "retry": back(xf, "run", "sql", y - 30, y, dash=True),
        "loop": back(xf, "chk", "und", y - 64, y, color=LOOP_COLOR) + tag((kx + ux) / 2, y - 48, "评估-优化"),
        "chk_exit": (f'<path class="ln dash" d="M{kx:.1f} {y + BH + 4} V{ex - 4}" marker-end="url(#x-ar)"/>'
                     + pill("gate", kx - 90, ex, 180, "查不到 / 答不了", 36)),
        "route_out": (f'<path class="ln dash" d="M{ux - 30:.1f} {y + BH + 4} Q{ux - 40:.1f} {ex} {ux - 70:.1f} {ex + 2}" marker-end="url(#x-ar)"/>'
                      + pill("gate", ux - 262, ex, 190, "答不了（不相关）", 36) + tag(ux, ex + 30, "路由")),
        "ask_user": (f'<path class="ln dash" d="M{ux + 30:.1f} {y + BH + 4} Q{ux + 40:.1f} {ex} {ux + 70:.1f} {ex + 2}" marker-end="url(#x-ar)"/>'
                     + pill("gate", ux + 76, ex, 120, "追问用户", 36)),
        "row2": (
            f'<path class="ln dash" d="M{kx + 40:.1f} {y + BH + 4} C{kx + 60:.1f} {r2 - 60} {c0 + 60} {r2 - 70} {c0 + 64} {r2 - 36}" marker-end="url(#x-ar)"/>'
            + node("tool", c0, r2 - 30, 130, 60, "召回候选", "代码", cls="s")
            + arrow(c0 + 134, r2, c1 - 6, r2 - 30) + arrow(c0 + 134, r2, c1 - 6, r2 + 30)
            + node("agent", c1, r2 - 50, 120, 40, "检查一批", "", cls="s") + node("agent", c1, r2 + 10, 120, 40, "检查一批 ⋯", "", cls="s")
            + arrow(c1 + 124, r2 - 30, c2 - 6, r2 - 4) + arrow(c1 + 124, r2 + 32, c2 - 6, r2 + 4)
            + node("tool", c2, r2 - 30, 100, 60, "汇总", "代码", cls="s")
            + f'<path class="ln" d="M{c2 + 70} {r2 - 34} C{c2 + 76} {r2 - 90} {cx(xf, "ans") + 30:.1f} {y + BH + 60} {cx(xf, "ans") + 30:.1f} {y + BH + 6}" marker-end="url(#x-ar)"/>'
            + tag(c0 - 34, r2 + 6, "并行")
        ),
        "ring": (f'<g data-role="ok"><rect class="ring" x="{xf["ctx"] - 10:.1f}" y="{y - 12}" width="{xf["ans"] + BW - xf["ctx"] + 20:.1f}" '
                 f'height="{BH + 24}" rx="16" style="stroke-dasharray:none;stroke-width:4"/></g>'),
        "below": r2 - 26,  # 第二排左边空着，写只在一步出现的说明
    }


def historical_matching_flow(expanded=False):
    """7.4 历史设计对照：同一理解/查询端点，中间展开真正的并行支路。"""
    body = node('agent', 15, 135, 200, 82, '理解问题', '只定口径' if expanded else '口径 + 全部写法')
    body += node('agent', 965, 135, 190, 82, '写查询', '关联对照表' if expanded else '手写匹配名称')
    if not expanded:
        body += arrow(225,176,950,176)
        body += note(580,118,['一口气列出所有写法'],size=27)
        body += note(580,285,['输出长、抄错名字、同一规则两种读法'],size=26,color='#AC3615')
        return body
    body += node('tool',255,135,160,82,'编号','全部候选')
    body += node('agent',475,65,220,74,'判断一批','算 / 不算 / 拿不准')
    body += node('agent',475,215,220,74,'判断另一批','算 / 不算 / 拿不准')
    body += note(585,185,['⋮'],size=30)
    body += node('tool',755,135,170,82,'核对、汇总','每个编号一次')
    body += arrow(225,176,245,176)+arrow(425,176,465,102)+arrow(425,176,465,252)
    body += arrow(705,102,745,176)+arrow(705,252,745,176)+arrow(935,176,955,176)
    body += note(585,35,['并行：各批独立判断'],size=26)
    body += note(840,265,['填回原名','写进对照表'],size=23)
    return body


def design_stage_flow(y=160, grow=False):
    """7.3 的职责层草图。主线保持位置，第二步加入准备证据与检查。

    一格是一项职责，并非一次 API 调用；成品实现仍由 product_flow 维护。
    需求依据、走图例子由本节画面组织，不塞进通用流程图。
    """
    stages = [
        (20, 'agent', '理解条件', '模型'),
        (250, 'ctx', '准备证据', '代码取 · 模型判'),
        (480, 'tool', '查询', '模型写 · 代码执行'),
        (710, 'agent', '检查结果', '模型对照原问题'),
        (940, 'agent', '组织回答', '模型依据结果'),
    ]
    body = ''.join(node(role, x, y, 200, 80, title, sub)
                   for i, (x, role, title, sub) in enumerate(stages) if i in (0, 2, 4))
    long_edges = arrow(226, y+40, 470, y+40) + arrow(686, y+40, 930, y+40)
    if not grow:
        return body + long_edges
    body += on(0, 0) + long_edges + '</g>'
    body += on(1)
    body += ''.join(node(role, x, y, 200, 80, title, sub)
                    for i, (x, role, title, sub) in enumerate(stages) if i in (1, 3))
    body += ''.join(arrow(x+204, y+40, x+222, y+40) for x in (20, 250, 480, 710))
    return body + '</g>'


def design_whiteboard_flow(y=350):
    """7.3 初步设计白板：已有对齐步骤扩充职责，回答让位给检查。非运行轨迹。"""
    def label(x, value, sub, role, start=0, end=""):
        return (on(start, end) + f'<g data-role="{role}">'
                + f'<text class="t" x="{x+125}" y="{y+47}" text-anchor="middle" style="font-size:40px">{value}</text>'
                + f'<text class="s" x="{x+125}" y="{y+92}" text-anchor="middle" style="font-size:30px">{sub}</text></g></g>')
    def box(x, role):
        return f'<g data-role="{role}"><rect class="n" x="{x}" y="{y}" width="250" height="110" rx="12"/></g>'
    body = box(20,'agent') + label(20,'理解条件','模型','agent')
    body += box(340,'agent') + label(340,'语义对齐','代码 + 模型','agent',0,1) + label(340,'准备证据','代码 + 模型','agent',2)
    body += box(660,'tool') + label(660,'查询','模型 + 代码','tool')
    for x in [280,600]:
        body += arrow(x,y+55,x+50,y+55)
    body += on(0,2) + arrow(920,y+55,970,y+55) + '</g>'
    body += on(3,cls='dw-added') + box(980,'agent') + label(980,'检查结果','模型','agent') + arrow(920,y+55,970,y+55) + arrow(1240,y+55,1290,y+55) + '</g>'
    body += on(0,tf=['translateX(0px)']*3+['translateX(320px)']*3)
    body += box(980,'agent') + label(980,'组织回答','模型','agent') + '</g>'
    return body


def design_alignment_flow(y=270):
    """SO query 推导：从原三步骨架到增加语义对齐。场景第 1 步展示、第 2 步增长。"""
    body = node('agent',20,y,200,72,'理解条件','模型：用户要什么')
    body += on(1,tf=['translateX(0px)']*2+['translateX(160px)'])
    body += node('tool',480,y,200,72,'查询','模型写 · 代码执行') + '</g>'
    body += node('agent',940,y,200,72,'组织回答','模型依据结果')
    body += on(1,1) + arrow(226,y+36,470,y+36) + arrow(686,y+36,930,y+36) + '</g>'
    body += on(2,cls='dw-added') + node('agent',330,y,200,72,'语义对齐','代码取值 · 模型判断')
    body += arrow(226,y+36,320,y+36) + arrow(540,y+36,630,y+36) + arrow(850,y+36,930,y+36) + '</g>'
    return body


def keyword_design_flow(y=222):
    """G1：交接箭头及其内容随接收节点一起出现。"""
    body = on(1) + node('tool',20,y,200,80,'提取关键词','G1') + '</g>'
    body += on(2) + arrow(226,y+40,470,y+40)
    body += note(345,y+30,['关键词：G1'],size=22,color='#243042')
    body += node('tool',480,y,200,80,'SQL 查询','代码执行')
    body += '</g>'
    body += on(3) + arrow(686,y+40,930,y+40)
    body += note(805,y+30,['查询结果'],size=22,color='#243042')
    body += node('agent',940,y,200,80,'组织回答','模型依据结果') + '</g>'
    return body


def query_approach_flow(literal, keywords, catalog, staged=False):
    """主链路不断；输出具体化，弧线批注只在解释对应方案时出现。"""
    purple, teal, amber = '#5A51D1', '#0B6B5F', '#A8350F'
    def curve(d):
        return '<path class="ln" d="'+d+'" marker-end="url(#x-ar)" style="stroke-width:2.4"/>'
    def value_rows(values):
        rows = []
        for value in values:
            if rows and len(rows[-1])+len(value)+1<=23: rows[-1]+='、'+value
            else: rows.append(value)
        return rows
    key_values=keywords['model_output']['robot_types']
    cat_values=catalog['model_output']['robot_types']
    body = '<g data-role="tool"><rect class="n" x="650" y="35" width="330" height="235" rx="10" style="fill:#fffdf7"/></g>'
    body += note(815,75,['SQL 查询'],size=27,color=teal)
    body += '<path d="M670 88 H960" style="stroke:#c5bfae;stroke-width:1.4"/>'
    body += on(0,0) + note(670,128,['robot_type = so_follower'],anchor='start',size=22,color=purple) + '</g>'
    for step,values in [(1,key_values),(2,cat_values)]:
        rows=value_rows(values)
        assert len(rows)<=3, 'Re-layout actual outputs instead of hiding model values'
        body += on(step,step)+note(670,112,rows,anchor='start',size=23,color=purple)+'</g>'
    unchanged = note(670,203,['摄像头名含 wrist'],anchor='start',size=24,color=amber)
    unchanged += note(670,249,['fps = 30'],anchor='start',size=24,color=teal)
    body += on(0,0)+unchanged+'</g>' + on(1)+'<g opacity=".52" data-query-context="stable">'+unchanged+'</g></g>'
    # 型号条件与模型是当前焦点；输出位置保留，数字绑定对应的真实查询。
    body += arrow(990,145,1025,145)
    body += note(1090,104,['查到的数据集'],size=20,color='#536170')
    for k,count,label in [(0,literal,'单一写法'),(1,keywords['count'],'局部实测'),(2,catalog['count'],'局部实测')]:
        body += on(k,k)+f'<g data-query-result="{k}">'+note(1090,160,[f'{count} 份'],size=35,color='#11652F')
        body += note(1090,200,[label],size=20,color='#536170')+'</g></g>'
    body += on(0,0)+arrow(332,145,638,145)+note(480,128,['提取关键词'],size=23,color='#243042')+'</g>'
    body += on(1)+arrow(332,145,370,145)+arrow(590,145,638,145)+'</g>'
    body += on(1,1)+node('agent',380,105,200,80,'生成型号写法','模型')
    # 讲第二种方案时临时指明实测输出；下一步收起，不与实际候选输入堆叠。
    body += '<g data-query-callout="generated">'+note(350,290,['模型实际输出'],anchor='start',size=23,color='#243042')
    body += note(350,327,['、'.join(key_values)],anchor='start',size=26,color=purple)
    body += curve('M555 295 C635 285 610 210 610 159')+'</g></g>'
    body += on(2)+node('agent',380,105,200,80,'选择匹配写法','模型')
    body += '<g data-query-callout="catalog">'
    body += '<g data-role="ink"><rect class="n" x="330" y="270" width="300" height="100" rx="8" style="fill:#fffdf7"/></g>'
    body += note(350,297,['库里的真实写法'],anchor='start',size=23,color='#243042')
    body += note(350,326,['aloha / so100 /'],anchor='start',size=23,color='#536170')
    body += note(350,355,['bi_so_follower / …'],anchor='start',size=23,color='#536170')
    body += curve('M480 260 C445 237 450 216 475 195')+'</g>'
    body += '<g data-query-callout="verified">'+note(740,340,['未选 so100 / bi_so_follower'],anchor='start',size=23,color=amber)
    body += curve('M730 345 C680 365 645 365 590 355')+'</g></g>'
    if staged:
        # 一种方案先看输入，再看实测输出。旧使用者仍保留原来的三状态。
        import re
        body = re.sub(r'data-on="(\d+)-(\d*)"', lambda m: 'data-on="'+str(int(m[1])*2)+'-'+(str(int(m[2])*2+1) if m[2] else '')+'"', body)
        for k in range(3):
            body = body.replace(f'<g data-query-result="{k}">', f'<g data-query-result="{k}" data-on="{k*2+1}-{k*2+1}">')
        body = body.replace('<g data-query-callout="generated">', '<g data-query-callout="generated" data-on="3-3">')
        body = body.replace('<g data-query-callout="verified">', '<g data-query-callout="verified" data-on="5-5">')
        # SQL 里模型返回的词也要等输出，不能从另一处提前露出。
        for k, values in [(1,key_values),(2,cat_values)]:
            old = on(k*2,k*2+1)+note(670,112,value_rows(values),anchor='start',size=23,color=purple)
            new = on(k*2+1,k*2+1)+note(670,112,value_rows(values),anchor='start',size=23,color=purple)
            body = body.replace(old,new)
    return body


def task_work_flow(y=230, start=2):
    """从人为处理过程归纳职责；依赖关系在下一张架构图再连接。"""
    body = on(start)
    for x,title,sub,role in [(20,'理解要求','目标与条件','agent'),(330,'准备查询依据','真实写法 / 任务原文','ctx'),(640,'查询和计算','筛选 · 计数 · 排序','tool'),(950,'组织回答','结果与来源','agent')]:
        body += node(role,x,y,200,82,title,sub)
    return body+'</g>'


def connected_design_flow(y=50):
    """7.3：已拆出的四项职责按依赖连接，第三状态后插入检查。"""
    def box(x,title,sub,role):
        return (f'<g data-role="{role}"><rect class="n" x="{x}" y="{y}" width="250" height="110" rx="12"/>'
                + note(x+125,y+47,[title],size=40,color='var(--ct)')
                + note(x+125,y+91,[sub],size=34,color='var(--ct)')+'</g>')
    body = box(20,'理解要求','含库内上下文','agent')+box(340,'准备证据','模型 + 代码','ctx')+box(660,'查询','模型 + 代码','tool')
    body += arrow(280,y+55,330,y+55)+arrow(600,y+55,650,y+55)
    body += note(302,y-12,['条件'],size=28,color='#243042')+note(620,y-12,['依据'],size=28,color='#243042')
    body += on(0,2)+arrow(920,y+55,970,y+55)+note(947,y-12,['结果'],size=28,color='#243042')+'</g>'
    body += on(0,tf=['translateX(0px)']*3+['translateX(320px)']*4)+box(980,'组织回答','模型依据结果','agent')+'</g>'
    body += on(3,cls='dw-added')+box(980,'检查结果','模型 + 执行状态','agent')+arrow(920,y+55,970,y+55)+arrow(1240,y+55,1290,y+55)+'</g>'
    return body


def query_pattern_bridge():
    """沿用原桥接页的节点与箭头，按已确认口播对应到相关模式。"""
    body = note(20,65,['预先拆好','固定步骤'],anchor='start',size=25,color='#243042')
    for x,title,sub,role in [(190,'准备条件','模型按步骤处理','agent'),(565,'SQL 查询','代码执行','tool'),(940,'组织回答','模型','agent')]:
        body += node(role,x,30,200,75,title,sub)
    body += arrow(400,67,555,67) + arrow(775,67,930,67)
    body += note(580,141,['串联：前一步的结果交给后一步'],size=24,color='#0B6B5F')
    body += note(20,226,['输出有遗漏','可以怎样改？'],anchor='start',size=24,color='#243042')
    for x,title,sub in [(190,'生成结果','已有型号判断'),(565,'检查结果','指出具体问题'),(940,'反馈修改','带着意见重做')]:
        body += node('agent',x,190,200,75,title,sub)
    body += arrow(400,227,555,227) + arrow(775,227,930,227)
    body += note(580,296,['评估和优化：待尝试的检查与反馈方案'],size=24,color='#A8350F')
    return body


def initial_search_flow(y=88):
    """P3-4真实主干：上下文先给模型；条件形成可包含多次调用。

    对照固定产品 Store.context 与 Workflow.understand/prepare/query/answer。
    检查与回线在后续架构页展开，本图不声称是逐调用日志。
    """
    body = ''
    boxes = [(20,'tool','组装模型输入','代码','问题 + 库内上下文'),
             (255,'ctx','理解与确定条件','模型 + 代码','条件与判断依据'),
             (490,'agent','生成只读 SQL','模型','只读 SQL'),
             (725,'tool','校验并执行','代码 / 数据库','结果 + 执行状态'),
             (960,'agent','组织回答','模型','回答 + 来源')]
    for x,role,title,sub,output in boxes:
        body += node(role,x,y,188,82,title,sub)
        body += note(x+94,y+121,[output],size=21,color='#243042')
        if x != 20: body += arrow(x-37,y+41,x-9,y+41)
    return body


def workflow_design_choices():
    """P3-4 设计推演，非逐调用实录；独立于其他课的成品流程。"""
    from html import escape
    def t(x,y,value,size=25,color='#243042',anchor='start'):
        return f'<text x="{x}" y="{y}" text-anchor="{anchor}" style="font-size:{size}px;fill:{color}">{escape(value)}</text>'
    def e(path,dash=False):
        return '<path class="ln'+(' dash' if dash else '')+'" d="'+path+'" marker-end="url(#x-ar)"/>'
    def n(x,y,title,sub='',role='agent',w=220):
        return node(role,x,y,w,76,title,sub)
    def reason(title,detail,pattern):
        return t(25,32,title,29,'#0B6B5F')+t(25,70,detail,24)+t(1140,32,pattern,21,'#5A51D1','end')
    def chain():
        out=''
        for x,title,sub,role in [(25,'理解要求','用户问题 → 条件','agent'),(320,'生成只读 SQL','条件 → 查询','agent'),(615,'校验并执行','查询 → 真实结果','tool'),(910,'组织回答','结果 + 来源','agent')]:
            out+=n(x,135,title,sub,role)
            if x>25:out+=e(f'M{x-70} 173 Q{x-40} 167 {x-10} 173')
        return out
    frames=[]
    frames.append(reason('后一步需要前一步的输出','先确定条件，才能查询；先拿到结果，才能回答','串联 · Prompt chaining')+chain()+t(580,310,'每一步任务明确，交出的结果可以分别核对',28,anchor='middle'))
    frames.append(reason('形成条件之前，先提供真实依据','SO 系列：模型需要知道库里实际怎样写','上下文与分工')+chain()+n(25,285,'取真实写法','代码读取库内取值','tool',270)+e('M160 275 C260 250 270 235 160 220')+t(345,320,'用户要求 + 字段含义 + 真实取值',27)+t(345,360,'代码取数；模型判断哪些符合要求',25))
    frames.append(reason('任务动作藏在原文中，需要增加语义判断','“把毛巾对折” 与 “把锅放到已折好的毛巾上”','拆清步骤与交接')+n(25,150,'取相关原文','代码保留数据集对应','tool',270)+n(440,150,'判断任务动作','模型：按要求逐条判断','agent',270)+n(855,150,'关联回数据集','代码：编号 → 数据集','tool',270)+e('M305 188 Q360 182 430 188')+e('M720 188 Q775 182 845 188')+t(365,265,'原文 + 编号',23,anchor='middle')+t(780,265,'编号 + 判断',23,anchor='middle')+t(580,340,'查询使用：任务判断 + 帧率等条件',28,anchor='middle'))
    route=reason('只有涉及任务动作，才进入原文判断','下载量查询不需要承担任务判断的处理','按需分支 · Routing')
    route+=n(25,180,'理解要求','识别有无任务条件')+n(440,95,'任务原文判断','叠毛巾 + 30 fps',w=270)+n(440,270,'直接查询条件','下载量最高的三个','tool',270)+n(905,180,'生成查询','使用所需条件')
    route+=e('M255 218 C330 220 330 132 430 132')+e('M255 218 C330 218 330 307 430 307')+e('M720 132 C815 132 810 218 895 218')+e('M720 307 C810 307 810 218 895 218')+t(310,120,'有任务条件',21)+t(310,355,'无任务条件',21)
    frames.append(route)
    par=reason('原文能独立判断，才考虑并行','候选设计：原文少时，一次调用即可','并行 · Parallelization')
    par+=n(25,180,'分配原文','同一判断要求','tool')+n(430,100,'一批原文','独立判断')+n(430,265,'另一批原文','独立判断')+n(895,180,'汇总判断','完成后才能查询','tool')+e('M255 218 C325 218 325 138 420 138')+e('M255 218 C325 218 325 303 420 303')+e('M660 138 C775 138 775 218 885 218')+e('M660 303 C775 303 775 218 885 218')+t(580,395,'是否采用：看处理量、调用限制与等待时间',25,anchor='middle')
    frames.append(par)
    gate=reason('格式可用、SQL 只读，才能继续执行','程序检查明确约束；不合格输出先拦住','串联中的程序关卡')+n(25,150,'生成 SQL','模型')+n(440,150,'代码校验','只读限制 / 格式','tool')+n(895,150,'数据库执行','实际查询结果','tool')+e('M255 188 Q330 182 430 188')+e('M670 188 Q775 182 885 188')+t(780,160,'通过',22,anchor='middle')+e('M550 236 V300 H135 V236')+t(360,340,'不通过：带具体错误返回修改',26,anchor='middle')
    frames.append(gate)
    feedback=reason('执行成功以后，还要核对是否满足要求','例：用户要 30 fps，SQL 却漏用了帧率条件','评估与优化 · Evaluator-optimizer')+n(25,160,'生成并执行查询','得到真实结果',w=270)+n(440,160,'模型检查','对照要求、条件与结果',w=270)+n(905,160,'组织回答','有依据的结果')+e('M305 198 Q365 192 430 198')+e('M720 198 Q810 192 895 198')+e('M575 246 V300 H160 V246')+t(365,345,'具体意见：补上 30 fps 条件，再查再检查',24,anchor='middle')+t(580,395,'SQL 报错另按执行错误修复；重做均设次数上限',23,anchor='middle')
    frames.append(feedback)
    end=reason('正常路径与结束方式一起设计','缺信息、范围外、没有结果、达到上限，各自说明','产品交付要求')
    end+=n(25,150,'检查当前状态','代码 + 模型','tool',240)
    for y,title,sub in [(100,'完整可答','结果 + 来源'),(245,'部分可答','已有结果 + 缺少的信息')]:
        end+=n(440,y,title,sub,'agent',300)+e(f'M275 188 C350 188 350 {y+38} 430 {y+38}')
    end+=n(865,150,'说明并结束','范围外 / 无结果 / 达上限','tool',280)+e('M275 188 C340 365 820 365 855 188')
    end+=t(580,410,'完整设计：分工、交接、检查与出口',26,anchor='middle')
    frames.append(end)
    return ''.join(on(i,i)+frame+'</g>' for i,frame in enumerate(frames))
