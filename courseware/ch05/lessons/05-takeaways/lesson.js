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
      "lead": "主会话正在推进实现时，把临时报错或 API 疑问放进侧聊隔离带，守住主线上下文的信噪比",
      "html": "<div class=\"ch5-side-stage\"><div class=\"ch5-side-lane\"><div class=\"ch5-side-step\" data-reveal=\"0\"><strong>1. 主会话 · 铺好边界</strong><small>契约目标 + Non-goals 仍在视线顶部</small></div><div style=\"display:flex;align-items:center;justify-content:center\" data-reveal=\"0\" aria-hidden=\"true\"><svg width=\"30\" height=\"22\" viewBox=\"0 0 30 22\"><path class=\"ch5-draw-unit\" pathLength=\"1\" d=\"M2 11h18\" fill=\"none\" stroke=\"#243042\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M18 5l10 6-10 6z\" fill=\"#243042\"/></svg></div><div class=\"ch5-side-step\" data-reveal=\"0\"><strong>2. 卡点 · 突遇局部疑问</strong><small>单句 API 用法或小语法报错</small></div><div style=\"display:flex;align-items:center;justify-content:center\" data-reveal=\"2\" aria-hidden=\"true\"><svg width=\"30\" height=\"22\" viewBox=\"0 0 30 22\"><path class=\"ch5-draw-unit\" pathLength=\"1\" d=\"M2 11h18\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M18 5l10 6-10 6z\" fill=\"#15803D\"/></svg></div><div class=\"ch5-side-step\" data-reveal=\"2\"><strong>3. 主线恢复 · 约束零稀释</strong><small>带着结论继续写，脉络始终干净</small></div></div><div class=\"ch5-side-wall\" data-reveal=\"1\"><span>🚧 历史隔离带 · 绝不把 10 轮报错试探塞回主会话历史</span></div><div class=\"ch5-side-bot\" data-reveal=\"1\"><div class=\"p-box\" data-role=\"tool\" style=\"padding:10px 14px\"><div class=\"p-head\"><h3 style=\"font-size:21px\">侧聊旁路窗口</h3><span class=\"p-tag\" data-role=\"tool\">/side · CLI /btw</span></div><p style=\"font-size:16.5px\">就地问清报错含义或参数写法，<b>拿到答案即关闭，不写入主会话历史</b></p></div><div style=\"display:flex;flex-direction:column;align-items:center;justify-content:center\" aria-hidden=\"true\"><svg width=\"44\" height=\"44\" viewBox=\"0 0 44 44\"><path class=\"ch5-draw-unit\" pathLength=\"1\" d=\"M4 26h22a8 8 0 0 0 8-8V8\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M28 11l6-9 6 9z\" fill=\"#15803D\"/></svg><span style=\"font-size:12.5px;font-weight:700;color:#11652F\">带回结论</span></div><div class=\"p-box is-soft\" data-role=\"ok\" data-reveal=\"2\" style=\"padding:10px 14px\"><span class=\"p-tag\" data-role=\"ok\">保护对象</span><p style=\"font-size:16px;margin-top:6px\">保住的不是命令，而是开头契约的<b>注意力配额</b></p></div></div></div><div class=\"p-bar\" data-reveal=\"2\">最值钱的不是记住命令，而是<b>别让十轮旁枝末节把开头写好的边界挤出注意力</b></div>",
      "steps": [
        "主会话正在推进实现",
        "用 /side 或 /btw 旁问不进主史",
        "守住主线上下文信噪比"
      ],
      "script": [
        "【操作提示｜停留课件 p42 第 1 步，指向顶部主会话高速通道前两步；不切窗口】\n\n第一招解决「问一个小问题把主线聊乱了」的卡点。写核心功能写到一半时，主会话里铺好了契约目标和 Non-goals 边界，这时候突然冒出一个局部语法错，或者想查某个 API 参数，直接问进主对话，十轮排查下来会把开头写好的约束挤出模型注意力。",
        "【操作提示｜推进第 2 步，指向虚线历史隔离带与左下侧聊旁路窗口 /side 与 /btw；不切窗口】\n\n遇到这种局部问题，用 /side，在 CLI 里也写作 /btw。它相当于在主线下面拉出一扇轻量侧聊旁路：把报错信息丢进去拿到解答就结束，回答不会跨过隔离带写入主会话历史。",
        "【操作提示｜推进第 3 步，指向回到主线第 3 步“约束零稀释”、右下保护对象框与底部结论条；讲完进入 p43】\n\n拿完答案回到主会话接着写。记住，值钱的不是记住多一个斜杠命令，而是保护主会话的信噪比，别让琐碎排查稀释了核心约束。"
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
      "lead": "用 /fork 从主干上下文分出实验支线试替代写法，试歪直接丢弃，原对话主干分毫不乱",
      "html": "<div class=\"ch5-fork-stage\"><div class=\"p-box\" data-role=\"us\" data-reveal=\"0\" style=\"padding:14px 16px;display:flex;flex-direction:column;justify-content:center\"><span class=\"p-tag\" data-role=\"us\">主干上下文</span><h3 style=\"margin:8px 0 6px;font-size:21px\">已铺十几轮背景</h3><p style=\"font-size:17px\">想试另一种状态管理写法，但绝不在原对话里来回推翻、搅乱上下文</p></div><div style=\"display:flex;align-items:center;justify-content:center\" data-reveal=\"1\" aria-hidden=\"true\"><svg width=\"64\" height=\"176\" viewBox=\"0 0 64 176\"><path class=\"ch5-draw-unit\" pathLength=\"1\" d=\"M2 88h22c14 0 14-46 30-46h4\" fill=\"none\" stroke=\"#6D28D9\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><path d=\"M53 36l9 6-9 6z\" fill=\"#6D28D9\"/><path class=\"ch5-draw-unit\" pathLength=\"1\" d=\"M2 88h22c14 0 14 46 30 46h4\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><path d=\"M53 128l9 6-9 6z\" fill=\"#15803D\"/></svg></div><div style=\"display:flex;flex-direction:column;justify-content:center;gap:12px\"><div class=\"p-box\" data-role=\"agent\" data-reveal=\"1\" style=\"padding:11px 16px\"><div class=\"p-head\"><h3 style=\"font-size:21px\">实验支线：放手试替代写法</h3><span class=\"p-tag\" data-role=\"agent\">/fork 复制</span></div><p style=\"font-size:16.5px\">继承当前上下文另开分支验证，试歪了<b>直接丢弃</b>，绝不在原主线打补丁</p></div><div class=\"p-box is-soft\" data-role=\"ok\" data-reveal=\"2\" style=\"padding:11px 16px\"><div class=\"p-head\"><h3 style=\"font-size:21px\">原对话主干：零污染留在原处</h3><span class=\"p-tag\" data-role=\"ok\">零成本退回</span></div><p style=\"font-size:16.5px\">呼应 5.3 检查点止损思想：把试错风险锁在支线里，主线记录随时可用</p></div></div></div><div class=\"p-bar is-light\" data-reveal=\"2\">桌面版说明：<code>/fork</code> 复制本地对话或 worktree；<code>/worktree</code> 多工作区隔离留到第 7 章展开</div>",
      "steps": [
        "遇到拿不准的架构分叉",
        "用 /fork 复制到新会话平行试错",
        "试歪了直接丢弃并保留原主线"
      ],
      "script": [
        "【操作提示｜停留课件 p43 第 1 步，指向左侧主干上下文框；不切窗口】\n\n第二招解决「拿不准两种写法、怕试错改乱主线」的卡点。做到中途想换另一种状态管理写法试试看，但又不想在当前已经铺了十几轮背景的对话里反复推翻。",
        "【操作提示｜推进第 2 步，指向中间 Y 型分叉线与右上实验支线 /fork 复制卡；不切窗口】\n\n这时候用 /fork，把当前上下文直接复制到一条新会话支线里放手试错。这和 5.3 讲的止损思路一脉相承：哪怕新写法试下来完全不理想，直接把分叉支线关掉丢弃就行，绝不在原主线上强行打补丁。",
        "【操作提示｜推进第 3 步，指向右下原对话主干零污染保留卡与底部 worktree 说明；讲完进入 p44】\n\n原对话记录分毫未损，随时可以无缝接回来。顺带提一句：桌面版里 /fork 可以复制到本地对话或 worktree，而 /worktree 则是开独立 Git 工作区，多工作区并行隔离实验我们留到第 7 章专门展开。"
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
      "lead": "文字盲描空间布局最容易抽卡；功能做到一半时，直接把眼前半成品画面框出问题贴回原对话",
      "html": "<div class=\"p-pair\" style=\"grid-template-columns:0.92fr 1.08fr;gap:18px;align-items:stretch\"><div class=\"p-box is-soft\" data-role=\"ctx\" data-reveal=\"0\" style=\"padding:14px 18px;display:flex;flex-direction:column;justify-content:space-between\"><div><span class=\"p-tag\" data-role=\"ctx\">纯文字描述 × 容易抽卡</span><h3 style=\"margin:6px 0 8px;font-size:21px\">文字盲调 → 越改越歪</h3><div class=\"ch5-quote-bubble\">“上面那个框往左挪一点，别挡住右边按钮”</div></div><div style=\"padding:8px 12px;border-radius:8px;background:#FFFDF7;border:1px solid #C8C2B4;font-size:15.5px;color:#4A5260\"><b>对照第 1 章：</b>起步拿外部参考图识图；<b>本节：</b>功能做到一半截眼前页面现场调</div></div><div style=\"display:flex;flex-direction:column;gap:8px\" data-reveal=\"1\"><div class=\"p-page\"><div class=\"p-page-bar\"><i></i><i></i><i></i><em>localhost:3000 · 半成品现场截图</em></div><div class=\"ch5-mock-ui\"><div class=\"ch5-mock-pane\"><b>diff-pane</b><br/>+ added key<br/>- old value</div><div class=\"ch5-mock-pane\"><b>preview-bar</b><br/>[切换格式] <span style=\"color:#A8350F\">⚠ 按钮挤出边界</span></div><div class=\"ch5-mock-ring\"><span>⭕ 圈出遮挡 / 留白过挤区域</span><span>直接贴回当前对话</span></div></div></div><div class=\"ch5-miss-chips\" style=\"margin-top:0\"><span>1. 跑起半成品截真图</span><span>2. 贴入原实现对话</span><span>3. 指明位置直接修</span></div></div></div><div class=\"p-bar\" data-reveal=\"2\">自然语言说「往左挪一点、别挡住」最容易抽卡；<b>一张半成品截图比写三段描述准十倍</b></div>",
      "steps": [
        "对照第 1 章入门识图",
        "半成品截图贴入对话三步法",
        "为什么看图改比纯文字描述稳"
      ],
      "script": [
        "【操作提示｜停留课件 p44 第 1 步，指向左侧文字盲调气泡与底部第 1 章对照卡；不切窗口】\n\n第三招解决「调界面样式越改越歪」的卡点。第 1 章我们学过起步阶段拿外部参考图给 AI 看；今天讲的是功能开发到一半时的用法。",
        "【操作提示｜推进第 2 步，指向右侧拟真半成品界面截图框与红色圈选标注；不切窗口】\n\n只要浏览器里界面已经跑起来但布局不对，别用文字写“把上面那个框往左挪一点、别挡住右边”。直接在浏览器截一张当前半成品的图，贴回正在写这个功能的原对话里，点出哪块挤了、哪块遮挡了，让它对照画面直接调。",
        "【操作提示｜推进第 3 步，指向底部深色结论条；讲完进入 p45】\n\n前三个都是写到一半遇到的具体小卡点；那如果还没动手就卡住了——忘了之前定过哪些约束、规格文档又长又读不进去、对着输入框根本写不出 Prompt，怎么办？"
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
      "lead": "把「写 Prompt」拆成两道物理隔离的会话：只读参谋消化长文档并反问，人 30 秒拍板后再交给干净执行会话",
      "html": "<div class=\"ch5-dual-lane\"><div class=\"ch5-lane-panel\" data-role=\"ctx\" data-reveal=\"0\"><div class=\"p-head\"><h3 style=\"font-size:20px\">1. 只读参谋会话</h3><span class=\"p-tag\" data-role=\"ctx\">绝不改代码</span></div><div class=\"ch5-doc-chips\"><span class=\"ch5-doc-chip\">5 层规格</span><span class=\"ch5-doc-chip\">Non-goals</span><span class=\"ch5-doc-chip\">git status</span></div><p style=\"font-size:15.5px;margin:0\">接收大白话想法，自己去翻仓库文档与变更状态，整理关联禁区和待拍板选择题</p><div class=\"ch5-noise-band\">翻文档、辨冲突、问分歧的<b>全部杂音留在这里</b>，绝不带进执行会话</div></div><div class=\"ch5-lane-gate\" data-reveal=\"1\"><span class=\"p-tag\" data-role=\"us\" style=\"align-self:flex-start\">2. 人花 30 秒拍板</span><div style=\"display:flex;flex-direction:column;gap:5px;font-size:15px;color:#243042\"><div><b>✓</b> 禁区与 Non-goals 漏没漏</div><div><b>✓</b> 未决项没被偷拍板</div><div><b>✓</b> 验收是真实命令或现象</div></div><div style=\"display:flex;align-items:center;justify-content:center;gap:4px;font-size:14px;font-weight:700;color:#11652F\"><span>定稿短 Prompt</span><svg width=\"34\" height=\"16\" viewBox=\"0 0 34 16\"><path class=\"ch5-draw-unit\" pathLength=\"1\" d=\"M2 8h22\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><path d=\"M22 3l10 5-10 5z\" fill=\"#15803D\"/></svg></div></div><div class=\"ch5-lane-panel\" data-role=\"ok\" data-reveal=\"2\"><div class=\"p-head\"><h3 style=\"font-size:20px\">3. 干净执行会话</h3><span class=\"p-tag\" data-role=\"ok\">零杂音上下文</span></div><div class=\"ch5-miss-chips\" style=\"margin-top:0\"><span>目标一句话</span><span>明确禁区</span><span>实测验收</span></div><p style=\"font-size:15.5px;margin:0\">新开独立会话只收审核后的短指令，把注意力全部留给精准改代码</p><div class=\"ch5-noise-band\" style=\"border-color:#15803D;color:#11652F\"><b>高信噪比执行：</b>不带翻文档杂音，一轮稳稳落盘</div></div></div><div class=\"ch5-foot-dock\" data-reveal=\"2\"><div class=\"p-bar is-light\">把「写 Prompt」拆成<b>只读梳理 + 人工拍板 + 干净执行</b>，从硬啃文档变成审清单</div><details class=\"p-pop\"><summary>查看参谋开场白</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>只读参谋 Agent 开场白参考（现场可直接发）</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><p style=\"margin:0 0 8px\">遇到忘了约束、规格读不进去时，新开一个独立只读会话发送以下模板</p><div class=\"p-code\"><div class=\"p-code-head\"><span>只读参谋开场白模板</span><span>严禁写代码 · 只理思路与起草 Prompt</span></div><pre style=\"white-space:pre-wrap;font-size:15px;line-height:1.55\">只读调研，不要修改任何代码或文件。\n\n我想做这件事：&lt;用大白话写你的需求或卡住的地方&gt;\n\n请先通读 docs/specs/ 下的相关文档和当前 git status，再按下面三步输出：\n1. 5 行以内列出和这件事相关的已有规则、Non-goals 与禁止修改文件\n2. 如果发现 1–2 个文档没写清或需要我拍板的点，用选择题列出来等我确认\n3. 等我确认后，帮我起草一段可直接发给「干净执行会话」的短 Prompt（包含入口路径、禁区、Non-goals 与验收命令）</pre></div></div></details></div>",
      "steps": [
        "另开只读参谋读文档理思路",
        "人花 30 秒拍板与三项核对",
        "把定稿指令发给干净执行会话"
      ],
      "script": [
        "【操作提示｜停留课件 p45 第 1 步，指向左侧“只读参谋会话”泳道与文档筹码，点开底部“查看参谋开场白”弹窗展示模板后切到只读 Codex 会话演示，再切回课件】\n\n这就是第四招：用另一个只读 Agent 帮你把思路理出来。很多时候写不出 Prompt，不是不会打字，而是前面写了五层规格、几百行约束，过两天自己也忘了、长文档根本读不进去。这时候不要硬着头皮瞎写，直接另开一个全新会话当「只读参谋」，第一句先声明“只读调研，绝不改代码”。点开弹窗看这段开场白：把你的大白话想法丢进去，让它自己翻 docs/specs 下的文档和当前 git 状态，先吐出 5 行以内的关联规则与禁区，再把 1 到 2 个需要你拍板的模糊点列成选择题。\n\n【切换｜Codex】\n\n【操作提示｜演示在独立只读会话发送参谋开场白，看它汇总关联约束并反问待拍板点】\n\n【切换｜回课件 p45】",
        "【操作提示｜推进第 2 步，指向中间“人花 30 秒拍板”闸门清单；不切窗口】\n\n它问完选择、生成出执行 Prompt 草稿之后，千万别闭眼直接复制就发。人只花 30 秒做一件事——从“硬啃几百行文档”变成“按清单审三项”：第一，禁区和 Non-goals 漏没漏；第二，有没有把原本未决的规则偷偷替你拍板了；第三，验收方式有没有落到真实命令或者页面现象上。",
        "【操作提示｜推进第 3 步，指向右侧“干净执行会话”泳道与底部结论条；讲完进入 p46】\n\n审核定稿之后，最关键的一步来了：把这段短 Prompt 复制出来，贴进另一个全新的、干净的执行会话去改代码。为什么要分两个会话？因为刚才翻五层文档、讨论取舍那一大串杂音全留在参谋会话里了，干活的执行会话拿到的是高信噪比的短指令，改代码才不容易抽卡走偏。四招看完，最后我们跳出来看一眼全局坐标。"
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
      "html": "<div class=\"ch5-stairs-wrap\"><div class=\"p-stairs\" style=\"--n:3;--rise:36px\"><div class=\"p-stair\" style=\"--i:0\" data-reveal=\"0\"><div class=\"p-box is-soft\" data-role=\"ctx\" style=\"padding:12px 16px\"><span class=\"p-tag\" data-role=\"ctx\">1–3 章 · 起步台阶</span><h3 style=\"margin:6px 0 4px;font-size:21px\">从零做小型产品</h3><p style=\"font-size:16px\">个人主页与小游戏；用 Vibe Coding 迭代、浏览器实测与 Plugin 交付单人站点</p></div></div><div class=\"p-stair\" style=\"--i:1\" data-reveal=\"1\"><span class=\"p-here\">今天你在这里</span><div class=\"p-box\" data-role=\"us\" style=\"padding:12px 16px\"><span class=\"p-tag\" data-role=\"us\">4–5 章 · 当前坐标</span><h3 style=\"margin:6px 0 4px;font-size:21px\">中型仓库可控加功能</h3><p style=\"font-size:16px\">靠五层规格、Non-goals、分层 Review 与检查点止损，在陌生仓库稳加功能且不伤旧链</p></div></div><div class=\"p-stair\" style=\"--i:2\" data-reveal=\"2\"><div class=\"p-box\" data-role=\"tool\" style=\"padding:12px 16px\"><span class=\"p-tag\" data-role=\"tool\">6–9 章 · 后续拼图</span><h3 style=\"margin:6px 0 4px;font-size:21px\">大项目框架与 Harness</h3><p style=\"font-size:16px\">第 6 章用 GSD 接管变更与测试闭环；7–9 章建代码地图、Worktree 与自动门禁</p></div></div><div class=\"p-base p-bar\" data-reveal=\"2\">大型项目靠的不是更聪明的单次 Prompt，而是<b>「架构隔离 + 分片规格 + 分层 Review + 项目 Harness」</b>逐层叠出来</div></div></div>",
      "steps": [
        "1–3 章能力边界：从零做小产品",
        "4–5 章当前坐标：中型陌生仓库可控交付",
        "6–9 章补齐拼图：工程框架与 Harness"
      ],
      "script": [
        "【操作提示｜停留课件 p46 第 1 步，指向阶梯第 1 级“1–3 章 · 从零做小型产品”；不切窗口】\n\n很多同学学到中场会问：学完这些到底能做多大、什么水平的项目？把九章的能力坐标摊开看就很清楚。第 1 到 3 章解决的是单人从零做一个可见小型产品，比如个人主页和小游戏，核心是 Vibe Coding 闭环和浏览器实测。",
        "【操作提示｜推进第 2 步，指向阶梯第 2 级“今天你在这里 · 4–5 章可控加功能”；不切窗口】\n\n而学完今天的第 4、5 章，你在真实工作里已经能接手中等规模的陌生开源仓库，在不破坏原有主链路的前提下，用五层规格、Non-goals、分层 Review 和检查点止损，稳稳做出一个经过验收的完整功能。这是很多只会用 AI 写代码片段的人跨不过去的一道坎。",
        "【操作提示｜推进第 3 步，指向阶梯第 3 级“6–9 章 · 框架与项目 Harness”与底部能力底座；讲完进入 p47】\n\n那面对更大规模的团队仓库和长期协作，还缺哪两块拼图？第一块是第 6 章，看看社区框架 GSD 怎么工程化接管规格变更和测试闭环；第二块是第 7 到 9 章，把今天全靠你人脑盯住的地图、规则和检查，沉淀成项目 Harness 固定下来。大项目靠的从来不是更聪明的单次 Prompt，而是这四层能力逐层叠出来。"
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
      "html": "<div class=\"ch5-p20-top\"><div class=\"ch5-p20-pin\" data-reveal=\"0\"><div class=\"ch5-takeaway-card\" data-role=\"us\"><span class=\"ch5-takeaway-pin\">第 5 章 · 核心心法</span><p>用 Non-goals 拦住抽卡，方向歪了果断回检查点，大改动分层 Review</p></div></div><div class=\"ch5-p20-exits\" data-reveal=\"1\"><h3>随身带走的 4 个救场招数</h3><ul class=\"p-exits\"><li class=\"is-pass\"><code>/side /btw</code> 旁问报错，保住主线注意力配额</li><li class=\"is-fix\"><code>/fork</code> 平行试错，试歪直接丢、主干分毫不乱</li><li class=\"is-point\">半成品截图按画面调 UI；忘了约束开只读参谋理清单</li><li class=\"is-stop\"><code>/review</code> 按 5.4 三要素核实再信；<code>/memories</code> 不替仓库文档</li></ul></div></div><div class=\"ch5-route-box\" data-reveal=\"2\"><div class=\"ch5-route-label\"><span class=\"p-tag\" data-role=\"ok\">交接出口 · 下一站</span><span>5.5 不设新门禁 · 带着 5.4 验收成品稳稳进入第 6 章</span></div><div class=\"ch5-route-flow\"><div class=\"ch5-route-node is-done\" data-role=\"ctx\"><div class=\"ch5-route-head\"><span class=\"ch5-route-num\">5.4 成果</span><strong>JSON Diff + Review</strong></div><p>5.4 已完成整体验收与本地检查点，契约证据完备</p></div><div class=\"ch5-route-arrow\" aria-hidden=\"true\"><svg width=\"48\" height=\"22\" viewBox=\"0 0 48 22\"><path class=\"ch5-draw-unit\" pathLength=\"1\" d=\"M2 11h37\" fill=\"none\" stroke=\"#9C8B66\" stroke-width=\"2.5\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\"/><path d=\"M35 5l11 6-11 6z\" fill=\"#9C8B66\"/></svg></div><div class=\"ch5-route-node is-now\" data-role=\"tool\"><div class=\"ch5-route-head\"><span class=\"ch5-route-num\">第 6 章</span><strong>框架 GSD 接手</strong></div><p>把人工盯规格、盯测试闭环的动作交给工程框架接管</p></div><div class=\"ch5-route-arrow\" aria-hidden=\"true\"><svg width=\"48\" height=\"22\" viewBox=\"0 0 48 22\"><path class=\"ch5-draw-unit\" pathLength=\"1\" d=\"M2 11h37\" fill=\"none\" stroke=\"#9C8B66\" stroke-width=\"2.5\" stroke-dasharray=\"5 4\" stroke-linecap=\"round\"/><path d=\"M35 5l11 6-11 6z\" fill=\"#9C8B66\"/></svg></div><div class=\"ch5-route-node is-done\" data-role=\"ok\"><div class=\"ch5-route-head\"><span class=\"ch5-route-num\">首战任务</span><strong>规则变更 CR-01</strong></div><p>在真实变更与增量验收里检验这套闭环</p></div></div></div>",
      "steps": [
        "第 5 章三条实战心法",
        "随身招数与参谋流程",
        "第 5 章收官与第 6 章交接"
      ],
      "script": [
        "【操作提示｜停留课件 p47 第 1 步，指向左上“第 5 章 · 核心心法”便利贴；不切窗口】\n\n收束第 5 章，最值得记住的是这三条：用 Non-goals 拦住加戏抽卡，方向歪了果断回检查点重来，面对大改动用分层 Review 专盯高风险。",
        "【操作提示｜推进第 2 步，指向右上随身 4 个救场招数清单；不切窗口】\n\n同时带走今天这四个卡点招数：侧聊 /side 或 /btw 保住主线信噪比、/fork 平行试错不污染主干、半成品截图按画面调 UI，以及写不出 Prompt 时另开只读参谋会话翻文档、理思路、审定后再发给干净执行会话。顺带提两句内置辅助：配合 /diff 跑 /review 可以当第一道筛子，用 5.4 三要素核实后再采信；/memories 则按手头版本与账号可用性开关，但永远不能替代仓库里的版本化文档。",
        "【操作提示｜推进第 3 步，指向下方第 5 章→第 6 章三站交接路线图；不切窗口】\n\n第 5 章到此正式收官。5.5 不设任何门禁，真正交接给第 6 章的，是 5.4 完成整体验收的 JSON Diff、分层 Review 结论和本地检查点；下一章，我们把这套项目交给社区框架 GSD，完成规则变更 CR-01。"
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
