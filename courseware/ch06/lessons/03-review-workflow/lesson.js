window.lesson = {
  "title": "怎样判断这条 GSD 流程符合预期",
  "chapter": "第 6 章 · 社区 SDD",
  "section": "06.03",
  "summary": "接着上节的讨论排任务，对照原需求审计划，看看有哪些遗漏，哪里需要停下来让人判断。",
  "prep": [
    "6.3 共 13 页。沿用 6.2 的 JSON Crack 项目。p21 第二步的两行文字可分别点开导入结果和排任务前的 ROADMAP.md 截图，按 Esc 回到原处。另备好 docs/specs/ACCEPTANCE.md、PLAN.md 第 8 节和 .planning/phases/01-cr-01-diff/01-CONTEXT.md。",
    "p21 在项目根目录的 Codex 对话里发规划命令。确认没有开启自动执行。只排任务，遇到提问按已确认的规范和讨论记录回答。等待期间讲 p22 至 p23b。若规划未完成，暂停录制，拿到计划再接 p24。",
    "p24 用本页的请求整理 CH06_QUALITY_REPORT.md 初稿。录制时把验收文档、报告、实际的 *-PLAN.md 并排打开。对照任务原文核实编号与检查步骤。缺项先标出，别替计划补答案。",
    "p24a 回看计划的文件清单和人工确认步骤，用 git status、git diff 和提交记录检查本次改动。发现越界或遗漏，先修订计划、复查，再记录能否开工及理由。保留计划、报告和审阅结果给 6.4。本节不写测试、不改功能。",
    "p21 用上节实录，p22、p25 至 p28、p30 是举例。p24、p24a 的任务编号、实际发现和结论等本次实操后补入讲述页。p31 最后用 6.2 的原图提问。"
  ],
  "scenes": [
    {
      "id": "p21",
      "segment": "为什么要检查",
      "label": "怎样判断这条 GSD 流程符合预期",
      "title": "怎样判断这条 GSD 流程符合预期？",
      "lead": "把“只修好右边”写进了要求，哪项任务会测它？",
      "html": "<div class=\"wf62 review63 ch6-keep-lit\"><div class=\"r-route\"><div data-reveal=\"0\"><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"13\" y=\"17\" width=\"214\" height=\"126\" rx=\"9\" fill=\"white\"/>\n <path d=\"M14 43h212M29 30h1m12 0h1m12 0h1\" stroke-width=\"5\"/><g transform=\"translate(67 56)\" stroke=\"#bd4833\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-6 -6l12 12m0 -12l-12 12\"/></g><g transform=\"translate(173 56)\" stroke=\"#14836c\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-8 0l6 5 11-12\"/></g><g transform=\"translate(0 12)\"><path d=\"M84 96h32v-13h26m-26 13v15h26\"/>\n <rect x=\"51\" y=\"84\" width=\"33\" height=\"24\" rx=\"5\" fill=\"#dfebff\"/>\n <rect x=\"142\" y=\"72\" width=\"43\" height=\"21\" rx=\"5\" fill=\"#ffddbd\"/>\n <rect x=\"142\" y=\"101\" width=\"43\" height=\"21\" rx=\"5\" fill=\"#c2eddf\"/></g><path d=\"M68 73h104\" stroke=\"#edab31\" stroke-width=\"8\"/><path d=\"M190 41Q214 54 190 70Q149 82 143 56Q145 34 184 40\"\n stroke=\"#b96824\" stroke-width=\"3.5\"/></svg><strong><i>1</i>例子里漏了哪一步？</strong>只修好右边，旧图提示还得留着</div><div data-reveal=\"1\"><svg class=\"r-arrow\" viewBox=\"0 0 100 40\" fill=\"none\" stroke=\"#90521d\"\n stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n <path d=\"M5 30Q44 -5 94 23M76 6L94 23 68 28\"/></svg><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\">\n<g transform=\"rotate(-7 116 80)\" stroke=\"#5081bf\">\n <rect x=\"53\" y=\"19\" width=\"104\" height=\"130\" rx=\"7\" fill=\"#d5e8ff\" transform=\"rotate(-8 105 84)\"/>\n <rect x=\"68\" y=\"10\" width=\"108\" height=\"131\" rx=\"6\" fill=\"white\"/>\n <path d=\"M84 31h40\" stroke-width=\"8\"/>\n <path d=\"M84 52h76M84 66h58M84 80h68M84 94h73M84 108h42M84 122h59\" stroke=\"#abc9ec\" stroke-width=\"5\"/>\n</g><g stroke=\"#805027\"><path d=\"M181 109l39 35\" stroke-width=\"14\"/>\n <circle cx=\"155\" cy=\"83\" r=\"38\" fill=\"#ffdc74\" fill-opacity=\".54\" stroke-width=\"6\"/>\n <path d=\"M134 76q3-12 17-15\" stroke=\"white\" stroke-width=\"6\"/></g></svg><strong><i>2</i>上节的项目进度</strong><a class=\"r-progress\" href=\"external/phase-1-items.png\"><code>14/14</code> 已分到第一阶段</a><a class=\"r-progress\" href=\"external/roadmap-before-planning.png\"><code>Plans: TBD</code>　还没排任务</a></div><div data-reveal=\"2\"><svg class=\"r-arrow\" viewBox=\"0 0 100 40\" fill=\"none\" stroke=\"#90521d\"\n stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n <path d=\"M5 30Q44 -5 94 23M76 6L94 23 68 28\"/></svg><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><g transform=\"rotate(7 120 80)\" stroke=\"#16816f\">\n <rect x=\"68\" y=\"15\" width=\"108\" height=\"135\" rx=\"8\" fill=\"#e4faf1\"/>\n <rect x=\"100\" y=\"8\" width=\"44\" height=\"16\" rx=\"4\" fill=\"#238976\"/>\n <path d=\"M82 50l8 7 13-17 M82 82l8 7 13-17 M82 114l8 7 13-17\" stroke-width=\"5\"/>\n <path d=\"M115 50h44M115 82h39M115 114h42\" stroke=\"#86bdad\" stroke-width=\"6\"/>\n</g><g stroke=\"#8e511c\" transform=\"rotate(34 167 89)\">\n <path d=\"M156 28h21v100l-11 22-10-22Z\" fill=\"#ffd470\"/>\n <path d=\"M156 128h21l-11 22Z\" fill=\"#ffecd0\"/>\n <path d=\"M156 28h21v15h-21Z\" fill=\"#ff9783\"/><path d=\"M166 53v65\"/>\n</g></svg><strong><i>3</i>让 GSD 排任务</strong><div class=\"p-term\" data-copy=\"$gsd-plan-phase 1\">$gsd-plan-phase 1</div></div></div></div>",
      "steps": [
        "找出漏掉的操作",
        "看 14 项的来历，再查路线图",
        "生成计划，先不执行"
      ],
      "script": [
        "【操作提示｜先指右边的对勾，再指左边的叉和图上方的黄色提示】\n\n还记得上节课最后那个问题吗？咱们先成功比较了一次，后来把两边都输错了。现在只把右边改对，右边的报错就该消失了。那句“上次有效结果”的提示也该跟着消失吗？\n\n还得留着。左边还错着，程序没法重新比较，咱们看到的还是上一次的图。\n\n可上节课结尾假设的那份示例计划只查了两次。两边都错的时候看一眼，两边都改对了再看一眼。偏偏没看只修好右边的那一刻。所以就算提示提前消失了，测试也发现不了。",
        "【操作提示｜展开上节的项目进度，点“14/14 已分到第一阶段”，指向三类内容和 AC-CR01-2】\n\n这 14 项是怎么来的？上节课导入五层规范文档后，GSD 整理出了 6 条规则、4 个验收案例，还有 4 项要补的测试。刚才说的“只修好右边”，就在第二个验收案例里。\n\n【切换｜课件，按 Esc，点“Plans: TBD　还没排任务”。先指 Coverage 下的 14/14，再指红箭头】\n\n再看项目路线图 ROADMAP.md。这里的 14/14，说明这 14 项都归到了第一阶段。那具体哪项任务会测“只修好右边”呢？看红箭头指的 Plans，后面写着 TBD，意思是还没定。",
        "【操作提示｜返回课件，复制命令，在同一项目根目录的 Codex 对话里发送。等待时接 p22】\n\n现在请 GSD 排任务。等它出计划的工夫，咱们先试着挑个错。"
      ],
      "layout": "lesson-cover",
      "teaching": [],
      "source": "index.html#p21",
      "seconds": 90
    },
    {
      "id": "p22",
      "segment": "为什么要检查",
      "label": "补上刚才那一步，就测全了吗",
      "title": "补上刚才那一步，就测全了吗？",
      "lead": "第一次就输错，页面只该报错，不该提示有旧图",
      "html": "<div class=\"wf62 review63 ch6-keep-lit\">\n    <div class=\"w-recap\">\n      <div>\n        <h3>上节课的示例 · 先用两份正确的 JSON 比一次</h3>\n        <div class=\"r-route\">\n          <div data-reveal=\"1\"><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"13\" y=\"17\" width=\"214\" height=\"126\" rx=\"9\" fill=\"white\"/>\n <path d=\"M14 43h212M29 30h1m12 0h1m12 0h1\" stroke-width=\"5\"/><g transform=\"translate(67 56)\" stroke=\"#14836c\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-8 0l6 5 11-12\"/></g><g transform=\"translate(173 56)\" stroke=\"#bd4833\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-6 -6l12 12m0 -12l-12 12\"/></g><g transform=\"translate(0 12)\"><path d=\"M84 96h32v-13h26m-26 13v15h26\"/>\n <rect x=\"51\" y=\"84\" width=\"33\" height=\"24\" rx=\"5\" fill=\"#dfebff\"/>\n <rect x=\"142\" y=\"72\" width=\"43\" height=\"21\" rx=\"5\" fill=\"#ffddbd\"/>\n <rect x=\"142\" y=\"101\" width=\"43\" height=\"21\" rx=\"5\" fill=\"#c2eddf\"/></g><path d=\"M68 73h104\" stroke=\"#edab31\" stroke-width=\"8\"/></svg>\n            <strong>右边输错</strong>保留旧图，显示提示</div>\n          <div data-reveal=\"0\"><span data-reveal=\"1\"><svg class=\"r-arrow\" viewBox=\"0 0 100 40\" fill=\"none\" stroke=\"#90521d\"\n stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n <path d=\"M5 30Q44 -5 94 23M76 6L94 23 68 28\"/></svg></span><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"13\" y=\"17\" width=\"214\" height=\"126\" rx=\"9\" fill=\"white\"/>\n <path d=\"M14 43h212M29 30h1m12 0h1m12 0h1\" stroke-width=\"5\"/><g transform=\"translate(67 56)\" stroke=\"#bd4833\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-6 -6l12 12m0 -12l-12 12\"/></g><g transform=\"translate(173 56)\" stroke=\"#14836c\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-8 0l6 5 11-12\"/></g><g transform=\"translate(0 12)\"><path d=\"M84 96h32v-13h26m-26 13v15h26\"/>\n <rect x=\"51\" y=\"84\" width=\"33\" height=\"24\" rx=\"5\" fill=\"#dfebff\"/>\n <rect x=\"142\" y=\"72\" width=\"43\" height=\"21\" rx=\"5\" fill=\"#ffddbd\"/>\n <rect x=\"142\" y=\"101\" width=\"43\" height=\"21\" rx=\"5\" fill=\"#c2eddf\"/></g><path d=\"M68 73h104\" stroke=\"#edab31\" stroke-width=\"8\"/><path d=\"M190 41Q214 54 190 70Q149 82 143 56Q145 34 184 40\"\n stroke=\"#b96824\" stroke-width=\"3.5\"/></svg>\n            <strong>两边都错，<span class=\"r-added\">只修好右边</span></strong>左边还错着，提示得留着</div>\n          <div data-reveal=\"1\"><svg class=\"r-arrow\" viewBox=\"0 0 100 40\" fill=\"none\" stroke=\"#90521d\"\n stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n <path d=\"M5 30Q44 -5 94 23M76 6L94 23 68 28\"/></svg><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"13\" y=\"17\" width=\"214\" height=\"126\" rx=\"9\" fill=\"white\"/>\n <path d=\"M14 43h212M29 30h1m12 0h1m12 0h1\" stroke-width=\"5\"/><g transform=\"translate(67 56)\" stroke=\"#14836c\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-8 0l6 5 11-12\"/></g><g transform=\"translate(173 56)\" stroke=\"#14836c\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-8 0l6 5 11-12\"/></g><g transform=\"translate(0 12)\"><path d=\"M84 96h32v-13h26m-26 13v15h26\"/>\n <rect x=\"51\" y=\"84\" width=\"33\" height=\"24\" rx=\"5\" fill=\"#dfebff\"/>\n <rect x=\"142\" y=\"72\" width=\"43\" height=\"21\" rx=\"5\" fill=\"#ffddbd\"/>\n <rect x=\"142\" y=\"101\" width=\"43\" height=\"21\" rx=\"5\" fill=\"#c2eddf\"/></g></svg>\n            <strong>两边都修好</strong>重新比完，提示消失</div>\n        </div>\n        <div class=\"wf-banner\" data-reveal=\"1\">还漏了哪种情况？</div>\n      </div>\n      <div data-reveal=\"2\">\n        <h3>上节课的实测 · 同样的输入，为什么一次有图，一次没图？</h3>\n        <div class=\"r-history\">\n          <div><strong>第一种 · 比过一次，再把右边改错</strong>\n            <a href=\"../02-build-workflow/external/json-diff/02-after-invalid.png\" title=\"查看完整截图\">\n              <img src=\"../02-build-workflow/external/json-diff/02-after-invalid-detail.png\" width=\"670\" height=\"248\"\n                   alt=\"右边报错，仍显示上次比较的 1 处差异\"></a></div>\n          <div><strong><span class=\"wf-error\">漏掉的第四种</span> · 新开页面，第一次就输错</strong>\n            <a href=\"../02-build-workflow/external/json-diff/06-first-invalid.png\" title=\"查看完整截图\">\n              <img src=\"../02-build-workflow/external/json-diff/06-first-invalid-detail.png\" width=\"670\" height=\"248\"\n                   alt=\"右边报错，结果区显示 Nothing to compare yet\"></a></div>\n        </div>\n        <div class=\"wf-banner\" data-reveal=\"3\">拿到计划，怎么查有没有遗漏？</div>\n      </div>\n    </div></div>",
      "steps": [
        "给上节的示例补一步",
        "从头走一遍，停两秒",
        "对照第一次就输错的页面",
        "引出审计划的方法"
      ],
      "script": [
        "【操作提示｜接 p21，指向圈出的右侧对勾】\n\n趁 GSD 还在排任务，咱们把上节课那个例子里漏掉的一步补上。在只修好右边的时候，旧图提示还在不在。",
        "【操作提示｜展开左右两个窗口，从左到右走一遍。问完停两秒，再揭晓】\n\n现在从头试一遍。先成功比较一次，再把右边改错。接着把左边也改错，只修好右边。最后，左边也修好。这样就测全了吗？",
        "【操作提示｜切到 6.2 的两张实测截图，对照相同的输入，再指左图的 1 difference 和右图的 Nothing to compare yet】\n\n刚才这三步，都是在已经有了一张图的情况下试的。要是刚打开页面，第一次就输错了呢？\n\n看上节课这两张截图，输入一模一样。左边还留着上次比出来的那一处差异。右边是新开的页面，一次都没比成功，哪来的旧图？这时候就不该显示“上次有效结果”。咱们漏的就是这一种。",
        "【操作提示｜展开底部问题，接 p23 的四个检查点】\n\n那等 GSD 把计划交给咱们，想看看有没有遗漏，该从哪儿查起呢？"
      ],
      "teaching": [],
      "source": "index.html#p22",
      "seconds": 120
    },
    {
      "id": "p23",
      "segment": "怎么检查",
      "label": "检查一份计划，主要看什么",
      "title": "检查一份计划，主要看什么？",
      "lead": "看需求有没有变、检查有没有漏、能改哪里、什么时候要停",
      "html": "<div class=\"wf62 review63 ch6-keep-lit\"><div class=\"r-route\"><div data-reveal=\"0\"><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\">\n<g transform=\"rotate(-7 116 80)\" stroke=\"#5081bf\">\n <rect x=\"53\" y=\"19\" width=\"104\" height=\"130\" rx=\"7\" fill=\"#d5e8ff\" transform=\"rotate(-8 105 84)\"/>\n <rect x=\"68\" y=\"10\" width=\"108\" height=\"131\" rx=\"6\" fill=\"white\"/>\n <path d=\"M84 31h40\" stroke-width=\"8\"/>\n <path d=\"M84 52h76M84 66h58M84 80h68M84 94h73M84 108h42M84 122h59\" stroke=\"#abc9ec\" stroke-width=\"5\"/>\n</g></svg><strong><i>01</i>需求对吗？</strong>要保留旧图，还是清空？</div><div data-reveal=\"1\"><svg class=\"r-arrow\" viewBox=\"0 0 100 40\" fill=\"none\" stroke=\"#90521d\"\n stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n <path d=\"M5 30Q44 -5 94 23M76 6L94 23 68 28\"/></svg><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><g transform=\"rotate(7 120 80)\" stroke=\"#16816f\">\n <rect x=\"68\" y=\"15\" width=\"108\" height=\"135\" rx=\"8\" fill=\"#e4faf1\"/>\n <rect x=\"100\" y=\"8\" width=\"44\" height=\"16\" rx=\"4\" fill=\"#238976\"/>\n <path d=\"M82 50l8 7 13-17 M82 82l8 7 13-17 M82 114l8 7 13-17\" stroke-width=\"5\"/>\n <path d=\"M115 50h44M115 82h39M115 114h42\" stroke=\"#86bdad\" stroke-width=\"6\"/>\n</g><circle cx=\"170\" cy=\"116\" r=\"35\" fill=\"#fff0d0\" stroke=\"#ae5221\"/>\n <path d=\"M158 107c0-22 34-16 24 0-4 6-12 5-12 15m0 11v1\" stroke=\"#ae5221\" stroke-width=\"6\"/></svg><strong><i>02</i>检查全吗？</strong>第一次就输错，测了吗？</div><div data-reveal=\"2\"><svg class=\"r-arrow\" viewBox=\"0 0 100 40\" fill=\"none\" stroke=\"#90521d\"\n stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n <path d=\"M5 30Q44 -5 94 23M76 6L94 23 68 28\"/></svg><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"13\" y=\"17\" width=\"214\" height=\"126\" rx=\"9\" fill=\"white\"/>\n <path d=\"M14 43h212M29 30h1m12 0h1m12 0h1\" stroke-width=\"5\"/><path d=\"M35 64h42m12 0h49M51 84h12m15 0h79M51 104h63M35 124h26\"\n stroke=\"#5385c0\" stroke-width=\"7\"/><path d=\"M87 64h51M78 84h79\" stroke=\"#22957e\" stroke-width=\"7\"/><g stroke=\"#805027\"><path d=\"M181 109l39 35\" stroke-width=\"14\"/>\n <circle cx=\"155\" cy=\"83\" r=\"38\" fill=\"#ffdc74\" fill-opacity=\".54\" stroke-width=\"6\"/>\n <path d=\"M134 76q3-12 17-15\" stroke=\"white\" stroke-width=\"6\"/></g></svg><strong><i>03</i>能改哪里？</strong>要动比较算法吗？</div><div data-reveal=\"3\"><svg class=\"r-arrow\" viewBox=\"0 0 100 40\" fill=\"none\" stroke=\"#90521d\"\n stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n <path d=\"M5 30Q44 -5 94 23M76 6L94 23 68 28\"/></svg><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><g transform=\"rotate(5 120 80)\">\n <path d=\"M53 24h87q12 0 12 12v44q0 10-12 10H94l-28 20 4-20H53q-12 0-12-10V36q0-12 12-12Z\" fill=\"#e0edff\"/>\n <path d=\"M62 47h65M62 66h40\" stroke=\"#7398ce\" stroke-width=\"6\"/>\n <circle cx=\"160\" cy=\"100\" r=\"42\" fill=\"#fff1c7\" stroke=\"#a96422\"/>\n <path d=\"M149 83v34M171 83v34\" stroke=\"#a96422\" stroke-width=\"10\"/>\n</g></svg><strong><i>04</i>何时停下？</strong>哪一步得等人确认？</div></div></div>",
      "steps": [
        "需求",
        "检查",
        "范围",
        "停下确认"
      ],
      "script": [
        "【操作提示｜指向需求文档】\n\n我审计划时先看原需求。用户输错了，原来的图得留着。计划里要是写着清空，就写反了。",
        "【操作提示｜指向带问号的检查单】\n\n再看怎么测。光写“测试错误输入”，你能看出它会不会另开一个页面试吗？",
        "【操作提示｜指向代码和放大镜】\n\n接着查它打算改哪些文件。给旧图加提示，用得着改比较算法吗？",
        "【操作提示｜指向暂停符号】\n\n万一它觉得非改不可，得先停下来，告诉我原因。咱们先来看前两个问题。"
      ],
      "teaching": [],
      "source": "index.html#p23",
      "seconds": 120
    },
    {
      "id": "p23a",
      "segment": "怎么检查",
      "label": "提示该出现，页面上就一定有吗",
      "title": "提示该出现，页面上就一定有吗？",
      "lead": "前三步在同一页接着做，最后一次另开新页面",
      "html": "<div class=\"wf62 review63 ch6-keep-lit\"><div class=\"r-film\"><div data-reveal=\"0\"><strong>1. 比过一次，右边输错</strong><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"13\" y=\"17\" width=\"214\" height=\"126\" rx=\"9\" fill=\"white\"/>\n <path d=\"M14 43h212M29 30h1m12 0h1m12 0h1\" stroke-width=\"5\"/><g transform=\"translate(67 56)\" stroke=\"#14836c\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-8 0l6 5 11-12\"/></g><g transform=\"translate(173 56)\" stroke=\"#bd4833\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-6 -6l12 12m0 -12l-12 12\"/></g><g transform=\"translate(0 12)\"><path d=\"M84 96h32v-13h26m-26 13v15h26\"/>\n <rect x=\"51\" y=\"84\" width=\"33\" height=\"24\" rx=\"5\" fill=\"#dfebff\"/>\n <rect x=\"142\" y=\"72\" width=\"43\" height=\"21\" rx=\"5\" fill=\"#ffddbd\"/>\n <rect x=\"142\" y=\"101\" width=\"43\" height=\"21\" rx=\"5\" fill=\"#c2eddf\"/></g><path d=\"M68 73h104\" stroke=\"#edab31\" stroke-width=\"8\"/></svg><b>只报右边的错</b><span>旧图和提示都在</span></div><div data-reveal=\"1\"><strong>2. 两边都错，只修右边</strong><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"13\" y=\"17\" width=\"214\" height=\"126\" rx=\"9\" fill=\"white\"/>\n <path d=\"M14 43h212M29 30h1m12 0h1m12 0h1\" stroke-width=\"5\"/><g transform=\"translate(67 56)\" stroke=\"#bd4833\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-6 -6l12 12m0 -12l-12 12\"/></g><g transform=\"translate(173 56)\" stroke=\"#14836c\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-8 0l6 5 11-12\"/></g><g transform=\"translate(0 12)\"><path d=\"M84 96h32v-13h26m-26 13v15h26\"/>\n <rect x=\"51\" y=\"84\" width=\"33\" height=\"24\" rx=\"5\" fill=\"#dfebff\"/>\n <rect x=\"142\" y=\"72\" width=\"43\" height=\"21\" rx=\"5\" fill=\"#ffddbd\"/>\n <rect x=\"142\" y=\"101\" width=\"43\" height=\"21\" rx=\"5\" fill=\"#c2eddf\"/></g><path d=\"M68 73h104\" stroke=\"#edab31\" stroke-width=\"8\"/></svg><b>只剩左边的错</b><span>旧图和提示还在</span></div><div data-reveal=\"2\"><strong>3. 左边也改成 2</strong><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"13\" y=\"17\" width=\"214\" height=\"126\" rx=\"9\" fill=\"white\"/>\n <path d=\"M14 43h212M29 30h1m12 0h1m12 0h1\" stroke-width=\"5\"/><g transform=\"translate(67 56)\" stroke=\"#14836c\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-8 0l6 5 11-12\"/></g><g transform=\"translate(173 56)\" stroke=\"#14836c\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-8 0l6 5 11-12\"/></g><text x=\"120\" y=\"110\" text-anchor=\"middle\" font-size=\"24\"\n                          fill=\"#157864\" stroke=\"none\">0 处差异</text></svg><b>重新比较，结果相同</b><span>旧图提示消失</span></div><div data-reveal=\"3\"><strong>4. 新开页面，右边输错</strong><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"13\" y=\"17\" width=\"214\" height=\"126\" rx=\"9\" fill=\"white\"/>\n <path d=\"M14 43h212M29 30h1m12 0h1m12 0h1\" stroke-width=\"5\"/><g transform=\"translate(67 56)\" stroke=\"#14836c\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-8 0l6 5 11-12\"/></g><g transform=\"translate(173 56)\" stroke=\"#bd4833\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-6 -6l12 12m0 -12l-12 12\"/></g><path d=\"M120 75l26 44H94Z\" fill=\"#ffded2\" stroke=\"#b23926\"/>\n                          <path d=\"M120 89v12m0 8v1\" stroke=\"#b23926\" stroke-width=\"5\"/></svg><b>只报错，没有旧图和提示</b><span>示例漏了这条</span></div></div><div class=\"r-checks\" data-reveal=\"4\"><div><b>程序测</b>　这时该不该提示？</div><div><b>打开页面看</b>　提示写对了吗？能看清吗？</div></div></div>",
      "steps": [
        "先有旧图",
        "只修好右边",
        "两边都改对",
        "第一次就输错",
        "分清程序能测什么、还得亲眼看什么"
      ],
      "script": [
        "【操作提示｜第一个窗口，指向右边的叉和黄色提示】\n\n左边的 n 是 1，右边是 2。比完，把右边改错。页面要保留旧图和那一处差异，还得告诉用户，这是上次的结果。",
        "【操作提示｜第二个窗口，指向左边的叉和右边的勾】\n\n把左边也改错，两边都得报错。现在把右边的 n 改回 2。这时右边的报错就应该消失。左边的报错和旧图提示都得留着。",
        "【操作提示｜第三个窗口，指向零处差异】\n\n左边也改成 2。等程序重新比完，差异归零，这时才撤掉旧图提示。",
        "【操作提示｜越过虚线，指向第四个窗口】\n\n再开个新页面，第一次就把右边输错。只报右边的错，下面没有旧图，也不该有旧图提示。",
        "【操作提示｜展开下方两问，回指第二个窗口】\n\n根据我们上一节和 gsd 的讨论，咱们使用独立的判断函数，可以通过脚本来确定逻辑是否正确。可页面要是漏了这行字，测试照样能过。所以还得打开浏览器，看看差异数上方有没有那句话，能不能看清。"
      ],
      "teaching": [],
      "source": "index.html#p23a",
      "seconds": 150
    },
    {
      "id": "p23b",
      "segment": "怎么检查",
      "label": "哪些文件能改，哪些得先问",
      "title": "哪些文件能改，哪些得先问？",
      "lead": "让 AI 列出每项任务要改的文件，逐个看理由",
      "html": "<div class=\"wf62 review63 ch6-keep-lit\"><div class=\"r-scope\">\n       <div data-reveal=\"0\"><q>两边都错，只报一边</q><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\">\n      <g stroke=\"#157864\" transform=\"rotate(-4 114 82)\">\n        <path d=\"M30 124V34q0-8 9-8h51l17 17h81q9 0 9 9v75Z\" fill=\"#d2f3e6\"/>\n        <path d=\"M52 110V49h113v61\" fill=\"white\" transform=\"rotate(-9 110 70)\"/>\n        <path d=\"M68 97V38h107v59\" fill=\"white\" transform=\"rotate(6 110 70)\"/>\n        <path d=\"M84 52l64 6\" stroke-width=\"5\"/>\n        <path d=\"M30 72q0-7 8-7h158l-7 66H39q-7 0-7-7Z\" fill=\"#d2f3e6\"/>\n        <path d=\"M52 90h55m-55 15h40\" stroke-width=\"6\"/>\n      </g>\n      <circle cx=\"181\" cy=\"108\" r=\"35\" fill=\"white\" stroke=\"#157864\"/>\n      <path d=\"M159 109l15 13 28-33\" stroke=\"#157864\" stroke-width=\"7\"/></svg>\n         <strong>这次要改</strong>左右两边各报各的错<br>加旧图提示，补测试</div>\n       <div data-reveal=\"1\"><q>顺便改改比较算法</q><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\">\n      <g stroke=\"#ae4130\" transform=\"rotate(-4 114 82)\">\n        <path d=\"M30 124V34q0-8 9-8h51l17 17h81q9 0 9 9v75Z\" fill=\"#ffe0d7\"/>\n        <path d=\"M52 110V49h113v61\" fill=\"white\" transform=\"rotate(-9 110 70)\"/>\n        <path d=\"M68 97V38h107v59\" fill=\"white\" transform=\"rotate(6 110 70)\"/>\n        <path d=\"M84 52l64 6\" stroke-width=\"5\"/>\n        <path d=\"M30 72q0-7 8-7h158l-7 66H39q-7 0-7-7Z\" fill=\"#ffe0d7\"/>\n        <path d=\"M52 90h55m-55 15h40\" stroke-width=\"6\"/>\n      </g>\n      <circle cx=\"181\" cy=\"108\" r=\"35\" fill=\"white\" stroke=\"#ae4130\"/>\n      <path d=\"M165 93l31 29m-1-30-30 31\" stroke=\"#ae4130\" stroke-width=\"7\"/></svg>\n         <strong>这次不动</strong>比较算法、测试数据<br>项目依赖和锁文件</div>\n       <div data-reveal=\"2\"><q>还要动别的文件呢？</q><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><g transform=\"rotate(5 120 80)\">\n <path d=\"M53 24h87q12 0 12 12v44q0 10-12 10H94l-28 20 4-20H53q-12 0-12-10V36q0-12 12-12Z\" fill=\"#e0edff\"/>\n <path d=\"M62 47h65M62 66h40\" stroke=\"#7398ce\" stroke-width=\"6\"/>\n <circle cx=\"160\" cy=\"100\" r=\"42\" fill=\"#fff1c7\" stroke=\"#a96422\"/>\n <path d=\"M149 83v34M171 83v34\" stroke=\"#a96422\" stroke-width=\"10\"/>\n</g></svg>\n         <strong>先停下来</strong>说明要改哪里、为什么改<br>等人确认再继续</div>\n     </div></div>",
      "steps": [
        "从漏报找到要改的地方",
        "划掉无关改动",
        "约好何时暂停"
      ],
      "script": [
        "【操作提示｜展开绿色文件夹】\n\n上一节和 gsd 聊过，要让两个输入框各报各的错，记录错误的代码也得改。再加上旧图提示和测试，修改的范围就只涵盖这一部分。",
        "【操作提示｜划掉改算法的建议】\n\n至于怎么算差异，这次照旧。测试数据和项目依赖也不用动。",
        "【操作提示｜展开暂停符号，切回 Codex 确认计划已生成】\n\n如果还得改清单以外的文件，就在计划里约好，先停下来，说清理由，等我确认。"
      ],
      "teaching": [],
      "source": "index.html#p23b",
      "seconds": 90
    },
    {
      "id": "p24",
      "segment": "实操审计划",
      "label": "哪项任务会测“只修好右边”",
      "title": "哪项任务会测“只修好右边”？",
      "lead": "拿一条新要求和一条老要求，回到计划里看具体怎么测",
      "html": "<div class=\"wf62 review63 ch6-keep-lit\"><div class=\"r-route\"><div data-reveal=\"0\"><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\">\n<g transform=\"rotate(-7 116 80)\" stroke=\"#5081bf\">\n <rect x=\"53\" y=\"19\" width=\"104\" height=\"130\" rx=\"7\" fill=\"#d5e8ff\" transform=\"rotate(-8 105 84)\"/>\n <rect x=\"68\" y=\"10\" width=\"108\" height=\"131\" rx=\"6\" fill=\"white\"/>\n <path d=\"M84 31h40\" stroke-width=\"8\"/>\n <path d=\"M84 52h76M84 66h58M84 80h68M84 94h73M84 108h42M84 122h59\" stroke=\"#abc9ec\" stroke-width=\"5\"/>\n</g><g stroke=\"#8e511c\" transform=\"rotate(34 167 89)\">\n <path d=\"M156 28h21v100l-11 22-10-22Z\" fill=\"#ffd470\"/>\n <path d=\"M156 128h21l-11 22Z\" fill=\"#ffecd0\"/>\n <path d=\"M156 28h21v15h-21Z\" fill=\"#ff9783\"/><path d=\"M166 53v65\"/>\n</g></svg><strong><i>1</i>先列核对表</strong>原有 23 条，新增 4 条</div><div data-reveal=\"1\"><svg class=\"r-arrow\" viewBox=\"0 0 100 40\" fill=\"none\" stroke=\"#90521d\"\n stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n <path d=\"M5 30Q44 -5 94 23M76 6L94 23 68 28\"/></svg><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"13\" y=\"17\" width=\"214\" height=\"126\" rx=\"9\" fill=\"white\"/>\n <path d=\"M14 43h212M29 30h1m12 0h1m12 0h1\" stroke-width=\"5\"/><g transform=\"translate(67 56)\" stroke=\"#bd4833\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-6 -6l12 12m0 -12l-12 12\"/></g><g transform=\"translate(173 56)\" stroke=\"#14836c\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-8 0l6 5 11-12\"/></g><g transform=\"translate(0 12)\"><path d=\"M84 96h32v-13h26m-26 13v15h26\"/>\n <rect x=\"51\" y=\"84\" width=\"33\" height=\"24\" rx=\"5\" fill=\"#dfebff\"/>\n <rect x=\"142\" y=\"72\" width=\"43\" height=\"21\" rx=\"5\" fill=\"#ffddbd\"/>\n <rect x=\"142\" y=\"101\" width=\"43\" height=\"21\" rx=\"5\" fill=\"#c2eddf\"/></g><path d=\"M68 73h104\" stroke=\"#edab31\" stroke-width=\"8\"/><path d=\"M190 41Q214 54 190 70Q149 82 143 56Q145 34 184 40\"\n stroke=\"#b96824\" stroke-width=\"3.5\"/></svg><strong><i>2</i>新要求 · AC-CR01-2</strong>只剩左边报错<br>旧图不变，提示还在</div><div data-reveal=\"2\"><svg class=\"r-arrow\" viewBox=\"0 0 100 40\" fill=\"none\" stroke=\"#90521d\"\n stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n <path d=\"M5 30Q44 -5 94 23M76 6L94 23 68 28\"/></svg><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\">\n<g transform=\"rotate(-5 48 80)\">\n  <path d=\"M10 46L82 44 84 116 11 117Z\" fill=\"#deedff\" stroke=\"#5081bf\"/>\n  <text x=\"47\" y=\"94\" text-anchor=\"middle\" font-size=\"39\" fill=\"#344a65\" stroke=\"none\">20</text>\n</g>\n<path d=\"M95 83Q117 77 143 82M131 71L144 82 129 92\" stroke=\"#90521d\" stroke-width=\"4\"/>\n<g transform=\"rotate(4 193 80)\">\n  <path d=\"M156 46L229 44 231 116 158 117Z\" fill=\"#d6f5e8\" stroke=\"#16816f\"/>\n  <text x=\"193\" y=\"94\" text-anchor=\"middle\" font-size=\"39\" fill=\"#126958\" stroke=\"none\">21</text>\n</g></svg><strong><i>3</i>老要求 · AC-03</strong>只查 changed 够吗？<br>还得对上原值和新值</div></div><details class=\"p-pop\"><summary>查看并复制请求</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>整理验收核对表</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div class=\"p-term r-request\" data-copy=\"请把第一阶段的计划整理成一张验收核对表，写入项目根目录的 CH06_QUALITY_REPORT.md，保留已有记录。\n\n按 docs/specs/ACCEPTANCE.md 里的 23 条原验收和 4 条新验收，逐条查第一阶段的 01-CONTEXT.md 和 *-PLAN.md。\n\n每条列出验收编号、预期结果、计划中的检查方法、对应的计划文件和任务编号。区分程序测试和浏览器人工检查。沿用原有检查的，注明由哪项任务复查。\n\n找不到就写“计划未列出”，不要编造任务或把尚未执行的检查写成通过。只改这份报告，不改计划、规范和代码。\n\n最后列出漏项、超出范围的改动和需要人确认的步骤，停下来等我审阅。\">请把第一阶段的计划整理成一张验收核对表，写入项目根目录的 CH06_QUALITY_REPORT.md，保留已有记录。\n\n按 docs/specs/ACCEPTANCE.md 里的 23 条原验收和 4 条新验收，逐条查第一阶段的 01-CONTEXT.md 和 *-PLAN.md。\n\n每条列出验收编号、预期结果、计划中的检查方法、对应的计划文件和任务编号。区分程序测试和浏览器人工检查。沿用原有检查的，注明由哪项任务复查。\n\n找不到就写“计划未列出”，不要编造任务或把尚未执行的检查写成通过。只改这份报告，不改计划、规范和代码。\n\n最后列出漏项、超出范围的改动和需要人确认的步骤，停下来等我审阅。</div></div></details></div>",
      "steps": [
        "按实际任务编号整理核对表",
        "对照只修好右边的步骤",
        "核对年龄的两个数"
      ],
      "script": [
        "【操作提示｜切到 Codex，展示本次生成的计划和任务编号。回到课件展开请求，复制到同一对话，等报告生成后打开 CH06_QUALITY_REPORT.md】\n\n回到咱们的计划。原来有 23 条验收，这次又加了 4 条。我让 Codex 列张表，把每条要求、怎么检查、哪项任务负责，放在同一行。咱们抽两条，回到计划里核对。",
        "【操作提示｜展开新要求。对照 ACCEPTANCE.md 的 AC-CR01-2、报告里对应的一行和计划原文，指出实际任务编号。缺项就先标出来】\n\n先找“只修好右边”。测试得让两边都报错，再只改右边。右边不报错了，左边还报错，原来那一处差异也得留着。计划里有这一步吗？\n\n【切换｜VS Code，看同一任务的测试步骤和浏览器验收安排】\n\n还得看计划里有没有这两个检查。程序没重新比较，旧图提示也该留着。至于页面上到底有没有那句话，安排谁来看了？",
        "【操作提示｜展开年龄例子。对照 AC-03、c03-nested 和计划里的断言，逐个指认前后值。将缺项标在表里】\n\n再查一条老要求。年龄从 20 变成 21。要是把这两个数写反了，照样叫 changed。所以得看测试有没有分别核对原来是 20、后来是 21。"
      ],
      "teaching": [],
      "source": "index.html#p24",
      "seconds": 90
    },
    {
      "id": "p24a",
      "segment": "实操审计划",
      "label": "看完计划，现在能开工吗",
      "title": "看完计划，现在能开工吗？",
      "lead": "看完改动范围和执行顺序，把判断写进质量报告",
      "html": "<div class=\"wf62 review63 ch6-keep-lit\"><div class=\"r-decision\">\n       <div data-reveal=\"0\"><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"13\" y=\"17\" width=\"214\" height=\"126\" rx=\"9\" fill=\"white\"/>\n <path d=\"M14 43h212M29 30h1m12 0h1m12 0h1\" stroke-width=\"5\"/><path d=\"M35 64h42m12 0h49M51 84h12m15 0h79M51 104h63M35 124h26\"\n stroke=\"#5385c0\" stroke-width=\"7\"/><path d=\"M87 64h51M78 84h79\" stroke=\"#22957e\" stroke-width=\"7\"/><g stroke=\"#805027\"><path d=\"M181 109l39 35\" stroke-width=\"14\"/>\n <circle cx=\"155\" cy=\"83\" r=\"38\" fill=\"#ffdc74\" fill-opacity=\".54\" stroke-width=\"6\"/>\n <path d=\"M134 76q3-12 17-15\" stroke=\"white\" stroke-width=\"6\"/></g></svg>\n         <strong><i>1</i>查文件</strong>为什么要改 useDiff？</div>\n       <div data-reveal=\"1\"><svg class=\"r-arrow\" viewBox=\"0 0 100 40\" fill=\"none\" stroke=\"#90521d\"\n stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n <path d=\"M5 30Q44 -5 94 23M76 6L94 23 68 28\"/></svg><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><g transform=\"rotate(5 120 80)\">\n <path d=\"M53 24h87q12 0 12 12v44q0 10-12 10H94l-28 20 4-20H53q-12 0-12-10V36q0-12 12-12Z\" fill=\"#e0edff\"/>\n <path d=\"M62 47h65M62 66h40\" stroke=\"#7398ce\" stroke-width=\"6\"/>\n <circle cx=\"160\" cy=\"100\" r=\"42\" fill=\"#fff1c7\" stroke=\"#a96422\"/>\n <path d=\"M149 83v34M171 83v34\" stroke=\"#a96422\" stroke-width=\"10\"/>\n</g></svg>\n         <strong><i>2</i>查顺序</strong>测试没过，谁来确认原因？</div>\n       <div data-reveal=\"2\" class=\"r-verdict\">\n         <svg viewBox=\"0 0 90 200\" fill=\"none\" stroke=\"#90521d\" stroke-width=\"3.5\"\n              stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n           <path d=\"M6 99Q35 97 34 64T82 18M68 8L82 18 67 28M6 99Q33 98 34 137T82 181M67 170L82 181 67 191\"/>\n         </svg>\n         <div><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><g transform=\"rotate(7 120 80)\" stroke=\"#16816f\">\n <rect x=\"68\" y=\"15\" width=\"108\" height=\"135\" rx=\"8\" fill=\"#e4faf1\"/>\n <rect x=\"100\" y=\"8\" width=\"44\" height=\"16\" rx=\"4\" fill=\"#238976\"/>\n <path d=\"M82 50l8 7 13-17 M82 82l8 7 13-17 M82 114l8 7 13-17\" stroke-width=\"5\"/>\n <path d=\"M115 50h44M115 82h39M115 114h42\" stroke=\"#86bdad\" stroke-width=\"6\"/>\n</g><circle cx=\"170\" cy=\"116\" r=\"35\" fill=\"#fff0d0\" stroke=\"#ae5221\"/>\n <path d=\"M158 107c0-22 34-16 24 0-4 6-12 5-12 15m0 11v1\" stroke=\"#ae5221\" stroke-width=\"6\"/></svg><div><strong>还缺一步</strong>先补计划，再查一遍</div></div>\n         <div><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><g transform=\"rotate(7 120 80)\" stroke=\"#16816f\">\n <rect x=\"68\" y=\"15\" width=\"108\" height=\"135\" rx=\"8\" fill=\"#e4faf1\"/>\n <rect x=\"100\" y=\"8\" width=\"44\" height=\"16\" rx=\"4\" fill=\"#238976\"/>\n <path d=\"M82 50l8 7 13-17 M82 82l8 7 13-17 M82 114l8 7 13-17\" stroke-width=\"5\"/>\n <path d=\"M115 50h44M115 82h39M115 114h42\" stroke=\"#86bdad\" stroke-width=\"6\"/>\n</g></svg><div><strong>逐项核对无误</strong>写下理由，可以开工</div></div>\n       </div>\n     </div></div>",
      "steps": [
        "逐项看文件",
        "找到人工确认的地方",
        "记录能否开工和理由"
      ],
      "script": [
        "【操作提示｜打开本次计划列出的文件，对照 PLAN.md 第 8 节和 01-CONTEXT.md 的 D-01 至 D-08。看 useDiff.ts、DiffWorkspace.tsx 和 DiffResultPanel.tsx 的分工】\n\n看到文件名不熟，先别猜。拿 useDiff 来说，打开一看，原来输入错误就记在这儿。要分开记录两边的错，确实得改它。",
        "【操作提示｜按执行顺序看任务和暂停条件。核对是否符合至多三项串行任务的预期，特别找出改功能前由谁确认测试失败的原因】\n\n顺序也得看。先补原来漏的测试，再给新要求写测试。假如第一次跑就报错了，先别忙着改功能。连测试文件都没找到，也会报错。计划里有没有留出这一步，让咱们看清原因？",
        "【操作提示｜回到质量报告。核实全部验收的去向和浏览器检查人，按实际结果写下能否开工及理由。有缺项就指出一处，补计划后复查。此处不执行开发任务】\n\n如果计划里漏了浏览器验收，就先补上，再查一遍。每条要求都知道怎么验，改哪些文件、什么时候停也定了，才可以开工。把这个判断和理由写进质量报告。"
      ],
      "teaching": [],
      "source": "index.html#p24a",
      "seconds": 90
    },
    {
      "id": "p25",
      "segment": "发现问题怎么办",
      "label": "AI 做偏了，继续加要求有用吗",
      "title": "AI 做偏了，继续加要求有用吗？",
      "lead": "方向错了，先停下来纠正目标。顺着错路反复改，就是钻牛角尖",
      "html": "<div class=\"wf62 review63 ch6-keep-lit\"><div class=\"r-route\"><div data-reveal=\"0\"><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"13\" y=\"17\" width=\"214\" height=\"126\" rx=\"9\" fill=\"white\"/>\n <path d=\"M14 43h212M29 30h1m12 0h1m12 0h1\" stroke-width=\"5\"/><text x=\"120\" y=\"102\" text-anchor=\"middle\" stroke=\"none\" fill=\"#ad4230\" font-size=\"18\">没有结果</text></svg><strong><i>1</i>AI 的提议</strong>“输错就清空旧图”</div><div data-reveal=\"1\"><svg class=\"r-arrow\" viewBox=\"0 0 100 40\" fill=\"none\" stroke=\"#90521d\"\n stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n <path d=\"M5 30Q44 -5 94 23M76 6L94 23 68 28\"/></svg><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"13\" y=\"17\" width=\"214\" height=\"126\" rx=\"9\" fill=\"white\"/>\n <path d=\"M14 43h212M29 30h1m12 0h1m12 0h1\" stroke-width=\"5\"/><text x=\"120\" y=\"102\" text-anchor=\"middle\" stroke=\"none\" fill=\"#ad4230\" font-size=\"18\">结果已清空</text></svg><strong><i>2</i>我接着说</strong>“那就加一句说明”</div><div data-reveal=\"2\"><svg class=\"r-arrow\" viewBox=\"0 0 100 40\" fill=\"none\" stroke=\"#90521d\"\n stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n <path d=\"M5 30Q44 -5 94 23M76 6L94 23 68 28\"/></svg><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"13\" y=\"17\" width=\"214\" height=\"126\" rx=\"9\" fill=\"white\"/>\n <path d=\"M14 43h212M29 30h1m12 0h1m12 0h1\" stroke-width=\"5\"/><text x=\"120\" y=\"102\" text-anchor=\"middle\" stroke=\"none\" fill=\"#ad4230\" font-size=\"34\">结果已清空</text></svg><strong><i>3</i>我又说</strong>“再把字放大”</div></div><div class=\"wf-banner\" data-reveal=\"3\"><b>留下旧图</b>，告诉用户这是上次的结果</div></div>",
      "steps": [
        "假设清空旧图",
        "补一句话",
        "放大文字",
        "纠正目标"
      ],
      "script": [
        "【操作提示｜指向第一格，说明是假设】\n\n假设 AI 提议，输入一出错，就清空旧图。",
        "【操作提示｜指向第二格】\n\n我一看，空白一片，用户不知道怎么回事。就让它补一句“结果已清空”。",
        "【操作提示｜指向第三格】\n\n字太小了，再放大一点。现在字是看清了，可用户要看的那张图呢？",
        "【操作提示｜指向原需求】\n\n这就钻牛角尖了。第一步就走错了，再调字号也没用。得把图留下，说明这是上次的结果。\n\n所以，再给 AI 加要求之前，先对照原需求想一想，这么改，能解决用户一开始遇到的问题吗？"
      ],
      "teaching": [],
      "source": "index.html#p25",
      "seconds": 120
    },
    {
      "id": "p26",
      "segment": "发现问题怎么办",
      "label": "为什么 AI 照我说的做了，问题还在",
      "title": "为什么 AI 照我说的做了，问题还在？",
      "lead": "只说想用的办法，没说想解决的问题，AI 就可能帮错忙",
      "html": "<div class=\"wf62 review63 ch6-keep-lit\">\n     <div class=\"r-duo\">\n       <div data-reveal=\"0\"><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"13\" y=\"17\" width=\"214\" height=\"126\" rx=\"9\" fill=\"white\"/>\n <path d=\"M14 43h212M29 30h1m12 0h1m12 0h1\" stroke-width=\"5\"/><text x=\"120\" y=\"108\" text-anchor=\"middle\" stroke=\"none\" fill=\"#5385c0\" font-size=\"52\">A → A⁺</text></svg><strong>我问的是办法 Y</strong>“怎么把提示字调大？”</div>\n       <div data-reveal=\"1\"><svg class=\"r-arrow\" viewBox=\"0 0 100 40\" fill=\"none\" stroke=\"#90521d\"\n stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n <path d=\"M5 30Q44 -5 94 23M76 6L94 23 68 28\"/></svg><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"13\" y=\"17\" width=\"214\" height=\"126\" rx=\"9\" fill=\"white\"/>\n <path d=\"M14 43h212M29 30h1m12 0h1m12 0h1\" stroke-width=\"5\"/><g transform=\"translate(67 56)\" stroke=\"#bd4833\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-6 -6l12 12m0 -12l-12 12\"/></g><g transform=\"translate(173 56)\" stroke=\"#14836c\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-8 0l6 5 11-12\"/></g><g transform=\"translate(0 12)\"><path d=\"M84 96h32v-13h26m-26 13v15h26\"/>\n <rect x=\"51\" y=\"84\" width=\"33\" height=\"24\" rx=\"5\" fill=\"#dfebff\"/>\n <rect x=\"142\" y=\"72\" width=\"43\" height=\"21\" rx=\"5\" fill=\"#ffddbd\"/>\n <rect x=\"142\" y=\"101\" width=\"43\" height=\"21\" rx=\"5\" fill=\"#c2eddf\"/></g><g stroke=\"#805027\"><path d=\"M181 109l39 35\" stroke-width=\"14\"/>\n <circle cx=\"155\" cy=\"83\" r=\"38\" fill=\"#ffdc74\" fill-opacity=\".54\" stroke-width=\"6\"/>\n <path d=\"M134 76q3-12 17-15\" stroke=\"white\" stroke-width=\"6\"/></g></svg><strong>我想解决的问题 X</strong>“用户以为图已经更新了”</div>\n     </div>\n     <div class=\"wf-banner\" data-reveal=\"2\">输入错了，图还在。<b>怎么让用户知道这是上次的结果？</b></div>\n     <div class=\"wf-note\" data-reveal=\"3\">只问 Y，没说 X，就是 X-Y problem</div></div>",
      "steps": [
        "字号",
        "误认旧图",
        "换个问法",
        "给现象起名"
      ],
      "script": [
        "【操作提示｜指向字号问题】\n\n图留下了，我又问，怎么把提示字调大？",
        "【操作提示｜指向用户的误解】\n\n为什么要调大？因为用户以为这张图是刚算出来的。可要是提示离图太远，光调字号有用吗？",
        "【操作提示｜展开新问法】\n\n换个问法。输入错了，图还在，怎么让用户知道这是上次的结果？这么一问，就能想到别的办法，比如把提示挪到差异数上方。",
        "【操作提示｜指向 X 和 Y】\n\n真正要解决的问题叫 X，自己想到的办法叫 Y。省掉 X，只问 Y 怎么做，就叫 X-Y problem。\n\n所以，问 AI 的时候，先说清楚用户遇到了什么问题，再问你想到的办法能不能解决它。"
      ],
      "refs": [
        {
          "kind": "live",
          "group": "",
          "text": "The XY Problem",
          "url": "https://xyproblem.info/"
        }
      ],
      "teaching": [],
      "source": "index.html#p26",
      "seconds": 120
    },
    {
      "id": "p27",
      "segment": "发现问题怎么办",
      "label": "发现结果不对，先做什么",
      "title": "发现结果不对，先做什么？",
      "lead": "用同样的输入再试一次，找出从哪一步开始不对，再对照原需求",
      "html": "<div class=\"wf62 review63 ch6-keep-lit\"><strong data-reveal=\"0\">假设：只修好一边，旧图提示就消失了</strong><div class=\"r-route\"><div data-reveal=\"0\"><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"13\" y=\"17\" width=\"214\" height=\"126\" rx=\"9\" fill=\"white\"/>\n <path d=\"M14 43h212M29 30h1m12 0h1m12 0h1\" stroke-width=\"5\"/><g transform=\"translate(67 56)\" stroke=\"#bd4833\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-6 -6l12 12m0 -12l-12 12\"/></g><g transform=\"translate(173 56)\" stroke=\"#bd4833\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-6 -6l12 12m0 -12l-12 12\"/></g><g transform=\"translate(0 12)\"><path d=\"M84 96h32v-13h26m-26 13v15h26\"/>\n <rect x=\"51\" y=\"84\" width=\"33\" height=\"24\" rx=\"5\" fill=\"#dfebff\"/>\n <rect x=\"142\" y=\"72\" width=\"43\" height=\"21\" rx=\"5\" fill=\"#ffddbd\"/>\n <rect x=\"142\" y=\"101\" width=\"43\" height=\"21\" rx=\"5\" fill=\"#c2eddf\"/></g><path d=\"M68 73h104\" stroke=\"#edab31\" stroke-width=\"8\"/></svg><strong><i>01</i>再试一次</strong>先比较成功，再把两边都改错</div><div data-reveal=\"1\"><svg class=\"r-arrow\" viewBox=\"0 0 100 40\" fill=\"none\" stroke=\"#90521d\"\n stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n <path d=\"M5 30Q44 -5 94 23M76 6L94 23 68 28\"/></svg><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"13\" y=\"17\" width=\"214\" height=\"126\" rx=\"9\" fill=\"white\"/>\n <path d=\"M14 43h212M29 30h1m12 0h1m12 0h1\" stroke-width=\"5\"/><g transform=\"translate(67 56)\" stroke=\"#bd4833\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-6 -6l12 12m0 -12l-12 12\"/></g><g transform=\"translate(173 56)\" stroke=\"#14836c\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-8 0l6 5 11-12\"/></g><g transform=\"translate(0 12)\"><path d=\"M84 96h32v-13h26m-26 13v15h26\"/>\n <rect x=\"51\" y=\"84\" width=\"33\" height=\"24\" rx=\"5\" fill=\"#dfebff\"/>\n <rect x=\"142\" y=\"72\" width=\"43\" height=\"21\" rx=\"5\" fill=\"#ffddbd\"/>\n <rect x=\"142\" y=\"101\" width=\"43\" height=\"21\" rx=\"5\" fill=\"#c2eddf\"/></g></svg><strong><i>02</i>找到出错那一步</strong>只修好 After，提示消失</div><div data-reveal=\"2\"><svg class=\"r-arrow\" viewBox=\"0 0 100 40\" fill=\"none\" stroke=\"#90521d\"\n stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n <path d=\"M5 30Q44 -5 94 23M76 6L94 23 68 28\"/></svg><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\">\n<g transform=\"rotate(-7 116 80)\" stroke=\"#5081bf\">\n <rect x=\"53\" y=\"19\" width=\"104\" height=\"130\" rx=\"7\" fill=\"#d5e8ff\" transform=\"rotate(-8 105 84)\"/>\n <rect x=\"68\" y=\"10\" width=\"108\" height=\"131\" rx=\"6\" fill=\"white\"/>\n <path d=\"M84 31h40\" stroke-width=\"8\"/>\n <path d=\"M84 52h76M84 66h58M84 80h68M84 94h73M84 108h42M84 122h59\" stroke=\"#abc9ec\" stroke-width=\"5\"/>\n</g><g stroke=\"#805027\"><path d=\"M181 109l39 35\" stroke-width=\"14\"/>\n <circle cx=\"155\" cy=\"83\" r=\"38\" fill=\"#ffdc74\" fill-opacity=\".54\" stroke-width=\"6\"/>\n <path d=\"M134 76q3-12 17-15\" stroke=\"white\" stroke-width=\"6\"/></g></svg><strong><i>03</i>对照原需求</strong>Before 还错着，提示应该保留</div><div data-reveal=\"3\"><svg class=\"r-arrow\" viewBox=\"0 0 100 40\" fill=\"none\" stroke=\"#90521d\"\n stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n <path d=\"M5 30Q44 -5 94 23M76 6L94 23 68 28\"/></svg><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><g transform=\"rotate(7 120 80)\" stroke=\"#16816f\">\n <rect x=\"68\" y=\"15\" width=\"108\" height=\"135\" rx=\"8\" fill=\"#e4faf1\"/>\n <rect x=\"100\" y=\"8\" width=\"44\" height=\"16\" rx=\"4\" fill=\"#238976\"/>\n <path d=\"M82 50l8 7 13-17 M82 82l8 7 13-17 M82 114l8 7 13-17\" stroke-width=\"5\"/>\n <path d=\"M115 50h44M115 82h39M115 114h42\" stroke=\"#86bdad\" stroke-width=\"6\"/>\n</g><circle cx=\"170\" cy=\"116\" r=\"35\" fill=\"#fff0d0\" stroke=\"#ae5221\"/>\n <path d=\"M158 107c0-22 34-16 24 0-4 6-12 5-12 15m0 11v1\" stroke=\"#ae5221\" stroke-width=\"6\"/></svg><strong><i>04</i>查计划</strong>有没有安排这一步检查？</div></div></div>",
      "steps": [
        "重现问题",
        "只修好 After",
        "对照规则",
        "找任务"
      ],
      "script": [
        "【操作提示｜指向假设和第一步】\n\n要是用户只说“还没改好，提示就没了”，从哪儿查？先问清他输的是什么，先改哪边。咱们照着试，先比成功，再把两边都改错。",
        "【操作提示｜指向第二步】\n\n两边都错的时候，提示还在。只修好右边，提示就没了。现在知道该盯着哪一步了。",
        "【操作提示｜指向第三步】\n\n翻回第二条验收。左边还没修好，图还是旧的，提示应该留着。",
        "【操作提示｜指向第四步】\n\n回头看计划，哪项任务负责查这一步？\n\n所以，遇到问题，先用同样的输入，照着用户的操作顺序再试一遍，找出从哪一步开始不对。"
      ],
      "teaching": [],
      "source": "index.html#p27",
      "seconds": 120
    },
    {
      "id": "p28",
      "segment": "发现问题怎么办",
      "label": "该补计划、改测试，还是查代码",
      "title": "该补计划、改测试，还是查代码？",
      "lead": "计划漏了就补，测试做错了就改。两项都对，提示却消失了，再查代码",
      "html": "<div class=\"wf62 review63 ch6-keep-lit\">\n     <strong data-reveal=\"0\">两边都错，只修好右边，旧图提示应该还在</strong>\n     <div class=\"r-diagnose\">\n       <div data-reveal=\"1\">① 计划只写了“两边都修好”\n         <svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><g transform=\"rotate(7 120 80)\" stroke=\"#16816f\">\n <rect x=\"68\" y=\"15\" width=\"108\" height=\"135\" rx=\"8\" fill=\"#e4faf1\"/>\n <rect x=\"100\" y=\"8\" width=\"44\" height=\"16\" rx=\"4\" fill=\"#238976\"/>\n <path d=\"M82 50l8 7 13-17 M82 82l8 7 13-17 M82 114l8 7 13-17\" stroke-width=\"5\"/>\n <path d=\"M115 50h44M115 82h39M115 114h42\" stroke=\"#86bdad\" stroke-width=\"6\"/>\n</g><circle cx=\"170\" cy=\"116\" r=\"35\" fill=\"#fff0d0\" stroke=\"#ae5221\"/>\n <path d=\"M158 107c0-22 34-16 24 0-4 6-12 5-12 15m0 11v1\" stroke=\"#ae5221\" stroke-width=\"6\"/></svg><strong>补计划</strong>加上“只修好右边”这一项</div>\n       <div data-reveal=\"2\">② 计划写了，测试却修了两边\n         <svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"13\" y=\"17\" width=\"214\" height=\"126\" rx=\"9\" fill=\"white\"/>\n <path d=\"M14 43h212M29 30h1m12 0h1m12 0h1\" stroke-width=\"5\"/><g transform=\"translate(67 56)\" stroke=\"#14836c\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-8 0l6 5 11-12\"/></g><g transform=\"translate(173 56)\" stroke=\"#14836c\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-8 0l6 5 11-12\"/></g><path d=\"M85 48C56 34 31 53 49 68S107 61 82 46\"\n stroke=\"#bb422c\" stroke-width=\"3.5\"/></svg>\n         <strong>改测试</strong>保留左边的错误，再检查提示</div>\n       <div data-reveal=\"3\">③ 测试只修了右边，提示却没了\n         <svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"13\" y=\"17\" width=\"214\" height=\"126\" rx=\"9\" fill=\"white\"/>\n <path d=\"M14 43h212M29 30h1m12 0h1m12 0h1\" stroke-width=\"5\"/><g transform=\"translate(67 56)\" stroke=\"#bd4833\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-6 -6l12 12m0 -12l-12 12\"/></g><g transform=\"translate(173 56)\" stroke=\"#14836c\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-8 0l6 5 11-12\"/></g><g transform=\"translate(0 12)\"><path d=\"M84 96h32v-13h26m-26 13v15h26\"/>\n <rect x=\"51\" y=\"84\" width=\"33\" height=\"24\" rx=\"5\" fill=\"#dfebff\"/>\n <rect x=\"142\" y=\"72\" width=\"43\" height=\"21\" rx=\"5\" fill=\"#ffddbd\"/>\n <rect x=\"142\" y=\"101\" width=\"43\" height=\"21\" rx=\"5\" fill=\"#c2eddf\"/></g><path d=\"M65 73Q120 71 175 73\" stroke=\"#bf4129\"\n stroke-width=\"6\" stroke-dasharray=\"7 7\"/>\n <path d=\"M185 68l10 10m0-10-10 10\" stroke=\"#bf4129\"/></svg>\n         <strong>查代码</strong>看程序怎么判断，页面怎么显示</div>\n     </div></div>",
      "steps": [
        "对照原需求",
        "漏了这一步",
        "测试多修了一边",
        "提示提前消失"
      ],
      "script": [
        "【操作提示｜指向“只修好右边”，接上页用户遇到的问题】\n\n刚才咱们照着用户的操作试了一遍。只修好右边，左边还错着，旧图提示却没了。那咱们之前做测试的时候，怎么没发现这个问题呢？",
        "【操作提示｜指向左边的检查单，对照“两边都修好”和“只修好右边”】\n\n先翻开计划。假如计划里写的是“两边都修好以后，再检查提示有没有消失”，那就看晚了。得补一步，右边一改对，先别动左边，看看提示还在不在。",
        "【操作提示｜指向中间窗口，先看右边的勾，再指圈出来的左边那个勾】\n\n要是计划里已经写了这一步呢？那就看测试是怎么做的。说好只修右边，左边怎么也打了勾？原来测试把两边都改对了。把测试改一下，等右边一修好就检查提示，查完再修左边。",
        "【操作提示｜指向右侧窗口的左叉、右勾和虚线，再从左到右回顾三处】\n\n这回左边还错着，右边改对了，跟用户的操作一样。可页面上的提示还是没了。那就得查代码了。是程序误以为两边都改对了，还是程序判断该显示提示，页面却没显示出来？\n\n所以，遇到这种问题，先查计划有没有漏掉这一步，再看测试有没有照着做，最后查代码。"
      ],
      "teaching": [],
      "source": "index.html#p28",
      "seconds": 120
    },
    {
      "id": "p30",
      "segment": "发现问题怎么办",
      "label": "为什么要先写测试，再改代码",
      "title": "为什么要先写测试，再改代码？",
      "lead": "测试里写的预期结果，得从验收案例里找",
      "html": "<div class=\"wf62 review63 ch6-keep-lit\">\n     <div class=\"r-expect\">\n       <div class=\"r-bug\" data-reveal=\"0\">\n         <strong>假设只修好了右边</strong>\n         <svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"13\" y=\"17\" width=\"214\" height=\"126\" rx=\"9\" fill=\"white\"/>\n <path d=\"M14 43h212M29 30h1m12 0h1m12 0h1\" stroke-width=\"5\"/><g transform=\"translate(67 56)\" stroke=\"#bd4833\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-6 -6l12 12m0 -12l-12 12\"/></g><g transform=\"translate(173 56)\" stroke=\"#14836c\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-8 0l6 5 11-12\"/></g><g transform=\"translate(0 12)\"><path d=\"M84 96h32v-13h26m-26 13v15h26\"/>\n <rect x=\"51\" y=\"84\" width=\"33\" height=\"24\" rx=\"5\" fill=\"#dfebff\"/>\n <rect x=\"142\" y=\"72\" width=\"43\" height=\"21\" rx=\"5\" fill=\"#ffddbd\"/>\n <rect x=\"142\" y=\"101\" width=\"43\" height=\"21\" rx=\"5\" fill=\"#c2eddf\"/></g><path d=\"M65 73Q120 71 175 73\" stroke=\"#bf4129\"\n stroke-width=\"6\" stroke-dasharray=\"7 7\"/>\n <path d=\"M185 68l10 10m0-10-10 10\" stroke=\"#bf4129\"/></svg>\n         程序却判断<b class=\"wf-error\">“不用提示”</b>\n       </div>\n       <div class=\"r-trial\" data-reveal=\"1\">\n         <svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"13\" y=\"17\" width=\"214\" height=\"126\" rx=\"9\" fill=\"white\"/>\n <path d=\"M14 43h212M29 30h1m12 0h1m12 0h1\" stroke-width=\"5\"/><path d=\"M35 64h42m12 0h49M51 84h12m15 0h79M51 104h63M35 124h26\"\n stroke=\"#5385c0\" stroke-width=\"7\"/><path d=\"M87 64h51M78 84h79\" stroke=\"#22957e\" stroke-width=\"7\"/></svg>\n         <div><strong>先改代码，照着结果补测试</strong>测试里也写<b class=\"wf-error\">“不用提示”</b></div>\n         <svg class=\"r-arrow\" viewBox=\"0 0 100 40\" fill=\"none\" stroke=\"#90521d\"\n stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n <path d=\"M5 30Q44 -5 94 23M76 6L94 23 68 28\"/></svg>\n         <div><strong class=\"r-pass\">✓ 测试通过</strong>错误没被发现</div>\n       </div>\n       <div class=\"r-trial\" data-reveal=\"2\">\n         <svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\">\n<g transform=\"rotate(-7 116 80)\" stroke=\"#5081bf\">\n <rect x=\"53\" y=\"19\" width=\"104\" height=\"130\" rx=\"7\" fill=\"#d5e8ff\" transform=\"rotate(-8 105 84)\"/>\n <rect x=\"68\" y=\"10\" width=\"108\" height=\"131\" rx=\"6\" fill=\"white\"/>\n <path d=\"M84 31h40\" stroke-width=\"8\"/>\n <path d=\"M84 52h76M84 66h58M84 80h68M84 94h73M84 108h42M84 122h59\" stroke=\"#abc9ec\" stroke-width=\"5\"/>\n</g><g stroke=\"#8e511c\" transform=\"rotate(34 167 89)\">\n <path d=\"M156 28h21v100l-11 22-10-22Z\" fill=\"#ffd470\"/>\n <path d=\"M156 128h21l-11 22Z\" fill=\"#ffecd0\"/>\n <path d=\"M156 28h21v15h-21Z\" fill=\"#ff9783\"/><path d=\"M166 53v65\"/>\n</g></svg>\n         <div><strong>先按验收案例写测试</strong>测试里写<b>“保留提示”</b></div>\n         <svg class=\"r-arrow\" viewBox=\"0 0 100 40\" fill=\"none\" stroke=\"#90521d\"\n stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n <path d=\"M5 30Q44 -5 94 23M76 6L94 23 68 28\"/></svg>\n         <div><strong class=\"wf-error\">✗ 测试失败</strong>发现提示撤早了</div>\n       </div>\n     </div>\n     <div class=\"wf-banner\" data-reveal=\"3\">改好代码　→　再跑同一条测试　→　<b>测试通过</b></div></div>",
      "steps": [
        "接着查旧图提示为什么没了",
        "照抄错误结果，测试也能过",
        "按验收案例写，测试能抓住错误",
        "改好代码，用同一条测试复查"
      ],
      "script": [
        "【操作提示｜接 p28 最后一个问题，指向左边的叉、右边的勾和缺少提示的地方】\n\n接着刚才的例子。假设咱们查到原因了。只修好右边，左边还错着，程序却判断“不用提示”。这段代码明明写错了，测试有没有可能照样通过？",
        "【操作提示｜展开上面一行，对照两处“不用提示”，再指向绿勾】\n\n有可能。比如我让 AI 先改代码，再照着运行结果补测试。程序说“不用提示”，AI 也把“不用提示”当成了正确答案。结果对上了，测试就过了，可错还在。",
        "【操作提示｜展开下面一行，指向“保留提示”，再和左边的程序判断对照】\n\n换个顺序。动代码之前，先看第二条验收。只修好右边，旧图提示得留着。咱们把“保留提示”写进测试，再跑刚才那段代码。程序却说“不用提示”。这回测试就能把这个错找出来了。",
        "【操作提示｜沿底部箭头，指向同一条测试的复查结果】\n\n然后再修改代码，测试原样再跑一遍。程序判断该保留提示，这回就能通过了。\n\n所以，让 AI 先按验收案例写测试。确认这条测试能把错找出来，再让它改代码。这某种程度上也可以称为 TDD，测试驱动开发"
      ],
      "teaching": [],
      "source": "index.html#p30",
      "seconds": 120
    },
    {
      "id": "p31",
      "segment": "本节小结",
      "label": "怎么判断一份计划能不能用",
      "title": "怎么判断一份计划能不能用？",
      "lead": "拿验收案例逐条对，看看会漏掉什么、哪些地方得人来判断",
      "html": "<div class=\"wf62 review63 ch6-keep-lit\"><div class=\"w-recap\"><div><h3>这节课，咱们做了哪几件事？</h3><div class=\"r-route\"><div data-reveal=\"0\"><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\">\n<g transform=\"rotate(-7 116 80)\" stroke=\"#5081bf\">\n <rect x=\"53\" y=\"19\" width=\"104\" height=\"130\" rx=\"7\" fill=\"#d5e8ff\" transform=\"rotate(-8 105 84)\"/>\n <rect x=\"68\" y=\"10\" width=\"108\" height=\"131\" rx=\"6\" fill=\"white\"/>\n <path d=\"M84 31h40\" stroke-width=\"8\"/>\n <path d=\"M84 52h76M84 66h58M84 80h68M84 94h73M84 108h42M84 122h59\" stroke=\"#abc9ec\" stroke-width=\"5\"/>\n</g></svg><strong><i>1</i>让 GSD 排任务</strong>先补测试，再改功能</div><div data-reveal=\"0\"><svg class=\"r-arrow\" viewBox=\"0 0 100 40\" fill=\"none\" stroke=\"#90521d\"\n stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n <path d=\"M5 30Q44 -5 94 23M76 6L94 23 68 28\"/></svg><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><g transform=\"rotate(7 120 80)\" stroke=\"#16816f\">\n <rect x=\"68\" y=\"15\" width=\"108\" height=\"135\" rx=\"8\" fill=\"#e4faf1\"/>\n <rect x=\"100\" y=\"8\" width=\"44\" height=\"16\" rx=\"4\" fill=\"#238976\"/>\n <path d=\"M82 50l8 7 13-17 M82 82l8 7 13-17 M82 114l8 7 13-17\" stroke-width=\"5\"/>\n <path d=\"M115 50h44M115 82h39M115 114h42\" stroke=\"#86bdad\" stroke-width=\"6\"/>\n</g><g stroke=\"#805027\"><path d=\"M181 109l39 35\" stroke-width=\"14\"/>\n <circle cx=\"155\" cy=\"83\" r=\"38\" fill=\"#ffdc74\" fill-opacity=\".54\" stroke-width=\"6\"/>\n <path d=\"M134 76q3-12 17-15\" stroke=\"white\" stroke-width=\"6\"/></g></svg><strong><i>2</i>拿验收案例查计划</strong>每条要求由哪项任务来测？</div><div data-reveal=\"0\"><svg class=\"r-arrow\" viewBox=\"0 0 100 40\" fill=\"none\" stroke=\"#90521d\"\n stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n <path d=\"M5 30Q44 -5 94 23M76 6L94 23 68 28\"/></svg><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><g transform=\"rotate(7 120 80)\" stroke=\"#16816f\">\n <rect x=\"68\" y=\"15\" width=\"108\" height=\"135\" rx=\"8\" fill=\"#e4faf1\"/>\n <rect x=\"100\" y=\"8\" width=\"44\" height=\"16\" rx=\"4\" fill=\"#238976\"/>\n <path d=\"M82 50l8 7 13-17 M82 82l8 7 13-17 M82 114l8 7 13-17\" stroke-width=\"5\"/>\n <path d=\"M115 50h44M115 82h39M115 114h42\" stroke=\"#86bdad\" stroke-width=\"6\"/>\n</g><g stroke=\"#8e511c\" transform=\"rotate(34 167 89)\">\n <path d=\"M156 28h21v100l-11 22-10-22Z\" fill=\"#ffd470\"/>\n <path d=\"M156 128h21l-11 22Z\" fill=\"#ffecd0\"/>\n <path d=\"M156 28h21v15h-21Z\" fill=\"#ff9783\"/><path d=\"M166 53v65\"/>\n</g></svg><strong><i>3</i>把判断写进质量报告</strong>能开工吗？还缺什么？</div></div></div><div data-reveal=\"1\"><h3>下次可以用这三招</h3><div class=\"r-route\"><div><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"13\" y=\"17\" width=\"214\" height=\"126\" rx=\"9\" fill=\"white\"/>\n <path d=\"M14 43h212M29 30h1m12 0h1m12 0h1\" stroke-width=\"5\"/><text x=\"120\" y=\"91\" text-anchor=\"middle\" stroke=\"none\"\n        fill=\"#ad4230\" font-size=\"31\">结果已清空</text>\n        <path d=\"M186 125Q175 100 73 115M87 102L71 115 91 124\" stroke=\"#90521d\" stroke-width=\"4\"/></svg><strong>AI 做偏了，先对照原需求</strong>说好保留旧图，怎么清空了？</div><div><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\">\n<g transform=\"rotate(-7 116 80)\" stroke=\"#5081bf\">\n <rect x=\"53\" y=\"19\" width=\"104\" height=\"130\" rx=\"7\" fill=\"#d5e8ff\" transform=\"rotate(-8 105 84)\"/>\n <rect x=\"68\" y=\"10\" width=\"108\" height=\"131\" rx=\"6\" fill=\"white\"/>\n <path d=\"M84 31h40\" stroke-width=\"8\"/>\n <path d=\"M84 52h76M84 66h58M84 80h68M84 94h73M84 108h42M84 122h59\" stroke=\"#abc9ec\" stroke-width=\"5\"/>\n</g><g stroke=\"#805027\"><path d=\"M181 109l39 35\" stroke-width=\"14\"/>\n <circle cx=\"155\" cy=\"83\" r=\"38\" fill=\"#ffdc74\" fill-opacity=\".54\" stroke-width=\"6\"/>\n <path d=\"M134 76q3-12 17-15\" stroke=\"white\" stroke-width=\"6\"/></g></svg><strong>先说遇到了什么麻烦</strong>用户把旧图当成了新图</div><div><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><g transform=\"rotate(7 120 80)\" stroke=\"#16816f\">\n <rect x=\"68\" y=\"15\" width=\"108\" height=\"135\" rx=\"8\" fill=\"#e4faf1\"/>\n <rect x=\"100\" y=\"8\" width=\"44\" height=\"16\" rx=\"4\" fill=\"#238976\"/>\n <path d=\"M82 50l8 7 13-17 M82 82l8 7 13-17 M82 114l8 7 13-17\" stroke-width=\"5\"/>\n <path d=\"M115 50h44M115 82h39M115 114h42\" stroke=\"#86bdad\" stroke-width=\"6\"/>\n</g><circle cx=\"170\" cy=\"116\" r=\"35\" fill=\"#fff0d0\" stroke=\"#ae5221\"/>\n <path d=\"M158 107c0-22 34-16 24 0-4 6-12 5-12 15m0 11v1\" stroke=\"#ae5221\" stroke-width=\"6\"/></svg><strong>出错就照原样再试一次</strong>查计划、查测试，再查代码</div></div></div><div data-reveal=\"2\"><h3>两边都只输入了一个左花括号</h3><div class=\"r-last\"><div><a href=\"../02-build-workflow/external/json-diff/03-both-invalid-detail.png\"><img src=\"../02-build-workflow/external/json-diff/03-both-invalid-detail.png\" alt=\"两边都只输入了一个左花括号，只有 Before 报错\"></a><strong>上节实测，只有左边报错</strong></div><div><svg class=\"r-arrow\" viewBox=\"0 0 100 40\" fill=\"none\" stroke=\"#90521d\"\n stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n <path d=\"M5 30Q44 -5 94 23M76 6L94 23 68 28\"/></svg></div><div><svg class=\"r-art\" viewBox=\"0 0 240 160\" fill=\"none\" stroke=\"#344a65\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><rect x=\"13\" y=\"17\" width=\"214\" height=\"126\" rx=\"9\" fill=\"white\"/>\n <path d=\"M14 43h212M29 30h1m12 0h1m12 0h1\" stroke-width=\"5\"/><g transform=\"translate(67 56)\" stroke=\"#bd4833\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-6 -6l12 12m0 -12l-12 12\"/></g><g transform=\"translate(173 56)\" stroke=\"#bd4833\"><path d=\"M-36 0h18M18 0h18\"/><path d=\"M-6 -6l12 12m0 -12l-12 12\"/></g><g transform=\"translate(0 12)\"><path d=\"M84 96h32v-13h26m-26 13v15h26\"/>\n <rect x=\"51\" y=\"84\" width=\"33\" height=\"24\" rx=\"5\" fill=\"#dfebff\"/>\n <rect x=\"142\" y=\"72\" width=\"43\" height=\"21\" rx=\"5\" fill=\"#ffddbd\"/>\n <rect x=\"142\" y=\"101\" width=\"43\" height=\"21\" rx=\"5\" fill=\"#c2eddf\"/></g><path d=\"M68 73h104\" stroke=\"#edab31\" stroke-width=\"8\"/></svg><strong>按要求，两边都该报错</strong></div></div><div class=\"wf-banner\">6.4　先写个测试，能发现右边没报错吗？</div></div></div></div>",
      "steps": [
        "回顾排任务和审计划",
        "下次能用的三招",
        "从两边输错引出 6.4"
      ],
      "script": [
        "【操作提示｜沿箭头回顾排任务、核对验收、写报告】\n\n这节课，咱们让 GSD 排了任务，又拿一条新要求和一条老要求为例子，查了计划里准备怎么测。哪项任务负责、怎么测、能不能开工，都记在质量报告里。",
        "【操作提示｜切到三招，依次指向“结果已清空”、放大镜和检查单】\n\n有三招，下次你也能用。AI 做偏了，先别急着加要求，回头看看原需求。说好要保留旧图，怎么改着改着，图都没了？\n\n问 AI，先说用户碰到了什么麻烦。出了错，照原样再试一遍，再查计划、测试和代码。",
        "【操作提示｜切到 6.2 的原截图，先指两个左花括号，再对照右图的两个叉。问完停一拍】\n\n还记得这张图吗？两边都输错了，页面却只报左边的错。动手改之前，先写个测试，能查出右边没报错吗？\n\n下一节，咱们就用现在这份代码试一遍。"
      ],
      "teaching": [],
      "source": "index.html#p31",
      "seconds": 90
    }
  ],
  "segments": [
    {
      "label": "为什么要检查",
      "seconds": 210
    },
    {
      "label": "怎么检查",
      "seconds": 360
    },
    {
      "label": "实操审计划",
      "seconds": 180
    },
    {
      "label": "发现问题怎么办",
      "seconds": 600
    },
    {
      "label": "本节小结",
      "seconds": 90
    }
  ]
};
