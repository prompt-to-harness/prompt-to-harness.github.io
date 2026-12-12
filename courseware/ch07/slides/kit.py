"""第 7 课 PPT 草稿共用：沿用第 3 章的 lessonkit（页面登记与输出），只换章名。

草稿放在讨论板目录下，不进 courseware/，所以不会发布到 Pages；定稿后再搬进 courseware/ch07/。
画法约定：图用页内 SVG，颜色只用 data-role（parts.css 里的语义色），框和箭头加 parts.js 提供的 #p-rough 手绘抖动。
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "courseware" / "ch03" / "tools"))
import lessonkit  # noqa: E402

lessonkit.CHAPTER = "第 7 课 · Workflow（PPT 草稿）"
Lesson, ref, teach = lessonkit.Lesson, lessonkit.ref, lessonkit.teach

# 页内 SVG 的公用样式：节点取所在 data-role 的颜色，文字用课件字体
SVG_STYLE = (
    "<style>"
    ".x-svg{display:block;width:100%;height:auto;overflow:visible}"
    ".x-svg text{font-family:var(--p-body);fill:var(--p-ink);font-size:20px}"
    ".x-svg .t{font-family:var(--p-title);font-size:26px;fill:var(--ct,#243042)}"
    ".x-svg .s{font-size:18px;fill:var(--p-muted)}"
    ".x-svg .m{font-family:'Course Mono',monospace;font-size:19px;fill:var(--ct,#243042)}"
    ".x-svg [data-role]>.n{fill:var(--cl);stroke:var(--c);stroke-width:2.5;filter:url(#p-rough)}"
    ".x-svg [data-role]>text{fill:var(--ct)}"
    ".x-svg .ring{fill:none;stroke:var(--c);stroke-width:2.5;stroke-dasharray:10 7;filter:url(#p-rough)}"
    ".x-svg .ln{fill:none;stroke:#243042;stroke-width:2.5;stroke-linecap:round}"
    ".x-svg .dash{stroke-dasharray:7 6}"
    "</style>"
)

# 每个 SVG 自带箭头定义：演示模式下其他页是隐藏的，引用别页里的 marker 会不显示
ARROW = (
    '<defs><marker id="{id}" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="8" markerHeight="8" orient="auto-start-reverse">'
    '<path d="M1 1L11 6L1 11z" fill="#243042"/></marker></defs>'
)
_count = [0]


def svg(h, body, label):
    """body 里的箭头写 marker-end="url(#x-ar)"，这里换成本 SVG 专用的 id。"""
    _count[0] += 1
    mid = f"x-ar{_count[0]}"
    body = body.replace("url(#x-ar)", f"url(#{mid})")
    return f'{SVG_STYLE}<svg class="x-svg" viewBox="0 0 1168 {h}" role="img" aria-label="{label}">{ARROW.format(id=mid)}{body}</svg>'


def node(role, x, y, w, h, title, sub="", cls="t"):
    """带标题（和可选副标题）的圆角框；颜色取 role 的语义色。"""
    ty = y + h / 2 - (12 if sub else 0)
    sub_t = f'<text class="s" x="{x + w / 2}" y="{ty + 30}" text-anchor="middle" dominant-baseline="central" style="fill:var(--ct)">{sub}</text>' if sub else ""
    return (f'<g data-role="{role}"><rect class="n" x="{x}" y="{y}" width="{w}" height="{h}" rx="12"/>'
            f'<text class="{cls}" x="{x + w / 2}" y="{ty}" text-anchor="middle" dominant-baseline="central">{title}</text>{sub_t}</g>')


def pill(role, x, y, w, text, h=46):
    return (f'<g data-role="{role}"><rect class="n" x="{x}" y="{y}" width="{w}" height="{h}" rx="{h / 2}"/>'
            f'<text x="{x + w / 2}" y="{y + h / 2}" text-anchor="middle" dominant-baseline="central">{text}</text></g>')
