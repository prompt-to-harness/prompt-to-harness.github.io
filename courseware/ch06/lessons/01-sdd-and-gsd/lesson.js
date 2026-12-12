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
      "label": "用 GSD 管理需求变更",
      "title": "用 GSD 管理需求变更",
      "lead": "前两章，我们写好了规范，做出了 JSON Diff；这一章，我们用 GSD 按新需求改代码、做测试",
      "html": "<div class=\"ch6-intro\"><div data-reveal=\"0\">\n    <div class=\"ch6-intro-stage\">\n      <span>第 4 章</span>\n      <svg viewBox=\"0 0 220 180\" aria-hidden=\"true\" stroke=\"currentColor\"\n           stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\" fill=\"none\">\n        \n<path fill=\"#e6dfce\" d=\"M37 29L148 13l18 136-110 14Z\"/>\n<path fill=\"#fffdf6\" d=\"M47 20L159 12l10 140-111 5Z\"/>\n<path fill=\"#fffef9\" d=\"M62 14Q99 13 152 17l23 24-5 119-112-4Z\"/>\n<path fill=\"#ede7d8\" d=\"M152 17l-2 24h25Z\"/>\n<path d=\"M80 40l47 1M79 52l55 1\" stroke-width=\"5\"/>\n<path d=\"M79 76l70 2M78 90l60 2M77 105l67 2M77 120l46 1M76 135l33 1\"/>\n<g transform=\"rotate(34 173 96)\">\n  <path fill=\"#ffcf6d\" d=\"M164 36h18v100l-9 21-9-21Z\"/>\n  <path fill=\"#ef9e88\" d=\"M164 51V37q8-6 18 0v14Z\"/>\n  <path fill=\"#fff4cf\" d=\"M164 136l9 21 9-21Z\"/>\n  <path d=\"M173 57v78m-2 16h4\"/>\n</g>\n\n      </svg>\n      <strong>写好规范</strong>\n    </div>\n<svg class=\"ch6-intro-arrow\" viewBox=\"0 0 120 50\" aria-hidden=\"true\">\n  <path d=\"M5 33Q56 3 113 28M94 10l19 18-25 8\" stroke=\"currentColor\"\n        fill=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>\n\n    <div class=\"ch6-intro-stage\">\n      <span>第 5 章</span>\n      <svg viewBox=\"0 0 220 180\" aria-hidden=\"true\" stroke=\"currentColor\"\n           stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\" fill=\"none\">\n        \n<path fill=\"#fffef9\" d=\"M18 23Q100 21 203 23q8 0 8 9l-1 112q0 8-9 8L18 151q-9 0-9-9L8 32q0-9 10-9Z\"/>\n<path fill=\"currentColor\" opacity=\".12\" d=\"M9 24h201v28H9Z\"/>\n<path d=\"M9 52q102-2 201 0M22 38h1m10 0h1m10 0h1\" stroke-width=\"4\"/>\n<path fill=\"#ffe1db\" stroke=\"none\" d=\"M23 66h173v30H23Z\"/>\n<path fill=\"#d9f1df\" stroke=\"none\" d=\"M23 102h173v30H23Z\"/>\n<g stroke=\"none\" font-weight=\"600\">\n  <text x=\"63\" y=\"44\" fill=\"currentColor\" font-size=\"18\">JSON Diff</text>\n  <g font-family=\"monospace\" font-size=\"21\">\n    <text x=\"33\" y=\"88\" fill=\"#a43d36\">− age: 20</text>\n    <text x=\"33\" y=\"124\" fill=\"#176543\">+ age: 21</text>\n  </g>\n</g>\n\n      </svg>\n      <strong>做出功能</strong>\n    </div></div><div data-reveal=\"1\">\n<svg class=\"ch6-intro-arrow\" viewBox=\"0 0 120 50\" aria-hidden=\"true\">\n  <path d=\"M5 33Q56 3 113 28M94 10l19 18-25 8\" stroke=\"currentColor\"\n        fill=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>\n\n    <div class=\"ch6-intro-stage\">\n      <span>第 6 章</span>\n      <svg viewBox=\"0 0 280 180\" aria-hidden=\"true\" stroke=\"currentColor\"\n           stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\" fill=\"none\">\n        \n<path fill=\"#fffef9\" d=\"M18 23Q100 21 203 23q8 0 8 9l-1 112q0 8-9 8L18 151q-9 0-9-9L8 32q0-9 10-9Z\"/>\n<path fill=\"currentColor\" opacity=\".12\" d=\"M9 24h201v28H9Z\"/>\n<path d=\"M9 52q102-2 201 0M22 38h1m10 0h1m10 0h1\" stroke-width=\"4\"/>\n<path fill=\"#ffe1db\" stroke=\"none\" d=\"M23 66h173v30H23Z\"/>\n<path fill=\"#d9f1df\" stroke=\"none\" d=\"M23 102h173v30H23Z\"/>\n<g stroke=\"none\" font-weight=\"600\">\n  <text x=\"63\" y=\"44\" fill=\"currentColor\" font-size=\"18\">JSON Diff</text>\n  <g font-family=\"monospace\" font-size=\"21\">\n    <text x=\"33\" y=\"88\" fill=\"#a43d36\">− age: 20</text>\n    <text x=\"33\" y=\"124\" fill=\"#176543\">+ age: 21</text>\n  </g>\n</g>\n\n<g transform=\"rotate(8 228 35)\">\n  <path fill=\"#ffe487\" stroke=\"#996b20\" d=\"M182 8h91l-1 51-15 13h-75Z\"/>\n  <path fill=\"#f9c44f\" stroke=\"#996b20\" d=\"M257 72V58h15Z\"/>\n  <text x=\"194\" y=\"46\" stroke=\"none\" fill=\"#634309\" font-size=\"22\" font-weight=\"700\">新需求</text>\n</g>\n<g transform=\"rotate(-5 220 125)\">\n  <path fill=\"#fffef9\" d=\"M184 87h78v81h-78Z\"/>\n  <path fill=\"#98d4ba\" d=\"M205 82h35v12h-35Z\"/>\n  <path d=\"M196 109l5 5 10-12m-15 26 5 5 10-12m-15 26 5 5 10-12M221 110h29m-29 19h23m-23 19h27\"/>\n</g>\n\n      </svg>\n      <strong>改代码、做测试</strong>\n    </div></div></div>",
      "steps": [
        "前两章做出了 JSON Diff",
        "按新需求改代码、做测试"
      ],
      "script": [
        "【操作提示｜停留在 p01 第 1 步，从左边的文档指向中间的 JSON Diff 窗口】\n\n哈喽，大家好，欢迎来到第六章。前两章，咱们先写好了开发规范，又照着规范做出了 JSON Diff。",
        "【操作提示｜推进第 2 步，指向右边的新需求便签和测试清单，讲完进入 p01a】\n\n现在，需求变了，代码该怎么改？改完了，怎么知道原来的功能有没有被改坏？这一章，咱们就用 GSD 来做这次修改。"
      ],
      "teaching": [],
      "source": "index.html#p01",
      "seconds": 60
    },
    {
      "id": "p01a",
      "segment": "开篇",
      "label": "JSON Diff 是怎么做出来的？",
      "title": "JSON Diff 是怎么做出来的？",
      "lead": "",
      "html": "<div class=\"ch6-recap ch6-keep-lit\"><div data-reveal=\"0\"><b>第 4 章</b><h3>先想清楚要做什么</h3><div class=\"ch6-recap-art\"><svg class=\"ch6-sketch\" viewBox=\"0 0 300 220\" aria-hidden=\"true\"\n        stroke-linecap=\"round\" stroke-linejoin=\"round\">\n  <g stroke=\"#5284bd\" stroke-width=\"2.5\">\n    <rect x=\"55\" y=\"33\" width=\"124\" height=\"155\" rx=\"8\" fill=\"#d5e8ff\" transform=\"rotate(-13 117 110)\"/>\n    <g transform=\"rotate(-5 138 105)\">\n      <rect x=\"76\" y=\"18\" width=\"124\" height=\"165\" rx=\"8\" fill=\"white\"/>\n      <path d=\"M96 46h50\" stroke-width=\"9\"/>\n      <path d=\"M96 70h82 M96 86h68 M96 102h78 M96 118h52 M96 134h70 M96 150h48\" stroke=\"#a6c4e9\" stroke-width=\"5\"/>\n    </g>\n  </g>\n\n  <g transform=\"rotate(8 198 136)\">\n    <rect x=\"141\" y=\"72\" width=\"114\" height=\"130\" rx=\"9\" fill=\"#effbf6\" stroke=\"#238975\" stroke-width=\"2.5\"/>\n    <rect x=\"173\" y=\"64\" width=\"50\" height=\"16\" rx=\"5\" fill=\"#238975\"/>\n    <path d=\"M158 107l6 6 12-15 M158 139l6 6 12-15 M158 171l6 6 12-15\" stroke=\"#138467\" stroke-width=\"5\" fill=\"none\"/>\n    <path d=\"M190 107h46 M190 139h39 M190 171h44\" stroke=\"#87bbae\" stroke-width=\"6\"/>\n  </g>\n</svg></div><div>写了 5 份规范文档<br>准备了 20 组例子</div></div><div class=\"ch6-recap-arrow\" data-reveal=\"1\">照着做<svg viewBox=\"0 0 120 38\" aria-hidden=\"true\"><path d=\"M5 28 Q56 1 113 26 M98 9 L113 26 L91 31\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg></div><div data-reveal=\"1\"><b>第 5 章</b><h3>再动手把它做出来</h3><div class=\"ch6-recap-art\"><div class=\"ch6-example\"><img src=\"external/json-diff-c03.png\" alt=\"JSON Diff 结果：删除 active，新增 role，age 改为 21\"><svg viewBox=\"0 0 508 208\" aria-hidden=\"true\"><path d=\"M389 102C357 104 353 141 403 142S470 97 392 100\" fill=\"none\" stroke=\"#b35616\" stroke-width=\"3\" stroke-linecap=\"round\"/></svg></div></div><div>做出了 JSON Diff<br>用这些例子检查结果</div></div></div>",
      "steps": [
        "第 4 章：先想清楚要做什么",
        "第 5 章：再动手把它做出来"
      ],
      "script": [
        "【操作提示｜停在 p01a 第 1 步，指向左边的文档和清单】\n\n第 4 章，我们把 JSON Diff 要做成什么样，写进了五份规范文档，还准备了二十组例子。",
        "【操作提示｜推进第 2 步，指向右图圈出的 age，讲完进入 p02】\n\n第 5 章，我们照着文档做出了 JSON Diff，再用这些例子检查结果。比如，年龄从二十改成了二十一，图里就得标出这个变化。\n\n先放下这个例子，回头看看咱们是怎么做开发的。"
      ],
      "teaching": [],
      "source": "index.html#p01a",
      "seconds": 60
    },
    {
      "id": "p02",
      "segment": "认清 SDD 与 GSD",
      "label": "我们用的这种开发方法，叫什么？",
      "title": "我们用的这种开发方法，叫什么？",
      "lead": "",
      "html": "\n    <div class=\"ch6-method ch6-keep-lit\">\n      <div data-reveal=\"0\"><svg class=\"ch6-sketch\" viewBox=\"0 0 300 220\" aria-hidden=\"true\"\n        stroke-linecap=\"round\" stroke-linejoin=\"round\">\n  <g stroke=\"#5284bd\" stroke-width=\"2.5\">\n    <rect x=\"55\" y=\"33\" width=\"124\" height=\"155\" rx=\"8\" fill=\"#d5e8ff\" transform=\"rotate(-13 117 110)\"/>\n    <g transform=\"rotate(-5 138 105)\">\n      <rect x=\"76\" y=\"18\" width=\"124\" height=\"165\" rx=\"8\" fill=\"white\"/>\n      <path d=\"M96 46h50\" stroke-width=\"9\"/>\n      <path d=\"M96 70h82 M96 86h68 M96 102h78 M96 118h52 M96 134h70 M96 150h48\" stroke=\"#a6c4e9\" stroke-width=\"5\"/>\n    </g>\n  </g>\n\n<g transform=\"rotate(35 203 105)\" stroke=\"#815421\" stroke-width=\"3\">\n  <path d=\"M190 37h26v125l-13 27-13-27Z\" fill=\"#ffcf62\"/>\n  <path d=\"M190 53h26V37h-26Z\" fill=\"#ff9584\"/>\n  <path d=\"M190 162h26l-13 27Z\" fill=\"#ffedcd\"/>\n  <path d=\"M203 64v92M203 183v4\" stroke-width=\"5\"/>\n</g></svg><strong>写清楚要求</strong>要做成什么样？</div>\n      <div data-reveal=\"1\">\n<svg class=\"ch6-intro-arrow\" viewBox=\"0 0 120 50\" aria-hidden=\"true\">\n  <path d=\"M5 33Q56 3 113 28M94 10l19 18-25 8\" stroke=\"currentColor\"\n        fill=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>\n</div>\n      <div data-reveal=\"1\"><svg class=\"ch6-sketch\" viewBox=\"0 0 300 220\" aria-hidden=\"true\"\n        stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<g stroke=\"#374b64\" stroke-width=\"4\">\n  <rect x=\"25\" y=\"32\" width=\"210\" height=\"149\" rx=\"10\" fill=\"#fff\"/>\n  <path d=\"M26 62h208\"/>\n  <path d=\"M46 47h1m14 0h1m14 0h1\" stroke-width=\"8\"/>\n</g>\n<g stroke-width=\"8\">\n  <path d=\"M49 84h36m-36 66h22\" stroke=\"#8664aa\"/>\n  <path d=\"M103 84h65M70 106h35M70 128h78\" stroke=\"#398ab1\"/>\n  <path d=\"M121 106h61\" stroke=\"#149371\"/>\n</g><g transform=\"translate(155 96) scale(.57)\">\n  <g stroke=\"#5284bd\" stroke-width=\"2.5\">\n    <rect x=\"55\" y=\"33\" width=\"124\" height=\"155\" rx=\"8\" fill=\"#d5e8ff\" transform=\"rotate(-13 117 110)\"/>\n    <g transform=\"rotate(-5 138 105)\">\n      <rect x=\"76\" y=\"18\" width=\"124\" height=\"165\" rx=\"8\" fill=\"white\"/>\n      <path d=\"M96 46h50\" stroke-width=\"9\"/>\n      <path d=\"M96 70h82 M96 86h68 M96 102h78 M96 118h52 M96 134h70 M96 150h48\" stroke=\"#a6c4e9\" stroke-width=\"5\"/>\n    </g>\n  </g>\n</g></svg><strong>照着要求写代码</strong>怎么把它做出来？</div>\n      <div data-reveal=\"1\">\n<svg class=\"ch6-intro-arrow\" viewBox=\"0 0 120 50\" aria-hidden=\"true\">\n  <path d=\"M5 33Q56 3 113 28M94 10l19 18-25 8\" stroke=\"currentColor\"\n        fill=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>\n</div>\n      <div data-reveal=\"1\"><svg class=\"ch6-sketch\" viewBox=\"0 0 300 220\" aria-hidden=\"true\"\n        stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(-125 -54) scale(1.28)\">\n  <g transform=\"rotate(8 198 136)\">\n    <rect x=\"141\" y=\"72\" width=\"114\" height=\"130\" rx=\"9\" fill=\"#effbf6\" stroke=\"#238975\" stroke-width=\"2.5\"/>\n    <rect x=\"173\" y=\"64\" width=\"50\" height=\"16\" rx=\"5\" fill=\"#238975\"/>\n    <path d=\"M158 107l6 6 12-15 M158 139l6 6 12-15 M158 171l6 6 12-15\" stroke=\"#138467\" stroke-width=\"5\" fill=\"none\"/>\n    <path d=\"M190 107h46 M190 139h39 M190 171h44\" stroke=\"#87bbae\" stroke-width=\"6\"/>\n  </g>\n</g><g transform=\"translate(155 96) scale(.57)\">\n  <g stroke=\"#5284bd\" stroke-width=\"2.5\">\n    <rect x=\"55\" y=\"33\" width=\"124\" height=\"155\" rx=\"8\" fill=\"#d5e8ff\" transform=\"rotate(-13 117 110)\"/>\n    <g transform=\"rotate(-5 138 105)\">\n      <rect x=\"76\" y=\"18\" width=\"124\" height=\"165\" rx=\"8\" fill=\"white\"/>\n      <path d=\"M96 46h50\" stroke-width=\"9\"/>\n      <path d=\"M96 70h82 M96 86h68 M96 102h78 M96 118h52 M96 134h70 M96 150h48\" stroke=\"#a6c4e9\" stroke-width=\"5\"/>\n    </g>\n  </g>\n</g></svg><strong>对照要求验收</strong>做出来的对不对？</div>\n      <div class=\"ch6-method-name\" data-reveal=\"2\">\n        <svg viewBox=\"0 0 960 42\" aria-hidden=\"true\">\n          <path d=\"M4 3Q4 23 32 21L455 20Q478 20 480 39Q483 20 509 20L931 21Q955 21 956 3\"\n                stroke=\"#ad792e\" fill=\"none\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n        </svg>\n        <strong>规范驱动开发（SDD）</strong>Spec-Driven Development\n      </div>\n    </div>",
      "steps": [
        "写清楚要求",
        "写代码和验收都用同一份规范",
        "规范驱动开发（SDD）"
      ],
      "script": [
        "【操作提示｜停在 p02 第 1 步，指向蓝色文档】\n\n写代码之前，咱们先把两件事写清楚：功能要做成什么样？怎么判断做得对不对？",
        "【操作提示｜推进第 2 步，依次指向编辑器和验收清单旁的蓝色文档】\n\n接下来，Codex 照着这些要求写代码。等代码写完了，我们再拿同一份要求逐条验收。你看，写代码和验收，用的都是这份规范。",
        "【操作提示｜推进第 3 步，指向括号下的方法名，讲完进入 p03】\n\n用规范来指导开发和验收，这就叫规范驱动开发，英文是 Spec-Driven Development，简称 SDD。\n\n前面两章，咱们没装 GSD，也用上了 SDD。那现在为什么还要用 GSD 呢？"
      ],
      "teaching": [],
      "source": "index.html#p02",
      "seconds": 90
    },
    {
      "id": "p03",
      "segment": "认清 SDD 与 GSD",
      "label": "已经会用 SDD 了，为什么还需要 GSD？",
      "title": "已经会用 SDD 了，为什么还需要 GSD？",
      "lead": "",
      "html": "\n    <div class=\"ch6-work-plan ch6-keep-lit\">\n      <div class=\"ch6-plan-answer\" data-reveal=\"0\">\n        <p>照着规范写代码、验结果，我们已经会了</p>\n        <strong>有了 GSD，就不用每次都从头安排工作了</strong>\n      </div>\n      <div class=\"work-route\" data-reveal=\"0\">\n        <b>以前<br>我们自己安排</b>\n        <div class=\"route-stop\"><svg viewBox=\"0 0 78 66\" fill=\"none\" stroke=\"#293c50\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><path fill=\"#91c7ef\" d=\"M7 62Q6 37 29 37T54 61Z\"/>\n      <circle cx=\"29\" cy=\"23\" r=\"18\" fill=\"#ffdeb1\"/>\n      <path fill=\"#36485e\" d=\"M10 23Q6 3 28 4Q48 1 48 23L34 13Q29 19 10 23Z\"/>\n      <path d=\"M24 24v2m12-3v2m-11 6q5 4 9-1\"/>\n      <path fill=\"#d4ecff\" d=\"M41 34L69 31L72 60L44 63Z\"/><path d=\"M48 42l14-2m-13 9 14-2\"/></svg><b>我们定要求</b></div>\n        <div class=\"route-stop\"><svg viewBox=\"0 0 78 66\" fill=\"none\" stroke=\"#293c50\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><path fill=\"#ffda80\" d=\"M3 13L34 6L41 39L10 44Z\"/>\n      <path fill=\"#f2b29b\" d=\"M42 6L74 13L68 45L36 38Z\"/>\n      <path fill=\"#a8dfce\" d=\"M23 29L55 26L58 59L25 62Z\"/>\n      <path d=\"M11 21l16-4m21 0 15 4M30 40l16-2m-15 9 11-1\"/></svg><b>怎么拆任务？</b></div>\n        <div class=\"route-stop\"><svg viewBox=\"0 0 78 66\" fill=\"none\" stroke=\"#293c50\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><path fill=\"#fffdf7\" d=\"M14 6L64 5L65 61L13 62Z\"/>\n      <path fill=\"#ffda80\" d=\"M26 3H51V13H26Z\"/>\n      <path d=\"M36 23h20M36 38h19M36 52h20\"/>\n      <path stroke=\"#167460\" d=\"M21 22l4-3v7m-4 11q1-6 6-3t-6 7h7m-7 8q9-3 4 3 6 4-4 5\"/></svg><b>先做哪一个？</b></div>\n        <div class=\"route-stop\"><svg viewBox=\"0 0 78 66\" fill=\"none\" stroke=\"#293c50\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><path fill=\"#a6cff7\" d=\"M9 52L10 10L67 9L69 52Z\"/>\n      <path fill=\"#fffdf7\" d=\"M3 52H75L70 59H9Z\"/>\n      <path d=\"M28 23l-9 8 10 7m20-15 9 7-9 8M42 19l-7 23\"/></svg><b>让 Codex 写代码</b></div>\n        <div class=\"route-stop\"><svg viewBox=\"0 0 78 66\" fill=\"none\" stroke=\"#293c50\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><circle cx=\"32\" cy=\"27\" r=\"22\" fill=\"#d1eee6\"/>\n      <path fill=\"#ffda80\" d=\"M45 44L52 37L71 55L64 62Z\"/>\n      <path stroke=\"#10755a\" stroke-width=\"5\" d=\"M20 27l9 8 15-17\"/></svg><b>怎么查结果？</b></div>\n        <div class=\"route-stop\"><svg viewBox=\"0 0 78 66\" fill=\"none\" stroke=\"#293c50\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><path fill=\"#ffda80\" d=\"M9 7L59 5L61 61L10 62Z\"/>\n      <path fill=\"#fffdf7\" d=\"M14 9L55 7L56 57L15 59Z\"/>\n      <path d=\"M7 18h11M7 32h11M7 46h11M25 19h21M25 30h17\"/>\n      <path fill=\"#f6a584\" d=\"M36 52L39 41L66 14L74 22L46 49Z\"/></svg><b>做到哪了？</b></div>\n      </div>\n      <div class=\"work-route with-gsd\" data-reveal=\"1\">\n        <b>现在<br>GSD 帮忙安排</b>\n        <div class=\"route-stop\"><svg viewBox=\"0 0 78 66\" fill=\"none\" stroke=\"#293c50\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><path fill=\"#91c7ef\" d=\"M7 62Q6 37 29 37T54 61Z\"/>\n      <circle cx=\"29\" cy=\"23\" r=\"18\" fill=\"#ffdeb1\"/>\n      <path fill=\"#36485e\" d=\"M10 23Q6 3 28 4Q48 1 48 23L34 13Q29 19 10 23Z\"/>\n      <path d=\"M24 24v2m12-3v2m-11 6q5 4 9-1\"/>\n      <path fill=\"#d4ecff\" d=\"M41 34L69 31L72 60L44 63Z\"/><path d=\"M48 42l14-2m-13 9 14-2\"/></svg><b>我们定要求</b></div>\n        <div class=\"route-stop route-pair\"><svg viewBox=\"0 0 78 66\" fill=\"none\" stroke=\"#293c50\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><path fill=\"#fffdf7\" d=\"M14 6L64 5L65 61L13 62Z\"/>\n      <path fill=\"#ffda80\" d=\"M26 3H51V13H26Z\"/>\n      <path d=\"M36 23h20M36 38h19M36 52h20\"/>\n      <path stroke=\"#167460\" d=\"M21 22l4-3v7m-4 11q1-6 6-3t-6 7h7m-7 8q9-3 4 3 6 4-4 5\"/></svg><b>GSD 拆任务、排顺序</b></div>\n        <div class=\"route-stop route-pair\"><svg viewBox=\"0 0 78 66\" fill=\"none\" stroke=\"#293c50\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><path fill=\"#a6cff7\" d=\"M9 52L10 10L67 9L69 52Z\"/>\n      <path fill=\"#fffdf7\" d=\"M3 52H75L70 59H9Z\"/>\n      <path d=\"M28 23l-9 8 10 7m20-15 9 7-9 8M42 19l-7 23\"/></svg><svg viewBox=\"0 0 78 66\" fill=\"none\" stroke=\"#293c50\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><circle cx=\"32\" cy=\"27\" r=\"22\" fill=\"#d1eee6\"/>\n      <path fill=\"#ffda80\" d=\"M45 44L52 37L71 55L64 62Z\"/>\n      <path stroke=\"#10755a\" stroke-width=\"5\" d=\"M20 27l9 8 15-17\"/></svg><b>Codex 按计划做、照要求查</b></div>\n        <div class=\"route-stop\"><svg viewBox=\"0 0 78 66\" fill=\"none\" stroke=\"#293c50\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><path fill=\"#ffda80\" d=\"M9 7L59 5L61 61L10 62Z\"/>\n      <path fill=\"#fffdf7\" d=\"M14 9L55 7L56 57L15 59Z\"/>\n      <path d=\"M7 18h11M7 32h11M7 46h11M25 19h21M25 30h17\"/>\n      <path fill=\"#f6a584\" d=\"M36 52L39 41L66 14L74 22L46 49Z\"/></svg><b>GSD 记进度</b></div>\n      </div>\n      <div class=\"work-next\" data-reveal=\"2\">\n        <div><svg viewBox=\"0 0 78 66\" fill=\"none\" stroke=\"#293c50\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><path fill=\"#ffda80\" d=\"M45 6A28 28 0 1 0 66 46Q29 49 45 6Z\"/><path d=\"M59 8v13m-6-6h12\"/></svg>今天先到这儿<b>✓ 第 1 项　✓ 第 2 项　□ 第 3 项</b></div>\n        <span aria-hidden=\"true\"></span>\n        <div><svg viewBox=\"0 0 78 66\" fill=\"none\" stroke=\"#293c50\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\"><circle cx=\"39\" cy=\"33\" r=\"18\" fill=\"#ffce61\"/><path d=\"M39 2v7m0 48v7M8 33h7m48 0h7M17 11l6 6m32 32 6 6M17 55l6-6m32-32 6-6\"/></svg>明天看记录，<strong>从第 3 项接着做</strong></div>\n      </div>\n    </div>",
      "steps": [
        "我们自己安排",
        "GSD 帮忙安排",
        "明天从哪儿接着做？"
      ],
      "script": [
        "【操作提示｜沿上面这条路线，从拿着规范的人指到最右边的笔记本】\n\n照着规范写代码、验结果，咱们已经会了。那 GSD 能帮上什么忙呢？有了它，咱们就不用每次都从头安排工作了。\n\n回想一下，前两章咱们做 JSON Diff，得把活儿拆成几个任务，排好顺序，再让 Codex 写代码。写完了，怎么查结果？做到哪儿了？这些事，咱们都得自己操心。",
        "【操作提示｜推进第 2 步，对照两行开头的人物，再沿下方路线指向任务清单、电脑和笔记本】\n\n看下面这条路。要改什么、怎样才算改对，还是咱们定。接下来，GSD 帮咱们拆任务、排顺序。咱们确认好计划，Codex 就按计划做，照着要求检查。做完了哪些，GSD 也会记下来。",
        "【操作提示｜推进第 3 步，从月亮旁的两项勾选指向太阳旁的第 3 项，讲完进入 p03a】\n\n比方说，一共三个任务，今天做完两个，先收工了。明天从哪儿接着做？打开项目，看看记录，前两项都打了勾，那就从第三项接着来。\n\n那要是换了个 AI 来接着做，它怎么知道咱们之前定了什么、做了什么呢？"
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
      "lead": "假如要让 JSON Diff 忽略时间戳，GSD 会怎么做？",
      "html": "<div class=\"p03a-grid\"><div class=\"p03a-shot\"><div class=\"p-shot\" style=\"--shot-h:356px\" data-reveal=\"0\"><div class=\"p-page\"><div class=\"p-page-bar\"><i></i><i></i><i></i>github.com · open-gsd/gsd-core · v1.24.0</div><a href=\"external/github-gsd-core-overview.png\"><img src=\"external/github-gsd-core-overview.png\" alt=\"GSD Core 官方 README 中 What is GSD Core 与 How it works 截图\"></a></div></div></div><div class=\"p03a-loop\"><div class=\"gsd-lines\"><span data-reveal=\"1\">时间戳不同，算不算差异？</span><span data-reveal=\"2\">先读配置，再改比较逻辑，最后补测试</span><span data-reveal=\"3\">只跳过时间戳，其他字段照常比</span><span data-reveal=\"4\">时间戳忽略了，价格变了还能查出来吗？</span><span data-reveal=\"5\">两项都通过了，再提交改动</span><span data-reveal=\"6\">下一个功能，再从商量开始</span></div><div class=\"gsd-actions\"><div class=\"gsd-action\" data-reveal=\"1\"><svg aria-hidden=\"true\" viewBox=\"0 0 72 62\"><path fill=\"#a8dcd6\" d=\"M7 8L49 6Q54 6 54 12V34H25L13 44V34H6Z\"/><path d=\"M15 18H42M16 25H30\"/><path fill=\"#ffdf91\" d=\"M34 25L68 26V49H62L63 57L51 49H33Z\"/><path d=\"M41 37H59\"/></svg><b>1 商量好</b><small>Discuss</small></div><div class=\"gsd-action\" data-reveal=\"2\"><svg aria-hidden=\"true\" viewBox=\"0 0 72 62\"><path fill=\"#fffdf7\" d=\"M14 8L59 6L61 55L16 57Z\"/><path fill=\"#ffda80\" d=\"M26 4H47V14H26Z\"/><path d=\"M35 23H51M35 34H52M35 45H48\"/><path stroke=\"#087967\" d=\"M21 22l3 3 6-7M21 33l3 3 6-7M22 44l3 3 6-7\"/></svg><b>2 拆任务</b><small>Plan</small></div><div class=\"gsd-action\" data-reveal=\"3\"><svg aria-hidden=\"true\" viewBox=\"0 0 72 62\"><path fill=\"#bcdafa\" d=\"M9 45L10 9L62 8L63 45Z\"/><path fill=\"#fffdf7\" d=\"M3 45H69L63 53H10Z\"/><path d=\"M26 20L18 27L26 34M46 20L54 27L46 34M39 17L33 37\"/></svg><b>3 写代码</b><small>Execute</small></div><div class=\"gsd-action\" data-reveal=\"4\"><svg aria-hidden=\"true\" viewBox=\"0 0 72 62\"><path fill=\"#ffc78d\" d=\"M42 39L48 33L66 51Q67 58 59 58Z\"/><circle cx=\"30\" cy=\"25\" r=\"21\" fill=\"#fffdf7\"/><path stroke=\"#087967\" stroke-width=\"4\" d=\"M19 25L27 33L41 17\"/></svg><b>4 做检查</b><small>Verify</small></div><div class=\"gsd-action\" data-reveal=\"5\"><svg aria-hidden=\"true\" viewBox=\"0 0 72 62\"><path fill=\"#ffda91\" d=\"M9 16L35 4L62 15V44L36 57L9 44Z\"/><path d=\"M9 16L36 28L62 15M36 28V57M22 10L49 22V32\"/><circle cx=\"56\" cy=\"44\" r=\"13\" fill=\"#087967\"/><path stroke=\"white\" d=\"M49 44L54 49L63 39\"/></svg><b>5 交付</b><small>Ship</small></div></div><div class=\"gsd-back\" data-reveal=\"4\">没过，改了再查</div><div class=\"gsd-records\"><span data-reveal=\"1\">讨论记录</span><span data-reveal=\"2\">任务清单</span><span data-reveal=\"3\">完成记录</span><span data-reveal=\"4\">检查结果</span></div><div class=\"gsd-takeaway\" data-reveal=\"6\">每一步都写下来，换个 AI 也能接着干</div></div></div><div class=\"p-bar is-light\" data-reveal=\"6\">本章用 <b>v1.24.0</b>，只走一轮，做一次小改动</div>",
      "steps": [
        "看官方 README",
        "商量好",
        "拆任务",
        "写代码",
        "做检查",
        "交付",
        "换个 AI 怎么接着做"
      ],
      "script": [
        "【操作提示｜看左侧 README 第一段和 How it works】\n\n官方把这个问题叫 context rot。聊得越长，AI 越容易漏掉前面定好的要求。GSD 的做法是把调研、写代码这些活分给其他 AI，分别开新对话来做。那新来的 AI 怎么知道前面商量了什么？",
        "【操作提示｜指向商量好和讨论记录】\n\n举个例子。假如我们用 JSON Diff 比较两份商品数据，价格没变，只有更新时间变了，这算不算差异？咱们先商量好：这次忽略时间戳，价格变了还是得报。把这条决定写下来。",
        "【操作提示｜指向拆任务和任务清单】\n\n接着看现有代码，把活拆开。先从配置里读出要忽略的字段，再改比较逻辑，最后补测试。这就是下一步要用的任务清单。",
        "【操作提示｜指向写代码和完成记录】\n\n负责写代码的 AI 拿到清单，照着前面定的规则改。改完还要记下改了什么，方便后面的人查。",
        "【操作提示｜从做检查沿橙色箭头回到写代码】\n\n怎么查？先只改时间戳，应该看不到差异。再把价格从十块改成二十块，这次必须报出来。要是连价格变化也漏了，就顺着橙色箭头回去改代码，改完两项都再查一遍。",
        "【操作提示｜沿绿色箭头指向交付】\n\n两项都通过了，才提交这次改动，发起合并请求，把这一轮的记录整理好。",
        "【操作提示｜指回第一步，扫过下方四份记录和版本提示】\n\n下一个功能，再从商量开始。现在看下面这几张纸。哪怕换个 AI，它也能从文件里看到之前怎么定的、做到了哪儿、还有什么没通过，不用从头翻聊天记录。刚才只是举例，本章用的是固定版本 v1.24.0，只走一轮小改动。那 GSD 也写文档，咱们第四章写好的那几份怎么办？"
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
      "seconds": 210
    },
    {
      "id": "p04",
      "segment": "认清 SDD 与 GSD",
      "label": "原来的规范还算数吗",
      "title": "用上 GSD，原来的规范还算数吗？",
      "lead": "算数。SDD 和 GSD 不冲突，GSD 照着原规范安排工作。",
      "html": "\n    <div class=\"ch6-age-layout ch6-keep-lit\">\n      \n    <div class=\"ch6-age-paper\" data-reveal=\"0\">\n      <small>第四章定好的要求</small>\n      <strong><code>age</code> 20 → 21</strong>\n      <p>结果里<span class=\"ch6-age-rule\">要标出 <code>age</code> 的变化</span></p>\n    </div>\n    \n      <span class=\"ch6-age-arrow\" aria-hidden=\"true\" data-reveal=\"1\">⟶</span>\n      <div class=\"ch6-age-task\" data-reveal=\"1\">\n        <small>GSD 的待办</small>\n        <p>□ 把这个例子写成自动化测试</p>\n      </div>\n      <span class=\"ch6-age-emphasis\" data-reveal=\"2\" aria-hidden=\"true\"></span>\n    </div>\n    ",
      "steps": [
        "看原规范",
        "照着要求排任务",
        "计划写错了，改哪边？"
      ],
      "script": [
        "【操作提示｜指左边蓝纸上的 age】\n\n算数。SDD 和 GSD 不冲突。第四章咱们已经定好了，年龄从二十变成二十一，比较结果里就得标出 age 的变化。",
        "【操作提示｜沿箭头指向右边的待办】\n\n现在想让每次改完代码都能检查这一条，GSD 就可以照着原规范排个任务：把这个例子写成自动化测试。",
        "【操作提示｜指回蓝纸上的下划线】\n\n假如计划里写的是“忽略年龄变化”，该改哪边？改右边的计划。真想改这个要求，得先由我们商量好，改了左边的原规范，再让 GSD 跟着调整。那要是项目今天才开工，第一条要求怎么来？"
      ],
      "teaching": [],
      "source": "index.html#p04",
      "seconds": 90
    },
    {
      "id": "p04a",
      "segment": "认清 SDD 与 GSD",
      "label": "新项目还要手建五份文档吗",
      "title": "新项目用 GSD，还要自己建五份文档吗？",
      "lead": "不用逐份建。你定要求，GSD 帮你整理。",
      "html": "\n    <div class=\"ch6-age-layout ch6-age-conversation ch6-keep-lit\">\n      <div class=\"ch6-age-chat\">\n        <p data-reveal=\"0\"><b>我</b>我想比较两份 JSON，看看哪里变了</p>\n        <p class=\"ch6-age-question\" data-reveal=\"1\"><b>GSD</b>年龄从 20 变成 21，结果该怎么显示？</p>\n        <p data-reveal=\"2\"><b>我</b>标出 <code>age</code>，让我看见它从 20 变成了 21</p>\n      </div>\n      <span class=\"ch6-age-arrow\" aria-hidden=\"true\" data-reveal=\"3\">⟶</span>\n      \n    <div class=\"ch6-age-paper\" data-reveal=\"3\">\n      <small>我们定下的要求</small>\n      <strong><code>age</code> 20 → 21</strong>\n      <p>结果里<span class=\"ch6-age-rule\">要标出 <code>age</code> 的变化</span></p>\n    </div>\n    \n    </div>\n    ",
      "steps": [
        "说说想做什么",
        "问具体一点",
        "说清想看到的结果",
        "写下要求，一起确认"
      ],
      "script": [
        "【操作提示｜指左侧第一句话】\n\n新项目可以直接用 GSD，不用先像第四章那样，自己一个个建文件。假设咱们从头做 JSON Diff，先告诉它：我想比较两份 JSON，看看哪里变了。",
        "【操作提示｜展开 GSD 的追问】\n\n接下来可以这样聊。比如 GSD 问，年龄从二十变成二十一，你希望结果怎么显示？",
        "【操作提示｜展开人的回答】\n\n光告诉我“两份数据不一样”还不够。我要看见是哪一项变了，还要知道它原来是多少，现在是多少。",
        "【操作提示｜沿箭头指向右边的规范纸】\n\nGSD 可以把刚才商量的要求写下来，咱们再看一眼：拿二十和二十一来试，结果里能看出 age 的变化。这就是咱们要的。第四章练的这一步，以后用 GSD 也用得上。回到手头已经做好的 JSON Diff，接下来看看，让 GSD 接手前要核对什么。"
      ],
      "teaching": [],
      "source": "index.html#p04a",
      "seconds": 120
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
            "text": "在 JSON Crack 课程副本根目录做本地安装示例；安装后需新开 Codex CLI 会话。",
            "code": "npx @opengsd/gsd-core@1.24.0 --codex --local"
          }
        ],
        "note": "本折叠框仅供核对固定版本与环境门槛；请先核对当前目录和安装范围。"
      },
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
      "seconds": 120
    },
    {
      "label": "认清 SDD 与 GSD",
      "seconds": 600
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
