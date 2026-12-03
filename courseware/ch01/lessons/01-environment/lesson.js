window.lesson = {
  "title": "第一次让 AI 改代码",
  "chapter": "第 1 章 · Prompt",
  "section": "01.01",
  "summary": "用 Codex CLI 跑通第一次改代码：这节先改一句欢迎语并学会检查结果，后面再搭个人主页（1.5）。",
  "scenes": [
    {
      "id": "p01",
      "label": "只改一句话，怎么证明改对？",
      "title": "只改一句话，怎么证明改对？",
      "lead": "先让 Codex 帮我们改掉练习页的一句欢迎语，再一起看页面和代码改动",
      "html": "<ol class=\"p-map\" data-reveal=\"0\"><li class=\"is-now\"><b>1.1</b>第一次让 AI 改代码</li><li class=\"\"><b>1.2</b>Agent 执行机制与 AI 协作基础</li><li class=\"\"><b>1.3</b>工具使用与权限</li><li class=\"\"><b>1.4</b>写清个人主页的需求</li><li class=\"\"><b>1.5</b>生成并检查个人主页</li><li class=\"\"><b>1.6</b>最小权限：为什么不能给 Agent 所有权限</li></ol><div class=\"p-pair\" style=\"grid-template-columns:1fr auto 1fr;margin-top:18px\"><div class=\"p-box\" data-role=\"ink\" data-reveal=\"0\"><span class=\"p-tag\" data-role=\"ctx\">① 现在的样子</span><p class=\"p-big\" style=\"font-weight:500\">你好，欢迎来到我的练习页面</p></div><div class=\"p-join\" data-reveal=\"1\"><span>只换这一句</span><i class=\"p-arrow\"></i></div><div class=\"p-box\" data-role=\"ok\" data-reveal=\"1\"><span class=\"p-tag\" data-role=\"ok\">② 想改成的样子</span><p class=\"p-big\">你好，欢迎来到 Vibe Coding 课堂！</p></div></div>",
      "steps": [
        "先看原来的句子",
        "再看要改成的样子"
      ],
      "script": [
        "【操作提示｜停在课件 p01 第 1 步，暂不切窗口】\n\n我们先看左边这句话：“你好，欢迎来到我的练习页面”。今天要干的事特别小，就是让 AI 帮我们换掉这句欢迎语。\n\n你可能会想，这几个字我自己改不是更快吗？确实，自己动手两秒就改完了。我们故意挑这么小的任务，就是因为改前改后一眼就能比出来。这样我们才能把心思放在真正重要的事上：把活儿交给 AI 以后，到底该怎么盯住它、怎么检查它交回来的东西。",
        "【操作提示｜点到第 2 步，指向右侧“想改成的样子”】\n\n我们要把这句话换成：“你好，欢迎来到 Vibe Coding 课堂！”先记住这句目标。\n\n要是待会儿 AI 回一句“改好了”，你能直接相信它吗？先别急着答应。等会儿我们会看到，光听它嘴上说不算数，要看浏览器里的画面，还要看代码到底改了哪儿，两边都对得上才算过。\n\n上面这一排是第一章的六节课。这一节我们先拿这一句欢迎语练手，正式搭个人主页放到后面的小节（1.5）再做。走，先去把要改的文件找出来。"
      ],
      "segment": "找准任务",
      "seconds": 45,
      "source": "index.html#p01",
      "layout": "lesson-cover",
      "teaching": [
        {
          "title": "问题与判断",
          "text": "只改一句话，怎么证明改对了？先留下这个问题，后面用页面和 git diff 输出回答。"
        },
        {
          "title": "演示分支",
          "text": "学员还没准备好项目时，提示下一页看获取位置，不把装环境塞进封面讲解。"
        },
        {
          "title": "讲师提示",
          "text": "先看这一句欢迎语。这节只改它，个人主页留到后面再搭（1.5）。"
        }
      ]
    },
    {
      "id": "p02",
      "label": "先找准要改哪一份文件",
      "title": "先找准要改哪一份文件",
      "lead": "用课前克隆好的本地 course-starter，先把电脑里要改的那份文件找出来",
      "html": "<ul class=\"p-tree\" style=\"font-size:25px;padding:22px 28px;line-height:1.9\"><li data-reveal=\"0\"><a class=\"p-path\" href=\"https://github.com/prompt-to-harness/course-starter\" target=\"_blank\" rel=\"noopener\">GitHub · course-starter</a><span class=\"p-note\">① 网上模板 · 只用来克隆</span></li><li class=\"is-open\" data-reveal=\"1\"><span class=\"p-path\">course-starter/</span><span class=\"p-note\">② 本地文件夹 · 编辑器和终端都打开这里</span><ul><li class=\"is-target\" data-reveal=\"2\"><span class=\"p-path\">setup-check/index.html</span><span class=\"p-note\">③ 本次只改这一份 · 欢迎语在这</span></li></ul></li></ul><p class=\"p-go\" style=\"margin:18px 0 0\"><a href=\"../../../ch00/lessons/02-preparation/index.html#p13\">回到课前准备拿项目</a></p>",
      "steps": [
        "① 区分模板和本地项目",
        "② 对准同一个文件夹",
        "③ 找到 setup-check/index.html"
      ],
      "script": [
        "【操作提示｜停在课件 p02 第 1 步；指向 GitHub 模板与本地项目的区别；还没下代码的学员可点底部链接去课前准备】\n\n先分清一件事。最上面这个 GitHub 上的 course-starter，是放在网上的课程模板，我们只是从那儿把它克隆下来。如果你还没克隆，点底下的链接回到课前准备（0.2）拿一下就好。",
        "【操作提示｜点到第 2 步 → 切 VS Code 打开本地 course-starter 根目录；再切终端跑 pwd（Windows 用 Get-Location），确认两边目录一致】\n\n我们真要动的是电脑本地这个 course-starter 文件夹。\n\n【切换｜VS Code 根目录与终端】\n\n切到 VS Code 看一下，左边打开的根目录、终端里用 pwd 查出来的当前路径，还有等会儿浏览器要开的页面，必须指着同一个文件夹。要是你自己改过文件夹名字，就认准你自己的那个路径。这里顺便提一句，后面我说的终端，就是输命令的窗口，用 VS Code 自带的或者电脑单独开一个都可以。",
        "【操作提示｜点到第 3 步 → 在 VS Code 里打开 setup-check/index.html，找到 welcome-message 展示原文，不要手动修改】\n\n接着往里找，这次唯一要改的就是 setup-check 文件夹里的 index.html。点开它，搜一下 welcome-message，就能看到现在这句欢迎语。\n\n记住这个习惯：以后项目大了，好几个文件夹里都会有 index.html，不能只看文件名，必须把完整路径看准，确认改的就是这一份。现在先别急着自己动手改，我们切回课件。"
      ],
      "segment": "找准任务",
      "seconds": 105,
      "source": "index.html#p02",
      "teaching": [
        {
          "title": "问题与判断",
          "text": "先找准要改的那一份文件；本次只改 setup-check/index.html。如果原来就有改动，先弄清来历，别直接清空。"
        },
        {
          "title": "演示分支",
          "text": "发现未知改动时，说明“这里原来就有变化，先看看是怎么来的再继续”。Git 还没装好的先点底部链接补齐。"
        },
        {
          "title": "讲师提示",
          "text": "先指明网上模板只是克隆来源，再确认编辑器、终端和页面都在本地同一个 course-starter 文件夹里。"
        }
      ]
    },
    {
      "id": "p03",
      "label": "动手前，先确认环境并留好底",
      "title": "动手前，先确认环境并留好底",
      "lead": "确认工具和页面都能正常打开，再记下改之前的状态，方便等会儿对照",
      "html": "<div class=\"p-flow is-big\" style=\"--n:3\"><div class=\"p-node\" data-role=\"agent\"><span class=\"p-num\">1</span><h3>工具就绪</h3><p>Codex CLI · Git · 本地页面都通</p></div><div class=\"p-node\" data-role=\"ctx\"><span class=\"p-num\">2</span><h3>先记原状</h3><p>留张页面截图 · 看一眼 git status</p></div><div class=\"p-node\" data-role=\"ok\"><span class=\"p-num\">3</span><h3>准备开工</h3><p>确认没问题，把任务交给 AI</p></div></div><p class=\"p-go\" style=\"margin:22px 0 0\"><a href=\"../../../ch00/lessons/02-preparation/index.html#p18\">回到课前准备</a></p>",
      "steps": [
        "确认工具就绪，留好修改前状态"
      ],
      "script": [
        "【操作提示｜停在课件 p03；先切浏览器刷新本地欢迎页并留好修改前截图，再在本地 course-starter 终端运行 git branch --show-current、git status --short、git diff（如有暂存内容补看 git diff --cached），确认 Codex CLI 工作目录后回课件】\n\n正式交给 AI 之前，我们先花半分钟做两件事。\n\n第一件，确认三样东西都能用：Codex CLI 能打开、Git 命令能跑、本地欢迎页也能在浏览器里刷出来。如果有哪项还没通，点底下的链接回课前准备补齐。\n\n【切换｜浏览器与 Terminal】\n\n第二件，动手前先留个底。截一张欢迎页现在的图，再在终端跑一下 git status 和 git diff，看看现在在哪个分支、有没有本来就改过的地方。如果发现原本就有改动，先弄明白是怎么来的，别随便删掉。留好这个底，等会儿 AI 改完我们才分得清，哪些是它刚动的，哪些是本来就有的。确认好原状，就可以写任务交过去了。"
      ],
      "segment": "动手前留底",
      "seconds": 45,
      "source": "index.html#p03",
      "teaching": [],
      "closing": "开始改之前，先截一张欢迎页现在的图，再用 git 看一下当前分支和文件状态。后面就能一眼分清哪些变化是这次改出来的。要是换过终端或目录，先按课前准备里的<a href=\"../../../ch00/lessons/02-preparation/index.html#p17\">只读请求</a>确认能读到目标文件，再正式发修改任务。"
    },
    {
      "id": "p04",
      "label": "先交任务，再看计划，最后放行",
      "title": "先交任务，再看计划，最后放行",
      "lead": "先看懂这份任务怎么写：让 AI 先说出打算怎么改，我们确认没跑偏再让它动手",
      "html": "<div class=\"demo-notes\"><ol class=\"p-notes\"><li data-reveal=\"0\"><span><b>说清要改啥</b><small>只改 <code>h1#welcome-message</code>，别的不碰</small></span></li><li data-reveal=\"1\"><span><b>先听它的计划</b><small>读文件 → 换文字 → 告诉我们怎么查</small></span></li><li class=\"is-ok\" data-reveal=\"2\"><span><b>对了再放行</b><small>计划没跑偏才点头 · 越界立刻停</small></span></li></ol></div>",
      "steps": [
        "① 说清要改啥",
        "② 先看它的计划",
        "③ 确认没跑偏再放行"
      ],
      "script": [
        "【操作提示｜停在课件 p04 第 1 步，展开左侧 Prompt 带读；本页只讲清楚写法，不切终端发送】\n\n我们把要发给 Codex 的 Prompt 一段一段看清楚。先看开头这一句：只读取 setup-check/index.html 和必要的仓库状态。这就把 AI 要看的文件范围收住了，不用它满仓库乱翻。\n\n往下是目标：把 h1#welcome-message 改成“你好，欢迎来到 Vibe Coding 课堂！”。\n\n紧接着写死不许碰的地方：别的内容、结构、样式都不改，别的文件也不改，不装新依赖，也不发布。因为咱们就换这一句话，多做任何一步都是多余的。",
        "【操作提示｜点到第 2 步，指向右侧“先听它的计划”；仍留在课件】\n\n重点看倒数第二句：“先复述目标、非目标和小计划，等我确认后再修改”。这句话的意思是，先别急着改文件，你先把我让你干啥、不让你干啥、打算怎么干，用几句话说一遍给我听。\n\n这就像装修前先让工人报个方案。如果它嘴上说着只改欢迎语，计划里却写着“顺便调整一下配色”或者“先装个依赖包”，那它已经理解歪了，我们当场就能叫停让它重写计划，不用等改乱了再收拾。",
        "【操作提示｜点到第 3 步，点击左侧复制按钮拿到完整 Prompt，准备切去实操】\n\n等它的计划和我们的要求完全对上，我们再回一句：行，按这个计划改，只改这一句欢迎语，别的不动。\n\n注意，这一次点头只批准改这一个文件的这一句话，可不是以后什么都能随便改。至于工具权限具体怎么管，后面专门讲工具和权限的小节（1.3）会细说。\n\n点一下左下角把这份 Prompt 复制好，下一页我们就切到终端里真刀真枪跑一遍。"
      ],
      "segment": "交任务动手",
      "seconds": 90,
      "source": "index.html#p04",
      "prompt": "只读取 setup-check/index.html 和必要的仓库状态。\n\n把 h1#welcome-message 改为：\n“你好，欢迎来到 Vibe Coding 课堂！”\n\n不改其他内容、结构或样式，不改其他文件，不装依赖，不发布。\n\n先复述目标、非目标和小计划，等我确认后再修改；越界先停。\n\n完成后说明改动与页面、git diff 输出检查方法。",
      "teaching": [
        {
          "title": "问题与判断",
          "text": "先交任务，再看计划，最后放行；这次点头只批准改这一个文件的文字，别把这一次同意当成以后啥都能改。"
        },
        {
          "title": "演示分支",
          "text": "计划写歪了就让它先改计划，不急着放行；如果它没等确认就直接改了文件，立刻停下来看 git diff 输出。"
        },
        {
          "title": "讲师提示",
          "text": "左边黑框是要复制的完整 Prompt，右边三步逐条带读，实操留到下一页。"
        }
      ],
      "layout": "prompt-scene"
    },
    {
      "id": "p04-live",
      "label": "切到实操：盯紧这三件事",
      "title": "切到实操：盯紧这三件事",
      "lead": "开始实操前先记三个观察点，连上本地 4174 服务后就能直接看到修改效果",
      "html": "<div class=\"demo-visual\" data-reveal=\"1\"><div class=\"welcome-demo\"><div class=\"demo-toolbar\"><span data-demo-status>原始欢迎页 · 仅供预览</span><button type=\"button\" data-demo-connect>连接本地 course-starter</button><button data-demo-reload=\"\" type=\"button\">刷新案例</button><a href=\"../../../../starters/personal-homepage/setup-check/index.html\" rel=\"noopener\" target=\"_blank\">独立打开 ↗</a></div><iframe loading=\"lazy\" src=\"../../../../starters/personal-homepage/setup-check/index.html\" title=\"course-starter 欢迎页\"></iframe><p class=\"caption\">默认显示原始欢迎页；从本地 course-starter 启动 4174 服务并点“连接本地 course-starter”，才能看到自己的修改</p></div></div><aside class=\"demo-notes\"><h3 style=\"font:400 26px/1.3 var(--p-title);margin:0 0 10px\">实操时盯这三步</h3><ol class=\"p-watch\" data-reveal=\"0\"><li><div><b>动手前：同一个项目</b><small style=\"margin-top:6px\">编辑器、终端、页面指向同一文件夹</small></div></li><li><div><b>动手时：先问后改</b><small style=\"margin-top:6px\">等我们确认计划才写文件</small></div></li><li><div><b>改完后：只动一句</b><small style=\"margin-top:6px\">只换欢迎语，别的地方没被碰</small></div></li></ol></aside>",
      "steps": [
        "先记下三个观察点",
        "连上本地项目，切去实操"
      ],
      "script": [
        "【操作提示｜停在课件 p04-live 第 1 步；确认 4174 本地页面服务已启动，指向右侧三项观察点】\n\n动手之前，先把右边这三个观察点记在心里。\n\n第一，工具和页面是不是用着同一个本地 course-starter 文件夹；第二，AI 有没有老老实实等我们点头确认才改文件；第三，改完是不是真的只动了那一句。\n\n待会儿切到终端，日志滚动的时候不用逐行死盯，就盯着这三件事看就行。",
        "【操作提示｜点到第 2 步，点击“连接本地 course-starter” → 切 Terminal 粘贴并发送 p04 的 Prompt；等 AI 复述计划后停顿指认，确认无误再发同意；改完后切 VS Code 看修改行，再切 Chrome 刷新本地欢迎页】\n\n我先点一下“连接本地 course-starter”。课件上原本展示的是原始欢迎页，连上咱们本地跑起来的服务以后，看到的才是你电脑里那份会跟着变的文件。\n\n【切换｜Codex / Terminal】\n\n好，切到终端，把刚才复制的 Prompt 粘贴发出去。先别走开，看它吐出来的回复：目标说对了没有？不该改的有没有列出来？计划是不是只改那一个文件？确认这几项都没跑偏，我再给它回一句确认，让它动手。\n\n【切换｜VS Code 与浏览器】\n\n改完之后，我们先去 VS Code 里看一眼那一行文字，再去浏览器刷新一下页面。别光看 AI 最后回的那句“已完成”，下一页我们按规矩好好验一验。"
      ],
      "segment": "交任务动手",
      "seconds": 90,
      "source": "index.html#p04-live",
      "teaching": [
        {
          "title": "问题与判断",
          "text": "默认显示原始欢迎页，连上本地 4174 服务后才是自己电脑里的文件；4174 没开时别把空白框当成成功。"
        },
        {
          "title": "演示分支",
          "text": "AI 没等确认就动手时，直接指出它跳过了确认，停下来查 git diff 输出。"
        },
        {
          "title": "讲师提示",
          "text": "先按时间顺序交代右侧三个观察点，再点“连接本地 course-starter”切去终端发送 Prompt。"
        }
      ],
      "layout": "html-scene"
    },
    {
      "id": "p05",
      "label": "页面对了，还要查有没有多改",
      "title": "页面对了，还要查有没有多改",
      "lead": "AI 说改完了不算数，要按顺序查浏览器页面和 Git 改动，三个问题都通过才接受",
      "html": "<div class=\"p-pair\" style=\"grid-template-columns:1fr auto 1fr\"><div class=\"p-box\" data-role=\"ok\" data-reveal=\"0\"><div class=\"p-head\"><h3>① 看浏览器页面</h3><span class=\"p-tag\" data-role=\"ok\">改了没 · 改对没</span></div><div class=\"p-page\"><div class=\"p-page-bar\"><i></i><i></i><i></i><span>course-starter/setup-check/index.html</span></div><div class=\"p-page-body\" style=\"font-size:23px\">你好，欢迎来到 Vibe Coding 课堂！</div></div></div><div class=\"p-join\" data-reveal=\"1\"><span>再查代码</span><i class=\"p-arrow\"></i></div><div class=\"p-box\" data-role=\"tool\" data-reveal=\"1\"><div class=\"p-head\"><h3>② 看 Git 改动</h3><span class=\"p-tag\" data-role=\"gate\">多改没</span></div><div class=\"p-term\" style=\"white-space:pre-wrap\" data-copy=\"git status --short\ngit diff\ngit diff --cached\">git status --short\ngit diff\ngit diff --cached</div></div></div><ol class=\"p-watch is-row\" data-reveal=\"2\"><li class=\"is-done\">改了没有</li><li class=\"is-done\">改对没有</li><li class=\"is-done\">多改没有</li></ol>",
      "steps": [
        "① 看页面：改了没、改对没",
        "② 看 Git：多改没",
        "③ 三问都过才算数"
      ],
      "script": [
        "【操作提示｜停在课件 p05 第 1 步 → 切浏览器刷新 http://localhost:4174/setup-check/，对照修改前截图逐字看】\n\nAI 说改好了，我们按顺序看两样东西，回答三个问题。\n\n【切换｜浏览器】\n\n第一步，先看浏览器页面。刷新本地欢迎页，和动手前的截图对比一下：第一个问题，“改了没有？”——如果还是旧字，说明可能改错目录或者没保存；第二个问题，“改对没有？”——逐个字念一遍，标点、空格、感叹号一个都不能少，确认显示的正是“你好，欢迎来到 Vibe Coding 课堂！”。",
        "【操作提示｜点到第 2 步 → 切 Terminal 依次执行 git status --short、git diff、git diff --cached；若出现新文件用 VS Code 打开检查】\n\n页面看对了，还不能直接收工。第二步，看 Git 改动，回答第三个问题：“多改没有？”\n\n【切换｜Terminal】\n\n我们在终端里跑一下 git status --short，看看是不是只有 setup-check/index.html 这一个文件变了；如果列表里多出没见过的新文件，一定要在编辑器里打开看看里面是什么。接着跑 git diff 和 git diff --cached，把未暂存和已暂存的改动全看一遍，确认里面真的只有欢迎语那一行变化。",
        "【操作提示｜点到第 3 步，回到课件总结三问】\n\n把这两步连起来，就是我们每次让 AI 改完代码都要问的三个问题：改了没有、改对没有、多改没有。\n\n浏览器页面帮我们确认用户眼里看到的效果对不对；git status 和 git diff 输出帮我们确认背后有没有顺手改坏别的文件。\n\n只有这三个问题全都答“是”，这次改动才算真正过关。如果哪个地方不对，别急着自己上手糊弄过去，把出问题的位置和现象记下来，下一站我们看怎么教 AI 修。"
      ],
      "segment": "检查与修正",
      "seconds": 180,
      "source": "index.html#p05",
      "teaching": [
        {
          "title": "问题与判断",
          "text": "先看页面（改了没、改对没），再看 Git 改动（多改没），三问都过才接受；有问题就把具体位置记下来去改。"
        },
        {
          "title": "演示分支",
          "text": "如果一次就改对了，直接说通过，不为了下一页编造假错误；页面没变先检查文件路径和 4174 服务目录。"
        },
        {
          "title": "讲师提示",
          "text": "先刷本地页面逐字看，再切终端看完整 git status 和 git diff 输出，最后回到下面三个勾选框收口。"
        }
      ],
      "closing": "git diff 看的是还没暂存的修改，git diff --cached 看的是已经暂存的修改；如果 git status --short 里冒出新文件，要在编辑器里单独打开看内容。拿这些和动手前的记录一比，就能分清哪些是这次改的。"
    },
    {
      "id": "p05-diff",
      "label": "只看这两行变化，够吗？",
      "title": "只看这两行变化，够吗？",
      "lead": "用两行文字前后对照，讲清楚一份结果只能证明一件事，不能拿局部代替全部检查",
      "html": "<div class=\"p-walk\" style=\"grid-template-columns:1.35fr 1fr\"><div data-reveal=\"0\"><div class=\"p-src\" style=\"--lh:44px\"><div class=\"p-fn\">setup-check/index.html <span class=\"add\">+1</span><span class=\"del\">−1</span></div><div class=\"p-ln del\"><i>−</i><code>你好，欢迎来到我的练习页面</code></div><div class=\"p-ln add\"><i>+</i><code>你好，欢迎来到 Vibe Coding 课堂！</code></div></div><p class=\"source-note\" style=\"margin-top:8px\">欢迎语变化示意 · 红底是旧文字，绿底是新文字</p></div><ol class=\"p-notes\"><li class=\"is-ok\" data-reveal=\"0\"><span><b>能证明</b><small>这 1 句欢迎语从旧换成了新</small></span></li><li class=\"is-risk\" data-reveal=\"1\"><span><b>证明不了</b><small>其他文件没被顺手改动</small></span></li><li data-reveal=\"1\"><span><b>所以还要看</b><small>完整 git diff 输出、文件列表和浏览器页面</small></span></li></ol></div>",
      "steps": [
        "① 这两行能说明什么",
        "② 它证明不了什么，还要补看啥"
      ],
      "script": [
        "【操作提示｜留在课件 p05-diff 第 1 步，指向左侧红绿对比；不切终端】\n\n刚才说要看完整 git diff 输出，很多同学会问：我只看这两行红绿对比行不行？\n\n先说明一下，左边这两行是我们做的欢迎语变化示意，不是真实终端截图，用来帮你看清这类输出怎么读。红色这一行减号，表示被删掉的旧文字；绿色这一行加号，表示新换上去的文字。平时在 git diff 里看到也是这个样子。",
        "【操作提示｜点到第 2 步，依次指向右侧 2、3 两点】\n\n那光看这两行，够证明整个任务通过了吗？不够。\n\n它顶多只能证明“这 1 句欢迎语确实从旧换成了新”，但证明不了别的文件没被顺手改掉，也证明不了浏览器里页面显示就正常。所以一份输出只能回答它自己那一个问题，想要彻底放心，还是得补齐完整 git diff 输出、文件列表和浏览器页面这几样。"
      ],
      "segment": "检查与修正",
      "seconds": 60,
      "source": "index.html#p05-diff",
      "teaching": [
        {
          "title": "问题与判断",
          "text": "光看这一小段红绿变化，能证明整体通过吗？不能。它只管这一行，别的文件和页面效果要靠完整输出和浏览器确认。"
        },
        {
          "title": "讲师提示",
          "text": "先说明左边只是欢迎语变化示意，停顿一下让学员思考，再点出右侧第 2、3 条。"
        }
      ]
    },
    {
      "id": "p06",
      "label": "别只说“不对”，要告诉它差在哪",
      "title": "别只说“不对”，要告诉它差在哪",
      "lead": "遇到改错或漏字时，把“实际看到什么”和“想要什么”直接摆出来，只修差的那一处",
      "html": "<div class=\"demo-notes\"><div style=\"display:grid;gap:12px\"><div class=\"p-box\" data-role=\"gate\" data-reveal=\"0\" style=\"padding:12px 18px\"><span class=\"p-tag\" data-role=\"gate\">① 实际看到（教学例子）</span><p class=\"p-big\">你好，欢迎来到 Vibe Coding<span class=\"p-miss\">&nbsp;</span>！</p></div><div class=\"p-box\" data-role=\"ok\" data-reveal=\"1\" style=\"padding:12px 18px\"><span class=\"p-tag\" data-role=\"ok\">② 我们想要的</span><p class=\"p-big\">你好，欢迎来到 Vibe Coding <span class=\"p-ins\">课堂</span>！</p></div><div class=\"p-bar is-light\" data-reveal=\"2\" style=\"font-size:20px\">③ 只补“课堂”二字 → 刷新页面 → <b>再查完整 git diff 输出</b></div></div></div>",
      "steps": [
        "① 先指出实际差在哪",
        "② 只修差的那处，不加新需求",
        "③ 修完再查三问"
      ],
      "script": [
        "【操作提示｜停在课件 p06 第 1 步；若前面实操已一次改对，说明这里用“漏了课堂二字”的例子练反馈写法，不故意改坏文件；若前面真改错了，优先说真实问题】\n\n要是前面那一步检查下来，发现结果不对怎么办？如果刚刚咱们的页面一次就改对了，千万别把文件改坏来配合讲课，我们直接拿屏幕上这个教学例子来练怎么提修改意见。\n\n假设刷新页面以后，上面写的是“你好，欢迎来到 Vibe Coding！”，把“课堂”两个字给漏了。\n\n碰到这种情况，最怕你只回 AI 一句“不对，重改”。它根本不知道你说的是字错了、颜色不好看了，还是位置偏了，只能瞎猜。既然眼睛已经看出来了，就直接把“实际看到什么”和“我们想要什么”同时摆出来。",
        "【操作提示｜点到第 2 步，指向左侧修正 Prompt 逐句说明；只在前面真的改错时切终端发送，否则留在课件讲解】\n\n看看左边这份修正用的 Prompt 怎么写。先交代现象：现在页面显示少了“课堂”两个字；再给完整目标：我们要的是“你好，欢迎来到 Vibe Coding 课堂！”；最后把动作锁死：只补回这两个字，别的内容、结构、样式一概不动。\n\n这里有个最容易踩的坑：提修改意见的时候，千万别顺嘴加一句“对了，顺便帮我把字体也调好看点”。一旦混进新需求，后面改完出了问题，你就分不清到底是上次没修好，还是新需求带出来的问题。",
        "【操作提示｜点到第 3 步；若有真实修正，切浏览器刷新再切终端复查；若为教学示例，留在课件收尾】\n\n把要修的地方说清楚发出去，等 AI 改完，别忘了还是得按老规矩重新走一遍：刷新同一个浏览器页面，再去终端看一眼完整 git diff 输出。\n\n要问的还是那三个问题：漏掉的字补上了没有？整句话改对了没有？有没有多改别的地方？三问都过，这次修正才算结束。"
      ],
      "segment": "检查与修正",
      "seconds": 150,
      "source": "index.html#p06",
      "prompt": "教学示例：页面显示“你好，欢迎来到 Vibe Coding！”；\n任务要求是“你好，欢迎来到 Vibe Coding 课堂！”。\n请只补回“课堂”二字，不改其余内容、结构或样式。\n修正后刷新同一页面，逐字核对，并检查完整 git diff 输出。",
      "teaching": [
        {
          "title": "问题与判断",
          "text": "提修改意见要说清“现在是什么、想要什么、只改哪块”；改完重新查页面和完整 git diff 输出。"
        },
        {
          "title": "演示分支",
          "text": "如果刚才一次改对了，明确说明这是用教学例子练习提反馈，不把已经改好的文件故意弄坏。"
        },
        {
          "title": "讲师提示",
          "text": "先对照上方的“实际看到”和“我们想要的”，再看下方只补两个字、修完再查一遍的要求。"
        }
      ],
      "layout": "prompt-scene"
    },
    {
      "id": "p06-loop",
      "label": "什么时候继续，什么时候先停？",
      "title": "什么时候继续，什么时候先停？",
      "lead": "把这次改欢迎语的完整流程串成一张图，明确查完结果后的三种去向",
      "html": "<div class=\"p-flow\" style=\"--n:6;column-gap:28px\"><div class=\"p-node\" data-role=\"ink\" data-reveal=\"0\" data-node=\"goal\"><span class=\"p-num\">1</span><h3>说清目标</h3><p>改啥、不改啥</p></div><div class=\"p-node\" data-role=\"agent\" data-reveal=\"0\" data-node=\"plan\" data-edge=\"goal:plan\"><span class=\"p-num\">2</span><h3>看懂计划</h3><p>先听它怎么干</p></div><div class=\"p-node\" data-role=\"us\" data-reveal=\"0\" data-node=\"confirm\" data-edge=\"plan:confirm\"><span class=\"p-num\">3</span><h3>点头放行</h3><p>动手前确认</p></div><div class=\"p-node\" data-role=\"tool\" data-reveal=\"0\" data-node=\"edit\" data-edge=\"confirm:edit\"><span class=\"p-num\">4</span><h3>动手修改</h3><p>只改指定文字</p></div><div class=\"p-node\" data-role=\"ink\" data-reveal=\"1\" data-node=\"check\" data-edge=\"edit:check\"><span class=\"p-num\">5</span><h3>检查结果</h3><p>页面和<br>git diff 输出</p></div><div class=\"p-node\" data-role=\"ok\" data-reveal=\"1\" data-node=\"record\" data-edge=\"check:record\"><span class=\"p-num\">6</span><h3>通过记下来</h3><p>留好结果</p></div><div class=\"p-fork\" data-reveal=\"1\" style=\"grid-column:4/7;--gap:28px\"><div class=\"l\" data-reveal=\"1\" data-edge=\"check:repair\"><span>不对</span></div><div class=\"r\" data-reveal=\"2\" data-edge=\"check:stop\"><span>卡住了</span></div></div><div class=\"p-node is-row2\" data-role=\"agent\" data-reveal=\"1\" data-node=\"repair\" data-edge=\"repair:check\" style=\"grid-column:4\"><h3>反馈修正</h3><p>只改差的那块</p><span class=\"p-loopnote\">↺ 改完重新查</span></div><div class=\"p-node is-row2\" data-role=\"gate\" data-reveal=\"2\" data-node=\"stop\" style=\"grid-column:6\"><h3>先停下来</h3><p>记清卡在哪</p></div></div>",
      "steps": [
        "① 动手前先确认，再修改",
        "② 改完检查：过了记下来，不对就修",
        "③ 卡住了就先停，别瞎重试"
      ],
      "script": [
        "【操作提示｜停在课件 p06-loop 第 1 步，依次指 1 到 4 节点】\n\n我们把今天从头到尾做过的事串成一张流程图，以后每次让 AI 改代码都可以照着走。\n\n前半段 1 到 4 是“动手前和动手时”：先说清要改啥、不改啥；再让 AI 报一遍计划；我们看懂了、点头放行；它才真正去改文件。把确认放在动手前面，它要是理解跑偏了，我们在它改乱代码之前就能拦住。",
        "【操作提示｜点到第 2 步，指第 5、6 节点和左下方“不对”回流线】\n\n第 5 步来到检查结果：看浏览器页面，也看 git diff 输出。要是三个问题全过，就走第 6 步，通过并把结果记下来。\n\n要是不对呢？就顺着“不对”这条线往下走，像刚才那样告诉它具体差在哪，只让它修差的那一块；修完之后注意这个回流箭头——必须重新回到第 5 步再查一遍，不能看它说修好了就直接结束。",
        "【操作提示｜点到第 3 步，指向右下方“卡住了·先停下来”；不切窗口】\n\n还有第三条路，右下角这个“卡住了”。比如本地页面根本打不开、少了什么工具条件，或者 AI 非要改你不许它动的文件。这时候就先停下来，把卡在哪、看到了什么现象记清楚。\n\n记住，卡住了别一直给 AI 发“再试一次”。有明确的报错就去解报错，缺啥条件就补啥条件，条件理顺了再继续。"
      ],
      "segment": "检查与修正",
      "seconds": 90,
      "source": "index.html#p06-loop",
      "teaching": [
        {
          "title": "问题与判断",
          "text": "什么时候继续，什么时候先停？页面打不开、缺条件或者 AI 想越界时，先停下来记清卡点，不瞎重试。"
        },
        {
          "title": "讲师提示",
          "text": "先走主线 1→4 强调确认在动手前，再走 5→6 和“不对”修回，最后指明“卡住了”先停下来。"
        }
      ]
    },
    {
      "id": "p07",
      "label": "轮到你：自己走一遍，拿结果说话",
      "title": "轮到你：自己走一遍，拿结果说话",
      "lead": "暂停视频，在本地 course-starter 里自己试着改一次欢迎语，并用三个问题验收",
      "html": "<span class=\"p-tag\" data-role=\"us\" style=\"justify-self:start;align-self:start\">暂停练习</span><div class=\"p-flow is-big\" style=\"--n:3\"><div class=\"p-node\" data-role=\"ink\" data-reveal=\"0\"><span class=\"p-num\">1</span><h3>自己改一句</h3><p>在本地 course-starter<br>换成你想要的欢迎语</p></div><div class=\"p-node\" data-role=\"tool\" data-reveal=\"1\"><span class=\"p-num\">2</span><h3>随手记下来</h3><p>留意它有没有先问再改<br>截张图或记两句</p></div><div class=\"p-node\" data-role=\"ok\" data-reveal=\"2\"><span class=\"p-num\">3</span><h3>三问过关</h3><p>改了没 · 改对没 · 多改没<br>多改了就修完再查</p></div></div>",
      "steps": [
        "① 暂停自己改一句",
        "② 边看边随手记",
        "③ 用三个问题自己验收"
      ],
      "script": [
        "【操作提示｜停在课件 p07 第 1 步，提示学员暂停视频自己实操】\n\n看懂流程了，现在轮到你自己走一遍。请先暂停视频，打开你电脑里的本地 course-starter，照着刚才的顺序自己改一次欢迎语。\n\n你可以把欢迎语换成任何你喜欢的句子，不用一字不差地照抄我的回答。重点是亲手把这几步走通：先留底，再发任务看计划，确认后让它改，最后自己查结果。",
        "【操作提示｜点到第 2 步，指向第 2 个节点“随手记下来”】\n\n自己跑的时候，顺便留个心眼观察两件事：AI 有没有真的等你的确认才写文件？执行过程中有没有报错或者让你意外的举动？\n\n不用专门新建什么正式文档，截两张图、或者在自己的笔记里随手记两句话就行，留着下一节（1.2）回看。",
        "【操作提示｜点到第 3 步，指向第 3 个节点“三问过关”】\n\n最后自己验收的时候，考考自己：假如浏览器里欢迎语显示完全正确，但你在 git diff 输出里发现 AI 顺手改了另一个不相关的文件，这次能算通过吗？\n\n当然不算。哪怕页面看着对，只要多改了范围之外的东西，就得先处理干净再重新查一遍。把刚才的对话窗口和笔记都留好，下一节我们马上接着用。"
      ],
      "segment": "自己练一遍",
      "seconds": 210,
      "source": "index.html#p07",
      "teaching": [
        {
          "title": "问题与判断",
          "text": "如果页面文字对了，但 git diff 输出发现还改了别的无关代码，能算过吗？不算，要先把多余改动处理好再重查。"
        },
        {
          "title": "演示分支",
          "text": "环境还没跑通的先标待补做，把卡在哪记下来；做通的把对话和笔记留着，下一节（1.2）还要翻出来看。"
        },
        {
          "title": "讲师提示",
          "text": "按 1→2→3 依次说明练什么、记什么、怎么查。"
        }
      ]
    },
    {
      "id": "p07-recap",
      "label": "先确认再动手，看结果再收尾",
      "title": "先确认再动手，看结果再收尾",
      "lead": "总结这节课最核心的一个习惯和三种收尾方式，接着在下一节拆开看 AI 到底干了什么",
      "html": "<div class=\"p-sketch\" style=\"align-items:center\"><div data-reveal=\"0\"><h3 style=\"text-align:center\">一个习惯</h3><div class=\"p-star\" style=\"width:270px;font-size:27px\">页面和 git diff 输出<br>一起看</div><p class=\"p-sub\" style=\"text-align:center\">缺一样都不算过</p></div><div data-reveal=\"1\"><h3>查完后三种做法</h3><ul class=\"p-exits\" style=\"gap:14px\"><li class=\"is-pass\">通过就记下来</li><li class=\"is-fix\">不对只修差的那块</li><li class=\"is-stop\">卡住先停下来</li></ul></div><div class=\"p-next\" data-reveal=\"2\"><h3>下一节</h3><div class=\"p-box\" data-role=\"us\"><h3>1.2 把这次对话拆开看</h3></div></div></div>",
      "steps": [
        "带走一个习惯",
        "记住三种处理",
        "预告下一节"
      ],
      "script": [
        "【操作提示｜停在课件 p07-recap 第 1 步，不再切窗口】\n\n我们来收个尾，回答封面留下的那个问题：“只改一句话，怎么证明改对？”\n\n答案就一个习惯：浏览器页面和 git diff 输出一起看。页面证明改对了，git diff 输出证明没多改，两边少看一样都不算真正过关。",
        "【操作提示｜点到第 2 步，指向中间三种做法】\n\n查完之后无非三种处理：全对了就记下来通过；发现哪里不对，说清差在哪让它只修那一块，修完再查；要是碰到报错或者要越界，就先停下来，有错改错，缺啥补啥。暂时没跑通环境的同学，也把卡在哪一步写具体，下次直接从那儿补上就行。",
        "【操作提示｜点到第 3 步，指向右侧“下一节”；保留终端对话与笔记】\n\n这一节我们只改了一句话，但完整走过了一遍“先确认再动手、看结果再收尾”的协作方式。\n\n下一节（1.2）我们不写新任务，而是把你刚刚跑通的这次对话拆开来看：你发出一句话以后，AI 到底读了什么文件、调了什么工具、又是怎么一步步把结果交回来的。记得留好刚才的终端记录，我们下一节见。"
      ],
      "segment": "自己练一遍",
      "seconds": 60,
      "source": "index.html#p07-recap",
      "teaching": [
        {
          "title": "问题与判断",
          "text": "留好刚才实操时的对话和检查结果，下一节（1.2）用它拆开看 Agent 是怎么一步步读文件、改文字的。"
        },
        {
          "title": "讲师提示",
          "text": "左边带走一个习惯，中间收拢三种处理，右边自然引出下一节。"
        }
      ]
    }
  ],
  "segments": [
    {
      "label": "找准任务",
      "seconds": 150
    },
    {
      "label": "动手前留底",
      "seconds": 45
    },
    {
      "label": "交任务动手",
      "seconds": 180
    },
    {
      "label": "检查与修正",
      "seconds": 480
    },
    {
      "label": "自己练一遍",
      "seconds": 270
    }
  ],
  "intro": [
    "大家好，欢迎来到第一章。从这一章开始，我们要动手做一个自己的个人主页啦。你可以先想一个很简单的画面：有人打开这个网页，能看到你是谁、你在做什么，还有你想展示的作品。我们会从这个想法出发，一步一步把个人主页搭出来。",
    "如果现在就对 AI 说“帮我做一个个人主页”，它可能二话不说直接开写代码。但这句话里还有好多事没讲明白：页面要放哪些内容、哪些文件可以改、做到什么程度才算过关？这一章，我们就借这个小项目，练习怎么把要求讲清楚，再检查 AI 交回来的结果。",
    "需要的工具和环境，我们在课前准备小节（0.2）已经配好了。这节先从一个极小的改动开始，练一遍“先看计划、再放行、改完拿结果对照”。接着下一节（1.2）把这次对话拆开，看 AI 是怎么读文件、怎么干活的；弄明白以后，再一步步把个人主页的需求写清、做出来并检查通过。",
    "看课的时候，你可以随时暂停跟着在自己电脑上做，也可以先听完一遍再自己练。遇到报错或者改歪了，我们就把具体问题找出来，顺着结果继续改。现在先从一件最容易看清对错的小事入手：让 AI 帮我们换掉页面上的一句欢迎语。"
  ]
};
