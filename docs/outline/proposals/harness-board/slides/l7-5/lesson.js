window.lesson = {
  "title": "从产品运行理解 Harness",
  "chapter": "第 7 课 · Workflow（PPT 草稿）",
  "section": "07.04",
  "summary": "沿 7.2 R5 无限画布回看运行机制与双重回线，从编排自然引出 Harness，再过渡到第 8 课 Agent 设计草案。",
  "scenes": [
    {
      "id": "pharness",
      "title": "从 R5 运行机制引出 Harness",
      "segment": "运行机制",
      "lead": "",
      "html": "<div class=\"dw dw-canvas\" data-shots=\"overview-harness,context-supply,bounded-exec,dual-check,stop-guard,local-retry,eval-loop\" data-shot-nums=\"1,2,3,4,5,6,7\" data-total-shots=\"8\"><div class=\"p-box dw-embed-box\"><iframe src=\"materials/harness-canvas.html?shot=overview-harness&amp;embed=1\" title=\"7.4 Harness 无限画布\" loading=\"lazy\"></iframe></div><div class=\"dw-embed-footer\"><span class=\"dw-shot-status\">Harness 无限画布 · 第 1 / 8 镜</span><a class=\"dw-link\" href=\"materials/harness-canvas.html?shot=overview-harness\" target=\"_blank\" rel=\"noopener\">进入连续画布 ↗</a></div></div><div class=\"dw-read\"><p>7.2 搭出初版，7.3 跑评测、修 D14 驼峰切词、补校验、调 Prompt，回头看，大模型本身的权重一次没动，改的全是外面这一圈工程代码。<br>在固定流程的 Workflow 里，这圈代码通常叫编排，还不叫 Harness；但它干的活，其实就是后来 Harness 的前身。</p><p>回顾这节课开篇我们提到 Harness 再做的四个事情：组装上下文，提供并执行工具，权限检查，决定合适结束。<br>先说上下文供给。<br>理解与准备证据时，代码先按结构化条件缩范围、召回相关原文，再交模型判断，按需喂对的上下文，而不是把上百万行硬塞进去。</p><p>到查库执行这一步，模型只负责写 SQL，真正连库执行的是受限的只读代码。</p><p>执行完包括代码检查和模型检查，代码查 SQL 只读和编号，模型对照原话核查。</p><p>但模型可能误判或反复提意见，所以必须设置好重试、纠错的上限兜底。</p><p>看下我们整个流程中两类纠错。<br>SQL 报错时，代码直接把报错塞回去让模型重写一次，什么时候重、回哪去，还是由代码写死。</p><p>到了模块 4，模型发现理解或者查询有问题，就需要回到对应的问题理解或者 SQL 阶段，这里模型拥有了决策下一步的能力，就更加接近 Agent + Harness 的效果。</p></div>",
      "steps": [
        "迭代改的都是模型外面那一圈编排工程",
        "给模型看什么 · 上下文供给",
        "让它能做什么 · 受限执行",
        "怎么检查 · 确定性 vs 语义",
        "什么时候停 · 硬上限兜底",
        "③ 局部重试：代码写死的编排",
        "④ 共用纠错回线：Harness 的起点"
      ],
      "script": [
        "【定位｜连续画布 · 第 1 镜 · 迭代改的都是模型外面那一圈编排工程｜materials/harness-canvas.html?shot=overview-harness】\n\n7.2 搭出初版，7.3 跑评测、修 D14 驼峰切词、补校验、调 Prompt，回头看，大模型本身的权重一次没动，改的全是外面这一圈工程代码。\n在固定流程的 Workflow 里，这圈代码通常叫编排，还不叫 Harness；但它干的活，其实就是后来 Harness 的前身。",
        "【定位｜连续画布 · 第 2 镜 · 给模型看什么 · 按需供给上下文｜materials/harness-canvas.html?shot=context-supply】\n\n回顾这节课开篇我们提到 Harness 再做的四个事情：组装上下文，提供并执行工具，权限检查，决定合适结束。\n先说上下文供给。\n理解与准备证据时，代码先按结构化条件缩范围、召回相关原文，再交模型判断，按需喂对的上下文，而不是把上百万行硬塞进去。",
        "【定位｜连续画布 · 第 3 镜 · 让它能做什么 · 只读 SQL 受限执行｜materials/harness-canvas.html?shot=bounded-exec】\n\n到查库执行这一步，模型只负责写 SQL，真正连库执行的是受限的只读代码。",
        "【定位｜连续画布 · 第 4 镜 · 怎么检查 · 确定性代码 vs 模型语义｜materials/harness-canvas.html?shot=dual-check】\n\n执行完包括代码检查和模型检查，代码查 SQL 只读和编号，模型对照原话核查。",
        "【定位｜连续画布 · 第 5 镜 · 什么时候停 · 硬上限与预算兜底｜materials/harness-canvas.html?shot=stop-guard】\n\n但模型可能误判或反复提意见，所以必须设置好重试、纠错的上限兜底。",
        "【定位｜连续画布 · 第 6 镜 · ③ SQL 报错局部重写：代码写死的编排｜materials/harness-canvas.html?shot=local-retry】\n\n看下我们整个流程中两类纠错。\nSQL 报错时，代码直接把报错塞回去让模型重写一次，什么时候重、回哪去，还是由代码写死。",
        "【定位｜连续画布 · 第 7 镜 · ④ 共用纠错回线：Harness 的起点｜materials/harness-canvas.html?shot=eval-loop】\n\n到了模块 4，模型发现理解或者查询有问题，就需要回到对应的问题理解或者 SQL 阶段，这里模型拥有了决策下一步的能力，就更加接近 Agent + Harness 的效果。"
      ],
      "teaching": [],
      "source": "index.html#pharness",
      "seconds": 210
    },
    {
      "id": "paxis",
      "title": "模型的决定权扩大，约束也要跟上",
      "segment": "决定权",
      "lead": "",
      "html": "<div class=\"dw dw-canvas\" data-shots=\"autonomy-axis\" data-shot-nums=\"8\" data-total-shots=\"8\"><div class=\"p-box dw-embed-box\"><iframe src=\"materials/harness-canvas.html?shot=autonomy-axis&amp;embed=1\" title=\"7.4 Harness 无限画布\" loading=\"lazy\"></iframe></div><div class=\"dw-embed-footer\"><span class=\"dw-shot-status\">Harness 无限画布 · 第 8 / 8 镜</span><a class=\"dw-link\" href=\"materials/harness-canvas.html?shot=autonomy-axis\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></div></div><div class=\"dw-read\"><p>这节课的检索助手主干仍是编排，下一课换成 Agent，模型持续决定查什么、换不换查法、何时回答，外面这一圈就彻底凸显为真正的 Harness。 <br>所以这节课借产品跑下来，大家对 Harness 应该有体感了：模型只管做判断，真正让它干对活、不跑偏的，全是外面这一圈从编排长出来的程序。 <br>进第 8 课前，同学们可以自己采用 Agent 的方案去做尝试。</p></div>",
      "steps": [
        "下一步决定权轴：从 Workflow 编排走向 Agent Harness"
      ],
      "script": [
        "【定位｜连续画布 · 第 8 镜 · 下一步决定权轴：从 Workflow 编排走向 Agent Harness｜materials/harness-canvas.html?shot=autonomy-axis】\n\n这节课的检索助手主干仍是编排，下一课换成 Agent，模型持续决定查什么、换不换查法、何时回答，外面这一圈就彻底凸显为真正的 Harness。 \n所以这节课借产品跑下来，大家对 Harness 应该有体感了：模型只管做判断，真正让它干对活、不跑偏的，全是外面这一圈从编排长出来的程序。 \n进第 8 课前，同学们可以自己采用 Agent 的方案去做尝试。"
      ],
      "refs": [
        {
          "kind": "live",
          "group": "Workflows 与 Agents 的架构区分",
          "text": "Anthropic · Building Effective Agents",
          "url": "https://www.anthropic.com/engineering/building-effective-agents"
        },
        {
          "kind": "live",
          "group": "Agent = Model + Harness 原文与架构图",
          "text": "LangChain · The Anatomy of an Agent Harness",
          "url": "https://www.langchain.com/blog/the-anatomy-of-an-agent-harness"
        }
      ],
      "teaching": [],
      "source": "index.html#paxis",
      "seconds": 30
    }
  ],
  "segments": [
    {
      "label": "运行机制",
      "seconds": 210
    },
    {
      "label": "决定权",
      "seconds": 30
    }
  ]
};
