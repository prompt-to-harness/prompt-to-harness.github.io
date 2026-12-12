window.lesson = {
  "title": "已有规范，为什么还要再接一套框架",
  "chapter": "第 6 章 · 社区 SDD",
  "section": "06.01",
  "summary": "先用一页回顾第 4、5 章已经是规范驱动，再认清 GSD 是用来接手已有规范的社区实现，立住不能另起规划覆盖已有文档的边界。",
  "prep": [
    "在通过第 5 章验收的 JSON Crack 课程副本上确认 git status --short 无未提交改动，docs/specs/ 五份规范齐全。",
    "确认本机 node --version 为 v24+、npm --version 为 10+，满足 @opengsd/gsd-core@1.24.0 的运行门槛。",
    "开录前单独检查 npx @opengsd/gsd-core@1.24.0 --codex --local 的写入目录与权限声明，不在上屏命令中改用 @latest。",
    "若当前录制环境 Sub-agent 派发受限，提前备好标明来源的回放记录，并在口播中如实区分实际派发与降级观察。"
  ],
  "scenes": [
    {
      "id": "p01",
      "segment": "开篇",
      "layout": "lesson-cover",
      "label": "已有规范，为什么还要再接一套框架",
      "title": "已有规范，为什么还要再接一套框架？",
      "lead": "第 4、5 章已经留下五层规范和通过验收的 JSON Diff；这一章在已有项目上接入工作流，不推倒重来",
      "html": "<div class=\"p-pair\" style=\"grid-template-columns:1fr auto 1fr\" data-reveal=\"0\"><div class=\"p-box\" data-role=\"ctx\" style=\"padding:14px 18px\"><div class=\"p-head\"><h3>第 4、5 章已交出</h3><span class=\"p-tag\" data-role=\"ctx\">既有成果</span></div><p><code>docs/specs/</code> 五层规范 ＋ 已验收的 JSON Diff</p></div><div class=\"p-join\"><span>第 6 章接着做</span><i class=\"p-arrow\"></i></div><div class=\"p-box\" data-role=\"us\" style=\"padding:14px 18px\"><div class=\"p-head\"><h3>接入社区工作流</h3><span class=\"p-tag\" data-role=\"us\">增量变更</span></div><p>组织摸底、验证与规则变更，不从零再建一套</p></div></div><div class=\"p-bar\" data-reveal=\"1\" style=\"margin-top:16px\">本节问题：手里已有规范，为什么还要再接一套框架？先认清名字和边界，再上手</div>",
      "steps": [
        "第 4、5 章交出什么",
        "本节问题"
      ],
      "script": [
        "【操作提示｜停留课件 p01 第 1 步，指向左侧第 4、5 章留下的规范与功能，再指向右侧第 6 章的动作；不切窗口】\n\n哈喽，大家好，从这一节开始，我们进入第六章。我们第 4 章已经在 JSON Crack 里写出了五层规范文档，第 5 章也按这套规范完成了 JSON Diff 功能的开发和验收。到了第六章，我们不是推倒重来、从零再建一套，而是在已完成的 工程实现和规范框架 上接一套社区当中比较热门的开源工作流。",
        "【操作提示｜推进第 2 步，指向下方本节核心问题；讲完进入 p01a】\n\n这就会引出一个很直接的问题：手里已经有写好的规范了，为什么还要再接一套框架？开场我们先不敲安装命令，也不急着讲概念，先花半分钟顺一遍第 4、5 章都干了什么。"
      ],
      "teaching": [],
      "source": "index.html#p01",
      "seconds": 60
    },
    {
      "id": "p01a",
      "segment": "开篇",
      "label": "先盘一下：第 4、5 章做完了什么",
      "title": "先盘一下：第 4、5 章做完了什么？",
      "lead": "按先后顺序理清：第 4 章把规矩定死，第 5 章把功能做完，现在手里已经有现成工程",
      "html": "<div class=\"ch6-keep-lit ch6-p01a-wrap\"><div class=\"ch6-p01a-flow\"><div class=\"ch6-p01a-card\" data-role=\"ctx\" data-reveal=\"0\"><div class=\"ch6-p01a-top\"><span class=\"ch6-p01a-step\">第 1 步</span><span class=\"ch6-p01a-chap\">第 4 章</span></div><div class=\"ch6-p01a-viz\"><svg viewBox=\"0 0 300 84\" role=\"img\" aria-label=\"把模糊想法整理成五层规范和二十组标准例子\"><defs><marker id=\"ch6-p01a-m1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#9C8B66\"/></marker></defs><rect x=\"6\" y=\"21\" width=\"66\" height=\"42\" rx=\"7\" fill=\"#F2EDE1\" stroke=\"#9C8B66\" stroke-width=\"1.5\" stroke-dasharray=\"3 2\"/><text x=\"39\" y=\"46\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"12\" font-weight=\"700\" fill=\"#6E6043\">模糊想法</text><path d=\"M 76 42 L 96 42\" fill=\"none\" stroke=\"#9C8B66\" stroke-width=\"2\" stroke-linecap=\"round\" marker-end=\"url(#ch6-p01a-m1)\"/><rect x=\"102\" y=\"6\" width=\"110\" height=\"72\" rx=\"8\" fill=\"#FFFDF7\" stroke=\"#9C8B66\" stroke-width=\"1.6\"/><text x=\"157\" y=\"21\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"11.5\" font-weight=\"700\" fill=\"#6E6043\">五层规范</text><rect x=\"112\" y=\"45\" width=\"14\" height=\"14\" rx=\"2.5\" fill=\"#E8EAEE\" stroke=\"#9C8B66\" stroke-width=\"1.1\"/><rect x=\"130\" y=\"41\" width=\"14\" height=\"18\" rx=\"2.5\" fill=\"#F2EDE1\" stroke=\"#9C8B66\" stroke-width=\"1.1\"/><rect x=\"148\" y=\"37\" width=\"14\" height=\"22\" rx=\"2.5\" fill=\"#E0F3EF\" stroke=\"#0F8A7A\" stroke-width=\"1.1\"/><rect x=\"166\" y=\"33\" width=\"14\" height=\"26\" rx=\"2.5\" fill=\"#E3F2E6\" stroke=\"#15803D\" stroke-width=\"1.1\"/><rect x=\"184\" y=\"29\" width=\"14\" height=\"30\" rx=\"2.5\" fill=\"#E3F2E6\" stroke=\"#15803D\" stroke-width=\"1.3\"/><text x=\"157\" y=\"72\" text-anchor=\"middle\" style=\"font-family:var(--p-mono)\" font-size=\"9.5\" font-weight=\"700\" fill=\"#6E6043\">Brief → Tasks</text><rect x=\"220\" y=\"16\" width=\"74\" height=\"52\" rx=\"8\" fill=\"#E3F2E6\" stroke=\"#15803D\" stroke-width=\"1.6\"/><text x=\"257\" y=\"39\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"13\" font-weight=\"700\" fill=\"#11652F\">20 组</text><text x=\"257\" y=\"56\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"11.5\" font-weight=\"700\" fill=\"#11652F\">标准例子</text></svg></div><h3>先定好规矩和例子</h3><div class=\"ch6-p01a-chips\"><div class=\"ch6-p01a-chip\"><code>docs/specs/</code> 五层规范</div><div class=\"ch6-p01a-chip\"><code>fixtures/</code> 20 组标准例子</div><div class=\"ch6-p01a-chip\">此时还没改业务代码</div></div></div><div class=\"ch6-p01a-conn\" data-reveal=\"1\"><span>照着做</span><svg viewBox=\"0 0 44 20\" aria-hidden=\"true\"><defs><marker id=\"ch6-p01a-arr-a1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#9C8B66\"/></marker></defs><path d=\"M 3 10 L 34 10\" fill=\"none\" stroke=\"#9C8B66\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch6-p01a-arr-a1)\"/></svg></div><div class=\"ch6-p01a-card\" data-role=\"tool\" data-reveal=\"1\"><div class=\"ch6-p01a-top\"><span class=\"ch6-p01a-step\">第 2 步</span><span class=\"ch6-p01a-chap\">第 5 章</span></div><div class=\"ch6-p01a-viz\"><svg viewBox=\"0 0 300 84\" role=\"img\" aria-label=\"按四个任务顺序做出 JSON Diff 且老页面一行没碰\"><defs><marker id=\"ch6-p01a-m2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#0F8A7A\"/></marker></defs><rect x=\"6\" y=\"10\" width=\"60\" height=\"36\" rx=\"6\" fill=\"#E0F3EF\" stroke=\"#0F8A7A\" stroke-width=\"1.5\"/><text x=\"36\" y=\"32\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"11.5\" font-weight=\"700\" fill=\"#0B6B5F\">1 算差异</text><path d=\"M 68 28 L 76 28\" fill=\"none\" stroke=\"#0F8A7A\" stroke-width=\"1.8\" marker-end=\"url(#ch6-p01a-m2)\"/><rect x=\"80\" y=\"10\" width=\"60\" height=\"36\" rx=\"6\" fill=\"#E0F3EF\" stroke=\"#0F8A7A\" stroke-width=\"1.5\"/><text x=\"110\" y=\"32\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"11.5\" font-weight=\"700\" fill=\"#0B6B5F\">2 画成图</text><path d=\"M 142 28 L 150 28\" fill=\"none\" stroke=\"#0F8A7A\" stroke-width=\"1.8\" marker-end=\"url(#ch6-p01a-m2)\"/><rect x=\"154\" y=\"10\" width=\"64\" height=\"36\" rx=\"6\" fill=\"#E0F3EF\" stroke=\"#0F8A7A\" stroke-width=\"1.5\"/><text x=\"186\" y=\"32\" text-anchor=\"middle\" style=\"font-family:var(--p-mono)\" font-size=\"11\" font-weight=\"700\" fill=\"#0B6B5F\">3 /diff</text><path d=\"M 220 28 L 228 28\" fill=\"none\" stroke=\"#0F8A7A\" stroke-width=\"1.8\" marker-end=\"url(#ch6-p01a-m2)\"/><rect x=\"232\" y=\"10\" width=\"62\" height=\"36\" rx=\"6\" fill=\"#E3F2E6\" stroke=\"#15803D\" stroke-width=\"1.6\"/><text x=\"263\" y=\"32\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"11.5\" font-weight=\"700\" fill=\"#11652F\">4 验过关</text><rect x=\"6\" y=\"54\" width=\"288\" height=\"22\" rx=\"6\" fill=\"#F2EDE1\" stroke=\"#9C8B66\" stroke-width=\"1.4\" stroke-dasharray=\"3 2\"/><text x=\"150\" y=\"69\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"11.5\" font-weight=\"700\" fill=\"#6E6043\">原有单份 JSON 老页面 · 一行没碰 ✓</text></svg></div><h3>按 4 个任务做出 /diff</h3><div class=\"ch6-p01a-chips\"><div class=\"ch6-p01a-chip\">功能跑通，老页面没碰</div><div class=\"ch6-p01a-chip\">过了自查脚本和三端构建</div><div class=\"ch6-p01a-chip\">做完 AI Review，留干净提交</div></div></div><div class=\"ch6-p01a-conn\" data-reveal=\"2\"><span>现在手里</span><svg viewBox=\"0 0 44 20\" aria-hidden=\"true\"><defs><marker id=\"ch6-p01a-arr-a2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#15803D\"/></marker></defs><path d=\"M 3 10 L 34 10\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch6-p01a-arr-a2)\"/></svg></div><div class=\"ch6-p01a-card is-now\" data-role=\"ok\" data-reveal=\"2\"><div class=\"ch6-p01a-top\"><span class=\"ch6-p01a-step\">现在起点</span><span class=\"ch6-p01a-chap\">进第 6 章</span></div><div class=\"ch6-p01a-viz\"><svg viewBox=\"0 0 300 84\" role=\"img\" aria-label=\"已有五层规范、JSON Diff 和干净提交，还缺固定流程\"><rect x=\"6\" y=\"10\" width=\"52\" height=\"28\" rx=\"6\" fill=\"#15803D\"/><text x=\"32\" y=\"28\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"11.5\" font-weight=\"700\" fill=\"#fff\">已有 ✓</text><rect x=\"64\" y=\"10\" width=\"72\" height=\"28\" rx=\"6\" fill=\"#E3F2E6\" stroke=\"#15803D\" stroke-width=\"1.5\"/><text x=\"100\" y=\"28\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"11.5\" font-weight=\"700\" fill=\"#11652F\">五层规范</text><rect x=\"142\" y=\"10\" width=\"76\" height=\"28\" rx=\"6\" fill=\"#E3F2E6\" stroke=\"#15803D\" stroke-width=\"1.5\"/><text x=\"180\" y=\"28\" text-anchor=\"middle\" style=\"font-family:var(--p-mono)\" font-size=\"11\" font-weight=\"700\" fill=\"#11652F\">JSON Diff</text><rect x=\"224\" y=\"10\" width=\"70\" height=\"28\" rx=\"6\" fill=\"#E3F2E6\" stroke=\"#15803D\" stroke-width=\"1.5\"/><text x=\"259\" y=\"28\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"11.5\" font-weight=\"700\" fill=\"#11652F\">干净提交</text><rect x=\"6\" y=\"46\" width=\"52\" height=\"28\" rx=\"6\" fill=\"#D9481C\"/><text x=\"32\" y=\"64\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"11.5\" font-weight=\"700\" fill=\"#fff\">还缺 !</text><rect x=\"64\" y=\"46\" width=\"230\" height=\"28\" rx=\"6\" fill=\"#FCE6DD\" stroke=\"#D9481C\" stroke-width=\"1.5\" stroke-dasharray=\"4 2\"/><text x=\"179\" y=\"64\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"11.5\" font-weight=\"700\" fill=\"#AC3615\">后续改规则、补测试的固定流程</text></svg></div><h3>家底全齐，差套续跑流程</h3><div class=\"ch6-p01a-chips\"><div class=\"ch6-p01a-chip is-ok\">五层规范和标准例子都在</div><div class=\"ch6-p01a-chip is-ok\">/diff 功能和干净提交也在</div><div class=\"ch6-p01a-chip is-gap\">改规则补测试，缺固定流程</div></div></div></div><div class=\"p-bar ch6-p01a-bar\" data-reveal=\"2\"><b>不推倒重来：</b>拿着手里现成的规矩和代码接着干 —— 先给前两章这套做法起个正式名字</div></div>",
      "steps": [
        "第 1 步 · 第 4 章定规矩",
        "第 2 步 · 第 5 章做完功能",
        "现在手里有什么、还缺什么"
      ],
      "script": [
        "【操作提示｜停留课件 p01a 第 1 步，指向左侧「第 1 步 · 第 4 章」卡片和示意图；不切窗口】\n\n我们第一步是第 4 章，咱们没急着写代码，而是先把模糊想法整理成五份规范文档，连同二十个验收 case ，一起放进了仓库的 docs/specs/ 目录。这一步我们主要是把模糊的需求、想法塑形，把“要做成什么样、怎么验收”全都弄清楚并以规范文档的方式写成规则，业务代码一行没动。",
        "【操作提示｜推进第 2 步，顺着箭头指向中间「第 2 步 · 第 5 章」卡片；不切窗口】\n\n我们把规则定好之后，第二步来到第 5 章。咱们照着拆好的四个任务，从算差异、画合并图一路做到网页版的 /diff 页面。做了验收，也做了 AI Review，最后留下一系列本地提交。",
        "【操作提示｜推进第 3 步，顺着箭头指向右侧「现在起点」卡片和底部横条；讲完进入 p02】\n\n顺下来看，进第 6 章时咱们手头的家底很清楚：仓库里有五层规范和验收case，有跑通验过的 JSON Diff 功能，还有一个干净的提交起点。眼下只缺一样东西——后面还要继续改规则、补自动测试，总不能每次都靠人工一步步盯着问，我们需要一套能接手这些规范的固定流程。我们在动手接gsd之前先搞清楚：前面两章已经在做的事，为什么本身就叫 SDD？"
      ],
      "teaching": [],
      "source": "index.html#p01a",
      "seconds": 90
    },
    {
      "id": "p02",
      "segment": "认清 SDD 与 GSD",
      "label": "前面两章在做的，为什么叫 SDD",
      "title": "前面两章在做的，为什么叫 SDD？",
      "lead": "先写清规矩再改代码，这套先后顺序本身就叫规范驱动开发（SDD）",
      "html": "<div class=\"p-stairs\" data-reveal=\"0\" style=\"--n:5;--rise:14px;column-gap:12px;height:auto\"><div class=\"p-stair\" style=\"--i:0\"><div class=\"p-box\" data-role=\"ctx\" style=\"padding:8px 12px;\"><h3 style=\"font-size:20px;margin:0\">Brief</h3><p style=\"font-family:var(--p-mono);font-size:14px;margin:2px 0 0\">BRIEF.md</p></div></div><div class=\"p-stair\" style=\"--i:1\"><div class=\"p-box\" data-role=\"ctx\" style=\"padding:8px 12px;\"><h3 style=\"font-size:20px;margin:0\">Spec</h3><p style=\"font-family:var(--p-mono);font-size:14px;margin:2px 0 0\">SPEC.md</p></div></div><div class=\"p-stair\" style=\"--i:2\"><div class=\"p-box\" data-role=\"ctx\" style=\"padding:8px 12px;\"><h3 style=\"font-size:20px;margin:0\">Acceptance</h3><p style=\"font-family:var(--p-mono);font-size:14px;margin:2px 0 0\">ACCEPTANCE.md</p></div></div><div class=\"p-stair\" style=\"--i:3\"><div class=\"p-box\" data-role=\"ctx\" style=\"padding:8px 12px;\"><h3 style=\"font-size:20px;margin:0\">Plan</h3><p style=\"font-family:var(--p-mono);font-size:14px;margin:2px 0 0\">PLAN.md</p></div></div><div class=\"p-stair\" style=\"--i:4\"><div class=\"p-box\" data-role=\"ctx\" style=\"padding:8px 12px;\"><h3 style=\"font-size:20px;margin:0\">Tasks</h3><p style=\"font-family:var(--p-mono);font-size:14px;margin:2px 0 0\">TASKS.md</p></div></div></div><div class=\"ch6-keep-lit ch6-p01a-wrap\" style=\"margin-top:8px\"><div class=\"ch6-p01a-flow\"><div class=\"ch6-p01a-card ch6-compact-card\" data-role=\"ctx\" data-reveal=\"0\"><div class=\"ch6-p01a-top\"><span class=\"ch6-p01a-step\">第 1 步</span><span class=\"ch6-p01a-chap\">先定规矩</span></div><h3>先把做成什么样写清楚</h3><div class=\"ch6-p01a-chips\"><div class=\"ch6-p01a-chip\">规矩和 20 组例子写进 <code>docs/specs/</code></div><div class=\"ch6-p01a-chip\">人看过拍板了，再去碰业务代码</div></div></div><div class=\"ch6-p01a-conn\" data-reveal=\"1\"><span>再动手</span><svg viewBox=\"0 0 44 20\" aria-hidden=\"true\"><defs><marker id=\"ch6-p01a-arr-p02a1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#9C8B66\"/></marker></defs><path d=\"M 3 10 L 34 10\" fill=\"none\" stroke=\"#9C8B66\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch6-p01a-arr-p02a1)\"/></svg></div><div class=\"ch6-p01a-card ch6-compact-card\" data-role=\"tool\" data-reveal=\"1\"><div class=\"ch6-p01a-top\"><span class=\"ch6-p01a-step\">第 2 步</span><span class=\"ch6-p01a-chap\">照单写码</span></div><h3>按拆好的任务一步步做</h3><div class=\"ch6-p01a-chips\"><div class=\"ch6-p01a-chip\">第 5 章按 4 个任务做出 <code>/diff</code></div><div class=\"ch6-p01a-chip is-ok\">不绑特定框架，这套顺序就叫 SDD</div></div></div><div class=\"ch6-p01a-conn\" data-reveal=\"2\"><span>换工具</span><svg viewBox=\"0 0 44 20\" aria-hidden=\"true\"><defs><marker id=\"ch6-p01a-arr-p02a2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#15803D\"/></marker></defs><path d=\"M 3 10 L 34 10\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch6-p01a-arr-p02a2)\"/></svg></div><div class=\"ch6-p01a-card ch6-compact-card is-now\" data-role=\"ok\" data-reveal=\"2\"><div class=\"ch6-p01a-top\"><span class=\"ch6-p01a-step\">第 3 步</span><span class=\"ch6-p01a-chap\">规矩继续用</span></div><h3>写好的文档不推翻重写</h3><div class=\"ch6-p01a-chips\"><div class=\"ch6-p01a-chip is-ok\"><code>docs/specs/</code> 里的规矩一直算数</div><div class=\"ch6-p01a-chip\">接新工具只是换跑法，不是重定需求</div></div></div></div><div class=\"p-bar is-light ch6-p01a-bar\" data-reveal=\"2\"><b>一句话记住 SDD：</b>核心是“先定规矩、人拍板后再写代码”的先后顺序 —— 那接下来要接的 <b>GSD</b> 是干什么的</div></div>",
      "steps": [
        "第 1 步：先定清规矩",
        "第 2 步：照单写代码就是 SDD",
        "第 3 步：接新工具也不重写规范"
      ],
      "script": [
        "【操作提示｜停留课件 p02 第 1 步，先指上方缩小的五层台阶，再指左下第 1 步卡片；不切窗口】\n\n给前面两章这套做法起个名字，咱们只抓最核心的先后顺序，不把第 4 章的五层定义重背一遍。看第 1 步：先把程序要做成什么样、拿什么标准算对，连同二十组例子一起写进 docs/specs/，让人看过拍板了，再去碰业务代码。",
        "【操作提示｜推进第 2 步，顺着“再动手”箭头指向中间第 2 步卡片；不切窗口】\n\n第二步我们在第 5 章照着拆好的四个任务一步步把 /diff 做出来。当时并没有装什么社区框架，但我们遵循了“先定规范再写代码”这个顺序，而这就是 规范驱动开发，也就是 SDD。",
        "【操作提示｜推进第 3 步，顺着“换工具”箭头指向右侧第 3 步卡片和底部横条；讲完进入 p03】\n\n再看第 3 步：正因为SDD是理念，是一种开发逻辑，不绑死某个工具，所以哪怕后面接进新框架，我们之前定好的规范文档也一直算数，绝不能推翻重写。名字对上了，那接下来要接的 GSD 又是干什么的？"
      ],
      "teaching": [],
      "source": "index.html#p02",
      "seconds": 90
    },
    {
      "id": "p03",
      "segment": "认清 SDD 与 GSD",
      "label": "那么 GSD 是什么",
      "title": "那么 GSD 是什么？",
      "lead": "把摸底代码、拆计划、写代码和验结果串成固定步骤的开源工作流工具",
      "html": "<div class=\"ch6-keep-lit ch6-p01a-wrap\" style=\"gap:5px\"><div class=\"ch6-two-flow\"><div class=\"ch6-p01a-card ch6-compact-card\" data-role=\"gate\" data-reveal=\"0\" style=\"padding:6px 10px;gap:4px\"><div class=\"ch6-p01a-top\"><span class=\"ch6-p01a-step\">第 1 步 · 先看痛点</span><span class=\"ch6-p01a-chap\">纯靠人工盯</span></div><div class=\"ch6-p01a-viz\" style=\"display:flex;justify-content:center\"><svg viewBox=\"0 0 320 56\" style=\"max-height:70px;width:auto\" role=\"img\" aria-label=\"同一个长窗口连聊十几轮容易忘掉老规矩和漏掉检查项\"><defs><marker id=\"ch6-p03-m1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><rect x=\"4\" y=\"4\" width=\"122\" height=\"48\" rx=\"7\" fill=\"#FFFDF7\" stroke=\"#D9481C\" stroke-width=\"1.5\"/><text x=\"65\" y=\"22\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"11.5\" font-weight=\"700\" fill=\"#A8350F\">同一个长窗口</text><text x=\"65\" y=\"42\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"10.5\" fill=\"#5B6573\">连聊十几轮…</text><path d=\"M 131 28 L 151 28\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2\" stroke-linecap=\"round\" marker-end=\"url(#ch6-p03-m1)\"/><rect x=\"157\" y=\"4\" width=\"159\" height=\"22\" rx=\"5\" fill=\"#FCE6DD\" stroke=\"#D9481C\" stroke-width=\"1.3\" stroke-dasharray=\"3 2\"/><text x=\"236\" y=\"19\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"11\" font-weight=\"700\" fill=\"#A8350F\">聊长了忘掉老规矩</text><rect x=\"157\" y=\"30\" width=\"159\" height=\"22\" rx=\"5\" fill=\"#FCE6DD\" stroke=\"#D9481C\" stroke-width=\"1.3\" stroke-dasharray=\"3 2\"/><text x=\"236\" y=\"45\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"11\" font-weight=\"700\" fill=\"#A8350F\">改完容易漏掉检查项</text></svg></div><h3>一个长窗口聊到底容易乱</h3><div class=\"ch6-p01a-chips\"><div class=\"ch6-p01a-chip\">后面改规则、补测试，每次都要人从头盯</div><div class=\"ch6-p01a-chip is-gap\">对话越积越长，AI 容易顾头不顾尾</div></div></div><div class=\"ch6-p01a-conn\" data-reveal=\"1\"><span>接套工具</span><svg viewBox=\"0 0 44 20\" aria-hidden=\"true\"><defs><marker id=\"ch6-p01a-arr-p03a1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#0F8A7A\"/></marker></defs><path d=\"M 3 10 L 34 10\" fill=\"none\" stroke=\"#0F8A7A\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch6-p01a-arr-p03a1)\"/></svg></div><div class=\"ch6-p01a-card ch6-compact-card\" data-role=\"tool\" data-reveal=\"1\" style=\"padding:6px 10px;gap:4px\"><div class=\"ch6-p01a-top\"><span class=\"ch6-p01a-step\">第 2 步 · 再看 GSD</span><span class=\"ch6-p01a-chap\">开源流水线</span></div><div class=\"ch6-p01a-viz\" style=\"display:flex;justify-content:center\"><svg viewBox=\"0 0 320 56\" style=\"max-height:70px;width:auto\" role=\"img\" aria-label=\"GSD 把摸底、拆计划、新窗口写码和逐项核对串成固定步骤\"><defs><marker id=\"ch6-p03-m2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#0F8A7A\"/></marker></defs><rect x=\"4\" y=\"4\" width=\"66\" height=\"24\" rx=\"5\" fill=\"#E0F3EF\" stroke=\"#0F8A7A\" stroke-width=\"1.3\"/><text x=\"37\" y=\"20\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0B6B5F\">1 摸底</text><path d=\"M 72 16 L 82 16\" fill=\"none\" stroke=\"#0F8A7A\" stroke-width=\"1.5\" marker-end=\"url(#ch6-p03-m2)\"/><rect x=\"86\" y=\"4\" width=\"68\" height=\"24\" rx=\"5\" fill=\"#E0F3EF\" stroke=\"#0F8A7A\" stroke-width=\"1.3\"/><text x=\"120\" y=\"20\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0B6B5F\">2 拆计划</text><path d=\"M 156 16 L 166 16\" fill=\"none\" stroke=\"#0F8A7A\" stroke-width=\"1.5\" marker-end=\"url(#ch6-p03-m2)\"/><rect x=\"170\" y=\"4\" width=\"72\" height=\"24\" rx=\"5\" fill=\"#E0F3EF\" stroke=\"#0F8A7A\" stroke-width=\"1.3\"/><text x=\"206\" y=\"20\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"10.5\" font-weight=\"700\" fill=\"#0B6B5F\">3 新窗写码</text><path d=\"M 244 16 L 252 16\" fill=\"none\" stroke=\"#0F8A7A\" stroke-width=\"1.5\" marker-end=\"url(#ch6-p03-m2)\"/><rect x=\"256\" y=\"4\" width=\"60\" height=\"24\" rx=\"5\" fill=\"#E3F2E6\" stroke=\"#15803D\" stroke-width=\"1.4\"/><text x=\"286\" y=\"20\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"10.5\" font-weight=\"700\" fill=\"#11652F\">4 核对</text><rect x=\"4\" y=\"33\" width=\"312\" height=\"19\" rx=\"5\" fill=\"#F2EDE1\" stroke=\"#9C8B66\" stroke-width=\"1.2\"/><text x=\"160\" y=\"46\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"10.5\" font-weight=\"700\" fill=\"#6E6043\">靠文档接力记进度 · 不把主窗口聊糊涂</text></svg></div><h3>把 SDD 做成现成的固定步骤</h3><div class=\"ch6-p01a-chips\"><div class=\"ch6-p01a-chip is-ok\">开源社区的工作流工具，不是另一份新需求</div><div class=\"ch6-p01a-chip\">按固定步骤拆活派单，帮主窗口减负</div></div></div></div><div class=\"p-code\" data-reveal=\"2\" style=\"font-size:16px;line-height:1.32\"><div class=\"p-code-head\" style=\"padding:3px 12px;font-size:15px\"><span>课程统一用固定版本（先看清权限再装，不追 @latest）</span><span>MIT · Node.js &gt;= 24</span></div><pre style=\"padding:4px 12px\"><span style=\"display:block\">repo:   open-gsd/gsd-core (v1.24.0)   commit: 9302bb79b05978f2f061cbaf0cfe4e9929dac960</span><span class=\"hl\">底线:   录制前须实机跑通安装与派发，未实测前不宣称已走通</span></pre></div></div>",
      "steps": [
        "先看纯靠人工盯长窗口的痛点",
        "再看 GSD 怎样串成固定步骤",
        "锁死固定版本 v1.24.0"
      ],
      "script": [
        "【操作提示｜停留课件 p03 第 1 步，指向左侧“第 1 步 · 先看痛点”卡片与长窗口示意图；不切窗口】\n\n先看为什么光靠老办法不够用。功能做完以后，后面还要改规则、补自动测试。如果每次都靠人守在同一个长窗口里一句句盯着问，聊到十几轮以后，AI 很容易忘掉前面定好的老规矩，改完还容易漏掉检查项。",
        "【操作提示｜推进第 2 步，顺着箭头指向右侧“第 2 步 · 再看 GSD”卡片与四步流水线图；不切窗口】\n\n再看右边的 GSD。它是开源社区把 SDD 做成的一套现成工作流工具——说白了就是自动帮你把代码库摸底、拆计划、换新窗口写代码、再逐项核对串成固定步骤，靠落盘文档接力记进度，不把主窗口聊糊涂。记住它只是干活的流水线，不是另一份产品需求。",
        "【操作提示｜推进第 3 步，指向下方固定版本信息块与右上角折叠命令入口；讲完进入 p03a】\n\n课程统一锁死 open-gsd/gsd-core 的 v1.24.0 版本，MIT 协议，要求 Node.js 二十四以上，绝不追着变动中的 latest 跑。在录制环境实机跑通之前，咱们也不提前宣称已经走通。官方仓库自己是怎么介绍这套工具的？我们直接看它的原话。"
      ],
      "repro": {
        "label": "参考命令：版本核对与本地安装",
        "steps": [
          {
            "text": "在安装前先核对本机 Node.js 与 npm 版本（GSD 1.24.0 发布包要求 Node.js 24+、npm 10+）。",
            "code": "node --version\nnpm --version"
          },
          {
            "text": "查看固定版本包信息与许可证声明，不使用浮动的 @latest。",
            "code": "npm view @opengsd/gsd-core@1.24.0 version license engines"
          },
          {
            "text": "在 JSON Crack 课程副本根目录做本地安装示例；安装后需新开 Codex CLI 会话。正式实操留在 p06 演练。",
            "code": "npx @opengsd/gsd-core@1.24.0 --codex --local"
          }
        ],
        "note": "本折叠框仅供核对固定版本与环境门槛；本页只做概念定位，尚不执行安装。"
      },
      "refs": [
        {
          "kind": "live",
          "group": "版本依据",
          "text": "GSD Core v1.24.0 Release",
          "url": "https://github.com/open-gsd/gsd-core/releases/tag/v1.24.0"
        }
      ],
      "teaching": [],
      "source": "index.html#p03",
      "seconds": 90
    },
    {
      "id": "p03a",
      "segment": "认清 SDD 与 GSD",
      "layout": "evidence-scene",
      "label": "官方仓库怎么定位 GSD Core",
      "title": "官方仓库怎么定位 GSD Core？",
      "lead": "左看官方 README 要解决什么毛病，右看五步循环怎么靠文档接力给主窗口减负",
      "html": "<div class=\"p03a-grid\"><div class=\"p03a-shot\"><div class=\"p-shot\" style=\"--shot-h:356px\" data-reveal=\"0\"><div class=\"p-page\"><div class=\"p-page-bar\"><i></i><i></i><i></i>github.com · open-gsd/gsd-core · v1.24.0</div><a href=\"external/github-gsd-core-overview.png\"><img src=\"external/github-gsd-core-overview.png\" alt=\"GSD Core 官方 README 中 What is GSD Core 与 How it works 截图\"></a></div></div></div><div class=\"p03a-loop\"><div style=\"display:flex;flex-direction:column;align-items:center;gap:6px;min-width:0\"><svg style=\"display:block;max-width:100%;height:auto;max-height:308px\" xmlns=\"http://www.w3.org/2000/svg\" class=\"lesson-diagram\" viewBox=\"0 0 732 330\" width=\"732\" height=\"330\"><defs><marker id=\"rd-arrow-gsd-five-step-loop-wide\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"8\" markerHeight=\"8\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#5B6573\"/></marker></defs><g data-reveal=\"1\"><text x=\"12\" y=\"24\" style=\"font-family:'Course Title','Course Sans',sans-serif\" font-size=\"21\" font-weight=\"400\" fill=\"#243042\" text-anchor=\"start\">GSD 五步阶段循环（每个 Phase 重复一轮）</text></g><g data-reveal=\"1\"><rect x=\"12\" y=\"38\" width=\"204\" height=\"86\" rx=\"10\" fill=\"#E8EAEE\" stroke=\"#243042\" stroke-width=\"2\" filter=\"url(#p-rough)\"/></g><g data-reveal=\"1\"><text x=\"114\" y=\"67\" style=\"font-family:'Course Title','Course Sans',sans-serif\" font-size=\"19.5\" font-weight=\"400\" fill=\"#243042\" text-anchor=\"middle\">1. Discuss</text></g><g data-reveal=\"1\"><text x=\"114\" y=\"93\" style=\"font-family:'Course Sans',sans-serif\" font-size=\"15.5\" font-weight=\"700\" fill=\"#243042\" text-anchor=\"middle\">先拍板实现决策</text></g><g data-reveal=\"1\"><text x=\"114\" y=\"114\" style=\"font-family:'Course Sans',sans-serif\" font-size=\"14\" font-weight=\"400\" fill=\"#5B6573\" text-anchor=\"middle\">定范围与边界，不靠猜</text></g><g data-reveal=\"1\"><path d=\"M220 81L258 81\" stroke=\"#243042\" stroke-width=\"2.5\" fill=\"none\" marker-end=\"url(#rd-arrow-gsd-five-step-loop-wide)\"/></g><g data-reveal=\"1\"><rect x=\"264\" y=\"38\" width=\"204\" height=\"86\" rx=\"10\" fill=\"#EDEBFB\" stroke=\"#5A51D1\" stroke-width=\"2\" filter=\"url(#p-rough)\"/></g><g data-reveal=\"1\"><text x=\"366\" y=\"67\" style=\"font-family:'Course Title','Course Sans',sans-serif\" font-size=\"19.5\" font-weight=\"400\" fill=\"#2A2380\" text-anchor=\"middle\">2. Plan</text></g><g data-reveal=\"1\"><text x=\"366\" y=\"93\" style=\"font-family:'Course Sans',sans-serif\" font-size=\"15.5\" font-weight=\"700\" fill=\"#243042\" text-anchor=\"middle\">调研拆小并校验</text></g><g data-reveal=\"1\"><text x=\"366\" y=\"114\" style=\"font-family:'Course Sans',sans-serif\" font-size=\"14\" font-weight=\"400\" fill=\"#5B6573\" text-anchor=\"middle\">确认装得进新上下文</text></g><g data-reveal=\"1\"><path d=\"M472 81L510 81\" stroke=\"#243042\" stroke-width=\"2.5\" fill=\"none\" marker-end=\"url(#rd-arrow-gsd-five-step-loop-wide)\"/></g><g data-reveal=\"1\"><rect x=\"516\" y=\"38\" width=\"204\" height=\"86\" rx=\"10\" fill=\"#E0F3EF\" stroke=\"#0B6B5F\" stroke-width=\"2\" filter=\"url(#p-rough)\"/></g><g data-reveal=\"1\"><text x=\"618\" y=\"67\" style=\"font-family:'Course Title','Course Sans',sans-serif\" font-size=\"19.5\" font-weight=\"400\" fill=\"#0B6B5F\" text-anchor=\"middle\">3. Execute</text></g><g data-reveal=\"1\"><text x=\"618\" y=\"93\" style=\"font-family:'Course Sans',sans-serif\" font-size=\"15.5\" font-weight=\"700\" fill=\"#243042\" text-anchor=\"middle\">独立 subagent 执行</text></g><g data-reveal=\"1\"><text x=\"618\" y=\"114\" style=\"font-family:'Course Sans',sans-serif\" font-size=\"14\" font-weight=\"400\" fill=\"#5B6573\" text-anchor=\"middle\">干净上下文按计划落地</text></g><g data-reveal=\"1\"><rect x=\"136\" y=\"142\" width=\"376\" height=\"62\" rx=\"10\" fill=\"#F2EDE1\" stroke=\"#6E6043\" stroke-width=\"2\" stroke-dasharray=\"8 6\" filter=\"url(#p-rough)\"/></g><g data-reveal=\"1\"><text x=\"324\" y=\"169\" style=\"font-family:'Course Sans',sans-serif\" font-size=\"16.5\" font-weight=\"700\" fill=\"#6E6043\" text-anchor=\"middle\">文档落盘接力 · 步步新上下文</text></g><g data-reveal=\"1\"><text x=\"324\" y=\"194\" style=\"font-family:'Course Sans',sans-serif\" font-size=\"14\" font-weight=\"400\" fill=\"#243042\" text-anchor=\"middle\">产出写进文件，下一步新开 subagent 防 context rot</text></g><g data-reveal=\"1\"><rect x=\"424\" y=\"226\" width=\"236\" height=\"86\" rx=\"10\" fill=\"#E3F2E6\" stroke=\"#15803D\" stroke-width=\"2\" filter=\"url(#p-rough)\"/></g><g data-reveal=\"1\"><text x=\"542\" y=\"255\" style=\"font-family:'Course Title','Course Sans',sans-serif\" font-size=\"19.5\" font-weight=\"400\" fill=\"#15803D\" text-anchor=\"middle\">4. Verify</text></g><g data-reveal=\"1\"><text x=\"542\" y=\"281\" style=\"font-family:'Course Sans',sans-serif\" font-size=\"15.5\" font-weight=\"700\" fill=\"#243042\" text-anchor=\"middle\">逐项核验 · 不过就查修</text></g><g data-reveal=\"1\"><text x=\"542\" y=\"302\" style=\"font-family:'Course Sans',sans-serif\" font-size=\"14\" font-weight=\"400\" fill=\"#5B6573\" text-anchor=\"middle\">通过前绝不宣称完成</text></g><g data-reveal=\"1\"><path d=\"M418 269L354 269\" stroke=\"#15803D\" stroke-width=\"2.5\" fill=\"none\" marker-end=\"url(#rd-arrow-gsd-five-step-loop-wide)\"/></g><g data-reveal=\"1\"><text x=\"386\" y=\"258\" style=\"font-family:'Course Sans',sans-serif\" font-size=\"14\" font-weight=\"700\" fill=\"#15803D\" text-anchor=\"middle\">通过</text></g><g data-reveal=\"1\"><rect x=\"112\" y=\"226\" width=\"236\" height=\"86\" rx=\"10\" fill=\"#FFFDF7\" stroke=\"#6E6043\" stroke-width=\"2\" filter=\"url(#p-rough)\"/></g><g data-reveal=\"1\"><text x=\"230\" y=\"255\" style=\"font-family:'Course Title','Course Sans',sans-serif\" font-size=\"19.5\" font-weight=\"400\" fill=\"#6E6043\" text-anchor=\"middle\">5. Ship</text></g><g data-reveal=\"1\"><text x=\"230\" y=\"281\" style=\"font-family:'Course Sans',sans-serif\" font-size=\"15.5\" font-weight=\"700\" fill=\"#243042\" text-anchor=\"middle\">交付产物并归档本阶段</text></g><g data-reveal=\"1\"><text x=\"230\" y=\"302\" style=\"font-family:'Course Sans',sans-serif\" font-size=\"14\" font-weight=\"400\" fill=\"#5B6573\" text-anchor=\"middle\">收口本 Phase，进入下一轮</text></g><g data-reveal=\"1\"><path d=\"M 692 126 Q 702 260 666 268\" stroke=\"#243042\" stroke-width=\"2.5\" fill=\"none\" marker-end=\"url(#rd-arrow-gsd-five-step-loop-wide)\" filter=\"url(#p-rough)\"/></g><g data-reveal=\"1\"><path d=\"M 556 222 C 538 190, 538 162, 556 128\" stroke=\"#D9481C\" stroke-width=\"2.5\" fill=\"none\" marker-end=\"url(#rd-arrow-gsd-five-step-loop-wide)\" filter=\"url(#p-rough)\"/></g><g data-reveal=\"1\"><text x=\"568\" y=\"170\" style=\"font-family:'Course Sans',sans-serif\" font-size=\"14.5\" font-weight=\"700\" fill=\"#AC3615\" text-anchor=\"start\">未过返修</text></g><g data-reveal=\"1\"><text x=\"568\" y=\"190\" style=\"font-family:'Course Sans',sans-serif\" font-size=\"13.5\" font-weight=\"400\" fill=\"#AC3615\" text-anchor=\"start\">诊断修复再验</text></g><g data-reveal=\"1\"><path d=\"M 108 269 L 42 269 Q 24 269 24 251 L 24 152 Q 24 134 52 128\" stroke=\"#243042\" stroke-width=\"2.5\" fill=\"none\" marker-end=\"url(#rd-arrow-gsd-five-step-loop-wide)\" filter=\"url(#p-rough)\"/></g><g data-reveal=\"1\"><text x=\"82\" y=\"173\" style=\"font-family:'Course Sans',sans-serif\" font-size=\"14.5\" font-weight=\"700\" fill=\"#243042\" text-anchor=\"middle\">下一 Phase</text></g><g data-reveal=\"1\"><text x=\"82\" y=\"194\" style=\"font-family:'Course Sans',sans-serif\" font-size=\"14.5\" font-weight=\"700\" fill=\"#243042\" text-anchor=\"middle\">↻ 再循环</text></g></svg><p class=\"source-note\">课程自绘：将 GSD Core 五步阶段循环拆解为两层闭环与文档接力防 context rot 机制</p></div></div></div><div class=\"p-bar is-light\" data-reveal=\"2\">课程锁死 <b>v1.24.0</b> 固定版本，不追 <code>@latest</code>；本章只借这套流程走一轮小改动</div>",
      "steps": [
        "看官方 README 定位与痛点",
        "看右图：五步循环与文档接力",
        "锁固定版本 v1.24.0，不追 latest"
      ],
      "script": [
        "【操作提示｜停留课件 p03a 第 1 步，指向左侧官方 README 原文截图；不切窗口】\n\n这是官方 README 的原文截图。第一段写得很明白：GSD Core 是一套面向 Claude Code、Codex 这类编程智能体的框架，专门治一个常见毛病，叫 context rot——说白了就是主窗口越聊越长、脑子越聊越糊涂。所以它把摸底、拆计划、写代码这些重活，拆给带全新窗口的子智能体去跑，让主窗口保持清爽。",
        "【操作提示｜推进第 2 步，指向右侧五步循环结构图，依次扫过上排、环心文档接力与两层闭环；不切窗口】\n\n看右边的循环图，就把原文下半段 How it works 的逻辑拆开看清了。先由 Discuss 拍板实现方案，再由 Plan 调研拆小任务，接着 Execute 交给带干净窗口的子智能体去写。关键在后两步的两层闭环：Verify 逐项核对，一旦没过就走橙色内圈回到 Execute 返修；全部过关才到 Ship 交付，再走外圈开下一轮 Discuss。中间全靠写进文件的文档接力，步步新开窗口。注意这是通用大循环，本章我们只借这套节奏做一次轻量小改动。",
        "【操作提示｜推进第 3 步，指向下方固定版本提示条与页底原文链接；讲完进入 p04】\n\n另外，官方快速开始里默认装 latest，咱们工程实践统一锁死 v1.24.0 这个固定版本。看到这儿，你心里肯定会冒出一个疑问：既然 GSD 自己也有 Discuss 和 Plan，也会生成一套文档，那跟咱们第 4 章的 SDD 流程冲不冲突？它是来代替，还是来接收前面那些文档的？"
      ],
      "refs": [
        {
          "kind": "live",
          "group": "官方说明",
          "text": "GSD Core 官方 README",
          "url": "https://github.com/open-gsd/gsd-core/tree/9302bb79b05978f2f061cbaf0cfe4e9929dac960#what-is-gsd-core"
        }
      ],
      "teaching": [],
      "source": "index.html#p03a",
      "seconds": 90
    },
    {
      "id": "p04",
      "segment": "认清 SDD 与 GSD",
      "label": "GSD 是来代替，还是接收原有规范",
      "title": "GSD 是来代替，还是接收原有规范？",
      "lead": "先说清 SDD 与 GSD 冲不冲突，再定死原规范当家、工具跑腿的规矩",
      "html": "<div class=\"ch6-keep-lit ch6-p01a-wrap\" style=\"gap:9px\"><div class=\"ch6-top-strip\" data-reveal=\"0\"><div class=\"ch6-strip-left\"><span class=\"ch6-p01a-step\">第 1 步 · 冲不冲突</span><span class=\"ch6-pill is-ctx\">SDD：先定规矩的做法</span><span style=\"font-weight:700;color:#243042\">+</span><span class=\"ch6-pill is-tool\">GSD：拆活派单的工具</span><span class=\"ch6-pill is-ok\">✓ 方向一致不冲突</span></div><div class=\"ch6-strip-right\"><span class=\"ch6-pill is-warn\">! 但不立规矩直接进场会“抢活”</span></div></div><div class=\"ch6-handoff-grid\"><div class=\"ch6-p01a-card ch6-compact-card\" data-role=\"ok\" data-reveal=\"1\"><div class=\"ch6-p01a-top\"><span class=\"ch6-p01a-step\">第 2 步 · 谁当家</span><span class=\"ch6-p01a-chap\">唯一需求依据</span></div><div class=\"ch6-p01a-viz\"><svg viewBox=\"0 0 300 62\" role=\"img\" aria-label=\"docs/specs 五份文档是当家宪法，连同已验过的 diff 功能一起接手\"><rect x=\"4\" y=\"6\" width=\"182\" height=\"50\" rx=\"7\" fill=\"#E3F2E6\" stroke=\"#15803D\" stroke-width=\"1.5\"/><text x=\"95\" y=\"25\" text-anchor=\"middle\" style=\"font-family:var(--p-mono)\" font-size=\"11.5\" font-weight=\"700\" fill=\"#11652F\">docs/specs/ 五份文档</text><text x=\"95\" y=\"46\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"11\" fill=\"#11652F\">当家“宪法” · 唯一需求依据</text><rect x=\"194\" y=\"6\" width=\"102\" height=\"50\" rx=\"7\" fill=\"#FFFDF7\" stroke=\"#15803D\" stroke-width=\"1.4\"/><text x=\"245\" y=\"25\" text-anchor=\"middle\" style=\"font-family:var(--p-mono)\" font-size=\"11.5\" font-weight=\"700\" fill=\"#11652F\">/diff 功能</text><text x=\"245\" y=\"46\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"11\" fill=\"#5B6573\">第 5 章已验过</text></svg></div><h3>原规范和已做完的代码继续算数</h3><div class=\"ch6-p01a-chips\"><div class=\"ch6-p01a-chip is-ok\"><code>docs/specs/</code> 五份文档仍是唯一需求依据</div><div class=\"ch6-p01a-chip is-ok\">改规则只往原文档追加，不推倒重写</div><div class=\"ch6-p01a-chip\">连同已验过的 JSON Diff 与提交检查点一起接手</div></div></div><div class=\"ch6-gate-mid\"><div class=\"ch6-gate-badge is-allow\" data-reveal=\"1\"><b>单向接收 →</b><span>读入原规范</span></div><div class=\"ch6-gate-badge is-block\" data-reveal=\"2\"><b>✕ 严禁代替</b><span>不准反向覆盖</span></div></div><div class=\"ch6-p01a-card ch6-compact-card\" data-role=\"gate\" data-reveal=\"2\"><div class=\"ch6-p01a-top\"><span class=\"ch6-p01a-step\">第 3 步 · 谁跑腿</span><span class=\"ch6-p01a-chap\">三条红线</span></div><div class=\"ch6-p01a-viz\"><svg viewBox=\"0 0 300 62\" role=\"img\" aria-label=\".planning 目录只记施工进度和步骤，不准越界替换原规范\"><rect x=\"4\" y=\"5\" width=\"292\" height=\"27\" rx=\"6\" fill=\"#FFFDF7\" stroke=\"#243042\" stroke-width=\"1.4\"/><text x=\"150\" y=\"23\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"11.5\" font-weight=\"700\" fill=\"#243042\">.planning/ 只记施工进度和步骤</text><rect x=\"4\" y=\"36\" width=\"292\" height=\"22\" rx=\"6\" fill=\"#FCE6DD\" stroke=\"#D9481C\" stroke-width=\"1.4\" stroke-dasharray=\"4 2\"/><text x=\"150\" y=\"51\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"11\" font-weight=\"700\" fill=\"#A8350F\">红线：不替代、不新增需求、不重拆旧功能</text></svg></div><h3>工具目录只记进度，三条红线不碰</h3><div class=\"ch6-p01a-chips\"><div class=\"ch6-p01a-chip is-stop\">不准另编一套规划，替掉 <code>docs/specs/</code></div><div class=\"ch6-p01a-chip is-stop\">不准把工具生成的流程文件当成新需求</div><div class=\"ch6-p01a-chip is-stop\">不准把已做完的 JSON Diff 重列成新任务</div></div></div></div></div>",
      "steps": [
        "第 1 步：底层不冲突，但半途进场要防抢活",
        "第 2 步：单向接收 docs/specs/ 与现有代码",
        "第 3 步：.planning/ 只记进度，严守三条红线"
      ],
      "script": [
        "【操作提示｜停留课件 p04 第 1 步，指向顶部“第 1 步 · 冲不冲突”横条与左右标签；不切窗口】\n\n先把这两个问题一次掰扯清楚。先看上面这一行：SDD 是先定规矩的做法，GSD 是拆活派单的工具，方向完全一致，底层根本不冲突。但是要当心右边的提醒：GSD 自带从零开新项目的命令，半途请进老项目如果不立规矩，它就会自顾自重起炉灶“抢活干”。",
        "【操作提示｜推进第 2 步，指向左下“第 2 步 · 谁当家”卡片与中间绿色“单向接收 →”徽章；不切窗口】\n\n所以看中间这道绿色的单向阀门：在本章里，GSD 是来“接收”前面文档的，绝对不是来“代替”的。左边 docs/specs/ 里的五份文档依然是当家“宪法”，改规则只往原文档上追加；连同第 5 章已经验过关的 JSON Diff 功能和本地提交检查点，一并单向喂给 GSD 去接手。",
        "【操作提示｜推进第 3 步，指向红橙色“✕ 严禁代替”拦阻标记与右侧三条红线卡片；讲完进入 p04a】\n\n再看右边：GSD 自己生成的 .planning/ 目录，只是跑腿记进度的施工表，三条红线死守不碰——第一，不准另编一套规划替掉 docs/specs/；第二，不准把工具生成的流程文件当成新需求；第三，已经做完验过的 JSON Diff，绝不准重新列成一长串待开发任务。看到这儿你可能还会接着问：这次是半途接手老项目才这么小心，那以后我自己从头接新项目，是不是直接上 GSD 干就行了，不用再一步步去聊 SDD 文档了？"
      ],
      "teaching": [],
      "source": "index.html#p04",
      "seconds": 90
    },
    {
      "id": "p04a",
      "segment": "认清 SDD 与 GSD",
      "label": "新项目直接上 GSD，还用聊规范吗",
      "title": "新项目直接上 GSD，还用聊规范吗？",
      "lead": "大项目可以直接用 GSD 省掉建档体力活，但一步步聊清边界的脑力活省不掉",
      "html": "<div class=\"ch6-keep-lit ch6-p01a-wrap\" style=\"gap:6px\"><div class=\"ch6-top-strip\" data-reveal=\"0\" style=\"padding:5px 12px\"><div class=\"ch6-strip-left\"><span class=\"ch6-p01a-step\">第 1 步 · 看活大小</span><span class=\"ch6-pill is-ok\">✓ 中大型新项目 / 陌生老仓库：可直接用 GSD 起手</span></div><div class=\"ch6-strip-right\"><span class=\"ch6-pill is-ctx\">○ 改几行的小活：直接说清要求更快</span></div></div><div class=\"ch6-handoff-grid\"><div class=\"ch6-p01a-card ch6-compact-card\" data-role=\"tool\" data-reveal=\"1\" style=\"padding:7px 11px;gap:5px\"><div class=\"ch6-p01a-top\"><span class=\"ch6-p01a-step\">第 2 步 · 能省掉的</span><span class=\"ch6-p01a-chap\">机器干体力活</span></div><div class=\"ch6-p01a-viz\"><svg viewBox=\"0 0 300 50\" role=\"img\" aria-label=\"GSD 替你派子窗口摸底、自动建档排版、换新窗口执行\"><defs><marker id=\"ch6-p04a-m1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#0F8A7A\"/></marker></defs><rect x=\"4\" y=\"4\" width=\"84\" height=\"42\" rx=\"6\" fill=\"#E0F3EF\" stroke=\"#0F8A7A\" stroke-width=\"1.4\"/><text x=\"46\" y=\"21\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"11\" font-weight=\"700\" fill=\"#0B6B5F\">1 子窗口</text><text x=\"46\" y=\"39\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"10\" fill=\"#0B6B5F\">摸底老代码</text><path d=\"M 90 25 L 103 25\" fill=\"none\" stroke=\"#0F8A7A\" stroke-width=\"1.7\" marker-end=\"url(#ch6-p04a-m1)\"/><rect x=\"107\" y=\"4\" width=\"84\" height=\"42\" rx=\"6\" fill=\"#E0F3EF\" stroke=\"#0F8A7A\" stroke-width=\"1.4\"/><text x=\"149\" y=\"21\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"11\" font-weight=\"700\" fill=\"#0B6B5F\">2 自动建</text><text x=\"149\" y=\"39\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"10\" fill=\"#0B6B5F\">排版与目录</text><path d=\"M 193 25 L 206 25\" fill=\"none\" stroke=\"#0F8A7A\" stroke-width=\"1.7\" marker-end=\"url(#ch6-p04a-m1)\"/><rect x=\"210\" y=\"4\" width=\"86\" height=\"42\" rx=\"6\" fill=\"#E3F2E6\" stroke=\"#15803D\" stroke-width=\"1.5\"/><text x=\"253\" y=\"21\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"11\" font-weight=\"700\" fill=\"#11652F\">3 换新窗</text><text x=\"253\" y=\"39\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"10\" fill=\"#11652F\">防聊糊涂</text></svg></div><h3>摸底、排版、切窗口交给 GSD</h3><div class=\"ch6-p01a-chips\"><div class=\"ch6-p01a-chip is-ok\">派子窗口把陌生代码库先摸个底</div><div class=\"ch6-p01a-chip is-ok\">按现成目录排版建档，不用手建五个文件</div><div class=\"ch6-p01a-chip is-ok\">每步换干净窗口派活，防长对话变糊涂</div></div></div><div class=\"ch6-gate-mid\" data-reveal=\"2\"><div class=\"ch6-gate-badge is-neq\"><span>省体力</span><strong>≠</strong><span>省拍板</span></div></div><div class=\"ch6-p01a-card ch6-compact-card is-now\" data-role=\"us\" data-reveal=\"2\" style=\"padding:7px 11px;gap:5px\"><div class=\"ch6-p01a-top\"><span class=\"ch6-p01a-step\">第 3 步 · 省不掉的</span><span class=\"ch6-p01a-chap\">人干脑力活</span></div><div class=\"ch6-p01a-viz\"><svg viewBox=\"0 0 300 50\" role=\"img\" aria-label=\"人必须亲自聊死边界、划定禁区和定反例验收\"><rect x=\"4\" y=\"4\" width=\"90\" height=\"42\" rx=\"6\" fill=\"#E8EAEE\" stroke=\"#243042\" stroke-width=\"1.5\"/><text x=\"49\" y=\"21\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"11\" font-weight=\"700\" fill=\"#243042\">1 聊边界</text><text x=\"49\" y=\"39\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"10\" fill=\"#5B6573\">报错怎么弹</text><rect x=\"105\" y=\"4\" width=\"90\" height=\"42\" rx=\"6\" fill=\"#FCE6DD\" stroke=\"#D9481C\" stroke-width=\"1.5\" stroke-dasharray=\"3 2\"/><text x=\"150\" y=\"21\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"11\" font-weight=\"700\" fill=\"#A8350F\">2 划禁区</text><text x=\"150\" y=\"39\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"10\" fill=\"#A8350F\">哪些不准改</text><rect x=\"206\" y=\"4\" width=\"90\" height=\"42\" rx=\"6\" fill=\"#E8EAEE\" stroke=\"#243042\" stroke-width=\"1.5\"/><text x=\"251\" y=\"21\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"11\" font-weight=\"700\" fill=\"#243042\">3 定反例</text><text x=\"251\" y=\"39\" text-anchor=\"middle\" style=\"font-family:var(--p-body)\" font-size=\"10\" fill=\"#5B6573\">亲自来验收</text></svg></div><h3>一步步聊透规矩、亲自拍板省不掉</h3><div class=\"ch6-p01a-chips\"><div class=\"ch6-p01a-chip is-gap\">一步步聊死业务边界（比如报错怎么提示）</div><div class=\"ch6-p01a-chip is-gap\">拍板什么不做、哪些老文件一行不准碰</div><div class=\"ch6-p01a-chip is-gap\">亲自定验收例子，守住每道人工检查关</div></div></div></div><div class=\"p-bar ch6-p01a-bar\" data-reveal=\"2\" style=\"padding:6px 14px;font-size:18px\">第 4 章练的本事就是方向盘：<b>不聊透规矩就一路回车</b>，GSD 只会更快地写出工整却跑偏的代码</div></div>",
      "steps": [
        "第 1 步：看项目大小决定上不上 GSD",
        "第 2 步：GSD 能替你省掉哪些体力活",
        "第 3 步：聊透边界的脑力活半步省不掉"
      ],
      "script": [
        "【操作提示｜停留课件 p04a 第 1 步，指向顶部“第 1 步 · 看活大小”横条；不切窗口】\n\n这个问题特别实在，分两头说。先看上面这一排：以后接手一个中大型新项目，或者进一个完全陌生的老仓库，你确实可以直接上 GSD 起手，不用像第 4 章教学那样纯手工建五个文件；但如果只是改几行代码、写个小脚本，直接把要求说清更快，没必要杀鸡用牛刀。",
        "【操作提示｜推进第 2 步，指向左侧“第 2 步 · 能省掉的”卡片与中间“省体力 ≠ 省拍板”徽章；不切窗口】\n\n那直接上 GSD 到底能省什么？看左边：它能替你干掉三样体力活——派子窗口先把陌生代码库摸个底，按现成目录自动建档排版，每一步自动换干净窗口派活，省得主窗口越聊越糊涂。",
        "【操作提示｜推进第 3 步，指向右侧“第 3 步 · 省不掉的”卡片与底部深色结论条；讲完进入 p05】\n\n但是看右边：一步步把业务边界聊透、亲自拍板的脑力活，半步都省不掉！比如输入出错了怎么提示、哪些老文件一行不准碰、拿什么极端例子来验收，这些 GSD 全替不了你拿主意。说白了，第 4 章练的那套追问边界的本事就是方向盘——自己心里没谱就一路按回车，GSD 只会用更快的速度、更整齐的文档，写出你不想要的代码。方向盘握稳了，接下来切进第一次上手，先看看动手前要核对哪几项，哪些事这节先不碰。"
      ],
      "teaching": [],
      "source": "index.html#p04a",
      "seconds": 90
    },
    {
      "id": "p05",
      "segment": "第一次上手",
      "label": "第一次上手，先看什么、不做什么",
      "title": "第一次上手，先看什么、不做什么？",
      "lead": "动手前先核对四项前置条件，这节只做只读摸底，不改规范也不改生产代码",
      "html": "<div class=\"p-bar is-light\" data-reveal=\"0\" style=\"font-size:20px\">上手前四项检查点：<b>v1.24.0 版本与权限</b> · <b>第 5 章检查点可定位</b> · <b>docs/specs/ 完好</b> · <b>工作区干净</b></div><div style=\"display:grid;grid-template-columns:1fr 1fr;gap:22px;margin-top:12px\"><div class=\"p-box\" data-role=\"tool\" data-reveal=\"1\" style=\"padding:16px 20px\"><div class=\"p-head\"><h3>本节只做（只读摸底）</h3><span class=\"p-tag\" data-role=\"tool\">6.1 范围</span></div><ul class=\"p-exits\" style=\"margin-top:10px;gap:8px\"><li class=\"is-pass\" style=\"font-size:20px\">运行 <code>$gsd-onboard</code> 认识现有仓库</li><li class=\"is-pass\" style=\"font-size:20px\">发起一次实际 mapper 调查，生产代码只读</li><li class=\"is-pass\" style=\"font-size:20px\">主 Agent 抽查源码出处与跨文档结论</li></ul></div><div class=\"p-box\" data-role=\"gate\" data-reveal=\"2\" style=\"padding:16px 20px\"><div class=\"p-head\"><h3>本节不做（留给后续）</h3><span class=\"p-tag\" data-role=\"gate\">严守边界</span></div><ul class=\"p-exits\" style=\"margin-top:10px;gap:8px\"><li class=\"is-stop\" style=\"font-size:20px\">不执行完整规范导入，不提前批准 CR-01</li><li class=\"is-stop\" style=\"font-size:20px\">不修改任何生产代码或已有五层规范</li><li class=\"is-stop\" style=\"font-size:20px\">不把已验收功能重拆成全套待开发任务</li></ul></div></div>",
      "steps": [
        "上手前四项检查点",
        "本节只做只读摸底",
        "本节不越界改代码"
      ],
      "script": [
        "【操作提示｜停留课件 p05 第 1 步，指向顶部四项上手前检查点；不切窗口】\n\n切进终端之前，先核对四项起点：固定版本号与许可证权限看过没有、第 5 章留下的本地检查点能不能定位、docs/specs/ 五份文件是不是完好、当前工作区干不干净。",
        "【操作提示｜推进第 2 步，指向左下“本节只做”卡片；不切窗口】\n\n这一节的第一次接触只做两件事：跑一次 onboard 认识现有工程，再发起一次实际的 mapper 委派，而且全程保持生产代码只读，由主 Agent 抽查源码出处。",
        "【操作提示｜推进第 3 步，指向右下“本节不做”卡片；讲完进入 p05a】\n\n凡是越过摸底边界的事，这一节都不碰：不导入并改写规范，不提前批准 CR-01，也不改一行生产代码。那刚才提到的四个 mapper 到底怎么分工，调查出来的结果又由谁负责核对？我们看一张结构图。"
      ],
      "teaching": [],
      "source": "index.html#p05",
      "seconds": 90
    },
    {
      "id": "p05a",
      "segment": "第一次上手",
      "label": "四个 mapper 怎么分工，谁来核对",
      "title": "四个 mapper 怎么分工，谁来核对？",
      "lead": "GSD 把代码调查拆给四个独立角色写入七份文档，但主 Agent 和人仍要抽查源码依据",
      "html": "<div style=\"display:flex;flex-direction:column;align-items:center;gap:6px;min-width:0\"><svg style=\"display:block;max-width:100%;height:auto;max-height:306px\" xmlns=\"http://www.w3.org/2000/svg\" class=\"lesson-diagram\" viewBox=\"0 0 1118 336\" width=\"1118\" height=\"336\"><defs><marker id=\"rd-arrow-gsd-mapper-roles\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"8\" markerHeight=\"8\" orient=\"auto\"><path d=\"M0 0L10 5L0 10z\" fill=\"#5B6573\"/></marker></defs><g data-reveal=\"0\"><rect x=\"8\" y=\"18\" width=\"252\" height=\"142\" rx=\"10\" fill=\"#FFFDF7\" stroke=\"#243042\" stroke-width=\"2.5\" filter=\"url(#p-rough)\"/></g><g data-reveal=\"0\"><text x=\"26\" y=\"52\" style=\"font-family:'Course Title','Course Sans',sans-serif\" font-size=\"23\" font-weight=\"400\" fill=\"#243042\" text-anchor=\"start\">JSON Crack 源码</text></g><g data-reveal=\"0\"><text x=\"26\" y=\"84\" style=\"font-family:'Course Mono',monospace\" font-size=\"18\" font-weight=\"400\" fill=\"#5B6573\" text-anchor=\"start\">apps/www · packages/</text></g><g data-reveal=\"0\"><rect x=\"26\" y=\"102\" width=\"214\" height=\"40\" rx=\"10\" fill=\"#FCE6DD\" stroke=\"#D9481C\" stroke-width=\"2\" filter=\"url(#p-rough)\"/></g><g data-reveal=\"0\"><text x=\"133\" y=\"129\" style=\"font-family:'Course Sans',sans-serif\" font-size=\"18\" font-weight=\"700\" fill=\"#AC3615\" text-anchor=\"middle\">生产代码只读 · 禁改</text></g><g data-reveal=\"0\"><rect x=\"8\" y=\"178\" width=\"252\" height=\"142\" rx=\"10\" fill=\"#F2EDE1\" stroke=\"#6E6043\" stroke-width=\"2.5\" filter=\"url(#p-rough)\"/></g><g data-reveal=\"0\"><text x=\"26\" y=\"212\" style=\"font-family:'Course Title','Course Sans',sans-serif\" font-size=\"23\" font-weight=\"400\" fill=\"#6E6043\" text-anchor=\"start\">已有五层规范</text></g><g data-reveal=\"0\"><text x=\"26\" y=\"244\" style=\"font-family:'Course Mono',monospace\" font-size=\"18\" font-weight=\"400\" fill=\"#6E6043\" text-anchor=\"start\">docs/specs/*.md</text></g><g data-reveal=\"0\"><rect x=\"26\" y=\"262\" width=\"214\" height=\"40\" rx=\"10\" fill=\"#E3F2E6\" stroke=\"#15803D\" stroke-width=\"2\" filter=\"url(#p-rough)\"/></g><g data-reveal=\"0\"><text x=\"133\" y=\"289\" style=\"font-family:'Course Sans',sans-serif\" font-size=\"18\" font-weight=\"700\" fill=\"#15803D\" text-anchor=\"middle\">权威需求 · 禁止覆盖</text></g><g data-reveal=\"1\"><rect x=\"312\" y=\"10\" width=\"482\" height=\"316\" rx=\"10\" fill=\"none\" stroke=\"#5A51D1\" stroke-width=\"2\" stroke-dasharray=\"8 6\" filter=\"url(#p-rough)\"/></g><g data-reveal=\"1\"><text x=\"330\" y=\"38\" style=\"font-family:'Course Sans',sans-serif\" font-size=\"19\" font-weight=\"700\" fill=\"#5A51D1\" text-anchor=\"start\">四个 mapper 独立上下文 → 分区写入 .planning/codebase/</text></g><g data-reveal=\"1\"><path d=\"M264 92L322 92\" stroke=\"#5B6573\" stroke-width=\"2.5\" fill=\"none\" marker-end=\"url(#rd-arrow-gsd-mapper-roles)\"/></g><g data-reveal=\"1\"><path d=\"M264 246L322 246\" stroke=\"#5B6573\" stroke-width=\"2.5\" fill=\"none\" marker-end=\"url(#rd-arrow-gsd-mapper-roles)\"/></g><g data-reveal=\"1\"><rect x=\"328\" y=\"54\" width=\"112\" height=\"52\" rx=\"10\" fill=\"#EDEBFB\" stroke=\"#5A51D1\" stroke-width=\"2\" filter=\"url(#p-rough)\"/></g><g data-reveal=\"1\"><text x=\"384\" y=\"87\" style=\"font-family:'Course Mono',monospace\" font-size=\"21\" font-weight=\"700\" fill=\"#2A2380\" text-anchor=\"middle\">tech</text></g><g data-reveal=\"1\"><path d=\"M444 80L474 80\" stroke=\"#5A51D1\" stroke-width=\"2.5\" fill=\"none\" marker-end=\"url(#rd-arrow-gsd-mapper-roles)\"/></g><g data-reveal=\"1\"><rect x=\"478\" y=\"54\" width=\"300\" height=\"52\" rx=\"10\" fill=\"#FFFDF7\" stroke=\"#6E6043\" stroke-width=\"2\" filter=\"url(#p-rough)\"/></g><g data-reveal=\"1\"><text x=\"492\" y=\"78\" style=\"font-family:'Course Mono',monospace\" font-size=\"16\" font-weight=\"700\" fill=\"#243042\" text-anchor=\"start\">STACK.md · INTEGRATIONS.md</text></g><g data-reveal=\"1\"><text x=\"492\" y=\"98\" style=\"font-family:'Course Sans',sans-serif\" font-size=\"16\" font-weight=\"400\" fill=\"#5B6573\" text-anchor=\"start\">技术栈与外部集成</text></g><g data-reveal=\"1\"><rect x=\"328\" y=\"120\" width=\"112\" height=\"52\" rx=\"10\" fill=\"#EDEBFB\" stroke=\"#5A51D1\" stroke-width=\"2\" filter=\"url(#p-rough)\"/></g><g data-reveal=\"1\"><text x=\"384\" y=\"153\" style=\"font-family:'Course Mono',monospace\" font-size=\"21\" font-weight=\"700\" fill=\"#2A2380\" text-anchor=\"middle\">arch</text></g><g data-reveal=\"1\"><path d=\"M444 146L474 146\" stroke=\"#5A51D1\" stroke-width=\"2.5\" fill=\"none\" marker-end=\"url(#rd-arrow-gsd-mapper-roles)\"/></g><g data-reveal=\"1\"><rect x=\"478\" y=\"120\" width=\"300\" height=\"52\" rx=\"10\" fill=\"#FFFDF7\" stroke=\"#6E6043\" stroke-width=\"2\" filter=\"url(#p-rough)\"/></g><g data-reveal=\"1\"><text x=\"492\" y=\"144\" style=\"font-family:'Course Mono',monospace\" font-size=\"16\" font-weight=\"700\" fill=\"#243042\" text-anchor=\"start\">ARCHITECTURE.md · STRUCTURE.md</text></g><g data-reveal=\"1\"><text x=\"492\" y=\"164\" style=\"font-family:'Course Sans',sans-serif\" font-size=\"16\" font-weight=\"400\" fill=\"#5B6573\" text-anchor=\"start\">模块边界与目录入口</text></g><g data-reveal=\"1\"><rect x=\"328\" y=\"186\" width=\"112\" height=\"52\" rx=\"10\" fill=\"#EDEBFB\" stroke=\"#5A51D1\" stroke-width=\"2\" filter=\"url(#p-rough)\"/></g><g data-reveal=\"1\"><text x=\"384\" y=\"219\" style=\"font-family:'Course Mono',monospace\" font-size=\"21\" font-weight=\"700\" fill=\"#2A2380\" text-anchor=\"middle\">quality</text></g><g data-reveal=\"1\"><path d=\"M444 212L474 212\" stroke=\"#5A51D1\" stroke-width=\"2.5\" fill=\"none\" marker-end=\"url(#rd-arrow-gsd-mapper-roles)\"/></g><g data-reveal=\"1\"><rect x=\"478\" y=\"186\" width=\"300\" height=\"52\" rx=\"10\" fill=\"#FFFDF7\" stroke=\"#6E6043\" stroke-width=\"2\" filter=\"url(#p-rough)\"/></g><g data-reveal=\"1\"><text x=\"492\" y=\"210\" style=\"font-family:'Course Mono',monospace\" font-size=\"16\" font-weight=\"700\" fill=\"#243042\" text-anchor=\"start\">CONVENTIONS.md · TESTING.md</text></g><g data-reveal=\"1\"><text x=\"492\" y=\"230\" style=\"font-family:'Course Sans',sans-serif\" font-size=\"16\" font-weight=\"400\" fill=\"#5B6573\" text-anchor=\"start\">编码规范与测试现状</text></g><g data-reveal=\"1\"><rect x=\"328\" y=\"252\" width=\"112\" height=\"52\" rx=\"10\" fill=\"#EDEBFB\" stroke=\"#5A51D1\" stroke-width=\"2\" filter=\"url(#p-rough)\"/></g><g data-reveal=\"1\"><text x=\"384\" y=\"285\" style=\"font-family:'Course Mono',monospace\" font-size=\"21\" font-weight=\"700\" fill=\"#2A2380\" text-anchor=\"middle\">concerns</text></g><g data-reveal=\"1\"><path d=\"M444 278L474 278\" stroke=\"#5A51D1\" stroke-width=\"2.5\" fill=\"none\" marker-end=\"url(#rd-arrow-gsd-mapper-roles)\"/></g><g data-reveal=\"1\"><rect x=\"478\" y=\"252\" width=\"300\" height=\"52\" rx=\"10\" fill=\"#FFFDF7\" stroke=\"#6E6043\" stroke-width=\"2\" filter=\"url(#p-rough)\"/></g><g data-reveal=\"1\"><text x=\"492\" y=\"276\" style=\"font-family:'Course Mono',monospace\" font-size=\"16\" font-weight=\"700\" fill=\"#243042\" text-anchor=\"start\">CONCERNS.md</text></g><g data-reveal=\"1\"><text x=\"492\" y=\"296\" style=\"font-family:'Course Sans',sans-serif\" font-size=\"16\" font-weight=\"400\" fill=\"#5B6573\" text-anchor=\"start\">潜在风险与遗留问题</text></g><g data-reveal=\"2\"><path d=\"M798 168L842 168\" stroke=\"#243042\" stroke-width=\"2.5\" fill=\"none\" marker-end=\"url(#rd-arrow-gsd-mapper-roles)\"/></g><g data-reveal=\"2\"><rect x=\"846\" y=\"18\" width=\"264\" height=\"302\" rx=\"10\" fill=\"#E8EAEE\" stroke=\"#243042\" stroke-width=\"2.5\" filter=\"url(#p-rough)\"/></g><g data-reveal=\"2\"><text x=\"866\" y=\"54\" style=\"font-family:'Course Title','Course Sans',sans-serif\" font-size=\"24\" font-weight=\"400\" fill=\"#243042\" text-anchor=\"start\">主 Agent + 我们</text></g><g data-reveal=\"2\"><rect x=\"864\" y=\"74\" width=\"228\" height=\"58\" rx=\"10\" fill=\"#FFFDF7\" stroke=\"#243042\" stroke-width=\"2\" filter=\"url(#p-rough)\"/></g><g data-reveal=\"2\"><text x=\"878\" y=\"99\" style=\"font-family:'Course Sans',sans-serif\" font-size=\"18\" font-weight=\"700\" fill=\"#243042\" text-anchor=\"start\">1. 抽查源码出处</text></g><g data-reveal=\"2\"><text x=\"878\" y=\"122\" style=\"font-family:'Course Sans',sans-serif\" font-size=\"16\" font-weight=\"400\" fill=\"#5B6573\" text-anchor=\"start\">不拿文档行数当事实</text></g><g data-reveal=\"2\"><rect x=\"864\" y=\"144\" width=\"228\" height=\"58\" rx=\"10\" fill=\"#FFFDF7\" stroke=\"#243042\" stroke-width=\"2\" filter=\"url(#p-rough)\"/></g><g data-reveal=\"2\"><text x=\"878\" y=\"169\" style=\"font-family:'Course Sans',sans-serif\" font-size=\"18\" font-weight=\"700\" fill=\"#243042\" text-anchor=\"start\">2. 裁决跨文档冲突</text></g><g data-reveal=\"2\"><text x=\"878\" y=\"192\" style=\"font-family:'Course Sans',sans-serif\" font-size=\"16\" font-weight=\"400\" fill=\"#5B6573\" text-anchor=\"start\">未证实项明确标待核对</text></g><g data-reveal=\"2\"><rect x=\"864\" y=\"214\" width=\"228\" height=\"88\" rx=\"10\" fill=\"#FCE6DD\" stroke=\"#D9481C\" stroke-width=\"2\" filter=\"url(#p-rough)\"/></g><g data-reveal=\"2\"><text x=\"878\" y=\"241\" style=\"font-family:'Course Sans',sans-serif\" font-size=\"18\" font-weight=\"700\" fill=\"#AC3615\" text-anchor=\"start\">3. 守住已完成边界</text></g><g data-reveal=\"2\"><text x=\"878\" y=\"265\" style=\"font-family:'Course Sans',sans-serif\" font-size=\"16\" font-weight=\"400\" fill=\"#AC3615\" text-anchor=\"start\">不把已验收的 JSON Diff</text></g><g data-reveal=\"2\"><text x=\"878\" y=\"287\" style=\"font-family:'Course Sans',sans-serif\" font-size=\"16\" font-weight=\"400\" fill=\"#AC3615\" text-anchor=\"start\">重新拆成全套待开发任务</text></g></svg><p class=\"source-note\">据 open-gsd/gsd-core v1.24.0 固定提交 codebase mapper 分区设计与 OpenAI Codex Subagents 文档绘制；Brooks/Conway 为协作成本类比</p></div>",
      "steps": [
        "左侧源码只读与规范禁改",
        "四个角色分区写七份文档",
        "主 Agent 与人抽查把关"
      ],
      "script": [
        "【操作提示｜停留课件 p05a 第 1 步，指向示意图左侧源码框与五层规范框；不切窗口】\n\n先看图的最左边。调查面对的是两份输入：上面是 JSON Crack 的生产源码，标着只读禁改；下面是 docs/specs/ 五层规范，标着权威需求、禁止覆盖。",
        "【操作提示｜推进第 2 步，指向中间虚线框内的四个 mapper 角色及右侧对应的七份文档；不切窗口】\n\n再看中间。GSD 的 map-codebase 会按四个职责派发 subagent：tech 负责摸清技术栈与外部集成，写进 STACK.md 和 INTEGRATIONS.md；arch 梳理架构与目录入口，写进 ARCHITECTURE.md 和 STRUCTURE.md；quality 检查编码规范与测试现状，写进 CONVENTIONS.md 和 TESTING.md；concerns 专门找遗留包袱与风险点，写进 CONCERNS.md。四个角色各自用独立上下文读取代码，写不同的文件，互不覆盖。",
        "【操作提示｜推进第 3 步，指向右侧“主 Agent + 我们”把关框及底部官方链接；讲完进入 p06】\n\n但分工能隔离上下文，却省不掉协作与核对成本——这就像软件工程里 Brooks 和 Conway 提醒过的组织沟通成本。而且 OpenAI 官方 Subagents 文档也专门提醒：嘴上叫智能体别改文件，不等于真正的只读沙箱边界。所以看最右边：主 Agent 和我们必须亲自抽查源码行号出处、裁决跨文档冲突，拦住任何把已验收功能重列为新任务的倾向。准备好了，下一步切去现场核对起点并发出请求。"
      ],
      "refs": [
        {
          "kind": "live",
          "group": "官方依据",
          "text": "Codex 官方文档：Subagents",
          "url": "https://learn.chatgpt.com/codex/agent-configuration/subagents"
        },
        {
          "kind": "live",
          "group": "框架源码",
          "text": "GSD Core v1.24.0 固定源码",
          "url": "https://github.com/open-gsd/gsd-core/tree/9302bb79b05978f2f061cbaf0cfe4e9929dac960"
        }
      ],
      "teaching": [],
      "source": "index.html#p05a",
      "seconds": 90
    },
    {
      "id": "p06",
      "segment": "第一次上手",
      "label": "当前副本对得上起点吗？第一次接触该怎么发出",
      "title": "当前副本对得上起点吗？第一次接触该怎么发出？",
      "lead": "待演练后补入本次真实请求与运行记录",
      "html": "<div class=\"p-bar is-light\" data-reveal=\"0\">待备课实跑后再写；不预写 Agent 回答或运行结果</div>",
      "steps": [
        "待演练后制作"
      ],
      "script": [
        "【操作提示｜停留课件 p06 第 1 步】\n\n本页待演练后再写。"
      ],
      "teaching": [],
      "source": "index.html#p06",
      "seconds": 30
    },
    {
      "id": "p07",
      "segment": "第一次上手",
      "label": "怎样判断这次上手没有把已有规范覆盖掉",
      "title": "怎样判断这次上手没有把已有规范覆盖掉？",
      "lead": "待演练后补入本次真实请求与运行记录",
      "html": "<div class=\"p-bar is-light\" data-reveal=\"0\">待备课实跑后再写；不预写 Agent 回答或运行结果</div>",
      "steps": [
        "待演练后制作"
      ],
      "script": [
        "【操作提示｜停留课件 p07 第 1 步】\n\n本页待演练后再写。"
      ],
      "teaching": [],
      "source": "index.html#p07",
      "seconds": 30
    },
    {
      "id": "p08",
      "segment": "判断与自检",
      "label": "摸底做完了，现在就能改规则吗",
      "title": "摸底做完了，现在就能改规则吗？",
      "lead": "先看清我们现在处在第 6 章四步路线里的哪一步，再判断能不能直接动手改代码",
      "html": "<div class=\"p-box\" data-role=\"us\" data-reveal=\"0\" style=\"padding:12px 18px\"><div class=\"p-head\"><h3 style=\"font-size:24px\">学员判断：摸底文档生成好了，现在就能直接改规则和代码吗？</h3><span class=\"p-tag\" data-role=\"us\">先想一步</span></div></div><div class=\"p-flow\" style=\"--n:4;column-gap:32px;margin-top:12px\" data-reveal=\"1\"><div class=\"p-node\" data-role=\"ok\"><span class=\"p-num\">6.1 · 当前停在这</span><h3>认清边界与摸底</h3><p>规范未丢，完成只读抽查</p></div><div class=\"p-node\" data-role=\"ctx\" style=\"opacity:.65\"><span class=\"p-num\">6.2 · 下一步</span><h3>明确 CR-01 并建流</h3><p>导入规范，排验证矩阵</p></div><div class=\"p-node\" data-role=\"ctx\" style=\"opacity:.65\"><span class=\"p-num\">6.3 · 再下一步</span><h3>验收工作流</h3><p>核对去向，拦住跑偏</p></div><div class=\"p-node\" data-role=\"ctx\" style=\"opacity:.65\"><span class=\"p-num\">6.4 · 最后实施</span><h3>红绿测试与 UAT</h3><p>最小修改并人工验收</p></div></div><div class=\"p-bar\" data-reveal=\"2\" style=\"margin-top:12px\"><b>还不可以</b>：本节只完成定位与只读摸底；指向 CR-01 的工作流要到 6.2 才建立</div>",
      "steps": [
        "先做判断",
        "看清四步路线位置",
        "本节还不改规则"
      ],
      "script": [
        "【操作提示｜停留课件 p08 第 1 步，指向本节判断问题；停顿数秒；不切窗口】\n\n从操作记录退回来，先做一个判断：第一次接触做完了，调查文档也写出来了，现在是不是就可以直接动手改规则、改代码了？",
        "【操作提示｜推进第 2 步，指向四步工作流图中的第 1 步当前位置与后续三步；不切窗口】\n\n看这条四步路线就清楚了：还不可以。我们现在刚走完第一节的定位与只读摸底，后面还有三道关没过——6.2 才亮出变更目标 CR-01 并建立工作流，6.3 要先验收这条流程有没有跑偏，到 6.4 才会写失败测试和改代码。",
        "【操作提示｜推进第 3 步，指向底部结论条；讲完进入 p09】\n\n所以这一节只证明两件事：已有规范没被冲掉，我们也真正做过一次经抽查的只读委派。接下来暂停一下，用一道自检题检验刚才那条硬边界。"
      ],
      "teaching": [],
      "source": "index.html#p08",
      "seconds": 90
    },
    {
      "id": "p09",
      "segment": "判断与自检",
      "label": "初始化多出一套规划文档，怎么处理",
      "title": "初始化多出一套规划文档，怎么处理？",
      "lead": "如果框架初始化时生成了新的规划文档，先暂停比较下面两种做法哪一种守住了原有规范",
      "html": "<span class=\"p-pause\" data-reveal=\"0\">暂停 · 先比较两种做法，自己选定再往下看</span><div class=\"p-quiz\" style=\"margin-top:12px\"><div class=\"p-q\" data-role=\"gate\"><div class=\"p-say\">做法 A：用框架新生成的规划覆盖原来的五层规范，后面全按新的走</div><span class=\"p-stamp\" data-role=\"gate\" data-reveal=\"1\">✗ 越界覆盖</span><div style=\"margin-top:8px;font-size:19px;color:#A8350F\" data-reveal=\"1\">已批准的 <code>docs/specs/</code> 是需求依据，覆盖后会丢失前面锁定的产品边界</div></div><div class=\"p-q\" data-role=\"ok\"><div class=\"p-say\">做法 B：保留已有规范作为需求依据，把新生成的材料当成待核对的工作资产</div><span class=\"p-stamp\" data-role=\"ok\" data-reveal=\"2\">✓ 守住依据</span><div style=\"margin-top:8px;font-size:19px;color:#11652F\" data-reveal=\"2\">框架产物只管辅助调查与执行进度，每一条都须对回既有规范核对</div></div></div>",
      "steps": [
        "暂停比较两种做法",
        "做法 A：越界覆盖",
        "做法 B：守住既有依据"
      ],
      "script": [
        "【操作提示｜停留课件 p09 第 1 步，指向暂停标签与左右两张题卡；停顿数秒；不切窗口】\n\n假设框架初始化的时候，顺手生成了另一套全新的规划文档。请先暂停几秒，比较屏幕上这两种做法，各自选出你的判断。",
        "【操作提示｜推进第 2 步，指向左侧第一张题卡上的红色印章与解析；不切窗口】\n\n看第一种做法：直接用新生成的规划覆盖原来的五层规范，后面全按新的走。这显然不对。docs/specs/ 里是我们逐条核实、批准过的依据，一旦被覆盖，前面定好的边界条件就全丢了。",
        "【操作提示｜推进第 3 步，指向右侧第二张题卡上的绿色印章与解析；讲完进入 p10】\n\n再看第二种做法：保留已有规范作为唯一的需求依据，把框架新生成的材料当成待核对的工作资产，逐条比对。这才是稳妥的做法。最后我们把 6.1 收个尾，看看带着什么进入 6.2。"
      ],
      "teaching": [],
      "source": "index.html#p09",
      "seconds": 90
    },
    {
      "id": "p10",
      "segment": "小结",
      "label": "带着什么进入 6.2",
      "title": "带着什么进入 6.2？",
      "lead": "记住这节的核心判断与三项结果，下一节去明确 CR-01 并把工作流建起来",
      "html": "<div class=\"p-sketch\"><div class=\"p-ribbon\" data-reveal=\"0\">6.1 小结 · 先守住原有规范，再接社区框架</div><div data-reveal=\"0\"><h3 style=\"text-align:center\">一个核心判断</h3><div class=\"p-star\" style=\"width:220px;font-size:22px\">再接一套框架<br>是为了接手规范<br>不是另起炉灶</div></div><div data-reveal=\"1\"><h3>本节留下的</h3><ul class=\"p-exits\" style=\"gap:10px\"><li class=\"is-pass\" style=\"font-size:21px\">SDD 与 GSD 的角色定位</li><li class=\"is-pass\" style=\"font-size:21px\">不覆盖 <code>docs/specs/</code> 的硬边界</li><li class=\"is-pass\" style=\"font-size:21px\">固定版本与一次经抽查的摸底</li></ul></div><div class=\"p-next\" data-reveal=\"2\"><h3>下一节</h3><div class=\"p-box\" data-role=\"us\"><h3>6.2 构建工作流</h3><p>亮出目标 CR-01，把已有规范接进 GSD 工作流</p></div></div></div>",
      "steps": [
        "一个核心判断",
        "本节留下的",
        "下一节 6.2"
      ],
      "script": [
        "【操作提示｜停留课件 p10 第 1 步，指向彩带标题与左侧五角星核心判断；不切窗口】\n\n回到开场那个问题：已有规范，为什么还要再接一套框架？答案写在左边的星形里——引入框架是为了接手并组织已有规范上的后续工作，绝不是另起炉灶。",
        "【操作提示｜推进第 2 步，指向中间“本节留下的”三项清单；不切窗口】\n\n离开 6.1 时，我们手里留下三样东西：SDD 与 GSD 的清晰定位、不能覆盖已有文档的硬边界，以及固定版本记录和一次经抽查的 mapper 摸底。",
        "【操作提示｜推进第 3 步，指向右侧下一节预告卡】\n\n下一节 6.2，我们就亮出本章要改的具体规则 CR-01，看看怎样在当前这份 JSON Crack 副本里把 GSD 工作流真正建起来。"
      ],
      "teaching": [],
      "source": "index.html#p10",
      "seconds": 90
    }
  ],
  "segments": [
    {
      "label": "开篇",
      "seconds": 150
    },
    {
      "label": "认清 SDD 与 GSD",
      "seconds": 450
    },
    {
      "label": "第一次上手",
      "seconds": 240
    },
    {
      "label": "判断与自检",
      "seconds": 180
    },
    {
      "label": "小结",
      "seconds": 90
    }
  ]
};
