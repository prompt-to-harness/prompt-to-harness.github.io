window.lesson = {
  "title": "做着做着卡住了，还有哪些招数可以带走",
  "chapter": "第 5 章 · SDD",
  "section": "05.05",
  "summary": "前四节交卷后，只看不跟做：借 5.1–5.4 真实开发与 Review 卡点，在独立副本上演示 /side（/btw）、/fork、截 /diff 半成品改 UI，以及如何用只读参谋 session 组织好正式 session 要用的 Prompt",
  "prep": [
    "准备基于 5.1–5.4 节点的独立临时演示副本（绝不动 5.4 已验收的 JSON Diff 交付分支）",
    "提前打开 5.4 整分支只读 AI Review 的已有会话（连续用于 p42 演示 /side 或 /btw 与 p43 演示 /fork），按录制版本核验入口，并启动 pnpm dev:www 备好 localhost:3000/diff 页面",
    "备好「参谋 session 组织正式 Prompt」演示：一条只读会话可读取 docs/specs/ 与 git status（不改代码），另备一条全新空白会话作为正式 session"
  ],
  "scenes": [
    {
      "id": "p41",
      "segment": "开篇",
      "label": "做着做着卡住了，还有哪些招数可以带走",
      "title": "卡住了，还有哪些招数？",
      "lead": "前四节已交卷，只看不跟做：借 5.1–5.4 的真实开发与 Review 卡点，带走 4 个实战招数",
      "html": "<ol class=\"p-map\"><li class=\"is-done\"><b>5.1</b>差异模型</li><li class=\"is-done\"><b>5.2</b>合并图</li><li class=\"is-done\"><b>5.3</b>双输入</li><li class=\"is-done\"><b>5.4</b>整体验收</li><li class=\"is-now\"><b>5.5</b>可带走的招数</li></ol><div class=\"ch5-cover-grid\"><div class=\"p-box is-soft\" data-role=\"ctx\" data-reveal=\"1\"><span class=\"p-tag\" data-role=\"ctx\">5.1–5.4 已交卷</span><h3>TASK-01～TASK-04 全部完成并验收</h3><p>差异模型、合并图、/diff 双输入与整体验收已留好检查点；CR-01 留给第 6 章，这一节不动交付分支、不再写新功能</p></div><div class=\"ch5-cover-arrow\" data-reveal=\"2\" aria-hidden=\"true\"><svg viewBox=\"0 0 46 22\" width=\"46\" height=\"22\"><defs><marker id=\"ch5-cov-arr-5\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#243042\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.08s\" d=\"M 3 11 L 37 11\" fill=\"none\" stroke=\"#243042\" stroke-width=\"3\" stroke-linecap=\"round\" marker-end=\"url(#ch5-cov-arr-5)\"/></svg></div><div class=\"p-box\" data-role=\"us\" data-reveal=\"2\"><span class=\"p-tag\" data-role=\"us\">5.5 只看不跟做（不设考题）</span><ul class=\"ch5-mini-list\"><li>借 5.1–5.4 真实卡点实演 3 招：<code>/side</code>（<code>/btw</code>）旁枝问局部问题、<code>/fork</code> 分叉试写法、截 <code>/diff</code> 半成品画面改 UI</li><li>再演 1 套双会话工作法：如何用只读「参谋 session」理清规范并组织好「正式 session」要用的 Prompt</li></ul></div></div>",
      "steps": [
        "本章位置",
        "5.1–5.4 留下的完整起点",
        "这节 4 个实战招数的定位"
      ],
      "script": [
        "【操作提示｜停在 5.5 封面页，给出轻松收尾基调】\n\n前四节我们已经把 JSON Diff 的四个任务写完、验收，也过完 Review 了。\n\n这最后一节轻松一点：不动做好的代码，不加新功能，也没有作业。我们直接借前四节遇到的几个卡点，带你练四个平时很好用的小招数。",
        "【操作提示｜聚焦左边「5.1–5.4 已交卷」卡】\n\n5.4 留下的已经是一套验完、提好检查点的完整代码。第 6 章要做的需求变更 CR-01 留到下一章再碰，这一节咱们只看操作技巧，怎么让工具更顺手、怎么把话给 AI 说清楚。",
        "【操作提示｜展开右侧两条主线目标】\n\n一共分两块。前三个招数解决日常卡点：中途顺手问局部问题、分头试写法、截图改界面；第四招专门看怎么先用只读的「参谋 session」把需求理清，再把干净的 Prompt 交给「正式 session」去写代码。"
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
      "label": "中途想问个局部问题，怎么不把主会话搞乱",
      "title": "中途想问个局部问题，怎么不把主会话搞乱？",
      "lead": "借 5.4 AI Review 对话对比：把局部追问塞回主会话会冲乱开头约束，用 /side（/btw）隔开则主线零污染",
      "html": "<div class=\"p-pair\" style=\"align-items:stretch\"><div class=\"p-box\" data-role=\"gate\" data-reveal=\"0\" style=\"padding:11px 14px;display:flex;flex-direction:column;gap:8px\"><div class=\"p-head\"><h3 style=\"font-size:20px\">直接塞回主会话</h3><span class=\"p-tag\" data-role=\"gate\">上下文被冲乱</span></div><div style=\"display:flex;flex-direction:column;gap:7px;font-size:15px;line-height:1.38\"><div style=\"padding:6px 10px;border-radius:7px;background:#F6F4EE;border:1px solid #CFCAC0\"><b>第 1 轮：</b>5.4 只读 Review 规则 + <code>SPEC</code> / 6 文件禁区 + 审查报告</div><div style=\"padding:7px 10px;border-radius:7px;background:#FCE6DD;border:1.5px dashed #D9481C;color:#8E2C0C\"><b>第 2–8 轮（插曲）：</b>追问 <code>paths.ts</code> 自指映射 → 问 <code>useMemo</code> 卡死 → 要例子，7 轮追问塞满历史</div><div style=\"padding:6px 10px;border-radius:7px;background:#F6F4EE;border:1px solid #CFCAC0\"><b>第 9 轮：</b>回主线继续核对分支 → <b style=\"color:#A8350F\">开头只读与三要素约束被挤远，AI 容易忘规矩</b></div></div></div><div class=\"p-join\" data-reveal=\"1\"><b>VS</b><span>同一卡点</span></div><div class=\"p-box\" data-role=\"ok\" data-reveal=\"1\" style=\"padding:11px 14px;display:flex;flex-direction:column;justify-content:space-between;gap:8px\"><div class=\"p-head\"><h3 style=\"font-size:20px\">用 /side（/btw）隔开</h3><span class=\"p-tag\" data-role=\"ok\">主线零污染</span></div><div style=\"display:flex;flex-direction:column;gap:7px;font-size:15px;line-height:1.38\"><div style=\"padding:6px 10px;border-radius:7px;background:#F6F4EE;border:1px solid #CFCAC0\"><b>第 1 轮：</b>5.4 只读 Review 规则 + <code>SPEC</code> / 6 文件禁区 + 审查报告</div><div style=\"padding:6px 10px;border-radius:7px;background:#F2FBF4;border:1px solid #86EFAC\"><b>第 2 轮：</b>回主线继续核对分支 → <b style=\"color:#11652F\">开头约束与审查报告紧贴眼前</b></div></div><div style=\"padding:7px 10px;border-radius:8px;border:1.5px dashed #15803D;background:#F2FBF4;font-size:14.5px;line-height:1.4;color:#11652F\"><b>/side · /btw 临时旁枝：</b>基于当前上下文，在旁边问清 <code>paths.ts</code> 死循环和 <code>useMemo</code> 阻塞，拿走答案直接关闭，不写进主线历史</div></div></div><div class=\"p-bar\" data-reveal=\"2\" style=\"padding:7px 16px;font-size:18px\">核心不是背命令，而是<b>别让零碎追问或排错写进主会话历史，把开头约束挤出注意力</b></div>",
      "steps": [
        "先看反面：在 5.4 Review 对话里直接连追七八轮，会怎么冲乱开头约束",
        "再看正面：切回 5.4 Review 会话，用 /side 或 /btw 在旁枝问清报告里的 bug 根因",
        "记住核心机制：不让零碎追问写进主线历史"
      ],
      "script": [
        "【操作提示｜先只展开左栏「直接塞回主会话」消息栈】\n\n先看第一招。干活时经常碰到这种事：比如刚才 5.4 那条只读 AI Review 对话，开头已经定死了只读不改文件、对照 SPEC 和 6 个禁区文件、每条意见必须给齐三要素，AI 也刚交出一份很长的审查报告。\n\n我们在看到意见1 的时候，对代码不熟悉的同学，对里面冒出「paths.ts 自指映射」「visible.ts 死循环」「useMemo 在渲染阶段冻结主线程」这些词，一时没太看明白。要是直接在这个对话里连追七八轮让它科普、举例子、讲路径转义，聊天记录很快就被这堆插曲塞满了。等你再想让它接着按规矩复核下一项，开头定好的只读约束和三要素格式已经被挤到很前面，AI 很容易忘掉。",
        "【操作提示｜展开右栏「用 /side（/btw）隔开」，随即切到 5.4 整分支 AI Review 的已有会话实操；输入 /btw（Codex App 用 /side）顺手追问意见 1，例如「/btw 用大白话解释一下报告里意见 1 说的自指映射、visible.ts 死循环和 useMemo 冻结主线程是怎么回事」，看完回答后关闭旁枝，确认主对话历史未新增这条问答，再切回课件】\n\n【切换｜Codex 5.4 AI Review 会话】\n\n这时候就可以用 /btw，在 Codex App 里是 /side。我们直接打开刚才 5.4 跑完审查的那条对话演示一下：输入 /btw，让它基于眼前的审查报告，用大白话解释一下意见 1 里的自指映射和主线程冻结到底是怎么回事。拿到答案后直接关掉旁枝，你看主对话里干干净净，刚才这轮追问压根没写进来。\n\n【切换｜课件】\n\n回到右边这张对比图就很清楚了：主对话里只有开头的审查规矩、审查报告和下一步继续复核，中间那段顺手追问被彻底隔在外面。",
        "【操作提示｜落到底部总结条】\n\n命令本身不难记，关键是记住这个习惯：不管是看报告时顺手问原理，还是写代码时查个小报错，都别混进主对话，免得把开头定好的规矩冲散。"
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
          "text": "打开 5.4 整分支只读 AI Review 的已有会话，按录制版本提前核对 /side（或 CLI 里 /btw）的实际入口与交互，只展示能看到当前上下文且不写回主线历史这一核心现象，不改动第 5 章分支"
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
      "lead": "接着 5.4 AI Review 对话试两种修法：用 /fork 复制对话试方案 B，记住它只隔离对话历史",
      "html": "<div class=\"ch5-fork-stage\"><div class=\"p-box\" data-role=\"us\" data-reveal=\"0\" style=\"padding:14px 16px;display:flex;flex-direction:column;justify-content:center\"><span class=\"p-tag\" data-role=\"us\">主干上下文</span><h3 style=\"margin:8px 0 6px;font-size:21px\">5.4 Review 已读完规范与 28 文件</h3><p style=\"font-size:17px\">想对比 <code>paths.ts</code> 两种修法（改路径编码 vs 只加环检测），但不想在原审查对话里来回推翻</p></div><div style=\"display:flex;align-items:center;justify-content:center\" data-reveal=\"1\" aria-hidden=\"true\"><svg width=\"64\" height=\"176\" viewBox=\"0 0 64 176\"><path class=\"ch5-draw-unit\" pathLength=\"1\" d=\"M2 88h22c14 0 14-46 30-46h4\" fill=\"none\" stroke=\"#6D28D9\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><path d=\"M53 36l9 6-9 6z\" fill=\"#6D28D9\"/><path class=\"ch5-draw-unit\" pathLength=\"1\" d=\"M2 88h22c14 0 14 46 30 46h4\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><path d=\"M53 128l9 6-9 6z\" fill=\"#15803D\"/></svg></div><div style=\"display:flex;flex-direction:column;justify-content:center;gap:12px\"><div class=\"p-box\" data-role=\"agent\" data-reveal=\"1\" style=\"padding:11px 16px\"><div class=\"p-head\"><h3 style=\"font-size:21px\">实验支线：/fork 复制对话试方案 B</h3><span class=\"p-tag\" data-role=\"agent\">/fork 复制</span></div><p style=\"font-size:16.5px\">继承整份规范与审查上下文另开支线试推另一套修法；不满意直接关掉，不污染原审查记录</p></div><div class=\"p-box is-soft\" data-role=\"ok\" data-reveal=\"2\" style=\"padding:11px 16px\"><div class=\"p-head\"><h3 style=\"font-size:21px\">原 Review 对话：历史留在原地</h3><span class=\"p-tag\" data-role=\"ok\">随时切回</span></div><p style=\"font-size:16.5px\">不采纳支线时随时切回原会话继续推进，前面铺好的规范、diff 与审查报告全都干净在场</p></div></div></div><div class=\"p-bar is-light\" data-reveal=\"2\">划清两层隔离：<code>/fork</code> 只隔离<b>对话历史</b>；若支线改了本地代码，丢弃时仍需 Git 回退——多目录文件隔离的 <code>/worktree</code> 留到第 7 章细讲</div>",
      "steps": [
        "接着 5.4 AI Review 会话看拿不准两种修法的卡点",
        "在 5.4 Review 会话里演示 /fork 复制支线对比另一种修法",
        "划清边界：/fork 隔离对话历史，代码回退靠 Git 或第 7 章 /worktree"
      ],
      "script": [
        "【操作提示｜先看左边「主干上下文」框】\n\n第二招适合拿不准方案的时候。接着刚才 5.4 这条 AI Review 对话往下看：它已经读完了整条分支 28 个文件、SPEC 和验收清单，还查出 paths.ts 的空键死循环和斜杠碰撞。\n\n现在摆在面前有两种修法：一种按报告主推的，在 paths.ts 路径编码层彻底做转义；另一种是省点事，只在 visible.ts 里加个防环检测先挡住死循环。要是在原对话里直接来回试、推翻重来，万一新思路不行，前面铺好的审查上下文就全乱了。",
        "【操作提示｜点亮中间分叉箭线和 /fork 支线，随后切到 p42 打开的 5.4 AI Review 会话实操；输入 /fork 复制出新对话后，在新支线里发一段只读对比指令，例如「只输出方案对比，不要改文件：如果意见 1 只在 visible.ts 加 visited 防环、不动 paths.ts 路径编码，改动面和遗留风险是什么？」，展示原 Review 对话仍在会话列表且记录不变，再切回课件】\n\n【切换｜Codex 5.4 AI Review 会话】\n\n这时候直接输入 /fork，就能把当前这条 Review 对话完整复制出一条新分支。新对话天然带着刚才的规范、diff 和审查报告，不用从头铺背景；我们在新分支里放手让它对比第二种修法，原来的 Review 对话还完好留在列表里，随时能切回去。\n\n【切换｜课件】\n\n就像右边画的这样，两条对话互不打扰，新方案不满意直接关掉支线就行。",
        "【操作提示｜点亮底部边界提示条，重点讲清两层隔离】\n\n这里一定注意一个坑：/fork 只隔离聊天记录，不隔离本地文件。\n\n如果新对话里只是聊思路，关掉就没事；要是它已经改了代码，你不要这个方案时，文件不会自己变回去，还得用 Git 回退到检查点。至于连文件夹一起隔开的 /worktree，我们第 7 章再细讲。"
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
          "text": "直接承接 p42 打开的 5.4 AI Review 会话执行 /fork，并在支线里做只读方案对比（不动 5.4 交付代码）；同时务必向学员说清：/fork 复制并隔离的是对话上下文，不等于自动隔离磁盘文件；同目录支线改坏代码时靠 Git 检查点回退，多目录隔离的 /worktree 留到第 7 章正课"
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
        "【操作提示｜停在 TASK-04 界面半成品卡片上】\n\n第三招专门用来调界面。比如做 /diff 顶栏时，差异摘要和「只看变化」开关经常挤在一起。\n图中箭头所指的 \"1 difference\" , 我希望在 0 difference 的时候 \"difference\" 字体是黑色，在大于 0 的时候，变成黄色；请分析我的需求，使用通俗易懂且简短的大白话告诉我应该怎么改，改哪些代码\n\n你要是光打字跟 AI 说「把右边开关挪一下、别挡住文字」，它很容易改错地方，越调越歪。",
        "【操作提示｜先切浏览器截半成品并框出问题，再切 Codex 贴图修改】\n\n【切换｜浏览器 localhost:3000/diff】\n\n省事的办法是直接截张图，拿红框把挤在一起的地方圈出来。\n\n【切换｜Codex 演示副本】\n\n把图直接贴进对话，配一句大白话：「按红框把摘要条和『只看变化』开关拆成两行对齐」。不用去翻 CSS 类名，AI 一眼就看懂改哪。\n\n【切换｜课件】\n\n说白了，就是别靠嘴描述位置，直接指给它看。",
        "【操作提示｜扫过下方两张小对比卡】\n\n这跟第 1 章不太一样：第 1 章是开局拿别人的图照着画；这里是做到一半，截自己刚跑出来的页面做微调。圈一下贴过去，比写三段文字省事多了，也准得多。"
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
        "【操作提示｜先点亮左栏「1. 参谋 session」，再切到参谋会话实演】\n\n第四招平时用得最多。碰到规则多、要求细的任务，靠人脑一条条抄进 Prompt，很容易写漏，写出来也又长又乱。\n\n【切换｜Codex 参谋 session】\n\n在这里我主要以刚才的 difference 颜色变化为例，所以我直接复用刚才的上下文，直接在这个对话当中拟 prompt\n\n把你的大白话想法发给它，让它自己去读 docs/specs 和 git status。它会帮你理出不能碰的文件、不做清单，有拿不准的地方出成一两道选择题问你，最后再帮你起草一段正式 Prompt。\n\n【切换｜课件】\n\n看左边这一栏：翻文档、对需求这些来回讨论的过程，全都留在这个参谋对话里。",
        "【操作提示｜点亮中栏「2. 人花 30 秒拍板」】\n\n草稿出来后，不用自己重写，花 30 秒扫三件事就行：改动范围和 6 个禁区文件漏没漏；没定下来的事，AI 有没有偷偷替你猜；最后验收要跑什么命令、测什么反例，写清楚没有。",
        "【操作提示｜点亮右栏「3. 正式 session」并切到正式会话发出定稿 Prompt，最后回到课件带看开场白弹窗】\n\n【切换｜Codex 正式 session】\n\n确认没问题后，新开一个干净的「正式 session」，把定好的这段短 Prompt 复制过去让它写代码。这样它一上来只看目标、禁区和验收命令，完全不受前面翻文档那些记录干扰。2\n\n【切换｜课件】\n\n左下角「查看参谋开场白」里放了现成的模板，平时直接复制改改就能用。"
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
        "【操作提示｜展示 Anthropic 官方最佳实践原文截图】\n\n把「聊清楚」和「写代码」拆成两个对话，Anthropic 在 Claude Code 官方文档里也这么推荐。\n\n具体的做法就是把你的想法告诉 agent ，让 agent 通过向你提问的方式完善任务细节，聊完生成具体的 计划 或 SPEC.md，再新开一个对话照着写代码。跟咱们用参谋 session 写 Prompt、再换正式 session 写代码是一个道理：来回商量留给前一个对话，真正干活的对话保持干净。"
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
      "html": "<div class=\"ch5-p20-top\"><div class=\"ch5-p20-pin\" data-reveal=\"0\"><div class=\"ch5-takeaway-card\" data-role=\"us\"><span class=\"ch5-takeaway-pin\">第 5 章 · 三条核心习惯</span><p>不做清单挡抽卡，连歪两次退回检查点，大改动用四层漏斗过一遍</p></div></div><div class=\"ch5-p20-exits\" data-reveal=\"1\"><h3>随身带走的 4 个实战招数</h3><ul class=\"p-exits\"><li class=\"is-pass\"><code>/side /btw</code> 旁枝问局部问题，护住主会话目标与禁区</li><li class=\"is-fix\"><code>/fork</code> 复制对话试替代写法，改了文件仍靠 Git 或 <code>/worktree</code> 隔离</li><li class=\"is-point\">截 <code>/diff</code> 半成品画框贴回对话，按眼前画面直接改界面</li><li class=\"is-pass\">参谋 session 只读翻规范组织 Prompt，再发给干净正式 session 执行</li></ul></div></div><div class=\"ch5-route-box\" data-reveal=\"2\"><div class=\"ch5-route-label\"><span class=\"p-tag\" data-role=\"ok\">交接出口 · 下一站</span><span>5.5 不加考题 · 直接拿 5.4 做完的完整成品进第 6 章</span></div><div class=\"ch5-route-flow\"><div class=\"ch5-route-node is-done\" data-role=\"ctx\"><div class=\"ch5-route-head\"><span class=\"ch5-route-num\">5.4 成品</span><strong>JSON Diff + Review</strong></div><p>5.4 已经过完整套验收并提交了干净的本地检查点</p></div><div class=\"ch5-route-arrow\" aria-hidden=\"true\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 44 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p46-1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#9C8B66\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.10s\" d=\"M 2 11 L 36 11\" fill=\"none\" stroke=\"#9C8B66\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p46-1)\"/></svg></div><div class=\"ch5-route-node is-now\" data-role=\"tool\"><div class=\"ch5-route-head\"><span class=\"ch5-route-num\">第 6 章</span><strong>框架 GSD 接管</strong></div><p>把过去靠人手盯规范、跑检验的繁琐动作交给框架自动管理</p></div><div class=\"ch5-route-arrow\" aria-hidden=\"true\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 44 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p46-2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#9C8B66\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.22s\" d=\"M 2 11 L 36 11\" fill=\"none\" stroke=\"#9C8B66\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p46-2)\"/></svg></div><div class=\"ch5-route-node is-done\" data-role=\"ok\"><div class=\"ch5-route-head\"><span class=\"ch5-route-num\">首战练习</span><strong>产品规则变更 CR-01</strong></div><p>在一次真实的产品变更和二次验收里检验整套方法</p></div></div></div>",
      "steps": [
        "第 5 章最核心的三条习惯",
        "随身带走的 4 个实战招数",
        "带着 5.4 成品进入第 6 章 GSD 框架"
      ],
      "script": [
        "【操作提示｜聚焦左边心法便利贴】\n\n第 5 章收尾前，记住左边这三条习惯：用明确的边界挡住 AI 乱加功能乱抽卡，改歪两次直接退回最近的 checkpoint，不要可惜代码，x-y problem 比错误的代码更可怕；最后，大改动按照我们的四层逻辑过一遍，能用脚本搞定的事情不要用 ai 去硬读",
        "【操作提示｜扫过右侧 4 个实战招数清单】\n\n右边这四个招数也一起带走：中途顺手问细节或报错用 /side 或 /btw；想试另一种写法用 /fork，通过 git worktree 隔离修改，记得改坏文件还得用 Git 回退；调界面直接截图画框贴给 AI；任务复杂时，先用参谋 session 写好 Prompt，再换正式 session 动手。\n\n最后顺带提两句：平时用 /diff 配内置 /review 初筛很方便，但查出来的问题还得按 5.4 的三样证据去核实；/memories 只能记点零碎备忘，代替不了仓库里的正式规范。",
        "【操作提示｜沿着底下路线引出第 6 章】\n\n5.4 验收完的代码和检查点都准备好了。下一章我们就上 GSD 框架，把靠肉眼盯着的边界、跑检查这些重复活交给框架来管，再拿真实的需求变更 CR-01 练一次手。"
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
