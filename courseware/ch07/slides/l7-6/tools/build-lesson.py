#!/usr/bin/env python3
"""7.5 独立经验分享。交互位于 materials/skills.js，不请求外部服务。"""
import sys
from html import escape
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from kit import Lesson, ref  # noqa: E402

lesson = Lesson(__file__, "7.5", "我是怎么寻找和使用 Skill 的",
                summary="找一个真实任务，试一条作者写的规则，再加上自己的要求。")
GH = "https://github.com/"
KHAZIX = "KKKKhazix/khazix-skills"
PLAY = GH + "anthropics/claude-plugins-official/blob/c9308d8f85c0dd11919e9c9620743e5246980241/plugins/playground/skills/playground/SKILL.md#L25-L35"
GRILL = GH + "mattpocock/skills/blob/6634aff3416b6cd9cc6ac825ab68349096ff35eb/skills/productivity/grilling/SKILL.md#L6-L30"
SLIDES = GH + "zarazhangrui/frontend-slides"
NCU = "maxiaosong1124/ncu-cuda-profiling-skill"
BRAINSTORM = GH + "obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/brainstorming/SKILL.md"
IDEATE = GH + "EveryInc/compound-engineering-plugin/blob/0f34f50bb6353d0f880ab84d94e88ef4691e6536/skills/ce-ideate/SKILL.md"
OFFICE_HOURS = GH + "garrytan/gstack/blob/55b2558967de9f034080762939567cc04f9d2f57/office-hours/SKILL.md"
PRE_MORTEM = GH + "phuryn/pm-skills/blob/9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef/pm-execution/skills/pre-mortem/SKILL.md"
OST = GH + "phuryn/pm-skills/blob/9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef/pm-product-discovery/skills/opportunity-solution-tree/SKILL.md"
FRONTEND_APP = GH + "openai/plugins/blob/main/plugins/build-web-apps/skills/frontend-app-builder/SKILL.md"
FRONTEND_DESIGN = GH + "anthropics/skills/blob/main/skills/frontend-design/SKILL.md"
IMPECCABLE = GH + "pbakaus/impeccable"
DESIGN_LAB = GH + "0xdesign/design-plugin/tree/main/design-and-refine/skills/design-lab"
UI_UX_PRO_MAX = GH + "nextlevelbuilder/ui-ux-pro-max-skill"


def link(label, url):
    return f'<a href="{escape(url, quote=True)}" target="_blank" rel="noopener">{escape(label)}</a>'


def page(ident, topic, seconds, title, lead, steps, html, refs=()):
    lesson.scene(id=ident, segment=topic, title=title, lead=lead, steps=steps,
                 html=f'<div class="sk-page">{html}</div>', refs=refs)
    lesson.scenes[-1]["seconds"] = seconds


def drawing(view, shapes, label=""):
    access = f'role="img" aria-label="{label}"' if label else 'aria-hidden="true"'
    return f'<svg viewBox="0 0 {view}" fill="none" stroke-linecap="round" stroke-linejoin="round" {access}>{shapes}</svg>'


# 纸页、铅笔和留在纸上的修改痕迹。
notebook = drawing("420 320", """
<g stroke="var(--ink)" stroke-width="3" filter="url(#p-rough)">
  <path d="M49 57L283 22L324 251L89 293Z" fill="var(--cl)"/>
  <g transform="rotate(6 210 140)">
    <path d="M103 25H296L346 75V279H103Z" fill="var(--p-card)"/>
    <path d="M296 25V75H346" fill="var(--cl)"/>
    <path d="M145 109H294M145 139H274M145 169H248" stroke="var(--p-rule)" stroke-width="5"/>
    <path d="M141 209l12 12 21-27M193 211H238M190 238Q226 234 252 238" stroke="var(--c)" stroke-width="6"/>
    <path d="M138 45V22a15 15 0 0 1 30 0v47a10 10 0 0 1-20 0V30"/>
  </g>
  <g transform="rotate(34 315 183)">
    <path d="M294 58H333V228L314 276L294 228Z" fill="var(--cl)"/>
    <path d="M294 58V45Q294 36 302 36H325Q333 36 333 45V58Z" fill="var(--risk)"/>
    <path d="M294 74H333M294 228L304 220L314 228L324 220L333 228M304 220V75M324 220V75"/>
    <path d="M306 257H322L314 276Z" fill="var(--ink)"/>
  </g>
  <path d="M58 108L25 99M60 127L15 140M66 150L42 172" stroke="var(--c)" stroke-width="5"/>
</g>
<text x="188" y="77" transform="rotate(6 210 140)" fill="var(--ink)" font-family="var(--p-mono)" font-size="21" font-weight="700">SKILL.md</text>
""")

page("pown", "自己的需求", 90, "我是怎么寻找和使用 Skill 的",
     "把反复交代给 AI 的做法写成一份能重复使用的指导，就是创建个人 Skill 的一个起点。",
     ["我的经验", "卡兹克的写法适合我吗"], f"""
<div class="sk-opening" data-role="tool">
  <div>
    <div class="sk-quote">最好用的 Skill，<br>永远是自己根据<span>实际需求</span><br>创建的 Skill。</div>
    <p class="sk-question" data-reveal="1">写得越像卡兹克，就越像你吗？</p>
  </div>
  {notebook}
</div>""", [ref("卡兹克 · khazix-writer", GH + KHAZIX + "/blob/d7d6b2b20e6372e9be012d57897b7113d49b4f96/khazix-writer/SKILL.md", "作者的写作习惯")])

channels = [
    ("按任务找", link("skills.sh", "https://skills.sh/") + "　" + link("SkillsMP", "https://skillsmp.com/")),
    ("查源文件", link("GitHub 搜索", GH + "search?q=CUDA+profiling+skill&type=repositories")
     + "　" + link("Trending", GH + "trending")),
    ("看官方示例", "　".join(link(label, GH + repo) for label, repo in
                          [("Anthropic", "anthropics/skills"), ("OpenAI", "openai/plugins"), ("Vercel", "vercel-labs/agent-skills")])),
    ("关注作者", "X　微信公众号　知乎　B 站"),
]
sources = "".join(f'<div><b>{name}</b><span>{links}</span></div>' for name, links in channels)
page("pfind", "寻找渠道", 90, "去哪里找好用的 Skill？",
     "先用任务名和工具名缩小范围。看到感兴趣的条目，回到作者的仓库，确认它读什么、改什么、需要什么权限。",
     ["四类信息来源", "带着 CUDA 性能分析的需求找"], f"""
<div class="sk-find">
  <div class="sk-sources">{sources}</div>
  <div class="sk-search" data-role="tool">
    <h3>想分析一段 CUDA 代码的性能</h3>
    <div class="sk-query">{drawing("32 32", '<g stroke="currentColor" stroke-width="2.6"><circle cx="13" cy="13" r="9.8"/><path d="M21 21L29 29"/></g>')}CUDA profiling skill</div>
    <div data-reveal="1" class="sk-find-result">
      {link("ncu-cuda-profiling-skill", GH + NCU)}
      <p>读 SKILL.md 和脚本，查文件与网络权限。<br>先拿一份公开样例试用。</p>
    </div>
  </div>
</div>""")

repos = [
    (KHAZIX, "24.4k", "想借鉴一个人的日常做法", "写作、调研、磁盘分析"),
    ("mattpocock/skills", "354k", "有想法，需求还没想清楚", "grilling 分轮追问"),
    ("anthropics/skills", "210k", "想看官方的完整示例", "文档处理、设计、测试"),
    ("addyosmani/agent-skills", "126k", "想把开发流程分步写清楚", "规划、测试、代码审查"),
    ("JimLiu/baoyu-skills", "28.6k", "想把文章做成图文稿", "封面、插图、排版"),
]
folder = drawing("36 30", '<path d="M2 26V5Q2 3 5 3H14L18 8H31Q34 8 34 11V26Z" fill="var(--cl)" stroke="var(--ct)" stroke-width="2"/><path d="M3 12H33" stroke="var(--ct)" stroke-width="2"/>')
rows = "".join(f'<div class="sk-repo"><span>{folder}{link(repo, GH + repo)}</span>'
               f'<span>{stars}</span><span>{need}</span><span>{example}</span></div>'
               for repo, stars, need, example in repos)
page("prepos", "GitHub 合集", 90, "五个值得翻一翻的 Skill 合集",
     "同一个仓库可以收录很多 Skill。Star 数反映整个仓库受到的关注，挑选时应看具体任务和示例。",
     ["从需求挑仓库", "看作者把什么经验写了下来"], f"""
<div class="sk-catalog" data-role="tool">
  <div class="sk-repo sk-head"><span>GitHub 仓库</span><span>Stars</span><span>什么时候打开</span><span>可以先看</span></div>
  {rows}
  <div class="sk-foot"><span>GitHub 仓库 Star 数约值 · 2026-12-21</span><b data-reveal="1">先看作者怎么做，再用自己的任务试一次。</b></div>
</div>""")

# 观星夜是本节自拟案例。演示用的海报、封面和对话不是外部 Skill 的输出。
def night():
    stars = "".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#fff8d9"/>' for x, y, r in
                    [(18, 22, 2), (61, 17, 1.5), (136, 28, 1.5), (191, 47, 2), (223, 13, 1.4),
                     (279, 47, 1.5), (315, 23, 1.3), (370, 54, 2), (394, 18, 1.5), (123, 66, 2)])
    return drawing("420 115", f"""
<path fill="#182e51" d="M0 0H420V115H0Z"/>{stars}
<circle cx="345" cy="31" r="21" fill="#ffdf98"/><circle cx="336" cy="23" r="18" fill="#182e51"/>
<path d="M32 49L38 55L45 49L39 56L45 63L38 57L30 63L37 56Z" fill="#ffdf98"/>
<path d="M0 79L32 64L76 87L98 75L145 98L232 53L264 78L291 71L349 92L420 54V115H0Z" fill="#486984"/>
<path d="M0 88L64 77L115 99L195 88L255 101L325 72L374 86L420 67V115H0Z" fill="#0d655e"/>
<path d="M0 91Q134 119 208 102T420 89V115H0Z" fill="#0c2639"/>
<g stroke="#0c2639" stroke-width="4"><path d="M79 62L56 109M79 62L101 109M79 62V105"/>
<path d="M48 64L108 31L116 46L54 73Z" fill="#fff4d9"/><path d="M104 33L111 47M58 60L63 69"/></g>""")


frontend_skills = [
    ("OpenAI · frontend-app-builder", FRONTEND_APP, "从零制作完整前端页面，包含浏览器检查", "新页面"),
    ("Anthropic · frontend-design", FRONTEND_DESIGN, "先定主题、字体、颜色和布局方向", "视觉设计"),
    ("Impeccable", IMPECCABLE, "审查并改进已有页面的层级、响应式和可访问性", "改现有页面"),
    ("0xdesign · design-lab", DESIGN_LAB, "生成多个 UI 方向，收集反馈后再实现", "比较方案"),
    ("UI/UX Pro Max", UI_UX_PRO_MAX, "生成风格、配色、字体和 UX 规则", "设计系统"),
]
frontend_recommendations = "".join(
    f'<li>{link(name, url)}<span>{usage}</span><span>{kind}</span></li>'
    for name, url, usage, kind in frontend_skills
)


page("pplay", "三个有趣的 Skill", 120, "让 AI 做一个帮你写 Prompt 的界面",
     "Playground 把不容易描述的偏好变成控件。试试「宽松」，再只恢复圆角，观察下方那条可以复制的要求。",
     ["卡片有点挤", "试一试宽松", "只保留偏离默认值的要求", "类似 Skill 推荐"], f"""
<div class="sk-play" data-role="tool">
  <div class="sk-tabs">
    <b data-panel="playground">Playground · 调整参数</b>
    <b data-panel="skills" hidden>按用途挑前端 Skill</b>
    <div class="sk-btns">
      <button data-view="playground" aria-pressed="true">调整参数</button>
      <button data-view="skills" aria-pressed="false">类似 Skill 推荐</button>
    </div>
  </div>
  <div class="sk-adjust" data-panel="playground">
    <h3>“这张活动卡片有点挤。”</h3>
    <label>内边距 <input type="range" min="8" max="36" step="2" value="12" data-size="pad"><output>12 px</output></label>
    <label>圆角 <input type="range" min="0" max="36" step="2" value="12" data-size="radius"><output>12 px</output></label>
    <div class="sk-btns"><button data-preset="0">默认</button><button data-preset="1">宽松</button><button data-preset="2">只恢复圆角</button></div>
  </div>
  <div class="sk-stage" data-panel="playground">
    <div class="sk-event">{night()}<div><b>天文社 · 观星夜</b><span>周五 19:30</span></div></div>
  </div>
  <div class="sk-output" data-panel="playground"><b>Prompt</b><span aria-live="polite"></span><button data-prompt-copy>复制</button></div>
  <ul class="sk-picks" data-panel="skills" hidden>{frontend_recommendations}</ul>
</div>""", [ref("Anthropic · Playground", PLAY, "交互示意依据")])

grill_skills = [
    ("Superpowers · brainstorming", BRAINSTORM, "需求不完整时比较方案，再写设计文档", "需求澄清"),
    ("Compound Engineering · ce-ideate", IDEATE, "先发散多个想法，再批评并筛选", "开放发散"),
    ("gstack · office-hours", OFFICE_HOURS, "从产品方向讨论到替代方案和设计文档", "产品探索"),
    ("pm-skills · pre-mortem", PRE_MORTEM, "假设项目失败，反推风险和遗漏", "风险检查"),
    ("pm-skills · opportunity-solution-tree", OST, "按目标、机会、方案和实验组织探索", "用户研究"),
]
grill_recommendations = "".join(
    f'<li>{link(name, url)}<span>{usage}</span><span>{stage}</span></li>'
    for name, url, usage, stage in grill_skills
)


page("pgrill", "三个有趣的 Skill", 120, "让 AI 反过来拷问你",
     "Grilling 把现在能决定的问题放在同一轮。选一种递补方式，观察下一轮还有什么需要问。",
     ["报名满了，怎么递补", "换个决定，下一问也变", "写成能检查的规则", "类似 Skill 推荐"], f"""
<div class="sk-grill-shell" data-role="tool">
  <div class="sk-tabs">
    <b data-grill-label="demo">候补功能 · 需求讨论示例</b>
    <b data-grill-label="recommend" hidden>按用途挑选类似 Skill</b>
    <div class="sk-btns">
      <button data-grill-view="demo" aria-pressed="true">候补示例</button>
      <button data-grill-view="recommend" aria-pressed="false">类似 Skill 推荐</button>
    </div>
  </div>
  <div data-grill-panel="demo">
    <div class="sk-grill">
      <div class="sk-round" data-role="agent">
        <small>第一轮 · 需求讨论示例</small>
        <h3>“给观星夜加个候补功能。”</h3>
        <p>按什么顺序排队？<b>按报名时间。</b></p>
        <p>有人取消，空位怎么分？</p>
        <div class="sk-btns"><button data-branch="confirm" aria-pressed="true">先通知，等确认</button><button data-branch="auto" aria-pressed="false">自动递补</button></div>
      </div>
      <div class="sk-next" data-reveal="1" data-role="tool">
        <small>第二轮 · 取决于前面的选择</small>
        <div data-answer="confirm">
          <h3>通知发出后，名额留多久？</h3>
          <p>给 2 小时。到期还没确认，就通知下一位。</p>
          <div class="sk-policy" data-reveal="2">19:00 发出通知，21:00 仍未确认<br><b>名额顺延给下一位</b></div>
        </div>
        <div data-answer="auto" hidden>
          <h3>递补成功后，怎么告知本人？</h3>
          <p>发站内通知，告诉他已经报名成功。</p>
          <div class="sk-policy" data-reveal="2">19:00 有人取消，第一位候补自动补上<br><b>立即通知本人，不用等确认</b></div>
        </div>
      </div>
    </div>
  </div>
  <div data-grill-panel="recommend" hidden>
    <ul class="sk-picks">{grill_recommendations}</ul>
  </div>
</div>""", [ref("Matt Pocock · Grilling", GRILL, "追问方法")])

# 同一份答辩内容的三种设计，分别用轨道、星图和山景做封面。
orbit = drawing("360 200", """
<g transform="rotate(-35 265 92)" stroke="#a8dbd4" stroke-width="1.1">
<circle cx="265" cy="92" r="111"/><circle cx="265" cy="92" r="89"/><circle cx="265" cy="92" r="66"/>
<ellipse cx="265" cy="92" rx="155" ry="26"/><circle cx="265" cy="92" r="43" fill="#ffcc70" stroke="none"/>
<path d="M136 107Q265 133 390 107"/><circle cx="355" cy="93" r="7" fill="#f7f3e9"/>
</g>""")
chart = drawing("360 200", """
<g stroke="#243042" stroke-width="1.4"><path d="M210 192L302 155L269 89L343 51L288 13L269 89L204 73L210 192"/>
<circle cx="269" cy="89" r="56" stroke-dasharray="3 6"/></g>
<g fill="#b64a21"><circle cx="210" cy="192" r="7"/><circle cx="302" cy="155" r="7"/><circle cx="343" cy="51" r="7"/>
<circle cx="288" cy="13" r="6"/><circle cx="204" cy="73" r="6"/><path d="M269 52Q269 89 307 89Q269 89 269 125Q269 89 232 89Q269 89 269 52"/></g>""")
mountains = drawing("360 200", """
<circle cx="279" cy="74" r="50" fill="#ffedab"/>
<path d="M0 147L74 118L132 150L215 99L267 134L360 86V200H0Z" fill="#e78a5c"/>
<path d="M0 143L87 179L178 143L230 158L315 109L360 122V200H0Z" fill="#285d55"/>
<path d="M0 180L58 169L116 185L232 167L301 141L360 183V200H0Z" fill="#102e37"/>""")
covers = ""
for i, (name, art) in enumerate([("深空轨道", orbit), ("纸上星图", chart), ("山间暮色", mountains)]):
    covers += f"""
<button class="sk-theme" data-style="{i}" aria-pressed="{'true' if i == 0 else 'false'}">
  <span class="sk-sample">
    <span class="sk-cover">{art}<span>天文社　/　项目答辩</span><strong>观星夜<br>报名系统</strong></span>
    <span class="sk-info" hidden><strong>有了空位，谁来补？</strong><span>01　按报名时间排列候补</span><span>02　通知第一位，保留 2 小时</span><span>03　到期未确认，通知下一位</span></span>
  </span>
  <span class="sk-name">{name}</span>
</button>"""

slide_skills = [
    ("归藏 · Guizang PPT", "op7418/guizang-ppt-skill", "看演讲备注，按页计时排练", "HTML"),
    ("宝玉 · baoyu-slide-deck", "JimLiu/baoyu-skills/tree/main/skills/baoyu-slide-deck",
     "按大纲逐页生成图片，图中文字不能直接改", "PPTX / PDF"),
    ("Anthropic · PPTX", "anthropics/skills/tree/main/skills/pptx",
     "套用学校模板，直接在 PowerPoint 里改字", "可编辑 PPTX"),
    ("PPT Master", "hugohe3/ppt-master", "用原生图形、图表和公式展示研究结果", "可编辑 PPTX"),
    ("Slidev Skill", "slidevjs/slidev/tree/main/skills/slidev",
     "用 Markdown 写技术分享，逐步高亮代码", "HTML / PDF / PPTX"),
]
recommendations = "".join(
    f'<li>{link(name, GH + path)}<span>{usage}</span><span>{formats}</span></li>'
    for name, path, usage, formats in slide_skills
)
page("pslides", "三个有趣的 Skill", 120, "答辩 PPT，先看三种风格再选",
     "Frontend Slides 用真实标题生成单页预览，再展开成浏览器播放的 HTML 演示文稿。这里可以切换封面和正文页，检查同一套设计能否放下候补规则。",
     ["同一份内容，三种封面", "正文页还读得清吗", "类似 Skill 推荐"], f"""
<div class="sk-design" data-role="tool">
  <div class="sk-tabs">
    <b data-panel="samples">观星夜项目答辩 · 自编样稿</b>
    <b data-panel="skills" hidden>按答辩需求选 Skill</b>
    <div class="sk-btns">
      <button data-view="cover">封面</button>
      <button data-view="info">正文页</button>
      <button data-view="skills">类似 Skill 推荐</button>
    </div>
  </div>
  <div class="sk-covers" data-panel="samples">{covers}</div>
  <ul class="sk-picks" data-panel="skills" hidden>{recommendations}</ul>
</div>""", [ref("Zara Zhang · Frontend Slides", SLIDES, "HTML 演示文稿"),
            ref("三版预览的写法", SLIDES + "/blob/9906a34d640d2111f724544cbc50f7f130569ae1/SKILL.md#L134-L157")])

book = """
<path d="M18 22Q51 9 79 32Q111 9 144 22V85Q110 74 79 94Q47 74 18 85Z" fill="var(--cl)"/>
<path d="M79 32V94M30 37Q47 32 65 43M30 50Q47 45 65 56M30 63Q46 58 58 66M102 40L94 48L102 56M122 40L130 48L122 56M116 36L107 60"/>"""
trace = """
<path d="M7 9V94H155M18 20H146M18 49H146M18 78H146" stroke-dasharray="3 6"/>
<g fill="var(--cl)"><rect x="18" y="13" width="76" height="15" rx="3"/><rect x="102" y="13" width="44" height="15" rx="3"/>
<rect x="42" y="41" width="25" height="15" rx="3"/><rect x="112" y="41" width="34" height="15" rx="3"/>
<rect x="54" y="70" width="80" height="15" rx="3"/></g><rect x="73" y="41" width="30" height="15" rx="3" fill="var(--c)"/>"""
lens = """
<circle cx="72" cy="45" r="37" fill="var(--cl)"/>
<path d="M98 71L131 99" stroke-width="11"/><path d="M49 58V48M62 58V36M75 58V24M88 58V40" stroke-width="7"/>"""
gpu = ""
gpu_recap = ""
for role, shape, verb, summary, task, repo in [
    ("tool", book, "查资料", "查阅技术资料", "这条 CUDA 指令怎么用？<br>查文档，再看 CUTLASS 源码。", "slowlyC/agent-gpu-skills"),
    ("agent", trace, "看整段推理", "分析推理耗时", "时间花在了哪一步？<br>读 Torch Profiler 的时间线。", "BBuf/AI-Infra-Auto-Driven-SKILLS"),
    ("ctx", lens, "看单个算子", "分析 GPU 内核", "这个 GPU 内核慢在哪儿？<br>用 Nsight Compute 查指标。", NCU),
]:
    graphic = drawing("160 110", f'<g stroke="var(--ct)" stroke-width="3.2" filter="url(#p-rough)">{shape}</g>')
    repo_link = link(repo.split('/')[1], GH + repo)
    gpu += f"""<div data-role="{role}">{graphic}<h3>{verb}</h3><p>{task}</p>
      <div data-reveal="1">{repo_link}</div></div>"""
    gpu_recap += f'<div data-role="{role}">{graphic}<h3>{summary}</h3>{repo_link}</div>'
page("pgpu", "我的 CUDA 工具", 90, "做 CUDA 开发时，我常用这三个仓库",
     "三个层次的问题，需要不同的证据。第一个仓库提供文档和源码检索，第二个能分析推理的运行记录，第三个聚焦单个 GPU 内核。",
     ["三个不同的问题", "按问题选择仓库"], f'<div class="sk-gpu">{gpu}</div>')

page("prules", "我的 CUDA 工具", 90, "已经有别人写好的 Skill 了，为什么还要自己写？",
     "现成的 Skill 能帮我分析代码慢在哪儿。改完以后，看到哪些证据我才相信它变快了？把平时的追问写成规则，下一次就知道该检查什么。",
     ["别人写的 Skill 能帮我做什么", "我总要追问 AI 什么", "把反复交代的要求写成规则"], f"""
<div class="sk-rules" data-role="tool">
  <div data-reveal="0">
    <div class="sk-gpu">{gpu_recap}</div>
    <p class="sk-rule-question">有了这些工具，还有哪些事需要我<span>反复提醒 AI</span>？</p>
  </div>
  <div data-reveal="1">
    <div class="sk-dialogue">
      <small>模拟对话 · 优化一段 CUDA 代码</small>
      <p data-role="agent"><b>AI</b><span>改用了共享内存，性能已经<strong data-role="gate">明显提升</strong>。</span></p>
      <p class="sk-me"><b>我</b><span>你跑过了吗？原来要多久？改完核对过结果吗？</span></p>
      <p data-role="agent"><b>AI</b><span>只改了代码，还没运行。</span></p>
    </div>
    <p class="sk-rule-question">每次都要追问，能不能<span>提前写下来</span>？</p>
  </div>
  <div data-reveal="2">
    <table class="sk-rule-pairs">
      <thead><tr><th scope="col">我经常对 AI 说的话</th><th scope="col">我写进 <code>SKILL.md</code> 的规则</th></tr></thead>
      <tbody>
        <tr><th scope="row">你在哪张卡上测的？</th><td>记录 GPU 型号、架构和输入规模</td></tr>
        <tr><th scope="row">原来要多久？</th><td>修改前保存正确的输出和耗时，作为基线</td></tr>
        <tr><th scope="row">你怎么知道瓶颈在这里？</th><td>用性能分析数据定位瓶颈</td></tr>
        <tr><th scope="row">改完核对过结果吗？</th><td>先核对输出，再在相同条件下比较耗时</td></tr>
        <tr><th scope="row">没跑过就别说变快了。</th><td>没有实测，就写明<strong>“性能未测”</strong></td></tr>
      </tbody>
    </table>
    <p class="sk-rule-question">借用别人的专业方法，把<span>自己反复强调的要求</span>写进自己的 Skill。</p>
  </div>
</div>""")

page("pwrite", "文字润色", 90, "让 AI 写出来的通知，更像你写的",
     "Humanizer 可以帮你删掉空话。改完再对照原稿，尤其检查时间、操作要求和没有按时操作的后果。",
     ["哪句话能帮候补同学做决定", "删空话，保留时间和后果", "把反复交代的事写成自己的规则"], """
<div class="sk-write">
  <div class="sk-edits">
    <div data-role="gate">
      <small>天文社 · 通知原稿</small>
      <p><span>为进一步提升同学们的报名体验，观星夜活动候补机制现已全面升级。</span>现有一个空位，请在收到通知后 <b>2 小时内</b>确认，逾期名额将顺延给下一位。</p>
    </div>
    <div data-role="tool" data-reveal="1">
      <small>改写示例</small>
      <p>观星夜有空位了！请在收到通知后 <b>2 小时内</b>确认。到时没确认，名额就留给下一位同学。</p>
    </div>
  </div>
  <div class="sk-personal" data-reveal="2" data-role="tool">我的写作规则 <b>先说要做什么，写清截止时间和逾期后果。</b></div>
</div>""", [ref("op7418 · Humanizer-zh", GH + "op7418/Humanizer-zh/blob/f4518a8eab97b8bfebc66a89d34320a89bef6930/SKILL.md", "中文"),
            ref("blader · humanizer", GH + "blader/humanizer/blob/772ddef05eaca885ea74a24eb3ff56c96a200a3b/SKILL.md", "英文")])

lesson.write()
