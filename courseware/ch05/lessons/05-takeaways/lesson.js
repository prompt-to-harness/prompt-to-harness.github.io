window.lesson = {
  "title": "做着做着卡住了，还有哪些招数可以带走",
  "chapter": "第 5 章 · SDD",
  "section": "05.05",
  "summary": "前四节完成 JSON Diff 开发与验收后，只看不跟做：带走 4 个高频卡点救场招数（含另开只读参谋理思路写 Prompt），再校准学到第 5 章在真实大项目里能干嘛、后面补哪两块拼图",
  "prep": [
    "使用独立小练习目录或课前备好的短片段/截图演示，绝不动第 5 章 JSON Diff 教学分支",
    "按手头录制版本的 Codex CLI 与可选桌面端逐一核对 /side（或 /btw）、/fork 与半成品截图贴入对话改 UI；缺的功能直接用口播加官方说明，不临时凑替代",
    "备好「只读参谋 Agent 帮写 Prompt」演示：另开只读会话去翻规格目录，不写生产代码，只帮人梳理限制和生成干净执行指令"
  ],
  "scenes": [
    {
      "id": "p41",
      "segment": "开篇",
      "label": "做着做着卡住了，还有哪些招数可以带走",
      "title": "卡住了，还有哪些招数？",
      "lead": "前四节已经把 JSON Diff 做完并验过全套测试；这一节只看不跟做，轻松带走 4 个卡点招数并看清自己的能力进度",
      "html": "<ol class=\"p-map\"><li class=\"is-done\"><b>5.1</b>差异模型</li><li class=\"is-done\"><b>5.2</b>合并图</li><li class=\"is-done\"><b>5.3</b>双输入</li><li class=\"is-done\"><b>5.4</b>整体验收</li><li class=\"is-now\"><b>5.5</b>可带走的招数</li></ol><div class=\"ch5-cover-grid\"><div class=\"p-box is-soft\" data-role=\"ctx\" data-reveal=\"1\"><span class=\"p-tag\" data-role=\"ctx\">5.1–5.4 已交卷</span><h3>JSON Diff 实现、分层 Review 与整章验收</h3><p>已留下通过验收的功能、审查结论和本地检查点；CR-01 留给第 6 章，这一节不再写新代码</p></div><div class=\"ch5-cover-arrow\" data-reveal=\"2\" aria-hidden=\"true\"><svg viewBox=\"0 0 46 22\" width=\"46\" height=\"22\"><defs><marker id=\"ch5-cov-arr-5\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#243042\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.08s\" d=\"M 3 11 L 37 11\" fill=\"none\" stroke=\"#243042\" stroke-width=\"3\" stroke-linecap=\"round\" marker-end=\"url(#ch5-cov-arr-5)\"/></svg></div><div class=\"p-box\" data-role=\"us\" data-reveal=\"2\"><span class=\"p-tag\" data-role=\"us\">5.5 只看不跟做（不设考试关）</span><ul class=\"ch5-mini-list\"><li>日常卡点 4 招：旁枝提问不乱主线、分叉试错、半成品截图改 UI、另开只读参谋理思路写 Prompt</li><li>大项目中场盘点：学完前 5 章在真实项目里已经能做什么，6–9 章还会补上哪两块拼图</li></ul></div></div>",
      "steps": [
        "本章位置",
        "5.1–5.4 留下的完整起点",
        "这节招数与能力盘点的定位"
      ],
      "script": [
        "【操作提示｜停在 5.5 封面页，给出轻松收尾基调】\n\n前四节已经把 JSON Diff 的开发、审查和整章验收全部走完了。\n\n最后一节 5.5 不再写新代码，也不设任何考试关。这节就是一次轻量复盘，带你拿走四个平时写大项目卡住时特别好用的救场小招数。",
        "【操作提示｜聚焦左边「5.1–5.4 已交卷」卡】\n\n从 5.4 带过来的已经是一套检验完毕、留好本地检查点的完整成品。第 6 章要碰的变更 CR-01 我们明确留给下一章，这里安心退一步看工具手顺和全局进度。",
        "【操作提示｜展开右下两条主线目标】\n\n一共两件小事：第一，带走日常写代码卡点时的 4 个实用招数；第二，站高一点盘点下——学完前五章咱们在真实项目里到底到了哪一步，后面六到九章还要补哪两块。"
      ],
      "teaching": [
        {
          "title": "节奏与定位",
          "text": "这节聚焦写项目卡住时的真实救场习惯和中场能力校准，不当命令大全念，不设随堂练习、测试题或第 6 章考核"
        }
      ],
      "source": "index.html#p41",
      "seconds": 90
    },
    {
      "id": "p42",
      "segment": "高频卡点招数",
      "label": "卡在局部小报错，怎么不把主会话搞乱",
      "title": "卡在局部小报错，怎么不把主会话搞乱？",
      "lead": "主会话专心推进大任务时，把半路冒出的小报错或语法疑问挪进 /side 旁枝窗问完即走，别把主线开头立好的规矩冲没了",
      "html": "<div class=\"ch5-gif-frame\" data-reveal=\"0\">  <img src=\"external/demo-side-chat.gif\" alt=\"主会话推进 /diff 时，把突发小报错隔墙放进 /side 或 /btw 旁枝处理、不写入主线历史的动态演示\">  <div class=\"ch5-gif-cap\">    <span>主会话：一直干净保留目标与 3 条禁区</span>    <span>旁枝窗：/side 或 /btw 问完即关、绝不污染主线</span>  </div></div><div class=\"p-bar\" data-reveal=\"1\" style=\"padding:8px 18px;font-size:19px\">记住核心不是背命令，而是<b>别让十轮旁枝末节的报错试探，把开头写死的要求挤出主会话注意力</b></div>",
      "steps": [
        "主会话正在推功能却突发小报错",
        "看动图：用 /side 或 /btw 隔墙问完直接关闭，守住干净主线"
      ],
      "script": [
        "【操作提示｜留在动图上，对照左右两块画面讲解】\n\n第一招专治「写着写着突然被一个小报错打断」的情况。主会话框里你开头花大力气铺好了 /diff 目标和 3 条不做清单，写到一半遇到一个 TypeScript 语法疑问，千万别直接塞回主对话连着问十轮。\n\n看右边的 /side 或命令行里的 /btw：专门开一个隔墙旁枝小窗把语法问明白，看完就关，它一句话都不写回主线历史。",
        "【操作提示｜落到底部动作 bar】\n\n记住这招最值钱的不是去背命令拼写，而是护住你主会话开头那几句核心约束，别让十轮零碎排错把它冲出 AI 的视线。"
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
          "text": "重点看「主线还在、零碎问题挪到旁边问」这件事，不照着菜单背命令；演示用课前准备的独立小练习目录"
        }
      ],
      "source": "index.html#p42",
      "seconds": 60
    },
    {
      "id": "p43",
      "segment": "高频卡点招数",
      "label": "拿不准两种写法，怎么低成本平行试错",
      "title": "拿不准两种写法，怎么低成本平行试错？",
      "lead": "遇到拿不准的改动方向时，用 /fork 从主线复制一条实验支线去试错；试歪直接丢掉，原主干丝毫不乱",
      "html": "<div class=\"ch5-fork-stage\"><div class=\"p-box\" data-role=\"us\" data-reveal=\"0\" style=\"padding:14px 16px;display:flex;flex-direction:column;justify-content:center\"><span class=\"p-tag\" data-role=\"us\">主干上下文</span><h3 style=\"margin:8px 0 6px;font-size:21px\">已经铺了十几轮背景</h3><p style=\"font-size:17px\">想试另一种写法，但绝不想在原对话里来回推翻、把前面理好的上下文弄乱</p></div><div style=\"display:flex;align-items:center;justify-content:center\" data-reveal=\"1\" aria-hidden=\"true\"><svg width=\"64\" height=\"176\" viewBox=\"0 0 64 176\"><path class=\"ch5-draw-unit\" pathLength=\"1\" d=\"M2 88h22c14 0 14-46 30-46h4\" fill=\"none\" stroke=\"#6D28D9\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><path d=\"M53 36l9 6-9 6z\" fill=\"#6D28D9\"/><path class=\"ch5-draw-unit\" pathLength=\"1\" d=\"M2 88h22c14 0 14 46 30 46h4\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><path d=\"M53 128l9 6-9 6z\" fill=\"#15803D\"/></svg></div><div style=\"display:flex;flex-direction:column;justify-content:center;gap:12px\"><div class=\"p-box\" data-role=\"agent\" data-reveal=\"1\" style=\"padding:11px 16px\"><div class=\"p-head\"><h3 style=\"font-size:21px\">实验支线：放手试替代写法</h3><span class=\"p-tag\" data-role=\"agent\">/fork 复制</span></div><p style=\"font-size:16.5px\">继承眼前上下文另开分支去试，试歪了<b>直接关掉丢弃</b>，绝不在主线打补丁</p></div><div class=\"p-box is-soft\" data-role=\"ok\" data-reveal=\"2\" style=\"padding:11px 16px\"><div class=\"p-head\"><h3 style=\"font-size:21px\">原对话主干：零污染留在原地</h3><span class=\"p-tag\" data-role=\"ok\">随时退回</span></div><p style=\"font-size:16.5px\">跟 5.3 回检查点一个道理：把试错成本关在支线里，原主线随时接着往下跑</p></div></div></div><div class=\"p-bar is-light\" data-reveal=\"2\">补充说明：<code>/fork</code> 用于复制当前对话或支线；多个目录隔离的 <code>/worktree</code> 留到第 7 章细讲</div>",
      "steps": [
        "遇到两种拿不准的实现方向",
        "用 /fork 复制支线放心试另一种写法",
        "试歪直接扔掉，原主干干干净净"
      ],
      "script": [
        "【操作提示｜先看左边「主干上下文」框】\n\n第二招叫平行试错。有时候任务做了一半，已经铺了十几轮背景，突然拿不准该用做法 A 还是做法 B。直接原地推翻试一轮，万一试歪了，整段干净的主对话就混了一堆废尝试。",
        "【操作提示｜点亮中间分叉箭线和上面 /fork 实验支线】\n\n这时候用 /fork 把当前对话原封不动复制出一条实验支线去试替代写法；如果试成功了自然最好，一旦发现歪了，直接把这条支线关掉扔掉就行。",
        "【操作提示｜点亮右下「原对话主干」卡与补充提示条】\n\n你的原对话主干零污染稳稳留在原地，随时可以接着往下跑——这和 5.3 回检查点止损是一模一样的思路。至于多目录隔离的 /worktree 怎么开，留到第 7 章专门展开。"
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
          "text": "不在本节展开 /worktree 多目录实验，那个主题放在第 7 章正课里讲"
        }
      ],
      "source": "index.html#p43",
      "seconds": 90
    },
    {
      "id": "p44",
      "segment": "高频卡点招数",
      "label": "调界面嘴说越调越歪，怎么按眼前画面直接改",
      "title": "调界面嘴说越调越歪，怎么按眼前画面直接改？",
      "lead": "靠文字干描「左边一点、别挡按钮」最容易让 AI 猜错；页面做到一半按钮歪了，直接截图画框贴回当前对话最快",
      "html": "<div class=\"ch5-gif-frame\" data-reveal=\"0\">  <img src=\"external/demo-screenshot-fix.gif\" alt=\"/diff 顶栏按钮遮挡时，截图红框标出问题贴进对话、AI 精准定位改对齐的动态流程\">  <div class=\"ch5-gif-cap\">    <span>1. 截眼前歪掉的页面 + 红框圈住</span>    <span>2. 贴回对话配 1 句人话直接定位改准</span>  </div></div><div class=\"ch5-2col\" style=\"display:grid;grid-template-columns:1fr 1fr;gap:12px\" data-reveal=\"1\"><div class=\"p-box is-soft\" data-role=\"ctx\" style=\"padding:9px 14px\"><p style=\"font-size:15.5px;line-height:1.4\"><b>跟第 1 章的区别：</b>第 1 章是开局拿外部参考图照着写；这招是做到一半截<b>你自己刚跑起来的半成品画面</b>现场微调</p></div><div class=\"p-box\" data-role=\"ok\" style=\"padding:9px 14px\"><p style=\"font-size:15.5px;line-height:1.4\"><b>一图顶十句：</b>不用去背样式类名，圈出遮挡或挤在一起的区域贴回去，往往比写三段描述准十倍</p></div></div>",
      "steps": [
        "看动图：截半成品红框圈出问题贴回原对话",
        "对照第 1 章起手参考图与本招现场改错的用法"
      ],
      "script": [
        "【操作提示｜看动图展示的 localhost:3000/diff 按钮错位与红框修正】\n\n第三招专治调界面。嘴上跟 AI 说「把右上那个按钮往左挪一丢丢、别盖住旁边文字」，特别容易抽卡改错盒子。\n\n看动图里怎么做：功能做到一半发现按钮挤在一起，直接截下眼前的页面图、用红框圈出挤住的位置，顺手补一句人话「按红框把这两个按钮对齐到右端」，直接贴回原本写功能的对话。",
        "【操作提示｜扫过下方两张小对比卡】\n\n第 1 章我们学过开局拿别人的参考图照着画；这招则是做到一半截你自己正在跑的半成品现场救偏。你不用去翻源码背样式类名，一张带框的真截图往往比写三段位置描述准十倍。"
      ],
      "teaching": [
        {
          "title": "录制降级预案",
          "text": "若录制环境不方便直接贴图改页面，从现场演示拿掉改用口播加动图说明，绝不临时换没测试过的替代流程"
        }
      ],
      "source": "index.html#p44",
      "seconds": 60
    },
    {
      "id": "p45",
      "segment": "高频卡点招数",
      "label": "规格越攒越多写不出 Prompt，怎么办",
      "title": "规格越攒越多写不出 Prompt，怎么办？",
      "lead": "别硬着头皮一次性把十页文档塞进一条指令：拆成「只读参谋问清整理 → 人 30 秒拍板 → 干净新会话执行」三步",
      "html": "<div class=\"ch5-dual-lane\"><div class=\"ch5-lane-panel\" data-role=\"ctx\" data-reveal=\"0\"><div class=\"p-head\"><h3 style=\"font-size:20px\">1. 只读参谋会话</h3><span class=\"p-tag\" data-role=\"ctx\">绝不改代码</span></div><div class=\"ch5-doc-chips\"><span class=\"ch5-doc-chip\">规格文档</span><span class=\"ch5-doc-chip\">不做清单</span><span class=\"ch5-doc-chip\">git status</span></div><p style=\"font-size:15.5px;margin:0\">把你的大白话想法发给它，让它自己去翻仓库文档与改动状态，帮你列清不能改的地方和要选的几道选择题</p><div class=\"ch5-noise-band\">翻文档、辨冲突、问分歧的<b>杂七杂八全留在这个窗口</b>，绝不污染执行会话</div></div><div class=\"ch5-lane-gate\" data-reveal=\"1\"><span class=\"p-tag\" data-role=\"us\" style=\"align-self:flex-start\">2. 人花 30 秒拍板</span><div style=\"display:flex;flex-direction:column;gap:5px;font-size:15px;color:#243042\"><div><b>✓</b> 禁区和不做清单漏没漏</div><div><b>✓</b> 未定项没被 AI 擅自替你猜</div><div><b>✓</b> 验收标准是真命令或页面现象</div></div><div style=\"display:flex;align-items:center;justify-content:center;gap:4px;font-size:14px;font-weight:700;color:#11652F\"><span>拿到干净短 Prompt</span><svg class=\"ch5-flow-svg\" viewBox=\"0 0 32 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p45-go\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#15803D\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.14s\" d=\"M 2 11 L 24 11\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p45-go)\"/></svg></div></div><div class=\"ch5-lane-panel\" data-role=\"ok\" data-reveal=\"2\"><div class=\"p-head\"><h3 style=\"font-size:20px\">3. 干净执行会话</h3><span class=\"p-tag\" data-role=\"ok\">新会话写代码</span></div><div class=\"ch5-miss-chips\" style=\"margin-top:0\"><span>目标一句话</span><span>明确禁区</span><span>实测验收</span></div><p style=\"font-size:15.5px;margin:0\">另开一个全新干净对话，只发审好的短 Prompt，把全部精力留给精准改代码</p><div class=\"ch5-noise-band\" style=\"border-color:#15803D;color:#11652F\"><b>动手效率最高：</b>不带前半程翻文档的杂音，一轮改对</div></div></div><div class=\"ch5-foot-dock\" data-reveal=\"2\"><div class=\"p-bar is-light\">把「凑一条长 Prompt」拆成<b>只读问清楚 + 人审 30 秒 + 新会话直接做</b></div><details class=\"p-pop\"><summary>查看参谋开场白</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>只读参谋 Agent 开场白参考（现场可直接复制发送）</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><p style=\"margin:0 0 8px\">遇到规则记不住、不想硬啃长文档时，新开一条只读会话发送下面模板</p><div class=\"p-code\"><div class=\"p-code-head\"><span>只读参谋开场白模板</span><span>绝不动代码 · 只理清规则与起草指令</span></div><pre style=\"white-space:pre-wrap;font-size:15px;line-height:1.55\">只读调研，不要修改任何代码或文件。\n\n我想做这件事：&lt;用大白话写你的需求或卡住的地方&gt;\n\n请先通读 docs/specs/ 下的相关文档和当前 git status，再按下面三步输出：\n1. 5 行以内列出和这件事相关的已有规则、不做清单与绝对不能改的文件\n2. 如果发现 1–2 个文档没写清或需要我拍板的点，用选择题列出来等我确认\n3. 等我确认后，帮我起草一段可直接发给「干净新会话」的短 Prompt（包含入口路径、禁区、不做清单与验收命令）</pre></div></div></details></div>",
      "steps": [
        "第一步：让只读参谋替你翻文档并提问",
        "第二步：人花 30 秒拍板核对三项要点",
        "第三步：拿定稿短指令另开干净新会话去改代码"
      ],
      "script": [
        "【操作提示｜先点亮左边第 1 栏：只读参谋会话】\n\n第四招最省心，也特别多人问：大项目里文档好几份、禁区又长，干脆记不住写不出一条干净 Prompt 怎么办？\n\n把它拆两半。先新开一个「只读参谋会话」，绝不让它改代码。把你想做的大白话想法发过去，让它自己去翻 docs/specs 和 git status，把要注意的禁区和没定的选择题整理出来。",
        "【操作提示｜点亮中间第 2 栏：人花 30 秒拍板】\n\n接着人只需要花 30 秒看它整理的清单，打三个勾：禁区漏没漏、拿不准的地方有没有自己乱拍板、验收是不是可验证的命令或页面现象。",
        "【操作提示｜点亮右边第 3 栏：干净新会话直接改代码，并提及开场白弹窗】\n\n拍板完让它起草成几句干净的短指令，拿着这段短指令另开一条全新的干净会话直接去改代码。前半程翻文档、问分歧的杂音一点都不带过去，执行效率特别稳。点击下面「查看参谋开场白」就有现成模板可以直接拿走。"
      ],
      "teaching": [
        {
          "title": "演示边界",
          "text": "只读参谋会话绝不准顺手修改生产代码；草稿拿到后必须由人先确认禁区再发给执行会话"
        }
      ],
      "source": "index.html#p45",
      "seconds": 90
    },
    {
      "id": "p45a",
      "segment": "高频卡点招数",
      "layout": "evidence-scene",
      "label": "官方一手建议：先让模型提问定规格，再新开会话写代码",
      "title": "先访谈出 SPEC，再开新会话去写",
      "lead": "工具官方早就把这种拆法写进最佳实践：想法还没理顺时先让 AI 用选择题逼你把范围说透、生成 SPEC.md；规格一出来就果断新开干净会话去写",
      "html": "<div class=\"p-shot\" style=\"--shot-h:175px\" data-reveal=\"0\">  <div class=\"p-page\">    <div class=\"p-page-bar\"><i></i><i></i><i></i>code.claude.com · Anthropic · 官方最佳实践</div>    <img src=\"external/anthropic-interview-fresh-session.png\" alt=\"Anthropic 官方最佳实践建议先让 AI 采访出 SPEC.md 再开全新会话照着实现的原文截图\">  </div>  <p class=\"p-shot-note\">一句话记死：把「问清楚需求」和「真正动手写代码」拆成两个前后独立的会话，写代码的会话天生就干干净净</p></div>",
      "refs": [
        {
          "kind": "live",
          "group": "官方文档",
          "text": "Anthropic Claude Code 最佳实践（先访谈定规格，再开新会话写代码）",
          "url": "https://code.claude.com/docs/en/best-practices"
        }
      ],
      "steps": [
        "看 Anthropic 官方原话：先聊清楚定出 SPEC.md，再开全新干净会话去干活"
      ],
      "script": [
        "【操作提示｜展示 Anthropic 官方最佳实践原文截图】\n\n这套拆成两个会话的做法，Anthropic 官方在 Claude Code 最佳实践里同样重点推荐过。\n\n原文说得非常直白：需求还没想透时，先让 AI 像采访一样用选择题追问你、直到写成 SPEC.md；一旦规格写好，立刻新开一个干净会话去照着写代码，这样动手时既轻装上阵，又有明确的完成标准。"
      ],
      "teaching": [],
      "source": "index.html#p45a",
      "seconds": 30
    },
    {
      "id": "p46",
      "segment": "中场复盘",
      "label": "学完前 5 章，在真实大项目里能做什么？还缺什么",
      "title": "学完前 5 章，在真实大项目里能做什么？还缺什么？",
      "lead": "做一次实事求是的能力校准：前 5 章已经打通「陌生中型仓库单人可控改功能」，后面 6–9 章补上长程框架和自动化护栏",
      "html": "<div class=\"ch5-stairs-wrap\"><div class=\"p-stairs\" style=\"--n:3;--rise:36px\"><div class=\"p-stair\" style=\"--i:0\" data-reveal=\"0\"><div class=\"p-box is-soft\" data-role=\"ctx\" style=\"padding:12px 16px\"><span class=\"p-tag\" data-role=\"ctx\">1–3 章 · 起步台阶</span><h3 style=\"margin:6px 0 4px;font-size:21px\">从零做出小产品</h3><p style=\"font-size:16px\">从个人主页、小游戏起手，用 Vibe Coding 边看边改并做成可发布的单人小应用</p></div></div><div class=\"p-stair\" style=\"--i:1\" data-reveal=\"1\"><span class=\"p-here\">今天你站在这里</span><div class=\"p-box\" data-role=\"us\" style=\"padding:12px 16px\"><span class=\"p-tag\" data-role=\"us\">4–5 章 · 当前能力</span><h3 style=\"margin:6px 0 4px;font-size:21px\">在陌生中型仓库里稳稳加功能</h3><p style=\"font-size:16px\">先读懂项目，再靠五层规格、不做清单、分层 Review 和检查点退回，不改坏原有页面</p></div></div><div class=\"p-stair\" style=\"--i:2\" data-reveal=\"2\"><div class=\"p-box\" data-role=\"tool\" style=\"padding:12px 16px\"><span class=\"p-tag\" data-role=\"tool\">6–9 章 · 后面要补的两块</span><h3 style=\"margin:6px 0 4px;font-size:21px\">大项目框架与自动护栏（Harness）</h3><p style=\"font-size:16px\">第 6 章上 GSD 框架管住长变更与自动验收；7–9 章建代码地图、Worktree 与全自动门禁</p></div></div><div class=\"p-base p-bar\" data-reveal=\"2\">做大项目靠的不是写一句万能长 Prompt，而是<b>「模块隔离 + 清楚清单 + 分层 Review + 自动护栏」</b>一层层叠出来</div></div></div>",
      "steps": [
        "1–3 章台阶：从零写出小产品",
        "4–5 章现在的位置：在陌生仓库里稳稳加功能",
        "6–9 章后续拼图：工程框架与全自动护栏"
      ],
      "script": [
        "【操作提示｜先点亮最低一级台阶：1–3 章】\n\n四个招数带完了，临近结尾一起站高一层校准下能力进度。1 到 3 章你拿到的是从零做小产品的本领，个人页、工具网页、小游戏都能自己聊出来。",
        "【操作提示｜点亮中间高光台阶「今天你站在这里」：4–5 章】\n\n走到今天的 4 到 5 章，你跨过了一道很关键的门槛——已经能进一个陌生的中型开源仓库，在不改坏老代码的前提下，按规格、不做清单、分层审查和检查点止损，稳稳往里加功能。",
        "【操作提示｜点亮最高一级台阶：6–9 章】\n\n至于为什么还不够支撑超大型多人项目，差的两块拼图就是 6 到 9 章要补的：第 6 章用 GSD 框架接管长流程与自动验收，7 到 9 章把仓库地图、多分支 Worktree 和项目自动护栏真正建起来。"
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
      "lead": "带走这章最实用的两条底线和 4 个日常招数；紧接着拿 5.4 做完的 JSON Diff 成品稳稳进第 6 章",
      "html": "<div class=\"ch5-p20-top\"><div class=\"ch5-p20-pin\" data-reveal=\"0\"><div class=\"ch5-takeaway-card\" data-role=\"us\"><span class=\"ch5-takeaway-pin\">第 5 章 · 核心习惯</span><p>不做清单挡抽卡，连歪两次退回检查点，大改动用四层漏斗过一遍</p></div></div><div class=\"ch5-p20-exits\" data-reveal=\"1\"><h3>随身带走的 4 个救场招数</h3><ul class=\"p-exits\"><li class=\"is-pass\"><code>/side /btw</code> 另开旁枝问报错，不让废话占满主会话</li><li class=\"is-fix\"><code>/fork</code> 开支线试另一条写法，试歪直接丢、主干全不乱</li><li class=\"is-point\">半成品截图画红框改界面；忘清规格时开只读参谋整理短指令</li><li class=\"is-stop\"><code>/review</code> 当第一道筛子再用三要素验真；<code>/memories</code> 不能代替仓库文档</li></ul></div></div><div class=\"ch5-route-box\" data-reveal=\"2\"><div class=\"ch5-route-label\"><span class=\"p-tag\" data-role=\"ok\">交接出口 · 下一站</span><span>5.5 不加考题 · 直接拿 5.4 做完的完整成品进第 6 章</span></div><div class=\"ch5-route-flow\"><div class=\"ch5-route-node is-done\" data-role=\"ctx\"><div class=\"ch5-route-head\"><span class=\"ch5-route-num\">5.4 成品</span><strong>JSON Diff + Review</strong></div><p>5.4 已经过完整套验收并提交了干净的本地检查点</p></div><div class=\"ch5-route-arrow\" aria-hidden=\"true\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 44 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p47-1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#9C8B66\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.10s\" d=\"M 2 11 L 36 11\" fill=\"none\" stroke=\"#9C8B66\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p47-1)\"/></svg></div><div class=\"ch5-route-node is-now\" data-role=\"tool\"><div class=\"ch5-route-head\"><span class=\"ch5-route-num\">第 6 章</span><strong>框架 GSD 接管</strong></div><p>把过去靠人手盯规格、跑检验的繁琐动作交给框架自动管理</p></div><div class=\"ch5-route-arrow\" aria-hidden=\"true\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 44 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p47-2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#9C8B66\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.22s\" d=\"M 2 11 L 36 11\" fill=\"none\" stroke=\"#9C8B66\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p47-2)\"/></svg></div><div class=\"ch5-route-node is-done\" data-role=\"ok\"><div class=\"ch5-route-head\"><span class=\"ch5-route-num\">首战练习</span><strong>产品规则变更 CR-01</strong></div><p>在一次真实的产品变更和二次验收里检验整套方法</p></div></div></div>",
      "steps": [
        "第 5 章最核心的两条习惯",
        "随身带走的 4 个卡点小招数",
        "带着完整成品进入第 6 章 GSD 框架"
      ],
      "script": [
        "【操作提示｜聚焦左边心法便利贴】\n\n离开第 5 章之前，把最顶用的核心习惯再默念一遍：靠不做清单挡住模型乱加戏，连歪两次果断退回检查点重开，大改动按四层漏斗筛一遍。",
        "【操作提示｜扫过右侧 4 个救场招数清单】\n\n顺手再带好 4 个小招数：/side 隔墙问报错、/fork 分叉试错、半成品截图改界面、只读参谋整理出干净短指令；再顺嘴提一句，/review 当初筛可以但必须拿 5.4 三要素验真，记忆功能 /memories 也永远代替不了仓库文档。",
        "【操作提示｜沿着底下箭线引出第 6 章】\n\n带上 5.4 验收完的整套 JSON Diff 成品和检查点，下一站第 6 章我们就把人工盯规格、盯测试这些累活交给 GSD 框架来接手，直接挑战第一场产品规则变更 CR-01。"
      ],
      "teaching": [
        {
          "title": "收尾口播提醒",
          "text": "口播最后顺便提一句：平时配合 /diff 跑一跑内置 /review 当初筛很好用，但真假依然按 5.4 的三要素核实；/memories 只作轻量备忘，不能代替仓库正文文档"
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
      "seconds": 330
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
