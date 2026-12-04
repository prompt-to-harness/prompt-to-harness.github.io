window.lesson = {
  "title": "我们为什么这样学 Vibe Coding",
  "chapter": "第 0 章 · 开场访谈",
  "section": "00",
  "summary": "两位讲师、九个问题、三个递进式真实项目。",
  "scenes": [
    {
      "id": "p01",
      "label": "这节课怎么聊",
      "title": "我们为什么这样学<br>Vibe Coding",
      "lead": "两位讲师用九个问题聊聊真实经历，再带你看懂整门课怎么学",
      "html": "<ol class=\"p-map\"><li class=\"is-now\"><b>第 0 章</b>开场访谈</li><li><b>第 1–3 章</b>个人主页与小游戏</li><li><b>第 4–6 章</b>JSON Crack · JSON Diff</li><li><b>第 7–9 章</b>dependency-cruiser</li></ol><div class=\"p-chain\" style=\"margin-top:26px\"><span>从 Prompt 到 Harness</span><i>·</i><span>三个递进式真实项目</span></div>",
      "script": [
        "【操作提示｜李阳｜演示模式打开课件 p01（index.html?mode=slides#p01），本页只有一步，整页已显示，不切工具窗口；演示设置里的人像辅助框只作构图参考，不开摄像头】\n\n大家好，欢迎来到这门课。在动手之前，我们先用九个问题聊一聊：我和东旭老师各自是怎样开始用 Vibe Coding 的，踩过什么坑，以及为什么把这些经历组织成现在这门课。",
        "【操作提示｜李阳｜停留 p01，指向页面上方第 0–9 章路线条；讲完按方向键推进到 p02】\n\n页面上方这条路线，就是整门课的顺序。今天是第 0 章，之后我们会做三个项目。每个项目都要做出能运行的结果，并且说清楚自己是怎么检查的。好，我们先认识一下两位讲师，旭哥，从你开始吧。"
      ],
      "teaching": [
        {
          "title": "备课边界",
          "text": "讲师 A 为缪东旭，讲师 B 为李阳。履历与案例依据两位讲师 2026-10-21 的讨论整理，录前由本人核对。"
        }
      ],
      "notes": "",
      "seconds": 30,
      "segment": "认识讲师",
      "steps": [
        "访谈要点"
      ],
      "layout": "lesson-cover"
    },
    {
      "id": "p02",
      "label": "认识两位讲师",
      "title": "认识两位讲师",
      "lead": "两位讲师现在做什么，又是从什么时候开始用 AI 协作写代码的",
      "html": "<div class=\"instructor-layout\"><div class=\"instructor-profiles\"><article class=\"p-box\" data-role=\"ink\" style=\"padding:16px 20px\"><div class=\"p-head\"><h3 style=\"font-size:32px\">缪东旭</h3><span class=\"p-tag\" data-role=\"us\">讲师 A</span></div><p class=\"p-big\" style=\"font-size:22px;margin-bottom:10px\">自动驾驶与机器人研发</p><p class=\"p-sub\" style=\"margin-bottom:2px\">开始接触</p><p style=\"font-size:20px\"><span class=\"profile-full\">2024 年尝试基于 AI 模型做代码审查；2025 年 6 月开始逐渐深度使用 Coding Agent 完成编程任务</span><span class=\"profile-short\">2024 年 · AI 代码审查<br>2025 年 6 月 · 深度使用 Coding Agent</span></p><p class=\"p-sub profile-full\" style=\"margin:8px 0 2px\">常用场景</p><p class=\"profile-full\" style=\"font-size:20px\">机器人仿真场景搭建、VLA 等操作模型后训练、机器人系统研发</p></article><article class=\"p-box\" data-role=\"ink\" style=\"padding:16px 20px\"><div class=\"p-head\"><h3 style=\"font-size:32px\">李阳</h3><span class=\"p-tag\" data-role=\"us\">讲师 B</span></div><p class=\"p-big\" style=\"font-size:22px;margin-bottom:10px\">异构计算与模型部署</p><p class=\"p-sub\" style=\"margin-bottom:2px\">开始接触</p><p style=\"font-size:20px\"><span class=\"profile-full\">2023 年接触开源模型本地部署；2024 年搭建本地对话机器人、代码审查机器人；2025 年初接触 Claude Code、Codex 等 Vibe Coding Agent</span><span class=\"profile-short\">2023 年 · 开源模型本地部署<br>2024 年 · 对话与代码审查机器人<br>2025 年初 · Claude Code / Codex</span></p><p class=\"p-sub profile-full\" style=\"margin:8px 0 2px\">常用场景</p><p class=\"profile-full\" style=\"font-size:20px\">边缘计算设备的模型部署与加速、算子库搭建等 AI 基础设施工作</p></article></div><figure class=\"instructor-photo\"><img src=\"assets/instructors.jpg\" width=\"900\" height=\"1000\" alt=\"两位讲师的工作合照\"><figcaption>两位讲师的工作合照</figcaption></figure></div>",
      "script": [
        "【操作提示｜缪东旭｜课件 p02，整页显示两人履历与合照，不切窗口。演示画面只显示时间要点，完整履历在阅读模式，不必念全】\n\n大家好，我叫缪东旭。过去这些年，我主要在自动驾驶和机器人领域做研发。我和李阳在小米智驾团队一起合作了很长时间，当时一起做感知算法的工程化。\n\n2024 年左右，我第一次尝试把 AI 引入研发流程。那时我的一项主要工作，是 review 各个团队的车端代码。我就想，能不能让 AI 来帮忙做代码审查？因为 code review 有一些比较固定的视角，比如复杂度、写法是否规范等等。正好我们在 GitHub 上看到一位小哥做了一个不错的代码审查工具，就邀请他来我们这里实习，把这个方案部署到了内部。\n\n2025 年，我转岗到机器人团队，开始更多地 hands-on 做机器人研发，也就有了更多机会在一线真正用起 AI Coding 工具：最开始用 Cursor，后来用 Claude Code，再后来用 Codex。这个过程中，我从用中转站，到自己付费，再到推动团队做统一的付费方案，也在公司内外做了不少 AI Coding 相关的分享。\n\n所以也很幸运，收到了深蓝学院赵松老师的邀请，来准备这门课程。我也邀请了李阳，和我一起来讲。下面请李阳介绍一下他在 AI Coding 上的经历。",
        "【操作提示｜李阳｜仍停 p02，自我介绍；只讲本人提供的履历，不指认合照中人物的左右位置】\n\n大家好，我叫李阳，现在在阿里斑马智行团队，主要做异构计算和模型部署。\n\n我最早接触大模型，是在 2022 年底到 2023 年初 ChatGPT 刚出来的时候。那时我开始用开源工具在本地部署模型，最早用的是 Ollama，相信大家也有所耳闻，在一台 3090 服务器上跑一些比较小的 Llama 2 模型。\n\n到了 2024 年，AI 应用逐渐成熟，我和旭哥合作，在我们自己的 GitLab 服务器上部署了代码审查机器人，也在集团内部的服务器上部署了对话机器人。\n\n2025 年初 Claude Code 出来的时候，说实话，是我第一次被 Vibe Coding 这个概念冲击到。那时铺天盖地都是 Claude Code 的使用演示，我看完是真的被震惊到了。从那以后，我就开始把它接入自己的实际工作，也用过 Cursor 和 Codex。一直到现在，我都在尝试用 agentic coding 的方式提高我们团队的效率。",
        "【操作提示｜缪东旭｜仍停 p02，可指向合照，不指认人物左右】\n\n页面上这张合照，是我们找了很久才找到的，当时是公司教师节的一个小活动。也希望这门课能帮大家在 AI 的各种热闹里，找到一条真正把 AI Coding 用到工作和生活里的路。",
        "【操作提示｜李阳｜仍停 p02，说明访谈方式；说完推进到 p03（访谈 01）】\n\n好，我们正式开始访谈。九个问题，我们轮流提问：一个人先回答，另一个人补充。第一个问题我来问，旭哥先答。"
      ],
      "teaching": [
        {
          "title": "履历与合照",
          "text": "姓名、方向、时间与场景依据讲师提供的信息填写。合照使用 assets/instructors.jpg 裁剪版，保留两位主体；不标注未经确认的人物左右对应关系。"
        }
      ],
      "notes": "",
      "seconds": 150,
      "segment": "认识讲师",
      "steps": [
        "认识两位讲师"
      ],
      "layout": "profile-scene"
    },
    {
      "id": "p03",
      "label": "01 · 值得认真用的时刻",
      "title": "哪一次经历，让你觉得<br>Vibe Coding 值得认真用起来？",
      "lead": "聊一次让两位讲师决定认真用起 Vibe Coding 的真实任务",
      "html": "<div class=\"p-flow is-big\" style=\"--n:3\"><div class=\"p-node\" data-role=\"ctx\"><span class=\"p-num\">当时</span><h3>想解决什么问题</h3></div><div class=\"p-node\" data-role=\"agent\"><span class=\"p-num\">过程</span><h3>怎样与 AI 协作</h3></div><div class=\"p-node\" data-role=\"ok\"><span class=\"p-num\">结果</span><h3>实际做到了什么</h3></div></div><div class=\"p-bar is-light\" style=\"margin-top:28px\">那个让你改变看法的<b>具体瞬间</b></div>",
      "script": [
        "【操作提示｜李阳提问｜课件 p03（访谈 01，奇数题缪东旭先答），整页一次显示，不切窗口】\n\n哪一次经历，让你觉得 Vibe Coding 真的值得认真用起来？",
        "【操作提示｜缪东旭先答｜仍停 p03，可依次指向“当时—过程—结果”三格；没有可公开截图就不放图】\n\n我觉得，人在手上有真实任务的时候，最容易真正用起来。单纯从学习的角度看，要学的东西太多；但等到真的要用，反而学得很快。\n\n让我印象最深的，是去年的一个项目。目标说起来很简单，大家在网上也看过很多类似的演示：控制机器人去抓一个杯子。但实现起来是一套挺复杂的方案。我们当时用的是传统的分阶段做法：先检测杯子在哪里，再把它的位置转换到机器人的坐标系下，最后控制机器人执行动作，把杯子抓起来。\n\n按传统方式做这个开发，需要不少经验。可我那时刚从智驾转到机器人，并没有多少机器人研发经验。如果没有 AI 协作，我需要补大量前置知识，再经过很多试错。有了 AI Coding，事情就不一样了：这个任务对 AI 来说是比较明确的，我们可以把它拆成几个阶段，检测、坐标系转换、控制，一段一段来做。\n\n最后，我和 AI 一起协作了一周多，做完这个项目，代码量将近上万行。这对我冲击很大，因为让一个人在一两周之内手写上万行代码，几乎做不到。而且当时我并没有用什么最佳实践，更多是和 AI 一来一回地讨论、修改、试错。但它对研发效率的提升，确实让我很震惊。李阳，你呢？",
        "【操作提示｜李阳补充｜仍停 p03；〔〕内为待填，录前可换成本人的一个具体任务，括号内容不念】\n\n看来我们都一样，一开始接触 Vibe Coding，最急迫、最想解决的都是效率问题，因为想做的事情实在太多了。对我来说，转折点就是刚才说的 2025 年初：看完 Claude Code 的演示，我把它接进了自己手上的真实工作。〔录前可补一个具体任务：原本卡在哪里，AI 帮到了哪一步，自己又做了哪些检查〕\n\n好，我们看下一个问题。"
      ],
      "teaching": [
        {
          "title": "回答顺序",
          "text": "A 先答，B 补充自己的案例。"
        },
        {
          "title": "案例与画面",
          "text": "待两位讲师提供可公开截图或结果记录。没有素材时保留当前任务线索，不用生成画面冒充真实项目。"
        }
      ],
      "notes": "",
      "seconds": 160,
      "segment": "真实经历",
      "steps": [
        "访谈要点"
      ]
    },
    {
      "id": "p04",
      "label": "02 · 工作发生的变化",
      "title": "用了一段时间后，它给你的<br>工作带来最大的变化是什么？",
      "lead": "聊一聊长期和 AI 协作之后，工作方式、效率边界和投入时间发生了哪些变化",
      "html": "<div class=\"p-pair\"><div class=\"p-box\" data-role=\"ink\"><span class=\"p-tag\" data-role=\"ctx\">以前如何完成任务</span><h3>以前怎样完成</h3><p class=\"p-big\" style=\"font-weight:500\">哪些步骤需要自己从头推进？</p></div><div class=\"p-join\"><span>用了一段时间后</span><i class=\"p-arrow\"></i></div><div class=\"p-box\" data-role=\"agent\"><span class=\"p-tag\" data-role=\"agent\">现在如何完成任务</span><h3>现在怎样协作</h3><p class=\"p-big\" style=\"font-weight:500\">哪些步骤交给 AI，自己的精力移到了哪里？</p></div></div><div class=\"p-bar\" style=\"margin-top:22px\">基于具体工作过程，有哪些<b>收益与代价</b></div>",
      "script": [
        "【操作提示｜缪东旭提问｜课件 p04（访谈 02，偶数题李阳先答），整页一次显示，不切窗口】\n\n用了一段时间之后，AI Coding 给你的工作带来的最大变化是什么？李阳，你先跟大家分享一下。",
        "【操作提示｜李阳先答｜仍停 p04，可对照左右“以前 / 现在”两栏；“按周到按小时”是个人感受，不说成实测倍数】\n\n第一点最直观，就是工作效率的大幅提升。以前解一个 bug、处理一个 issue，或者做一块开发，我的感受是按周来算；现在很多时候是按小时来算。\n\n第二点，很多人都感受到了，但可能不知道怎么表述，我试着总结一下：每个开发者的能力边界变大了。就像刚才旭哥讲的，以前想做一个开源项目，或者进入一个自己感兴趣的领域，需要花大量时间积累技术知识，熟读文档、论文，甚至背 API。Vibe Coding 铺开之后，这些事我基本不再这样做了。\n\n调研也一样。比如我对开源游戏引擎感兴趣，以前要去 Stack Overflow、Quora、知乎这些地方找公开信息，再去 GitHub 上找 star 最多的引擎，一点一点自己翻。现在把需求描述清楚，让 AI 帮我找有价值、可读的开源资料就可以了。\n\n页面上也写了收益与代价。刚才说的是收益，代价也很明显：我们的工作不再被上下班时间限制了。旭哥，你怎么看？",
        "【操作提示｜缪东旭补充｜仍停 p04】\n\n大家第一反应可能是：效率提升了，工作应该变轻松了。但实际上，让 AI 去实现一个想法变得非常便宜，而我们又有很多想法想做。以前朝一个方向把任务做完就结束了；现在会想，有没有更好的方式？能不能同时试几个方向，甚至同时做几个任务？\n\n从我自己的感受，以及我看到的周围同事的状态来说，效率提升之后，大家的工作时长和工作内容反而变得更多了。这也许是我们接下来要持续面对的一点。",
        "【操作提示｜李阳收束｜仍停 p04 说转场；说完推进到 p05】\n\n是的，这也许就像一个潘多拉魔盒：我们的能力变大了，挑战也变多了，工作时间还可能更长。好，我们看下一个问题。"
      ],
      "teaching": [
        {
          "title": "回答顺序",
          "text": "B 先答，A 补充。"
        },
        {
          "title": "事实边界",
          "text": "区分个人感受与实测效率。没有 baseline 和记录，不说“效率提升数倍”。"
        }
      ],
      "notes": "",
      "seconds": 160,
      "segment": "真实经历",
      "steps": [
        "访谈要点"
      ]
    },
    {
      "id": "p05",
      "label": "03 · 踩坑与调整",
      "title": "你踩过什么坑，<br>后来是怎么调整做法的？",
      "lead": "各举一次踩坑和返工经历，说说当时怎么发现不对、后来多加了哪一步检查",
      "html": "<div class=\"p-flow is-big\" style=\"--n:3\"><div class=\"p-node\" data-role=\"gate\"><span class=\"p-num\">起点</span><h3>当时相信了什么</h3></div><div class=\"p-node\" data-role=\"ctx\"><span class=\"p-num\">证据</span><h3>怎样发现不对</h3></div><div class=\"p-node\" data-role=\"ok\"><span class=\"p-num\">调整</span><h3>现在多做哪步检查</h3></div></div><div class=\"p-bar is-light\" style=\"margin-top:28px\">从一次具体失误，找到一条<b>可复用的做法</b></div>",
      "script": [
        "【操作提示｜李阳提问｜课件 p05（访谈 03，奇数题缪东旭先答），整页一次显示，不切窗口】\n\n你踩过什么坑，后来又是怎么调整做法的？",
        "【操作提示｜缪东旭先答｜仍停 p05，可依次指向“起点—证据—调整”；都是个人回忆，不现场制造故障】\n\n这个过程中，坑真的踩了不少。大概从去年年中开始，大家逐渐认为 AI Coding 是一个值得投入的方向，我也开始把自己的工作和它结合起来。\n\n第一类坑，是经验过时。模型不够好的时候，我们要想很精巧的 Prompt，还要手动把任务切得很细，才能让模型表现得不错。但过去一年多，模型持续变强，很多之前积累的经验会发现不再有用，有时甚至起反作用。\n\n第二类坑，跟模型选择有关。我最早用的是 Cursor，它可以选很多模型，同一个任务换不同模型，效果差距很大。所以有很长一段时间，我会挑一个最好的模型，像买定离手一样一直用下去。但这一年多，模型一直在变。有一段时间 Claude Code 明显更好用，后来 Codex 又后来居上。我们为某个模型做的工程优化，比如为了用好它写的一些 skills，换了模型以后，不一定还是最优的。\n\n还有一个很真实的坑：和 AI 一直聊，它一直改，突然到了吃饭时间，一下午过去了，我们离真正想达到的目标并没有更近，甚至更远了。尤其是自己也不太确定的事情，AI 给了建议，我们没法判断对错，觉得听起来合理，就让它照着做，结果越走越偏。\n\n后来我的调整是：定期看一下当前能用到的模型，哪些更适合自己的工作；模型有比较大的更新之后，回头 review 一下自己的工作流，看看哪些提示和工程调整已经不必要了。李阳，你呢？",
        "【操作提示｜李阳补充｜仍停 p05；三段里第三段（XY problem）超时可剪】\n\n我踩过的第一个坑，是给了 AI 一个没有约束、完全开放的任务。结果它给我做出了一大堆没法用的修改。模型在那边埋头干了一两个小时，我却花了整整四五个小时来清理：先 revert，再从一大堆提交里一个个找，哪些还能留下。从这次教训以后，我和模型协作时，会尽量把任务的约束条件讲清楚；自己也不清楚约束的时候，就先让它给我推荐一些约束，或者先和它聊一聊，把自己的思路理清。就像旭哥以前写过的一个意思：垃圾进，垃圾出。\n\n第二个坑跟权限有关。刚开始大家都想追求 7×24 小时不停跑的自动循环，这时权限就是个大问题。我就被一个模型删掉过一个很重要的库，后面花了很长时间 debug，最后才发现是那个库被它删了。还好我都是放在 Docker 容器里跑的，没有直接在系统上跑。所以给 agent 权限，一定要谨慎。\n\n第三个坑是 XY problem。为了解决问题 X，模型引入了一个方案 Y，但 Y 根本解决不了 X。为了把 Y 做出来，它又去处理一连串新问题，最后浪费了大量时间和 token，做出一套和原问题无关的东西。这种情况到现在也偶尔会出现。应对办法是，自己要清楚正在做什么，一发现这个苗头，就及时打断它。",
        "【操作提示｜李阳转场｜仍停 p05 说转场；说完推进到 p05a，四份动画在课件内并排播放，不切工具窗口】\n\n好，我们看下一个问题。"
      ],
      "teaching": [
        {
          "title": "回答顺序",
          "text": "A 先答，B 补充。"
        },
        {
          "title": "案例来源",
          "text": "两人的案例来自讲师本人回忆，没有现场复现，不伪装成现场故障。"
        }
      ],
      "notes": "",
      "seconds": 160,
      "segment": "真实经历",
      "steps": [
        "访谈要点"
      ]
    },
    {
      "id": "p05a",
      "label": "04 · 模型随机性",
      "title": "怎样利用模型随机性，<br>又怎样克制它？",
      "lead": "同一段 Prompt 生成四份不同动画，直观看看模型随机性怎么用、怎么控",
      "html": "<div class=\"pelican-prompt\"><span>四份结果，同一段 Prompt</span><blockquote>创建一个HTML，内容是SVG绘制一个鹈鹕骑自行车的2D动画</blockquote></div><div class=\"pelican-gallery\"><figure class=\"pelican-example\"><div class=\"pelican-preview\"><iframe src=\"assets/pelican/minimaxm3_0.html\" title=\"版本 A：鹈鹕骑自行车动画，山景公路\" sandbox=\"\"></iframe></div><figcaption><a href=\"assets/pelican/minimaxm3_0.html\" target=\"_blank\" rel=\"noopener\">A · 山景公路 ↗</a></figcaption></figure><figure class=\"pelican-example\"><div class=\"pelican-preview\"><iframe src=\"assets/pelican/minimaxm3_1.html\" title=\"版本 B：鹈鹕骑自行车动画，蓝天草地\" sandbox=\"\"></iframe></div><figcaption><a href=\"assets/pelican/minimaxm3_1.html\" target=\"_blank\" rel=\"noopener\">B · 蓝天草地 ↗</a></figcaption></figure><figure class=\"pelican-example\"><div class=\"pelican-preview\"><iframe src=\"assets/pelican/minimaxm3_2.html\" title=\"版本 C：鹈鹕骑自行车动画，长颈造型\" sandbox=\"\"></iframe></div><figcaption><a href=\"assets/pelican/minimaxm3_2.html\" target=\"_blank\" rel=\"noopener\">C · 长颈造型 ↗</a></figcaption></figure><figure class=\"pelican-example\"><div class=\"pelican-preview\"><iframe src=\"assets/pelican/minimaxm3_3.html\" title=\"版本 D：鹈鹕骑自行车动画，黄昏归途\" sandbox=\"\"></iframe></div><figcaption><a href=\"assets/pelican/minimaxm3_3.html\" target=\"_blank\" rel=\"noopener\">D · 黄昏归途 ↗</a></figcaption></figure></div><p class=\"pelican-source\">测试来源：<a href=\"https://codexradar.com/cup/\" target=\"_blank\" rel=\"noopener\">鹈鹕杯 · codexradar.com/cup/</a><span>点击版本名可单独观看</span></p>",
      "teaching": [
        {
          "title": "案例依据",
          "text": "四份 HTML、相同 Prompt 与鹈鹕杯来源由讲师提供，原样保存。文件名保留 minimaxm3，不根据文件名补充模型版本或参数。"
        },
        {
          "title": "证据范围",
          "text": "本页展示产物差异。完整会话、系统提示与采样参数未提供，不把全部差异归因于某个参数，也不据此比较模型能力。"
        },
        {
          "title": "回答顺序",
          "text": "第 04 问由 B（李阳）先答如何利用，A（缪东旭）接答如何克制。讲稿依据两位讲师 2026-10-21 的讨论整理，录前由本人确认措辞。"
        },
        {
          "title": "范围",
          "text": "继续围绕四份鹈鹕动画回答，不展开 temperature、seed 或工具参数；不承诺相同 Prompt 能完全复现相同结果。"
        }
      ],
      "notes": "",
      "seconds": 240,
      "segment": "真实经历",
      "steps": [
        "模型随机性访谈"
      ],
      "layout": "pelican-case",
      "script": [
        "【操作提示｜缪东旭提问｜课件 p05a（访谈 04，偶数题李阳先答），等四份内嵌 HTML 加载后保持整页，让动画播放；不重新调用模型，回答期间不翻页】\n\n大家如果和 Chatbot 聊过，大概率会发现：同一个问题，它每次给的回答很可能不一样。先看页面上的四份 HTML。它们来自鹈鹕杯测试，用的都是同一段 Prompt：“创建一个HTML，内容是SVG绘制一个鹈鹕骑自行车的2D动画”。原始结果都保留了下来，现在看到的就是它们在浏览器里的表现。",
        "【操作提示｜缪东旭提问｜仍停 p05a，依次指向 A、B、C、D；四份动画只作随机性案例展示】\n\nA 是山景公路，B 是蓝天草地，C 的鹈鹕脖子很长，朝向也变了，D 则成了黄昏归途。连身体、车架和踩踏动作都不一样。同一个 Prompt，可能得到差别很大的结果。随机性是模型本身的特性，那我们该怎样利用它，又怎样克制它？李阳，你先说。",
        "【操作提示｜李阳先答如何利用｜仍停 p05a；画面只保留问题和四份案例，不显示回答卡片】\n\n对我来说，随机性最大的好处，是在审美上帮我一把。做前端相关的工作时，我会把同一段要求分给四个不同的 session，让它们分别生成不同的界面。然后我在这些界面里挑出自己喜欢的元素，整理出来，再让 AI 做一个融合版本。这样能弥补我审美上的不足。\n\n第二种用法是在开发过程中。如果它给出的方案让我感觉不对，比如测试流程设计得不好、代码组织不合理，或者生成的设计文档不符合预期，我会让它再来一遍。旭哥，你怎么看？",
        "【操作提示｜缪东旭补充如何克制｜仍停 p05a，可指向黄昏版举例，不现场修改或重新生成文件】\n\n李阳讲的，更多是怎样用随机性做组合，甚至像抽卡一样多试几次。反过来，课程里也会花不少篇幅讲怎样让 AI 稳定发挥：怎样写 Prompt，怎样用 SDD 的方式开发。做到这些，很多研发需求，同一个模型跑多次，或者不同模型做同一个任务，都能得到还不错的结果。\n\n落到眼前这个例子：选定方向以后，就要减少不希望出现的变化。比如选中黄昏版，下一步只想把车架改成蓝色，就把这份文件交给 AI，明确保留背景、鹈鹕造型和动作，只改车架颜色。改完打开动画检查，确认车架变蓝、背景保留、车轮和踏板正常运动，再看 diff 有没有多改。\n\n我和李阳设计这门课时，在这一点上讨论了很久：怎样把模型随机性展示给大家，甚至把它当成一个可以利用的特性。后面的课程里会有对应的实验。",
        "【操作提示｜缪东旭转场｜仍停 p05a；说完推进到 p06（访谈 05）】\n\n好，我们看下一个问题。"
      ]
    },
    {
      "id": "p06",
      "label": "05 · 人与 AI 的分工",
      "title": "人与 AI 如何合作？",
      "lead": "拆开需求、计划、执行、检查、评审五个环节，看清哪些交给 AI、哪些由人拍板",
      "html": "<div class=\"p-flow\" style=\"--n:5;column-gap:34px\"><div class=\"p-node\" data-role=\"us\"><span class=\"p-num\">01</span><h3>澄清需求</h3><p>确认未知项</p></div><div class=\"p-node\" data-role=\"agent\"><span class=\"p-num\">02</span><h3>讨论计划</h3><p>拆成小任务</p></div><div class=\"p-node\" data-role=\"tool\"><span class=\"p-num\">03</span><h3>执行修改</h3><p>核对范围与权限</p></div><div class=\"p-node\" data-role=\"ok\"><span class=\"p-num\">04</span><h3>检查结果</h3><p>运行、测试、看改动</p></div><div class=\"p-node\" data-role=\"us\"><span class=\"p-num\">05</span><h3>评审与修正</h3><p>接受、继续或回退</p></div><div class=\"p-back\" data-role=\"agent\" style=\"grid-column:3/6;--span:3;--gap:34px\"><span class=\"p-back-label\">继续或回退</span></div></div><div class=\"p-bar\" style=\"margin-top:40px\">目标、关键取舍和发布决定，<b>由人负责</b></div>",
      "script": [
        "【操作提示｜李阳提问｜课件 p06（访谈 05，奇数题缪东旭先答），整页显示五个环节与“继续或回退”回路，不切窗口、不现场执行命令】\n\n人和 AI 是怎样合作的？旭哥，你怎么看？",
        "【操作提示｜缪东旭先答｜仍停 p06，沿 01–05 五个环节讲】\n\n页面上给了一个参考答案。不过这个流程并不只属于人和 AI 的合作，我们可以先退一步：没有 AI 的时候，我们是怎么做研发的？大致也是这个流程。先有一个需求，和相关方讨论清楚到底要做什么；然后定一个执行计划，去执行；再检查有没有问题，做评审和修正。\n\n有了 AI 之后，它是一步步接管这个流程里的环节的。最初，我们只把写代码这一步交给它，也就是执行这一环。后来随着能力增强，它参与得越来越多。比如在需求阶段，让它帮我们做更多调研，更深入地讨论需求；需求讨论清楚后形成计划，这个计划需要人认真 review。\n\n执行之后，检查结果、评价好坏，在很长一段时间里都是人来做的。这样一来，整个流程还是没法自动转起来。所以现在有很多实践在尝试：能不能让 AI 有能力评价自己的产出？如果它能判断自己做得对不对、好不好，就能自己修改，流程就能更自动地运转。这就是课程最后会讲的 Harness。李阳，你觉得呢？",
        "【操作提示｜李阳补充｜仍停 p06，可指向“澄清需求”“检查结果”两个环节；不展开权限、Prompt 写法等第 1 章内容】\n\n我非常赞同。我再从人的角度补充一下。澄清需求时，人要通过和 AI 的对话，搞清楚自己想要什么、不想要什么，这一步需要大量一来一回的交流；讨论计划也一样，最后融合出一份符合项目需求的计划。执行修改可以交给 AI，但检查结果一定要人介入。\n\n打个很简单的比方：判断某个指标是否符合预期，AI 往往做不了，因为它不了解你的业务。AI 的能力很强，但它不知道约束条件是什么。人写代码也许没那么快，但人生活在现实世界里，会和同事、上级、产品经理沟通，很清楚这个任务的约束。所以说，人是用来约束 AI，让它去做人真正想做的事情的。",
        "【操作提示｜李阳｜仍停 p06，指向底部“由人负责”和回退回路】\n\n这张图也可以这样读：五个环节不是走一遍就结束。检查结果不对，就回到前面重新讨论，或者回退改动。不管走到哪一步，目标、关键取舍和发布决定，都由人来做。好，我们看下一个问题。"
      ],
      "teaching": [
        {
          "title": "回答顺序",
          "text": "A 先答，B 补充。"
        },
        {
          "title": "范围",
          "text": "只建立协作框架。术语机制、权限与 Prompt 写法留到第 1 章；不现场执行命令。"
        }
      ],
      "notes": "",
      "seconds": 180,
      "segment": "协作分工",
      "steps": [
        "访谈要点"
      ]
    },
    {
      "id": "p07",
      "label": "06 · 三个项目与路线",
      "title": "这门课会带大家做哪些项目，<br>为什么这样安排？",
      "lead": "用三个相互独立的真实项目，把协作能力从 Prompt 一层层递进到 Harness",
      "html": "<div class=\"p-grid project-cards\" style=\"--n:3\"><figure class=\"p-box project-card\" data-role=\"us\"><span class=\"p-here\">第一个项目</span><img src=\"assets/project-homepage.jpg\" width=\"640\" height=\"400\" alt=\"课程实测做出的示例个人主页，右下角是躲避小游戏\"><h3>个人主页与小游戏</h3><p class=\"project-meta\">第 1–3 章 · <b>Prompt · Vibe Coding</b></p><figcaption>课程实测成品：个人主页 + 小游戏</figcaption></figure><figure class=\"p-box project-card\" data-role=\"agent\"><span class=\"p-here\">第二个项目</span><img src=\"assets/project-jsoncrack.jpg\" width=\"640\" height=\"400\" alt=\"JSON Crack 编辑器的现有界面：左边是 JSON，右边是对应的节点图\"><h3>JSON Crack · JSON Diff</h3><p class=\"project-meta\">第 4–6 章 · <b>SDD</b></p><figcaption>JSON Crack 现在的样子；本课为它加上 JSON 对比功能</figcaption></figure><figure class=\"p-box project-card\" data-role=\"agent\"><span class=\"p-here\">第三个项目</span><img src=\"assets/project-dependency-cruiser.jpg\" width=\"640\" height=\"400\" alt=\"dependency-cruiser 生成的模块依赖图\"><h3>dependency-cruiser</h3><p class=\"project-meta\">第 7–9 章 · <b>Harness</b></p><figcaption>它生成的依赖图；本课判断这张图的快照是否过期</figcaption></figure></div>",
      "script": [
        "【操作提示｜缪东旭提问｜课件 p07（访谈 06，偶数题李阳先答），整页显示三个项目阶梯，不切窗口】\n\n接下来讲讲这门课的设计逻辑：这门课会带大家做哪些项目，为什么这样安排？",
        "【操作提示｜李阳先答｜仍停 p07，依次指向三个项目；不打开项目网站或仓库】\n\n先带大家看一下三个项目。第一个项目，是做一个个人主页，并在主页里嵌入小游戏。第 1 到 3 章从个人主页起步，发布到 GitHub Pages，再做记忆翻牌和“60 秒躲避与收集”两个小游戏。\n\n第二个项目，我们会进入一个开源项目 JSON Crack，在里面做一个 JSON Diff 功能，比较两份 JSON 并显示差异。这是在模拟真实的工作环境：工作中我们很少从零开始一个项目，大部分时候是接手一个正在开发、或者已经在维护的项目，在它的基础上加新功能。这个项目里，我们会引入 Vibe Coding 里一个很重要的概念：SDD，spec-driven development，也就是规格驱动开发。\n\n第三个项目，同样是一个开源项目：dependency-cruiser。它可以生成一个项目的依赖图，本身就是帮我们理解新接手项目的工具。在这个项目里，我们要做一个核心功能：判断之前生成的依赖图快照，和现在的代码还对不对得上、能不能继续用。同时，我们会借它搭建自己的 Harness，这也是现在大家听得很多的一个概念。把这个工具熟悉了，以后去到新的工作环境，也可以用它来梳理工程的依赖。旭哥，你怎么看？",
        "【操作提示｜缪东旭补充｜仍停 p07，可指向各项目下方的 Prompt · Vibe Coding / SDD / Harness 标签】\n\n我补充一下设计思路。做这门课时，我们参考了社区里的很多课程，最后形成的思路是：一方面讲 AI Coding 里的知识，比如 Prompt、SDD、Harness；另一方面带大家做项目，项目从简单到复杂，难度不同，应用场景也不同。对应四层能力：Prompt 是把任务写清楚；Vibe Coding 是看着实际结果一轮轮改；SDD 是先把规格和验收标准写进仓库，再按它开发；Harness 是把上下文、工具、检查和需要人做的决定组织起来。\n\n我们也尽量让这三个项目解耦，是三个独立的仓库，后一个项目不接着用前一个的代码或会话。这样就不会出现一个超大的项目，中间某几章没跟上，后面就没法继续的情况。另外，每一章最后一节，我们会分享一些经验，比如实用的 skill，以及工具的使用小技巧。",
        "【操作提示｜缪东旭转场｜仍停 p07；说完推进到 p08】\n\n好，我们看下一个问题。"
      ],
      "teaching": [
        {
          "title": "回答顺序",
          "text": "B 讲三个项目，A 讲递进与范围。两人可补充各自最看重的一个阶段。"
        },
        {
          "title": "课程依据",
          "text": "深蓝平台交付版与共同内部大纲的三个项目、四层能力与最低门禁；本页不展示尚未完成的项目截图。"
        }
      ],
      "notes": "",
      "seconds": 240,
      "segment": "项目与成果",
      "steps": [
        "访谈要点"
      ]
    },
    {
      "id": "p08",
      "label": "07 · 成果与独立能力",
      "title": "学完以后，大家能带走什么，<br>又能独立完成什么？",
      "lead": "带走三份可运行的作品成果，也带走一套拿到新项目就能直接用的协作方法",
      "html": "<div class=\"p-grid\" style=\"--n:3\"><div class=\"p-box\" data-role=\"us\" style=\"padding:14px 18px\"><h3 style=\"font-size:25px\">个人主页成果包</h3><p style=\"font-size:21px\">写清任务 · 依据反馈修正 · 发布</p></div><div class=\"p-box\" data-role=\"agent\" style=\"padding:14px 18px\"><h3 style=\"font-size:25px\">JSON Diff 成果包</h3><p style=\"font-size:21px\">澄清规则 · 拆分任务 · 测试与 Review</p></div><div class=\"p-box\" data-role=\"agent\" style=\"padding:14px 18px\"><h3 style=\"font-size:25px\">Harness 评测成果包</h3><p style=\"font-size:21px\">新会话接手 · 可比证据评估</p></div></div><div class=\"p-bar\" style=\"margin-top:22px\">说得清怎么改、怎么确认边界、<b>怎么验证</b></div>",
      "script": [
        "【操作提示｜李阳提问｜课件 p08（访谈 07，奇数题缪东旭先答），整页显示三个成果包，不切窗口】\n\n学完之后，大家能带走什么，又能独立完成什么？旭哥，这个问题你怎么看？",
        "【操作提示｜缪东旭先答｜仍停 p08，依次指向三个成果包；不展示尚未完成的成品截图】\n\n这两个问题可以合在一起说。刚才提到，我们把课程拆成了几组相对独立的章节，每个项目都会留下一份成果。\n\n第一个是个人主页成果包：能访问的个人主页和小游戏，以及交付时的检查记录。我们选这个项目，是因为大家大概率有这个需求。很多同学马上要毕业，有一个个人网站，应聘时能让面试官更了解你；已经工作的同学，也可以在上面持续补充自己的项目，扩大自己的影响力。\n\n第二个是 JSON Diff 成果包：规格、功能实现、测试和变更记录。它对应的是在一个已有仓库里做功能开发，这也是工作中很大一部分场景：接手一个项目，或者和大家一起在一个项目里研发。\n\n第三个是 Harness 评测成果包：快照判断功能、为项目搭的 Harness，以及加 Harness 前后、用同一个任务各做一次的对比记录。这一部分，是希望大家能更充分地利用 AI。三份成果分别验收。",
        "【操作提示｜李阳补充｜仍停 p08，可指向底部一句“说得清改了什么、怎么验证、哪里还没确认”；不作就业或效率承诺】\n\n我从能力的角度总结一下。这门课一方面带大家跨过 Vibe Coding 的门槛：收到模糊需求时，能指出需要人决定的问题；能把目标拆成可验证的小任务；能读懂关键修改、运行相关检查，再判断是接受、修正还是回退。另一方面，课程里用到的工具和方法，之后可以直接拿到自己的项目里用。\n\n课程结束后还有一次迁移挑战：从课程固定的项目版本开一个新会话，接一个正课里没做过的小需求，自己完成澄清、拆分，再实现并验证其中一个任务。评价看做法和检查结果，不要求和讲师的聊天记录一样。好，我们看下一个问题。"
      ],
      "teaching": [
        {
          "title": "回答顺序",
          "text": "A 先答成果，B 补充可独立完成的任务。"
        },
        {
          "title": "承诺边界",
          "text": "作品与能力都是课程目标，需实际完成验收。避免就业保证、效率倍数或看完视频就能独立开发任意项目的承诺。"
        }
      ],
      "notes": "",
      "seconds": 180,
      "segment": "项目与成果",
      "steps": [
        "访谈要点"
      ]
    },
    {
      "id": "p09",
      "label": "08 · 基础与卡点",
      "title": "什么基础、什么电脑适合学？<br>看不懂代码或报错怎么办？",
      "lead": "确认学习门槛和电脑环境，并记住遇到报错或看不懂代码时的三步排查法",
      "html": "<div class=\"p-grid\" style=\"--n:3;gap:20px\"><div class=\"p-set is-solid\" data-role=\"ok\"><h3>开始前 · 已有基础</h3><div class=\"p-items\"><div class=\"p-item\">✓ 能读简单函数、条件和循环</div><div class=\"p-item\">✓ 能使用 Git 的基本操作</div><div class=\"p-item\">不要求 React 与 TypeScript 基础</div></div></div><div class=\"p-set is-solid\" data-role=\"ctx\"><h3>电脑与环境</h3><div class=\"p-items\"><div class=\"p-item\">Windows 10/11、macOS 或 Linux</div><div class=\"p-item\">不需要 GPU：模型在云端运行</div><div class=\"p-item\">GitHub 账号 · 稳定网络</div></div></div><div class=\"p-set is-solid\" data-role=\"tool\"><h3>遇到困难时 · 把问题缩小</h3><div class=\"p-items\"><div class=\"p-item\"><b>1</b>&ensp;保留报错与复现步骤</div><div class=\"p-item\"><b>2</b>&ensp;沿入口读一小段相关代码</div><div class=\"p-item\"><b>3</b>&ensp;修正后，重新运行并检查</div></div></div></div><p class=\"source-note\" style=\"margin-top:14px\">课程以 Codex CLI 为主要实操入口。<a href=\"lessons/02-preparation/index.html\">课前准备参见 0.2 小节</a></p>",
      "script": [
        "【操作提示｜缪东旭提问｜课件 p09（访谈 08，偶数题李阳先答），整页显示三栏，不切窗口】\n\n下面这个问题，是深蓝学院的老师专门提醒我们补充的。我们做前期调研时发现，有不少学员并不是研发人员。那么，这门课适合什么基础的同学？需要什么样的电脑？如果看不懂代码，或者遇到报错，该怎么办？",
        "【操作提示｜李阳先答｜仍停 p09，指向左栏“开始前 · 已有基础”，再指向中栏“电脑与环境”。不点开页底“0.2 小节”链接，不现场演示安装；不把本课说成零基础课】\n\n这门课需要的基础不多。会用 Git 的基本操作就可以，课程里也会介绍常用的 Git 操作；能看懂什么是函数、什么是条件、什么是循环，能读懂错误信息。不要求大家会“古法 Coding”，也就是传统的纯手写编程能力，也不要求有 React、TypeScript 或前端工程化的经验。\n\n电脑方面，Windows、macOS 和 Linux 这三个主流系统都支持。也不需要 GPU，毕竟现在这个行情，大家都知道 GPU 有多贵。模型都通过 API 在云端调用，大家可以选择自己合适的模型，或者直接跟着课程用 MiniMax M3.1 Flash。本机只需要装 Codex CLI、Git、Node.js 这些工具。另外，要发布自己的个人主页，还需要一个 GitHub 账号和稳定的网络。具体怎么装、怎么接入，看 0.2 课前准备。",
        "【操作提示｜李阳先答｜仍停 p09，沿右栏 1–3 步讲卡点处理】\n\n遇到看不懂的代码或者报错，这很常见。首先，把看不懂的地方记下来，保留完整的报错，以及怎样复现它的步骤。然后沿着报错的入口，看一小段相关的代码。你也可以直接让 AI 帮你读代码、评估怎么修，但修完要回到运行结果和测试上核对。解释不清、也验证不了的改动，先暂停、拆小，或者回退。旭哥，你怎么看？",
        "【操作提示｜缪东旭补充｜仍停 p09】\n\n这也是我们和深蓝学院的老师讨论了多次之后定下来的思路：设计课程时，尽量做到不需要太多前期经验。在当前这个时间点，这也是可行的。我们备课时尝试了不少目前大家能用到的国内模型，基本上就能做完整个课程的实验和项目。",
        "【操作提示｜缪东旭转场｜仍停 p09；说完推进到 p10】\n\n好，我们看最后一个问题。"
      ],
      "teaching": [
        {
          "title": "回答顺序",
          "text": "B 先答基础、电脑环境与卡点处理，A 补充课程设计的考虑。"
        },
        {
          "title": "范围",
          "text": "不把本课介绍为零编程基础课，也不现场展开安装排障。系统要求与基础要求以平台交付版大纲为准；产品版本和账号差异遵循 0.2 课前准备。"
        }
      ],
      "notes": "",
      "seconds": 150,
      "segment": "怎样学习",
      "steps": [
        "访谈要点"
      ]
    },
    {
      "id": "p10",
      "label": "09 · 怎样真正学会",
      "title": "如果想真正学会，而不只是看完，<br>你最建议怎样跟这门课？",
      "lead": "两位讲师各给一条立刻能用上的跟课建议，帮你把看课变成真正学会",
      "html": "<div class=\"p-grid\" style=\"--n:2\"><div class=\"p-box\" data-role=\"us\" style=\"display:grid;grid-template-columns:70px 1fr;column-gap:14px;align-items:center\"><span style=\"font:400 64px/1 var(--p-title);color:#243042;grid-row:span 2\">1</span><h3 style=\"margin:0\">暂停后，自己做一次</h3><p style=\"font-size:21px\">先独立完成一个小任务，再对照课程检查</p></div><div class=\"p-box\" data-role=\"ok\" style=\"display:grid;grid-template-columns:70px 1fr;column-gap:14px;align-items:center\"><span style=\"font:400 64px/1 var(--p-title);color:#11652F;grid-row:span 2\">2</span><h3 style=\"margin:0\">留下判断和验证记录</h3><p style=\"font-size:21px\">写明问题、修改、结果，以及仍未确认的地方</p></div></div><div class=\"p-q\" style=\"margin-top:22px\"><p class=\"p-say\" style=\"padding-right:0;font-size:24px\">换一个小需求，我还能独立完成，并说明验证结果吗？</p></div>",
      "script": [
        "【操作提示｜李阳提问｜课件 p10（访谈 09，奇数题缪东旭先答），整页显示两条建议，不切窗口】\n\n这也是大家比较关心的一个问题：如果真的想学会 Vibe Coding，而不只是看完这门课，旭哥，你会建议大家怎样跟这门课？",
        "【操作提示｜缪东旭先答｜仍停 p10，指向建议 1“暂停后，自己做一次”，再指向建议 2】\n\n这门课的主要形式是录播课：第 0 章之后有九章，每一章都有关注的 AI Coding 知识点和对应的项目。录播的好处是很容易暂停，所以遇到操作的时候，可以暂停下来，在自己电脑上跟着做一次对应的实验，再对照课程检查。这就是页面上的第一条建议。\n\n我们也尽量让课程内容分布均匀，不会某一节特别难、特别难操作；我们也找人试着跟做过，基本上自己跟着做，是可以跟上的。\n\n第二条建议，是留下判断和验证记录：遇到的问题、做了什么修改、结果怎么样，以及还有哪些没确认，比如保存报错、diff、截图或测试结果。\n\n另外，我们会有对应的社区，以及专门的答疑直播。大家有问题，可以在社区里和其他学员一起讨论；也会有助教，我们两位也会在群里。",
        "【操作提示｜李阳｜仍停 p10，指向底部问题句；念完邀请后留约 30 秒静默给学员写目标（剪辑可保留或加暂停提示）】\n\n在进入下一节之前，请大家写一句话：我希望用 AI 独立完成什么，我会用什么结果证明完成。这句话留给自己，不需要提交。",
        "【操作提示｜李阳｜仍停 p10 说收束；说完推进到 p11】\n\n写好了，我们看接下来的第一个任务。"
      ],
      "teaching": [
        {
          "title": "回答顺序",
          "text": "A 讲两条建议与课程形式，B 邀请学员写目标；留 30 秒给学员写。"
        },
        {
          "title": "轻量自检",
          "text": "学员能说出三个项目、一个个人目标和下一页的首次任务即可。本章不新增代码交付、名词考试或计分作业。"
        }
      ],
      "notes": "",
      "seconds": 150,
      "segment": "怎样学习",
      "steps": [
        "访谈要点"
      ]
    },
    {
      "id": "p11",
      "label": "进入课前准备",
      "title": "先准备，再开始第一次协作",
      "lead": "先完成 0.2 的环境与项目准备，再进入第 1 章完成第一次 AI 改代码",
      "html": "<div class=\"p-flow is-big\" style=\"--n:3;margin-top:24px;--node-h:118px\"><div class=\"p-node\" data-role=\"ctx\"><span class=\"p-num\">准备</span><h3>核对环境与目录</h3></div><div class=\"p-node\" data-role=\"tool\"><span class=\"p-num\">执行</span><h3>修改指定欢迎语</h3></div><div class=\"p-node\" data-role=\"ok\"><span class=\"p-num\">验证</span><h3>查看页面与 diff</h3></div></div><p class=\"next-chapter p-links\" style=\"margin-top:22px\"><a href=\"lessons/02-preparation/index.html?mode=slides\">进入 0.2 课前准备 →</a></p>",
      "script": [
        "【操作提示｜李阳｜课件 p11，整页显示“准备—执行—验证”三格，不切窗口、不提前演示安装或修改】\n\n今天我们认识了两位讲师，也看到了三个项目的路线。接下来，先从一个很小的任务开始：核对环境和目录，修改指定的欢迎语，再打开页面看效果，并查看 diff，也就是这次改动前后的差异。这是正式进入课程之前的热身。",
        "【操作提示｜李阳｜仍停 p11，提问后稍作停顿，不揭示答案】\n\n开始前，请在心里确认一下：课程有哪三个项目？你自己希望练成什么能力？接下来要验证什么结果？",
        "【操作提示｜李阳，可与缪东旭一起道别｜仍停 p11，指向页底“进入 0.2 课前准备 →”，但不点开；本节录制到此结束，0.2 单独录制】\n\n下一节是 0.2 课前准备：安装工具、接入模型、取得练习项目。环境已经就绪的同学，可以按清单自检，再进入 1.1 完成第一次修改。谢谢大家，我们下一节见。"
      ],
      "teaching": [
        {
          "title": "节奏",
          "text": "随后切入第一章。不在访谈中提前重复安装演示。"
        }
      ],
      "notes": "",
      "seconds": 60,
      "segment": "怎样学习",
      "steps": [
        "访谈要点"
      ]
    }
  ],
  "navNumbers": false,
  "segments": [
    {
      "label": "认识讲师",
      "seconds": 180
    },
    {
      "label": "真实经历",
      "seconds": 720
    },
    {
      "label": "协作分工",
      "seconds": 180
    },
    {
      "label": "项目与成果",
      "seconds": 420
    },
    {
      "label": "怎样学习",
      "seconds": 360
    }
  ]
};
