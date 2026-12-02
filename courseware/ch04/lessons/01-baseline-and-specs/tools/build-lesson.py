#!/usr/bin/env python3
"""4.1 接手大项目，还能边聊边改吗：页面源，生成 lesson.js；连贯内容以分镜为准。

分镜见 ../STORYBOARD.md；页面登记、章节地图与输出见 courseware/ch04/tools/lessonkit.py。
口播在 script.json；生成前先修改这些源文件。A、B 请求现场发送，页面不预写 Agent 的回答。
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "tools"))
from html import escape

from lessonkit import (  # noqa: E402
    NARROW,
    Lesson,
    anchor,
    chapter_map,
    pop,
    q3_cards,
    ref,
    repro,
    sketch_recap,
)

lesson = Lesson(__file__, "4.1", "接手大项目，还能边聊边改吗", summary="先对齐同一版代码，让 Agent 出具带出处的项目简报并跑通最小例子，再从新需求引出五份规格文档。")
scene = lesson.scene

UPSTREAM = "https://github.com/AykutSarac/jsoncrack.com"
RELEASE = "v5.0.0"
SHA = "e99288b4eff060dcd53428f2a3a5c2f28eecffa6"
BRANCH = "course/ch04-baseline"
# 请求只有几行：降低 prompt-scene 的请求框高度，给底部原文链接留出一行
SHORT_PROMPT = "<style>body[data-mode='slides'] #{id} .prompt{{height:auto;min-height:250px;max-height:330px}}</style>"
# 锚点图风格：讲师 2026-11-05 从三种样稿中选定阶梯（stairs），4.2–4.5 沿用
ANCHOR = "stairs"
REQUIREMENT = "为 JSON Crack 增加 JSON 对比功能，把不同的地方高亮出来"
# A、B 两条请求，与 STORYBOARD“演示请求草案”一致
PROMPT_A = (
    "我刚接手这个项目。先看 README、项目文档、目录和启动配置，简要介绍它做什么、主要目录各做什么、怎样启动 Web 应用。"
    "关键结论给出处，不确定的直接说明。仅通过阅读文档与配置回答，暂时不要执行安装或启动命令，先不深入实现代码，也不修改文件。"
)
PROMPT_B = (
    "按当前版本仓库里的说明，带我启动 Web 应用，用一段简单 JSON 体验现有功能。告诉我怎样操作、看什么，"
    "区分建议步骤和实际验证到的结果。遇到阻塞先说明，暂时不修改源码或升级依赖。"
)
SAMPLE = '{\n  "name": "Alice",\n  "skills": ["JavaScript", "Python"],\n  "profile": { "city": "Hangzhou" }\n}'
PNPM = "10.20.0"  # 根 package.json 的 packageManager

# ---------- 开篇 ----------
scene(
    id="p01", segment="开篇", layout="lesson-cover",
    label="接手大项目，还能边聊边改吗", title="大项目，还能边聊边改吗？",
    lead="这一章不再从零写项目，而是接手开源工具 JSON Crack，给它加上对比功能。",
    html=(
        chapter_map(1) +
        '<div class="ch4-split" style="--cols:minmax(0,1fr) 98px minmax(0,1fr);margin-top:8px">'
        '<div class="p-box" data-role="us" data-reveal="1" style="padding:10px 16px"><span class="p-tag" data-role="us">前三章 · 从 0 开始做</span><h3 style="margin:6px 0 0">想到哪改到哪</h3><p style="font-size:18.5px;margin:4px 0 0">个人主页和小游戏，需求边做边补</p></div>'
        '<div class="ch4-arrow" data-reveal="1"><span>这一章</span><i>→</i></div>'
        '<div class="p-box" data-role="ink" data-reveal="1" style="padding:10px 16px"><span class="p-tag" data-role="ink">第 4 章 · 接手现成项目</span><h3 style="margin:6px 0 0">在别人代码上加功能</h3><p style="font-size:18.5px;margin:4px 0 0">JSON Crack：正在维护的开源工程</p></div></div>'
        '<div class="ch4-split" style="--cols:minmax(0,1fr) 98px minmax(0,1fr);margin-top:6px" data-reveal="2">'
        '<div class="p-box is-soft" data-role="ink" style="padding:10px 16px"><h3 style="margin:0">它现在能做什么</h3><p style="font-size:18.5px;margin:4px 0 0">把一段 JSON 画成交互图，方便看结构</p></div>'
        '<div class="ch4-arrow"><span>我们要加上</span><i>→</i></div>'
        '<div class="p-box is-dashed" data-role="ink" style="padding:10px 16px"><h3 style="margin:0">新功能：JSON Diff</h3><p style="font-size:18.5px;margin:4px 0 0">同时比两份 JSON，把不同的地方高亮出来</p></div></div>'
    ),
    steps=["本章位置", "换一种开发场景", "已有能力和要加的功能"],
)

# ---------- 固定起点 ----------
scene(
    id="p02", segment="固定起点",
    label="先拿到同一版代码", title="先拿到同一版代码",
    lead="这页把上手前的代码版本定死：对照仓库地址、v5.0.0 和完整 commit，确认本地分支和工作区都干净，大家从同一份代码起步。",
    html=(
        '<div class="ch4-2col-wide" style="align-items:start">'
        '<div class="p-matrix" data-reveal="0" style="grid-template-columns:minmax(0,.52fr) minmax(0,1.48fr)">'
        '<div class="is-head"><span>课件给出</span><span>三项信息</span></div>'
        '<div><span>上游仓库</span><span>AykutSarac/jsoncrack.com</span></div>'
        f'<div><span>Release 版本</span><span>{RELEASE}</span></div>'
        f'<div class="is-key"><span>完整 commit</span><span style="font-family:var(--p-mono);font-size:17px;overflow-wrap:anywhere">{SHA}</span></div>'
        '</div>'
        '<div class="p-matrix" data-reveal="1" style="grid-template-columns:minmax(0,.58fr) minmax(0,1.42fr)">'
        '<div class="is-head"><span>本地核对</span><span>三件事</span></div>'
        '<div><span>HEAD</span><span>对上这串完整 commit</span></div>'
        f'<div><span>分支</span><span>建在 {BRANCH}</span></div>'
        '<div><span>工作区</span><span>干净，没有没提交的改动</span></div>'
        '</div></div>'
        '<div class="p-bar is-light" data-reveal="2" style="margin-top:16px">Release 方便认版本，<b>完整 commit</b> 才锁死代码——后面讲的启动和目录都按这一版算</div>'
    ),
    steps=["课件给出的三项信息", "取得副本并核对", "为什么固定这一版"],
    refs=[
        ref("JSON Crack 上游仓库", UPSTREAM, "代码版本"),
        ref(f"Release {RELEASE}", f"{UPSTREAM}/releases/tag/{RELEASE}", "代码版本"),
        ref("完整 commit", f"{UPSTREAM}/commit/{SHA}", "代码版本"),
    ],
    repro=repro([
        ("在已有项目之外准备一个空目录，在这里克隆上游仓库并进入仓库目录。", f"git clone {UPSTREAM}.git\ncd jsoncrack.com"),
        (f"确认 Release 标签指向课件给出的完整 commit。输出应为 {SHA}。", f"git rev-parse '{RELEASE}^{{commit}}'"),
        ("从完整 commit 创建本地课程分支。main 会继续前进，标签也可能被移动；完整 commit 指向的代码不会变，所以分支从它创建。", f"git checkout -b {BRANCH} {SHA}"),
        (f"逐项核对：第一行等于完整 commit；第二行是 {RELEASE}，说明当前提交正好是这个 Release；第三行是刚建的课程分支；最后一条没有输出，表示工作区干净。", "git rev-parse HEAD\ngit describe --tags --exact-match\ngit branch --show-current\ngit status --short"),
        ("后面的启动方式、目录介绍和调查结论都对应这一版。换机器或重新克隆之后，用第 4 步的四条命令再核对一次。", None),
        ("本地已有这个仓库且做过修改时，保留原目录，不要 reset 或丢弃改动；换一个目录另克隆一份练习副本，再从第 2 步做起。", f"git clone {UPSTREAM}.git jsoncrack-ch04\ncd jsoncrack-ch04"),
    ], note="本流程只取得并核对代码，不安装依赖、不启动；环境要求与启动在后面说明。", label="实验说明：取得并核对固定基线"),
)

# ---------- 认识工程 ----------
scene(
    id="p03", segment="认识工程", layout="prompt-scene", prompt=PROMPT_A,
    label="先要一份新人简报", title="陌生项目，先让 Agent 给一份带出处的简报",
    lead="这页列出接手陌生项目时发给 Agent 的第一条请求：只让它读文档和配置，交出一份带出处的简报，先不装依赖也不动代码。",
    html=(
        SHORT_PROMPT.format(id="p03") +
        '<div class="demo-notes"><ol class="p-notes">'
        '<li data-reveal="0"><span><b>先划定看哪里</b><small>只看 README、项目文档、目录和启动配置</small></span></li>'
        '<li data-reveal="1"><span><b>只要三件事</b><small>项目做什么、主要目录干嘛、Web 应用怎么启</small></span></li>'
        '<li data-reveal="2"><span><b>必须给出处</b><small>关键结论要能翻原文核对，不确定的直接说</small></span></li>'
        '<li class="is-risk" data-reveal="3"><span><b>先别动手</b><small>不装依赖、不启动、不改任何文件</small></span></li></ol></div>'
    ),
    steps=["读什么", "要什么", "给出处", "先不动手"],
    refs=[
        ref("GitHub：探索代码库", "https://docs.github.com/en/copilot/tutorials/explore-a-codebase#example-prompts", "方法依据"),
        ref("Claude Code：代码库概览", "https://code.claude.com/docs/en/common-workflows#get-a-quick-codebase-overview", "方法依据"),
    ],
)

scene(
    id="p04", segment="认识工程",
    label="抽查简报的一条依据", title="简报里的话，对得上原文吗？",
    lead="这页演示怎么抽查 Agent 的简报：挑一条启动命令，顺着它给的出处翻开 README.md 和 package.json，亲眼对一遍。",
    html=(
        NARROW +
        '<div class="p-walk"><div>'
        '<div class="p-src" data-reveal="1" style="--lh:26px">'
        '<div class="p-fn">README.md（这一版仓库，第 108–119 行）</div>'
        '<div class="p-ln"><i>108</i><code>3. Install packages</code></div>'
        '<div class="p-ln"><i>111</i><code>   pnpm install</code></div>'
        '<div class="p-ln"><i>114</i><code>4. Run the web app</code></div>'
        '<div class="p-ln"><i>117</i><code>   pnpm dev:www</code></div>'
        '<div class="p-ln"><i>119</i><code><span class="c">   # Running on http://localhost:3000/</span></code></div></div>'
        '<div class="p-src" data-reveal="2" style="--lh:26px;margin-top:10px">'
        '<div class="p-fn">package.json（这一版仓库，第 15、31–35 行）</div>'
        '<div class="p-ln"><i>15</i><code>"dev:www": "turbo run dev --filter=www",</code></div>'
        '<div class="p-ln"><i>32</i><code>"node": "&gt;=24",</code></div>'
        '<div class="p-ln"><i>33</i><code>"pnpm": "&gt;=10"</code></div>'
        f'<div class="p-ln"><i>35</i><code>"packageManager": "pnpm@{PNPM}",</code></div></div>'
        '</div>'
        '<ol class="p-notes"><li data-reveal="0"><span><b>挑一条启动说法</b><small>先从现场回复里抓一句</small></span></li>'
        '<li data-reveal="1"><span><b>翻 README 对一下</b><small>看看 Development 那段是不是这么写的</small></span></li>'
        '<li data-reveal="2"><span><b>再看 package.json</b><small>确认命令怎么定义、Node 和 pnpm 要几版</small></span></li></ol></div>'
    ),
    steps=["挑一条结论", "对上 README", "对上 package.json"],
    refs=[
        ref("README.md 的 Development 段", f"{UPSTREAM}/blob/{SHA}/README.md#L92-L119", "固定版本原文"),
        ref("package.json", f"{UPSTREAM}/blob/{SHA}/package.json#L13-L35", "固定版本原文"),
    ],
)

scene(
    id="p05", segment="认识工程", layout="prompt-scene", prompt=PROMPT_B,
    label="带跑一个最小用例", title="让 Agent 带我们跑起来试一次",
    lead="这页给出发给 Agent 的第二条请求：让它照仓库说明带我们跑起项目、试一段简单 JSON，说清哪些真跑通了、卡住别乱改。",
    html=(
        SHORT_PROMPT.format(id="p05") +
        '<div class="demo-notes"><ol class="p-notes">'
        '<li data-reveal="0"><span><b>按这版说明启动</b><small>照仓库里的命令把 Web 应用跑起来</small></span></li>'
        '<li data-reveal="1"><span><b>拿简单 JSON 试一次</b><small>告诉我们怎么操作、界面上看什么</small></span></li>'
        '<li data-reveal="2"><span><b>分清建议和实测</b><small>哪些是它猜的步骤，哪些是它真跑通的</small></span></li>'
        '<li class="is-risk" data-reveal="3"><span><b>卡住就停下来问</b><small>遇到报错先说明，别擅自改源码或升依赖</small></span></li></ol></div>'
    ),
    steps=["按这一版的说明", "一段简单 JSON", "分清两类结果", "遇到阻塞先说明"],
    refs=[
        ref("OpenAI：测试与审查", "https://learn.chatgpt.com/guides/best-practices#improve-reliability-with-testing-and-review", "方法依据"),
        ref("Claude Code：可运行的检查", "https://code.claude.com/docs/en/best-practices#give-claude-a-check-to-run", "方法依据"),
    ],
    repro=repro([
        ("确认 Node.js 版本不低于 24。", "node -v"),
        (f"安装 pnpm。这个仓库在 package.json 里锁定了 pnpm@{PNPM}，安装时指定同一个版本；不写版本会装上最新的大版本。", f"npm install -g pnpm@{PNPM}"),
        ("如果你习惯用 Node.js 自带的 corepack 管理 pnpm，可以用下面这条代替上一步；下一步同样要核对版本。", "corepack enable pnpm"),
        (f"进入基线副本的根目录，确认 pnpm 版本是 {PNPM}。", "cd jsoncrack.com\npnpm -v"),
        ("安装项目依赖。需要联网，耗时取决于网络；装完后工作区应仍然干净。", "pnpm install\ngit status --short"),
        ("启动 Web 应用。终端出现 Ready 和 http://localhost:3000 后，在浏览器打开编辑器页面；这个终端保持运行。", "pnpm dev:www"),
        ("打开编辑器页面。第一次打开可能先弹出一个说明对话框，关掉后再把示例 JSON 粘进左侧编辑器。", "http://localhost:3000/editor"),
    ], note="本流程只准备运行环境，不修改源码，也不升级依赖。启动受阻时的处理见下一页的实验说明。", label="实验说明：安装 pnpm 与项目依赖"),
)

scene(
    id="p06", segment="认识工程",
    label="这次实际走到了哪一步", title="这次实际走到了哪一步？",
    lead="这页说明怎么确认项目真跑起来了：分清 Agent 只是给建议还是真测过，再自己在终端起服务、进浏览器粘一段 JSON 看图。",
    html=(
        '<div class="ch4-2col" style="--cols:minmax(0,1fr) minmax(0,1.12fr);align-items:start">'
        '<div class="ch4-stack"><div class="p-code" data-reveal="2"><div class="p-code-head"><span>示例 JSON</span><span>粘进左侧编辑器</span></div>'
        f'<pre style="padding:10px 14px;white-space:pre-wrap;overflow-wrap:anywhere;font-size:17px">{escape(SAMPLE)}</pre></div>'
        '<div class="ch4-pop-dock" data-reveal="2"><span class="ch4-pop-dock-hint">无法现场启动时，点开核对实跑编辑器画面</span>'
        + pop("示例画面", "示例画面",
              '<a href="assets/editor-sample-20261106.png"><img src="assets/editor-sample-20261106.png" '
              'alt="JSON Crack 编辑器：左侧是示例 JSON，右侧交互图里根节点显示 name、skills、profile，skills 展开为 JavaScript 和 Python，profile 展开为 city: Hangzhou" '
              'style="display:block;max-width:100%;height:auto"></a>'
              '<p style="font-size:17px;color:var(--p-muted);margin:8px 0 0">2026-11-06 讲师在基线副本上启动服务，粘贴本页示例 JSON 后的编辑器画面（JSON Crack v5.0.0）</p>')
        + '</div></div>'
        '<ol class="p-watch">'
        '<li data-reveal="0">Agent 的回复<small>哪条标为实测 · 有没有命令和输出</small></li>'
        '<li data-reveal="1">在终端启动服务<small>哪个副本 · 出现 Ready · 地址</small></li>'
        '<li data-reveal="2">输入<small>普通字段、数组、嵌套对象</small></li>'
        '<li data-reveal="3">画面<small>每个字段在图里的哪个节点</small></li></ol></div>'
        '<div class="p-bar is-light" data-reveal="3" style="margin-top:14px">命令输出和画面，才说明<b>这次走到了哪里</b></div>'
    ),
    steps=["Agent 的回复", "启动服务", "输入", "画面"],
    repro=repro([
        ("保留完整的错误输出，记下执行的命令和所在目录，先不要急着换命令重试。", None),
        ("核对环境：Node.js 与 pnpm 的版本，是否在基线副本的根目录，工作区是否干净。", "node -v\npnpm -v\npwd\ngit status --short"),
        ("提示 3000 端口被占用，或出现 Unable to acquire lock、is another instance of next dev running 时，多半是之前启动的服务还在后台运行，例如由 Agent 拉起、没有对应终端的那一个。先查是哪个进程在用；只是想看页面，直接打开 http://localhost:3000/editor 即可，要重启就先结束那个进程。", "lsof -i :3000"),
        ("Next.js 提示“inferred your workspace root”时，通常是上级目录里另有 lockfile；只要后面出现 Ready，就可以继续。", None),
        ("不要通过修改锁文件、升降依赖或改源码来绕过问题；这一节的任务是认识固定基线。", None),
        ("暂时跑不起来时，先跟着课件画面看懂演示；后面的规格内容不依赖本地运行。", None),
    ], label="实验说明：启动受阻时怎么做"),
)

# ---------- 新增需求 ----------
scene(
    id="p07", segment="新增需求",
    label="初始需求", title="需求一句话，够不够直接动手？",
    lead="这页拆解这一章要加的 JSON Diff 需求：一句话听着挺清楚，但谁来用、什么算不同、怎么判对错、代码怎么改都没定，还不能直接开工。",
    html=(
        f'<div class="p-box" data-role="us" data-reveal="0" style="padding:12px 18px"><span class="p-tag" data-role="us">初始需求</span>'
        f'<h3 style="font-size:26px;margin:6px 0 0">“{REQUIREMENT}”</h3></div>'
        '<div class="ch4-qchain" style="margin-top:4px" data-reveal="1">'
        '<div class="p-box is-dashed ch4-qstep" data-role="ink"><span class="ch4-qstep-num">1</span><h3>谁来用？</h3><p>什么场景下要比两份 JSON</p></div>'
        '<div class="p-box is-dashed ch4-qstep" data-role="ink"><span class="ch4-qstep-num">2</span><h3>算什么不同？</h3><p>换顺序、改类型、删字段怎么算</p></div>'
        '<div class="p-box is-dashed ch4-qstep" data-role="ink"><span class="ch4-qstep-num">3</span><h3>怎么判对错？</h3><p>给一组输入，结果谁说了算</p></div>'
        '<div class="p-box is-dashed ch4-qstep" data-role="ink"><span class="ch4-qstep-num">4</span><h3>代码怎么改？</h3><p>在现成项目里动哪几个文件最稳</p></div>'
        '</div>'
        '<div class="p-bar is-light" data-reveal="2" style="margin-top:4px">方向很清楚，但四个问题没定，还不能<b>直接动手写代码</b></div>'
    ),
    steps=["一句需求", "四个还不知道的问题", "还不能直接动手"],
)

scene(
    id="p08", segment="新增需求",
    label="长 Prompt 能当规格吗", title="把 Prompt 写到三千字，直接干行不行？",
    lead="这页解释为什么不能靠一条超长 Prompt 硬写：字多不等于想透了，聊久了规矩还会被挤掉，得把定好的事写成独立文档，这就是 SDD。",
    html=(
        '<div class="ch4-split ch4-causal" style="--cols:minmax(0,1fr) 114px minmax(0,1.1fr)">'
        '<div class="p-box ch4-causal-card" data-role="us" data-reveal="0">'
        '<div><span class="p-tag" data-role="us">要求特别高</span><h3>光把字写长没用</h3>'
        '<ul style="margin:8px 0 0;padding-left:20px;font-size:18.5px;line-height:1.5">'
        '<li>仓库事实查清楚了吗</li>'
        '<li>模糊规则拍板了吗</li>'
        '<li>怎么验收、分几步改写明白了吗</li></ul></div>'
        '<p class="ch4-causal-foot">字多不代表这些都想透了</p></div>'
        '<div class="ch4-arrow" data-reveal="1"><span>多轮聊着聊着</span><i>→</i></div>'
        '<div class="p-box ch4-causal-card" data-role="gate" data-reveal="1">'
        '<div><span class="p-tag" data-role="gate">更麻烦的风险</span><h3>上下文一压缩，规矩就悄悄丢了</h3>'
        '<div class="ch4-fade-list" style="margin-top:8px">'
        '<span class="p-item">规矩 1：对象键换顺序不算变</span>'
        '<span class="p-item is-fading">规矩 2：数组中间插一项怎么算……（开始变淡）</span>'
        '<span class="p-item is-lost">规矩 3：删掉的字段要留在图上（被挤掉了）</span>'
        '</div></div>'
        '<p class="ch4-causal-foot">少了哪一条，做完才发现</p></div></div>'
        '<div class="p-bar" data-reveal="2" style="margin-top:6px">把定好的规矩写成能随时重读、跟着代码走的独立文件：这就是 <b>SDD（规格驱动开发）</b></div>'
        '<p class="source-note" style="margin-top:0">右栏为课程示意，用来说明压缩风险，不代表某个产品的具体压缩方式</p>'
    ),
    steps=["做完四件事也能用", "长上下文里的风险", "写成文件：SDD"],
)

# ---------- 五层规格 ----------
scene(
    id="p09", segment="五层规格",
    label="五层规格", title="把大需求拆成五份文档，各管一件事",
    lead="这页一览 SDD 的五份文档：Brief、Spec、Acceptance、Plan 和 Tasks 各管一件事，查出问题按原因回到对应那份改。",
    html=anchor(ANCHOR, reveal_each=True, loops=True, loop_reveal=5),
    steps=["Brief", "Spec", "Acceptance", "Plan", "Tasks", "两条返回回路"],
)

scene(
    id="p10", segment="五层规格",
    label="对应与返回", title="五份文档写好了，怎么串起来？",
    lead="这页讲五份文档怎么连成一条线：靠编号把规则、验收例子和任务一一对上，并且画清界线——Spec 只写界面效果，Plan 才写代码改法。",
    html=(
        '<div class="ch4-trace-chain" style="--n:3" data-reveal="0">'
        '<div class="p-box ch4-trace-step" data-role="us"><div><div class="ch4-trace-head"><span class="ch4-trace-id">1 · Spec</span></div><h3>定行为规则</h3><p>给每条规则编个号</p></div><span class="ch4-trace-file">SPEC.md</span></div>'
        '<div class="p-box ch4-trace-step" data-role="tool"><div><div class="ch4-trace-head"><span class="ch4-trace-id">2 · Acceptance</span></div><h3>配验收例子</h3><p>每条例子指回对应规则</p></div><span class="ch4-trace-file">ACCEPTANCE.md</span></div>'
        '<div class="p-box ch4-trace-step" data-role="ctx"><div><div class="ch4-trace-head"><span class="ch4-trace-id">3 · Tasks</span></div><h3>拆实现任务</h3><p>每个任务绑上规则和例子</p></div><span class="ch4-trace-file">TASKS.md</span></div>'
        '</div>'
        '<div class="ch4-return-grid" style="margin-top:6px" data-reveal="1">'
        '<div class="p-box is-dashed ch4-return-card" data-role="us"><h3>↩ 测出规则根本没定清</h3><p>回 Spec 由人拍板，再同步验收例子</p></div>'
        '<div class="p-box is-dashed ch4-return-card" data-role="ink"><h3>↩ 规则没错，只是改法要调</h3><p>回 Plan 换方案，核对受影响的任务</p></div></div>'
        '<div class="p-bar is-light" data-reveal="2" style="margin-top:4px">画清一条界线：<b>Spec 只写用户能看到的效果</b>，<b>Plan 才写代码怎么改</b></div>'
    ),
    steps=["对应关系", "两种返回", "行为与改法分开"],
)

# ---------- 自检与交接 ----------
scene(
    id="p11", segment="自检与交接",
    label="三个问题放哪一层", title="这三个问题，该放进哪份文档？",
    lead="这页拿三个具体问题练手分工：问谁要用归 Brief，问键换序算不算变归 Spec，问先改哪个文件归 Plan。",
    html=(
        '<span class="p-pause" data-reveal="0">暂停 · 先自己判断，再往下看</span>'
        + q3_cards([
            ("Brief", "us", "1. “谁要用这个功能？”", "先搞清使用者、场景和这次做到哪"),
            ("Spec", "tool", "2. “键换顺序算不算变？”", "这是界面上能看到的规矩，由人拍板，再配验收例子"),
            ("Plan", "ctx", "3. “先改仓库里哪个文件？”", '要结合现有代码选改法<br><a href="#p09">回看五份文档</a>'),
        ], ans_reveals=(1, 2, 3))
    ),
    steps=["三个问题", "谁需要", "键换顺序", "先改哪里"],
)

scene(
    id="p12", segment="自检与交接",
    label="小结", title="这一节我们留下了什么",
    lead="这页收尾 4.1：总结对齐代码、跑通项目和理清五份文档分工这几项成果，记住动手前先问清楚正在定什么事。",
    html=sketch_recap(
        "一个习惯", "KEY",
        ["先问在定什么事", "再写进对应文档"],
        "这一节留下",
        ["和课件同一版的代码", "带出处的项目简报", "跑通一次的简单 JSON 示例", "五份文档各自管什么"],
        "下一节", "4.2 贴上需求原文，就能直接动手吗？", "从飞书里的需求笔记出发，写出第一份文档 Brief",
    ),
    steps=["一个判断", "留下的", "下一节"],
)

lesson.write()
