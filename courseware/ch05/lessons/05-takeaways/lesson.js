window.lesson = {
  "title": "做着做着卡住了，还有哪些招数可以带走",
  "chapter": "第 5 章 · SDD",
  "section": "05.05",
  "summary": "前四节完成 JSON Diff 并收口后，只看不跟做：带走 4 个高频卡点招数（含另开只读参谋 Agent 理思路起草 Prompt），再做一次大项目中场复盘，看清学到第 5 章能做什么与后续章节补哪两块拼图",
  "prep": [
    "使用独立小练习目录或课前准备的短片段 / 截图演示，严禁改动第 5 章 JSON Diff 教学分支",
    "按录制版本的 Codex CLI 与可选 Codex App 逐项核验 /side（或 /btw）、/fork 与半成品截图贴入对话按画面改界面；缺失项从现场演示拿掉，改用口播加官方说明，不临场换未证实的替代操作",
    "准备演示「另开只读参谋 Agent 理思路起草 Prompt」：新开一条只读 Codex 会话指向已有规格文档目录，严禁写入生产代码，仅用于提炼约束与生成执行指令草稿"
  ],
  "scenes": [
    {
      "id": "p41",
      "segment": "开篇",
      "label": "做着做着卡住了，还有哪些招数可以带走",
      "title": "卡住了，还有哪些招数？",
      "lead": "前四节已完成 JSON Diff 开发与验收；只看不跟做，带走 4 个卡点招数并校准大项目能力坐标",
      "html": "<ol class=\"p-map\"><li class=\"is-done\"><b>5.1</b>差异模型</li><li class=\"is-done\"><b>5.2</b>合并图</li><li class=\"is-done\"><b>5.3</b>双输入</li><li class=\"is-done\"><b>5.4</b>整体验收</li><li class=\"is-now\"><b>5.5</b>可带走的招数</li></ol><div class=\"ch5-cover-grid\"><div class=\"p-box is-soft\" data-role=\"ctx\" data-reveal=\"1\"><span class=\"p-tag\" data-role=\"ctx\">5.1–5.4 已收口</span><h3>JSON Diff 实现、分层 Review 与整章验收</h3><p>已留下通过验收的功能、Review 结论与本地检查点；CR-01 留第 6 章，本节不再写新功能</p></div><div class=\"ch5-cover-arrow\" data-reveal=\"2\" aria-hidden=\"true\">→</div><div class=\"p-box\" data-role=\"us\" data-reveal=\"2\"><span class=\"p-tag\" data-role=\"us\">5.5 只看不跟做（非门禁）</span><ul class=\"ch5-mini-list\"><li>高频卡点招数：侧聊保信噪比、分叉试错、半成品截图改 UI、另开只读参谋理思路写 Prompt</li><li>大项目中场复盘：学完前 5 章在真实项目能做什么，6–9 章还补哪两块拼图</li></ul></div></div>",
      "steps": [
        "本章位置",
        "5.1–5.4 留下的验收起点",
        "高频招数与中场复盘定位"
      ],
      "script": [
        "【操作提示｜停留课件 p41 第 1 步，指向章节地图上的 5.5；不切窗口】\n\n前四节，我们按规格一步步把 JSON Diff 做完，也练完了防抽卡止损和大改动分层 Review。来到第 5 章最后一站 5.5。",
        "【操作提示｜推进第 2 步，指向左侧 5.1–5.4 已收口卡片；不切窗口】\n\n功能开发和验收到 5.4 就已经收口了，交接给第 6 章的成果和本地检查点也已经留好，这一节不再写新功能，也不设门禁。",
        "【操作提示｜推进第 3 步，指向右侧本节定位卡片；讲完进入 p42】\n\n今天我不列冗长的命令说明书，只做两件实在的事：先分享 4 个平时开发卡住时最顺手的救场招数，最后用 1 页纸把学到第 5 章到底能搞定什么水平的项目、后面还差什么拼图一次性对齐。"
      ],
      "teaching": [
        {
          "title": "节奏与定位",
          "text": "本节聚焦高频开发卡点的真实应对与中场能力校准，不做命令说明书，不设练习、自检题或第 6 章门禁。"
        }
      ],
      "source": "index.html#p41",
      "seconds": 90
    },
    {
      "id": "p42",
      "segment": "高频卡点招数",
      "label": "卡在局部报错，怎么不把主会话搞乱",
      "title": "卡在局部报错，怎么不把主会话搞乱？",
      "lead": "主会话正在推进实现时，把临时报错或 API 疑问放到侧聊解决，守住主线上下文的信噪比",
      "html": "<div class=\"ch5-timeline\"><div class=\"ch5-tl-spine\" data-reveal=\"0\"><span class=\"p-tag\" data-role=\"us\" style=\"align-self:flex-start\">主会话记录 · 保持高信噪比</span><div class=\"ch5-tl-step\"><b>1. 正在实现当前切片</b> · 已铺好契约目标与 Non-goals 边界</div><div class=\"ch5-tl-step\"><b>2. 不让琐碎排查污染主线</b> · 避免十轮报错试探稀释约束注意力</div><div class=\"ch5-tl-step\" data-reveal=\"2\"><b>3. 拿到答案回到主线继续写</b> · 主会话脉络始终干净连贯</div></div><div class=\"ch5-tl-bridge\" data-reveal=\"1\" aria-hidden=\"true\">↔</div><div class=\"p-box\" data-role=\"tool\" data-reveal=\"1\" style=\"padding:16px 20px\"><div class=\"p-head\"><h3>侧聊窗口</h3><span class=\"p-tag\" data-role=\"tool\">/side · CLI /btw</span></div><p style=\"font-size:19px\">临时问一句报错含义、API 参数或类型写法，就地拿到局部解答，<b>不写入主会话历史</b></p></div></div><div class=\"p-bar\" data-reveal=\"2\">最值钱的不是命令本身，而是<b>别让十轮旁枝末节把开头写好的边界挤出注意力</b></div>",
      "steps": [
        "主会话正在推进实现",
        "用 /side 或 /btw 旁问不进主史",
        "守住主线上下文信噪比"
      ],
      "script": [
        "【操作提示｜停留课件 p42 第 1 步，指向左侧主会话时间线；不切窗口】\n\n第一招解决「问一个小问题把主线聊乱了」的卡点。写核心功能写到一半时，主会话里铺好了契约目标和 Non-goals 边界，这时候突然冒出一个局部语法错，或者想查某个 API 参数，直接问进主对话，十轮排查下来会把开头写好的约束挤出模型注意力。",
        "【操作提示｜推进第 2 步，指向右侧侧聊窗口 /side 与 /btw；不切窗口】\n\n遇到这种局部问题，用 /side，在 CLI 里也写作 /btw。它相当于在主线旁边拉出一扇轻量侧聊窗口：把报错信息丢进去拿到解答就结束，回答不会写入主会话历史。",
        "【操作提示｜推进第 3 步，指向底部深色结论条；讲完进入 p43】\n\n拿完答案回到主会话接着写。记住，值钱的不是记住多一个斜杠命令，而是保护主会话的信噪比，别让琐碎排查稀释了核心约束。"
      ],
      "refs": [
        {
          "kind": "live",
          "group": "官方说明",
          "text": "Slash commands",
          "url": "https://learn.chatgpt.com/docs/reference/slash-commands"
        },
        {
          "kind": "live",
          "group": "官方说明",
          "text": "Developer commands",
          "url": "https://learn.chatgpt.com/docs/developer-commands"
        }
      ],
      "teaching": [
        {
          "title": "录制核验提示",
          "text": "只看「主会话还在、局部问题问到旁边」这一现象，不展开命令百科；演示短片段在独立小练习目录核验后嵌入。"
        }
      ],
      "source": "index.html#p42",
      "seconds": 90
    },
    {
      "id": "p43",
      "segment": "高频卡点招数",
      "label": "拿不准两种写法，怎么低成本平行试错",
      "title": "拿不准两种写法，怎么低成本平行试错？",
      "lead": "用 /fork 把当前上下文复制到新会话试另一种架构写法，试歪了直接丢弃，原对话分毫不乱",
      "html": "<div class=\"ch5-fork-wrap\"><div class=\"p-box\" data-role=\"us\" data-reveal=\"0\" style=\"padding:16px 20px\"><span class=\"p-tag\" data-role=\"us\">当前对话主干</span><h3 style=\"margin:8px 0 6px\">已有上下文与进展</h3><p style=\"font-size:19px\">做到中途拿不准两种状态写法，又不想在原对话里来回推翻、把上下文搅成一团</p></div><div class=\"ch5-tl-bridge\" data-reveal=\"1\" aria-hidden=\"true\">→</div><div class=\"ch5-fork-branches\"><div class=\"p-box\" data-role=\"agent\" data-reveal=\"1\" style=\"padding:12px 16px\"><div class=\"p-head\"><h3 style=\"font-size:22px\">分出新会话：试替代写法</h3><span class=\"p-tag\" data-role=\"agent\">/fork 复制</span></div><p style=\"font-size:18.5px\">继承当前背景在新会话放手尝试，不理想直接丢弃，绝不在原主线打补丁</p></div><div class=\"p-box is-soft\" data-role=\"ok\" data-reveal=\"2\" style=\"padding:12px 16px\"><div class=\"p-head\"><h3 style=\"font-size:22px\">原对话记录：完好留在原处</h3><span class=\"p-tag\" data-role=\"ok\">零成本退回</span></div><p style=\"font-size:18.5px\">呼应 5.3 的止损原则：把试错成本锁在分支里，主线记录随时可用</p></div></div></div><div class=\"p-bar is-light\" data-reveal=\"2\">桌面版说明：<code>/fork</code> 复制本地对话或 worktree；<code>/worktree</code> 的多工作区隔离实验留到第 7 章展开</div>",
      "steps": [
        "遇到拿不准的架构分叉",
        "用 /fork 复制到新会话平行试错",
        "试歪了直接丢弃并保留原主线"
      ],
      "script": [
        "【操作提示｜停留课件 p43 第 1 步，指向左侧当前对话主干；不切窗口】\n\n第二招解决「拿不准两种写法、怕试错改乱主线」的卡点。做到中途想换另一种状态管理写法试试看，但又不想在当前已经铺了十几轮背景的对话里反复推翻。",
        "【操作提示｜推进第 2 步，指向分叉箭头与右侧 /fork 新会话卡；不切窗口】\n\n这时候用 /fork，把当前上下文直接复制到一条新会话里放手试错。这和 5.3 讲的止损思路一脉相承：哪怕新写法试下来完全不理想，直接把分叉会话关掉丢弃就行，绝不在原主线上强行打补丁。",
        "【操作提示｜推进第 3 步，指向右下原对话保留卡与底部 worktree 说明；讲完进入 p44】\n\n原对话记录分毫未损，随时可以无缝接回来。顺带提一句：桌面版里 /fork 可以复制到本地对话或 worktree，而 /worktree 则是开独立 Git 工作区，多工作区并行隔离实验我们留到第 7 章专门展开。"
      ],
      "refs": [
        {
          "kind": "live",
          "group": "官方说明",
          "text": "Slash commands",
          "url": "https://learn.chatgpt.com/docs/reference/slash-commands"
        }
      ],
      "teaching": [
        {
          "title": "课程边界",
          "text": "不在本节演示 /worktree 或展开多工作区隔离实验，该主题留给第 7 章正课。"
        }
      ],
      "source": "index.html#p43",
      "seconds": 90
    },
    {
      "id": "p44",
      "segment": "高频卡点招数",
      "label": "调界面文字越说越歪，怎么按眼前画面改",
      "title": "调界面文字越说越歪，怎么按眼前画面改？",
      "lead": "用自然语言描述空间布局极易抽卡；功能做到一半时，直接截下眼前的半成品画面贴进原对话校准",
      "html": "<div class=\"ch5-2col\" style=\"display:grid;grid-template-columns:0.84fr 1.16fr;gap:20px;align-items:stretch\"><div class=\"p-box is-soft\" data-role=\"ctx\" data-reveal=\"0\" style=\"padding:16px 20px\"><span class=\"p-tag\" data-role=\"ctx\">第 1 章已讲过 · 入门识图</span><h3 style=\"margin:8px 0 6px\">拿外部素材给 AI 初识</h3><p style=\"font-size:19px\">起步阶段把参考图或报错截图交给 AI 识别信息；入门用法留在第 1 章，这里不重复</p></div><div class=\"p-box\" data-role=\"us\" data-reveal=\"1\" style=\"padding:16px 20px\"><div class=\"p-head\"><h3>开发卡点：截半成品按画面改</h3><span class=\"p-tag\" data-role=\"us\">本节用法</span></div><div class=\"ch5-stack-list\"><div class=\"ch5-stack-item\"><b>1. 截当前半成品</b> · 浏览器跑起刚做完的页面，截下真实错位画面</div><div class=\"ch5-stack-item\"><b>2. 贴入原对话</b> · 直接丢进正在实现该功能的同一条会话</div><div class=\"ch5-stack-item\"><b>3. 指位置直改</b> · 圈出留白太挤或遮挡区域，让它对照画面调布局</div></div></div></div><div class=\"p-bar\" data-reveal=\"2\">自然语言说「往左挪一点、别挡住」最容易抽卡；<b>一张半成品截图比写三段描述准十倍</b></div>",
      "steps": [
        "对照第 1 章入门识图",
        "半成品截图贴入对话三步法",
        "为什么看图改比纯文字描述稳"
      ],
      "script": [
        "【操作提示｜停留课件 p44 第 1 步，指向左侧第 1 章入门识图卡片；不切窗口】\n\n第三招解决「调界面样式越改越歪」的卡点。第 1 章我们学过起步阶段拿外部参考图给 AI 看；今天讲的是功能开发到一半时的用法。",
        "【操作提示｜推进第 2 步，指向右侧半成品截图三步卡片；不切窗口】\n\n只要浏览器里界面已经跑起来但布局不对，别用文字写“把上面那个框往左挪一点、别挡住右边”。直接在浏览器截一张当前半成品的图，贴回正在写这个功能的原对话里，点出哪块挤了、哪块遮挡了，让它对照画面直接调。",
        "【操作提示｜推进第 3 步，指向底部结论条；讲完进入 p45】\n\n前三个都是写到一半遇到的具体小卡点；那如果还没动手就卡住了——忘了之前定过哪些约束、规格文档又长又读不进去、对着输入框根本写不出 Prompt，怎么办？"
      ],
      "teaching": [
        {
          "title": "录制降级预案",
          "text": "若录制环境无法把图片贴进对话并按画面修改，将该项从现场演示拿掉，改为口播加官方说明，不临场换未证实的替代操作。"
        }
      ],
      "source": "index.html#p44",
      "seconds": 90
    },
    {
      "id": "p45",
      "segment": "高频卡点招数",
      "label": "忘了约束写不出 Prompt，怎么办",
      "title": "忘了约束写不出 Prompt，怎么办？",
      "lead": "文档太长读不进去、记不清禁区时，另开一个只读参谋会话帮你翻材料、问清分歧、起草指令，人核对后再发给执行会话",
      "html": "<div class=\"p-flow\" style=\"--n:3\"><div class=\"p-node\" data-role=\"ctx\" data-reveal=\"0\"><span class=\"p-num\">01</span><h3>另开只读参谋</h3><p>先声明绝不改代码；丢进大白话想法，让它读规格文档与当前状态，提炼关联约束、禁区与待拍板点</p></div><div class=\"p-node\" data-role=\"us\" data-reveal=\"1\"><span class=\"p-num\">02</span><h3>人花 30 秒拍板</h3><p>跳过硬啃长文档，只核对三项：禁区漏没漏、未决项有没有被偷拍板、验收是不是真实命令</p></div><div class=\"p-node\" data-role=\"ok\" data-reveal=\"2\"><span class=\"p-num\">03</span><h3>贴给干净执行会话</h3><p>把定稿短 Prompt 发给新会话专心改代码；翻文档的杂音留在参谋会话，不污染执行上下文</p></div></div><div class=\"ch5-foot-dock\" data-reveal=\"2\"><div class=\"p-bar is-light\">把「写 Prompt」拆成<b>只读梳理 + 人工拍板 + 干净执行</b>，从硬啃文档变成审清单</div><details class=\"p-pop\"><summary>查看参谋开场白</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>只读参谋 Agent 开场白参考（现场可直接发）</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><p style=\"margin:0 0 8px\">遇到忘了约束、规格读不进去时，新开一个独立只读会话发送以下模板</p><div class=\"p-code\"><div class=\"p-code-head\"><span>只读参谋开场白模板</span><span>严禁写代码 · 只理思路与起草 Prompt</span></div><pre style=\"white-space:pre-wrap;font-size:15px;line-height:1.55\">只读调研，不要修改任何代码或文件。\n\n我想做这件事：&lt;用大白话写你的需求或卡住的地方&gt;\n\n请先通读 docs/specs/ 下的相关文档和当前 git status，再按下面三步输出：\n1. 5 行以内列出和这件事相关的已有规则、Non-goals 与禁止修改文件\n2. 如果发现 1–2 个文档没写清或需要我拍板的点，用选择题列出来等我确认\n3. 等我确认后，帮我起草一段可直接发给「干净执行会话」的短 Prompt（包含入口路径、禁区、Non-goals 与验收命令）</pre></div></div></details></div>",
      "steps": [
        "另开只读参谋读文档理思路",
        "人花 30 秒拍板与三项核对",
        "把定稿指令发给干净执行会话"
      ],
      "script": [
        "【操作提示｜停留课件 p45 第 1 步，指向第 1 节点“另开只读参谋”，点开底部“查看参谋开场白”弹窗展示模板后切到只读 Codex 会话演示，再切回课件】\n\n这就是第四招：用另一个只读 Agent 帮你把思路理出来。很多时候写不出 Prompt，不是不会打字，而是前面写了五层规格、几百行约束，过两天自己也忘了、长文档根本读不进去。这时候不要硬着头皮瞎写，直接另开一个全新会话当「只读参谋」，第一句先声明“只读调研，绝不改代码”。点开弹窗看这段开场白：把你的大白话想法丢进去，让它自己翻 docs/specs 下的文档和当前 git 状态，先吐出 5 行以内的关联规则与禁区，再把 1 到 2 个需要你拍板的模糊点列成选择题。\n\n【切换｜Codex】\n\n【操作提示｜演示在独立只读会话发送参谋开场白，看它汇总关联约束并反问待拍板点】\n\n【切换｜回课件 p45】",
        "【操作提示｜推进第 2 步，指向第 2 节点“人花 30 秒拍板”；不切窗口】\n\n它问完选择、生成出执行 Prompt 草稿之后，千万别闭眼直接复制就发。人只花 30 秒做一件事——从“硬啃几百行文档”变成“按清单审三项”：第一，禁区和 Non-goals 漏没漏；第二，有没有把原本未决的规则偷偷替你拍板了；第三，验收方式有没有落到真实命令或者页面现象上。",
        "【操作提示｜推进第 3 步，指向第 3 节点“贴给干净执行会话”与底部结论条；讲完进入 p46】\n\n审核定稿之后，最关键的一步来了：把这段短 Prompt 复制出来，贴进另一个全新的、干净的执行会话去改代码。为什么要分两个会话？因为刚才翻五层文档、讨论取舍那一大串杂音全留在参谋会话里了，干活的执行会话拿到的是高信噪比的短指令，改代码才不容易抽卡走偏。四招看完，最后我们跳出来看一眼全局坐标。"
      ],
      "teaching": [
        {
          "title": "演示边界",
          "text": "用只读参谋 Agent 帮人梳理现有文档并起草 Prompt，严禁在参谋会话里顺手改代码；发执行前必须人工核对禁区与待拍板项。"
        }
      ],
      "source": "index.html#p45",
      "seconds": 90
    },
    {
      "id": "p46",
      "segment": "中场复盘",
      "label": "学完前 5 章，在真实大项目里能做什么？还缺什么",
      "title": "学完前 5 章，在真实大项目里能做什么？还缺什么？",
      "lead": "做一次能力预期校准：前 5 章已经把「中型陌生仓库单兵可控开发」打通，后面 6–9 章补齐团队工程与 Harness",
      "html": "<div class=\"p-flow\" style=\"--n:3\"><div class=\"p-node\" data-role=\"ctx\" data-reveal=\"0\"><span class=\"p-num\">1–3 章</span><h3>从零做小型产品</h3><p>个人主页与小游戏；用 Vibe Coding 迭代、浏览器实测与 Plugin 交付单人站点</p></div><div class=\"p-node\" data-role=\"us\" data-reveal=\"1\"><span class=\"p-num\">4–5 章 · 当前位置</span><h3>中型仓库可控加功能</h3><p>靠五层规格、Non-goals、分层 Review 与检查点止损，在陌生开源仓库稳稳加功能且不伤旧链</p></div><div class=\"p-node\" data-role=\"tool\" data-reveal=\"2\"><span class=\"p-num\">6–9 章 · 后续拼图</span><h3>大项目框架与 Harness</h3><p>第 6 章用 GSD 接管测试闭环与变更；7–9 章建代码地图、Worktree 与自动门禁，让多人多会话不退化</p></div></div><div class=\"p-bar\" data-reveal=\"2\">大型项目不是靠更聪明的单次 Prompt，而是<b>「架构隔离 + 分片规格 + 分层 Review + 项目 Harness」</b>逐层叠出来</div>",
      "steps": [
        "1–3 章能力边界：从零做小产品",
        "4–5 章当前坐标：中型陌生仓库可控交付",
        "6–9 章补齐拼图：工程框架与 Harness"
      ],
      "script": [
        "【操作提示｜停留课件 p46 第 1 步，指向第 1 节点“1–3 章 · 从零做小型产品”；不切窗口】\n\n很多同学学到中场会问：学完这些到底能做多大、什么水平的项目？把九章的能力坐标摊开看就很清楚。第 1 到 3 章解决的是单人从零做一个可见小型产品，比如个人主页和小游戏，核心是 Vibe Coding 闭环和浏览器实测。",
        "【操作提示｜推进第 2 步，指向第 2 节点“4–5 章 · 中型仓库可控加功能”；不切窗口】\n\n而学完今天的第 4、5 章，你在真实工作里已经能接手中等规模的陌生开源仓库，在不破坏原有主链路的前提下，用五层规格、Non-goals、分层 Review 和检查点止损，稳稳做出一个经过验收的完整功能。这是很多只会用 AI 写代码片段的人跨不过去的一道坎。",
        "【操作提示｜推进第 3 步，指向第 3 节点“6–9 章 · 大项目框架与 Harness”与底部结论条；讲完进入 p47】\n\n那面对更大规模的团队仓库和长期协作，还缺哪两块拼图？第一块是第 6 章，看看社区框架 GSD 怎么工程化接管规格变更和测试闭环；第二块是第 7 到 9 章，把今天全靠你人脑盯住的地图、规则和检查，沉淀成项目 Harness 固定下来。大项目靠的从来不是更聪明的单次 Prompt，而是这四层能力逐层叠出来。"
      ],
      "teaching": [],
      "source": "index.html#p46",
      "seconds": 90
    },
    {
      "id": "p47",
      "segment": "小结",
      "label": "带着什么离开第 5 章",
      "title": "带着什么离开第 5 章？",
      "lead": "记住这章最值钱的三条实战习惯，随手带走 4 个卡点招数；带着 5.4 的验收成果进入第 6 章",
      "html": "<div class=\"p-sketch\" style=\"align-items:start\"><div data-reveal=\"0\"><h3 style=\"text-align:center\">第 5 章三条实战心法</h3><div class=\"ch5-takeaway-card\"><span class=\"ch5-takeaway-pin\">记住这件事</span><p>写死 Non-goals 防抽卡<br>方向歪了果断回检查点<br>分层 Review 专盯高风险</p></div></div><div data-reveal=\"1\"><h3>本节随身招数</h3><ul class=\"p-exits\" style=\"gap:10px\"><li class=\"is-pass\"><span><code>/side</code>（CLI <code>/btw</code>）保主线信噪比</span></li><li class=\"is-pass\"><span><code>/fork</code> 复制对话平行试错不乱主干</span></li><li class=\"is-pass\"><span>半成品截图贴回原对话按画面调 UI</span></li><li class=\"is-pass\"><span>另开只读参谋会话翻文档、理思路起草 Prompt</span></li></ul></div><div class=\"p-next\" data-reveal=\"2\"><h3>本章到此结束</h3><div class=\"p-box\" data-role=\"us\"><h3>交接给第 6 章的成果</h3><p>沿用 5.4 已验收的 JSON Diff、分层 Review 结论与本地检查点；CR-01 留第 6 章用 GSD 接管</p></div></div></div>",
      "steps": [
        "第 5 章三条实战心法",
        "随身招数与参谋流程",
        "第 5 章收官与第 6 章交接"
      ],
      "script": [
        "【操作提示｜停留课件 p47 第 1 步，指向左侧“第 5 章三条实战心法”贴纸；不切窗口】\n\n收束第 5 章，最值得记住的是这三条：用 Non-goals 拦住加戏抽卡，方向歪了果断回检查点重来，面对大改动用分层 Review 专盯高风险。",
        "【操作提示｜推进第 2 步，指向中间本节随身招数清单；不切窗口】\n\n同时带走今天这四个卡点招数：侧聊 /side 或 /btw 保住主线信噪比、/fork 平行试错不污染主干、半成品截图按画面调 UI，以及写不出 Prompt 时另开只读参谋会话翻文档、理思路、审定后再发给干净执行会话。顺带提两句内置辅助：配合 /diff 跑 /review 可以当第一道筛子，用 5.4 三要素核实后再采信；/memories 则按手头版本与账号可用性开关，但永远不能替代仓库里的版本化文档。",
        "【操作提示｜推进第 3 步，指向右侧第 6 章交接卡；不切窗口】\n\n第 5 章到此正式收官。5.5 不设任何门禁，真正交接给第 6 章的，是 5.4 完成整体验收的 JSON Diff、分层 Review 结论和本地检查点；下一章，我们把这套项目交给社区框架 GSD，完成规则变更 CR-01。"
      ],
      "teaching": [
        {
          "title": "收尾口播补充边界",
          "text": "口播顺带提一句：配合 /diff 跑内置 /review 可作第一道筛子（但需按 5.4 三要素防幻觉、不能代替规格验收），以及 /memories 按版本与账号可用性配置。"
        }
      ],
      "source": "index.html#p47",
      "seconds": 90
    }
  ],
  "segments": [
    {
      "label": "开篇",
      "seconds": 90
    },
    {
      "label": "高频卡点招数",
      "seconds": 360
    },
    {
      "label": "中场复盘",
      "seconds": 90
    },
    {
      "label": "小结",
      "seconds": 90
    }
  ]
};
