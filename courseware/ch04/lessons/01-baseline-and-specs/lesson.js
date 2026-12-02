window.lesson = {
  "title": "接手大项目，还能边聊边改吗",
  "chapter": "第 4 章 · SDD",
  "section": "04.01",
  "summary": "先对齐同一版代码，让 Agent 出具带出处的项目简报并跑通最小例子，再从新需求引出五份规格文档。",
  "scenes": [
    {
      "id": "p01",
      "segment": "开篇",
      "layout": "lesson-cover",
      "label": "接手大项目，还能边聊边改吗",
      "title": "大项目，还能边聊边改吗？",
      "lead": "这一章不再从零写项目，而是接手开源工具 JSON Crack，给它加上对比功能。",
      "html": "<ol class=\"p-map\"><li class=\"is-now\"><b>4.1</b>接手工程</li><li><b>4.2</b>形成 Brief</li><li><b>4.3</b>批准 Spec</li><li><b>4.4</b>写验收</li><li><b>4.5</b>拆任务</li><li><b>4.6</b>MCP 工具</li></ol><div class=\"ch4-split\" style=\"--cols:minmax(0,1fr) 98px minmax(0,1fr);margin-top:8px\"><div class=\"p-box\" data-role=\"us\" data-reveal=\"1\" style=\"padding:10px 16px\"><span class=\"p-tag\" data-role=\"us\">前三章 · 从 0 开始做</span><h3 style=\"margin:6px 0 0\">想到哪改到哪</h3><p style=\"font-size:18.5px;margin:4px 0 0\">个人主页和小游戏，需求边做边补</p></div><div class=\"ch4-arrow\" data-reveal=\"1\"><span>这一章</span><i>→</i></div><div class=\"p-box\" data-role=\"ink\" data-reveal=\"1\" style=\"padding:10px 16px\"><span class=\"p-tag\" data-role=\"ink\">第 4 章 · 接手现成项目</span><h3 style=\"margin:6px 0 0\">在别人代码上加功能</h3><p style=\"font-size:18.5px;margin:4px 0 0\">JSON Crack：正在维护的开源工程</p></div></div><div class=\"ch4-split\" style=\"--cols:minmax(0,1fr) 98px minmax(0,1fr);margin-top:6px\" data-reveal=\"2\"><div class=\"p-box is-soft\" data-role=\"ink\" style=\"padding:10px 16px\"><h3 style=\"margin:0\">它现在能做什么</h3><p style=\"font-size:18.5px;margin:4px 0 0\">把一段 JSON 画成交互图，方便看结构</p></div><div class=\"ch4-arrow\"><span>我们要加上</span><i>→</i></div><div class=\"p-box is-dashed\" data-role=\"ink\" style=\"padding:10px 16px\"><h3 style=\"margin:0\">新功能：JSON Diff</h3><p style=\"font-size:18.5px;margin:4px 0 0\">同时比两份 JSON，把不同的地方高亮出来</p></div></div>",
      "steps": [
        "本章位置",
        "换一种开发场景",
        "已有能力和要加的功能"
      ],
      "script": [
        "【操作提示｜停留课件 p01 第 1 步，指向章节地图上的 4.1；不切窗口】\n\nhello大家好！我又来了！第三章结束时，我们的个人主页已经搭得七七八八了，里面也加上了两个小游戏，大家课后可以继续自由发挥。从这一章开始，我们换一个项目，也换一种工作方式。现实里干活，很少有机会让我们从零写一个新项目，大多数时候，都是接手一个别人已经在开发、在维护的工程。后面 4 到 6 章，我们就还原这种最常见的场景。",
        "【操作提示｜推进第 2 步，先指左边“想到哪改到哪”，再指右边“在别人代码上加功能”】\n\n前面三章，项目都是从一个小想法开始的，需求想到哪我们改到哪。这一章不一样，我们要接手一个正在维护的开源工程，叫 JSON Crack，在它现有的功能上往上加需求。",
        "【操作提示｜推进第 3 步，先指“它现在能做什么”，再指虚线框“新功能：JSON Diff”；讲完进入 p02】\n\n我们先搞清楚要做什么：它现在能做的，是把一段 JSON 变成可交互的前端图像，方便看结构；我们要加上去的新功能，叫 JSON Diff，就是同时放两份 JSON 进来比较，把不同的地方高亮出来。那么问题来了：接手这么大一个项目，还能像前三章那样，边跟 AI 聊边改吗？先不急着下结论，第一步先把代码拿到手。"
      ],
      "teaching": [],
      "source": "index.html#p01",
      "seconds": 90
    },
    {
      "id": "p02",
      "segment": "固定起点",
      "label": "先拿到同一版代码",
      "title": "先拿到同一版代码",
      "lead": "这页把上手前的代码版本定死：对照仓库地址、v5.0.0 和完整 commit，确认本地分支和工作区都干净，大家从同一份代码起步。",
      "html": "<div class=\"ch4-2col-wide\" style=\"align-items:start\"><div class=\"p-matrix\" data-reveal=\"0\" style=\"grid-template-columns:minmax(0,.52fr) minmax(0,1.48fr)\"><div class=\"is-head\"><span>课件给出</span><span>三项信息</span></div><div><span>上游仓库</span><span>AykutSarac/jsoncrack.com</span></div><div><span>Release 版本</span><span>v5.0.0</span></div><div class=\"is-key\"><span>完整 commit</span><span style=\"font-family:var(--p-mono);font-size:17px;overflow-wrap:anywhere\">e99288b4eff060dcd53428f2a3a5c2f28eecffa6</span></div></div><div class=\"p-matrix\" data-reveal=\"1\" style=\"grid-template-columns:minmax(0,.58fr) minmax(0,1.42fr)\"><div class=\"is-head\"><span>本地核对</span><span>三件事</span></div><div><span>HEAD</span><span>对上这串完整 commit</span></div><div><span>分支</span><span>建在 course/ch04-baseline</span></div><div><span>工作区</span><span>干净，没有没提交的改动</span></div></div></div><div class=\"p-bar is-light\" data-reveal=\"2\" style=\"margin-top:16px\">Release 方便认版本，<b>完整 commit</b> 才锁死代码——后面讲的启动和目录都按这一版算</div>",
      "steps": [
        "课件给出的三项信息",
        "取得副本并核对",
        "为什么固定这一版"
      ],
      "script": [
        "【操作提示｜停留课件 p02 第 1 步，依次指向上游仓库、Release 版本和完整 commit；不切窗口】\n\n接手项目的第一件事，就是确保你手里的代码和我课件里的是同一版。课件上给了三项信息：上游仓库地址、Release v5.0.0，还有下面这一长串完整的 commit。记住，Release 标签是方便我们认版本号的，真正把代码锁死、保证一模一样的，是这串完整 commit。",
        "【操作提示｜切到终端，在录前准备好的基线副本根目录执行本页“实验说明”第 2 步和第 4 步的命令；逐条读出标签指向的 commit、HEAD、标签、分支和 status 的实际输出，再切回课件】\n\n具体拉代码的步骤我都写在右上角的实验说明里了，大家可以照着把仓库拉到本地。我这里已经提前拉好了，就不重复拉了，直接切到终端核对一下：先确认 v5.0.0 指的就是这串 commit，再看三件事：当前的 HEAD 对没对上、分支是不是建在 course/ch04-baseline、工作区是不是干干净净的。",
        "【操作提示｜推进课件第 3 步，指向底部横条】\n\n为什么要死磕这个版本号？因为后面讲的怎么启动、目录怎么分、代码在哪里改，全都对应这一版。版本一旦对不上，同一句结论你就找不着地方了。环境方面，这个项目要求 Node.js 24 以上、pnpm 10 以上；如果你本地一时没配好，先看懂演示和思路就行，不影响后面理解怎么写规格。"
      ],
      "refs": [
        {
          "kind": "live",
          "group": "代码版本",
          "text": "JSON Crack 上游仓库",
          "url": "https://github.com/AykutSarac/jsoncrack.com"
        },
        {
          "kind": "live",
          "group": "代码版本",
          "text": "Release v5.0.0",
          "url": "https://github.com/AykutSarac/jsoncrack.com/releases/tag/v5.0.0"
        },
        {
          "kind": "live",
          "group": "代码版本",
          "text": "完整 commit",
          "url": "https://github.com/AykutSarac/jsoncrack.com/commit/e99288b4eff060dcd53428f2a3a5c2f28eecffa6"
        }
      ],
      "repro": {
        "label": "实验说明：取得并核对固定基线",
        "steps": [
          {
            "text": "在已有项目之外准备一个空目录，在这里克隆上游仓库并进入仓库目录。",
            "code": "git clone https://github.com/AykutSarac/jsoncrack.com.git\ncd jsoncrack.com"
          },
          {
            "text": "确认 Release 标签指向课件给出的完整 commit。输出应为 e99288b4eff060dcd53428f2a3a5c2f28eecffa6。",
            "code": "git rev-parse 'v5.0.0^{commit}'"
          },
          {
            "text": "从完整 commit 创建本地课程分支。main 会继续前进，标签也可能被移动；完整 commit 指向的代码不会变，所以分支从它创建。",
            "code": "git checkout -b course/ch04-baseline e99288b4eff060dcd53428f2a3a5c2f28eecffa6"
          },
          {
            "text": "逐项核对：第一行等于完整 commit；第二行是 v5.0.0，说明当前提交正好是这个 Release；第三行是刚建的课程分支；最后一条没有输出，表示工作区干净。",
            "code": "git rev-parse HEAD\ngit describe --tags --exact-match\ngit branch --show-current\ngit status --short"
          },
          {
            "text": "后面的启动方式、目录介绍和调查结论都对应这一版。换机器或重新克隆之后，用第 4 步的四条命令再核对一次。",
            "code": ""
          },
          {
            "text": "本地已有这个仓库且做过修改时，保留原目录，不要 reset 或丢弃改动；换一个目录另克隆一份练习副本，再从第 2 步做起。",
            "code": "git clone https://github.com/AykutSarac/jsoncrack.com.git jsoncrack-ch04\ncd jsoncrack-ch04"
          }
        ],
        "note": "本流程只取得并核对代码，不安装依赖、不启动；环境要求与启动在后面说明。"
      },
      "teaching": [],
      "source": "index.html#p02",
      "seconds": 90
    },
    {
      "id": "p03",
      "segment": "认识工程",
      "layout": "prompt-scene",
      "prompt": "我刚接手这个项目。先看 README、项目文档、目录和启动配置，简要介绍它做什么、主要目录各做什么、怎样启动 Web 应用。关键结论给出处，不确定的直接说明。仅通过阅读文档与配置回答，暂时不要执行安装或启动命令，先不深入实现代码，也不修改文件。",
      "label": "先要一份新人简报",
      "title": "陌生项目，先让 Agent 给一份带出处的简报",
      "lead": "这页列出接手陌生项目时发给 Agent 的第一条请求：只让它读文档和配置，交出一份带出处的简报，先不装依赖也不动代码。",
      "html": "<style>body[data-mode='slides'] #p03 .prompt{height:auto;min-height:250px;max-height:330px}</style><div class=\"demo-notes\"><ol class=\"p-notes\"><li data-reveal=\"0\"><span><b>先划定看哪里</b><small>只看 README、项目文档、目录和启动配置</small></span></li><li data-reveal=\"1\"><span><b>只要三件事</b><small>项目做什么、主要目录干嘛、Web 应用怎么启</small></span></li><li data-reveal=\"2\"><span><b>必须给出处</b><small>关键结论要能翻原文核对，不确定的直接说</small></span></li><li class=\"is-risk\" data-reveal=\"3\"><span><b>先别动手</b><small>不装依赖、不启动、不改任何文件</small></span></li></ol></div>",
      "steps": [
        "读什么",
        "要什么",
        "给出处",
        "先不动手"
      ],
      "script": [
        "【操作提示｜停留课件 p03 第 1 步，指向“先划定看哪里”；不切窗口】\n\n代码版本对上了，可眼前还是个陌生工程，文件多得看不过来。别一上来就自己硬翻代码，我们肯定是先让 Agent 帮忙探探路。发请求前先立第一条规矩，划定它看哪里：只看 README、项目文档、目录和启动配置，不用往实现代码里钻。",
        "【操作提示｜推进第 2 步，指向“只要三件事”】\n\n第二步说清楚我们要什么：只要三件事——这个项目是干嘛的、几个主要目录分别管什么、我们本地怎么跑起来。要一份简单的导航就行，别让它把整个仓库从头到尾念一遍。",
        "【操作提示｜推进第 3 步，指向“必须给出处”】\n\n第三步最关键：每个重要结论都必须给出处，拿不准的地方直接说不知道。只有给了出处，我们才信得过、也才能翻原文对一遍。",
        "【操作提示｜推进第 4 步，指向“先别动手”；随后切到终端，在基线副本根目录启动 codex 新会话，从课件复制请求原文发送，等它回复完再切回课件】\n\n第四步画好边界：这一轮只看文档和配置，别装依赖、别启动、也别改任何文件，跑起来留到下一步。顺便提一句，GitHub 和 Claude Code 的官方文档里也是这么建议探索新项目的，参考链接我放在页面下面了。好，现在把这条请求发出去。"
      ],
      "refs": [
        {
          "kind": "live",
          "group": "方法依据",
          "text": "GitHub：探索代码库",
          "url": "https://docs.github.com/en/copilot/tutorials/explore-a-codebase#example-prompts"
        },
        {
          "kind": "live",
          "group": "方法依据",
          "text": "Claude Code：代码库概览",
          "url": "https://code.claude.com/docs/en/common-workflows#get-a-quick-codebase-overview"
        }
      ],
      "teaching": [],
      "source": "index.html#p03",
      "seconds": 120
    },
    {
      "id": "p04",
      "segment": "认识工程",
      "label": "抽查简报的一条依据",
      "title": "简报里的话，对得上原文吗？",
      "lead": "这页演示怎么抽查 Agent 的简报：挑一条启动命令，顺着它给的出处翻开 README.md 和 package.json，亲眼对一遍。",
      "html": "<style>@media(max-width:600px){body[data-mode=scroll] .p-walk,body[data-mode=scroll] .p-claim,body[data-mode=scroll] .p-aside{grid-template-columns:minmax(0,1fr)!important}body[data-mode=scroll] .p-walk .p-ln,body[data-mode=scroll] .p-walk .p-ln code{height:auto;min-height:var(--lh,38px);white-space:pre-wrap;overflow-wrap:anywhere;min-width:0}}</style><div class=\"p-walk\"><div><div class=\"p-src\" data-reveal=\"1\" style=\"--lh:26px\"><div class=\"p-fn\">README.md（这一版仓库，第 108–119 行）</div><div class=\"p-ln\"><i>108</i><code>3. Install packages</code></div><div class=\"p-ln\"><i>111</i><code>   pnpm install</code></div><div class=\"p-ln\"><i>114</i><code>4. Run the web app</code></div><div class=\"p-ln\"><i>117</i><code>   pnpm dev:www</code></div><div class=\"p-ln\"><i>119</i><code><span class=\"c\">   # Running on http://localhost:3000/</span></code></div></div><div class=\"p-src\" data-reveal=\"2\" style=\"--lh:26px;margin-top:10px\"><div class=\"p-fn\">package.json（这一版仓库，第 15、31–35 行）</div><div class=\"p-ln\"><i>15</i><code>\"dev:www\": \"turbo run dev --filter=www\",</code></div><div class=\"p-ln\"><i>32</i><code>\"node\": \"&gt;=24\",</code></div><div class=\"p-ln\"><i>33</i><code>\"pnpm\": \"&gt;=10\"</code></div><div class=\"p-ln\"><i>35</i><code>\"packageManager\": \"pnpm@10.20.0\",</code></div></div></div><ol class=\"p-notes\"><li data-reveal=\"0\"><span><b>挑一条启动说法</b><small>先从现场回复里抓一句</small></span></li><li data-reveal=\"1\"><span><b>翻 README 对一下</b><small>看看 Development 那段是不是这么写的</small></span></li><li data-reveal=\"2\"><span><b>再看 package.json</b><small>确认命令怎么定义、Node 和 pnpm 要几版</small></span></li></ol></div>",
      "steps": [
        "挑一条结论",
        "对上 README",
        "对上 package.json"
      ],
      "script": [
        "【操作提示｜停留课件 p04 第 1 步；切到 Codex 回复，选一条和启动有关的结论读出来，再切回课件】\n\nAgent 已经把项目简报回复回来了。课堂上我们就不一条条全对一遍了，随便挑一条和下一步启动有关的结论，顺着它给的出处看一眼。",
        "【操作提示｜推进第 2 步，指向 README 片段的第 111 和 117 行；需要时点开底部链接对照原文】\n\n它给的出处指到 README 的 Development 这一段：先跑 pnpm install 装依赖，再用 pnpm dev:www 启动 Web 应用，跑在 localhost 的 3000 端口。抽查一下，和这一版仓库的原文一模一样。",
        "【操作提示｜推进第 3 步，指向 package.json 片段的第 15 和 35 行；讲完进入 p05】\n\n那 dev:www 这条命令到底定义在哪？在根目录的 package.json 里，顺便还能看到它要求 Node.js 24 以上、pnpm 10 以上。这一轮我们靠文档和配置就摸清了大概，只信文档能撑住的结论；至于具体函数从哪进、JSON 怎么画成图，先不急着看，留到 4.2 节我们带着真实需求再去查代码。"
      ],
      "refs": [
        {
          "kind": "live",
          "group": "固定版本原文",
          "text": "README.md 的 Development 段",
          "url": "https://github.com/AykutSarac/jsoncrack.com/blob/e99288b4eff060dcd53428f2a3a5c2f28eecffa6/README.md#L92-L119"
        },
        {
          "kind": "live",
          "group": "固定版本原文",
          "text": "package.json",
          "url": "https://github.com/AykutSarac/jsoncrack.com/blob/e99288b4eff060dcd53428f2a3a5c2f28eecffa6/package.json#L13-L35"
        }
      ],
      "teaching": [],
      "source": "index.html#p04",
      "seconds": 90
    },
    {
      "id": "p05",
      "segment": "认识工程",
      "layout": "prompt-scene",
      "prompt": "按当前版本仓库里的说明，带我启动 Web 应用，用一段简单 JSON 体验现有功能。告诉我怎样操作、看什么，区分建议步骤和实际验证到的结果。遇到阻塞先说明，暂时不修改源码或升级依赖。",
      "label": "带跑一个最小用例",
      "title": "让 Agent 带我们跑起来试一次",
      "lead": "这页给出发给 Agent 的第二条请求：让它照仓库说明带我们跑起项目、试一段简单 JSON，说清哪些真跑通了、卡住别乱改。",
      "html": "<style>body[data-mode='slides'] #p05 .prompt{height:auto;min-height:250px;max-height:330px}</style><div class=\"demo-notes\"><ol class=\"p-notes\"><li data-reveal=\"0\"><span><b>按这版说明启动</b><small>照仓库里的命令把 Web 应用跑起来</small></span></li><li data-reveal=\"1\"><span><b>拿简单 JSON 试一次</b><small>告诉我们怎么操作、界面上看什么</small></span></li><li data-reveal=\"2\"><span><b>分清建议和实测</b><small>哪些是它猜的步骤，哪些是它真跑通的</small></span></li><li class=\"is-risk\" data-reveal=\"3\"><span><b>卡住就停下来问</b><small>遇到报错先说明，别擅自改源码或升依赖</small></span></li></ol></div>",
      "steps": [
        "按这一版的说明",
        "一段简单 JSON",
        "分清两类结果",
        "遇到阻塞先说明"
      ],
      "script": [
        "【操作提示｜停留课件 p05 第 1 步，指向“按这版说明启动”；不切窗口。依赖已在录制前按本页实验说明装好】\n\n我们先回到课件；这一轮发请求，让 Agent 按照这一版仓库的说明，带我们把 json crack 跑起来。",
        "【操作提示｜推进第 2 步，指向“拿简单 JSON 试一次”】\n\n跑起来以后，拿一段简单的 JSON 试一下现有功能，让它告诉我们该怎么点、在界面上看什么。",
        "【操作提示｜推进第 3 步，指向“分清建议和实测”】\n\n这里有个很重要的要求：让它分清楚两类话——哪些是它建议我们跑的步骤，哪些是它自己真跑通、拿到输出的实测结果。OpenAI 和 Claude Code 的官方指南里也都强调，一定要看实际命令和输出，页面下方放了参考链接。",
        "【操作提示｜推进第 4 步，指向“卡住就停下来问”；随后切到 Codex，在同一会话发送请求原文；若 Codex 申请运行 pnpm dev:www，批准；等它回复完再切回课件进入 p06】\n\n最后提醒它：遇到报错卡住就停下来先说明，千万别擅自改源码或者升级依赖。装依赖的命令我都放在右上角实验说明里了，大家可以课后自己按步骤装。现在我把这条请求发过去，它启动服务监听端口的时候可能会来问我们要不要批准，点同意就行。"
      ],
      "refs": [
        {
          "kind": "live",
          "group": "方法依据",
          "text": "OpenAI：测试与审查",
          "url": "https://learn.chatgpt.com/guides/best-practices#improve-reliability-with-testing-and-review"
        },
        {
          "kind": "live",
          "group": "方法依据",
          "text": "Claude Code：可运行的检查",
          "url": "https://code.claude.com/docs/en/best-practices#give-claude-a-check-to-run"
        }
      ],
      "repro": {
        "label": "实验说明：安装 pnpm 与项目依赖",
        "steps": [
          {
            "text": "确认 Node.js 版本不低于 24。",
            "code": "node -v"
          },
          {
            "text": "安装 pnpm。这个仓库在 package.json 里锁定了 pnpm@10.20.0，安装时指定同一个版本；不写版本会装上最新的大版本。",
            "code": "npm install -g pnpm@10.20.0"
          },
          {
            "text": "如果你习惯用 Node.js 自带的 corepack 管理 pnpm，可以用下面这条代替上一步；下一步同样要核对版本。",
            "code": "corepack enable pnpm"
          },
          {
            "text": "进入基线副本的根目录，确认 pnpm 版本是 10.20.0。",
            "code": "cd jsoncrack.com\npnpm -v"
          },
          {
            "text": "安装项目依赖。需要联网，耗时取决于网络；装完后工作区应仍然干净。",
            "code": "pnpm install\ngit status --short"
          },
          {
            "text": "启动 Web 应用。终端出现 Ready 和 http://localhost:3000 后，在浏览器打开编辑器页面；这个终端保持运行。",
            "code": "pnpm dev:www"
          },
          {
            "text": "打开编辑器页面。第一次打开可能先弹出一个说明对话框，关掉后再把示例 JSON 粘进左侧编辑器。",
            "code": "http://localhost:3000/editor"
          }
        ],
        "note": "本流程只准备运行环境，不修改源码，也不升级依赖。启动受阻时的处理见下一页的实验说明。"
      },
      "teaching": [],
      "source": "index.html#p05",
      "seconds": 120
    },
    {
      "id": "p06",
      "segment": "认识工程",
      "label": "这次实际走到了哪一步",
      "title": "这次实际走到了哪一步？",
      "lead": "这页说明怎么确认项目真跑起来了：分清 Agent 只是给建议还是真测过，再自己在终端起服务、进浏览器粘一段 JSON 看图。",
      "html": "<div class=\"ch4-2col\" style=\"--cols:minmax(0,1fr) minmax(0,1.12fr);align-items:start\"><div class=\"ch4-stack\"><div class=\"p-code\" data-reveal=\"2\"><div class=\"p-code-head\"><span>示例 JSON</span><span>粘进左侧编辑器</span></div><pre style=\"padding:10px 14px;white-space:pre-wrap;overflow-wrap:anywhere;font-size:17px\">{\n  &quot;name&quot;: &quot;Alice&quot;,\n  &quot;skills&quot;: [&quot;JavaScript&quot;, &quot;Python&quot;],\n  &quot;profile&quot;: { &quot;city&quot;: &quot;Hangzhou&quot; }\n}</pre></div><div class=\"ch4-pop-dock\" data-reveal=\"2\"><span class=\"ch4-pop-dock-hint\">无法现场启动时，点开核对实跑编辑器画面</span><details class=\"p-pop\"><summary>示例画面</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>示例画面</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><a href=\"assets/editor-sample-20261106.png\"><img src=\"assets/editor-sample-20261106.png\" alt=\"JSON Crack 编辑器：左侧是示例 JSON，右侧交互图里根节点显示 name、skills、profile，skills 展开为 JavaScript 和 Python，profile 展开为 city: Hangzhou\" style=\"display:block;max-width:100%;height:auto\"></a><p style=\"font-size:17px;color:var(--p-muted);margin:8px 0 0\">2026-11-06 讲师在基线副本上启动服务，粘贴本页示例 JSON 后的编辑器画面（JSON Crack v5.0.0）</p></div></details></div></div><ol class=\"p-watch\"><li data-reveal=\"0\">Agent 的回复<small>哪条标为实测 · 有没有命令和输出</small></li><li data-reveal=\"1\">在终端启动服务<small>哪个副本 · 出现 Ready · 地址</small></li><li data-reveal=\"2\">输入<small>普通字段、数组、嵌套对象</small></li><li data-reveal=\"3\">画面<small>每个字段在图里的哪个节点</small></li></ol></div><div class=\"p-bar is-light\" data-reveal=\"3\" style=\"margin-top:14px\">命令输出和画面，才说明<b>这次走到了哪里</b></div>",
      "steps": [
        "Agent 的回复",
        "启动服务",
        "输入",
        "画面"
      ],
      "script": [
        "【操作提示｜停留课件 p06 第 1 步；切到 Codex 窗口，在回复里找出一条标为实测的结论，指出它附带的命令和输出，再切回课件】\n\nOK，这个任务的思考过程比较长，我们直接跳过，直接来看 Agent 的回复。我们在 prompt 里边 要求 它讲清楚 建议步骤 和 实际验证到的结果 ；我们找一条它说实际验证过的结论，看它有没有给出 执行的动作 和 输出。有动作、有输出，这条才算有依据；只有一句“已验证”，那就没什么意义了，还是要我们自己去验证。",
        "【操作提示｜推进第 2 步；切到终端，在基线副本根目录运行 pnpm dev:www，读出所在目录、Ready 和地址，再切回课件。若提示端口被占用或 Unable to acquire lock，说明 Agent 启动的服务仍在后台，改为直接打开 http://localhost:3000/editor。现场无法启动时，点开本页“示例画面”继续讲】\n\n我们接下来自己核对一次。要提一点：Agent 启动的服务，有时会在会话结束后继续留在后台，也有可能直接退出，这里我们的对话中显示 agent 启动的服务还是留在后台，我们手动 kill 一下。这里我们在终端启动一次，顺便看清命令和输出：服务是从哪个目录启动的，是不是我们刚核对过的那个副本，终端里有没有出现 Ready，地址是什么。如果你那边提示端口被占用，多半是 Agent 启动的服务还在运行，直接打开浏览器就行。",
        "【操作提示｜推进第 3 步，指向示例 JSON；随后切到浏览器打开编辑器页面，有说明对话框先关掉，把示例 JSON 粘进左侧编辑器】\n\n这段 JSON 里有普通字段 name，有数组 skills，还有嵌套对象 profile。",
        "【操作提示｜推进第 4 步；在浏览器里依次指出 name、skills 的两个元素和 profile 下的 city 各在哪个节点，再切回课件指向底部横条；讲完进入 p07】\n\n我们要注意看这里每个字段出现在交互图的哪个节点上，数组的两个元素和嵌套的 city 又在哪里。Agent 回复当中建议运行某条命令，只说明它提出了一个步骤；命令输出和实际现象，才能够说明具体情况，不要盲目的看 agent 的回复就无脑相信。如果你那边启动有问题，可以看下课件当中的实验说明自查一下"
      ],
      "repro": {
        "label": "实验说明：启动受阻时怎么做",
        "steps": [
          {
            "text": "保留完整的错误输出，记下执行的命令和所在目录，先不要急着换命令重试。",
            "code": ""
          },
          {
            "text": "核对环境：Node.js 与 pnpm 的版本，是否在基线副本的根目录，工作区是否干净。",
            "code": "node -v\npnpm -v\npwd\ngit status --short"
          },
          {
            "text": "提示 3000 端口被占用，或出现 Unable to acquire lock、is another instance of next dev running 时，多半是之前启动的服务还在后台运行，例如由 Agent 拉起、没有对应终端的那一个。先查是哪个进程在用；只是想看页面，直接打开 http://localhost:3000/editor 即可，要重启就先结束那个进程。",
            "code": "lsof -i :3000"
          },
          {
            "text": "Next.js 提示“inferred your workspace root”时，通常是上级目录里另有 lockfile；只要后面出现 Ready，就可以继续。",
            "code": ""
          },
          {
            "text": "不要通过修改锁文件、升降依赖或改源码来绕过问题；这一节的任务是认识固定基线。",
            "code": ""
          },
          {
            "text": "暂时跑不起来时，先跟着课件画面看懂演示；后面的规格内容不依赖本地运行。",
            "code": ""
          }
        ],
        "note": ""
      },
      "teaching": [],
      "source": "index.html#p06",
      "seconds": 120
    },
    {
      "id": "p07",
      "segment": "新增需求",
      "label": "初始需求",
      "title": "需求一句话，够不够直接动手？",
      "lead": "这页拆解这一章要加的 JSON Diff 需求：一句话听着挺清楚，但谁来用、什么算不同、怎么判对错、代码怎么改都没定，还不能直接开工。",
      "html": "<div class=\"p-box\" data-role=\"us\" data-reveal=\"0\" style=\"padding:12px 18px\"><span class=\"p-tag\" data-role=\"us\">初始需求</span><h3 style=\"font-size:26px;margin:6px 0 0\">“为 JSON Crack 增加 JSON 对比功能，把不同的地方高亮出来”</h3></div><div class=\"ch4-qchain\" style=\"margin-top:4px\" data-reveal=\"1\"><div class=\"p-box is-dashed ch4-qstep\" data-role=\"ink\"><span class=\"ch4-qstep-num\">1</span><h3>谁来用？</h3><p>什么场景下要比两份 JSON</p></div><div class=\"p-box is-dashed ch4-qstep\" data-role=\"ink\"><span class=\"ch4-qstep-num\">2</span><h3>算什么不同？</h3><p>换顺序、改类型、删字段怎么算</p></div><div class=\"p-box is-dashed ch4-qstep\" data-role=\"ink\"><span class=\"ch4-qstep-num\">3</span><h3>怎么判对错？</h3><p>给一组输入，结果谁说了算</p></div><div class=\"p-box is-dashed ch4-qstep\" data-role=\"ink\"><span class=\"ch4-qstep-num\">4</span><h3>代码怎么改？</h3><p>在现成项目里动哪几个文件最稳</p></div></div><div class=\"p-bar is-light\" data-reveal=\"2\" style=\"margin-top:4px\">方向很清楚，但四个问题没定，还不能<b>直接动手写代码</b></div>",
      "steps": [
        "一句需求",
        "四个还不知道的问题",
        "还不能直接动手"
      ],
      "script": [
        "【操作提示｜停留课件 p07 第 1 步，指向“初始需求”卡片；不切窗口】\n\n现在项目已经跑顺了，原来能干什么也亲眼看到了。接下来看我们这一章唯一的新需求：为 JSON Crack 增加 JSON 对比功能，把不同的地方高亮出来。",
        "【操作提示｜推进第 2 步，从左到右依次指向 1→2→3→4 四个追问卡片】\n\n你看，方向确实很清楚，但真要下手写代码，前面横着四个绕不开的问题：第一，谁要用，在什么场景下要比两份 JSON？第二，到底什么算不同——字段换了顺序、数字变成字符串、或者整个字段被删了，算不算？第三，怎么判对错——给一组输入，结果对不对谁说了算？第四，落实到这个大仓库里，动哪几个文件最稳？",
        "【操作提示｜推进第 3 步，指向底部横条；讲完进入 p08】\n\n这四个问题一个都没定，光凭这一句话，根本没法直接动手写代码。"
      ],
      "teaching": [],
      "source": "index.html#p07",
      "seconds": 90
    },
    {
      "id": "p08",
      "segment": "新增需求",
      "label": "长 Prompt 能当规格吗",
      "title": "把 Prompt 写到三千字，直接干行不行？",
      "lead": "这页解释为什么不能靠一条超长 Prompt 硬写：字多不等于想透了，聊久了规矩还会被挤掉，得把定好的事写成独立文档，这就是 SDD。",
      "html": "<div class=\"ch4-split ch4-causal\" style=\"--cols:minmax(0,1fr) 114px minmax(0,1.1fr)\"><div class=\"p-box ch4-causal-card\" data-role=\"us\" data-reveal=\"0\"><div><span class=\"p-tag\" data-role=\"us\">要求特别高</span><h3>光把字写长没用</h3><ul style=\"margin:8px 0 0;padding-left:20px;font-size:18.5px;line-height:1.5\"><li>仓库事实查清楚了吗</li><li>模糊规则拍板了吗</li><li>怎么验收、分几步改写明白了吗</li></ul></div><p class=\"ch4-causal-foot\">字多不代表这些都想透了</p></div><div class=\"ch4-arrow\" data-reveal=\"1\"><span>多轮聊着聊着</span><i>→</i></div><div class=\"p-box ch4-causal-card\" data-role=\"gate\" data-reveal=\"1\"><div><span class=\"p-tag\" data-role=\"gate\">更麻烦的风险</span><h3>上下文一压缩，规矩就悄悄丢了</h3><div class=\"ch4-fade-list\" style=\"margin-top:8px\"><span class=\"p-item\">规矩 1：对象键换顺序不算变</span><span class=\"p-item is-fading\">规矩 2：数组中间插一项怎么算……（开始变淡）</span><span class=\"p-item is-lost\">规矩 3：删掉的字段要留在图上（被挤掉了）</span></div></div><p class=\"ch4-causal-foot\">少了哪一条，做完才发现</p></div></div><div class=\"p-bar\" data-reveal=\"2\" style=\"margin-top:6px\">把定好的规矩写成能随时重读、跟着代码走的独立文件：这就是 <b>SDD（规格驱动开发）</b></div><p class=\"source-note\" style=\"margin-top:0\">右栏为课程示意，用来说明压缩风险，不代表某个产品的具体压缩方式</p>",
      "steps": [
        "做完四件事也能用",
        "长上下文里的风险",
        "写成文件：SDD"
      ],
      "script": [
        "【操作提示｜停留课件 p08 第 1 步，指向左栏“光把字写长没用”和三条追问】\n\n看到这你可能会问：前面三章我们不是学过写长 Prompt 吗？我直接写个三千字长 Prompt，把想到的全塞进去让 AI 干，行不行？倒也不是完全不行，但要求特别高：仓库事实你查清楚了吗？模糊的规则你拍板了吗？怎么验收、分几步改你写明白了吗？字数写得再长，不代表这些问题就自动想透了。",
        "【操作提示｜推进第 2 步，指向中间箭头和右栏三层渐淡条】\n\n就算你真花了心思全写进一个大 Prompt 里，还有个更麻烦的风险。这种大活儿往往要来回聊很多轮，第二章我们看过，对话一长，Agent 会自动压缩上下文。你最早定下的规矩——比如键换顺序不算变、删掉的字段要留着——聊着聊着就会被挤掉、忘掉。最要命的是，少了哪一条你当场根本看不出来，往往做完了才发现跑偏。",
        "【操作提示｜推进第 3 步，指向底部横条；讲完进入 p09】\n\n所以回到这一节开头的问题：接手大项目，还能不能边聊边改？用来探索、聊方案当然可以，但真正拍板的规矩不能只留在聊天记录里。我们需要把我们决策好的东西保存成文件，让 agent 在需要的时候可以随时读到，类似于某些企业的 \"工作留痕\" 的思想。这就是这一章的核心办法：SDD，规格驱动开发——先把规矩和验收写清楚，再按着这些文档去写代码。"
      ],
      "teaching": [],
      "source": "index.html#p08",
      "seconds": 90
    },
    {
      "id": "p09",
      "segment": "五层规格",
      "label": "五层规格",
      "title": "把大需求拆成五份文档，各管一件事",
      "lead": "这页一览 SDD 的五份文档：Brief、Spec、Acceptance、Plan 和 Tasks 各管一件事，查出问题按原因回到对应那份改。",
      "html": "<div class=\"p-stairs\" style=\"--n:5;--rise:34px;column-gap:14px\"><div class=\"p-stair\" style=\"--i:0\" data-reveal=\"0\"><div class=\"p-box\" data-role=\"ctx\" style=\"padding:12px 14px;\"><span class=\"p-tag\" data-role=\"ctx\">Brief</span><h3 style=\"font-size:23px;margin:8px 0 6px\">谁来用、什么场景、做到哪？</h3><p style=\"font-family:var(--p-mono);font-size:16px;margin:0\">BRIEF.md</p></div></div><div class=\"p-stair\" style=\"--i:1\" data-reveal=\"1\"><div class=\"p-box\" data-role=\"ctx\" style=\"padding:12px 14px;\"><span class=\"p-tag\" data-role=\"ctx\">Spec</span><h3 style=\"font-size:23px;margin:8px 0 6px\">什么算不同、界面怎么显？</h3><p style=\"font-family:var(--p-mono);font-size:16px;margin:0\">SPEC.md</p></div></div><div class=\"p-stair\" style=\"--i:2\" data-reveal=\"2\"><div class=\"p-box\" data-role=\"ctx\" style=\"padding:12px 14px;\"><span class=\"p-tag\" data-role=\"ctx\">Acceptance</span><h3 style=\"font-size:23px;margin:8px 0 6px\">给一组输入，怎么判对错？</h3><p style=\"font-family:var(--p-mono);font-size:16px;margin:0\">ACCEPTANCE.md</p></div></div><div class=\"p-stair\" style=\"--i:3\" data-reveal=\"3\"><div class=\"p-box\" data-role=\"ctx\" style=\"padding:12px 14px;\"><span class=\"p-tag\" data-role=\"ctx\">Plan</span><h3 style=\"font-size:23px;margin:8px 0 6px\">在这套代码里怎么改？</h3><p style=\"font-family:var(--p-mono);font-size:16px;margin:0\">PLAN.md</p></div></div><div class=\"p-stair\" style=\"--i:4\" data-reveal=\"4\"><div class=\"p-box\" data-role=\"ctx\" style=\"padding:12px 14px;\"><span class=\"p-tag\" data-role=\"ctx\">Tasks</span><h3 style=\"font-size:23px;margin:8px 0 6px\">分几步做、每步怎么验？</h3><p style=\"font-family:var(--p-mono);font-size:16px;margin:0\">TASKS.md</p></div></div><div class=\"p-base\" data-reveal=\"5\" style=\"display:flex;gap:28px;font-size:20px\"><span>↺ 测出规则没定清 → 回 Spec 拍板</span><span>↺ 拆着发现改法要调 → 回 Plan 调整</span></div></div>",
      "steps": [
        "Brief",
        "Spec",
        "Acceptance",
        "Plan",
        "Tasks",
        "两条返回回路"
      ],
      "script": [
        "【操作提示｜停留课件 p09 第 1 步，指向阶梯第 1 级 Brief】\n\n那具体要写哪几份文档呢？还是顺着刚才那四个问题，把一件事拆成五步，一节写一到两份。第一步先回答“谁来用、什么场景、做到哪”，写进第一份文档叫 Brief。",
        "【操作提示｜推进第 2 步，指向阶梯第 2 级 Spec】\n\n接着回答“什么算不同、界面上该显示成什么样”。这些没定死的地方必须由人拍板，写成带编号的行为规矩，放进第二份文档 Spec。",
        "【操作提示｜推进第 3 步，指向阶梯第 3 级 Acceptance】\n\n光有文字规矩还不够，口说无凭。第三步，给每一条规矩配上具体的输入和预期结果，写进 Acceptance，以后拿这些例子一跑就能判对错。",
        "【操作提示｜推进第 4 步，指向阶梯第 4 级 Plan】\n\n前面三份只管“要做成什么样”，到第四步才开始看“在这套代码里怎么改”。结合我们调查出来项目本身的代码结构，选好具体的执行方案、说清楚要动哪些地方，把这些内容写进 Plan 文档。",
        "【操作提示｜推进第 5 步，指向阶梯第 5 级 Tasks】\n\n最后一步是 Tasks：把大方案拆成一个个能独立检查的小任务，先做什么后做什么、每步怎么验，排清楚顺序。",
        "【操作提示｜推进第 6 步，指向阶梯下方两条返回回路；讲完进入 p10】\n\n另外这个步骤不是单向的，有两个回退的点：写验收的时候如果发现哪条规矩根本没定清，就退回 Spec 让需求方拍板；拆任务的时候如果发现某个改法走不通，就退回 Plan 调方案。这五个台阶后面 4.2 到 4.5 会陪着我们一节一节往上走。"
      ],
      "teaching": [],
      "source": "index.html#p09",
      "seconds": 180
    },
    {
      "id": "p10",
      "segment": "五层规格",
      "label": "对应与返回",
      "title": "五份文档写好了，怎么串起来？",
      "lead": "这页讲五份文档怎么连成一条线：靠编号把规则、验收例子和任务一一对上，并且画清界线——Spec 只写界面效果，Plan 才写代码改法。",
      "html": "<div class=\"ch4-trace-chain\" style=\"--n:3\" data-reveal=\"0\"><div class=\"p-box ch4-trace-step\" data-role=\"us\"><div><div class=\"ch4-trace-head\"><span class=\"ch4-trace-id\">1 · Spec</span></div><h3>定行为规则</h3><p>给每条规则编个号</p></div><span class=\"ch4-trace-file\">SPEC.md</span></div><div class=\"p-box ch4-trace-step\" data-role=\"tool\"><div><div class=\"ch4-trace-head\"><span class=\"ch4-trace-id\">2 · Acceptance</span></div><h3>配验收例子</h3><p>每条例子指回对应规则</p></div><span class=\"ch4-trace-file\">ACCEPTANCE.md</span></div><div class=\"p-box ch4-trace-step\" data-role=\"ctx\"><div><div class=\"ch4-trace-head\"><span class=\"ch4-trace-id\">3 · Tasks</span></div><h3>拆实现任务</h3><p>每个任务绑上规则和例子</p></div><span class=\"ch4-trace-file\">TASKS.md</span></div></div><div class=\"ch4-return-grid\" style=\"margin-top:6px\" data-reveal=\"1\"><div class=\"p-box is-dashed ch4-return-card\" data-role=\"us\"><h3>↩ 测出规则根本没定清</h3><p>回 Spec 由人拍板，再同步验收例子</p></div><div class=\"p-box is-dashed ch4-return-card\" data-role=\"ink\"><h3>↩ 规则没错，只是改法要调</h3><p>回 Plan 换方案，核对受影响的任务</p></div></div><div class=\"p-bar is-light\" data-reveal=\"2\" style=\"margin-top:4px\">画清一条界线：<b>Spec 只写用户能看到的效果</b>，<b>Plan 才写代码怎么改</b></div>",
      "steps": [
        "对应关系",
        "两种返回",
        "行为与改法分开"
      ],
      "script": [
        "【操作提示｜停留课件 p10 第 1 步，从左到右依次指 Spec → Acceptance → Tasks】\n\n五份文档写好了，怎么确保它们不脱节？靠编号串起来。Spec 里的每条规则编个号，Acceptance 里的验收例子指回那条规则，最后 Tasks 里的每个小任务也绑上对应的规则和例子。这样以后哪条规则变了，顺着编号就能把要改的例子和任务全找出来。",
        "【操作提示｜推进第 2 步，先指左卡“回 Spec”，再指右卡“回 Plan”】\n\n真在后面查出问题时，该回哪一份改呢？看问题出在哪一层：如果是测试例子暴露出“这事根本没定规矩”，那必须回 Spec 由人拍板，再同步更新验收例子；如果规矩本身没错，只是代码改法不够顺，那就回 Plan 换个方案、核对相关任务就行，不用惊动前面。",
        "【操作提示｜推进第 3 步，指向底部横条；讲完进入 p11】\n\n这里有个特别重要的分界线要记住：Spec 只写用户能看到的效果，尽量不提具体文件名和函数名；代码改哪里、函数怎么拆，全部留给 Plan。这样哪怕后面代码方案推翻重来，需求规则也不用跟着重写。"
      ],
      "teaching": [],
      "source": "index.html#p10",
      "seconds": 90
    },
    {
      "id": "p11",
      "segment": "自检与交接",
      "label": "三个问题放哪一层",
      "title": "这三个问题，该放进哪份文档？",
      "lead": "这页拿三个具体问题练手分工：问谁要用归 Brief，问键换序算不算变归 Spec，问先改哪个文件归 Plan。",
      "html": "<span class=\"p-pause\" data-reveal=\"0\">暂停 · 先自己判断，再往下看</span><div class=\"ch4-q3-grid\"><div class=\"p-box ch4-q3-card\" data-role=\"ink\"><div class=\"ch4-q3-head\"><span class=\"p-tag\" data-role=\"us\" data-reveal=\"1\">Brief</span></div><h3 style=\"margin:0;font-size:21px\">1. “谁要用这个功能？”</h3><p style=\"margin:0;font-size:18px;line-height:1.45\" data-reveal=\"1\">先搞清使用者、场景和这次做到哪</p></div><div class=\"p-box ch4-q3-card\" data-role=\"ink\"><div class=\"ch4-q3-head\"><span class=\"p-tag\" data-role=\"tool\" data-reveal=\"2\">Spec</span></div><h3 style=\"margin:0;font-size:21px\">2. “键换顺序算不算变？”</h3><p style=\"margin:0;font-size:18px;line-height:1.45\" data-reveal=\"2\">这是界面上能看到的规矩，由人拍板，再配验收例子</p></div><div class=\"p-box ch4-q3-card\" data-role=\"ink\"><div class=\"ch4-q3-head\"><span class=\"p-tag\" data-role=\"ctx\" data-reveal=\"3\">Plan</span></div><h3 style=\"margin:0;font-size:21px\">3. “先改仓库里哪个文件？”</h3><p style=\"margin:0;font-size:18px;line-height:1.45\" data-reveal=\"3\">要结合现有代码选改法<br><a href=\"#p09\">回看五份文档</a></p></div></div>",
      "steps": [
        "三个问题",
        "谁需要",
        "键换顺序",
        "先改哪里"
      ],
      "script": [
        "【操作提示｜停留课件 p11 第 1 步，指向暂停标记和三个问题；停顿数秒】\n\n来快速考自己一下。屏幕上有三个问题：谁要用这个功能？键换顺序算不算变？先改仓库里哪个文件？你可以先暂停几秒，想想它们分别该放进哪一份文档。",
        "【操作提示｜推进第 2 步，揭示第 1 题答案】\n\n第一个，谁要用这个功能，放进 Brief。它是在搞清使用者、场景和这次做到哪。",
        "【操作提示｜推进第 3 步，揭示第 2 题答案】\n\n第二个，键换顺序算不算变，放进 Spec。这是界面上能直接看到的规矩，必须由人先拍板，后面再给它配验收例子。",
        "【操作提示｜推进第 4 步，揭示第 3 题答案；讲完进入 p12】\n\n第三个，先改仓库里哪个文件，放进 Plan。它得结合现有代码选改法，不要写进 Spec 里。"
      ],
      "teaching": [],
      "source": "index.html#p11",
      "seconds": 120
    },
    {
      "id": "p12",
      "segment": "自检与交接",
      "label": "小结",
      "title": "这一节我们留下了什么",
      "lead": "这页收尾 4.1：总结对齐代码、跑通项目和理清五份文档分工这几项成果，记住动手前先问清楚正在定什么事。",
      "html": "<div class=\"p-sketch\" style=\"align-items:start\"><div data-reveal=\"0\"><h3 style=\"text-align:center\">一个习惯</h3><div class=\"ch4-takeaway-card\"><span class=\"ch4-takeaway-pin\">KEY</span><p>先问在定什么事<br>再写进对应文档</p></div></div><div data-reveal=\"1\"><h3>这一节留下</h3><ul class=\"p-exits\" style=\"gap:10px\"><li class=\"is-pass\"><span>和课件同一版的代码</span></li><li class=\"is-pass\"><span>带出处的项目简报</span></li><li class=\"is-pass\"><span>跑通一次的简单 JSON 示例</span></li><li class=\"is-pass\"><span>五份文档各自管什么</span></li></ul></div><div class=\"p-next\" data-reveal=\"2\"><h3>下一节</h3><div class=\"p-box\" data-role=\"us\"><h3>4.2 贴上需求原文，就能直接动手吗？</h3><p>从飞书里的需求笔记出发，写出第一份文档 Brief</p></div></div></div>",
      "steps": [
        "一个判断",
        "留下的",
        "下一节"
      ],
      "script": [
        "【操作提示｜停留课件 p12 第 1 步，指向左侧重点贴纸卡】\n\n总结一下这一节最核心的一个习惯：遇到一个问题，先别急着让 AI 动手，先问清楚“这事在定什么”，再把它放进对应的那份文档里。",
        "【操作提示｜推进第 2 步，依次指四项清单】\n\n走完 4.1，我们手里已经攒下了四样东西：和课件完全对得上版本的本地代码、一份带出处的项目简报、一个真跑通的简单 JSON 示例，还有这五份文档各自管什么的分工图。",
        "【操作提示｜推进第 3 步，指向下一节卡片】\n\n下一节 4.2，我们就拿着飞书里写得并不算严谨的需求笔记原文，去查代码、理清思路，写出五份文档里的第一份——Brief。"
      ],
      "teaching": [],
      "source": "index.html#p12",
      "seconds": 90
    }
  ],
  "segments": [
    {
      "label": "开篇",
      "seconds": 90
    },
    {
      "label": "固定起点",
      "seconds": 90
    },
    {
      "label": "认识工程",
      "seconds": 450
    },
    {
      "label": "新增需求",
      "seconds": 180
    },
    {
      "label": "五层规格",
      "seconds": 270
    },
    {
      "label": "自检与交接",
      "seconds": 210
    }
  ]
};
