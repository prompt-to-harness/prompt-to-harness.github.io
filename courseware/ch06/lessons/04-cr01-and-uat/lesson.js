window.lesson = {
  "title": "用核验过的流程完成 CR-01 与人工验收",
  "chapter": "第 6 章 · 社区 SDD",
  "section": "06.04",
  "summary": "给旧图加一句提示，先看测试能否发现漏掉的提示，再亲手试试会不会看错。",
  "prep": [
    "接续 6.3 检查过的 GSD 计划，对照 docs/specs/ 中的 CR-01 和四个验收案例。先确认原版是否已有同样意思的提示。",
    "沿用 Node.js 24+ 内置 node:test 和 node:assert，不加依赖。核对现有 lint、构建和浏览器检查，记录实际运行的项目。",
    "实操后再补 p34、p35、p37 的画面和讲稿。人工验收时另查键盘操作、360×800 窄屏、控制台和网络请求。"
  ],
  "scenes": [
    {
      "id": "p32",
      "segment": "先写测试",
      "label": "工作流检查完了，接下来做什么",
      "title": "工作流检查完了，接下来做什么？",
      "lead": "按 GSD 的计划，给旧图加一句提示，再亲手验收",
      "html": "<div class=\"wf62 cr64\"><div class=\"cr-route\"><div data-reveal=\"0\"><svg class=\"cr-art\" viewBox=\"0 0 220 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#30465c\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<g transform=\"rotate(-5 108 86)\">\n <path fill=\"#a7dec9\" d=\"M44 22Q113 17 174 21L176 155 42 153Z\"/>\n <path fill=\"#fffef9\" d=\"M53 30L165 31 164 144 54 145Z\"/>\n <path fill=\"#8ac3ea\" d=\"M80 39V16h16q12-21 23 0h18v22Z\"/>\n <path stroke=\"#168260\" stroke-width=\"6\" d=\"M68 62l7 8 14-18m-21 38 7 8 14-18m-21 38 7 8 14-18\"/>\n <path stroke-width=\"5\" stroke=\"#52789e\" d=\"M103 62l46-2m-46 30h36m-36 28 45-1\"/>\n</g>\n<g transform=\"rotate(34 166 95)\">\n <path fill=\"#ffd366\" d=\"M153 27Q164 23 176 27V132L165 155 153 132Z\"/>\n <path fill=\"#f49b86\" d=\"M153 26h23v18h-23Z\"/>\n <path fill=\"#fff4d2\" d=\"M153 132h23l-11 23Z\"/>\n <path d=\"M164 54v70m-2 26h5\"/>\n</g></svg><strong><b>1.</b> 写测试</strong>漏了提示，能发现吗？</div><div data-reveal=\"1\"><svg class=\"cr-arrow\" viewBox=\"0 0 92 46\" aria-hidden=\"true\">\n<path d=\"M5 34 Q44 1 86 26 M70 7 L86 26 62 32\" stroke=\"#98631c\" stroke-width=\"4\"\nfill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg><svg class=\"cr-art\" viewBox=\"0 0 220 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#30465c\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#cce5fb\" d=\"M22 24Q104 19 192 24L194 142 24 145Z\"/>\n<path fill=\"#fffefa\" d=\"M23 48L192 47 194 142 24 145Z\"/>\n<path stroke-width=\"7\" d=\"M38 36h1m13 0h1m13 0h1\"/>\n<path stroke=\"#9961a3\" stroke-width=\"7\" d=\"M43 66h36m-36 59h36\"/>\n<path stroke=\"#3987b4\" stroke-width=\"7\" d=\"M93 65l67-1M58 85h27m-27 19h66\"/>\n<path stroke=\"#188564\" stroke-width=\"7\" d=\"M99 85h46\"/>\n<g transform=\"rotate(34 166 95)\">\n <path fill=\"#ffd366\" d=\"M153 27Q164 23 176 27V132L165 155 153 132Z\"/>\n <path fill=\"#f49b86\" d=\"M153 26h23v18h-23Z\"/>\n <path fill=\"#fff4d2\" d=\"M153 132h23l-11 23Z\"/>\n <path d=\"M164 54v70m-2 26h5\"/>\n</g></svg><strong><b>2.</b> 改代码</strong>只改跟提示有关的地方</div><div data-reveal=\"2\"><svg class=\"cr-arrow\" viewBox=\"0 0 92 46\" aria-hidden=\"true\">\n<path d=\"M5 34 Q44 1 86 26 M70 7 L86 26 62 32\" stroke=\"#98631c\" stroke-width=\"4\"\nfill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg><svg class=\"cr-art\" viewBox=\"0 0 220 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#30465c\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#cce5fb\" d=\"M22 24Q104 19 192 24L194 142 24 145Z\"/>\n<path fill=\"#fffefa\" d=\"M23 48L192 47 194 142 24 145Z\"/>\n<path stroke-width=\"7\" d=\"M38 36h1m13 0h1m13 0h1\"/><path transform=\"translate(65 65)\" stroke=\"#167859\" stroke-width=\"6\" d=\"M-10 0l8 8 14-16\"/><path transform=\"translate(150 65)\" stroke=\"#bd4434\" stroke-width=\"6\" d=\"M-8-8l16 16m0-16-16 16\"/><path fill=\"#ffdf80\" d=\"M40 84l137-2v17L40 101Z\"/>\n        <path d=\"M55 89v4m0 4v.1m13-5h90\"/><path d=\"M68 120h76\"/>\n        <path fill=\"#b5ead8\" d=\"M47 109h42v22H47ZM126 109h42v22h-42Z\"/><path stroke=\"#be4032\" d=\"M62 120h12\"/><path stroke=\"#167859\" d=\"M141 120h12m-6-6v12\"/>\n<path fill=\"white\" d=\"M94 112Q147 48 205 111Q150 168 94 112Z\"/>\n<circle cx=\"150\" cy=\"110\" r=\"25\" fill=\"#8edbc2\"/><circle cx=\"150\" cy=\"110\" r=\"12\" fill=\"#293c50\"/>\n<circle cx=\"156\" cy=\"104\" r=\"5\" stroke=\"none\" fill=\"white\"/>\n<path d=\"M181 73l8-13m7 25 15-8m-46-11 2-15\"/></svg><strong><b>3.</b> 人工验收</strong>能看出这是上次的结果吗？</div></div></div>",
      "steps": [
        "测试",
        "修改范围",
        "人工验收"
      ],
      "script": [
        "【操作提示｜p32 第 1 步】\n\n上一节，我们对照需求检查了 GSD 的计划。计划没问题，就可以开工了。第一件事，是写个测试，看看漏掉提示时它能不能发现。",
        "【操作提示｜p32 第 2 步】\n\n再看代码。我们要加的是一句提示，算差异的那部分不用动。",
        "【操作提示｜p32 第 3 步】\n\n最后我会打开浏览器，看看自己能不能一眼认出哪张图是上次的。"
      ],
      "layout": "lesson-cover",
      "teaching": [],
      "source": "index.html#p32",
      "seconds": 90
    },
    {
      "id": "p32a",
      "segment": "先写测试",
      "label": "这次到底要改什么",
      "title": "这次到底要改什么？",
      "lead": "输入出错时，保留旧图和摘要，告诉用户这是上次的结果",
      "html": "<div class=\"wf62 cr64\"><div class=\"wf-pair\">\n    <div data-reveal=\"0\"><strong>没有提示时</strong>\n      <div class=\"cr-browser\">\n        <div class=\"cr-input\"><code>Before {\"n\":1}</code><code class=\"wf-error\">After {　格式错误</code></div>\n        \n        <div class=\"cr-graph\"><code>n</code><svg class=\"cr-arrow\" viewBox=\"0 0 92 46\" aria-hidden=\"true\">\n<path d=\"M5 34 Q44 1 86 26 M70 7 L86 26 62 32\" stroke=\"#98631c\" stroke-width=\"4\"\nfill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg><code><del>1</del> → 2</code>1 处差异</div>\n      </div>\n      \n    </div>\n    <div data-reveal=\"1\"><strong>加上提示后</strong>\n      <div class=\"cr-browser\">\n        <div class=\"cr-input\"><code>Before {\"n\":1}</code><code class=\"wf-error\">After {　格式错误</code></div>\n        <b class=\"cr-notice\">上次有效结果（当前输入无效）</b>\n        <div class=\"cr-graph\"><code>n</code><svg class=\"cr-arrow\" viewBox=\"0 0 92 46\" aria-hidden=\"true\">\n<path d=\"M5 34 Q44 1 86 26 M70 7 L86 26 62 32\" stroke=\"#98631c\" stroke-width=\"4\"\nfill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg><code><del>1</del> → 2</code>1 处差异</div>\n      </div>\n      \n    </div></div><div class=\"wf-note\" data-reveal=\"1\">CR-01 需求示意</div></div>",
      "steps": [
        "右边只剩一个左花括号",
        "标明结果来自上次比较"
      ],
      "script": [
        "【操作提示｜p32a 第 1 步】\n\n看左图。刚才比较的是 1 和 2，现在右边只剩一个左花括号。输入已经错了，图上怎么还有一处差异？",
        "【操作提示｜p32a 第 2 步】\n\n因为图上画的还是上一次的结果。CR-01 要加的就是右图这句话。这样，用户能接着看旧图，也知道这次没算出新结果。"
      ],
      "teaching": [],
      "source": "index.html#p32a",
      "seconds": 60
    },
    {
      "id": "p32b",
      "segment": "先写测试",
      "label": "为什么不直接让 AI 改代码",
      "title": "为什么不直接让 AI 改代码？",
      "lead": "改之前先跑一次测试，看看漏了提示它能不能发现",
      "html": "<div class=\"wf62 cr64\"><div class=\"cr-example\" data-reveal=\"0\">同一个页面：旧图还在，提示却没了</div><div class=\"wf-pair\">\n    <div data-reveal=\"0\">\n      <strong>直接改，只查旧图</strong>\n      <div class=\"cr-paper\">\n        <svg viewBox=\"0 0 360 124\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n          <g stroke=\"#30465c\" stroke-width=\"2.5\" stroke-linejoin=\"round\">\n            <path fill=\"#bbdbef\" d=\"M6 19Q140 11 350 18L354 116 8 121Z\"/>\n            <path fill=\"#fffefa\" d=\"M14 23L346 25 345 110 17 114Z\"/>\n            <path fill=\"#a5daca\" d=\"M140 31V11h28q12-18 25 0h26v21Z\"/>\n          </g>\n        </svg>\n        <span>旧图</span><b>✓ 还在</b>\n        <span>提示</span><span>没检查</span><b class=\"cr-stamp\">通过</b>\n      </div>\n    </div>\n    <div data-reveal=\"1\">\n      <strong>先写测试，旧图和提示都查</strong>\n      <div class=\"cr-paper\">\n        <svg viewBox=\"0 0 360 124\" preserveAspectRatio=\"none\" aria-hidden=\"true\">\n          <g stroke=\"#30465c\" stroke-width=\"2.5\" stroke-linejoin=\"round\">\n            <path fill=\"#bbdbef\" d=\"M6 19Q140 11 350 18L354 116 8 121Z\"/>\n            <path fill=\"#fffefa\" d=\"M14 23L346 25 345 110 17 114Z\"/>\n            <path fill=\"#a5daca\" d=\"M140 31V11h28q12-18 25 0h26v21Z\"/>\n          </g>\n        </svg>\n        <span>旧图</span><b>✓ 还在</b>\n        <span>提示</span><b class=\"wf-error\">× 没找到</b><b class=\"cr-stamp wf-error\">失败</b>\n      </div>\n    </div></div><div class=\"cr-summary\" data-reveal=\"2\">改前改后，跑同一条测试</div></div>",
      "steps": [
        "只查图会漏掉什么",
        "补上提示检查",
        "前后用同一条测试"
      ],
      "script": [
        "【操作提示｜p32b 第 1 步】\n\n假设 AI 改完代码，又写了一条测试，只检查图还在不在。就算它忘了加提示，这条测试也能过。",
        "【操作提示｜p32b 第 2 步】\n\n所以动代码前，我先把要求写进测试。输错以后，旧图得在，旁边还得有一句话，告诉我这是上次的结果。",
        "【操作提示｜p32b 第 3 步】\n\n我想用同一条测试看两次。没有提示的时候，它能报错吗？加上以后，刚才那个错还在吗？"
      ],
      "teaching": [],
      "source": "index.html#p32b",
      "seconds": 90
    },
    {
      "id": "p33",
      "segment": "先写测试",
      "label": "怎么知道测试真的有用",
      "title": "怎么知道测试真的有用？",
      "lead": "该有提示却没有时，测试得因为缺这句话而失败",
      "html": "<div class=\"wf62 cr64\"><div class=\"wf-pair\">\n    <div data-reveal=\"0\">\n      <strong>原来没有提示</strong>\n      <div class=\"cr-frames\">\n        <div><svg class=\"cr-art\" viewBox=\"0 0 220 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#30465c\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#cce5fb\" d=\"M22 24Q104 19 192 24L194 142 24 145Z\"/>\n<path fill=\"#fffefa\" d=\"M23 48L192 47 194 142 24 145Z\"/>\n<path stroke-width=\"7\" d=\"M38 36h1m13 0h1m13 0h1\"/><path transform=\"translate(65 65)\" stroke=\"#167859\" stroke-width=\"6\" d=\"M-10 0l8 8 14-16\"/><path transform=\"translate(150 65)\" stroke=\"#bd4434\" stroke-width=\"6\" d=\"M-8-8l16 16m0-16-16 16\"/><path d=\"M68 120h76\"/>\n        <path fill=\"#b5ead8\" d=\"M47 109h42v22H47ZM126 109h42v22h-42Z\"/><path stroke=\"#be4032\" d=\"M62 120h12\"/><path stroke=\"#167859\" d=\"M141 120h12m-6-6v12\"/></svg>先测原版<b class=\"wf-error\">缺提示，测试应失败</b></div>\n        <svg class=\"cr-arrow\" viewBox=\"0 0 92 46\" aria-hidden=\"true\">\n<path d=\"M5 34 Q44 1 86 26 M70 7 L86 26 62 32\" stroke=\"#98631c\" stroke-width=\"4\"\nfill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>\n        <div><svg class=\"cr-art\" viewBox=\"0 0 220 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#30465c\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#cce5fb\" d=\"M22 24Q104 19 192 24L194 142 24 145Z\"/>\n<path fill=\"#fffefa\" d=\"M23 48L192 47 194 142 24 145Z\"/>\n<path stroke-width=\"7\" d=\"M38 36h1m13 0h1m13 0h1\"/><path transform=\"translate(65 65)\" stroke=\"#167859\" stroke-width=\"6\" d=\"M-10 0l8 8 14-16\"/><path transform=\"translate(150 65)\" stroke=\"#bd4434\" stroke-width=\"6\" d=\"M-8-8l16 16m0-16-16 16\"/><path fill=\"#ffdf80\" d=\"M40 84l137-2v17L40 101Z\"/>\n        <path d=\"M55 89v4m0 4v.1m13-5h90\"/><path d=\"M68 120h76\"/>\n        <path fill=\"#b5ead8\" d=\"M47 109h42v22H47ZM126 109h42v22h-42Z\"/><path stroke=\"#be4032\" d=\"M62 120h12\"/><path stroke=\"#167859\" d=\"M141 120h12m-6-6v12\"/></svg>补上提示<b>重测应通过</b></div>\n      </div>\n    </div>\n    <div data-reveal=\"1\">\n      <strong>原来已有提示，只动临时副本</strong>\n      <div class=\"cr-frames\">\n        <div><svg class=\"cr-art\" viewBox=\"0 0 220 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#30465c\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#cce5fb\" d=\"M22 24Q104 19 192 24L194 142 24 145Z\"/>\n<path fill=\"#fffefa\" d=\"M23 48L192 47 194 142 24 145Z\"/>\n<path stroke-width=\"7\" d=\"M38 36h1m13 0h1m13 0h1\"/><path transform=\"translate(65 65)\" stroke=\"#167859\" stroke-width=\"6\" d=\"M-10 0l8 8 14-16\"/><path transform=\"translate(150 65)\" stroke=\"#bd4434\" stroke-width=\"6\" d=\"M-8-8l16 16m0-16-16 16\"/><path d=\"M68 120h76\"/>\n        <path fill=\"#b5ead8\" d=\"M47 109h42v22H47ZM126 109h42v22h-42Z\"/><path stroke=\"#be4032\" d=\"M62 120h12\"/><path stroke=\"#167859\" d=\"M141 120h12m-6-6v12\"/></svg>拿掉提示<b class=\"wf-error\">缺提示，测试应失败</b></div>\n        <svg class=\"cr-arrow\" viewBox=\"0 0 92 46\" aria-hidden=\"true\">\n<path d=\"M5 34 Q44 1 86 26 M70 7 L86 26 62 32\" stroke=\"#98631c\" stroke-width=\"4\"\nfill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>\n        <div><svg class=\"cr-art\" viewBox=\"0 0 220 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#30465c\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#cce5fb\" d=\"M22 24Q104 19 192 24L194 142 24 145Z\"/>\n<path fill=\"#fffefa\" d=\"M23 48L192 47 194 142 24 145Z\"/>\n<path stroke-width=\"7\" d=\"M38 36h1m13 0h1m13 0h1\"/><path transform=\"translate(65 65)\" stroke=\"#167859\" stroke-width=\"6\" d=\"M-10 0l8 8 14-16\"/><path transform=\"translate(150 65)\" stroke=\"#bd4434\" stroke-width=\"6\" d=\"M-8-8l16 16m0-16-16 16\"/><path fill=\"#ffdf80\" d=\"M40 84l137-2v17L40 101Z\"/>\n        <path d=\"M55 89v4m0 4v.1m13-5h90\"/><path d=\"M68 120h76\"/>\n        <path fill=\"#b5ead8\" d=\"M47 109h42v22H47ZM126 109h42v22h-42Z\"/><path stroke=\"#be4032\" d=\"M62 120h12\"/><path stroke=\"#167859\" d=\"M141 120h12m-6-6v12\"/></svg>恢复提示<b>重测应通过</b></div>\n      </div>\n    </div></div><div class=\"cr-summary\" data-reveal=\"2\">找不到测试文件？测试还没跑，不能算发现了问题</div></div>",
      "steps": [
        "原来没有",
        "原来已有",
        "核对失败原因"
      ],
      "script": [
        "【操作提示｜p33 第 1 步】\n\n先看原来的页面。如果没提示，就跑一次测试。旧图还在，唯独找不到这句话，这才是我们要查的问题。",
        "【操作提示｜p33 第 2 步】\n\n要是原来就有意思一样的提示呢？那就保留原来的代码，补上测试。只在临时副本里把提示拿掉，看测试能不能发现，再恢复原样重跑。",
        "【操作提示｜p33 第 3 步】\n\n还有一种失败，比如测试文件没找到。程序连页面都没检查，当然不能算它发现了提示缺失。"
      ],
      "teaching": [],
      "source": "index.html#p33",
      "seconds": 90
    },
    {
      "id": "p34",
      "segment": "先写测试",
      "label": "实操：测试能发现这个问题吗",
      "title": "实操：测试能发现这个问题吗？",
      "lead": "",
      "html": "<div class=\"wf62 cr64\"><div class=\"cr-practice\" data-reveal=\"0\"><svg class=\"cr-art\" viewBox=\"0 0 220 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#30465c\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#cce5fb\" d=\"M22 24Q104 19 192 24L194 142 24 145Z\"/>\n<path fill=\"#fffefa\" d=\"M23 48L192 47 194 142 24 145Z\"/>\n<path stroke-width=\"7\" d=\"M38 36h1m13 0h1m13 0h1\"/>\n<circle cx=\"110\" cy=\"95\" r=\"34\" fill=\"#b5ebd7\"/>\n<path fill=\"#227f63\" d=\"M103 78L126 95 103 111Z\"/></svg><strong>实操占位</strong>用 GSD 写测试，检查该有提示却没有时，测试能否发现问题</div></div>",
      "steps": [
        "实操占位"
      ],
      "script": [
        "【操作提示｜停留在课件 p34】\n\n实操：测试能发现这个问题吗？"
      ],
      "teaching": [],
      "source": "index.html#p34",
      "seconds": 30
    },
    {
      "id": "p34a",
      "segment": "检查修改",
      "label": "AI 改完代码，我们要检查什么",
      "title": "AI 改完代码，我们要检查什么？",
      "lead": "看提示对不对、有没有多改、原来的功能还能不能用",
      "html": "<div class=\"wf62 cr64\"><div class=\"cr-route\"><div data-reveal=\"0\"><svg class=\"cr-art\" viewBox=\"0 0 220 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#30465c\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<g transform=\"rotate(-5 108 86)\">\n <path fill=\"#a7dec9\" d=\"M44 22Q113 17 174 21L176 155 42 153Z\"/>\n <path fill=\"#fffef9\" d=\"M53 30L165 31 164 144 54 145Z\"/>\n <path fill=\"#8ac3ea\" d=\"M80 39V16h16q12-21 23 0h18v22Z\"/>\n <path stroke=\"#168260\" stroke-width=\"6\" d=\"M68 62l7 8 14-18m-21 38 7 8 14-18m-21 38 7 8 14-18\"/>\n <path stroke-width=\"5\" stroke=\"#52789e\" d=\"M103 62l46-2m-46 30h36m-36 28 45-1\"/>\n</g></svg><strong><b>1.</b> 对照需求</strong>四种情况都要测，不能跳过失败的测试</div><div data-reveal=\"1\"><svg class=\"cr-arrow\" viewBox=\"0 0 92 46\" aria-hidden=\"true\">\n<path d=\"M5 34 Q44 1 86 26 M70 7 L86 26 62 32\" stroke=\"#98631c\" stroke-width=\"4\"\nfill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg><svg class=\"cr-art\" viewBox=\"0 0 220 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#30465c\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#cce5fb\" d=\"M22 24Q104 19 192 24L194 142 24 145Z\"/>\n<path fill=\"#fffefa\" d=\"M23 48L192 47 194 142 24 145Z\"/>\n<path stroke-width=\"7\" d=\"M38 36h1m13 0h1m13 0h1\"/>\n<path stroke=\"#c34838\" stroke-width=\"6\" d=\"M42 69h13m16 0h69\"/>\n<path stroke=\"#147758\" stroke-width=\"6\" d=\"M43 93h13m-7-7v14m22-7h41m-40 24h80\"/>\n<path stroke-width=\"14\" d=\"M166 122l32 32\"/>\n<path stroke=\"#e69451\" stroke-width=\"7\" d=\"M166 122l32 32\"/>\n<circle cx=\"145\" cy=\"100\" r=\"36\" fill=\"#fff\" />\n<circle cx=\"145\" cy=\"100\" r=\"29\" fill=\"#ceecff\"/>\n<path stroke=\"#fff\" stroke-width=\"6\" d=\"M125 96q3-12 16-15\"/></svg><strong><b>2.</b> 看代码改动</strong>用 git diff 查有没有动比较算法、统计或筛选</div><div data-reveal=\"2\"><svg class=\"cr-arrow\" viewBox=\"0 0 92 46\" aria-hidden=\"true\">\n<path d=\"M5 34 Q44 1 86 26 M70 7 L86 26 62 32\" stroke=\"#98631c\" stroke-width=\"4\"\nfill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg><svg class=\"cr-art\" viewBox=\"0 0 220 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#30465c\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#cce5fb\" d=\"M22 24Q104 19 192 24L194 142 24 145Z\"/>\n<path fill=\"#fffefa\" d=\"M23 48L192 47 194 142 24 145Z\"/>\n<path stroke-width=\"7\" d=\"M38 36h1m13 0h1m13 0h1\"/>\n<circle cx=\"110\" cy=\"95\" r=\"34\" fill=\"#b5ebd7\"/>\n<path fill=\"#227f63\" d=\"M103 78L126 95 103 111Z\"/></svg><strong><b>3.</b> 重跑原来的检查</strong>再试一次正常比较，核对图和摘要</div></div></div>",
      "steps": [
        "四个案例",
        "改动范围",
        "原来的功能"
      ],
      "script": [
        "【操作提示｜p34a 第 1 步】\n\n拿四个案例对照测试。比如只修好一边，提示还得留着。要是这条没过，先查原因，别跳过去，也别改成允许提示消失。",
        "【操作提示｜p34a 第 2 步】\n\n再看 git diff。如果连差异怎么算都改了，就先停下来，问清楚为什么。",
        "【操作提示｜p34a 第 3 步】\n\n最后把原来的检查再跑一遍。拿两个正确的输入做比较，看图和摘要里的差异数还对不对。"
      ],
      "teaching": [],
      "source": "index.html#p34a",
      "seconds": 90
    },
    {
      "id": "p35",
      "segment": "检查修改",
      "label": "实操：这次修改符合要求吗",
      "title": "实操：这次修改符合要求吗？",
      "lead": "",
      "html": "<div class=\"wf62 cr64\"><div class=\"cr-practice\" data-reveal=\"0\"><svg class=\"cr-art\" viewBox=\"0 0 220 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#30465c\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#cce5fb\" d=\"M22 24Q104 19 192 24L194 142 24 145Z\"/>\n<path fill=\"#fffefa\" d=\"M23 48L192 47 194 142 24 145Z\"/>\n<path stroke-width=\"7\" d=\"M38 36h1m13 0h1m13 0h1\"/>\n<circle cx=\"110\" cy=\"95\" r=\"34\" fill=\"#b5ebd7\"/>\n<path fill=\"#227f63\" d=\"M103 78L126 95 103 111Z\"/></svg><strong>实操占位</strong>用 GSD 按计划完成修改，核对代码改动，运行测试，检查原有功能</div></div>",
      "steps": [
        "实操占位"
      ],
      "script": [
        "【操作提示｜停留在课件 p35】\n\n实操：这次修改符合要求吗？"
      ],
      "teaching": [],
      "source": "index.html#p35",
      "seconds": 30
    },
    {
      "id": "p38",
      "segment": "人工验收",
      "label": "测试都通过了，为什么还要人工验收",
      "title": "测试都通过了，为什么还要人工验收？",
      "lead": "测试能找到这句话，用户却可能看不到它",
      "html": "<div class=\"wf62 cr64\"><div class=\"wf-note\" data-reveal=\"0\">假设测试只查一件事：页面里有没有这句话？</div><div class=\"wf-pair\">\n    <div data-reveal=\"1\"><strong>示意 A · 提示在屏幕下方</strong>\n      <div class=\"cr-browser\">\n        <div class=\"cr-input\"><code>Before {\"n\":1}</code><code class=\"wf-error\">After {　格式错误</code></div>\n        \n        <div class=\"cr-graph\"><code>n</code><svg class=\"cr-arrow\" viewBox=\"0 0 92 46\" aria-hidden=\"true\">\n<path d=\"M5 34 Q44 1 86 26 M70 7 L86 26 62 32\" stroke=\"#98631c\" stroke-width=\"4\"\nfill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg><code><del>1</del> → 2</code>1 处差异</div>\n      </div>\n      <div class=\"cr-fold\">↓ 向下滚动后才看得见</div><b class=\"cr-notice\">上次有效结果（当前输入无效）</b>\n    </div>\n    <div data-reveal=\"2\"><strong>示意 B · 提示紧挨着图</strong>\n      <div class=\"cr-browser\">\n        <div class=\"cr-input\"><code>Before {\"n\":1}</code><code class=\"wf-error\">After {　格式错误</code></div>\n        <b class=\"cr-notice\">上次有效结果（当前输入无效）</b>\n        <div class=\"cr-graph\"><code>n</code><svg class=\"cr-arrow\" viewBox=\"0 0 92 46\" aria-hidden=\"true\">\n<path d=\"M5 34 Q44 1 86 26 M70 7 L86 26 62 32\" stroke=\"#98631c\" stroke-width=\"4\"\nfill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg><code><del>1</del> → 2</code>1 处差异</div>\n      </div>\n      \n    </div></div><div class=\"wf-note\" data-reveal=\"3\">两种都能通过，只有 B 不用往下翻</div></div>",
      "steps": [
        "检查条件",
        "屏幕下方",
        "紧挨着图",
        "比较两种摆法"
      ],
      "script": [
        "【操作提示｜p38 第 1 步】\n\n假设测试只查页面里有没有“上次有效结果”这句话。下面这两种摆法，它能分得出来吗？",
        "【操作提示｜p38 第 2 步】\n\n第一种，图在眼前，提示却在屏幕下面。我要是不往下翻，就不知道看的还是旧图。",
        "【操作提示｜p38 第 3 步】\n\n第二种，提示紧挨着图。我看差异的时候，顺眼就能看到它。",
        "【操作提示｜p38 第 4 步】\n\n这条测试会让两种摆法都通过。到底会不会看错，还得自己用一次。"
      ],
      "refs": [
        {
          "kind": "live",
          "group": "",
          "text": "Martin Fowler：Exploratory Testing",
          "url": "https://martinfowler.com/bliki/ExploratoryTesting.html"
        }
      ],
      "teaching": [],
      "source": "index.html#p38",
      "seconds": 120
    },
    {
      "id": "p36",
      "segment": "人工验收",
      "label": "人工验收，具体要怎么测",
      "title": "人工验收，具体要怎么测？",
      "lead": "连续改两边的输入，等两边都正确、新结果出来后，提示才能消失",
      "html": "<div class=\"wf62 cr64\"><div class=\"cr-sequence\"><div data-reveal=\"0\"><svg class=\"cr-art\" viewBox=\"0 0 220 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#30465c\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#cce5fb\" d=\"M22 24Q104 19 192 24L194 142 24 145Z\"/>\n<path fill=\"#fffefa\" d=\"M23 48L192 47 194 142 24 145Z\"/>\n<path stroke-width=\"7\" d=\"M38 36h1m13 0h1m13 0h1\"/><path transform=\"translate(65 65)\" stroke=\"#167859\" stroke-width=\"6\" d=\"M-10 0l8 8 14-16\"/><path transform=\"translate(150 65)\" stroke=\"#167859\" stroke-width=\"6\" d=\"M-10 0l8 8 14-16\"/><path d=\"M68 120h76\"/>\n        <path fill=\"#b5ead8\" d=\"M47 109h42v22H47ZM126 109h42v22h-42Z\"/><path stroke=\"#be4032\" d=\"M62 120h12\"/><path stroke=\"#167859\" d=\"M141 120h12m-6-6v12\"/></svg><strong>1．先比较</strong><div>左 <code>{\"n\":1}</code></div><div>右 <code>{\"n\":2}</code></div><div class=\"cr-output\">1 处差异<br><b>无提示</b></div></div><div data-reveal=\"1\"><svg class=\"cr-arrow\" viewBox=\"0 0 92 46\" aria-hidden=\"true\">\n<path d=\"M5 34 Q44 1 86 26 M70 7 L86 26 62 32\" stroke=\"#98631c\" stroke-width=\"4\"\nfill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg><svg class=\"cr-art\" viewBox=\"0 0 220 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#30465c\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#cce5fb\" d=\"M22 24Q104 19 192 24L194 142 24 145Z\"/>\n<path fill=\"#fffefa\" d=\"M23 48L192 47 194 142 24 145Z\"/>\n<path stroke-width=\"7\" d=\"M38 36h1m13 0h1m13 0h1\"/><path transform=\"translate(65 65)\" stroke=\"#167859\" stroke-width=\"6\" d=\"M-10 0l8 8 14-16\"/><path transform=\"translate(150 65)\" stroke=\"#bd4434\" stroke-width=\"6\" d=\"M-8-8l16 16m0-16-16 16\"/><path fill=\"#ffdf80\" d=\"M40 84l137-2v17L40 101Z\"/>\n        <path d=\"M55 89v4m0 4v.1m13-5h90\"/><path d=\"M68 120h76\"/>\n        <path fill=\"#b5ead8\" d=\"M47 109h42v22H47ZM126 109h42v22h-42Z\"/><path stroke=\"#be4032\" d=\"M62 120h12\"/><path stroke=\"#167859\" d=\"M141 120h12m-6-6v12\"/></svg><strong>2．右边输错</strong><div>左 <code>{\"n\":1}</code></div><div>右 <code><b class=\"wf-error\">{　错误</b></code></div><div class=\"cr-output\">保留旧图<br><b>显示提示</b></div></div><div data-reveal=\"2\"><svg class=\"cr-arrow\" viewBox=\"0 0 92 46\" aria-hidden=\"true\">\n<path d=\"M5 34 Q44 1 86 26 M70 7 L86 26 62 32\" stroke=\"#98631c\" stroke-width=\"4\"\nfill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg><svg class=\"cr-art\" viewBox=\"0 0 220 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#30465c\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#cce5fb\" d=\"M22 24Q104 19 192 24L194 142 24 145Z\"/>\n<path fill=\"#fffefa\" d=\"M23 48L192 47 194 142 24 145Z\"/>\n<path stroke-width=\"7\" d=\"M38 36h1m13 0h1m13 0h1\"/><path transform=\"translate(65 65)\" stroke=\"#bd4434\" stroke-width=\"6\" d=\"M-8-8l16 16m0-16-16 16\"/><path transform=\"translate(150 65)\" stroke=\"#bd4434\" stroke-width=\"6\" d=\"M-8-8l16 16m0-16-16 16\"/><path fill=\"#ffdf80\" d=\"M40 84l137-2v17L40 101Z\"/>\n        <path d=\"M55 89v4m0 4v.1m13-5h90\"/><path d=\"M68 120h76\"/>\n        <path fill=\"#b5ead8\" d=\"M47 109h42v22H47ZM126 109h42v22h-42Z\"/><path stroke=\"#be4032\" d=\"M62 120h12\"/><path stroke=\"#167859\" d=\"M141 120h12m-6-6v12\"/></svg><strong>3．左边也错</strong><div>左 <code><b class=\"wf-error\">{　错误</b></code></div><div>右 <code><b class=\"wf-error\">{　错误</b></code></div><div class=\"cr-output\">保留旧图<br><b>保留提示</b></div></div><div data-reveal=\"3\"><svg class=\"cr-arrow\" viewBox=\"0 0 92 46\" aria-hidden=\"true\">\n<path d=\"M5 34 Q44 1 86 26 M70 7 L86 26 62 32\" stroke=\"#98631c\" stroke-width=\"4\"\nfill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg><svg class=\"cr-art\" viewBox=\"0 0 220 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#30465c\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#cce5fb\" d=\"M22 24Q104 19 192 24L194 142 24 145Z\"/>\n<path fill=\"#fffefa\" d=\"M23 48L192 47 194 142 24 145Z\"/>\n<path stroke-width=\"7\" d=\"M38 36h1m13 0h1m13 0h1\"/><path transform=\"translate(65 65)\" stroke=\"#bd4434\" stroke-width=\"6\" d=\"M-8-8l16 16m0-16-16 16\"/><path transform=\"translate(150 65)\" stroke=\"#167859\" stroke-width=\"6\" d=\"M-10 0l8 8 14-16\"/><path fill=\"#ffdf80\" d=\"M40 84l137-2v17L40 101Z\"/>\n        <path d=\"M55 89v4m0 4v.1m13-5h90\"/><path d=\"M68 120h76\"/>\n        <path fill=\"#b5ead8\" d=\"M47 109h42v22H47ZM126 109h42v22h-42Z\"/><path stroke=\"#be4032\" d=\"M62 120h12\"/><path stroke=\"#167859\" d=\"M141 120h12m-6-6v12\"/></svg><strong>4．只改好右边</strong><div>左 <code><b class=\"wf-error\">{　错误</b></code></div><div>右 <code>{\"n\":2}</code></div><div class=\"cr-output\">保留旧图<br><b>保留提示</b></div></div><div data-reveal=\"4\"><svg class=\"cr-arrow\" viewBox=\"0 0 92 46\" aria-hidden=\"true\">\n<path d=\"M5 34 Q44 1 86 26 M70 7 L86 26 62 32\" stroke=\"#98631c\" stroke-width=\"4\"\nfill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg><svg class=\"cr-art\" viewBox=\"0 0 220 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#30465c\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#cce5fb\" d=\"M22 24Q104 19 192 24L194 142 24 145Z\"/>\n<path fill=\"#fffefa\" d=\"M23 48L192 47 194 142 24 145Z\"/>\n<path stroke-width=\"7\" d=\"M38 36h1m13 0h1m13 0h1\"/><path transform=\"translate(65 65)\" stroke=\"#167859\" stroke-width=\"6\" d=\"M-10 0l8 8 14-16\"/><path transform=\"translate(150 65)\" stroke=\"#167859\" stroke-width=\"6\" d=\"M-10 0l8 8 14-16\"/><path d=\"M68 120h76\"/>\n        <path fill=\"#b5ead8\" d=\"M47 109h42v22H47ZM126 109h42v22h-42Z\"/><path d=\"M63 117h11m-11 6h11m68-6h11m-11 6h11\"/></svg><strong>5．两边都对</strong><div>左 <code>{\"n\":2}</code></div><div>右 <code>{\"n\":2}</code></div><div class=\"cr-output\">0 处差异<br><b>撤下提示</b></div></div></div></div>",
      "steps": [
        "先比较",
        "右边输错",
        "左边也错",
        "只改好右边",
        "两边都对"
      ],
      "script": [
        "【操作提示｜p36 第 1 步】\n\n左边的 n 是 1，右边是 2。先比较一次，应该有一处差异。",
        "【操作提示｜p36 第 2 步】\n\n把右边删到只剩一个左花括号。右边要报错，刚才那处差异还在，图旁边得有提示。",
        "【操作提示｜p36 第 3 步】\n\n左边也只留一个左花括号。现在两边都要报错。",
        "【操作提示｜p36 第 4 步】\n\n只把右边改回 2。右边的错消了，可左边还没改好，所以图旁边那句话不能消失。",
        "【操作提示｜p36 第 5 步】\n\n最后把左边也改成 2。等新结果出来，两边一样了，差异归零，这时候才撤掉提示。"
      ],
      "teaching": [],
      "source": "index.html#p36",
      "seconds": 150
    },
    {
      "id": "p36a",
      "segment": "人工验收",
      "label": "还有哪些情况容易漏掉",
      "title": "还有哪些情况容易漏掉？",
      "lead": "留意第一次就输错、只改好一边，以及小屏幕上看不见提示的情况",
      "html": "<div class=\"wf62 cr64\"><div class=\"cr-route\"><div data-reveal=\"0\"><svg class=\"cr-art\" viewBox=\"0 0 220 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#30465c\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#cce5fb\" d=\"M22 24Q104 19 192 24L194 142 24 145Z\"/>\n<path fill=\"#fffefa\" d=\"M23 48L192 47 194 142 24 145Z\"/>\n<path stroke-width=\"7\" d=\"M38 36h1m13 0h1m13 0h1\"/><path transform=\"translate(65 65)\" stroke=\"#bd4434\" stroke-width=\"6\" d=\"M-8-8l16 16m0-16-16 16\"/><path transform=\"translate(150 65)\" stroke=\"#167859\" stroke-width=\"6\" d=\"M-10 0l8 8 14-16\"/></svg><strong><b>1.</b> 第一次就输错</strong>只报错，没有旧图和提示</div><div data-reveal=\"1\"><svg class=\"cr-arrow\" viewBox=\"0 0 92 46\" aria-hidden=\"true\">\n<path d=\"M5 34 Q44 1 86 26 M70 7 L86 26 62 32\" stroke=\"#98631c\" stroke-width=\"4\"\nfill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg><svg class=\"cr-art\" viewBox=\"0 0 220 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#30465c\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#cce5fb\" d=\"M22 24Q104 19 192 24L194 142 24 145Z\"/>\n<path fill=\"#fffefa\" d=\"M23 48L192 47 194 142 24 145Z\"/>\n<path stroke-width=\"7\" d=\"M38 36h1m13 0h1m13 0h1\"/><path transform=\"translate(65 65)\" stroke=\"#bd4434\" stroke-width=\"6\" d=\"M-8-8l16 16m0-16-16 16\"/><path transform=\"translate(150 65)\" stroke=\"#167859\" stroke-width=\"6\" d=\"M-10 0l8 8 14-16\"/><path fill=\"#ffdf80\" d=\"M40 84l137-2v17L40 101Z\"/>\n        <path d=\"M55 89v4m0 4v.1m13-5h90\"/><path d=\"M68 120h76\"/>\n        <path fill=\"#b5ead8\" d=\"M47 109h42v22H47ZM126 109h42v22h-42Z\"/><path stroke=\"#be4032\" d=\"M62 120h12\"/><path stroke=\"#167859\" d=\"M141 120h12m-6-6v12\"/></svg><strong><b>2.</b> 只改好右边</strong>左边的报错和旧图提示还在</div><div data-reveal=\"2\"><svg class=\"cr-arrow\" viewBox=\"0 0 92 46\" aria-hidden=\"true\">\n<path d=\"M5 34 Q44 1 86 26 M70 7 L86 26 62 32\" stroke=\"#98631c\" stroke-width=\"4\"\nfill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg><svg class=\"cr-art\" viewBox=\"0 0 220 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#30465c\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<g transform=\"rotate(6 112 84)\">\n <rect x=\"68\" y=\"8\" width=\"89\" height=\"151\" rx=\"13\" fill=\"#badafa\"/>\n <path fill=\"white\" d=\"M75 27h75v111H75Z\"/><path d=\"M102 17h20m-15 132h10\"/>\n <path fill=\"#ffdf86\" d=\"M82 47h62v20H82Z\"/>\n <path d=\"M90 57h37m8 0h1m4 0h1M89 80v19h21v17h23\"/>\n <circle cx=\"89\" cy=\"80\" r=\"7\" fill=\"#76d2ac\"/><circle cx=\"133\" cy=\"117\" r=\"7\" fill=\"#76d2ac\"/>\n</g></svg><strong><b>3.</b> 缩到手机宽度</strong>还能看清整句提示吗？</div></div></div>",
      "steps": [
        "从未比较成功",
        "区分两种提示",
        "小屏幕"
      ],
      "script": [
        "【操作提示｜p36a 第 1 步】\n\n刚才我们先成功比较了一次。换个起点，新开页面，第一次就输错。根本没有上次的结果，当然只能报错。",
        "【操作提示｜p36a 第 2 步】\n\n再看只改好右边那一步。输入框的报错说的是哪边写错了，图旁的提示说的是图从哪儿来。两句话管的是两件事。",
        "【操作提示｜p36a 第 3 步】\n\n再把窗口缩到手机那么宽。要是只能看见“上次有效结果”，后半句被截掉了，这也要记下来。"
      ],
      "teaching": [],
      "source": "index.html#p36a",
      "seconds": 90
    },
    {
      "id": "p37",
      "segment": "人工验收",
      "label": "实操：实际用起来符合预期吗",
      "title": "实操：实际用起来符合预期吗？",
      "lead": "",
      "html": "<div class=\"wf62 cr64\"><div class=\"cr-practice\" data-reveal=\"0\"><svg class=\"cr-art\" viewBox=\"0 0 220 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#30465c\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#cce5fb\" d=\"M22 24Q104 19 192 24L194 142 24 145Z\"/>\n<path fill=\"#fffefa\" d=\"M23 48L192 47 194 142 24 145Z\"/>\n<path stroke-width=\"7\" d=\"M38 36h1m13 0h1m13 0h1\"/>\n<circle cx=\"110\" cy=\"95\" r=\"34\" fill=\"#b5ebd7\"/>\n<path fill=\"#227f63\" d=\"M103 78L126 95 103 111Z\"/></svg><strong>实操占位</strong>打开浏览器，按四个案例检查报错、旧图和提示，再看输入改好后结果是否更新</div></div>",
      "steps": [
        "实操占位"
      ],
      "script": [
        "【操作提示｜停留在课件 p37】\n\n实操：实际用起来符合预期吗？"
      ],
      "teaching": [],
      "source": "index.html#p37",
      "seconds": 30
    },
    {
      "id": "p40",
      "segment": "人工验收",
      "label": "怎样才算真正完成了这次需求",
      "title": "怎样才算真正完成了这次需求？",
      "lead": "改动符合需求，测试通过，人在界面上也验收通过，才能交付",
      "html": "<div class=\"wf62 cr64\"><div class=\"cr-route\"><div data-reveal=\"0\"><svg class=\"cr-art\" viewBox=\"0 0 220 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#30465c\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path fill=\"#cce5fb\" d=\"M22 24Q104 19 192 24L194 142 24 145Z\"/>\n<path fill=\"#fffefa\" d=\"M23 48L192 47 194 142 24 145Z\"/>\n<path stroke-width=\"7\" d=\"M38 36h1m13 0h1m13 0h1\"/>\n<path stroke=\"#c34838\" stroke-width=\"6\" d=\"M42 69h13m16 0h69\"/>\n<path stroke=\"#147758\" stroke-width=\"6\" d=\"M43 93h13m-7-7v14m22-7h41m-40 24h80\"/></svg><strong><b>1.</b> 代码改了什么？</strong>对照 CR-01，列出改动和测试</div><div data-reveal=\"1\"><svg class=\"cr-arrow\" viewBox=\"0 0 92 46\" aria-hidden=\"true\">\n<path d=\"M5 34 Q44 1 86 26 M70 7 L86 26 62 32\" stroke=\"#98631c\" stroke-width=\"4\"\nfill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg><svg class=\"cr-art\" viewBox=\"0 0 220 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#30465c\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<g transform=\"rotate(-5 108 86)\">\n <path fill=\"#a7dec9\" d=\"M44 22Q113 17 174 21L176 155 42 153Z\"/>\n <path fill=\"#fffef9\" d=\"M53 30L165 31 164 144 54 145Z\"/>\n <path fill=\"#8ac3ea\" d=\"M80 39V16h16q12-21 23 0h18v22Z\"/>\n <path stroke=\"#168260\" stroke-width=\"6\" d=\"M68 62l7 8 14-18m-21 38 7 8 14-18m-21 38 7 8 14-18\"/>\n <path stroke-width=\"5\" stroke=\"#52789e\" d=\"M103 62l46-2m-46 30h36m-36 28 45-1\"/>\n</g>\n<path stroke-width=\"14\" d=\"M166 122l32 32\"/>\n<path stroke=\"#e69451\" stroke-width=\"7\" d=\"M166 122l32 32\"/>\n<circle cx=\"145\" cy=\"100\" r=\"36\" fill=\"#fff\" />\n<circle cx=\"145\" cy=\"100\" r=\"29\" fill=\"#ceecff\"/>\n<path stroke=\"#fff\" stroke-width=\"6\" d=\"M125 96q3-12 16-15\"/></svg><strong><b>2.</b> 测试查出了什么？</strong>记录失败原因和重测结果</div><div data-reveal=\"2\"><svg class=\"cr-arrow\" viewBox=\"0 0 92 46\" aria-hidden=\"true\">\n<path d=\"M5 34 Q44 1 86 26 M70 7 L86 26 62 32\" stroke=\"#98631c\" stroke-width=\"4\"\nfill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg><svg class=\"cr-art\" viewBox=\"0 0 220 170\" aria-hidden=\"true\" fill=\"none\"\n        stroke=\"#30465c\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<g transform=\"rotate(-5 108 86)\">\n <path fill=\"#a7dec9\" d=\"M44 22Q113 17 174 21L176 155 42 153Z\"/>\n <path fill=\"#fffef9\" d=\"M53 30L165 31 164 144 54 145Z\"/>\n <path fill=\"#8ac3ea\" d=\"M80 39V16h16q12-21 23 0h18v22Z\"/>\n <path stroke=\"#168260\" stroke-width=\"6\" d=\"M68 62l7 8 14-18m-21 38 7 8 14-18m-21 38 7 8 14-18\"/>\n <path stroke-width=\"5\" stroke=\"#52789e\" d=\"M103 62l46-2m-46 30h36m-36 28 45-1\"/>\n</g>\n<path fill=\"white\" d=\"M94 112Q147 48 205 111Q150 168 94 112Z\"/>\n<circle cx=\"150\" cy=\"110\" r=\"25\" fill=\"#8edbc2\"/><circle cx=\"150\" cy=\"110\" r=\"12\" fill=\"#293c50\"/>\n<circle cx=\"156\" cy=\"104\" r=\"5\" stroke=\"none\" fill=\"white\"/>\n<path d=\"M181 73l8-13m7 25 15-8m-46-11 2-15\"/></svg><strong><b>3.</b> 人看到了什么？</strong>记下四个案例的表现和验收结论</div></div><div class=\"cr-summary\" data-reveal=\"3\">测试通过，只说明测过的项目过了，不等于用户已经认可</div></div>",
      "steps": [
        "代码改动",
        "测试记录",
        "人工验收记录",
        "测试能说明什么"
      ],
      "script": [
        "【操作提示｜p40 第 1 步】\n\n交付时，先把改动和需求对上。原来就有提示，只补了测试，也照实写。",
        "【操作提示｜p40 第 2 步】\n\n再留下前后两次的测试结果，让接手的人知道，漏掉提示时，测试到底能不能发现。",
        "【操作提示｜p40 第 3 步】\n\n四个案例，哪个符合预期，哪个还有问题，都按亲眼看到的记。没过的就回去修，修完再验。",
        "【操作提示｜p40 第 4 步】\n\n测试通过，只能说明我们检查的那些条件满足了。用户看不看得懂，还得听使用者怎么说。下一节，我们换个话题，看看 ChatGPT 在电脑和手机上有哪些实用技巧。"
      ],
      "teaching": [],
      "source": "index.html#p40",
      "seconds": 120
    }
  ],
  "segments": [
    {
      "label": "先写测试",
      "seconds": 360
    },
    {
      "label": "检查修改",
      "seconds": 120
    },
    {
      "label": "人工验收",
      "seconds": 510
    }
  ]
};
