from html import escape
from kit import node, svg
from flow import on
CSS = '''<style>
.dw-reading-frames{display:none}body[data-mode=scroll] .dw-reading-frames{display:block}body[data-mode=scroll] .dw{display:none}
.dw-reading-frames figure{margin:24px 0}.dw-reading-frames figcaption{font-weight:700;margin-bottom:12px}.dw-reading-frames svg{width:100%;overflow:hidden}
.dw-reading-frames text{font-family:var(--p-body)}.dw-reading-frames .head{font-family:var(--p-title)}.dw-reading-frames .strong{font-weight:700}.dw-reading-frames .quiet{fill:var(--p-muted)}.dw-reading-frames .mono{font-family:'Course Mono',monospace}.dw-reading-frames .detail-line{fill:none;stroke:#8e95a2;stroke-width:2;stroke-dasharray:8 8}
.dw-reading-frames .dw-paper{fill:#fffdf7;stroke:#243042;stroke-width:2}.dw-reading-frames .dw-rule{stroke:#c7c2b5;fill:none}
.dw-query-jumps{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 20px}.dw-query-jumps button{font:inherit;padding:6px 12px;border:1px solid #8e95a2;background:#fffdf7;border-radius:5px}.dw-record{scroll-margin-top:70px}.dw{position:relative}.dw svg{overflow:hidden;width:100%;height:auto}.dw .x-off{display:none}
.dw text{font-family:var(--p-body)}.dw .t,.dw .head{font-family:var(--p-title);font-weight:400}
.dw .t{font-size:26px}.dw .s{font-size:19px}.dw .mono{font-family:'Course Mono',monospace}
.dw .quiet{fill:var(--p-muted)}.dw .strong{font-weight:700}.dw-static .x-full-btn{display:none}
.dw .dw-paper{fill:#fffdf7;stroke:var(--c,#243042);stroke-width:2;filter:url(#p-rough)}
.dw .dw-rule{fill:none;stroke:#c7c2b5;stroke-width:1.5}.dw .dw-action{fill:none;stroke:#243042;stroke-width:2.5;stroke-linecap:round}
.dw [data-tf],.dw [data-cams]{transform-box:view-box;transform-origin:0 0}
.dw.x-ready [data-tf]{transition:transform .7s ease}
.dw-board{overflow:hidden}.dw-board .x-off{display:inline;opacity:0;pointer-events:none}
.dw-board.x-ready [data-on]{transition:opacity .35s ease,transform .8s ease}
.dw-board.x-ready [data-cams]{transition:transform .8s ease,opacity .35s ease}
.dw-board .detail-line{fill:none;stroke:#8e95a2;stroke-width:2;stroke-dasharray:8 8}
.flow-focus [data-flow-part]{opacity:.22}.flow-focus [data-flow-part="model-return"],.flow-focus [data-flow-part="answer-exit"],.flow-focus [data-flow-part="understand"],.flow-focus [data-flow-part="check"],.flow-focus [data-flow-part="answer"]{opacity:1}
.dw-read{display:none}body[data-mode=scroll] .dw-read{display:block;font-size:20px;line-height:1.8}
:is(.dw,.dw-reading-frames) .dw-record-body{font:21px/1.4 'Course Sans',sans-serif;box-sizing:border-box;color:#243042}
:is(.dw,.dw-reading-frames) .dw-record-body code{font:20px/1.4 'Course Mono',monospace;overflow-wrap:anywhere}
:is(.dw,.dw-reading-frames) .dw-record-body .field{display:grid;grid-template-columns:172px 1fr;gap:14px;border-bottom:1px solid #dcd8cc;padding:4px 0}
:is(.dw,.dw-reading-frames) .dw-record-body .key{overflow-wrap:anywhere;color:#737a86;font:18px/1.65 'Course Mono',monospace}
:is(.dw,.dw-reading-frames) .dw-record-body .focus{background:#fff1bf}:is(.dw,.dw-reading-frames) .dw-record-body .answer{font-size:30px;font-weight:700}
:is(.dw,.dw-reading-frames) .dw-record-body ol{margin:3px 0;padding-left:28px}:is(.dw,.dw-reading-frames) .dw-record-body li{padding:3px 0}
:is(.dw,.dw-reading-frames) .dw-record-body p{margin:0}:is(.dw,.dw-reading-frames) .dw-record-body .annotated{grid-template-columns:125px 620px 1fr;gap:18px}:is(.dw,.dw-reading-frames) .dw-record-body .anno{border-left:2px solid #8e95a2;padding-left:22px;font-size:23px;font-weight:700;align-self:center}:is(.dw,.dw-reading-frames) .dw-record-body .answer-value{font-size:32px;font-weight:700}:is(.dw,.dw-reading-frames) .dw-record-body .small{font-size:18px;color:#606978}
.dw-eval-records>summary{position:absolute;right:0;bottom:0}.dw-record>summary{display:block;white-space:normal;font-size:20px;padding:8px}
.dw-record pre{font:20px/1.6 'Course Mono',monospace;white-space:pre-wrap;overflow-wrap:anywhere;max-width:100%}
body[data-mode=scroll] .dw-eval-records>summary{position:static}
@media(prefers-reduced-motion:reduce){.dw.x-ready [data-on],.dw.x-ready [data-tf],.dw.x-ready [data-cams]{transition:none!important}}
</style>'''


def text(x, y, value, size=24, cls='', anchor='start', color=None):
    color = f';fill:{color}' if color else ''
    return f'<text class="{cls}" x="{x}" y="{y}" text-anchor="{anchor}" style="font-size:{size}px{color}">{escape(str(value))}</text>'


def lines(x, y, values, size=24, cls='', gap=34, **kwargs):
    return ''.join(text(x, y + i * gap, v, size, cls, **kwargs) for i, v in enumerate(values))


def edge(x, y, xx, yy):
    return f'<path class="ln" d="M{x} {y} Q{(x+xx)/2+2} {(y+yy)/2+2} {xx} {yy}" marker-end="url(#x-ar)"/>'


def path(d, cls='ln', arrow=True):
    return f'<path class="{cls}" d="{d}"' + (' marker-end="url(#x-ar)"' if arrow else '') + '/>'


def box(x, y, w, title, sub='', role='agent', h=76):
    return node(role, x, y, w, h, title, sub)


def state(k, body, last=''):
    return on(k, last) + body + '</g>'


def canvas(body, label, height=370, board=False, *, cls=''):
    layout = 'dw-board' if board else 'dw-static'
    classes = f'x-canvas dw {layout} {cls}'.rstrip()
    return CSS + f'<div class="{classes}">' + svg(height, body, label) + '</div>'


def foreign(x, y, w, h, body):
    return f'<foreignObject x="{x}" y="{y}" width="{w}" height="{h}"><div xmlns="http://www.w3.org/1999/xhtml" class="dw-record-body">{body}</div></foreignObject>'


def underline(x, y, w):
    return f'<path class="ln" d="M{x} {y} Q{x+w/2} {y+3} {x+w} {y+1}"/>'


def speech(x, y, w, h, content, size=29):
    """用户原话有归属；沿用 7.2 的气泡，不仿造聊天应用。"""
    outline = f'M16 0 H{w-16} Q{w} 0 {w} 16 V{h-16} Q{w} {h} {w-16} {h} H60 L38 {h+19} L42 {h} H16 Q0 {h} 0 {h-16} V16 Q0 0 16 0Z'
    return (f'<g transform="translate({x} {y})"><path class="dw-paper" d="{outline}"/>'
            + text(24, h/2+size*.35, content, size, 'strong') + '</g>')


def database(x, y, w=260, h=110):
    """库是取数据的对象，查询动作与处理者就地标注。"""
    shape = f'M0 20 C0 -6 {w} -6 {w} 20 V{h-20} C{w} {h+6} 0 {h+6} 0 {h-20}Z'
    return (f'<g transform="translate({x} {y})"><g data-role="tool"><path class="n" d="{shape}"/>'
            + f'<path d="M0 20 C0 46 {w} 46 {w} 20" style="fill:none;stroke:var(--c);stroke-width:2"/>'
            + text(w/2, 64, '查库', 29, 'head', 'middle')
            + text(w/2, 92, '代码：条件 → 结果', 20, '', 'middle') + '</g></g>')


def person(x, y, label=''):
    body = (f'<g data-role="us"><circle class="n" cx="{x}" cy="{y}" r="20" style="fill:#243042"/>'
            f'<rect class="n" x="{x-24}" y="{y+24}" width="48" height="40" rx="18" style="fill:#243042"/></g>')
    return body + (text(x, y+82, label, 18, 'quiet', 'middle') if label else '')


def dashed(x, y, w, h, role='ink'):
    return f'<g data-role="{role}"><rect class="n" x="{x}" y="{y}" width="{w}" height="{h}" rx="12" style="stroke-dasharray:9 6;fill:#fffdf7"/></g>'


def cells(x, y, n, role='ok', w=22, h=16, gap=4):
    return ''.join(
        f'<g data-role="{role}"><rect class="n" x="{x+i*(w+gap):.1f}" y="{y}" width="{w}" height="{h}" rx="3"/></g>'
        for i in range(n))


def paper(x, y, w, h, title, body, role='ctx', stack=False):
    """文件轮廓只表示材料；正文才说明它包含什么。"""
    s = f'<g transform="translate({x} {y})"><g data-role="{role}">'
    if stack:
        s += f'<rect class="dw-paper" x="12" y="-12" width="{w}" height="{h}" rx="6"/>'
        s += f'<rect class="dw-paper" x="6" y="-6" width="{w}" height="{h}" rx="6"/>'
    s += f'<path class="dw-paper" d="M0 0 H{w-28} L{w} 28 V{h} H0Z"/>'
    s += f'<path class="dw-rule" d="M{w-28} 0 V28 H{w}"/>'
    s += '</g>' + text(22, 42, title, 29, 'head')
    s += f'<path class="dw-rule" d="M20 61 H{w-20}"/>' + body + '</g>'
    return s
