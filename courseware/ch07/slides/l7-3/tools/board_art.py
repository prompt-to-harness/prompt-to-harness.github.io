"""7.2 的板书图形。教学对象用轮廓辨认，文字和代码独立于手绘滤镜。"""


def at(x, y, w, text, classes='', style=''):
    names = ' '.join('wb-' + word for word in classes.split())
    return (f'<div class="wb-at {names}" style="left:{x}px;top:{y}px;width:{w}px;{style}">'
            f'{text}</div>')


def key(text):
    return f'<span class="wb-key">{text}</span>'


def ink(x, y, w, h, paths, view=None):
    box = view or f'0 0 {w} {h}'
    return (f'<svg class="wb-ink" style="left:{x}px;top:{y}px" width="{w}" height="{h}" '
            f'viewBox="{box}" aria-hidden="true"><g class="wb-pencil">{paths}</g></svg>')


def lines(paths):
    return ink(0, 0, 1168, 400, paths)


def arrow(x, y, width):
    return ink(x, y - 13, width, 26, f'<path d="M0 13Q{width // 2} 11 {width} 13m-13-10 13 10-13 10"/>')


def sheet(x, y, w, h, stack=False, tint='#fffdf8'):
    back = ''
    if stack:
        for dx, dy, color in [(24, -19, '#e7e2d5'), (12, -9, '#fffdf8')]:
            back += (f'<rect x="{dx}" y="{dy}" width="{w}" height="{h}" rx="10" '
                     f'fill="{color}" stroke="#958b77" transform="rotate({dx/16} {w/2} {h/2})"/>')
    return ink(x, y, w, h, f'<g stroke-width="2.3">{back}'
               f'<rect width="{w}" height="{h}" rx="11" fill="{tint}"/></g>')


PICTURES = {
    'spec': """
      <path d="M17 6H65L82 24V85H17Z" fill="#fffdfa"/><path d="M65 7V24H82M29 24H50M29 38H68M29 50H59M29 62H50"/>
      <g transform="rotate(35 72 57)"><path d="M65 27H78V74L71 86L65 74Z" fill="#ffdf87"/>
      <path d="M65 36H78M65 73H78M71 83V86"/></g>""",
    'app': """
      <rect x="5" y="12" width="90" height="60" rx="7" fill="#fffdfa"/>
      <path d="M5 26H94M16 19H17M25 19H26M34 19H35M50 73V81M29 82H71"/>
      <circle cx="46" cy="45" r="12" fill="#cef0e8"/><path d="M56 54L65 63" stroke-width="5"/>""",
    'chart': """
      <path d="M15 9V76H95"/><path d="M26 66V51H39V66M51 66V33H64V66M76 66V40H89V66" fill="#b9ded6"/>
      <path d="M24 36L52 17L79 23L96 6M86 6H96V16" stroke="#0b6b5f" stroke-width="4"/>""",
}


def icon(name, x, y, size=100):
    return ink(x, y, size, round(size*.9), PICTURES[name], '0 0 100 90')


def arm():
    return """<svg class="wb-ink" aria-hidden="true" style="left:0;top:104px" width="223" height="244" viewBox="0 0 223 244">
<g class="wb-pencil">
<path d="M6 225 Q118 223 214 225" stroke-width="2.7"/>
<path d="M98 43 Q137 42 164 85L153 101Q127 71 84 65Z" fill="#fffdfa"/>
<path d="M38 138 L68 46 Q79 27 98 37 Q110 46 103 61L74 152 Z" fill="#fdfbf3"/>
<path d="M86 77 L64 128" stroke="#b6b0a1" stroke-width="7"/>
<circle cx="87" cy="50" r="22" fill="#fffdfa"/><circle cx="87" cy="50" r="9" fill="#243042"/>
<path d="M133 63 L136 51 L169 75 L160 88" fill="#243042"/>
<path d="M126 74 L154 96 L164 83" stroke-width="2.3"/>
<g transform="rotate(10 161 94)"><rect x="140" y="78" width="44" height="27" rx="9" fill="#243042"/><path d="M151 105 L140 119 L148 134 L153 131 L149 119 L157 108 M173 105L184 119L175 134L170 131L175 120 L167 108" fill="#fffdfa"/><path d="M153 92H171" stroke="#e8e6d9" stroke-width="3.5"/></g>
<path d="M37 182L29 153Q26 127 52 122Q78 118 81 143 L77 182Z" fill="#fffdfa"/>
<circle cx="54" cy="145" r="12" fill="#b7dcd4"/><circle cx="54" cy="145" r="4" fill="#243042"/>
<path d="M26 177 H81L86 188H21Z" fill="#243042"/><path d="M22 189L16 215 H93L86 188Z" fill="#fffdfa"/><path d="M10 215H98V224H10Z" fill="#243042"/><path d="M35 202H60" stroke-width="4"/>
<path d="M108 202H197C211 202 215 221 200 224H107Q97 213 108 202Z" fill="#6abbb1"/>
<path d="M197 212H109M182 204v18M175 203v18" stroke="#174e4c" stroke-width="2"/>
<path d="M201 181Q208 188 202 202H111Q94 191 109 181Z" fill="#e8f3ed"/>
<path d="M112 191H204M130 182v18M136 182v18" stroke-width="2"/>
<path d="M113 181Q119 155 146 134Q165 156 197 169Q205 175 202 181Z" fill="#80cbc2"/>
<path d="M122 179Q132 159 146 135M131 180Q138 161 147 136M147 135Q146 153 170 168" stroke-width="1.8"/>
<path d="M191 137l11-5M193 150l14 5M121 124l-9-5" stroke="#0f8a7a" stroke-width="3.4"/>
</g></svg>"""
