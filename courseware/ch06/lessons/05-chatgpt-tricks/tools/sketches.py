"""6.5 的四步图、票据与工作流图元。坐标沿用 1280 × 720 课件画布。"""
import base64
import math
import struct
from html import escape
from pathlib import Path

navy = '#243042'
key = '#5A51D1'
teal = '#0B6B5F'
red = '#AC3615'
sage = '#15803D'
brown = '#756647'
shade = '#656E7B'
pale = '#FFF1BF'
white = '#FFFEFA'


def tx(x, y, s, n=30, c=navy, anchor='middle', w=600, hand=False):
    return f'''<text x="{x}" y="{y}" fill="{c}" font-size="{n}" font-weight="{w}" text-anchor="{anchor}" class="{('hand' if hand else '')}">{escape(s)}</text>'''


def line(d, c=navy, n=3, fill='none', more=''):
    return f'<path d="{d}" stroke="{c}" stroke-width="{n}" fill="{fill}" stroke-linejoin="round" stroke-linecap="round" {more}/>'


def rect(x, y, w, h, fill=white, stroke='none', r=8, n=2):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}" stroke="{stroke}" stroke-width="{n}" rx="{r}"/>'


def arr(x, y, X, Y, c=navy, dash=False):
    a = math.atan2(Y - y, X - x)
    def t(r):
        return f'{X - 15 * math.cos(a + r):.1f} {Y - 15 * math.sin(a + r):.1f}'
    return line(f'M{x} {y} L{X} {Y}', c, 3.5, 'none', 'stroke-dasharray="7 8"' if dash else 'class="flow-arrow" pathLength="1"') + line(f'M{t(0.56)} L{X} {Y} L{t(-0.56)}', c, 4)


def g(s, x=0, y=0, k=1, rot=0):
    return f'<g transform="translate({x} {y}) rotate({rot}) scale({k})">{s}</g>'


def cir(x, y, r, c='none', stroke=navy, n=3):
    return f'<circle cx="{x}" cy="{y}" r="{r}" stroke="{stroke}" stroke-width="{n}" fill="{c}"/>'


def tick(x, y, k=1):
    return g(cir(0, 0, 25, '#E3F2E6', sage) + line('M-13 0l9 10 18 -22', sage, 5), x, y, k)


def stop(x, y, k=1):
    return g(cir(0, 0, 32, '#FCE6DD', red, 4) + line('M-15 0H15', red, 8), x, y, k)


def tag(x, y, s, c=navy, bg=pale, n=30):
    w = len(s) * n + 34
    return line(f'M{x - w / 2} {y - 7}l{w} -5', bg, n + 11) + tx(x, y, s, n, c, hand=True)


def icon(kind, x, y, k=1, rot=0):
    p = ''
    if kind == 'bill':
        p = (
            line('M-96 -62L95 -60 96 61 -94 64Z', brown, 2.7, white)
            + line('M-81 -19H80M-80 -10H81M-79 19H81M-46 -18V19M33 -19V19', brown, 1.6)
            + tx(0, -30, '发 票', 23, brown, hand=True)
            + line('M-78 36H-21M-78 47H-39M25 36H77', brown, 2)
            + cir(51, 26, 25, 'none', '#C16349', 2.8)
            + cir(51, 26, 19, 'none', '#C16349', 1.1)
        )
    elif kind == 'stack':
        # 后两张只露出纸边，票面信息画在最上面一张。
        paper = line('M-96 -62L95 -60 96 61 -94 64Z', brown, 2.7, white)
        p = g(paper, -14, -16, 1, -9) + g(paper, 7, -4, 1, 4) + icon('bill', -2, 14, 1, -2)
    elif kind == 'list' or kind == 'report':
        p = (
            line('M-72 -88L48 -88 72 -65 72 88 -72 88Z', brown, 3, white)
            + line('M48 -88V-65H72', brown, 2)
            + tx(-48, -42, '清单' if kind == 'list' else '报 告', 26, navy, 'start', hand=True)
        )
        for i in range(3):
            yy = -14 + 28 * i
            p += line(f'M-18 {yy}h65', brown, 3) + line(f'M-49 {yy}l6 6 10 -13', sage, 3)
    elif kind == 'folder':
        p = (
            line('M-100 66V-67H-27L-8 -46H96V66Z', brown, 3, '#E0C688')
            + icon('bill', 0, -8, 0.82, -4)
            + line('M-100 66L-89 -23H111L96 66Z', brown, 3, '#F6D895')
            + line('M-66 2H-21', brown, 5)
        )
    elif kind == 'upload' or kind == 'download':
        p = (
            line('M-79 25v35H76V26', teal, 6)
            + g(line('M0 15V-73M-33 -40L0 -74 33 -40', teal, 7), 0, -36 if kind == 'download' else -5, 1, 180 if kind == 'download' else 0)
        )
    elif kind == 'glass':
        p = (
            cir(-13, -15, 53, '#E0F3EF', teal, 6)
            + line('M27 25L70 68', teal, 14)
            + line('M-37 -14l17 16 30 -35', teal, 6)
        )
    elif kind == 'lock':
        p = (
            line('M-38 -10V-37A38 38 0 0 1 38 -37V-12', red, 8)
            + rect(-63, -16, 126, 89, '#FCE6DD', red, 13, 4)
            + cir(0, 20, 10, red, red)
            + line('M0 22V46', red, 8)
        )
    elif kind == 'ai':
        p = (
            rect(-78, -53, 156, 114, '#EDEBFB', key, 26, 4)
            + line('M0 -53V-72', key, 4)
            + cir(0, -78, 9, '#ABA6E9', key)
            + cir(-28, -2, 8, key, key)
            + cir(28, -2, 8, key, key)
            + line('M-13 24q13 9 26 0', key, 4)
        )
    else:
        raise ValueError(kind)
    return g(p, x, y, k, rot)


def label(x, y, s, c=teal, n=24):
    return tx(x, y, s, n, c, 'start')


def head(x, y, s, size=33, c=navy):
    return tx(x, y, s, size, c, 'start', hand=True)


def mid(x, y, s, size=23, c=shade):
    return tx(x, y, s, size, c, w=500)


def blurb(x, y, s, size=24, c=shade):
    return tx(x, y, s, size, c, 'start', 500)


def target(x, y):
    return g(cir(0, 0, 59, '#FFFEFA', teal, 4) + cir(0, 0, 37, '#E0F3EF', teal, 3) + cir(0, 0, 13, teal, teal) + line('M2 -2L62 -62l-1 -20 -20 20v18h18l20 -20 -18 1', navy, 4, white), x, y)


def split(x, y):
    return g(line('M0 -20V-5M-66 28V-5H66V28M0 -5V28', brown, 4) + rect(-35, -65, 70, 45, '#F6D895', brown, 9, 3) + ''.join((rect(i - 22, 28, 44, 43, white, brown, 7, 3) for i in [-66, 0, 66])), x, y)


def stamp(x, y):
    return g(line('M-57 -64H56V65H-57Z', brown, 3, white) + line('M-36 -37H27M-36 -15H10M-36 7H27M-36 29H-13', brown, 4) + tick(47, 37, 1.42), x, y)


def route(icons, subs):
    s = ''
    for (j, (x, t, im, a, b)) in enumerate(zip([192, 488, 784, 1080], ['想做什么', '不想做什么', '拆解需求', '一步步做完'], icons, subs[0], subs[1])):
        s += im + tx(x, 399, t, 34, navy, hand=True) + mid(x, 448, a, 23) + mid(x, 487, b, 23)
        if j != 3:
            s += arr(x + 101, 292, x + 186, 292, shade)
    return s


def node(x, kind, keyname, name, result):
    return (
        icon(kind, x, 365, 0.5)
        + tx(x, 286, keyname, 21, key)
        + tx(x, 470, name, 29, navy, hand=True)
        + tx(x, 510, result, 21, shade, w=500)
    )


def img(name, alt, x, y, width):
    """原图按宽度缩放，使用 PNG 自身的纵横比。"""
    return (f'<image href="external/{name}" x="{x}" y="{y}" width="{width}" '
            f'aria-label="{escape(alt)}" role="img"/>')


def inline_png(name, alt, x, y, *, width=None):
    """让小图随课件加载，默认用原尺寸，指定宽度时等比例缩放。"""
    png = (Path(__file__).resolve().parents[1] / 'external' / name).read_bytes()
    original_width, height = struct.unpack('>II', png[16:24])
    if width is None:
        width = original_width
    else:
        height = round(height * width / original_width, 2)
    encoded = base64.b64encode(png).decode('ascii')
    return (f'<image href="data:image/png;base64,{encoded}" x="{x}" y="{y}" '
            f'width="{width}" height="{height}" aria-label="{escape(alt)}" role="img"/>')
