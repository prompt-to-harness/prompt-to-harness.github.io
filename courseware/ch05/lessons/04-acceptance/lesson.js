window.lesson = {
  "title": "改了一大堆怎么敢用？分层 Review 与整体验收",
  "chapter": "第 5 章 · SDD",
  "section": "05.04",
  "summary": "补齐摘要、「只看变化」与状态符号并走完全套验收；重点掌握改了一堆文件怎么按四层漏斗快速 Review、用三要素抓出 /review 假意见，以及哪些检查用脚本锁死、哪些省掉",
  "prep": [
    "确认教学分支停在 5.3 检查点，TASK-01~TASK-03 已完成且共享包已最新 build",
    "启动 pnpm dev:www（开发环境上限 2000），准备浏览器 360px 窄屏、Network 面板与灰度检查",
    "编辑器打开 ACCEPTANCE.md（AC-01~AC-23）、TASKS.md（TASK-04）与全部 20 组素材（含 c23-single-input）",
    "确认网络/代理可访问 Google Fonts，避免 pnpm --filter www build 时 next/font 拉字体报错"
  ],
  "scenes": [
    {
      "id": "p31",
      "segment": "开篇",
      "label": "改了一大堆怎么敢用？分层 Review 与整体验收",
      "title": "改了一大堆，怎么才敢合入？",
      "lead": "5.4 一边把摘要、筛选和状态符号补全，一边正面解决三件烦心事：十几个文件怎么审、AI 审查怎么抓假意见、检查做多重才不累",
      "html": "<ol class=\"p-map\"><li class=\"is-done\"><b>5.1</b>差异模型</li><li class=\"is-done\"><b>5.2</b>合并图</li><li class=\"is-done\"><b>5.3</b>双输入</li><li class=\"is-now\"><b>5.4</b>整体验收</li><li><b>5.5</b>可带走的招数</li></ol><div class=\"ch5-cover-grid\"><div class=\"p-box is-soft\" data-role=\"ctx\" data-reveal=\"1\"><span class=\"p-tag\" data-role=\"ctx\">5.1–5.3 已就位</span><h3>模型、合并图与 /diff 双输入都已跑通</h3><p>界面还差差异摘要、「只看变化」开关与符号定稿；前几步攒下来，已经横跨共享包与网页端十几个文件</p></div><div class=\"ch5-cover-arrow\" data-reveal=\"2\" aria-hidden=\"true\"><svg viewBox=\"0 0 46 22\" width=\"46\" height=\"22\"><defs><marker id=\"ch5-cov-arr-4\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#243042\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.08s\" d=\"M 3 11 L 37 11\" fill=\"none\" stroke=\"#243042\" stroke-width=\"3\" stroke-linecap=\"round\" marker-end=\"url(#ch5-cov-arr-4)\"/></svg></div><div class=\"p-box\" data-role=\"us\" data-reveal=\"2\"><span class=\"p-tag\" data-role=\"us\">5.4 要拿下三件事</span><ul class=\"ch5-mini-list\"><li>功能收尾：补齐摘要、筛选、去掉颜色也能认出的符号（<code>AC-21</code>）与三端回归</li><li>大改动 Review：<b>四层漏斗快速审法</b>，外加用三要素抓出 <code>/review</code> 假意见</li><li>拿捏检查力度：分清<b>不能出事的硬检查</b>与<b>多此一举的过度检查</b>，发现问题按层级找源头</li></ul></div></div>",
      "steps": [
        "本章位置",
        "5.1–5.3 已就位",
        "5.4 要拿下三件事"
      ],
      "script": [
        "【操作提示｜停在 5.4 封面页，承接前 3 节】\n\n前 3 节已经把差异计算、合并图和双输入 /diff 全部拉通了，现在整个仓库前前后后已经动了十几个文件。\n\n真到快交付的时候，大家最常卡住的问题不是写不出来，而是：改了这么多，我到底怎么才敢把它合进主线？",
        "【操作提示｜聚焦左边「5.1–5.3 已就位」状态卡】\n\n页面目前还剩摘要统计、「只看变化」开关和颜色以外的符号这三块小收尾。因为前面几步跨了共享包和网页端，光靠一行行通读源码已经完全看不过来了。",
        "【操作提示｜点亮右边三项本节目标】\n\n所以 5.4 我们干三件事：把最后三个 UI 小收尾补全、学会用四层漏斗快速审大改动并抓 /review 的假意见，再搞明白哪些检查该用脚本死守、哪些千万别乱写测试为难自己。"
      ],
      "teaching": [],
      "source": "index.html#p31",
      "seconds": 90
    },
    {
      "id": "p32",
      "segment": "收尾锚点",
      "label": "收尾只补三处界面细节，为什么现在还不敢直接合",
      "title": "收尾只补三处细节，为什么现在还不敢直接合？",
      "lead": "TASK-04 本身只补三块小东西，但前四步攒下跨两包十几个文件的改动量，从头读到尾早就看不动了",
      "html": "<div class=\"ch5-arch\" data-reveal=\"0\"><div class=\"ch5-arch-chain\"><div class=\"ch5-arch-node is-done\" data-role=\"ok\"><div><div class=\"ch5-arch-top\"><span><code>src/diff/ · 不带 React</code></span><span class=\"ch5-arch-badge\">✓ 已验证</span></div><h3>5.1 差异模型</h3></div><p>按路径比对、处理 null，配脚本自查</p></div><div class=\"ch5-arch-node is-done\" data-role=\"ok\"><div><div class=\"ch5-arch-top\"><span><code>DiffGraph + 节点状态</code></span><span class=\"ch5-arch-badge\">✓ 已验证</span></div><h3>5.2 合并图</h3></div><p>留住删除项、算可见范围、卡住上限</p></div><div class=\"ch5-arch-node is-done\" data-role=\"ok\"><div><div class=\"ch5-arch-top\"><span><code>pages/diff + useDiff</code></span><span class=\"ch5-arch-badge\">✓ 已验证</span></div><h3>5.3 双输入页面</h3></div><p>独立页面、出错留旧图、超限不跳外链</p></div><div class=\"ch5-arch-node is-active\" data-role=\"us\"><div><div class=\"ch5-arch-top\"><span><code>图标定稿 · 全套验收</code></span><span class=\"ch5-arch-badge\">本节实现</span></div><h3>5.4 摘要 · 筛选 · 验收</h3></div><p>补齐摘要筛选，三端检查全通过</p></div></div><div class=\"ch5-arch-guard\"><b>隔离保护（全程不动）：</b><span><code>parser.ts</code></span> · <span><code>JSONCrackComponent</code></span> · <span><code>pages/editor</code></span> · <span><code>features/editor</code></span> · <span><code>useFile / useJson</code></span></div></div><div class=\"ch5-2col\" style=\"display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:stretch\"><div class=\"p-set\" data-role=\"ctx\" data-reveal=\"1\" style=\"padding:9px 14px\"><h3 style=\"font-size:19px;margin:0 0 6px\">TASK-04 只补这三处细节</h3><div class=\"p-items\" style=\"gap:5px\"><div class=\"p-item\" style=\"font-size:15.5px;padding:4px 10px\"><b>差异摘要：</b>只数直接改动（<code>c03</code> 算 3 不算 5），不抢做 <code>REQ-036</code></div><div class=\"p-item\" style=\"font-size:15.5px;padding:4px 10px\"><b>只看变化：</b>保留必要父节点与 <code>removed</code>，切开关不改数字</div><div class=\"p-item\" style=\"font-size:15.5px;padding:4px 10px\"><b>符号定稿：</b>灰度下也能辨认四状态（<code>AC-21</code>），不写 <code>CR-01</code></div></div></div><div class=\"p-box\" data-role=\"gate\" data-reveal=\"2\" style=\"padding:10px 16px;display:flex;flex-direction:column;justify-content:space-between;gap:6px\"><div><div class=\"p-head\" style=\"margin-bottom:4px\"><h3 style=\"font-size:20px\">合进主线前最真实的纠结</h3><span class=\"p-tag\" data-role=\"gate\">不敢拍板</span></div><p class=\"p-big\" style=\"font-size:23px;color:#A8350F\">4 步累积 · 跨 2 个包 · 十几个文件</p></div><div class=\"ch5-miss-chips\"><span class=\"p-chip\" data-role=\"gate\" style=\"font-size:14.5px\">✗ 逐行硬读早看花眼</span><span class=\"p-chip\" data-role=\"gate\" style=\"font-size:14.5px\">✗ 硬拆小提交反割裂</span><span class=\"p-chip\" data-role=\"gate\" style=\"font-size:14.5px\">✗ 全信 AI 总结心里虚</span></div></div></div>",
      "steps": [
        "UI 收尾在架构里的位置",
        "TASK-04 要补的三处细节",
        "十几个文件改完后不敢签字的痛点"
      ],
      "script": [
        "【操作提示｜指向顶部架构条里的最后一块 UI】\n\n先定位一下位置：底下三块都已经亮绿灯了，今天只剩最右边 UI 收尾这一格。",
        "【操作提示｜点亮左侧 TASK-04 列表，读清三项收尾内容】\n\nTASK-04 要补的功能一眼就能数完：差异摘要只数直接改动，比如嵌套示例 c03 算 3 个不算 5 个；「只看变化」开起来要留住必要父节点和删掉的节点；状态符号保证拿掉颜色还能认得出。",
        "【操作提示｜点亮右侧红框纠结卡片】\n\n东西很小，可真到签字合入的时候人很容易发虚：4 个阶段攒了十几个文件，硬从头读到尾会看花眼；强行拆成几十个小 commit 又把完整功能割裂了；光让 AI 总结一句「一切正常」，谁心里都没底。"
      ],
      "teaching": [],
      "source": "index.html#p32",
      "seconds": 90
    },
    {
      "id": "p33",
      "segment": "大改动 Review",
      "label": "改了十几个文件硬读不动，大改动怎么 Review",
      "title": "改了十几个文件硬读不动，大改动怎么 Review？",
      "lead": "别在十几个文件里平均用力：按四层漏斗从粗到细筛一遍，把人的眼力全留给最关键那 20% 核心规则",
      "html": "<div class=\"ch5-funnel ch5-keep-lit\"><div class=\"ch5-funnel-row\" data-reveal=\"0\"><div class=\"ch5-funnel-well\"><div class=\"ch5-funnel-tier ch5-stamp-drop\" data-role=\"us\" style=\"--w:100%;--delay:0.04s\"><strong>L1 · 30 秒看形状</strong><span>扫 <code>git diff --stat</code> · 有没有碰禁区或加包</span></div></div><div class=\"ch5-branch-arr\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 26 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p33-1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#243042\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.08s\" d=\"M 2 11 L 18 11\" fill=\"none\" stroke=\"#243042\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p33-1)\"/></svg></div><div class=\"ch5-funnel-out\" data-role=\"us\"><b>形状不对直接打回</b>，代码一行不读</div></div><div class=\"ch5-funnel-row\" data-reveal=\"0\"><div class=\"ch5-funnel-well\"><div class=\"ch5-funnel-tier ch5-stamp-drop\" data-role=\"tool\" style=\"--w:84%;--delay:0.12s\"><strong>L2 · 跑工具先筛</strong><span>校验脚本 + 三端 <code>lint/build</code> + 页面走查</span></div></div><div class=\"ch5-branch-arr\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 26 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p33-2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#2F6FED\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.14s\" d=\"M 2 11 L 18 11\" fill=\"none\" stroke=\"#2F6FED\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p33-2)\"/></svg></div><div class=\"ch5-funnel-out\" data-role=\"tool\">自动工具先帮你拦掉 <b>80% 表面错</b></div></div><div class=\"ch5-funnel-row\" data-reveal=\"1\"><div class=\"ch5-funnel-well\"><div class=\"ch5-funnel-tier ch5-stamp-drop\" data-role=\"gate\" style=\"--w:68%;--delay:0.20s\"><strong>L3 · 精读 20% 核心</strong><span>只盯死状态切换、计数规则与上限逻辑</span></div></div><div class=\"ch5-branch-arr\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 26 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p33-3\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.20s\" d=\"M 2 11 L 18 11\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p33-3)\"/></svg></div><div class=\"ch5-funnel-out\" data-role=\"gate\">按钮间距与样式<b>去浏览器看</b>，别在源码死磕</div></div><div class=\"ch5-funnel-row\" data-reveal=\"1\"><div class=\"ch5-funnel-well\"><div class=\"ch5-funnel-tier ch5-stamp-drop\" data-role=\"agent\" style=\"--w:54%;--delay:0.28s\"><strong>L4 · 反问 AI 自证</strong><span>追问假设与最怕哪一处改崩</span></div></div><div class=\"ch5-branch-arr\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 26 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p33-4\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#6D28D9\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.26s\" d=\"M 2 11 L 18 11\" fill=\"none\" stroke=\"#6D28D9\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p33-4)\"/></svg></div><div class=\"ch5-funnel-out\" data-role=\"agent\">顺着回答<b>定向抽看对应源码</b></div></div></div><div class=\"p-bar\" data-reveal=\"2\" style=\"padding:8px 18px;font-size:19.5px\">提交拆分原则：按<b>「能单独跑通、能单独撤回的小功能块」</b>（5.1–5.4），别为了凑数强拆碎 commit</div>",
      "steps": [
        "L1 先看形状与 L2 工具先筛 80% 错",
        "L3 精读 20% 核心逻辑与 L4 反问自证",
        "按可单独验证和撤回的小功能块提交"
      ],
      "script": [
        "【操作提示｜展开 L1 与 L2 上半部分漏斗】\n\n别在十几个文件上平均用力，拿这套四层漏斗从上往下筛。L1 花 30 秒看 git diff --stat 的形状——只要发现禁区被碰了或偷加了包，直接打回，里面一行代码不看。形状对了进 L2，让脚本和三端 lint/build 跑一遍，自动工具能提前帮你拦掉八成低级错。",
        "【操作提示｜展开 L3 与 L4 下半部分漏斗】\n\n工具全绿以后进 L3，把人的精力全集中在最关键那 20% 源码上：状态切换、计数逻辑和节点上限，至于按钮边距、样式 JSX，去浏览器扫一眼比读代码快多了。最后 L4 反问 AI 一句：你做了哪些假设、最怕哪块改崩，顺着它说的地方抽查看一遍。",
        "【操作提示｜落到底部 commit 拆分提示条】\n\n提交也是按「能单独跑通、能单独撤回的小功能块」去整理，像 5.1 到 5.4 一节一块，不要为了形式把改一半的半成品硬拆碎提交。"
      ],
      "teaching": [],
      "source": "index.html#p33",
      "seconds": 90
    },
    {
      "id": "p34",
      "segment": "大改动 Review",
      "label": "用 /review 让 AI 帮审代码，怎么抓出它的假意见",
      "title": "用 /review 让 AI 帮审代码，怎么抓出它的假意见？",
      "lead": "把 /review 常吐出来的三种假把式摆到桌面上：AI 只是先帮你过第一遍，真伪全靠三要素当场验",
      "html": "<div class=\"ch5-spot-wrap ch5-keep-lit\"><div class=\"ch5-spot-row\" data-reveal=\"0\"><div class=\"ch5-quote-bubble\" data-role=\"agent\" style=\"font-size:16px;padding:8px 13px\"><q>“这里 <code>node.path</code> <em>没有判空</em>，运行时可能抛 TypeError”</q></div><div class=\"ch5-spot-mid\"><span class=\"p-chip\" data-role=\"gate\" style=\"font-size:14.5px\">✗ 瞎报空错</span><svg class=\"ch5-flow-svg\" viewBox=\"0 0 92 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p34-1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.10s\" d=\"M 2 11 L 84 11\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p34-1)\"/></svg></div><div class=\"ch5-spot-truth ch5-stamp-drop\" style=\"--delay:0.12s\"><b>真相：</b>只扫了眼前几行 diff，没看上游类型已经收窄，纯属虚空挑刺</div></div><div class=\"ch5-spot-row\" data-reveal=\"0\"><div class=\"ch5-quote-bubble\" data-role=\"agent\" style=\"font-size:16px;padding:8px 13px\"><q>“建议把变量 <code>cnt</code> <em>重命名为 count</em> 以提升可读性”</q></div><div class=\"ch5-spot-mid\"><span class=\"p-chip\" data-role=\"gate\" style=\"font-size:14.5px\">✗ 抓小放大却漏真虫</span><svg class=\"ch5-flow-svg\" viewBox=\"0 0 92 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p34-2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.22s\" d=\"M 2 11 L 84 11\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p34-2)\"/></svg></div><div class=\"ch5-spot-truth ch5-stamp-drop\" style=\"--delay:0.24s\"><b>真相：</b>盯着变量名字小题大做，却漏掉 <code>c18</code> 少算 <code>removed</code> 节点上限</div></div><div class=\"ch5-spot-row\" data-reveal=\"1\"><div class=\"ch5-quote-bubble\" data-role=\"agent\" style=\"font-size:16px;padding:8px 13px\"><q>“整体结构很清晰，<em>微调两处注释</em>后即可合入”</q></div><div class=\"ch5-spot-mid\"><span class=\"p-chip\" data-role=\"gate\" style=\"font-size:14.5px\">✗ 顺嘴敷衍放行</span><svg class=\"ch5-flow-svg\" viewBox=\"0 0 92 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p34-3\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.34s\" d=\"M 2 11 L 84 11\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p34-3)\"/></svg></div><div class=\"ch5-spot-truth ch5-stamp-drop\" style=\"--delay:0.36s\"><b>真相：</b>顺着你乐观的提问直接说好话，放过状态切换没清空的坑</div></div></div><div class=\"p-bar\" data-reveal=\"2\" style=\"padding:8px 18px;font-size:19px\">抓假意见三要素：每条评论必须给出<b>① 文件行号 + ② 触发输入路径 + ③ 撞了哪条规则</b>，拿不出就存疑核源码</div>",
      "steps": [
        "拆穿瞎报空错与抓小放大漏大 bug",
        "拆穿顺嘴说好话的敷衍放行",
        "必须拿出三要素才信，拍板权始终在人"
      ],
      "script": [
        "【操作提示｜点亮前两行抓包对照：误报与漏报】\n\n很多人喜欢用内置 /review 扫大改动，但它最常吐出三种假把式。第一行是瞎报空错：它只看了截出来的几行 diff，没看上游早就做过类型判断，虚空挑刺。第二行是抓小放大：盯着把 cnt 改成 count 这种小命名挑刺半天，却对 c18 少算被删节点的大 bug 视而不见。",
        "【操作提示｜点亮第三行：顺嘴敷衍放行】\n\n第三行最坑人：你问它「差不多能合了吧」，它就顺着你说两句好话「结构挺清晰，改两行注释就能合」，结果直接把状态切换漏清空的大坑放过去了。",
        "【操作提示｜收束到底部抓假意见三要素】\n\n所以记住三条防身规则：/review 给你的每条评论，必须同时拿得出「① 哪个文件第几行、② 什么输入会触发、③ 违背了哪条规矩」；缺了任何一条都先当存疑去翻源码，最后拍板的一定是人不是 AI。"
      ],
      "teaching": [],
      "source": "index.html#p34",
      "seconds": 90
    },
    {
      "id": "p34a",
      "segment": "大改动 Review",
      "layout": "evidence-scene",
      "label": "一手文档看清 /review 到底干了什么",
      "title": "/review 只是只读初筛，不替你担责",
      "lead": "输入 /review 后，Codex 会另起一位不碰工作区的独立审查员，对比 diff 按优先级列问题——它是高效率初筛器，最后拍板还得按三要素看源码",
      "html": "<div class=\"p-shot\" style=\"--shot-h:145px\" data-reveal=\"0\">  <div class=\"p-page\">    <div class=\"p-page-bar\"><i></i><i></i><i></i>learn.chatgpt.com · OpenAI Codex · 官方文档</div>    <img src=\"external/openai-codex-code-review.png\" alt=\"OpenAI Codex 官方文档说明 /review 会起用只读审查员扫描选中 diff 并输出优先级建议\">  </div>  <p class=\"p-shot-note\">一句话记住：/review 专门替你扫一遍大改动、排个轻重顺序，但不能拿它一句「可以合了」当最终合格证</p></div>",
      "refs": [
        {
          "kind": "live",
          "group": "官方文档",
          "text": "OpenAI Codex Code Review 官方说明",
          "url": "https://learn.chatgpt.com/docs/code-review"
        }
      ],
      "steps": [
        "看 Codex 官方文档原话：明确 /review 是无改动的初筛助手"
      ],
      "script": [
        "【操作提示｜展示 OpenAI Codex 官方文档关于 /review 的截图】\n\n打开 Codex 官方手册看一眼，里面写得非常明白：输入 /review 时，它确实会启动一位专门的审查员，只读不改工作区，扫完 diff 按轻重列建议。\n\n用它当高效率的第一道筛子完全没问题，但不能把一份建议列表当成最终验收单，真假依然按刚才的三要素去核。"
      ],
      "teaching": [],
      "source": "index.html#p34a",
      "seconds": 30
    },
    {
      "id": "p35",
      "segment": "检查力度",
      "label": "是不是改一点点都要写 23 条验收？防止检查过头",
      "title": "是不是改一点点都要写 23 条验收？别查过头",
      "lead": "把力气用在刀刃上：哪些地方必须靠自动脚本死守，哪些靠肉眼在浏览器看 5 秒更划算",
      "html": "<div class=\"p-matrix ch5-matrix ch5-keep-lit\" style=\"--n:3\"><div class=\"is-head\"><span>改动部位</span><span class=\"p-c\">自动脚本查</span><span class=\"p-c\">肉眼看</span><span class=\"p-c\">不锁死</span><span>这样选的原因</span></div><div><span class=\"is-key\" data-reveal=\"0\"><code>/editor</code> 与禁止外发</span><span class=\"p-c is-key\" data-mk=\"fit\" data-reveal=\"0\"></span><span class=\"p-c is-key\" data-mk=\"lack\" data-reveal=\"0\"></span><span class=\"p-c is-key\" data-mk=\"lack\" data-reveal=\"0\"></span><span class=\"is-key\" data-reveal=\"0\">老页面不能改坏，隐私也不能漏</span></div><div><span class=\"\" data-reveal=\"0\"><code>src/diff/</code> 与 <code>c18</code> 上限</span><span class=\"p-c\" data-mk=\"fit\" data-reveal=\"0\"></span><span class=\"p-c\" data-mk=\"lack\" data-reveal=\"0\"></span><span class=\"p-c\" data-mk=\"lack\" data-reveal=\"0\"></span><span class=\"\" data-reveal=\"0\">纯计算规则，脚本跑一遍又快又准</span></div><div><span class=\"\" data-reveal=\"0\">报错留旧图 / 首次空态</span><span class=\"p-c\" data-mk=\"fit\" data-reveal=\"0\"></span><span class=\"p-c\" data-mk=\"fit\" data-reveal=\"0\"></span><span class=\"p-c\" data-mk=\"lack\" data-reveal=\"0\"></span><span class=\"\" data-reveal=\"0\">界面状态切换，脚本配浏览器走查</span></div><div><span class=\"\" data-reveal=\"1\">按钮间距、圆角与颜色</span><span class=\"p-c\" data-mk=\"over\" data-reveal=\"1\"></span><span class=\"p-c\" data-mk=\"fit\" data-reveal=\"1\"></span><span class=\"p-c\" data-mk=\"lack\" data-reveal=\"1\"></span><span class=\"\" data-reveal=\"1\">肉眼 5 秒看清，写死像素断言极易误报</span></div><div><span class=\"\" data-reveal=\"1\">内部函数名与 DOM 层级</span><span class=\"p-c\" data-mk=\"over\" data-reveal=\"1\"></span><span class=\"p-c\" data-mk=\"lack\" data-reveal=\"1\"></span><span class=\"p-c\" data-mk=\"fit\" data-reveal=\"1\"></span><span class=\"\" data-reveal=\"1\">只要一换写法测试就红，纯粹自找麻烦</span></div><div class=\"p-legend\" data-reveal=\"1\"><span><i data-mk=\"fit\"></i> 刚好</span><span><i data-mk=\"over\"></i> 查过头了</span><span><i data-mk=\"lack\"></i> 还不够</span><b>按出错后果选检查方式</b></div></div><div class=\"p-bar\" data-reveal=\"2\" style=\"padding:8px 18px;font-size:19px\">一条删减铁律：<b>功能根本没坏、换个内部写法测试却亮红灯，或写测试比修 bug 还费劲，就是查过头了，果断删</b></div>",
      "steps": [
        "前三行出事成本高，必须死守脚本或双保险",
        "后两行不要写死断言为难自己",
        "一条大白话删减标准"
      ],
      "script": [
        "【操作提示｜指向表格前两列与前三行，讲清必查项】\n\n聊完怎么审，再来校准检查力度：不是改一像素都要写几十条自动检查。你看前三行——单输入旧页不能被改坏、隐私数据不能外发、核心算法和上限不能算错——这些一旦出事后果严重，必须靠自动脚本或者脚本配浏览器走查死死盯住。",
        "【操作提示｜指向后两行与红色标牌，讲清查过头】\n\n再看下面两行：按钮隔几像素、圆角多少、内部函数起什么名字、DOM 多套了一层 div——这些拿脚本死锁纯粹自找麻烦。页面样式用眼睛看 5 秒就知道了；锁死内部实现，稍微重构一下测试全红，明明功能没坏还天天修测试。",
        "【操作提示｜点亮底部删减铁律】\n\n记好这条减法标准：功能没坏、只换写法它就亮红灯，或者维护成本比拦下的 bug 还高，就是查过头了，果断删掉。"
      ],
      "teaching": [],
      "source": "index.html#p35",
      "seconds": 90
    },
    {
      "id": "p35a",
      "segment": "检查力度",
      "layout": "evidence-scene",
      "label": "行业一线归纳：脚本算 vs 大模型猜的分工边界",
      "title": "确定的规则交给脚本，别都丢给 AI 审",
      "lead": "Birgitta Böckeler 把工程里的自动检验分成两类：确定性脚本毫秒级出结果且百分百稳定；大模型评审（LLM-as-judge）又慢又不稳定，只适合审需要理解语义的事",
      "html": "<div class=\"p-shot\" style=\"--shot-h:210px\" data-reveal=\"0\">  <div class=\"p-page\">    <div class=\"p-page-bar\"><i></i><i></i><i></i>martinfowler.com · Birgitta Böckeler · 2026-04-02</div>    <img src=\"external/fowler-guides-sensors.png\" alt=\"Martin Fowler 文章中关于确定性计算检查与大模型推理检查区别的原文截图\">  </div>  <p class=\"p-shot-note\">看清区别：能跑单测、linter 和边界脚本解决的规则，永远比让 AI 用嘴巴审一遍更稳更快更省钱</p></div>",
      "refs": [
        {
          "kind": "live",
          "group": "权威工程文章",
          "text": "Martin Fowler: Harness engineering for coding agent users",
          "url": "https://martinfowler.com/articles/harness-engineering.html"
        }
      ],
      "steps": [
        "看 Birgitta Böckeler 原文：把确定的交给脚本，把需要语境的才交给 AI 审"
      ],
      "script": [
        "【操作提示｜展示 Martin Fowler 网站文章截图】\n\n这一点跟行业一线工程总结完全一致。Martin Fowler 网站近期这篇 Harness 工程长文里，专门把自动检查分成了两类：一类叫确定性计算检查（单测、linter、类型和规则脚本），CPU 几毫秒出结果，永远稳定；另一类叫推理型评审，也就是让 AI 模型去看代码。\n\n能让确定性脚本瞬间算清楚的事，千万别偷懒丢给又慢又不稳定的 AI 去猜。"
      ],
      "teaching": [],
      "source": "index.html#p35a",
      "seconds": 30
    },
    {
      "id": "p36",
      "segment": "整体验收",
      "label": "实操演练 1：发出 TASK-04 收尾与整体验收请求（待录制填入）",
      "title": "实操演练 1：发出 TASK-04 收尾与整体验收请求",
      "lead": "录制时在 5.3 检查点上发出补摘要、只看变化与去色可辨符号的请求，跑完把实况补进下方",
      "html": "<div class=\"ch5-step-flow\" data-reveal=\"0\"><div class=\"ch5-step-box\" style=\"--c:#2F6FED\" data-reveal=\"0\"><div class=\"ch5-step-badge\"><i>1</i>站稳 5.3 起点</div><p>确认 5.3 双输入已提交，准备切入最后一段界面收尾</p></div><div class=\"ch5-step-arr\" data-reveal=\"0\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 36 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p36-a\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#2F6FED\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.08s\" d=\"M 2 11 L 28 11\" fill=\"none\" stroke=\"#2F6FED\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p36-a)\"/></svg></div><div class=\"ch5-step-box\" style=\"--c:#D9481C\" data-reveal=\"0\"><div class=\"ch5-step-badge\"><i>2</i>发 TASK-04 指令</div><p>补摘要计数、只看变化开关，以及灰度可辨符号（AC-21）</p></div><div class=\"ch5-step-arr\" data-reveal=\"1\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 36 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p36-b\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#15803D\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.14s\" d=\"M 2 11 L 28 11\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p36-b)\"/></svg></div><div class=\"ch5-step-box\" style=\"--c:#15803D\" data-reveal=\"1\"><div class=\"ch5-step-badge\"><i>3</i>进四层核查</div><p><span class=\"ch5-pending-tag\">待录制实跑后填入</span><br>贴出实际发出指令与改出 diff</p></div></div><div class=\"p-bar is-light\" data-reveal=\"1\" style=\"padding:8px 16px;font-size:18px\"><span class=\"ch5-pending-tag\">待录制实跑后填入</span>　待现场录屏跑通 TASK-04 后，把真实 Prompt 文本与修改清单补充进来</div>",
      "repro": {
        "label": "复现：5.4 TASK-04 实操核对命令",
        "steps": [
          {
            "text": "确认停在 5.3 检查点且工作区干净",
            "code": "git status --short --untracked-files=all"
          },
          {
            "text": "TASK-04 生成完毕立刻拉形状",
            "code": "git diff --stat"
          }
        ],
        "note": "实际 TASK-04 Prompt 与生成记录待录屏后回填"
      },
      "steps": [
        "带看 TASK-04 实操三步骨架：站稳起点、发出请求、准备核查",
        "标记真实实跑日志待录制完成后填入"
      ],
      "script": [
        "【操作提示｜带看实操第 1 步和第 2 步卡片】\n\n从这里进本节实操第一段：先核对停在 5.3 检查点且工作区干净，再发出 TASK-04 指令，把差异摘要、「只看变化」和灰度可辨符号补上去。\n\n【操作提示｜正式录制时在此切入终端与 Codex 实操】",
        "【操作提示｜指向第 3 步与底部待填标签】\n\n代码生成完就按刚才那套四层漏斗进核查阶段。真实的 Prompt 和改出来的 diff 清单，等正式录屏跑完再原样写回这页。"
      ],
      "teaching": [],
      "source": "index.html#p36",
      "seconds": 60
    },
    {
      "id": "p37",
      "segment": "整体验收",
      "label": "实操演练 2：四层漏斗、排幻觉与三端构建实测（待录制填入）",
      "title": "实操演练 2：四层漏斗扫 diff、抓假意见与三端构建",
      "lead": "录制现场演示完四层审查、核查 /review 评论与全量 AC-01~23 构建后，把真实输出写进三栏",
      "html": "<div class=\"ch5-verify-grid is-3col\"><div class=\"ch5-verify-col\" style=\"--c:#243042\" data-reveal=\"0\"><div class=\"ch5-verify-badge\"><i>1</i>四层漏斗看 diff</div><p><span class=\"ch5-pending-tag\">待录制实跑后填入</span></p><p>记录 L1~L4 现场走查范围：哪些一眼跳过，哪些逐行精读</p></div><div class=\"ch5-verify-col\" style=\"--c:#2F6FED\" data-reveal=\"0\"><div class=\"ch5-verify-badge\"><i>2</i>/review 三要素验真</div><p><span class=\"ch5-pending-tag\">待录制实跑后填入</span></p><p>填写真实挑出的误报 / 真问题，核对行号、输入与规格条</p></div><div class=\"ch5-verify-col\" style=\"--c:#176B53\" data-reveal=\"0\"><div class=\"ch5-verify-badge\"><i>3</i>AC-01~23 与三端构建</div><p><span class=\"ch5-pending-tag\">待录制实跑后填入</span></p><p>记录三端 <code class=\"p-mono\">lint / build</code>、360px 窄屏与全套走查结果</p></div></div><div class=\"p-bar is-light\" data-reveal=\"1\" style=\"padding:8px 16px;font-size:18px\"><span class=\"ch5-pending-tag\">待录制实跑后填入</span>　本页三栏结果待正式录屏实测后原样回填，不预先编造测试通过记录</div>",
      "steps": [
        "说明四层审查、/review 排假与全量构建的三栏检验位",
        "标记实跑证据待录制后补填，接着看逐级验收台阶"
      ],
      "script": [
        "【操作提示｜依次扫过三栏检验框】\n\n这页留给第二段实战演练：第一栏记录按 L1 到 L4 漏斗审 diff 的过程；第二栏放用三要素核实 /review 假意见与真问题的结果；第三栏记录全套 AC-01 到 AC-23 走查和三端 lint/build 实况。\n\n【操作提示｜正式录制时在此演示完整验收与构建输出】",
        "【操作提示｜强调待填标注，自然切向下一页】\n\n同样先把真实跑完的输出位留在这里，绝不预先编通过数字。接下来把镜头拉开一点，讲讲很多初学者常犯的一个验收误区。"
      ],
      "teaching": [],
      "source": "index.html#p37",
      "seconds": 60
    },
    {
      "id": "p38",
      "segment": "整体验收",
      "label": "摘要和开关都能点了，就算整章做完了吗",
      "title": "摘要和开关都能点了，就算整章做完了吗？",
      "lead": "每一级检验只管得住它自己那一级：底下一两关绿了，不代表顶层整体验收就过关了",
      "html": "<div class=\"ch5-stairs-wrap ch5-keep-lit\"><div class=\"p-stairs\" style=\"--n:4;--rise:22px\"><div class=\"p-stair\" style=\"--i:0\" data-reveal=\"0\"><div class=\"p-box is-soft\" data-role=\"ctx\"><h3>5.1 · 纯函数</h3><p><code>check-diff</code> 只保 c01–c13 计算对不对，不保画图与页面</p></div></div><div class=\"p-stair\" style=\"--i:1\" data-reveal=\"0\"><div class=\"p-box is-soft\" data-role=\"ctx\"><h3>5.2 · 映射与上限</h3><p>映射脚本只保节点和 <code>c18</code> 上限，不管网页交互</p></div></div><div class=\"p-stair\" style=\"--i:2\" data-reveal=\"1\"><div class=\"p-box is-soft\" data-role=\"ctx\"><h3>5.3 + 5.4 前半</h3><p>能用样例看到摘要、切换开关，还没测遍全部边界与窄屏</p></div></div><div class=\"p-stair\" style=\"--i:3\" data-reveal=\"1\"><span class=\"p-here\">这级才算全过</span><div class=\"p-box\" data-role=\"gate\"><h3>5.4 后半 · 整体验收</h3><p><code>AC-01~23</code>、360px 窄屏、<code>AC-23</code>、三端构建加 Review</p></div></div><div class=\"p-bar p-base\" data-reveal=\"2\">四级检查一层叠一层、<b>谁也替不了谁</b>；全部跑过才算交出第 5 章成品</div></div></div>",
      "steps": [
        "前两级离线脚本只能保局部",
        "局部点通不等于全量边界全通",
        "四级层层叠加、缺一不可"
      ],
      "script": [
        "【操作提示｜指向底层前两级台阶】\n\n前面每写完一小步我们都跑了各自脚本，很多同学容易觉得「每一段都绿了，那整章不就肯定过了？」错，你看这四级台阶：5.1 脚本只管得住模型计算，5.2 只管得住图数据和 2000 上限。",
        "【操作提示｜指向第三级和最高级「这级才算全过」】\n\n哪怕到 5.4 前半你在桌面浏览器上看到摘要能算、开关能点，也依然没覆盖到 360px 窄屏、去色辨识度和三端构建。这四级是一步一步向上叠的，上面这关谁也替不了。",
        "【操作提示｜落到底部总结条】\n\n只有最顶上整体验收这一级也全过关，才算真正把第 5 章稳稳交卷。"
      ],
      "teaching": [],
      "source": "index.html#p38",
      "seconds": 90
    },
    {
      "id": "p39",
      "segment": "自检与交接",
      "label": "验收发现和预期对不上，该回哪一层改",
      "title": "验收发现和预期对不上，该回哪一层改？",
      "lead": "碰到问题别图省事去改测试期望迁就烂代码：先看清问题出在实现、漏了案例，还是产品规则真要变",
      "html": "<div class=\"ch5-branch-grid ch5-keep-lit\"><div class=\"ch5-branch-root\" data-role=\"us\" data-reveal=\"0\"><h3>验收发现偏差</h3><p>先拿定好的 Spec 当尺子，分清问题出在哪</p></div><div class=\"ch5-branch-fork\" data-reveal=\"1\"><svg viewBox=\"0 0 46 210\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><path class=\"ch5-draw-unit\" pathLength=\"1\" style=\"--delay:0.06s\" d=\"M 2 105 L 18 105 L 18 32 L 44 32\" fill=\"none\" stroke=\"#0F8A7A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path class=\"ch5-draw-unit\" pathLength=\"1\" style=\"--delay:0.18s\" d=\"M 2 105 L 44 105\" fill=\"none\" stroke=\"#9C8B66\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path class=\"ch5-draw-unit\" pathLength=\"1\" style=\"--delay:0.30s\" d=\"M 2 105 L 18 105 L 18 178 L 44 178\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></svg></div><div class=\"ch5-branch-lanes\" style=\"gap:7px\"><div class=\"ch5-branch-lane\" data-role=\"tool\" data-reveal=\"0\" style=\"padding:8px 13px\"><div class=\"ch5-branch-cond\"><strong>① 规则清楚 · 代码写偏</strong><small>例：摘要把祖先算成 5 非 3</small></div><div class=\"ch5-branch-arr\">→</div><div class=\"ch5-branch-step\">老实改代码或核对操作步骤</div><div class=\"ch5-branch-arr\">→</div><div class=\"ch5-branch-out\" style=\"--c:#0F8A7A\">绝不偷改验收标准</div></div><div class=\"ch5-branch-lane\" data-role=\"ctx\" data-reveal=\"1\" style=\"padding:8px 13px\"><div class=\"ch5-branch-cond\"><strong>② 规则定了 · 漏了案例</strong><small>例：筛选漏测被删子树</small></div><div class=\"ch5-branch-arr\">→</div><div class=\"ch5-branch-step\">先补 <code>ACCEPTANCE</code> 与 <code>TASKS</code></div><div class=\"ch5-branch-arr\">→</div><div class=\"ch5-branch-out\" style=\"--c:#9C8B66\">补齐测试再过一遍</div></div><div class=\"ch5-branch-lane\" data-role=\"gate\" data-reveal=\"2\" style=\"padding:8px 13px\"><div class=\"ch5-branch-cond\"><strong>③ 产品行为真要变</strong><small>例：保留旧图加提示（<code>CR-01</code>）</small></div><div class=\"ch5-branch-arr\">→</div><div class=\"ch5-branch-step\">按级改 <code>SPEC → AC → TASKS</code></div><div class=\"ch5-branch-arr\">→</div><div class=\"ch5-branch-out\" style=\"--c:#D9481C\">必须由人点头批准</div></div></div></div><div class=\"p-bar\" data-reveal=\"2\" style=\"padding:8px 18px;font-size:19px\">底线只有一条：<b>文档和规格没缺口就直接测、绝不生造需求；真想改产品行为必须人点头</b></div>",
      "steps": [
        "路线 ①：规则清楚只修代码",
        "路线 ②：漏了测试样本先补 AC 与 Tasks",
        "路线 ③：要改产品行为必须人拍板"
      ],
      "script": [
        "【操作提示｜聚焦左边「验收发现偏差」根节点与路线 ①】\n\n走查真查出了对不上的地方，千万别图省事去改测试期望让它糊弄过去。沿着三条岔路对号入座：如果是第 ① 种——规矩写得很明白、纯属代码写歪了（比如把 3 个直接差异算成 5 个），直接回去改实现。",
        "【操作提示｜点亮中间路线 ②】\n\n如果是第 ② 种——规矩早就定过，但测试列表里漏了一条边缘案例（比如筛选忘记测被删掉的子树），先把这条案例补进验收和任务清单再重跑。",
        "【操作提示｜点亮最下面路线 ③，收在底线 Bar】\n\n只有遇到第 ③ 种——比如决定贴错保留旧图时要顺手提示用户（CR-01）——这种属于产品行为真改了，必须由人点头批准，按级更新 SPEC 到验收。没缺口别乱生事，真要改产品就必须由人拍板。"
      ],
      "teaching": [],
      "source": "index.html#p39",
      "seconds": 90
    },
    {
      "id": "p40",
      "segment": "自检与交接",
      "label": "带着什么进入 5.5",
      "title": "带着什么进入 5.5？",
      "lead": "JSON Diff 在第 5 章的开发、分层 Review 与整体验收全部交卷，下一步进第 6 章前先轻松收尾",
      "html": "<div class=\"ch5-p20-top\"><div class=\"ch5-p20-pin\" data-reveal=\"0\"><div class=\"ch5-takeaway-card\"><span class=\"ch5-takeaway-pin\">大改动验收心法</span><p>四层漏斗先筛边界<br>三要素验出假意见</p></div></div><div class=\"ch5-p20-exits\" data-reveal=\"1\"><h3>交接给第 6 章的成品</h3><ul class=\"p-exits\"><li class=\"is-pass\"><span>通过 <code>AC-01~23</code> 的 JSON Diff 与本地检查点</span></li><li class=\"is-pass\"><span>三端 <code>lint/build</code>、分层 Review 与看得懂的 diff</span></li><li class=\"is-pass\"><span>写全的 <code>CH05_IMPLEMENTATION.md</code></span></li></ul></div></div><div class=\"ch5-route-box\" data-reveal=\"2\"><div class=\"ch5-route-label\"><span class=\"p-tag\" data-role=\"tool\">下一站 5.5</span><span>不再加新功能、不加新测试题，轻松带走 4 个日常救场招数并算清楚你现在学到哪了</span></div><div class=\"p-bar is-light\" style=\"padding:8px 16px;font-size:18.5px\">核心预告：<b><code>/side</code> 保主线干净 · <code>/fork</code> 平行试错 · 截半成品图改 UI · 只读参谋写 Prompt · 中场能力定位</b></div></div>",
      "steps": [
        "大改动验收心法",
        "交接给第 6 章的完整成品",
        "进入 5.5 招数与中场复盘"
      ],
      "script": [
        "【操作提示｜聚焦左边心法便利贴】\n\n5.4 最值钱的一句话贴在左边：大改动用四层漏斗先筛形状和范围，AI 给的 Review 意见用三要素验出假把式。",
        "【操作提示｜扫过右侧交接给第 6 章的成品清单】\n\n到这一步，第 5 章一共留下三样真东西：跑通全部验收项的 JSON Diff 与干净检查点、三端构建加看得懂的 diff，以及写全的说明文档。",
        "【操作提示｜点亮底部进入 5.5 的预告栏】\n\n最后剩一节 5.5：不再敲新代码也不加新考题，轻松带走 4 个开发卡点救场小招数，顺便看看学完前五章咱们现在究竟到了什么段位。"
      ],
      "teaching": [],
      "source": "index.html#p40",
      "seconds": 90
    }
  ],
  "segments": [
    {
      "label": "开篇",
      "seconds": 90
    },
    {
      "label": "收尾锚点",
      "seconds": 90
    },
    {
      "label": "大改动 Review",
      "seconds": 210
    },
    {
      "label": "检查力度",
      "seconds": 120
    },
    {
      "label": "整体验收",
      "seconds": 210
    },
    {
      "label": "自检与交接",
      "seconds": 180
    }
  ]
};
