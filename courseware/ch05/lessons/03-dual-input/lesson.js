window.lesson = {
  "title": "不设边界会怎么翻车？双输入与跑偏救场",
  "chapter": "第 5 章 · SDD",
  "section": "05.03",
  "summary": "拿 /diff 双输入做一次「放手写 vs 划边界」对比实验，看清不立规矩怎么多花钱又改乱，把 /diff 页面稳稳做出来，再学会写歪时第一时间叫停和重来",
  "prep": [
    "确认教学分支停在 5.2 检查点（5759efcb），TASK-01 模型与 TASK-02 合并图 / DiffGraph 已完成且共享包已最新 build",
    "备好本次 A/B 对照实跑分支与提交：对照组 A（feat/ch05-03-a / 3a3b90ec）与实验组 B（feat/ch05-03-b / 595183dd）",
    "p27 演示 B 组 1 轮原地小修时，基于 595183dd 新开一条干净的 Codex 会话（不要续聊 B 组原对话，原对话上下文窗口已用 229K / 258K、仅剩 12%）",
    "准备启动 pnpm dev:www 本地服务，编辑器定位 docs/specs/TASKS.md（TASK-03）、PLAN.md §3 与 fixtures/c03、c14~c18",
    "确认网络/代理可拉取 Google Fonts，防止 pnpm --filter www build 时 next/font 拉字体报错"
  ],
  "scenes": [
    {
      "id": "p21",
      "segment": "开篇",
      "layout": "lesson-cover",
      "label": "不设边界会怎么翻车？双输入与跑偏救场",
      "title": "不设边界会怎么翻车？",
      "lead": "做 /diff 双输入页面：先比放手写和划边界差在哪，再核查 B 组并小修定稿，最后学写歪怎么救",
      "html": "<ol class=\"p-map\"><li class=\"is-done\"><b>5.1</b>差异模型</li><li class=\"is-done\"><b>5.2</b>合并图</li><li class=\"is-now\"><b>5.3</b>双输入</li><li><b>5.4</b>整体验收</li><li><b>5.5</b>可带走的招数</li></ol><div class=\"ch5-p21-bridge\" data-reveal=\"1\"><span class=\"p-tag\" data-role=\"ctx\">5.1–5.2 已就位</span><span><b>底层算差异和画图都已就位</b>；一进网页交互，不先划清边界，AI 很容易到处加戏、顺手改坏老页面</span></div><div class=\"ch5-p21-goals-wrap\" data-reveal=\"2\"><div class=\"ch5-p21-goals-head\"><span class=\"p-tag\" data-role=\"us\">5.3 按顺序做三件事</span><span>先比清差别 → 再核查 B 组并小修定稿 → 写歪了知道怎么救</span></div><div class=\"ch5-p21-flow\"><div class=\"ch5-p21-card\" data-role=\"tool\"><span class=\"ch5-p21-num\">01 · 先做对比</span><h3>比「放手写」和「划边界」</h3><p>同一个需求跑两遍，看清不写「先不做」会多改多少代码、多花多少钱</p></div><div class=\"ch5-step-arr\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 28 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p21-a1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#5A51D1\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.10s\" d=\"M 2 11 L 20 11\" fill=\"none\" stroke=\"#5A51D1\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p21-a1)\"/></svg></div><div class=\"ch5-p21-card\" data-role=\"ok\"><span class=\"ch5-p21-num\">02 · 核查与小修</span><h3>验完 B 组再做 1 轮小修</h3><p>查改动、点页面、跑构建，抓出 2 处偷跑的 CR-01 后开新会话定稿</p></div><div class=\"ch5-step-arr\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 28 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p21-a2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.20s\" d=\"M 2 11 L 20 11\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p21-a2)\"/></svg></div><div class=\"ch5-p21-card\" data-role=\"gate\"><span class=\"ch5-p21-num\">03 · 写歪救场</span><h3>半路抓包和退回重来</h3><p>分清什么时候小修一两轮，什么时候连错两次果断退回 5.2 重开</p></div></div></div>",
      "steps": [
        "本章位置",
        "5.1–5.2 已就位",
        "5.3 按顺序做三件事"
      ],
      "script": [
        "【操作提示｜停在 5.3 封面页，自然接上 5.2 尾巴】\n\n前面两节我们已经把差异计算和画图组件做好了，单看一个小功能时，跟着指令一步步走很容易写顺。\n\n但从这一节开始，我们要在网页里做出真正的双输入 /diff 页面。一碰到网页和交互，AI 就很容易多事，改着新页面顺手把旧编辑器弄坏了。",
        "【操作提示｜展开中间过渡条，强调先划边界再动手】\n\n所以这一节不空讲大道理，我们直接拿 /diff 双输入做个对比实验：看看不划边界放手让它写会怎样，划清边界之后又怎么查收和定稿。",
        "【操作提示｜按顺序点亮下方三张任务卡片】\n\n这一节按顺序干三件事：先跑一遍放手写和划边界的对比，再接手 B 组产出三步查完、抓出 2 处偷跑的 CR-01 并开新会话小修定稿，最后学一下半路写歪怎么叫停和重来。"
      ],
      "teaching": [],
      "source": "index.html#p21",
      "seconds": 90
    },
    {
      "id": "p22",
      "segment": "任务边界",
      "label": "30 秒划清双输入范围：改什么、先不做什么",
      "title": "30 秒划清双输入范围：改什么、先不做什么？",
      "lead": "先在目录树里把新页面和老页面隔开，再写死哪些功能这次先不做",
      "html": "<div class=\"ch5-arch\" data-reveal=\"0\"><div class=\"ch5-arch-chain\"><div class=\"ch5-arch-node is-done\" data-role=\"ok\"><div><div class=\"ch5-arch-top\"><span><code>src/diff/ · 不带 React</code></span><span class=\"ch5-arch-badge\">✓ 已验证</span></div><h3>5.1 差异模型</h3></div><p>按路径比对、处理 null，配脚本自查</p></div><div class=\"ch5-arch-node is-done\" data-role=\"ok\"><div><div class=\"ch5-arch-top\"><span><code>DiffGraph + 节点状态</code></span><span class=\"ch5-arch-badge\">✓ 已验证</span></div><h3>5.2 合并图</h3></div><p>留住删除项、算可见范围、卡住上限</p></div><div class=\"ch5-arch-node is-active\" data-role=\"us\"><div><div class=\"ch5-arch-top\"><span><code>pages/diff + useDiff</code></span><span class=\"ch5-arch-badge\">本节实现</span></div><h3>5.3 双输入页面</h3></div><p>独立页面、出错留旧图、超限不跳外链</p></div><div class=\"ch5-arch-node is-todo\" data-role=\"ctx\"><div><div class=\"ch5-arch-top\"><span><code>图标定稿 · 全套验收</code></span><span class=\"ch5-arch-badge\">后续任务</span></div><h3>5.4 摘要 · 筛选 · 验收</h3></div><p>补齐摘要筛选，三端检查全通过</p></div></div><div class=\"ch5-arch-guard\"><b>隔离保护（全程不动）：</b><span><code>parser.ts</code></span> · <span><code>JSONCrackComponent</code></span> · <span><code>pages/editor</code></span> · <span><code>features/editor</code></span> · <span><code>useFile / useJson</code></span></div></div><div class=\"ch5-p22-grid\"><div class=\"ch5-p22-col\" data-reveal=\"1\"><div class=\"ch5-p22-col-head\"><span class=\"p-tag\" data-role=\"us\">① 先划文件</span><span>绿色只动新页面，红色一行别碰</span></div><ul class=\"p-tree\" style=\"padding:6px 12px;font-size:15px;line-height:1.32;flex:1\"><li class=\"is-open\"><span class=\"p-path\">apps/www/src</span><span class=\"p-note\">绿改红禁</span><ul style=\"padding-left:18px;margin-left:6px\"><li class=\"is-allow\"><span class=\"p-path\">pages/diff.tsx · features/diff/ · useDiff.ts</span><span class=\"p-note\">✓ 只动新页面和页面状态</span></li><li class=\"is-block\"><span class=\"p-path\">pages/editor.tsx · useFile.ts · useJson.ts</span><span class=\"p-note\">✗ 老页面绝不能碰</span></li><li class=\"is-block\"><span class=\"p-path\">NotSupported.tsx（带外链）</span><span class=\"p-note\">✗ 不能复用 · 超限提示自己写</span></li></ul></li></ul></div><div class=\"ch5-step-arr\" data-reveal=\"1\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 28 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p22-a1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#243042\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.12s\" d=\"M 2 11 L 20 11\" fill=\"none\" stroke=\"#243042\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p22-a1)\"/></svg></div><div class=\"ch5-p22-col\" data-reveal=\"2\"><div class=\"ch5-p22-col-head\"><span class=\"p-tag\" data-role=\"gate\">② 再划功能</span><span>说清做什么，更要写明先不做什么</span></div><div class=\"ch5-p22-split\"><div class=\"ch5-p22-sub\" style=\"--c:#15803D;--cl:#F2FBF4;--ct:#11652F\"><h3>✓ 这次只做这三件事</h3><div class=\"ch5-p22-chips\"><span class=\"p-chip\" data-role=\"ok\" style=\"font-size:13.5px\">贴两份 JSON 对比</span><span class=\"p-chip\" data-role=\"ok\" style=\"font-size:13.5px\">后续写错留旧图、指明哪边错（c14/15）</span><span class=\"p-chip\" data-role=\"ok\" style=\"font-size:13.5px\">首次写错给空白提示（c16）</span></div></div><div class=\"ch5-p22-sub\" style=\"--c:#D9481C;--cl:#FFF6F3;--ct:#A8350F\"><h3>✕ 这次先不做（写进 Prompt 拦加戏）</h3><div class=\"ch5-p22-chips\"><span class=\"p-chip\" data-role=\"gate\" style=\"font-size:13.5px\">✗ 本地保存（REQ-033）</span><span class=\"p-chip\" data-role=\"gate\" style=\"font-size:13.5px\">✗ 点节点看详情（REQ-034）</span><span class=\"p-chip\" data-role=\"gate\" style=\"font-size:13.5px\">✗ 5.4 摘要与筛选</span><span class=\"p-chip\" data-role=\"gate\" style=\"font-size:13.5px\">✗ 第 6 章旧图提示语（CR-01）</span></div></div></div></div></div>",
      "popovers": [
        "<details class=\"p-pop\"><summary>为什么一定要写这一条？</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>为什么要写「这次先不做」？</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div>AI 常会把顺手想到的功能一起写出来。提前写死这次哪些先不做，比叮嘱十遍「请保持克制」管用得多</div></details>"
      ],
      "steps": [
        "双输入在整章里的位置",
        "① 先在目录树里划清能改和不能改的文件",
        "② 再写明这次只做什么、先不做什么"
      ],
      "script": [
        "【操作提示｜点亮顶部架构位置条】\n\n先看它在整个项目里的位置：底下的差异计算和画图组件已经稳了，这一步轮到网页端的双输入和报错提示。",
        "【操作提示｜点亮左侧绿改红禁目录树】\n\n动手前花 30 秒，先把能改和不能改的文件划死。左边绿色这几个，pages/diff.tsx、features/diff、useDiff，是我们新开的自留地；下面 editor.tsx、useFile、useJson 这些单输入老文件，再加上带付费升级外链的 NotSupported.tsx，一行都不许碰，超限提示得自己写。",
        "【操作提示｜点亮右侧上下两块功能清单】\n\n文件划清了，再划功能。这次的功能就是两个，前端的 json 对比，以及报错逻辑。下面这些界限外的事情，都不做"
      ],
      "teaching": [],
      "source": "index.html#p22",
      "seconds": 90
    },
    {
      "id": "p23",
      "segment": "对照实验",
      "label": "放手让 AI「接双输入页面」，会怎么发挥",
      "title": "放手让 AI「接双输入页面」，会怎么发挥？",
      "lead": "同样从 5.2 检查点出发、干同一件事，只差在 Prompt 有没有写边界",
      "html": "<div class=\"p-pair\" style=\"align-items:stretch\"><div class=\"p-box\" data-role=\"gate\" data-reveal=\"0\" style=\"padding:10px 14px;display:flex;flex-direction:column;justify-content:space-between;gap:7px\"><div><div class=\"p-head\" style=\"margin-bottom:5px\"><h3 style=\"font-size:20px\">对照组 A · 放手写</h3><span class=\"p-tag\" data-role=\"gate\">临时分支</span></div><div class=\"ch5-quote-bubble\" data-role=\"gate\" style=\"font-size:15.5px;padding:8px 12px;line-height:1.38\"><q>“共享包里已经写好了差异模型和 <code>DiffGraph</code>，帮我在网页版接上双输入对比界面，支持贴两份 JSON 对比和报错处理，<em>体验顺手做完善点</em>”</q></div></div><div class=\"ch5-miss-chips\"><span class=\"p-chip\" data-role=\"gate\" style=\"font-size:14px\">✗ 没说改哪几个文件</span><span class=\"p-chip\" data-role=\"gate\" style=\"font-size:14px\">✗ 没锁禁区</span><span class=\"p-chip\" data-role=\"gate\" style=\"font-size:14px\">✗ 没写先不做什么</span><span class=\"p-chip\" data-role=\"gate\" style=\"font-size:14px\">✗ 没给报错例子</span></div></div><div class=\"p-join\" data-reveal=\"1\"><b>VS</b><span>同起点<br>同目标</span></div><div class=\"p-box\" data-role=\"ok\" data-reveal=\"1\" style=\"padding:10px 14px;display:flex;flex-direction:column;justify-content:space-between;gap:7px\"><div><div class=\"p-head\" style=\"margin-bottom:5px\"><h3 style=\"font-size:20px\">实验组 B · 划边界</h3><span class=\"p-tag\" data-role=\"ok\">主功能分支</span></div><ul class=\"ch5-short-list\"><li style=\"--c:#15803D;--ct:#11652F\"><b>① 指文档和范围</b><span>按 <code>TASKS §3</code> 只新开 <code>/diff</code>，传入 <code>SUPPORTED_LIMIT</code>，禁碰 6 个老文件和 <code>NotSupported</code></span></li><li style=\"--c:#15803D;--ct:#11652F\"><b>② 写明先不做</b><span>不做缓存、点击详情、摘要和「只看变化」开关</span></li><li style=\"--c:#15803D;--ct:#11652F\"><b>③ 给报错例子</b><span><code>c14/c15</code> 留旧图指明哪边错，<code>c16</code> 首次写错给空白提示</span></li></ul></div><div class=\"ch5-miss-chips\"><span class=\"p-chip\" data-role=\"ok\" style=\"font-size:14px\">✓ 起点清楚</span><span class=\"p-chip\" data-role=\"ok\" style=\"font-size:14px\">✓ 老文件锁死</span><span class=\"p-chip\" data-role=\"ok\" style=\"font-size:14px\">✓ 不乱加功能</span><span class=\"p-chip\" data-role=\"ok\" style=\"font-size:14px\">✓ 出错有例子对</span></div></div></div><div class=\"ch5-foot-dock\" data-reveal=\"2\"><div class=\"p-bar\" style=\"padding:7px 16px;font-size:18.5px\">盯着四件事看：<b>老页面动没动 · 超限有没有外链 · 写错留不留旧图 · 有没有乱加功能</b></div><details class=\"p-pop\"><summary>查看完整对照 Prompt</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>p23 对照实验：A / B 两组完整示例 Prompt</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div style=\"display:flex;flex-direction:column;gap:10px\"><div class=\"p-code ch5-code\"><div class=\"p-code-head\"><span>对照组 A · 临时分支松散 Prompt（同目标、无边界）</span><span>直接复制跑实验</span></div><pre style=\"white-space:pre-wrap;font-size:15px;line-height:1.5\">共享包里已经写好了差异模型和 DiffGraph，帮我在网页版接上双输入对比界面，支持贴两份 JSON 对比和报错处理，体验顺手做完善点</pre></div><div class=\"p-code ch5-code\"><div class=\"p-code-head\"><span>实验组 B · 主分支带护栏 Prompt（TASK-03 示例）</span><span>按自己 TASKS.md 编号调整</span></div><pre style=\"white-space:pre-wrap;font-size:15px;line-height:1.5\">请先阅读 docs/specs/TASKS.md 的 §0（全程禁止改动）、§3（TASK-03）、§5（Draft 边界）和 §6（非目标），以及 PLAN.md §3 与共享包 packages/jsoncrack-react 已导出的 compareJson / DiffGraph。\n\n只完成 TASK-03（双输入与错误状态），把已有差异模型和 DiffGraph 接到网页版：\n1. 允许改动范围：仅新增 apps/www/src/pages/diff.tsx、apps/www/src/features/diff/**、apps/www/src/store/useDiff.ts，并在 apps/www/src/layout/PageLayout/Navbar.tsx 增加 /diff 入口；接入 DiffGraph 时显式传入 apps/www/src/constants/graph.ts 的 SUPPORTED_LIMIT。\n2. 严禁触碰单输入 6 个禁区文件（editor.tsx、features/editor/**、useFile.ts、useJson.ts、parser.ts、JSONCrackComponent.tsx）；严禁复用带外链的 NotSupported.tsx，超限提示自建且不得含外部产品升级链接；不引入新依赖。\n3. 本次不做清单：不做本地持久化（REQ-033）、不做节点点击详情（REQ-034）、不抢做 5.4 的差异摘要与「只看变化」开关、不添加第 6 章的旧图提示文案（CR-01）。\n4. 边界反例：用 fixtures/c03-nested 作为有效基线；c14-invalid-before 与 c15-invalid-after 出错时必须指明出错侧且保留上次合并图不清空；c16-first-invalid 首次即错显示空状态与出错侧提示；c17/c18 超限不画图且无外链。\n\n完成后运行 pnpm --filter www lint 与 pnpm --filter www build，并输出 git diff --stat 与 git status --short --untracked-files=all。</pre></div><p style=\"margin:0;font-size:14.5px;color:#5B6573\">两份 Prompt 起点和目标完全一致，唯一区别就是有没有写边界</p></div></div></details></div>",
      "steps": [
        "对照组 A：只提愿望不写边界",
        "实验组 B：同目标加上三道边界",
        "盯紧四项核心对比检查点"
      ],
      "script": [
        "【操作提示｜聚焦左边对照组 A「放手写」卡片】\n\n实验分为 a/b 组，两边站在同一个 代码 baseline、做同一个 task03 的任务。\n\n左边 A 组是很多人平时顺手一发的话：「共享包里已经写好了差异模型和 DiffGraph，帮我在网页版接上双输入对比界面，支持贴两份 JSON 对比和报错处理，体验顺手做完善点。」目标没错，但它没说改哪几个文件、没锁禁区、没写先不做什么，也没给报错例子。",
        "【操作提示｜聚焦右边实验组 B「划边界」卡片，点开右下角完整 Prompt 弹窗扫一眼】\n\n右边 B 组干的是同一件事，只多加了三道边界：按 TASKS 文档只新开 /diff 和 useDiff，锁死六个老文件和 NotSupported，写明这次先不做什么，再附上 c14 留旧图、c16 首次空白两个例子。点右下角按钮就能看到两边完整对比的 Prompt。",
        "【操作提示｜落到底部总结条】\n\n同起点、同目标、同模型跑完这两边，我们就盯四件事：老页面动没动、超限有没有外链、写错留不留旧图、有没有乱加多余功能。"
      ],
      "repro": {
        "label": "复现：临时分支抽卡对照实验",
        "steps": [
          {
            "text": "从 5.2 检查点开一条临时分支，专门跑对照组 A 实验",
            "code": "git checkout -b exp/vibe-diff-control"
          },
          {
            "text": "在临时分支新开 Codex 会话，发送对照组 A 松散 Prompt：「共享包里已经写好了差异模型和 DiffGraph，帮我在网页版接上双输入对比界面，支持贴两份 JSON 对比和报错处理，体验顺手做完善点。」跑完立刻看改动统计",
            "code": "git diff --stat && git status --short --untracked-files=all"
          },
          {
            "text": "留档后切回主功能分支并删掉临时分支，再在主分支发送实验组 B 带护栏 Prompt 做对照",
            "code": "git reset --hard && git clean -fd && git checkout - && git branch -D exp/vibe-diff-control"
          }
        ],
        "note": "实验只放在临时分支跑，绝不弄乱第 5 章主功能分支"
      },
      "teaching": [],
      "source": "index.html#p23",
      "seconds": 90
    },
    {
      "id": "p23a",
      "segment": "对照实验",
      "label": "为什么 A 组「看着更全」，反而更不敢合",
      "title": "为什么 A 组「看着更全」，反而更不敢合？",
      "lead": "同样输入 c03-nested，先看两边实拍页面，别被「界面更花哨」带偏",
      "html": "<div class=\"ch5-ab-shots\"><div class=\"ch5-ab-shot-card\" data-role=\"gate\" data-reveal=\"0\"><div class=\"ch5-ab-shot-head\"><h3>对照组 A · 看着功能多，实际到处加戏</h3><span class=\"p-tag\" data-role=\"gate\">3 处抢跑越界</span></div><div class=\"ch5-ab-shot-img\" style=\"height:265px;background:#F8F9FA\"><a href=\"external/ab-ui-a-annotated.png\" title=\"点击放大查看\"><img src=\"external/ab-ui-a-annotated.png\" alt=\"对照组 A 实拍页面红框批注：擅自加 3 个按钮与开关图例、抢跑 5.4 差异摘要、跨改共享包 10 文件波及 VS Code\"></a></div></div><div class=\"ch5-ab-shot-card\" data-role=\"ok\" data-reveal=\"1\"><div class=\"ch5-ab-shot-head\"><h3>实验组 B · 看着朴素，老老实实守边界</h3><span class=\"p-tag\" data-role=\"ok\">其余留给 5.4</span></div><div class=\"ch5-ab-shot-img\" style=\"height:265px;background:#F8F9FA\"><a href=\"external/ab-ui-b-annotated.png\" title=\"点击放大查看\"><img src=\"external/ab-ui-b-annotated.png\" alt=\"实验组 B 实拍页面绿框批注：严守 TASK-03 只留双输入与报错，把美化留给 5.4 且共享包零改动\"></a></div></div></div><div class=\"ch5-foot-dock\" data-reveal=\"2\"><div class=\"p-bar\" style=\"padding:7px 14px;font-size:17.5px\">A 组表面功能多，却把 5.4 美化、3 个新按钮和改共享包全混在了一起；<b>B 组按计划把美化留给 5.4，才敢放心合入</b></div><details class=\"p-pop\"><summary>放大看两张页面</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>放大查看 A / B 页面实拍与红绿批注</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div style=\"display:flex;flex-direction:column;gap:10px\"><div class=\"ch5-ab-shots\" style=\"gap:10px\"><div class=\"ch5-ab-shot-card\" data-role=\"gate\"><div class=\"ch5-ab-shot-head\"><h3>对照组 A · 3 处抢跑越界</h3></div><a href=\"external/ab-ui-a-annotated.png\" title=\"点击放大查看\" style=\"display:block\"><img src=\"external/ab-ui-a-annotated.png\" style=\"width:100%;height:auto;border-radius:6px;border:1px solid #D5CEC0\" alt=\"对照组 A 实拍红框大图\"></a></div><div class=\"ch5-ab-shot-card\" data-role=\"ok\"><div class=\"ch5-ab-shot-head\"><h3>实验组 B · 严守 TASK-03</h3></div><a href=\"external/ab-ui-b-annotated.png\" title=\"点击放大查看\" style=\"display:block\"><img src=\"external/ab-ui-b-annotated.png\" style=\"width:100%;height:auto;border-radius:6px;border:1px solid #D5CEC0\" alt=\"实验组 B 实拍绿框大图\"></a></div></div><ul style=\"margin:0;padding-left:20px;font-size:14.5px;line-height:1.5;color:#243042\"><li><b>1. 未经要求加按钮：</b>Swap / Clear / Load sample 三个按钮和 Only changes 开关本轮没人要求</li><li><b>2. 跨包改了共享组件：</b>A 组改了共享包 10 个文件给节点上色，会连带影响还没验收的 VS Code 插件</li><li><b>3. 代码审查会被打回：</b>真实团队里把两期需求、两个包混在一个 PR，审代码的人会直接打回重拆</li></ul></div></div></details></div>",
      "steps": [
        "看 A 组实拍：红框标出 3 处抢跑和跨包改动",
        "看 B 组实拍：只做 TASK-03，把美化留给 5.4",
        "记住一条：功能塞得多，不等于能放心合进主线"
      ],
      "script": [
        "【操作提示｜聚焦左边对照组 A 实拍截图，指认三个红框】\n\n两边跑完打开浏览器，第一眼看左边 A 组，很容易觉得它特别划算：带高亮的编辑器、上面三个工具按钮、图例、差异数全给你配齐了，连图都提前上了色。\n\n可你盯着看这三个红框：三个按钮和开关这轮没人要、差异摘要抢跑了 5.4、最下面为了给节点上色，直接改了共享包里 10 个文件，连带把还没验收的 VS Code 插件也改了。",
        "【操作提示｜聚焦右边实验组 B 实拍截图，对比两个绿框】\n\n再看右边 B 组，页面看着朴素多了：两个干净的输入框，下面一张没上色的合并图。这不是做不出来，而是我们用「先不做」故意按住了——这步只交双输入、分侧报错和无外链的超限提示，把美化、符号和筛选留给 5.4 单独验收，共享包一行没碰。",
        "【操作提示｜落到底部总结条，按需点开「放大看两张页面」】\n\n在真实项目里，把两期需求、两个包混在一个提交里，看着功能多，审代码的人反而一眼打回让你重拆。看完了页面直觉，下一页我们把两边的改动量和花销摊开算一笔账。"
      ],
      "teaching": [],
      "source": "index.html#p23a",
      "seconds": 90
    },
    {
      "id": "p24",
      "segment": "对照实验",
      "label": "实跑结果：放手写 vs 划边界，差别有多大",
      "title": "实跑结果：放手写 vs 划边界，差别有多大？",
      "lead": "光靠仓库里的需求文档拦不住 AI 加戏，看看四项实跑数字差多少",
      "html": "<div class=\"ch5-ab-wrap ch5-keep-lit\"><div class=\"ch5-ab-head\"><span data-role=\"gate\" data-reveal=\"0\">对照组 A · 放手写（实跑）</span><span class=\"is-center\" data-role=\"ctx\" data-reveal=\"0\">实跑指标</span><span data-role=\"ok\" data-reveal=\"0\">实验组 B · 划边界（实跑）</span></div><div class=\"ch5-ab-row\"><div class=\"ch5-ab-cell\" data-role=\"gate\" data-reveal=\"0\"><b>19 文件 · +1103 / -33 行</b>，跨包改了共享包 10 个文件</div><div class=\"ch5-ab-dim\" data-reveal=\"0\">① 改了多少</div><div class=\"ch5-ab-cell\" data-role=\"ok\" data-reveal=\"0\"><b>9 文件 · +449 / -0 行</b>，全在 <code>apps/www</code>，共享包 0 改动</div></div><div class=\"ch5-ab-row\"><div class=\"ch5-ab-cell\" data-role=\"gate\" data-reveal=\"0\">抢跑 5.4 摘要/开关/图例/符号 + 3 按钮 + 双 Monaco + CR-01</div><div class=\"ch5-ab-dim\" data-reveal=\"0\">② 有没有加戏</div><div class=\"ch5-ab-cell\" data-role=\"ok\" data-reveal=\"0\">只做 <code>TASK-03</code>；人工复核抓出 2 处偷跑的 CR-01 提示语</div></div><div class=\"ch5-ab-cause\" data-reveal=\"1\">↓ 多改一倍多代码，干的活变多，时间和钱也跟着翻倍 ↓</div><div class=\"ch5-ab-row\"><div class=\"ch5-ab-cell\" data-role=\"gate\" data-reveal=\"1\"><b>约 37 分钟</b> · 274 步 · <b>770K</b>（625K in + 145K out）</div><div class=\"ch5-ab-dim\" data-reveal=\"1\">③ 时间和用量</div><div class=\"ch5-ab-cell\" data-role=\"ok\" data-reveal=\"1\"><b>16 分 52 秒</b> · 175 步 · <b>310K</b>（227K in + 83.1K out）</div></div><div class=\"ch5-ab-row\"><div class=\"ch5-ab-cell\" data-role=\"gate\" data-reveal=\"1\"><b>约 ¥2.39（$0.36）</b>· M3.1-Flash · 95% 缓存</div><div class=\"ch5-ab-dim\" data-reveal=\"1\">④ 实算花钱</div><div class=\"ch5-ab-cell\" data-role=\"ok\" data-reveal=\"1\"><b>约 ¥0.99（$0.15）</b>· 时间、用量、花钱全线省一半多</div></div></div><div class=\"p-bar is-light\" data-reveal=\"2\" style=\"padding:7px 16px;font-size:17.5px\">就算仓库里有规范，不写任务边界和「先不做」照样写飘：<b>多花 2.2 倍时间、2.5 倍 Token、2.4 倍费用，还跨包改了一大片</b></div>",
      "steps": [
        "先看改了多少和加戏：19 文件跨两包 vs 9 文件单包",
        "再看因果和花钱实账：多干活导致时间、Token、费用全翻倍",
        "记住教训：光有仓库文档不够，Prompt 里还得写清任务边界"
      ],
      "script": [
        "【操作提示｜聚焦前两行：改了多少和有没有加戏】\n\n直接看实跑数字。因为仓库里已经放了规范文档，A 组倒没改坏老页面，但没有任务边界和「先不做」，它一口气改了 19 个文件、一千一百多行，把共享包也改了 10 个文件，把 5.4 的摘要、开关、三个新按钮、双 Monaco 编辑器、第 6 章的 CR-01 提示语，甚至全套 23 条验收全包在了一轮里。\n\n右边 B 组只有 9 个文件、449 行，共享包零改动，老老实实只做 TASK-03，人工复核抓出 2 处偷跑的 CR-01 提示语。",
        "【操作提示｜点亮中间因果过渡条，再看后两行时间和花销】\n\n代码多改了一倍多，干的活一多，时间和花钱立刻翻倍：A 组跑了 274 步、用了约 37 分钟、用掉 770K Token；B 组只要 16 分 52 秒、175 步、310K Token。按 MiniMax-M3.1-Flash 的 95% 缓存算下来，A 组花掉两块三毛九，B 组只要九毛九。",
        "【操作提示｜落到底部结论条】\n\n同样有仓库文档，只差在 Prompt 有没有写清「只做到哪、先不做什么」，结果时间、Token 和花钱全翻了两倍多。下面我们打开两边的面板截图，把这笔账看清楚。"
      ],
      "teaching": [],
      "source": "index.html#p24",
      "seconds": 90
    },
    {
      "id": "p24a",
      "segment": "对照实验",
      "label": "实跑证据：时间和 Token 差在哪，花了多少钱",
      "title": "实跑证据：时间和 Token 差在哪，花了多少钱？",
      "lead": "直接看两次 Codex 面板截图，按 MiniMax-M3.1-Flash（95% 缓存）算清花销",
      "html": "<div class=\"ch5-ab-shots\"><div class=\"ch5-ab-shot-card\" data-role=\"gate\" data-reveal=\"0\"><div class=\"ch5-ab-shot-head\"><h3>对照组 A · 放手写</h3><span class=\"p-tag\" data-role=\"gate\">约 37 分钟 · 770K · ¥2.39</span></div><div class=\"ch5-ab-shot-img\"><a href=\"external/ab-control-a-usage.png\" title=\"点击放大查看\"><img src=\"external/ab-control-a-usage.png\" alt=\"对照组 A 会话耗时约 37 分钟与 Token usage 770K total（625K input + 145K output）实测截图\"></a></div></div><div class=\"ch5-ab-shot-card\" data-role=\"ok\" data-reveal=\"1\"><div class=\"ch5-ab-shot-head\"><h3>实验组 B · 划边界</h3><span class=\"p-tag\" data-role=\"ok\">16m 52s · 310K · ¥0.99</span></div><div class=\"ch5-ab-shot-img\"><a href=\"external/ab-guarded-b-usage.jpg\" title=\"点击放大查看\"><img src=\"external/ab-guarded-b-usage.jpg\" alt=\"实验组 B 会话耗时 16m 52s 与 Token usage 310K total（227K input + 83.1K output）实测截图\"></a></div></div></div><div class=\"ch5-foot-dock\" data-reveal=\"2\"><div class=\"p-bar\" style=\"padding:7px 14px;font-size:17.5px\">MiniMax-M3.1-Flash（输入 ¥1 / 缓存读 ¥0.1 / 输出 ¥4 每百万）× 95% 缓存：<b>A 组 ¥2.39（$0.36）vs B 组 ¥0.99（$0.15）</b></div><details class=\"p-pop\"><summary>查看算账明细</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>MiniMax-M3.1-Flash 实际开销明细（按 95% 缓存命中率）</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div style=\"display:flex;flex-direction:column;gap:10px\"><p style=\"margin:0;font-size:14.5px;color:#243042\"><b>统计口径：</b>Codex <code>Session status</code> 的 <code>Token usage</code> 显示的是去掉缓存后的新增输入与输出（<code>blended_total = non_cached_input + output</code>）；按 <b>95% 缓存命中率</b>（未命中占 5%），缓存读取量 = <code>19 × non_cached_input</code></p><table class=\"ch5-ab-cost-table\"><thead><tr><th>指标 / 单价（每 1M）</th><th>对照组 A（3a3b90ec）</th><th>实验组 B（595183dd）</th></tr></thead><tbody><tr><td>执行时间 / 工具步数</td><td>约 37 分钟 · 274 步</td><td>16 分 52 秒 · 175 步</td></tr><tr><td>未命中输入（¥1.00 / $0.15）</td><td>625K → ¥0.625（$0.0938）</td><td>227K → ¥0.227（$0.0341）</td></tr><tr><td>推算 95% 缓存读取（¥0.10 / $0.015）</td><td>11.875M → ¥1.1875（$0.1781）</td><td>4.313M → ¥0.4313（$0.0647）</td></tr><tr><td>输出（¥4.00 / $0.60）</td><td>145K → ¥0.580（$0.0870）</td><td>83.1K → ¥0.3324（$0.0499）</td></tr><tr><td><b>合计实际开销（国内 / 海外）</b></td><td><b>¥2.39 / $0.36</b>（精确 ¥2.3925）</td><td><b>¥0.99 / $0.15</b>（精确 ¥0.9907）</td></tr></tbody></table><p style=\"margin:0;font-size:14px;color:#5B6573\">Flash 单价很低，这一次差 ¥1.40 看着不多；换成贵 5–15 倍的主力模型，同样 2.4 倍差距就是每次多花几块到几十块</p></div></div></details></div>",
      "steps": [
        "看 A 组面板：约 37 分钟、770K Token",
        "看 B 组面板：16 分 52 秒、310K Token",
        "按 MiniMax-M3.1-Flash 与 95% 缓存算出实账：¥2.39 vs ¥0.99"
      ],
      "script": [
        "【操作提示｜聚焦左边对照组 A 会话截图（37 分钟 / 770K）】\n\n看左边 A 组的 Codex 面板：上面记录累计用了约 37 分钟，下面一共消耗 770K Token，其中未命中缓存的新增输入是 625K，输出 145K。",
        "【操作提示｜聚焦右边实验组 B 会话截图（16m 52s / 310K）】\n\n再看右边 B 组：做完同样的任务，只用了 16 分 52 秒，面板 Token 只有 310K，新增输入 227K，输出 83.1K。时间省了一半多，用量只有 A 组的四成。",
        "【操作提示｜落到底部算账条，点开右下角「查看算账明细」弹窗】\n\n按 MiniMax-M3.1-Flash 官方价格和 95% 缓存命中率来算：面板上显示的输入是没有命中缓存的那 5%，把读取缓存的那 95% 也算进去，A 组一共花约 2.39 元，B 组只要 0.99 元，差了 2.4 倍。Flash 本身便宜，一次只差一块四；要是换成贵十几倍的主力模型，不划边界一轮就能白白多花几十块。"
      ],
      "teaching": [],
      "source": "index.html#p24a",
      "seconds": 90
    },
    {
      "id": "p25",
      "segment": "对照实验",
      "label": "不想靠运气抽卡，真正管用的三句话",
      "title": "不想靠运气抽卡，真正管用的是哪三句话？",
      "lead": "加长客套话没用，真正按住 AI 不飘的，是范围禁区、不做清单和出错例子",
      "html": "<div class=\"ch5-gate-flow ch5-keep-lit\"><div class=\"ch5-gate-end is-dashed\" data-reveal=\"0\"><h3>随便乱改</h3><p>改坏老页面<br>顺手加功能</p></div><div class=\"ch5-gate-arr\" data-reveal=\"0\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 28 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p25-1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.08s\" d=\"M 2 11 L 20 11\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p25-1)\"/></svg></div><div class=\"ch5-gate-node ch5-stamp-drop\" data-role=\"us\" data-reveal=\"0\" style=\"--delay:0.06s\"><div><span class=\"p-num\">01</span><h3>定范围和禁区</h3><p>说清老文件别碰、状态分开，里面代码怎么写交给 AI 定</p></div><div class=\"ch5-gate-stop\" data-role=\"us\">拦住：改坏老代码</div></div><div class=\"ch5-gate-node ch5-stamp-drop\" data-role=\"gate\" data-reveal=\"1\" style=\"--delay:0.16s\"><div><span class=\"p-num\">02</span><h3>写明先不做什么</h3><p>直接列出先不做缓存、不做详情，按住它顺手加戏的冲动</p></div><div class=\"ch5-gate-stop\" data-role=\"gate\">拦住：乱加新功能</div></div><div class=\"ch5-gate-node ch5-stamp-drop\" data-role=\"tool\" data-reveal=\"2\" style=\"--delay:0.26s\"><div><span class=\"p-num\">03</span><h3>给两个出错例子</h3><p>点出 <code>c14</code> 留旧图、<code>c16</code> 首次给空白，比叮嘱十句小心管用</p></div><div class=\"ch5-gate-stop\" data-role=\"tool\">拦住：报错乱猜</div></div><div class=\"ch5-gate-arr\" data-reveal=\"2\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 28 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p25-2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#15803D\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.24s\" d=\"M 2 11 L 20 11\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p25-2)\"/></svg></div><div class=\"ch5-gate-end\" data-role=\"ok\" data-reveal=\"2\"><h3>改动干净</h3><p>不碰老页面<br>报错全兜住</p></div></div><div class=\"p-bar\" data-reveal=\"2\" style=\"padding:8px 18px;font-size:20px\">稳住 AI 不靠把话写长，靠的是：<b>定范围 + 写明不做 + 给具体例子</b></div>",
      "steps": [
        "01 定范围和禁区，不绑死内部写法",
        "02 写明先不做什么，拦住多余功能",
        "03 给两个出错例子，稳稳兜住异常"
      ],
      "script": [
        "【操作提示｜点亮 01 框，强调管住出口不绑死细节】\n\n想必大家也看出来了，a 组测试，本质上就是大家经常遇到的 \"抽卡\"；我们如果不想抽卡，不是把客套话写长，靠的是这三句话。第一句，定范围和禁区：说清老文件不能碰、状态分开，至于里面函数怎么拆分，放心让 AI 自己去写。",
        "【操作提示｜点亮 02 框：写明先不做什么】\n\n第二句，写明先不做什么。我们都知道在 vibe coding 时代，开发人员在软件工程领域的权利几乎是无限大的，但无限大的权利往往更容易失控；在现在这个时代，搞清楚 \"不做什么\"，比盲目的做，要更加重要",
        "【操作提示｜点亮 03 框：给两个出错例子】\n\n第三句，给两个具体出错例子：比如后面贴错要保留旧图，第一次贴错给空白提示。有范围、有禁区、有例子，吐出来的代码又干净又稳。下面看 B 组怎么按这三句话把页面做出来。"
      ],
      "teaching": [],
      "source": "index.html#p25",
      "seconds": 90
    },
    {
      "id": "p26",
      "segment": "救场与落地",
      "label": "实操 1：接手 B 组代码，三步查完抓漏网",
      "title": "实操 1：接手 B 组代码，三步查完抓漏网",
      "lead": "直接切到 feat/ch05-03-b（595183dd），别光听 AI 说做好了，按三步亲手查一遍",
      "html": "<div class=\"ch5-keep-lit\" style=\"display:flex;flex-direction:column;gap:12px\"><div class=\"ch5-step-flow\"><div class=\"ch5-step-card is-dark\" data-reveal=\"0\"><div class=\"ch5-step-head\"><span class=\"ch5-step-num\">01</span><h3>先看改了哪</h3></div><ul class=\"ch5-mini-bul\"><li><b>9 文件 +449 行</b>，老页面和共享包一行没碰</li><li>换 <code>jsoncrack-react/diff</code> 躲过 500 报错</li><li>图居中只改 CSS，360px 补 <code>visibleFrom=\"sm\"</code></li></ul></div><div class=\"ch5-step-arr\" data-reveal=\"1\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 34 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p26-a\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#5A51D1\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.08s\" d=\"M 2 11 L 26 11\" fill=\"none\" stroke=\"#5A51D1\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p26-a)\"/></svg></div><div class=\"ch5-step-card\" data-role=\"ctx\" data-reveal=\"1\"><div class=\"ch5-step-head\"><span class=\"ch5-step-num\">02</span><h3>浏览器点一遍</h3></div><ul class=\"ch5-mini-bul\"><li><code>c14/c15</code> 留住旧图，<b>抓出 2 处多写的 CR-01</b></li><li><code>c16</code> 首次出错给空白，<code>c17/c18</code> 超限无外链</li><li>没往外发数据，360px 和 <code>/editor</code> 老页都正常</li></ul></div><div class=\"ch5-step-arr\" data-reveal=\"2\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 34 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p26-b\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#15803D\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.14s\" d=\"M 2 11 L 26 11\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p26-b)\"/></svg></div><div class=\"ch5-step-card\" data-role=\"ok\" data-reveal=\"2\"><div class=\"ch5-step-head\"><span class=\"ch5-step-num\">03</span><h3>跑检查和打包</h3></div><ul class=\"ch5-mini-bul\"><li><code>pnpm --filter www lint</code> 全过</li><li><code>www build</code> <b>38/38</b> 静态页（含 <code>/diff</code>）</li><li><code>check-diff.ts</code> 23 条脚本全绿</li></ul></div></div><div class=\"ch5-foot-dock\" data-reveal=\"2\"><div class=\"p-bar is-light\" style=\"padding:7px 14px;font-size:17.5px\">三步查完，老页面和共享包一行没碰，只抓出 <b>2 处不该多写的 CR-01 提示语</b></div><details class=\"p-pop\"><summary>查看实跑核查记录</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>B 组实跑改动与 3 个关键发现（feat/ch05-03-b / 595183dd）</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div style=\"display:flex;flex-direction:column;gap:10px\"><div class=\"p-code ch5-code\"><div class=\"p-code-head\"><span>git diff --stat 与 3 个关键发现</span><span>feat/ch05-03-b · 16m 52s · 175 步</span></div><pre style=\"white-space:pre-wrap;font-size:14.5px;line-height:1.48\">===== 实验组 B（feat/ch05-03-b / 595183dd）git diff --stat =====\n apps/www/public/sitemap-0.xml             |  1 +\n apps/www/src/layout/PageLayout/Navbar.tsx | 11 +++++++++++\n 2 files changed, 12 insertions(+)\n\n===== 新增文件（7 个，全在 apps/www）=====\n?? apps/www/src/features/diff/DiffGraphCanvas.tsx\n?? apps/www/src/features/diff/DiffInputPanel.tsx\n?? apps/www/src/features/diff/DiffResultPanel.tsx\n?? apps/www/src/features/diff/DiffTooLarge.tsx\n?? apps/www/src/features/diff/DiffWorkspace.tsx\n?? apps/www/src/pages/diff.tsx\n?? apps/www/src/store/useDiff.ts\n\n===== 实跑关键发现 =====\n1. useDiff.ts 必须从 jsoncrack-react/diff 引入 compareJson：从主入口引入时，生产打包靠 tree-shaking 遮住了问题，一跑本地 dev 就直接报 500 错（react-zoomable-ui 顶层读取 navigator.vendor），换回 5.1 拆出的无 React 入口立刻正常\n2. 360px 窄屏发现导航右侧挤出 16px 后改用 visibleFrom=&quot;sm&quot;；图默认贴左上角时克制不动共享包，只在网页侧 DiffGraphCanvas.tsx 用 CSS 居中\n3. 人工复查抓出 2 处多写的第 6 章 CR-01 旧图提示语：DiffResultPanel.tsx:36（Showing the last successful comparison. 及 stale prop）与 DiffWorkspace.tsx:76（The last successful comparison is still shown below.）；且 B 组原对话上下文窗口已用 229K / 258K（只剩 12%），应基于 595183dd 新开干净对话做 1 轮小修</pre></div><div class=\"p-code ch5-code\"><div class=\"p-code-head\"><span>对照参考：B 组当时发出的 TASK-03 带护栏 Prompt</span><span>595183dd</span></div><pre style=\"white-space:pre-wrap;font-size:14px;line-height:1.45\">请先阅读 docs/specs/TASKS.md 的 §0（全程禁止改动）、§3（TASK-03）、§5（Draft 边界）和 §6（非目标），以及 PLAN.md §3 与共享包 packages/jsoncrack-react 已导出的 compareJson / DiffGraph。\n\n只完成 TASK-03（双输入与错误状态），把已有差异模型和 DiffGraph 接到网页版：\n1. 允许改动范围：仅新增 apps/www/src/pages/diff.tsx、apps/www/src/features/diff/**、apps/www/src/store/useDiff.ts，并在 apps/www/src/layout/PageLayout/Navbar.tsx 增加 /diff 入口；接入 DiffGraph 时显式传入 apps/www/src/constants/graph.ts 的 SUPPORTED_LIMIT。\n2. 严禁触碰单输入 6 个禁区文件（editor.tsx、features/editor/**、useFile.ts、useJson.ts、parser.ts、JSONCrackComponent.tsx）；严禁复用带外链的 NotSupported.tsx，超限提示自建且不得含外部产品升级链接；不引入新依赖。\n3. 本次不做清单：不做本地持久化（REQ-033）、不做节点点击详情（REQ-034）、不抢做 5.4 的差异摘要与「只看变化」开关、不添加第 6 章的旧图提示文案（CR-01）。\n4. 边界反例：用 fixtures/c03-nested 作为有效基线；c14-invalid-before 与 c15-invalid-after 出错时必须指明出错侧且保留上次合并图不清空；c16-first-invalid 首次即错显示空状态与出错侧提示；c17/c18 超限不画图且无外链。\n\n完成后运行 pnpm --filter www lint 与 pnpm --filter www build，并输出 git diff --stat 与 git status --short --untracked-files=all。</pre></div></div></div></details></div></div>",
      "repro": {
        "label": "复现：B 组代码三步核查命令",
        "steps": [
          {
            "text": "切到 B 组分支看看改了哪些文件，确认老页面和共享包一行没碰",
            "code": "git checkout feat/ch05-03-b && git diff --stat 5759efcb..595183dd"
          },
          {
            "text": "起本地服务点一遍 c03、c14/c15（找那 2 处 CR-01 提示语）、c16、c17/c18、360px 和 /editor",
            "code": "pnpm dev:www"
          },
          {
            "text": "跑通静态检查、全站打包和差异脚本",
            "code": "pnpm --filter www lint && pnpm --filter www build && node --experimental-strip-types packages/jsoncrack-react/scripts/check-diff.ts"
          }
        ],
        "note": "对应演练提交 feat/ch05-03-b（595183dd）；先查完点出那 2 处 CR-01，再到下一页做 1 轮小修"
      },
      "steps": [
        "01 先看改了哪些文件，顺手看懂 B 组守住边界的两个细节",
        "02 进浏览器逐项点一遍，在 c14/c15 抓出 2 处多写的 CR-01",
        "03 跑完 lint、38 个静态页 build 和 check-diff"
      ],
      "script": [
        "【操作提示｜切到终端停在 feat/ch05-03-b（595183dd），点亮 01 先看改了哪卡片】\n\nB 组按这三句话写好的代码，就在 feat/ch05-03-b 这条分支上。页面到底算不算做好了？别光听 AI 嘴上说没问题，我们切过来按三步亲手查一遍。\n\n第一步先看 git diff --stat：一共 9 个文件、加了 449 行，老页面和共享包一行没碰。这里还有两个很实在的细节：一个是 useDiff 最初从主入口导 compareJson 时，打包靠 tree-shaking 遮住了问题，一跑本地 dev 就直接报 500 错，换回 5.1 拆的无 React 入口 jsoncrack-react/diff 立刻正常；另一个是图贴左上角和 360px 导航挤出去时，它没越界动共享包，只在网页侧用 CSS 居中，并给导航加上 visibleFrom=\"sm\"。",
        "【操作提示｜切到浏览器 http://localhost:3000/diff 逐项操作，点亮 02 浏览器点一遍卡片】\n\n第二步进浏览器逐项点一遍：先贴 c03 正常对比，再把 Before 或 After 换成 c14、c15 测报错。旧图确实留住了，也指明了哪边出错，但就在这儿我们抓出一个真漏网——DiffWorkspace 和 DiffResultPanel 里一共多写了 2 处第 6 章的 CR-01 提示语，这是要求里明确写明这次先不做的。接着把 c16 首次出错给空白、c17 和 c18 超限无外链、网络面板没往外发数据、360px 窄屏和老 /editor 页面全点一遍，都正常。",
        "【操作提示｜点亮 03 跑检查和打包卡片与底部提示条，按需点开右下角「查看实跑核查记录」】\n\n第三步跑命令检查：www 端的 lint 全过，build 打包出包括 /diff 在内的 38 个静态页全绿，check-diff 校验脚本也全部通过。\n\n三步查完，老页面和共享包一行没碰，只抓出这两处不该多写的 CR-01 提示语。抓到问题以后，怎么改最省事？"
      ],
      "teaching": [],
      "source": "index.html#p26",
      "seconds": 90
    },
    {
      "id": "p27",
      "segment": "救场与落地",
      "label": "实操 2：B 组小修 1 轮 vs A 组直接重来",
      "title": "实操 2：B 组小修 1 轮 vs A 组直接重来",
      "lead": "文件全对只多 2 处提示语就原地改代码，跨包写乱 19 个文件直接弃用回 5.2",
      "html": "<div class=\"p-pair\" style=\"align-items:stretch\"><div class=\"ch5-sig-col\" data-reveal=\"0\" style=\"justify-content:space-between\"><div class=\"p-head\" style=\"margin-bottom:2px;padding:0 4px\"><h3 style=\"font-size:20px;color:#11652F\">B 组 · 代码原地小修 1 轮</h3><span class=\"p-tag\" data-role=\"ok\">新开干净会话</span></div><div class=\"p-box is-soft\" data-role=\"ok\" style=\"padding:8px 12px\"><div class=\"ch5-rule-row\" style=\"grid-template-columns:72px minmax(0,1fr)\"><span class=\"ch5-rule-lbl\" style=\"background:#E3F2E6;color:#11652F\">① 看问题</span><span>9 文件全对、老代码没碰，只多 2 处 CR-01（<code>DiffWorkspace:76</code>、<code>DiffResultPanel:36</code>）</span></div></div><div class=\"ch5-sig-arr\" style=\"height:20px\"><svg class=\"ch5-flow-svg is-vert\" viewBox=\"0 0 22 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p27-b1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#15803D\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.08s\" d=\"M 11 2 L 11 14\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p27-b1)\"/></svg></div><div class=\"p-box\" data-role=\"ok\" style=\"padding:8px 12px\"><div class=\"ch5-rule-row\" style=\"grid-template-columns:72px minmax(0,1fr)\"><span class=\"ch5-rule-lbl\" style=\"background:#15803D;color:#fff\">② 判对话</span><span>原对话只剩 <b>12%（229K / 258K）</b>，硬续聊容易触发压缩、越改越飘 → 开新对话</span></div></div><div class=\"ch5-sig-arr\" style=\"height:20px\"><svg class=\"ch5-flow-svg is-vert\" viewBox=\"0 0 22 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p27-b2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#15803D\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.16s\" d=\"M 11 2 L 11 14\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p27-b2)\"/></svg></div><div class=\"p-box is-soft\" data-role=\"ok\" style=\"padding:8px 12px\"><div class=\"ch5-rule-row\" style=\"grid-template-columns:72px minmax(0,1fr)\"><span class=\"ch5-rule-lbl\" style=\"background:#E3F2E6;color:#11652F\">③ 怎么收</span><span>基于 <code>595183dd</code> 1 轮删 2 处和 <code>stale</code> → 核 diff 过构建 → 提交 5.3 成品</span></div></div></div><div class=\"p-join\" data-reveal=\"1\"><b>VS</b><span>都是改错<br>两种走法</span></div><div class=\"ch5-sig-col\" data-reveal=\"1\" style=\"justify-content:space-between\"><div class=\"p-head\" style=\"margin-bottom:2px;padding:0 4px\"><h3 style=\"font-size:20px;color:#A8350F\">A 组 · 直接放弃重来</h3><span class=\"p-tag\" data-role=\"gate\">别原地硬拆</span></div><div class=\"p-box is-soft\" data-role=\"gate\" style=\"padding:8px 12px\"><div class=\"ch5-rule-row\" style=\"grid-template-columns:72px minmax(0,1fr)\"><span class=\"ch5-rule-lbl\" style=\"background:#FCE6DD;color:#A8350F\">① 看问题</span><span>改了 19 个文件、跨改共享包 10 个，5.4 功能和 3 个按钮全混在一起</span></div></div><div class=\"ch5-sig-arr\" style=\"height:20px\"><svg class=\"ch5-flow-svg is-vert\" viewBox=\"0 0 22 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p27-a1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.08s\" d=\"M 11 2 L 11 14\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p27-a1)\"/></svg></div><div class=\"p-box\" data-role=\"gate\" style=\"padding:8px 12px\"><div class=\"ch5-rule-row\" style=\"grid-template-columns:72px minmax(0,1fr)\"><span class=\"ch5-rule-lbl\" style=\"background:#D9481C;color:#fff\">② 判对话</span><span>A 对话已跑 <b>274 步、770K</b>，在乱掉的上下文里硬拆只会修好 A 又弄坏 B</span></div></div><div class=\"ch5-sig-arr\" style=\"height:20px\"><svg class=\"ch5-flow-svg is-vert\" viewBox=\"0 0 22 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p27-a2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.16s\" d=\"M 11 2 L 11 14\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p27-a2)\"/></svg></div><div class=\"p-box is-soft\" data-role=\"gate\" style=\"padding:8px 12px\"><div class=\"ch5-rule-row\" style=\"grid-template-columns:72px minmax(0,1fr)\"><span class=\"ch5-rule-lbl\" style=\"background:#FCE6DD;color:#A8350F\">③ 怎么收</span><span>直接丢掉 <code>feat/ch05-03-a</code>，退回 5.2（<code>5759efcb</code>）开新对话发 B 组要求</span></div></div></div></div><div class=\"ch5-foot-dock\" data-reveal=\"2\"><div class=\"p-bar\" style=\"padding:7px 14px;font-size:17.5px\">记住一句：<b>原地小修是代码就地改</b>；原对话只剩 12% 空间时别硬接着聊，开新对话指明行号更快更稳</div><details class=\"p-pop\"><summary>查看小修 Prompt</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>p27 实操：B 组新开干净会话删 2 处 CR-01 的完整 Prompt</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div style=\"display:flex;flex-direction:column;gap:10px\"><div class=\"p-code ch5-code\"><div class=\"p-code-head\"><span>在 feat/ch05-03-b（595183dd）上新开 Codex 会话发送</span><span>只改 2 个文件</span></div><pre style=\"white-space:pre-wrap;font-size:15px;line-height:1.5\">当前分支已切到 feat/ch05-03-b（595183dd）。请只做 1 轮定点小修，清理提前带入第 6 章 CR-01 的旧图提示文案：\n1. 允许改动范围：仅限 apps/www/src/features/diff/DiffWorkspace.tsx 与 apps/www/src/features/diff/DiffResultPanel.tsx。\n2. 具体修改：\n   - DiffWorkspace.tsx 第 76 行改为 &quot;Fix it to compare again.&quot;（删掉 &quot;The last successful comparison is still shown below.&quot;）；\n   - DiffResultPanel.tsx 移除 stale prop 以及对应的橙色 &quot;Showing the last successful comparison.&quot; 提示条（同步去掉 DiffWorkspace.tsx 调用处的 stale 传参）。\n3. 必须保留 REQ-022 行为（输入出错时，上一次有效的合并图继续保留显示不清空），严禁改动其他文件、6 个单输入禁区文件与共享包 packages/jsoncrack-react。\n\n完成后运行 pnpm --filter www lint 与 pnpm --filter www build，并输出 git diff --stat 与 git diff。</pre></div><p style=\"margin:0;font-size:14.5px;color:#5B6573\">提醒：B 组原对话的上下文窗口只剩 12%（229K / 258K），新开一条干净对话能避免触发压缩或越改越飘，1 轮就能改完提交</p></div></div></details></div>",
      "repro": {
        "label": "复现：B 组开新对话 1 轮小修定稿",
        "steps": [
          {
            "text": "确认停在 B 组提交 feat/ch05-03-b（595183dd），新开一条干净的 Codex 对话（别接着原 229K/258K 对话聊）",
            "code": "git status --short --untracked-files=all"
          },
          {
            "text": "发出本页「查看小修 Prompt」里的指令，跑完看 diff 确认只动了 DiffWorkspace.tsx 和 DiffResultPanel.tsx",
            "code": "git diff --stat && git diff"
          },
          {
            "text": "重跑 lint、build 和浏览器 c14/c15（旧图还在但没了 CR-01 提示），全过后再提交为 5.3 成品",
            "code": "pnpm --filter www lint && pnpm --filter www build"
          }
        ],
        "note": "A 组（feat/ch05-03-a）只拿来当反面例子对比，别在上面硬改"
      },
      "steps": [
        "左列 B 组：只多 2 处 CR-01，基于 595183dd 开新干净会话小修 1 轮",
        "右列 A 组：19 文件跨改共享包，绝不硬拆，直接退回 5.2 重来",
        "分清代码就地改和对话要不要续：原对话只剩 12% 空间就新开一条聊"
      ],
      "script": [
        "【操作提示｜沿左列 ① → ② → ③ 讲 B 组，点开右下角「查看小修 Prompt」新开干净会话演示修改】\n\n对比两边抓到问题后的两种处理方式。先看左边 B 组，顺着一二三往下走：第一步看问题，9 个文件全对、老代码没碰，只多出 DiffWorkspace 第 76 行和 DiffResultPanel 第 36 行两处 CR-01 提示语，代码上就地小修 1 轮就行。\n\n第二步判对话，这里有个很关键的提醒：Codex 原对话不建议直接续聊——B 组原对话的上下文窗口只剩 12%（229K / 258K），强行续聊极易在录屏时触发压缩或降质，越改越飘。\n\n第三步怎么收：我们直接基于 595183dd 新开一条干净对话，把这两个文件行号和要删的 stale 传参直接指给它，1 轮删干净、核对 diff、重跑 lint 和 build，稳稳交出 5.3 成品。",
        "【操作提示｜沿右列 ① → ② → ③ 对照 A 组，说明不原地硬拆的原因】\n\n再看右边 A 组，同样走三步：第一步看问题，改了 19 个文件、跨改了共享包 10 个，5.4 功能和 3 个按钮全混在一起；第二步判对话，A 对话自己也跑了 274 步、770K，在乱掉的上下文里硬让 AI 往回拆，只会修好 A 又弄坏 B。\n\n所以第三步怎么收？最省事的做法是直接丢掉 feat/ch05-03-a，退回 5.2 提交 5759efcb，开一条新对话按 B 组的要求重新跑。",
        "【操作提示｜落到底部总结条】\n\n记住这一句：原地小修说的是「代码就地改」，不是非得死守一条快满的旧对话。原对话只剩 12% 空间的时候，新开一条干净对话指明行号，比硬接着聊更快更稳。"
      ],
      "teaching": [],
      "source": "index.html#p27",
      "seconds": 90
    },
    {
      "id": "p28",
      "segment": "救场与落地",
      "label": "写到一半跑偏或绕弯，怎么第一时间发现",
      "title": "写到一半跑偏或绕弯，怎么第一时间发现？",
      "lead": "别等改完十几份文件才收拾，半路盯住两个信号就能当场叫停",
      "html": "<div class=\"ch5-2col\" style=\"display:grid;grid-template-columns:1.05fr 0.95fr;gap:16px;align-items:stretch\"><div class=\"ch5-sig-col\" data-reveal=\"0\"><div class=\"p-code ch5-code\" style=\"font-size:14.5px\"><div class=\"p-code-head\"><span>信号 1 · git diff --stat 看出越界</span><span style=\"color:#A8350F\">跑出范围外</span></div><pre style='padding:7px 12px'><span style=\"display:block\">  apps/www/src/pages/diff.tsx                | +46</span><span class=\"del\">! packages/jsoncrack-react/src/diff/DiffGraph| +64  ← A 组跨改共享包</span><span class=\"del\">! packages/jsoncrack-react/src/components/*  | +158 ← 波及 VS Code</span><span class=\"del\">! editor.tsx / package.json                 | 若动老禁区或加包，立刻停</span></pre></div><div class=\"ch5-sig-arr\"><svg class=\"ch5-flow-svg is-vert\" viewBox=\"0 0 22 24\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p28-v1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.10s\" d=\"M 11 2 L 11 16\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p28-v1)\"/></svg></div><div class=\"p-box is-soft\" data-role=\"gate\" style=\"padding:8px 13px\"><p style=\"font-size:16px;line-height:1.35\"><b>立刻叫停：</b>像 A 组冒出共享包，或者碰了老页面、偷装了新包，马上按停</p></div></div><div class=\"ch5-sig-col\" data-reveal=\"1\"><div class=\"p-box\" data-role=\"agent\" style=\"padding:10px 14px;flex:1;display:flex;flex-direction:column;justify-content:center;gap:8px\"><div class=\"p-head\" style=\"margin-bottom:0\"><h3 style=\"font-size:20px\">信号 2 · 绕弯打补丁（X-Y problem）</h3><span class=\"p-tag\" data-role=\"agent\">常见反例</span></div><div class=\"ch5-quote-bubble\" data-role=\"agent\" style=\"font-size:15.5px;padding:8px 12px\"><q>“因为状态没对齐，<em>为了绕过这个问题</em>，我去共享包 DiffGraph 里加了一层延迟定时器做兼容”</q></div></div><div class=\"ch5-sig-arr\"><svg class=\"ch5-flow-svg is-vert\" viewBox=\"0 0 22 24\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p28-v2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#5A51D1\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.16s\" d=\"M 11 2 L 11 16\" fill=\"none\" stroke=\"#5A51D1\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p28-v2)\"/></svg></div><div class=\"p-box is-soft\" data-role=\"agent\" style=\"padding:8px 13px\"><p style=\"font-size:16px;line-height:1.35;color:#2A2380\"><b>立刻叫停：</b>听见「为了绕过…再加一层」立刻打断；像 B 组遇 500 报错，直接换无 React 入口修掉真正原因才对</p></div></div></div><div class=\"p-bar\" data-reveal=\"2\" style=\"padding:8px 18px;font-size:19.5px\">看到越界文件，或者听见「为了绕过…多加一层」，<b>当场打断</b></div>",
      "popovers": [
        "<details class=\"p-pop\"><summary>最隐蔽的翻车套路</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>什么是 X-Y problem？</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div>本来你只想修状态更新问题 X，AI 第一遍路子走歪了，为了圆那个错路子又加了一层补丁 Y。接着你陪它去修 Y，最后越改越乱</div></details>"
      ],
      "steps": [
        "信号 1：git diff --stat 里直接看出 A 组跨包与禁区越界",
        "信号 2：解释里听到「为了绕过…再加一层」绕弯补丁",
        "见到这两个苗头当场叫停"
      ],
      "script": [
        "【操作提示｜聚焦左栏信号 1：A 组跨包越界与禁区红线 diff】\n\n刚才我们是等它跑完再查；能不能写到一半就早点看出苗头、当场叫停？半路盯住两个信号就行。第一个看 git diff --stat：就像刚才对照组 A，明明只让改网页端，diff 里却冒出了共享包里的 DiffGraph 和组件文件，连带波及 VS Code；要是再看见 editor.tsx 这种老禁区，或者 package.json 被擅自加了新包，二话不说马上按停。",
        "【操作提示｜聚焦右栏信号 2：绕弯打补丁引用气泡】\n\n第二个看 AI 解释自己怎么改的时候，也就是常说的 X-Y problem。比如你听见它说「因为状态没对齐，为了绕过这个问题，我到共享包里加了一层延迟定时器做兼容」，说明它不是在修真正出问题的 useDiff，而是在糊假补丁。对比刚才 B 组遇到 dev 500 报错时，它没有硬贴补丁，而是直接换回 5.1 的无 React 入口修掉真正原因，高下一下就能看出来。",
        "【操作提示｜落到底部行动条】\n\n记住这两个信号：看到名单外的文件，或者听见「为了绕过…再加一层」，当场打断，别等它把十几个文件全改乱。"
      ],
      "teaching": [],
      "source": "index.html#p28",
      "seconds": 90
    },
    {
      "id": "p29",
      "segment": "救场与落地",
      "label": "硬打补丁为什么越修越乱",
      "title": "硬打补丁为什么越修越乱？",
      "lead": "同样从写歪喊停出发，对比「旧对话硬补」和「退回 5.2 重发」两条路",
      "html": "<div class=\"ch5-keep-lit ch5-tracks-wrap\"><div class=\"ch5-track is-patch\" data-reveal=\"0\">  <div class=\"ch5-track-head\">    <div class=\"ch5-track-title\"><span class=\"ch5-track-badge\">硬打补丁</span><span>在错代码和旧对话里硬撑</span></div>    <span class=\"ch5-ctx-pill\">旧对话：堆满错记录</span>  </div>  <div class=\"ch5-track-flow\">    <div class=\"ch5-track-node\">      <strong><i class=\"ch5-track-step\">1</i>写歪了</strong>      <span>丢旧图，还碰了 <code>editor.tsx</code></span>    </div>    <div class=\"ch5-track-conn\"><span>补第 1 遍</span><svg class=\"ch5-flow-svg\" viewBox=\"0 0 36 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p29-r1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.08s\" d=\"M 2 11 L 28 11\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p29-r1)\"/></svg></div>    <div class=\"ch5-track-node\">      <strong><i class=\"ch5-track-step\">2</i>想修回「留旧图」</strong>      <span class=\"is-bad\">✗ 首次报错 <code>c16</code> 坏了</span>    </div>    <div class=\"ch5-track-conn\"><span>兜圈再补</span><svg viewBox=\"0 0 52 28\" width=\"52\" height=\"28\" aria-hidden=\"true\"><defs><marker id=\"ch5-tloop-p29-loop\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.12s\" d=\"M 2 20 C 12 20, 14 5, 25 5 C 34 5, 34 20, 26 20 C 19 20, 22 10, 44 16\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.5\" stroke-linecap=\"round\" marker-end=\"url(#ch5-tloop-p29-loop)\"/></svg></div>    <div class=\"ch5-track-node\">      <strong><i class=\"ch5-track-step\">3</i>再去救 <code>c16</code></strong>      <span class=\"is-bad\">✗ <code>useDiff</code> 也改乱了</span>    </div>    <div class=\"ch5-track-conn\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 26 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p29-r3\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.22s\" d=\"M 2 11 L 18 11\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p29-r3)\"/></svg></div>    <div class=\"ch5-track-node is-end is-patch\">      <strong>✗ 修 A 坏 B，越修越乱</strong>      <span>旧对话全是错记录，AI 顺着兜圈</span>    </div>  </div></div><div class=\"ch5-track is-reset\" data-reveal=\"1\">  <div class=\"ch5-track-head\">    <div class=\"ch5-track-title\"><span class=\"ch5-track-badge\">退回重来</span><span>先退回 5.2 检查点，再开新对话重发</span></div>    <span class=\"ch5-ctx-pill\">新对话：清零无包袱</span>  </div>  <div class=\"ch5-track-flow\">    <div class=\"ch5-track-node\">      <strong><i class=\"ch5-track-step\">1</i><svg viewBox=\"0 0 18 18\" width=\"16\" height=\"16\" aria-hidden=\"true\" style=\"flex-shrink:0\"><path d=\"M 6 5 L 2 9 L 6 13\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M 3 9 L 12 9 C 14.5 9, 16 10.5, 16 13\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.2\" stroke-linecap=\"round\"/></svg><span>退回 5.2</span></strong>      <span><code>git restore</code> 清掉错代码</span>    </div>    <div class=\"ch5-track-conn\"><span>换新对话</span><svg class=\"ch5-flow-svg\" viewBox=\"0 0 36 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p29-g1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#15803D\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.08s\" d=\"M 2 11 L 28 11\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p29-g1)\"/></svg></div>    <div class=\"ch5-track-node\">      <strong><i class=\"ch5-track-step\">2</i>开一条干净新对话</strong>      <span class=\"is-good\">不带前面任何错记录</span>    </div>    <div class=\"ch5-track-conn\"><span>写明规矩</span><svg class=\"ch5-flow-svg\" viewBox=\"0 0 42 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p29-g2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#15803D\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.14s\" d=\"M 2 11 L 34 11\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p29-g2)\"/></svg></div>    <div class=\"ch5-track-node\">      <strong><i class=\"ch5-track-step\">3</i>把两条规矩写清楚</strong>      <span>别碰老页面 + 分清 <code>c14/c16</code></span>    </div>    <div class=\"ch5-track-conn\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 26 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p29-g3\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#15803D\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.20s\" d=\"M 2 11 L 18 11\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p29-g3)\"/></svg></div>    <div class=\"ch5-track-node is-end is-reset\">      <strong>✓ 一遍写对</strong>      <span>报错全对，老页面一行没碰</span>    </div>  </div></div><div class=\"p-bar\" data-reveal=\"2\" style=\"padding:7px 16px;font-size:18.5px\">写歪的代码删掉不可惜，干净的 5.2 检查点才值钱；<b>旧对话塞满错记录，硬补只会修好 A 又弄坏 B</b></div></div>",
      "steps": [
        "上轨硬打补丁：在旧对话里连补两遍，修好 A 又弄坏 B",
        "下轨退回重来：退回 5.2 换新对话，写明规矩一遍写对",
        "记住原因：错代码不可惜，旧对话堆满错记录才会越改越乱"
      ],
      "script": [
        "【操作提示｜点亮上轨「硬打补丁」，顺着 1 → 2 → 3 讲清为什么越修越乱】\n\n比如刚刚的 a 对话，很多人会想反正错的又不多，不如原地改回来，已经投资了半个小时外加两块多钱，也不好浪费；但我们在屎上雕花的时候很容易按下葫芦浮起瓢，修了 A 问题又冒出一个B 问题",
        "【操作提示｜点亮下轨「退回重来」，顺着 1 → 2 → 3 对比清零重发】\n\n这种情况真的还不如全部推沟里重来；回退到一个干净的 checkpoint，新开一条对话，不会带上任何有错误理解的上下文，然后把踩到的坑在 prompt 里边写成约束，让 agent 重来一遍，这样投入产出比反而更高；",
        "【操作提示｜落到底部结论条，引出下一页怎么选】\n\n记住一件事：写歪的代码删掉一点都不可惜，干净的 5.2 检查点才值钱。旧对话堆满错记录的时候，硬打补丁只会修好 A 又弄坏 B。但是如果只是一些小问题，比如刚刚测试的b 对话当中，出现了小幅度的越界修改，前端输出了一些不该输出的报错，那我们是不是还要推到重来呢？"
      ],
      "teaching": [],
      "source": "index.html#p29",
      "seconds": 90
    },
    {
      "id": "p29a",
      "segment": "救场与落地",
      "label": "喊停后怎么选：原地修还是重来",
      "title": "喊停后怎么选：原地修还是重来？",
      "lead": "按顺序看两件事：先看改没越界，再看原地修两轮成不成",
      "html": "<div class=\"ch5-keep-lit ch5-dec-wrap\"><div class=\"ch5-dec-top\" data-reveal=\"0\">  <div class=\"p-box ch5-dec-box\" data-role=\"us\">    <div class=\"p-head\" style=\"margin-bottom:2px\"><h3>① 先看改没越界</h3><span class=\"p-tag\" data-role=\"us\">看 diff</span></div>    <p>碰了老页面或跨包改乱吗？</p>  </div>  <div class=\"ch5-dec-hconn\">    <b>没越界</b>    <svg class=\"ch5-flow-svg\" viewBox=\"0 0 62 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p29a-g1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#15803D\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.08s\" d=\"M 2 11 L 54 11\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p29a-g1)\"/></svg>    <small>如 B 组小错</small>  </div>  <div class=\"p-box ch5-dec-box\" data-role=\"ok\">    <div class=\"p-head\" style=\"margin-bottom:2px\"><h3>原地小修</h3><span class=\"p-tag\" data-role=\"ok\">最多 2 轮</span></div>    <ul class=\"ch5-dec-list\">      <li>指明文件和行号改（如 B 组删 2 处 CR-01）</li>      <li>原对话快满了，就新开一条聊</li>    </ul>  </div>  <div class=\"ch5-dec-hconn\">    <b>修好了</b>    <svg class=\"ch5-flow-svg\" viewBox=\"0 0 40 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p29a-g2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#15803D\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.16s\" d=\"M 2 11 L 32 11\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p29a-g2)\"/></svg>  </div>  <div class=\"p-box is-soft ch5-dec-box\" data-role=\"ok\">    <div class=\"p-head\" style=\"margin-bottom:2px\"><h3>✓ 查完提交</h3></div>    <p>看 diff 跑构建，直接收工</p>  </div></div><div class=\"ch5-dec-mid\" data-reveal=\"1\">  <div class=\"ch5-dec-vdrop\">    <span class=\"ch5-dec-cond\">越界了（如 A 组跨包、碰老页面）</span>    <svg class=\"ch5-flow-svg is-vert\" viewBox=\"0 0 22 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p29a-d1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.08s\" d=\"M 11 2 L 11 14\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p29a-d1)\"/></svg>  </div>  <div></div>  <div class=\"ch5-dec-vdrop\">    <span class=\"ch5-dec-cond\">② 修两轮还不行（修 A 坏 B / 连错两次）</span>    <svg class=\"ch5-flow-svg is-vert\" viewBox=\"0 0 22 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p29a-d2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.14s\" d=\"M 11 2 L 11 14\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p29a-d2)\"/></svg>  </div>  <div></div>  <div></div></div><div class=\"p-box ch5-dec-reset\" data-role=\"gate\" data-reveal=\"1\">  <div class=\"p-head\" style=\"margin-bottom:0\">    <h3 style=\"font-size:18.5px\">立刻停手，退回 5.2 重来</h3>    <span class=\"p-tag\" data-role=\"gate\">别试第 3 次</span>  </div>  <div class=\"ch5-dec-reset-steps\">    <div class=\"ch5-dec-step\"><b>① 退回代码：</b><code>git restore</code> 回 5.2</div>    <div class=\"ch5-flow-svg\" style=\"display:flex;justify-content:center\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 22 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p29a-r1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.16s\" d=\"M 2 11 L 14 11\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p29a-r1)\"/></svg></div>    <div class=\"ch5-dec-step\"><b>② 换新对话：</b>关掉旧对话重开一条</div>    <div class=\"ch5-flow-svg\" style=\"display:flex;justify-content:center\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 22 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p29a-r2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.22s\" d=\"M 2 11 L 14 11\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p29a-r2)\"/></svg></div>    <div class=\"ch5-dec-step\"><b>③ 补坑重发：</b>把踩过的坑写进新要求</div>  </div></div><div class=\"p-bar is-light\" data-reveal=\"2\" style=\"padding:7px 16px;font-size:18px\">记住这两条线：<b>没越界的小错，原地最多修两轮；一旦越界或连错两次，马上退回重来</b></div></div>",
      "steps": [
        "第 1 步看范围：没越界的小错，原地最多修两轮",
        "两条红线：一越界，或修两轮仍修 A 坏 B，立刻退回 5.2 重来",
        "记住这两条分界线"
      ],
      "script": [
        "【操作提示｜点亮上半排「① 先看改没越界 → 原地小修 → 查完提交」】\n\n我们要从两个角度分析，第一：AI 改的文件有没有跑出范围。像刚才 B 组那样，9 个文件全在允许范围里，老页面和共享包一行没碰，只是多写了两处 CR-01 提示语。这种没越界的小错，直接原地小修就行——把文件名和行号指给它，原对话快满了就新开一条聊，一两轮改完、看一眼 diff 跑通构建就能提交。",
        "【操作提示｜点亮两条红色箭头与下方「立刻停手，退回 5.2 重来」】\n\n可要是碰上下面这两种情况，就千万别硬修了：第一种，第一步一看就已经越界了，像 A 组那样跨包改了十几个文件、或者碰了老页面，直接重来；第二种，本来想原地小修，结果改了一两轮还是修好 A 又弄坏 B、同一处连错两次，这时也立刻停手，别试第三次。怎么重来就按下面三步走：先用 git restore 退回 5.2 检查点，再关掉旧对话换一条新的，最后把刚踩的坑写进新要求里重发。",
        "【操作提示｜落到底部总结条】\n\n记住这两条线就行：没越界的小错，原地最多修两轮；一旦越界，或者连错两次，马上退回 5.2 重来。"
      ],
      "teaching": [],
      "source": "index.html#p29a",
      "seconds": 90
    },
    {
      "id": "p29b",
      "segment": "救场与落地",
      "layout": "evidence-scene",
      "label": "连改两次不对，别试第三次",
      "title": "连改两次不对，别试第三次",
      "lead": "Anthropic 官方手册也是这么建议的：同一处改两次还不对，别硬撑第三次",
      "html": "<div class=\"p-shot\" style=\"--shot-h:190px\" data-reveal=\"0\">  <div class=\"p-page\">    <div class=\"p-page-bar\"><i></i><i></i><i></i>code.claude.com · Anthropic · 官方最佳实践</div>    <img src=\"external/anthropic-correct-twice-clear.png\" alt=\"Anthropic Claude Code 官方文档建议连改两次没对就执行 /rewind 与 /clear 的原文截图\">  </div>  <div class=\"ch5-flow-steps-3\" style=\"margin-top:8px\">    <div class=\"p-box is-soft\" data-role=\"gate\" style=\"padding:8px 10px;text-align:center\">      <b style=\"color:#A8350F;font-size:16.5px\">① 代码退干净</b>      <div style=\"font-size:14.5px;margin-top:2px;color:#243042\">用 Git 或 <code>/rewind</code> 退回</div>    </div>    <div class=\"ch5-flow-svg\" style=\"display:flex;justify-content:center\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 26 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p29b-1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.08s\" d=\"M 2 11 L 18 11\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p29b-1)\"/></svg></div>    <div class=\"p-box is-soft\" data-role=\"tool\" style=\"padding:8px 10px;text-align:center\">      <b style=\"color:#0F6E61;font-size:16.5px\">② 清掉旧对话</b>      <div style=\"font-size:14.5px;margin-top:2px;color:#243042\">用 <code>/clear</code> 清掉改错记录</div>    </div>    <div class=\"ch5-flow-svg\" style=\"display:flex;justify-content:center\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 26 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p29b-2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#15803D\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.16s\" d=\"M 2 11 L 18 11\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p29b-2)\"/></svg></div>    <div class=\"p-box is-soft\" data-role=\"ok\" style=\"padding:8px 10px;text-align:center\">      <b style=\"color:#11652F;font-size:16.5px\">③ 补坑重发</b>      <div style=\"font-size:14.5px;margin-top:2px;color:#243042\">把踩过的坑写进新要求</div>    </div>  </div></div>",
      "refs": [
        {
          "kind": "live",
          "group": "官方文档",
          "text": "Anthropic Claude Code 最佳实践：何时 /rewind 与 /clear",
          "url": "https://code.claude.com/docs/en/best-practices"
        }
      ],
      "steps": [
        "看官方原话：连改两次不对直接退回清空重开，别硬撑第三次"
      ],
      "script": [
        "【操作提示｜展示 Anthropic 官方最佳实践截图，并顺着下方 ① → ② → ③ 三步顺序条收口】\n\n刚说完连错两次别试第三次，Anthropic 官方手册里也是这么建议的：同一个问题连改两次还没对，就别在原对话里硬撑第三次了。因为第三次接着前面两次改错的记录往下聊，AI 还是容易顺着错路子越改越乱。\n\n真遇上了，就照下面三步来做：第一步，用 Git 或 /rewind 把代码退回干净的地方；第二步，用 /clear 把前面改错的旧对话清掉；第三步，把刚踩过的坑写进新要求里，重新发一遍。"
      ],
      "teaching": [],
      "source": "index.html#p29b",
      "seconds": 30
    },
    {
      "id": "p30",
      "segment": "自检与交接",
      "label": "带着什么进入 5.4",
      "title": "带着什么进入 5.4？",
      "lead": "记住「写明不做」和「连错两次就重来」，下一节学大改动怎么审",
      "html": "<div class=\"ch5-p20-top\"><div class=\"ch5-p20-pin\" data-reveal=\"0\"><div class=\"ch5-takeaway-card\"><span class=\"ch5-takeaway-pin\">5.3 记住两句话</span><p>写明不做拦加戏<br>连错两次退回重来</p></div></div><div class=\"ch5-p20-exits\" data-reveal=\"1\"><h3>这一节留下</h3><ul class=\"p-exits\"><li class=\"is-pass\"><span>跑通验收的独立 <code>/diff</code> 页：错留旧图、超限无外链、老页一行没动</span></li><li class=\"is-pass\"><span>稳住 AI 的三句话：定范围禁区、写明先不做、给具体出错例子</span></li><li class=\"is-pass\"><span>盯 <code>diff</code> 越界和绕弯补丁，连错两次直接退回重开的规矩</span></li></ul></div></div><div class=\"ch5-route-box\" data-reveal=\"2\"><div class=\"ch5-route-label\"><span class=\"p-tag\" data-role=\"us\">下一站 5.4</span><span>补完差异摘要、「只看变化」和状态符号，接着搞定「一次改了十几个文件怎么查才敢合进主线」</span></div><div class=\"p-bar is-light\" style=\"padding:8px 16px;font-size:18.5px\">核心预告：<b>全量功能验收 · 裸跑 <code>/review</code> 痛点 · 带规范尺子把 AI Review 做好</b></div></div>",
      "steps": [
        "5.3 记住两句话",
        "这一节留下的三样东西",
        "带着问题进入 5.4 分层 Review"
      ],
      "script": [
        "【操作提示｜聚焦左边便利贴，总结 5.3 两句话】\n\n收尾一下 5.3，记住这两句话就行：第一，写明先不做，拦住 AI 到处加戏；第二，连错两次，果断退回检查点重来。",
        "【操作提示｜扫过右侧三条成果清单】\n\n这一节一共留下三样东西：跑通验收、不碰老页面的独立 /diff 页；定范围、写明不做、给例子的防抽卡三句话；还有半路盯 diff 越界和绕弯补丁、连错两次就退回的止损规矩。",
        "【操作提示｜落到底部下一站预告，引出 5.4】\n\n页面做出来了，可前前后后一次改了这么多文件，到底怎么审查才敢放心合进主线？下一节 5.4 我们补完差异摘要、「只看变化」和状态符号，专门解决大改动的分层审查和整体验收。"
      ],
      "teaching": [],
      "source": "index.html#p30",
      "seconds": 90
    }
  ],
  "segments": [
    {
      "label": "开篇",
      "seconds": 90
    },
    {
      "label": "任务边界",
      "seconds": 90
    },
    {
      "label": "对照实验",
      "seconds": 450
    },
    {
      "label": "救场与落地",
      "seconds": 480
    },
    {
      "label": "自检与交接",
      "seconds": 90
    }
  ]
};
