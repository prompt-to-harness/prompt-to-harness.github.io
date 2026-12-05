window.lesson = {
  "title": "做着做着卡住了，还有哪些招数可以带走",
  "chapter": "第 5 章 · SDD",
  "section": "05.05",
  "summary": "前四节交卷后，只看不跟做：借 TASK-01～TASK-04 真实开发卡点，在独立副本上演示 /side（/btw）、/fork、截 /diff 半成品改 UI，以及如何用只读参谋 session 组织好正式 session 要用的 Prompt",
  "prep": [
    "准备基于 5.1–5.4 节点的独立临时演示副本（绝不动 5.4 已验收的 JSON Diff 交付分支）",
    "按录制版本的 Codex CLI / 可选 Codex App 提前核验 /side（或 /btw）与 /fork 的实际入口，并启动 pnpm dev:www 备好 localhost:3000/diff 页面",
    "备好「参谋 session 组织正式 Prompt」演示：一条只读会话可读取 docs/specs/ 与 git status（不改代码），另备一条全新空白会话作为正式 session"
  ],
  "scenes": [
    {
      "id": "p41",
      "segment": "开篇",
      "label": "做着做着卡住了，还有哪些招数可以带走",
      "title": "卡住了，还有哪些招数？",
      "lead": "前四节已交卷，只看不跟做：借 TASK-01～TASK-04 的真实卡点，带走 4 个实战招数",
      "html": "<ol class=\"p-map\"><li class=\"is-done\"><b>5.1</b>差异模型</li><li class=\"is-done\"><b>5.2</b>合并图</li><li class=\"is-done\"><b>5.3</b>双输入</li><li class=\"is-done\"><b>5.4</b>整体验收</li><li class=\"is-now\"><b>5.5</b>可带走的招数</li></ol><div class=\"ch5-cover-grid\"><div class=\"p-box is-soft\" data-role=\"ctx\" data-reveal=\"1\"><span class=\"p-tag\" data-role=\"ctx\">5.1–5.4 已交卷</span><h3>TASK-01～TASK-04 全部完成并验收</h3><p>差异模型、合并图、/diff 双输入与整体验收已留好检查点；CR-01 留给第 6 章，这一节不动交付分支、不再写新功能</p></div><div class=\"ch5-cover-arrow\" data-reveal=\"2\" aria-hidden=\"true\"><svg viewBox=\"0 0 46 22\" width=\"46\" height=\"22\"><defs><marker id=\"ch5-cov-arr-5\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#243042\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.08s\" d=\"M 3 11 L 37 11\" fill=\"none\" stroke=\"#243042\" stroke-width=\"3\" stroke-linecap=\"round\" marker-end=\"url(#ch5-cov-arr-5)\"/></svg></div><div class=\"p-box\" data-role=\"us\" data-reveal=\"2\"><span class=\"p-tag\" data-role=\"us\">5.5 只看不跟做（不设考题）</span><ul class=\"ch5-mini-list\"><li>借 TASK-01～TASK-04 卡点实演 3 招：<code>/side</code>（<code>/btw</code>）旁枝问报错、<code>/fork</code> 分叉试写法、截 <code>/diff</code> 半成品画面改 UI</li><li>再演 1 套双会话工作法：如何用只读「参谋 session」理清规范并组织好「正式 session」要用的 Prompt</li></ul></div></div>",
      "steps": [
        "本章位置",
        "5.1–5.4 留下的完整起点",
        "这节 4 个实战招数的定位"
      ],
      "script": [
        "【操作提示｜停在 5.5 封面页，给出轻松收尾基调】\n\n前四节已经把 TASK-01 到 TASK-04 的开发、分层 Review 和整章验收全部走完了。\n\n最后一节 5.5 不动 5.4 的交付分支，也不再写新功能、不设任何考题。我们借前四节开发过程中的真实卡点，在独立演示副本上带你实操四个非常趁手的招数。",
        "【操作提示｜聚焦左边「5.1–5.4 已交卷」卡】\n\n从 5.4 带过来的已经是一套检验完毕、留好本地检查点的完整成品。第 6 章要碰的产品变更 CR-01 留给下一章，这一节我们专心把工具手顺和提问方式练熟。",
        "【操作提示｜展开右侧两条主线目标】\n\n一共两块演示：第一，借 TASK-01 到 TASK-04 的真实卡点演练三个日常救场动作——旁枝提问、分叉试错和半成品截图改界面；第二，单独演练怎么用只读的参谋 session，把正式 session 要用的 Prompt 组织干净。"
      ],
      "teaching": [
        {
          "title": "节奏与定位",
          "text": "这节用独立演示副本借前四节任务场景做实战演练，不当命令百科念，不改动 5.4 交付分支，也不设随堂练习、测试题或第 6 章考核"
        }
      ],
      "source": "index.html#p41",
      "seconds": 90
    },
    {
      "id": "p42",
      "segment": "实战招数演示",
      "label": "卡在局部小报错，怎么不把主会话搞乱",
      "title": "卡在局部小报错，怎么不把主会话搞乱？",
      "lead": "对比两条主会话历史：直接塞进去会冲乱开头约束，用 /side（/btw）隔开则主线零污染",
      "html": "<div class=\"p-pair\" style=\"align-items:stretch\"><div class=\"p-box\" data-role=\"gate\" data-reveal=\"0\" style=\"padding:11px 14px;display:flex;flex-direction:column;gap:8px\"><div class=\"p-head\"><h3 style=\"font-size:20px\">直接塞回主会话</h3><span class=\"p-tag\" data-role=\"gate\">上下文被冲乱</span></div><div style=\"display:flex;flex-direction:column;gap:7px;font-size:15px;line-height:1.38\"><div style=\"padding:6px 10px;border-radius:7px;background:#F6F4EE;border:1px solid #CFCAC0\"><b>第 1 轮：</b><code>TASK-03</code> 目标 + 6 文件禁区（开头规则）</div><div style=\"padding:7px 10px;border-radius:7px;background:#FCE6DD;border:1.5px dashed #D9481C;color:#8E2C0C\"><b>第 2–8 轮（插曲）：</b>问 TS 报错 → 试改 → 查 API → 再追问，7 轮排错塞满历史</div><div style=\"padding:6px 10px;border-radius:7px;background:#F6F4EE;border:1px solid #CFCAC0\"><b>第 9 轮：</b>接着写 <code>useDiff.ts</code> → <b style=\"color:#A8350F\">开头约束被挤远，AI 容易忘规矩</b></div></div></div><div class=\"p-join\" data-reveal=\"1\"><b>VS</b><span>同一卡点</span></div><div class=\"p-box\" data-role=\"ok\" data-reveal=\"1\" style=\"padding:11px 14px;display:flex;flex-direction:column;justify-content:space-between;gap:8px\"><div class=\"p-head\"><h3 style=\"font-size:20px\">用 /side（/btw）隔开</h3><span class=\"p-tag\" data-role=\"ok\">主线零污染</span></div><div style=\"display:flex;flex-direction:column;gap:7px;font-size:15px;line-height:1.38\"><div style=\"padding:6px 10px;border-radius:7px;background:#F6F4EE;border:1px solid #CFCAC0\"><b>第 1 轮：</b><code>TASK-03</code> 目标 + 6 文件禁区（开头规则）</div><div style=\"padding:6px 10px;border-radius:7px;background:#F2FBF4;border:1px solid #86EFAC\"><b>第 2 轮：</b>接着写 <code>useDiff.ts</code> → <b style=\"color:#11652F\">开头约束紧贴眼前</b></div></div><div style=\"padding:7px 10px;border-radius:8px;border:1.5px dashed #15803D;background:#F2FBF4;font-size:14.5px;line-height:1.4;color:#11652F\"><b>/side · /btw 临时旁枝：</b>把 TS 报错拿到旁边问明白，拿走答案直接关闭，一句话不写进主线历史</div></div></div><div class=\"p-bar\" data-reveal=\"2\" style=\"padding:7px 16px;font-size:18px\">核心不是背命令，而是<b>别让十轮零碎排错写进主会话历史，把开头约束挤出注意力</b></div>",
      "steps": [
        "先看反面：把局部报错塞回主会话会怎么冲乱上下文",
        "再看正面：切 Codex 演示 /side 或 /btw 旁枝问完即退",
        "记住核心机制：不让零碎排错写进主线历史"
      ],
      "script": [
        "【操作提示｜先只展开左栏「直接塞回主会话」消息栈】\n\n第一招专治「主线正推着功能，突然被一个局部小报错打断」。比如在 5.3 做 TASK-03 时，主会话第 1 轮好不容易铺好了 useDiff 目标和 6 文件禁区。写到一半冒出一个局部 TypeScript 类型疑问，如果直接塞回主对话连追七轮，主会话历史立刻被大量排错塞满，第 9 轮接着写功能时，开头那些规矩就被挤得老远，AI 很容易忘。",
        "【操作提示｜展开右栏「用 /side（/btw）隔开」，随即切演示副本实操】\n\n【切换｜Codex 演示副本】\n\n换成 /btw（或桌面端的 /side）：我们在演示副本里另开一句旁枝，把那个局部类型疑问直接问掉；拿到答案后收起旁枝，再看主会话历史。\n\n【切换｜课件】\n\n看右栏的结果：主会话里只有第 1 轮规则紧贴着第 2 轮实现，下面那张旁枝小纸条问完即关，一句话都不写进主线历史。",
        "【操作提示｜落到底部总结条】\n\n记住这招最值钱的不是背命令拼写，而是别让十轮零碎排错写进主会话历史，护住你开头写死的范围与禁区。"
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
          "text": "按录制版本提前核对 /side（或 CLI 里 /btw）的实际入口与交互，只展示不写回主线历史这一核心现象，不在独立副本之外改动第 5 章分支"
        }
      ],
      "source": "index.html#p42",
      "seconds": 90
    },
    {
      "id": "p43",
      "segment": "实战招数演示",
      "label": "拿不准两种写法，怎么低成本平行试错",
      "title": "拿不准两种写法，怎么低成本平行试错？",
      "lead": "借 TASK-02 / TASK-03 拿不准两种实现时，用 /fork 复制对话试写法 B，记住它只隔离对话历史",
      "html": "<div class=\"ch5-fork-stage\"><div class=\"p-box\" data-role=\"us\" data-reveal=\"0\" style=\"padding:14px 16px;display:flex;flex-direction:column;justify-content:center\"><span class=\"p-tag\" data-role=\"us\">主干上下文</span><h3 style=\"margin:8px 0 6px;font-size:21px\">TASK-02 / TASK-03 已铺十几轮背景</h3><p style=\"font-size:17px\">想试另一种实现写法，但不想在原对话里来回推翻、把前面铺好的上下文弄乱</p></div><div style=\"display:flex;align-items:center;justify-content:center\" data-reveal=\"1\" aria-hidden=\"true\"><svg width=\"64\" height=\"176\" viewBox=\"0 0 64 176\"><path class=\"ch5-draw-unit\" pathLength=\"1\" d=\"M2 88h22c14 0 14-46 30-46h4\" fill=\"none\" stroke=\"#6D28D9\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><path d=\"M53 36l9 6-9 6z\" fill=\"#6D28D9\"/><path class=\"ch5-draw-unit\" pathLength=\"1\" d=\"M2 88h22c14 0 14 46 30 46h4\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><path d=\"M53 128l9 6-9 6z\" fill=\"#15803D\"/></svg></div><div style=\"display:flex;flex-direction:column;justify-content:center;gap:12px\"><div class=\"p-box\" data-role=\"agent\" data-reveal=\"1\" style=\"padding:11px 16px\"><div class=\"p-head\"><h3 style=\"font-size:21px\">实验支线：/fork 复制对话试写法 B</h3><span class=\"p-tag\" data-role=\"agent\">/fork 复制</span></div><p style=\"font-size:16.5px\">继承当前上下文另开一条支线放手试；试歪了直接关掉对话，不污染原对话记录</p></div><div class=\"p-box is-soft\" data-role=\"ok\" data-reveal=\"2\" style=\"padding:11px 16px\"><div class=\"p-head\"><h3 style=\"font-size:21px\">原对话主干：对话历史留在原地</h3><span class=\"p-tag\" data-role=\"ok\">随时切回</span></div><p style=\"font-size:16.5px\">不采纳支线时随时切回原会话继续推进，前面铺好的规范与思路全都干净在场</p></div></div></div><div class=\"p-bar is-light\" data-reveal=\"2\">划清两层隔离：<code>/fork</code> 只隔离<b>对话历史</b>；若支线改了本地代码，丢弃时仍需 Git 回退——多目录文件隔离的 <code>/worktree</code> 留到第 7 章细讲</div>",
      "steps": [
        "借 TASK-02 / TASK-03 看拿不准两种写法的卡点",
        "切 Codex 演示 /fork 复制对话支线试另一种写法",
        "划清边界：/fork 隔离对话历史，代码回退靠 Git 或第 7 章 /worktree"
      ],
      "script": [
        "【操作提示｜先看左边「主干上下文」框】\n\n第二招叫平行试错。比如在 TASK-02 做合并图或 TASK-03 接状态时，当前对话已经铺了十几轮背景，突然拿不准写法 A 还是写法 B 更合适。如果直接原地推翻试一轮，试歪之后整段干净的主对话就混了一堆废尝试。",
        "【操作提示｜点亮中间分叉箭线和 /fork 支线，随后切到演示副本实操】\n\n【切换｜Codex 演示副本】\n\n这里我们在演示副本里输入 /fork，把当前铺好背景的对话复制出一条实验支线，在支线里放手试写法 B；同时可以看到原来的主干对话依然完整留在列表里，随时能切回去。\n\n【切换｜课件】\n\n这就是画面右边展示的「实验支线」和「原对话主干」两条线。",
        "【操作提示｜点亮底部边界提示条，重点讲清两层隔离】\n\n一定要把边界划清：/fork 复制并隔离的是「对话历史」。如果支线只是讨论思路，不想用直接关掉就行；但如果支线已经在本地工作区改了文件，丢弃这条试错线时，代码改动不会自动消失，仍要靠 Git 检查点回退。至于连磁盘目录也一并隔开的 /worktree，留到第 7 章正课专门展开。"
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
          "title": "工程事实与课程边界",
          "text": "务必向学员说清：/fork 复制并隔离的是对话上下文，不等于自动隔离磁盘文件；同目录支线改坏代码时靠 Git 检查点回退，多目录隔离的 /worktree 留到第 7 章正课"
        }
      ],
      "source": "index.html#p43",
      "seconds": 90
    },
    {
      "id": "p44",
      "segment": "实战招数演示",
      "label": "调界面嘴说越调越歪，怎么按眼前画面直接改",
      "title": "调界面嘴说越调越歪，怎么按眼前画面直接改？",
      "lead": "借 TASK-04 调 /diff 顶栏与开关挤压，直接截半成品画框贴回对话改对齐",
      "html": "<div class=\"p-page\" data-reveal=\"0\">  <div class=\"p-page-bar\"><i></i><i></i><i></i>localhost:3000/diff · TASK-04 界面半成品（问题框出）</div>  <div class=\"ch5-mock-ui\">    <div class=\"ch5-mock-ring\">      <span>顶栏挤压：<code>3 处差异</code> 摘要条与 <code>只看变化</code> 开关重叠遮挡</span>      <span class=\"p-tag\" data-role=\"gate\">红框圈出贴回对话</span>    </div>    <div class=\"ch5-mock-pane\"><b>Before JSON</b><br>{ \"user\": { \"age\": 20 }, \"active\": true }</div>    <div class=\"ch5-mock-pane\"><b>After JSON</b><br>{ \"user\": { \"age\": 21 }, \"role\": \"student\" }</div>  </div></div><div class=\"p-bar\" data-reveal=\"1\" style=\"padding:8px 16px;font-size:18px\">贴图配 1 句人话：<b>“按红框把摘要条和「只看变化」开关拆成两行对齐”</b></div><div class=\"ch5-2col\" style=\"display:grid;grid-template-columns:1fr 1fr;gap:12px\" data-reveal=\"2\"><div class=\"p-box is-soft\" data-role=\"ctx\" style=\"padding:9px 14px\"><p style=\"font-size:15.5px;line-height:1.4\"><b>跟第 1 章的区别：</b>第 1 章是开局拿外部参考图照着写；这招是做到一半截<b>你自己刚跑起来的半成品画面</b>现场微调</p></div><div class=\"p-box\" data-role=\"ok\" style=\"padding:9px 14px\"><p style=\"font-size:15.5px;line-height:1.4\"><b>一图顶十句：</b>不用去背样式类名，圈出遮挡或挤在一起的区域贴回去，往往比写三段描述准十倍</p></div></div>",
      "steps": [
        "借 TASK-04 /diff 页面看嘴说调界面为什么越调越歪",
        "切浏览器与 Codex 演示截半成品画红框贴回对话改对齐",
        "对照第 1 章参考图：这招专治做到一半的半成品微调"
      ],
      "script": [
        "【操作提示｜停在 TASK-04 界面半成品卡片上】\n\n第三招专治调界面。在 TASK-04 补 /diff 顶栏时，经常会遇到「3 处差异」摘要条和「只看变化」开关挤在一起。如果靠嘴跟 AI 说「把右边那个开关往左挪一点、别压到摘要」，模型很容易猜错盒子，越调越歪。",
        "【操作提示｜先切浏览器截半成品并框出问题，再切 Codex 贴图修改】\n\n【切换｜浏览器 localhost:3000/diff】\n\n像这样直接在浏览器里把眼前的半成品页面截张图，拿红框圈出挤压遮挡的那一块。\n\n【切换｜Codex 演示副本】\n\n把带红框的截图直接贴回正在推进 TASK-04 的对话里，配上一句人话：「按红框把摘要条和『只看变化』开关拆成两行对齐」。不需要背 CSS 类名，画面位置清清楚楚。\n\n【切换｜课件】\n\n回到页面可以看到，关键就是把问题区域直接指给它看。",
        "【操作提示｜扫过下方两张小对比卡】\n\n和第 1 章的区别也要分清：第 1 章是开局拿别人的参考图照着做；这招则是功能做到一半时，截你自己刚跑起来的半成品画面现场微调。一张带框的真截图，往往比写三段位置描述准十倍。"
      ],
      "teaching": [
        {
          "title": "录制降级预案",
          "text": "按录制版本提前验证图片贴入对话能力；若受限于环境不便贴图，取消现场贴图动作，保留页面示例与口播说明即可"
        }
      ],
      "source": "index.html#p44",
      "seconds": 90
    },
    {
      "id": "p45",
      "segment": "实战招数演示",
      "label": "怎样用参谋 session 组织好正式 session 的 Prompt",
      "title": "怎样用参谋 session 组织好正式 Prompt？",
      "lead": "先让只读参谋 session 翻规范理清边界、人审 30 秒拍板，再把定稿 Prompt 发给干净的正式 session",
      "html": "<div class=\"ch5-dual-lane\"><div class=\"ch5-lane-panel\" data-role=\"ctx\" data-reveal=\"0\"><div class=\"p-head\"><h3 style=\"font-size:20px\">1. 参谋 session</h3><span class=\"p-tag\" data-role=\"ctx\">只读不改代码</span></div><div class=\"ch5-doc-chips\"><span class=\"ch5-doc-chip\">SPEC / AC / TASKS</span><span class=\"ch5-doc-chip\">6 文件禁区</span><span class=\"ch5-doc-chip\">git status</span></div><p style=\"font-size:15.5px;margin:0\">把大白话目标发给参谋，让它通读规范与现状、列清禁区和 1–2 道待拍板选择题，直接起草正式 Prompt</p><div class=\"ch5-noise-band\">翻文档、辨冲突、反复追问的<b>杂音全留在参谋 session</b></div></div><div class=\"ch5-lane-gate\" data-reveal=\"1\"><span class=\"p-tag\" data-role=\"us\" style=\"align-self:flex-start\">2. 人花 30 秒拍板</span><div style=\"display:flex;flex-direction:column;gap:5px;font-size:15px;color:#243042\"><div><b>✓</b> 范围与 6 文件禁区漏没漏</div><div><b>✓</b> 未定项与不做清单没被 AI 猜</div><div><b>✓</b> 验收命令和反例具体可跑</div></div><div style=\"display:flex;align-items:center;justify-content:center;gap:4px;font-size:14px;font-weight:700;color:#11652F\"><span>定稿干净短 Prompt</span><svg class=\"ch5-flow-svg\" viewBox=\"0 0 32 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p45-go\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#15803D\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.14s\" d=\"M 2 11 L 24 11\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p45-go)\"/></svg></div></div><div class=\"ch5-lane-panel\" data-role=\"ok\" data-reveal=\"2\"><div class=\"p-head\"><h3 style=\"font-size:20px\">3. 正式 session</h3><span class=\"p-tag\" data-role=\"ok\">全新干净会话</span></div><div class=\"ch5-miss-chips\" style=\"margin-top:0\"><span>目标一句话</span><span>禁区与不做清单</span><span>实测验收命令</span></div><p style=\"font-size:15.5px;margin:0\">把拍板定稿的短 Prompt 发给新开的正式 session 写代码，上下文一开局就干干净净</p><div class=\"ch5-noise-band\" style=\"border-color:#15803D;color:#11652F\"><b>对齐和动手彻底拆开：</b>不带前半程翻文档杂音，正式 session 改得最稳</div></div></div><div class=\"ch5-foot-dock\" data-reveal=\"2\"><div class=\"p-bar is-light\">把「硬凑长 Prompt」改成<b>参谋 session 组织草稿 + 人审 30 秒 + 正式 session 干净执行</b></div><details class=\"p-pop\"><summary>查看参谋开场白</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>参谋 session 开场白模板（可直接复制）</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><p style=\"margin:0 0 8px\">推进 TASK-04 这类约束多的任务前，先开一条只读参谋 session 发送下面模板</p><div class=\"p-code\"><div class=\"p-code-head\"><span>参谋 session 开场白模板</span><span>只读不改代码 · 专门组织正式 Prompt</span></div><pre style=\"white-space:pre-wrap;font-size:15px;line-height:1.55\">只读参谋，不要修改任何代码或文件。\n\n我准备在正式 session 里推进这件事：&lt;用大白话写本次任务，例如 TASK-04 补差异摘要与「只看变化」开关&gt;\n\n请先通读 docs/specs/（SPEC.md、ACCEPTANCE.md、TASKS.md）与当前 git status，再按下面三步输出：\n1. 5 行以内列出关联规则、6 个单输入禁区文件和本次不做清单\n2. 如有 1–2 处未写清或需要我拍板的边界与分歧，用选择题列出来等我确认\n3. 等我确认后，按「目标一句话 / 允许改动范围 / 禁区与不做清单 / 边界反例 / 验收命令」组织一段可直接复制发给「正式 session」的干净短 Prompt</pre></div></div></details></div>",
      "steps": [
        "切 Codex 演示参谋 session 翻规范、提选择题并起草 Prompt",
        "人花 30 秒核对禁区、未定项与验收标准并拍板",
        "复制定稿短 Prompt 发给全新正式 session（带看开场白弹窗）"
      ],
      "script": [
        "【操作提示｜先点亮左栏「1. 参谋 session」，再切到参谋会话实演】\n\n第四招最省心，也最常被用到：到了 TASK-04 这种规范文件多、禁区长、还要对照验收清单的任务，人脑硬记很容易漏规则，直接写出的 Prompt 往往又长又乱。\n\n【切换｜Codex 参谋 session】\n\n我们把一件事拆给两个前后接力的会话。先新开一条只读的「参谋 session」，叮嘱它绝不改代码，把大白话想法发过去，让它通读 docs/specs 和当前 git status，先帮你列出 6 个单输入禁区和不做清单，把没写清的分歧整理成一两道选择题，再替你起草正式 Prompt。\n\n【切换｜课件】\n\n像左栏画的这样，所有翻文档、辨冲突的杂音全留在参谋 session 里。",
        "【操作提示｜点亮中栏「2. 人花 30 秒拍板」】\n\n参谋交出草稿后，人不用从头自己写，只需要花 30 秒做三道把关：第一，允许范围和 6 个禁区文件漏没漏；第二，拿不准的未定项和不做清单有没有被 AI 擅自替你猜；第三，验收标准是不是具体可跑的命令或边界反例。",
        "【操作提示｜点亮右栏「3. 正式 session」并切到正式会话发出定稿 Prompt，最后回到课件带看开场白弹窗】\n\n【切换｜Codex 正式 session】\n\n拍板定稿之后，把参谋帮我们组织好的那段干净短 Prompt 复制过来，发给一条全新打开的「正式 session」去写代码。正式 session 从第一句起就只有明确目标、禁区和验收命令，一点前半程翻文档的杂音都不带。\n\n【切换｜课件】\n\n点击左下角「查看参谋开场白」，里面就是这套参谋 session 的开场白模板，可以直接拿去套用。"
      ],
      "teaching": [
        {
          "title": "演示边界",
          "text": "参谋 session 绝不顺手修改生产代码；起草出的正式 Prompt 必须先由人核对禁区与不做清单，再贴进正式 session"
        }
      ],
      "source": "index.html#p45",
      "seconds": 90
    },
    {
      "id": "p45a",
      "segment": "实战招数演示",
      "layout": "evidence-scene",
      "label": "官方一手建议：先让模型提问定规范，再新开会话写代码",
      "title": "先访谈出 SPEC，再开新会话去写",
      "lead": "先让 AI 追问定出 SPEC.md，再另开干净新会话写代码",
      "html": "<div class=\"p-shot\" style=\"--shot-h:175px\" data-reveal=\"0\">  <div class=\"p-page\">    <div class=\"p-page-bar\"><i></i><i></i><i></i>code.claude.com · Anthropic · 官方最佳实践</div>    <img src=\"external/anthropic-interview-fresh-session.png\" alt=\"Anthropic 官方最佳实践建议先让 AI 采访出 SPEC.md 再开全新会话照着实现的原文截图\">  </div>  <p class=\"p-shot-note\">底层原则完全一致：把「反复追问理清边界」和「真正动手写代码」拆成两个独立 session，写代码的会话天生干干净净</p></div>",
      "refs": [
        {
          "kind": "live",
          "group": "官方文档",
          "text": "Anthropic Claude Code 最佳实践（先访谈定规范，再开新会话写代码）",
          "url": "https://code.claude.com/docs/en/best-practices"
        }
      ],
      "steps": [
        "看 Anthropic 官方原话：先聊清楚定出 SPEC.md，再开全新干净会话去干活"
      ],
      "script": [
        "【操作提示｜展示 Anthropic 官方最佳实践原文截图】\n\n这套把「理清再动手」拆进两个会话的做法，Anthropic 官方在 Claude Code 最佳实践里同样重点推荐过。\n\n原文讲的是先让 AI 用选择题追问你、直到写成 SPEC.md，再另开一个全新会话照着实现；和我们今天用参谋 session 组织好正式 Prompt、再另开正式 session 写代码，底层原则完全一致——把反复对齐的讨论留在前一个会话，让写代码的会话天生干干净净。"
      ],
      "teaching": [],
      "source": "index.html#p45a",
      "seconds": 30
    },
    {
      "id": "p46",
      "segment": "小结",
      "label": "带着什么离开第 5 章",
      "title": "带着什么离开第 5 章？",
      "lead": "带走第 5 章的三条核心习惯与 4 个实战招数，拿着成品进第 6 章",
      "html": "<div class=\"ch5-p20-top\"><div class=\"ch5-p20-pin\" data-reveal=\"0\"><div class=\"ch5-takeaway-card\" data-role=\"us\"><span class=\"ch5-takeaway-pin\">第 5 章 · 三条核心习惯</span><p>不做清单挡抽卡，连歪两次退回检查点，大改动用四层漏斗过一遍</p></div></div><div class=\"ch5-p20-exits\" data-reveal=\"1\"><h3>随身带走的 4 个实战招数</h3><ul class=\"p-exits\"><li class=\"is-pass\"><code>/side /btw</code> 旁枝问局部报错，护住主会话目标与禁区</li><li class=\"is-fix\"><code>/fork</code> 复制对话试替代写法，改了文件仍靠 Git 或 <code>/worktree</code> 隔离</li><li class=\"is-point\">截 <code>/diff</code> 半成品画框贴回对话，按眼前画面直接改界面</li><li class=\"is-pass\">参谋 session 只读翻规范组织 Prompt，再发给干净正式 session 执行</li></ul></div></div><div class=\"ch5-route-box\" data-reveal=\"2\"><div class=\"ch5-route-label\"><span class=\"p-tag\" data-role=\"ok\">交接出口 · 下一站</span><span>5.5 不加考题 · 直接拿 5.4 做完的完整成品进第 6 章</span></div><div class=\"ch5-route-flow\"><div class=\"ch5-route-node is-done\" data-role=\"ctx\"><div class=\"ch5-route-head\"><span class=\"ch5-route-num\">5.4 成品</span><strong>JSON Diff + Review</strong></div><p>5.4 已经过完整套验收并提交了干净的本地检查点</p></div><div class=\"ch5-route-arrow\" aria-hidden=\"true\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 44 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p46-1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#9C8B66\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.10s\" d=\"M 2 11 L 36 11\" fill=\"none\" stroke=\"#9C8B66\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p46-1)\"/></svg></div><div class=\"ch5-route-node is-now\" data-role=\"tool\"><div class=\"ch5-route-head\"><span class=\"ch5-route-num\">第 6 章</span><strong>框架 GSD 接管</strong></div><p>把过去靠人手盯规范、跑检验的繁琐动作交给框架自动管理</p></div><div class=\"ch5-route-arrow\" aria-hidden=\"true\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 44 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p46-2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#9C8B66\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.22s\" d=\"M 2 11 L 36 11\" fill=\"none\" stroke=\"#9C8B66\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p46-2)\"/></svg></div><div class=\"ch5-route-node is-done\" data-role=\"ok\"><div class=\"ch5-route-head\"><span class=\"ch5-route-num\">首战练习</span><strong>产品规则变更 CR-01</strong></div><p>在一次真实的产品变更和二次验收里检验整套方法</p></div></div></div>",
      "steps": [
        "第 5 章最核心的三条习惯",
        "随身带走的 4 个实战招数",
        "带着 5.4 成品进入第 6 章 GSD 框架"
      ],
      "script": [
        "【操作提示｜聚焦左边心法便利贴】\n\n离开第 5 章之前，把这章最核心的三条习惯再念一遍：靠不做清单挡住模型乱加戏，连歪两次果断退回检查点，大改动用四层漏斗过一遍。",
        "【操作提示｜扫过右侧 4 个实战招数清单】\n\n今天演示的四个实战招数也一起带走：用 /side 或 /btw 旁枝问报错护住主线，用 /fork 复制对话试替代写法并记住磁盘回退仍靠 Git 或 /worktree，截 /diff 半成品画框改界面，以及用只读参谋 session 组织好 Prompt 再交给正式 session 执行。最后顺嘴补一句：平时配合 /diff 跑一跑内置 /review 当初筛很顺手，但真假依然按 5.4 的三要素核实；/memories 只能做轻量备忘，永远代替不了仓库里的正文规范。",
        "【操作提示｜沿着底下路线引出第 6 章】\n\n带上 5.4 验收完的整套 JSON Diff 成品和本地检查点，下一站第 6 章我们就把靠人手盯规范、跑检验的累活交给 GSD 框架来接管，直接上手第一场产品规则变更 CR-01。"
      ],
      "teaching": [
        {
          "title": "收尾口播提醒",
          "text": "口播最后顺便提一句：平时配合 /diff 跑一跑内置 /review 当初筛很好用，但真假依然按 5.4 的三要素核实；/memories 只作轻量备忘，不能代替仓库正文规范"
        }
      ],
      "source": "index.html#p46",
      "seconds": 90
    }
  ],
  "segments": [
    {
      "label": "开篇",
      "seconds": 90
    },
    {
      "label": "实战招数演示",
      "seconds": 390
    },
    {
      "label": "小结",
      "seconds": 90
    }
  ]
};
