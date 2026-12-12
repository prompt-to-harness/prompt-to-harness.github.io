"""6.5 手绘图。物件可以组合，说明和展开顺序由页面决定。"""


def sketch(art):
    return (f'<svg class="tip-art" viewBox="0 0 240 170" aria-hidden="true" fill="none" '
            f'stroke="#354d67" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">{art}</svg>')


def place(art, x, y, scale):
    return f'<g transform="translate({x} {y}) scale({scale})">{art}</g>'


CHAT = """
<g transform="rotate(-5 104 70)" stroke="#4b80b9">
 <path fill="#e0edff" d="M41 22h111q13 0 13 13v48q0 13-13 13H84l-26 20 4-20H41q-13 0-13-13V35q0-13 13-13Z"/>
 <path stroke-width="6" d="M50 46h86M50 64h59"/>
</g>
<g transform="rotate(5 165 110)" stroke="#208572">
 <path fill="#e5f8ef" d="M114 72h85q13 0 13 13v38q0 12-13 12h-10l4 18-28-18h-51q-13 0-13-12V85q0-13 13-13Z"/>
 <path stroke-width="10" d="M132 105h1m22 0h1m22 0h1"/>
</g>"""
PAPER = """
<g transform="rotate(-10 111 88)" stroke="#4986bf">
 <rect x="55" y="25" width="110" height="130" rx="7" fill="#d5e8ff"/>
 <g transform="rotate(12 126 80)">
  <rect x="72" y="13" width="109" height="135" rx="7" fill="white"/>
  <path d="M91 37h45" stroke-width="8"/>
  <path d="M91 60h71m-71 18h52m-52 18h69m-69 18h46" stroke="#a6c4e9" stroke-width="5"/>
 </g>
</g>"""
FOLDER = """
<path d="M30 139L23 46Q23 34 34 34H90L108 51H194L197 138Z" fill="#f5c76b" stroke="#a46722"/>
""" + place(PAPER, 47, -4, .85) + """
<path d="M31 142L46 78Q47 70 58 70H213L195 143Q194 151 182 151H41Q30 151 31 142Z" stroke="#a46722" fill="#ffe4a3"/>
<path d="M71 95h55" stroke="#be812e" stroke-width="6"/>"""
CHECK = """
<g transform="rotate(7 120 88)" stroke="#218775">
 <rect x="62" y="20" width="116" height="132" rx="9" fill="#effbf6"/>
 <rect x="94" y="12" width="50" height="16" rx="5" fill="#218775"/>
 <path d="M79 55l6 6 12-15M79 87l6 6 12-15M79 119l6 6 12-15" stroke-width="5"/>
 <path d="M111 55h46m-46 32h39m-39 32h44" stroke="#87bbae" stroke-width="6"/>
</g>"""
WINDOW = """
<rect x="22" y="22" width="192" height="124" rx="9" fill="white"/>
<path d="M23 48h190M40 35h.5m13 0h.5m13 0h.5" stroke-width="5"/>"""
CODE = WINDOW + """
<path d="M46 71h28m-8 21h53m-73 22h21" stroke="#9267b3" stroke-width="7"/>
<path d="M88 71h69m-76 43h31" stroke="#3587b7" stroke-width="7"/>
<path d="M132 92h48m-53 22h33" stroke="#198874" stroke-width="7"/>"""
DESK = place(CODE, 12, -9, .9) + """
<path d="M106 123l-6 22h41l-7-22M82 146h76" fill="#d2e4f0" stroke-width="4"/>"""
PHONE = """
<g transform="rotate(8 120 84)">
 <rect x="76" y="9" width="88" height="151" rx="14" fill="#fff"/>
 <path d="M104 20h32M109 149h22" stroke-width="5"/>
 <rect x="87" y="40" width="66" height="41" rx="5" fill="#d9eaff" stroke="#5284bd"/>
 <path d="M97 54h36m-36 12h23" stroke="#5284bd" stroke-width="4"/>
 <path d="M91 101h57" stroke="#cbe5db" stroke-width="9"/>
 <path d="M91 101h33" stroke="#218775" stroke-width="9"/>
</g>
<path d="M180 35q14 7 14 23m-9-38q24 10 25 39" stroke="#bf651a" stroke-width="5"/>"""
CLOCK = """
<g stroke="#a55e24" transform="rotate(-7 120 83)">
 <path d="M83 133l-12 18m84-18 12 18M119 15v13M110 14h18" stroke-width="6"/>
 <path d="M55 57Q43 11 90 21Zm130 0q12-46-35-36Z" fill="#ffd582"/>
 <circle cx="120" cy="87" r="59" fill="#fff3d8" stroke-width="4"/>
 <path d="M120 39v6m0 84v6M72 87h6m84 0h6" stroke-width="4"/>
 <path d="M120 54v33H92" stroke-width="6"/>
</g>"""
ERROR = WINDOW + """
<path d="M48 73l13 11-13 11m25 1h29" stroke-width="5"/>
<path d="M156 65q5-8 10 0l46 76q5 9-5 9h-92q-10 0-5-9Z" stroke="#b45520" fill="#ffdda2"/>
<path d="M161 94v23m0 16v1" stroke="#ae461d" stroke-width="7"/>"""
CAPTURE = place(ERROR, 21, 12, .8) + """
<path d="M27 49V21h32m119 0h32v28M27 120v28h32m119 0h32v-28" stroke="#138467" stroke-width="6"/>"""
PRIVATE = CHAT + """
<g stroke="#9a5e18" transform="rotate(-8 67 122)">
 <path d="M42 112V91a24 24 0 0 1 48 0v21" stroke-width="6"/>
 <rect x="29" y="102" width="73" height="52" rx="8" fill="#ffe19c"/>
 <path d="M66 124v9" stroke-width="8"/>
</g>"""
PREF = """
<g transform="rotate(-5 120 85)" stroke-width="6">
 <path d="M49 44h142M49 85h142M49 126h142" stroke="#9eb7cc"/>
 <circle cx="92" cy="44" r="14" fill="#d9eaff" stroke="#4986bf"/>
 <circle cx="160" cy="85" r="14" fill="#ffdf9c" stroke="#a55e24"/>
 <circle cx="116" cy="126" r="14" fill="#d2f5ec" stroke="#238975"/>
</g>"""
REPORT = PAPER + """
<g transform="rotate(8 160 110)">
 <rect x="117" y="73" width="94" height="78" rx="6" fill="#edfbf4" stroke="#218775"/>
 <path d="M139 132v-18m23 18V98m23 34V88" stroke="#218775" stroke-width="12"/>
</g>"""
BRANCH = """
<path d="M48 86H94C139 86 111 38 158 38H191" stroke="#4986bf" stroke-width="5"/>
<path d="M94 86c45 0 17 48 64 48h33" stroke="#208572" stroke-width="5"/>
<circle cx="48" cy="86" r="17" fill="#ffe4a3"/>
<circle cx="190" cy="38" r="16" fill="#d9eaff"/>
<circle cx="190" cy="134" r="16" fill="#ccefe4"/>"""
TERMINAL = WINDOW + """
<path d="M54 74l28 21-28 21m46 0h50" stroke="#198874" stroke-width="8"/>"""
