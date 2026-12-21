window.lesson = {
  "title": "我是怎么寻找和使用 Skill 的",
  "chapter": "第 7 章 · Harness",
  "section": "7.5",
  "scenes": [
    {
      "id": "P6-pown",
      "segment": "自己的需求",
      "title": "我是怎么寻找和使用 Skill 的",
      "lead": "把反复交代给 AI 的做法写成一份能重复使用的指导，就是创建个人 Skill 的一个起点。",
      "steps": [
        "我的经验",
        "卡兹克的写法适合我吗"
      ],
      "script": [
        "【操作提示｜停在开场的手写句子上。】\n\n大家好，之前群里有同学让我推荐一些好用的 skill，我先给一个结论哈。 最好用的 Skill，永远是自己根据实际需求创建的 Skill。这些 skill 经过你在实际工作中的打磨，肯定是最趁手的。你可以把 Skill 理解成一份写给 AI 的工作指导。哪些事先做，哪些地方要问你，做完拿什么检查，都可以写进去。\n\n比如你经常些一些活动通知。每次 AI 写完，你都得把第一段客套话删掉，再把报名时间和地点挪到前面。你已经知道自己想要什么了，下次完全可以把这个习惯提前告诉它。",
        "【操作提示｜显示卡兹克的写作例子，指向下方原仓库链接。】\n\n我很喜欢的一个博主 卡兹克，他开源了一个写公众号的 Skill，专门教 AI 用他的口吻和节奏写文章。很好用，但有个挺有意思的问题。写得越像卡兹克，就越像你吗？你写的是社团通知，读者可能只想知道自己还能不能报名。\n\n那我为什么还要花时间去找别人写的 Skill 呢？有些工作大家做法差不多，我可以直接借用。有些我想学的是一个内行怎么处理问题。还有一些，光是看到有人这么用 AI，就会让我想到自己以前根本没试过的做法。"
      ],
      "html": "<div class=\"sk-page\">\n<div class=\"sk-opening\" data-role=\"tool\">\n  <div>\n    <div class=\"sk-quote\">最好用的 Skill，<br>永远是自己根据<span>实际需求</span><br>创建的 Skill。</div>\n    <p class=\"sk-question\" data-reveal=\"1\">写得越像卡兹克，就越像你吗？</p>\n  </div>\n  <svg viewBox=\"0 0 420 320\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n<g stroke=\"var(--ink)\" stroke-width=\"3\" filter=\"url(#p-rough)\">\n  <path d=\"M49 57L283 22L324 251L89 293Z\" fill=\"var(--cl)\"/>\n  <g transform=\"rotate(6 210 140)\">\n    <path d=\"M103 25H296L346 75V279H103Z\" fill=\"var(--p-card)\"/>\n    <path d=\"M296 25V75H346\" fill=\"var(--cl)\"/>\n    <path d=\"M145 109H294M145 139H274M145 169H248\" stroke=\"var(--p-rule)\" stroke-width=\"5\"/>\n    <path d=\"M141 209l12 12 21-27M193 211H238M190 238Q226 234 252 238\" stroke=\"var(--c)\" stroke-width=\"6\"/>\n    <path d=\"M138 45V22a15 15 0 0 1 30 0v47a10 10 0 0 1-20 0V30\"/>\n  </g>\n  <g transform=\"rotate(34 315 183)\">\n    <path d=\"M294 58H333V228L314 276L294 228Z\" fill=\"var(--cl)\"/>\n    <path d=\"M294 58V45Q294 36 302 36H325Q333 36 333 45V58Z\" fill=\"var(--risk)\"/>\n    <path d=\"M294 74H333M294 228L304 220L314 228L324 220L333 228M304 220V75M324 220V75\"/>\n    <path d=\"M306 257H322L314 276Z\" fill=\"var(--ink)\"/>\n  </g>\n  <path d=\"M58 108L25 99M60 127L15 140M66 150L42 172\" stroke=\"var(--c)\" stroke-width=\"5\"/>\n</g>\n<text x=\"188\" y=\"77\" transform=\"rotate(6 210 140)\" fill=\"var(--ink)\" font-family=\"var(--p-mono)\" font-size=\"21\" font-weight=\"700\">SKILL.md</text>\n</svg>\n</div></div>",
      "refs": [
        {
          "kind": "live",
          "group": "作者的写作习惯",
          "text": "卡兹克 · khazix-writer",
          "url": "https://github.com/KKKKhazix/khazix-skills/blob/d7d6b2b20e6372e9be012d57897b7113d49b4f96/khazix-writer/SKILL.md"
        }
      ],
      "teaching": [],
      "source": "index.html#pown",
      "seconds": 90,
      "layout": "chapter-p6",
      "scriptTarget": [
        "P6-pown"
      ],
      "chapterPage": 31
    },
    {
      "id": "P6-pfind",
      "segment": "寻找渠道",
      "title": "去哪里找好用的 Skill？",
      "lead": "先用任务名和工具名缩小范围。看到感兴趣的条目，回到作者的仓库，确认它读什么、改什么、需要什么权限。",
      "steps": [
        "四类信息来源",
        "带着 CUDA 性能分析的需求找"
      ],
      "script": [
        "【操作提示｜从左边的四个入口讲到右边的英文搜索词。】\n\n找 Skill，我一般会带上自己手头要做的事。想看看基于我的目标，有哪些现成的可以选择。这种情况下推荐大家可以去 skills.sh 或者 SkillsMP 搜。知道自己用的是哪家的工具，就去官方仓库看它给的例子。平时在公众号、X 或者 B 站上看到一个演示，我会顺着作者给的链接找到 GitHub。\n\n比如我想分析一段 CUDA 代码为什么慢，搜索的时候就把 CUDA、性能分析的英文 profiling，还有 skill 放在一起。",
        "【操作提示｜显示一个候选仓库和试用前的检查项。】\n\n这里有个名字很接近的项目，ncu-cuda-profiling-skill。先读它的说明和 SKILL.md，看看它是要在我机器上跑分析工具，还是可以利用已经有的报告。接着看它调用了哪些脚本、会读哪些目录、会不会把数据发出去。\n\n如果只是想知道它能不能看懂性能报告，我会找一份公开的样例，先看它能否指出具体的指标和依据。工作里的私有报告不用拿去试。"
      ],
      "html": "<div class=\"sk-page\">\n<div class=\"sk-find\">\n  <div class=\"sk-sources\"><div><b>按任务找</b><span><a href=\"https://skills.sh/\" target=\"_blank\" rel=\"noopener\">skills.sh</a>　<a href=\"https://skillsmp.com/\" target=\"_blank\" rel=\"noopener\">SkillsMP</a></span></div><div><b>查源文件</b><span><a href=\"https://github.com/search?q=CUDA+profiling+skill&amp;type=repositories\" target=\"_blank\" rel=\"noopener\">GitHub 搜索</a>　<a href=\"https://github.com/trending\" target=\"_blank\" rel=\"noopener\">Trending</a></span></div><div><b>看官方示例</b><span><a href=\"https://github.com/anthropics/skills\" target=\"_blank\" rel=\"noopener\">Anthropic</a>　<a href=\"https://github.com/openai/plugins\" target=\"_blank\" rel=\"noopener\">OpenAI</a>　<a href=\"https://github.com/vercel-labs/agent-skills\" target=\"_blank\" rel=\"noopener\">Vercel</a></span></div><div><b>关注作者</b><span>X　微信公众号　知乎　B 站</span></div></div>\n  <div class=\"sk-search\" data-role=\"tool\">\n    <h3>想分析一段 CUDA 代码的性能</h3>\n    <div class=\"sk-query\"><svg viewBox=\"0 0 32 32\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><g stroke=\"currentColor\" stroke-width=\"2.6\"><circle cx=\"13\" cy=\"13\" r=\"9.8\"/><path d=\"M21 21L29 29\"/></g></svg>CUDA profiling skill</div>\n    <div data-reveal=\"1\" class=\"sk-find-result\">\n      <a href=\"https://github.com/maxiaosong1124/ncu-cuda-profiling-skill\" target=\"_blank\" rel=\"noopener\">ncu-cuda-profiling-skill</a>\n      <p>读 SKILL.md 和脚本，查文件与网络权限。<br>先拿一份公开样例试用。</p>\n    </div>\n  </div>\n</div></div>",
      "teaching": [],
      "source": "index.html#pfind",
      "seconds": 90,
      "layout": "chapter-p6",
      "scriptTarget": [
        "P6-pfind"
      ],
      "refs": [],
      "chapterPage": 32
    },
    {
      "id": "P6-prepos",
      "segment": "GitHub 合集",
      "title": "五个值得翻一翻的 Skill 合集",
      "lead": "同一个仓库可以收录很多 Skill。Star 数反映整个仓库受到的关注，挑选时应看具体任务和示例。",
      "steps": [
        "从需求挑仓库",
        "看作者把什么经验写了下来"
      ],
      "script": [
        "【操作提示｜先看前两行，再扫过文档、开发和图文三个方向。】\n\n如果还没想好搜什么，可以先翻翻这五个仓库。第一个是刚才提到的卡兹克。他会把自己反复做的事情整理出来，除了写作，还能看到他怎么调研、怎么分析磁盘空间。第二个是 Matt Pocock，他把程序员遇到的很多问题拆得很小。光是把一件事问清楚，就值得他单独写一份 Skill。\n\n要看文档处理的完整示例，可以去 Anthropic。想了解开发和代码审查，可以看 Addy Osmani。平时写公众号、做封面和文章配图，可以看宝玉的合集。",
        "【操作提示｜指向 Stars 列与日期，随后落到最右边的一列。】\n\n中间这一列是当时整个仓库的 Star 数。一个仓库里可能有几十个不同的 Skill，你很难从这个数字看出哪一个适合你。\n\n我会先挑一个任务，看看作者在哪一步做了我没想到的事。接下来用一个天文社办观星夜的例子，从做报名页面、定候补规则，一直看到最后的项目答辩。"
      ],
      "html": "<div class=\"sk-page\">\n<div class=\"sk-catalog\" data-role=\"tool\">\n  <div class=\"sk-repo sk-head\"><span>GitHub 仓库</span><span>Stars</span><span>什么时候打开</span><span>可以先看</span></div>\n  <div class=\"sk-repo\"><span><svg viewBox=\"0 0 36 30\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 26V5Q2 3 5 3H14L18 8H31Q34 8 34 11V26Z\" fill=\"var(--cl)\" stroke=\"var(--ct)\" stroke-width=\"2\"/><path d=\"M3 12H33\" stroke=\"var(--ct)\" stroke-width=\"2\"/></svg><a href=\"https://github.com/KKKKhazix/khazix-skills\" target=\"_blank\" rel=\"noopener\">KKKKhazix/khazix-skills</a></span><span>24.4k</span><span>想借鉴一个人的日常做法</span><span>写作、调研、磁盘分析</span></div><div class=\"sk-repo\"><span><svg viewBox=\"0 0 36 30\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 26V5Q2 3 5 3H14L18 8H31Q34 8 34 11V26Z\" fill=\"var(--cl)\" stroke=\"var(--ct)\" stroke-width=\"2\"/><path d=\"M3 12H33\" stroke=\"var(--ct)\" stroke-width=\"2\"/></svg><a href=\"https://github.com/mattpocock/skills\" target=\"_blank\" rel=\"noopener\">mattpocock/skills</a></span><span>354k</span><span>有想法，需求还没想清楚</span><span>grilling 分轮追问</span></div><div class=\"sk-repo\"><span><svg viewBox=\"0 0 36 30\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 26V5Q2 3 5 3H14L18 8H31Q34 8 34 11V26Z\" fill=\"var(--cl)\" stroke=\"var(--ct)\" stroke-width=\"2\"/><path d=\"M3 12H33\" stroke=\"var(--ct)\" stroke-width=\"2\"/></svg><a href=\"https://github.com/anthropics/skills\" target=\"_blank\" rel=\"noopener\">anthropics/skills</a></span><span>210k</span><span>想看官方的完整示例</span><span>文档处理、设计、测试</span></div><div class=\"sk-repo\"><span><svg viewBox=\"0 0 36 30\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 26V5Q2 3 5 3H14L18 8H31Q34 8 34 11V26Z\" fill=\"var(--cl)\" stroke=\"var(--ct)\" stroke-width=\"2\"/><path d=\"M3 12H33\" stroke=\"var(--ct)\" stroke-width=\"2\"/></svg><a href=\"https://github.com/addyosmani/agent-skills\" target=\"_blank\" rel=\"noopener\">addyosmani/agent-skills</a></span><span>126k</span><span>想把开发流程分步写清楚</span><span>规划、测试、代码审查</span></div><div class=\"sk-repo\"><span><svg viewBox=\"0 0 36 30\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 26V5Q2 3 5 3H14L18 8H31Q34 8 34 11V26Z\" fill=\"var(--cl)\" stroke=\"var(--ct)\" stroke-width=\"2\"/><path d=\"M3 12H33\" stroke=\"var(--ct)\" stroke-width=\"2\"/></svg><a href=\"https://github.com/JimLiu/baoyu-skills\" target=\"_blank\" rel=\"noopener\">JimLiu/baoyu-skills</a></span><span>28.6k</span><span>想把文章做成图文稿</span><span>封面、插图、排版</span></div>\n  <div class=\"sk-foot\"><span>GitHub 仓库 Star 数约值 · 2026-12-21</span><b data-reveal=\"1\">先看作者怎么做，再用自己的任务试一次。</b></div>\n</div></div>",
      "teaching": [],
      "source": "index.html#prepos",
      "seconds": 90,
      "layout": "chapter-p6",
      "scriptTarget": [
        "P6-prepos"
      ],
      "refs": [],
      "chapterPage": 33
    },
    {
      "id": "P6-pplay",
      "segment": "三个有趣的 Skill",
      "title": "让 AI 做一个帮你写 Prompt 的界面",
      "lead": "Playground 把不容易描述的偏好变成控件。试试「宽松」，再只恢复圆角，观察下方那条可以复制的要求。",
      "steps": [
        "卡片有点挤",
        "试一试宽松",
        "只保留偏离默认值的要求",
        "类似 Skill 推荐"
      ],
      "script": [
        "【操作提示｜保留默认值，指向活动卡片和两条滑块。】\n\n假设天文社请你做了这个报名页，社长看完说，卡片有点挤，能不能让它舒服一点？你可能也觉得有点挤，可是要你直接写一段 Prompt，说四周到底应该空出多少个像素，这就不太好答了。\n\nAnthropic 的 Playground 提供了一个很有意思的做法。让 AI 先做一个能调参数、看预览，还能帮你写 Prompt 的小网页。这里是按这个思路做的课程示例。",
        "【操作提示｜前进一步切到宽松预设。可拖动滑块，再点宽松恢复。】\n\n我把内边距从十二改到二十八，信息离边框远了一点。宽松这个预设还顺便把圆角调到了二十。现在看最下面，Prompt 已经跟着变了，两处要求都在。\n\n你可以来回拖动滑块，直到它看着合适。这里最方便的一点是，你只需要判断眼前两个效果哪一个更好，就能把自己的选择表达出来。",
        "【操作提示｜前进一步只恢复圆角。指向输出行，可点复制。】\n\n假设我觉得留白合适，但原来的圆角更好看。把圆角恢复到十二以后，下面只剩一条要求，把观星夜报名卡片的四周内边距设成二十八像素。\n\n这是原作者特意写进去的一条规则。只写跟默认值不同的选择，还得把对象讲清楚。复制出去，另一个没见过这个调节界面的 AI，也知道我想改哪个组件、改哪个属性。以后再碰到说不清的视觉偏好，可以先请 AI 做个这样的工具。",
        "【操作提示｜前进一步，显示「类似 Skill 推荐」，指向 design-lab 和 Impeccable。】\n\n还是这张报名卡片。如果连布局都没定，可以看看 design-lab，先拿几种排法比一比。要是页面已经做好了，想查查手机上哪里看不清、哪里不好点，我会从 Impeccable 开始。选哪一个，得看手上这张卡片做到了哪一步。"
      ],
      "html": "<div class=\"sk-page\">\n<div class=\"sk-play\" data-role=\"tool\">\n  <div class=\"sk-tabs\">\n    <b data-panel=\"playground\">Playground · 调整参数</b>\n    <b data-panel=\"skills\" hidden>按用途挑前端 Skill</b>\n    <div class=\"sk-btns\">\n      <button data-view=\"playground\" aria-pressed=\"true\">调整参数</button>\n      <button data-view=\"skills\" aria-pressed=\"false\">类似 Skill 推荐</button>\n    </div>\n  </div>\n  <div class=\"sk-adjust\" data-panel=\"playground\">\n    <h3>“这张活动卡片有点挤。”</h3>\n    <label>内边距 <input type=\"range\" min=\"8\" max=\"36\" step=\"2\" value=\"12\" data-size=\"pad\"><output>12 px</output></label>\n    <label>圆角 <input type=\"range\" min=\"0\" max=\"36\" step=\"2\" value=\"12\" data-size=\"radius\"><output>12 px</output></label>\n    <div class=\"sk-btns\"><button data-preset=\"0\">默认</button><button data-preset=\"1\">宽松</button><button data-preset=\"2\">只恢复圆角</button></div>\n  </div>\n  <div class=\"sk-stage\" data-panel=\"playground\">\n    <div class=\"sk-event\"><svg viewBox=\"0 0 420 115\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n<path fill=\"#182e51\" d=\"M0 0H420V115H0Z\"/><circle cx=\"18\" cy=\"22\" r=\"2\" fill=\"#fff8d9\"/><circle cx=\"61\" cy=\"17\" r=\"1.5\" fill=\"#fff8d9\"/><circle cx=\"136\" cy=\"28\" r=\"1.5\" fill=\"#fff8d9\"/><circle cx=\"191\" cy=\"47\" r=\"2\" fill=\"#fff8d9\"/><circle cx=\"223\" cy=\"13\" r=\"1.4\" fill=\"#fff8d9\"/><circle cx=\"279\" cy=\"47\" r=\"1.5\" fill=\"#fff8d9\"/><circle cx=\"315\" cy=\"23\" r=\"1.3\" fill=\"#fff8d9\"/><circle cx=\"370\" cy=\"54\" r=\"2\" fill=\"#fff8d9\"/><circle cx=\"394\" cy=\"18\" r=\"1.5\" fill=\"#fff8d9\"/><circle cx=\"123\" cy=\"66\" r=\"2\" fill=\"#fff8d9\"/>\n<circle cx=\"345\" cy=\"31\" r=\"21\" fill=\"#ffdf98\"/><circle cx=\"336\" cy=\"23\" r=\"18\" fill=\"#182e51\"/>\n<path d=\"M32 49L38 55L45 49L39 56L45 63L38 57L30 63L37 56Z\" fill=\"#ffdf98\"/>\n<path d=\"M0 79L32 64L76 87L98 75L145 98L232 53L264 78L291 71L349 92L420 54V115H0Z\" fill=\"#486984\"/>\n<path d=\"M0 88L64 77L115 99L195 88L255 101L325 72L374 86L420 67V115H0Z\" fill=\"#0d655e\"/>\n<path d=\"M0 91Q134 119 208 102T420 89V115H0Z\" fill=\"#0c2639\"/>\n<g stroke=\"#0c2639\" stroke-width=\"4\"><path d=\"M79 62L56 109M79 62L101 109M79 62V105\"/>\n<path d=\"M48 64L108 31L116 46L54 73Z\" fill=\"#fff4d9\"/><path d=\"M104 33L111 47M58 60L63 69\"/></g></svg><div><b>天文社 · 观星夜</b><span>周五 19:30</span></div></div>\n  </div>\n  <div class=\"sk-output\" data-panel=\"playground\"><b>Prompt</b><span aria-live=\"polite\"></span><button data-prompt-copy>复制</button></div>\n  <ul class=\"sk-picks\" data-panel=\"skills\" hidden><li><a href=\"https://github.com/openai/plugins/blob/main/plugins/build-web-apps/skills/frontend-app-builder/SKILL.md\" target=\"_blank\" rel=\"noopener\">OpenAI · frontend-app-builder</a><span>从零制作完整前端页面，包含浏览器检查</span><span>新页面</span></li><li><a href=\"https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md\" target=\"_blank\" rel=\"noopener\">Anthropic · frontend-design</a><span>先定主题、字体、颜色和布局方向</span><span>视觉设计</span></li><li><a href=\"https://github.com/pbakaus/impeccable\" target=\"_blank\" rel=\"noopener\">Impeccable</a><span>审查并改进已有页面的层级、响应式和可访问性</span><span>改现有页面</span></li><li><a href=\"https://github.com/0xdesign/design-plugin/tree/main/design-and-refine/skills/design-lab\" target=\"_blank\" rel=\"noopener\">0xdesign · design-lab</a><span>生成多个 UI 方向，收集反馈后再实现</span><span>比较方案</span></li><li><a href=\"https://github.com/nextlevelbuilder/ui-ux-pro-max-skill\" target=\"_blank\" rel=\"noopener\">UI/UX Pro Max</a><span>生成风格、配色、字体和 UX 规则</span><span>设计系统</span></li></ul>\n</div></div>",
      "refs": [
        {
          "kind": "live",
          "group": "交互示意依据",
          "text": "Anthropic · Playground",
          "url": "https://github.com/anthropics/claude-plugins-official/blob/c9308d8f85c0dd11919e9c9620743e5246980241/plugins/playground/skills/playground/SKILL.md#L25-L35"
        }
      ],
      "teaching": [],
      "source": "index.html#pplay",
      "seconds": 120,
      "layout": "chapter-p6",
      "scriptTarget": [
        "P6-pplay"
      ],
      "chapterPage": 34
    },
    {
      "id": "P6-pgrill",
      "segment": "三个有趣的 Skill",
      "title": "让 AI 反过来拷问你",
      "lead": "Grilling 把现在能决定的问题放在同一轮。选一种递补方式，观察下一轮还有什么需要问。",
      "steps": [
        "报名满了，怎么递补",
        "换个决定，下一问也变",
        "写成能检查的规则",
        "类似 Skill 推荐"
      ],
      "script": [
        "【操作提示｜先看第一轮，暂时保留“先通知，等确认”。】\n\n页面做好了，社长又说，活动报满以后，加个候补功能吧。要是直接开始写代码，AI 可能就替你做了几个本来应该由你做的决定。\n\nMatt Pocock 的 Grilling 就是让 AI 反过来拷问你。比如按什么顺序排队，有人取消以后空位怎么分，这两个问题现在就能谈。我们先定按报名时间排，空位出来之后先通知第一位，等他确认。",
        "【操作提示｜显示第二轮。点自动递补，再切回先通知、等确认。】\n\n既然要等，就得问一句，给这位同学留多久？这里我们约定两小时。现在换个回答试试，假如第一位同学直接递补成功，还需要问他等多久吗？你看，问题变成了怎么告诉他已经报上了。\n\n所以这份 Skill 是分轮问。能一起决定的就一起问，依赖前面答案的问题放到下一轮。至于项目里已经有没有通知功能，让 AI 自己去查代码。哪些规则需要人拍板，这才值得问。",
        "【操作提示｜选中先通知、等确认，显示 19:00 至 21:00 的例子。】\n\n我们回到等确认的方案。假设周三晚上七点发出通知，到了九点还没有确认，系统应该把名额顺延给下一位。\n\n现在再回头看最开始那句加个候补功能。多问这两轮，我们已经得到了一条可以检查的规则。拿它去看程序到底在九点做了什么，就能判断实现得对不对。",
        "【操作提示｜前进一步，显示「类似 Skill 推荐」，指向 pre-mortem。】\n\n候补规则定了，还可以换个角度想。假设观星夜结束后，有同学投诉，自己看到通知时，名额已经给了别人。哪里可能出了问题？\n\n这就是 pre-mortem 的思路，先假想一次失败，再倒推可能漏掉的条件。比如那两小时，到底从系统发出通知算，还是从同学收到通知算？这两个时间可能差得很远。"
      ],
      "html": "<div class=\"sk-page\">\n<div class=\"sk-grill-shell\" data-role=\"tool\">\n  <div class=\"sk-tabs\">\n    <b data-grill-label=\"demo\">候补功能 · 需求讨论示例</b>\n    <b data-grill-label=\"recommend\" hidden>按用途挑选类似 Skill</b>\n    <div class=\"sk-btns\">\n      <button data-grill-view=\"demo\" aria-pressed=\"true\">候补示例</button>\n      <button data-grill-view=\"recommend\" aria-pressed=\"false\">类似 Skill 推荐</button>\n    </div>\n  </div>\n  <div data-grill-panel=\"demo\">\n    <div class=\"sk-grill\">\n      <div class=\"sk-round\" data-role=\"agent\">\n        <small>第一轮 · 需求讨论示例</small>\n        <h3>“给观星夜加个候补功能。”</h3>\n        <p>按什么顺序排队？<b>按报名时间。</b></p>\n        <p>有人取消，空位怎么分？</p>\n        <div class=\"sk-btns\"><button data-branch=\"confirm\" aria-pressed=\"true\">先通知，等确认</button><button data-branch=\"auto\" aria-pressed=\"false\">自动递补</button></div>\n      </div>\n      <div class=\"sk-next\" data-reveal=\"1\" data-role=\"tool\">\n        <small>第二轮 · 取决于前面的选择</small>\n        <div data-answer=\"confirm\">\n          <h3>通知发出后，名额留多久？</h3>\n          <p>给 2 小时。到期还没确认，就通知下一位。</p>\n          <div class=\"sk-policy\" data-reveal=\"2\">19:00 发出通知，21:00 仍未确认<br><b>名额顺延给下一位</b></div>\n        </div>\n        <div data-answer=\"auto\" hidden>\n          <h3>递补成功后，怎么告知本人？</h3>\n          <p>发站内通知，告诉他已经报名成功。</p>\n          <div class=\"sk-policy\" data-reveal=\"2\">19:00 有人取消，第一位候补自动补上<br><b>立即通知本人，不用等确认</b></div>\n        </div>\n      </div>\n    </div>\n  </div>\n  <div data-grill-panel=\"recommend\" hidden>\n    <ul class=\"sk-picks\"><li><a href=\"https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/brainstorming/SKILL.md\" target=\"_blank\" rel=\"noopener\">Superpowers · brainstorming</a><span>需求不完整时比较方案，再写设计文档</span><span>需求澄清</span></li><li><a href=\"https://github.com/EveryInc/compound-engineering-plugin/blob/0f34f50bb6353d0f880ab84d94e88ef4691e6536/skills/ce-ideate/SKILL.md\" target=\"_blank\" rel=\"noopener\">Compound Engineering · ce-ideate</a><span>先发散多个想法，再批评并筛选</span><span>开放发散</span></li><li><a href=\"https://github.com/garrytan/gstack/blob/55b2558967de9f034080762939567cc04f9d2f57/office-hours/SKILL.md\" target=\"_blank\" rel=\"noopener\">gstack · office-hours</a><span>从产品方向讨论到替代方案和设计文档</span><span>产品探索</span></li><li><a href=\"https://github.com/phuryn/pm-skills/blob/9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef/pm-execution/skills/pre-mortem/SKILL.md\" target=\"_blank\" rel=\"noopener\">pm-skills · pre-mortem</a><span>假设项目失败，反推风险和遗漏</span><span>风险检查</span></li><li><a href=\"https://github.com/phuryn/pm-skills/blob/9af7bfd0bc47fdad43c2eaa7a43cd13918e7aaef/pm-product-discovery/skills/opportunity-solution-tree/SKILL.md\" target=\"_blank\" rel=\"noopener\">pm-skills · opportunity-solution-tree</a><span>按目标、机会、方案和实验组织探索</span><span>用户研究</span></li></ul>\n  </div>\n</div></div>",
      "refs": [
        {
          "kind": "live",
          "group": "追问方法",
          "text": "Matt Pocock · Grilling",
          "url": "https://github.com/mattpocock/skills/blob/6634aff3416b6cd9cc6ac825ab68349096ff35eb/skills/productivity/grilling/SKILL.md#L6-L30"
        }
      ],
      "teaching": [],
      "source": "index.html#pgrill",
      "seconds": 120,
      "layout": "chapter-p6",
      "scriptTarget": [
        "P6-pgrill"
      ],
      "chapterPage": 35
    },
    {
      "id": "P6-pslides",
      "segment": "三个有趣的 Skill",
      "title": "答辩 PPT，先看三种风格再选",
      "lead": "Frontend Slides 用真实标题生成单页预览，再展开成浏览器播放的 HTML 演示文稿。这里可以切换封面和正文页，检查同一套设计能否放下候补规则。",
      "steps": [
        "同一份内容，三种封面",
        "正文页还读得清吗",
        "类似 Skill 推荐"
      ],
      "script": [
        "【操作提示｜展示三份封面，可点任一封面选择。】\n\n项目做完，期末还要答辩。如果让你用几个形容词描述喜欢的 PPT 风格，可能说了半天，做出来还是跟想象中不一样。\n\nZara Zhang 的 Frontend Slides 会先用你的内容做三份单页预览。这三张是我们为观星夜画的样稿。左边用行星轨道，中间像一张纸质星图，右边是傍晚的山。挑一张你愿意拿来做答辩的，通常就比从头描述一套设计容易多了。",
        "【操作提示｜切到正文页，再用封面、正文页两个按钮来回比较，最后停在正文页。】\n\n我还会多做一步，把刚才那条候补规则放进去看看。第一眼能不能看到两小时？坐在教室最后一排，三行字能不能读清楚？有时候封面看起来很好，换成正文才发现字太小了。\n\n这个工具最后生成的是浏览器里放映的 HTML 演示文稿，也可以把现有 PowerPoint 转成网页。如果老师要求交一个可编辑的 PowerPoint 文件，就要提前确认交付格式。",
        "【操作提示｜前进一步，显示「类似 Skill 推荐」，对照宝玉和 Anthropic 两行。】\n\n假设答辩前一天，社长把候补确认时间从两小时改成了一小时。你能在 PowerPoint 里直接改这个数字吗？\n\n宝玉的做法是把每一页画成一张图，再合成 PPTX。这个数字也在图里。要是组员还得接着改稿，我会先试试 Anthropic 的 PPTX Skill，套用学校的模板做一页，打开文件，看看能不能选中这几个字直接改。"
      ],
      "html": "<div class=\"sk-page\">\n<div class=\"sk-design\" data-role=\"tool\">\n  <div class=\"sk-tabs\">\n    <b data-panel=\"samples\">观星夜项目答辩 · 自编样稿</b>\n    <b data-panel=\"skills\" hidden>按答辩需求选 Skill</b>\n    <div class=\"sk-btns\">\n      <button data-view=\"cover\">封面</button>\n      <button data-view=\"info\">正文页</button>\n      <button data-view=\"skills\">类似 Skill 推荐</button>\n    </div>\n  </div>\n  <div class=\"sk-covers\" data-panel=\"samples\">\n<button class=\"sk-theme\" data-style=\"0\" aria-pressed=\"true\">\n  <span class=\"sk-sample\">\n    <span class=\"sk-cover\"><svg viewBox=\"0 0 360 200\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n<g transform=\"rotate(-35 265 92)\" stroke=\"#a8dbd4\" stroke-width=\"1.1\">\n<circle cx=\"265\" cy=\"92\" r=\"111\"/><circle cx=\"265\" cy=\"92\" r=\"89\"/><circle cx=\"265\" cy=\"92\" r=\"66\"/>\n<ellipse cx=\"265\" cy=\"92\" rx=\"155\" ry=\"26\"/><circle cx=\"265\" cy=\"92\" r=\"43\" fill=\"#ffcc70\" stroke=\"none\"/>\n<path d=\"M136 107Q265 133 390 107\"/><circle cx=\"355\" cy=\"93\" r=\"7\" fill=\"#f7f3e9\"/>\n</g></svg><span>天文社　/　项目答辩</span><strong>观星夜<br>报名系统</strong></span>\n    <span class=\"sk-info\" hidden><strong>有了空位，谁来补？</strong><span>01　按报名时间排列候补</span><span>02　通知第一位，保留 2 小时</span><span>03　到期未确认，通知下一位</span></span>\n  </span>\n  <span class=\"sk-name\">深空轨道</span>\n</button>\n<button class=\"sk-theme\" data-style=\"1\" aria-pressed=\"false\">\n  <span class=\"sk-sample\">\n    <span class=\"sk-cover\"><svg viewBox=\"0 0 360 200\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n<g stroke=\"#243042\" stroke-width=\"1.4\"><path d=\"M210 192L302 155L269 89L343 51L288 13L269 89L204 73L210 192\"/>\n<circle cx=\"269\" cy=\"89\" r=\"56\" stroke-dasharray=\"3 6\"/></g>\n<g fill=\"#b64a21\"><circle cx=\"210\" cy=\"192\" r=\"7\"/><circle cx=\"302\" cy=\"155\" r=\"7\"/><circle cx=\"343\" cy=\"51\" r=\"7\"/>\n<circle cx=\"288\" cy=\"13\" r=\"6\"/><circle cx=\"204\" cy=\"73\" r=\"6\"/><path d=\"M269 52Q269 89 307 89Q269 89 269 125Q269 89 232 89Q269 89 269 52\"/></g></svg><span>天文社　/　项目答辩</span><strong>观星夜<br>报名系统</strong></span>\n    <span class=\"sk-info\" hidden><strong>有了空位，谁来补？</strong><span>01　按报名时间排列候补</span><span>02　通知第一位，保留 2 小时</span><span>03　到期未确认，通知下一位</span></span>\n  </span>\n  <span class=\"sk-name\">纸上星图</span>\n</button>\n<button class=\"sk-theme\" data-style=\"2\" aria-pressed=\"false\">\n  <span class=\"sk-sample\">\n    <span class=\"sk-cover\"><svg viewBox=\"0 0 360 200\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n<circle cx=\"279\" cy=\"74\" r=\"50\" fill=\"#ffedab\"/>\n<path d=\"M0 147L74 118L132 150L215 99L267 134L360 86V200H0Z\" fill=\"#e78a5c\"/>\n<path d=\"M0 143L87 179L178 143L230 158L315 109L360 122V200H0Z\" fill=\"#285d55\"/>\n<path d=\"M0 180L58 169L116 185L232 167L301 141L360 183V200H0Z\" fill=\"#102e37\"/></svg><span>天文社　/　项目答辩</span><strong>观星夜<br>报名系统</strong></span>\n    <span class=\"sk-info\" hidden><strong>有了空位，谁来补？</strong><span>01　按报名时间排列候补</span><span>02　通知第一位，保留 2 小时</span><span>03　到期未确认，通知下一位</span></span>\n  </span>\n  <span class=\"sk-name\">山间暮色</span>\n</button></div>\n  <ul class=\"sk-picks\" data-panel=\"skills\" hidden><li><a href=\"https://github.com/op7418/guizang-ppt-skill\" target=\"_blank\" rel=\"noopener\">归藏 · Guizang PPT</a><span>看演讲备注，按页计时排练</span><span>HTML</span></li><li><a href=\"https://github.com/JimLiu/baoyu-skills/tree/main/skills/baoyu-slide-deck\" target=\"_blank\" rel=\"noopener\">宝玉 · baoyu-slide-deck</a><span>按大纲逐页生成图片，图中文字不能直接改</span><span>PPTX / PDF</span></li><li><a href=\"https://github.com/anthropics/skills/tree/main/skills/pptx\" target=\"_blank\" rel=\"noopener\">Anthropic · PPTX</a><span>套用学校模板，直接在 PowerPoint 里改字</span><span>可编辑 PPTX</span></li><li><a href=\"https://github.com/hugohe3/ppt-master\" target=\"_blank\" rel=\"noopener\">PPT Master</a><span>用原生图形、图表和公式展示研究结果</span><span>可编辑 PPTX</span></li><li><a href=\"https://github.com/slidevjs/slidev/tree/main/skills/slidev\" target=\"_blank\" rel=\"noopener\">Slidev Skill</a><span>用 Markdown 写技术分享，逐步高亮代码</span><span>HTML / PDF / PPTX</span></li></ul>\n</div></div>",
      "refs": [
        {
          "kind": "live",
          "group": "HTML 演示文稿",
          "text": "Zara Zhang · Frontend Slides",
          "url": "https://github.com/zarazhangrui/frontend-slides"
        },
        {
          "kind": "live",
          "group": "",
          "text": "三版预览的写法",
          "url": "https://github.com/zarazhangrui/frontend-slides/blob/9906a34d640d2111f724544cbc50f7f130569ae1/SKILL.md#L134-L157"
        }
      ],
      "teaching": [],
      "source": "index.html#pslides",
      "seconds": 120,
      "layout": "chapter-p6",
      "scriptTarget": [
        "P6-pslides"
      ],
      "chapterPage": 36
    },
    {
      "id": "P6-pgpu",
      "segment": "我的 CUDA 工具",
      "title": "做 CUDA 开发时，我常用这三个仓库",
      "lead": "三个层次的问题，需要不同的证据。第一个仓库提供文档和源码检索，第二个能分析推理的运行记录，第三个聚焦单个 GPU 内核。",
      "steps": [
        "三个不同的问题",
        "按问题选择仓库"
      ],
      "script": [
        "【操作提示｜顺着文档、时间线和放大镜依次讲三个问题。】\n\n说几个我平时做 CUDA 开发会用到的仓库。CUDA 是在 NVIDIA 的 GPU 上编写并行程序的一套开发平台。就算你没写过 CUDA，也可以先看我碰到的是哪一类问题。\n\n一种是某条指令到底怎么用，我想看文档和能工作的代码。另一种是一次模型推理花的时间太长，我得知道时间花在哪一步。再往下，已经找到某个特别耗时的 GPU 内核，也就是在 GPU 上执行的一段程序，我才会去追问这段程序为什么慢。",
        "【操作提示｜显示对应的三个仓库入口。】\n\n查资料，我会看 slowlyC 的 agent-gpu-skills。里面既有 CUDA 和 PTX 的文档，也有 CUTLASS 这些库的源码检索入口。想看整段推理，可以看 BBuf 的合集。里面有读取 Torch Profiler 记录的工具，能对着时间线找实际执行过的操作。\n\n如果问题已经缩小到一个 GPU 内核，就可以用右边的 Skill，配合 NVIDIA 的 Nsight Compute 看更细的指标。你做前端或者后端也可以这样找。先分清自己是缺一段用法、缺一次运行记录，还是需要解释记录里的某个现象。"
      ],
      "html": "<div class=\"sk-page\"><div class=\"sk-gpu\"><div data-role=\"tool\"><svg viewBox=\"0 0 160 110\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><g stroke=\"var(--ct)\" stroke-width=\"3.2\" filter=\"url(#p-rough)\">\n<path d=\"M18 22Q51 9 79 32Q111 9 144 22V85Q110 74 79 94Q47 74 18 85Z\" fill=\"var(--cl)\"/>\n<path d=\"M79 32V94M30 37Q47 32 65 43M30 50Q47 45 65 56M30 63Q46 58 58 66M102 40L94 48L102 56M122 40L130 48L122 56M116 36L107 60\"/></g></svg><h3>查资料</h3><p>这条 CUDA 指令怎么用？<br>查文档，再看 CUTLASS 源码。</p>\n      <div data-reveal=\"1\"><a href=\"https://github.com/slowlyC/agent-gpu-skills\" target=\"_blank\" rel=\"noopener\">agent-gpu-skills</a></div></div><div data-role=\"agent\"><svg viewBox=\"0 0 160 110\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><g stroke=\"var(--ct)\" stroke-width=\"3.2\" filter=\"url(#p-rough)\">\n<path d=\"M7 9V94H155M18 20H146M18 49H146M18 78H146\" stroke-dasharray=\"3 6\"/>\n<g fill=\"var(--cl)\"><rect x=\"18\" y=\"13\" width=\"76\" height=\"15\" rx=\"3\"/><rect x=\"102\" y=\"13\" width=\"44\" height=\"15\" rx=\"3\"/>\n<rect x=\"42\" y=\"41\" width=\"25\" height=\"15\" rx=\"3\"/><rect x=\"112\" y=\"41\" width=\"34\" height=\"15\" rx=\"3\"/>\n<rect x=\"54\" y=\"70\" width=\"80\" height=\"15\" rx=\"3\"/></g><rect x=\"73\" y=\"41\" width=\"30\" height=\"15\" rx=\"3\" fill=\"var(--c)\"/></g></svg><h3>看整段推理</h3><p>时间花在了哪一步？<br>读 Torch Profiler 的时间线。</p>\n      <div data-reveal=\"1\"><a href=\"https://github.com/BBuf/AI-Infra-Auto-Driven-SKILLS\" target=\"_blank\" rel=\"noopener\">AI-Infra-Auto-Driven-SKILLS</a></div></div><div data-role=\"ctx\"><svg viewBox=\"0 0 160 110\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><g stroke=\"var(--ct)\" stroke-width=\"3.2\" filter=\"url(#p-rough)\">\n<circle cx=\"72\" cy=\"45\" r=\"37\" fill=\"var(--cl)\"/>\n<path d=\"M98 71L131 99\" stroke-width=\"11\"/><path d=\"M49 58V48M62 58V36M75 58V24M88 58V40\" stroke-width=\"7\"/></g></svg><h3>看单个算子</h3><p>这个 GPU 内核慢在哪儿？<br>用 Nsight Compute 查指标。</p>\n      <div data-reveal=\"1\"><a href=\"https://github.com/maxiaosong1124/ncu-cuda-profiling-skill\" target=\"_blank\" rel=\"noopener\">ncu-cuda-profiling-skill</a></div></div></div></div>",
      "teaching": [],
      "source": "index.html#pgpu",
      "seconds": 90,
      "layout": "chapter-p6",
      "scriptTarget": [
        "P6-pgpu"
      ],
      "refs": [],
      "chapterPage": 37
    },
    {
      "id": "P6-prules",
      "segment": "我的 CUDA 工具",
      "title": "已经有别人写好的 Skill 了，为什么还要自己写？",
      "lead": "现成的 Skill 能帮我分析代码慢在哪儿。改完以后，看到哪些证据我才相信它变快了？把平时的追问写成规则，下一次就知道该检查什么。",
      "steps": [
        "别人写的 Skill 能帮我做什么",
        "我总要追问 AI 什么",
        "把反复交代的要求写成规则"
      ],
      "script": [
        "【操作提示｜回看三个仓库，指向右边分析 GPU 内核的 Skill。】\n\n查资料、看推理时间线、分析一个 GPU 内核，都有现成的 Skill。那我还需要自己写什么呢？\n\n比如，用右边这个 Skill 看性能报告，能帮我找到值得改的地方。等 AI 改完代码，我要看什么才能确定它真的变快了？",
        "【操作提示｜展示模拟对话，指向“明显提升”和“还没运行”。】\n\n假设 AI 跟我说，改用了共享内存，性能明显提升。我就问，你跑过了吗？原来要多久？改完核对过结果吗？这一问才发现，它连一次都没跑。\n\n用了共享内存，看代码就知道。有没有变快，得比较改前改后的耗时。每次都得追问这几句，为什么不在它动手前就把要求写下来呢？",
        "【操作提示｜从“原来要多久”横向读到右侧，再看最后两行。】\n\n就拿“原来要多久”这句来说。等代码改完才问，还得回头找原来的版本。所以我在自己的 Skill 里写，修改前先跑原版，把正确的输出和耗时都存下来。改完先核对输出，再用同一张卡、同样的输入比时间。\n\n用最后一条检查刚才那段对话。新版还没跑，AI 就该说，改用了共享内存，性能未测。\n\n别人分析问题的方法，我可以借来用。自己反复提醒 AI 的话，像这样改成一条条能检查的要求，我就知道自己的 Skill 里该写什么了。"
      ],
      "html": "<div class=\"sk-page\">\n<div class=\"sk-rules\" data-role=\"tool\">\n  <div data-reveal=\"0\">\n    <div class=\"sk-gpu\"><div data-role=\"tool\"><svg viewBox=\"0 0 160 110\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><g stroke=\"var(--ct)\" stroke-width=\"3.2\" filter=\"url(#p-rough)\">\n<path d=\"M18 22Q51 9 79 32Q111 9 144 22V85Q110 74 79 94Q47 74 18 85Z\" fill=\"var(--cl)\"/>\n<path d=\"M79 32V94M30 37Q47 32 65 43M30 50Q47 45 65 56M30 63Q46 58 58 66M102 40L94 48L102 56M122 40L130 48L122 56M116 36L107 60\"/></g></svg><h3>查阅技术资料</h3><a href=\"https://github.com/slowlyC/agent-gpu-skills\" target=\"_blank\" rel=\"noopener\">agent-gpu-skills</a></div><div data-role=\"agent\"><svg viewBox=\"0 0 160 110\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><g stroke=\"var(--ct)\" stroke-width=\"3.2\" filter=\"url(#p-rough)\">\n<path d=\"M7 9V94H155M18 20H146M18 49H146M18 78H146\" stroke-dasharray=\"3 6\"/>\n<g fill=\"var(--cl)\"><rect x=\"18\" y=\"13\" width=\"76\" height=\"15\" rx=\"3\"/><rect x=\"102\" y=\"13\" width=\"44\" height=\"15\" rx=\"3\"/>\n<rect x=\"42\" y=\"41\" width=\"25\" height=\"15\" rx=\"3\"/><rect x=\"112\" y=\"41\" width=\"34\" height=\"15\" rx=\"3\"/>\n<rect x=\"54\" y=\"70\" width=\"80\" height=\"15\" rx=\"3\"/></g><rect x=\"73\" y=\"41\" width=\"30\" height=\"15\" rx=\"3\" fill=\"var(--c)\"/></g></svg><h3>分析推理耗时</h3><a href=\"https://github.com/BBuf/AI-Infra-Auto-Driven-SKILLS\" target=\"_blank\" rel=\"noopener\">AI-Infra-Auto-Driven-SKILLS</a></div><div data-role=\"ctx\"><svg viewBox=\"0 0 160 110\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><g stroke=\"var(--ct)\" stroke-width=\"3.2\" filter=\"url(#p-rough)\">\n<circle cx=\"72\" cy=\"45\" r=\"37\" fill=\"var(--cl)\"/>\n<path d=\"M98 71L131 99\" stroke-width=\"11\"/><path d=\"M49 58V48M62 58V36M75 58V24M88 58V40\" stroke-width=\"7\"/></g></svg><h3>分析 GPU 内核</h3><a href=\"https://github.com/maxiaosong1124/ncu-cuda-profiling-skill\" target=\"_blank\" rel=\"noopener\">ncu-cuda-profiling-skill</a></div></div>\n    <p class=\"sk-rule-question\">有了这些工具，还有哪些事需要我<span>反复提醒 AI</span>？</p>\n  </div>\n  <div data-reveal=\"1\">\n    <div class=\"sk-dialogue\">\n      <small>模拟对话 · 优化一段 CUDA 代码</small>\n      <p data-role=\"agent\"><b>AI</b><span>改用了共享内存，性能已经<strong data-role=\"gate\">明显提升</strong>。</span></p>\n      <p class=\"sk-me\"><b>我</b><span>你跑过了吗？原来要多久？改完核对过结果吗？</span></p>\n      <p data-role=\"agent\"><b>AI</b><span>只改了代码，还没运行。</span></p>\n    </div>\n    <p class=\"sk-rule-question\">每次都要追问，能不能<span>提前写下来</span>？</p>\n  </div>\n  <div data-reveal=\"2\">\n    <table class=\"sk-rule-pairs\">\n      <thead><tr><th scope=\"col\">我经常对 AI 说的话</th><th scope=\"col\">我写进 <code>SKILL.md</code> 的规则</th></tr></thead>\n      <tbody>\n        <tr><th scope=\"row\">你在哪张卡上测的？</th><td>记录 GPU 型号、架构和输入规模</td></tr>\n        <tr><th scope=\"row\">原来要多久？</th><td>修改前保存正确的输出和耗时，作为基线</td></tr>\n        <tr><th scope=\"row\">你怎么知道瓶颈在这里？</th><td>用性能分析数据定位瓶颈</td></tr>\n        <tr><th scope=\"row\">改完核对过结果吗？</th><td>先核对输出，再在相同条件下比较耗时</td></tr>\n        <tr><th scope=\"row\">没跑过就别说变快了。</th><td>没有实测，就写明<strong>“性能未测”</strong></td></tr>\n      </tbody>\n    </table>\n    <p class=\"sk-rule-question\">借用别人的专业方法，把<span>自己反复强调的要求</span>写进自己的 Skill。</p>\n  </div>\n</div></div>",
      "teaching": [],
      "source": "index.html#prules",
      "seconds": 90,
      "layout": "chapter-p6",
      "scriptTarget": [
        "P6-prules"
      ],
      "refs": [],
      "chapterPage": 38
    },
    {
      "id": "P6-pwrite",
      "segment": "文字润色",
      "title": "让 AI 写出来的通知，更像你写的",
      "lead": "Humanizer 可以帮你删掉空话。改完再对照原稿，尤其检查时间、操作要求和没有按时操作的后果。",
      "steps": [
        "哪句话能帮候补同学做决定",
        "删空话，保留时间和后果",
        "把反复交代的事写成自己的规则"
      ],
      "script": [
        "【操作提示｜读原稿，找到 2 小时这个条件。】\n\n最后分享一个大家都能试的写作工具。还记得观星夜的候补规则吗？现在第一位候补同学刚收到这条通知。他最关心的是我有没有机会参加、还要做什么、最晚什么时候得做。读到第一句结束，这几件事一件也没弄明白。",
        "【操作提示｜把两版文字放在一起，检查计时起点、时限与后果。】\n\n中文可以看 Humanizer-zh，英文可以看 Humanizer。右边是我们自己改的一版。把那句机制全面升级删掉，直接说有空位了。再核对一下，从收到通知开始算，两小时之内确认，没确认就顺延给下一位。这些事实都得留下。\n\n如果改完只剩一句请尽快确认，读起来再顺，这条通知也不够用。",
        "【操作提示｜落到下方的个人写作规则，结束本节。】\n\n现在可以把自己的要求写出来了。以后替天文社写通知，先说对方要做什么，写清截止时间和逾期的后果。如果材料里没写，就先问我。\n\n回想一下，你最近哪句话已经对 AI 说过好几遍了？把它写下来，找上一次出错的例子再试一遍。这就是你自己那份 Skill 的起点。"
      ],
      "html": "<div class=\"sk-page\">\n<div class=\"sk-write\">\n  <div class=\"sk-edits\">\n    <div data-role=\"gate\">\n      <small>天文社 · 通知原稿</small>\n      <p><span>为进一步提升同学们的报名体验，观星夜活动候补机制现已全面升级。</span>现有一个空位，请在收到通知后 <b>2 小时内</b>确认，逾期名额将顺延给下一位。</p>\n    </div>\n    <div data-role=\"tool\" data-reveal=\"1\">\n      <small>改写示例</small>\n      <p>观星夜有空位了！请在收到通知后 <b>2 小时内</b>确认。到时没确认，名额就留给下一位同学。</p>\n    </div>\n  </div>\n  <div class=\"sk-personal\" data-reveal=\"2\" data-role=\"tool\">我的写作规则 <b>先说要做什么，写清截止时间和逾期后果。</b></div>\n</div></div>",
      "refs": [
        {
          "kind": "live",
          "group": "中文",
          "text": "op7418 · Humanizer-zh",
          "url": "https://github.com/op7418/Humanizer-zh/blob/f4518a8eab97b8bfebc66a89d34320a89bef6930/SKILL.md"
        },
        {
          "kind": "live",
          "group": "英文",
          "text": "blader · humanizer",
          "url": "https://github.com/blader/humanizer/blob/772ddef05eaca885ea74a24eb3ff56c96a200a3b/SKILL.md"
        }
      ],
      "teaching": [],
      "source": "index.html#pwrite",
      "seconds": 90,
      "layout": "chapter-p6",
      "scriptTarget": [
        "P6-pwrite"
      ],
      "chapterPage": 39
    }
  ],
  "segments": [],
  "topics": [
    {
      "label": "自己的需求",
      "seconds": 90
    },
    {
      "label": "寻找渠道",
      "seconds": 90
    },
    {
      "label": "GitHub 合集",
      "seconds": 90
    },
    {
      "label": "三个有趣的 Skill",
      "seconds": 360
    },
    {
      "label": "我的 CUDA 工具",
      "seconds": 180
    },
    {
      "label": "文字润色",
      "seconds": 90
    }
  ]
};
