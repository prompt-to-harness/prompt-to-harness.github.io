window.lesson = {
  "title": "怎样在当前仓库把 GSD 工作流建起来",
  "chapter": "第 6 章 · 社区 SDD",
  "section": "06.02",
  "summary": "输入错了，旧图还在。用四个例子说清页面该怎么变，再让 GSD 按原来的规范排任务。",
  "prep": [
    "在第 5 章的 JSON Crack 课程副本中确认当前提交、6.1 的调查记录和已有测试。核对生产代码没有改动。",
    "在 JSON Crack 根目录运行 pnpm dev:www，按终端地址打开 /diff。另开一个新页面演示第一次就输错的情况。演示错误时只留 {，不要清空两侧。",
    "p12、p13、p14、p15b 使用 CR-01 开发前的 6 张实测截图，点击局部图可看原图。第 1 至 5 张是连续操作，第 6 张从新页面开始。",
    "在编辑器里打开 .planning/codebase/ 的 TESTING.md、ARCHITECTURE.md，以及 packages/jsoncrack-react/scripts/check-diff.ts、apps/www/src/store/useDiff.ts。",
    "打开 docs/specs/ 下的五份文档。用 Node.js 24+，先运行 pnpm --filter jsoncrack-react build，再运行 node packages/jsoncrack-react/scripts/check-diff.ts。保留实际输出。",
    "p16 在 JSON Crack 项目中新开 Codex 对话，使用示例 Prompt 更新规范。GSD 导入和 p17 规划演示待补。导入前核对五份规范和要写入的文件。导入后检查原需求编号、第 1 阶段的计划和 CH06_QUALITY_REPORT.md 初稿。"
  ],
  "scenes": [
    {
      "id": "p11",
      "segment": "说清需求",
      "title": "怎样在当前仓库把 GSD 工作流建起来？",
      "label": "怎样在当前仓库把 GSD 工作流建起来",
      "lead": "从用户看到的旧图说起，定好验收条件，再让 GSD 根据原来的规范排任务",
      "html": "<div class=\"wf62 ink62\"><div class=\"w-path \" style=\"--count:3\"><div data-reveal=\"0\">\n            <svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#fffefa\" d=\"M18 20Q115 16 208 21l-1 117-188 1Z\"/>\n<path fill=\"#d5e8ff\" d=\"M18 20Q115 16 208 21v26L18 46Z\"/>\n<path stroke-width=\"7\" d=\"M33 33h1m13 0h1m13 0h1\"/>\n<path stroke=\"#537fb9\" stroke-width=\"7\" d=\"M41 67h44m-22 20h78m-78 19h36m-58 16h21\"/>\n<path stroke=\"#25997a\" stroke-width=\"7\" d=\"M102 67h44\"/>\n\n<path stroke-width=\"16\" d=\"M183 119l34 34\"/>\n<circle cx=\"156\" cy=\"92\" r=\"41\" fill=\"#ffda77\" fill-opacity=\".66\" stroke-width=\"6\"/>\n<path stroke=\"white\" stroke-width=\"6\" d=\"M133 85q6-15 20-17\"/></svg>\n            <strong><i>1</i>找问题</strong><div>用户看得出这是旧图吗？</div></div><div data-reveal=\"1\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<g transform=\"rotate(5 120 87)\">\n <path fill=\"#dcf4e9\" d=\"M58 24Q116 20 182 24l-2 133-123-2Z\"/>\n <path fill=\"#74c8aa\" d=\"M92 33V16h17q11-19 23 0h16v17Z\"/>\n <path stroke=\"#16815f\" stroke-width=\"6\" d=\"M74 62l7 7 15-19m-22 46 7 7 15-19m-22 46 7 7 15-19\"/>\n <path stroke=\"#68ab99\" stroke-width=\"6\" d=\"M110 62l54-2m-54 36h45m-45 33h49\"/>\n</g></svg>\n            <strong><i>2</i>定验收条件</strong><div>提示什么时候该消失？</div></div><div data-reveal=\"2\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path stroke-dasharray=\"6 6\" d=\"M54 39H22v86h55m93-90h46v90h-44\"/>\n<path fill=\"#cfe5fb\" d=\"M36 12l70 3-2 56-70-4Z\"/>\n<path fill=\"#ffe398\" d=\"M134 18l69-6 4 53-68 6Z\"/>\n<path fill=\"#bfe9d7\" d=\"M84 96l73 2-1 57-76-3Z\"/>\n<path d=\"M47 31l23 1M47 46l44 3m59-15 26-3m-24 18 39-4m-94 68h22m-23 17h42\" stroke-width=\"5\"/>\n<path fill=\"#f09980\" d=\"M57 9l32 1v12l-34-2Zm95 1 29-4 2 11-29 5Zm-50 80h34v12h-34Z\"/>\n</svg>\n            <strong><i>3</i>让 GSD 排任务</strong><div>先测什么，再改什么？</div></div></div><div class=\"w-tip\" data-reveal=\"2\">这节课写需求、排计划，先不改代码</div></div>",
      "steps": [
        "接着上节的调查",
        "定验收条件",
        "安排任务"
      ],
      "script": [
        "【操作提示｜指向放大镜，回到上一节暂停的地方】\n\n上节课，咱们运行 onboard，GSD 让我们先做 mapping 调查查项目里的代码。现在四个 mapper 输出的七份调查文档都齐了，接下来我们要看如何在本地搭建 gsd 工作流？",
        "【操作提示｜展开验收清单】\n\n还记得那张旧图吗？咱们想给它加句提示。提示什么时候出现，什么时候消失，得先想清楚。",
        "【操作提示｜展开任务便签和底部说明，切到浏览器的 /diff】\n\n今天先把要求写清楚，让 GSD 排好任务，代码留到后面再改。咱们先试一次。"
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
        "【操作提示｜在 /diff 输入 {\"n\":1} 和 {\"n\":2}，等比较完成，指向差异数】\n\n左边的 n 是 1，右边是 2。比完了，有一处变化。",
        "【操作提示｜把 After 删到只剩 {，等报错后依次指向右侧和下面的图】\n\n我把右边删到只剩一个左花括号。右边报错了，下面怎么还写着一处变化？",
        "【操作提示｜切回 p12，对照两张截图里的 1 difference，再点出“上一次”】\n\n右边的 JSON 没写完，程序没法比，页面上留的还是上一次的图。第一次用这个功能的人，能看出来吗？",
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
        "【操作提示｜切到新页面首次输入错误的截图，指向 Nothing to compare yet】\n\n最后，另开一个页面，第一次就输错。一次都没比成功，哪来的旧图？这时只报错就行。我们把期望得到的现象搞清楚了，接下来我们来看下基于我们期望的目标，哪些地方需要补测试，哪些地方需要改功能。"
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
        "【操作提示｜看第一行。对照 TESTING.md 和 check-diff.ts，定位 AC-03 的 /user/age 和 actual.status】\n\n还记得上节课那个年龄的例子吗？脚本只看年龄有没有标成 changed。哪怕把 20 和 21 记反了，这一项照样能过。前后两个数也得查。",
        "【操作提示｜看第二行。对照 ARCHITECTURE.md 和 useDiff.ts 的 compare 函数】\n\n输错以后保留旧图，原来就做到了。以前靠人打开页面看，这次补个测试，自动查上次的结果还在不在。",
        "【操作提示｜展开第三行和右侧截图，指出只有左侧报错，再在 useDiff.ts 里指向 Before 报错后的 return】\n\n再看两边都输错的情况。程序先检查左边，一出错就返回了。右边呢？还没查。要让两边都报错，这段代码就得改。",
        "【操作提示｜切回 p14，展开最后一行，指左侧虚线下的两项改动】\n\n加上刚才说的旧图提示，这次有两处要改。咱们把它们记到哪儿？"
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
        "【操作提示｜在 JSON Crack 根目录展示 node packages/jsoncrack-react/scripts/check-diff.ts 的实际输出，回到 p15a】\n\n第五章的 check-diff 继续用。它已经能查年龄有没有变，咱们再补上前后两个数的检查。",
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
      "segment": "安排任务",
      "title": "怎样让 GSD 根据已有规范排任务？",
      "label": "怎样让 GSD 根据已有规范排任务",
      "lead": "先让 GSD 读已有的规范，检查还缺哪些资料。然后定好范围，排出先后顺序",
      "html": "<div class=\"wf62 ink62\"><div class=\"w-path w-compact\" style=\"--count:5\"><div data-reveal=\"0\">\n            <svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#fffefa\" d=\"M18 20Q115 16 208 21l-1 117-188 1Z\"/>\n<path fill=\"#d5e8ff\" d=\"M18 20Q115 16 208 21v26L18 46Z\"/>\n<path stroke-width=\"7\" d=\"M33 33h1m13 0h1m13 0h1\"/>\n<path stroke=\"#537fb9\" stroke-width=\"7\" d=\"M41 67h44m-22 20h78m-78 19h36m-58 16h21\"/>\n<path stroke=\"#25997a\" stroke-width=\"7\" d=\"M102 67h44\"/>\n\n<path stroke-width=\"16\" d=\"M183 119l34 34\"/>\n<circle cx=\"156\" cy=\"92\" r=\"41\" fill=\"#ffda77\" fill-opacity=\".66\" stroke-width=\"6\"/>\n<path stroke=\"white\" stroke-width=\"6\" d=\"M133 85q6-15 20-17\"/></svg>\n            <strong><i>1</i>看还缺什么</strong><div><code>$gsd-onboard</code></div></div><div data-reveal=\"1\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#f7ba59\" d=\"M20 136l-5-104 74-3 19 17 111-2-6 96Z\"/>\n<path fill=\"#fff\" d=\"M46 115l5-87 116-12 25 15 6 76Z\"/>\n<path fill=\"#ffdf87\" d=\"M21 140l11-72 196-4-14 78Z\"/>\n<path stroke-width=\"5\" d=\"M100 84v36m0-14q35 0 35-22\"/>\n<g fill=\"white\"><circle cx=\"100\" cy=\"85\" r=\"6\"/><circle cx=\"100\" cy=\"122\" r=\"6\"/><circle cx=\"135\" cy=\"85\" r=\"6\"/></g></svg>\n            <strong><i>2</i>导入规范</strong><div><code>$gsd-ingest-docs</code></div></div><div data-reveal=\"2\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<g transform=\"rotate(5 120 87)\">\n <path fill=\"#dcf4e9\" d=\"M58 24Q116 20 182 24l-2 133-123-2Z\"/>\n <path fill=\"#74c8aa\" d=\"M92 33V16h17q11-19 23 0h16v17Z\"/>\n <path stroke=\"#16815f\" stroke-width=\"6\" d=\"M74 62l7 7 15-19m-22 46 7 7 15-19m-22 46 7 7 15-19\"/>\n <path stroke=\"#68ab99\" stroke-width=\"6\" d=\"M110 62l54-2m-54 36h45m-45 33h49\"/>\n</g></svg>\n            <strong><i>3</i>再查一次</strong><div><code>$gsd-onboard</code></div></div><div data-reveal=\"3\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#d6e8fc\" d=\"M24 24q65-16 133-4l-2 70-67 4-35 25 6-26-38-4Z\"/>\n<path stroke-width=\"6\" d=\"M44 46h72m-72 21 45-2\"/>\n<path fill=\"#ffdf87\" d=\"M101 72q59-6 122-1l-3 62-23 1 5 22-32-22-72-2Z\"/>\n<path stroke=\"#176543\" stroke-width=\"7\" d=\"M142 102l13 13 25-29\"/></svg>\n            <strong><i>4</i>定好范围</strong><div><code>$gsd-discuss-phase 1</code></div></div><div data-reveal=\"4\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path stroke-dasharray=\"6 6\" d=\"M54 39H22v86h55m93-90h46v90h-44\"/>\n<path fill=\"#cfe5fb\" d=\"M36 12l70 3-2 56-70-4Z\"/>\n<path fill=\"#ffe398\" d=\"M134 18l69-6 4 53-68 6Z\"/>\n<path fill=\"#bfe9d7\" d=\"M84 96l73 2-1 57-76-3Z\"/>\n<path d=\"M47 31l23 1M47 46l44 3m59-15 26-3m-24 18 39-4m-94 68h22m-23 17h42\" stroke-width=\"5\"/>\n<path fill=\"#f09980\" d=\"M57 9l32 1v12l-34-2Zm95 1 29-4 2 11-29 5Zm-50 80h34v12h-34Z\"/>\n</svg>\n            <strong><i>5</i>排出任务</strong><div><code>$gsd-plan-phase 1</code></div></div></div><div class=\"w-caption\" data-reveal=\"2\"><span>需求写在 <code>docs/specs/</code></span>　 <span>计划和进度记在 <code>.planning/</code></span></div><div class=\"w-tip\" data-reveal=\"4\">补漏掉的测试 → 先写新测试，再改功能 → 打开浏览器复查</div></div>",
      "steps": [
        "继续接入",
        "确认输入文档",
        "检查接入结果",
        "商量范围",
        "排好顺序"
      ],
      "script": [
        "【操作提示｜指向第一个 onboard】\n\n回到上节课停下来的地方。再跑一次 onboard，看项目还缺什么。",
        "【操作提示｜展开 ingest-docs】\n\n用 ingest-docs 导入规范。先看清它选了哪些文件，咱们只选刚才那五份。",
        "【操作提示｜展开第二个 onboard 和两个目录】\n\n导入以后，再跑一次 onboard，看看项目接好了没有。原来的要求还在 docs/specs 里。要看计划和进度，就去 .planning 找。",
        "【操作提示｜展开 discuss-phase，确认第 1 阶段对应 CR-01】\n\n接着用 discuss-phase 商量这次改到哪儿。要加旧图提示，也要让两边分别报错。怎么算差异，不用动。",
        "【操作提示｜展开 plan-phase 和底部的任务顺序，转到 p16】\n\n最后用 plan-phase 排任务。咱们最多排三项。先补原来漏掉的测试，再给新要求写测试、改代码，最后打开浏览器复查。导入之前，先把刚才定下来的要求写进文档。"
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
      "segment": "安排任务",
      "title": "需求变了，怎么写 Prompt 更新五份规范？",
      "label": "需求变了，怎么写 Prompt 更新五份规范",
      "lead": "这份 Prompt 分三步写，共七段。先交代目标和现状，再用例子讲清新要求，最后说清能改哪些文件、改完交给谁看",
      "html": "<div class=\"wf62 ink62\"><div class=\"w-path w-writing\" style=\"--count:3\"><div data-reveal=\"0\">\n            <svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<g transform=\"rotate(-6 116 86)\">\n <path fill=\"#bddafa\" d=\"M45 21L149 14l10 130-111 5Z\"/>\n <path fill=\"#fffefa\" d=\"M62 12Q112 9 153 13l23 22-2 117-110-2Z\"/>\n <path fill=\"#d1e5fa\" d=\"M153 13l-1 24 24-2\"/>\n <path stroke=\"#5082b8\" stroke-width=\"7\" d=\"M82 44l42-1M82 67h71m-71 19 58-1m-58 21h65m-65 18h36\"/>\n</g>\n<g transform=\"rotate(32 172 95)\">\n <path fill=\"#ffce68\" d=\"M161 33q10-6 21 0v103l-10 22-11-22Z\"/>\n <path fill=\"#ef9e88\" d=\"M161 50V33q10-6 21 0v17Z\"/>\n <path fill=\"#fff5d6\" d=\"M161 136h21l-10 22Z\"/>\n <path d=\"M172 58v76m-2 18h4\"/>\n</g></svg>\n            <strong><i>1</i>先说要做什么</strong><div><b>目标</b><span>把 CR-01 写进五份规范</span><b>背景</b><span>输错后看不出图是哪次的</span></div></div><div data-reveal=\"1\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<g transform=\"rotate(5 120 87)\">\n <path fill=\"#dcf4e9\" d=\"M58 24Q116 20 182 24l-2 133-123-2Z\"/>\n <path fill=\"#74c8aa\" d=\"M92 33V16h17q11-19 23 0h16v17Z\"/>\n <path stroke=\"#16815f\" stroke-width=\"6\" d=\"M74 62l7 7 15-19m-22 46 7 7 15-19m-22 46 7 7 15-19\"/>\n <path stroke=\"#68ab99\" stroke-width=\"6\" d=\"M110 62l54-2m-54 36h45m-45 33h49\"/>\n</g></svg>\n            <strong><i>2</i>用例子讲清新要求</strong><div><b>新增需求</b><span>给旧图加提示</span><b>验收案例</b><span>只修好右边，提示还在</span><b>验证方案</b><span>写测试，再用浏览器试</span></div></div><div data-reveal=\"2\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#fffefa\" d=\"M18 20Q115 16 208 21l-1 117-188 1Z\"/>\n<path fill=\"#d5e8ff\" d=\"M18 20Q115 16 208 21v26L18 46Z\"/>\n<path stroke-width=\"7\" d=\"M33 33h1m13 0h1m13 0h1\"/>\n<path stroke=\"#537fb9\" stroke-width=\"7\" d=\"M41 67h44m-22 20h78m-78 19h36m-58 16h21\"/>\n<path stroke=\"#25997a\" stroke-width=\"7\" d=\"M102 67h44\"/>\n\n<path stroke-width=\"16\" d=\"M183 119l34 34\"/>\n<circle cx=\"156\" cy=\"92\" r=\"41\" fill=\"#ffda77\" fill-opacity=\".66\" stroke-width=\"6\"/>\n<path stroke=\"white\" stroke-width=\"6\" d=\"M133 85q6-15 20-17\"/></svg>\n            <strong><i>3</i>说清做到哪儿就停</strong><div><b>本次修改范围</b><span>只改文档，不改代码</span><b>完成标准</b><span>列出改动，等我审阅</span></div></div></div><details class=\"p-pop\"><summary>查看示例 Prompt</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>更新五份规范 · CR-01</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div class=\"p-term w-reader\" data-copy=\"【目标】\n\n为已有的 JSON Diff 功能增加一次需求变更 CR-01，\n更新现有规范文档，为后续使用 GSD 安排开发和测试做准备。\n\n【背景】\n\n请阅读 docs/specs/ 下的五份规范文档、\n.planning/codebase/ 下的调查结果，并对照实际源码。\n\n我已经通过浏览器验证了当前行为：\n\n1. 输入非法时会保留上一次有效比较结果，\n   但没有明确说明这是旧结果。\n2. 两侧同时输入非法 JSON 时，只提示 Before 出错。\n3. 两侧恢复合法后，可以正常重新比较。\n4. 首次输入错误时，页面显示空状态。\n\n【新增需求 CR-01】\n\n已有有效比较结果且当前输入非法时，\n在结果区域显示“上次有效结果（当前输入无效）”。\n\n每个输入侧分别反馈自己的错误。\n两侧恢复合法并完成重新比较后，移除旧结果提示。\n\n【验收案例】\n\nAC-CR01-1\n成功比较 {&quot;n&quot;:1} 和 {&quot;n&quot;:2} 后，将 After 改成 {。\n保留旧图和原摘要，显示 After 错误及旧结果提示。\n\nAC-CR01-2\n接着将 Before 也改成 {，两侧分别报错。\n随后只将 After 恢复为 {&quot;n&quot;:2}。\nBefore 错误、旧图、原摘要和旧结果提示继续保留。\n\nAC-CR01-3\n接着将 Before 恢复为 {&quot;n&quot;:2}。\n重新比较完成后，差异归零，错误和旧结果提示消失。\n\nAC-CR01-4\n打开全新页面，Before 输入 {&quot;n&quot;:1}，After 输入 {。\n显示 After 错误和空状态，不显示旧图及旧结果提示。\n\n前三个案例连续操作，第四个案例独立执行。\n\n【验证方案】\n\n后续实施阶段使用 Node.js 24+ 内置的 node:test 和\nnode:assert 补充自动化测试，允许新增必要的测试文件，\n不引入第三方依赖。\n\n计划覆盖：\n- AC-03 中年龄从 20 变为 21 的具体数值\n- 非法输入时保留已有结果\n- 双侧错误及逐侧恢复\n- 旧结果提示的显示与消失条件\n\n保留已有 check-diff、lint、build，\n同时安排浏览器回归和人工验收。\n\n【本次修改范围】\n\nBRIEF.md：补充变更原因。\nSPEC.md：新增 REQ-CR01。\nACCEPTANCE.md：新增上述四个验收案例。\nPLAN.md：补充变更范围和验证方案。\nTASKS.md：补充需求、验收与后续任务的对应关系。\n\n保留已有需求、验收编号和历史任务。\n不改变比较算法、计数、筛选、节点上限及隐私要求。\n具体开发任务留给后续 GSD 规划。\n\n本次只修改上述五份规范文档。\n不修改生产代码、测试代码、依赖和 .planning/。\n不执行 GSD 命令，不提交 Git。\n\n【完成标准】\n\n检查五份文档的一致性，区分原有需求与新增需求。\n列出修改内容、已有行为、新增行为及潜在冲突。\n完成后停止，等待我审阅。\"><nav aria-label=\"Prompt 目录\"><button type=\"button\"><span>01</span>目标</button><button type=\"button\"><span>02</span>背景</button><button type=\"button\"><span>03</span>新增需求 CR-01</button><button type=\"button\"><span>04</span>验收案例</button><button type=\"button\"><span>05</span>验证方案</button><button type=\"button\"><span>06</span>本次修改范围</button><button type=\"button\"><span>07</span>完成标准</button></nav><blockquote data-quote=\"CR-01 示例 Prompt\" class=\"w-prompt-text\" tabindex=\"0\"><section><h3>目标</h3><p>为已有的 JSON Diff 功能增加一次需求变更 CR-01，更新现有规范文档，为后续使用 GSD 安排开发和测试做准备。</p></section><section><h3>背景</h3><p>请阅读 docs/specs/ 下的五份规范文档、<br>.planning/codebase/ 下的调查结果，并对照实际源码。</p><p>我已经通过浏览器验证了当前行为：</p><ol><li>输入非法时会保留上一次有效比较结果，\n   但没有明确说明这是旧结果。</li><li>两侧同时输入非法 JSON 时，只提示 Before 出错。</li><li>两侧恢复合法后，可以正常重新比较。</li><li>首次输入错误时，页面显示空状态。</li></ol></section><section><h3>新增需求 CR-01</h3><p>已有有效比较结果且当前输入非法时，在结果区域显示“上次有效结果（当前输入无效）”。</p><p>每个输入侧分别反馈自己的错误。<br>两侧恢复合法并完成重新比较后，移除旧结果提示。</p></section><section><h3>验收案例</h3><div class=\"w-case-row\"><code>AC-CR01-1</code><div>成功比较 {&quot;n&quot;:1} 和 {&quot;n&quot;:2} 后，将 After 改成 {。<br>保留旧图和原摘要，显示 After 错误及旧结果提示。</div></div><div class=\"w-case-row\"><code>AC-CR01-2</code><div>接着将 Before 也改成 {，两侧分别报错。<br>随后只将 After 恢复为 {&quot;n&quot;:2}。<br>Before 错误、旧图、原摘要和旧结果提示继续保留。</div></div><div class=\"w-case-row\"><code>AC-CR01-3</code><div>接着将 Before 恢复为 {&quot;n&quot;:2}。<br>重新比较完成后，差异归零，错误和旧结果提示消失。</div></div><div class=\"w-case-row\"><code>AC-CR01-4</code><div>打开全新页面，Before 输入 {&quot;n&quot;:1}，After 输入 {。<br>显示 After 错误和空状态，不显示旧图及旧结果提示。</div></div><p>前三个案例连续操作，第四个案例独立执行。</p></section><section><h3>验证方案</h3><p>后续实施阶段使用 Node.js 24+ 内置的 node:test 和 node:assert 补充自动化测试，允许新增必要的测试文件，不引入第三方依赖。</p><p>计划覆盖：</p><ul><li>AC-03 中年龄从 20 变为 21 的具体数值</li><li>非法输入时保留已有结果</li><li>双侧错误及逐侧恢复</li><li>旧结果提示的显示与消失条件</li></ul><p>保留已有 check-diff、lint、build，同时安排浏览器回归和人工验收。</p></section><section><h3>本次修改范围</h3><dl><dt><code>BRIEF.md</code></dt><dd>补充变更原因。</dd><dt><code>SPEC.md</code></dt><dd>新增 REQ-CR01。</dd><dt><code>ACCEPTANCE.md</code></dt><dd>新增上述四个验收案例。</dd><dt><code>PLAN.md</code></dt><dd>补充变更范围和验证方案。</dd><dt><code>TASKS.md</code></dt><dd>补充需求、验收与后续任务的对应关系。</dd></dl><p>保留已有需求、验收编号和历史任务。<br>不改变比较算法、计数、筛选、节点上限及隐私要求。<br>具体开发任务留给后续 GSD 规划。</p><p>本次只修改上述五份规范文档。<br>不修改生产代码、测试代码、依赖和 .planning/。<br>不执行 GSD 命令，不提交 Git。</p></section><section><h3>完成标准</h3><p>检查五份文档的一致性，区分原有需求与新增需求。<br>列出修改内容、已有行为、新增行为及潜在冲突。<br>完成后停止，等待我审阅。</p></section></blockquote></div></div></details></div>",
      "steps": [
        "目标和背景",
        "新增需求、验收案例和验证方案",
        "本次修改范围和完成标准"
      ],
      "script": [
        "【操作提示｜指向左边的目标和背景】\n\n怎么让 Codex 把新需求写进原来的五份规范？这份 Prompt 有七段，咱们分三步写。\n\n先写目标，请它把 CR-01 补进五份文档。再交代背景，让它看原来的规范和调查结果。比如，输错了，图还在，可用户看不出这是上次的结果。",
        "【操作提示｜展开中间三段，依次指向新增需求、验收案例和验证方案】\n\n接着写新要求。光说“给旧图加个提示”，Codex 怎么知道什么时候能撤？举个例子，两边都输错了，只修好右边，提示还得留着。\n\n这就写出了一条验收案例。再补上怎么测，先用程序查提示该不该显示，再打开浏览器，照这个顺序试一遍。",
        "【操作提示｜展开右边两段，点开“查看示例 Prompt”，从目录跳到“本次修改范围”和“完成标准”，讲完点“复制”】\n\n最后写清楚，这次只改哪几个文件。比如，规则写进 SPEC，四个例子写进 ACCEPTANCE。测试怎么做，先写进计划，代码先别动。\n\n改完要交什么？让它列出改了哪些地方，跟原来的要求有没有冲突，然后停下来，等咱们看。\n\n【切换｜Codex，在 JSON Crack 项目中新开对话，粘贴全文并发送】\n\n我们切到一个新开的 session，我这边已经提前跑完了，咱们核对五份文档和四个案例。确认没问题之后，就按照前面我们讨论过的，把更新后的规范文档交给 GSD。"
      ],
      "teaching": [],
      "source": "index.html#p16",
      "seconds": 90
    },
    {
      "id": "p17",
      "segment": "安排任务",
      "title": "GSD 会怎样安排这次修改？",
      "label": "GSD 会怎样安排这次修改",
      "lead": "",
      "html": "<div class=\"wf62 ink62\"><div data-reveal=\"0\"></div></div>",
      "steps": [
        "实操"
      ],
      "script": [
        "【操作提示｜停留在课件 p17】\n\nGSD 会怎样安排这次修改？"
      ],
      "teaching": [],
      "source": "index.html#p17",
      "seconds": 30
    },
    {
      "id": "p19",
      "segment": "检查计划",
      "title": "计划和原需求不一样，听谁的？",
      "label": "计划和原需求不一样，听谁的",
      "lead": "以确认过的需求为准。先改计划，别让计划改了需求",
      "html": "<div class=\"wf62 ink62\"><div class=\"w-path \" style=\"--count:2\"><div data-reveal=\"0\">\n            \n    <div class=\"w-screen\">\n      <svg viewBox=\"0 0 400 180\" preserveAspectRatio=\"none\" aria-hidden=\"true\" fill=\"#fffef9\"\n           stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\">\n        <path d=\"M7 9Q205 3 392 8L395 171Q221 176 6 172Z\"/>\n        <path fill=\"#dbeaf9\" d=\"M7 9Q205 3 392 8l1 25L7 34Z\"/>\n        <path d=\"M23 21h1m13 0h1m13 0h1\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n        <path d=\"M8 109Q210 106 394 109M200 35v72\" stroke-width=\"1.6\"/>\n      </svg>\n      <span class=\"w-case\"></span>\n      <div class=\"w-inputs\"><div class=\"\">Before<br>{\"n\":1}</div>\n        <div class=\"w-bad\">After<br>{ 报错</div></div>\n      <div class=\"w-output\"><span class=\"w-n\">n　1 → 2</span>　1 处变化</div>\n    </div>\n            <strong><i>1</i>原需求</strong><div>输入出错，<b>保留</b>上次的比较图</div></div><div data-reveal=\"1\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>\n    <div class=\"w-screen\">\n      <svg viewBox=\"0 0 400 180\" preserveAspectRatio=\"none\" aria-hidden=\"true\" fill=\"#fffef9\"\n           stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\">\n        <path d=\"M7 9Q205 3 392 8L395 171Q221 176 6 172Z\"/>\n        <path fill=\"#dbeaf9\" d=\"M7 9Q205 3 392 8l1 25L7 34Z\"/>\n        <path d=\"M23 21h1m13 0h1m13 0h1\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n        <path d=\"M8 109Q210 106 394 109M200 35v72\" stroke-width=\"1.6\"/>\n      </svg>\n      <span class=\"w-case\"></span>\n      <div class=\"w-inputs\"><div class=\"\">Before<br>{\"n\":1}</div>\n        <div class=\"w-bad\">After<br>{ 报错</div></div>\n      <div class=\"w-output\"><span class=\"w-bad\">没有结果</span></div>\n    </div>\n            <strong><i>2</i>假设计划这样写</strong><div>输入出错，<del>清空比较图</del></div></div></div><div class=\"w-tip\" data-reveal=\"2\">改计划：<b>保留旧图，再加上提示</b></div></div>",
      "steps": [
        "对照需求",
        "假设写成清空",
        "改计划"
      ],
      "script": [
        "【操作提示｜指左图，回到原来的验收要求】\n\n先拿一条老要求检查计划。输入出错，用户还得能看到上一次的图。",
        "【操作提示｜展开右边的假设，指向空白结果】\n\n假如计划写的是一出错就清空，用户倒是不会认错了，可他想对照的图也没了。",
        "【操作提示｜展开修改建议】\n\n这时就让 GSD 改计划。把图留着，在旁边说明这是上次的结果。"
      ],
      "teaching": [],
      "source": "index.html#p19",
      "seconds": 90
    },
    {
      "id": "p20",
      "segment": "检查计划",
      "title": "每条验收要求，都有任务负责吗？",
      "label": "每条验收要求，都有任务负责吗",
      "lead": "拿第二条验收去找任务，看计划里有没有检查只修好右边这一步",
      "html": "<div class=\"wf62 ink62\"><div class=\"w-path \" style=\"--count:3\"><div data-reveal=\"0\">\n            <svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<g transform=\"rotate(5 120 87)\">\n <path fill=\"#dcf4e9\" d=\"M58 24Q116 20 182 24l-2 133-123-2Z\"/>\n <path fill=\"#74c8aa\" d=\"M92 33V16h17q11-19 23 0h16v17Z\"/>\n <path stroke=\"#16815f\" stroke-width=\"6\" d=\"M74 62l7 7 15-19m-22 46 7 7 15-19m-22 46 7 7 15-19\"/>\n <path stroke=\"#68ab99\" stroke-width=\"6\" d=\"M110 62l54-2m-54 36h45m-45 33h49\"/>\n</g></svg>\n            <strong><i>1</i>AC-CR01-2</strong><div>只修好右边，提示还在</div></div><div data-reveal=\"1\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>\n    <div class=\"w-screen\">\n      <svg viewBox=\"0 0 400 180\" preserveAspectRatio=\"none\" aria-hidden=\"true\" fill=\"#fffef9\"\n           stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\">\n        <path d=\"M7 9Q205 3 392 8L395 171Q221 176 6 172Z\"/>\n        <path fill=\"#dbeaf9\" d=\"M7 9Q205 3 392 8l1 25L7 34Z\"/>\n        <path d=\"M23 21h1m13 0h1m13 0h1\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n        <path d=\"M8 109Q210 106 394 109M200 35v72\" stroke-width=\"1.6\"/>\n      </svg>\n      <span class=\"w-case\"></span>\n      <div class=\"w-inputs\"><div class=\"w-bad\">Before<br>{ 报错</div>\n        <div class=\"\">After<br>{\"n\":2}</div></div>\n      <div class=\"w-output\"><span class=\"w-n\">n　1 → 2</span>　1 处变化</div>\n    </div>\n            <strong><i>2</i>怎么检查</strong><div>保留 Before 的错误，修好 After</div></div><div data-reveal=\"2\">\n            \n<svg class=\"w-arrow\" viewBox=\"0 0 100 50\" aria-hidden=\"true\">\n <path d=\"M5 35Q49 1 94 26M78 7l16 19-24 6\" fill=\"none\" stroke=\"currentColor\"\n       stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg><svg class=\"w-art\" viewBox=\"0 0 240 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#354960\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#fffefa\" d=\"M18 20Q115 16 208 21l-1 117-188 1Z\"/>\n<path fill=\"#d5e8ff\" d=\"M18 20Q115 16 208 21v26L18 46Z\"/>\n<path stroke-width=\"7\" d=\"M33 33h1m13 0h1m13 0h1\"/>\n<path stroke=\"#537fb9\" stroke-width=\"7\" d=\"M41 67h44m-22 20h78m-78 19h36m-58 16h21\"/>\n<path stroke=\"#25997a\" stroke-width=\"7\" d=\"M102 67h44\"/>\n\n<g transform=\"rotate(32 172 95)\">\n <path fill=\"#ffce68\" d=\"M161 33q10-6 21 0v103l-10 22-11-22Z\"/>\n <path fill=\"#ef9e88\" d=\"M161 50V33q10-6 21 0v17Z\"/>\n <path fill=\"#fff5d6\" d=\"M161 136h21l-10 22Z\"/>\n <path d=\"M172 58v76m-2 18h4\"/>\n</g></svg>\n            <strong><i>3</i>哪项任务负责</strong><div>去计划里找这一步</div></div></div><div class=\"w-caption\" data-reveal=\"3\">6.3 先检查计划　→　6.4 再改代码、看实际效果</div></div>",
      "steps": [
        "拿第二条验收举例",
        "对应实际操作",
        "找到负责的任务",
        "交给下一节"
      ],
      "script": [
        "【操作提示｜指向 AC-CR01-2】\n\n再看第二条验收。两边都错了，只修好右边，提示还得留着。",
        "【操作提示｜展开中间的输入框，指向 Before 的红字】\n\n要是测试一下子把两边都改对了，就算通过，也没查到这一步。",
        "【操作提示｜展开右边的任务，指向计划里要找的内容】\n\n所以我会在质量报告里，把这条要求、怎么测、哪项任务负责，写在同一行。找不到对应的任务，就先标出来。",
        "【操作提示｜展开底部，接到 6.3】\n\n下一节，咱们拿这张表对照计划，看看还有没有漏掉的地方。等计划看过了，才动手改代码。"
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
      "label": "安排任务",
      "seconds": 270
    },
    {
      "label": "检查计划",
      "seconds": 210
    }
  ]
};
