window.lesson = {
  "title": "除了读一份需求，MCP 日常还能怎么帮我们干活",
  "chapter": "第 4 章 · SDD",
  "section": "04.06",
  "summary": "先带大家分清飞书 CLI 和飞书 MCP 并上手读写文档与表格，再体验几个常用的日常 MCP 工具；记住别光信 AI 嘴上说「改好了」，一定要打开原文件看一眼；JSON Diff 留在第 5 章接着写",
  "scenes": [
    {
      "id": "p59",
      "segment": "开篇",
      "layout": "lesson-cover",
      "label": "除了读一份需求，MCP 日常还能怎么帮我们干活",
      "title": "还能怎么帮我们干活？",
      "lead": "不改 JSON Diff，带你用飞书 CLI 和顺手的 MCP 办几件平时真用得上的事",
      "html": "<ol class=\"p-map\"><li class=\"is-done\"><b>4.1</b>接手工程</li><li class=\"is-done\"><b>4.2</b>形成 Brief</li><li class=\"is-done\"><b>4.3</b>批准 Spec</li><li class=\"is-done\"><b>4.4</b>写验收</li><li class=\"is-done\"><b>4.5</b>拆任务</li><li class=\"is-now\"><b>4.6</b>MCP 工具</li></ol><div class=\"ch4-layers\" data-reveal=\"1\"><div class=\"ch4-layer is-done\"><div class=\"ch4-layer-top\"><h3>Brief</h3><span class=\"ch4-layer-state\">✓</span></div><code>BRIEF.md</code></div><div class=\"ch4-layer is-done\"><div class=\"ch4-layer-top\"><h3>Spec</h3><span class=\"ch4-layer-state\">✓</span></div><code>SPEC.md</code></div><div class=\"ch4-layer is-done\"><div class=\"ch4-layer-top\"><h3>Acceptance</h3><span class=\"ch4-layer-state\">✓</span></div><code>ACCEPTANCE.md</code></div><div class=\"ch4-layer is-done\"><div class=\"ch4-layer-top\"><h3>Plan</h3><span class=\"ch4-layer-state\">✓</span></div><code>PLAN.md</code></div><div class=\"ch4-layer is-done\"><div class=\"ch4-layer-top\"><h3>Tasks</h3><span class=\"ch4-layer-state\">✓</span></div><code>TASKS.md</code></div></div><div class=\"ch4-handoff\" data-reveal=\"2\"><div class=\"p-box is-soft\" data-role=\"ctx\"><span class=\"p-tag\" data-role=\"ctx\">4.5 五份规格文档已定好</span><h3>写代码留给第 5 章</h3><p>这节不改 JSON Diff，也不继续写长长的规格文档</p></div><div class=\"ch4-arrow\" aria-hidden=\"true\"><i>→</i></div><div class=\"p-box\" data-role=\"us\"><span class=\"p-tag\" data-role=\"us\">4.6 工具实战路线</span><ul class=\"ch4-mini-list\"><li>① 分清飞书 CLI 和 MCP，把两套都接上</li><li>② 飞书 CLI 实战：读、改、建文档，改表格、建多维表格</li><li>③ 顺手体验几个日常高频 MCP，记住打开实物对一遍</li></ul></div></div>",
      "steps": [
        "这一节在第 4 章的位置",
        "写代码留给第 5 章",
        "先实战飞书 CLI，再体验常用 MCP"
      ],
      "script": [
        "【操作提示｜停留课件 p59 第 1 步，指向章节地图上的 4.6；不切窗口】\n\n终于来到第 4 章最后一节了。前面聊了那么多文档和规矩，这节咱们换个轻松的，不讲抽象道理，直接上几样平时天天能用上的顺手工具。",
        "【操作提示｜推进第 2 步，指向五层横向条（已全部完成）】\n\n4.5 那五份规格文档已经定好了，真正写代码留到第 5 章再动。所以这一节咱们不改 JSON Diff，也不继续写长长的规格文档。",
        "【操作提示｜推进第 3 步，指向右下方本节安排卡片；讲完进入 p60】\n\n还记得 4.2 吗？当时我们用飞书 MCP 读过一份需求。平时干活让 AI 调 MCP 确实很常见，但飞书官方现在更推荐个人用户直接用命令行工具 lark-cli。所以这节先带大家实战一遍飞书 CLI，再推荐几个特别好用的日常 MCP。这一节看懂怎么用、知道有啥坑就行，用到哪个装哪个。先分清飞书这两种接法有啥区别。"
      ],
      "teaching": [],
      "source": "index.html#p59",
      "seconds": 90
    },
    {
      "id": "p60",
      "segment": "接入飞书",
      "label": "飞书 CLI 和飞书 MCP，到底该选哪一个",
      "title": "飞书 CLI 和飞书 MCP，到底该选哪一个？",
      "lead": "个人平时用推荐飞书 CLI，团队搭工作流再选飞书 MCP，后面实战主用飞书 CLI",
      "html": "\n<style>\n.ch4-46-flow{position:relative;display:flex;justify-content:center;align-items:center;border:1.5px solid #D5D0C3;border-radius:12px;background:#F4F2EB;padding:6px 10px;overflow:hidden}\n.ch4-46-flow a{display:flex;justify-content:center;width:100%}\n.ch4-46-flow img{display:block;width:auto;max-width:100%;height:auto;border-radius:8px}\n.ch4-46-badge{position:absolute;top:6px;right:8px;padding:2px 8px;border-radius:999px;background:rgba(36,48,66,.76);color:#fff;font-size:12px;font-weight:700;pointer-events:none}\n.ch4-46-thumb{position:relative;display:block;border:1.5px solid #CFCAC0;border-radius:10px;background:#FFFDF7;overflow:hidden}\n.ch4-46-thumb img{display:block;width:100%;height:100%;object-fit:contain;background:#fff}\n.ch4-46-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:0;padding:0;list-style:none}\n.ch4-46-steps li{display:flex;align-items:flex-start;gap:8px;padding:7px 10px;border:1.5px solid #D3CEC2;border-radius:10px;background:#FFFDF7;font-size:16px;line-height:1.35}\n.ch4-46-steps b{display:block;font-size:16.5px;color:#18202B}\n.ch4-46-steps small{display:block;font-size:14.5px;color:#5B6573;margin-top:2px}\n.ch4-46-num{flex:none;width:23px;height:23px;border-radius:50%;background:#243042;color:#fff;display:grid;place-items:center;font-size:13.5px;font-weight:700;margin-top:1px}\n.ch4-46-chips{display:flex;flex-wrap:wrap;gap:6px;align-items:center}\nbody[data-mode='scroll'] .ch4-46-steps{grid-template-columns:repeat(auto-fit,minmax(170px,1fr))}\n</style>\n<div class=\"ch4-46-flow\" data-reveal=\"0\"><a href=\"assets/flow-cli-vs-mcp.gif\"><img src=\"assets/flow-cli-vs-mcp.gif\" alt=\"动图对比：飞书 CLI 走技能加命令行适合个人，飞书 MCP 走标准协议适合团队工作流\" style=\"max-height:188px\"></a><span class=\"ch4-46-badge\">动图对照 · 点击放大</span></div><div class=\"ch4-2col\" style=\"margin-top:8px\" data-reveal=\"1\"><div class=\"p-box\" data-role=\"us\" style=\"padding:10px 14px\"><div class=\"p-head\" style=\"margin-bottom:2px\"><h3 style=\"font-size:21px\">个人日常 · 选飞书 CLI</h3><span class=\"p-tag\" data-role=\"us\">后面实战用它</span></div><p style=\"margin:0;font-size:17.5px;line-height:1.4\">本质是一组技能包，装完重启 AI 工具就能直接跑命令，不用常驻服务</p></div><div class=\"p-box\" data-role=\"tool\" style=\"padding:10px 14px\"><div class=\"p-head\" style=\"margin-bottom:2px\"><h3 style=\"font-size:21px\">团队协作 · 选飞书 MCP</h3><span class=\"p-tag\" data-role=\"tool\">4.2 用过</span></div><p style=\"margin:0;font-size:17.5px;line-height:1.4\">按 MCP 标准协议接入，适合多人共用或串进团队自动化工作流</p></div></div><div class=\"p-bar is-light\" data-reveal=\"2\" style=\"margin-top:8px;font-size:18px;padding:7px 14px\">后面读写文档和表格用<b>飞书 CLI</b>；密钥与授权信息不放进公开材料，没接上也能直接看懂流程<details class=\"p-pop\"><summary>官方说明页截图</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>官方说明页参考</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div style=\"display:grid;gap:12px\"><a class=\"p-preview\" href=\"assets/feishu-cli-doc-page-official.jpg\"><img src=\"assets/feishu-cli-doc-page-official.jpg\" alt=\"飞书开放平台飞书 CLI 官方文档页\"></a><p class=\"p-preview-cap\">飞书开放平台 · 飞书 CLI 官方文档（适合个人与本地 AI 工具）</p><a class=\"p-preview\" href=\"assets/feishu-mcp-doc-page-official.jpg\"><img src=\"assets/feishu-mcp-doc-page-official.jpg\" alt=\"飞书开放平台本地调用 OpenAPI MCP 官方文档页\"></a><p class=\"p-preview-cap\">飞书开放平台 · 本地调用 OpenAPI MCP 官方文档（适合开发者与团队工作流）</p></div></div></details></div>",
      "steps": [
        "两种接法适合不同场景",
        "看看两条路跑起来有什么不一样",
        "后面读写实战主用飞书 CLI"
      ],
      "script": [
        "【操作提示｜停留课件 p60 第 1 步，指向上方动图和下面两张选型卡；不切窗口】\n\n把飞书接到 AI 工具里，现在主要有两条路：飞书 CLI 和飞书 MCP。4.2 读需求的时候我们用的是 MCP，但它们适合的场景不太一样，先把这个区别分清楚。",
        "【操作提示｜推进第 2 步，指向上方动图里的两条流程对比】\n\n按官方现在的用法，飞书 CLI 本质上是给 AI 装了一套技能包，装完重启一下你的 AI 工具就能生效。之后 AI 就是靠技能直接去敲命令行，不用在后台挂着一个 MCP 服务，特别适合个人平时用。而飞书 MCP 走的是标准 MCP 协议，更适合团队里搭工作流、多人一起调用。两种方式各用各的，别把命令行工具叫成 MCP。",
        "【操作提示｜推进第 3 步，指向底部提示条；讲完进入 p61】\n\n后面我们实战读写文档、改表格，都用更轻便的飞书 CLI 来演示。注意密钥和授权信息绝对不能贴进公开材料，也别出现在录屏里。哪怕你手里还没接上，跟着看懂流程也完全没问题。"
      ],
      "refs": [
        {
          "kind": "live",
          "group": "飞书官方",
          "text": "飞书 CLI 官方说明",
          "url": "https://open.feishu.cn/document/mcp_open_tools/feishu-cli-let-ai-actually-do-your-work-in-feishu"
        },
        {
          "kind": "live",
          "group": "飞书官方",
          "text": "飞书 OpenAPI MCP 文档",
          "url": "https://open.feishu.cn/document/uAjLw4CM/ukTMukTMukTM/mcp_integration/mcp_installation"
        }
      ],
      "teaching": [],
      "source": "index.html#p60",
      "seconds": 90
    },
    {
      "id": "p61",
      "segment": "飞书 CLI",
      "label": "飞书 MCP 和飞书 CLI，怎么接上",
      "title": "飞书 MCP 和飞书 CLI，怎么接上？",
      "lead": "MCP 要建应用并留意权限和发布初版两个坑，CLI 把链接丢给 AI 自己装好再点授权",
      "html": "<style>#p61 .p-go{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}#p61 .p-repro .p-jumps{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 14px}#p61 .p-repro .p-jumps a{display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border:1.5px solid #243042;border-radius:8px;background:#FFFDF7;color:#243042;font-weight:700;text-decoration:none}#p61 .p-repro .p-jumps a::after{content:\"↗\";color:#5B6573;font-weight:400}#p61 .p-repro .p-jumps a:hover,#p61 .p-repro .p-jumps a:focus-visible{background:#F1EEE4}</style><div class=\"ch4-46-flow\" data-reveal=\"0\"><a href=\"assets/flow-feishu-setup.gif\"><img src=\"assets/flow-feishu-setup.gif\" alt=\"动图步骤：飞书 MCP 4 步接入与两个避坑点；飞书 CLI 3 步把文档链接丢给 AI 自动安装再点授权\" style=\"max-height:175px\"></a><span class=\"ch4-46-badge\">接入动图 · 点击放大</span></div><div class=\"ch4-2col\" style=\"margin-top:10px\"><div class=\"p-box\" data-role=\"tool\" data-reveal=\"1\" style=\"padding:10px 14px\"><div class=\"p-head\" style=\"margin-bottom:4px\"><h3 style=\"font-size:20px\">飞书 MCP（4 步）</h3><span class=\"p-tag\" data-role=\"gate\">2 个必看坑</span></div><div class=\"ch4-46-chips\"><span class=\"p-chip\" data-role=\"gate\">坑 1：应用和用户权限全勾上</span><span class=\"p-chip\" data-role=\"gate\">坑 2：建完必须发一个初版</span></div><p class=\"p-go\"><a href=\"https://open.feishu.cn/document/uAjLw4CM/ukTMukTMukTM/mcp_integration/mcp_installation\" target=\"_blank\" rel=\"noopener\">打开官方接入文档</a></p></div><div class=\"p-box\" data-role=\"us\" data-reveal=\"2\" style=\"padding:10px 14px\"><div class=\"p-head\" style=\"margin-bottom:4px\"><h3 style=\"font-size:20px\">飞书 CLI（3 步）</h3><span class=\"p-tag\" data-role=\"ok\">省事推荐</span></div><div class=\"ch4-46-chips\"><span class=\"p-chip\" data-role=\"us\">① 丢链接给本地 AI</span><span class=\"p-chip\" data-role=\"agent\">② 自动装好 Skill</span><span class=\"p-chip\" data-role=\"ok\">③ 浏览器点一下授权</span></div><p class=\"p-go\"><a href=\"https://open.feishu.cn/document/mcp_open_tools/feishu-cli-let-ai-actually-do-your-work-in-feishu\" target=\"_blank\" rel=\"noopener\">打开官方说明</a></p></div></div>",
      "steps": [
        "两套接入路径先看全貌",
        "接上飞书 MCP（避开两个坑）",
        "接上飞书 CLI（AI 自动装）"
      ],
      "script": [
        "【操作提示｜停留课件 p61 第 1 步，指向上方接入步骤动图；先不切到 Agent 窗口】\n\n废话不多说，这页直接看这两套工具到底怎么接上电脑。",
        "【操作提示｜推进第 2 步，指向左侧飞书 MCP 卡片和「打开官方接入文档」按钮；需要建应用细节时打开「接入指引」】\n\n先看飞书 MCP，点页面上的官方接入文档就能看步骤。第一步要去飞书开放平台建一个企业自建应用，照着文档点就行。不过这里有两个大坑得提前提醒你：第一，权限分应用身份和用户身份两种，省事起见，建议直接全勾上；第二，应用建好之后一定要发布一个初版，不点发布根本用不了。",
        "【操作提示｜推进第 3 步，指向右侧飞书 CLI 卡片和「接入指引」按钮；把引导请求发给本地 Agent，授权页由人手动点完，绝不把密钥或授权详情投到画面上】\n\n再看飞书官方 CLI，这也是官方现在更推荐个人用的方式，后面的读写实战都靠它。安装简单到离谱：你甚至不用自己敲命令，直接把官方说明的网址扔给本地 AI，让它自己把技能装好，最后它会给你吐一个授权链接，你在浏览器里点一下授权就完事了。"
      ],
      "repro": {
        "label": "接入指引",
        "note": "飞书 CLI 是一组技能包，别叫成 MCP。千万别把 App Secret 或授权详情贴进对话或公开材料。",
        "steps": [
          {
            "jump": true,
            "text": "本地调用 OpenAPI MCP",
            "links": [
              {
                "text": "本地调用 OpenAPI MCP",
                "url": "https://open.feishu.cn/document/uAjLw4CM/ukTMukTMukTM/mcp_integration/mcp_installation"
              }
            ]
          },
          {
            "jump": true,
            "text": "创建企业自建应用",
            "links": [
              {
                "text": "创建企业自建应用",
                "url": "https://open.feishu.cn/document/uQjL04CN/ukzM04SOzQjL5MDN"
              }
            ]
          },
          {
            "jump": true,
            "text": "飞书 CLI 官方说明",
            "links": [
              {
                "text": "飞书 CLI 官方说明",
                "url": "https://open.feishu.cn/document/mcp_open_tools/feishu-cli-let-ai-actually-do-your-work-in-feishu"
              }
            ]
          },
          {
            "text": "飞书 MCP · 准备应用：先确认电脑已装 Node.js（建议 v20+），照《创建企业自建应用》建一个应用拿到 App ID 和 App Secret；在「权限管理」把应用身份和用户身份需要的权限都勾上，在「安全设置」重定向 URL 填 http://localhost:3000/callback，最后一定要发布一个应用初版让它生效。完整步骤看《本地调用 OpenAPI MCP》。",
            "links": [
              {
                "text": "《创建企业自建应用》",
                "url": "https://open.feishu.cn/document/uQjL04CN/ukzM04SOzQjL5MDN"
              },
              {
                "text": "《本地调用 OpenAPI MCP》",
                "url": "https://open.feishu.cn/document/uAjLw4CM/ukTMukTMukTM/mcp_integration/mcp_installation"
              }
            ]
          },
          {
            "text": "飞书 MCP · 登录授权：在终端跑下面这行命令（把占位符换成你自己的 App ID 和 App Secret），在弹出的浏览器里点完登录授权。",
            "code": "npx -y @larksuiteoapi/lark-mcp login -a 你的App_ID -s 你的App_Secret"
          },
          {
            "text": "飞书 MCP · 接入 Codex：跑下面命令把 lark-mcp 挂进 Codex（或写进 ~/.codex/config.toml；用 Cursor / Claude Desktop 的按官方文档写进 mcpServers）。",
            "code": "# Codex 命令接入（把占位符换成你的 App ID 和 App Secret）\ncodex mcp add feishu -- npx -y @larksuiteoapi/lark-mcp mcp -a 你的App_ID -s 你的App_Secret --oauth\n\n# 或直接写进 ~/.codex/config.toml\n[mcp_servers.feishu]\ncommand = \"npx\"\nargs = [\"-y\", \"@larksuiteoapi/lark-mcp\", \"mcp\", \"-a\", \"你的App_ID\", \"-s\", \"你的App_Secret\", \"--oauth\"]"
          },
          {
            "text": "飞书 MCP · 试跑连通：重启 Codex，发下面这句看能不能顺利读出正文（新版 Codex 延迟启动 MCP，首次调用前 /mcp 显示 not started 属正常）。",
            "code": "请使用 feishu mcp 阅读 https://my.feishu.cn/wiki/TMvww5IMRiiP63kd3QFc6lvhnfh 这个文档的内容，告诉我这个文档写了什么"
          },
          {
            "text": "飞书 CLI：直接把下面这句发给本地 AI，让它自己读官方说明并装好技能包。官方页见《飞书 CLI 官方说明》。",
            "code": "请阅读 https://open.feishu.cn/document/mcp_open_tools/feishu-cli-let-ai-actually-do-your-work-in-feishu，按文档在本机自助安装飞书 CLI 对应的 Skill。安装完成后，给出授权链接，由我手动完成授权。",
            "links": [
              {
                "text": "《飞书 CLI 官方说明》",
                "url": "https://open.feishu.cn/document/mcp_open_tools/feishu-cli-let-ai-actually-do-your-work-in-feishu"
              }
            ]
          },
          {
            "text": "打开 AI 返回的授权链接，在浏览器点完授权并重启工具，后面就能直接用飞书 CLI 干活了。"
          }
        ]
      },
      "teaching": [],
      "source": "index.html#p61",
      "seconds": 90
    },
    {
      "id": "p62",
      "segment": "飞书 CLI",
      "layout": "prompt-scene",
      "prompt": "请阅读 https://my.feishu.cn/wiki/SHZNw7tgyiZJvtk6SNicVDuYn5d 这个飞书文档，告诉我这个文档中写了什么。",
      "label": "一句话加个链接，怎么让 AI 读飞书云文档",
      "title": "一句话加个链接，怎么让 AI 读飞书云文档？",
      "lead": "接好飞书 CLI 后，只要一句话加一个链接就能读文档，读完自己点开对两眼",
      "html": "<style>body[data-mode='slides'] #p62 .prompt{height:auto;min-height:175px;max-height:245px}#p62 .ch4-46-col{display:flex;flex-direction:column;gap:10px}</style><div class=\"ch4-46-col\"><div class=\"ch4-46-flow\" data-reveal=\"0\"><a href=\"assets/flow-doc-read.gif\"><img src=\"assets/flow-doc-read.gif\" alt=\"三步读文档动图：1 一句话加链接，2 AI 调 CLI 读取总结，3 打开原文档抽查核对\" style=\"max-height:205px\"></a><span class=\"ch4-46-badge\">3 步读文档</span></div><ol class=\"ch4-46-steps\"><li data-reveal=\"0\"><span class=\"ch4-46-num\">1</span><div><b>发一句话 + 链接</b><small>不用写复杂指令</small></div></li><li data-reveal=\"1\"><span class=\"ch4-46-num\">2</span><div><b>AI 调 CLI 读正文</b><small>拉回内容并总结</small></div></li><li data-reveal=\"2\"><span class=\"ch4-46-num\">3</span><div><b>打开原文档抽查</b><small>别光看聊天框回复</small></div></li></ol><div class=\"p-bar is-light\" data-reveal=\"2\" style=\"font-size:16.5px;padding:6px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px\"><span>公开文档里展示的 CLI 读写画面参考</span><details class=\"p-pop\"><summary>看官方示例图</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>官方公开示例 · 飞书 CLI 读取与打开云文档</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><a class=\"p-preview\" href=\"assets/feishu-cli-doc-official.jpg\"><img src=\"assets/feishu-cli-doc-official.jpg\" alt=\"飞书 CLI 官方文档示例中的云文档画面\"></a><p class=\"p-preview-cap\">来自飞书 CLI 官方公开文档：AI 通过飞书 CLI 操作后在飞书云文档看到的实际页面</p></div></details></div></div>",
      "steps": [
        "看清只要一句话加链接",
        "发给本地 Agent 去读",
        "点开原文档抽查两眼"
      ],
      "script": [
        "【操作提示｜停留课件 p62 第 1 步，指向左侧短 Prompt；先不切到 Agent 窗口。请求里的链接对应本节活动方案，不要改写这篇只读文档，也不要碰 4.2 的需求笔记】\n\n接好以后，先来个最简单的热身：只靠一句话加一个链接，让飞书 CLI 帮你把一篇云文档读出来。看左边这句请求，就这么短，格式完全不用瞎操心。",
        "【操作提示｜推进第 2 步，指向右侧动图第 2 步；把请求发给已经接好飞书 CLI 的本地 Agent，等它读完总结后切回课件。如果现场当时读不到，就按实际完成范围讲，不换别的工具顶上】\n\n我们把请求发出去，看看 AI 有没有真的调命令行去拉这篇文档，总结出来的要点准不准。",
        "【操作提示｜推进第 3 步，打开实际飞书文档，对照 AI 的总结抽查原文。不要改写这篇文档。讲完进入 p63】\n\nAI 回复完了先别急着信，直接点开原文档抽查几段，看看它总结的对不对得上原文。记住一个习惯：任何时候都不能只看聊天框里的回复。"
      ],
      "refs": [
        {
          "kind": "live",
          "group": "飞书官方",
          "text": "larksuite/cli 官方开源仓库",
          "url": "https://github.com/larksuite/cli"
        }
      ],
      "teaching": [],
      "source": "index.html#p62",
      "seconds": 90
    },
    {
      "id": "p63",
      "segment": "飞书 CLI",
      "label": "除了读，怎么让 AI 改旧文档、建新文档",
      "title": "除了读，怎么让 AI 改旧文档、建新文档？",
      "lead": "改旧文档要写死只改哪一条，建新文档要指定目录，做完都得进文档亲眼看",
      "html": "\n<style>\n.ch4-46-flow{position:relative;display:flex;justify-content:center;align-items:center;border:1.5px solid #D5D0C3;border-radius:12px;background:#F4F2EB;padding:6px 10px;overflow:hidden}\n.ch4-46-flow a{display:flex;justify-content:center;width:100%}\n.ch4-46-flow img{display:block;width:auto;max-width:100%;height:auto;border-radius:8px}\n.ch4-46-badge{position:absolute;top:6px;right:8px;padding:2px 8px;border-radius:999px;background:rgba(36,48,66,.76);color:#fff;font-size:12px;font-weight:700;pointer-events:none}\n.ch4-46-thumb{position:relative;display:block;border:1.5px solid #CFCAC0;border-radius:10px;background:#FFFDF7;overflow:hidden}\n.ch4-46-thumb img{display:block;width:100%;height:100%;object-fit:contain;background:#fff}\n.ch4-46-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:0;padding:0;list-style:none}\n.ch4-46-steps li{display:flex;align-items:flex-start;gap:8px;padding:7px 10px;border:1.5px solid #D3CEC2;border-radius:10px;background:#FFFDF7;font-size:16px;line-height:1.35}\n.ch4-46-steps b{display:block;font-size:16.5px;color:#18202B}\n.ch4-46-steps small{display:block;font-size:14.5px;color:#5B6573;margin-top:2px}\n.ch4-46-num{flex:none;width:23px;height:23px;border-radius:50%;background:#243042;color:#fff;display:grid;place-items:center;font-size:13.5px;font-weight:700;margin-top:1px}\n.ch4-46-chips{display:flex;flex-wrap:wrap;gap:6px;align-items:center}\nbody[data-mode='scroll'] .ch4-46-steps{grid-template-columns:repeat(auto-fit,minmax(170px,1fr))}\n</style>\n<div class=\"ch4-46-flow\" data-reveal=\"0\"><a href=\"assets/flow-doc-edit-create.gif\"><img src=\"assets/flow-doc-edit-create.gif\" alt=\"动图对比：左轨改旧文档只动第 2 条不动别处；右轨在指定目录新建签到说明\" style=\"max-height:188px\"></a><span class=\"ch4-46-badge\">改旧 vs 建新 · 点击放大</span></div><div class=\"ch4-2col\" style=\"margin-top:8px\"><div class=\"p-box\" data-role=\"ctx\" data-reveal=\"0\" style=\"padding:9px 14px\"><div class=\"p-head\" style=\"margin-bottom:2px\"><h3 style=\"font-size:20px\">1. 改旧文档 · 定点动一条</h3><span class=\"p-tag\" data-role=\"ctx\">写清范围</span></div><p style=\"margin:0;font-size:17px;line-height:1.4\">只把评审补充第 2 条改成「每个主题后安排 10 分钟答疑」，别的地方一概不动</p></div><div class=\"p-box\" data-role=\"us\" data-reveal=\"2\" style=\"padding:9px 14px\"><div class=\"p-head\" style=\"margin-bottom:2px\"><h3 style=\"font-size:20px\">2. 建新文档 · 指定目录</h3><span class=\"p-tag\" data-role=\"us\">写清位置</span></div><p style=\"margin:0;font-size:17px;line-height:1.4\">在演示目录新建「签到和入场说明」，写上三项提示，不碰目录里其他文档</p></div></div><div class=\"p-bar\" data-reveal=\"1\" style=\"margin-top:8px;font-size:17.5px;padding:6px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px\"><span>聊天框说「改好了」不算数——打开原文档确认第 2 条，建好再进目录看位置和正文</span><details class=\"p-pop\"><summary>看官方示例</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>官方公开示例 · 创建完成回执与原文档</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div style=\"display:grid;gap:10px\"><a class=\"p-preview\" href=\"assets/feishu-cli-create-official.jpg\"><img src=\"assets/feishu-cli-create-official.jpg\" alt=\"飞书 CLI 官方示例中的创建完成回执\"></a><p class=\"p-preview-cap\">飞书 CLI 官方文档示例：AI 创建好云文档后给出链接，点开链接去原文档里核对最稳</p></div></div></details></div>",
      "steps": [
        "先看清改旧文档要写死范围",
        "打开原文档确认第 2 条改对",
        "再在指定目录新建并点开检查"
      ],
      "script": [
        "【操作提示｜停留课件 p63 第 1 步，指向上方双轨动图左侧和左下卡片；先不切到 Agent 窗口。请求在右上「发给 Agent 的请求」里，只改「评审补充」第 2 条，不要改活动方案或 4.2 需求笔记，也不要向群聊发消息】\n\n光能读还不够，平时更常见的是让 AI 帮你改旧文档、建新文档。先看改旧文档怎么说才安全：一定要把「改哪一篇」「只改第几条」「别动其他地方」写死。比如这次，我们只让它把评审补充里的第 2 条改成「每个主题结束后安排 10 分钟答疑」，别的内容一概不动。",
        "【操作提示｜推进第 2 步，把更新请求发给本地 Agent；等它回复后，打开「评审补充」原文档核对第 2 条，确认无误再推进】\n\n把修改请求发出去。等它说「改好了」，老规矩，亲自点开这篇评审补充看一眼，确认第 2 条真的变成了 10 分钟答疑，没有把别的条目改乱。",
        "【操作提示｜推进第 3 步，指向右侧新建卡片，发出新建请求后打开演示目录核对新文档位置、标题和正文。不要动目录里的其他文档。哪一步做不到就按实际范围讲，不换别的工具顶上。讲完进入 p64】\n\n改旧文档和建新文档是两码事。接着我们让 AI 在指定的演示目录里，新建一篇「开发者分享会 · 签到和入场说明」，写上三项入场提示。建好后点进目录里检查：文档是不是落在指定位置，标题和三行正文齐不齐。"
      ],
      "repro": {
        "label": "发给 Agent 的请求",
        "note": "请求里已经填好教学文档和演示目录链接，你也可以换成自己有权限的飞书文档。千万别改 4.2 的需求笔记，也别往群聊发消息。",
        "steps": [
          {
            "text": "先发这段改旧文档的请求，只改评审补充第 2 条。",
            "code": "请使用飞书官方 CLI，以本人身份，更新这份飞书云文档：\nhttps://my.feishu.cn/wiki/ICf8wdBLniIPzhkjaJFcYuV4nxg\n\n只改「补充建议」里的第 2 条，把它改成：建议每个主题结束后安排 10 分钟答疑，方便现场控制节奏。\n不要改其他条目，不要改活动方案，也不要向群聊发送消息。改完后告诉我改了哪一处。"
          },
          {
            "text": "打开实际文档确认第 2 条改对后，再发下面这段建新文档的请求。",
            "code": "请使用飞书官方 CLI，以本人身份，在知识库目录\nhttps://my.feishu.cn/wiki/OgWOwSpIaimzSskTC6RcySNmngd\n下新建一篇云文档，标题为「开发者分享会 · 签到和入场说明」。\n\n正文只写三项，都标明是教学演示、不是正式通知：\n1. 入场时间：活动开始前 15 分钟\n2. 签到方式：现场扫码签到\n3. 请随身携带学生证\n\n不要修改该目录里的其他文档。创建完成后，给出文档链接。"
          },
          {
            "text": "打开演示目录，核对新文档放的位置、标题和三行正文。"
          }
        ]
      },
      "refs": [
        {
          "kind": "live",
          "group": "飞书官方",
          "text": "飞书 CLI 官方操作示例",
          "url": "https://open.feishu.cn/document/mcp_open_tools/feishu-cli-let-ai-actually-do-your-work-in-feishu"
        }
      ],
      "teaching": [],
      "source": "index.html#p63",
      "seconds": 90
    },
    {
      "id": "p64",
      "segment": "飞书 CLI",
      "layout": "prompt-scene",
      "prompt": "请使用飞书官方 CLI，以本人身份，修改这份飞书电子表格：\nhttps://my.feishu.cn/wiki/VaQlwaqWhiSTsakon6tck8xunIe\n\n只改工作表「报名统计」里场次 C · 开源协作 的「已报名」，改成 99。\n不要改其他格子，不要改名额，也不要新增列。改完后告诉我改了哪一格。",
      "label": "怎么用一段话改飞书电子表格",
      "title": "怎么用一段话改飞书电子表格？",
      "lead": "先分清文章里的普通小表格和独立电子表格，只改指定那一格，改完打开原表看",
      "html": "<style>body[data-mode='slides'] #p64 .prompt{height:auto;min-height:190px;max-height:295px}#p64 .ch4-46-col{display:flex;flex-direction:column;gap:10px}</style><div class=\"ch4-46-col\"><div class=\"ch4-46-flow\" data-reveal=\"0\"><a href=\"assets/flow-sheet-cell.gif\"><img src=\"assets/flow-sheet-cell.gif\" alt=\"动图展示：区分文档普通表与独立电子表格，锁定其他行列，只把场次 C 已报名从 11 改成 99\" style=\"max-height:205px\"></a><span class=\"ch4-46-badge\">改表动图</span></div><ol class=\"ch4-46-steps\"><li data-reveal=\"0\"><span class=\"ch4-46-num\">1</span><div><b>认准电子表格</b><small>别拿文档普通表当它</small></div></li><li data-reveal=\"1\"><span class=\"ch4-46-num\">2</span><div><b>发请求只改一格</b><small>锁死名额和其他行</small></div></li><li data-reveal=\"2\"><span class=\"ch4-46-num\">3</span><div><b>打开原表盯那格</b><small>数字变了才算数</small></div></li></ol><div class=\"p-bar is-light\" data-reveal=\"2\" style=\"font-size:16.5px;padding:6px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px\"><span>请求已填好示例人数 99，也可换成你自己的表格</span><details class=\"p-pop\"><summary>看官方电子表格</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>飞书官方 · 电子表格界面</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><a class=\"p-preview\" href=\"assets/feishu-sheets-official.jpg\"><img src=\"assets/feishu-sheets-official.jpg\" alt=\"飞书官网展示的电子表格界面\"></a><p class=\"p-preview-cap\">飞书官网展示的独立电子表格界面（支持工作表标签页、行列坐标与公式计算）</p></div></details></div></div>",
      "steps": [
        "先分清这是独立电子表格",
        "发给本地 Agent 只改一格",
        "打开原表确认这一格改对"
      ],
      "script": [
        "【操作提示｜停留课件 p64 第 1 步，指向右侧动图上方对比；先不切到 Agent 窗口。这是独立的「分场次报名统计」电子表格（工作表「报名统计」，场次 C 原为 11），不是活动方案里的普通表格。可先打开原表给学员看一眼】\n\n接下来试试飞书电子表格。动手前先分清一件事：云文档里也能插一张小表格，但那个只是文章排版，不算电子表格。这次演示的是单独建出来的电子表格，走的是电子表格的命令和权限。请求里写得很死：只把场次 C「开源协作」的已报名人数改掉，名额列和其他行一概不动。",
        "【操作提示｜推进第 2 步，把示例人数或当场给出的数字填进请求，发给已接好飞书 CLI 的本地 Agent；只改这一格，等回复后再进入第 3 步】\n\n我们给个目标数字，把这段请求发出去，让它精准修改这一个格子。",
        "【操作提示｜推进第 3 步，打开「分场次报名统计」原表核对场次 C「开源协作」的已报名人数。如果现场做不到就按实际范围讲，不用云文档普通表格顶上。讲完进入 p65】\n\n改完之后还是老规矩，点开原表格盯着刚才那一格看，数字真的变了才算数。"
      ],
      "refs": [
        {
          "kind": "live",
          "group": "飞书官方",
          "text": "飞书电子表格官方介绍",
          "url": "https://www.feishu.cn/product/sheets"
        }
      ],
      "teaching": [],
      "source": "index.html#p64",
      "seconds": 90
    },
    {
      "id": "p65",
      "segment": "飞书 CLI",
      "layout": "prompt-scene",
      "prompt": "请使用飞书官方 CLI，以本人身份，在知识库目录\nhttps://my.feishu.cn/wiki/OgWOwSpIaimzSskTC6RcySNmngd\n下新建一个多维表格，标题为「开发者分享会 · 任务追踪」。\n\n用于追踪分摊到各个团队成员的任务，字段为：成员任务、创建时间、优先级、当前进度。\n不要改该目录里的其他文档或表格，也不要用已有表格顶替。如需放入示例记录，请标明是教学演示。创建完成后，给出表格链接。",
      "label": "怎么用一段话建一张任务追踪多维表格",
      "title": "怎么用一段话建一张任务追踪多维表格？",
      "lead": "指定好目录和四个字段，直接用一句话建出团队任务追踪多维表格",
      "html": "<style>body[data-mode='slides'] #p65 .prompt{height:auto;min-height:190px;max-height:295px}#p65 .ch4-46-col{display:flex;flex-direction:column;gap:9px}</style><div class=\"ch4-46-col\"><div class=\"ch4-46-flow\" data-reveal=\"0\"><a href=\"assets/flow-bitable-create.gif\"><img src=\"assets/flow-bitable-create.gif\" alt=\"动图展示：4 个字段依次生成并拼出任务追踪多维表格\" style=\"max-height:195px\"></a><span class=\"ch4-46-badge\">建多维表动图</span></div><ol class=\"ch4-46-steps\"><li data-reveal=\"0\"><span class=\"ch4-46-num\">1</span><div><b>定好 4 个字段</b><small>任务、时间、优先级、进度</small></div></li><li data-reveal=\"1\"><span class=\"ch4-46-num\">2</span><div><b>新建在指定目录</b><small>不用已有旧表顶替</small></div></li><li data-reveal=\"2\"><span class=\"ch4-46-num\">3</span><div><b>点进去检查一遍</b><small>看位置、表名和字段</small></div></li></ol><div class=\"p-bar is-light\" data-reveal=\"2\" style=\"font-size:16.5px;padding:6px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px\"><span>没用过多维表格？点右边看看官方长啥样</span><details class=\"p-pop\"><summary>官方界面参考</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>飞书官方 · 多维表格界面示例</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><a class=\"p-preview\" href=\"assets/feishu-base-official.jpg\"><img src=\"assets/feishu-base-official.jpg\" alt=\"飞书官网展示的多维表格与看板统计界面\"></a><p class=\"p-preview-cap\">飞书官网公开展示的多维表格：除了按列管理任务字段，还能直接出看板和统计图表</p></div></details></div></div>",
      "steps": [
        "先看清要建的四个字段",
        "发给本地 Agent 在指定目录新建",
        "点开新建的多维表格核对"
      ],
      "script": [
        "【操作提示｜停留课件 p65 第 1 步，指向右侧多维表格动图和四个字段标签；先不切到 Agent 窗口，可按需点开「官方界面参考」弹窗。要新建的是「开发者分享会 · 任务追踪」，别用已有的「主题与跟进」或电子表格顶替】\n\n飞书还有一个特别好用的功能叫多维表格。我以前在团队里干活，经常拿它来盯大家手上的任务进度。这里直接拿它做个演示：用一段话让 AI 在指定目录里新建一张任务追踪表，并且把「成员任务、创建时间、优先级、当前进度」这四列字段一起建好，非常推荐大家回头自己也动手试一把。",
        "【操作提示｜推进第 2 步，把画面上的请求发给本地 Agent，等它创建完成并返回链接后再进入第 3 步】\n\n把请求发出去，明确告诉它表名、放在哪个目录、需要哪四个字段，别的旧文件不要动。",
        "【操作提示｜推进第 3 步，打开演示目录，进入新建的「开发者分享会 · 任务追踪」核对位置、表名和四个字段。哪一步做不到就按实际范围讲，不改用电子表格或云文档顶上。讲完进入 p66】\n\n建好之后点进去看一眼：目录位置对不对、表名对不对、四个字段齐不齐，有没有顺手带上标明「教学演示」的示例记录。飞书 CLI 的日常玩法就先带到这里。"
      ],
      "refs": [
        {
          "kind": "live",
          "group": "飞书官方",
          "text": "飞书多维表格官网",
          "url": "https://www.feishu.cn/product/base"
        }
      ],
      "teaching": [],
      "source": "index.html#p65",
      "seconds": 90
    },
    {
      "id": "p66",
      "segment": "实用 MCP",
      "layout": "prompt-scene",
      "prompt": "请使用 AntV Chart MCP，根据下面这组教学数据生成柱状图。\n\n- AI 编程入门：40\n- 前端项目实践：25\n- 开源协作：15\n\n请使用中文类别标签，并给图表加上能说明含义的标题。生成后，把图片文件保存在当前项目根目录，不要把图表写回飞书。",
      "label": "怎么用 AntV MCP 把数据变成柱状图",
      "title": "怎么用 AntV MCP 把数据变成柱状图？",
      "lead": "把 40/25/15 交给 AntV MCP 画图，打开本地图片看效果，记得它默认会走远程服务",
      "html": "<style>body[data-mode='slides'] #p66 .prompt{height:auto;min-height:190px;max-height:310px;display:flex;flex-direction:column;overflow:hidden}body[data-mode='slides'] #p66 .prompt pre{overflow:auto;flex:1;min-height:0}#p66 .p-pop summary{font-size:16.5px;padding:4px 10px}#p66 .p-go{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}#p66 .p-pop .p-guide{display:grid;gap:10px;font-size:17px;line-height:1.5}#p66 .p-pop .p-guide p,#p66 .p-pop .p-guide h3{margin:0}#p66 .p-pops{display:flex;flex-wrap:wrap;gap:8px;align-items:center}#p66 .p-preview img{display:block;width:100%;max-width:100%;height:auto;background:#fff}#p66 .p-preview-cap{margin:0;font-size:16.5px;color:var(--p-muted)}body[data-mode='slides'] #p66 .p-preview img{max-height:320px;width:auto;margin-inline:auto}body[data-mode='scroll'] #p66 .p-pops{position:relative}body[data-mode='scroll'] #p66 .p-pop-body{position:absolute;left:0;right:0;width:auto;max-width:100%;box-sizing:border-box;z-index:2}body[data-mode='scroll'] #p66 .p-pops:has(.p-pop[open]){padding-bottom:calc(min(70vh,640px) + 8px)}body[data-mode='scroll'] #p66 .p-pops:has(.p-pop[open]) .p-pop[open] .p-pop-body{max-height:min(70vh,640px);overflow:auto}.ch4-46-col{display:flex;flex-direction:column;gap:9px}</style><div class=\"ch4-46-col\"><div class=\"ch4-46-flow\" data-reveal=\"0\"><a href=\"assets/flow-antv-remote.gif\"><img src=\"assets/flow-antv-remote.gif\" alt=\"动图说明：先核对 40 25 15，经过本机 MCP 发到远程画图，再存回本地检查，涉密环境别用\" style=\"max-height:186px\"></a><span class=\"ch4-46-badge\">流程与安全动图</span></div><div style=\"display:grid;grid-template-columns:168px minmax(0,1fr);gap:10px;align-items:center\"><a class=\"ch4-46-thumb\" href=\"assets/antv-column-chart-20261115.png\" style=\"height:100px\"><img src=\"assets/antv-column-chart-20261115.png\" alt=\"实跑生成的柱状图缩略预览，点击放大\"><span style=\"position:absolute;top:6px;right:6px;padding:2px 8px;border-radius:999px;background:rgba(24,32,43,.78);color:#fff;font-size:12.5px;font-weight:700\">实跑参考</span></a><div style=\"display:grid;gap:7px\"><ol class=\"ch4-46-steps\" style=\"grid-template-columns:repeat(3,minmax(0,1fr));gap:6px\"><li data-reveal=\"0\" style=\"padding:5px 7px\"><span class=\"ch4-46-num\">1</span><div><b>对数字</b><small>40 / 25 / 15</small></div></li><li data-reveal=\"1\" style=\"padding:5px 7px\"><span class=\"ch4-46-num\">2</span><div><b>去画图</b><small>存到根目录</small></div></li><li data-reveal=\"2\" style=\"padding:5px 7px\"><span class=\"ch4-46-num\">3</span><div><b>开图查</b><small>核对数与字</small></div></li></ol><div class=\"p-pops\"><details class=\"p-pop\"><summary>安装指引</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>AntV Chart MCP 安装指引</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div class=\"p-guide\"><p>这一页用的是官方 AntV Chart MCP（npm 包 <code>@antv/mcp-server-chart</code>），本机先装好 Node.js 和 <code>npx</code>，默认不用申请密钥</p><p class=\"p-go\"><a href=\"https://github.com/antvis/mcp-server-chart\" target=\"_blank\" rel=\"noopener\">打开 GitHub 仓库</a><a href=\"https://learn.chatgpt.com/docs/extend/mcp.md\" target=\"_blank\" rel=\"noopener\">打开 Codex 的 MCP 说明</a></p><h3>在 Codex 里安装</h3><p>直接跑下面这行命令，或者写进 <code>~/.codex/config.toml</code> 后重启 Codex</p><div class=\"p-code\"><div class=\"p-code-head\"><span>Codex 命令</span></div><pre><span style=\"display:block\">codex mcp add mcp-server-chart -- npx -y @antv/mcp-server-chart</span></pre></div><div class=\"p-code\"><div class=\"p-code-head\"><span>~/.codex/config.toml</span></div><pre><span style=\"display:block\">[mcp_servers.mcp-server-chart]</span><span style=\"display:block\">command = \"npx\"</span><span style=\"display:block\">args = [\"-y\", \"@antv/mcp-server-chart\"]</span></pre></div><h3>数据安全提醒</h3><p>默认会把数据发到远程服务 <a href=\"https://antv-studio.alipay.com/api/gpt-vis\" target=\"_blank\" rel=\"noopener\">https://antv-studio.alipay.com/api/gpt-vis</a> 去画图。就算是在本机启动 MCP，也不代表数据只留在本机。涉及敏感数据时，不要用默认配置</p></div></div></details><details class=\"p-pop\"><summary>效果与官方图</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>柱状图实跑效果与官方能力总览</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div style=\"display:grid;gap:12px\"><a class=\"p-preview\" href=\"assets/antv-column-chart-20261115.png\"><img src=\"assets/antv-column-chart-20261115.png\" alt=\"实跑生成的柱状图：AI 编程入门 40，前端项目实践 25，开源协作 15\"></a><p class=\"p-preview-cap\">本课一次实跑生成的柱状图，课上跑完后仍要打开根目录新存的图片核对数字和中文</p><a class=\"p-preview\" href=\"assets/antv-mcp-overview-official.jpg\"><img src=\"assets/antv-mcp-overview-official.jpg\" alt=\"AntV Chart MCP 官方能力与多种图表总览图\"></a><p class=\"p-preview-cap\">AntV Chart MCP 官方仓库展示：除了柱状图，还支持折线图、散点图、词云等 20 多种图表</p></div></div></details></div></div></div></div>",
      "steps": [
        "先核对要画的三个数字",
        "发给 AntV MCP 画柱状图",
        "打开根目录图片并留意远程安全"
      ],
      "script": [
        "【操作提示｜停留课件 p66 第 1 步，指向左侧 Prompt 和右侧动图第 1 步；先不切到 Agent 窗口。三个教学数字来自活动方案里的普通表格（40、25、15），可按需点「安装指引」或「效果示意」】\n\n聊完飞书，下半场给大家推荐一批平时特别顺手的 MCP 工具。先看第一个，AntV Chart MCP，专门用来把枯燥的数据直接变成统计图。动手前先核对一下要传给它的三个教学数字：AI 编程入门 40、前端项目实践 25、开源协作 15。先把数对准了，再交给工具去画。",
        "【操作提示｜推进第 2 步，把请求发给已接好 AntV Chart MCP 的本地 Agent，等它把柱状图保存到当前项目根目录后再推进】\n\n把请求发出去，让它按这组数据画一张带中文标签和标题的柱状图，并把图片存到项目根目录里，不用写回飞书。",
        "【操作提示｜推进第 3 步，打开项目根目录刚保存的图片核对数字、中文标签和标题；指向右侧动图的安全红框。哪一步做不到就按实际范围讲。讲完进入 p67】\n\n画完别光看聊天框里的链接，去项目根目录把图片打开看看，柱子的高低、数字和中文标题有没有写错。最后必须提醒一个大前提：AntV 默认会把你的数据发到远程服务器去画图，就算你在自己电脑上启动了这个 MCP，也不代表数据只留在本机。如果公司数据涉密或者环境敏感，就别用它的默认配置。"
      ],
      "refs": [
        {
          "kind": "live",
          "group": "官方仓库",
          "text": "AntV mcp-server-chart GitHub",
          "url": "https://github.com/antvis/mcp-server-chart"
        }
      ],
      "teaching": [],
      "source": "index.html#p66",
      "seconds": 90
    },
    {
      "id": "p67",
      "segment": "实用 MCP",
      "layout": "prompt-scene",
      "prompt": "请使用高德地图 MCP，根据下面这些约束安排一次出行。\n\n- 周末从杭州东站出发\n- 安排两个适合步行串联的景点\n- 要区分车站到景点的交通段，以及景点之间的步行段\n\n请按真实查询来选地点和路线。生成后，为交通段和步行段分别给出能在电脑浏览器里直接打开并看到路线的高德路径规划链接（https://uri.amap.com/navigation，并带上起终点坐标、出行方式和 callnative=0；交通段用 mode=bus，步行段用 mode=walk）。不要只用专属地图的 https 等价链接代替。如果还能生成可在高德 App 打开的专属地图，可以一并给出。",
      "label": "怎么用高德 MCP 查路线、出导航",
      "title": "怎么用高德 MCP 查路线、出导航？",
      "lead": "申请 Key 记得选 Web 服务，查完把文字行程、电脑路线和手机 App 分开检查",
      "html": "<style>body[data-mode='slides'] #p67 .prompt{height:auto;min-height:190px;max-height:310px;display:flex;flex-direction:column;overflow:hidden}body[data-mode='slides'] #p67 .prompt pre{overflow:auto;flex:1;min-height:0;font-size:17.5px;line-height:1.45}#p67 .p-pop summary{font-size:16.5px;padding:4px 10px}#p67 .p-go{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}#p67 .p-pop .p-guide{display:grid;gap:10px;font-size:17px;line-height:1.5}#p67 .p-pop .p-guide p,#p67 .p-pop .p-guide h3{margin:0}#p67 .p-pops{display:flex;flex-wrap:wrap;gap:8px;align-items:center}#p67 .p-preview img{display:block;width:100%;max-width:100%;height:auto;background:#fff}#p67 .p-preview-cap{margin:0;font-size:16.5px;color:var(--p-muted)}body[data-mode='slides'] #p67 .p-pop[open] .p-pop-body{overflow:auto}body[data-mode='scroll'] #p67 .p-pops{position:relative}body[data-mode='scroll'] #p67 .p-pop-body{position:absolute;left:0;right:0;width:auto;max-width:100%;box-sizing:border-box;z-index:2}body[data-mode='scroll'] #p67 .p-pops:has(.p-pop[open]){padding-bottom:calc(min(70vh,640px) + 8px)}body[data-mode='scroll'] #p67 .p-pops:has(.p-pop[open]) .p-pop[open] .p-pop-body{max-height:min(70vh,640px);overflow:auto}.ch4-46-col{display:flex;flex-direction:column;gap:8px}</style><div class=\"ch4-46-col\"><div class=\"ch4-46-flow\" data-reveal=\"0\"><a href=\"assets/flow-amap-check.gif\"><img src=\"assets/flow-amap-check.gif\" alt=\"动图说明：给条件查路线后，文字、电脑路线和手机 App 分开检查，https 专属链接常跳官网首页\" style=\"max-height:184px\"></a><span class=\"ch4-46-badge\">出行核对动图</span></div><div style=\"display:grid;grid-template-columns:145px 145px minmax(0,1fr);gap:8px;align-items:center\"><a class=\"ch4-46-thumb\" href=\"assets/amap-nav-bus-20261115.jpg\" style=\"height:94px\"><img src=\"assets/amap-nav-bus-20261115.jpg\" alt=\"实跑参考：交通段浏览器路线，点击放大\"><span style=\"position:absolute;top:6px;right:6px;padding:2px 8px;border-radius:999px;background:rgba(24,32,43,.78);color:#fff;font-size:12.5px;font-weight:700\">交通段</span></a><a class=\"ch4-46-thumb\" href=\"assets/amap-nav-walk-20261115.jpg\" style=\"height:94px\"><img src=\"assets/amap-nav-walk-20261115.jpg\" alt=\"实跑参考：步行段浏览器路线，点击放大\"><span style=\"position:absolute;top:6px;right:6px;padding:2px 8px;border-radius:999px;background:rgba(24,32,43,.78);color:#fff;font-size:12.5px;font-weight:700\">步行段</span></a><div style=\"display:grid;gap:6px\"><div style=\"padding:5px 9px;border:1.5px solid #D9481C;border-radius:8px;background:#FCE6DD;font-size:14.5px;font-weight:700;color:#AC3615\">⚠️ 申请 Key 必选「Web服务」</div><div class=\"p-pops\"><details class=\"p-pop\"><summary>安装指引</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>高德地图 MCP 安装指引</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div class=\"p-guide\"><p>这一页用的是高德地图官方 MCP Server。先去高德开放平台申请「Web服务」Key，推荐走 Streamable HTTP 接入。千万别把 Key 传到公开仓库或露在录屏里</p><p class=\"p-go\"><a href=\"https://developer.amap.com/api/mcp-server/gettingstarted\" target=\"_blank\" rel=\"noopener\">打开快速接入</a><a href=\"https://developer.amap.com/api/mcp-server/create-project-and-key\" target=\"_blank\" rel=\"noopener\">打开创建应用和 Key</a><a href=\"https://learn.chatgpt.com/docs/extend/mcp.md\" target=\"_blank\" rel=\"noopener\">打开 Codex 的 MCP 说明</a></p><h3>申请 Key（必看这个坑）</h3><p>登录高德开放平台控制台建应用并添加 Key 时，「服务平台」必须选「Web服务」，千万别选「Web端(JS API)」</p><a class=\"p-preview\" href=\"assets/amap-key-web-service-20261115.png\"><img src=\"assets/amap-key-web-service-20261115.png\" alt=\"添加 Key 时的服务平台选项，箭头指向 Web服务\"></a><p class=\"p-preview-cap\">「服务平台」一定选「Web服务」，别选成「Web端(JS API)」</p><h3>在 Codex 里安装（推荐）</h3><p>跑下面这行命令，或者把地址写进 <code>~/.codex/config.toml</code>（把里面的 Key 换成你自己的），保存后重启 Codex</p><div class=\"p-code\"><div class=\"p-code-head\"><span>Codex 命令</span></div><pre><span style=\"display:block\">codex mcp add amap-maps-streamableHTTP --url \"https://mcp.amap.com/mcp?key=你的Key\"</span></pre></div><div class=\"p-code\"><div class=\"p-code-head\"><span>~/.codex/config.toml</span></div><pre><span style=\"display:block\">[mcp_servers.amap-maps-streamableHTTP]</span><span style=\"display:block\">url = \"https://mcp.amap.com/mcp?key=你的Key\"</span></pre></div></div></div></details><details class=\"p-pop\"><summary>效果与官方图</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>高德官方图与实跑路线效果</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div style=\"display:grid;gap:10px\"><a class=\"p-preview\" href=\"assets/amap-mcp-overview-official.jpg\"><img src=\"assets/amap-mcp-overview-official.jpg\" alt=\"高德开放平台展示的大模型接入 MCP 后输出图文路线与专属地图链路\"></a><p class=\"p-preview-cap\">高德官方文档展示：从纯文字规划升级为实时图文路线与高德 APP 专属地图</p><a class=\"p-preview\" href=\"assets/amap-nav-bus-20261115.jpg\"><img src=\"assets/amap-nav-bus-20261115.jpg\" alt=\"电脑浏览器打开交通段路线\"></a><p class=\"p-preview-cap\">实跑参考（交通段）：杭州东站到杭州博物馆，电脑浏览器可直接看到公交与地铁方案</p><a class=\"p-preview\" href=\"assets/amap-nav-walk-20261115.jpg\"><img src=\"assets/amap-nav-walk-20261115.jpg\" alt=\"电脑浏览器打开步行段路线\"></a><p class=\"p-preview-cap\">实跑参考（步行段）：杭州博物馆到鼓楼步行路线。课上仍以当场打开的链接为准</p></div></div></details></div></div></div></div>",
      "steps": [
        "看清申请 Key 的坑和出行条件",
        "发给高德 MCP 查真路线",
        "文字、电脑路线、手机 App 分开看"
      ],
      "script": [
        "【操作提示｜停留课件 p67 第 1 步，指向高德 Key 坑点红条与左侧约束；先不切到 Agent 窗口。切勿在画面展示任何 Key，可按需点「安装指引」或「效果示意」】\n\n第二个推荐的是高德地图 MCP，平时出门、出差查路线特别好用。它能让 AI 帮你规划路线，再直接变成可打开的导航图。不过安装的时候有个坑要提前避开：去高德开放平台申请 Key 时，「服务平台」一定要选「Web服务」，选成别的会报错用不了。",
        "【操作提示｜推进第 2 步，把画面上的请求发给已接好高德地图 MCP 的本地 Agent，等它返回路线链接后再推进】\n\n这次我们给它几个条件：周末从杭州东站出发，挑两个适合步行的景点，把坐车段和走路段分开，还要能在电脑浏览器里直接打开看到路线图。发出去让它现场查一次真路线。",
        "【操作提示｜推进第 3 步，分别核对文字行程、电脑浏览器打开的路径规划链接，以及手机 App 专属地图；指向动图底部警告。哪一步当时做不到就按实际范围讲，不换别的地图工具顶上。讲完进入 p68】\n\n结果回来以后，有三样东西要分开检查：文字行程合不合理、电脑浏览器里的路线图出没出来，还有手机 App 里的专属地图能不能打开。特别注意一个常见假象：专属地图给的 https 链接点开往往只是高德官网首页，根本看不到路线；返回了个链接也不等于手机真打开了。所以浏览器里要让它拼出带坐标的官方路径规划链接才靠谱。百度地图也类似，这里就不重复演示了。"
      ],
      "refs": [
        {
          "kind": "live",
          "group": "官方说明",
          "text": "高德地图 MCP 官方文档",
          "url": "https://developer.amap.com/api/mcp-server/summary"
        }
      ],
      "teaching": [],
      "source": "index.html#p67",
      "seconds": 90
    },
    {
      "id": "p68",
      "segment": "实用 MCP",
      "label": "再看四个顺手好用的常用 MCP",
      "title": "再看四个顺手好用的常用 MCP",
      "lead": "12306 查车次、Playwright 控浏览器、Context7 查文档、Blender 建 3D，都要看真实结果",
      "html": "\n<style>\n.ch4-46-flow{position:relative;display:flex;justify-content:center;align-items:center;border:1.5px solid #D5D0C3;border-radius:12px;background:#F4F2EB;padding:6px 10px;overflow:hidden}\n.ch4-46-flow a{display:flex;justify-content:center;width:100%}\n.ch4-46-flow img{display:block;width:auto;max-width:100%;height:auto;border-radius:8px}\n.ch4-46-badge{position:absolute;top:6px;right:8px;padding:2px 8px;border-radius:999px;background:rgba(36,48,66,.76);color:#fff;font-size:12px;font-weight:700;pointer-events:none}\n.ch4-46-thumb{position:relative;display:block;border:1.5px solid #CFCAC0;border-radius:10px;background:#FFFDF7;overflow:hidden}\n.ch4-46-thumb img{display:block;width:100%;height:100%;object-fit:contain;background:#fff}\n.ch4-46-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:0;padding:0;list-style:none}\n.ch4-46-steps li{display:flex;align-items:flex-start;gap:8px;padding:7px 10px;border:1.5px solid #D3CEC2;border-radius:10px;background:#FFFDF7;font-size:16px;line-height:1.35}\n.ch4-46-steps b{display:block;font-size:16.5px;color:#18202B}\n.ch4-46-steps small{display:block;font-size:14.5px;color:#5B6573;margin-top:2px}\n.ch4-46-num{flex:none;width:23px;height:23px;border-radius:50%;background:#243042;color:#fff;display:grid;place-items:center;font-size:13.5px;font-weight:700;margin-top:1px}\n.ch4-46-chips{display:flex;flex-wrap:wrap;gap:6px;align-items:center}\nbody[data-mode='scroll'] .ch4-46-steps{grid-template-columns:repeat(auto-fit,minmax(170px,1fr))}\n</style>\n<style>#p68 .p-go{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}#p68 .p-wrap{display:flex;flex-direction:column;height:100%;min-height:0;min-width:0}#p68 .ch4-mcp-grid{flex:1;gap:10px}#p68 .p-pop .prompt{margin:0;padding:0;background:#000;color:#FAFAF7;border:1px solid #000;border-radius:8px;overflow:hidden}#p68 .p-pop .prompt-label{background:#000;color:#FAFAF7;border-bottom:1px solid #545454;display:flex;align-items:center;justify-content:space-between;padding:10px 16px;gap:12px}#p68 .p-pop .copy-button{background:#000;color:#FFF;border:1px solid #AAA;font-size:17px;padding:4px 10px;white-space:nowrap}#p68 .p-pop .prompt pre{display:block;margin:0;padding:14px 16px;background:#000;color:#FAFAF7;border:0;border-radius:0;font:18px/1.5 var(--font-code,var(--p-mono,monospace));white-space:pre-wrap;overflow-wrap:anywhere}#p68 .p-pop .prompt code{background:none;color:inherit;font:inherit;padding:0;border:0}body[data-mode='scroll'] #p68 .p-wrap{position:relative;height:auto;margin-bottom:var(--p-pop-space,0px)}body[data-mode='scroll'] #p68 .p-pop-body{position:absolute;left:0;right:0;top:100%;width:auto;max-width:100%;min-width:0;box-sizing:border-box;margin-top:8px;max-height:min(70vh,640px);overflow:auto;z-index:2}</style><div class=\"p-wrap\"><div class=\"ch4-mcp-grid\"><div class=\"ch4-mcp-card\" data-role=\"ctx\" data-reveal=\"0\" style=\"padding:8px 11px;gap:6px\"><div style=\"display:grid;grid-template-columns:minmax(0,1fr) 152px;gap:10px;align-items:center;flex:1;min-height:0\"><div style=\"display:flex;flex-direction:column;gap:5px;min-width:0\"><div class=\"ch4-mcp-head\"><span class=\"p-tag\" data-role=\"ctx\">社区</span><h3 style=\"font-size:20px\">12306-mcp</h3></div><p style=\"margin:0;font-size:16.5px;line-height:1.35;color:var(--p-ink)\">查车次和中转，只查不买；留意同城车站别看混</p><div class=\"ch4-mcp-acts\"><details class=\"p-pop\" name=\"p68-pop\"><summary>安装指引</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>12306-mcp 安装指引</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div class=\"p-guide\"><p class=\"p-go\"><a href=\"https://github.com/Joooook/12306-mcp\" target=\"_blank\" rel=\"noopener\">打开 12306-mcp 说明</a><a href=\"https://learn.chatgpt.com/docs/extend/mcp.md\" target=\"_blank\" rel=\"noopener\">打开 Codex 的 MCP 说明</a></p><p>本机先准备符合要求的 Node.js 和 <code>npx</code></p><p>社区开源实现，只查车次和中转，不能购票或抢票，也不用 Key。有时会混进同城其他车站，拿到结果记得核对站名</p><div class=\"p-code\"><div class=\"p-code-head\"><span>Codex 命令</span></div><pre><span style=\"display:block\">codex mcp add 12306-mcp -- npx -y 12306-mcp</span></pre></div><div class=\"p-code\"><div class=\"p-code-head\"><span>~/.codex/config.toml</span></div><pre><span style=\"display:block\">[mcp_servers.12306-mcp]</span><span style=\"display:block\">command = \"npx\"</span><span style=\"display:block\">args = [\"-y\", \"12306-mcp\"]</span><span style=\"display:block\">startup_timeout_sec = 60</span></pre></div><p>接好后用 <code>codex mcp list</code> 确认</p><h3>在其他桌面工具里配置</h3><p>如果用 Cursor 或 Claude Desktop，把下面这段加进对应的 MCP 配置文件（按 macOS 写法）</p><div class=\"p-code\"><div class=\"p-code-head\"><span>MCP 配置</span></div><pre>{\n  &quot;mcpServers&quot;: {\n    &quot;12306-mcp&quot;: {\n      &quot;command&quot;: &quot;npx&quot;,\n      &quot;args&quot;: [\n        &quot;-y&quot;,\n        &quot;12306-mcp&quot;\n      ]\n    }\n  }\n}</pre></div></div></div></details><details class=\"p-pop\" name=\"p68-pop\"><summary>测试请求</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>发给 Codex 的请求 · 12306</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div class=\"prompt\"><div class=\"prompt-label\"><span>发给 Codex 的请求 · 12306</span><button type=\"button\" class=\"copy-button\" onclick=\"var b=this;var t=b.closest('.prompt').querySelector('code').innerText;navigator.clipboard.writeText(t).then(function(){b.textContent='已复制';setTimeout(function(){b.textContent='复制请求'},1600)}).catch(function(){b.textContent='复制失败'})\">复制请求</button></div><pre><code class=\"language-text\">请使用 12306-mcp，查询明天从杭州东到上海虹桥的高铁或动车车次。\n\n请列出 2 到 3 趟可选车次，每趟写清车次号、出发和到达时刻、历时。请核对出发站和到达站是否就是杭州东和上海虹桥。不要购票，也不要改签。</code></pre></div></div></details><details class=\"p-pop\" name=\"p68-pop\"><summary>效果示意</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>12306-mcp 效果与仓库图</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div style=\"display:grid;gap:10px\"><a class=\"p-preview\" href=\"assets/12306-trains-20261116.jpg\"><img src=\"assets/12306-trains-20261116.jpg\" alt=\"实跑查出的高铁车次列表\"></a><p class=\"p-preview-cap\">一次实跑查出的杭州东到上海虹桥车次，使用前注意核对出发站和到达站</p><a class=\"p-preview\" href=\"assets/12306-arch-official.jpg\"><img src=\"assets/12306-arch-official.jpg\" alt=\"12306-mcp 开源仓库服务架构图\"></a><p class=\"p-preview-cap\">开源项目给出的架构说明：通过工具查询 12306 公开接口，不支持买票或抢票</p></div></div></details></div></div><a class=\"ch4-46-thumb\" href=\"assets/12306-trains-20261116.jpg\" style=\"height:112px\"><img src=\"assets/12306-trains-20261116.jpg\" alt=\"12306-mcp 查询车次结果缩略图\"><span style=\"position:absolute;top:6px;right:6px;padding:2px 8px;border-radius:999px;background:rgba(24,32,43,.78);color:#fff;font-size:12.5px;font-weight:700\">点击放大</span></a></div></div><div class=\"ch4-mcp-card\" data-role=\"tool\" data-reveal=\"1\" style=\"padding:8px 11px;gap:6px\"><div style=\"display:grid;grid-template-columns:minmax(0,1fr) 152px;gap:10px;align-items:center;flex:1;min-height:0\"><div style=\"display:flex;flex-direction:column;gap:5px;min-width:0\"><div class=\"ch4-mcp-head\"><span class=\"p-tag\" data-role=\"tool\">官方</span><h3 style=\"font-size:20px\">Playwright MCP</h3></div><p style=\"margin:0;font-size:16.5px;line-height:1.35;color:var(--p-ink)\">控制本地浏览器打开网页、点按钮，适合远程连服务器调试页面</p><div class=\"ch4-mcp-acts\"><details class=\"p-pop\" name=\"p68-pop\"><summary>安装指引</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>Playwright MCP 安装指引</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div class=\"p-guide\"><p class=\"p-go\"><a href=\"https://github.com/microsoft/playwright-mcp\" target=\"_blank\" rel=\"noopener\">打开 Playwright MCP 说明</a><a href=\"https://learn.chatgpt.com/docs/extend/mcp.md\" target=\"_blank\" rel=\"noopener\">打开 Codex 的 MCP 说明</a></p><p>本机先准备符合要求的 Node.js 和 <code>npx</code></p><p>官方文档也可看 <a href=\"https://playwright.dev/docs/getting-started-mcp\" target=\"_blank\" rel=\"noopener\">Playwright 入门</a>。默认会弹出可见浏览器窗口，方便看着调试；别加 <code>--headless</code></p><div class=\"p-code\"><div class=\"p-code-head\"><span>Codex 命令</span></div><pre><span style=\"display:block\">codex mcp add playwright npx \"@playwright/mcp@latest\"</span></pre></div><div class=\"p-code\"><div class=\"p-code-head\"><span>~/.codex/config.toml</span></div><pre><span style=\"display:block\">[mcp_servers.playwright]</span><span style=\"display:block\">command = \"npx\"</span><span style=\"display:block\">args = [\"@playwright/mcp@latest\"]</span></pre></div><p>接好后用 <code>codex mcp list</code> 确认</p><h3>在其他桌面工具里配置</h3><p>如果用 Cursor 或 Claude Desktop，把下面这段加进对应的 MCP 配置文件（按 macOS 写法）</p><div class=\"p-code\"><div class=\"p-code-head\"><span>MCP 配置</span></div><pre>{\n  &quot;mcpServers&quot;: {\n    &quot;playwright&quot;: {\n      &quot;command&quot;: &quot;npx&quot;,\n      &quot;args&quot;: [\n        &quot;@playwright/mcp@latest&quot;\n      ]\n    }\n  }\n}</pre></div></div></div></details><details class=\"p-pop\" name=\"p68-pop\"><summary>测试请求</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>发给 Codex 的请求 · Playwright</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div class=\"prompt\"><div class=\"prompt-label\"><span>发给 Codex 的请求 · Playwright</span><button type=\"button\" class=\"copy-button\" onclick=\"var b=this;var t=b.closest('.prompt').querySelector('code').innerText;navigator.clipboard.writeText(t).then(function(){b.textContent='已复制';setTimeout(function(){b.textContent='复制请求'},1600)}).catch(function(){b.textContent='复制失败'})\">复制请求</button></div><pre><code class=\"language-text\">请使用 Playwright MCP，在本机弹出可见的浏览器窗口（不要使用无头模式），打开 https://playwright.dev/docs/intro ，核对页面中是否出现 Installation 或安装相关标题，并把你在页面上实际看到的这一项原文告诉我。不要登录，也不要修改页面。</code></pre></div></div></details><details class=\"p-pop\" name=\"p68-pop\"><summary>效果示意</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>Playwright MCP 效果与官网图</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div style=\"display:grid;gap:10px\"><a class=\"p-preview\" href=\"assets/playwright-docs-intro-20261116.jpg\"><img src=\"assets/playwright-docs-intro-20261116.jpg\" alt=\"可见浏览器打开 Playwright 入门文档页面\"></a><p class=\"p-preview-cap\">一次实跑在可见浏览器里打开的文档页，确认能看到 Installation 标题</p><a class=\"p-preview\" href=\"assets/playwright-goto-official.jpg\"><img src=\"assets/playwright-goto-official.jpg\" alt=\"Playwright 官方 page.goto API 文档页\"></a><p class=\"p-preview-cap\">Playwright 官网文档参考，远端调试网页时用来边操作边对照</p></div></div></details></div></div><a class=\"ch4-46-thumb\" href=\"assets/playwright-docs-intro-20261116.jpg\" style=\"height:112px\"><img src=\"assets/playwright-docs-intro-20261116.jpg\" alt=\"Playwright 浏览器打开文档页缩略图\"><span style=\"position:absolute;top:6px;right:6px;padding:2px 8px;border-radius:999px;background:rgba(24,32,43,.78);color:#fff;font-size:12.5px;font-weight:700\">点击放大</span></a></div></div><div class=\"ch4-mcp-card\" data-role=\"tool\" data-reveal=\"2\" style=\"padding:8px 11px;gap:6px\"><div style=\"display:grid;grid-template-columns:minmax(0,1fr) 152px;gap:10px;align-items:center;flex:1;min-height:0\"><div style=\"display:flex;flex-direction:column;gap:5px;min-width:0\"><div class=\"ch4-mcp-head\"><span class=\"p-tag\" data-role=\"tool\">官方</span><h3 style=\"font-size:20px\">Context7</h3></div><p style=\"margin:0;font-size:16.5px;line-height:1.35;color:var(--p-ink)\">写代码查最新官方文档（请求走线上，拿到摘录对版本）</p><div class=\"ch4-mcp-acts\"><details class=\"p-pop\" name=\"p68-pop\"><summary>安装指引</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>Context7 安装指引</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div class=\"p-guide\"><p class=\"p-go\"><a href=\"https://context7.com/docs/clients/codex\" target=\"_blank\" rel=\"noopener\">打开 Context7 说明</a><a href=\"https://learn.chatgpt.com/docs/extend/mcp.md\" target=\"_blank\" rel=\"noopener\">打开 Codex 的 MCP 说明</a></p><p>本机先准备符合要求的 Node.js 和 <code>npx</code></p><p>文档检索会发到 Context7 的线上服务，不等于查询只留在本机。可以先不加 Key；想要更高额度时到 <a href=\"https://context7.com/dashboard\" target=\"_blank\" rel=\"noopener\">Context7 后台</a> 申请免费 Key 放进本地配置</p><div class=\"p-code\"><div class=\"p-code-head\"><span>Codex 命令</span></div><pre><span style=\"display:block\">codex mcp add context7 -- npx -y @upstash/context7-mcp</span></pre></div><div class=\"p-code\"><div class=\"p-code-head\"><span>~/.codex/config.toml</span></div><pre><span style=\"display:block\">[mcp_servers.context7]</span><span style=\"display:block\">command = \"npx\"</span><span style=\"display:block\">args = [\"-y\", \"@upstash/context7-mcp\"]</span><span style=\"display:block\">startup_timeout_sec = 20</span></pre></div><p>接好后用 <code>codex mcp list</code> 确认</p><h3>在其他桌面工具里配置</h3><p>如果用 Cursor 或 Claude Desktop，把下面这段加进对应的 MCP 配置文件（按 macOS 写法）</p><div class=\"p-code\"><div class=\"p-code-head\"><span>MCP 配置</span></div><pre>{\n  &quot;mcpServers&quot;: {\n    &quot;context7&quot;: {\n      &quot;command&quot;: &quot;npx&quot;,\n      &quot;args&quot;: [\n        &quot;-y&quot;,\n        &quot;@upstash/context7-mcp&quot;\n      ]\n    }\n  }\n}</pre></div></div></div></details><details class=\"p-pop\" name=\"p68-pop\"><summary>测试请求</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>发给 Codex 的请求 · Context7</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div class=\"prompt\"><div class=\"prompt-label\"><span>发给 Codex 的请求 · Context7</span><button type=\"button\" class=\"copy-button\" onclick=\"var b=this;var t=b.closest('.prompt').querySelector('code').innerText;navigator.clipboard.writeText(t).then(function(){b.textContent='已复制';setTimeout(function(){b.textContent='复制请求'},1600)}).catch(function(){b.textContent='复制失败'})\">复制请求</button></div><pre><code class=\"language-text\">请使用 Context7，查阅 Playwright 中 page.goto 的用法。\n\n请先解析对应的库 ID，再查询文档，核对返回内容是否针对 Playwright 的 page.goto，而不是其他同名 API。请摘录文档中关于该 API 的关键说明（例如参数或默认行为），并注明库名和版本。如果返回了文档链接，请打开链接核对。不要把任何 API Key 写进对话。</code></pre></div></div></details><details class=\"p-pop\" name=\"p68-pop\"><summary>效果示意</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>Context7 效果与官网图</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div style=\"display:grid;gap:10px\"><a class=\"p-preview\" href=\"assets/context7-home-official.jpg\"><img src=\"assets/context7-home-official.jpg\" alt=\"Context7 官网首页展示最新官方文档检索能力\"></a><p class=\"p-preview-cap\">Context7 官网首页：专门给写代码的 AI 提供最新、分版本的官方文档</p><a class=\"p-preview\" href=\"assets/playwright-goto-official.jpg\"><img src=\"assets/playwright-goto-official.jpg\" alt=\"Playwright 官方 page.goto 文档页，用来核对查询摘录\"></a><div class=\"p-code\"><div class=\"p-code-head\"><span>一次实跑拿到的 API 摘录 · 打开上方官方文档对版本</span></div><pre style=\"padding:8px 12px;font-size:15.5px;line-height:1.4\">await page.goto(url, options);\n- waitUntil: \"load\" (默认) | \"domcontentloaded\" | \"networkidle\" | \"commit\"</pre></div><p class=\"p-go\"><a href=\"https://playwright.dev/docs/api/class-page#page-goto\" target=\"_blank\" rel=\"noopener\">打开官方文档核对 page.goto</a></p></div></div></details></div></div><a class=\"ch4-46-thumb\" href=\"assets/context7-home-official.jpg\" style=\"height:112px\"><img src=\"assets/context7-home-official.jpg\" alt=\"Context7 官方网站首页缩略图\"><span style=\"position:absolute;top:6px;right:6px;padding:2px 8px;border-radius:999px;background:rgba(24,32,43,.78);color:#fff;font-size:12.5px;font-weight:700\">点击放大</span></a></div></div><div class=\"ch4-mcp-card\" data-role=\"ctx\" data-reveal=\"3\" style=\"padding:8px 11px;gap:6px\"><div style=\"display:grid;grid-template-columns:minmax(0,1fr) 152px;gap:10px;align-items:center;flex:1;min-height:0\"><div style=\"display:flex;flex-direction:column;gap:5px;min-width:0\"><div class=\"ch4-mcp-head\"><span class=\"p-tag\" data-role=\"ctx\">社区</span><h3 style=\"font-size:20px\">MCP for Blender</h3></div><p style=\"margin:0;font-size:16.5px;line-height:1.35;color:var(--p-ink)\">操作打开的 Blender 建 3D 模型；操作前存盘，看 3D 视窗结果</p><div class=\"ch4-mcp-acts\"><details class=\"p-pop\" name=\"p68-pop\"><summary>安装指引</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>MCP for Blender 安装指引</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div class=\"p-guide\"><p class=\"p-go\"><a href=\"https://github.com/ahujasid/mcp-for-blender\" target=\"_blank\" rel=\"noopener\">打开 MCP for Blender 说明</a><a href=\"https://learn.chatgpt.com/docs/extend/mcp.md\" target=\"_blank\" rel=\"noopener\">打开 Codex 的 MCP 说明</a></p><p>这是社区插件 MCP for Blender，别和需要 Blender 5.1 的<a href=\"https://www.blender.org/lab/mcp-server/\" target=\"_blank\" rel=\"noopener\">官方 MCP</a> 搞混。本机先装 Blender 3.0+（<a href=\"https://www.blender.org/download/\" target=\"_blank\" rel=\"noopener\">官方下载</a>）和 <code>uv</code>，然后执行：</p><div class=\"p-code\"><div class=\"p-code-head\"><span>Codex 命令</span></div><pre><span style=\"display:block\">codex mcp add blender -- uvx mcp-for-blender</span><span style=\"display:block\">uvx mcp-for-blender install-addon</span></pre></div><p>接着在 Blender 里启用插件并按 <code>N</code> 启动面板服务。操作前一定先保存文件，做完必须在 3D 视窗里亲眼看见</p><p>接好后用 <code>codex mcp list</code> 确认</p><h3>在其他桌面工具里配置</h3><p>如果用 Cursor 或 Claude Desktop，把下面这段加进对应的 MCP 配置文件（按 macOS 写法）</p><div class=\"p-code\"><div class=\"p-code-head\"><span>MCP 配置</span></div><pre>{\n  &quot;mcpServers&quot;: {\n    &quot;blender&quot;: {\n      &quot;command&quot;: &quot;uvx&quot;,\n      &quot;args&quot;: [\n        &quot;mcp-for-blender&quot;\n      ]\n    }\n  }\n}</pre></div></div></div></details><details class=\"p-pop\" name=\"p68-pop\"><summary>测试请求</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>发给 Codex 的请求 · Blender</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div class=\"prompt\"><div class=\"prompt-label\"><span>发给 Codex 的请求 · Blender</span><button type=\"button\" class=\"copy-button\" onclick=\"var b=this;var t=b.closest('.prompt').querySelector('code').innerText;navigator.clipboard.writeText(t).then(function(){b.textContent='已复制';setTimeout(function(){b.textContent='复制请求'},1600)}).catch(function(){b.textContent='复制失败'})\">复制请求</button></div><pre><code class=\"language-text\">请先确认本机 Blender 已经打开，并且 MCP for Blender 服务已启动。操作前请先保存当前 Blender 文件。\n\n请使用 MCP for Blender，在当前场景里创建一个圆环（Torus），放在默认立方体旁边，并确保能在 Blender 窗口的 3D 视窗中看见它。创建后告诉我这个物体的名称和位置。不要删除现有场景里的其他内容，也不要执行与这次演示无关的 Python 代码。</code></pre></div></div></details><details class=\"p-pop\" name=\"p68-pop\"><summary>效果示意</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>MCP for Blender 效果与仓库图</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div style=\"display:grid;gap:10px\"><a class=\"p-preview\" href=\"assets/blender-torus-20261116.jpg\"><img src=\"assets/blender-torus-20261116.jpg\" alt=\"Blender 3D 视窗里默认立方体旁边的圆环\"></a><p class=\"p-preview-cap\">一次实跑在本地 Blender 3D 视窗里看到的圆环模型</p><a class=\"p-preview\" href=\"assets/blender-codex-official.jpg\"><img src=\"assets/blender-codex-official.jpg\" alt=\"MCP for Blender 仓库展示的 Codex 配合 3D 视窗截图\"></a><p class=\"p-preview-cap\">开源仓库公开展示：Codex 调用 Blender 建模并回看视窗效果</p></div></div></details></div></div><a class=\"ch4-46-thumb\" href=\"assets/blender-torus-20261116.jpg\" style=\"height:112px\"><img src=\"assets/blender-torus-20261116.jpg\" alt=\"Blender 3D 视窗圆环缩略图\"><span style=\"position:absolute;top:6px;right:6px;padding:2px 8px;border-radius:999px;background:rgba(24,32,43,.78);color:#fff;font-size:12.5px;font-weight:700\">点击放大</span></a></div></div></div></div>",
      "steps": [
        "12306 查车次（只查不买）",
        "Playwright 弹浏览器调试网页",
        "Context7 查最新官方文档",
        "Blender 在 3D 窗口建模型"
      ],
      "script": [
        "【操作提示｜停留课件 p68 第 1 步，指向左上角 12306-mcp 卡片；点开「测试请求」发给本地 Agent，可按需点「安装指引」或「效果示意」】\n\n接下来一页带大家快速体验四个各有绝活的常用 MCP。先看左上角 12306-mcp，注意它是社区开源工具，不是官方的，只能用来查车次和中转，不能买票也不能抢票。查完车次记得核对一下出发站和到达站名字，因为结果里偶尔会混进同城的其他火车站。",
        "【操作提示｜推进第 2 步，指向右上角 Playwright MCP 卡片；点开「测试请求」，确认本机弹出了可见的浏览器窗口（不要无头模式）】\n\n第二个是 Playwright MCP，它是微软官方出的，能让 AI 直接控制你电脑上的浏览器，打开网页点按钮、看内容。尤其是你在终端连着远端服务器写前端、做页面调试的时候特别好使。我们顺手发一句测试请求，让它弹个可见窗口打开文档页确认一下。",
        "【操作提示｜推进第 3 步，指向左下角 Context7 卡片；不要把 API Key 贴进对话，打开返回的文档链接核对版本和参数】\n\n第三个是写代码特别好用的 Context7。平时大模型写代码总喜欢瞎编老版本 API，接上它就能让 AI 先查最新的官方文档再写代码。注意它的查询也是发到线上服务的；拿到代码摘录以后，最好顺手点开返回的官方链接对一下库名和版本号。",
        "【操作提示｜推进第 4 步，指向右下角 MCP for Blender 卡片；演示前确认本机 Blender 已打开、服务已启动并提前存盘，结果必须在 3D 视窗里看见。哪一个做不到就按实际范围讲。讲完进入 p69】\n\n第四个是相当酷炫的 MCP for Blender，直接让 AI 帮你控制本地的 Blender 建 3D 模型，感兴趣的话非常推荐玩一玩。用它之前记得先打开 Blender 启动插件服务，并且提前存好工程文件，做完一定去 3D 窗口里亲眼看看模型长什么样。"
      ],
      "refs": [
        {
          "kind": "live",
          "group": "开源项目",
          "text": "12306-mcp",
          "url": "https://github.com/Joooook/12306-mcp"
        },
        {
          "kind": "live",
          "group": "官方仓库",
          "text": "Playwright MCP",
          "url": "https://github.com/microsoft/playwright-mcp"
        },
        {
          "kind": "live",
          "group": "官方网站",
          "text": "Context7 官网",
          "url": "https://context7.com"
        },
        {
          "kind": "live",
          "group": "开源项目",
          "text": "MCP for Blender",
          "url": "https://github.com/ahujasid/mcp-for-blender"
        }
      ],
      "teaching": [],
      "source": "index.html#p68",
      "seconds": 120
    },
    {
      "id": "p69",
      "segment": "其他推荐",
      "label": "还可以顺手看看这三个公开演示",
      "title": "还可以顺手看看这三个公开演示",
      "lead": "这页是官方与社区公开演示，看清前提再按需选装，不用一口气全装齐",
      "html": "<div class=\"ch4-rec-grid\" style=\"height:calc(100% - 8px)\"><div class=\"p-box ch4-rec-card\" data-role=\"tool\" data-reveal=\"0\"><div class=\"ch4-mcp-head\"><span class=\"p-tag\" data-role=\"tool\">官方</span><h3>GitHub MCP</h3></div><p style=\"margin:0;font-size:17px;line-height:1.35\">只读直接列 Issue，真要新建修改会先弹确认</p><div class=\"ch4-shot\"><a href=\"assets/github-mcp-open-issue-official.gif\"><img src=\"assets/github-mcp-open-issue-official.gif\" alt=\"VS Code Copilot 调用 GitHub MCP：先列出 Issue，新建前弹出确认\"></a></div></div><div class=\"p-box ch4-rec-card\" data-role=\"tool\" data-reveal=\"1\"><div class=\"ch4-mcp-head\"><span class=\"p-tag\" data-role=\"tool\">官方</span><h3>MiniMax MCP</h3></div><p style=\"margin:0;font-size:17px;line-height:1.35\">生成图片、语音或视频后，打开本地文件亲眼看</p><div class=\"ch4-shot\"><a href=\"assets/minimax-mcp-video-result-official.jpg\"><img src=\"assets/minimax-mcp-video-result-official.jpg\" alt=\"系统播放器正在播放 MiniMax 生成的冲浪视频\"></a></div></div><div class=\"p-box ch4-rec-card\" data-role=\"ctx\" data-reveal=\"2\"><div class=\"ch4-mcp-head\"><span class=\"p-tag\" data-role=\"ctx\">社区</span><h3>FreeCAD MCP</h3></div><p style=\"margin:0;font-size:17px;line-height:1.35\">画工业零件三维模型，要在软件窗口看着它画出来</p><div class=\"ch4-shot\"><a href=\"assets/freecad-mcp-flange-official.gif\"><img src=\"assets/freecad-mcp-flange-official.gif\" alt=\"对话里调用 FreeCAD MCP，右侧窗口逐步画出法兰盘三维模型\"></a></div></div></div>",
      "steps": [
        "GitHub 官方 MCP（动图）",
        "MiniMax 官方 MCP（截图）",
        "FreeCAD 社区 MCP（动图）"
      ],
      "script": [
        "【操作提示｜停留课件 p69 第 1 步，指向左侧 GitHub MCP 卡片与动图】\n\n除了前面现场试的那些，再给大家带三个很有意思的公开演示，课上就不一个个跑了，大家挑用得上的装就行。先看左边 GitHub 官方 MCP：动图里 AI 正在仓库里先列出 Issue、再新建 Issue。注意看它的节奏——只读列表不用问人，真要新建修改之前会弹确认，这才是安全用法。顺便说明一下，这页放的是官方仓库公开演示，不是我们这节现场跑出来的。",
        "【操作提示｜推进第 2 步，指向中间 MiniMax MCP 卡片与截图】\n\n中间是 MiniMax 官方 MCP，可以直接让 AI 帮你出图、配音或者生成视频。怎么检查它做好没有？还是老办法，把生成的本地文件真正打开播放看看，就像截图里这样。",
        "【操作提示｜推进第 3 步，指向右侧 FreeCAD MCP 卡片与动图；讲完进入 p70】\n\n右边是社区做的 FreeCAD MCP，用来画工业零件三维模型，过程一样要在软件窗口里看着它画出来。最后挑工具时记住两件事：看清它是官方出品还是社区开源，再看清自己有没有对应的账号、网络和本地软件，不用一口气全装齐。"
      ],
      "refs": [
        {
          "kind": "live",
          "group": "公开演示",
          "text": "GitHub MCP v0.3.0 发布说明",
          "url": "https://github.com/github/github-mcp-server/releases/tag/v0.3.0"
        },
        {
          "kind": "live",
          "group": "公开演示",
          "text": "MiniMax-AI/MiniMax-MCP 仓库",
          "url": "https://github.com/MiniMax-AI/MiniMax-MCP"
        },
        {
          "kind": "live",
          "group": "公开演示",
          "text": "neka-nat/freecad-mcp 仓库",
          "url": "https://github.com/neka-nat/freecad-mcp"
        }
      ],
      "teaching": [],
      "source": "index.html#p69",
      "seconds": 90
    },
    {
      "id": "p70",
      "segment": "自检与交接",
      "label": "AI 说「改好了」，下一步你先干嘛",
      "title": "AI 说「改好了」，下一步你先干嘛？",
      "lead": "别光信 AI 嘴上说了什么，一定亲自打开原件 check 一遍",
      "html": "\n<style>\n.ch4-46-flow{position:relative;display:flex;justify-content:center;align-items:center;border:1.5px solid #D5D0C3;border-radius:12px;background:#F4F2EB;padding:6px 10px;overflow:hidden}\n.ch4-46-flow a{display:flex;justify-content:center;width:100%}\n.ch4-46-flow img{display:block;width:auto;max-width:100%;height:auto;border-radius:8px}\n.ch4-46-badge{position:absolute;top:6px;right:8px;padding:2px 8px;border-radius:999px;background:rgba(36,48,66,.76);color:#fff;font-size:12px;font-weight:700;pointer-events:none}\n.ch4-46-thumb{position:relative;display:block;border:1.5px solid #CFCAC0;border-radius:10px;background:#FFFDF7;overflow:hidden}\n.ch4-46-thumb img{display:block;width:100%;height:100%;object-fit:contain;background:#fff}\n.ch4-46-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:0;padding:0;list-style:none}\n.ch4-46-steps li{display:flex;align-items:flex-start;gap:8px;padding:7px 10px;border:1.5px solid #D3CEC2;border-radius:10px;background:#FFFDF7;font-size:16px;line-height:1.35}\n.ch4-46-steps b{display:block;font-size:16.5px;color:#18202B}\n.ch4-46-steps small{display:block;font-size:14.5px;color:#5B6573;margin-top:2px}\n.ch4-46-num{flex:none;width:23px;height:23px;border-radius:50%;background:#243042;color:#fff;display:grid;place-items:center;font-size:13.5px;font-weight:700;margin-top:1px}\n.ch4-46-chips{display:flex;flex-wrap:wrap;gap:6px;align-items:center}\nbody[data-mode='scroll'] .ch4-46-steps{grid-template-columns:repeat(auto-fit,minmax(170px,1fr))}\n</style>\n<span class=\"p-pause\" data-reveal=\"0\">暂停 · 先自己想 5 秒，再看右侧清单</span><div class=\"ch4-2col\" style=\"grid-template-columns:minmax(0,1.08fr) minmax(0,0.92fr);gap:14px;align-items:stretch;margin-top:6px\"><div class=\"p-box\" data-role=\"us\" data-reveal=\"0\" style=\"padding:10px 14px;display:flex;flex-direction:column;gap:8px\"><div class=\"p-head\" style=\"margin-bottom:0\"><h3 style=\"font-size:20px\">如果聊天框里写着「文档已经改好了」或「多维表格已建好」</h3><span class=\"p-tag\" data-role=\"us\">自检</span></div><a class=\"ch4-46-thumb\" href=\"assets/flow-verify-habit.gif\" style=\"height:188px\"><img src=\"assets/flow-verify-habit.gif\" alt=\"动图说明：AI 回复改好了先停一步，打开原件看位置、标题字段、正文数字三件事\"><span style=\"position:absolute;top:6px;right:6px;padding:2px 8px;border-radius:999px;background:rgba(24,32,43,.78);color:#fff;font-size:12.5px;font-weight:700\">动图 · 点击放大</span></a></div><div style=\"display:flex;flex-direction:column;gap:8px;justify-content:space-between\"><div class=\"p-box\" data-role=\"ok\" data-reveal=\"1\" style=\"padding:10px 14px\"><span class=\"p-tag\" data-role=\"ok\">✓ 亲眼打开原件查这 3 样</span><ol style=\"margin:8px 0 0;padding-left:20px;font-size:17.5px;line-height:1.5;display:grid;gap:4px\"><li><b>位置放对没</b>：是不是建在指定的那个目录里</li><li><b>标题/字段对不对</b>：表名和列名有没有漏或写错</li><li><b>内容改歪了没有</b>：该改的改没改，不该动的动没动</li></ol></div><div class=\"p-bar is-light\" data-reveal=\"2\" style=\"font-size:17px;padding:8px 12px\">画图看本地图片、查路线开浏览器、写代码看实测——都算同一个习惯：<b>别只看聊天框</b></div></div></div>",
      "steps": [
        "先自己想一下",
        "亲眼打开原件查这 3 样",
        "所有外部工具都用同一条习惯"
      ],
      "script": [
        "【操作提示｜停留课件 p70 第 1 步，指向左侧提问卡与动图，停顿数秒留给学员思考】\n\n回到咱们最核心的一个问题。如果 AI 在聊天框里自信满满地跟你说「文档已经改好了」或者「多维表格已经建好了」，你下一步先干什么？先停几秒想一下。",
        "【操作提示｜推进第 2 步，指向右侧三步核对清单】\n\n整门课里我们反复强调一件事：千万别光听 AI 嘴上说了什么，一定要自己亲眼去 check 它到底干了什么。打开原文档或原表格，按顺序看三样：位置放对没、标题和字段对不对、正文或数字改歪了没有。",
        "【操作提示｜推进第 3 步，指向底部绿色结论条；讲完进入 p71】\n\n不只是改飞书，前面画柱状图看本地图片、查高德地图点开浏览器路线、甚至用 Blender 建 3D 模型，背后都是同一个道理：聊天框里的「已完成」不算数，打开实际结果看一眼才算数。"
      ],
      "teaching": [],
      "source": "index.html#p70",
      "seconds": 90
    },
    {
      "id": "p71",
      "segment": "自检与交接",
      "label": "小结",
      "title": "这一节带走什么",
      "lead": "挑自己用得上的工具跑通留笔记，第 5 章接着拿 4.5 定好的文档正式写代码",
      "html": "<div class=\"p-sketch\" style=\"align-items:start\"><div data-reveal=\"0\"><h3 style=\"text-align:center\">记住一条</h3><div class=\"ch4-takeaway-card\"><span class=\"ch4-takeaway-pin\">KEY</span><p>先对来源<br>再看实物<br>别只信 AI 嘴上说</p></div></div><div data-reveal=\"1\"><h3>带走这两样</h3><ul class=\"p-exits\" style=\"gap:10px\"><li class=\"is-pass\"><span>跑通一两个顺手工具的测试记录</span></li><li class=\"is-pass\"><span>标清坑点和前提的常用工具清单</span></li></ul></div><div class=\"p-next\" data-reveal=\"2\"><h3>下一章</h3><div class=\"p-box\" data-role=\"us\"><h3>第 5 章 · 正式写代码</h3><p>拿着 4.5 定好的五份规格文档，从下章开始一步步实现 JSON Diff</p></div></div></div>",
      "steps": [
        "记住一条习惯",
        "带走这两样",
        "带着 4.5 文档进入第 5 章"
      ],
      "script": [
        "【操作提示｜停留课件 p71 第 1 步，指向左侧重点贴纸卡】\n\n好了，4.6 到这里就先告一段落。这节主要带大家上手了飞书官方 CLI 和 MCP 的用法，又顺手推荐了一批日常写代码、查资料、画图、出行的实用 MCP 工具，希望能帮你在平时干活的时候省下不少时间。",
        "【操作提示｜推进第 2 步，指向中间「带走这两样」清单】\n\n这一节大家不用背命令，看懂原理之后，挑自己感兴趣的工具跑通一两个，顺手留好测试记录和踩坑笔记就够了。",
        "【操作提示｜推进第 3 步，指向右侧「第 5 章」卡片】\n\n快乐的时光总是短暂的，接下来我们要把心收回到课程主线上了。拿着 4.5 已经定好的那五份规格文档，从第 5 章开始，咱们就要正式动手写 JSON Diff 的代码了，第 5 章见～"
      ],
      "teaching": [],
      "source": "index.html#p71",
      "seconds": 90
    }
  ],
  "segments": [
    {
      "label": "开篇",
      "seconds": 90
    },
    {
      "label": "接入飞书",
      "seconds": 90
    },
    {
      "label": "飞书 CLI",
      "seconds": 450
    },
    {
      "label": "实用 MCP",
      "seconds": 300
    },
    {
      "label": "其他推荐",
      "seconds": 90
    },
    {
      "label": "自检与交接",
      "seconds": 180
    }
  ]
};
