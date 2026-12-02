window.lesson = {
  "title": "贴上需求原文，就能直接动手吗？",
  "chapter": "第 4 章 · SDD",
  "section": "04.02",
  "summary": "用 MCP 把飞书里的需求原文存进仓库，带着需求查代码，把愿望、事实和待定问题分开，写出第一份文档 Brief。",
  "scenes": [
    {
      "id": "p13",
      "segment": "开篇",
      "layout": "lesson-cover",
      "label": "贴上需求原文，就能直接动手吗？",
      "title": "贴上需求原文，就能直接动手吗？",
      "lead": "这一节从飞书取回需求原文，带着它查清源码，写出第一份文档 Brief。",
      "html": "<ol class=\"p-map\"><li class=\"is-done\"><b>4.1</b>接手工程</li><li class=\"is-now\"><b>4.2</b>形成 Brief</li><li><b>4.3</b>批准 Spec</li><li><b>4.4</b>写验收</li><li><b>4.5</b>拆任务</li><li><b>4.6</b>MCP 工具</li></ol><div class=\"ch4-layers\" data-reveal=\"1\"><div class=\"ch4-layer is-lit\"><div class=\"ch4-layer-top\"><h3>Brief</h3><span class=\"ch4-layer-state\">本节</span></div><code>BRIEF.md</code></div><div class=\"ch4-layer is-todo\"><div class=\"ch4-layer-top\"><h3>Spec</h3><span class=\"ch4-layer-state\">后续</span></div><code>SPEC.md</code></div><div class=\"ch4-layer is-todo\"><div class=\"ch4-layer-top\"><h3>Acceptance</h3><span class=\"ch4-layer-state\">后续</span></div><code>ACCEPTANCE.md</code></div><div class=\"ch4-layer is-todo\"><div class=\"ch4-layer-top\"><h3>Plan</h3><span class=\"ch4-layer-state\">后续</span></div><code>PLAN.md</code></div><div class=\"ch4-layer is-todo\"><div class=\"ch4-layer-top\"><h3>Tasks</h3><span class=\"ch4-layer-state\">后续</span></div><code>TASKS.md</code></div></div><div class=\"ch4-handoff\" data-reveal=\"2\"><div class=\"p-box is-soft\" data-role=\"ctx\"><span class=\"p-tag\" data-role=\"ctx\">4.1 接过来</span><h3>同一版代码与五份文档分工</h3><p>对上版本的代码 · 项目简报 · 跑通的示例 · 五层分工</p></div><div class=\"ch4-arrow\" aria-hidden=\"true\"><i>→</i></div><div class=\"p-box\" data-role=\"us\"><span class=\"p-tag\" data-role=\"us\">4.2 要产出</span><ul class=\"ch4-mini-list\"><li>原样存进仓库的需求原稿 <code>requirement-note.md</code></li><li>带着源码出处的 <code>BRIEF.md</code></li><li>分清愿望、事实和待定问题的清单</li></ul></div></div>",
      "steps": [
        "本章位置",
        "这一节补哪一层",
        "Brief 回答什么"
      ],
      "script": [
        "【操作提示｜停留课件 p13 第 1 步，指向章节地图上的 4.2；不切窗口】\n\n上一节我们对齐了同一版 JSON Crack 代码，让 Agent 给了份带出处的简报，还真把页面跑起来试了一次。不过到了新需求，我们手里还只有一句话。",
        "【操作提示｜推进第 2 步，指向五层横向条里实心的 Brief】\n\n这一节，需求方把更完整的想法写进了飞书里的一份需求笔记。我们要做的，是把这份原文存回仓库、带着它去查代码，写出五层里的第一份文档：Brief。",
        "【操作提示｜推进第 3 步，指向右下方本节要产出卡片；讲完进入 p14】\n\nBrief 主要回答三件事：谁在什么场景下用、这次做到哪、还有哪些没定下来。不过，直接把需求原文贴给 AI 就能开工写代码吗？我们先看看原文到底写了什么。"
      ],
      "teaching": [],
      "source": "index.html#p13",
      "seconds": 90
    },
    {
      "id": "p14",
      "segment": "需求原文",
      "label": "需求方写了什么",
      "title": "需求方在飞书里写了什么？",
      "lead": "这页把需求方写在飞书里的笔记摊开看：里面既有想要的对比效果和限制，也夹着两条他自己都没定下来的问题。",
      "html": "<div class=\"p-box ch4-note-head\" data-role=\"ctx\" data-reveal=\"0\"><div class=\"ch4-note-head-main\"><span class=\"p-tag\" data-role=\"ctx\">背景</span><p>平时要对比接口和配置改动前后的 JSON，现在用 JSON Crack 只能来回切着看，很容易漏</p></div><span class=\"ch4-note-meta\">数据接口组 · 小林 · 2026 年 11 月</span></div><div class=\"ch4-note-split\"><div class=\"p-box\" data-role=\"us\" data-reveal=\"1\"><div><span class=\"p-tag\" data-role=\"us\">希望做到（8 条）</span></div><div class=\"ch4-note-pills\"><div class=\"ch4-note-group\"><strong>1. 要对比哪些效果</strong><p>同时放两份 JSON 高亮不同 · 数组也要支持 · 最好只看变化 · 删掉的字段也要看见 · <code>1</code> 变 <code>\"1\"</code> 也要看出来</p></div><div class=\"ch4-note-group\"><strong>2. 限制和范围</strong><p>有内部配置不要上传 · 文件可能几千行 · 先做网页版（以后再看 VS Code 插件）</p></div></div></div><div class=\"p-box\" data-role=\"gate\" data-reveal=\"2\"><div><span class=\"p-tag\" data-role=\"gate\">没想清楚 & 末尾一句</span></div><div class=\"ch4-note-pills\"><div class=\"ch4-note-group\"><strong>两件还没定下来</strong><p>字段换顺序算不算改？列表中间插一条怎么对上？</p></div><div class=\"ch4-note-group\"><strong>怎么算做好</strong><p>能一眼看出改了哪里，联调少翻几次</p></div></div><div class=\"ch4-note-urge\">“开发同学看完可以直接动手做，有问题再说。”</div></div></div><div class=\"ch4-review-foot\" data-reveal=\"3\"><div class=\"p-bar\">它在飞书里，不在仓库里：<b>怎么让 Agent 自己去读？</b></div><details class=\"p-pop\"><summary>查看完整原文</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>需求笔记完整原文（note.md）</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div class=\"p-code\"><pre style=\"white-space:pre-wrap;overflow-wrap:anywhere;padding:12px 16px;font-size:17px;line-height:1.5\"># JSON 对比功能需求（草稿）\n\n&gt; 课程合成材料：人物与团队均为虚构。\n\n**提出人**：数据接口组 · 小林\n**日期**：2026 年 11 月\n\n## 背景\n\n我们组平时要对比接口改动前后的返回结果，还有配置文件改动前后的内容。现在用 JSON Crack 看结构挺方便，但两份 JSON 只能来回切换着看，很容易漏掉改动。\n\n## 希望做到\n\n1. 在 JSON Crack 里同时放两份 JSON（改之前、改之后），对比之后把不同的地方高亮出来。\n2. 数组也要支持。我们的数据里列表很多，比如商品列表、用户列表。\n3. 最好能只看变化的部分。大文件里没变的内容太多了，找起来很累。\n4. 删掉的字段也要能看出来，不能只显示改之后的样子。\n5. 有时候后端把数字改成了字符串，比如 `1` 变成 `&quot;1&quot;`，这种我们也想知道。\n6. 数据里可能有内部配置，最好不要上传到别的地方。\n7. 文件可能比较大，几千行的那种。\n8. 以后 VS Code 插件里也能用就更好了，这次先做网页版。\n\n## 还没想清楚的\n\n- 后端返回的字段顺序有时会变，这算不算改动，组里意见不太一致。\n- 列表中间插入一条之后，后面的元素怎么对上，我们也说不好。\n\n## 怎样算做好了\n\n能一眼看出改了哪里，联调的时候少来回翻几次。\n\n开发同学看完可以直接动手做，有问题再说。</pre></div></div></details></div>",
      "steps": [
        "背景",
        "希望做到",
        "还没想清楚的",
        "它在哪里"
      ],
      "script": [
        "【操作提示｜停留课件 p14 第 1 步，指向顶部背景卡】\n\n这份需求笔记是数据接口组的小林写的，课程里虚构的案例。背景很真实：他们平时经常要对比接口和配置改动前后的 JSON，用 JSON Crack 只能两头来回切着看，一眼看漏了就得重来。",
        "【操作提示｜推进第 2 步，指向左栏“希望做到（8 条）”】\n\n他写下八条希望做到的事：核心效果是同时放两份 JSON 高亮不同、数组也要支持、最好能只看变化、删掉的字段别直接消失、数字 1 变成字符串 1 也要看出来；限制和范围则是内部配置不能往外传、文件可能几千行、先做网页版，VS Code 插件以后再说。",
        "【操作提示｜推进第 3 步，指向右栏“没想清楚 & 末尾一句”】\n\n另外他自己还直接写了两件没想清楚的事：字段换顺序算不算改、列表中间插一条以后后面怎么对上。最后还补了一句：开发同学看完可以直接动手做，有问题再说。这话术是不是特别熟悉？",
        "【操作提示｜推进第 4 步，指向底部横条和“查看完整原文”按钮；讲完进入 p15】\n\n想看完整原稿的点右下角就能展开。现在先看一个现实问题：这份笔记放在飞书里，不在代码仓库里，怎么让 Agent 自己去读？没配飞书 MCP 的同学，点右上角实验说明把原文存进仓库就行，后面步骤完全一样。"
      ],
      "repro": {
        "label": "实验说明：原文链接与本地原稿",
        "steps": [
          {
            "text": "飞书文档原文：可点击打开飞书需求笔记查看，或复制下方链接供飞书 MCP 读取。",
            "code": "https://my.feishu.cn/wiki/TMvww5IMRiiP63kd3QFc6lvhnfh",
            "links": [
              {
                "text": "打开飞书需求笔记",
                "url": "https://my.feishu.cn/wiki/TMvww5IMRiiP63kd3QFc6lvhnfh"
              }
            ]
          },
          {
            "text": "未接入飞书 MCP 时，在基线副本的根目录建好存放规格文档的目录。",
            "code": "mkdir -p docs/specs/sources"
          },
          {
            "text": "把下面的原文原样保存为 docs/specs/sources/requirement-note.md，不要改写。",
            "code": "# JSON 对比功能需求（草稿）\n\n> 课程合成材料：人物与团队均为虚构。\n\n**提出人**：数据接口组 · 小林\n**日期**：2026 年 11 月\n\n## 背景\n\n我们组平时要对比接口改动前后的返回结果，还有配置文件改动前后的内容。现在用 JSON Crack 看结构挺方便，但两份 JSON 只能来回切换着看，很容易漏掉改动。\n\n## 希望做到\n\n1. 在 JSON Crack 里同时放两份 JSON（改之前、改之后），对比之后把不同的地方高亮出来。\n2. 数组也要支持。我们的数据里列表很多，比如商品列表、用户列表。\n3. 最好能只看变化的部分。大文件里没变的内容太多了，找起来很累。\n4. 删掉的字段也要能看出来，不能只显示改之后的样子。\n5. 有时候后端把数字改成了字符串，比如 `1` 变成 `\"1\"`，这种我们也想知道。\n6. 数据里可能有内部配置，最好不要上传到别的地方。\n7. 文件可能比较大，几千行的那种。\n8. 以后 VS Code 插件里也能用就更好了，这次先做网页版。\n\n## 还没想清楚的\n\n- 后端返回的字段顺序有时会变，这算不算改动，组里意见不太一致。\n- 列表中间插入一条之后，后面的元素怎么对上，我们也说不好。\n\n## 怎样算做好了\n\n能一眼看出改了哪里，联调的时候少来回翻几次。\n\n开发同学看完可以直接动手做，有问题再说。"
          },
          {
            "text": "稍后写 Brief 时，在“来源”一节写明：原文直接取自课程提供的原稿，并记下保存时间。",
            "code": ""
          }
        ],
        "note": "讲师现场用飞书 MCP 读取同一份原文；直接把原稿存到本地的同学，后面的调查和 Brief 步骤完全一样。"
      },
      "teaching": [],
      "source": "index.html#p14",
      "seconds": 120
    },
    {
      "id": "p15",
      "segment": "需求原文",
      "label": "MCP 是什么",
      "title": "MCP：怎么让 Agent 自己去读飞书？",
      "lead": "这页介绍怎么用 MCP 让 Agent 自己读飞书：本机跑飞书官方服务，但只给它开两个只读工具，先拿节点 ID，再读正文。",
      "html": "<div class=\"p-flow\" style=\"--n:3;column-gap:56px\" data-reveal=\"0\"><div class=\"p-node\" data-role=\"agent\"><h3>Codex</h3><p>MCP 客户端</p></div><div class=\"p-node\" data-role=\"tool\"><h3>lark-mcp</h3><p>飞书官方服务，本机运行</p></div><div class=\"p-node\" data-role=\"ink\"><h3>飞书</h3><p>需求笔记所在文档</p></div></div><div class=\"p-set is-solid\" data-role=\"tool\" data-reveal=\"1\" style=\"margin-top:8px;padding:8px 16px\"><h3 style=\"font-size:19px;margin:0 0 5px\">只给它列出这两个读取工具：</h3><div class=\"p-items\" style=\"display:flex;flex-direction:column;gap:5px\"><div class=\"p-item\" style=\"font-size:18px;padding:5px 10px\"><code>wiki_v2_space_getNode</code>　先解析知识库节点，拿到文档 ID</div><div class=\"p-item\" style=\"font-size:18px;padding:5px 10px\"><code>docx_v1_document_rawContent</code>　再按文档 ID 读出正文</div></div></div><p data-reveal=\"2\" style=\"margin:6px 0 0;font-size:18.5px\">Agent 自己选要调哪个工具，拿到内容后直接送进对话——跟第 2 章看到的工具返回是一回事</p><div class=\"p-bar\" data-reveal=\"3\" style=\"margin-top:8px\">登的是讲师自己的飞书账号，怕改坏或删掉里面的文档，所以<b>只让读，不让改和删</b></div>",
      "steps": [
        "三方",
        "工具列表",
        "调用与返回",
        "只让读，不让改"
      ],
      "script": [
        "【操作提示｜停留课件 p15 第 1 步，从左到右指 Codex、lark-mcp、飞书三个节点】\n\n让 Agent 自己去读飞书，靠的是 MCP。你可以把它理解成 Agent 连外部工具的统一插口。这里有三个角色：Codex 是客户端，中间的 lark-mcp 是飞书官方的服务、跑在我自己电脑上，最右边是飞书云文档。",
        "【操作提示｜推进第 2 步，指向工具列表】\n\n连上之后，MCP 服务会告诉 Agent 它有哪些工具可以用。这里我只给它列了两个：一个专门解析知识库链接、拿到真正的文档 ID；另一个拿着文档 ID 把正文读出来。",
        "【操作提示｜推进第 3 步，指向中间那一行说明】\n\nAgent 看到这两个工具，自己决定先调哪个再调哪个，读回来的正文会直接进对话上下文里——跟第二章咱们拆开请求看到的工具返回是一回事。",
        "【操作提示｜推进第 4 步，指向底部横条；讲完进入 p16】\n\n最后提醒一个安全问题：这里登的是我自己的飞书账号，你给它开什么权限，它就能替你在飞书里干什么。这次咱们只是想把需求文档读回来，万一开了修改或删除，不小心把里面的文档改坏了、删掉了就麻烦了。所以我只给它开了读的权限，改和删一个都没给——这和第一章讲的最小权限是一个道理。至于具体怎么配，咱们放到 4.6 再细讲。"
      ],
      "teaching": [],
      "source": "index.html#p15",
      "seconds": 120
    },
    {
      "id": "p16",
      "segment": "读取原文",
      "layout": "prompt-scene",
      "prompt": "用飞书 MCP 读取这篇需求笔记：<需求笔记链接>。如果是知识库链接，先解析节点拿到文档 ID，再读取正文。把读到的正文原样保存到 docs/specs/sources/requirement-note.md，不要总结，也不要改写。完成后告诉我：调用了哪些工具、各自返回了什么、文件写在哪里，以及文档标题和读取时间。读取失败就返回具体错误，不要猜测内容。",
      "label": "让 Agent 读原文",
      "title": "让 Agent 读原文，一字不改存进仓库",
      "lead": "这页说明让 Agent 读取飞书的请求怎么写：先确认只开了两个只读工具，再让它把原文一字不改存进仓库，读不到就报错别乱猜。",
      "html": "<style>body[data-mode='slides'] #p16 .prompt{height:auto;min-height:230px;max-height:336px;display:flex;flex-direction:column;overflow:hidden}body[data-mode='slides'] #p16 .prompt pre{overflow:auto;flex:1;min-height:0}</style><style>#p16 .p-notes{gap:5px}#p16 .p-notes li{padding:5px 12px;font-size:17.5px;line-height:1.32}</style><div class=\"demo-notes\"><ol class=\"p-notes\"><li data-reveal=\"0\"><span><b>给清文档链接</b><small>解析节点拿到文档 ID</small></span></li><li data-reveal=\"1\"><span><b>一字不改存下来</b><small>原样存到 docs/specs/sources/requirement-note.md</small></span></li><li data-reveal=\"2\"><span><b>把过程报清楚</b><small>调了什么工具、返回了什么、标题和读取时间</small></span></li><li class=\"is-risk\" data-reveal=\"3\"><span><b>失败就直接报错</b><small>读不到就说错在哪，不准自己猜内容</small></span></li></ol><div class=\"ch4-pop-dock\" data-reveal=\"3\" style=\"margin-top:4px;padding:5px 12px;flex-direction:row;align-items:center;justify-content:space-between;flex-wrap:wrap\"><span class=\"ch4-pop-dock-hint\">确认服务只列 2 个只读工具</span><details class=\"p-pop\"><summary>示例画面：/mcp</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>Codex 里的 MCP 服务</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><a href=\"assets/codex-mcp-list-20261108.png\"><img src=\"assets/codex-mcp-list-20261108.png\" alt=\"Codex 输入 /mcp 后列出四个已连接的 MCP 服务，其中 feishu 有 2 个工具\" style=\"display:block;max-width:100%;max-height:360px;width:auto;margin:auto\"></a><p style=\"font-size:17px;color:var(--p-muted);margin:8px 0 0\">2026-11-08 讲师在基线副本里输入 /mcp 的结果；feishu 是飞书服务，其余三项是 Codex 自带的</p></div></details></div></div>",
      "steps": [
        "读哪篇",
        "原样保存",
        "说清过程",
        "失败就报错"
      ],
      "script": [
        "【操作提示｜停留课件 p16 第 1 步，指向“给清文档链接”；不切窗口】\n\n好，现在让 Agent 自己动手读。发请求前先把四条要求立清楚：第一条，把飞书文档的链接给它，提醒它这是知识库链接，得先解析节点拿到文档 ID 再读正文。",
        "【操作提示｜推进第 2 步，指向“一字不改存下来”】\n\n第二条，读回来之后一字不改、原样存进仓库里的 docs/specs/sources/requirement-note.md，千万别让它自作主张帮你总结或者改写。",
        "【操作提示｜推进第 3 步，指向“把过程报清楚”】\n\n第三条，让它把过程报清楚：调用了哪个工具、返回了什么、文件存在哪，顺便把文档标题和读取时间报出来，方便咱们等会儿记录来源。",
        "【操作提示｜推进第 4 步，指向“失败就直接报错”；随后切到终端，在基线副本根目录启动 codex 新会话，先输入 /mcp，指出 feishu 一行的“2 tools”；再从课件复制请求原文，换成需求笔记链接后发送；每次 MCP 工具调用弹出确认时，读出工具名再批准；等它回复完切回课件进入 p17。现场 /mcp 显示异常时，点开本页“示例画面：/mcp”】\n\n第四条，读不到就老老实实报错，不准自己脑补。发请求前我们先敲一下 /mcp 确认一眼：feishu 这一行确实只有两个工具。好，把请求发出去。每次调用飞书工具前，Codex 都会弹框问我们，确认是读取再放行。"
      ],
      "teaching": [],
      "source": "index.html#p16",
      "seconds": 120
    },
    {
      "id": "p17",
      "segment": "读取原文",
      "label": "读到的和原文一样吗",
      "title": "读下来的内容，和飞书原文一样吗？",
      "lead": "这页讲怎么验存到本地的需求原稿：看清两次工具调用的结果，抽一段跟飞书原文比一比，再把五项读取来源记下来。",
      "html": "<div class=\"ch4-2col\" style=\"--cols:minmax(0,1.08fr) minmax(0,1fr);align-items:start\"><ol class=\"p-watch\"><li data-reveal=\"0\">解析知识库节点<small><code>wiki_v2_space_getNode</code> → 拿到文档 ID</small></li><li data-reveal=\"0\">读取文档正文<small><code>docx_v1_document_rawContent</code> → 拿到正文</small></li><li data-reveal=\"1\">抽一段对照原文<small>打开 docs/specs/sources/requirement-note.md，和飞书原文核对</small></li></ol><div class=\"p-set is-solid\" data-role=\"ctx\" data-reveal=\"2\" style=\"padding:12px 18px\"><h3 style=\"font-size:20px;margin:0 0 8px\">记下这五项来源，稍后写进 Brief</h3><div class=\"p-items\" style=\"display:flex;flex-direction:column;gap:6px\"><div class=\"p-item\" style=\"font-size:18px\">文档链接</div><div class=\"p-item\" style=\"font-size:18px\">文档标题</div><div class=\"p-item\" style=\"font-size:18px\">读取身份：讲师本人</div><div class=\"p-item\" style=\"font-size:18px\">读取时间</div><div class=\"p-item\" style=\"font-size:18px\">读取工具：lark-mcp</div></div></div></div><div class=\"p-bar is-light\" data-reveal=\"3\" style=\"margin-top:16px\">工具返回进了对话，<b>先核对过再拿来用</b></div>",
      "steps": [
        "两次工具调用",
        "对照原文",
        "记下来源",
        "先核对再使用"
      ],
      "script": [
        "【操作提示｜停留课件 p17 第 1 步；切到 Codex 回复，指出两次工具调用和各自的返回，再切回课件】\n\n回复回来了。先看过程：它先调了 getNode 拿到文档 ID，再调 rawContent 读出正文，两步的顺序和返回都在这里写得清清楚楚。",
        "【操作提示｜推进第 2 步；切到编辑器打开 docs/specs/sources/requirement-note.md，再切到飞书文档，对照同一段；再切回课件】\n\n接着咱们打开刚存进仓库的 requirement-note.md，翻到飞书原文挑一段对一下——比如“还没想清楚的”那两句，看看是不是一字不差。",
        "【操作提示｜推进第 3 步，依次指右侧五项】\n\n对上了以后，把这次读取的五项来源记下来：文档链接、标题、谁读的、什么时候读的、用了哪个工具。等会儿写 Brief 的时候，这五项要写进“来源”那一节。如果是直接把课件原稿存本地的同学，在来源里注明是课件原稿就行。",
        "【操作提示｜推进第 4 步，指向底部横条；讲完进入 p18】\n\n记住这个习惯：工具把外部文档搬进对话里了，不代表就能闭眼拿来用，先核对过、再往下走。"
      ],
      "teaching": [],
      "source": "index.html#p17",
      "seconds": 120
    },
    {
      "id": "p18",
      "segment": "够不够",
      "label": "原文够不够决定行为",
      "title": "需求原文写得这么细，能直接开工吗？",
      "lead": "这页把飞书原文拆成四种话：哪些只是愿望、哪些是硬约束、哪些需求方自己也没想清、哪些得查代码才知道，所以还不能直接开工。",
      "html": "<div class=\"ch4-triage-grid\"><div class=\"p-box ch4-triage-card\" data-role=\"us\" data-reveal=\"0\"><div class=\"ch4-triage-top\"><p class=\"ch4-triage-quote\">“高亮不同 · 支持数组 · 只看变化”</p><span class=\"p-chip\" data-role=\"us\" data-reveal=\"1\">只是愿望</span></div><p class=\"ch4-triage-why\" data-reveal=\"1\">只说了想要的效果，没定清具体怎么算</p></div><div class=\"p-box ch4-triage-card\" data-role=\"ink\" data-reveal=\"0\"><div class=\"ch4-triage-top\"><p class=\"ch4-triage-quote\">“数据里可能有内部配置，最好不要上传”</p><span class=\"p-chip\" data-role=\"ink\" data-reveal=\"1\">硬约束</span></div><p class=\"ch4-triage-why\" data-reveal=\"1\">不能碰的红线，必须守住</p></div><div class=\"p-box ch4-triage-card\" data-role=\"gate\" data-reveal=\"0\"><div class=\"ch4-triage-top\"><p class=\"ch4-triage-quote\">“字段顺序变了算不算改，组里意见不一致”</p><span class=\"p-chip\" data-role=\"gate\" data-reveal=\"1\">自己也没想清</span></div><p class=\"ch4-triage-why\" data-reveal=\"1\">需求方都没定，不能靠 AI 自己猜</p></div><div class=\"p-box ch4-triage-card\" data-role=\"ctx\" data-reveal=\"0\"><div class=\"ch4-triage-top\"><p class=\"ch4-triage-quote\">“文件可能比较大，几千行的那种”</p><span class=\"p-chip\" data-role=\"ctx\" data-reveal=\"1\">得回代码里查</span></div><p class=\"ch4-triage-why\" data-reveal=\"1\">仓库现有限制是多少，看了源码才知道</p></div></div><div class=\"p-bar\" data-reveal=\"2\" style=\"margin-top:6px\">原文还有三个大坑没说清：<b>什么算不同 · 数组怎么对上 · 只看变化时留哪些</b></div>",
      "steps": [
        "逐句读",
        "这句话是什么",
        "还没说清的"
      ],
      "script": [
        "【操作提示｜停留课件 p18 第 1 步，从左上到右下扫过四张卡里的原文】\n\n原文已经稳稳当当存进仓库了。现在回到这一节最核心的问题：需求方写了这么一大段，能直接开工写代码吗？你会发现这里面混着四种完全不同的话，我们把原文拆成四块来看。",
        "【操作提示｜推进第 2 步，依次指四张卡揭示的归类标签与说明】\n\n像高亮不同、支持数组、只看变化，这些只是需求方想要的效果，也就是愿望，没说具体怎么算；不要上传内部配置，这是一条硬约束，绝对不能碰；字段顺序算不算改，需求方自己都没想清楚；至于几千行的文件能不能撑住，光看原文不知道，得回代码里查才知道。",
        "【操作提示｜推进第 3 步，指向底部横条；讲完进入 p19】\n\n而且就算只看愿望，三个大坑也全悬在空中：到底什么算不同、数组插一项怎么对上、只看变化时父节点留不留？需求写得再顺，也不会自动变成开发规则。下一步，我们就带着这些问题去查代码。"
      ],
      "teaching": [],
      "source": "index.html#p18",
      "seconds": 90
    },
    {
      "id": "p19",
      "segment": "调查源码",
      "layout": "prompt-scene",
      "prompt": "需求原文已保存在 docs/specs/sources/requirement-note.md。带着这份需求调查源码，只读不改。沿“输入 → 解析 → 图数据 → 渲染”找出网页版的最小链路，并回答：用户输入的 JSON 从哪里进入；在哪里被解析成图数据；图怎样渲染；现有的节点数量上限在哪里设定、是多少；哪些代码同时被网页版和其他客户端使用；仓库现有哪些检查命令可以用来验证改动。每条结论给出文件路径和行号，不确定的直接说明。不要安装依赖、不要启动服务，也不要修改文件。",
      "label": "带着需求查什么",
      "title": "带着需求去查代码，重点看什么？",
      "lead": "这页列出带着需求查代码的请求要点：让 Agent 顺着输入到渲染的流程，查清节点上限、共用代码和检查命令，每条都要带行号、只读不改。",
      "html": "<style>body[data-mode='slides'] #p19 .prompt{height:auto;min-height:230px;max-height:336px;display:flex;flex-direction:column;overflow:hidden}body[data-mode='slides'] #p19 .prompt pre{overflow:auto;flex:1;min-height:0}</style><div class=\"demo-notes\"><ol class=\"p-notes\"><li data-reveal=\"0\"><span><b>顺着一条主链路查</b><small>输入 → 解析 → 图数据 → 渲染，找网页版入口</small></span></li><li data-reveal=\"1\"><span><b>查清三个关键问题</b><small>节点上限在哪、哪些代码共用、有哪些检查命令</small></span></li><li data-reveal=\"2\"><span><b>每条都要路径和行号</b><small>拿不准的直接说，方便后面抽查</small></span></li><li class=\"is-risk\" data-reveal=\"3\"><span><b>全程只读不改</b><small>不装依赖、不启动服务、不改任何文件</small></span></li></ol></div>",
      "steps": [
        "沿一条链路",
        "回答几个问题",
        "附出处",
        "只读不改"
      ],
      "script": [
        "【操作提示｜停留课件 p19 第 1 步，指向“顺着一条主链路查”；不切窗口】\n\n4.1 我们只看了 README 和配置，这回要带着需求钻进源码里查事实。第一步让它顺着网页版的主链路摸一遍：输入从哪进、在哪里解析、怎么变成图数据、最后怎么渲染出来。",
        "【操作提示｜推进第 2 步，指向“查清三个关键问题”】\n\n第二步顺便问清三个会影响做 JSON Diff 的问题：现有的节点数量上限在哪设的、是多少？哪些代码是网页版和其他客户端共用的？仓库里本来有哪些检查命令？",
        "【操作提示｜推进第 3 步，指向“每条都要路径和行号”】\n\n第三步老规矩：每条结论都必须附上文件路径和行号，查不到或者拿不准的直接说明，方便我们等会儿抽查。",
        "【操作提示｜推进第 4 步，指向“全程只读不改”；随后切到 Codex，在同一会话发送请求原文，等它回复完切回课件进入 p20】\n\n第四步画死边界：只读不改，不装依赖、不启服务、不改任何文件。好，发请求。"
      ],
      "teaching": [],
      "source": "index.html#p19",
      "seconds": 120
    },
    {
      "id": "p20",
      "segment": "调查源码",
      "label": "调查结论对得上源码吗",
      "title": "Agent 查出来的结论，对得上源码吗？",
      "lead": "这页拿「节点上限」做源码抽查：顺着 Agent 给的路径和行号翻开配置和组件代码，亲眼确认现有限制到底是多少。",
      "html": "<style>@media(max-width:600px){body[data-mode=scroll] .p-walk,body[data-mode=scroll] .p-claim,body[data-mode=scroll] .p-aside{grid-template-columns:minmax(0,1fr)!important}body[data-mode=scroll] .p-walk .p-ln,body[data-mode=scroll] .p-walk .p-ln code{height:auto;min-height:var(--lh,38px);white-space:pre-wrap;overflow-wrap:anywhere;min-width:0}}</style><style>#p20 .p-src .p-ln{height:auto;min-height:30px}#p20 .p-src .p-ln code{white-space:pre-wrap;overflow-wrap:anywhere}</style><div class=\"p-walk\"><div><div class=\"p-src\" data-reveal=\"1\" style=\"--lh:26px\"><div class=\"p-fn\">apps/www/.env · src/constants/graph.ts（这一版仓库）</div><div class=\"p-ln\"><i>1</i><code>NEXT_PUBLIC_NODE_LIMIT=800</code></div><div class=\"p-ln\"><i>6</i><code>export const SUPPORTED_LIMIT = +(process.env.NEXT_PUBLIC_NODE_LIMIT as string);</code></div></div><div class=\"p-src\" data-reveal=\"2\" style=\"--lh:26px;margin-top:10px\"><div class=\"p-fn\">packages/jsoncrack-react/src/JSONCrackComponent.tsx（这一版仓库）</div><div class=\"p-ln\"><i>182</i><code>const graph = parseGraph(jsonText);</code></div><div class=\"p-ln\"><i>192</i><code>if (graph.nodes.length &gt; maxRenderableNodes) {</code></div></div></div><ol class=\"p-notes\"><li data-reveal=\"0\"><span><b>挑一条关键结论</b><small>先从回复里抓「节点上限」这一条</small></span></li><li data-reveal=\"1\"><span><b>查上限在哪定的</b><small>环境变量当中读取，默认值 800</small></span></li><li data-reveal=\"2\"><span><b>查在哪拦下来的</b><small>建完图按节点数判断，不是按行数</small></span></li><li class=\"is-risk\" data-reveal=\"3\"><span><b>这一步只收事实</b><small>回复里顺嘴提的代码改法，留到 4.5 再说</small></span></li></ol></div>",
      "steps": [
        "挑一条结论",
        "上限在哪设定",
        "在哪拦下",
        "只收事实"
      ],
      "script": [
        "【操作提示｜停留课件 p20 第 1 步；切到 Codex 回复，读出关于节点上限的那条结论和它给的路径、行号，再切回课件】\n\n调查结果回来了。我们挑一条最关心的抽查一下：节点上限。它正好回答原文里“几千行文件”能不能放得下。",
        "【操作提示｜推进第 2 步，指向 .env 第 1 行和 graph.ts 第 6 行；需要时点开底部链接对照原文】\n\n顺着它给的路径翻源码：上限写在环境变量里，默认值是 800，graph.ts 第 6 行把它读进来。",
        "【操作提示｜推进第 3 步，指向第 182 行和第 192 行】\n\n拦在哪里呢？在共享包的组件里，先调 parseGraph 把 JSON 建成图，再拿图里的节点数跟上限比。你看，仓库算的是节点数，不是文本行数！几千行到底算不算超限，咱们留到下一节定口径。",
        "【操作提示｜推进第 4 步，指向最后一条批注；若回复里有谈改法的段落，切到回复指出那一段，再切回课件；讲完进入 p21】\n\n提醒大家一个坑：就算 Agent 给全了路径和行号，也别全信。我上次排练的时候，它有几个行号就对不上，所以自己做的时候一定要抽查几条。另外它回复里可能还会顺嘴提两句代码怎么改，这一步先只收事实，改法留到 4.5 再拍板。"
      ],
      "refs": [
        {
          "kind": "live",
          "group": "固定版本原文",
          "text": "apps/www/.env",
          "url": "https://github.com/AykutSarac/jsoncrack.com/blob/e99288b4eff060dcd53428f2a3a5c2f28eecffa6/apps/www/.env#L1"
        },
        {
          "kind": "live",
          "group": "固定版本原文",
          "text": "graph.ts 第 6 行",
          "url": "https://github.com/AykutSarac/jsoncrack.com/blob/e99288b4eff060dcd53428f2a3a5c2f28eecffa6/apps/www/src/constants/graph.ts#L6"
        },
        {
          "kind": "live",
          "group": "固定版本原文",
          "text": "JSONCrackComponent.tsx 第 182–192 行",
          "url": "https://github.com/AykutSarac/jsoncrack.com/blob/e99288b4eff060dcd53428f2a3a5c2f28eecffa6/packages/jsoncrack-react/src/JSONCrackComponent.tsx#L182-L192"
        }
      ],
      "teaching": [],
      "source": "index.html#p20",
      "seconds": 120
    },
    {
      "id": "p21",
      "segment": "分开三类",
      "label": "事实与要人决定的",
      "title": "查完代码，把信息分成三堆",
      "lead": "这页把写 Brief 前的材料分成三堆：需求方的愿望、查实的源码事实、以及留给人拍板的待定问题，Agent 提的建议也不能当成定论。",
      "html": "<div class=\"ch4-3col\"><div class=\"p-box\" data-role=\"us\" data-reveal=\"0\" style=\"display:flex;flex-direction:column;gap:6px\"><span class=\"p-tag\" data-role=\"us\" style=\"align-self:flex-start\">1 · 愿望和目标</span><h3 style=\"margin:4px 0 2px;font-size:21px\">同时放两份 JSON，对比后高亮不同</h3><p class=\"ch4-sort-foot\">来自：需求原文</p></div><div class=\"p-box\" data-role=\"ctx\" data-reveal=\"1\" style=\"display:flex;flex-direction:column;gap:6px\"><span class=\"p-tag\" data-role=\"ctx\" style=\"align-self:flex-start\">2 · 查清的仓库事实</span><h3 style=\"margin:4px 0 2px;font-size:21px\">图数据从哪产生、节点上限在哪定</h3><p class=\"ch4-sort-foot\">来自：源码与配置（附行号）</p></div><div class=\"p-box\" data-role=\"gate\" data-reveal=\"2\" style=\"display:flex;flex-direction:column;gap:6px\"><span class=\"p-tag\" data-role=\"gate\" style=\"align-self:flex-start\">3 · 还没定的问题</span><h3 style=\"margin:4px 0 2px;font-size:21px\">键换序算不算变、数组怎么对齐、删掉的字段怎么画</h3><p class=\"ch4-sort-foot\">归谁定：由人拍板（留给 4.3）</p></div></div><div class=\"p-bar\" data-reveal=\"3\" style=\"margin-top:12px\">Agent 建议“数组按索引比”：<b>把建议和理由记下，但它依然是待定问题，不算拍板</b></div>",
      "steps": [
        "愿望与目标",
        "已查实的事实",
        "未决问题",
        "Agent 的建议"
      ],
      "script": [
        "【操作提示｜停留课件 p21 第 1 步，指向第 1 张卡“愿望和目标”】\n\n需求原文和源码事实都在手里了。动笔写 Brief 之前，先把混在一起的东西分成三堆。第一堆是愿望和目标——比如同时放两份 JSON 高亮不同，这是需求原文说的。",
        "【操作提示｜推进第 2 步，指向第 2 张卡“查清的仓库事实”】\n\n第二堆是查清的仓库事实——比如图数据从哪产生、节点上限在哪定，每一条都带着源码或配置的出处。",
        "【操作提示｜推进第 3 步，指向第 3 张卡“还没定的问题”】\n\n第三堆是还没定的问题——键换顺序算不算变、数组怎么对齐、删掉的字段怎么画。这些不能靠猜，必须留给 4.3 由人拍板。",
        "【操作提示｜推进第 4 步，指向底部横条；讲完进入 p22】\n\n经常有同学问：Agent 有时候会很热心地给建议，比如建议数组按索引来比，能直接算成规矩吗？不行。把它的建议和理由一起记下来就好，采不采用还得人来定，它依然留在待定问题里。"
      ],
      "teaching": [],
      "source": "index.html#p21",
      "seconds": 120
    },
    {
      "id": "p22",
      "segment": "形成 Brief",
      "layout": "prompt-scene",
      "prompt": "根据 docs/specs/sources/requirement-note.md 和刚才的调查结果，起草 docs/specs/BRIEF.md，固定七个小节：来源、使用者与场景、目标、非目标、已核实约束、成功信号、Open 问题。来源写需求笔记的链接、文档标题、读取方式和读取时间；目标只写这次的网页版 JSON Diff；已核实约束写调查查实的仓库事实和原文里的约束，每条附出处；原文里没有定下来、会改变实现的地方全部列进 Open 问题，附原文出处，不要替需求方做决定；你的建议可以写在对应的 Open 问题下面，标明是建议。只新建这一个文件，不修改其他文件，写完运行 git status 给我看。",
      "label": "让 Agent 起草 Brief",
      "title": "让 Agent 起草第一份文档：Brief",
      "lead": "这页说明起草 Brief 的请求怎么下：只用本地原稿和查清的代码事实，按固定七个小节写 docs/specs/BRIEF.md，没定的全留进 Open 问题。",
      "html": "<style>body[data-mode='slides'] #p22 .prompt{height:auto;min-height:230px;max-height:336px;display:flex;flex-direction:column;overflow:hidden}body[data-mode='slides'] #p22 .prompt pre{overflow:auto;flex:1;min-height:0}</style><div class=\"demo-notes\"><ol class=\"p-notes\"><li data-reveal=\"0\"><span><b>只按两份材料写</b><small>存到本地的需求原稿 + 刚才查清的源码事实</small></span></li><li data-reveal=\"1\"><span><b>固定七个小节</b><small>来源、场景、目标、非目标、约束、成功信号、Open 问题</small></span></li><li data-reveal=\"2\"><span><b>不准替人拍板</b><small>没定的事全都写进 Open 问题并附出处，建议要标明是建议</small></span></li><li class=\"is-risk\" data-reveal=\"3\"><span><b>只新建这一个文件</b><small>不碰代码，写完跑 git status 给我们看</small></span></li></ol></div>",
      "steps": [
        "依据什么",
        "七个小节",
        "不替人决定",
        "只新建一个文件"
      ],
      "script": [
        "【操作提示｜停留课件 p22 第 1 步，指向“只按两份材料写”；不切窗口】\n\n信息分成三堆后，现在让 Agent 起草第一份文档：Brief。先把材料范围卡死：只许根据需求文档的原文，和刚才调查到的代码情况。",
        "【操作提示｜推进第 2 步，指向“固定七个小节”】\n\n结构也给它定死七个小节：来源、使用者与场景、目标、非目标、已核实约束、成功信号，最后是 Open 问题。",
        "【操作提示｜推进第 3 步，指向“不准替人拍板”】\n\n最核心的要求是：原文里没定下来、又会影响怎么实现的地方，全部放进 Open 问题并附上出处，绝对不准替需求方做决定。有建议可以写在下面，但必须标清楚是建议。",
        "【操作提示｜推进第 4 步，指向“只新建这一个文件”；随后切到 Codex，在同一会话发送请求原文，等它回复完切回课件进入 p23】\n\n最后提醒它只新建 docs/specs/BRIEF.md 这一个文件，不改别的，写完跑一下 git status 给我看。好，发请求。"
      ],
      "teaching": [],
      "source": "index.html#p22",
      "seconds": 120
    },
    {
      "id": "p23",
      "segment": "形成 Brief",
      "label": "Brief 审什么",
      "title": "Brief 写好了，怎么审？",
      "lead": "这页给出审 Brief 的三步清单：核对来源和目标、查非目标和约束有没有依据、确认 Open 问题没被偷偷拍板，最后看 git status 没碰代码。",
      "html": "<div class=\"ch4-review-grid\"><div class=\"p-box ch4-doc-outline\" data-role=\"ctx\" data-reveal=\"0\"><span class=\"p-tag\" data-role=\"ctx\" style=\"margin-bottom:0;align-self:flex-start\">docs/specs/BRIEF.md（7 个固定小节）</span><div class=\"ch4-doc-card\"><code>来源 · 目标 · 成功信号</code><p>五项来源齐不齐；目标只写这一次要做的功能</p></div><div class=\"ch4-doc-card\"><code>非目标 · 约束 · Open</code><p>非目标有依据或标待确认；Open 附出处，建议标明</p></div><p class=\"ch4-del-note\">审出问题交给 Agent 按意见改，或自己动手改完再核对</p></div><ol class=\"ch4-review-list\"><li data-reveal=\"0\"><span><b>核对来源和目标</b><small>五项来源齐不齐；约束和没把握的话不混进目标</small></span></li><li data-reveal=\"1\"><span><b>核对非目标和约束</b><small>每条给出处，没原文依据的标待确认，不替人决定</small></span></li><li data-reveal=\"2\"><span><b>核对 Open 问题</b><small>附原文出处；Agent 的建议标清楚，不能直接当规矩</small></span></li></ol></div><div class=\"ch4-review-foot\" data-reveal=\"3\"><div class=\"p-bar is-light\">改完看 <code>git status</code>：新增只在 <b>docs/specs/</b>，这一节先不提交</div></div>",
      "steps": [
        "来源与目标",
        "非目标与约束",
        "Open 问题",
        "改完看 git status"
      ],
      "script": [
        "【操作提示｜停留课件 p23 第 1 步；切到编辑器打开 docs/specs/BRIEF.md，先看“来源”，再看“目标”，再切回课件】\n\nBrief 写好了，千万别光看它回一句“已完成”，要打开文件一节节审。先看来源五项齐不齐；再看目标，目标必须由人亲自确认——只能写这次要做的功能，像“不能上传”是约束、“几千行”还没把握做到，都不能混进目标里。",
        "【操作提示｜推进第 2 步；切到 BRIEF.md 的“非目标”和“已核实约束”，各指一条，再切回课件】\n\n再看非目标和已核实约束：非目标要么有原文依据，要么标成待需求方确认。我排练时它写过一条“不改节点上限”，原文压根没这么说，这就是偷偷替人拍板了。约束每条都要带出处，源码事实给路径行号，原文约束给原文位置。",
        "【操作提示｜推进第 3 步；切到 BRIEF.md 的“Open 问题”，指出一条带原文出处和“建议”的问题，再切回课件】\n\n最后看 Open 问题，每条都要能对回原文，Agent 附的建议要标清楚只是建议，不能当成拍板。",
        "【操作提示｜推进第 4 步；切到 Codex，从本页实验说明复制修改请求发送，等它改完运行 git status；指出未跟踪文件只在 docs/specs/ 下，再切回课件；讲完进入 p24】\n\n审出来的问题直接列条意见让 Agent 改，或者自己顺手改掉也行。改完看一眼 git status：新增文件只在 docs/specs/ 下面，代码一行没动。这一节先不提交，等 4.5 全部规格写齐了一起提交。Brief 的七个小节和这条修改请求，我都放进右上角实验说明里了。"
      ],
      "repro": {
        "label": "实验说明：Brief 的七个小节",
        "steps": [
          {
            "text": "来源：需求原文的链接、文档标题、读取方式和读取时间；直接用课件原文时写明来源",
            "code": ""
          },
          {
            "text": "使用者与场景：谁在什么场景下用，现在的做法哪里不方便",
            "code": ""
          },
          {
            "text": "目标：这次要做到的功能，只写这一次",
            "code": ""
          },
          {
            "text": "非目标：这次明确不做的，每条有原文依据或标为待确认",
            "code": ""
          },
          {
            "text": "已核实约束：调查查实的仓库事实与需求约束，每条附出处",
            "code": ""
          },
          {
            "text": "成功信号：怎样算做好；暂时不能对账的，留到验收再落实",
            "code": ""
          },
          {
            "text": "Open 问题：没定下来、会改变实现的问题，附原文出处；建议标明是建议",
            "code": ""
          },
          {
            "text": "审出问题后，可以把意见交给 Agent 修改，例如下面这条；也可以自己改。",
            "code": "我审过 docs/specs/BRIEF.md，请按下面的意见修改，只改这个文件：目标只写这次要做的功能，属于约束的要求移到对应小节；没有原文依据的非目标，标为“待需求方确认”。改完运行 git status 给我看。"
          }
        ],
        "note": "小节名称固定，内容用你自己的调查结果写；课程不提供完整的参考答案。"
      },
      "teaching": [],
      "source": "index.html#p23",
      "seconds": 120
    },
    {
      "id": "p24",
      "segment": "自检与交接",
      "label": "两句话能当规则或授权吗",
      "title": "这两句话，能直接当规矩或开工授权吗？",
      "lead": "这页拿两句容易踩坑的话来分辨：Agent 的建议不能直接当规矩，需求方一句「可以直接动手」也不能跳过没定清的问题。",
      "html": "<span class=\"p-pause\" data-reveal=\"0\">暂停 · 先自己判断，再看参考结论</span><div class=\"ch4-quiz-grid\"><div class=\"ch4-qcard\"><div class=\"ch4-qcard-top\"><div class=\"ch4-qcard-id\"><span class=\"ch4-qcard-num\">1</span><span class=\"ch4-qcard-label\">Agent 的建议</span></div><span class=\"ch4-qcard-stamp\" data-role=\"gate\" data-reveal=\"1\">✗ 不能当规矩</span></div><p class=\"ch4-qcard-say\">Agent 建议“数组按索引比较”，能直接写进 Brief 当成定下来的规矩吗？</p><div class=\"ch4-qcard-ans\" data-role=\"gate\" data-reveal=\"1\"><b>不能</b>：把建议和理由记下来就行，用不用由人定，留在 Open 问题交给 4.3</div></div><div class=\"ch4-qcard\"><div class=\"ch4-qcard-top\"><div class=\"ch4-qcard-id\"><span class=\"ch4-qcard-num\">2</span><span class=\"ch4-qcard-label\">需求方末尾那句</span></div><span class=\"ch4-qcard-stamp\" data-role=\"gate\" data-reveal=\"2\">✗ 不算授权</span></div><p class=\"ch4-qcard-say\">原文最后写着“开发同学看完可以直接动手做”，算不算可以跳过待定问题直接开工？</p><div class=\"ch4-qcard-ans\" data-role=\"gate\" data-reveal=\"2\"><b>不算</b>：这只是需求方口头说一句，会改变实现的关键问题还没定，就不能动手<br><a href=\"#p21\">回看三堆信息</a></div></div></div>",
      "steps": [
        "两个问题",
        "Agent 的建议",
        "原文里的“直接动手”"
      ],
      "script": [
        "【操作提示｜停留课件 p24 第 1 步，指向暂停标记和两道题；停顿数秒】\n\n我们还是通过两个问题来同步一下理解：第一，Agent 建议数组按索引比，能直接当成定下来的规矩写进 Brief 吗？第二，原文最后那句“开发同学看完可以直接动手做”，算不算开工授权？想几秒再看答案。",
        "【操作提示｜推进第 2 步，揭示第 1 题答案】\n\n第一句，不能。把建议和理由记在问题下面就行，采用与否得由人拍板，留在 Open 问题交给下一节。",
        "【操作提示｜推进第 3 步，揭示第 2 题答案；讲完进入 p25】\n\n第二句，也不算。这只是需求方口头说一句，会影响实现的规则还没定下来，怎么能直接动手呢？以后大家如果拿到某个模糊的信息，就问三个问题：谁说的、凭什么、归谁拍板。"
      ],
      "teaching": [],
      "source": "index.html#p24",
      "seconds": 90
    },
    {
      "id": "p25",
      "segment": "自检与交接",
      "label": "小结",
      "title": "这一节我们留下了什么",
      "lead": "这页收尾 4.2：盘点本地需求原稿、BRIEF.md 和 Open 问题清单三样成果，记住遇到信息先问清谁说的、凭什么、归谁定。",
      "html": "<div class=\"p-sketch\" style=\"align-items:start\"><div data-reveal=\"0\"><h3 style=\"text-align:center\">一个习惯</h3><div class=\"ch4-takeaway-card\"><span class=\"ch4-takeaway-pin\">KEY</span><p>先问谁说的<br>再问凭什么<br>最后看归谁定</p></div></div><div data-reveal=\"1\"><h3>这一节留下</h3><ul class=\"p-exits\" style=\"gap:10px\"><li class=\"is-pass\"><span>原样存进仓库的需求原稿</span></li><li class=\"is-pass\"><span>带来源和源码事实的 BRIEF.md</span></li><li class=\"is-pass\"><span>一份待拍板的 Open 问题清单</span></li></ul></div><div class=\"p-next\" data-reveal=\"2\"><h3>下一节</h3><div class=\"p-box\" data-role=\"us\"><h3>4.3 如何解决 Brief 遗留问题，并确定行为规范？</h3><p>把 Open 问题逐条拍板，定死什么算不同</p></div></div></div>",
      "steps": [
        "一个判断",
        "留下的",
        "下一节"
      ],
      "script": [
        "【操作提示｜停留课件 p25 第 1 步，指向左侧重点贴纸卡】\n\n回到这一节开头的问题：贴上需求原文，就能直接动手吗？肯定不能。记住今天这个习惯：遇到一句话，先问谁说的、再问凭什么、最后看归谁定。",
        "【操作提示｜推进第 2 步，依次指三项交付清单】\n\n这一节我们留下了三样实在的东西：一份原样存下来的需求原稿、一份带事实证据的 BRIEF.md，还有一份等我们拍板的 Open 问题清单。",
        "【操作提示｜推进第 3 步，指向下一节卡片】\n\n下一节 4.3，我们就把这份 Open 问题清单摊开，把“到底什么算不同”一条一条由人拍板定死。"
      ],
      "teaching": [],
      "source": "index.html#p25",
      "seconds": 90
    }
  ],
  "segments": [
    {
      "label": "开篇",
      "seconds": 90
    },
    {
      "label": "需求原文",
      "seconds": 240
    },
    {
      "label": "读取原文",
      "seconds": 240
    },
    {
      "label": "够不够",
      "seconds": 90
    },
    {
      "label": "调查源码",
      "seconds": 240
    },
    {
      "label": "分开三类",
      "seconds": 120
    },
    {
      "label": "形成 Brief",
      "seconds": 240
    },
    {
      "label": "自检与交接",
      "seconds": 180
    }
  ]
};
