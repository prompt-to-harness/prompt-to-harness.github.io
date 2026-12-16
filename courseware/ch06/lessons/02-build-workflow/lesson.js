window.lesson = {
  "title": "怎样在当前仓库把 GSD 工作流建起来",
  "chapter": "第 6 章 · 社区 SDD",
  "section": "06.02",
  "summary": "输入错了，旧图还在。用四个例子说清页面该怎么变，再把规范交给 GSD，商量怎么做、怎么测。",
  "prep": [
    "6.2 共 18 页。开头到 p16 沿用已有录屏，p17 至 p19 的实操配图可直接配原声。操作提示中的时间是 2026-12-13 录屏文件名的时分秒，起止两个文件都算。正文是精简讲稿，无需按稿重录实操。",
    "开场 15-28-48 提到今天排好任务，建议从 15-28-37 直接接 15-29-00。p12 至 p15b 用 /diff 的原截图。前五张是连续操作，第六张另开页面。p14 的 15-47-00 后半句转写为 21 和 22，建议保留到 changed，再接 15-47-25。年龄以 AC-03 的 20 和 21 为准。p18 的最后一步是预告，排任务放在 6.3。",
    "p16 用核对过的第二次请求。p17 至 p17c 看接入、两次导入与规划文件。p17d 至 p19 看三组讨论、01-CONTEXT.md 和收尾请求。保留 Codex 和 VS Code 原画面，图解可替换相应片段的画面，弹窗供查阅。",
    "本次使用 GSD Core v1.24.0。录屏止于请 Agent 提交，导出对话确认已提交，状态为 Ready for planning。收尾后切到 p20，不等计划输出。下一节沿用同一个 JSON Crack 项目。"
  ],
  "scenes": [
    {
      "id": "p11",
      "segment": "说清需求",
      "title": "怎样在当前仓库把 GSD 工作流建起来？",
      "label": "怎样在当前仓库把 GSD 工作流建起来",
      "lead": "从用户看到的旧图说起，定好验收条件，再和 GSD 商量怎么做",
      "html": "<div class=\"wf62 ink62\"><div class=\"w-path \" style=\"--count:3\"><div data-reveal=\"0\">\n            <svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#fffefa\" d=\"M18 20Q115 16 208 21l-1 117-188 1Z\"/>\n<path fill=\"#d5e8ff\" d=\"M18 20Q115 16 208 21v26L18 46Z\"/>\n<path stroke-width=\"7\" d=\"M33 33h1m13 0h1m13 0h1\"/>\n<path stroke=\"#537fb9\" stroke-width=\"7\" d=\"M41 67h44m-22 20h78m-78 19h36m-58 16h21\"/>\n<path stroke=\"#25997a\" stroke-width=\"7\" d=\"M102 67h44\"/>\n\n<path stroke-width=\"16\" d=\"M183 119l34 34\"/>\n<circle cx=\"156\" cy=\"92\" r=\"41\" fill=\"#ffda77\" fill-opacity=\".66\" stroke-width=\"6\"/>\n<path stroke=\"white\" stroke-width=\"6\" d=\"M133 85q6-15 20-17\"/></svg>\n            <strong><i>1</i>找问题</strong><div>用户看得出这是旧图吗？</div></div><div data-reveal=\"1\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<g transform=\"rotate(5 120 87)\">\n <path fill=\"#dcf4e9\" d=\"M58 24Q116 20 182 24l-2 133-123-2Z\"/>\n <path fill=\"#74c8aa\" d=\"M92 33V16h17q11-19 23 0h16v17Z\"/>\n <path stroke=\"#16815f\" stroke-width=\"6\" d=\"M74 62l7 7 15-19m-22 46 7 7 15-19m-22 46 7 7 15-19\"/>\n <path stroke=\"#68ab99\" stroke-width=\"6\" d=\"M110 62l54-2m-54 36h45m-45 33h49\"/>\n</g></svg>\n            <strong><i>2</i>定验收条件</strong><div>提示什么时候该消失？</div></div><div data-reveal=\"2\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#d6e8fc\" d=\"M24 24q65-16 133-4l-2 70-67 4-35 25 6-26-38-4Z\"/>\n<path stroke-width=\"6\" d=\"M44 46h72m-72 21 45-2\"/>\n<path fill=\"#ffdf87\" d=\"M101 72q59-6 122-1l-3 62-23 1 5 22-32-22-72-2Z\"/>\n<path stroke=\"#176543\" stroke-width=\"7\" d=\"M142 102l13 13 25-29\"/></svg>\n            <strong><i>3</i>和 GSD 商量</strong><div>先测什么，再改什么？</div></div></div><div class=\"w-tip\" data-reveal=\"2\">这节课先定要求和做法，下一节再排任务</div></div>",
      "steps": [
        "接着上节的调查",
        "定验收条件",
        "商量怎么做"
      ],
      "script": [
        "【操作提示｜指向放大镜，接上节的代码调查】\n\n上节课，咱们运行 onboard，GSD 让我们先做 mapping 调查代码。现在四个 mapper 写的七份调查文档都齐了，怎么接着往下做？",
        "【操作提示｜展开验收清单】\n\n还记得那张旧图吗？咱们想给它加句提示。提示什么时候出现，什么时候消失，得先想清楚。",
        "【操作提示｜展开对话气泡，接 p12 的两张截图】\n\n今天先把要求写清楚，跟 GSD 商量怎么做。代码先不动，咱们把之前的思路先捋一捋。"
      ],
      "layout": "lesson-cover",
      "teaching": [],
      "source": "index.html#p11",
      "seconds": 90
    },
    {
      "id": "p12",
      "segment": "说清需求",
      "title": "右边报错了，下面这张图是哪次的？",
      "label": "右边报错了，下面这张图是哪次的",
      "lead": "这次没法比较，页面留着上次的图。CR-01 要在图旁边告诉用户这件事",
      "html": "<div class=\"wf62 ink62\"><div class=\"w-compare\"><div data-reveal=\"0\"><a class=\"w-capture\" href=\"external/json-diff/01-success.png\" title=\"查看完整截图\"><span>第一次比较，n 从 1 变成 2</span><img src=\"external/json-diff/01-success-detail.png\" alt=\"n 从 1 变为 2，比较结果为 1 处差异\" width=\"670\" height=\"248\"></a></div><div data-reveal=\"1\"><a class=\"w-capture\" href=\"external/json-diff/02-after-invalid.png\" title=\"查看完整截图\"><span>After 输错了，仍显示 1 处变化</span><img src=\"external/json-diff/02-after-invalid-detail.png\" alt=\"After 只剩左花括号，页面报错，仍显示 1 处差异\" width=\"670\" height=\"248\"></a></div></div><div class=\"w-caption\" data-reveal=\"2\">这次没法比，显示的还是<b>上次的结果</b></div><div class=\"w-tip\" data-reveal=\"3\">CR-01 准备加的提示　<b>上次有效结果（当前输入无效）</b></div></div>",
      "steps": [
        "成功比较一次",
        "把 After 改错",
        "认出上次的结果",
        "提出 CR-01"
      ],
      "script": [
        "【操作提示｜看第一张截图里的两个输入和差异数】\n\n左边的 n 是 1，右边是 2。比完了，有一处变化。",
        "【操作提示｜看第二张截图，指向 After 的报错和下面的差异数】\n\n我把右边删到只剩一个左花括号。右边报错了，下面怎么还写着一处变化？",
        "【操作提示｜对照两张截图里的 1 difference，再点出“上一次”】\n\n右边的 JSON 没写完，程序没法比，页面上留的还是上一次的图。第一次用这个功能的人，能看出来吗？",
        "【操作提示｜展开准备加的提示，指向 CR-01】\n\n我想在图旁边加一句“上次有效结果，当前输入无效”。咱们给这次改动编个号，叫 CR-01。"
      ],
      "teaching": [],
      "source": "index.html#p12",
      "seconds": 120
    },
    {
      "id": "p13",
      "segment": "说清需求",
      "title": "只修好右边，提示就能撤了吗？",
      "label": "只修好右边，提示就能撤了吗",
      "lead": "我们希望两边都改对、重新比完，才撤掉旧图提示。第一次就输错时，根本没有旧图",
      "html": "<div class=\"wf62 ink62\"><div class=\"w-recovery\"><div data-reveal=\"0\"><a class=\"w-capture\" href=\"external/json-diff/02-after-invalid.png\" title=\"查看完整截图\"><span>当前页面 · 右边输错</span><img src=\"external/json-diff/02-after-invalid-detail.png\" alt=\"After 只剩左花括号，页面报错，仍显示 1 处差异\" width=\"670\" height=\"248\"></a><div class=\"w-target\"><b>改后验收 1</b>　右边输错<div>保留旧图和摘要，显示旧结果提示</div></div></div><div data-reveal=\"1\"><a class=\"w-capture\" href=\"external/json-diff/03-both-invalid.png\" title=\"查看完整截图\"><span>当前页面 · 左边也输错</span><img src=\"external/json-diff/03-both-invalid-detail.png\" alt=\"两边都只剩左花括号，只有 Before 报错，旧图保留\" width=\"670\" height=\"248\"></a><div class=\"w-target\"><b>改后验收 2 · 第一步</b>　左边也输错<div>两边分别报错，提示还在</div></div></div><div data-reveal=\"2\"><a class=\"w-capture\" href=\"external/json-diff/04-after-fixed.png\" title=\"查看完整截图\"><span>当前页面 · 只修好右边</span><img src=\"external/json-diff/04-after-fixed-detail.png\" alt=\"修好 After 后，Before 仍报错，旧图仍显示 n 为 2\" width=\"670\" height=\"248\"></a><div class=\"w-target\"><b>改后验收 2 · 第二步</b>　只修好右边<div>左边还错着，提示得留着</div></div></div><div data-reveal=\"3\"><a class=\"w-capture\" href=\"external/json-diff/05-both-fixed.png\" title=\"查看完整截图\"><span>当前页面 · 左边也改成 2</span><img src=\"external/json-diff/05-both-fixed-detail.png\" alt=\"两边的 n 都是 2，报错消失，差异数归零\" width=\"670\" height=\"248\"></a><div class=\"w-target\"><b>改后验收 3</b>　左边也改成 2<div>重新比完，差异归零，撤掉提示</div></div></div><div data-reveal=\"4\"><a class=\"w-capture\" href=\"external/json-diff/06-first-invalid.png\" title=\"查看完整截图\"><span>当前页面 · 新页面第一次就输错</span><img src=\"external/json-diff/06-first-invalid-detail.png\" alt=\"第一次就输错 After，结果区显示 Nothing to compare yet\" width=\"670\" height=\"248\"></a><div class=\"w-target\"><b>改后验收 4</b>　新页面第一次就输错<div>只报错，没有旧图，也没有旧结果提示</div></div></div></div></div>",
      "steps": [
        "右边出错",
        "两边都出错",
        "只修好右边",
        "两边都修好",
        "第一次就出错"
      ],
      "script": [
        "【操作提示｜左边看当前截图，右边看改完后要验收的行为】\n\n这里是刚才看的前端截图，右边是改完以后要检查的效果。第一条，右边输错了，图和差异数要留着，旁边还得有那句提示。",
        "【操作提示｜切到两边都只剩 { 的截图，指向 Before 的红框和 After 的灰框】\n\n第二条分两步试。先把左边也改错。两边都是一个左花括号，可刚才右边的报错反倒消失了。咱们希望哪边有错，哪边就报错。两边都错，就得两边都报。",
        "【操作提示｜指向已恢复的 After，再看 Before 和 1 difference】\n\n现在只修好右边，把 n 改回 2。提示能撤了吗？左边还错着，没法重新比，所以提示得留着。",
        "【操作提示｜指向两个相同的输入和 0 differences】\n\n第三条，把左边也改成 2。等程序比完，两边一样，差异数变成零，这时才撤掉提示。",
        "【操作提示｜看新页面里的 Nothing to compare yet】\n\n最后，另开一个页面，第一次就输错。一次都没比成功，哪来的旧图？这时只报错就行。那这几种情况里，哪些要补测试，哪些得改功能？"
      ],
      "teaching": [],
      "source": "index.html#p13",
      "seconds": 150
    },
    {
      "id": "p14",
      "segment": "准备计划",
      "title": "对照代码，哪些要补测试，哪些要改功能？",
      "label": "对照代码，哪些要补测试，哪些要改功能",
      "lead": "年龄变化和旧图保留要补测试。页面还得分别报错，告诉用户图是哪次的",
      "html": "<div class=\"wf62 ink62\"><div class=\"w-evidence\"><div class=\"w-notes\"><div data-reveal=\"0\"><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#dceeff\" d=\"M9 52l73-4 4 71-75 1Z\"/>\n<path fill=\"#c4f0d9\" d=\"M155 47l76 5-3 70-74-5Z\"/>\n<path stroke-width=\"5\" d=\"M95 88q21-13 49-4m-13-12 13 12-15 8\"/>\n<g stroke-width=\"6\">\n <path d=\"M24 75q4-15 16-8 12 10-14 32l20-2m16-32c-13 0-13 35 0 35s14-35 0-35Z\"/>\n <path d=\"M167 75q4-14 17-8 12 10-15 31l22-1m8-22 11-9 1 33\"/>\n</g>\n<path stroke=\"#c38728\" stroke-width=\"5\" d=\"M158 134q34-5 68 0\"/>\n</svg><div><strong>年龄从 20 到 21</strong>除了 changed，还要核对前后两个数</div></div><div data-reveal=\"1\"><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#fffefa\" d=\"M18 20Q115 16 208 21l-1 117-188 1Z\"/>\n<path fill=\"#d5e8ff\" d=\"M18 20Q115 16 208 21v26L18 46Z\"/>\n<path stroke-width=\"7\" d=\"M33 33h1m13 0h1m13 0h1\"/>\n<path stroke=\"#537fb9\" stroke-width=\"7\" d=\"M41 67h44m-22 20h78m-78 19h36m-58 16h21\"/>\n<path stroke=\"#25997a\" stroke-width=\"7\" d=\"M102 67h44\"/>\n\n<path stroke-width=\"16\" d=\"M183 119l34 34\"/>\n<circle cx=\"156\" cy=\"92\" r=\"41\" fill=\"#ffda77\" fill-opacity=\".66\" stroke-width=\"6\"/>\n<path stroke=\"white\" stroke-width=\"6\" d=\"M133 85q6-15 20-17\"/></svg><div><strong>输错后保留旧图</strong>补测试，自动检查旧结果是否保留</div></div><div data-reveal=\"2\"><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#fffef9\" d=\"M14 33L224 30L226 129L16 131Z\"/>\n<path fill=\"#dbeaf9\" d=\"M14 33L224 30V56L14 58Z\"/>\n<path d=\"M119 57L121 130M31 45h2m13 0h2m13 0h2\" stroke-width=\"5\"/>\n<path stroke=\"#b73e2d\" stroke-width=\"7\" d=\"M53 77l31 32m-32-1 33-33M153 75l32 33m-32 0 32-33\"/>\n<path stroke=\"#e86a46\" stroke-width=\"4\" d=\"M31 27l-9-14m19 8-1-13m158 14 8-15m3 19 15-9\"/>\n</svg><div><strong>两边都输错</strong>现在只报左边的错，要让两边分别报错</div></div><div data-reveal=\"3\"><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#d6e8fc\" d=\"M24 24q65-16 133-4l-2 70-67 4-35 25 6-26-38-4Z\"/>\n<path stroke-width=\"6\" d=\"M44 46h72m-72 21 45-2\"/>\n<path fill=\"#ffdf87\" d=\"M101 72q59-6 122-1l-3 62-23 1 5 22-32-22-72-2Z\"/>\n<path stroke=\"#176543\" stroke-width=\"7\" d=\"M142 102l13 13 25-29\"/></svg><div><strong>图是哪次的？</strong>加一句提示，重新比完再撤掉</div></div></div><div data-reveal=\"2\"><a class=\"w-capture\" href=\"external/json-diff/03-both-invalid.png\" title=\"查看完整截图\"><span>两边都输错，只有 Before 报错</span><img src=\"external/json-diff/03-both-invalid-detail.png\" alt=\"两边都只剩左花括号，只有 Before 报错，旧图保留\" width=\"670\" height=\"248\"></a></div></div></div>",
      "steps": [
        "核对年龄的前后值",
        "检查旧图有没有保留",
        "找到提前返回的地方",
        "补上旧图提示"
      ],
      "script": [
        "【操作提示｜看第一行的年龄和 changed，数值以 AC-03 的 20 和 21 为准】\n\n还记得上节课那个年龄的例子吗？脚本只看年龄有没有标成 changed。哪怕把 20 和 21 记反了，这一项照样能过。前后两个数也得查。",
        "【操作提示｜看第二行，回想右边输错后留下的图】\n\n输错以后保留旧图，原来就做到了。以前靠人打开页面看，这次补个测试，自动查上次的结果还在不在。",
        "【操作提示｜展开第三行和右侧截图，指出只有左侧报错】\n\n再看两边都输错的情况。程序先检查左边，一出错就返回了。右边呢？还没查。要让两边都报错，这段代码就得改。",
        "【操作提示｜展开最后一行，指向虚线下的两项改动】\n\n加上刚才说的旧图提示，这次有两处要改。咱们把它们记到哪儿？"
      ],
      "teaching": [],
      "source": "index.html#p14",
      "seconds": 120
    },
    {
      "id": "p15",
      "segment": "准备计划",
      "title": "已经有需求文档了，还要重写吗？",
      "label": "已经有需求文档了，还要重写吗",
      "lead": "接着用 docs/specs/ 里的五份文档。保留原来的要求，把 CR-01 补进去",
      "html": "<div class=\"wf62 ink62\"><div class=\"w-path \" style=\"--count:4\"><div data-reveal=\"0\">\n            <svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<g transform=\"rotate(-6 116 86)\">\n <path fill=\"#bddafa\" d=\"M45 21L149 14l10 130-111 5Z\"/>\n <path fill=\"#fffefa\" d=\"M62 12Q112 9 153 13l23 22-2 117-110-2Z\"/>\n <path fill=\"#d1e5fa\" d=\"M153 13l-1 24 24-2\"/>\n <path stroke=\"#5082b8\" stroke-width=\"7\" d=\"M82 44l42-1M82 67h71m-71 19 58-1m-58 21h65m-65 18h36\"/>\n</g></svg>\n            <strong><i>1</i>为什么改</strong><div><code>BRIEF.md</code><br>用户可能把旧图当新图</div></div><div data-reveal=\"1\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<g transform=\"rotate(-6 116 86)\">\n <path fill=\"#bddafa\" d=\"M45 21L149 14l10 130-111 5Z\"/>\n <path fill=\"#fffefa\" d=\"M62 12Q112 9 153 13l23 22-2 117-110-2Z\"/>\n <path fill=\"#d1e5fa\" d=\"M153 13l-1 24 24-2\"/>\n <path stroke=\"#5082b8\" stroke-width=\"7\" d=\"M82 44l42-1M82 67h71m-71 19 58-1m-58 21h65m-65 18h36\"/>\n</g>\n<g transform=\"rotate(32 172 95)\">\n <path fill=\"#ffce68\" d=\"M161 33q10-6 21 0v103l-10 22-11-22Z\"/>\n <path fill=\"#ef9e88\" d=\"M161 50V33q10-6 21 0v17Z\"/>\n <path fill=\"#fff5d6\" d=\"M161 136h21l-10 22Z\"/>\n <path d=\"M172 58v76m-2 18h4\"/>\n</g></svg>\n            <strong><i>2</i>改什么</strong><div><code>SPEC.md</code><br>加旧图提示，分别报错</div></div><div data-reveal=\"2\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<g transform=\"rotate(5 120 87)\">\n <path fill=\"#dcf4e9\" d=\"M58 24Q116 20 182 24l-2 133-123-2Z\"/>\n <path fill=\"#74c8aa\" d=\"M92 33V16h17q11-19 23 0h16v17Z\"/>\n <path stroke=\"#16815f\" stroke-width=\"6\" d=\"M74 62l7 7 15-19m-22 46 7 7 15-19m-22 46 7 7 15-19\"/>\n <path stroke=\"#68ab99\" stroke-width=\"6\" d=\"M110 62l54-2m-54 36h45m-45 33h49\"/>\n</g></svg>\n            <strong><i>3</i>怎么验收</strong><div><code>ACCEPTANCE.md</code><br>AC-CR01-1 到 4</div></div><div data-reveal=\"3\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<g transform=\"rotate(-6 116 86)\">\n <path fill=\"#bddafa\" d=\"M45 21L149 14l10 130-111 5Z\"/>\n <path fill=\"#fffefa\" d=\"M62 12Q112 9 153 13l23 22-2 117-110-2Z\"/>\n <path fill=\"#d1e5fa\" d=\"M153 13l-1 24 24-2\"/>\n <path stroke=\"#5082b8\" stroke-width=\"7\" d=\"M82 44l42-1M82 67h71m-71 19 58-1m-58 21h65m-65 18h36\"/>\n</g>\n<g transform=\"rotate(-38 163 111)\" stroke-width=\"14\">\n <path stroke=\"white\" d=\"M107 111h110\"/>\n <path stroke=\"#3877b4\" d=\"M147 94h-22a17 17 0 0 0 0 34h22m30 0h22a17 17 0 0 0 0-34h-22\"/>\n <path stroke=\"#19775e\" d=\"M141 111h44\"/>\n</g></svg>\n            <strong><i>4</i>怎么安排</strong><div><code>PLAN.md</code> 和 <code>TASKS.md</code><br>把要求和任务对上</div></div></div></div>",
      "steps": [
        "补上原因",
        "写入 REQ-CR01",
        "给四个例子编号",
        "把要求和任务连起来"
      ],
      "script": [
        "【操作提示｜指向 BRIEF.md】\n\n还用第四章那五份文档。先在 Brief 里记下原因，用户可能把旧图当成这次的结果。",
        "【操作提示｜指向 SPEC.md，说明新增的 REQ-CR01】\n\n在 SPEC 里补一条 REQ-CR01，写清楚旧图怎么提示，两边输错了怎么报错。原来保留旧图的要求照旧。",
        "【操作提示｜指向 ACCEPTANCE.md】\n\n刚才那四种情况，分别写进验收文档。比如第二条，就包括两边都输错，再只修好右边。",
        "【操作提示｜指向 PLAN.md 和 TASKS.md】\n\nPLAN 写这次准备怎么做。等 GSD 排好任务，再在 TASKS 里记下每条要求由哪项任务负责。那这些要求怎么测？"
      ],
      "teaching": [],
      "source": "index.html#p15",
      "seconds": 120
    },
    {
      "id": "p15b",
      "segment": "准备计划",
      "title": "哪些能让程序测，哪些得自己看？",
      "label": "哪些能让程序测，哪些得自己看",
      "lead": "程序能核对数值和提示条件。还要打开页面试一遍，看看提示是否清楚、会不会挡住图",
      "html": "<div class=\"wf62 ink62\"><div class=\"w-age-demo\"><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#dceeff\" d=\"M9 52l73-4 4 71-75 1Z\"/>\n<path fill=\"#c4f0d9\" d=\"M155 47l76 5-3 70-74-5Z\"/>\n<path stroke-width=\"5\" d=\"M95 88q21-13 49-4m-13-12 13 12-15 8\"/>\n<g stroke-width=\"6\">\n <path d=\"M24 75q4-15 16-8 12 10-14 32l20-2m16-32c-13 0-13 35 0 35s14-35 0-35Z\"/>\n <path d=\"M167 75q4-14 17-8 12 10-15 31l22-1m8-22 11-9 1 33\"/>\n</g>\n<path stroke=\"#c38728\" stroke-width=\"5\" d=\"M158 134q34-5 68 0\"/>\n</svg></div><div class=\"w-compare\" data-reveal=\"1\"><a class=\"w-capture\" href=\"external/json-diff/02-after-invalid.png\" title=\"查看完整截图\"><span>之前比过一次，旧图还在</span><img src=\"external/json-diff/02-after-invalid-detail.png\" alt=\"After 只剩左花括号，页面报错，仍显示 1 处差异\" width=\"670\" height=\"248\"></a><a class=\"w-capture\" href=\"external/json-diff/06-first-invalid.png\" title=\"查看完整截图\"><span>第一次就输错，没有旧图</span><img src=\"external/json-diff/06-first-invalid-detail.png\" alt=\"第一次就输错 After，结果区显示 Nothing to compare yet\" width=\"670\" height=\"248\"></a></div><div class=\"w-methods\"><div data-reveal=\"0\"><strong>单元测试</strong>年龄从 20 变成 21 了吗？</div><div data-reveal=\"1\"><strong>状态测试</strong>同样输错，有旧图才提示</div><div data-reveal=\"2\"><strong>浏览器操作</strong>只修好一边，提示还在吗？</div><div data-reveal=\"3\"><strong>人工检查</strong>提示清楚吗？挡住图了吗？</div></div></div>",
      "steps": [
        "核对前后值",
        "对照有无旧图",
        "在页面上试",
        "看提示能不能读清"
      ],
      "script": [
        "【操作提示｜指向单元测试里的 20 和 21】\n\n先单独测比较函数。把两份数据交给它，看看结果里原来的年龄是不是 20，改完是不是 21。这叫单元测试。",
        "【操作提示｜对照两张截图，先指相同的输入，再指 1 difference 和 Nothing to compare yet】\n\n看这两张图，左边的 n 都是 1，右边都只剩一个左花括号。为什么一个有图，另一个没有？因为第一张之前比成功过，第二张是第一次就输错。写状态测试的时候，得把这两种起点都试一遍。只有留着旧图的那次，才该显示旧结果提示。",
        "【操作提示｜指向浏览器操作】\n\n代码判断该显示提示，页面上真有这行字吗？打开浏览器，先把两边都改错，再只修好右边，看看提示还在不在。",
        "【操作提示｜指向人工检查】\n\n字太淡，或者挡住了图，用户照样看不清。这就得咱们自己看。那前面的自动检查，用什么跑？"
      ],
      "teaching": [],
      "source": "index.html#p15b",
      "seconds": 120
    },
    {
      "id": "p15a",
      "segment": "准备计划",
      "title": "补这些测试，还得装新工具吗？",
      "label": "补这些测试，还得装新工具吗",
      "lead": "Node.js 24 自带测试工具。现有的 check-diff、lint 和 build 也继续用",
      "html": "<div class=\"wf62 ink62\"><div class=\"w-proof\"><div class=\"p-shot\" style=\"--shot-h:295px\" data-reveal=\"0\"><div class=\"p-page\"><div class=\"p-page-bar\"><i></i><i></i><i></i>nodejs.org · Test runner</div><a href=\"external/nodejs-builtin-test-runner.png\"><img src=\"external/nodejs-builtin-test-runner.png\" alt=\"Node.js 官方文档中的测试和断言示例\"></a></div></div><div><div class=\"w-caption\" data-reveal=\"0\">保留原来的 <code>check-diff.ts</code></div><div data-reveal=\"1\"><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<g transform=\"rotate(5 120 87)\">\n <path fill=\"#dcf4e9\" d=\"M58 24Q116 20 182 24l-2 133-123-2Z\"/>\n <path fill=\"#74c8aa\" d=\"M92 33V16h17q11-19 23 0h16v17Z\"/>\n <path stroke=\"#16815f\" stroke-width=\"6\" d=\"M74 62l7 7 15-19m-22 46 7 7 15-19m-22 46 7 7 15-19\"/>\n <path stroke=\"#68ab99\" stroke-width=\"6\" d=\"M110 62l54-2m-54 36h45m-45 33h49\"/>\n</g></svg><b>node:test</b> 跑测试<br><b>node:assert</b> 核对结果</div><div class=\"w-tip\" data-reveal=\"2\">原值应为 20，读到 21 就算错</div></div></div></div>",
      "steps": [
        "原来的脚本查了什么",
        "用 Node.js 跑测试",
        "核对具体数字"
      ],
      "script": [
        "【操作提示｜看右侧的 check-diff.ts，沿用第五章的结果】\n\n第五章的 check-diff 继续用。它已经能查年龄有没有变，咱们再补上前后两个数的检查。",
        "【操作提示｜指向 Node.js 文档中的测试示例，再指右边两个工具名】\n\n咱们用的 Node.js 24 就带了测试工具。node:test 负责跑，node:assert 负责核对结果。",
        "【操作提示｜展开年龄例子】\n\n比如，原来的年龄是 20，程序却读出了 21，测试就会失败。这样不用装新工具，原来的 lint 和 build 也照常跑。"
      ],
      "layout": "evidence-scene",
      "refs": [
        {
          "kind": "live",
          "group": "",
          "text": "Node.js 测试文档",
          "url": "https://nodejs.org/api/test.html"
        }
      ],
      "teaching": [],
      "source": "index.html#p15a",
      "seconds": 90
    },
    {
      "id": "p18",
      "segment": "接入规范",
      "title": "怎样让 GSD 根据已有规范排任务？",
      "label": "怎样让 GSD 根据已有规范排任务",
      "lead": "这节课先导入规范、讨论做法。下一节再按验收要求排任务",
      "html": "<div class=\"wf62 ink62\"><div class=\"w-path w-compact\" style=\"--count:5\"><div data-reveal=\"0\">\n            <svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#fffefa\" d=\"M18 20Q115 16 208 21l-1 117-188 1Z\"/>\n<path fill=\"#d5e8ff\" d=\"M18 20Q115 16 208 21v26L18 46Z\"/>\n<path stroke-width=\"7\" d=\"M33 33h1m13 0h1m13 0h1\"/>\n<path stroke=\"#537fb9\" stroke-width=\"7\" d=\"M41 67h44m-22 20h78m-78 19h36m-58 16h21\"/>\n<path stroke=\"#25997a\" stroke-width=\"7\" d=\"M102 67h44\"/>\n\n<path stroke-width=\"16\" d=\"M183 119l34 34\"/>\n<circle cx=\"156\" cy=\"92\" r=\"41\" fill=\"#ffda77\" fill-opacity=\".66\" stroke-width=\"6\"/>\n<path stroke=\"white\" stroke-width=\"6\" d=\"M133 85q6-15 20-17\"/></svg>\n            <strong><i>1</i>看还缺什么</strong><div><code>$gsd-onboard</code></div></div><div data-reveal=\"1\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#f7ba59\" d=\"M20 136l-5-104 74-3 19 17 111-2-6 96Z\"/>\n<path fill=\"#fff\" d=\"M46 115l5-87 116-12 25 15 6 76Z\"/>\n<path fill=\"#ffdf87\" d=\"M21 140l11-72 196-4-14 78Z\"/>\n<path stroke-width=\"5\" d=\"M100 84v36m0-14q35 0 35-22\"/>\n<g fill=\"white\"><circle cx=\"100\" cy=\"85\" r=\"6\"/><circle cx=\"100\" cy=\"122\" r=\"6\"/><circle cx=\"135\" cy=\"85\" r=\"6\"/></g></svg>\n            <strong><i>2</i>导入规范</strong><div><code>$gsd-ingest-docs</code></div></div><div data-reveal=\"2\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<g transform=\"rotate(5 120 87)\">\n <path fill=\"#dcf4e9\" d=\"M58 24Q116 20 182 24l-2 133-123-2Z\"/>\n <path fill=\"#74c8aa\" d=\"M92 33V16h17q11-19 23 0h16v17Z\"/>\n <path stroke=\"#16815f\" stroke-width=\"6\" d=\"M74 62l7 7 15-19m-22 46 7 7 15-19m-22 46 7 7 15-19\"/>\n <path stroke=\"#68ab99\" stroke-width=\"6\" d=\"M110 62l54-2m-54 36h45m-45 33h49\"/>\n</g></svg>\n            <strong><i>3</i>再查一次</strong><div><code>$gsd-onboard</code></div></div><div data-reveal=\"3\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#d6e8fc\" d=\"M24 24q65-16 133-4l-2 70-67 4-35 25 6-26-38-4Z\"/>\n<path stroke-width=\"6\" d=\"M44 46h72m-72 21 45-2\"/>\n<path fill=\"#ffdf87\" d=\"M101 72q59-6 122-1l-3 62-23 1 5 22-32-22-72-2Z\"/>\n<path stroke=\"#176543\" stroke-width=\"7\" d=\"M142 102l13 13 25-29\"/></svg>\n            <strong><i>4</i>定好范围</strong><div><code>$gsd-discuss-phase 1</code></div></div><div data-reveal=\"4\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path stroke-dasharray=\"6 6\" d=\"M54 39H22v86h55m93-90h46v90h-44\"/>\n<path fill=\"#cfe5fb\" d=\"M36 12l70 3-2 56-70-4Z\"/>\n<path fill=\"#ffe398\" d=\"M134 18l69-6 4 53-68 6Z\"/>\n<path fill=\"#bfe9d7\" d=\"M84 96l73 2-1 57-76-3Z\"/>\n<path d=\"M47 31l23 1M47 46l44 3m59-15 26-3m-24 18 39-4m-94 68h22m-23 17h42\" stroke-width=\"5\"/>\n<path fill=\"#f09980\" d=\"M57 9l32 1v12l-34-2Zm95 1 29-4 2 11-29 5Zm-50 80h34v12h-34Z\"/>\n</svg>\n            <strong><i>5</i>下节排任务</strong><div><code>$gsd-plan-phase 1</code></div></div></div><div class=\"w-caption\" data-reveal=\"2\"><span>需求写在 <code>docs/specs/</code></span>　 <span>计划和进度记在 <code>.planning/</code></span></div><div class=\"w-tip\" data-reveal=\"4\">补漏掉的测试 → 先写新测试，再改功能 → 打开浏览器复查</div></div>",
      "steps": [
        "继续接入",
        "确认输入文档",
        "检查接入结果",
        "商量范围",
        "预告下一节"
      ],
      "script": [
        "【操作提示｜指向第一个 onboard】\n\n回到上节课停下来的地方。再跑一次 onboard，看项目还缺什么。",
        "【操作提示｜展开 ingest-docs】\n\n再用 ingest-docs 导入规范。咱们先看它找到了哪些文件。",
        "【操作提示｜展开第二个 onboard 和两个目录】\n\n导入以后，再跑一次 onboard，看看项目接好了没有。原来的要求还在 docs/specs 里。要看计划和进度，就去 .planning 找。",
        "【操作提示｜展开 discuss-phase，确认第 1 阶段对应 CR-01】\n\n接着用 discuss-phase 商量这次改到哪儿。要加旧图提示，也要让两边分别报错。怎么算差异，不用动。",
        "【操作提示｜展开最后一步，说明排任务的顺序。接 p16 的原录屏】\n\n排任务的时候，我想分成三步。先补原来漏掉的测试，再给新要求写测试、改功能，最后打开浏览器验收。咱们先动手改规范。"
      ],
      "refs": [
        {
          "kind": "live",
          "group": "",
          "text": "GSD Core v1.24.0",
          "url": "https://github.com/open-gsd/gsd-core/tree/9302bb79b05978f2f061cbaf0cfe4e9929dac960"
        }
      ],
      "teaching": [],
      "source": "index.html#p18",
      "seconds": 150
    },
    {
      "id": "p16",
      "segment": "接入规范",
      "title": "需求变了，怎么写 Prompt 更新五份规范？",
      "label": "需求变了，怎么写 Prompt 更新五份规范",
      "lead": "前三个案例接着做，第四个要另开页面。把起点和预期结果都写进请求里",
      "html": "<div class=\"wf62 ink62\"><div class=\"w-path w-writing\" style=\"--count:3\"><div data-reveal=\"0\">\n            <svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<g transform=\"rotate(-6 116 86)\">\n <path fill=\"#bddafa\" d=\"M45 21L149 14l10 130-111 5Z\"/>\n <path fill=\"#fffefa\" d=\"M62 12Q112 9 153 13l23 22-2 117-110-2Z\"/>\n <path fill=\"#d1e5fa\" d=\"M153 13l-1 24 24-2\"/>\n <path stroke=\"#5082b8\" stroke-width=\"7\" d=\"M82 44l42-1M82 67h71m-71 19 58-1m-58 21h65m-65 18h36\"/>\n</g>\n<g transform=\"rotate(32 172 95)\">\n <path fill=\"#ffce68\" d=\"M161 33q10-6 21 0v103l-10 22-11-22Z\"/>\n <path fill=\"#ef9e88\" d=\"M161 50V33q10-6 21 0v17Z\"/>\n <path fill=\"#fff5d6\" d=\"M161 136h21l-10 22Z\"/>\n <path d=\"M172 58v76m-2 18h4\"/>\n</g></svg>\n            <strong><i>1</i>先说要做什么</strong><div><b>目标</b><span>把 CR-01 写进五份规范</span><b>背景</b><span>输错后看不出图是哪次的</span></div></div><div data-reveal=\"1\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<g transform=\"rotate(5 120 87)\">\n <path fill=\"#dcf4e9\" d=\"M58 24Q116 20 182 24l-2 133-123-2Z\"/>\n <path fill=\"#74c8aa\" d=\"M92 33V16h17q11-19 23 0h16v17Z\"/>\n <path stroke=\"#16815f\" stroke-width=\"6\" d=\"M74 62l7 7 15-19m-22 46 7 7 15-19m-22 46 7 7 15-19\"/>\n <path stroke=\"#68ab99\" stroke-width=\"6\" d=\"M110 62l54-2m-54 36h45m-45 33h49\"/>\n</g></svg>\n            <strong><i>2</i>用例子讲清新要求</strong><div><b>新增需求</b><span>给旧图加提示</span><b>验收案例</b><span>只修好右边，提示还在</span><b>验证方案</b><span>写测试，再用浏览器试</span></div></div><div data-reveal=\"2\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#fffefa\" d=\"M18 20Q115 16 208 21l-1 117-188 1Z\"/>\n<path fill=\"#d5e8ff\" d=\"M18 20Q115 16 208 21v26L18 46Z\"/>\n<path stroke-width=\"7\" d=\"M33 33h1m13 0h1m13 0h1\"/>\n<path stroke=\"#537fb9\" stroke-width=\"7\" d=\"M41 67h44m-22 20h78m-78 19h36m-58 16h21\"/>\n<path stroke=\"#25997a\" stroke-width=\"7\" d=\"M102 67h44\"/>\n\n<path stroke-width=\"16\" d=\"M183 119l34 34\"/>\n<circle cx=\"156\" cy=\"92\" r=\"41\" fill=\"#ffda77\" fill-opacity=\".66\" stroke-width=\"6\"/>\n<path stroke=\"white\" stroke-width=\"6\" d=\"M133 85q6-15 20-17\"/></svg>\n            <strong><i>3</i>说清做到哪儿就停</strong><div><b>本次修改范围</b><span>只改文档，不改代码</span><b>完成标准</b><span>列出改动，等我审阅</span></div></div></div><details class=\"p-pop\"><summary>查看示例 Prompt</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>更新五份规范 · CR-01</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div class=\"p-term w-reader\" data-copy=\"【目标】\n\n为已有的 JSON Diff 功能增加一次需求变更 CR-01，\n更新现有规范文档，为后续使用 GSD 安排开发和测试做准备。\n\n【背景】\n\n请阅读 docs/specs/ 下的五份规范文档、\n.planning/codebase/ 下的调查结果，并对照实际源码。\n\n我已经通过浏览器验证了当前行为：\n\n1. 输入非法时会保留上一次有效比较结果，\n   但没有明确说明这是旧结果。\n2. 两侧同时输入非法 JSON 时，只提示 Before 出错。\n3. 两侧恢复合法后，可以正常重新比较。\n4. 首次输入错误时，页面显示空状态。\n\n【新增需求 CR-01】\n\n已有有效比较结果且当前输入非法时，\n在结果区域显示“上次有效结果（当前输入无效）”。\n\n每个输入侧分别反馈自己的错误。\n两侧恢复合法并完成重新比较后，移除旧结果提示。\n\n【验收案例】\n\nAC-CR01-1\n成功比较 {&quot;n&quot;:1} 和 {&quot;n&quot;:2} 后，将 After 改成 {。\n保留旧图和原摘要，显示 After 错误及旧结果提示。\n\nAC-CR01-2\n接着将 Before 也改成 {，两侧分别报错。\n随后只将 After 恢复为 {&quot;n&quot;:2}。\nBefore 错误、旧图、原摘要和旧结果提示继续保留。\n\nAC-CR01-3\n接着将 Before 恢复为 {&quot;n&quot;:2}。\n重新比较完成后，差异归零，错误和旧结果提示消失。\n\nAC-CR01-4\n打开全新页面，Before 输入 {&quot;n&quot;:1}，After 输入 {。\n显示 After 错误和空状态，不显示旧图及旧结果提示。\n\n前三个案例连续操作，第四个案例独立执行。\n\n【验证方案】\n\n后续实施阶段使用 Node.js 24+ 内置的 node:test 和\nnode:assert 补充自动化测试，允许新增必要的测试文件，\n不引入第三方依赖。\n\n计划覆盖：\n- AC-03 中年龄从 20 变为 21 的具体数值\n- 非法输入时保留已有结果\n- 双侧错误及逐侧恢复\n- 旧结果提示的显示与消失条件\n\n保留已有 check-diff、lint、build，\n同时安排浏览器回归和人工验收。\n\n【本次修改范围】\n\nBRIEF.md：补充变更原因。\nSPEC.md：新增 REQ-CR01。\nACCEPTANCE.md：新增上述四个验收案例。\nPLAN.md：补充变更范围和验证方案。\nTASKS.md：补充需求、验收与后续任务的对应关系。\n\n保留已有需求、验收编号和历史任务。\n不改变比较算法、计数、筛选、节点上限及隐私要求。\n具体开发任务留给后续 GSD 规划。\n\n本次只修改上述五份规范文档。\n不修改生产代码、测试代码、依赖和 .planning/。\n不执行 GSD 命令，不提交 Git。\n\n【完成标准】\n\n检查五份文档的一致性，区分原有需求与新增需求。\n列出修改内容、已有行为、新增行为及潜在冲突。\n完成后停止，等待我审阅。\"><nav aria-label=\"Prompt 目录\"><button type=\"button\"><span>01</span>目标</button><button type=\"button\"><span>02</span>背景</button><button type=\"button\"><span>03</span>新增需求 CR-01</button><button type=\"button\"><span>04</span>验收案例</button><button type=\"button\"><span>05</span>验证方案</button><button type=\"button\"><span>06</span>本次修改范围</button><button type=\"button\"><span>07</span>完成标准</button></nav><blockquote data-quote=\"CR-01 示例 Prompt\" class=\"w-prompt-text\" tabindex=\"0\"><section><h3>目标</h3><p>为已有的 JSON Diff 功能增加一次需求变更 CR-01，更新现有规范文档，为后续使用 GSD 安排开发和测试做准备。</p></section><section><h3>背景</h3><p>请阅读 docs/specs/ 下的五份规范文档、<br>.planning/codebase/ 下的调查结果，并对照实际源码。</p><p>我已经通过浏览器验证了当前行为：</p><ol><li>输入非法时会保留上一次有效比较结果，\n   但没有明确说明这是旧结果。</li><li>两侧同时输入非法 JSON 时，只提示 Before 出错。</li><li>两侧恢复合法后，可以正常重新比较。</li><li>首次输入错误时，页面显示空状态。</li></ol></section><section><h3>新增需求 CR-01</h3><p>已有有效比较结果且当前输入非法时，在结果区域显示“上次有效结果（当前输入无效）”。</p><p>每个输入侧分别反馈自己的错误。<br>两侧恢复合法并完成重新比较后，移除旧结果提示。</p></section><section><h3>验收案例</h3><div class=\"w-case-row\"><code>AC-CR01-1</code><div>成功比较 {&quot;n&quot;:1} 和 {&quot;n&quot;:2} 后，将 After 改成 {。<br>保留旧图和原摘要，显示 After 错误及旧结果提示。</div></div><div class=\"w-case-row\"><code>AC-CR01-2</code><div>接着将 Before 也改成 {，两侧分别报错。<br>随后只将 After 恢复为 {&quot;n&quot;:2}。<br>Before 错误、旧图、原摘要和旧结果提示继续保留。</div></div><div class=\"w-case-row\"><code>AC-CR01-3</code><div>接着将 Before 恢复为 {&quot;n&quot;:2}。<br>重新比较完成后，差异归零，错误和旧结果提示消失。</div></div><div class=\"w-case-row\"><code>AC-CR01-4</code><div>打开全新页面，Before 输入 {&quot;n&quot;:1}，After 输入 {。<br>显示 After 错误和空状态，不显示旧图及旧结果提示。</div></div><p>前三个案例连续操作，第四个案例独立执行。</p></section><section><h3>验证方案</h3><p>后续实施阶段使用 Node.js 24+ 内置的 node:test 和 node:assert 补充自动化测试，允许新增必要的测试文件，不引入第三方依赖。</p><p>计划覆盖：</p><ul><li>AC-03 中年龄从 20 变为 21 的具体数值</li><li>非法输入时保留已有结果</li><li>双侧错误及逐侧恢复</li><li>旧结果提示的显示与消失条件</li></ul><p>保留已有 check-diff、lint、build，同时安排浏览器回归和人工验收。</p></section><section><h3>本次修改范围</h3><dl><dt><code>BRIEF.md</code></dt><dd>补充变更原因。</dd><dt><code>SPEC.md</code></dt><dd>新增 REQ-CR01。</dd><dt><code>ACCEPTANCE.md</code></dt><dd>新增上述四个验收案例。</dd><dt><code>PLAN.md</code></dt><dd>补充变更范围和验证方案。</dd><dt><code>TASKS.md</code></dt><dd>补充需求、验收与后续任务的对应关系。</dd></dl><p>保留已有需求、验收编号和历史任务。<br>不改变比较算法、计数、筛选、节点上限及隐私要求。<br>具体开发任务留给后续 GSD 规划。</p><p>本次只修改上述五份规范文档。<br>不修改生产代码、测试代码、依赖和 .planning/。<br>不执行 GSD 命令，不提交 Git。</p></section><section><h3>完成标准</h3><p>检查五份文档的一致性，区分原有需求与新增需求。<br>列出修改内容、已有行为、新增行为及潜在冲突。<br>完成后停止，等待我审阅。</p></section></blockquote></div></div></details></div>",
      "steps": [
        "目标和背景",
        "新增需求、验收案例和验证方案",
        "本次修改范围和完成标准"
      ],
      "script": [
        "【操作提示｜回放｜16-47-39 至 16-48-13，看目标和背景】\n\n怎么让 Codex 把新需求写进原来的五份规范？我分三步写。先说要补上 CR-01，再让它看原来的规范和代码调查结果。",
        "【操作提示｜回放｜16-48-20 至 16-50-00，看新增需求、验收案例和验证方案】\n\n光说“给旧图加句提示”还不够。比如两边都输错，只修好右边，提示得留着。把怎么操作、应该看到什么、打算怎么测都写清楚。",
        "【操作提示｜回放｜16-50-16 至 16-51-05，看修改范围和完成标准，沿用展开示例 Prompt 的画面】\n\n最后划个范围。规则写进 SPEC，例子写进 ACCEPTANCE，怎么测写进 PLAN。这轮只改文档，代码先别动。\n\n【切换｜Codex，查看已完成的修改和提交，16-53-40 至 16-56-29】\n\n我已经跑完了。五份文档都改了，得对一下 SPEC、ACCEPTANCE 和 TASKS，看每条要求能不能找到对应的例子。确认没问题，再提交。"
      ],
      "teaching": [],
      "source": "index.html#p16",
      "seconds": 90
    },
    {
      "id": "p17",
      "segment": "接入规范",
      "title": "改了五份规范，怎么找出了七份文档？",
      "label": "改了五份规范，怎么找出了七份文档",
      "lead": "这次还找到了测试数据说明和最初的需求稿。我先让 GSD 把七份一起读进来",
      "html": "<div class=\"wf62 ink62\"><div class=\"w-path w-short\" style=\"--count:3\"><div data-reveal=\"0\">\n            <svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#fffefa\" d=\"M18 20Q115 16 208 21l-1 117-188 1Z\"/>\n<path fill=\"#d5e8ff\" d=\"M18 20Q115 16 208 21v26L18 46Z\"/>\n<path stroke-width=\"7\" d=\"M33 33h1m13 0h1m13 0h1\"/>\n<path stroke=\"#537fb9\" stroke-width=\"7\" d=\"M41 67h44m-22 20h78m-78 19h36m-58 16h21\"/>\n<path stroke=\"#25997a\" stroke-width=\"7\" d=\"M102 67h44\"/>\n\n<path stroke-width=\"16\" d=\"M183 119l34 34\"/>\n<circle cx=\"156\" cy=\"92\" r=\"41\" fill=\"#ffda77\" fill-opacity=\".66\" stroke-width=\"6\"/>\n<path stroke=\"white\" stroke-width=\"6\" d=\"M133 85q6-15 20-17\"/></svg>\n            <strong><i>1</i>接着上次的调查</strong><div>代码已查完，还缺项目规划</div></div><div data-reveal=\"1\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#f7ba59\" d=\"M20 136l-5-104 74-3 19 17 111-2-6 96Z\"/>\n<path fill=\"#fff\" d=\"M46 115l5-87 116-12 25 15 6 76Z\"/>\n<path fill=\"#ffdf87\" d=\"M21 140l11-72 196-4-14 78Z\"/>\n<path stroke-width=\"5\" d=\"M100 84v36m0-14q35 0 35-22\"/>\n<g fill=\"white\"><circle cx=\"100\" cy=\"85\" r=\"6\"/><circle cx=\"100\" cy=\"122\" r=\"6\"/><circle cx=\"135\" cy=\"85\" r=\"6\"/></g></svg>\n            <strong><i>2</i>指定目录</strong><div><code>docs/specs/</code>　首次导入</div></div><div data-reveal=\"2\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<g transform=\"rotate(-6 116 86)\">\n <path fill=\"#bddafa\" d=\"M45 21L149 14l10 130-111 5Z\"/>\n <path fill=\"#fffefa\" d=\"M62 12Q112 9 153 13l23 22-2 117-110-2Z\"/>\n <path fill=\"#d1e5fa\" d=\"M153 13l-1 24 24-2\"/>\n <path stroke=\"#5082b8\" stroke-width=\"7\" d=\"M82 44l42-1M82 67h71m-71 19 58-1m-58 21h65m-65 18h36\"/>\n</g>\n<g transform=\"rotate(32 172 95)\">\n <path fill=\"#ffce68\" d=\"M161 33q10-6 21 0v103l-10 22-11-22Z\"/>\n <path fill=\"#ef9e88\" d=\"M161 50V33q10-6 21 0v17Z\"/>\n <path fill=\"#fff5d6\" d=\"M161 136h21l-10 22Z\"/>\n <path d=\"M172 58v76m-2 18h4\"/>\n</g></svg>\n            <strong><i>3</i>核对清单</strong><div>多了数据说明和最初的需求稿</div></div></div><div class=\"w-commands\"><div data-reveal=\"0\"><div class=\"p-term w-copy\" data-copy=\"$gsd-onboard\"><code>$gsd-onboard</code></div></div><div data-reveal=\"1\"><div class=\"p-term w-copy\" data-copy=\"$gsd-ingest-docs docs/specs --mode new\"><code>$gsd-ingest-docs docs/specs --mode new</code></div></div></div><div class=\"w-tip\" data-reveal=\"2\">五份规范 ＋ 两份参考资料，这次先一起导入</div></div>",
      "steps": [
        "沿用上节的代码调查",
        "指定第一次导入",
        "确认七份输入"
      ],
      "script": [
        "【操作提示｜回放｜17-01-46 至 17-10-00，Codex 里再跑 onboard，选第一项】\n\n上节课咱们查完了代码，项目规划还没建。现在有现成的规范，我选第一项，先导入文档。",
        "【操作提示｜回放｜17-12-03 至 17-23-12，在新对话里看导入命令和模式确认】\n\n我把 docs/specs 这个目录交给 GSD。它问，已经有 .planning 了，还要选 new 吗？里面只有上次的调查结果，项目规划是头一回建，所以这里选 new。",
        "【操作提示｜回放｜17-25-54 至 17-26-45，核对七份文件，回复 1 / 1】\n\n怎么多了两份？一份是测试数据的说明，另一份是最初的需求稿。我先同意把七份都读进来。"
      ],
      "teaching": [],
      "source": "index.html#p17",
      "seconds": 90
    },
    {
      "id": "p17a",
      "segment": "接入规范",
      "title": "导入为什么停了？",
      "label": "导入为什么停了",
      "lead": "验收文档和测试数据说明互相引用，计划和任务也是。GSD 这次遇到两组循环引用，停了下来",
      "html": "<div class=\"wf62 ink62\"><div class=\"w-pair \"><div data-reveal=\"0\"><strong>第一次导入的报错</strong><a class=\"w-excerpt\" href=\"external/gsd/blocked.png\" title=\"放大查看这次对话\"><img src=\"external/gsd/blocked.png\" alt=\"两组循环引用，ACCEPTANCE 与 fixtures/README，PLAN 与 TASKS\"></a></div><div><div class=\"w-loop-demo\" data-reveal=\"1\"><div><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<g transform=\"rotate(5 120 87)\">\n <path fill=\"#dcf4e9\" d=\"M58 24Q116 20 182 24l-2 133-123-2Z\"/>\n <path fill=\"#74c8aa\" d=\"M92 33V16h17q11-19 23 0h16v17Z\"/>\n <path stroke=\"#16815f\" stroke-width=\"6\" d=\"M74 62l7 7 15-19m-22 46 7 7 15-19m-22 46 7 7 15-19\"/>\n <path stroke=\"#68ab99\" stroke-width=\"6\" d=\"M110 62l54-2m-54 36h45m-45 33h49\"/>\n</g></svg>验收文档</div><div>数据在哪儿？\n<svg class=\"w-loop\" viewBox=\"0 0 156 86\" fill=\"none\" stroke=\"#ad472a\"\n     stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n <path d=\"M7 34Q68 -11 146 30m-10 -17 10 17-21 2M148 51Q80 98 9 55m10 18L9 55l21 -1\"/>\n</svg>验哪一条？</div><div><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<g transform=\"rotate(-6 116 86)\">\n <path fill=\"#bddafa\" d=\"M45 21L149 14l10 130-111 5Z\"/>\n <path fill=\"#fffefa\" d=\"M62 12Q112 9 153 13l23 22-2 117-110-2Z\"/>\n <path fill=\"#d1e5fa\" d=\"M153 13l-1 24 24-2\"/>\n <path stroke=\"#5082b8\" stroke-width=\"7\" d=\"M82 44l42-1M82 67h71m-71 19 58-1m-58 21h65m-65 18h36\"/>\n</g></svg>数据说明</div></div><div data-reveal=\"1\">计划和任务也互相引用</div></div></div><div class=\"w-tip\" data-reveal=\"2\">类型变了怎么算？大文件能显示多大？　查 <code>SPEC.md</code> 第 12 节</div></div>",
      "steps": [
        "找出中断原因",
        "看两份文件如何互相引用",
        "另看两条警告"
      ],
      "script": [
        "【操作提示｜回放｜19-09-45 至 19-10-38，看 BLOCKED 下方两组文件名】\n\n等了二十多分钟，导入停了。GSD 找到了两组循环引用。",
        "【操作提示｜回放｜19-11-04 至 19-11-37，对照两组互相引用的文件】\n\n验收文档告诉你去哪儿找测试数据。翻到数据说明，它又指回来，说这份数据用来验哪一条。PLAN 和 TASKS 也一样。",
        "【操作提示｜回放｜19-12-08 至 19-13-31，看下面两条 WARNING】\n\n下面还有两条警告。数字 1 变成字符串“1”，怎么算？几千行的 JSON 能不能显示？第四章已经定过了，就按 SPEC 里的决定来。"
      ],
      "teaching": [],
      "source": "index.html#p17a",
      "seconds": 90
    },
    {
      "id": "p17b",
      "segment": "接入规范",
      "title": "不改原文，怎么避开循环引用？",
      "label": "不改原文，怎么避开循环引用",
      "lead": "用 manifest 列一张导入清单。这次只合并四份，另外三份仍留在原处",
      "html": "<div class=\"wf62 ink62\"><div class=\"w-pair w-manifest\"><div class=\"w-notes\"><div data-reveal=\"0\"><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<g transform=\"rotate(-6 116 86)\">\n <path fill=\"#bddafa\" d=\"M45 21L149 14l10 130-111 5Z\"/>\n <path fill=\"#fffefa\" d=\"M62 12Q112 9 153 13l23 22-2 117-110-2Z\"/>\n <path fill=\"#d1e5fa\" d=\"M153 13l-1 24 24-2\"/>\n <path stroke=\"#5082b8\" stroke-width=\"7\" d=\"M82 44l42-1M82 67h71m-71 19 58-1m-58 21h65m-65 18h36\"/>\n</g>\n<g transform=\"rotate(32 172 95)\">\n <path fill=\"#ffce68\" d=\"M161 33q10-6 21 0v103l-10 22-11-22Z\"/>\n <path fill=\"#ef9e88\" d=\"M161 50V33q10-6 21 0v17Z\"/>\n <path fill=\"#fff5d6\" d=\"M161 136h21l-10 22Z\"/>\n <path d=\"M172 58v76m-2 18h4\"/>\n</g></svg><div><strong>导入清单 manifest 里写四份</strong>SPEC、ACCEPTANCE、BRIEF、PLAN</div></div><div data-reveal=\"1\"><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#f7ba59\" d=\"M20 136l-5-104 74-3 19 17 111-2-6 96Z\"/>\n<path fill=\"#fff\" d=\"M46 115l5-87 116-12 25 15 6 76Z\"/>\n<path fill=\"#ffdf87\" d=\"M21 140l11-72 196-4-14 78Z\"/>\n<path stroke-width=\"5\" d=\"M100 84v36m0-14q35 0 35-22\"/>\n<g fill=\"white\"><circle cx=\"100\" cy=\"85\" r=\"6\"/><circle cx=\"100\" cy=\"122\" r=\"6\"/><circle cx=\"135\" cy=\"85\" r=\"6\"/></g></svg><div><strong>这三份留着查</strong>TASKS、测试数据说明、最初的需求稿</div></div></div><div><div data-reveal=\"2\"><strong>重新导入的结果</strong><a class=\"w-excerpt\" href=\"external/gsd/synthesis.png\" title=\"放大查看这次对话\"><img src=\"external/gsd/synthesis.png\" alt=\"合成完成，没有阻塞或警告，四处冲突已自动处理\"></a><div>核对过了，四处都按 <b>SPEC</b> 处理</div></div></div></div><details class=\"p-pop\"><summary>查看重新导入的请求</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>指定四份文档 · 本次发给 Codex 的原文</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div class=\"p-term w-copy\" data-copy=\"选择方案 2，使用 manifest 重新导入。\n\n本次导入以下四份文档：\n\n- SPEC.md，类型 SPEC，优先级最高\n- ACCEPTANCE.md，类型 SPEC\n- BRIEF.md，类型 PRD\n- PLAN.md，类型 DOC\n\nTASKS.md、fixtures/README.md 和\nsources/requirement-note.md 保留为后续规划时的参考资料，\n本次不参与文档合成。\n\n两个 WARNING 均按照 SPEC.md 第 12 节已经确认的决定执行：\n1. 类型变化统一记为 changed。\n2. 大文件沿用已有节点数量上限。\n\n请先创建 manifest，并检查上述输入范围是否仍存在循环引用。\n妥善隔离上一次失败产生的分类结果，避免影响重新合成。\n\n不要修改 docs/specs/ 下的原始文档，\n不要修改已有 codebase/ 调查结果，\n不要直接删除 cross_refs 来绕过冲突检查。\n\n先展示 manifest 内容及重新执行的命令，\n等待我确认。\"><code>选择方案 2，使用 manifest 重新导入。\n\n本次导入以下四份文档：\n\n- SPEC.md，类型 SPEC，优先级最高\n- ACCEPTANCE.md，类型 SPEC\n- BRIEF.md，类型 PRD\n- PLAN.md，类型 DOC\n\nTASKS.md、fixtures/README.md 和\nsources/requirement-note.md 保留为后续规划时的参考资料，\n本次不参与文档合成。\n\n两个 WARNING 均按照 SPEC.md 第 12 节已经确认的决定执行：\n1. 类型变化统一记为 changed。\n2. 大文件沿用已有节点数量上限。\n\n请先创建 manifest，并检查上述输入范围是否仍存在循环引用。\n妥善隔离上一次失败产生的分类结果，避免影响重新合成。\n\n不要修改 docs/specs/ 下的原始文档，\n不要修改已有 codebase/ 调查结果，\n不要直接删除 cross_refs 来绕过冲突检查。\n\n先展示 manifest 内容及重新执行的命令，\n等待我确认。</code></div></div></details></div>",
      "steps": [
        "用清单指定四份",
        "保留其余三份",
        "核对处理结果"
      ],
      "script": [
        "【操作提示｜回放｜19-13-43 至 19-15-40，看方案 2 和要导入的文件】\n\n要为了让 GSD 跑下去，把原来的文档改一遍吗？用不着。咱们给它一张导入清单，叫 manifest。这次只读四份，遇到说法不一致的地方，优先看 SPEC。",
        "【操作提示｜回放｜19-16-29 至 19-16-47，看发出的请求，原文可在本页展开】\n\nTASKS、测试数据说明和最初的需求稿都留着，以后要用再查。这样两组互相引用的文件，就各有一份没放进清单。",
        "【操作提示｜回放｜19-22-45 至 19-23-23，确认上次的结果单独存放、沿用 new 和清单位置】\n\n它检查过了，四份之间没有循环引用。确认这三项，让它接着跑。\n\n【切换｜Codex，核对四处处理结果，19-39-35 至 19-40-08】\n\n这次导入通过了。看它怎么处理的，类型变化记成 changed，大文件沿用节点上限。确认没问题，再让它生成规划文件。只排一个阶段，就做 CR-01 和补测试。"
      ],
      "teaching": [],
      "source": "index.html#p17b",
      "seconds": 90
    },
    {
      "id": "p17c",
      "segment": "接入规范",
      "title": "导入以后，怎么知道 GSD 理解对了？",
      "label": "导入以后，怎么知道 GSD 理解对了",
      "lead": "在 .planning/ 里对照原需求，看看新验收和要补的测试有没有漏，做过的功能有没有又排进去",
      "html": "<div class=\"wf62 ink62\"><div class=\"w-pair \"><div class=\"w-notes\"><div data-reveal=\"0\"><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<g transform=\"rotate(-6 116 86)\">\n <path fill=\"#bddafa\" d=\"M45 21L149 14l10 130-111 5Z\"/>\n <path fill=\"#fffefa\" d=\"M62 12Q112 9 153 13l23 22-2 117-110-2Z\"/>\n <path fill=\"#d1e5fa\" d=\"M153 13l-1 24 24-2\"/>\n <path stroke=\"#5082b8\" stroke-width=\"7\" d=\"M82 44l42-1M82 67h71m-71 19 58-1m-58 21h65m-65 18h36\"/>\n</g></svg><div><strong>PROJECT.md</strong>这次改什么，哪些地方不动？</div></div><div data-reveal=\"1\"><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<g transform=\"rotate(5 120 87)\">\n <path fill=\"#dcf4e9\" d=\"M58 24Q116 20 182 24l-2 133-123-2Z\"/>\n <path fill=\"#74c8aa\" d=\"M92 33V16h17q11-19 23 0h16v17Z\"/>\n <path stroke=\"#16815f\" stroke-width=\"6\" d=\"M74 62l7 7 15-19m-22 46 7 7 15-19m-22 46 7 7 15-19\"/>\n <path stroke=\"#68ab99\" stroke-width=\"6\" d=\"M110 62l54-2m-54 36h45m-45 33h49\"/>\n</g></svg><div><strong>REQUIREMENTS.md</strong>四个新案例和年龄的前后值都在吗？</div></div><div data-reveal=\"2\"><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path stroke-dasharray=\"6 6\" d=\"M54 39H22v86h55m93-90h46v90h-44\"/>\n<path fill=\"#cfe5fb\" d=\"M36 12l70 3-2 56-70-4Z\"/>\n<path fill=\"#ffe398\" d=\"M134 18l69-6 4 53-68 6Z\"/>\n<path fill=\"#bfe9d7\" d=\"M84 96l73 2-1 57-76-3Z\"/>\n<path d=\"M47 31l23 1M47 46l44 3m59-15 26-3m-24 18 39-4m-94 68h22m-23 17h42\" stroke-width=\"5\"/>\n<path fill=\"#f09980\" d=\"M57 9l32 1v12l-34-2Zm95 1 29-4 2 11-29 5Zm-50 80h34v12h-34Z\"/>\n</svg><div><strong>ROADMAP.md</strong>只排了一个阶段，具体任务还没定</div></div></div><div><div data-reveal=\"1\"><strong>这次导入的要求</strong><a class=\"w-excerpt\" href=\"external/gsd/requirements.png\" title=\"放大查看这次对话\"><img src=\"external/gsd/requirements.png\" alt=\"14 条对应关系包括 6 条规则、4 个验收案例和 4 项补测\"></a></div><div class=\"w-tip\" data-reveal=\"2\"><code>Plans: TBD</code>　任务待定</div></div></div><div class=\"w-caption\" data-reveal=\"3\"><code>STATE.md</code> 记录进度　｜　提交后，再跑一次 <code>$gsd-onboard</code></div></div>",
      "steps": [
        "看项目范围",
        "核对验收与补测",
        "看阶段和任务",
        "完成接入"
      ],
      "script": [
        "【操作提示｜回放｜19-51-13 至 19-51-37，看四份规划文件的生成结果】\n\n四份文件都生成了。它理解得对不对？咱们打开看看。\n\n【切换｜VS Code，打开 PROJECT.md，19-52-12】\n\n先看 PROJECT。这次改什么，原来定过什么，都写在这儿了。",
        "【操作提示｜回放｜19-53-05 至 19-53-17，VS Code 里看 REQUIREMENTS.md 的验收和补测】\n\n四个新案例都在，年龄从 20 变成 21 这两个数也要补测。",
        "【操作提示｜回放｜19-53-25 至 19-57-30，看 ROADMAP.md 的第一个阶段和 Plans: TBD】\n\n这里只有一个阶段。第五章做完的功能，没再让我们开发一遍。注意 Plans 旁边的 TBD，具体拆成几项任务，还没定。",
        "【操作提示｜回放｜20-00-29 至 20-03-44，回到 Codex，提交导入结果，再运行 onboard】\n\n确认过了，先提交。它建议直接排任务。咱们先把上次的 onboard 走完，看看项目接好了没有。"
      ],
      "teaching": [],
      "source": "index.html#p17c",
      "seconds": 120
    },
    {
      "id": "p17d",
      "segment": "讨论做法",
      "title": "已经写清需求了，还要讨论什么？",
      "label": "已经写清需求了，还要讨论什么",
      "lead": "把还要拿主意的事挑出来。比如，旧图提示放在哪儿，哪些检查要人来做？",
      "html": "<div class=\"wf62 ink62\"><div class=\"w-pair w-choice\"><div class=\"w-notes\"><div data-reveal=\"0\"><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#f7ba59\" d=\"M20 136l-5-104 74-3 19 17 111-2-6 96Z\"/>\n<path fill=\"#fff\" d=\"M46 115l5-87 116-12 25 15 6 76Z\"/>\n<path fill=\"#ffdf87\" d=\"M21 140l11-72 196-4-14 78Z\"/>\n<path stroke-width=\"5\" d=\"M100 84v36m0-14q35 0 35-22\"/>\n<g fill=\"white\"><circle cx=\"100\" cy=\"85\" r=\"6\"/><circle cx=\"100\" cy=\"122\" r=\"6\"/><circle cx=\"135\" cy=\"85\" r=\"6\"/></g></svg><div><strong>onboard 建议打开管理面板</strong>用 manager 看各阶段的进度</div></div><div data-reveal=\"1\"><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path stroke-dasharray=\"6 6\" d=\"M54 39H22v86h55m93-90h46v90h-44\"/>\n<path fill=\"#cfe5fb\" d=\"M36 12l70 3-2 56-70-4Z\"/>\n<path fill=\"#ffe398\" d=\"M134 18l69-6 4 53-68 6Z\"/>\n<path fill=\"#bfe9d7\" d=\"M84 96l73 2-1 57-76-3Z\"/>\n<path d=\"M47 31l23 1M47 46l44 3m59-15 26-3m-24 18 39-4m-94 68h22m-23 17h42\" stroke-width=\"5\"/>\n<path fill=\"#f09980\" d=\"M57 9l32 1v12l-34-2Zm95 1 29-4 2 11-29 5Zm-50 80h34v12h-34Z\"/>\n</svg><div><strong>导入后建议直接排任务</strong>用 plan-phase 制订开发计划</div></div></div><div><div data-reveal=\"2\"><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#d6e8fc\" d=\"M24 24q65-16 133-4l-2 70-67 4-35 25 6-26-38-4Z\"/>\n<path stroke-width=\"6\" d=\"M44 46h72m-72 21 45-2\"/>\n<path fill=\"#ffdf87\" d=\"M101 72q59-6 122-1l-3 62-23 1 5 22-32-22-72-2Z\"/>\n<path stroke=\"#176543\" stroke-width=\"7\" d=\"M142 102l13 13 25-29\"/></svg><strong>我先和 GSD 商量做法</strong><div class=\"p-term w-copy\" data-copy=\"$gsd-discuss-phase 1\"><code>$gsd-discuss-phase 1</code></div></div></div></div><div class=\"w-tip\" data-reveal=\"3\">两边怎么报错　→　提示放哪儿　→　哪些能自动测</div></div>",
      "steps": [
        "接入向导的建议",
        "导入后的建议",
        "先讨论做法",
        "选出三个问题"
      ],
      "script": [
        "【操作提示｜回放｜21-07-27 至 21-17-36，看 onboard 的接入结果和 manager 建议】\n\n接入完成了。onboard 就像个向导，帮咱们查还缺什么。这次再跑一遍是为了核对。它建议接下来用 manager 看项目进度。",
        "【操作提示｜回放｜21-18-18 至 21-19-32，对照导入完成后给出的 plan-phase 建议】\n\n可刚才导入文档时，它建议直接排第一阶段的任务。一个是看进度，一个是排任务。咱们现在需要哪个？",
        "【操作提示｜回放｜21-19-54 至 21-24-07，看两条建议，新开对话运行 discuss-phase 1】\n\n我想先商量几个细节。那句提示放在哪儿？两边都报错，修好一边怎么办？这些都会影响计划，所以我先用 discuss-phase。",
        "【操作提示｜回放｜21-34-53 至 21-38-51，看四个候选问题和回复 1、2、4】\n\n它列了四个问题。第三个问报错的文字和样式，沿用原来的就行。咱们聊另外三个，怎么报错，怎么提示，怎么测。"
      ],
      "teaching": [],
      "source": "index.html#p17d",
      "seconds": 120
    },
    {
      "id": "p17e",
      "segment": "讨论做法",
      "title": "右边改对了，哪句提示该消失？",
      "label": "右边改对了，哪句提示该消失",
      "lead": "撤掉右边的报错。左边还错着，先别重新比，旧图和提示都留着",
      "html": "<div class=\"wf62 ink62\"><div class=\"w-pair w-notice-demo\">\n<div class=\"w-design\">\n  <strong>想要的效果 · 只修好右边</strong>\n  <div class=\"w-mock\">\n    <svg viewBox=\"0 0 520 230\" preserveAspectRatio=\"none\" aria-hidden=\"true\"\n         stroke=\"#354960\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n      <path fill=\"#fffefa\" d=\"M6 6Q250 2 513 7L516 222Q270 227 5 222Z\"/>\n      <path fill=\"#dbeaf9\" d=\"M6 6Q250 2 513 7L514 33L6 32Z\"/>\n      <path stroke-width=\"8\" d=\"M22 19h1m14 0h1m14 0h1\"/>\n      <path fill=\"none\" stroke-width=\"2\" d=\"M6 111Q250 113 514 110M260 34l-1 76\"/>\n    </svg>\n    <div class=\"w-fields\"><span>Before　<code>{</code><br><em>左边还错着</em></span>\n      <span>After　<code>{\"n\":2}</code><br><b>右边已改好</b></span></div>\n    <div class=\"w-notice\" data-reveal=\"2\">上次有效结果（当前输入无效）</div>\n    <div class=\"w-last\" data-reveal=\"1\">1 处变化　<span class=\"w-n\">n　1 → 2</span></div>\n  </div>\n</div><div><div data-reveal=\"0\"><strong>两个输入框各记各的错</strong><code>beforeError</code>　和　<code>afterError</code></div><div data-reveal=\"1\"><strong>只修右边，先别重新比</strong></div><div data-reveal=\"2\"><strong>把旧图提示放在差异数上方</strong></div><div data-reveal=\"3\"><a class=\"w-excerpt\" href=\"external/gsd/notice.png\" title=\"放大查看这次对话\"><img src=\"external/gsd/notice.png\" alt=\"讨论决定在差异摘要上方提示，输入错误只在各自输入框旁显示\"></a></div></div></div></div>",
      "steps": [
        "左右分别记错",
        "只修一边不重算",
        "提示放在差异数上方",
        "去掉重复的报错"
      ],
      "script": [
        "【操作提示｜回放｜21-49-00 至 21-50-14，第一组问题，选两个独立字段】\n\n之前两边都输错，页面只报左边的错。现在让两个输入框各记各的错。\n\n【切换｜Codex，查看提示条件和函数位置，21-54-22 至 21-59-19】\n\n有没有旧图、现在还有没有错，单独写个函数来判断。这样不用开浏览器就能测。",
        "【操作提示｜回放｜22-01-25 至 22-06-32，对照第一组第 4 问和验收 2】\n\n只修好右边，右边的报错就该消失。左边还错着，没法重新比，旧图和提示得留着。你看，拿验收案例一对，就知道该选哪个了。",
        "【操作提示｜回放｜22-07-11 至 22-14-05，第二组问题，看位置、样式和原句】\n\n提示就放在差异数上面，用现成的警告样式。写规范里那句“上次有效结果，当前输入无效”就够了。",
        "【操作提示｜回放｜22-16-37 至 22-19-34，看要不要保留原来的汇总报错】\n\n哪边输错，哪个输入框旁边就报错。中间那条重复的报错可以去掉了。"
      ],
      "teaching": [],
      "source": "index.html#p17e",
      "seconds": 120
    },
    {
      "id": "p17f",
      "segment": "讨论做法",
      "title": "哪些交给程序测，哪些自己看？",
      "label": "哪些交给程序测，哪些自己看",
      "lead": "程序能查旧结果还在不在、该不该提示。字能不能看清、会不会挡图，还得打开页面看",
      "html": "<div class=\"wf62 ink62\"><div class=\"w-path w-short\" style=\"--count:4\"><div data-reveal=\"0\">\n            <svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#fffefa\" d=\"M18 20Q115 16 208 21l-1 117-188 1Z\"/>\n<path fill=\"#d5e8ff\" d=\"M18 20Q115 16 208 21v26L18 46Z\"/>\n<path stroke-width=\"7\" d=\"M33 33h1m13 0h1m13 0h1\"/>\n<path stroke=\"#537fb9\" stroke-width=\"7\" d=\"M41 67h44m-22 20h78m-78 19h36m-58 16h21\"/>\n<path stroke=\"#25997a\" stroke-width=\"7\" d=\"M102 67h44\"/>\n</svg>\n            <strong><i>1</i>测试放哪儿</strong><div>放在功能代码旁边<br><code>apps/www/src/</code></div></div><div data-reveal=\"1\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<g transform=\"rotate(5 120 87)\">\n <path fill=\"#dcf4e9\" d=\"M58 24Q116 20 182 24l-2 133-123-2Z\"/>\n <path fill=\"#74c8aa\" d=\"M92 33V16h17q11-19 23 0h16v17Z\"/>\n <path stroke=\"#16815f\" stroke-width=\"6\" d=\"M74 62l7 7 15-19m-22 46 7 7 15-19m-22 46 7 7 15-19\"/>\n <path stroke=\"#68ab99\" stroke-width=\"6\" d=\"M110 62l54-2m-54 36h45m-45 33h49\"/>\n</g></svg>\n            <strong><i>2</i>用什么跑</strong><div>直接用 <code>node --test</code><br>不用改项目配置</div></div><div data-reveal=\"2\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#fffefa\" d=\"M18 20Q115 16 208 21l-1 117-188 1Z\"/>\n<path fill=\"#d5e8ff\" d=\"M18 20Q115 16 208 21v26L18 46Z\"/>\n<path stroke-width=\"7\" d=\"M33 33h1m13 0h1m13 0h1\"/>\n<path stroke=\"#537fb9\" stroke-width=\"7\" d=\"M41 67h44m-22 20h78m-78 19h36m-58 16h21\"/>\n<path stroke=\"#25997a\" stroke-width=\"7\" d=\"M102 67h44\"/>\n\n<path stroke-width=\"16\" d=\"M183 119l34 34\"/>\n<circle cx=\"156\" cy=\"92\" r=\"41\" fill=\"#ffda77\" fill-opacity=\".66\" stroke-width=\"6\"/>\n<path stroke=\"white\" stroke-width=\"6\" d=\"M133 85q6-15 20-17\"/></svg>\n            <strong><i>3</i>测一次实际操作</strong><div>只修右边，右边还报错吗？<br>旧图还在吗？</div></div><div data-reveal=\"3\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#d6e8fc\" d=\"M24 24q65-16 133-4l-2 70-67 4-35 25 6-26-38-4Z\"/>\n<path stroke-width=\"6\" d=\"M44 46h72m-72 21 45-2\"/>\n<path fill=\"#ffdf87\" d=\"M101 72q59-6 122-1l-3 62-23 1 5 22-32-22-72-2Z\"/>\n<path stroke=\"#176543\" stroke-width=\"7\" d=\"M142 102l13 13 25-29\"/></svg>\n            <strong><i>4</i>打开浏览器看</strong><div>字看得清吗？<br>有没有挡住图？</div></div></div><div class=\"w-strip\" data-reveal=\"1\"><a class=\"w-excerpt\" href=\"external/gsd/options.png\" title=\"放大查看这次对话\"><img src=\"external/gsd/options.png\" alt=\"选择直接运行 node --test，不在 package.json 加测试命令\"></a></div></div>",
      "steps": [
        "放在功能代码旁边",
        "为什么没选推荐项",
        "检查实际的状态变化",
        "留给人看的部分"
      ],
      "script": [
        "【操作提示｜回放｜22-21-53，第三组问题，看测试放在哪儿】\n\n我把测试放在功能代码旁边，以后改功能，能顺手找到对应的测试。",
        "【操作提示｜回放｜22-24-45 至 22-25-42，看推荐项和实际选择的第二项】\n\nGSD 推荐在 package.json 里加个测试命令。用起来是方便，不过这次我想少动项目配置。直接用 Node 自带的命令就能跑，所以选第二项。",
        "【操作提示｜回放｜22-29-17 至 22-30-38，看为什么选真实的 useDiff】\n\n只测刚才那个判断函数够吗？只修好右边，程序有没有清掉右边的错误，保留上次的结果？这得用项目里的 useDiff 来测。",
        "【操作提示｜回放｜22-32-37 至 22-33-27，对照自动检查和人工验收】\n\n该不该显示提示，程序能测。页面上到底有没有这行字，能不能看清，会不会挡住图，咱们还得打开浏览器看看。"
      ],
      "teaching": [],
      "source": "index.html#p17f",
      "seconds": 120
    },
    {
      "id": "p19",
      "segment": "讨论做法",
      "title": "换个 Agent，怎么知道刚才定了什么？",
      "label": "换个 Agent，怎么知道刚才定了什么",
      "lead": "打开 01-CONTEXT.md，先看定下的做法，再顺着引用找到规范和验收案例",
      "html": "<div class=\"wf62 ink62\"><div class=\"w-strip\" data-reveal=\"0\"><a class=\"w-excerpt\" href=\"external/gsd/context.png\" title=\"放大查看这次对话\"><img src=\"external/gsd/context.png\" alt=\"01-CONTEXT.md 已生成，等待审阅\"></a></div><div class=\"w-path w-short\" style=\"--count:3\"><div data-reveal=\"0\">\n            <svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#d6e8fc\" d=\"M24 24q65-16 133-4l-2 70-67 4-35 25 6-26-38-4Z\"/>\n<path stroke-width=\"6\" d=\"M44 46h72m-72 21 45-2\"/>\n<path fill=\"#ffdf87\" d=\"M101 72q59-6 122-1l-3 62-23 1 5 22-32-22-72-2Z\"/>\n<path stroke=\"#176543\" stroke-width=\"7\" d=\"M142 102l13 13 25-29\"/></svg>\n            <strong><i>1</i>记下讨论结果</strong><div><code>01-CONTEXT.md</code></div></div><div data-reveal=\"1\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<g transform=\"rotate(5 120 87)\">\n <path fill=\"#dcf4e9\" d=\"M58 24Q116 20 182 24l-2 133-123-2Z\"/>\n <path fill=\"#74c8aa\" d=\"M92 33V16h17q11-19 23 0h16v17Z\"/>\n <path stroke=\"#16815f\" stroke-width=\"6\" d=\"M74 62l7 7 15-19m-22 46 7 7 15-19m-22 46 7 7 15-19\"/>\n <path stroke=\"#68ab99\" stroke-width=\"6\" d=\"M110 62l54-2m-54 36h45m-45 33h49\"/>\n</g></svg>\n            <strong><i>2</i>对照刚才的选择</strong><div>左右分开报错，两边都对了才重算</div></div><div data-reveal=\"2\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<g transform=\"rotate(-6 116 86)\">\n <path fill=\"#bddafa\" d=\"M45 21L149 14l10 130-111 5Z\"/>\n <path fill=\"#fffefa\" d=\"M62 12Q112 9 153 13l23 22-2 117-110-2Z\"/>\n <path fill=\"#d1e5fa\" d=\"M153 13l-1 24 24-2\"/>\n <path stroke=\"#5082b8\" stroke-width=\"7\" d=\"M82 44l42-1M82 67h71m-71 19 58-1m-58 21h65m-65 18h36\"/>\n</g>\n<g transform=\"rotate(-38 163 111)\" stroke-width=\"14\">\n <path stroke=\"white\" d=\"M107 111h110\"/>\n <path stroke=\"#3877b4\" d=\"M147 94h-22a17 17 0 0 0 0 34h22m30 0h22a17 17 0 0 0 0-34h-22\"/>\n <path stroke=\"#19775e\" d=\"M141 111h44\"/>\n</g></svg>\n            <strong><i>3</i>查原文</strong><div>需求、验收案例和代码调查</div></div></div><div class=\"w-tip\" data-reveal=\"3\">审阅通过，请 GSD 提交讨论结果，先停在这里</div></div>",
      "steps": [
        "生成讨论记录",
        "看第 1 条和第 4 条",
        "找到原来的依据",
        "确认并提交"
      ],
      "script": [
        "【操作提示｜回放｜22-36-14 至 22-40-11，选第二项，生成后停下来审阅】\n\n换个 Agent 来排计划，它怎么知道咱们刚才选了什么？让 GSD 把决定写进 CONTEXT，咱们打开看看。",
        "【操作提示｜回放｜22-45-28 至 22-45-57，VS Code 里看 01-CONTEXT.md 的决定】\n\n第一条，左右两边的错误分开记。再往下，只有两边都改对了才重新比较。",
        "【操作提示｜回放｜22-47-01 至 22-49-31，看 Canonical References 下面的资料】\n\n这里还列出了原来的规范、验收案例和代码调查结果。换个 Agent，也能顺着这些文件查到咱们为什么这么定。",
        "【操作提示｜回放｜22-50-00 至 22-50-49，回到终端，停在请 Agent 提交的请求，接 p20】\n\n看过了，没问题。咱们让它提交这次的讨论结果，先停在这里。"
      ],
      "teaching": [],
      "source": "index.html#p19",
      "seconds": 120
    },
    {
      "id": "p20",
      "segment": "本节小结",
      "title": "用 GSD 接手已有项目，怎么做？",
      "label": "用 GSD 接手已有项目，怎么做",
      "lead": "从旧图提示的需求出发，更新规范、导入文档、商量做法。下一节再排任务、查遗漏",
      "html": "<div class=\"wf62 ink62\"><div class=\"w-recap\"><div><div class=\"w-path w-short w-done\" style=\"--count:4\"><div data-reveal=\"0\">\n            <svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<g transform=\"rotate(5 120 87)\">\n <path fill=\"#dcf4e9\" d=\"M58 24Q116 20 182 24l-2 133-123-2Z\"/>\n <path fill=\"#74c8aa\" d=\"M92 33V16h17q11-19 23 0h16v17Z\"/>\n <path stroke=\"#16815f\" stroke-width=\"6\" d=\"M74 62l7 7 15-19m-22 46 7 7 15-19m-22 46 7 7 15-19\"/>\n <path stroke=\"#68ab99\" stroke-width=\"6\" d=\"M110 62l54-2m-54 36h45m-45 33h49\"/>\n</g></svg>\n            <strong><i>1</i>明确需求</strong><div>什么时候该提示这是旧图？</div></div><div data-reveal=\"0\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<g transform=\"rotate(-6 116 86)\">\n <path fill=\"#bddafa\" d=\"M45 21L149 14l10 130-111 5Z\"/>\n <path fill=\"#fffefa\" d=\"M62 12Q112 9 153 13l23 22-2 117-110-2Z\"/>\n <path fill=\"#d1e5fa\" d=\"M153 13l-1 24 24-2\"/>\n <path stroke=\"#5082b8\" stroke-width=\"7\" d=\"M82 44l42-1M82 67h71m-71 19 58-1m-58 21h65m-65 18h36\"/>\n</g>\n<g transform=\"rotate(32 172 95)\">\n <path fill=\"#ffce68\" d=\"M161 33q10-6 21 0v103l-10 22-11-22Z\"/>\n <path fill=\"#ef9e88\" d=\"M161 50V33q10-6 21 0v17Z\"/>\n <path fill=\"#fff5d6\" d=\"M161 136h21l-10 22Z\"/>\n <path d=\"M172 58v76m-2 18h4\"/>\n</g></svg>\n            <strong><i>2</i>更新五层规范</strong><div>写入新规则和四个验收案例</div></div><div data-reveal=\"0\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#f7ba59\" d=\"M20 136l-5-104 74-3 19 17 111-2-6 96Z\"/>\n<path fill=\"#fff\" d=\"M46 115l5-87 116-12 25 15 6 76Z\"/>\n<path fill=\"#ffdf87\" d=\"M21 140l11-72 196-4-14 78Z\"/>\n<path stroke-width=\"5\" d=\"M100 84v36m0-14q35 0 35-22\"/>\n<g fill=\"white\"><circle cx=\"100\" cy=\"85\" r=\"6\"/><circle cx=\"100\" cy=\"122\" r=\"6\"/><circle cx=\"135\" cy=\"85\" r=\"6\"/></g></svg>\n            <strong><i>3</i>把规范导入 GSD</strong><div>五份都改了，选了四份导入</div></div><div data-reveal=\"0\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#d6e8fc\" d=\"M24 24q65-16 133-4l-2 70-67 4-35 25 6-26-38-4Z\"/>\n<path stroke-width=\"6\" d=\"M44 46h72m-72 21 45-2\"/>\n<path fill=\"#ffdf87\" d=\"M101 72q59-6 122-1l-3 62-23 1 5 22-32-22-72-2Z\"/>\n<path stroke=\"#176543\" stroke-width=\"7\" d=\"M142 102l13 13 25-29\"/></svg>\n            <strong><i>4</i>和 GSD 讨论细节</strong><div>怎么报错、怎么提示、怎么测</div></div></div><div class=\"w-pending\"><b>还没做</b>排任务、写测试、改功能</div></div><div data-reveal=\"1\"><h3>下次还用得上这四招</h3><div class=\"w-tips\"><div data-reveal=\"1\"><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#fffefa\" d=\"M18 20Q115 16 208 21l-1 117-188 1Z\"/>\n<path fill=\"#d5e8ff\" d=\"M18 20Q115 16 208 21v26L18 46Z\"/>\n<path stroke-width=\"7\" d=\"M33 33h1m13 0h1m13 0h1\"/>\n<path stroke=\"#537fb9\" stroke-width=\"7\" d=\"M41 67h44m-22 20h78m-78 19h36m-58 16h21\"/>\n<path stroke=\"#25997a\" stroke-width=\"7\" d=\"M102 67h44\"/>\n\n<path stroke-width=\"16\" d=\"M183 119l34 34\"/>\n<circle cx=\"156\" cy=\"92\" r=\"41\" fill=\"#ffda77\" fill-opacity=\".66\" stroke-width=\"6\"/>\n<path stroke=\"white\" stroke-width=\"6\" d=\"M133 85q6-15 20-17\"/></svg><div><strong>不知道从哪儿接着做？</strong><code>$gsd-onboard</code><div>查项目还缺什么，给出下一步建议</div></div></div><div data-reveal=\"1\"><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#f7ba59\" d=\"M20 136l-5-104 74-3 19 17 111-2-6 96Z\"/>\n<path fill=\"#fff\" d=\"M46 115l5-87 116-12 25 15 6 76Z\"/>\n<path fill=\"#ffdf87\" d=\"M21 140l11-72 196-4-14 78Z\"/>\n<path stroke-width=\"5\" d=\"M100 84v36m0-14q35 0 35-22\"/>\n<g fill=\"white\"><circle cx=\"100\" cy=\"85\" r=\"6\"/><circle cx=\"100\" cy=\"122\" r=\"6\"/><circle cx=\"135\" cy=\"85\" r=\"6\"/></g></svg><div><strong>文档互相引用，导入卡住了？</strong><code>--manifest</code><div>指定导入哪些文件，冲突时以哪份为准</div></div></div><div data-reveal=\"2\"><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#d6e8fc\" d=\"M24 24q65-16 133-4l-2 70-67 4-35 25 6-26-38-4Z\"/>\n<path stroke-width=\"6\" d=\"M44 46h72m-72 21 45-2\"/>\n<path fill=\"#ffdf87\" d=\"M101 72q59-6 122-1l-3 62-23 1 5 22-32-22-72-2Z\"/>\n<path stroke=\"#176543\" stroke-width=\"7\" d=\"M142 102l13 13 25-29\"/></svg><div><strong>需求定了，做法还没定？</strong><code>$gsd-discuss-phase 1</code><div>拿验收案例选方案，把决定写进 01-CONTEXT.md</div></div></div><div data-reveal=\"2\"><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#fffefa\" d=\"M18 20Q115 16 208 21l-1 117-188 1Z\"/>\n<path fill=\"#d5e8ff\" d=\"M18 20Q115 16 208 21v26L18 46Z\"/>\n<path stroke-width=\"7\" d=\"M33 33h1m13 0h1m13 0h1\"/>\n<path stroke=\"#537fb9\" stroke-width=\"7\" d=\"M41 67h44m-22 20h78m-78 19h36m-58 16h21\"/>\n<path stroke=\"#25997a\" stroke-width=\"7\" d=\"M102 67h44\"/>\n</svg><div><strong>推荐项一定要选吗？</strong><code>node --test</code><div>想少改配置，就直接跑测试，不改 package.json</div></div></div></div></div><div data-reveal=\"3\"><h3>假设第一次比较成功后，计划只测这两步</h3><div class=\"w-skip\"><div>\n    <div class=\"w-screen\">\n      <svg viewBox=\"0 0 400 180\" preserveAspectRatio=\"none\" aria-hidden=\"true\" fill=\"#fffef9\"\n           stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\">\n        <path d=\"M7 9Q205 3 392 8L395 171Q221 176 6 172Z\"/>\n        <path fill=\"#dbeaf9\" d=\"M7 9Q205 3 392 8l1 25L7 34Z\"/>\n        <path d=\"M23 21h1m13 0h1m13 0h1\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n        <path d=\"M8 109Q210 106 394 109M200 35v72\" stroke-width=\"1.6\"/>\n      </svg>\n      <div class=\"w-inputs\"><div>Before<br><span class=\"w-bad\">{　报错</span></div><div>After<br><span class=\"w-bad\">{　报错</span></div></div>\n      <div class=\"w-output\"><span class=\"w-old-result\">上次有效结果（当前输入无效）</span></div>\n    </div><strong>两边都输错</strong></div><div>\n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg><b>一起改对</b></div><div>\n    <div class=\"w-screen\">\n      <svg viewBox=\"0 0 400 180\" preserveAspectRatio=\"none\" aria-hidden=\"true\" fill=\"#fffef9\"\n           stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\">\n        <path d=\"M7 9Q205 3 392 8L395 171Q221 176 6 172Z\"/>\n        <path fill=\"#dbeaf9\" d=\"M7 9Q205 3 392 8l1 25L7 34Z\"/>\n        <path d=\"M23 21h1m13 0h1m13 0h1\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n        <path d=\"M8 109Q210 106 394 109M200 35v72\" stroke-width=\"1.6\"/>\n      </svg>\n      <div class=\"w-inputs\"><div>Before<br>{\"n\":2}</div><div>After<br>{\"n\":2}</div></div>\n      <div class=\"w-output\"><b>0 处变化</b>　旧图提示消失</div>\n    </div><strong>两边都修好，重新比较</strong></div></div><div class=\"w-tip\">如果只修好右边，提示就提前消失了，照这份计划能发现吗？</div><div class=\"w-next\">6.3　让 GSD 排任务，再对照验收案例检查计划</div></div></div></div>",
      "steps": [
        "这节课做了哪四件事",
        "查缺什么，选哪些文档",
        "拿验收案例和项目约束选方案",
        "计划能发现提示撤早了吗"
      ],
      "script": [
        "【操作提示｜接上讨论收尾的录屏，沿箭头回顾四步】\n\n咱们忙活了半天，究竟做了哪几件事？先说清楚，什么时候该提醒用户这是上一次有效比对的旧图。接着，把新要求和四个验收案例补进五层规范。然后我们再把更新后的五层规范文档导入 GSD，跟它商量怎么报错、怎么提示、怎么测，以及一系列具体、详细的任务细节。但具体的 task 还没有安排，测试和功能代码也都没动。",
        "【操作提示｜先看 onboard，再看 manifest】\n\n下次接手一个项目，不知道从哪儿开始，就跑一次 onboard。比如这回，它查到代码已经调查过了，就建议咱们先导入文档。\n\n七份文档一起导，碰上了循环引用。咱们没改原文，用 manifest 列了张清单，选出四份来导。说法有冲突的地方，这次以 SPEC 为准。",
        "【操作提示｜展开下面两项，指向 discuss-phase 和测试命令】\n\n用 discuss-phase 商量做法时，拿验收案例挑方案。比如，能不能只撤掉右边的报错？左右分开记，就好办了。\n\n推荐项也得看合不合适。GSD 建议改一下项目配置，加个测试命令。咱们想少动配置，直接用 Node 跑就够了。",
        "【操作提示｜切到假设的测试步骤，沿箭头看两个窗口，提问后停一拍】\n\n我们现在任务细节已经讨论完成了；假设已经比成功了一次，计划里只测两步。两边都输错，旧图提示出现。两边一起改对，重新比完，提示消失。\n\n要是只修好右边，提示就提前消失了，照这份计划能发现吗？\n\n下一节，咱们让 GSD 排出具体的开发task，再拿四个验收案例逐条对一遍。"
      ],
      "teaching": [],
      "source": "index.html#p20",
      "seconds": 120
    }
  ],
  "segments": [
    {
      "label": "说清需求",
      "seconds": 360
    },
    {
      "label": "准备计划",
      "seconds": 450
    },
    {
      "label": "接入规范",
      "seconds": 630
    },
    {
      "label": "讨论做法",
      "seconds": 480
    },
    {
      "label": "本节小结",
      "seconds": 120
    }
  ]
};
