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
        "【操作提示｜停留在 p01 第 1 步，从左边的文档指向中间的 JSON Diff 窗口】\n\n哈喽，大家好，欢迎来到第六章。前两章，咱们先写好了规范文档，又按照文档中的计划，在json crack 当中做出 JSON Diff 这个功能。",
        "【操作提示｜推进第 2 步，指向右边的新需求便签和测试清单，讲完进入 p01a】\n\n假设，需求出现变化，代码该怎么改？改完了，怎么知道原来的功能有没有被改坏？这一章，假设咱们就遇到了这种场景，引入 GSD 来完成这次修改。"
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
        "【操作提示｜推进第 2 步，指向右图圈出的 age，讲完进入 p02】\n\n第 5 章，我们照着文档做出了 JSON Diff，再用这些案例做功能验收。\n\n我们来回头看看咱们是怎么做开发的。"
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
        "【操作提示｜推进第 2 步，依次指向编辑器和验收清单旁的蓝色文档】\n\n接下来，Codex 照着这些要求写代码。等代码写完了，我们再拿之前定下的验收案例和验收流程来检查结果。你看，写代码和验收，用的都是这份规范。",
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
        "【操作提示｜沿上面这条路线，从拿着规范的人指到最右边的笔记本】\n\n照着规范文档给 agent 派工作、验结果，咱们已经会了。那 GSD 能帮上什么忙呢？有了它，咱们就不用每次都从头安排工作了。\n\n回想一下，前两章咱们做 JSON Diff，需要拆解需求，然后把需求拆成几个任务，排好顺序，再让 Codex 写代码。写完了，怎么查结果？做到哪儿了？这些事，咱们都得自己操心。",
        "【操作提示｜推进第 2 步，对照两行开头的人物，再沿下方路线指向任务清单、电脑和笔记本】\n\n看下面这条路。拆解需求、定计划、定验收，还是咱们定。接下来，GSD 帮咱们拆任务、排顺序。咱们确认好计划，agent 就按计划做，照着要求检查。做完了哪些，GSD 也会记下来。",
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
        "【操作提示｜看左侧 README 第一段和 How it works】\n\n聊得越长，AI 越容易漏掉前面定好的要求。官方把这个问题叫 context rot。GSD 的做法是把调研、写代码这些活分给其他 agent 或 sub-agent，分别开新对话来做。那新的 agent 怎么知道前面商量了什么？",
        "【操作提示｜指向商量好和讨论记录】\n\n举个例子。假如我们用 JSON Diff 比较两份商品数据，价格没变，只有更新时间变了，这算不算差异？咱们先商量好：这次忽略时间戳，价格变了还是得报。把这条决定写下来。",
        "【操作提示｜指向拆任务和任务清单】\n\n接着看现有代码，把活拆开。先从配置里读出要忽略的字段，再改比较逻辑，最后补测试。这就是下一步要用的任务清单。",
        "【操作提示｜指向写代码和完成记录】\n\n负责写代码的 AI 拿到清单，照着前面定的规则改。改完还要记下改了什么，方便后面的人查。",
        "【操作提示｜从做检查沿橙色箭头回到写代码】\n\n怎么查？先只改时间戳，应该看不到差异。再把价格从十块改成二十块，这次必须报出来。要是连价格变化也漏了，就顺着橙色箭头回去改代码，改完两项都再查一遍。",
        "【操作提示｜沿绿色箭头指向交付】\n\n两项都通过了，才提交这次改动，发起合并请求，把这一轮的记录整理好。",
        "【操作提示｜指回第一步，扫过下方四份记录和版本提示】\n\n下一个功能，再从商量开始。这样看着，是不是很眼熟，其本质上就是将我们前面的 SDD 流程自动化，记忆化，免去人工维护；现在哪怕换个 agent，它也能从文件里看到之前怎么定的、做到了哪儿、还有什么没通过，不用从头翻聊天记录。那 GSD 也写文档，咱们第四章写好的那几份怎么办？"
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
        "【操作提示｜沿箭头指向右边的待办】\n\n现在想让每次代码变动和需求变动，都需要回归测试这个例子，GSD 就可以照着原规范排个任务：把这个例子写成自动化测试。",
        "【操作提示｜指回蓝纸上的下划线】\n\n假设新需求里写的是“忽略年龄变化”，该改哪边？应该改要求，先由我们做决策，再改左边规范文档当中的要求，再让 GSD 跟着调整。那要是项目今天才开工，第一条要求怎么来？"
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
        "【操作提示｜指左侧第一句话】\n\n新项目可以直接用 GSD，不用先像第四章那样，自己一个个建文件。假设咱们从头做 JSON Diff，我们可以先给安装了 gsd core 的 agent 说：我想比较两份 JSON，看看哪里变了。",
        "【操作提示｜展开 GSD 的追问】\n\n接下来可以这样聊。比如 agent 问，年龄从二十变成二十一，你希望结果怎么显示？",
        "【操作提示｜展开人的回答】\n\n光告诉我“两份数据不一样”还不够。我要看见是哪一项变了，还要知道它原来是多少，现在是多少。",
        "【操作提示｜沿箭头指向右边的规范纸】\n\nGSD 可以把刚才商量的要求写下来，咱们再看一眼：拿二十和二十一来试，结果里能看出 age 的变化。这就是咱们要的。是不是很眼熟，第四章咱们在写 acceptance 文档时也做过类似的事情，这一步在 GSD 流程中也用得上。回到手头已经做好的 JSON Diff，接下来看看，让 GSD 接手前要核对什么。"
      ],
      "teaching": [],
      "source": "index.html#p04a",
      "seconds": 120
    },
    {
      "id": "p05",
      "segment": "第一次上手",
      "label": "让 GSD 接手已有项目，第一步做什么？",
      "title": "让 GSD 接手已有项目，第一步做什么？",
      "lead": "先检查手里的项目，再让 GSD 了解现状。原来的规范和代码都不改",
      "html": "<div class=\"ch6-handoff ch6-keep-lit\"><div class=\"ch6-route\"><div data-reveal=\"0\"><svg class=\"ch6-sketch\" viewBox=\"0 0 300 220\" aria-hidden=\"true\"\n        stroke-linecap=\"round\" stroke-linejoin=\"round\">\n  <g stroke=\"#5284bd\" stroke-width=\"2.5\">\n    <rect x=\"55\" y=\"33\" width=\"124\" height=\"155\" rx=\"8\" fill=\"#d5e8ff\" transform=\"rotate(-13 117 110)\"/>\n    <g transform=\"rotate(-5 138 105)\">\n      <rect x=\"76\" y=\"18\" width=\"124\" height=\"165\" rx=\"8\" fill=\"white\"/>\n      <path d=\"M96 46h50\" stroke-width=\"9\"/>\n      <path d=\"M96 70h82 M96 86h68 M96 102h78 M96 118h52 M96 134h70 M96 150h48\" stroke=\"#a6c4e9\" stroke-width=\"5\"/>\n    </g>\n  </g>\n\n  <g transform=\"rotate(8 198 136)\">\n    <rect x=\"141\" y=\"72\" width=\"114\" height=\"130\" rx=\"9\" fill=\"#effbf6\" stroke=\"#238975\" stroke-width=\"2.5\"/>\n    <rect x=\"173\" y=\"64\" width=\"50\" height=\"16\" rx=\"5\" fill=\"#238975\"/>\n    <path d=\"M158 107l6 6 12-15 M158 139l6 6 12-15 M158 171l6 6 12-15\" stroke=\"#138467\" stroke-width=\"5\" fill=\"none\"/>\n    <path d=\"M190 107h46 M190 139h39 M190 171h44\" stroke=\"#87bbae\" stroke-width=\"6\"/>\n  </g>\n</svg><strong>先检查</strong>GSD 版本和权限对吗？<br>是第 5 章的项目吗？<br>5 份规范还在吗？<br>有未提交的改动吗？</div><span data-reveal=\"1\">\n<svg class=\"ch6-intro-arrow\" viewBox=\"0 0 120 50\" aria-hidden=\"true\">\n  <path d=\"M5 33Q56 3 113 28M94 10l19 18-25 8\" stroke=\"currentColor\"\n        fill=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>\n</span><div data-reveal=\"1\"><svg class=\"ch6-sketch\" viewBox=\"0 0 300 220\" aria-hidden=\"true\"\n        stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<g stroke=\"#374b64\" stroke-width=\"4\">\n  <rect x=\"25\" y=\"32\" width=\"210\" height=\"149\" rx=\"10\" fill=\"#fff\"/>\n  <path d=\"M26 62h208\"/>\n  <path d=\"M46 47h1m14 0h1m14 0h1\" stroke-width=\"8\"/>\n</g>\n<g stroke-width=\"8\">\n  <path d=\"M49 84h36m-36 66h22\" stroke=\"#8664aa\"/>\n  <path d=\"M103 84h65M70 106h35M70 128h78\" stroke=\"#398ab1\"/>\n  <path d=\"M121 106h61\" stroke=\"#149371\"/>\n</g>\n<g stroke=\"#88501a\" fill=\"none\">\n  <path d=\"M223 151l43 43\" stroke-width=\"18\"/>\n  <circle cx=\"193\" cy=\"121\" r=\"47\" fill=\"#ffdf84\" fill-opacity=\".45\" stroke-width=\"7\"/>\n  <path d=\"M169 114q6-16 23-18\" stroke=\"white\" stroke-width=\"7\"/>\n</g></svg><strong>再调查</strong>哪些功能已经做好了？<br>代码放在哪儿？</div><span data-reveal=\"2\">\n<svg class=\"ch6-intro-arrow\" viewBox=\"0 0 120 50\" aria-hidden=\"true\">\n  <path d=\"M5 33Q56 3 113 28M94 10l19 18-25 8\" stroke=\"currentColor\"\n        fill=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>\n</span><div data-reveal=\"2\"><svg class=\"ch6-sketch\" viewBox=\"0 0 300 220\" aria-hidden=\"true\"\n        stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(-125 -54) scale(1.28)\">\n  <g transform=\"rotate(8 198 136)\">\n    <rect x=\"141\" y=\"72\" width=\"114\" height=\"130\" rx=\"9\" fill=\"#effbf6\" stroke=\"#238975\" stroke-width=\"2.5\"/>\n    <rect x=\"173\" y=\"64\" width=\"50\" height=\"16\" rx=\"5\" fill=\"#238975\"/>\n    <path d=\"M158 107l6 6 12-15 M158 139l6 6 12-15 M158 171l6 6 12-15\" stroke=\"#138467\" stroke-width=\"5\" fill=\"none\"/>\n    <path d=\"M190 107h46 M190 139h39 M190 171h44\" stroke=\"#87bbae\" stroke-width=\"6\"/>\n  </g>\n</g></svg><strong>最后核对</strong>调查结果和代码对得上吗？<br>原来的规范和代码改过吗？</div></div></div>",
      "steps": [
        "核对版本、权限和项目",
        "了解已有功能",
        "对照代码检查"
      ],
      "script": [
        "【操作提示｜指左边的规范和清单】\n\n咱们用的是我在录课时最新的 GSD 1.24.0，后面大家可以用各自当前时间点最新的 latest，或者干脆和我的版本对齐，都可以。再确认一下，我们本地是否在第五章最后保存的 checkpoint，五份规范文档是否还在，本地是否还有未 commit 的提交",
        "【操作提示｜指中间的放大镜】\n\n这次只让 GSD 查一查，JSON Diff 已经能做什么，代码在哪儿。原来的规范和代码都别动。",
        "【操作提示｜指右边的清单】\n\n光在对话里说一声“别改”，可不等于限制了写入权限。做完还得看哪些文件变了，再抽几条结论对照代码。那这么多代码，GSD 怎么看呢？"
      ],
      "teaching": [],
      "source": "index.html#p05",
      "seconds": 90
    },
    {
      "id": "p05a",
      "segment": "第一次上手",
      "label": "GSD 是怎么了解一个项目的？",
      "title": "GSD 是怎么了解一个项目的？",
      "lead": "四个 AI 分头调查，我们和主 Agent 对照代码核对结果",
      "html": "\n    <div class=\"ch6-handoff ch6-keep-lit\">\n      <div class=\"ch6-jobs\">\n        <div data-reveal=\"0\"><svg class=\"ch6-sketch\" viewBox=\"0 0 300 220\" aria-hidden=\"true\"\n        stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<g stroke=\"#374b64\" stroke-width=\"4\">\n  <rect x=\"25\" y=\"32\" width=\"210\" height=\"149\" rx=\"10\" fill=\"#fff\"/>\n  <path d=\"M26 62h208\"/>\n  <path d=\"M46 47h1m14 0h1m14 0h1\" stroke-width=\"8\"/>\n</g>\n<g stroke-width=\"8\">\n  <path d=\"M49 84h36m-36 66h22\" stroke=\"#8664aa\"/>\n  <path d=\"M103 84h65M70 106h35M70 128h78\" stroke=\"#398ab1\"/>\n  <path d=\"M121 106h61\" stroke=\"#149371\"/>\n</g>\n<g stroke=\"#88501a\" fill=\"none\">\n  <path d=\"M223 151l43 43\" stroke-width=\"18\"/>\n  <circle cx=\"193\" cy=\"121\" r=\"47\" fill=\"#ffdf84\" fill-opacity=\".45\" stroke-width=\"7\"/>\n  <path d=\"M169 114q6-16 23-18\" stroke=\"white\" stroke-width=\"7\"/>\n</g></svg>JSON Crack</div>\n        <div class=\"ch6-roles\"><div data-reveal=\"0\"><b>AI 1</b>用了哪些技术？</div><small data-reveal=\"4\">tech</small><small data-reveal=\"5\">STACK.md、INTEGRATIONS.md</small><div data-reveal=\"1\"><b>AI 2</b>代码是怎么组织的？</div><small data-reveal=\"4\">arch</small><small data-reveal=\"5\">ARCHITECTURE.md、STRUCTURE.md</small><div data-reveal=\"2\"><b>AI 3</b>代码怎么写、怎么测？</div><small data-reveal=\"4\">quality</small><small data-reveal=\"5\">CONVENTIONS.md、TESTING.md</small><div data-reveal=\"3\"><b>AI 4</b>哪里容易出问题？</div><small data-reveal=\"4\">concerns</small><small data-reveal=\"5\">CONCERNS.md</small></div>\n      </div>\n      <div data-reveal=\"4\">GSD 把负责调查项目、整理结果的 AI 叫作 <b>mapper</b></div>\n      <strong data-reveal=\"6\">拿到 7 份文档后，我们和主 Agent 一起抽查：结论来自哪段代码？</strong>\n    </div>",
      "steps": [
        "看技术",
        "找代码",
        "查测试",
        "找风险",
        "认识 mapper",
        "整理成七份文档",
        "抽查代码"
      ],
      "script": [
        "【操作提示｜指第一行】\n\n我们在真正动手之前，还是先介绍一下背景知识；GSD 把活儿分给四个 sub-agent。第一个先看项目用了哪些技术，还接了哪些外部服务。",
        "【操作提示｜展开第二行】\n\n第二个找代码。比如，要看两份 JSON 是怎么比较的，该从哪个文件读起？",
        "【操作提示｜展开第三行】\n\n第三个看大家平时怎么写代码，有没有给比较功能写测试。",
        "【操作提示｜展开第四行】\n\n第四个专找容易出问题的地方。比如，输入特别大时，页面会不会卡住？",
        "【操作提示｜指下方的 mapper】\n\n在 GSD 里，负责调查项目、整理结果的 sub-agent，就叫 mapper。",
        "【操作提示｜展开右侧文件名】\n\n四个 sub-agent 各写各的，一共七份文档。比如想知道项目有哪些测试，就看第三行的 TESTING 文档。",
        "【操作提示｜指最后一行，转到 p06】\n\n假如文档说 某个需求 已经有对应的 测试流程 了，咱们就让主 Agent 找到那条测试，一起看看它到底检查了什么。现在拿咱们的项目试试。"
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
      "seconds": 210
    },
    {
      "id": "p06",
      "segment": "第一次上手",
      "label": "怎么让 GSD 开始了解我们的项目？",
      "title": "怎么让 GSD 开始了解我们的项目？",
      "lead": "在 JSON Crack 项目里安装 GSD，让它找出已有功能的代码和测试",
      "html": "<div class=\"ch6-handoff ch6-keep-lit\"><div class=\"ch6-route\"><div data-reveal=\"0\"><svg class=\"ch6-sketch\" viewBox=\"0 0 300 220\" aria-hidden=\"true\"\n        stroke-linecap=\"round\" stroke-linejoin=\"round\">\n  <g stroke=\"#5284bd\" stroke-width=\"2.5\">\n    <rect x=\"55\" y=\"33\" width=\"124\" height=\"155\" rx=\"8\" fill=\"#d5e8ff\" transform=\"rotate(-13 117 110)\"/>\n    <g transform=\"rotate(-5 138 105)\">\n      <rect x=\"76\" y=\"18\" width=\"124\" height=\"165\" rx=\"8\" fill=\"white\"/>\n      <path d=\"M96 46h50\" stroke-width=\"9\"/>\n      <path d=\"M96 70h82 M96 86h68 M96 102h78 M96 118h52 M96 134h70 M96 150h48\" stroke=\"#a6c4e9\" stroke-width=\"5\"/>\n    </g>\n  </g>\n\n  <g transform=\"rotate(8 198 136)\">\n    <rect x=\"141\" y=\"72\" width=\"114\" height=\"130\" rx=\"9\" fill=\"#effbf6\" stroke=\"#238975\" stroke-width=\"2.5\"/>\n    <rect x=\"173\" y=\"64\" width=\"50\" height=\"16\" rx=\"5\" fill=\"#238975\"/>\n    <path d=\"M158 107l6 6 12-15 M158 139l6 6 12-15 M158 171l6 6 12-15\" stroke=\"#138467\" stroke-width=\"5\" fill=\"none\"/>\n    <path d=\"M190 107h46 M190 139h39 M190 171h44\" stroke=\"#87bbae\" stroke-width=\"6\"/>\n  </g>\n</svg><strong>在项目里安装</strong>GSD 1.24.0<br>--codex --local</div><span data-reveal=\"1\">\n<svg class=\"ch6-intro-arrow\" viewBox=\"0 0 120 50\" aria-hidden=\"true\">\n  <path d=\"M5 33Q56 3 113 28M94 10l19 18-25 8\" stroke=\"currentColor\"\n        fill=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>\n</span><div data-reveal=\"1\"><svg class=\"ch6-sketch\" viewBox=\"0 0 300 220\" aria-hidden=\"true\"\n        stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<g stroke=\"#374b64\" stroke-width=\"4\">\n  <rect x=\"25\" y=\"32\" width=\"210\" height=\"149\" rx=\"10\" fill=\"#fff\"/>\n  <path d=\"M26 62h208\"/>\n  <path d=\"M46 47h1m14 0h1m14 0h1\" stroke-width=\"8\"/>\n</g>\n<g stroke-width=\"8\">\n  <path d=\"M49 84h36m-36 66h22\" stroke=\"#8664aa\"/>\n  <path d=\"M103 84h65M70 106h35M70 128h78\" stroke=\"#398ab1\"/>\n  <path d=\"M121 106h61\" stroke=\"#149371\"/>\n</g>\n<g stroke=\"#88501a\" fill=\"none\">\n  <path d=\"M223 151l43 43\" stroke-width=\"18\"/>\n  <circle cx=\"193\" cy=\"121\" r=\"47\" fill=\"#ffdf84\" fill-opacity=\".45\" stroke-width=\"7\"/>\n  <path d=\"M169 114q6-16 23-18\" stroke=\"white\" stroke-width=\"7\"/>\n</g></svg><strong>识别已有项目</strong>$gsd-onboard<br>还缺哪些资料？</div><span data-reveal=\"2\">\n<svg class=\"ch6-intro-arrow\" viewBox=\"0 0 120 50\" aria-hidden=\"true\">\n  <path d=\"M5 33Q56 3 113 28M94 10l19 18-25 8\" stroke=\"currentColor\"\n        fill=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>\n</span><div data-reveal=\"2\"><svg class=\"ch6-sketch\" viewBox=\"0 0 300 220\" aria-hidden=\"true\"\n        stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(-125 -54) scale(1.28)\">\n  <g transform=\"rotate(8 198 136)\">\n    <rect x=\"141\" y=\"72\" width=\"114\" height=\"130\" rx=\"9\" fill=\"#effbf6\" stroke=\"#238975\" stroke-width=\"2.5\"/>\n    <rect x=\"173\" y=\"64\" width=\"50\" height=\"16\" rx=\"5\" fill=\"#238975\"/>\n    <path d=\"M158 107l6 6 12-15 M158 139l6 6 12-15 M158 171l6 6 12-15\" stroke=\"#138467\" stroke-width=\"5\" fill=\"none\"/>\n    <path d=\"M190 107h46 M190 139h39 M190 171h44\" stroke=\"#87bbae\" stroke-width=\"6\"/>\n  </g>\n</g></svg><strong>调查代码库</strong>$gsd-map-codebase<br>查看 .planning/codebase/</div></div></div>",
      "steps": [
        "本地安装",
        "选择代码库映射",
        "查看分工和调查文档"
      ],
      "script": [
        "【操作提示｜展开参考命令，切到 JSON Crack 根目录，展示 git status --short 和 docs/specs/，核对版本、许可证与安装范围后执行安装命令】\n\n这是第五章做完 JSON Diff 的项目。先看一下，工作区是干净的，咱们写的五份规范也都在。咱们就在这个目录里安装 GSD。\n\n我用的是1.24.0这个版本。命令最后这两个参数，一个是说装给 Codex 用，另一个是说只装在当前项目里。",
        "【操作提示｜新开 Codex 会话，展示模型选择，输入 $gsd-onboard。指向 docs/specs/ 和缺少映射的提示，选 1】\n\n录这节课的时候，MiniMax 发布了 M4，我这边也切到了 M4。大家跟做的时候，可以跟我用同样的配置。\n\n咱们先运行 onboard，看看 GSD 认出了什么。它发现这个项目已经有代码了，还从咱们的规范目录里找出了七份可能用得上的文档。那它为什么还建议咱们先做代码库映射呢？\n\n比如，规范里写了两份 JSON 应该怎么比。可比较逻辑写在哪儿，又有哪些测试，得去代码里找。所以我选第一项，先让它把这些信息整理出来。",
        "【操作提示｜展示手动执行提示。在同一项目根目录另开会话，输入 $gsd-map-codebase，展示重试记录、四个 mapper 和 .planning/codebase/】\n\n选完以后，它停在这儿了，提示咱们自己发起调查。我在同一个项目里新开一个会话，运行 map-codebase。\n\n第一次派发没成功，因为 GSD 配置里指定的模型用不了。Codex 换成当前会话的模型再试，四个 mapper 就都跑起来了。ok 我这边已经执行完成了；要注意的是，第一次 onboard 并没有完整结束，而是发现缺少代码库映射，暂停了流程，让我先完成 mapping。我们这里先不着急继续执行 $gsd-onboard 动作，我们先看看 mapping 动作产出的调查文档\n\n打开这个目录，七份调查文档都在这儿了。咱们先看负责调查测试的那个 mapper，看看它找到了什么。"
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
      "seconds": 90
    },
    {
      "id": "p07",
      "segment": "第一次上手",
      "label": "怎么知道 GSD 调查得对不对？",
      "title": "怎么知道 GSD 调查得对不对？",
      "lead": "让主 Agent 对照规范和源码，查清测试覆盖了什么、输入出错时页面怎么处理",
      "html": "<details class=\"p-pop\"><summary>查看核验 Prompt</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>发给主 Agent 的核验请求</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div class=\"p-term\" style=\"white-space:pre-wrap;overflow-wrap:anywhere;font-size:16px;line-height:1.4\" data-copy=\"请你作为主 Agent，独立核验刚才生成的代码库调查文档。\n\n重点检查两个问题：\n\n1. 当两份 JSON 中同一路径下的数值不同时，项目里有没有自动化检查覆盖这种情况？\n   请找出相关测试案例，逐一说明是否检查了该路径被标记为 changed，\n   以及是否核对了变化前后的具体数值。\n\n2. 用户输入非法 JSON 后，上一次成功的比较结果是否会保留？\n   从输入解析到页面展示，实际调用链是什么？\n\n请分别对照调查文档、docs/specs/ 中的规范和实际源码，\n给出文件路径、行号及判断依据。\n\n同时检查本次调查是否修改了原有生产代码和规范。\n\n只做核验，不修改任何文件。\">请你作为主 Agent，独立核验刚才生成的代码库调查文档。\n\n重点检查两个问题：\n\n1. 当两份 JSON 中同一路径下的数值不同时，项目里有没有自动化检查覆盖这种情况？\n   请找出相关测试案例，逐一说明是否检查了该路径被标记为 changed，\n   以及是否核对了变化前后的具体数值。\n\n2. 用户输入非法 JSON 后，上一次成功的比较结果是否会保留？\n   从输入解析到页面展示，实际调用链是什么？\n\n请分别对照调查文档、docs/specs/ 中的规范和实际源码，\n给出文件路径、行号及判断依据。\n\n同时检查本次调查是否修改了原有生产代码和规范。\n\n只做核验，不修改任何文件。</div></div></details><div class=\"ch6-handoff ch6-keep-lit\"><div class=\"ch6-route\"><div data-reveal=\"0\"><svg class=\"ch6-sketch\" viewBox=\"0 0 300 220\" aria-hidden=\"true\"\n        stroke-linecap=\"round\" stroke-linejoin=\"round\">\n  <g stroke=\"#5284bd\" stroke-width=\"2.5\">\n    <rect x=\"55\" y=\"33\" width=\"124\" height=\"155\" rx=\"8\" fill=\"#d5e8ff\" transform=\"rotate(-13 117 110)\"/>\n    <g transform=\"rotate(-5 138 105)\">\n      <rect x=\"76\" y=\"18\" width=\"124\" height=\"165\" rx=\"8\" fill=\"white\"/>\n      <path d=\"M96 46h50\" stroke-width=\"9\"/>\n      <path d=\"M96 70h82 M96 86h68 M96 102h78 M96 118h52 M96 134h70 M96 150h48\" stroke=\"#a6c4e9\" stroke-width=\"5\"/>\n    </g>\n  </g>\n\n  <g transform=\"rotate(8 198 136)\">\n    <rect x=\"141\" y=\"72\" width=\"114\" height=\"130\" rx=\"9\" fill=\"#effbf6\" stroke=\"#238975\" stroke-width=\"2.5\"/>\n    <rect x=\"173\" y=\"64\" width=\"50\" height=\"16\" rx=\"5\" fill=\"#238975\"/>\n    <path d=\"M158 107l6 6 12-15 M158 139l6 6 12-15 M158 171l6 6 12-15\" stroke=\"#138467\" stroke-width=\"5\" fill=\"none\"/>\n    <path d=\"M190 107h46 M190 139h39 M190 171h44\" stroke=\"#87bbae\" stroke-width=\"6\"/>\n  </g>\n</svg><strong>看 Git 记录</strong>原来的代码和规范<br>改过吗？<div data-reveal=\"3\"><b>只新增了 7 份调查文档</b></div></div><span data-reveal=\"1\">\n<svg class=\"ch6-intro-arrow\" viewBox=\"0 0 120 50\" aria-hidden=\"true\">\n  <path d=\"M5 33Q56 3 113 28M94 10l19 18-25 8\" stroke=\"currentColor\"\n        fill=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>\n</span><div data-reveal=\"1\"><svg class=\"ch6-sketch\" viewBox=\"0 0 300 220\" aria-hidden=\"true\"\n        stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<g stroke=\"#374b64\" stroke-width=\"4\">\n  <rect x=\"25\" y=\"32\" width=\"210\" height=\"149\" rx=\"10\" fill=\"#fff\"/>\n  <path d=\"M26 62h208\"/>\n  <path d=\"M46 47h1m14 0h1m14 0h1\" stroke-width=\"8\"/>\n</g>\n<g stroke-width=\"8\">\n  <path d=\"M49 84h36m-36 66h22\" stroke=\"#8664aa\"/>\n  <path d=\"M103 84h65M70 106h35M70 128h78\" stroke=\"#398ab1\"/>\n  <path d=\"M121 106h61\" stroke=\"#149371\"/>\n</g>\n<g stroke=\"#88501a\" fill=\"none\">\n  <path d=\"M223 151l43 43\" stroke-width=\"18\"/>\n  <circle cx=\"193\" cy=\"121\" r=\"47\" fill=\"#ffdf84\" fill-opacity=\".45\" stroke-width=\"7\"/>\n  <path d=\"M169 114q6-16 23-18\" stroke=\"white\" stroke-width=\"7\"/>\n</g></svg><strong>查测试脚本</strong>同一路径下的数值变了<br>脚本检查了什么？<div data-reveal=\"3\"><b>查了状态，没核对数值</b></div></div><span data-reveal=\"2\">\n<svg class=\"ch6-intro-arrow\" viewBox=\"0 0 120 50\" aria-hidden=\"true\">\n  <path d=\"M5 33Q56 3 113 28M94 10l19 18-25 8\" stroke=\"currentColor\"\n        fill=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>\n</span><div data-reveal=\"2\"><svg class=\"ch6-sketch\" viewBox=\"0 0 300 220\" aria-hidden=\"true\"\n        stroke-linecap=\"round\" stroke-linejoin=\"round\"><g transform=\"translate(-125 -54) scale(1.28)\">\n  <g transform=\"rotate(8 198 136)\">\n    <rect x=\"141\" y=\"72\" width=\"114\" height=\"130\" rx=\"9\" fill=\"#effbf6\" stroke=\"#238975\" stroke-width=\"2.5\"/>\n    <rect x=\"173\" y=\"64\" width=\"50\" height=\"16\" rx=\"5\" fill=\"#238975\"/>\n    <path d=\"M158 107l6 6 12-15 M158 139l6 6 12-15 M158 171l6 6 12-15\" stroke=\"#138467\" stroke-width=\"5\" fill=\"none\"/>\n    <path d=\"M190 107h46 M190 139h39 M190 171h44\" stroke=\"#87bbae\" stroke-width=\"6\"/>\n  </g>\n</g></svg><strong>查错误处理</strong>输入非法 JSON 后<br>上次的结果还在吗？<div data-reveal=\"3\"><b>旧图还在，靠手动验收</b></div></div></div></div>",
      "steps": [
        "检查改动范围",
        "追问数值变化",
        "发送核验请求",
        "看主 Agent 的三条结论"
      ],
      "script": [
        "【操作提示｜在项目根目录运行 git show --stat 77373662 和 git status --short，指向文件列表】\n\nCodex 已经提交了调查结果。咱们打开这次提交，看看除了七份调查文档，它还改了什么。",
        "【操作提示｜在 .planning/codebase/TESTING.md 里指向 check-diff.ts，再切回课件的“查测试脚本”】\n\n这里提到了一个检查脚本。年龄从 20 变成 21，或者价格从 10 块涨到 12 块，对 JSON 来说，都是同一个位置的数值变了。\n\n咱们让主 Agent 找找，哪些测试查了这种情况？除了看有没有标成 changed，脚本还核对了原来是多少、现在是多少吗？",
        "【操作提示｜展开“查看核验 Prompt”，复制全文，切回运行 $gsd-map-codebase 的会话，粘贴并发送】\n\n再问一个问题。咱们先成功比较一次，再把右边的 JSON 改错。页面报错时，上次的图还在吗？\n\n这两个问题都写在这段 Prompt 里。咱们让主 Agent 列出文件名和行号，方便自己打开核对。这一步只查，不改。",
        "【操作提示｜画面停在主 Agent 回复顶部的“结论速览”，依次指向三条结论。讲完直接切到 p08】\n\n咱们看主 Agent 的三条结论。\n\n第一，拿年龄来说，脚本会检查有没有标成 changed，但没核对年龄是不是从 20 变成了 21。\n\n第二，JSON 写错了，页面还会保留上一次的比较图。这个行为目前得手动检查。\n\n第三，另外看一下这一轮对话是否只读不写。这次调查只新增了七份文档，原来的代码和规范都没动。"
      ],
      "teaching": [],
      "source": "index.html#p07",
      "seconds": 120
    },
    {
      "id": "p08",
      "segment": "判断与自检",
      "label": "了解完项目，就可以直接改代码了吗？",
      "title": "了解完项目，就可以直接改代码了吗？",
      "lead": "代码告诉我们出错后会保留旧图。要不要提醒用户，还得我们定",
      "html": "\n    <div class=\"ch6-handoff ch6-keep-lit\">\n      <div class=\"ch6-compare\">\n        <div data-reveal=\"0\"><svg class=\"ch6-sketch\" viewBox=\"0 0 300 220\" aria-hidden=\"true\"\n        stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<g stroke=\"#354960\" stroke-width=\"3\">\n  <path fill=\"#fffef9\" d=\"M17 23Q141 19 279 23q9 0 9 10l-2 151q0 11-10 11L21 193q-9 0-9-9L10 34q0-11 7-11Z\"/>\n  <path fill=\"#dbeaf9\" d=\"M11 50V32q0-10 8-9Q151 19 280 23q8 0 8 10v18Z\"/>\n  <path d=\"M25 36h1m12 0h1m12 0h1\" stroke-width=\"7\"/>\n  <path fill=\"#ffe1db\" stroke=\"none\" d=\"M24 62l250-1v43H24Z\"/>\n  <path d=\"M38 94l12-24 13 24Z\" fill=\"#fffaf2\" stroke=\"#b04732\"/>\n  <path d=\"M50 78v6m0 5v.3\" stroke=\"#b04732\"/>\n  <path d=\"M24 116q100-2 248 0\" stroke=\"#b0c0cb\" stroke-width=\"2\"/>\n  <path d=\"M35 154h26m-1 0v-16h22m-22 16v16h22\" fill=\"none\" stroke=\"#5284bd\"/>\n  <rect x=\"24\" y=\"146\" width=\"23\" height=\"16\" rx=\"4\" fill=\"#dbeaf9\"/>\n  <rect x=\"80\" y=\"130\" width=\"30\" height=\"16\" rx=\"4\" fill=\"#ffe497\"/>\n  <rect x=\"80\" y=\"162\" width=\"30\" height=\"16\" rx=\"4\" fill=\"#d9f1df\"/>\n</g>\n<g font-size=\"24\" font-weight=\"600\">\n  <text x=\"76\" y=\"91\" fill=\"#a43d36\">After 格式有误</text>\n  <text x=\"144\" y=\"163\" fill=\"#176543\">1 处变化</text>\n</g>\n</svg><strong>页面现在的样子</strong>输入报错，图上仍有 1 处变化</div>\n        <div data-reveal=\"1\">\n<svg class=\"ch6-intro-arrow\" viewBox=\"0 0 120 50\" aria-hidden=\"true\">\n  <path d=\"M5 33Q56 3 113 28M94 10l19 18-25 8\" stroke=\"currentColor\"\n        fill=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>\n</div>\n        <div data-reveal=\"1\"><svg class=\"ch6-sketch\" viewBox=\"0 0 300 220\" aria-hidden=\"true\"\n        stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<g stroke=\"#355373\" stroke-width=\"3\">\n  <path fill=\"#fffdf7\" d=\"M47 26Q135 21 254 28q26 3 24 28l-2 67q0 24-24 24l-83 1-38 34 4-35-85-2q-27 0-27-26l1-68q0-22 23-25Z\"/>\n  <path fill=\"none\" stroke=\"#b86b23\" stroke-width=\"5\" d=\"M95 13l-5-9M72 15 60 6m58 8 3-10\"/>\n  <path stroke=\"#ffda73\" stroke-width=\"12\" d=\"M72 122q63-5 139-1\"/>\n</g>\n<g fill=\"#283e56\" font-size=\"29\" text-anchor=\"middle\" font-weight=\"700\">\n  <text x=\"150\" y=\"74\">这张图是</text>\n  <text x=\"150\" y=\"116\">哪一次的？</text>\n</g>\n</svg><strong>用户可能会想</strong>刚才改的内容也算进去了吗？</div>\n      </div>\n      <div class=\"ch6-road\" data-reveal=\"2\">\n        <b>我们来定</b><span>→</span>要不要在图旁边加一句提示？\n      </div>\n    </div>",
      "steps": [
        "看报错和旧图",
        "想想用户会怎么理解",
        "决定要不要加提示"
      ],
      "script": [
        "【操作提示｜指左图的报错，再指下方的“1 处变化”】\n\n我们先回到课件；先看这张示意图。上一次比较，发现了一处变化。这次输入错了，下面还写着一处变化。",
        "【操作提示｜展开右边的问句】\n\n刚才主 Agent 的调查结果明确了，这是上一次的有效结果。可第一次用这个页面的人，能看出来吗？",
        "【操作提示｜展开下方的问题】\n\n要不要在图旁边加句话，告诉用户这是上次的结果？这得咱们先定下来，GSD 才知道要改什么。"
      ],
      "teaching": [],
      "source": "index.html#p08",
      "seconds": 90
    },
    {
      "id": "p09",
      "segment": "判断与自检",
      "label": "GSD 把做好的功能当成新任务，怎么办？",
      "title": "GSD 把做好的功能当成新任务，怎么办？",
      "lead": "对照规范和实际结果，确认功能已经做好，就让 GSD 删掉重复的开发任务，保留原来的验收要求",
      "html": "\n    <div class=\"ch6-handoff ch6-keep-lit\">\n      <div class=\"ch6-compare\">\n        <div data-reveal=\"0\"><svg class=\"ch6-sketch\" viewBox=\"0 0 300 220\" aria-hidden=\"true\"\n        stroke-linecap=\"round\" stroke-linejoin=\"round\">\n  <g stroke=\"#5284bd\" stroke-width=\"2.5\">\n    <rect x=\"55\" y=\"33\" width=\"124\" height=\"155\" rx=\"8\" fill=\"#d5e8ff\" transform=\"rotate(-13 117 110)\"/>\n    <g transform=\"rotate(-5 138 105)\">\n      <rect x=\"76\" y=\"18\" width=\"124\" height=\"165\" rx=\"8\" fill=\"white\"/>\n      <path d=\"M96 46h50\" stroke-width=\"9\"/>\n      <path d=\"M96 70h82 M96 86h68 M96 102h78 M96 118h52 M96 134h70 M96 150h48\" stroke=\"#a6c4e9\" stroke-width=\"5\"/>\n    </g>\n  </g>\n</svg><strong>第 4 章的要求</strong>输入出错时，保留上次的结果</div>\n        <b data-reveal=\"0\">→</b>\n        <div data-reveal=\"0\">\n          <svg class=\"ch6-sketch\" viewBox=\"0 0 300 220\" aria-hidden=\"true\"\n        stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<g stroke=\"#354960\" stroke-width=\"3\">\n  <path fill=\"#fffef9\" d=\"M17 23Q141 19 279 23q9 0 9 10l-2 151q0 11-10 11L21 193q-9 0-9-9L10 34q0-11 7-11Z\"/>\n  <path fill=\"#dbeaf9\" d=\"M11 50V32q0-10 8-9Q151 19 280 23q8 0 8 10v18Z\"/>\n  <path d=\"M25 36h1m12 0h1m12 0h1\" stroke-width=\"7\"/>\n  <path fill=\"#ffe1db\" stroke=\"none\" d=\"M24 62l250-1v43H24Z\"/>\n  <path d=\"M38 94l12-24 13 24Z\" fill=\"#fffaf2\" stroke=\"#b04732\"/>\n  <path d=\"M50 78v6m0 5v.3\" stroke=\"#b04732\"/>\n  <path d=\"M24 116q100-2 248 0\" stroke=\"#b0c0cb\" stroke-width=\"2\"/>\n  <path d=\"M35 154h26m-1 0v-16h22m-22 16v16h22\" fill=\"none\" stroke=\"#5284bd\"/>\n  <rect x=\"24\" y=\"146\" width=\"23\" height=\"16\" rx=\"4\" fill=\"#dbeaf9\"/>\n  <rect x=\"80\" y=\"130\" width=\"30\" height=\"16\" rx=\"4\" fill=\"#ffe497\"/>\n  <rect x=\"80\" y=\"162\" width=\"30\" height=\"16\" rx=\"4\" fill=\"#d9f1df\"/>\n</g>\n<g font-size=\"24\" font-weight=\"600\">\n  <text x=\"76\" y=\"91\" fill=\"#a43d36\">After 格式有误</text>\n  <text x=\"144\" y=\"163\" fill=\"#176543\">1 处变化</text>\n</g>\n</svg>\n          <strong>第 5 章已经做到</strong>页面报错，旧图还在</div>\n      </div>\n      <div class=\"ch6-task\" data-reveal=\"1\">假设 GSD 安排了这项开发任务　<span>输入出错时保留旧图</span></div>\n      <strong data-reveal=\"2\">让 GSD 删掉重复的开发任务，保留原来的验收要求</strong>\n    </div>",
      "steps": [
        "对照要求和结果",
        "判断这条任务要不要做",
        "让 GSD 改计划，再检查一遍"
      ],
      "script": [
        "【操作提示｜从第 4 章的要求指向第 5 章的旧图】\n\n先对照一下。第四章要求输入出错时保留上次的结果。第五章咱们试过，页面报错了，图还在。",
        "【操作提示｜展示假设的开发任务，停两秒】\n\n假设 GSD 又把保留旧图列成了开发任务，咱们怎么办？",
        "【操作提示｜划掉重复任务，指向下方的处理办法】\n\n先让 GSD 改计划。可以直接跟它说，保留旧图已经做到了，请删掉这条开发任务。这次只加一句提示。验收时，还是要检查旧图有没有保留。\n\n等它改完，咱们再看一眼计划。重复的任务删了吗？原来的验收要求还在吗？重复的开发任务可以删，但验收还是不能省"
      ],
      "teaching": [],
      "source": "index.html#p09",
      "seconds": 90
    },
    {
      "id": "p10",
      "segment": "小结",
      "label": "这节课，我们弄清了什么？",
      "title": "这节课，我们弄清了什么？",
      "lead": "GSD 帮我们查清项目现状。对照原来的规范，我们就能分清哪些已经做了、哪些还要做",
      "html": "<div class=\"ch6-handoff ch6-keep-lit\"><div class=\"ch6-route\"><div data-reveal=\"0\"><svg class=\"ch6-sketch\" viewBox=\"0 0 300 220\" aria-hidden=\"true\"\n        stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<g stroke=\"#374b64\" stroke-width=\"4\">\n  <rect x=\"25\" y=\"32\" width=\"210\" height=\"149\" rx=\"10\" fill=\"#fff\"/>\n  <path d=\"M26 62h208\"/>\n  <path d=\"M46 47h1m14 0h1m14 0h1\" stroke-width=\"8\"/>\n</g>\n<g stroke-width=\"8\">\n  <path d=\"M49 84h36m-36 66h22\" stroke=\"#8664aa\"/>\n  <path d=\"M103 84h65M70 106h35M70 128h78\" stroke=\"#398ab1\"/>\n  <path d=\"M121 106h61\" stroke=\"#149371\"/>\n</g>\n<g stroke=\"#88501a\" fill=\"none\">\n  <path d=\"M223 151l43 43\" stroke-width=\"18\"/>\n  <circle cx=\"193\" cy=\"121\" r=\"47\" fill=\"#ffdf84\" fill-opacity=\".45\" stroke-width=\"7\"/>\n  <path d=\"M169 114q6-16 23-18\" stroke=\"white\" stroke-width=\"7\"/>\n</g></svg><strong>用 GSD 调查项目</strong>4 个 mapper 分头查<br>写了 7 份调查文档</div><span data-reveal=\"1\">\n<svg class=\"ch6-intro-arrow\" viewBox=\"0 0 120 50\" aria-hidden=\"true\">\n  <path d=\"M5 33Q56 3 113 28M94 10l19 18-25 8\" stroke=\"currentColor\"\n        fill=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>\n</span><div data-reveal=\"1\"><svg class=\"ch6-sketch\" viewBox=\"0 0 300 220\" aria-hidden=\"true\"\n        stroke-linecap=\"round\" stroke-linejoin=\"round\">\n  <g stroke=\"#5284bd\" stroke-width=\"2.5\">\n    <rect x=\"55\" y=\"33\" width=\"124\" height=\"155\" rx=\"8\" fill=\"#d5e8ff\" transform=\"rotate(-13 117 110)\"/>\n    <g transform=\"rotate(-5 138 105)\">\n      <rect x=\"76\" y=\"18\" width=\"124\" height=\"165\" rx=\"8\" fill=\"white\"/>\n      <path d=\"M96 46h50\" stroke-width=\"9\"/>\n      <path d=\"M96 70h82 M96 86h68 M96 102h78 M96 118h52 M96 134h70 M96 150h48\" stroke=\"#a6c4e9\" stroke-width=\"5\"/>\n    </g>\n  </g>\n\n  <g transform=\"rotate(8 198 136)\">\n    <rect x=\"141\" y=\"72\" width=\"114\" height=\"130\" rx=\"9\" fill=\"#effbf6\" stroke=\"#238975\" stroke-width=\"2.5\"/>\n    <rect x=\"173\" y=\"64\" width=\"50\" height=\"16\" rx=\"5\" fill=\"#238975\"/>\n    <path d=\"M158 107l6 6 12-15 M158 139l6 6 12-15 M158 171l6 6 12-15\" stroke=\"#138467\" stroke-width=\"5\" fill=\"none\"/>\n    <path d=\"M190 107h46 M190 139h39 M190 171h44\" stroke=\"#87bbae\" stroke-width=\"6\"/>\n  </g>\n</svg><strong>让主 Agent 抽查</strong>脚本查了变化状态<br>没核对前后的数值</div><span data-reveal=\"2\">\n<svg class=\"ch6-intro-arrow\" viewBox=\"0 0 120 50\" aria-hidden=\"true\">\n  <path d=\"M5 33Q56 3 113 28M94 10l19 18-25 8\" stroke=\"currentColor\"\n        fill=\"none\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>\n</span><div data-reveal=\"2\"><svg class=\"ch6-sketch\" viewBox=\"0 0 300 220\" aria-hidden=\"true\"\n        stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<g stroke=\"#354960\" stroke-width=\"3\">\n  <path fill=\"#fffef9\" d=\"M17 23Q141 19 279 23q9 0 9 10l-2 151q0 11-10 11L21 193q-9 0-9-9L10 34q0-11 7-11Z\"/>\n  <path fill=\"#dbeaf9\" d=\"M11 50V32q0-10 8-9Q151 19 280 23q8 0 8 10v18Z\"/>\n  <path d=\"M25 36h1m12 0h1m12 0h1\" stroke-width=\"7\"/>\n  <path fill=\"#ffe1db\" stroke=\"none\" d=\"M24 62l250-1v43H24Z\"/>\n  <path d=\"M38 94l12-24 13 24Z\" fill=\"#fffaf2\" stroke=\"#b04732\"/>\n  <path d=\"M50 78v6m0 5v.3\" stroke=\"#b04732\"/>\n  <path d=\"M24 116q100-2 248 0\" stroke=\"#b0c0cb\" stroke-width=\"2\"/>\n  <path d=\"M35 154h26m-1 0v-16h22m-22 16v16h22\" fill=\"none\" stroke=\"#5284bd\"/>\n  <rect x=\"24\" y=\"146\" width=\"23\" height=\"16\" rx=\"4\" fill=\"#dbeaf9\"/>\n  <rect x=\"80\" y=\"130\" width=\"30\" height=\"16\" rx=\"4\" fill=\"#ffe497\"/>\n  <rect x=\"80\" y=\"162\" width=\"30\" height=\"16\" rx=\"4\" fill=\"#d9f1df\"/>\n</g>\n<g font-size=\"24\" font-weight=\"600\">\n  <text x=\"76\" y=\"91\" fill=\"#a43d36\">After 格式有误</text>\n  <text x=\"144\" y=\"163\" fill=\"#176543\">1 处变化</text>\n</g>\n</svg><strong>对照原来的规范</strong>保留旧图已经做到了<br>加提示是新需求</div></div>\n      <div class=\"ch6-road\" data-reveal=\"3\">\n        <b>下一节</b><span>→</span>这句提示什么时候该出现，什么时候该消失？\n      </div>\n    </div>",
      "steps": [
        "回顾 GSD 调查",
        "抽查测试到底查了什么",
        "分清已有功能和新需求",
        "从一次输入错误开始"
      ],
      "script": [
        "【操作提示｜指向左边的放大镜】\n\n回头看，这节课咱们把 GSD 装进了jsoncrack repo。四个 mapper 分头读代码，整理出了七份调查文档。",
        "【操作提示｜展开中间的检查单】\n\n拿到文档，咱们又让主 Agent 抽查了两件事。比如，文档说有测试，得接着问一句，测了什么？拿年龄来说，脚本查了它有没有变，没查它是不是从 20 变成了 21。",
        "【操作提示｜展开右边的旧图】\n\n另外我们验证了一下，当前我们的需求是否和过往工作有重合。跟第四章的规范一对，咱们就知道了，原来的要求已经做到了。这次只需要说清楚怎么加提示。",
        "【操作提示｜展开底部的问题，留在这一页结束本节】\n\n那这句提示什么时候该出现，什么时候该消失？\n\n下一节，咱们先比一次，再把右边的 JSON 改错，看看用户会不会把旧图当成这次的结果。接着，咱们把提示的要求写清楚，再让 GSD 安排任务。"
      ],
      "teaching": [],
      "source": "index.html#p10",
      "seconds": 120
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
      "seconds": 510
    },
    {
      "label": "判断与自检",
      "seconds": 180
    },
    {
      "label": "小结",
      "seconds": 120
    }
  ]
};
