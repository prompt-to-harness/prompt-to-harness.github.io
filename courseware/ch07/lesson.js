window.lesson = {
  "title": "第 7 课 · Workflow",
  "chapter": "第 7 课 · Workflow",
  "section": "7",
  "scenes": [
    {
      "id": "P1-p01",
      "segment": "7.1 三课关系、产品与数据",
      "title": "Codex 的 Harness 职责",
      "lead": "",
      "html": "<style>.x-svg{display:block;width:100%;height:auto;overflow:visible}.x-svg text{font-family:var(--p-body);fill:var(--p-ink);font-size:20px}.x-svg .t{font-family:var(--p-title);font-size:26px;fill:var(--ct,#243042)}.x-svg .s{font-size:18px;fill:var(--p-muted)}.x-svg .m{font-family:'Course Mono',monospace;font-size:19px;fill:var(--ct,#243042)}.x-svg [data-role]>.n{fill:var(--cl);stroke:var(--c);stroke-width:2.5;filter:url(#p-rough)}.x-svg [data-role]>text{fill:var(--ct)}.x-svg .ring{fill:none;stroke:var(--c);stroke-width:2.5;stroke-dasharray:10 7;filter:url(#p-rough)}.x-svg .ln{fill:none;stroke:#243042;stroke-width:2.5;stroke-linecap:round}.x-svg .dash{stroke-dasharray:7 6}</style><svg class=\"x-svg\" viewBox=\"0 0 1168 362\" role=\"img\" aria-label=\"请求按大小排开：系统指令、工具定义、Skills 列表占了几乎全部，我们写的话只有最右一小格；模型决定调用什么，Harness 执行，结果放进下一次请求；Harness 在做的四件事：组装 Context、提供并执行工具、执行前检查权限、决定何时结束\"><defs><marker id=\"P1-p01-x-ar1\" viewBox=\"0 0 12 12\" refX=\"10\" refY=\"6\" markerWidth=\"8\" markerHeight=\"8\" orient=\"auto-start-reverse\"><path d=\"M1 1L11 6L1 11z\" fill=\"#243042\"/></marker></defs><g data-reveal=\"0\"><g data-role=\"agent\"><rect class=\"n\" x=\"20\" y=\"40\" width=\"380\" height=\"64\" rx=\"12\"/><text class=\"t\" x=\"210\" y=\"72\" text-anchor=\"middle\" dominant-baseline=\"central\">系统指令 ≈1.7 万字符</text></g><g data-role=\"tool\"><rect class=\"n\" x=\"408\" y=\"40\" width=\"396\" height=\"64\" rx=\"12\"/><text class=\"t\" x=\"606\" y=\"72\" text-anchor=\"middle\" dominant-baseline=\"central\">工具定义 9 个 ≈1.8 万</text></g><g data-role=\"ctx\"><rect class=\"n\" x=\"812\" y=\"40\" width=\"270\" height=\"64\" rx=\"12\"/><text class=\"t\" x=\"947\" y=\"72\" text-anchor=\"middle\" dominant-baseline=\"central\">Skills 列表 ≈1.2 万</text></g><g data-role=\"ink\"><rect class=\"n\" x=\"1090\" y=\"40\" width=\"18\" height=\"64\" rx=\"5\"/></g><g data-role=\"gate\"><rect class=\"n\" x=\"1114\" y=\"40\" width=\"14\" height=\"64\" rx=\"5\"/></g><g data-role=\"us\"><rect class=\"n\" x=\"1134\" y=\"40\" width=\"10\" height=\"64\" rx=\"4\" style=\"fill:#243042\"/></g><text class=\"s\" x=\"1110\" y=\"128\" text-anchor=\"end\">环境 · 权限 · 我们写的</text></g><g data-reveal=\"1\"><path class=\"ln\" d=\"M20 26 V14 H1128 V26\"/><text class=\"t\" x=\"574\" y=\"0\" text-anchor=\"middle\" style=\"fill:#243042\">Harness 组装进来的</text><text x=\"1110\" y=\"156\" text-anchor=\"end\" style=\"font-weight:700\">我们写的只有最右一小格：34 字</text></g><g data-reveal=\"2\"><path class=\"ln\" d=\"M606 106 C604 130 608 150 606 166\" marker-end=\"url(#P1-p01-x-ar1)\"/><g data-role=\"agent\"><rect class=\"n\" x=\"120\" y=\"172\" width=\"250\" height=\"74\" rx=\"12\"/><text class=\"t\" x=\"245.0\" y=\"209.0\" text-anchor=\"middle\" dominant-baseline=\"central\">模型决定：读这个文件</text></g><g data-role=\"tool\"><rect class=\"n\" x=\"420\" y=\"172\" width=\"220\" height=\"74\" rx=\"12\"/><text class=\"t\" x=\"530.0\" y=\"209.0\" text-anchor=\"middle\" dominant-baseline=\"central\">Harness 执行</text></g><g data-role=\"ctx\"><rect class=\"n\" x=\"690\" y=\"172\" width=\"300\" height=\"74\" rx=\"12\"/><text class=\"t\" x=\"840.0\" y=\"209.0\" text-anchor=\"middle\" dominant-baseline=\"central\">结果放进下一次请求</text></g><path class=\"ln\" d=\"M370 209 C385 207 400 207 414 209\" marker-end=\"url(#P1-p01-x-ar1)\"/><path class=\"ln\" d=\"M640 209 C655 207 670 207 684 209\" marker-end=\"url(#P1-p01-x-ar1)\"/></g><g data-reveal=\"3\"><text class=\"t\" x=\"584\" y=\"276\" text-anchor=\"middle\" style=\"fill:#243042\">Harness 在做的四件事</text><g data-role=\"ctx\"><rect class=\"n\" x=\"0\" y=\"292\" width=\"280\" height=\"64\" rx=\"12\"/><text class=\"t\" x=\"140.0\" y=\"312.0\" text-anchor=\"middle\" dominant-baseline=\"central\">组装 Context</text><text class=\"s\" x=\"140.0\" y=\"342.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"fill:var(--ct)\">系统指令、Skills、环境</text></g><g data-role=\"tool\"><rect class=\"n\" x=\"292\" y=\"292\" width=\"280\" height=\"64\" rx=\"12\"/><text class=\"t\" x=\"432.0\" y=\"312.0\" text-anchor=\"middle\" dominant-baseline=\"central\">提供并执行工具</text><text class=\"s\" x=\"432.0\" y=\"342.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"fill:var(--ct)\">工具定义，由 Harness 执行</text></g><g data-role=\"gate\"><rect class=\"n\" x=\"584\" y=\"292\" width=\"280\" height=\"64\" rx=\"12\"/><text class=\"t\" x=\"724.0\" y=\"312.0\" text-anchor=\"middle\" dominant-baseline=\"central\">执行前检查权限</text><text class=\"s\" x=\"724.0\" y=\"342.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"fill:var(--ct)\">权限：受限调用先问人</text></g><g data-role=\"ink\"><rect class=\"n\" x=\"876\" y=\"292\" width=\"280\" height=\"64\" rx=\"12\"/><text class=\"t\" x=\"1016.0\" y=\"312.0\" text-anchor=\"middle\" dominant-baseline=\"central\">决定何时结束</text><text class=\"s\" x=\"1016.0\" y=\"342.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"fill:var(--ct)\">不再提出调用，这一轮就结束</text></g></g></svg><div class=\"merged-reading\"><p>用户只写了一句请求，模型怎么知道有哪些工具可用？Harness 把系统指令、工具定义和用户请求一起发给模型。模型提出调用后，Harness 检查权限、执行工具，把结果放进下一次请求，并判断何时停止。</p></div>",
      "steps": [
        "请求按大小排开",
        "Harness 组装进来的",
        "下一步由模型决定",
        "Harness 做的四件事"
      ],
      "script": [
        "【操作提示｜PPT｜p01，第1步；停留请求条整体。】\n\n前几节课我们用 Codex 做了很多任务，也开发了一些小的产品。\n我们知道，大模型本身只做文字的输入与输出，它自己既打不开文件，也不能去终端里跑命令。\n这里大家可以暂停思考一下：为什么 Codex 能干这些活？\n我们结合第二课对 Context 的拆解来看。",
        "【操作提示｜PPT｜p01，第2步；先指最右的 User Prompt，再指上方“Harness 组装进来的”大括号。】\n\n模型收到的请求有几万个字符，User Prompt 只是很少的一部分，更多的是系统指令、工具定义、Skills 列表等等，都是 Codex 在发请求之前拼进去的。\n负责拼这份 Context 的，是模型外面的一圈程序，叫 Harness。",
        "【操作提示｜PPT｜p01，第3步；沿下方“模型决定：读这个文件 → Harness 执行 → 结果放进下一次请求”从左往右指。】\n\nHarness 会按照需要拼接 Context。\n比如前面讲 Skill 的时候，我们展示过当我们指定用某个 Skill，Harness 会直接把 SKILL.md 全文拼在 User Prompt 后面。\n没有指定 Skill 的时候，Harness 只把 Skills 列表给到模型。模型选好要用的 Skill，按工具定义的格式返回一条工具调用，Harness 认出后，就在我们的电脑上执行，再把读到的 SKILL.md 内容返回，拼进下一次请求。\n不管是按我们的指定，还是按模型的决定，Harness 都是在拼模型下一次看到的 Context。",
        "【操作提示｜PPT｜p01，第4步；从左到右依次指四张卡片。】\n\n我们简单来看，Harness 一共在做四件事。\n前两件刚才讲过：组装 Context，以及提供工具、替模型执行，例如找到指定的文件并且打开。\n第三件是检查权限，确保模型只在允许的范围内改我们的文件。\n在 Codex 里，我们可以给对话选不同等级的权限。\n如果给的权限比较低，做任务时就会经常弹出窗口，等我们批准。\n这是因为模型提出的修改超出了当前权限，Harness 检查到了，就先停下来问我们。\n所以这个授权弹窗不是模型弹的，是 Harness 弹的。\n第四件是决定什么时候停。\n模型本身只能一问一答，多轮循环是 Harness 来搭建的。\n前面的例子里，Harness 把 SKILL.md 读回来拼进下一次请求后，这一轮并不会停；\n模型还会继续提调用去读代码、改文件，只要返回里带着工具调用，Harness 就执行完继续发下一次请求。\n通常来说，直到模型把事情做完，最后一次只返回给我们的文本回答、不再提任何工具调用，Harness 检查到没有待执行的动作，才退出循环，把回答交给我们。\n我们也可以设置循环次数上限，达到上限时，Harness 会强制终止循环，不再继续发请求。\nCodex 本身是一个产品，它的这套 Harness 是 OpenAI 已经搭好的，我们也可以在它的基础之上再搭自己的一圈。\n其实我们自己做大模型驱动的产品时，核心也是在搭建 Harness。\n所以接下来的三节课，第 7、8 课我们先亲手给自己的产品搭 Harness，把这套机制摸透；到第 9 课，再把同一套方法用回到开发用的 Codex 上。\n接下来，我们就先看第 7、8 课要做的这个产品——数据集检索助手。"
      ],
      "refs": [
        {
          "kind": "live",
          "group": "背景阅读",
          "text": "Building effective agents",
          "url": "https://www.anthropic.com/engineering/building-effective-agents#building-blocks-workflows-and-agents"
        }
      ],
      "teaching": [
        {
          "title": "底子",
          "text": "第 2 课第 1 节 p09（请求按大小排开、六块配色）和 p14（提出调用 → Harness 执行 → 下一次请求）。数字沿用 p09 的实测：讲师环境 2026-10-02 一次运行。改动：两页合成一页，加“Harness 组装进来的”括号，最后一步列出四个问题，各写出在 Codex 里落在哪。"
        }
      ],
      "source": "index.html#p01",
      "seconds": 120,
      "topic": "认识 Harness",
      "layout": "chapter-p1",
      "scriptTarget": [
        "P1-p01"
      ]
    },
    {
      "id": "P1-p03",
      "segment": "7.1 三课关系、产品与数据",
      "title": "训练数据检索助手的需求",
      "lead": "",
      "html": "<style>.x-svg{display:block;width:100%;height:auto;overflow:visible}.x-svg text{font-family:var(--p-body);fill:var(--p-ink);font-size:20px}.x-svg .t{font-family:var(--p-title);font-size:26px;fill:var(--ct,#243042)}.x-svg .s{font-size:18px;fill:var(--p-muted)}.x-svg .m{font-family:'Course Mono',monospace;font-size:19px;fill:var(--ct,#243042)}.x-svg [data-role]>.n{fill:var(--cl);stroke:var(--c);stroke-width:2.5;filter:url(#p-rough)}.x-svg [data-role]>text{fill:var(--ct)}.x-svg .ring{fill:none;stroke:var(--c);stroke-width:2.5;stroke-dasharray:10 7;filter:url(#p-rough)}.x-svg .ln{fill:none;stroke:#243042;stroke-width:2.5;stroke-linecap:round}.x-svg .dash{stroke-dasharray:7 6}</style><svg class=\"x-svg\" viewBox=\"0 0 1168 280\" role=\"img\" aria-label=\"一个做机器人训练的人说出一句需求，交给还没打开的检索助手，从一大批数据集里挑出符合条件的几份，每份都能点回原页面\"><defs><marker id=\"P1-p03-x-ar3\" viewBox=\"0 0 12 12\" refX=\"10\" refY=\"6\" markerWidth=\"8\" markerHeight=\"8\" orient=\"auto-start-reverse\"><path d=\"M1 1L11 6L1 11z\" fill=\"#243042\"/></marker></defs><g data-reveal=\"0\"><g data-role=\"us\"><circle class=\"n\" cx=\"70\" cy=\"104\" r=\"26\" style=\"fill:#243042\"/><rect class=\"n\" x=\"34\" y=\"138\" width=\"72\" height=\"70\" rx=\"26\" style=\"fill:#243042\"/></g><text class=\"s\" x=\"70\" y=\"240\" text-anchor=\"middle\">做机器人训练的人</text><g data-role=\"ink\"><path class=\"n\" d=\"M140 52 H560 Q576 52 576 68 V196 Q576 212 560 212 H190 L160 240 L166 212 H140 Q124 212 124 196 V68 Q124 52 140 52 Z\"/></g><text x=\"148\" y=\"94\" style=\"font-size:22px\">想把几份 SO-100 /</text><text x=\"148\" y=\"128\" style=\"font-size:22px\">SO-101 的数据合起来训练，</text><text x=\"148\" y=\"162\" style=\"font-size:22px\">哪些是 30 fps、</text><text x=\"148\" y=\"196\" style=\"font-size:22px\">带手腕摄像头的？</text></g><g data-reveal=\"1\"><path class=\"ln\" d=\"M586 132 H614\" marker-end=\"url(#P1-p03-x-ar3)\"/><g data-role=\"ink\"><rect class=\"n\" x=\"622\" y=\"80\" width=\"170\" height=\"104\" rx=\"14\" style=\"stroke-dasharray:9 6\"/></g><text class=\"t\" x=\"707\" y=\"116\" text-anchor=\"middle\" style=\"fill:#243042\">检索助手</text><text class=\"t\" x=\"707\" y=\"158\" text-anchor=\"middle\" style=\"fill:#243042;font-size:36px\">?</text><path class=\"ln\" d=\"M800 132 H834\" marker-end=\"url(#P1-p03-x-ar3)\"/></g><g data-reveal=\"2\"><g data-role=\"ink\"><rect class=\"n\" x=\"846\" y=\"70\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"874\" y=\"70\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"902\" y=\"70\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"930\" y=\"70\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"958\" y=\"70\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"986\" y=\"70\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"1014\" y=\"70\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"1042\" y=\"70\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ok\"><rect class=\"n\" x=\"1070\" y=\"70\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:2\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"846\" y=\"94\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"874\" y=\"94\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"902\" y=\"94\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ok\"><rect class=\"n\" x=\"930\" y=\"94\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:2\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"958\" y=\"94\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"986\" y=\"94\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"1014\" y=\"94\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"1042\" y=\"94\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"1070\" y=\"94\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"846\" y=\"118\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"874\" y=\"118\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"902\" y=\"118\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"930\" y=\"118\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"958\" y=\"118\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"986\" y=\"118\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"1014\" y=\"118\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ok\"><rect class=\"n\" x=\"1042\" y=\"118\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:2\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"1070\" y=\"118\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"846\" y=\"142\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ok\"><rect class=\"n\" x=\"874\" y=\"142\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:2\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"902\" y=\"142\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"930\" y=\"142\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"958\" y=\"142\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"986\" y=\"142\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"1014\" y=\"142\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"1042\" y=\"142\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"1070\" y=\"142\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"846\" y=\"166\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"874\" y=\"166\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"902\" y=\"166\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"930\" y=\"166\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"958\" y=\"166\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"986\" y=\"166\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ok\"><rect class=\"n\" x=\"1014\" y=\"166\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:2\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"1042\" y=\"166\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"1070\" y=\"166\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"846\" y=\"190\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"874\" y=\"190\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"902\" y=\"190\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"930\" y=\"190\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ok\"><rect class=\"n\" x=\"958\" y=\"190\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:2\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"986\" y=\"190\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"1014\" y=\"190\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"1042\" y=\"190\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"1070\" y=\"190\" width=\"22\" height=\"17\" rx=\"3\" style=\"stroke-width:1.3\"/></g><text class=\"s\" x=\"968\" y=\"232\" text-anchor=\"middle\">一大批数据集里，挑出符合的</text><text x=\"968\" y=\"264\" text-anchor=\"middle\" style=\"fill:#11652F;font-weight:700\">每份都能点回原页面</text></g></svg><div class=\"merged-reading\"><p>用户想把几份 SO-100 和 SO-101 的数据合起来训练。检索助手要查出哪些数据集同时满足型号、帧率和摄像头要求，并给出可核对的依据。</p></div>",
      "steps": [
        "一个人，一句话",
        "交给检索助手",
        "挑出的那几份"
      ],
      "script": [
        "【操作提示｜PPT｜p03，第1步；读用户的一句话需求。】\n\n第七、第八课，我们要做一个检索助手，专门帮做机器人训练的人找训练数据。\n比如用户想把几份 SO-100 和 SO-101 的数据合起来训练",
        "【操作提示｜PPT｜p03，第2步；指中间的检索助手问号框。】\n\n如果直接把 Prompt 会给到模型，他只能基于预训练的知识进行回答，但是我们需要的是从数据库里面找数据\n所以我们需要给模型准备数据、安排怎么查，再检查它答得对不对。",
        "【操作提示｜PPT｜p03，第3步；指右侧筛出来的数据集卡片和底部说明。】\n\n有了这些后，模型才能够把数据库里面符合用户需求的数据找出来\n"
      ],
      "refs": [
        {
          "kind": "read",
          "group": "数据来源",
          "text": "Hugging Face · LeRobot 数据集",
          "url": "https://huggingface.co/datasets?other=LeRobot"
        }
      ],
      "teaching": [
        {
          "title": "底子",
          "text": "这页没有现成的第三方图。检索助手画成一个还没打开的框，第 2 节从头设计时把它打开。那句话是第 3 段演示成品时用的真实提问，第 2 节也用它。"
        }
      ],
      "source": "index.html#p03",
      "seconds": 90,
      "topic": "要做的产品",
      "layout": "chapter-p1",
      "scriptTarget": [
        "P1-p03"
      ]
    },
    {
      "id": "P1-p02",
      "segment": "7.1 三课关系、产品与数据",
      "title": "Workflow 与 Agent 方案对比",
      "lead": "",
      "html": "<style>.x-canvas [data-tf]{transform-box:view-box;transform-origin:0 0}.x-canvas.x-ready [data-on]{transition:opacity .45s ease}.x-canvas.x-ready [data-tf]{transition:opacity .45s ease,transform .7s ease}.x-canvas .x-svg .t{font-size:23px}.x-canvas .x-off{opacity:0;pointer-events:none}.x-canvas .x-dim{opacity:.3}.x-canvas .x-dim.x-off{opacity:0}@media(prefers-reduced-motion:reduce){.x-canvas [data-on]{transition:none}}</style><div class=\"x-canvas\"><style>.x-svg{display:block;width:100%;height:auto;overflow:visible}.x-svg text{font-family:var(--p-body);fill:var(--p-ink);font-size:20px}.x-svg .t{font-family:var(--p-title);font-size:26px;fill:var(--ct,#243042)}.x-svg .s{font-size:18px;fill:var(--p-muted)}.x-svg .m{font-family:'Course Mono',monospace;font-size:19px;fill:var(--ct,#243042)}.x-svg [data-role]>.n{fill:var(--cl);stroke:var(--c);stroke-width:2.5;filter:url(#p-rough)}.x-svg [data-role]>text{fill:var(--ct)}.x-svg .ring{fill:none;stroke:var(--c);stroke-width:2.5;stroke-dasharray:10 7;filter:url(#p-rough)}.x-svg .ln{fill:none;stroke:#243042;stroke-width:2.5;stroke-linecap:round}.x-svg .dash{stroke-dasharray:7 6}</style><svg class=\"x-svg\" viewBox=\"0 0 1168 335\" role=\"img\" aria-label=\"上排：第 7 课的 workflow，取真实写法、理解问题、写查询、校验查库、写回答，校验不过由代码让模型重写一次；下排：第 8 课的 agent，模型和工具来回调用，模型判断够了才停\"><defs><marker id=\"P1-p02-x-ar2\" viewBox=\"0 0 12 12\" refX=\"10\" refY=\"6\" markerWidth=\"8\" markerHeight=\"8\" orient=\"auto-start-reverse\"><path d=\"M1 1L11 6L1 11z\" fill=\"#243042\"/></marker></defs><g data-on=\"0-\"><text x=\"0\" y=\"20\" style=\"font-weight:700;font-size:22px\">第 7 课 · workflow：路线由代码写好</text><g data-role=\"us\"><rect class=\"n\" x=\"0\" y=\"79.0\" width=\"84\" height=\"46\" rx=\"23.0\"/><text x=\"42.0\" y=\"102.0\" text-anchor=\"middle\" dominant-baseline=\"central\">问题</text></g><g data-role=\"ok\"><rect class=\"n\" x=\"1068\" y=\"79.0\" width=\"96\" height=\"46\" rx=\"23.0\"/><text x=\"1116.0\" y=\"102.0\" text-anchor=\"middle\" dominant-baseline=\"central\">答案</text></g><g data-on=\"0-\" data-tf='[\"translate(0.0px,0px)\"]'><g data-role=\"tool\"><rect class=\"n\" x=\"206.0\" y=\"66\" width=\"132\" height=\"72\" rx=\"12\"/><text class=\"t\" x=\"272.0\" y=\"90.0\" text-anchor=\"middle\" dominant-baseline=\"central\">取真实写法</text><text class=\"s\" x=\"272.0\" y=\"120.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"fill:var(--ct)\">代码</text></g></g><g data-on=\"0-\" data-tf='[\"translate(0.0px,0px)\"]'><g data-role=\"agent\"><rect class=\"n\" x=\"358.0\" y=\"66\" width=\"132\" height=\"72\" rx=\"12\"/><text class=\"t\" x=\"424.0\" y=\"90.0\" text-anchor=\"middle\" dominant-baseline=\"central\">理解问题</text><text class=\"s\" x=\"424.0\" y=\"120.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"fill:var(--ct)\">模型</text></g></g><g data-on=\"0-\" data-tf='[\"translate(0.0px,0px)\"]'><g data-role=\"agent\"><rect class=\"n\" x=\"510.0\" y=\"66\" width=\"132\" height=\"72\" rx=\"12\"/><text class=\"t\" x=\"576.0\" y=\"90.0\" text-anchor=\"middle\" dominant-baseline=\"central\">写查询</text><text class=\"s\" x=\"576.0\" y=\"120.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"fill:var(--ct)\">模型</text></g></g><g data-on=\"0-\" data-tf='[\"translate(0.0px,0px)\"]'><g data-role=\"tool\"><rect class=\"n\" x=\"662.0\" y=\"66\" width=\"132\" height=\"72\" rx=\"12\"/><text class=\"t\" x=\"728.0\" y=\"90.0\" text-anchor=\"middle\" dominant-baseline=\"central\">校验、查库</text><text class=\"s\" x=\"728.0\" y=\"120.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"fill:var(--ct)\">代码</text></g></g><g data-on=\"0-\" data-tf='[\"translate(0.0px,0px)\"]'><g data-role=\"agent\"><rect class=\"n\" x=\"814.0\" y=\"66\" width=\"132\" height=\"72\" rx=\"12\"/><text class=\"t\" x=\"880.0\" y=\"90.0\" text-anchor=\"middle\" dominant-baseline=\"central\">写回答</text><text class=\"s\" x=\"880.0\" y=\"120.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"fill:var(--ct)\">模型</text></g></g><g data-on=\"0-\"><path class=\"ln\" d=\"M96.0 102.0 L200.0 102.0\" marker-end=\"url(#P1-p02-x-ar2)\"/><path class=\"ln\" d=\"M342.0 102.0 L352.0 102.0\" marker-end=\"url(#P1-p02-x-ar2)\"/><path class=\"ln\" d=\"M494.0 102.0 L504.0 102.0\" marker-end=\"url(#P1-p02-x-ar2)\"/><path class=\"ln\" d=\"M646.0 102.0 L656.0 102.0\" marker-end=\"url(#P1-p02-x-ar2)\"/><path class=\"ln\" d=\"M798.0 102.0 L808.0 102.0\" marker-end=\"url(#P1-p02-x-ar2)\"/><path class=\"ln\" d=\"M950.0 102.0 L1054.0 102.0\" marker-end=\"url(#P1-p02-x-ar2)\"/></g><path class=\"ln dash\" d=\"M728.0 60 C728.0 32 576.0 32 582.0 58\" marker-end=\"url(#P1-p02-x-ar2)\" style=\"stroke:#243042\"/><text x=\"802.0\" y=\"44\" style=\"font-size:16px;fill:var(--p-muted)\">校验不过，代码让它重写一次</text></g><g data-on=\"1-\"><text x=\"0\" y=\"200\" style=\"font-weight:700;font-size:22px\">第 8 课 · agent：模型决定下一步</text><g data-role=\"us\"><rect class=\"n\" x=\"0\" y=\"242\" width=\"84\" height=\"40\" rx=\"20\"/><text x=\"42\" y=\"262\" text-anchor=\"middle\" dominant-baseline=\"central\">问题</text></g><path class=\"ln\" d=\"M88 262 C200 260 300 260 404 262\" marker-end=\"url(#P1-p02-x-ar2)\"/><g data-role=\"agent\"><rect class=\"n\" x=\"410\" y=\"228\" width=\"120\" height=\"60\" rx=\"12\"/><text class=\"t\" x=\"470.0\" y=\"258.0\" text-anchor=\"middle\" dominant-baseline=\"central\">模型</text></g><g data-role=\"tool\"><rect class=\"n\" x=\"660\" y=\"228\" width=\"120\" height=\"60\" rx=\"12\"/><text class=\"t\" x=\"720.0\" y=\"258.0\" text-anchor=\"middle\" dominant-baseline=\"central\">工具</text></g><path class=\"ln\" d=\"M534 246 C580 222 620 222 654 246\" marker-end=\"url(#P1-p02-x-ar2)\"/><path class=\"ln\" d=\"M654 274 C620 300 580 300 534 274\" marker-end=\"url(#P1-p02-x-ar2)\"/><text x=\"594\" y=\"244\" text-anchor=\"middle\" style=\"font-size:16px;fill:var(--p-muted)\">调用</text><text x=\"594\" y=\"318\" text-anchor=\"middle\" style=\"font-size:16px;fill:var(--p-muted)\">真实结果</text><path class=\"ln dash\" d=\"M480 226 C540 172 980 172 1064 244\" marker-end=\"url(#P1-p02-x-ar2)\"/><text x=\"860\" y=\"166\" text-anchor=\"middle\" style=\"font-size:16px;fill:var(--p-muted)\">模型判断够了才停（外面限定最多几步）</text><g data-role=\"ok\"><rect class=\"n\" x=\"1068\" y=\"242\" width=\"96\" height=\"40\" rx=\"20\"/><text x=\"1116\" y=\"262\" text-anchor=\"middle\" dominant-baseline=\"central\">答案</text></g></g></svg></div><div class=\"merged-reading\"><p>同一个检索助手，谁决定下一步？第 7 课用 Workflow，由代码规定查询顺序和重试路径。第 8 课改用 Agent，让模型根据查询结果选择下一步，Harness 负责执行工具并限制步数。</p></div>",
      "steps": [
        "第 7 课：workflow",
        "第 8 课：agent"
      ],
      "script": [
        "【操作提示｜PPT｜p02，第1步；沿上排 workflow 路径及校验回线讲。】\n\n同一个检索助手，我们会用两种做法各做一遍。\n第七课先用 workflow：把任务拆成固定步骤，模型干什么、代码干什么、怎么串联，全提前写好。\n就算校验不过要重写，退回哪一步、最多重试几次，也是代码定死的。",
        "【操作提示｜PPT｜p02，第2步；指下排模型与工具的循环，最后对照上下两排收束。】\n\n第八课换成 agent。\n同样给模型写好目标和工具，但不再把路线写死，由模型看着查回来的结果，自己决定下一步调什么、什么时候可以回答。\n外面的 Harness 负责执行工具，并限定最多跑几步。\n两种做法的核心差别，就是下一步由代码定，还是交给模型定。\n早期做 workflow 时，大家不太提 Harness；到了 agent，模型自己决定下一步，外面必须有一套机制管住工具、检查和停止条件，Harness 才真正凸显出来。\n我们先从 workflow 开始，是因为固定流程每一步都看得见、更好理解，打好底子，第八课再过渡到 agent。\n那这个检索助手要找的机器人训练数据，到底长什么样？我们直接看真实数据。"
      ],
      "refs": [
        {
          "kind": "read",
          "group": "workflow 也可以有循环",
          "text": "Evaluator-optimizer",
          "url": "https://www.anthropic.com/engineering/building-effective-agents#workflow-evaluator-optimizer"
        },
        {
          "kind": "read",
          "group": "agent 的画法",
          "text": "Agents",
          "url": "https://www.anthropic.com/engineering/building-effective-agents#agents"
        }
      ],
      "teaching": [
        {
          "title": "底子",
          "text": "上排从 slides/flow.py 画，和第 2 节第 2 页“取数据之前，先让模型理解问题”的流程一致；下排照 Anthropic《Building effective agents》agent 图的画法（模型和环境来回、拿真实结果判断进展、停止条件）。"
        }
      ],
      "source": "index.html#p02",
      "seconds": 60,
      "topic": "三课关系",
      "layout": "chapter-p1",
      "scriptTarget": [
        "P1-p02"
      ]
    },
    {
      "id": "P1-pdata",
      "segment": "7.1 三课关系、产品与数据",
      "title": "机器人训练数据集的结构",
      "lead": "",
      "html": "<style>.x-canvas{position:relative}.x-canvas [data-cams]{transform-box:view-box;transform-origin:0 0}.x-canvas.x-ready [data-on]{transition:opacity .45s ease}.x-canvas.x-ready [data-cams]{transition:transform .8s ease}.x-canvas .x-off{opacity:0;pointer-events:none}.x-canvas svg{overflow:hidden}@media(prefers-reduced-motion:reduce){.x-canvas [data-on],.x-canvas [data-cams]{transition:none}}</style><div class=\"x-canvas\"><style>.x-svg{display:block;width:100%;height:auto;overflow:visible}.x-svg text{font-family:var(--p-body);fill:var(--p-ink);font-size:20px}.x-svg .t{font-family:var(--p-title);font-size:26px;fill:var(--ct,#243042)}.x-svg .s{font-size:18px;fill:var(--p-muted)}.x-svg .m{font-family:'Course Mono',monospace;font-size:19px;fill:var(--ct,#243042)}.x-svg [data-role]>.n{fill:var(--cl);stroke:var(--c);stroke-width:2.5;filter:url(#p-rough)}.x-svg [data-role]>text{fill:var(--ct)}.x-svg .ring{fill:none;stroke:var(--c);stroke-width:2.5;stroke-dasharray:10 7;filter:url(#p-rough)}.x-svg .ln{fill:none;stroke:#243042;stroke-width:2.5;stroke-linecap:round}.x-svg .dash{stroke-dasharray:7 6}</style><svg class=\"x-svg\" viewBox=\"0 0 1168 340\" role=\"img\" aria-label=\"从上往下：收录的 350 个数据集按数据条数排开；叠毛巾这个数据集有 387 条数据、共用一句任务描述；一条数据是 721 个时刻的连续录制；一个时刻里有三路画面、26 个数的状态和 26 个数的动作\"><defs><marker id=\"P1-pdata-x-ar4\" viewBox=\"0 0 12 12\" refX=\"10\" refY=\"6\" markerWidth=\"8\" markerHeight=\"8\" orient=\"auto-start-reverse\"><path d=\"M1 1L11 6L1 11z\" fill=\"#243042\"/></marker></defs><g data-on=\"0-\" data-cams='[[0, 0, 1168, 340], [-20, 400, 1560, 740], [-20, 660, 2170, 540], [-20, 900, 2170, 720], [960, -10, 1040, 590], [-20, 400, 1560, 740], [1380, 415, 1500, 400], [-20, -20, 2140, 1600]]'><g data-on=\"0-\"><text class=\"t\" x=\"40\" y=\"36\" style=\"fill:#243042;font-size:30px\">我们收录的 350 个数据集</text><text class=\"s\" x=\"40\" y=\"66\" style=\"font-size:18px\">每个点是一个数据集，往右是里面的数据条数更多（对数刻度）</text><g style=\"fill:#8A93A3\"><circle cx=\"44.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"44.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"44.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"44.5\" cy=\"254.6\" r=\"1.37\"/><circle cx=\"152.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"179.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"197.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"224.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"224.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"224.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"269.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"287.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"305.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"305.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"305.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"314.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"314.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"323.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"332.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"350.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"350.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"350.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"350.5\" cy=\"254.6\" r=\"1.37\"/><circle cx=\"350.5\" cy=\"251.4\" r=\"1.37\"/><circle cx=\"350.5\" cy=\"248.3\" r=\"1.37\"/><circle cx=\"350.5\" cy=\"245.1\" r=\"1.37\"/><circle cx=\"350.5\" cy=\"242.0\" r=\"1.37\"/><circle cx=\"350.5\" cy=\"238.8\" r=\"1.37\"/><circle cx=\"350.5\" cy=\"235.7\" r=\"1.37\"/><circle cx=\"350.5\" cy=\"232.5\" r=\"1.37\"/><circle cx=\"350.5\" cy=\"229.4\" r=\"1.37\"/><circle cx=\"350.5\" cy=\"226.2\" r=\"1.37\"/><circle cx=\"350.5\" cy=\"223.1\" r=\"1.37\"/><circle cx=\"350.5\" cy=\"219.9\" r=\"1.37\"/><circle cx=\"350.5\" cy=\"216.8\" r=\"1.37\"/><circle cx=\"350.5\" cy=\"213.6\" r=\"1.37\"/><circle cx=\"350.5\" cy=\"210.5\" r=\"1.37\"/><circle cx=\"350.5\" cy=\"207.3\" r=\"1.37\"/><circle cx=\"350.5\" cy=\"204.2\" r=\"1.37\"/><circle cx=\"350.5\" cy=\"201.0\" r=\"1.37\"/><circle cx=\"350.5\" cy=\"197.9\" r=\"1.37\"/><circle cx=\"350.5\" cy=\"194.7\" r=\"1.37\"/><circle cx=\"350.5\" cy=\"191.6\" r=\"1.37\"/><circle cx=\"359.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"359.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"359.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"368.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"377.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"386.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"386.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"386.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"386.5\" cy=\"254.6\" r=\"1.37\"/><circle cx=\"386.5\" cy=\"251.4\" r=\"1.37\"/><circle cx=\"395.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"404.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"404.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"404.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"404.5\" cy=\"254.6\" r=\"1.37\"/><circle cx=\"404.5\" cy=\"251.4\" r=\"1.37\"/><circle cx=\"404.5\" cy=\"248.3\" r=\"1.37\"/><circle cx=\"404.5\" cy=\"245.1\" r=\"1.37\"/><circle cx=\"404.5\" cy=\"242.0\" r=\"1.37\"/><circle cx=\"404.5\" cy=\"238.8\" r=\"1.37\"/><circle cx=\"404.5\" cy=\"235.7\" r=\"1.37\"/><circle cx=\"404.5\" cy=\"232.5\" r=\"1.37\"/><circle cx=\"413.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"413.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"413.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"413.5\" cy=\"254.6\" r=\"1.37\"/><circle cx=\"413.5\" cy=\"251.4\" r=\"1.37\"/><circle cx=\"413.5\" cy=\"248.3\" r=\"1.37\"/><circle cx=\"413.5\" cy=\"245.1\" r=\"1.37\"/><circle cx=\"422.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"440.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"440.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"440.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"449.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"449.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"449.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"449.5\" cy=\"254.6\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"254.6\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"251.4\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"248.3\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"245.1\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"242.0\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"238.8\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"235.7\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"232.5\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"229.4\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"226.2\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"223.1\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"219.9\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"216.8\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"213.6\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"210.5\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"207.3\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"204.2\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"201.0\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"197.9\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"194.7\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"191.6\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"188.4\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"185.3\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"182.1\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"179.0\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"175.9\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"172.7\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"169.6\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"166.4\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"163.3\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"160.1\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"157.0\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"153.8\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"150.7\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"147.5\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"144.4\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"141.2\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"138.1\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"134.9\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"131.8\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"128.6\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"125.5\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"122.3\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"119.2\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"116.0\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"112.9\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"109.7\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"106.6\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"103.4\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"100.3\" r=\"1.37\"/><circle cx=\"458.5\" cy=\"97.1\" r=\"1.37\"/><circle cx=\"467.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"467.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"467.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"476.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"476.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"485.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"485.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"485.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"485.5\" cy=\"254.6\" r=\"1.37\"/><circle cx=\"485.5\" cy=\"251.4\" r=\"1.37\"/><circle cx=\"485.5\" cy=\"248.3\" r=\"1.37\"/><circle cx=\"485.5\" cy=\"245.1\" r=\"1.37\"/><circle cx=\"485.5\" cy=\"242.0\" r=\"1.37\"/><circle cx=\"485.5\" cy=\"238.8\" r=\"1.37\"/><circle cx=\"485.5\" cy=\"235.7\" r=\"1.37\"/><circle cx=\"485.5\" cy=\"232.5\" r=\"1.37\"/><circle cx=\"485.5\" cy=\"229.4\" r=\"1.37\"/><circle cx=\"485.5\" cy=\"226.2\" r=\"1.37\"/><circle cx=\"485.5\" cy=\"223.1\" r=\"1.37\"/><circle cx=\"485.5\" cy=\"219.9\" r=\"1.37\"/><circle cx=\"485.5\" cy=\"216.8\" r=\"1.37\"/><circle cx=\"485.5\" cy=\"213.6\" r=\"1.37\"/><circle cx=\"485.5\" cy=\"210.5\" r=\"1.37\"/><circle cx=\"485.5\" cy=\"207.3\" r=\"1.37\"/><circle cx=\"485.5\" cy=\"204.2\" r=\"1.37\"/><circle cx=\"485.5\" cy=\"201.0\" r=\"1.37\"/><circle cx=\"485.5\" cy=\"197.9\" r=\"1.37\"/><circle cx=\"485.5\" cy=\"194.7\" r=\"1.37\"/><circle cx=\"485.5\" cy=\"191.6\" r=\"1.37\"/><circle cx=\"503.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"503.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"503.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"503.5\" cy=\"254.6\" r=\"1.37\"/><circle cx=\"503.5\" cy=\"251.4\" r=\"1.37\"/><circle cx=\"503.5\" cy=\"248.3\" r=\"1.37\"/><circle cx=\"503.5\" cy=\"245.1\" r=\"1.37\"/><circle cx=\"503.5\" cy=\"242.0\" r=\"1.37\"/><circle cx=\"512.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"512.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"512.5\" cy=\"254.6\" r=\"1.37\"/><circle cx=\"512.5\" cy=\"251.4\" r=\"1.37\"/><circle cx=\"512.5\" cy=\"248.3\" r=\"1.37\"/><circle cx=\"521.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"530.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"530.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"530.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"530.5\" cy=\"254.6\" r=\"1.37\"/><circle cx=\"530.5\" cy=\"251.4\" r=\"1.37\"/><circle cx=\"530.5\" cy=\"248.3\" r=\"1.37\"/><circle cx=\"530.5\" cy=\"245.1\" r=\"1.37\"/><circle cx=\"530.5\" cy=\"242.0\" r=\"1.37\"/><circle cx=\"539.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"539.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"539.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"539.5\" cy=\"254.6\" r=\"1.37\"/><circle cx=\"539.5\" cy=\"251.4\" r=\"1.37\"/><circle cx=\"548.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"557.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"557.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"566.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"566.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"566.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"566.5\" cy=\"254.6\" r=\"1.37\"/><circle cx=\"566.5\" cy=\"251.4\" r=\"1.37\"/><circle cx=\"566.5\" cy=\"248.3\" r=\"1.37\"/><circle cx=\"566.5\" cy=\"245.1\" r=\"1.37\"/><circle cx=\"566.5\" cy=\"242.0\" r=\"1.37\"/><circle cx=\"566.5\" cy=\"238.8\" r=\"1.37\"/><circle cx=\"566.5\" cy=\"235.7\" r=\"1.37\"/><circle cx=\"566.5\" cy=\"232.5\" r=\"1.37\"/><circle cx=\"566.5\" cy=\"229.4\" r=\"1.37\"/><circle cx=\"575.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"575.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"575.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"575.5\" cy=\"254.6\" r=\"1.37\"/><circle cx=\"575.5\" cy=\"251.4\" r=\"1.37\"/><circle cx=\"575.5\" cy=\"248.3\" r=\"1.37\"/><circle cx=\"584.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"584.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"584.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"584.5\" cy=\"254.6\" r=\"1.37\"/><circle cx=\"584.5\" cy=\"251.4\" r=\"1.37\"/><circle cx=\"584.5\" cy=\"248.3\" r=\"1.37\"/><circle cx=\"584.5\" cy=\"245.1\" r=\"1.37\"/><circle cx=\"584.5\" cy=\"242.0\" r=\"1.37\"/><circle cx=\"584.5\" cy=\"238.8\" r=\"1.37\"/><circle cx=\"584.5\" cy=\"235.7\" r=\"1.37\"/><circle cx=\"584.5\" cy=\"232.5\" r=\"1.37\"/><circle cx=\"584.5\" cy=\"229.4\" r=\"1.37\"/><circle cx=\"584.5\" cy=\"226.2\" r=\"1.37\"/><circle cx=\"584.5\" cy=\"223.1\" r=\"1.37\"/><circle cx=\"584.5\" cy=\"219.9\" r=\"1.37\"/><circle cx=\"584.5\" cy=\"216.8\" r=\"1.37\"/><circle cx=\"584.5\" cy=\"213.6\" r=\"1.37\"/><circle cx=\"584.5\" cy=\"210.5\" r=\"1.37\"/><circle cx=\"584.5\" cy=\"207.3\" r=\"1.37\"/><circle cx=\"584.5\" cy=\"204.2\" r=\"1.37\"/><circle cx=\"584.5\" cy=\"201.0\" r=\"1.37\"/><circle cx=\"584.5\" cy=\"197.9\" r=\"1.37\"/><circle cx=\"584.5\" cy=\"194.7\" r=\"1.37\"/><circle cx=\"584.5\" cy=\"191.6\" r=\"1.37\"/><circle cx=\"584.5\" cy=\"188.4\" r=\"1.37\"/><circle cx=\"584.5\" cy=\"185.3\" r=\"1.37\"/><circle cx=\"584.5\" cy=\"182.1\" r=\"1.37\"/><circle cx=\"584.5\" cy=\"179.0\" r=\"1.37\"/><circle cx=\"593.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"593.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"593.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"593.5\" cy=\"254.6\" r=\"1.37\"/><circle cx=\"593.5\" cy=\"251.4\" r=\"1.37\"/><circle cx=\"602.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"602.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"611.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"611.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"611.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"611.5\" cy=\"254.6\" r=\"1.37\"/><circle cx=\"611.5\" cy=\"251.4\" r=\"1.37\"/><circle cx=\"620.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"620.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"620.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"620.5\" cy=\"254.6\" r=\"1.37\"/><circle cx=\"620.5\" cy=\"251.4\" r=\"1.37\"/><circle cx=\"629.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"629.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"629.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"629.5\" cy=\"254.6\" r=\"1.37\"/><circle cx=\"629.5\" cy=\"251.4\" r=\"1.37\"/><circle cx=\"629.5\" cy=\"248.3\" r=\"1.37\"/><circle cx=\"629.5\" cy=\"245.1\" r=\"1.37\"/><circle cx=\"629.5\" cy=\"242.0\" r=\"1.37\"/><circle cx=\"629.5\" cy=\"238.8\" r=\"1.37\"/><circle cx=\"638.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"656.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"656.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"656.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"656.5\" cy=\"254.6\" r=\"1.37\"/><circle cx=\"674.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"674.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"674.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"674.5\" cy=\"254.6\" r=\"1.37\"/><circle cx=\"674.5\" cy=\"251.4\" r=\"1.37\"/><circle cx=\"683.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"692.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"710.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"710.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"710.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"719.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"719.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"728.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"737.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"737.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"746.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"746.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"755.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"755.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"764.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"764.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"764.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"764.5\" cy=\"254.6\" r=\"1.37\"/><circle cx=\"764.5\" cy=\"251.4\" r=\"1.37\"/><circle cx=\"773.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"791.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"791.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"809.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"809.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"827.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"827.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"836.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"836.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"836.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"836.5\" cy=\"254.6\" r=\"1.37\"/><circle cx=\"836.5\" cy=\"251.4\" r=\"1.37\"/><circle cx=\"854.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"854.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"872.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"872.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"872.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"872.5\" cy=\"254.6\" r=\"1.37\"/><circle cx=\"881.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"899.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"899.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"899.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"899.5\" cy=\"254.6\" r=\"1.37\"/><circle cx=\"899.5\" cy=\"251.4\" r=\"1.37\"/><circle cx=\"899.5\" cy=\"248.3\" r=\"1.37\"/><circle cx=\"908.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"926.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"926.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"935.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"935.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"935.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"935.5\" cy=\"254.6\" r=\"1.37\"/><circle cx=\"935.5\" cy=\"251.4\" r=\"1.37\"/><circle cx=\"944.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"944.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"944.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"944.5\" cy=\"254.6\" r=\"1.37\"/><circle cx=\"944.5\" cy=\"251.4\" r=\"1.37\"/><circle cx=\"944.5\" cy=\"248.3\" r=\"1.37\"/><circle cx=\"944.5\" cy=\"245.1\" r=\"1.37\"/><circle cx=\"944.5\" cy=\"242.0\" r=\"1.37\"/><circle cx=\"944.5\" cy=\"238.8\" r=\"1.37\"/><circle cx=\"962.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"962.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"962.5\" cy=\"257.7\" r=\"1.37\"/><circle cx=\"989.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"998.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"998.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"1007.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"1007.5\" cy=\"260.9\" r=\"1.37\"/><circle cx=\"1061.5\" cy=\"264.0\" r=\"1.37\"/><circle cx=\"1079.5\" cy=\"264.0\" r=\"1.37\"/></g><path class=\"ln\" d=\"M40 270 H1128\" style=\"stroke-width:1.5\"/><path class=\"ln\" d=\"M40.0 270 V278\" style=\"stroke-width:1.5\"/><text class=\"s\" x=\"40.0\" y=\"300\" text-anchor=\"middle\" style=\"font-size:16px\">1 条</text><path class=\"ln\" d=\"M221.3 270 V278\" style=\"stroke-width:1.5\"/><text class=\"s\" x=\"221.3\" y=\"300\" text-anchor=\"middle\" style=\"font-size:16px\">10</text><path class=\"ln\" d=\"M402.7 270 V278\" style=\"stroke-width:1.5\"/><text class=\"s\" x=\"402.7\" y=\"300\" text-anchor=\"middle\" style=\"font-size:16px\">100</text><path class=\"ln\" d=\"M584.0 270 V278\" style=\"stroke-width:1.5\"/><text class=\"s\" x=\"584.0\" y=\"300\" text-anchor=\"middle\" style=\"font-size:16px\">1千</text><path class=\"ln\" d=\"M765.3 270 V278\" style=\"stroke-width:1.5\"/><text class=\"s\" x=\"765.3\" y=\"300\" text-anchor=\"middle\" style=\"font-size:16px\">1万</text><path class=\"ln\" d=\"M946.7 270 V278\" style=\"stroke-width:1.5\"/><text class=\"s\" x=\"946.7\" y=\"300\" text-anchor=\"middle\" style=\"font-size:16px\">10万</text><path class=\"ln\" d=\"M1128.0 270 V278\" style=\"stroke-width:1.5\"/><text class=\"s\" x=\"1128.0\" y=\"300\" text-anchor=\"middle\" style=\"font-size:16px\">100万 条</text><g data-role=\"tool\"><circle class=\"n\" cx=\"512.5\" cy=\"264.0\" r=\"7\"/></g><text x=\"524.5\" y=\"250.0\" style=\"fill:#0B6B5F;font-weight:700;font-size:20px\">叠毛巾：387 条</text><g data-role=\"ink\"><circle class=\"n\" cx=\"899.5\" cy=\"245.1\" r=\"7\"/></g><text x=\"899.5\" y=\"229.1\" text-anchor=\"middle\" style=\"font-weight:700;font-size:20px\">droid_success：53,282 条</text><text class=\"s\" x=\"1128\" y=\"96\" text-anchor=\"end\" style=\"font-size:18px\">少的 1 条，多的 536,030 条，中位数 400 条</text></g><g data-on=\"1-\"><path class=\"ln\" d=\"M512 274 C512 360 300 360 300 432\" marker-end=\"url(#P1-pdata-x-ar4)\" style=\"stroke-width:3;filter:url(#p-rough)\"/><text x=\"526.5\" y=\"372\" text-anchor=\"start\" style=\"font-weight:700;font-size:20px\">点开叠毛巾这一个</text><image href=\"slides/l7-1/materials/hf-towel-card.png\" x=\"0\" y=\"440\" width=\"824\" height=\"690\"/><rect x=\"0\" y=\"440\" width=\"824\" height=\"690\" rx=\"6\" style=\"fill:none;stroke:#C9CCD3;stroke-width:2\"/><g data-role=\"gate\"><rect class=\"ring\" x=\"-4\" y=\"672\" width=\"264\" height=\"428\" rx=\"8\" style=\"stroke-dasharray:none;stroke-width:4\"/></g><g data-role=\"gate\"><rect class=\"ring\" x=\"501\" y=\"645\" width=\"315\" height=\"30\" rx=\"8\" style=\"stroke-dasharray:none;stroke-width:4\"/></g><path class=\"ln dash\" d=\"M260 740 C760 740 780 560 870 550\" style=\"stroke-width:2\"/><path class=\"ln dash\" d=\"M816 659 C850 659 840 550 870 544\" style=\"stroke-width:2\"/><text x=\"880\" y=\"540\" style=\"font-weight:700;font-size:26px\">这一个数据集里有 387 条数据</text><text class=\"s\" x=\"880\" y=\"574\" style=\"font-size:20px\">一条（episode）= 机器人从头到尾做一次的完整录制</text><text class=\"s\" x=\"880\" y=\"604\" style=\"font-size:20px\">每条长短不一：569–1042 个时刻</text></g><g data-on=\"2-\"><g data-role=\"gate\"><rect class=\"ring\" x=\"263\" y=\"841\" width=\"553\" height=\"39\" rx=\"8\" style=\"stroke-dasharray:none;stroke-width:4\"/></g><path class=\"ln\" d=\"M818 861 C900 861 920 998 990 998\" marker-end=\"url(#P1-pdata-x-ar4)\" style=\"stroke-width:3;filter:url(#p-rough)\"/><g transform=\"translate(960,840)\"><text class=\"t\" x=\"40\" y=\"36\" style=\"fill:#243042;font-size:30px\">一条数据：721 个时刻</text><text class=\"s\" x=\"40\" y=\"66\" style=\"font-size:18px\">第 0 条，每秒记 30 个时刻，约 24 秒</text><g data-role=\"ink\"><rect class=\"n\" x=\"40\" y=\"110\" width=\"1088\" height=\"96\" rx=\"6\" style=\"stroke-width:1.6\"/></g><path d=\"M40.0 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M49.1 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M58.1 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M67.2 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M76.2 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M85.3 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M94.3 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M103.4 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M112.4 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M121.5 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M130.5 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M139.6 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M148.6 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M157.7 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M166.8 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M175.8 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M184.9 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M193.9 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M203.0 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M212.0 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M221.1 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M230.1 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M239.2 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M248.2 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M257.3 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M266.4 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M275.4 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M284.5 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M293.5 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M302.6 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M311.6 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M320.7 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M329.7 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M338.8 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M347.8 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M356.9 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M365.9 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M375.0 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M384.1 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M393.1 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M402.2 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M411.2 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M420.3 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M429.3 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M438.4 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M447.4 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M456.5 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M465.5 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M474.6 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M483.7 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M492.7 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M501.8 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M510.8 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M519.9 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M528.9 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M538.0 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M547.0 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M556.1 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M565.1 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M574.2 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M583.2 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M592.3 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M601.4 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M610.4 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M619.5 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M628.5 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M637.6 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M646.6 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M655.7 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M664.7 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M673.8 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M682.8 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M691.9 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M700.9 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M710.0 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M719.1 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M728.1 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M737.2 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M746.2 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M755.3 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M764.3 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M773.4 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M782.4 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M791.5 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M800.5 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M809.6 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M818.7 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M827.7 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M836.8 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M845.8 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M854.9 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M863.9 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M873.0 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M882.0 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M891.1 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M900.1 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M909.2 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M918.2 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M927.3 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M936.4 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M945.4 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M954.5 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M963.5 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M972.6 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M981.6 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M990.7 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M999.7 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M1008.8 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M1017.8 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M1026.9 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M1036.0 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M1045.0 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M1054.1 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M1063.1 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M1072.2 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M1081.2 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M1090.3 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M1099.3 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M1108.4 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M1117.4 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path d=\"M1126.5 114 V202\" style=\"stroke:#C9CCD3;stroke-width:1\"/><path class=\"ln\" d=\"M40.0 206 V218\" style=\"stroke-width:1.5\"/><text class=\"s\" x=\"40.0\" y=\"242\" text-anchor=\"middle\" style=\"font-size:16px\">0 秒</text><path class=\"ln\" d=\"M221.1 206 V218\" style=\"stroke-width:1.5\"/><text class=\"s\" x=\"221.1\" y=\"242\" text-anchor=\"middle\" style=\"font-size:16px\">4 秒</text><path class=\"ln\" d=\"M402.2 206 V218\" style=\"stroke-width:1.5\"/><text class=\"s\" x=\"402.2\" y=\"242\" text-anchor=\"middle\" style=\"font-size:16px\">8 秒</text><path class=\"ln\" d=\"M583.2 206 V218\" style=\"stroke-width:1.5\"/><text class=\"s\" x=\"583.2\" y=\"242\" text-anchor=\"middle\" style=\"font-size:16px\">12 秒</text><path class=\"ln\" d=\"M764.3 206 V218\" style=\"stroke-width:1.5\"/><text class=\"s\" x=\"764.3\" y=\"242\" text-anchor=\"middle\" style=\"font-size:16px\">16 秒</text><path class=\"ln\" d=\"M945.4 206 V218\" style=\"stroke-width:1.5\"/><text class=\"s\" x=\"945.4\" y=\"242\" text-anchor=\"middle\" style=\"font-size:16px\">20 秒</text><path class=\"ln\" d=\"M1126.5 206 V218\" style=\"stroke-width:1.5\"/><text class=\"s\" x=\"1126.5\" y=\"242\" text-anchor=\"middle\" style=\"font-size:16px\">24 秒</text><g data-role=\"tool\"><rect class=\"n\" x=\"40\" y=\"104\" width=\"9\" height=\"108\" rx=\"2\"/></g><path class=\"ln\" d=\"M46 216 Q56 270 90 276\"/><text x=\"98\" y=\"282\" style=\"fill:#0B6B5F;font-weight:700;font-size:20px\">一个时刻 = 1/30 秒</text></g></g><g data-on=\"3-\"><g data-role=\"ctx\"><rect class=\"ring\" x=\"263\" y=\"683\" width=\"553\" height=\"161\" rx=\"8\" style=\"stroke-dasharray:none;stroke-width:4\"/></g><g data-role=\"tool\"><rect class=\"ring\" x=\"253\" y=\"886\" width=\"575\" height=\"214\" rx=\"8\" style=\"stroke-dasharray:none;stroke-width:4\"/></g><path class=\"ln\" d=\"M828 1000 C900 1000 900 1390 990 1390\" marker-end=\"url(#P1-pdata-x-ar4)\" style=\"stroke-width:3;filter:url(#p-rough)\"/><g transform=\"translate(960,1240)\"><text class=\"t\" x=\"40\" y=\"36\" style=\"fill:#243042;font-size:30px\">一个时刻里</text><text class=\"s\" x=\"40\" y=\"66\" style=\"font-size:18px\">同一瞬间同时记下三样东西</text><svg x=\"40\" y=\"76\" width=\"160\" height=\"120\" viewBox=\"269 267 175 131\" preserveAspectRatio=\"xMidYMid slice\"><image href=\"slides/l7-1/materials/hf-towel-card.png\" width=\"824\" height=\"690\"/></svg><rect x=\"40\" y=\"76\" width=\"160\" height=\"120\" rx=\"4\" style=\"fill:none;stroke:#9C8B66;stroke-width:2\"/><svg x=\"212\" y=\"76\" width=\"160\" height=\"120\" viewBox=\"452 267 175 131\" preserveAspectRatio=\"xMidYMid slice\"><image href=\"slides/l7-1/materials/hf-towel-card.png\" width=\"824\" height=\"690\"/></svg><rect x=\"212\" y=\"76\" width=\"160\" height=\"120\" rx=\"4\" style=\"fill:none;stroke:#9C8B66;stroke-width:2\"/><svg x=\"384\" y=\"76\" width=\"160\" height=\"120\" viewBox=\"636 267 175 131\" preserveAspectRatio=\"xMidYMid slice\"><image href=\"slides/l7-1/materials/hf-towel-card.png\" width=\"824\" height=\"690\"/></svg><rect x=\"384\" y=\"76\" width=\"160\" height=\"120\" rx=\"4\" style=\"fill:none;stroke:#9C8B66;stroke-width:2\"/><text x=\"120\" y=\"222\" text-anchor=\"middle\" style=\"font-size:18px;fill:#6E6043\">头部摄像头</text><text x=\"378\" y=\"222\" text-anchor=\"middle\" style=\"font-size:18px;fill:#6E6043\">两只手腕的摄像头</text><text x=\"600\" y=\"92\" style=\"font-weight:700;font-size:20px\">状态：26 个数</text><text class=\"s\" x=\"760\" y=\"92\" style=\"font-size:17px\">关节角度、手的位置、夹爪开合</text><g data-role=\"tool\"><rect class=\"n\" x=\"600\" y=\"104\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"618\" y=\"104\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"636\" y=\"104\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"654\" y=\"104\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"672\" y=\"104\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"690\" y=\"104\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"708\" y=\"104\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"726\" y=\"104\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"744\" y=\"104\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"762\" y=\"104\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"780\" y=\"104\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"798\" y=\"104\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"816\" y=\"104\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"834\" y=\"104\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"852\" y=\"104\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"870\" y=\"104\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"888\" y=\"104\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"906\" y=\"104\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"924\" y=\"104\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"942\" y=\"104\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"960\" y=\"104\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"978\" y=\"104\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"996\" y=\"104\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"1014\" y=\"104\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"1032\" y=\"104\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"1050\" y=\"104\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/></g><text x=\"600\" y=\"176\" style=\"font-weight:700;font-size:20px\">动作：26 个数</text><text class=\"s\" x=\"760\" y=\"176\" style=\"font-size:17px\">这一刻要去的目标</text><g data-role=\"agent\"><rect class=\"n\" x=\"600\" y=\"188\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"618\" y=\"188\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"636\" y=\"188\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"654\" y=\"188\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"672\" y=\"188\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"690\" y=\"188\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"708\" y=\"188\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"726\" y=\"188\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"744\" y=\"188\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"762\" y=\"188\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"780\" y=\"188\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"798\" y=\"188\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"816\" y=\"188\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"834\" y=\"188\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"852\" y=\"188\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"870\" y=\"188\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"888\" y=\"188\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"906\" y=\"188\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"924\" y=\"188\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"942\" y=\"188\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"960\" y=\"188\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"978\" y=\"188\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"996\" y=\"188\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"1014\" y=\"188\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"1032\" y=\"188\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/><rect class=\"n\" x=\"1050\" y=\"188\" width=\"15\" height=\"30\" rx=\"2\" style=\"stroke-width:1.3;filter:none\"/></g><text class=\"s\" x=\"40\" y=\"292\" style=\"font-size:20px\">训练学的就是：</text><g data-role=\"ctx\"><rect class=\"n\" x=\"186\" y=\"266\" width=\"120\" height=\"42\" rx=\"21.0\"/><text x=\"246.0\" y=\"287.0\" text-anchor=\"middle\" dominant-baseline=\"central\">看到画面</text></g><text x=\"316\" y=\"296\" style=\"font-size:24px\">+</text><g data-role=\"tool\"><rect class=\"n\" x=\"340\" y=\"266\" width=\"120\" height=\"42\" rx=\"21.0\"/><text x=\"400.0\" y=\"287.0\" text-anchor=\"middle\" dominant-baseline=\"central\">知道状态</text></g><text x=\"470\" y=\"296\" style=\"font-size:24px\">+</text><g data-role=\"us\"><rect class=\"n\" x=\"494\" y=\"266\" width=\"120\" height=\"42\" rx=\"21.0\"/><text x=\"554.0\" y=\"287.0\" text-anchor=\"middle\" dominant-baseline=\"central\">读懂任务</text></g><path class=\"ln\" d=\"M622 287 C644 285 654 285 674 287\" marker-end=\"url(#P1-pdata-x-ar4)\"/><g data-role=\"agent\"><rect class=\"n\" x=\"682\" y=\"266\" width=\"140\" height=\"42\" rx=\"21.0\"/><text x=\"752.0\" y=\"287.0\" text-anchor=\"middle\" dominant-baseline=\"central\">该做的动作</text></g></g></g><g data-on=\"4-\"><path class=\"ln\" d=\"M1060 506 C1080 380 1180 280 1288 260\" marker-end=\"url(#P1-pdata-x-ar4)\" style=\"stroke-width:3;filter:url(#p-rough)\"/><text x=\"1080\" y=\"400\" text-anchor=\"start\" style=\"font-weight:700;font-size:20px\">这个数据集的说明</text><g transform=\"translate(1300,0)\"><text class=\"t\" x=\"0\" y=\"36\" style=\"fill:#243042;font-size:30px\">数据集的说明：info.json</text><text class=\"s\" x=\"0\" y=\"66\" style=\"font-size:18px\">机器人型号、帧率、条数、摄像头都写在这一层，一个数据集一份</text><g data-role=\"ink\"><rect class=\"n\" x=\"0\" y=\"70\" width=\"640\" height=\"330\" rx=\"10\" style=\"stroke-width:1.6;fill:#FFFDF7\"/></g><text class=\"s\" x=\"20\" y=\"98\" style=\"font-size:16px\">叠毛巾的 info.json（节选）</text><text class=\"m\" x=\"20\" y=\"130\" style=\"font-size:18px\">\"robot_type\": \"aloha\",</text><text class=\"m\" x=\"20\" y=\"160\" style=\"font-size:18px\">\"fps\": 30,</text><text class=\"m\" x=\"20\" y=\"190\" style=\"font-size:18px\">\"total_episodes\": 387,</text><text class=\"m\" x=\"20\" y=\"220\" style=\"font-size:18px\">\"features\": {</text><text class=\"m\" x=\"20\" y=\"250\" style=\"font-size:18px\">  \"observation.images.cam_head_rgb\": …,</text><text class=\"m\" x=\"20\" y=\"280\" style=\"font-size:18px\">  \"observation.images.cam_left_wrist_rgb\": …,</text><text class=\"m\" x=\"20\" y=\"310\" style=\"font-size:18px\">  \"observation.images.cam_right_wrist_rgb\": …,</text><text class=\"m\" x=\"20\" y=\"340\" style=\"font-size:18px\">  …</text><text class=\"m\" x=\"20\" y=\"370\" style=\"font-size:18px\">}</text><g data-role=\"gate\"><rect class=\"ring\" x=\"10\" y=\"108\" width=\"324\" height=\"34\" rx=\"8\" style=\"stroke-dasharray:none;stroke-width:4\"/></g><text x=\"352\" y=\"132\" style=\"font-weight:700;font-size:20px;fill:#A8350F\">机器人型号</text></g></g><g data-on=\"5-\"><g data-role=\"tool\"><rect class=\"ring\" x=\"6\" y=\"645\" width=\"113\" height=\"30\" rx=\"8\" style=\"stroke-dasharray:none;stroke-width:4\"/></g><path class=\"ln dash\" d=\"M120 659 C300 620 760 690 870 690\" style=\"stroke-width:2;stroke:#0F8A7A\"/><text x=\"880\" y=\"696\" style=\"font-weight:700;font-size:26px;fill:#0B6B5F\">任务描述只有 1 句：Fold towels.</text><text class=\"s\" x=\"880\" y=\"730\" style=\"font-size:20px\">387 条数据做的都是这件事，共用这一句</text></g><g data-on=\"6-6\"><path class=\"ln\" d=\"M1470 690 C1540 690 1550 490 1688 490\" marker-end=\"url(#P1-pdata-x-ar4)\" style=\"stroke-width:3;filter:url(#p-rough)\"/><text x=\"1440\" y=\"740\" text-anchor=\"start\" style=\"font-weight:700;font-size:20px\">不是所有数据集都这样</text><g transform=\"translate(1700,430)\"><text class=\"t\" x=\"0\" y=\"36\" style=\"fill:#243042;font-size:30px\">也有每条数据各写一句的</text><text class=\"s\" x=\"0\" y=\"66\" style=\"font-size:18px\">RoboTwin_clean：同样是 aloha 双臂，2,500 条数据，2,409 句描述</text><g data-role=\"ink\"><rect class=\"n\" x=\"0\" y=\"78\" width=\"84\" height=\"34\" rx=\"6\" style=\"stroke-width:1.4\"/></g><text x=\"42\" y=\"95\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:17px\">第 0 条</text><path class=\"ln\" d=\"M90 95 C100 93 110 93 118 95\" marker-end=\"url(#P1-pdata-x-ar4)\" style=\"stroke-width:1.8\"/><text class=\"m\" x=\"126\" y=\"95\" dominant-baseline=\"central\" style=\"font-size:16px\">Take the shoe with patterned bottom from the table and place it on the mat</text><g data-role=\"ink\"><rect class=\"n\" x=\"0\" y=\"122\" width=\"84\" height=\"34\" rx=\"6\" style=\"stroke-width:1.4\"/></g><text x=\"42\" y=\"139\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:17px\">第 1 条</text><path class=\"ln\" d=\"M90 139 C100 137 110 137 118 139\" marker-end=\"url(#P1-pdata-x-ar4)\" style=\"stroke-width:1.8\"/><text class=\"m\" x=\"126\" y=\"139\" dominant-baseline=\"central\" style=\"font-size:16px\">Take the rounded front shoe from the table and carefully drop it on the mat</text><g data-role=\"ink\"><rect class=\"n\" x=\"0\" y=\"166\" width=\"84\" height=\"34\" rx=\"6\" style=\"stroke-width:1.4\"/></g><text x=\"42\" y=\"183\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:17px\">第 2 条</text><path class=\"ln\" d=\"M90 183 C100 181 110 181 118 183\" marker-end=\"url(#P1-pdata-x-ar4)\" style=\"stroke-width:1.8\"/><text class=\"m\" x=\"126\" y=\"183\" dominant-baseline=\"central\" style=\"font-size:16px\">Pick the shoe with open straps up from the table and put it on the mat</text><g data-role=\"ink\"><rect class=\"n\" x=\"0\" y=\"210\" width=\"84\" height=\"34\" rx=\"6\" style=\"stroke-width:1.4\"/></g><text x=\"42\" y=\"227\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"font-size:17px\">第 3 条</text><path class=\"ln\" d=\"M90 227 C100 225 110 225 118 227\" marker-end=\"url(#P1-pdata-x-ar4)\" style=\"stroke-width:1.8\"/><text class=\"m\" x=\"126\" y=\"227\" dominant-baseline=\"central\" style=\"font-size:16px\">Grab the rounded-top white shoe using the right arm and drop it on the mat</text><text class=\"s\" x=\"42\" y=\"268\" text-anchor=\"middle\" style=\"font-size:22px\">⋮</text><text x=\"0\" y=\"302\" style=\"font-weight:700;font-size:20px\">350 个数据集里各是哪种（不含说明没填条数的 2 个）</text><g data-role=\"tool\"><rect class=\"n\" x=\"0.0\" y=\"314\" width=\"723.9\" height=\"34\" style=\"stroke-width:1.5;filter:none\"/></g><g data-role=\"ctx\"><rect class=\"n\" x=\"723.9\" y=\"314\" width=\"316.1\" height=\"34\" style=\"stroke-width:1.5;filter:none\"/></g><g data-role=\"agent\"><rect class=\"n\" x=\"1039.9\" y=\"314\" width=\"60.1\" height=\"34\" style=\"stroke-width:1.5;filter:none\"/></g><g data-role=\"ink\"><rect class=\"n\" x=\"1100.0\" y=\"314\" width=\"3.0\" height=\"34\" style=\"stroke-width:1.5;filter:none\"/></g><g data-role=\"tool\"><rect class=\"n\" x=\"0\" y=\"364\" width=\"16\" height=\"16\" rx=\"3\" style=\"filter:none\"/></g><text x=\"24\" y=\"378\" style=\"font-size:18px\">只有 1 句 229 个</text><g data-role=\"ctx\"><rect class=\"n\" x=\"262\" y=\"364\" width=\"16\" height=\"16\" rx=\"3\" style=\"filter:none\"/></g><text x=\"286\" y=\"378\" style=\"font-size:18px\">几句到几千句，一句对应一批 100 个</text><g data-role=\"agent\"><rect class=\"n\" x=\"643\" y=\"364\" width=\"16\" height=\"16\" rx=\"3\" style=\"filter:none\"/></g><text x=\"667\" y=\"378\" style=\"font-size:18px\">差不多每条一句 19 个</text><g data-role=\"ink\"><rect class=\"n\" x=\"905\" y=\"364\" width=\"16\" height=\"16\" rx=\"3\" style=\"filter:none\"/></g><text x=\"929\" y=\"378\" style=\"font-size:18px\">没写 0 个</text></g></g><g data-on=\"7-\"><g data-role=\"ok\"><rect class=\"ring\" x=\"1296\" y=\"66\" width=\"648\" height=\"338\" rx=\"8\" style=\"stroke-dasharray:none;stroke-width:4\"/></g><g data-role=\"ok\"><rect class=\"ring\" x=\"864\" y=\"658\" width=\"618\" height=\"88\" rx=\"8\" style=\"stroke-dasharray:none;stroke-width:4\"/></g></g></g></svg></div><div class=\"merged-reading\"><p>一条录制包含许多时刻，每个时刻都有画面、状态和动作。找训练数据时，先看 info.json 里的硬件和帧率，再读任务描述。叠毛巾的 387 条录制共用一句「Fold towels」，所以描述条数不能当作录制条数。</p></div>",
      "steps": [
        "350 个数据集",
        "一个数据集",
        "一条数据",
        "一个时刻里",
        "数据集的说明",
        "任务描述",
        "每条一句的",
        "连起来看"
      ],
      "script": [
        "【操作提示｜PPT｜pdata，第1步；看整体分布，再指叠毛巾与 droid_success。】\n\n前面我们简单地介绍了我们的产品\n我们从 Hugging Face 选了 350 个带 LeRobot 标签的数据集。学员可以按锁定清单从源网站获取元数据和任务描述，在本地生成同一份检索库。因为有些同学可能对于机器人数据或者是数据库本身不是很熟悉，所以我们结合数据库带着大家了解一下需求\n图上每个点就是一个数据集，每个数据集里面数据的量以及数据的格式都不同。从量上来看少的只有 1 条，多的有 50 多万条。",
        "【操作提示｜PPT｜pdata，第2步；白板镜头移到叠毛巾截图；指右上角的 387 episodes 与左侧列表，不切出 PPT。】\n\n我们挑一个数据集点开看，这是一个叠毛巾的数据集\n这是它在 Hugging Face 上的原始页面截图，数据集里面有 387 条数据，左边是每一条数据，一条数据就是机器人从头到尾做完一次叠毛巾的完整录制。",
        "【操作提示｜PPT｜pdata，第3步；先指截图播放条，再沿箭头到时间条，指最左边的一格。】\n\n录制的视频会按秒进行切分，这份数据每秒记 30 个时刻，也就是 30 fps；每次叠毛巾花的时间不一样，所以每条数据包含的时刻数也不同。\n示例的案例大概 24 秒，一共 721 个时刻，每个时刻大概就是 1/30 秒。",
        "【操作提示｜PPT｜pdata，第4步；从截图移到拆解图，依次指三路画面、状态、动作和底部训练公式。】\n\n每个时刻，同一瞬间同时记下了三样东西。\n首先是三路摄像头画面，头部一路、两只手腕各一路；\n然后是机器人当前的状态，用 26 个数记下关节角度和夹爪开合；\n最后是动作，也是 26 个数，记下这一刻要去的目标。\n",
        "【操作提示｜PPT｜pdata，第5步；跟着箭头到 info.json 节选，按 robot_type、fps、条数、摄像头顺序指。】\n\n当然我们还需要这套数据的硬件参数，例如它用的是什么机器人、有几个摄像头？\n我们当前的这个数据集，它是所有的数据都是同一套的硬件参数。所以它是写在数据集自带的说明文件 info.json 里，我们可以看到它这里的描述\n机器人采用的是 aloha，下面还列出了三路摄像头。\n当然也有一些数据集，它这部分的数据是跟每一条数据进行绑定的。",
        "【操作提示｜PPT｜pdata，第6步；镜头回到截图，指 Task 和旁边批注。】\n\n除了硬件参数，找数据还得看机器人在做什么任务。\n叠毛巾这份数据的 387 条录制都在干同一件事，所以共用一句任务描述：Fold towels。",
        "【操作提示｜PPT｜pdata，第7步；先看 RoboTwin_clean 前四条描述，再看下面的比例条。】\n\n不过不是所有数据集都只有一句描述。\n比如这个 RoboTwin_clean，2500 条数据配了 2409 句描述，几乎每条都在干不同的事。\n看下面的分布：在填了数据条数的这些数据集里，一大半只有 1 句描述，100 多个是一句对应一批数据，十几个差不多每条一句，还有个别干脆没写。",
        "【操作提示｜PPT｜pdata，第8步；拉远回看层级，最后停在标亮的 info.json 与任务描述。】\n\n不同的数据集，文件结构和标注方式可能都不一样，但底层大致都是一条条录制，拆成一个个时刻，存着画面、状态和动作。\n不过找数据的时候，真正要看的是三类信息：硬件配置是不是匹配、机器人在做什么任务，以及帧率、条数这类关键参数。\n在叠毛巾这个例子里，它们正好落在图上标亮的 info.json 和任务描述这两块里。\n原本 Hugging Face 上这 350 个数据集的文件结构和格式都很复杂，我们建检索库，其实就是在这批数据集之上做一层统一抽象：提前做一次预处理，把这几类用来筛选的信息——包括元数据、摄像头信息和任务描述——统一抽取出来，整理成一个本地的 SQLite 数据库。\n不过里面像机器人型号、摄像头名字、任务描述这些具体内容，我们保留了作者原本的写法，没有做人工清洗，后面做检索时会遇到这带来的真实问题。\n这份预处理好的数据库我们已经提前准备好了，后面会直接提供给大家，大家不用自己去爬和整理原始数据，直接拿这份现成的数据库就能做后面的检索助手产品。"
      ],
      "refs": [
        {
          "kind": "live",
          "group": "截图出处",
          "text": "叠毛巾 · 数据集页",
          "url": "https://huggingface.co/datasets/RoboCOIN/Agilex_Cobot_Magic_fold_towel_brown"
        },
        {
          "kind": "live",
          "group": "整包说明",
          "text": "叠毛巾 · info.json",
          "url": "https://huggingface.co/datasets/RoboCOIN/Agilex_Cobot_Magic_fold_towel_brown/blob/63618b9facde6b8c56d3b05685031c616acd423b/meta/info.json"
        },
        {
          "kind": "live",
          "group": "每条数据的目录",
          "text": "叠毛巾 · episodes.jsonl",
          "url": "https://huggingface.co/datasets/RoboCOIN/Agilex_Cobot_Magic_fold_towel_brown/blob/63618b9facde6b8c56d3b05685031c616acd423b/meta/episodes.jsonl"
        }
      ],
      "teaching": [
        {
          "title": "收录范围",
          "text": "从 2026-10-22 的 Hugging Face LeRobot 候选中重新锁定 350 个。来源许可明确，固定版本的说明和任务文件均可匿名获取。"
        },
        {
          "title": "底子",
          "text": "第二块用 Hugging Face 叠毛巾数据集页上的 Episodes Preview 截图做标注：左边是一条条数据（每条写了时长和帧数），中间是三路摄像头和播放条，下面是状态和动作的曲线，正好是要讲的几层。层级关系和 LeRobot 数据格式说明一致（数据集 → episode → frame，每帧有 observation 和 action）。每块按要表达的关系选图：数量差异用分布图，“由多少个时刻组成”用时间条，“里面有什么”用拆解图。例子用 RoboCOIN 叠毛巾：数据条数、摄像头、任务描述条数都取自当前课程快照。"
        },
        {
          "title": "顺序",
          "text": "照讲师 2026-10-29 口述的逐字稿：数据集 → 一条数据 → 一个时刻 → 说明（info.json）→ 任务描述。描述的各种写法放到第 2 节“数据是什么样”。"
        },
        {
          "title": "数字来源",
          "text": "全部来自 tools/data_map_facts.json，由 tools/make_data_map_facts.py 从快照 lerobot.db 和叠毛巾固定版本的 info.json、episodes.jsonl 算出。分布图和描述情况的比例条都不含录制条数为 0 的 2 个数据集，比例条的分母是 348。说明节选里的值取自叠毛巾固定版本的 info.json。"
        },
        {
          "title": "截图",
          "text": "白板使用 Hugging Face 公开数据集页的 Episodes Preview 局部截图，保留原页链接。三路画面来自 BAAI RoboCOIN 数据集，数据集许可为 Apache 2.0。"
        },
        {
          "title": "全屏",
          "text": "白板右上角的“全屏”按钮把白板铺满屏幕，底部的上一步、下一步照常可用，按 Esc 或再点一次退出。"
        }
      ],
      "source": "index.html#pdata",
      "seconds": 240,
      "topic": "认识数据",
      "layout": "chapter-p1",
      "scriptTarget": [
        "P1-pdata"
      ]
    },
    {
      "id": "P1-pdatabase",
      "segment": "7.1 三课关系、产品与数据",
      "title": "SQLite 检索库的三张表",
      "lead": "",
      "html": "\n<style>\nbody[data-mode='slides'] #P1-pdatabase .scene-content{top:178px;height:460px}\n.snapshot-tables{display:grid;gap:14px;width:100%;min-width:0}\n.snapshot-tables table{width:100%;border-collapse:separate;border-spacing:0;table-layout:fixed;\n  border:1px solid #c9c4b7;border-radius:8px;overflow:hidden;background:#fffdf7;text-align:left}\n.snapshot-tables caption{text-align:left;padding:0 0 8px;font-weight:700;font-size:20px;color:var(--p-ink)}\n.snapshot-cap{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}\n.snapshot-open{display:inline-flex;align-items:center;padding:3px 11px;border-radius:999px;\n  border:1px solid #195a46;background:#e6f2ec;color:#195a46;font-size:15px;font-weight:600;\n  text-decoration:none;white-space:nowrap;line-height:1.45}\n.snapshot-open:hover{background:#195a46;color:#fff}\n.snapshot-tables th,.snapshot-tables td{padding:8px 14px;font-size:19px;line-height:1.45;\n  border-bottom:1px solid #e0dbcf;overflow-wrap:anywhere}\n.snapshot-tables th{background:#ede9df;font-weight:700}\n.snapshot-tables tr:last-child td{border-bottom:0}\n.snapshot-tables th:first-child,.snapshot-tables td:first-child{width:52%;background:#fff1bf}\n.snapshot-tables > table th:nth-child(4){width:19%}\n.snapshot-meta{margin:-4px 0 4px;font-size:16px;color:var(--p-muted);line-height:1.5}\n.snapshot-tables .snapshot-children{display:grid;grid-template-columns:minmax(0,1.12fr) minmax(0,1fr);\n  gap:14px 24px;align-items:start}\n.snapshot-tables .snapshot-key{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;\n  gap:10px;flex-wrap:wrap;margin:2px 0 0;font-size:16px;color:var(--p-muted);line-height:1.5}\n@media(max-width:740px){\n  body[data-mode='scroll'] .snapshot-tables .snapshot-children{grid-template-columns:1fr}\n  body[data-mode='scroll'] .snapshot-tables th,body[data-mode='scroll'] .snapshot-tables td{\n    padding:6px 8px;font-size:15px}\n  body[data-mode='scroll'] .snapshot-children :is(th,td):first-child{width:49%}\n  body[data-mode='scroll'] .snapshot-tables > table > thead{position:absolute;width:1px;height:1px;\n    overflow:hidden;clip-path:inset(50%)}\n  body[data-mode='scroll'] .snapshot-tables > table :is(tbody,tr){display:block}\n  body[data-mode='scroll'] .snapshot-tables > table td{display:grid;width:auto;\n    grid-template-columns:8.5em minmax(0,1fr);gap:8px}\n  body[data-mode='scroll'] .snapshot-tables > table td::before{content:attr(data-column);font-weight:700}\n  body[data-mode='scroll'] .snapshot-tables > table td:not(:last-child){border-bottom:1px solid #e0dbcf}\n}\n</style>\n<div class=\"snapshot-tables\"><table><caption><span class=\"snapshot-cap\"><span><code>datasets</code> · 数据集主表（350 行 · 20 列）</span><a class=\"snapshot-open\" href=\"slides/l7-1/materials/snapshot-tables.html#datasets\" target=\"_blank\" rel=\"noopener\">打开主表 ↗</a></span></caption><thead><tr><th scope=\"col\"><code>id</code></th><th scope=\"col\"><code>robot_type</code></th><th scope=\"col\"><code>fps</code></th><th scope=\"col\"><code>total_episodes</code></th></tr></thead><tbody><tr><td data-column=\"id\"><code title=\"RoboCOIN/Agilex_Cobot_Magic_fold_towel_brown\">RoboCOIN/Agilex_Cobot_Magic_fold_towel_brown</code></td><td data-column=\"robot_type\"><code>aloha</code></td><td data-column=\"fps\"><code>30</code></td><td data-column=\"total_episodes\"><code>387</code></td></tr></tbody></table><p class=\"snapshot-meta\">另含：Hub 平台信息（下载 / 点赞 / 许可 / 标签 / 论文）· 录制与信号参数（总帧数 / 版本 / 动作状态维度）· 摄像头与任务计数</p><div class=\"snapshot-children\" data-reveal=\"1\"><table><caption><span class=\"snapshot-cap\"><span><code>cameras</code> · 摄像头（1,268 行）</span><a class=\"snapshot-open\" href=\"slides/l7-1/materials/snapshot-tables.html#cameras\" target=\"_blank\" rel=\"noopener\">打开摄像头表 ↗</a></span></caption><thead><tr><th scope=\"col\"><code>dataset_id</code></th><th scope=\"col\"><code>camera</code></th></tr></thead><tbody><tr><td data-column=\"dataset_id\"><code title=\"RoboCOIN/Agilex_Cobot_Magic_fold_towel_brown\">…_fold_towel_brown</code></td><td data-column=\"camera\"><code>cam_head_rgb</code></td></tr><tr><td data-column=\"dataset_id\"><code title=\"RoboCOIN/Agilex_Cobot_Magic_fold_towel_brown\">…_fold_towel_brown</code></td><td data-column=\"camera\"><code>cam_left_wrist_rgb</code></td></tr><tr><td data-column=\"dataset_id\"><code title=\"RoboCOIN/Agilex_Cobot_Magic_fold_towel_brown\">…_fold_towel_brown</code></td><td data-column=\"camera\"><code>cam_right_wrist_rgb</code></td></tr></tbody></table><table><caption><span class=\"snapshot-cap\"><span><code>tasks</code> · 任务原文（1,099,826 行）</span><a class=\"snapshot-open\" href=\"slides/l7-1/materials/snapshot-tables.html#tasks\" target=\"_blank\" rel=\"noopener\">打开任务表 ↗</a></span></caption><thead><tr><th scope=\"col\"><code>dataset_id</code></th><th scope=\"col\"><code>task</code></th></tr></thead><tbody><tr><td data-column=\"dataset_id\"><code title=\"RoboCOIN/Agilex_Cobot_Magic_fold_towel_brown\">…_fold_towel_brown</code></td><td data-column=\"task\"><code>Fold towels.</code></td></tr></tbody></table><p class=\"snapshot-key\"><span>黄色列按同一数据集 ID 对应 · 仅收 Hub 元数据 / info.json / 任务原文（未清洗），不含视频、每帧数值、README、分辨率与大小（GB）</span><a class=\"snapshot-open\" href=\"slides/l7-1/materials/snapshot-tables.html#boundary\" target=\"_blank\" rel=\"noopener\">对照 HF 原始数据 ↗</a></p></div></div><div class=\"merged-reading\"><p>一个数据集可以有多路摄像头和多条任务描述。用 datasets.id 对应两张分表的 dataset_id，就能查到同一份数据的摄像头和任务原文。库里保留了作者的写法，没有收录原始视频、逐帧数值或文件大小，问到这些信息时要说明缺失。</p></div>",
      "steps": [
        "数据集主表中的一行与字段范围",
        "按数据集 ID 关联摄像头表、任务表与数据边界"
      ],
      "script": [
        "【操作提示｜PPT｜pdatabase，第1步；先指 datasets 主表这一行（id、robot_type、fps、total_episodes），再点“打开主表 ↗”在新标签页打开表格查看页，扫一眼表头与实际记录，讲完切回 PPT。】\n\n我们把刚才那份叠毛巾的数据放到 SQLite 里看。检索库一共分三张表，先看主表 datasets。\n主表里每个数据集占一行，一共 350 行、20 个字段。PPT 上只节选了四列：第一列是它在 Hugging Face 上的 ID，后面是刚才看到的型号 aloha、30 帧每秒和 387 条录制。\n我们点开完整主表看一眼。除了眼前这几列，主表还收了三类信息：第一类是来自 Hugging Face 页面的平台信息，包括锁定当天的近期下载量、点赞数、最后更新日期、许可证、标签和关联的 arXiv 论文编号；第二类是从 info.json 抽出来的录制与信号参数，包括总帧数、格式版本，以及动作和状态的维度定义；第三类是摄像头数、任务数这些汇总统计。\n后面大家看到检索助手按下载量排序、筛选许可证或者查总时长，查的都是这张主表里的字段。",
        "【操作提示｜PPT｜pdatabase，第2步；展开 cameras 和 tasks，沿黄色 ID 列对照；可按需点击“打开摄像头表 ↗”“打开任务表 ↗”或“对照 HF 原始数据 ↗”快速展示，最后切回 PPT。】\n\n一个数据集可以有多路摄像头，也可以有很多句任务描述，所以这两类一对多的信息单独拆成两张分表，都通过数据集 ID 和主表对起来。\n摄像头表 cameras 一共 1,268 行，记录每路摄像头的短名和完整特征键。沿着叠毛巾的 ID，就能找到它的头部和左右手腕三路摄像头。\n任务表 tasks 一共 110 多万行，不管是 v2 的 jsonl 还是 v3 的 parquet，我们都按原始行号原样收了进来，不合并也不改原文。沿着同一个 ID，这里就能读到作者写的 Fold towels。\n最后明确一下这份快照和 Hugging Face 原始数据的边界：进了库的是 Hub 平台信息、info.json 的关键参数和任务文件原文，而且像机器人型号、摄像头名字和任务描述都保留了作者原本的写法，没有做人工清洗；而原始视频画面、每帧的状态和动作数值、README 正文、相机分辨率以及数据集占多少 GB，这些都没有进库。后面用户如果问到库里没有的信息，检索助手就得如实说明。"
      ],
      "teaching": [
        {
          "title": "取材",
          "text": "叠毛巾例子的同一数据集。直接引用课程 SQLite 的 towel_row、towel_cameras、towel_tasks 查询结果；三个按钮分别打开快照表格查看器，任务表提供真实样本。"
        }
      ],
      "source": "index.html#pdatabase",
      "seconds": 60,
      "topic": "认识数据",
      "layout": "chapter-p1",
      "scriptTarget": [
        "P1-pdatabase"
      ],
      "refs": []
    },
    {
      "id": "P1-pfind",
      "segment": "7.1 三课关系、产品与数据",
      "title": "检索条件与数据库字段",
      "lead": "",
      "html": "<style>.x-svg{display:block;width:100%;height:auto;overflow:visible}.x-svg text{font-family:var(--p-body);fill:var(--p-ink);font-size:20px}.x-svg .t{font-family:var(--p-title);font-size:26px;fill:var(--ct,#243042)}.x-svg .s{font-size:18px;fill:var(--p-muted)}.x-svg .m{font-family:'Course Mono',monospace;font-size:19px;fill:var(--ct,#243042)}.x-svg [data-role]>.n{fill:var(--cl);stroke:var(--c);stroke-width:2.5;filter:url(#p-rough)}.x-svg [data-role]>text{fill:var(--ct)}.x-svg .ring{fill:none;stroke:var(--c);stroke-width:2.5;stroke-dasharray:10 7;filter:url(#p-rough)}.x-svg .ln{fill:none;stroke:#243042;stroke-width:2.5;stroke-linecap:round}.x-svg .dash{stroke-dasharray:7 6}</style><svg class=\"x-svg\" viewBox=\"0 0 1168 340\" role=\"img\" aria-label=\"回到开场产品图：左侧用户提问拆出 SO-100 / SO-101、30 fps 和手腕摄像头三个条件；中间依次对应 robot_type、fps 和 cameras.camera；右侧是按核对过的条件查库得到的 14 份参考结果\"><defs><marker id=\"P1-pfind-x-ar5\" viewBox=\"0 0 12 12\" refX=\"10\" refY=\"6\" markerWidth=\"8\" markerHeight=\"8\" orient=\"auto-start-reverse\"><path d=\"M1 1L11 6L1 11z\" fill=\"#243042\"/></marker></defs><g data-reveal=\"0\"><g data-role=\"us\"><circle class=\"n\" cx=\"38\" cy=\"118\" r=\"20\" style=\"fill:#243042\"/><rect class=\"n\" x=\"12\" y=\"144\" width=\"52\" height=\"54\" rx=\"20\" style=\"fill:#243042\"/></g><text class=\"s\" x=\"38\" y=\"220\" text-anchor=\"middle\" style=\"font-size:16px\">用户</text><g data-role=\"ink\"><path class=\"n\" d=\"M100 36 H362 Q378 36 378 52 V252 Q378 268 362 268 H100 Q84 268 84 252 V178 L66 164 L84 152 V52 Q84 36 100 36 Z\"/></g><text x=\"104\" y=\"74\" style=\"font-size:20px\">想把几份</text><text x=\"104\" y=\"114\" style=\"font-size:20px\">SO-100 / SO-101</text><text x=\"104\" y=\"154\" style=\"font-size:20px\">的数据合起来训练，</text><text x=\"104\" y=\"194\" style=\"font-size:20px\">哪些是 30 fps、</text><text x=\"104\" y=\"234\" style=\"font-size:20px\">带手腕摄像头的？</text><path class=\"ln\" d=\"M384 134 H420\" marker-end=\"url(#P1-pfind-x-ar5)\"/><g data-role=\"ink\"><rect class=\"n\" x=\"428\" y=\"24\" width=\"384\" height=\"304\" rx=\"14\" style=\"stroke-width:2;fill:#FFFDF7\"/></g><text class=\"t\" x=\"456\" y=\"58\" style=\"font-size:21px;fill:#243042\">检索助手</text><text class=\"s\" x=\"788\" y=\"58\" text-anchor=\"end\" style=\"font-size:15px\">350 份数据集说明</text><rect x=\"456\" y=\"84\" width=\"332\" height=\"42\" rx=\"8\" style=\"fill:#FFFFFF;stroke:#8A93A3;stroke-width:1.5\"/><text class=\"m\" x=\"472\" y=\"105.0\" dominant-baseline=\"central\" style=\"font-size:17px;fill:#243042;font-weight:700\">robot_type</text><text x=\"772\" y=\"105.0\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:16px;fill:#525C6E\">机器人型号</text><rect x=\"456\" y=\"134\" width=\"332\" height=\"42\" rx=\"8\" style=\"fill:#FFFFFF;stroke:#8A93A3;stroke-width:1.5\"/><text class=\"m\" x=\"472\" y=\"155.0\" dominant-baseline=\"central\" style=\"font-size:17px;fill:#243042;font-weight:700\">fps</text><text x=\"772\" y=\"155.0\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:16px;fill:#525C6E\">帧率</text><rect x=\"456\" y=\"184\" width=\"332\" height=\"42\" rx=\"8\" style=\"fill:#FFFFFF;stroke:#8A93A3;stroke-width:1.5\"/><text class=\"m\" x=\"472\" y=\"205.0\" dominant-baseline=\"central\" style=\"font-size:17px;fill:#243042;font-weight:700\">cameras.camera</text><text x=\"772\" y=\"205.0\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:16px;fill:#525C6E\">摄像头名称</text><rect x=\"456\" y=\"236\" width=\"332\" height=\"36\" rx=\"8\" style=\"fill:#FAF8F2;stroke:#C9CCD3;stroke-width:1.5;stroke-dasharray:6 5\"/><text class=\"m\" x=\"472\" y=\"254.0\" dominant-baseline=\"central\" style=\"font-size:17px;fill:#6E7787;font-weight:400\">total_episodes</text><text x=\"772\" y=\"254.0\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:16px;fill:#8A93A3\">录制条数等参数</text><rect x=\"456\" y=\"280\" width=\"332\" height=\"36\" rx=\"8\" style=\"fill:#FAF8F2;stroke:#C9CCD3;stroke-width:1.5;stroke-dasharray:6 5\"/><text class=\"m\" x=\"472\" y=\"298.0\" dominant-baseline=\"central\" style=\"font-size:17px;fill:#6E7787;font-weight:400\">tasks.task</text><text x=\"772\" y=\"298.0\" text-anchor=\"end\" dominant-baseline=\"central\" style=\"font-size:16px;fill:#8A93A3\">任务原文</text></g><g data-reveal=\"1\"><rect x=\"98\" y=\"92\" width=\"162\" height=\"32\" rx=\"7\" style=\"fill:rgba(90,81,209,0.10);stroke:#5A51D1;stroke-width:2.2;filter:url(#p-rough)\"/><rect x=\"166\" y=\"172\" width=\"62\" height=\"32\" rx=\"7\" style=\"fill:rgba(11,107,95,0.10);stroke:#0B6B5F;stroke-width:2.2;filter:url(#p-rough)\"/><rect x=\"122\" y=\"212\" width=\"104\" height=\"32\" rx=\"7\" style=\"fill:rgba(168,53,15,0.10);stroke:#A8350F;stroke-width:2.2;filter:url(#p-rough)\"/><path class=\"ln\" d=\"M260 108 C332 106 390 106 450 105\" marker-end=\"url(#P1-pfind-x-ar5)\" style=\"stroke:#5A51D1;stroke-width:2.2\"/><path class=\"ln\" d=\"M228 180 C316 176 382 158 450 155\" marker-end=\"url(#P1-pfind-x-ar5)\" style=\"stroke:#0B6B5F;stroke-width:2.2\"/><path class=\"ln\" d=\"M174 244 C182 262 340 256 450 206\" marker-end=\"url(#P1-pfind-x-ar5)\" style=\"stroke:#A8350F;stroke-width:2.2\"/><rect x=\"456\" y=\"84\" width=\"332\" height=\"42\" rx=\"8\" style=\"fill:none;stroke:#5A51D1;stroke-width:2.6;filter:url(#p-rough)\"/><rect x=\"456\" y=\"134\" width=\"332\" height=\"42\" rx=\"8\" style=\"fill:none;stroke:#0B6B5F;stroke-width:2.6;filter:url(#p-rough)\"/><rect x=\"456\" y=\"184\" width=\"332\" height=\"42\" rx=\"8\" style=\"fill:none;stroke:#A8350F;stroke-width:2.6;filter:url(#p-rough)\"/></g><g data-reveal=\"2\"><path class=\"ln\" d=\"M820 176 C836 174 848 174 864 176\" marker-end=\"url(#P1-pfind-x-ar5)\"/><g data-role=\"ok\"><rect class=\"n\" x=\"876\" y=\"88\" width=\"44\" height=\"34\" rx=\"4\" style=\"stroke-width:2\"/></g><g data-role=\"ok\"><rect class=\"n\" x=\"932\" y=\"88\" width=\"44\" height=\"34\" rx=\"4\" style=\"stroke-width:2\"/></g><g data-role=\"ok\"><rect class=\"n\" x=\"988\" y=\"88\" width=\"44\" height=\"34\" rx=\"4\" style=\"stroke-width:2\"/></g><g data-role=\"ok\"><rect class=\"n\" x=\"1044\" y=\"88\" width=\"44\" height=\"34\" rx=\"4\" style=\"stroke-width:2\"/></g><g data-role=\"ok\"><rect class=\"n\" x=\"1100\" y=\"88\" width=\"44\" height=\"34\" rx=\"4\" style=\"stroke-width:2\"/></g><g data-role=\"ok\"><rect class=\"n\" x=\"876\" y=\"134\" width=\"44\" height=\"34\" rx=\"4\" style=\"stroke-width:2\"/></g><g data-role=\"ok\"><rect class=\"n\" x=\"932\" y=\"134\" width=\"44\" height=\"34\" rx=\"4\" style=\"stroke-width:2\"/></g><g data-role=\"ok\"><rect class=\"n\" x=\"988\" y=\"134\" width=\"44\" height=\"34\" rx=\"4\" style=\"stroke-width:2\"/></g><g data-role=\"ok\"><rect class=\"n\" x=\"1044\" y=\"134\" width=\"44\" height=\"34\" rx=\"4\" style=\"stroke-width:2\"/></g><g data-role=\"ok\"><rect class=\"n\" x=\"1100\" y=\"134\" width=\"44\" height=\"34\" rx=\"4\" style=\"stroke-width:2\"/></g><g data-role=\"ok\"><rect class=\"n\" x=\"876\" y=\"180\" width=\"44\" height=\"34\" rx=\"4\" style=\"stroke-width:2\"/></g><g data-role=\"ok\"><rect class=\"n\" x=\"932\" y=\"180\" width=\"44\" height=\"34\" rx=\"4\" style=\"stroke-width:2\"/></g><g data-role=\"ok\"><rect class=\"n\" x=\"988\" y=\"180\" width=\"44\" height=\"34\" rx=\"4\" style=\"stroke-width:2\"/></g><g data-role=\"ok\"><rect class=\"n\" x=\"1044\" y=\"180\" width=\"44\" height=\"34\" rx=\"4\" style=\"stroke-width:2\"/></g><text x=\"1010\" y=\"256\" text-anchor=\"middle\" style=\"font-weight:700;font-size:22px;fill:#11652F\">查库参考结果：14 份</text><text class=\"s\" x=\"1010\" y=\"288\" text-anchor=\"middle\">每份都能点回原页面核对</text></g></svg><div class=\"merged-reading\"><p>SO-100、SO-101 在库里有多种写法。先核对 robot_type 的取值，再筛选 30 fps 且摄像头名称含 wrist 的数据集。这份快照中，固定查询找到 14 份。</p></div>",
      "steps": [
        "回到开场的需求",
        "把三个条件对应到库里的字段",
        "查库参考结果：14 份"
      ],
      "script": [
        "【操作提示｜PPT｜pfind，第1步；先指左侧用户提问，再指中间从数据库里能查到的信息。】\n\n我们回到开场的需求。用户想把几份 SO-100、SO-101 的数据合起来训练，我们可以用刚看到的数据库来找。",
        "【操作提示｜PPT｜pfind，第2步；依次指左侧三个条件和它们连到的字段。】\n\n型号和帧率到数据集说明表里找，手腕摄像头到摄像头表里看名称，再按同一个数据集 ID 对起来。用户说的是 SO-100、SO-101，实际查哪几种型号写法，还得回库里核对。",
        "【操作提示｜PPT｜pfind，第3步；指右侧 14 份查库参考结果和原页面核对提示。】\n\n用核对过的型号写法，加上 30 帧和手腕摄像头这两个条件，固定查询一共找到了 14 份。每份结果都可以回原页面核对。\n现在我们有了产品需求，也知道了库里有什么。下一节先用一句更简单的请求，找宇树 G1 的数据，看看最小的 workflow 要做哪几步。"
      ],
      "teaching": [
        {
          "title": "底子",
          "text": "直接沿用 p03 的三段式骨架（用户+提问 → 检索助手 → 筛选结果），把 p03 里的问号打开成统一抽象后的检索标签清单，左侧用方框标出 query 拆解的条件，避免与 p03 视觉雷同。"
        },
        {
          "title": "数字来源",
          "text": "tools/data_map_facts.json 的 so_match：SO 系列五种写法、fps = 30、有摄像头名含 wrist，共 14 个。"
        }
      ],
      "source": "index.html#pfind",
      "seconds": 90,
      "topic": "认识数据",
      "layout": "chapter-p1",
      "scriptTarget": [
        "P1-pfind"
      ],
      "refs": []
    },
    {
      "id": "P3-ppreview",
      "segment": "7.2 拿到产品需求，怎样设计初步 workflow",
      "title": "检索助手为什么选中这份数据集？",
      "lead": "用户想找每秒 30 帧的叠毛巾数据。旧快照里查到 21 份，先挑一份看看它满足了哪些条件。",
      "html": "<div class=\"wb-frame\"><div class=\"wb\"><svg class=\"wb-ink\" aria-hidden=\"true\" style=\"left:0;top:104px\" width=\"223\" height=\"244\" viewBox=\"0 0 223 244\">\n<g class=\"wb-pencil\">\n<path d=\"M6 225 Q118 223 214 225\" stroke-width=\"2.7\"/>\n<path d=\"M98 43 Q137 42 164 85L153 101Q127 71 84 65Z\" fill=\"#fffdfa\"/>\n<path d=\"M38 138 L68 46 Q79 27 98 37 Q110 46 103 61L74 152 Z\" fill=\"#fdfbf3\"/>\n<path d=\"M86 77 L64 128\" stroke=\"#b6b0a1\" stroke-width=\"7\"/>\n<circle cx=\"87\" cy=\"50\" r=\"22\" fill=\"#fffdfa\"/><circle cx=\"87\" cy=\"50\" r=\"9\" fill=\"#243042\"/>\n<path d=\"M133 63 L136 51 L169 75 L160 88\" fill=\"#243042\"/>\n<path d=\"M126 74 L154 96 L164 83\" stroke-width=\"2.3\"/>\n<g transform=\"rotate(10 161 94)\"><rect x=\"140\" y=\"78\" width=\"44\" height=\"27\" rx=\"9\" fill=\"#243042\"/><path d=\"M151 105 L140 119 L148 134 L153 131 L149 119 L157 108 M173 105L184 119L175 134L170 131L175 120 L167 108\" fill=\"#fffdfa\"/><path d=\"M153 92H171\" stroke=\"#e8e6d9\" stroke-width=\"3.5\"/></g>\n<path d=\"M37 182L29 153Q26 127 52 122Q78 118 81 143 L77 182Z\" fill=\"#fffdfa\"/>\n<circle cx=\"54\" cy=\"145\" r=\"12\" fill=\"#b7dcd4\"/><circle cx=\"54\" cy=\"145\" r=\"4\" fill=\"#243042\"/>\n<path d=\"M26 177 H81L86 188H21Z\" fill=\"#243042\"/><path d=\"M22 189L16 215 H93L86 188Z\" fill=\"#fffdfa\"/><path d=\"M10 215H98V224H10Z\" fill=\"#243042\"/><path d=\"M35 202H60\" stroke-width=\"4\"/>\n<path d=\"M108 202H197C211 202 215 221 200 224H107Q97 213 108 202Z\" fill=\"#6abbb1\"/>\n<path d=\"M197 212H109M182 204v18M175 203v18\" stroke=\"#174e4c\" stroke-width=\"2\"/>\n<path d=\"M201 181Q208 188 202 202H111Q94 191 109 181Z\" fill=\"#e8f3ed\"/>\n<path d=\"M112 191H204M130 182v18M136 182v18\" stroke-width=\"2\"/>\n<path d=\"M113 181Q119 155 146 134Q165 156 197 169Q205 175 202 181Z\" fill=\"#80cbc2\"/>\n<path d=\"M122 179Q132 159 146 135M131 180Q138 161 147 136M147 135Q146 153 170 168\" stroke-width=\"1.8\"/>\n<path d=\"M191 137l11-5M193 150l14 5M121 124l-9-5\" stroke=\"#0f8a7a\" stroke-width=\"3.4\"/>\n</g></svg><div class=\"wb-at wb-note wb-bold\" style=\"left:237px;top:103px;width:339px;\">用户提问</div><div class=\"wb-at \" style=\"left:235px;top:151px;width:362px;font-size:28px;line-height:1.68\"><blockquote data-quote=\"录制时的原始请求\">找执行<span class=\"wb-key\">叠毛巾</span>任务、<br><span class=\"wb-key\">帧率为三十</span>的数据集，<br>给出名单和来源。</blockquote></div><svg class=\"wb-ink\" style=\"left:545px;top:206px\" width=\"63\" height=\"26\" viewBox=\"0 0 63 26\" aria-hidden=\"true\"><g class=\"wb-pencil\"><path d=\"M0 13Q31 11 63 13m-13-10 13 10-13 10\"/></g></svg><svg class=\"wb-ink\" style=\"left:655px;top:89px\" width=\"472\" height=\"270\" viewBox=\"0 0 472 270\" aria-hidden=\"true\"><g class=\"wb-pencil\"><g stroke-width=\"2.3\"><rect x=\"24\" y=\"-19\" width=\"472\" height=\"270\" rx=\"10\" fill=\"#e7e2d5\" stroke=\"#958b77\" transform=\"rotate(1.5 236.0 135.0)\"/><rect x=\"12\" y=\"-9\" width=\"472\" height=\"270\" rx=\"10\" fill=\"#fffdf8\" stroke=\"#958b77\" transform=\"rotate(0.75 236.0 135.0)\"/><rect width=\"472\" height=\"270\" rx=\"11\" fill=\"#fffdf8\"/></g></g></svg><div class=\"wb-at wb-small\" style=\"left:683px;top:108px;width:290px;\">旧快照查到 <span class=\"wb-hand wb-tool\" style=\"font-size:40px\">21</span> 份</div><div class=\"wb-at wb-small\" style=\"left:994px;top:126px;width:128px;\">其中一份 ↓</div><div class=\"wb-at wb-bold\" style=\"left:683px;top:170px;width:422px;font-size:26px\"><code>aarontung/g1-fold-towel</code></div><svg class=\"wb-ink\" style=\"left:0px;top:0px\" width=\"1168\" height=\"400\" viewBox=\"0 0 1168 400\" aria-hidden=\"true\"><g class=\"wb-pencil\"><path d=\"M682 222H1095\" stroke=\"#c9c2b1\" stroke-width=\"1.6\"/><path d=\"M1065 252l10 10 18-21M1065 307l10 10 18-21\" stroke=\"#15803d\" stroke-width=\"4\"/></g></svg><div class=\"wb-at wb-note\" style=\"left:683px;top:241px;width:126px;\">任务原文</div><div class=\"wb-at wb-note\" style=\"left:683px;top:297px;width:126px;\">视频帧率</div><div class=\"wb-at \" style=\"left:811px;top:234px;width:230px;font-size:26px\"><code><span class=\"wb-key\">fold towel</span></code></div><div class=\"wb-at \" style=\"left:811px;top:290px;width:230px;font-size:26px\"><code><span class=\"wb-key\">30 fps</span></code></div></div></div><div class=\"wb-foot\"><div class=\"dw-launch\">在课程仓库根目录运行<code>uv run courseware/ch07/product/start.py</code></div><div class=\"dw-controls\"><a class=\"dw-link\" href=\"http://127.0.0.1:8863/\" target=\"_blank\" rel=\"noopener\">打开 R5 产品 ↗</a><a class=\"dw-link\" href=\"replays/l7-dryrun/p3-practice-20261104/replay/index.html#case=p3-20261104-task&amp;event=24&amp;tab=output\" target=\"_blank\" rel=\"noopener\">查看旧快照的 SQL 记录 ↗</a></div></div>",
      "steps": [
        "检索请求与入选依据"
      ],
      "script": [
        "【定位｜PPT 第 7 页：检索助手为什么选中这份数据集？】\n\n上一节我们看完了需求和 SQLite 数据库，也分清了 Workflow 和 Agent 的差别。这一节我们正式动手把检索助手做出来。先看一眼成品。\n比如我想训练一个叠毛巾的策略，还要求数据是每秒 30 帧。检索助手为什么选中了这份数据集？\n看这份 `aarontung/g1-fold-towel`，任务原文里有一句 `fold towel`，说的就是叠毛巾。再看帧率，正好是 30。两个条件在同一份数据集里都对上了。\n\n【定位｜R5 产品页 · 提问入口｜product_live_url】\n\n用这个检索助手，我可以把刚才的要求直接写在这里，还可以让它把名单和来源一起给我。\n那它怎么从这么多数据集里把符合条件的找出来？我们打开之前保存的一次运行记录。\n\n【定位｜旧快照叠毛巾回放 · 同一次运行的 SQL 结果｜materials/practice-replay.html#case=p3-20261104-task&event=24&tab=output】\n\n这次用旧快照查到了 21 份数据集。刚才那份就在名单里，每一行还有对应的来源。跟做时用上一节自己构建的数据库，查到的结果可能不同。\n帧率可以直接查库。可任务原文有各种各样的写法，谁来判断它说的是不是叠毛巾？这个判断又怎么交给 SQL 去查？这就是我们设计 Workflow 时要想清楚的事。"
      ],
      "teaching": [],
      "source": "index.html#ppreview",
      "seconds": 30,
      "topic": "成品预览",
      "layout": "chapter-p3",
      "scriptTarget": [
        "P3-ppreview-0-0"
      ],
      "refs": []
    },
    {
      "id": "P3-pmethod",
      "segment": "7.2 拿到产品需求，怎样设计初步 workflow",
      "title": "从产品需求到第一版，怎么走？",
      "lead": "本节审查方案、实现并验证第一版，下一节用批量评测找出需要改进的地方。",
      "html": "<div class=\"wb-frame\"><div class=\"wb\"><svg class=\"wb-ink\" style=\"left:117px;top:47px\" width=\"127\" height=\"114\" viewBox=\"0 0 100 90\" aria-hidden=\"true\"><g class=\"wb-pencil\">\n      <path d=\"M17 6H65L82 24V85H17Z\" fill=\"#fffdfa\"/><path d=\"M65 7V24H82M29 24H50M29 38H68M29 50H59M29 62H50\"/>\n      <g transform=\"rotate(35 72 57)\"><path d=\"M65 27H78V74L71 86L65 74Z\" fill=\"#ffdf87\"/>\n      <path d=\"M65 36H78M65 73H78M71 83V86\"/></g></g></svg><div class=\"wb-at wb-hand wb-center\" style=\"left:2px;top:187px;width:358px;\">01　定方案</div><div class=\"wb-at wb-center\" style=\"left:2px;top:251px;width:358px;line-height:1.65\">审查 AI 起草的 SPEC<br>核对需求边界与流程设计</div><svg class=\"wb-ink\" style=\"left:521px;top:47px\" width=\"127\" height=\"114\" viewBox=\"0 0 100 90\" aria-hidden=\"true\"><g class=\"wb-pencil\">\n      <rect x=\"5\" y=\"12\" width=\"90\" height=\"60\" rx=\"7\" fill=\"#fffdfa\"/>\n      <path d=\"M5 26H94M16 19H17M25 19H26M34 19H35M50 73V81M29 82H71\"/>\n      <circle cx=\"46\" cy=\"45\" r=\"12\" fill=\"#cef0e8\"/><path d=\"M56 54L65 63\" stroke-width=\"5\"/></g></svg><div class=\"wb-at wb-hand wb-center\" style=\"left:406px;top:187px;width:358px;\">02　做第一版</div><div class=\"wb-at wb-center\" style=\"left:406px;top:251px;width:358px;line-height:1.65\">按方案实现检索助手<br>用典型题跑通关键分支</div><svg class=\"wb-ink\" style=\"left:353px;top:141px\" width=\"60\" height=\"26\" viewBox=\"0 0 60 26\" aria-hidden=\"true\"><g class=\"wb-pencil\"><path d=\"M0 13Q30 11 60 13m-13-10 13 10-13 10\"/></g></svg><svg class=\"wb-ink\" style=\"left:925px;top:47px\" width=\"127\" height=\"114\" viewBox=\"0 0 100 90\" aria-hidden=\"true\"><g class=\"wb-pencil\">\n      <path d=\"M15 9V76H95\"/><path d=\"M26 66V51H39V66M51 66V33H64V66M76 66V40H89V66\" fill=\"#b9ded6\"/>\n      <path d=\"M24 36L52 17L79 23L96 6M86 6H96V16\" stroke=\"#0b6b5f\" stroke-width=\"4\"/></g></svg><div class=\"wb-at wb-hand wb-center\" style=\"left:810px;top:187px;width:358px;\">03　评测与迭代</div><div class=\"wb-at wb-center\" style=\"left:810px;top:251px;width:358px;line-height:1.65\">批量评测，回看运行记录<br>改完再用同一批题复测</div><svg class=\"wb-ink\" style=\"left:757px;top:141px\" width=\"60\" height=\"26\" viewBox=\"0 0 60 26\" aria-hidden=\"true\"><g class=\"wb-pencil\"><path d=\"M0 13Q30 11 60 13m-13-10 13 10-13 10\"/></g></svg><svg class=\"wb-ink\" style=\"left:0px;top:0px\" width=\"1168\" height=\"400\" viewBox=\"0 0 1168 400\" aria-hidden=\"true\"><g class=\"wb-pencil\"><path d=\"M39 348q0 16 16 16H719q16 0 16-16\" stroke=\"#243042\"/><path d=\"M842 348q0 16 16 16H1113q16 0 16-16\" stroke=\"#8e95a2\" stroke-dasharray=\"8 7\"/></g></svg></div></div><div class=\"wb-foot\"><b>本节完成前两步，先审方案，再做出能验证的第一版</b><span>下一节 7.3 · 评测与迭代</span></div>",
      "steps": [
        "定方案、做第一版、评测与迭代"
      ],
      "script": [
        "【定位｜PPT 第 8 页：从产品需求到第一版，怎么走？】\n\n我们分三步做。\n第一步定方案，把需求边界和 Workflow 架构写进 SPEC。\n前面讲过 SPEC 怎么写，这一节重点看 AI 起草的方案，人要怎么审。\n第二步按审过的方案做出第一版，拿几道典型题跑通。\n这两步在 7.2 完成。\n到了 7.3，我们再做批量评测，顺着运行记录找问题，改完再测。\n我们先看这份 SPEC 里的架构图。"
      ],
      "teaching": [],
      "source": "index.html#pmethod",
      "seconds": 30,
      "topic": "三步流程",
      "layout": "chapter-p3",
      "scriptTarget": [
        "P3-pmethod-0-0"
      ],
      "refs": []
    },
    {
      "id": "P3-pc01",
      "segment": "7.2 拿到产品需求，怎样设计初步 workflow",
      "title": "检索 Workflow 的五阶段架构",
      "lead": "用手腕摄像头与抽屉任务的请求走一遍五阶段流程。代码控制分流与纠错，模型负责理解和判断。",
      "html": "<div class=\"dw dw-canvas\"><div class=\"p-box dw-embed-box\"><iframe title=\"检索 Workflow 的五阶段架构\" src=\"slides/l7-3/materials/workflow-spec-canvas.html?step=1&amp;embed=1&amp;spec=0\" loading=\"lazy\"></iframe></div><div class=\"dw-embed-footer\"><span>Workflow 无限画布 · 第 1 / 15 镜</span><a class=\"dw-link\" href=\"slides/l7-3/materials/workflow-spec-canvas.html?step=1&amp;spec=0\" target=\"_blank\" rel=\"noopener\">进入连续画布 ↗</a></div></div>",
      "steps": [
        "画布镜 1"
      ],
      "script": [
        "【定位｜连续画布 · 第 2 镜 · 同题 · 提问（手腕摄像头与抽屉）｜&compare=query】\n\n我们换一道开发时用过的题。拿库里的真实记录，推演一下这个方案会怎么处理。\n用户问，有哪些数据集带手腕摄像头，而且任务里涉及抽屉？\n这道题和刚才那道很像。一个条件要查摄像头，另一个条件要看任务原文。\n\n【定位｜连续画布 · 第 3 镜 · 架构一（R5 理解与证据准备）｜&compare=current】\n\n第一步先弄清楚，这两个条件得在同一个数据集里同时满足。\n拿库里的一条记录来说，摄像头叫 `wrist_left`，从名字上看，指的是左手腕上的摄像头。那这份数据集里的任务跟抽屉有没有关系呢？\n第二步，代码先用已经确认的摄像头条件缩小范围，再把可能相关的任务原文找出来。这个找候选的过程，我们叫召回。\n比如这份数据集里有一句，意思是“关上左侧的厨房抽屉”。找到这句原文以后，交给模型判断它是不是在做跟抽屉有关的事。\n代码把判断、原文和它所属的数据集一起记下来。\n\n【定位｜连续画布 · 第 3 镜 · 架构一（R5 查询、核查、纠错回线与输出）｜&compare=current】\n\n第三步，模型用这些证据写 SQL，代码校验后执行，把两个条件都满足的数据集找出来。\n第四步，查完再对照原问题，看查询有没有漏掉手腕摄像头这个条件，有没有把“涉及抽屉”缩成“只找关抽屉”。\n如果理解错了，就回到第一步。查询漏了条件，就回到第三步。两条回线共用一次纠错机会，回哪一步由代码决定。\n第五步，给用户看名单和依据。\n你看，模型可以根据问题去做判断。每一步结束以后，接下来有哪些路可以走，代码里都提前定好了。"
      ],
      "teaching": [],
      "source": "index.html#pc01",
      "seconds": 30,
      "topic": "SPEC 拆解",
      "layout": "chapter-p3",
      "scriptTarget": [
        "P3-pc01-0-0"
      ],
      "refs": []
    },
    {
      "id": "P3-pc01a",
      "segment": "7.2 拿到产品需求，怎样设计初步 workflow",
      "title": "两种任务匹配方案",
      "lead": "在现有工作流画布上分叉对照早期词语规则方案。当前方案逐条判断召回的任务原文，早期方案依据样本生成匹配规则。",
      "html": "<div class=\"dw dw-canvas dw-canvas-compare\"><div class=\"p-box dw-embed-box\"><iframe title=\"两种任务匹配方案\" src=\"slides/l7-3/materials/workflow-spec-canvas.html?step=4&amp;embed=1&amp;spec=0\" loading=\"lazy\"></iframe></div></div>",
      "steps": [
        "画布镜 4"
      ],
      "script": [
        "【定位｜连续画布 · 第 4 镜 · 同题 · 架构二（R5 与 R4 主链对照）｜&compare=legacy】\n\n刚才说我们早期做过一版，后来又重做了。还是这道抽屉题，我们看看两版到底差在哪儿。\n看下面这条路。早期的 R4 先让模型把手腕摄像头和抽屉这两个条件写进查询计划。代码抽一些任务原文给模型看，模型根据样本写出一套词语匹配规则，代码再按规则查库。\n比如规则里有 `drawer`，那句关厨房抽屉的原文就能匹配上。光看这一句，两种方案都行。可要是换个说法，样本里没见过，模型写的规则又没覆盖到，这条任务就可能漏掉。\n我当时回头看这份 SPEC，发现我们把很多判断都提前放在写规则这一步了。等真正查到一条任务，模型已经没机会再结合用户的问题，读一读这句话了。\n\n再看上面的 R5。它也要靠词去找候选。区别是，找到候选以后，模型还能读整句原文，逐条判断是不是符合用户的要求。后面写 SQL 能用上这些判断，回答时也有原文可以核对。\n那我们审方案的时候，就得具体看每一个模块。模型做什么，代码做什么，上一步交过来的信息够不够用？"
      ],
      "teaching": [],
      "source": "index.html#pc01a",
      "seconds": 30,
      "topic": "SPEC 拆解",
      "layout": "chapter-p3",
      "scriptTarget": [
        "P3-pc01a-0-0"
      ],
      "refs": []
    },
    {
      "id": "P3-pc02",
      "segment": "7.2 拿到产品需求，怎样设计初步 workflow",
      "title": "检索请求理解的输入",
      "lead": "在画布上查看用户原话与库内取值怎样交给模型。",
      "html": "<div class=\"dw dw-canvas\"><div class=\"p-box dw-embed-box\"><iframe title=\"检索请求理解的输入\" src=\"slides/l7-3/materials/workflow-spec-canvas.html?step=5&amp;embed=1&amp;spec=0\" loading=\"lazy\"></iframe></div><div class=\"dw-embed-footer\"><span>Workflow 无限画布 · 第 5 / 15 镜</span><a class=\"dw-link\" href=\"slides/l7-3/materials/workflow-spec-canvas.html?step=5&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></div></div><div class=\"dw-read\"><p>在画布上查看用户原话与库内取值怎样交给模型。</p><p><a href=\"slides/l7-3/materials/workflow-spec-canvas.html?step=5&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></p></div>",
      "steps": [
        "画布镜 5"
      ],
      "script": [
        "【定位｜连续画布 · 第 5 镜 · ① 理解问题的输入】\n\n先看第一步。要让模型理解这个问题，除了用户原话，还要给它什么？\n用户说的是手腕摄像头，库里写的却是 `wrist_left`。所以代码会把库里的表结构、规模，还有机器人型号、摄像头名称这些字段实际有哪些写法，一起交给模型。\n那任务原文要不要也一起给？任务表有上百万行，全交给模型，光是要读的文字就太多了。\n我们可以先弄清楚用户要找和抽屉有关的任务，再去取相关原文。"
      ],
      "teaching": [],
      "source": "index.html#pc02",
      "seconds": 30,
      "topic": "SPEC 拆解",
      "layout": "chapter-p3",
      "scriptTarget": [
        "P3-pc02-0-0"
      ],
      "refs": []
    },
    {
      "id": "P3-pc03",
      "segment": "7.2 拿到产品需求，怎样设计初步 workflow",
      "title": "检索意图的结构化输出",
      "lead": "在画布与 D14 输出 JSON 标注截图上查看 kind 四选一、task_intents 与 interpretation。",
      "html": "<div class=\"dw dw-canvas\"><div class=\"p-box dw-embed-box\"><iframe title=\"检索意图的结构化输出\" src=\"slides/l7-3/materials/workflow-spec-canvas.html?step=6&amp;embed=1&amp;spec=0\" loading=\"lazy\"></iframe></div><div class=\"dw-embed-footer\"><span>Workflow 无限画布 · 第 6 / 15 镜</span><a class=\"dw-link\" href=\"slides/l7-3/materials/workflow-spec-canvas.html?step=6&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></div></div><div class=\"dw-read\"><p>在画布与 D14 输出 JSON 标注截图上查看 kind 四选一、task_intents 与 interpretation。</p><p><a href=\"slides/l7-3/materials/workflow-spec-canvas.html?step=6&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></p></div>",
      "steps": [
        "画布镜 6"
      ],
      "script": [
        "【定位｜连续画布 · 第 6 镜 · ① 理解问题的输出（对照 kind）】\n\n那模型理解完问题，怎么把结果交给下一步？\n我们用这道抽屉题，看看接口契约里给出的 JSON 示例。设计方案的时候，Codex 预先规定了哪些内容，又给模型留了多大的发挥空间？\n先看第一个字段 `kind`。这道题问“有哪些数据集”，所以填的是 `set`，也就是找一组数据集。\n这个字段只能四选一。除了找一组数据集，还可以按条件排名、算一个统计数，或者用 `irrelevant` 标明这个问题跟数据集无关。\n\n比如用户问“LeRobot 怎么安装”，模型把它判成无关，代码就会跳过准备证据、查库和核查，直接到第五步，告诉用户为什么答不了。\n\n另外三种类型决定了查库时要返回什么，最后怎么展示。\n像这道 `set` 类型的题，SQL 要返回数据集 ID。代码再拿着这些 ID 补齐机器人、帧率、摄像头、许可证这些信息，展示成一张表。\n如果是 `ranked`，也要返回数据集 ID，还得保留排在前几名的顺序。\n如果是 `value`，比如问平均帧率，SQL 就要返回一个有列名的数值。只有算完了，才能把这个数填进结果里。没算完就留空，不能拿半截数充数。\n\n我看这份方案的时候，觉得这里还有个可以商量的地方。问题跟数据集有没有关系，决定的是流程怎么走。要名单、排名还是统计数，决定的是结果长什么样。Codex 把这两件事都放进了 `kind`。我觉得拆成两个字段会更清楚。\n\n【定位｜连续画布 · 第 6 镜 · 是否需要任务原文（对照 task_intents）】\n\n第二个字段是 `task_intents`。代码看这个数组里有没有任务意图，来决定要不要去查任务原文。\n像“下载量前三”，光靠下载量这个字段就能排。数组是空的，代码就可以跳到第三步写 SQL。\n抽屉这道题就不行。示例里填了一条任务意图，还给出了 `drawer` 和 `drawers` 两个召回词。代码用这些词找候选原文，再交给模型判断。\n我一开始以为，漏查主要是因为模型给的词不够全，所以当时就针对这一步提了建议。后来跑了整套评测，才发现就算词给对了，也可能有相关原文没被搜到。\n\n【定位｜连续画布 · 第 6 镜 · 两个条件的关系（对照 interpretation）】\n\n第三个字段是 `interpretation`，用来记录模型对用户问题的理解。这个字段规定了要填一个字符串，具体怎么说，交给模型用自然语言来写。\n这里要看它有没有说清楚，同一个数据集既要有手腕摄像头，又要有至少一条任务涉及抽屉。用户没限定是开抽屉还是关抽屉，这两种都得算。\n后面模型写 SQL、核查结果，都要用到这层意思。"
      ],
      "teaching": [],
      "source": "index.html#pc03",
      "seconds": 30,
      "topic": "SPEC 拆解",
      "layout": "chapter-p3",
      "scriptTarget": [
        "P3-pc03-0-0"
      ],
      "refs": []
    },
    {
      "id": "P3-pc04",
      "segment": "7.2 拿到产品需求，怎样设计初步 workflow",
      "title": "任务原文召回与证据表",
      "lead": "在画布与 t1 临时表标注截图上查看缩小范围、召回原文、语义判断与三张只读临时表。",
      "html": "<div class=\"dw dw-canvas\"><div class=\"p-box dw-embed-box\"><iframe title=\"任务原文召回与证据表\" src=\"slides/l7-3/materials/workflow-spec-canvas.html?step=7&amp;embed=1&amp;spec=0\" loading=\"lazy\"></iframe></div><div class=\"dw-embed-footer\"><span>Workflow 无限画布 · 第 7 / 15 镜</span><a class=\"dw-link\" href=\"slides/l7-3/materials/workflow-spec-canvas.html?step=7&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></div></div><div class=\"dw-read\"><p>在画布与 t1 临时表标注截图上查看缩小范围、召回原文、语义判断与三张只读临时表。</p><p><a href=\"slides/l7-3/materials/workflow-spec-canvas.html?step=7&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></p></div>",
      "steps": [
        "画布镜 7"
      ],
      "script": [
        "【定位｜连续画布 · 第 7 镜 · ② 从一条抽屉任务原文看 t1 和三张临时表】\n\n理解完问题，下一步就要把判断需要的原文找出来。\n先缩小范围。模型写一条范围查询，代码执行的时候，先排除那些确定不符合摄像头条件的数据集。摄像头名称还拿不准的，得先留着。\n比如库里有一份数据叫 `cadene/droid_1.0.1`，它的摄像头列表里有 `wrist_left`，就会先入围。\n\n范围有了，代码再按 `drawer` 这些召回词，去任务表里找候选原文。\n刚才那句“关上左侧的厨房抽屉”就来自这份数据集。代码把原文去重，给每条原文编一个短编号。接口契约里用 `t1` 代表这句话。这个编号只在这次请求里用，数字 1 表示第一条，跟相关程度没关系。\n\n命中了词，只能说明这句话值得看。接下来模型会分批拿到短编号和整句原文，根据语义判断它跟用户要找的任务有没有关系。\n比如 `t1`，关抽屉当然涉及抽屉，所以示例里给的是 `yes`，还写了判断理由。代码再逐条核对有没有漏判、编号对不对。\n\n这些信息怎么交给后面的 SQL？看这个编号 `t1`，它在三张临时表里都出现了。\n`task_match` 记判断和理由，`task_texts` 记原文，`task_sources` 记这条原文属于哪些数据集。\n模型返回判断和理由时，带上短编号就行。代码可以用这个编号把判断、原文和长长的数据集名重新对上。这三张表由代码写入，模型写的 SQL 可以读，不能改。\n\n当时审到这里，我们确实担心按词找原文会漏，建议把召回词给全，也在回答里说明是怎么找的。至于还有哪些原文会漏，等到 7.3 做批量评测时，我们再顺着记录去查。"
      ],
      "teaching": [],
      "source": "index.html#pc04",
      "seconds": 30,
      "topic": "SPEC 拆解",
      "layout": "chapter-p3",
      "scriptTarget": [
        "P3-pc04-0-0"
      ],
      "refs": []
    },
    {
      "id": "P3-pc07",
      "segment": "7.2 拿到产品需求，怎样设计初步 workflow",
      "title": "多条件检索与 SQL 校验",
      "lead": "在画布上查看怎么查两个条件的交集，以及代码怎样限制 SQL 执行。",
      "html": "<div class=\"dw dw-canvas\"><div class=\"p-box dw-embed-box\"><iframe title=\"多条件检索与 SQL 校验\" src=\"slides/l7-3/materials/workflow-spec-canvas.html?step=8&amp;embed=1&amp;spec=0\" loading=\"lazy\"></iframe></div><div class=\"dw-embed-footer\"><span>Workflow 无限画布 · 第 8 / 15 镜</span><a class=\"dw-link\" href=\"slides/l7-3/materials/workflow-spec-canvas.html?step=8&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></div></div><div class=\"dw-read\"><p>在画布上查看怎么查两个条件的交集，以及代码怎样限制 SQL 执行。</p><p><a href=\"slides/l7-3/materials/workflow-spec-canvas.html?step=8&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></p></div>",
      "steps": [
        "画布镜 8"
      ],
      "script": [
        "【定位｜连续画布 · 第 8 镜 · ③ 两个条件取交集与只读 SQL 限制】\n\n有了这些证据，第三步就可以查库了。\n如果只看 `task_match` 里判了 `yes` 的记录，就漏掉了手腕摄像头这个条件。反过来，只查摄像头，又没回答任务的要求。\n所以模型写 SQL 时，得先通过 `task_sources` 找到这些原文属于哪些数据集，再跟满足摄像头条件的数据集取交集。\n最后交给代码执行。同一个数据集里就算有十条任务都跟抽屉有关，也只算一份。代码按数据集 ID 去重，算出数量和这批数据集占全库的比例。\n\n让模型写 SQL，代码就得把执行的边界设清楚。\n这里用只读连接，每次只接受一条只读查询，并让 SQLite 在执行时检查权限。\n还要限制查询时间和取数规模。结果太多时要报告没完成，否则拿着只取到的一部分继续数，用户就会把那个数当成全量结果。\n代码把完整的查询结果留给页面。下一步给模型核查时，可以按剩余的上下文预算，只传一份摘要。"
      ],
      "teaching": [],
      "source": "index.html#pc07",
      "seconds": 30,
      "topic": "SPEC 拆解",
      "layout": "chapter-p3",
      "scriptTarget": [
        "P3-pc07-0-0"
      ],
      "refs": []
    },
    {
      "id": "P3-pc08",
      "segment": "7.2 拿到产品需求，怎样设计初步 workflow",
      "title": "检索结果核查与纠错",
      "lead": "在画布上查看代码如何根据核查结果选择回到理解或查询。",
      "html": "<div class=\"dw dw-canvas\"><div class=\"p-box dw-embed-box\"><iframe title=\"检索结果核查与纠错\" src=\"slides/l7-3/materials/workflow-spec-canvas.html?step=9&amp;embed=1&amp;spec=0\" loading=\"lazy\"></iframe></div><div class=\"dw-embed-footer\"><span>Workflow 无限画布 · 第 9 / 15 镜</span><a class=\"dw-link\" href=\"slides/l7-3/materials/workflow-spec-canvas.html?step=9&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></div></div><div class=\"dw-read\"><p>在画布上查看代码如何根据核查结果选择回到理解或查询。</p><p><a href=\"slides/l7-3/materials/workflow-spec-canvas.html?step=9&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></p></div>",
      "steps": [
        "画布镜 9"
      ],
      "script": [
        "【定位｜连续画布 · 第 9 镜 · ④ 结果核查与共用纠错回线】\n\nSQL 跑完了，还得看它有没有答到原来的问题上。\n批次有没有跑完、编号对不对，这些代码能直接查。\n用户说的是“涉及抽屉”，假如中途把它理解成“只要关抽屉”，SQL 执行成功也发现不了。\n这里要让模型对照用户原话、查询和原文，指出是哪一步出了问题。\n\n如果理解错了，就带着意见回第一步。如果理解对了，只是查的时候漏掉了摄像头条件，就回第三步改查询。\n能不能回、还能回几次，由代码决定。两条路共用一次整体纠错机会。\n比如已经回第三步改过一次了，再来核查时发现理解也有问题，就不能再回第一步了。这时就得告诉用户，还有哪些地方没查清楚。"
      ],
      "teaching": [],
      "source": "index.html#pc08",
      "seconds": 30,
      "topic": "SPEC 拆解",
      "layout": "chapter-p3",
      "scriptTarget": [
        "P3-pc08-0-0"
      ],
      "refs": []
    },
    {
      "id": "P3-pc09",
      "segment": "7.2 拿到产品需求，怎样设计初步 workflow",
      "title": "检索回答生成与事实核查",
      "lead": "在画布上查看代码生成结果表、模型解释以及代码核对来源与事实。",
      "html": "<div class=\"dw dw-canvas\"><div class=\"p-box dw-embed-box\"><iframe title=\"检索回答生成与事实核查\" src=\"slides/l7-3/materials/workflow-spec-canvas.html?step=10&amp;embed=1&amp;spec=0\" loading=\"lazy\"></iframe></div><div class=\"dw-embed-footer\"><span>Workflow 无限画布 · 第 10 / 15 镜</span><a class=\"dw-link\" href=\"slides/l7-3/materials/workflow-spec-canvas.html?step=10&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></div></div><div class=\"dw-read\"><p>在画布上查看代码生成结果表、模型解释以及代码核对来源与事实。</p><p><a href=\"slides/l7-3/materials/workflow-spec-canvas.html?step=10&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></p></div>",
      "steps": [
        "画布镜 10"
      ],
      "script": [
        "【定位｜连续画布 · 第 10 镜 · ⑤ 结果表、解释与来源核对】\n\n最后用户看到的是一张表和一段解释。\n表里有几份、占全库多少，可以直接用代码算出来的结果。\n模型拿这些结果去解释，为什么用了这个条件，某个数据集凭什么算进来。\n比如刚才那份数据，可以指出 `wrist_left` 和关抽屉那句原文。一个对应手腕摄像头，另一个对应任务要求。还有拿不准的地方，也得说明。\n\n模型写完解释，代码会检查它引用的来源编号能不能找到，单独列出的数字能不能跟查询结果对上。\n校验不过，就把问题交回去改一次。再对不上，页面先把可靠的查询结果和限制展示出来。\n这些检查能帮我们核对编号和数字。至于模型自己写的那段解释说得对不对，还得结合原文来看。"
      ],
      "teaching": [],
      "source": "index.html#pc09",
      "seconds": 30,
      "topic": "SPEC 拆解",
      "layout": "chapter-p3",
      "scriptTarget": [
        "P3-pc09-0-0"
      ],
      "refs": []
    },
    {
      "id": "P3-pc10",
      "segment": "7.2 拿到产品需求，怎样设计初步 workflow",
      "title": "请求停止条件与运行日志",
      "lead": "在画布与停机边界标注截图上查看单次超时、429 / 预算耗尽停止与调用日志。",
      "html": "<div class=\"dw dw-canvas\"><div class=\"p-box dw-embed-box\"><iframe title=\"请求停止条件与运行日志\" src=\"slides/l7-3/materials/workflow-spec-canvas.html?step=11&amp;embed=1&amp;spec=0\" loading=\"lazy\"></iframe></div><div class=\"dw-embed-footer\"><span>Workflow 无限画布 · 第 11 / 15 镜</span><a class=\"dw-link\" href=\"slides/l7-3/materials/workflow-spec-canvas.html?step=11&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></div></div><div class=\"dw-read\"><p>在画布与停机边界标注截图上查看单次超时、429 / 预算耗尽停止与调用日志。</p><p><a href=\"slides/l7-3/materials/workflow-spec-canvas.html?step=11&amp;spec=0\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></p></div>",
      "steps": [
        "画布镜 11"
      ],
      "script": [
        "【定位｜连续画布 · 第 11 镜 · 请求停止条件与日志（预算耗尽的假设情景）】\n\n看完各个节点，再看整次请求怎么收尾。\n带思考的模型一次可能要跑几十秒，这份方案把单次调用的默认超时设成 180 秒。\n整次请求还要管总时间和调用次数。\n\n看右下方接口契约里的例子。这一批有三项要判断，刚判完两项，调用预算就用完了。还有一项没判，程序就得标明这次请求没完成，停止调用模型，保留已经确认的证据。这个时候，不能把手头这几份当成最终的总数。\n遇到模型接口返回 429，说明请求被限流了。这份方案也规定，直接停止这次请求里后续的模型调用。\n\n每一步的输入、输出和耗时都要留在日志里。如果开了缓存，也记下这次有没有直接复用之前的结果。\n将来拿到一条记录，先看它是不是新跑的，再看是理解偏了、证据不够，还是根本没跑完。"
      ],
      "teaching": [],
      "source": "index.html#pc10",
      "seconds": 30,
      "topic": "SPEC 拆解",
      "layout": "chapter-p3",
      "scriptTarget": [
        "P3-pc10-0-0"
      ],
      "refs": []
    },
    {
      "id": "P3-psummary",
      "segment": "7.2 拿到产品需求，怎样设计初步 workflow",
      "title": "怎样审方案，怎样验第一版？",
      "lead": "先审边界、分工和失败出口，再分开验证代码与真实链路。最后回看排名题的回答。",
      "html": "<div class=\"wb-frame\"><div class=\"wb\"><svg class=\"wb-ink\" style=\"left:7px;top:6px\" width=\"90\" height=\"81\" viewBox=\"0 0 100 90\" aria-hidden=\"true\"><g class=\"wb-pencil\">\n      <path d=\"M17 6H65L82 24V85H17Z\" fill=\"#fffdfa\"/><path d=\"M65 7V24H82M29 24H50M29 38H68M29 50H59M29 62H50\"/>\n      <g transform=\"rotate(35 72 57)\"><path d=\"M65 27H78V74L71 86L65 74Z\" fill=\"#ffdf87\"/>\n      <path d=\"M65 36H78M65 73H78M71 83V86\"/></g></g></svg><div class=\"wb-at wb-hand\" style=\"left:124px;top:29px;width:444px;\">01  定方案，先审三件事</div><svg class=\"wb-ink\" style=\"left:633px;top:6px\" width=\"90\" height=\"81\" viewBox=\"0 0 100 90\" aria-hidden=\"true\"><g class=\"wb-pencil\">\n      <rect x=\"5\" y=\"12\" width=\"90\" height=\"60\" rx=\"7\" fill=\"#fffdfa\"/>\n      <path d=\"M5 26H94M16 19H17M25 19H26M34 19H35M50 73V81M29 82H71\"/>\n      <circle cx=\"46\" cy=\"45\" r=\"12\" fill=\"#cef0e8\"/><path d=\"M56 54L65 63\" stroke-width=\"5\"/></g></svg><div class=\"wb-at wb-hand\" style=\"left:748px;top:29px;width:412px;\">02  做第一版，分两层验</div><svg class=\"wb-ink\" style=\"left:0px;top:0px\" width=\"1168\" height=\"400\" viewBox=\"0 0 1168 400\" aria-hidden=\"true\"><g class=\"wb-pencil\"><path d=\"M589 18V279\" stroke=\"#c9c2b1\" stroke-width=\"2\"/><path d=\"M10 311H1155\" stroke=\"#b8af99\" stroke-width=\"1.6\" stroke-dasharray=\"7 7\"/></g></svg><svg class=\"wb-ink\" style=\"left:0px;top:0px\" width=\"1168\" height=\"400\" viewBox=\"0 0 1168 400\" aria-hidden=\"true\"><g class=\"wb-pencil\"><path d=\"M21 134l8 8 15-18\" stroke=\"#15803d\" stroke-width=\"4\"/></g></svg><div class=\"wb-at wb-bold\" style=\"left:65px;top:119px;width:149px;\">产品边界</div><div class=\"wb-at \" style=\"left:215px;top:119px;width:350px;\">能答什么？缺数据怎么办？</div><svg class=\"wb-ink\" style=\"left:0px;top:0px\" width=\"1168\" height=\"400\" viewBox=\"0 0 1168 400\" aria-hidden=\"true\"><g class=\"wb-pencil\"><path d=\"M21 195l8 8 15-18\" stroke=\"#15803d\" stroke-width=\"4\"/></g></svg><div class=\"wb-at wb-bold\" style=\"left:65px;top:180px;width:149px;\">分工与交接</div><div class=\"wb-at \" style=\"left:215px;top:180px;width:350px;\">下一步能用上这份输出吗？</div><svg class=\"wb-ink\" style=\"left:0px;top:0px\" width=\"1168\" height=\"400\" viewBox=\"0 0 1168 400\" aria-hidden=\"true\"><g class=\"wb-pencil\"><path d=\"M21 256l8 8 15-18\" stroke=\"#15803d\" stroke-width=\"4\"/></g></svg><div class=\"wb-at wb-bold\" style=\"left:65px;top:241px;width:149px;\">失败与日志</div><div class=\"wb-at \" style=\"left:215px;top:241px;width:350px;\">何时停止？留下什么记录？</div><div class=\"wb-at wb-bold\" style=\"left:655px;top:112px;width:496px;\">固定模型返回，检查代码规则</div><div class=\"wb-at wb-note\" style=\"left:655px;top:156px;width:505px;\">SQL 只读限制、两条回线共用一次纠错</div><div class=\"wb-at wb-bold\" style=\"left:655px;top:216px;width:496px;\">接上真实模型，跑三类典型题</div><div class=\"wb-at wb-note\" style=\"left:655px;top:260px;width:505px;\">下载量前三、叠毛巾、前五名与大小</div><div class=\"wb-at wb-small wb-bold\" style=\"left:14px;top:339px;width:300px;\">下载量前三 · 旧快照回放</div><div class=\"wb-at wb-hand\" style=\"left:305px;top:325px;width:856px;\">跳过了任务检索，为什么还在提醒<span class=\"wb-key\">召回遗漏</span>？</div></div></div><div class=\"wb-foot\"><a class=\"dw-link\" href=\"https://docs.langchain.com/oss/python/langgraph/thinking-in-graph-api\" target=\"_blank\" rel=\"noopener\">延伸阅读 · LangGraph 的图设计 ↗</a><a class=\"dw-link\" href=\"replays/l7-dryrun/p3-practice-20261104/replay/index.html#case=p3-20261104-rank&amp;event=2&amp;tab=output\" target=\"_blank\" rel=\"noopener\">核对跳过记录与回答 ↗</a></div>",
      "steps": [
        "审方案、验第一版、回看排名题"
      ],
      "script": [
        "【定位｜PPT 第 18 页：怎样审方案，怎样验第一版？】\n\n开头我们把做 Workflow 产品分成三步，这一节走完了前两步。\n回到自己的项目里，怎么判断 AI 起草的方案能不能交给它去做？我会先看三件事。\n\n第一，产品边界定清楚了吗？哪些问题能答，哪些要拒答，数据不全怎么办？\n比如用户问 LeRobot 怎么安装，理解完就可以告诉他超出了检索范围。同时问排名和文件大小，就先给查得到的名单，再说明缺少大小字段。\n\n第二，分工和交接讲清楚了吗？代码和模型各做什么，每一步给模型的上下文够不够，下一步能不能直接用它的输出？\n比如语义判断交给模型，去重和统计交给代码。任务表有上百万行，代码先缩小范围，再召回相关原文交给模型判断。下游代码要按 JSON 字段分流，字段名和取值范围就得提前约定好。\n\n第三，出了问题怎么处理？模型写的 SQL 要限制为只读，执行要有时限和取数上限。纠错和重试要提前设好次数上限。遇到超时或限流，要明确在哪一步停止、怎么告诉用户还有哪些没查完。\n每一步还得保留输入、输出和耗时日志，出了问题才能定位。\n\n这三项审清楚，就可以按方案做第一版了。第一版做出来，分两层验。\n先固定模型的返回，用本地单元测试检查代码负责的规则，比如 SQL 只读校验和纠错次数上限。\n再接真实模型，选几道覆盖不同分支和边界的典型题，看看从提问到回答，整条流程能不能按设计走通。\n那几道题跑通了，回答就都没问题了吗？我们再看一眼刚才那道下载量前三的题。\n\n【定位｜产品页 · 下载量前三回放（对照跳过记录与回答末尾的召回说明）｜materials/practice-replay.html#case=p3-20261104-rank&event=2&tab=output】\n\n结果名单是对的。可你看回答结尾，怎么还有一句“任务检索过程可能存在语义召回遗漏”？\n对照这次的运行记录，查下载量只要排个序，明明跳过了任务检索。这句提醒放在叠毛巾那道题里有道理，放在这里就多余了。\n单靠审文档和跑几道典型题，还是会漏掉一些实际运行中的问题。类似的问题还有多少，又是从哪一步带进来的？\n下一节我们进入第三步“评测与迭代”，用批量评测跑一组题，顺着评测报告和运行记录，把问题逐个找出来，改完再测。"
      ],
      "teaching": [],
      "source": "index.html#psummary",
      "seconds": 30,
      "topic": "方法小结",
      "layout": "chapter-p3",
      "scriptTarget": [
        "P3-psummary-0-0"
      ],
      "refs": []
    },
    {
      "id": "P4-pbase",
      "title": "批量评测的轨迹与评分",
      "segment": "7.3 产品有第一版后，怎样有依据地迭代",
      "lead": "批量运行留下两类记录。轨迹供人抽查、Agent 批量分析，逐题评分使用固定标准，汇总成绩和错题。两类记录一起支持单题回查和版本对照。",
      "html": "<style>.p4-links{position:relative;margin-top:8px;font:17px/1.7 var(--p-body)}.p4-links a{display:block;margin:8px 0}.p4-links summary{cursor:pointer}body[data-mode=slides] .p4-links summary{padding-block:4px}body[data-mode=slides] .p4-link-list{position:absolute;bottom:100%;right:0;min-width:540px;z-index:50;background:#fffdf8;border:1px solid #a4b3a8;padding:16px 22px;max-height:300px;overflow:auto;box-shadow:0 4px 16px #0002}body[data-mode=scroll] .p4-link-list{padding:12px}body[data-mode=slides] .p4-links{position:absolute;top:var(--slide-materials-top);right:var(--slide-inline-padding);width:max-content;margin:0;z-index:20}body[data-mode=slides] .p4-visual~.p-refs:not(.source-note){position:absolute;top:var(--slide-materials-top);left:var(--slide-inline-padding);max-width:760px;margin:0}body[data-mode=scroll] .p4-art{min-width:650px}body[data-mode=scroll] .p4-visual{overflow-x:auto}@media(max-width:600px){.p4-links{font-size:16px}}</style><style>.p4-primary{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}.p4-primary a{display:inline-block;border:1px solid #91a496;border-radius:6px;background:#f8fcf5;padding:5px 13px;font:17px/1.5 var(--p-body);color:#315d4c;text-decoration:none}.p4-primary a:hover{background:#dceadd}body[data-mode=slides] .p4-primary{position:absolute;top:var(--slide-materials-top);left:var(--slide-inline-padding);max-width:890px;margin:0}</style><div class=\"p4-visual\"><style>.p4-art{width:100%;height:auto;display:block}.p4-art text{font-family:var(--p-body)}.p4-art .head{font-family:var(--p-title)}.p4-art .strong{font-weight:700}.p4-art .quiet{fill:var(--p-muted)}.p4-art .dw-paper{fill:#fffdf7;stroke:#243042;stroke-width:2}.p4-art .dw-rule{stroke:#c7c2b5;fill:none}.p4-art .mono{font-family:'Course Mono',monospace}</style><style>\n.p4-art .chalk{fill:none;stroke:var(--c);stroke-width:2.0;stroke-linecap:round;stroke-linejoin:round;filter:url(#p-rough)}\n.p4-art .wash{fill:var(--cl)}\n</style><div class=\"p4-art\"><style>.x-svg{display:block;width:100%;height:auto;overflow:visible}.x-svg text{font-family:var(--p-body);fill:var(--p-ink);font-size:20px}.x-svg .t{font-family:var(--p-title);font-size:26px;fill:var(--ct,#243042)}.x-svg .s{font-size:18px;fill:var(--p-muted)}.x-svg .m{font-family:'Course Mono',monospace;font-size:19px;fill:var(--ct,#243042)}.x-svg [data-role]>.n{fill:var(--cl);stroke:var(--c);stroke-width:2.5;filter:url(#p-rough)}.x-svg [data-role]>text{fill:var(--ct)}.x-svg .ring{fill:none;stroke:var(--c);stroke-width:2.5;stroke-dasharray:10 7;filter:url(#p-rough)}.x-svg .ln{fill:none;stroke:#243042;stroke-width:2.5;stroke-linecap:round}.x-svg .dash{stroke-dasharray:7 6}</style><svg class=\"x-svg\" viewBox=\"0 0 1168 374\" role=\"img\" aria-label=\"评测集与评分器固定题目和评分标准。批量运行分别留下全链路轨迹和逐题评分，评分使用固定标准。人抽查与 Agent 批量分析都能读取轨迹，评分和轨迹都能用来回查单题和对照版本。\"><defs><marker id=\"P4-pbase-x-ar1\" viewBox=\"0 0 12 12\" refX=\"10\" refY=\"6\" markerWidth=\"8\" markerHeight=\"8\" orient=\"auto-start-reverse\"><path d=\"M1 1L11 6L1 11z\" fill=\"#243042\"/></marker></defs><path class=\"chalk wash\" data-role=\"ctx\" d=\"M35 91 Q138 83 241 89 L265 114 L263 231 Q145 236 34 231 Z M241 89 L239 114 L265 114\"/><text class=\"head\" x=\"148\" y=\"144\" text-anchor=\"middle\" style=\"font-size:30px\">评测集与评分器</text><text class=\"\" x=\"148\" y=\"178\" text-anchor=\"middle\" style=\"font-size:24px\">固定题目</text><text class=\"\" x=\"148\" y=\"216\" text-anchor=\"middle\" style=\"font-size:24px\">写清评分标准</text><path class=\"chalk\" data-role=\"ink\" d=\"M279 158 Q302 154 329 158 M319 149 L330 158 L320 167\"/><path class=\"chalk wash\" data-role=\"tool\" d=\"M344 89 Q443 85 541 91 L540 232 Q439 236 342 231 Z\"/><text class=\"head\" x=\"441\" y=\"144\" text-anchor=\"middle\" style=\"font-size:34px\">批量运行</text><text class=\"\" x=\"441\" y=\"178\" text-anchor=\"middle\" style=\"font-size:23px\">并发与控制变量</text><text class=\"\" x=\"441\" y=\"216\" text-anchor=\"middle\" style=\"font-size:23px\">支持单阶段快测</text><path class=\"chalk\" data-role=\"ink\" d=\"M545 159 Q565 156 584 159 L584 85 L614 85 M602 76 L615 85 L602 94 M584 159 L585 239 L614 239 M602 230 L615 239 L602 248\"/><path class=\"chalk wash\" data-role=\"ink\" d=\"M628 21 Q756 15 885 22 L883 158 Q747 163 627 156 Z\"/><text class=\"head\" x=\"755\" y=\"59\" text-anchor=\"middle\" style=\"font-size:31px\">全链路轨迹</text><text class=\"\" x=\"755\" y=\"92\" text-anchor=\"middle\" style=\"font-size:23px\">每步输入、工具、输出</text><path class=\"chalk\" data-role=\"ctx\" d=\"M648 108 Q758 109 864 107\"/><text class=\"strong\" x=\"687\" y=\"140\" text-anchor=\"middle\" style=\"font-size:23px\">人工抽查</text><path class=\"chalk\" data-role=\"ctx\" d=\"M744 120 Q743 132 744 144\"/><text class=\"strong\" x=\"814\" y=\"140\" text-anchor=\"middle\" style=\"font-size:22px\">Agent 查整批</text><path class=\"chalk wash\" data-role=\"ink\" d=\"M628 187 Q760 182 884 187 L883 287 Q747 293 627 287 Z\"/><text class=\"head\" x=\"755\" y=\"224\" text-anchor=\"middle\" style=\"font-size:29px\">逐题评分与汇总</text><text class=\"\" x=\"755\" y=\"264\" text-anchor=\"middle\" style=\"font-size:23px\">总分、分类分、错题</text><path class=\"chalk\" data-role=\"ink\" d=\"M895 84 Q917 97 919 132 L946 132 M936 123 L947 132 L936 141 M895 236 Q918 226 920 191 L946 191 M936 182 L947 191 L936 200\"/><path class=\"chalk wash\" data-role=\"tool\" d=\"M960 91 Q1058 86 1146 91 L1145 231 Q1055 237 960 232 Z\"/><text class=\"head\" x=\"1052\" y=\"143\" text-anchor=\"middle\" style=\"font-size:31px\">可视化对比</text><text class=\"\" x=\"1052\" y=\"178\" text-anchor=\"middle\" style=\"font-size:23px\">回查单题</text><text class=\"\" x=\"1052\" y=\"216\" text-anchor=\"middle\" style=\"font-size:23px\">对照版本</text><path class=\"chalk\" data-role=\"ctx\" d=\"M148 242 Q147 317 186 320 Q474 325 755 319 L755 297 M744 308 L755 296 L766 308\"/><text class=\"quiet\" x=\"448\" y=\"352\" text-anchor=\"middle\" style=\"font-size:23px\">评分标准用于逐题核对</text></svg></div></div>",
      "steps": [
        "批量评测的轨迹与评分"
      ],
      "script": [
        "上一节我们跑通了检索助手的第一版。这一节，我们在这版上做迭代。\n动手之前先搭一套评测体系\n先定评测集和评分器。评测集提供题目和答对的标准，评分器用这些标准打分。有些答案没有唯一写法，也可以分级打分。\n接下来是批量运行。Coding Agent 可以从命令行跑整批评测，也能只跑一个模块，或者控制变量做对照。\n一轮评测留下两种记录。上边是轨迹日志，人可以抽查每一步的输入和输出，Coding Agent 也可以直接读日志整理整批失败。下边的评分要用最开始定好的标准逐题核对，汇总成成绩和错题清单。\n最右边是可视化对比，方便我们回看每道题的结果和经过，比较同一套题在不同版本里的表现。"
      ],
      "layout": "chapter-p4",
      "teaching": [],
      "source": "index.html#pbase",
      "seconds": 30,
      "topic": "7.3.1 搭评测体系与工具选型",
      "scriptTarget": [
        "P4-1-1"
      ],
      "refs": []
    },
    {
      "id": "P4-ptools",
      "title": "评测工具选型",
      "segment": "7.3 产品有第一版后，怎样有依据地迭代",
      "lead": "本地开源便于按业务定制，托管平台提供现成界面。本课用 Inspect AI 在本地跑评测，按题号和遍次回看运行结果。",
      "html": "<style>.p4-links{position:relative;margin-top:8px;font:17px/1.7 var(--p-body)}.p4-links a{display:block;margin:8px 0}.p4-links summary{cursor:pointer}body[data-mode=slides] .p4-links summary{padding-block:4px}body[data-mode=slides] .p4-link-list{position:absolute;bottom:100%;right:0;min-width:540px;z-index:50;background:#fffdf8;border:1px solid #a4b3a8;padding:16px 22px;max-height:300px;overflow:auto;box-shadow:0 4px 16px #0002}body[data-mode=scroll] .p4-link-list{padding:12px}body[data-mode=slides] .p4-links{position:absolute;top:var(--slide-materials-top);right:var(--slide-inline-padding);width:max-content;margin:0;z-index:20}body[data-mode=slides] .p4-visual~.p-refs:not(.source-note){position:absolute;top:var(--slide-materials-top);left:var(--slide-inline-padding);max-width:760px;margin:0}body[data-mode=scroll] .p4-art{min-width:650px}body[data-mode=scroll] .p4-visual{overflow-x:auto}@media(max-width:600px){.p4-links{font-size:16px}}</style><style>.p4-primary{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}.p4-primary a{display:inline-block;border:1px solid #91a496;border-radius:6px;background:#f8fcf5;padding:5px 13px;font:17px/1.5 var(--p-body);color:#315d4c;text-decoration:none}.p4-primary a:hover{background:#dceadd}body[data-mode=slides] .p4-primary{position:absolute;top:var(--slide-materials-top);left:var(--slide-inline-padding);max-width:890px;margin:0}</style><div class=\"p4-visual\"><style>.p4-art{width:100%;height:auto;display:block}.p4-art text{font-family:var(--p-body)}.p4-art .head{font-family:var(--p-title)}.p4-art .strong{font-weight:700}.p4-art .quiet{fill:var(--p-muted)}.p4-art .dw-paper{fill:#fffdf7;stroke:#243042;stroke-width:2}.p4-art .dw-rule{stroke:#c7c2b5;fill:none}.p4-art .mono{font-family:'Course Mono',monospace}</style><style>\n.p4-art .chalk{fill:none;stroke:var(--c);stroke-width:2.0;stroke-linecap:round;stroke-linejoin:round;filter:url(#p-rough)}\n.p4-art .wash{fill:var(--cl)}\n</style><div class=\"p4-art\"><style>.x-svg{display:block;width:100%;height:auto;overflow:visible}.x-svg text{font-family:var(--p-body);fill:var(--p-ink);font-size:20px}.x-svg .t{font-family:var(--p-title);font-size:26px;fill:var(--ct,#243042)}.x-svg .s{font-size:18px;fill:var(--p-muted)}.x-svg .m{font-family:'Course Mono',monospace;font-size:19px;fill:var(--ct,#243042)}.x-svg [data-role]>.n{fill:var(--cl);stroke:var(--c);stroke-width:2.5;filter:url(#p-rough)}.x-svg [data-role]>text{fill:var(--ct)}.x-svg .ring{fill:none;stroke:var(--c);stroke-width:2.5;stroke-dasharray:10 7;filter:url(#p-rough)}.x-svg .ln{fill:none;stroke:#243042;stroke-width:2.5;stroke-linecap:round}.x-svg .dash{stroke-dasharray:7 6}</style><svg class=\"x-svg\" viewBox=\"0 0 1168 350\" role=\"img\" aria-label=\"从便于本地定制到托管平台。Inspect AI 的本课实录显示逐条样本，Promptfoo 的真实界面比较多条 Prompt，LangSmith 的真实截图展示托管平台的指标热力图。\"><defs><marker id=\"P4-ptools-x-ar2\" viewBox=\"0 0 12 12\" refX=\"10\" refY=\"6\" markerWidth=\"8\" markerHeight=\"8\" orient=\"auto-start-reverse\"><path d=\"M1 1L11 6L1 11z\" fill=\"#243042\"/></marker></defs><text class=\"strong\" x=\"29\" y=\"32\" text-anchor=\"start\" style=\"font-size:23px\">本地开源 · 便于定制</text><text class=\"strong\" x=\"1139\" y=\"32\" text-anchor=\"end\" style=\"font-size:23px\">托管平台 · 开箱即用</text><path class=\"chalk\" data-role=\"ctx\" d=\"M28 53 Q341 51 579 54 T1140 53 M1128 45 L1140 53 L1129 62\"/><path class=\"chalk wash\" data-role=\"tool\" d=\"M200 49 Q205 41 212 47 Q219 53 212 61 Q207 65 200 59 Q196 55 200 49 Z\"/><text class=\"head\" x=\"207\" y=\"100\" text-anchor=\"middle\" style=\"font-size:30px\">Inspect AI</text><text class=\"strong\" x=\"207\" y=\"130\" text-anchor=\"middle\" style=\"font-size:22px;fill:#0B6B5F\">本课选用 · 逐条看样本</text><path class=\"chalk\" data-role=\"tool\" d=\"M26 148 Q207 143 390 147 L388 348 Q207 346 27 348 Z\"/><svg x=\"30\" y=\"150\" width=\"354\" height=\"196\" viewBox=\"0 330 696 388\" overflow=\"hidden\"><image href=\"slides/l7-4/materials/tool-inspect-ui.png\" width=\"2240\" height=\"1240\"/></svg><path class=\"chalk wash\" data-role=\"agent\" d=\"M577 49 Q582 41 589 47 Q596 53 589 61 Q584 65 577 59 Q573 55 577 49 Z\"/><text class=\"head\" x=\"584\" y=\"100\" text-anchor=\"middle\" style=\"font-size:30px\">Promptfoo</text><text class=\"quiet\" x=\"584\" y=\"130\" text-anchor=\"middle\" style=\"font-size:22px\">多 Prompt 结果对照</text><path class=\"chalk\" data-role=\"agent\" d=\"M403 148 Q584 143 767 147 L765 348 Q584 346 404 348 Z\"/><svg x=\"407\" y=\"150\" width=\"354\" height=\"196\" viewBox=\"249 322 874 487\" overflow=\"hidden\"><image href=\"slides/l7-4/materials/tool-promptfoo-ui.png\" width=\"1536\" height=\"934\"/></svg><path class=\"chalk wash\" data-role=\"ctx\" d=\"M954 49 Q959 41 966 47 Q973 53 966 61 Q961 65 954 59 Q950 55 954 49 Z\"/><text class=\"head\" x=\"961\" y=\"100\" text-anchor=\"middle\" style=\"font-size:30px\">LangSmith</text><text class=\"quiet\" x=\"961\" y=\"130\" text-anchor=\"middle\" style=\"font-size:22px\">指标热力图</text><path class=\"chalk\" data-role=\"ctx\" d=\"M780 148 Q961 143 1144 147 L1142 348 Q961 346 781 348 Z\"/><svg x=\"784\" y=\"150\" width=\"354\" height=\"196\" viewBox=\"891 102 736 411\" overflow=\"hidden\"><image href=\"slides/l7-4/materials/tool-langsmith-ui.png\" width=\"1633\" height=\"942\"/></svg></svg></div><style>\nbody[data-mode=slides] #P4-ptools .p4-primary {\n    display:grid;\n    grid-template-columns:repeat(3,minmax(0,1fr));\n    justify-items:center;\n    width:calc(100% - 2 * var(--slide-inline-padding));\n    max-width:none;\n    gap:0;\n}\nbody[data-mode=slides]:not(.camera-hidden) #P4-ptools .p4-primary { max-width:880px; }\n</style></div><nav class=\"p4-primary\" aria-label=\"本页讲解材料\"><a href=\"https://inspect.aisi.org.uk/\" target=\"_blank\" rel=\"noopener\">Inspect AI · 官方文档</a><a href=\"https://www.promptfoo.dev/docs/getting-started/\" target=\"_blank\" rel=\"noopener\">Promptfoo · 官方文档</a><a href=\"https://docs.langchain.com/langsmith/evaluation-quickstart\" target=\"_blank\" rel=\"noopener\">LangSmith · 官方文档</a></nav>",
      "steps": [
        "评测工具选型"
      ],
      "script": [
        "评测可以先接现成框架。上面这条线从便于在本地定制的开源工具，到可以直接用界面的托管平台。\n左边是 Inspect AI 的逐题样本清单。中间的 Promptfoo 把不同 Prompt 的结果并排对照。右边是 LangSmith 的指标热力图，LangSmith 和 Braintrust 都可以作为托管选项。\n这门课继续用 Inspect AI。\n左边截的是第 3 轮评测，我们可以按题号和遍次在界面里抽查，也能让 Coding Agent 读本地日志。接下来先看题和评分标准是怎么准备的。"
      ],
      "layout": "chapter-p4",
      "teaching": [],
      "source": "index.html#ptools",
      "seconds": 30,
      "topic": "7.3.1 搭评测体系与工具选型",
      "scriptTarget": [
        "P4-1-2"
      ],
      "refs": []
    },
    {
      "refs": [
        {
          "kind": "read",
          "group": "方法参考",
          "text": "Braintrust · What is an eval?",
          "url": "https://www.braintrust.dev/foundations/what-is-an-eval"
        },
        {
          "kind": "read",
          "group": "方法参考",
          "text": "Hamel · A Field Guide to Rapidly Improving AI Products",
          "url": "https://hamel.dev/blog/posts/field-guide/"
        }
      ],
      "id": "P4-pdataset",
      "title": "评测题目的三种来源",
      "segment": "7.3 产品有第一版后，怎样有依据地迭代",
      "lead": "通用能力可以复用公开题集，业务场景可以与 Agent 分步起草，再把试用和线上失败补进题集。三种来源可以合用。",
      "html": "<style>.p4-links{position:relative;margin-top:8px;font:17px/1.7 var(--p-body)}.p4-links a{display:block;margin:8px 0}.p4-links summary{cursor:pointer}body[data-mode=slides] .p4-links summary{padding-block:4px}body[data-mode=slides] .p4-link-list{position:absolute;bottom:100%;right:0;min-width:540px;z-index:50;background:#fffdf8;border:1px solid #a4b3a8;padding:16px 22px;max-height:300px;overflow:auto;box-shadow:0 4px 16px #0002}body[data-mode=scroll] .p4-link-list{padding:12px}body[data-mode=slides] .p4-links{position:absolute;top:var(--slide-materials-top);right:var(--slide-inline-padding);width:max-content;margin:0;z-index:20}body[data-mode=slides] .p4-visual~.p-refs:not(.source-note){position:absolute;top:var(--slide-materials-top);left:var(--slide-inline-padding);max-width:760px;margin:0}body[data-mode=scroll] .p4-art{min-width:650px}body[data-mode=scroll] .p4-visual{overflow-x:auto}@media(max-width:600px){.p4-links{font-size:16px}}</style><style>.p4-primary{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}.p4-primary a{display:inline-block;border:1px solid #91a496;border-radius:6px;background:#f8fcf5;padding:5px 13px;font:17px/1.5 var(--p-body);color:#315d4c;text-decoration:none}.p4-primary a:hover{background:#dceadd}body[data-mode=slides] .p4-primary{position:absolute;top:var(--slide-materials-top);left:var(--slide-inline-padding);max-width:890px;margin:0}</style><div class=\"p4-visual\"><style>.p4-art{width:100%;height:auto;display:block}.p4-art text{font-family:var(--p-body)}.p4-art .head{font-family:var(--p-title)}.p4-art .strong{font-weight:700}.p4-art .quiet{fill:var(--p-muted)}.p4-art .dw-paper{fill:#fffdf7;stroke:#243042;stroke-width:2}.p4-art .dw-rule{stroke:#c7c2b5;fill:none}.p4-art .mono{font-family:'Course Mono',monospace}</style><style>\n.p4-art .chalk{fill:none;stroke:var(--c);stroke-width:2.0;stroke-linecap:round;stroke-linejoin:round;filter:url(#p-rough)}\n.p4-art .wash{fill:var(--cl)}\n</style><div class=\"p4-art\"><style>.x-svg{display:block;width:100%;height:auto;overflow:visible}.x-svg text{font-family:var(--p-body);fill:var(--p-ink);font-size:20px}.x-svg .t{font-family:var(--p-title);font-size:26px;fill:var(--ct,#243042)}.x-svg .s{font-size:18px;fill:var(--p-muted)}.x-svg .m{font-family:'Course Mono',monospace;font-size:19px;fill:var(--ct,#243042)}.x-svg [data-role]>.n{fill:var(--cl);stroke:var(--c);stroke-width:2.5;filter:url(#p-rough)}.x-svg [data-role]>text{fill:var(--ct)}.x-svg .ring{fill:none;stroke:var(--c);stroke-width:2.5;stroke-dasharray:10 7;filter:url(#p-rough)}.x-svg .ln{fill:none;stroke:#243042;stroke-width:2.5;stroke-linecap:round}.x-svg .dash{stroke-dasharray:7 6}</style><svg class=\"x-svg\" viewBox=\"0 0 1168 374\" role=\"img\" aria-label=\"三类题目来源可以合用。冷启动可以复用公开题集测代码修复、问题转 SQL 或工具调用。业务题先定覆盖面，再由 Agent 结合实际库表起草、人核对。上线后可以重现真实问题或失败，再补入题集。\"><defs><marker id=\"P4-pdataset-x-ar3\" viewBox=\"0 0 12 12\" refX=\"10\" refY=\"6\" markerWidth=\"8\" markerHeight=\"8\" orient=\"auto-start-reverse\"><path d=\"M1 1L11 6L1 11z\" fill=\"#243042\"/></marker></defs><path class=\"chalk\" data-role=\"ctx\" d=\"M90 81 L92 28 L227 26 L257 50 L257 91 L116 93 L117 52 L227 50 L227 26\"/><path class=\"chalk\" data-role=\"ctx\" d=\"M98 88 L98 106 L267 109 L266 59 M139 69 Q179 67 216 68 M139 83 Q171 82 193 83\"/><text class=\"head\" x=\"178\" y=\"146\" text-anchor=\"middle\" style=\"font-size:33px\">复用公开题集</text><text class=\"quiet\" x=\"178\" y=\"180\" text-anchor=\"middle\" style=\"font-size:23px\">冷启动 · 测通用能力</text><text class=\"mono strong\" x=\"50\" y=\"215\" text-anchor=\"start\" style=\"font-size:21px\">SWE-bench</text><text class=\"\" x=\"193\" y=\"215\" text-anchor=\"start\" style=\"font-size:23px\">修代码</text><text class=\"mono strong\" x=\"50\" y=\"250\" text-anchor=\"start\" style=\"font-size:21px\">BIRD-SQL</text><text class=\"\" x=\"193\" y=\"250\" text-anchor=\"start\" style=\"font-size:23px\">问题转 SQL</text><text class=\"mono strong\" x=\"50\" y=\"285\" text-anchor=\"start\" style=\"font-size:21px\">BFCL</text><text class=\"\" x=\"193\" y=\"285\" text-anchor=\"start\" style=\"font-size:23px\">调工具</text><path class=\"chalk wash\" data-role=\"agent\" d=\"M512 35 L626 32 L650 55 L649 104 L511 105 Z M626 32 L627 57 L650 55\"/><path class=\"chalk\" data-role=\"agent\" d=\"M532 58 Q560 56 591 57 M532 80 Q551 77 566 78\"/><path class=\"chalk\" data-role=\"agent\" d=\"M566 88 L576 70 L645 24 L658 39 L589 86 Z M576 70 L589 86 M635 31 L648 45\"/><text class=\"head\" x=\"584\" y=\"146\" text-anchor=\"middle\" style=\"font-size:33px\">和 Agent 分步起草</text><text class=\"quiet\" x=\"584\" y=\"180\" text-anchor=\"middle\" style=\"font-size:23px\">业务首版 · 用实际库表</text><text class=\"strong\" x=\"584\" y=\"219\" text-anchor=\"middle\" style=\"font-size:25px\">定覆盖面</text><text class=\"\" x=\"584\" y=\"259\" text-anchor=\"middle\" style=\"font-size:24px\">Agent 起草 → 人核对</text><path class=\"chalk wash\" data-role=\"tool\" d=\"M916 34 Q985 29 1050 34 L1049 76 L992 78 L976 94 L976 77 L916 77 Z\"/><path class=\"chalk\" data-role=\"tool\" d=\"M936 53 Q977 50 1029 52 M936 66 Q969 63 1003 65\"/><path class=\"chalk\" data-role=\"tool\" d=\"M1057 79 Q1060 106 1017 109 M1027 99 L1017 109 L1030 114\"/><text class=\"head\" x=\"990\" y=\"146\" text-anchor=\"middle\" style=\"font-size:33px\">从真实使用补题</text><text class=\"quiet\" x=\"990\" y=\"180\" text-anchor=\"middle\" style=\"font-size:23px\">试用和上线后 · 补漏测场景</text><text class=\"strong\" x=\"990\" y=\"219\" text-anchor=\"middle\" style=\"font-size:25px\">试用问题 · 线上失败</text><text class=\"\" x=\"990\" y=\"259\" text-anchor=\"middle\" style=\"font-size:24px\">重现后写入题集</text><path class=\"chalk\" data-role=\"ctx\" d=\"M178 295 Q242 349 437 343 M424 333 L438 343 L425 351\"/><path class=\"chalk\" data-role=\"ctx\" d=\"M584 275 L585 311 M575 300 L585 311 L595 300\"/><path class=\"chalk\" data-role=\"ctx\" d=\"M990 277 Q923 348 730 343 M744 333 L729 343 L744 351\"/><text class=\"head\" x=\"584\" y=\"354\" text-anchor=\"middle\" style=\"font-size:35px\">汇入评测集</text></svg></div></div>",
      "steps": [
        "评测题目的三种来源"
      ],
      "script": [
        "搭好评测体系之后，下一步是建评测集。\n构建评测集通常有三种方式：\n从社区现成的公开评测集筛选。让 Agent 结合实际的库表起草，再由人把问法和答案核一遍。\n产品跑起来之后，把真实试用和线上踩过的坑持续补进题集里。\n这三种方式可以一起用。"
      ],
      "layout": "chapter-p4",
      "teaching": [],
      "source": "index.html#pdataset",
      "seconds": 30,
      "topic": "7.3.2 建评测集与跑初版基线",
      "scriptTarget": [
        "P4-2-1"
      ]
    },
    {
      "id": "P4-p01",
      "title": "评测集的质量标准",
      "segment": "7.3 产品有第一版后，怎样有依据地迭代",
      "lead": "题目要覆盖基础、组合与边界场景，问法要还原真实用户的口语表达、隐含条件和复杂逻辑，不要按库字段提前简化。标准答案要有依据，模糊口径由人确定，并提前拿明显对错的样例验证评分规则。",
      "html": "<style>.p4-links{position:relative;margin-top:8px;font:17px/1.7 var(--p-body)}.p4-links a{display:block;margin:8px 0}.p4-links summary{cursor:pointer}body[data-mode=slides] .p4-links summary{padding-block:4px}body[data-mode=slides] .p4-link-list{position:absolute;bottom:100%;right:0;min-width:540px;z-index:50;background:#fffdf8;border:1px solid #a4b3a8;padding:16px 22px;max-height:300px;overflow:auto;box-shadow:0 4px 16px #0002}body[data-mode=scroll] .p4-link-list{padding:12px}body[data-mode=slides] .p4-links{position:absolute;top:var(--slide-materials-top);right:var(--slide-inline-padding);width:max-content;margin:0;z-index:20}body[data-mode=slides] .p4-visual~.p-refs:not(.source-note){position:absolute;top:var(--slide-materials-top);left:var(--slide-inline-padding);max-width:760px;margin:0}body[data-mode=scroll] .p4-art{min-width:650px}body[data-mode=scroll] .p4-visual{overflow-x:auto}@media(max-width:600px){.p4-links{font-size:16px}}</style><style>.p4-primary{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}.p4-primary a{display:inline-block;border:1px solid #91a496;border-radius:6px;background:#f8fcf5;padding:5px 13px;font:17px/1.5 var(--p-body);color:#315d4c;text-decoration:none}.p4-primary a:hover{background:#dceadd}body[data-mode=slides] .p4-primary{position:absolute;top:var(--slide-materials-top);left:var(--slide-inline-padding);max-width:890px;margin:0}</style><div class=\"p4-visual\"><style>.p4-art{width:100%;height:auto;display:block}.p4-art text{font-family:var(--p-body)}.p4-art .head{font-family:var(--p-title)}.p4-art .strong{font-weight:700}.p4-art .quiet{fill:var(--p-muted)}.p4-art .dw-paper{fill:#fffdf7;stroke:#243042;stroke-width:2}.p4-art .dw-rule{stroke:#c7c2b5;fill:none}.p4-art .mono{font-family:'Course Mono',monospace}</style><div class=\"p4-art\"><style>.x-svg{display:block;width:100%;height:auto;overflow:visible}.x-svg text{font-family:var(--p-body);fill:var(--p-ink);font-size:20px}.x-svg .t{font-family:var(--p-title);font-size:26px;fill:var(--ct,#243042)}.x-svg .s{font-size:18px;fill:var(--p-muted)}.x-svg .m{font-family:'Course Mono',monospace;font-size:19px;fill:var(--ct,#243042)}.x-svg [data-role]>.n{fill:var(--cl);stroke:var(--c);stroke-width:2.5;filter:url(#p-rough)}.x-svg [data-role]>text{fill:var(--ct)}.x-svg .ring{fill:none;stroke:var(--c);stroke-width:2.5;stroke-dasharray:10 7;filter:url(#p-rough)}.x-svg .ln{fill:none;stroke:#243042;stroke-width:2.5;stroke-linecap:round}.x-svg .dash{stroke-dasharray:7 6}</style><svg class=\"x-svg\" viewBox=\"0 0 1168 350\" role=\"img\" aria-label=\"三个正反对照。题目分布要覆盖基础、组合与边界场景。真实问法不要按库字段写成规整问法，而要保留真实口语、隐含条件和复杂逻辑。明确判分依据，客观题用只读 SQL 核对真值，模糊口径由人定，先用明显对错的样例试评分器。\"><defs><marker id=\"P4-p01-x-ar4\" viewBox=\"0 0 12 12\" refX=\"10\" refY=\"6\" markerWidth=\"8\" markerHeight=\"8\" orient=\"auto-start-reverse\"><path d=\"M1 1L11 6L1 11z\" fill=\"#243042\"/></marker></defs><text class=\"strong quiet\" x=\"240\" y=\"35\" text-anchor=\"start\" style=\"font-size:24px\">常见误区</text><text class=\"strong\" x=\"654\" y=\"35\" text-anchor=\"start\" style=\"font-size:24px\">更好的做法</text><path d=\"M20 50 H1140\" fill=\"none\" stroke=\"#c7c2b5\" stroke-width=\"1.4\"/><path d=\"M20 143 H1140\" fill=\"none\" stroke=\"#c7c2b5\" stroke-width=\"1.4\"/><path d=\"M20 239 H1140\" fill=\"none\" stroke=\"#c7c2b5\" stroke-width=\"1.4\"/><text class=\"head\" x=\"26\" y=\"98\" text-anchor=\"start\" style=\"font-size:31px\">题目分布</text><text class=\"head\" x=\"26\" y=\"194\" text-anchor=\"start\" style=\"font-size:31px\">真实问法</text><text class=\"head\" x=\"26\" y=\"290\" text-anchor=\"start\" style=\"font-size:31px\">判分依据</text><text class=\"\" x=\"240\" y=\"90\" text-anchor=\"start\" style=\"font-size:25px\">全是简单单条件题</text><text class=\"quiet\" x=\"240\" y=\"125\" text-anchor=\"start\" style=\"font-size:21px\">测不到组合与能力边界</text><text class=\"strong\" x=\"654\" y=\"90\" text-anchor=\"start\" style=\"font-size:24px\">基础回归 · 多条件组合 · 边界与拒答</text><text class=\"quiet\" x=\"654\" y=\"125\" text-anchor=\"start\" style=\"font-size:21px\">含缺字段和超范围的题</text><text class=\"\" x=\"240\" y=\"186\" text-anchor=\"start\" style=\"font-size:25px\">按库字段写的规整问法</text><text class=\"quiet\" x=\"240\" y=\"222\" text-anchor=\"start\" style=\"font-size:21px\">抹平了表达与逻辑复杂度</text><text class=\"strong\" x=\"654\" y=\"186\" text-anchor=\"start\" style=\"font-size:24px\">保留真实口语 · 隐含条件 · 复杂逻辑</text><text class=\"quiet\" x=\"654\" y=\"222\" text-anchor=\"start\" style=\"font-size:21px\">按用户真实习惯提问，不替模型简化</text><text class=\"\" x=\"240\" y=\"282\" text-anchor=\"start\" style=\"font-size:25px\">让模型临场打分</text><text class=\"quiet\" x=\"240\" y=\"318\" text-anchor=\"start\" style=\"font-size:21px\">同一份回答可能判得不一样</text><text class=\"strong\" x=\"654\" y=\"282\" text-anchor=\"start\" style=\"font-size:24px\">只读 SQL 核对真值 · 人定模糊口径</text><text class=\"quiet\" x=\"654\" y=\"318\" text-anchor=\"start\" style=\"font-size:21px\">先用明显对错的样例试评分器</text></svg></div></div><nav class=\"p4-primary\" aria-label=\"本页讲解材料\"><a href=\"slides/l7-4/materials/evaluation.html\" target=\"_blank\" rel=\"noopener\">完整评测集（34 题）</a><a href=\"slides/l7-4/materials/ranking.html#overview\" target=\"_blank\" rel=\"noopener\">同一快照 SQL 核对</a><a href=\"replays/l7-dryrun/p4-r5-gaps-20261206/codex-replay.html#s0-smoke\" target=\"_blank\" rel=\"noopener\">Codex 对话实录 · 2 题冒烟接入</a></nav><details class=\"p4-links\"><summary>材料与操作入口</summary><div class=\"p4-link-list\"><a href=\"replays/l7-dryrun/p4-r5-gaps-20261206/codex-replay.html#s1-baseline\" target=\"_blank\" rel=\"noopener\">Codex 对话实录 · 34 题 × 3 遍基线</a></div></details>",
      "steps": [
        "评测集的质量标准"
      ],
      "script": [
        "题目可以从不同地方来，放进评测集前，我们用这三个标准检查一遍。\n题目分布需要是多维度的，基础的，复杂的问题都需要有。\n问题的表述要保留真实用户的口语习惯、隐含条件和复杂逻辑，不要提前替模型降低理解难度。\n判分依据要明确，能从库里查的用只读 SQL 核对，有歧义的由人定口径，不要让模型临场打分。"
      ],
      "layout": "chapter-p4",
      "teaching": [],
      "source": "index.html#p01",
      "seconds": 30,
      "topic": "7.3.2 建评测集与跑初版基线",
      "scriptTarget": [
        "P4-2-verify-page"
      ],
      "refs": []
    },
    {
      "id": "P4-pevalbuild",
      "title": "评测集构建的三方分工",
      "segment": "7.3 产品有第一版后，怎样有依据地迭代",
      "lead": "跟做使用本课学员快照和重新核对的 34 题",
      "html": "<style>.p4-links{position:relative;margin-top:8px;font:17px/1.7 var(--p-body)}.p4-links a{display:block;margin:8px 0}.p4-links summary{cursor:pointer}body[data-mode=slides] .p4-links summary{padding-block:4px}body[data-mode=slides] .p4-link-list{position:absolute;bottom:100%;right:0;min-width:540px;z-index:50;background:#fffdf8;border:1px solid #a4b3a8;padding:16px 22px;max-height:300px;overflow:auto;box-shadow:0 4px 16px #0002}body[data-mode=scroll] .p4-link-list{padding:12px}body[data-mode=slides] .p4-links{position:absolute;top:var(--slide-materials-top);right:var(--slide-inline-padding);width:max-content;margin:0;z-index:20}body[data-mode=slides] .p4-visual~.p-refs:not(.source-note){position:absolute;top:var(--slide-materials-top);left:var(--slide-inline-padding);max-width:760px;margin:0}body[data-mode=scroll] .p4-art{min-width:650px}body[data-mode=scroll] .p4-visual{overflow-x:auto}@media(max-width:600px){.p4-links{font-size:16px}}</style><style>.p4-primary{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}.p4-primary a{display:inline-block;border:1px solid #91a496;border-radius:6px;background:#f8fcf5;padding:5px 13px;font:17px/1.5 var(--p-body);color:#315d4c;text-decoration:none}.p4-primary a:hover{background:#dceadd}body[data-mode=slides] .p4-primary{position:absolute;top:var(--slide-materials-top);left:var(--slide-inline-padding);max-width:890px;margin:0}</style><div class=\"p4-visual\"><style>.p4-art{width:100%;height:auto;display:block}.p4-art text{font-family:var(--p-body)}.p4-art .head{font-family:var(--p-title)}.p4-art .strong{font-weight:700}.p4-art .quiet{fill:var(--p-muted)}.p4-art .dw-paper{fill:#fffdf7;stroke:#243042;stroke-width:2}.p4-art .dw-rule{stroke:#c7c2b5;fill:none}.p4-art .mono{font-family:'Course Mono',monospace}</style><style>\n.p4-art .chalk{fill:none;stroke:var(--c);stroke-width:2.0;stroke-linecap:round;stroke-linejoin:round;filter:url(#p-rough)}\n.p4-art .wash{fill:var(--cl)}\n</style><div class=\"p4-art\"><style>.x-svg{display:block;width:100%;height:auto;overflow:visible}.x-svg text{font-family:var(--p-body);fill:var(--p-ink);font-size:20px}.x-svg .t{font-family:var(--p-title);font-size:26px;fill:var(--ct,#243042)}.x-svg .s{font-size:18px;fill:var(--p-muted)}.x-svg .m{font-family:'Course Mono',monospace;font-size:19px;fill:var(--ct,#243042)}.x-svg [data-role]>.n{fill:var(--cl);stroke:var(--c);stroke-width:2.5;filter:url(#p-rough)}.x-svg [data-role]>text{fill:var(--ct)}.x-svg .ring{fill:none;stroke:var(--c);stroke-width:2.5;stroke-dasharray:10 7;filter:url(#p-rough)}.x-svg .ln{fill:none;stroke:#243042;stroke-width:2.5;stroke-linecap:round}.x-svg .dash{stroke-dasharray:7 6}</style><svg class=\"x-svg\" viewBox=\"0 0 1168 350\" role=\"img\" aria-label=\"Agent 起草源题和只读 SQL，人审核问法、答案依据和口径。make_evals.py 用固定数据快照生成不带 SQL 的 34 题评测集。批量试跑回报错题，人核对后回写源文件，再用同一脚本生成评测集。\"><defs><marker id=\"P4-pevalbuild-x-ar5\" viewBox=\"0 0 12 12\" refX=\"10\" refY=\"6\" markerWidth=\"8\" markerHeight=\"8\" orient=\"auto-start-reverse\"><path d=\"M1 1L11 6L1 11z\" fill=\"#243042\"/></marker></defs><path class=\"chalk\" data-role=\"ink\" d=\"M47 122 Q198 118 349 122 L348 218 Q198 222 47 218 Z\"/><text class=\"head\" x=\"198\" y=\"160\" text-anchor=\"middle\" style=\"font-size:28px\">Agent 起草 · 人工审核</text><text class=\"mono quiet\" x=\"198\" y=\"195\" text-anchor=\"middle\" style=\"font-size:23px\">evals/source.json</text><path class=\"chalk\" data-role=\"ink\" d=\"M433 122 Q584 118 735 122 L734 218 Q584 222 433 218 Z\"/><text class=\"head\" x=\"584\" y=\"160\" text-anchor=\"middle\" style=\"font-size:28px\">计算标准答案</text><text class=\"mono quiet\" x=\"584\" y=\"195\" text-anchor=\"middle\" style=\"font-size:23px\">make_evals.py</text><path class=\"chalk\" data-role=\"ink\" d=\"M819 122 Q970 118 1121 122 L1120 218 Q970 222 819 218 Z\"/><text class=\"head\" x=\"970\" y=\"160\" text-anchor=\"middle\" style=\"font-size:28px\">正式评测集 · 34 题</text><text class=\"mono quiet\" x=\"970\" y=\"195\" text-anchor=\"middle\" style=\"font-size:23px\">evals/queries.json</text><path class=\"chalk\" data-role=\"ink\" d=\"M363 171 Q385 167 420 171 M409 162 L421 171 L409 180\"/><path class=\"chalk\" data-role=\"ink\" d=\"M749 171 Q771 167 806 171 M795 162 L807 171 L795 180\"/><text class=\"quiet\" x=\"584\" y=\"72\" text-anchor=\"middle\" style=\"font-size:23px\">固定数据快照</text><path class=\"chalk\" data-role=\"ctx\" d=\"M584 87 L584 110 M575 102 L584 111 L593 102\"/><path class=\"chalk\" data-role=\"ctx\" d=\"M970 232 C968 275 938 282 898 282 L275 282 C223 282 197 267 198 232 M188 243 L198 231 L207 243\"/><text class=\"quiet\" x=\"584\" y=\"320\" text-anchor=\"middle\" style=\"font-size:25px\">试跑有口径争议，先由人确认</text><text class=\"quiet\" x=\"211\" y=\"256\" text-anchor=\"start\" style=\"font-size:21px\">回写重算</text></svg></div></div><nav class=\"p4-primary\" aria-label=\"本页讲解材料\"><a href=\"slides/l7-4/materials/local-eval.html\" target=\"_blank\" rel=\"noopener\">本地重跑 · 复制命令</a><a href=\"replays/l7-dryrun/p4-r5-gaps-20261206/codex-replay.html#s-eval-build\" target=\"_blank\" rel=\"noopener\">34 题评测集构建完整对话实录</a><a href=\"slides/l7-4/materials/evaluation.html\" target=\"_blank\" rel=\"noopener\">完整评测集（34 题）</a></nav>",
      "steps": [
        "评测集构建的三方分工"
      ],
      "script": [
        "这 34 道题是怎么准备的？我们分三步来看。想用这套题测自己的检索助手，可以点下方的“本地重跑”，里面有学员版的运行命令。\n先用强 Agent 负责起草题目和核对用的只读 SQL，我这里用的是 Claude。\n人来把关问法和答案是不是准确\n再由脚本在固定快照上算出标准答案，输出正式评测集。\n试跑发现口径有争议，再由人确认，回写源文件。\n具体的构建过程这里不做展开，我们把当时准备这套评测集的完整对话记录也一起给到大家，感兴趣可以对照这份记录进一步学习。"
      ],
      "layout": "chapter-p4",
      "teaching": [],
      "source": "index.html#pevalbuild",
      "seconds": 30,
      "topic": "7.3.2 建评测集与跑初版基线",
      "scriptTarget": [
        "P4-2-evalbuild"
      ],
      "refs": []
    },
    {
      "id": "P4-pevalscore",
      "title": "评测题型与评分规则",
      "segment": "7.3 产品有第一版后，怎样有依据地迭代",
      "lead": "34 题按场景归为三组，按题型采用六种评分规则。逐步切换时，右侧直接显示并高亮对应的原题。D01 核对名单与顺序，D35 对照事先写好的接受与拒绝值，D33 分别核对前五名和缺字段说明。",
      "html": "<style>.p4-links{position:relative;margin-top:8px;font:17px/1.7 var(--p-body)}.p4-links a{display:block;margin:8px 0}.p4-links summary{cursor:pointer}body[data-mode=slides] .p4-links summary{padding-block:4px}body[data-mode=slides] .p4-link-list{position:absolute;bottom:100%;right:0;min-width:540px;z-index:50;background:#fffdf8;border:1px solid #a4b3a8;padding:16px 22px;max-height:300px;overflow:auto;box-shadow:0 4px 16px #0002}body[data-mode=scroll] .p4-link-list{padding:12px}body[data-mode=slides] .p4-links{position:absolute;top:var(--slide-materials-top);right:var(--slide-inline-padding);width:max-content;margin:0;z-index:20}body[data-mode=slides] .p4-visual~.p-refs:not(.source-note){position:absolute;top:var(--slide-materials-top);left:var(--slide-inline-padding);max-width:760px;margin:0}body[data-mode=scroll] .p4-art{min-width:650px}body[data-mode=scroll] .p4-visual{overflow-x:auto}@media(max-width:600px){.p4-links{font-size:16px}}</style><style>.p4-primary{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}.p4-primary a{display:inline-block;border:1px solid #91a496;border-radius:6px;background:#f8fcf5;padding:5px 13px;font:17px/1.5 var(--p-body);color:#315d4c;text-decoration:none}.p4-primary a:hover{background:#dceadd}body[data-mode=slides] .p4-primary{position:absolute;top:var(--slide-materials-top);left:var(--slide-inline-padding);max-width:890px;margin:0}</style><div class=\"p4-visual\"><style>.p4-art{width:100%;height:auto;display:block}.p4-art text{font-family:var(--p-body)}.p4-art .head{font-family:var(--p-title)}.p4-art .strong{font-weight:700}.p4-art .quiet{fill:var(--p-muted)}.p4-art .dw-paper{fill:#fffdf7;stroke:#243042;stroke-width:2}.p4-art .dw-rule{stroke:#c7c2b5;fill:none}.p4-art .mono{font-family:'Course Mono',monospace}</style><style>\n.p4-art .chalk{fill:none;stroke:var(--c);stroke-width:2.0;stroke-linecap:round;stroke-linejoin:round;filter:url(#p-rough)}\n.p4-art .wash{fill:var(--cl)}\n</style><style>body[data-mode=scroll] .p4-art.p4-eval-scoring{min-width:0}</style><div class=\"p4-art p4-eval-scoring\"><style>\n.dw-reading-frames{display:none}body[data-mode=scroll] .dw-reading-frames{display:block}body[data-mode=scroll] .dw{display:none}\n.dw-reading-frames figure{margin:24px 0}.dw-reading-frames figcaption{font-weight:700;margin-bottom:12px}.dw-reading-frames svg{width:100%;overflow:hidden}\n.dw-reading-frames text{font-family:var(--p-body)}.dw-reading-frames .head{font-family:var(--p-title)}.dw-reading-frames .strong{font-weight:700}.dw-reading-frames .quiet{fill:var(--p-muted)}.dw-reading-frames .mono{font-family:'Course Mono',monospace}.dw-reading-frames .detail-line{fill:none;stroke:#8e95a2;stroke-width:2;stroke-dasharray:8 8}\n.dw-reading-frames .dw-paper{fill:#fffdf7;stroke:#243042;stroke-width:2}.dw-reading-frames .dw-rule{stroke:#c7c2b5;fill:none}\n.dw-query-jumps{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 20px}.dw-query-jumps button{font:inherit;padding:6px 12px;border:1px solid #8e95a2;background:#fffdf7;border-radius:5px}.dw-record{scroll-margin-top:70px}.dw{position:relative}.dw svg{overflow:hidden;width:100%;height:auto}.dw .x-off{display:none}\n.dw text{font-family:var(--p-body)}.dw .t,.dw .head{font-family:var(--p-title);font-weight:400}\n.dw .t{font-size:26px}.dw .s{font-size:19px}.dw .mono{font-family:'Course Mono',monospace}\n.dw .quiet{fill:var(--p-muted)}.dw .strong{font-weight:700}.dw-static .x-full-btn{display:none}\n.dw .dw-paper{fill:#fffdf7;stroke:var(--c,#243042);stroke-width:2;filter:url(#p-rough)}\n.dw .dw-rule{fill:none;stroke:#c7c2b5;stroke-width:1.5}.dw .dw-action{fill:none;stroke:#243042;stroke-width:2.5;stroke-linecap:round}\n.dw [data-tf],.dw [data-cams]{transform-box:view-box;transform-origin:0 0}\n.dw.x-ready [data-tf]{transition:transform .7s ease}\n.dw-board{overflow:hidden}.dw-board .x-off{display:inline;opacity:0;pointer-events:none}\n.dw-board.x-ready [data-on]{transition:opacity .35s ease,transform .8s ease}\n.dw-board.x-ready [data-cams]{transition:transform .8s ease,opacity .35s ease}\n.dw-board .detail-line{fill:none;stroke:#8e95a2;stroke-width:2;stroke-dasharray:8 8}\n.flow-focus [data-flow-part]{opacity:.22}.flow-focus [data-flow-part=\"model-return\"],.flow-focus [data-flow-part=\"answer-exit\"],.flow-focus [data-flow-part=\"understand\"],.flow-focus [data-flow-part=\"check\"],.flow-focus [data-flow-part=\"answer\"]{opacity:1}\n.dw-read{display:none}body[data-mode=scroll] .dw-read{display:block;font-size:20px;line-height:1.8}\n:is(.dw,.dw-reading-frames) .dw-record-body{font:21px/1.4 'Course Sans',sans-serif;box-sizing:border-box;color:#243042}\n:is(.dw,.dw-reading-frames) .dw-record-body code{font:20px/1.4 'Course Mono',monospace;overflow-wrap:anywhere}\n:is(.dw,.dw-reading-frames) .dw-record-body .field{display:grid;grid-template-columns:172px 1fr;gap:14px;border-bottom:1px solid #dcd8cc;padding:4px 0}\n:is(.dw,.dw-reading-frames) .dw-record-body .key{overflow-wrap:anywhere;color:#737a86;font:18px/1.65 'Course Mono',monospace}\n:is(.dw,.dw-reading-frames) .dw-record-body .focus{background:#fff1bf}:is(.dw,.dw-reading-frames) .dw-record-body .answer{font-size:30px;font-weight:700}\n:is(.dw,.dw-reading-frames) .dw-record-body ol{margin:3px 0;padding-left:28px}:is(.dw,.dw-reading-frames) .dw-record-body li{padding:3px 0}\n:is(.dw,.dw-reading-frames) .dw-record-body p{margin:0}:is(.dw,.dw-reading-frames) .dw-record-body .annotated{grid-template-columns:125px 620px 1fr;gap:18px}:is(.dw,.dw-reading-frames) .dw-record-body .anno{border-left:2px solid #8e95a2;padding-left:22px;font-size:23px;font-weight:700;align-self:center}:is(.dw,.dw-reading-frames) .dw-record-body .answer-value{font-size:32px;font-weight:700}:is(.dw,.dw-reading-frames) .dw-record-body .small{font-size:18px;color:#606978}\n.dw-eval-records>summary{position:absolute;right:0;bottom:0}.dw-record>summary{display:block;white-space:normal;font-size:20px;padding:8px}\n.dw-record pre{font:20px/1.6 'Course Mono',monospace;white-space:pre-wrap;overflow-wrap:anywhere;max-width:100%}\nbody[data-mode=scroll] .dw-eval-records>summary{position:static}\n@media(prefers-reduced-motion:reduce){.dw.x-ready [data-on],.dw.x-ready [data-tf],.dw.x-ready [data-cams]{transition:none!important}}\n</style><div class=\"x-canvas dw dw-static\"><style>.x-svg{display:block;width:100%;height:auto;overflow:visible}.x-svg text{font-family:var(--p-body);fill:var(--p-ink);font-size:20px}.x-svg .t{font-family:var(--p-title);font-size:26px;fill:var(--ct,#243042)}.x-svg .s{font-size:18px;fill:var(--p-muted)}.x-svg .m{font-family:'Course Mono',monospace;font-size:19px;fill:var(--ct,#243042)}.x-svg [data-role]>.n{fill:var(--cl);stroke:var(--c);stroke-width:2.5;filter:url(#p-rough)}.x-svg [data-role]>text{fill:var(--ct)}.x-svg .ring{fill:none;stroke:var(--c);stroke-width:2.5;stroke-dasharray:10 7;filter:url(#p-rough)}.x-svg .ln{fill:none;stroke:#243042;stroke-width:2.5;stroke-linecap:round}.x-svg .dash{stroke-dasharray:7 6}</style><svg class=\"x-svg\" viewBox=\"0 0 1168 368\" role=\"img\" aria-label=\"展开三类题目的评分规则，同屏查看并高亮评测集中的真实原文 D01、D35 和 D33。\"><defs><marker id=\"P4-pevalscore-x-ar6\" viewBox=\"0 0 12 12\" refX=\"10\" refY=\"6\" markerWidth=\"8\" markerHeight=\"8\" orient=\"auto-start-reverse\"><path d=\"M1 1L11 6L1 11z\" fill=\"#243042\"/></marker></defs><g data-on=\"0-0\"><path class=\"chalk wash\" data-role=\"tool\" d=\"M20 11 Q225 6 448 11 L448 215 Q230 221 20 217 Z\"/><text class=\"head\" x=\"43\" y=\"51\" text-anchor=\"start\" style=\"font-size:32px\">基础查询与统计</text><text class=\"strong quiet\" x=\"43\" y=\"84\" text-anchor=\"start\" style=\"font-size:24px\">前两组共 31 道客观题</text><path d=\"M42 97 Q207 99 425 97\" stroke=\"#8eb5ac\" stroke-width=\"2\" fill=\"none\"/><text class=\"\" x=\"43\" y=\"128\" text-anchor=\"start\" style=\"font-size:25px\">ranked 7 题 · 名单与顺序</text><text class=\"\" x=\"43\" y=\"166\" text-anchor=\"start\" style=\"font-size:25px\">set 12 题 · 集合成员</text><text class=\"\" x=\"43\" y=\"204\" text-anchor=\"start\" style=\"font-size:25px\">value 12 题 · 数值命中</text><text class=\"quiet\" x=\"43\" y=\"268\" text-anchor=\"start\" style=\"font-size:25px\">语义理解与容错</text><path class=\"chalk\" data-role=\"ctx\" d=\"M20 284 Q235 282 446 284\"/><text class=\"quiet\" x=\"43\" y=\"336\" text-anchor=\"start\" style=\"font-size:25px\">边界与拒答</text><path class=\"chalk\" data-role=\"ctx\" d=\"M20 352 Q235 350 446 352\"/><path class=\"chalk wash\" data-role=\"ctx\" d=\"M474 10 Q775 6 1152 10 L1151 360 Q812 364 474 360 Z\"/><text class=\"mono strong\" x=\"492\" y=\"32\" text-anchor=\"start\" style=\"font-size:21px\">queries.json · D01 · ranked</text><text class=\"strong\" x=\"1134\" y=\"32\" text-anchor=\"end\" style=\"font-size:21px\">打开完整题集 ↗</text><foreignObject x=\"476\" y=\"43\" width=\"674\" height=\"315\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"position:relative;width:100%;height:100%;overflow:hidden;\"><iframe src=\"slides/l7-4/materials/evaluation.html?embed=1#D01-raw\" title=\"queries.json · D01 · ranked\" style=\"width:100%;height:100%;border:0;display:block;background:#fffdf9;\"></iframe></div></foreignObject><a href=\"slides/l7-4/materials/evaluation.html#overview\" target=\"_blank\" rel=\"noopener\" data-no-image-preview=\"true\" aria-label=\"打开完整评测集\"><rect x=\"474\" y=\"8\" width=\"678\" height=\"35\" fill=\"transparent\" style=\"cursor:pointer\"/></a></g><g data-on=\"1-1\"><text class=\"quiet\" x=\"43\" y=\"46\" text-anchor=\"start\" style=\"font-size:25px\">基础查询与统计</text><path class=\"chalk\" data-role=\"ctx\" d=\"M20 62 Q235 60 446 62\"/><path class=\"chalk wash\" data-role=\"tool\" d=\"M20 79 Q225 74 448 79 L448 283 Q230 289 20 285 Z\"/><text class=\"head\" x=\"43\" y=\"119\" text-anchor=\"start\" style=\"font-size:32px\">语义理解与容错</text><text class=\"strong quiet\" x=\"43\" y=\"152\" text-anchor=\"start\" style=\"font-size:24px\">同样由代码评分，提前写清口径</text><path d=\"M42 165 Q207 167 425 165\" stroke=\"#8eb5ac\" stroke-width=\"2\" fill=\"none\"/><text class=\"\" x=\"43\" y=\"196\" text-anchor=\"start\" style=\"font-size:25px\">原问把“宇树”写成“宇数”</text><text class=\"\" x=\"43\" y=\"234\" text-anchor=\"start\" style=\"font-size:25px\">accept  116 / 117</text><text class=\"\" x=\"43\" y=\"272\" text-anchor=\"start\" style=\"font-size:25px\">reject  121</text><text class=\"quiet\" x=\"43\" y=\"336\" text-anchor=\"start\" style=\"font-size:25px\">边界与拒答</text><path class=\"chalk\" data-role=\"ctx\" d=\"M20 352 Q235 350 446 352\"/><path class=\"chalk wash\" data-role=\"ctx\" d=\"M474 10 Q775 6 1152 10 L1151 360 Q812 364 474 360 Z\"/><text class=\"mono strong\" x=\"492\" y=\"32\" text-anchor=\"start\" style=\"font-size:21px\">queries.json · D35 · value</text><text class=\"strong\" x=\"1134\" y=\"32\" text-anchor=\"end\" style=\"font-size:21px\">打开完整题集 ↗</text><foreignObject x=\"476\" y=\"43\" width=\"674\" height=\"315\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"position:relative;width:100%;height:100%;overflow:hidden;\"><iframe src=\"slides/l7-4/materials/evaluation.html?embed=1#D35-raw\" title=\"queries.json · D35 · value\" style=\"width:100%;height:100%;border:0;display:block;background:#fffdf9;\"></iframe></div></foreignObject><a href=\"slides/l7-4/materials/evaluation.html#overview\" target=\"_blank\" rel=\"noopener\" data-no-image-preview=\"true\" aria-label=\"打开完整评测集\"><rect x=\"474\" y=\"8\" width=\"678\" height=\"35\" fill=\"transparent\" style=\"cursor:pointer\"/></a></g><g data-on=\"2-2\"><text class=\"quiet\" x=\"43\" y=\"46\" text-anchor=\"start\" style=\"font-size:25px\">基础查询与统计</text><path class=\"chalk\" data-role=\"ctx\" d=\"M20 62 Q235 60 446 62\"/><text class=\"quiet\" x=\"43\" y=\"114\" text-anchor=\"start\" style=\"font-size:25px\">语义理解与容错</text><path class=\"chalk\" data-role=\"ctx\" d=\"M20 130 Q235 128 446 130\"/><path class=\"chalk wash\" data-role=\"tool\" d=\"M20 147 Q225 142 448 147 L448 351 Q230 357 20 353 Z\"/><text class=\"head\" x=\"43\" y=\"187\" text-anchor=\"start\" style=\"font-size:32px\">边界与拒答</text><text class=\"strong quiet\" x=\"43\" y=\"220\" text-anchor=\"start\" style=\"font-size:24px\">共 3 道题 · 代码与人工分工</text><path d=\"M42 233 Q207 235 425 233\" stroke=\"#8eb5ac\" stroke-width=\"2\" fill=\"none\"/><text class=\"\" x=\"43\" y=\"264\" text-anchor=\"start\" style=\"font-size:25px\">超范围 · 代码查拒答状态</text><text class=\"\" x=\"43\" y=\"302\" text-anchor=\"start\" style=\"font-size:25px\">部分能答 · 代码核排名，人核缺项</text><text class=\"\" x=\"43\" y=\"340\" text-anchor=\"start\" style=\"font-size:25px\">主观推荐 · 人核推荐依据</text><path class=\"chalk wash\" data-role=\"ctx\" d=\"M474 10 Q775 6 1152 10 L1151 360 Q812 364 474 360 Z\"/><text class=\"mono strong\" x=\"492\" y=\"32\" text-anchor=\"start\" style=\"font-size:21px\">queries.json · D33 · partial</text><text class=\"strong\" x=\"1134\" y=\"32\" text-anchor=\"end\" style=\"font-size:21px\">打开完整题集 ↗</text><foreignObject x=\"476\" y=\"43\" width=\"674\" height=\"315\"><div xmlns=\"http://www.w3.org/1999/xhtml\" style=\"position:relative;width:100%;height:100%;overflow:hidden;\"><iframe src=\"slides/l7-4/materials/evaluation.html?embed=1#D33-raw\" title=\"queries.json · D33 · partial\" style=\"width:100%;height:100%;border:0;display:block;background:#fffdf9;\"></iframe></div></foreignObject><a href=\"slides/l7-4/materials/evaluation.html#overview\" target=\"_blank\" rel=\"noopener\" data-no-image-preview=\"true\" aria-label=\"打开完整评测集\"><rect x=\"474\" y=\"8\" width=\"678\" height=\"35\" fill=\"transparent\" style=\"cursor:pointer\"/></a></g></svg></div></div></div><nav class=\"p4-primary\" aria-label=\"本页讲解材料\"><a href=\"slides/l7-4/materials/evaluation.html#overview\" target=\"_blank\" rel=\"noopener\">完整评测集</a><a href=\"slides/l7-4/materials/evaluation.html#D01-raw\" target=\"_blank\" rel=\"noopener\">D01 排名</a><a href=\"slides/l7-4/materials/evaluation.html#D35-raw\" target=\"_blank\" rel=\"noopener\">D35 容错</a><a href=\"slides/l7-4/materials/evaluation.html#D33-raw\" target=\"_blank\" rel=\"noopener\">D33 部分能答</a><a href=\"slides/l7-4/materials/ranking.html#overview\" target=\"_blank\" rel=\"noopener\">D01 SQL 核对</a></nav><details class=\"p4-links\"><summary>材料与操作入口</summary><div class=\"p4-link-list\"><a href=\"slides/l7-4/materials/evaluation.html\" target=\"_blank\" rel=\"noopener\">完整评测集原文（34 题）</a></div></details>",
      "steps": [
        "类 1 · 基础查询与统计（示例 D01）",
        "类 2 · 语义理解与容错（示例 D35）",
        "类 3 · 边界与拒答（示例 D33）"
      ],
      "script": [
        "这套评测集共 34 题，按场景细分成 14 个类别，归总起来就是左边三大块：基础查询与统计、语义理解与容错，以及边界与拒答。\n前两块共 31 题都是客观题，评分器直接读产品输出的结构化字段，分别核对排名、集合或数值。\n像右边这道 D01，问下载量最高的 5 个数据集，属于排名题——代码核对时既要名单一致，顺序也不能乱。",
        "“语义理解与容错”虽然也是走代码打分，但真实数据里常常不是非黑即白。\n例如这道题，按机器人型号字段查，宇树的数据集有 116 个。还有一个没填型号，但名称和标签都指向宇树，计入就是 117 个。如果把 4 个星海图 R1Pro 的数据集也算进去，就会得到 121，这个结果要判错。\n所以我们在评分标准里提前写清，116 和 117 都接受，121 明确拒绝。",
        "第三类主要是超范围拒答、部分能答和主观推荐的题型\n例如这道，问下载量前 5 的数据集各有多少 GB。\n库里其实没有 GB 这个字段，但下载量前 5 能查出来，所以也不能直接拒答。\n所以我们把打分拆成两半：能查到的前 5 名交给代码核对，有没有如实说明“缺 GB”留给人读原文核对。"
      ],
      "layout": "chapter-p4",
      "teaching": [],
      "source": "index.html#pevalscore",
      "seconds": 90,
      "topic": "7.3.2 建评测集与跑初版基线",
      "scriptTarget": [
        "P4-2-score-1",
        "P4-2-score-2",
        "P4-2-score-3"
      ],
      "refs": []
    },
    {
      "id": "P4-panalysis",
      "title": "评测基线与单题排查",
      "segment": "7.3 产品有第一版后，怎样有依据地迭代",
      "lead": "跟做时在 start.py 所在目录运行评测。学员版使用 350 个数据集，历史回放使用 370 个。",
      "html": "<style>.p4-links{position:relative;margin-top:8px;font:17px/1.7 var(--p-body)}.p4-links a{display:block;margin:8px 0}.p4-links summary{cursor:pointer}body[data-mode=slides] .p4-links summary{padding-block:4px}body[data-mode=slides] .p4-link-list{position:absolute;bottom:100%;right:0;min-width:540px;z-index:50;background:#fffdf8;border:1px solid #a4b3a8;padding:16px 22px;max-height:300px;overflow:auto;box-shadow:0 4px 16px #0002}body[data-mode=scroll] .p4-link-list{padding:12px}body[data-mode=slides] .p4-links{position:absolute;top:var(--slide-materials-top);right:var(--slide-inline-padding);width:max-content;margin:0;z-index:20}body[data-mode=slides] .p4-visual~.p-refs:not(.source-note){position:absolute;top:var(--slide-materials-top);left:var(--slide-inline-padding);max-width:760px;margin:0}body[data-mode=scroll] .p4-art{min-width:650px}body[data-mode=scroll] .p4-visual{overflow-x:auto}@media(max-width:600px){.p4-links{font-size:16px}}</style><style>.p4-primary{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}.p4-primary a{display:inline-block;border:1px solid #91a496;border-radius:6px;background:#f8fcf5;padding:5px 13px;font:17px/1.5 var(--p-body);color:#315d4c;text-decoration:none}.p4-primary a:hover{background:#dceadd}body[data-mode=slides] .p4-primary{position:absolute;top:var(--slide-materials-top);left:var(--slide-inline-padding);max-width:890px;margin:0}</style><div class=\"p4-visual\"><style>.p4-art{width:100%;height:auto;display:block}.p4-art text{font-family:var(--p-body)}.p4-art .head{font-family:var(--p-title)}.p4-art .strong{font-weight:700}.p4-art .quiet{fill:var(--p-muted)}.p4-art .dw-paper{fill:#fffdf7;stroke:#243042;stroke-width:2}.p4-art .dw-rule{stroke:#c7c2b5;fill:none}.p4-art .mono{font-family:'Course Mono',monospace}</style><style>\n.p4-art .chalk{fill:none;stroke:var(--c);stroke-width:2.0;stroke-linecap:round;stroke-linejoin:round;filter:url(#p-rough)}\n.p4-art .wash{fill:var(--cl)}\n</style><style>.p4-art text.eval-command{font-family:monospace;fill:#235b46;user-select:all;cursor:text}</style><div class=\"p4-art\"><style>\n.dw-reading-frames{display:none}body[data-mode=scroll] .dw-reading-frames{display:block}body[data-mode=scroll] .dw{display:none}\n.dw-reading-frames figure{margin:24px 0}.dw-reading-frames figcaption{font-weight:700;margin-bottom:12px}.dw-reading-frames svg{width:100%;overflow:hidden}\n.dw-reading-frames text{font-family:var(--p-body)}.dw-reading-frames .head{font-family:var(--p-title)}.dw-reading-frames .strong{font-weight:700}.dw-reading-frames .quiet{fill:var(--p-muted)}.dw-reading-frames .mono{font-family:'Course Mono',monospace}.dw-reading-frames .detail-line{fill:none;stroke:#8e95a2;stroke-width:2;stroke-dasharray:8 8}\n.dw-reading-frames .dw-paper{fill:#fffdf7;stroke:#243042;stroke-width:2}.dw-reading-frames .dw-rule{stroke:#c7c2b5;fill:none}\n.dw-query-jumps{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 20px}.dw-query-jumps button{font:inherit;padding:6px 12px;border:1px solid #8e95a2;background:#fffdf7;border-radius:5px}.dw-record{scroll-margin-top:70px}.dw{position:relative}.dw svg{overflow:hidden;width:100%;height:auto}.dw .x-off{display:none}\n.dw text{font-family:var(--p-body)}.dw .t,.dw .head{font-family:var(--p-title);font-weight:400}\n.dw .t{font-size:26px}.dw .s{font-size:19px}.dw .mono{font-family:'Course Mono',monospace}\n.dw .quiet{fill:var(--p-muted)}.dw .strong{font-weight:700}.dw-static .x-full-btn{display:none}\n.dw .dw-paper{fill:#fffdf7;stroke:var(--c,#243042);stroke-width:2;filter:url(#p-rough)}\n.dw .dw-rule{fill:none;stroke:#c7c2b5;stroke-width:1.5}.dw .dw-action{fill:none;stroke:#243042;stroke-width:2.5;stroke-linecap:round}\n.dw [data-tf],.dw [data-cams]{transform-box:view-box;transform-origin:0 0}\n.dw.x-ready [data-tf]{transition:transform .7s ease}\n.dw-board{overflow:hidden}.dw-board .x-off{display:inline;opacity:0;pointer-events:none}\n.dw-board.x-ready [data-on]{transition:opacity .35s ease,transform .8s ease}\n.dw-board.x-ready [data-cams]{transition:transform .8s ease,opacity .35s ease}\n.dw-board .detail-line{fill:none;stroke:#8e95a2;stroke-width:2;stroke-dasharray:8 8}\n.flow-focus [data-flow-part]{opacity:.22}.flow-focus [data-flow-part=\"model-return\"],.flow-focus [data-flow-part=\"answer-exit\"],.flow-focus [data-flow-part=\"understand\"],.flow-focus [data-flow-part=\"check\"],.flow-focus [data-flow-part=\"answer\"]{opacity:1}\n.dw-read{display:none}body[data-mode=scroll] .dw-read{display:block;font-size:20px;line-height:1.8}\n:is(.dw,.dw-reading-frames) .dw-record-body{font:21px/1.4 'Course Sans',sans-serif;box-sizing:border-box;color:#243042}\n:is(.dw,.dw-reading-frames) .dw-record-body code{font:20px/1.4 'Course Mono',monospace;overflow-wrap:anywhere}\n:is(.dw,.dw-reading-frames) .dw-record-body .field{display:grid;grid-template-columns:172px 1fr;gap:14px;border-bottom:1px solid #dcd8cc;padding:4px 0}\n:is(.dw,.dw-reading-frames) .dw-record-body .key{overflow-wrap:anywhere;color:#737a86;font:18px/1.65 'Course Mono',monospace}\n:is(.dw,.dw-reading-frames) .dw-record-body .focus{background:#fff1bf}:is(.dw,.dw-reading-frames) .dw-record-body .answer{font-size:30px;font-weight:700}\n:is(.dw,.dw-reading-frames) .dw-record-body ol{margin:3px 0;padding-left:28px}:is(.dw,.dw-reading-frames) .dw-record-body li{padding:3px 0}\n:is(.dw,.dw-reading-frames) .dw-record-body p{margin:0}:is(.dw,.dw-reading-frames) .dw-record-body .annotated{grid-template-columns:125px 620px 1fr;gap:18px}:is(.dw,.dw-reading-frames) .dw-record-body .anno{border-left:2px solid #8e95a2;padding-left:22px;font-size:23px;font-weight:700;align-self:center}:is(.dw,.dw-reading-frames) .dw-record-body .answer-value{font-size:32px;font-weight:700}:is(.dw,.dw-reading-frames) .dw-record-body .small{font-size:18px;color:#606978}\n.dw-eval-records>summary{position:absolute;right:0;bottom:0}.dw-record>summary{display:block;white-space:normal;font-size:20px;padding:8px}\n.dw-record pre{font:20px/1.6 'Course Mono',monospace;white-space:pre-wrap;overflow-wrap:anywhere;max-width:100%}\nbody[data-mode=scroll] .dw-eval-records>summary{position:static}\n@media(prefers-reduced-motion:reduce){.dw.x-ready [data-on],.dw.x-ready [data-tf],.dw.x-ready [data-cams]{transition:none!important}}\n</style><div class=\"x-canvas dw dw-static p4-art\"><style>.x-svg{display:block;width:100%;height:auto;overflow:visible}.x-svg text{font-family:var(--p-body);fill:var(--p-ink);font-size:20px}.x-svg .t{font-family:var(--p-title);font-size:26px;fill:var(--ct,#243042)}.x-svg .s{font-size:18px;fill:var(--p-muted)}.x-svg .m{font-family:'Course Mono',monospace;font-size:19px;fill:var(--ct,#243042)}.x-svg [data-role]>.n{fill:var(--cl);stroke:var(--c);stroke-width:2.5;filter:url(#p-rough)}.x-svg [data-role]>text{fill:var(--ct)}.x-svg .ring{fill:none;stroke:var(--c);stroke-width:2.5;stroke-dasharray:10 7;filter:url(#p-rough)}.x-svg .ln{fill:none;stroke:#243042;stroke-width:2.5;stroke-linecap:round}.x-svg .dash{stroke-dasharray:7 6}</style><svg class=\"x-svg\" viewBox=\"0 0 1168 305\" role=\"img\" aria-label=\"先用两题检查原始日志里的请求、评分、轨迹和运行成本，再固定条件跑整批基线，保留整批报告和逐次轨迹。用另一批评测实录演示排查，先只读归类并核对失败次数和受影响题数，再回到 D14 的原始评分和同次轨迹，日志缺少细节时补做离线对照。\"><defs><marker id=\"P4-panalysis-x-ar7\" viewBox=\"0 0 12 12\" refX=\"10\" refY=\"6\" markerWidth=\"8\" markerHeight=\"8\" orient=\"auto-start-reverse\"><path d=\"M1 1L11 6L1 11z\" fill=\"#243042\"/></marker></defs><g transform=\"translate(0 -50)\"><path class=\"chalk\" data-role=\"ink\" d=\"M275 115 H307 M298 107 L308 115 L298 123 M558 115 H608 M599 107 L609 115 L599 123 M860 115 H892 M883 107 L893 115 L883 123\"/><g data-on=\"0-0\"><path class=\"chalk wash\" data-role=\"tool\" d=\"M34 87 Q150 83 266 87 L266 144 Q150 148 34 144 Z\"/><text class=\"head\" x=\"150\" y=\"125\" text-anchor=\"middle\" style=\"font-size:29px\">两题冒烟</text><path class=\"chalk\" data-role=\"ctx\" d=\"M317 87 Q433 83 549 87 L549 144 Q433 148 317 144 Z\"/><text class=\"head\" x=\"433\" y=\"125\" text-anchor=\"middle\" style=\"font-size:29px\">整批跑基线</text><path class=\"chalk\" data-role=\"ctx\" d=\"M619 87 Q735 83 851 87 L851 144 Q735 148 619 144 Z\"/><text class=\"head\" x=\"735\" y=\"125\" text-anchor=\"middle\" style=\"font-size:29px\">归类失败</text><path class=\"chalk\" data-role=\"ctx\" d=\"M902 87 Q1018 83 1134 87 L1134 144 Q1018 148 902 144 Z\"/><text class=\"head\" x=\"1018\" y=\"125\" text-anchor=\"middle\" style=\"font-size:29px\">追单题轨迹</text><text class=\"strong\" x=\"584\" y=\"173\" text-anchor=\"middle\" style=\"font-size:23px\">--model none 表示 Inspect 不直接调用模型。检索助手仍会调用模型，产生费用</text><rect x=\"34\" y=\"183\" width=\"1100\" height=\"151\" rx=\"9\" fill=\"#faf8f1\" stroke=\"#d4cfc3\" stroke-width=\"1.5\"/><text class=\"eval-command\" x=\"305\" y=\"224\" text-anchor=\"middle\" style=\"font-size:26px\">uv run lerobot_eval.py smoke</text><text class=\"quiet\" x=\"584\" y=\"224\" text-anchor=\"middle\" style=\"font-size:28px\">→</text><text class=\"eval-command\" x=\"865\" y=\"224\" text-anchor=\"middle\" style=\"font-size:26px\">uv run lerobot_eval.py view</text><path d=\"M304 252 V318 M584 252 V318 M864 252 V318\" stroke=\"#c7c2b5\" stroke-width=\"2\" fill=\"none\"/><text class=\"strong\" x=\"164\" y=\"270\" text-anchor=\"middle\" style=\"font-size:29px\">请求链路</text><text class=\"quiet\" x=\"164\" y=\"310\" text-anchor=\"middle\" style=\"font-size:23px\">模型与数据快照</text><text class=\"strong\" x=\"444\" y=\"270\" text-anchor=\"middle\" style=\"font-size:29px\">评分结果</text><text class=\"quiet\" x=\"444\" y=\"310\" text-anchor=\"middle\" style=\"font-size:23px\">评分规则与理由</text><text class=\"strong\" x=\"724\" y=\"270\" text-anchor=\"middle\" style=\"font-size:29px\">运行轨迹</text><text class=\"quiet\" x=\"724\" y=\"310\" text-anchor=\"middle\" style=\"font-size:23px\">输入、调用和输出</text><text class=\"strong\" x=\"1004\" y=\"270\" text-anchor=\"middle\" style=\"font-size:29px\">运行成本</text><text class=\"quiet\" x=\"1004\" y=\"310\" text-anchor=\"middle\" style=\"font-size:23px\">耗时与调用量</text></g><g data-on=\"1-1\"><path class=\"chalk\" data-role=\"ctx\" d=\"M34 87 Q150 83 266 87 L266 144 Q150 148 34 144 Z\"/><text class=\"head\" x=\"150\" y=\"125\" text-anchor=\"middle\" style=\"font-size:29px\">两题冒烟</text><path class=\"chalk wash\" data-role=\"tool\" d=\"M317 87 Q433 83 549 87 L549 144 Q433 148 317 144 Z\"/><text class=\"head\" x=\"433\" y=\"125\" text-anchor=\"middle\" style=\"font-size:29px\">整批跑基线</text><path class=\"chalk\" data-role=\"ctx\" d=\"M619 87 Q735 83 851 87 L851 144 Q735 148 619 144 Z\"/><text class=\"head\" x=\"735\" y=\"125\" text-anchor=\"middle\" style=\"font-size:29px\">归类失败</text><path class=\"chalk\" data-role=\"ctx\" d=\"M902 87 Q1018 83 1134 87 L1134 144 Q1018 148 902 144 Z\"/><text class=\"head\" x=\"1018\" y=\"125\" text-anchor=\"middle\" style=\"font-size:29px\">追单题轨迹</text><text class=\"strong\" x=\"584\" y=\"173\" text-anchor=\"middle\" style=\"font-size:23px\">--model none 表示 Inspect 不直接调用模型。检索助手仍会调用模型，产生费用</text><rect x=\"34\" y=\"183\" width=\"1100\" height=\"151\" rx=\"9\" fill=\"#faf8f1\" stroke=\"#d4cfc3\" stroke-width=\"1.5\"/><text class=\"eval-command\" x=\"305\" y=\"224\" text-anchor=\"middle\" style=\"font-size:26px\">uv run lerobot_eval.py baseline</text><text class=\"quiet\" x=\"584\" y=\"224\" text-anchor=\"middle\" style=\"font-size:28px\">→</text><text class=\"eval-command\" x=\"865\" y=\"224\" text-anchor=\"middle\" style=\"font-size:26px\">uv run lerobot_eval.py view</text><text class=\"strong\" x=\"180\" y=\"270\" text-anchor=\"middle\" style=\"font-size:29px\">固定运行条件</text><text class=\"quiet\" x=\"180\" y=\"310\" text-anchor=\"middle\" style=\"font-size:23px\">代码、模型、评分</text><text class=\"strong\" x=\"584\" y=\"270\" text-anchor=\"middle\" style=\"font-size:29px\">学员版 34 题</text><text class=\"quiet\" x=\"584\" y=\"310\" text-anchor=\"middle\" style=\"font-size:23px\">每题一次 · 并发上限 2</text><text class=\"strong\" x=\"988\" y=\"270\" text-anchor=\"middle\" style=\"font-size:29px\">保留运行记录</text><text class=\"quiet\" x=\"988\" y=\"310\" text-anchor=\"middle\" style=\"font-size:23px\">整批报告 · 逐次轨迹</text><path d=\"M321 260 H445 M435 252 L446 260 L435 268 M720 260 H844 M834 252 L845 260 L834 268\" stroke=\"#68737f\" stroke-width=\"2\" fill=\"none\"/></g><g data-on=\"2-2\"><path class=\"chalk\" data-role=\"ctx\" d=\"M34 87 Q150 83 266 87 L266 144 Q150 148 34 144 Z\"/><text class=\"head\" x=\"150\" y=\"125\" text-anchor=\"middle\" style=\"font-size:29px\">两题冒烟</text><path class=\"chalk\" data-role=\"ctx\" d=\"M317 87 Q433 83 549 87 L549 144 Q433 148 317 144 Z\"/><text class=\"head\" x=\"433\" y=\"125\" text-anchor=\"middle\" style=\"font-size:29px\">整批跑基线</text><path class=\"chalk wash\" data-role=\"tool\" d=\"M619 87 Q735 83 851 87 L851 144 Q735 148 619 144 Z\"/><text class=\"head\" x=\"735\" y=\"125\" text-anchor=\"middle\" style=\"font-size:29px\">归类失败</text><path class=\"chalk\" data-role=\"ctx\" d=\"M902 87 Q1018 83 1134 87 L1134 144 Q1018 148 902 144 Z\"/><text class=\"head\" x=\"1018\" y=\"125\" text-anchor=\"middle\" style=\"font-size:29px\">追单题轨迹</text><path class=\"chalk\" data-role=\"tool\" d=\"M735 146 L735 183\"/><rect x=\"34\" y=\"183\" width=\"1100\" height=\"151\" rx=\"9\" fill=\"#faf8f1\" stroke=\"#d4cfc3\" stroke-width=\"1.5\"/><text class=\"strong\" x=\"154\" y=\"249\" text-anchor=\"middle\" style=\"font-size:29px\">只读报告和日志</text><text class=\"quiet\" x=\"154\" y=\"289\" text-anchor=\"middle\" style=\"font-size:23px\">Codex</text><text class=\"strong\" x=\"444\" y=\"249\" text-anchor=\"middle\" style=\"font-size:29px\">按现象归类</text><text class=\"quiet\" x=\"444\" y=\"289\" text-anchor=\"middle\" style=\"font-size:23px\">报错、答错、口径争议</text><text class=\"strong\" x=\"734\" y=\"249\" text-anchor=\"middle\" style=\"font-size:29px\">核对两种计数</text><text class=\"quiet\" x=\"734\" y=\"289\" text-anchor=\"middle\" style=\"font-size:23px\">失败次数 · 受影响题数</text><text class=\"strong\" x=\"1024\" y=\"249\" text-anchor=\"middle\" style=\"font-size:29px\">选首查题</text><text class=\"quiet\" x=\"1024\" y=\"289\" text-anchor=\"middle\" style=\"font-size:23px\">高稳定 · 低成本</text><path d=\"M268 237 H345 M335 229 L346 237 L335 245 M545 237 H623 M613 229 L624 237 L613 245 M846 237 H948 M938 229 L949 237 L938 245\" stroke=\"#68737f\" stroke-width=\"2\" fill=\"none\"/></g><g data-on=\"3-3\"><path class=\"chalk\" data-role=\"ctx\" d=\"M34 87 Q150 83 266 87 L266 144 Q150 148 34 144 Z\"/><text class=\"head\" x=\"150\" y=\"125\" text-anchor=\"middle\" style=\"font-size:29px\">两题冒烟</text><path class=\"chalk\" data-role=\"ctx\" d=\"M317 87 Q433 83 549 87 L549 144 Q433 148 317 144 Z\"/><text class=\"head\" x=\"433\" y=\"125\" text-anchor=\"middle\" style=\"font-size:29px\">整批跑基线</text><path class=\"chalk\" data-role=\"ctx\" d=\"M619 87 Q735 83 851 87 L851 144 Q735 148 619 144 Z\"/><text class=\"head\" x=\"735\" y=\"125\" text-anchor=\"middle\" style=\"font-size:29px\">归类失败</text><path class=\"chalk wash\" data-role=\"tool\" d=\"M902 87 Q1018 83 1134 87 L1134 144 Q1018 148 902 144 Z\"/><text class=\"head\" x=\"1018\" y=\"125\" text-anchor=\"middle\" style=\"font-size:29px\">追单题轨迹</text><path class=\"chalk\" data-role=\"tool\" d=\"M1018 146 L1018 183\"/><rect x=\"34\" y=\"183\" width=\"1100\" height=\"151\" rx=\"9\" fill=\"#faf8f1\" stroke=\"#d4cfc3\" stroke-width=\"1.5\"/><text class=\"strong\" x=\"180\" y=\"249\" text-anchor=\"middle\" style=\"font-size:29px\">比对多次记录</text><text class=\"quiet\" x=\"180\" y=\"289\" text-anchor=\"middle\" style=\"font-size:23px\">确认稳定漏项，排除偶发</text><text class=\"strong\" x=\"584\" y=\"249\" text-anchor=\"middle\" style=\"font-size:29px\">找同次轨迹的首处偏差</text><text class=\"quiet\" x=\"584\" y=\"289\" text-anchor=\"middle\" style=\"font-size:23px\">理解 → 范围过滤 → 召回 → 判断输入</text><text class=\"strong\" x=\"988\" y=\"249\" text-anchor=\"middle\" style=\"font-size:29px\">补做离线对照</text><text class=\"quiet\" x=\"988\" y=\"289\" text-anchor=\"middle\" style=\"font-size:23px\">剥离模块坐实根因</text><path d=\"M311 237 H421 M411 229 L422 237 L411 245 M746 237 H855 M845 229 L856 237 L845 245\" stroke=\"#68737f\" stroke-width=\"2\" fill=\"none\"/></g></g></svg></div></div></div><nav class=\"p4-primary\" aria-label=\"本页讲解材料\"><a href=\"slides/l7-4/materials/local-eval.html\" target=\"_blank\" rel=\"noopener\">本地重跑 · 复制命令</a><a href=\"replays/l7-dryrun/p4-r5-gaps-20261206/codex-replay.html#s2-analysis-overview\" target=\"_blank\" rel=\"noopener\">AI 整批分析实录</a><a href=\"replays/l7-dryrun/p4-iteration-20261103/recording/inspect/index.html#/tasks/2026-11-03T14-16-36-00-00_lerobot-eval-local_5RYQNVb5WQL9cBtbMrp2ap.json\" target=\"_blank\" rel=\"noopener\">Inspect 样本页（SAMPLES）</a><a href=\"replays/case-audit-20261102/inspect-view-20261029/index.html#/logs/2026-10-29T07-09-53-00-00_lerobot-dev_8S4n4Mu9AnKRSgmgAV8Kme.json/samples/sample/D14/1/transcript?event=Gs2FWtKCTZd5nmueYW7by7\" target=\"_blank\" rel=\"noopener\">Inspect D14 轨迹页</a></nav><details class=\"p4-links\"><summary>材料与操作入口</summary><div class=\"p4-link-list\"><a href=\"slides/l7-4/materials/workflow-iteration-canvas.html?shot=d14-index\" target=\"_blank\" rel=\"noopener\">7.3 Workflow 迭代画布 · 问题 1：D14 漏召回</a><a href=\"replays/case-audit-20261102/inspect-view-20261029/index.html#/logs/2026-10-29T07-09-53-00-00_lerobot-dev_8S4n4Mu9AnKRSgmgAV8Kme.json/samples/sample/D14/1/scoring\" target=\"_blank\" rel=\"noopener\">Inspect D14 评分页（SCORING）</a><a href=\"replays/l7-dryrun/p4-r5-gaps-20261206/codex-replay.html#s2b-d14-local-check\" target=\"_blank\" rel=\"noopener\">Codex 对话实录 · D14 FTS5 离线对照</a></div></details>",
      "steps": [
        "两题冒烟 · 验评测管道",
        "整批跑基线 · 控变量留全痕",
        "归类失败 · 双口径选重点",
        "追单题轨迹 · 锁第一处出错"
      ],
      "script": [
        "先跑两道题，看看请求、评分和日志能不能走通。\n跟做时，装好 uv，打开第七课本地版里放 start.py 的目录。在终端运行左边这条命令，按提示输入自己的 API Key。脚本会准备好学员版数据库，跑 D01 和 D33。脚本里写的 model 等于 none，对应 Inspect 命令行里的 --model none。它只表示 Inspect 自己不直接调模型。检索助手还是会用你的 API Key 调模型，所以评测会产生费用。\n跑完再运行右边的命令，打开自己的报告。看一下，两道题是不是都留下了轨迹和评分。",
        "学员版确认两道题都能跑通后，想测完整基线，可以把 smoke 换成 baseline。34 道题各跑一次，最多同时跑两道。跑完再用 view 看报告。先看两道题的调用量，估一下费用，再决定要不要跑整批。\n接下来看的历史报告用的是 370 个数据集，学员版有 350 个。两边的成绩不能直接比较。自己做改前改后对照时，要固定数据、题集、模型和评分规则，每轮跑完之前也别改代码。\n历史实验里，我们让 Coding Agent 把同一道题跑了三遍。这样能初步看出，哪些题每次都出错，哪些题只是偶尔出错。",
        "把跑完的数据给到 Codex ，让他来做分析。\n这一轮只是找问题，所以一定明确告诉它这次只写报告、别改代码，不然它很容易为了过单题顺手改乱；\n同时让它带上日志证据、按现象归类，再用脚本把失败次数和受影响题数算清楚。\n报告出来后，我们可以和 AI 来讨论，决定目前主要的问题是什么\n拿到报告后，我们把口径争议和稳定失败分开，挑稳定复现、排查成本低的题先查。",
        "确定重点题之后， 让 Codex 写脚本去查、把对应证据交回来。\n我们也可以让 CodeX 来帮我出方案，这里如果问题比较复杂，或者设计到评测集或者一些产品规则相关的是需要人接入的，有时候我们需要注意哪些是可以让 Agent 去做，哪些是需要人来做决策。"
      ],
      "layout": "chapter-p4",
      "teaching": [],
      "source": "index.html#panalysis",
      "seconds": 120,
      "topic": "7.3.3 迭代方法论：从读结果到判去留",
      "scriptTarget": [
        "P4-3-1",
        "P4-3-1-baseline",
        "P4-3-analysis-route",
        "P4-3-analysis-trace"
      ],
      "refs": []
    },
    {
      "id": "P4-psolution",
      "title": "迭代方案的成本比较",
      "segment": "7.3 产品有第一版后，怎样有依据地迭代",
      "lead": "按改动成本从低到高选方案：Prompt、代码防呆、流程架构、换模型。Prompt 劝不住或够不着时改代码锁死；Agent 给不出好方案时，由人从架构上定方向。",
      "html": "<style>.p4-links{position:relative;margin-top:8px;font:17px/1.7 var(--p-body)}.p4-links a{display:block;margin:8px 0}.p4-links summary{cursor:pointer}body[data-mode=slides] .p4-links summary{padding-block:4px}body[data-mode=slides] .p4-link-list{position:absolute;bottom:100%;right:0;min-width:540px;z-index:50;background:#fffdf8;border:1px solid #a4b3a8;padding:16px 22px;max-height:300px;overflow:auto;box-shadow:0 4px 16px #0002}body[data-mode=scroll] .p4-link-list{padding:12px}body[data-mode=slides] .p4-links{position:absolute;top:var(--slide-materials-top);right:var(--slide-inline-padding);width:max-content;margin:0;z-index:20}body[data-mode=slides] .p4-visual~.p-refs:not(.source-note){position:absolute;top:var(--slide-materials-top);left:var(--slide-inline-padding);max-width:760px;margin:0}body[data-mode=scroll] .p4-art{min-width:650px}body[data-mode=scroll] .p4-visual{overflow-x:auto}@media(max-width:600px){.p4-links{font-size:16px}}</style><style>.p4-primary{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}.p4-primary a{display:inline-block;border:1px solid #91a496;border-radius:6px;background:#f8fcf5;padding:5px 13px;font:17px/1.5 var(--p-body);color:#315d4c;text-decoration:none}.p4-primary a:hover{background:#dceadd}body[data-mode=slides] .p4-primary{position:absolute;top:var(--slide-materials-top);left:var(--slide-inline-padding);max-width:890px;margin:0}</style><div class=\"p4-visual\"><style>.p4-art{width:100%;height:auto;display:block}.p4-art text{font-family:var(--p-body)}.p4-art .head{font-family:var(--p-title)}.p4-art .strong{font-weight:700}.p4-art .quiet{fill:var(--p-muted)}.p4-art .dw-paper{fill:#fffdf7;stroke:#243042;stroke-width:2}.p4-art .dw-rule{stroke:#c7c2b5;fill:none}.p4-art .mono{font-family:'Course Mono',monospace}</style><style>\n.p4-art .chalk{fill:none;stroke:var(--c);stroke-width:2.0;stroke-linecap:round;stroke-linejoin:round;filter:url(#p-rough)}\n.p4-art .wash{fill:var(--cl)}\n</style><div class=\"p4-art\"><style>.x-svg{display:block;width:100%;height:auto;overflow:visible}.x-svg text{font-family:var(--p-body);fill:var(--p-ink);font-size:20px}.x-svg .t{font-family:var(--p-title);font-size:26px;fill:var(--ct,#243042)}.x-svg .s{font-size:18px;fill:var(--p-muted)}.x-svg .m{font-family:'Course Mono',monospace;font-size:19px;fill:var(--ct,#243042)}.x-svg [data-role]>.n{fill:var(--cl);stroke:var(--c);stroke-width:2.5;filter:url(#p-rough)}.x-svg [data-role]>text{fill:var(--ct)}.x-svg .ring{fill:none;stroke:var(--c);stroke-width:2.5;stroke-dasharray:10 7;filter:url(#p-rough)}.x-svg .ln{fill:none;stroke:#243042;stroke-width:2.5;stroke-linecap:round}.x-svg .dash{stroke-dasharray:7 6}</style><svg class=\"x-svg\" viewBox=\"0 0 1168 350\" role=\"img\" aria-label=\"按成本从低到高考虑 Prompt、代码、流程与架构、模型。反复调整 Prompt 仍违反确定规则时用代码约束；Agent 给不出好方案时由人从架构上定方向。\"><defs><marker id=\"P4-psolution-x-ar8\" viewBox=\"0 0 12 12\" refX=\"10\" refY=\"6\" markerWidth=\"8\" markerHeight=\"8\" orient=\"auto-start-reverse\"><path d=\"M1 1L11 6L1 11z\" fill=\"#243042\"/></marker></defs><path class=\"chalk\" data-role=\"ink\" d=\"M40 213 Q159 216 284 212 L285 169 Q408 165 558 167 L558 123 Q694 120 827 122 L830 81 Q962 76 1104 81 M1089 69 L1105 81 L1089 93\"/><text class=\"head\" x=\"158\" y=\"189\" text-anchor=\"middle\" style=\"font-size:30px\">改 Prompt 和示例</text><path class=\"chalk wash\" data-role=\"tool\" d=\"M337 127 C340 105 483 101 512 120 C545 142 502 159 432 159 C375 162 329 151 337 127 Z\"/><text class=\"head\" x=\"427\" y=\"144\" text-anchor=\"middle\" style=\"font-size:35px\">代码防呆</text><text class=\"head\" x=\"695\" y=\"101\" text-anchor=\"middle\" style=\"font-size:32px\">改流程与架构</text><text class=\"head\" x=\"964\" y=\"58\" text-anchor=\"middle\" style=\"font-size:32px\">换模型</text><text class=\"quiet\" x=\"42\" y=\"246\" text-anchor=\"start\" style=\"font-size:23px\">成本低</text><text class=\"quiet\" x=\"1112\" y=\"57\" text-anchor=\"end\" style=\"font-size:23px\">成本高</text><path class=\"chalk\" data-role=\"tool\" d=\"M425 181 Q419 226 384 246 M385 233 L383 247 L399 244\"/><text class=\"head\" x=\"43\" y=\"279\" text-anchor=\"start\" style=\"font-size:25px\">何时改用代码</text><text class=\"\" x=\"43\" y=\"319\" text-anchor=\"start\" style=\"font-size:26px\">规则明确，反复提示仍被违反</text><path class=\"chalk\" data-role=\"ink\" d=\"M410 308 Q435 305 461 309 M450 299 L463 309 L450 319\"/><text class=\"strong\" x=\"480\" y=\"319\" text-anchor=\"start\" style=\"font-size:26px\">用代码约束</text><path class=\"chalk\" data-role=\"ctx\" d=\"M704 253 Q701 287 704 326\"/><text class=\"head\" x=\"737\" y=\"279\" text-anchor=\"start\" style=\"font-size:25px\">Agent 给不出好方案</text><text class=\"strong\" x=\"737\" y=\"319\" text-anchor=\"start\" style=\"font-size:27px\">由人从架构上定方向</text></svg></div></div><details class=\"p4-links\"><summary>材料与操作入口</summary><div class=\"p4-link-list\"><a href=\"slides/l7-4/materials/workflow-iteration-canvas.html?shot=recall-arch\" target=\"_blank\" rel=\"noopener\">7.3 Workflow 迭代画布 · 叠毛巾检索的迭代</a></div></details>",
      "steps": [
        "迭代方案的成本比较"
      ],
      "script": [
        "如何判断问题要在那一层解决，这里分享一个简单的判断方式，\n如果 Prompt 反复强调模型还是不听，直接用代码锁死，如果你尝试了很多的手段还是不够用，那可能是架构和流程的问题。\n你也可以用这个方式来判断 codex 给你的建议是否靠谱。"
      ],
      "layout": "chapter-p4",
      "teaching": [],
      "source": "index.html#psolution",
      "seconds": 30,
      "topic": "7.3.3 迭代方法论：从读结果到判去留",
      "scriptTarget": [
        "P4-3-solution"
      ],
      "refs": []
    },
    {
      "id": "P4-pcompare",
      "title": "复测与版本取舍",
      "segment": "7.3 产品有第一版后，怎样有依据地迭代",
      "lead": "先明确改动范围按 TDD 跑通新旧单测，再用 Inspect 做单模块快测，随后放回全量同条件复测，按题号对照整体分数、目标题和新错误，效果好就保留，效果不好直接用 Git 撤回。",
      "html": "<style>.p4-links{position:relative;margin-top:8px;font:17px/1.7 var(--p-body)}.p4-links a{display:block;margin:8px 0}.p4-links summary{cursor:pointer}body[data-mode=slides] .p4-links summary{padding-block:4px}body[data-mode=slides] .p4-link-list{position:absolute;bottom:100%;right:0;min-width:540px;z-index:50;background:#fffdf8;border:1px solid #a4b3a8;padding:16px 22px;max-height:300px;overflow:auto;box-shadow:0 4px 16px #0002}body[data-mode=scroll] .p4-link-list{padding:12px}body[data-mode=slides] .p4-links{position:absolute;top:var(--slide-materials-top);right:var(--slide-inline-padding);width:max-content;margin:0;z-index:20}body[data-mode=slides] .p4-visual~.p-refs:not(.source-note){position:absolute;top:var(--slide-materials-top);left:var(--slide-inline-padding);max-width:760px;margin:0}body[data-mode=scroll] .p4-art{min-width:650px}body[data-mode=scroll] .p4-visual{overflow-x:auto}@media(max-width:600px){.p4-links{font-size:16px}}</style><style>.p4-primary{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}.p4-primary a{display:inline-block;border:1px solid #91a496;border-radius:6px;background:#f8fcf5;padding:5px 13px;font:17px/1.5 var(--p-body);color:#315d4c;text-decoration:none}.p4-primary a:hover{background:#dceadd}body[data-mode=slides] .p4-primary{position:absolute;top:var(--slide-materials-top);left:var(--slide-inline-padding);max-width:890px;margin:0}</style><div class=\"p4-visual\"><style>.p4-art{width:100%;height:auto;display:block}.p4-art text{font-family:var(--p-body)}.p4-art .head{font-family:var(--p-title)}.p4-art .strong{font-weight:700}.p4-art .quiet{fill:var(--p-muted)}.p4-art .dw-paper{fill:#fffdf7;stroke:#243042;stroke-width:2}.p4-art .dw-rule{stroke:#c7c2b5;fill:none}.p4-art .mono{font-family:'Course Mono',monospace}</style><div class=\"p4-art\"><style>.x-svg{display:block;width:100%;height:auto;overflow:visible}.x-svg text{font-family:var(--p-body);fill:var(--p-ink);font-size:20px}.x-svg .t{font-family:var(--p-title);font-size:26px;fill:var(--ct,#243042)}.x-svg .s{font-size:18px;fill:var(--p-muted)}.x-svg .m{font-family:'Course Mono',monospace;font-size:19px;fill:var(--ct,#243042)}.x-svg [data-role]>.n{fill:var(--cl);stroke:var(--c);stroke-width:2.5;filter:url(#p-rough)}.x-svg [data-role]>text{fill:var(--ct)}.x-svg .ring{fill:none;stroke:var(--c);stroke-width:2.5;stroke-dasharray:10 7;filter:url(#p-rough)}.x-svg .ln{fill:none;stroke:#243042;stroke-width:2.5;stroke-linecap:round}.x-svg .dash{stroke-dasharray:7 6}</style><svg class=\"x-svg\" viewBox=\"0 0 1168 320\" role=\"img\" aria-label=\"从局部验证到全量复测与版本去留：先明确改动范围按 TDD 跑通红绿单测，再用 Inspect 做单模块快测，随后放回全量同条件复测，按整体分数、目标题和新错误拿数据拍板，效果好就保留候选版，效果不好直接用 Git 撤回。\"><defs><marker id=\"P4-pcompare-x-ar9\" viewBox=\"0 0 12 12\" refX=\"10\" refY=\"6\" markerWidth=\"8\" markerHeight=\"8\" orient=\"auto-start-reverse\"><path d=\"M1 1L11 6L1 11z\" fill=\"#243042\"/></marker></defs><g data-role=\"tool\"><rect class=\"n\" x=\"20\" y=\"88\" width=\"234\" height=\"144\" rx=\"12\"/><text class=\"t\" x=\"137.0\" y=\"148.0\" text-anchor=\"middle\" dominant-baseline=\"central\">TDD 最小修改</text><text class=\"s\" x=\"137.0\" y=\"178.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"fill:var(--ct)\">红绿单测 · 守住旧能力</text></g><path class=\"ln\" d=\"M262 160 H292\" marker-end=\"url(#P4-pcompare-x-ar9)\"/><g data-role=\"agent\"><rect class=\"n\" x=\"300\" y=\"88\" width=\"234\" height=\"144\" rx=\"12\"/><text class=\"t\" x=\"417.0\" y=\"148.0\" text-anchor=\"middle\" dominant-baseline=\"central\">单模块快测</text><text class=\"s\" x=\"417.0\" y=\"178.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"fill:var(--ct)\">Inspect 代表题先验</text></g><path class=\"ln\" d=\"M542 160 H572\" marker-end=\"url(#P4-pcompare-x-ar9)\"/><g data-role=\"ctx\"><rect class=\"n\" x=\"580\" y=\"88\" width=\"250\" height=\"144\" rx=\"12\"/><text class=\"t\" x=\"705.0\" y=\"148.0\" text-anchor=\"middle\" dominant-baseline=\"central\">全量同条件复测</text><text class=\"s\" x=\"705.0\" y=\"178.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"fill:var(--ct)\">整体 · 目标题 · 新错误</text></g><path class=\"ln\" d=\"M838 160 H864 V98 H892\" marker-end=\"url(#P4-pcompare-x-ar9)\"/><path class=\"ln\" d=\"M864 160 V222 H892\" marker-end=\"url(#P4-pcompare-x-ar9)\"/><g data-role=\"ok\"><rect class=\"n\" x=\"900\" y=\"52\" width=\"248\" height=\"92\" rx=\"12\"/><text class=\"t\" x=\"1024.0\" y=\"86.0\" text-anchor=\"middle\" dominant-baseline=\"central\">保留候选版</text><text class=\"s\" x=\"1024.0\" y=\"116.0\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"fill:var(--ct)\">效果好 · 无严重回归</text></g><g data-role=\"gate\"><rect class=\"n\" x=\"900\" y=\"176\" width=\"248\" height=\"92\" rx=\"12\"/><text class=\"t\" x=\"1024\" y=\"210\" text-anchor=\"middle\" dominant-baseline=\"central\"><tspan style=\"font-family:var(--p-body);font-weight:700\">Git</tspan> 撤回</text><text class=\"s\" x=\"1024\" y=\"240\" text-anchor=\"middle\" dominant-baseline=\"central\" style=\"fill:var(--ct)\">效果差或改坏其他题</text></g></svg></div></div><nav class=\"p4-primary\" aria-label=\"本页讲解材料\"><a href=\"replays/l7-dryrun/p4-r5-gaps-20261206/codex-replay.html#s3-d14-result\" target=\"_blank\" rel=\"noopener\">Codex 对话实录 · D14 最小改动结果</a><a href=\"replays/l7-dryrun/p4-r5-gaps-20261206/gap2-stage-eval/inspect/index.html#/tasks/2026-12-06T08-35-38-00-00_r5-stage1-understand-5q_VouH4nur5CoAQAbp3BhDBZ.json\" target=\"_blank\" rel=\"noopener\">单阶段快测实录</a><a href=\"slides/l7-4/materials/workflow-iteration-canvas.html?shot=overview\" target=\"_blank\" rel=\"noopener\">进入 7.3 Workflow 迭代画布</a></nav><details class=\"p4-links\"><summary>材料与操作入口</summary><div class=\"p4-link-list\"><a href=\"slides/l7-4/materials/workflow-iteration-canvas.html?shot=d14-analysis\" target=\"_blank\" rel=\"noopener\">7.3 Workflow 迭代画布 · D14 排查与修复</a><a href=\"slides/l7-4/materials/requests.html#P4-3-3\" target=\"_blank\" rel=\"noopener\">只读分析第 3 轮全量结果并核对双口径计数</a><a href=\"replays/l7-dryrun/p4-r5-gaps-20261206/viewer.html#test\" target=\"_blank\" rel=\"noopener\">D14 TDD 离线测试</a><a href=\"replays/case-audit-20261102/recording-html/evaluation.html#C\" target=\"_blank\" rel=\"noopener\">历史评测报告C · 阅读示范</a></div></details>",
      "steps": [
        "复测与版本取舍"
      ],
      "script": [
        "在 CodeX 做修改之前，要明确改动范围，并且让它按 TDD 跑完红绿测试循环，确保修完新问题不破坏旧能力。\n修改完成之后，我们可以先做单模块的测试，像我们测理解阶段，5 道代表题 19 秒就能出结果，不用每次跑整条链路。\n如果你是接入的 Inspect 方案，那么你只需要你的 Agent 说，使用Inspect 自带的能力做单模块测试。\n局部验证过了，再做全流程复测，看看对其他环节有没有影响。\n结果回来按题号对照数据：看整体分数、目标题有没有修好，以及有没有引入新错误。\n最后拿数据拍板，效果好就保留，效果不好或改坏了别的题，直接用 Git 撤回。"
      ],
      "layout": "chapter-p4",
      "teaching": [],
      "source": "index.html#pcompare",
      "seconds": 30,
      "topic": "7.3.3 迭代方法论：从读结果到判去留",
      "scriptTarget": [
        "P4-3-compare-cond"
      ],
      "refs": []
    },
    {
      "id": "P4-psummary",
      "title": "Coding Agent 迭代协作原则",
      "segment": "7.3 产品有第一版后，怎样有依据地迭代",
      "lead": "做好 Git 版本管理让评测绑定版本；放手让 Codex 改，但用评测把控去留；简单局部改法放心放手，复杂逻辑和架构由人调研并一起定方案。",
      "html": "<style>.p4-links{position:relative;margin-top:8px;font:17px/1.7 var(--p-body)}.p4-links a{display:block;margin:8px 0}.p4-links summary{cursor:pointer}body[data-mode=slides] .p4-links summary{padding-block:4px}body[data-mode=slides] .p4-link-list{position:absolute;bottom:100%;right:0;min-width:540px;z-index:50;background:#fffdf8;border:1px solid #a4b3a8;padding:16px 22px;max-height:300px;overflow:auto;box-shadow:0 4px 16px #0002}body[data-mode=scroll] .p4-link-list{padding:12px}body[data-mode=slides] .p4-links{position:absolute;top:var(--slide-materials-top);right:var(--slide-inline-padding);width:max-content;margin:0;z-index:20}body[data-mode=slides] .p4-visual~.p-refs:not(.source-note){position:absolute;top:var(--slide-materials-top);left:var(--slide-inline-padding);max-width:760px;margin:0}body[data-mode=scroll] .p4-art{min-width:650px}body[data-mode=scroll] .p4-visual{overflow-x:auto}@media(max-width:600px){.p4-links{font-size:16px}}</style><style>.p4-primary{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}.p4-primary a{display:inline-block;border:1px solid #91a496;border-radius:6px;background:#f8fcf5;padding:5px 13px;font:17px/1.5 var(--p-body);color:#315d4c;text-decoration:none}.p4-primary a:hover{background:#dceadd}body[data-mode=slides] .p4-primary{position:absolute;top:var(--slide-materials-top);left:var(--slide-inline-padding);max-width:890px;margin:0}</style><div class=\"p4-visual\"><style>.p4-art{width:100%;height:auto;display:block}.p4-art text{font-family:var(--p-body)}.p4-art .head{font-family:var(--p-title)}.p4-art .strong{font-weight:700}.p4-art .quiet{fill:var(--p-muted)}.p4-art .dw-paper{fill:#fffdf7;stroke:#243042;stroke-width:2}.p4-art .dw-rule{stroke:#c7c2b5;fill:none}.p4-art .mono{font-family:'Course Mono',monospace}</style><style>\n.p4-art .chalk{fill:none;stroke:var(--c);stroke-width:2.0;stroke-linecap:round;stroke-linejoin:round;filter:url(#p-rough)}\n.p4-art .wash{fill:var(--cl)}\n</style><div class=\"p4-art\"><style>.x-svg{display:block;width:100%;height:auto;overflow:visible}.x-svg text{font-family:var(--p-body);fill:var(--p-ink);font-size:20px}.x-svg .t{font-family:var(--p-title);font-size:26px;fill:var(--ct,#243042)}.x-svg .s{font-size:18px;fill:var(--p-muted)}.x-svg .m{font-family:'Course Mono',monospace;font-size:19px;fill:var(--ct,#243042)}.x-svg [data-role]>.n{fill:var(--cl);stroke:var(--c);stroke-width:2.5;filter:url(#p-rough)}.x-svg [data-role]>text{fill:var(--ct)}.x-svg .ring{fill:none;stroke:var(--c);stroke-width:2.5;stroke-dasharray:10 7;filter:url(#p-rough)}.x-svg .ln{fill:none;stroke:#243042;stroke-width:2.5;stroke-linecap:round}.x-svg .dash{stroke-dasharray:7 6}</style><svg class=\"x-svg\" viewBox=\"0 0 1168 350\" role=\"img\" aria-label=\"和 Coding Agent 协作迭代的三条原则：一、用 Git 管住版本，每次改动留检查点、评测绑定版本、回退有据；二、重执行交给 Codex，但用单测与同条件复测把控去留；三、按复杂度分工，边界清楚的局部修复放手交给 Codex，复杂逻辑与架构由人调研并和 Codex 一起定方案。\"><defs><marker id=\"P4-psummary-x-ar10\" viewBox=\"0 0 12 12\" refX=\"10\" refY=\"6\" markerWidth=\"8\" markerHeight=\"8\" orient=\"auto-start-reverse\"><path d=\"M1 1L11 6L1 11z\" fill=\"#243042\"/></marker></defs><path class=\"chalk wash\" data-role=\"tool\" d=\"M24 30 Q198.0 24 372 30 L372 266 Q198.0 272 24 266 Z\"/><text class=\"quiet\" x=\"198.0\" y=\"62\" text-anchor=\"middle\" style=\"font-size:20px\">01</text><text class=\"head\" x=\"198.0\" y=\"102\" text-anchor=\"middle\" style=\"font-size:31px\">Git 管住版本</text><path class=\"chalk\" data-role=\"tool\" d=\"M50 124 Q198.0 121 346 124\"/><text class=\"strong\" x=\"198.0\" y=\"162\" text-anchor=\"middle\" style=\"font-size:21px\">每次改动留干净检查点</text><text class=\"\" x=\"198.0\" y=\"200\" text-anchor=\"middle\" style=\"font-size:21px\">评测数据绑定代码版本</text><text class=\"quiet\" x=\"198.0\" y=\"238\" text-anchor=\"middle\" style=\"font-size:18px\">效果回退立刻撤回，不留脏状态</text><path class=\"chalk wash\" data-role=\"ctx\" d=\"M410 30 Q584.0 24 758 30 L758 266 Q584.0 272 410 266 Z\"/><text class=\"quiet\" x=\"584.0\" y=\"62\" text-anchor=\"middle\" style=\"font-size:20px\">02</text><text class=\"head\" x=\"584.0\" y=\"102\" text-anchor=\"middle\" style=\"font-size:31px\">评测把控去留</text><path class=\"chalk\" data-role=\"ctx\" d=\"M436 124 Q584.0 121 732 124\"/><text class=\"strong\" x=\"584.0\" y=\"162\" text-anchor=\"middle\" style=\"font-size:21px\">查日志、改代码交给 Codex</text><text class=\"\" x=\"584.0\" y=\"200\" text-anchor=\"middle\" style=\"font-size:21px\">改前单测，改后同条件复测</text><text class=\"quiet\" x=\"584.0\" y=\"238\" text-anchor=\"middle\" style=\"font-size:18px\">拿数据拍板留或撤，锁死题集</text><path class=\"chalk wash\" data-role=\"ok\" d=\"M796 30 Q970.0 24 1144 30 L1144 266 Q970.0 272 796 266 Z\"/><text class=\"quiet\" x=\"970.0\" y=\"62\" text-anchor=\"middle\" style=\"font-size:20px\">03</text><text class=\"head\" x=\"970.0\" y=\"102\" text-anchor=\"middle\" style=\"font-size:31px\">按复杂度分工</text><path class=\"chalk\" data-role=\"ok\" d=\"M822 124 Q970.0 121 1118 124\"/><text class=\"strong\" x=\"970.0\" y=\"162\" text-anchor=\"middle\" style=\"font-size:21px\">简单局部修复：配单测直接放手</text><text class=\"\" x=\"970.0\" y=\"200\" text-anchor=\"middle\" style=\"font-size:21px\">复杂逻辑架构：人调研一起定</text><text class=\"quiet\" x=\"970.0\" y=\"238\" text-anchor=\"middle\" style=\"font-size:18px\">对照：D14 切词 vs 叠毛巾重定流程</text><path class=\"chalk\" data-role=\"tool\" d=\"M210 318 Q584 313 956 318 M942 308 L958 318 L942 328\"/><text class=\"head\" x=\"584\" y=\"304\" text-anchor=\"middle\" style=\"font-size:22px\">守住三条，跑通协作迭代闭环  →  下一节 7.4：看透 Harness 设计原则</text></svg></div></div><nav class=\"p4-primary\" aria-label=\"本页讲解材料\"><a href=\"slides/l7-4/materials/workflow-iteration-canvas.html?shot=overview\" target=\"_blank\" rel=\"noopener\">7.3 Workflow 迭代画布</a></nav><details class=\"p4-links\"><summary>材料与操作入口</summary><div class=\"p4-link-list\"><a href=\"slides/l7-4/materials/evaluation.html\" target=\"_blank\" rel=\"noopener\">课程评测集 · 完整题目与预期</a><a href=\"replays/l7-dryrun/p4-iteration-20261103/recording/index.html#bindings-gaps\" target=\"_blank\" rel=\"noopener\">完整迭代实录 · 已绑定与待补</a></div></details>",
      "steps": [
        "Coding Agent 迭代协作原则"
      ],
      "script": [
        "最后，我们把这一节和 Coding Agent 协作迭代的经验收成三条原则。\n每次修改一定要做好 Git 版本管理。一轮评测只能说明某一个确定版本的表现，只有把代码版本、改动范围和评测结果绑定起来，新旧数据才能真正对比。\n一旦改完效果回退，也能第一时间回退到上一个干净的检查点，不在坏状态上越补越乱。\n第二，可以放手让 Codex 去改代码，但必须用评测来把控结果。\n第三，按改动复杂度来分工。\n像刚才 D14 驼峰切词那种边界清楚、几行代码就能解决的局部问题，配好离线测试，交给 Codex 直接改通常都很稳。\n但一旦涉及复杂业务逻辑、检索流程或者架构取舍，就像刚才叠毛巾的案例，Codex 自己给的删换词方案反而让召回回退了。\n这时就需要人回到业务目标做调研，和它多轮讨论一起定出方案，再交给它落地。\n下一节 7.4，我们跳出来看这些流程、校验和纠错回线，把 Harness 的设计原则看透。"
      ],
      "layout": "chapter-p4",
      "teaching": [],
      "source": "index.html#psummary",
      "seconds": 30,
      "topic": "7.3.5 总结：协作迭代三条原则",
      "scriptTarget": [
        "P4-5-summary"
      ],
      "refs": []
    },
    {
      "id": "P5-pharness",
      "title": "Workflow 的运行控制与纠错",
      "segment": "7.4 从产品运行理解 Harness",
      "lead": "",
      "html": "<div class=\"dw dw-canvas\" data-shots=\"overview-harness,context-supply,bounded-exec,dual-check,stop-guard,local-retry,eval-loop\" data-shot-nums=\"1,2,3,4,5,6,7\" data-total-shots=\"8\"><div class=\"p-box dw-embed-box\"><iframe src=\"slides/l7-5/materials/harness-canvas.html?shot=overview-harness&amp;embed=1\" title=\"7.4 Harness 无限画布\" loading=\"lazy\"></iframe></div><div class=\"dw-embed-footer\"><span class=\"dw-shot-status\">Harness 无限画布 · 第 1 / 8 镜</span><a class=\"dw-link\" href=\"slides/l7-5/materials/harness-canvas.html?shot=overview-harness\" target=\"_blank\" rel=\"noopener\">进入连续画布 ↗</a></div></div><div class=\"dw-read\"><p>检索词决定模型能看到哪些证据。扩词时，程序保留原词 towel，再加入模型补充的说法，避免漏掉原本能查到的任务。</p><p>「Fold a towel」是叠毛巾，「Pick up a folded towel」是拿起叠好的毛巾。两条都能命中 towel，只有第一条符合要求。模型要读原文判断动作，程序则负责限制只读访问、检查表和列、核对数据集编号并查重。</p><p>SQL 报错时，程序把错误交给模型重写一次。核查发现条件用错时，模型指出原因并提出修正，程序按问题类型决定回到哪一步。理解或召回有误就回到第一步，只有查询有误就回到第三步。两条路合计最多走一次，与 SQL 报错重写分开计数。调用次数用完时，回答要说明哪些内容还没查完。</p></div>",
      "steps": [
        "上节课改了流程里的哪一步",
        "搜索词决定模型能看到哪些原文",
        "工具说明和程序各管什么",
        "核对编号和判断动作",
        "调用次数用完，怎么回答用户",
        "SQL 报错，只重写这一条",
        "核查发现问题，回到哪一步"
      ],
      "script": [
        "【定位｜连续画布 · 第 1 镜 · 上节课改了流程里的哪一步｜materials/harness-canvas.html?shot=overview-harness】\n\n上节课跑 D14，要找带手腕摄像头、任务里又提到抽屉的数据集。有条任务把“关抽屉”写成了 CloseDrawer，两个词连在一起，搜 drawer 就漏掉了。后来我们把这两个词拆开，漏掉的那几份数据就找回来了。\n对着这张图看，我们改的是第二步，给模型准备任务原文的那段代码。模型本身没变。\n在 Workflow 里，哪一步调模型，哪一步查库，查到的结果再交给谁，这些安排通常叫作流程编排。还记得 Codex 里的 Harness 吗？每次调用模型前，它都要先把这次用得上的资料准备好。",
        "【定位｜连续画布 · 第 2 镜 · 搜索词决定模型能看到哪些原文｜materials/harness-canvas.html?shot=context-supply】\n\n检索助手也得做这件事。我们在第二步怎么搜，直接决定了模型能看到哪些任务原文。\n上节课我们找叠毛巾的数据，搜 towel，一下出来上万条。后来试着让模型自己换词，它把 towel 换成了 fold the towel 这样的短语。\n假如有条任务写的是 fold a towel，中间就差了一个词。按完整短语去搜，这条就漏了，后面的模型根本看不到它。\nAnthropic 团队也遇到过类似的问题。用户没说要查哪一年的事，Claude 用网页搜索的时候，有时会自己加上一个 2025。这样搜出来的结果，就偏向了这一年。\n所以发现少了几条结果，我会先翻一下日志，看当时到底拿什么词去搜的。",
        "【定位｜连续画布 · 第 3 镜 · 工具说明和程序各管什么｜materials/harness-canvas.html?shot=bounded-exec】\n\n要是用户问的就是 2025 年的事，那搜索词里当然得有这个年份。Anthropic 改了搜索工具的说明，让模型根据用户的问题判断什么时候该加。\n我们这里，扩词有个要求，原来的词得留着。这件事可以直接写进程序。模型只管提新词，程序筛一遍，把合适的加进去。这样原来的 towel 就不会丢。\n看第三步，写 SQL 的是模型，拿着 SQL 去查库的是程序。我们给这个助手开了只读权限，它能查哪些表、哪些列，也由程序来检查。",
        "【定位｜连续画布 · 第 4 镜 · 核对编号和判断动作｜materials/harness-canvas.html?shot=dual-check】\n\n看右边这两句，搜 towel 都能搜到。\n第一句，Fold a towel，把毛巾叠起来。第二句也有个 folded，可毛巾已经叠好了。机器人要做的动作是前面的 Pick up，拿起来。\n假如第二条也混进了名单，程序能查出来吗？它能查出数据集编号不存在，或者同一个编号列了两次。可这条数据的编号完全可能是对的。\n所以第二步要让模型读原文，看机器人做的到底是不是叠毛巾这个动作。到了第四步，再把用户的原话跟查询和证据对一遍，看看有没有漏掉条件。",
        "【定位｜连续画布 · 第 5 镜 · 调用次数用完，怎么回答用户｜materials/harness-canvas.html?shot=stop-guard】\n\n读原文、核查结果，都要调模型。假如还有一批原文没看完，调用次数就用完了，程序得停在这儿。\n这时候，哪怕已经找到了几份数据，也得告诉用户还有哪些没查完。否则用户拿到这份名单，会以为符合条件的就这么多。",
        "【定位｜连续画布 · 第 6 镜 · SQL 报错，只重写这一条｜materials/harness-canvas.html?shot=local-retry】\n\n还有预算的时候，发现错误可以让模型改。图上画了两种情况。先看第三步下面这条橙色的线。\n之前跑 D17，问哪种机器人的数据集最多。有一次，SQL 里引用了一列，前面的查询没把这一列带出来，数据库就报错了。\n程序把这条 SQL 连同报错一起交回给模型。只改出错的这一条，最多改一次。前面理解问题、准备证据的步骤都不用重跑。",
        "【定位｜连续画布 · 第 7 镜 · 核查发现问题，回到哪一步｜materials/harness-canvas.html?shot=eval-loop】\n\n再看上面两条紫线。到了第四步，SQL 已经跑完了，模型对照用户的问题，发现结果不太对。\n比如用户只要每秒 30 帧的数据，名单里却混进了别的帧率。要是第一步就漏掉了 30 帧这个条件，得沿着长线回到第一步。要是第一步记对了，只是 SQL 里少写了这个条件，就走短线，回到第三步。\n模型得指出哪儿出了问题，给出改法。程序根据问题类型选路。这两条紫线加起来最多走一次，跟刚才那次 SQL 报错重写分开算。"
      ],
      "refs": [
        {
          "kind": "live",
          "group": "",
          "text": "Anthropic · 搜索词里多出的年份",
          "url": "https://www.anthropic.com/research/writing-tools-for-agents#:~:text=When%20we%20launched"
        }
      ],
      "teaching": [],
      "source": "index.html#pharness",
      "seconds": 210,
      "topic": "运行机制",
      "layout": "chapter-p5",
      "scriptTarget": [
        "P5-pharness"
      ]
    },
    {
      "id": "P5-paxis",
      "title": "Agent 的决定权与运行约束",
      "segment": "7.4 从产品运行理解 Harness",
      "lead": "",
      "html": "<div class=\"dw dw-canvas\" data-shots=\"autonomy-axis\" data-shot-nums=\"8\" data-total-shots=\"8\"><div class=\"p-box dw-embed-box\"><iframe src=\"slides/l7-5/materials/harness-canvas.html?shot=autonomy-axis&amp;embed=1\" title=\"7.4 Harness 无限画布\" loading=\"lazy\"></iframe></div><div class=\"dw-embed-footer\"><span class=\"dw-shot-status\">Harness 无限画布 · 第 8 / 8 镜</span><a class=\"dw-link\" href=\"slides/l7-5/materials/harness-canvas.html?shot=autonomy-axis\" target=\"_blank\" rel=\"noopener\">打开完整画布 ↗</a></div></div><div class=\"dw-read\"><p>下一步需要根据新证据临时调整吗？查询意外返回零行时，可以让模型检查表的关联方式或筛选条件，再决定怎么查。退款流程中，模型读来信判断是否符合规则，后续操作可以由程序按固定分支执行。</p><p>为第 8 课写一份检索助手设计草案。选一个交给 Agent 的决定，说明 Harness 如何限制权限、核对编号和控制预算。预判哪些题能减少漏查，哪些可能反复查询、耗时更长。下一课用相同的题目、数据和预算与 Workflow 对照。</p></div>",
      "steps": [
        "下一步由谁决定 · 数据查询和退款流程"
      ],
      "script": [
        "【定位｜连续画布 · 第 8 镜 · 下一步由谁决定 · 数据查询和退款流程｜materials/harness-canvas.html?shot=autonomy-axis】\n\n还记得前面看过的那份叠毛巾的数据吗？它明明就是每秒 30 帧。假如现在按这两个条件去查，SQL 跑通了，一行也没查到，我肯定会回去看看，是不是哪张表连错了，或者多加了一个条件。\n要不要换个查法，能让模型自己决定吗？\nOpenAI 团队做内部数据助手时，起初给了模型一大堆工具，好几个都能做差不多的事，模型反而难选。把分析步骤写得太细，换道题又容易查错方向。后来他们精简了工具，让模型根据分析目标自己选查法。能查哪些数据，仍然看当前用户的权限。\nGoogle 举过一个退款的例子。查完订单，下一步调哪个工具，可以让模型选。也可以让模型只做一个判断，读完用户来信，对照规则看能不能退。拿到判断结果，程序就知道该发起退款，还是直接关单。\n回到左边这条轴。现在的检索助手，主流程是程序定好的。下一课做成 Agent，就可以让模型看完结果，自己决定还要不要再查。\n假设模型想再查一次。谁来检查权限、执行 SQL，把结果交回来？还是外面的程序，也就是 Harness。我们写好的只读查询、编号检查、调用次数限制，都能接着用。\n课后试着给这个助手写一份设计草案。挑一个你想交给模型的决定，写清楚哪些检查要保留，最担心出什么错，打算怎么测。\n比如我担心它查到零行就反复试。我会挑两类题，一类以前容易漏查，一类库里确实没有。前一类看能多找回几份，后一类看要多花多少时间。先把预期写下来，下节课用同一批题、同一份数据、相同的调用预算，跟现在的 Workflow 做个对照。"
      ],
      "refs": [
        {
          "kind": "live",
          "group": "",
          "text": "OpenAI · 内部数据助手的工具和查法",
          "url": "https://openai.com/index/inside-our-in-house-data-agent/#:~:text=Early%20on%2C%20we%20exposed"
        },
        {
          "kind": "live",
          "group": "",
          "text": "Google · 两种退款流程",
          "url": "https://developers.googleblog.com/why-we-built-adk-20/#:~:text=Spectrum%20of%20Control"
        },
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
      "seconds": 30,
      "topic": "决定权",
      "layout": "chapter-p5",
      "scriptTarget": [
        "P5-paxis"
      ]
    },
    {
      "id": "P6-pown",
      "segment": "7.5 我是怎么寻找和使用 Skill 的",
      "title": "我是怎么寻找和使用 Skill 的",
      "lead": "把反复交代给 AI 的做法写成一份能重复使用的指导，就是创建个人 Skill 的一个起点。",
      "steps": [
        "我的经验",
        "卡兹克的写法适合我吗"
      ],
      "script": [
        "【操作提示｜停在开场的手写句子上。】\n\n最好用的 Skill，永远是自己根据实际需求创建的 Skill。这是我自己挑工具时最看重的一点。你可以把 Skill 理解成一份写给 AI 的工作指导。哪些事先做，哪些地方要问你，做完拿什么检查，都可以写进去。\n\n比如你经常给社团写活动通知。每次 AI 写完，你都得把第一段客套话删掉，再把报名时间和地点挪到前面。你已经知道自己想要什么了，下次完全可以把这个习惯提前告诉它。",
        "【操作提示｜显示卡兹克的写作例子，指向下方原仓库链接。】\n\n卡兹克开源了一个写公众号的 Skill，专门教 AI 用他的口吻和节奏写文章。这里就有个挺有意思的问题。写得越像卡兹克，就越像你吗？你写的是社团通知，读者可能只想知道自己还能不能报名。\n\n那我为什么还要花时间去找别人写的 Skill 呢？有些工作大家做法差不多，我可以直接借用。有些我想学的是一个内行怎么处理问题。还有一些，光是看到有人这么用 AI，就会让我想到自己以前根本没试过的做法。"
      ],
      "html": "<div class=\"sk-page\">\n<div class=\"sk-opening\" data-role=\"tool\">\n  <div>\n    <div class=\"sk-quote\">最好用的 Skill，<br>永远是自己根据<span>实际需求</span><br>创建的 Skill。</div>\n    <p class=\"sk-question\" data-reveal=\"1\">写得越像卡兹克，就越像你吗？</p>\n  </div>\n  <svg viewBox=\"0 0 420 320\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n<g stroke=\"var(--ink)\" stroke-width=\"3\" filter=\"url(#p-rough)\">\n  <path d=\"M49 57L283 22L324 251L89 293Z\" fill=\"var(--cl)\"/>\n  <g transform=\"rotate(6 210 140)\">\n    <path d=\"M103 25H296L346 75V279H103Z\" fill=\"var(--p-card)\"/>\n    <path d=\"M296 25V75H346\" fill=\"var(--cl)\"/>\n    <path d=\"M145 109H294M145 139H274M145 169H248\" stroke=\"var(--p-rule)\" stroke-width=\"5\"/>\n    <path d=\"M141 209l12 12 21-27M193 211H238M190 238Q226 234 252 238\" stroke=\"var(--c)\" stroke-width=\"6\"/>\n    <path d=\"M138 45V22a15 15 0 0 1 30 0v47a10 10 0 0 1-20 0V30\"/>\n  </g>\n  <g transform=\"rotate(34 315 183)\">\n    <path d=\"M294 58H333V228L314 276L294 228Z\" fill=\"var(--cl)\"/>\n    <path d=\"M294 58V45Q294 36 302 36H325Q333 36 333 45V58Z\" fill=\"var(--risk)\"/>\n    <path d=\"M294 74H333M294 228L304 220L314 228L324 220L333 228M304 220V75M324 220V75\"/>\n    <path d=\"M306 257H322L314 276Z\" fill=\"var(--ink)\"/>\n  </g>\n  <path d=\"M58 108L25 99M60 127L15 140M66 150L42 172\" stroke=\"var(--c)\" stroke-width=\"5\"/>\n</g>\n<text x=\"188\" y=\"77\" transform=\"rotate(6 210 140)\" fill=\"var(--ink)\" font-family=\"var(--p-mono)\" font-size=\"21\" font-weight=\"700\">SKILL.md</text>\n</svg>\n</div></div>",
      "refs": [
        {
          "kind": "live",
          "group": "作者的写作习惯",
          "text": "卡兹克 · khazix-writer",
          "url": "https://github.com/KKKKhazix/khazix-skills/blob/d7d6b2b20e6372e9be012d57897b7113d49b4f96/khazix-writer/SKILL.md"
        }
      ],
      "teaching": [],
      "source": "index.html#pown",
      "seconds": 90,
      "topic": "自己的需求",
      "layout": "chapter-p6",
      "scriptTarget": [
        "P6-pown"
      ]
    },
    {
      "id": "P6-pfind",
      "segment": "7.5 我是怎么寻找和使用 Skill 的",
      "title": "去哪里找好用的 Skill？",
      "lead": "先用任务名和工具名缩小范围。看到感兴趣的条目，回到作者的仓库，确认它读什么、改什么、需要什么权限。",
      "steps": [
        "四类信息来源",
        "带着 CUDA 性能分析的需求找"
      ],
      "script": [
        "【操作提示｜从左边的四个入口讲到右边的英文搜索词。】\n\n找 Skill，我一般会带上自己手头要做的事。想看看已经有哪些选择，可以去 skills.sh 或者 SkillsMP 搜。知道自己用的是哪家的工具，就去官方仓库看它给的例子。平时在公众号、X 或者 B 站上看到一个演示，我会顺着作者给的链接找到 GitHub。\n\n比如我想分析一段 CUDA 代码为什么慢，搜索的时候就把 CUDA、性能分析的英文 profiling，还有 skill 放在一起。",
        "【操作提示｜显示一个候选仓库和试用前的检查项。】\n\n这里有个名字很接近的项目，ncu-cuda-profiling-skill。先读它的说明和 SKILL.md，看看它是要在我机器上跑分析工具，还是可以利用已经有的报告。接着看它调用了哪些脚本、会读哪些目录、会不会把数据发出去。\n\n如果只是想知道它能不能看懂性能报告，我会找一份公开的样例，先看它能否指出具体的指标和依据。工作里的私有报告不用拿去试。"
      ],
      "html": "<div class=\"sk-page\">\n<div class=\"sk-find\">\n  <div class=\"sk-sources\"><div><b>按任务找</b><span><a href=\"https://skills.sh/\" target=\"_blank\" rel=\"noopener\">skills.sh</a>　<a href=\"https://skillsmp.com/\" target=\"_blank\" rel=\"noopener\">SkillsMP</a></span></div><div><b>查源文件</b><span><a href=\"https://github.com/search?q=CUDA+profiling+skill&amp;type=repositories\" target=\"_blank\" rel=\"noopener\">GitHub 搜索</a>　<a href=\"https://github.com/trending\" target=\"_blank\" rel=\"noopener\">Trending</a></span></div><div><b>看官方示例</b><span><a href=\"https://github.com/anthropics/skills\" target=\"_blank\" rel=\"noopener\">Anthropic</a>　<a href=\"https://github.com/openai/plugins\" target=\"_blank\" rel=\"noopener\">OpenAI</a>　<a href=\"https://github.com/vercel-labs/agent-skills\" target=\"_blank\" rel=\"noopener\">Vercel</a></span></div><div><b>关注作者</b><span>X　微信公众号　知乎　B 站</span></div></div>\n  <div class=\"sk-search\" data-role=\"tool\">\n    <h3>想分析一段 CUDA 代码的性能</h3>\n    <div class=\"sk-query\"><svg viewBox=\"0 0 32 32\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><g stroke=\"currentColor\" stroke-width=\"2.6\"><circle cx=\"13\" cy=\"13\" r=\"9.8\"/><path d=\"M21 21L29 29\"/></g></svg>CUDA profiling skill</div>\n    <div data-reveal=\"1\" class=\"sk-find-result\">\n      <a href=\"https://github.com/maxiaosong1124/ncu-cuda-profiling-skill\" target=\"_blank\" rel=\"noopener\">ncu-cuda-profiling-skill</a>\n      <p>读 SKILL.md 和脚本，查文件与网络权限。<br>先拿一份公开样例试用。</p>\n    </div>\n  </div>\n</div></div>",
      "teaching": [],
      "source": "index.html#pfind",
      "seconds": 90,
      "topic": "寻找渠道",
      "layout": "chapter-p6",
      "scriptTarget": [
        "P6-pfind"
      ],
      "refs": []
    },
    {
      "id": "P6-prepos",
      "segment": "7.5 我是怎么寻找和使用 Skill 的",
      "title": "五个值得翻一翻的 Skill 合集",
      "lead": "同一个仓库可以收录很多 Skill。Star 数反映整个仓库受到的关注，挑选时应看具体任务和示例。",
      "steps": [
        "从需求挑仓库",
        "看作者把什么经验写了下来"
      ],
      "script": [
        "【操作提示｜先看前两行，再扫过文档、开发和图文三个方向。】\n\n如果还没想好搜什么，可以先翻翻这五个仓库。第一个是刚才提到的卡兹克。他会把自己反复做的事情整理出来，除了写作，还能看到他怎么调研、怎么分析磁盘空间。第二个是 Matt Pocock，他把程序员遇到的很多问题拆得很小。光是把一件事问清楚，就值得他单独写一份 Skill。\n\n要看文档处理的完整示例，可以去 Anthropic。想了解开发和代码审查，可以看 Addy Osmani。平时写公众号、做封面和文章配图，可以看宝玉的合集。",
        "【操作提示｜指向 Stars 列与日期，随后落到最右边的一列。】\n\n中间这一列是当时整个仓库的 Star 数。一个仓库里可能有几十个不同的 Skill，你很难从这个数字看出哪一个适合你。\n\n我会先挑一个任务，看看作者在哪一步做了我没想到的事。接下来用一个天文社办观星夜的例子，从做报名页面、定候补规则，一直看到最后的项目答辩。"
      ],
      "html": "<div class=\"sk-page\">\n<div class=\"sk-catalog\" data-role=\"tool\">\n  <div class=\"sk-repo sk-head\"><span>GitHub 仓库</span><span>Stars</span><span>什么时候打开</span><span>可以先看</span></div>\n  <div class=\"sk-repo\"><span><svg viewBox=\"0 0 36 30\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 26V5Q2 3 5 3H14L18 8H31Q34 8 34 11V26Z\" fill=\"var(--cl)\" stroke=\"var(--ct)\" stroke-width=\"2\"/><path d=\"M3 12H33\" stroke=\"var(--ct)\" stroke-width=\"2\"/></svg><a href=\"https://github.com/KKKKhazix/khazix-skills\" target=\"_blank\" rel=\"noopener\">KKKKhazix/khazix-skills</a></span><span>24.4k</span><span>想借鉴一个人的日常做法</span><span>写作、调研、磁盘分析</span></div><div class=\"sk-repo\"><span><svg viewBox=\"0 0 36 30\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 26V5Q2 3 5 3H14L18 8H31Q34 8 34 11V26Z\" fill=\"var(--cl)\" stroke=\"var(--ct)\" stroke-width=\"2\"/><path d=\"M3 12H33\" stroke=\"var(--ct)\" stroke-width=\"2\"/></svg><a href=\"https://github.com/mattpocock/skills\" target=\"_blank\" rel=\"noopener\">mattpocock/skills</a></span><span>354k</span><span>有想法，需求还没想清楚</span><span>grilling 分轮追问</span></div><div class=\"sk-repo\"><span><svg viewBox=\"0 0 36 30\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 26V5Q2 3 5 3H14L18 8H31Q34 8 34 11V26Z\" fill=\"var(--cl)\" stroke=\"var(--ct)\" stroke-width=\"2\"/><path d=\"M3 12H33\" stroke=\"var(--ct)\" stroke-width=\"2\"/></svg><a href=\"https://github.com/anthropics/skills\" target=\"_blank\" rel=\"noopener\">anthropics/skills</a></span><span>210k</span><span>想看官方的完整示例</span><span>文档处理、设计、测试</span></div><div class=\"sk-repo\"><span><svg viewBox=\"0 0 36 30\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 26V5Q2 3 5 3H14L18 8H31Q34 8 34 11V26Z\" fill=\"var(--cl)\" stroke=\"var(--ct)\" stroke-width=\"2\"/><path d=\"M3 12H33\" stroke=\"var(--ct)\" stroke-width=\"2\"/></svg><a href=\"https://github.com/addyosmani/agent-skills\" target=\"_blank\" rel=\"noopener\">addyosmani/agent-skills</a></span><span>126k</span><span>想把开发流程分步写清楚</span><span>规划、测试、代码审查</span></div><div class=\"sk-repo\"><span><svg viewBox=\"0 0 36 30\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 26V5Q2 3 5 3H14L18 8H31Q34 8 34 11V26Z\" fill=\"var(--cl)\" stroke=\"var(--ct)\" stroke-width=\"2\"/><path d=\"M3 12H33\" stroke=\"var(--ct)\" stroke-width=\"2\"/></svg><a href=\"https://github.com/JimLiu/baoyu-skills\" target=\"_blank\" rel=\"noopener\">JimLiu/baoyu-skills</a></span><span>28.6k</span><span>想把文章做成图文稿</span><span>封面、插图、排版</span></div>\n  <div class=\"sk-foot\"><span>GitHub 仓库 Star 数约值 · 2026-12-21</span><b data-reveal=\"1\">先看作者怎么做，再用自己的任务试一次。</b></div>\n</div></div>",
      "teaching": [],
      "source": "index.html#prepos",
      "seconds": 90,
      "topic": "GitHub 合集",
      "layout": "chapter-p6",
      "scriptTarget": [
        "P6-prepos"
      ],
      "refs": []
    },
    {
      "id": "P6-pplay",
      "segment": "7.5 我是怎么寻找和使用 Skill 的",
      "title": "让 AI 做一个帮你写 Prompt 的界面",
      "lead": "Playground 把不容易描述的偏好变成控件。试试「宽松」，再只恢复圆角，观察下方那条可以复制的要求。",
      "steps": [
        "卡片有点挤",
        "试一试宽松",
        "只保留偏离默认值的要求"
      ],
      "script": [
        "【操作提示｜保留默认值，指向活动卡片和两条滑块。】\n\n假设天文社请你做了这个报名页，社长看完说，卡片有点挤，能不能让它舒服一点？你可能也觉得有点挤，可是要你直接写一段 Prompt，说四周到底应该空出多少个像素，这就不太好答了。\n\nAnthropic 的 Playground 提供了一个很有意思的做法。让 AI 先做一个能调参数、看预览，还能帮你写 Prompt 的小网页。这里是按这个思路做的课程示例。",
        "【操作提示｜前进一步切到宽松预设。可拖动滑块，再点宽松恢复。】\n\n我把内边距从十二改到二十八，信息离边框远了一点。宽松这个预设还顺便把圆角调到了二十。现在看最下面，Prompt 已经跟着变了，两处要求都在。\n\n你可以来回拖动滑块，直到它看着合适。这里最方便的一点是，你只需要判断眼前两个效果哪一个更好，就能把自己的选择表达出来。",
        "【操作提示｜前进一步只恢复圆角。指向输出行，可点复制。】\n\n假设我觉得留白合适，但原来的圆角更好看。把圆角恢复到十二以后，下面只剩一条要求，把观星夜报名卡片的四周内边距设成二十八像素。\n\n这是原作者特意写进去的一条规则。只写跟默认值不同的选择，还得把对象讲清楚。复制出去，另一个没见过这个调节界面的 AI，也知道我想改哪个组件、改哪个属性。以后再碰到说不清的视觉偏好，可以先请 AI 做个这样的工具。"
      ],
      "html": "<div class=\"sk-page\">\n<div class=\"sk-play\" data-role=\"tool\">\n  <div class=\"sk-adjust\">\n    <h3>“这张活动卡片有点挤。”</h3>\n    <label>内边距 <input type=\"range\" min=\"8\" max=\"36\" step=\"2\" value=\"12\" data-size=\"pad\"><output>12 px</output></label>\n    <label>圆角 <input type=\"range\" min=\"0\" max=\"36\" step=\"2\" value=\"12\" data-size=\"radius\"><output>12 px</output></label>\n    <div class=\"sk-btns\"><button data-preset=\"0\">默认</button><button data-preset=\"1\">宽松</button><button data-preset=\"2\">只恢复圆角</button></div>\n  </div>\n  <div class=\"sk-stage\">\n    <div class=\"sk-event\"><svg viewBox=\"0 0 420 115\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n<path fill=\"#182e51\" d=\"M0 0H420V115H0Z\"/><circle cx=\"18\" cy=\"22\" r=\"2\" fill=\"#fff8d9\"/><circle cx=\"61\" cy=\"17\" r=\"1.5\" fill=\"#fff8d9\"/><circle cx=\"136\" cy=\"28\" r=\"1.5\" fill=\"#fff8d9\"/><circle cx=\"191\" cy=\"47\" r=\"2\" fill=\"#fff8d9\"/><circle cx=\"223\" cy=\"13\" r=\"1.4\" fill=\"#fff8d9\"/><circle cx=\"279\" cy=\"47\" r=\"1.5\" fill=\"#fff8d9\"/><circle cx=\"315\" cy=\"23\" r=\"1.3\" fill=\"#fff8d9\"/><circle cx=\"370\" cy=\"54\" r=\"2\" fill=\"#fff8d9\"/><circle cx=\"394\" cy=\"18\" r=\"1.5\" fill=\"#fff8d9\"/><circle cx=\"123\" cy=\"66\" r=\"2\" fill=\"#fff8d9\"/>\n<circle cx=\"345\" cy=\"31\" r=\"21\" fill=\"#ffdf98\"/><circle cx=\"336\" cy=\"23\" r=\"18\" fill=\"#182e51\"/>\n<path d=\"M32 49L38 55L45 49L39 56L45 63L38 57L30 63L37 56Z\" fill=\"#ffdf98\"/>\n<path d=\"M0 79L32 64L76 87L98 75L145 98L232 53L264 78L291 71L349 92L420 54V115H0Z\" fill=\"#486984\"/>\n<path d=\"M0 88L64 77L115 99L195 88L255 101L325 72L374 86L420 67V115H0Z\" fill=\"#0d655e\"/>\n<path d=\"M0 91Q134 119 208 102T420 89V115H0Z\" fill=\"#0c2639\"/>\n<g stroke=\"#0c2639\" stroke-width=\"4\"><path d=\"M79 62L56 109M79 62L101 109M79 62V105\"/>\n<path d=\"M48 64L108 31L116 46L54 73Z\" fill=\"#fff4d9\"/><path d=\"M104 33L111 47M58 60L63 69\"/></g></svg><div><b>天文社 · 观星夜</b><span>周五 19:30</span></div></div>\n  </div>\n  <div class=\"sk-output\"><b>Prompt</b><span aria-live=\"polite\"></span><button data-prompt-copy>复制</button></div>\n</div></div>",
      "refs": [
        {
          "kind": "live",
          "group": "交互示意依据",
          "text": "Anthropic · Playground",
          "url": "https://github.com/anthropics/claude-plugins-official/blob/c9308d8f85c0dd11919e9c9620743e5246980241/plugins/playground/skills/playground/SKILL.md#L25-L35"
        }
      ],
      "teaching": [],
      "source": "index.html#pplay",
      "seconds": 120,
      "topic": "三个有趣的 Skill",
      "layout": "chapter-p6",
      "scriptTarget": [
        "P6-pplay"
      ]
    },
    {
      "id": "P6-pgrill",
      "segment": "7.5 我是怎么寻找和使用 Skill 的",
      "title": "让 AI 反过来拷问你",
      "lead": "Grilling 把现在能决定的问题放在同一轮。选一种递补方式，观察下一轮还有什么需要问。",
      "steps": [
        "报名满了，怎么递补",
        "换个决定，下一问也变",
        "写成能检查的规则"
      ],
      "script": [
        "【操作提示｜先看第一轮，暂时保留“先通知，等确认”。】\n\n页面做好了，社长又说，活动报满以后，加个候补功能吧。要是直接开始写代码，AI 可能就替你做了几个本来应该由你做的决定。\n\nMatt Pocock 的 Grilling 就是让 AI 反过来拷问你。比如按什么顺序排队，有人取消以后空位怎么分，这两个问题现在就能谈。我们先定按报名时间排，空位出来之后先通知第一位，等他确认。",
        "【操作提示｜显示第二轮。点自动递补，再切回先通知、等确认。】\n\n既然要等，就得问一句，给这位同学留多久？这里我们约定两小时。现在换个回答试试，假如第一位同学直接递补成功，还需要问他等多久吗？你看，问题变成了怎么告诉他已经报上了。\n\n所以这份 Skill 是分轮问。能一起决定的就一起问，依赖前面答案的问题放到下一轮。至于项目里已经有没有通知功能，让 AI 自己去查代码。哪些规则需要人拍板，这才值得问。",
        "【操作提示｜选中先通知、等确认，显示 19:00 至 21:00 的例子。】\n\n我们回到等确认的方案。假设周三晚上七点发出通知，到了九点还没有确认，系统应该把名额顺延给下一位。\n\n现在再回头看最开始那句加个候补功能。多问这两轮，我们已经得到了一条可以检查的规则。拿它去看程序到底在九点做了什么，就能判断实现得对不对。"
      ],
      "html": "<div class=\"sk-page\">\n<div class=\"sk-grill\">\n  <div class=\"sk-round\" data-role=\"agent\">\n    <small>第一轮 · 需求讨论示例</small>\n    <h3>“给观星夜加个候补功能。”</h3>\n    <p>按什么顺序排队？<b>按报名时间。</b></p>\n    <p>有人取消，空位怎么分？</p>\n    <div class=\"sk-btns\"><button data-branch=\"confirm\" aria-pressed=\"true\">先通知，等确认</button><button data-branch=\"auto\" aria-pressed=\"false\">自动递补</button></div>\n  </div>\n  <div class=\"sk-next\" data-reveal=\"1\" data-role=\"tool\">\n    <small>第二轮 · 取决于前面的选择</small>\n    <div data-answer=\"confirm\">\n      <h3>通知发出后，名额留多久？</h3>\n      <p>给 2 小时。到期还没确认，就通知下一位。</p>\n      <div class=\"sk-policy\" data-reveal=\"2\">19:00 发出通知，21:00 仍未确认<br><b>名额顺延给下一位</b></div>\n    </div>\n    <div data-answer=\"auto\" hidden>\n      <h3>递补成功后，怎么告知本人？</h3>\n      <p>发站内通知，告诉他已经报名成功。</p>\n      <div class=\"sk-policy\" data-reveal=\"2\">19:00 有人取消，第一位候补自动补上<br><b>立即通知本人，不用等确认</b></div>\n    </div>\n  </div>\n</div></div>",
      "refs": [
        {
          "kind": "live",
          "group": "追问方法",
          "text": "Matt Pocock · Grilling",
          "url": "https://github.com/mattpocock/skills/blob/6634aff3416b6cd9cc6ac825ab68349096ff35eb/skills/productivity/grilling/SKILL.md#L6-L30"
        }
      ],
      "teaching": [],
      "source": "index.html#pgrill",
      "seconds": 120,
      "topic": "三个有趣的 Skill",
      "layout": "chapter-p6",
      "scriptTarget": [
        "P6-pgrill"
      ]
    },
    {
      "id": "P6-pslides",
      "segment": "7.5 我是怎么寻找和使用 Skill 的",
      "title": "答辩 PPT，先看三种风格再选",
      "lead": "Frontend Slides 用真实标题生成单页预览，再展开成浏览器播放的 HTML 演示文稿。这里可以切换封面和正文页，检查同一套设计能否放下候补规则。",
      "steps": [
        "同一份内容，三种封面",
        "正文页还读得清吗"
      ],
      "script": [
        "【操作提示｜展示三份封面，可点任一封面选择。】\n\n项目做完，期末还要答辩。如果让你用几个形容词描述喜欢的 PPT 风格，可能说了半天，做出来还是跟想象中不一样。\n\nZara Zhang 的 Frontend Slides 会先用你的内容做三份单页预览。这三张是我们为观星夜画的样稿。左边用行星轨道，中间像一张纸质星图，右边是傍晚的山。挑一张你愿意拿来做答辩的，通常就比从头描述一套设计容易多了。",
        "【操作提示｜切到正文页，再用封面、正文页两个按钮来回比较。】\n\n我还会多做一步，把刚才那条候补规则放进去看看。第一眼能不能看到两小时？坐在教室最后一排，三行字能不能读清楚？有时候封面看起来很好，换成正文才发现字太小了。\n\n这个工具最后生成的是浏览器里放映的 HTML 演示文稿，也可以把现有 PowerPoint 转成网页。如果老师要求交一个可编辑的 PowerPoint 文件，就要提前确认交付格式。"
      ],
      "html": "<div class=\"sk-page\">\n<div class=\"sk-design\" data-role=\"tool\">\n  <div class=\"sk-tabs\"><b>观星夜项目答辩 · 自编样稿</b>\n    <div class=\"sk-btns\"><button data-view=\"cover\">封面</button><button data-view=\"info\">正文页</button></div>\n  </div>\n  <div class=\"sk-covers\">\n<button class=\"sk-theme\" data-style=\"0\" aria-pressed=\"true\">\n  <span class=\"sk-sample\">\n    <span class=\"sk-cover\"><svg viewBox=\"0 0 360 200\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n<g transform=\"rotate(-35 265 92)\" stroke=\"#a8dbd4\" stroke-width=\"1.1\">\n<circle cx=\"265\" cy=\"92\" r=\"111\"/><circle cx=\"265\" cy=\"92\" r=\"89\"/><circle cx=\"265\" cy=\"92\" r=\"66\"/>\n<ellipse cx=\"265\" cy=\"92\" rx=\"155\" ry=\"26\"/><circle cx=\"265\" cy=\"92\" r=\"43\" fill=\"#ffcc70\" stroke=\"none\"/>\n<path d=\"M136 107Q265 133 390 107\"/><circle cx=\"355\" cy=\"93\" r=\"7\" fill=\"#f7f3e9\"/>\n</g></svg><span>天文社　/　项目答辩</span><strong>观星夜<br>报名系统</strong></span>\n    <span class=\"sk-info\" hidden><strong>有了空位，谁来补？</strong><span>01　按报名时间排列候补</span><span>02　通知第一位，保留 2 小时</span><span>03　到期未确认，通知下一位</span></span>\n  </span>\n  <span class=\"sk-name\">深空轨道</span>\n</button>\n<button class=\"sk-theme\" data-style=\"1\" aria-pressed=\"false\">\n  <span class=\"sk-sample\">\n    <span class=\"sk-cover\"><svg viewBox=\"0 0 360 200\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n<g stroke=\"#243042\" stroke-width=\"1.4\"><path d=\"M210 192L302 155L269 89L343 51L288 13L269 89L204 73L210 192\"/>\n<circle cx=\"269\" cy=\"89\" r=\"56\" stroke-dasharray=\"3 6\"/></g>\n<g fill=\"#b64a21\"><circle cx=\"210\" cy=\"192\" r=\"7\"/><circle cx=\"302\" cy=\"155\" r=\"7\"/><circle cx=\"343\" cy=\"51\" r=\"7\"/>\n<circle cx=\"288\" cy=\"13\" r=\"6\"/><circle cx=\"204\" cy=\"73\" r=\"6\"/><path d=\"M269 52Q269 89 307 89Q269 89 269 125Q269 89 232 89Q269 89 269 52\"/></g></svg><span>天文社　/　项目答辩</span><strong>观星夜<br>报名系统</strong></span>\n    <span class=\"sk-info\" hidden><strong>有了空位，谁来补？</strong><span>01　按报名时间排列候补</span><span>02　通知第一位，保留 2 小时</span><span>03　到期未确认，通知下一位</span></span>\n  </span>\n  <span class=\"sk-name\">纸上星图</span>\n</button>\n<button class=\"sk-theme\" data-style=\"2\" aria-pressed=\"false\">\n  <span class=\"sk-sample\">\n    <span class=\"sk-cover\"><svg viewBox=\"0 0 360 200\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">\n<circle cx=\"279\" cy=\"74\" r=\"50\" fill=\"#ffedab\"/>\n<path d=\"M0 147L74 118L132 150L215 99L267 134L360 86V200H0Z\" fill=\"#e78a5c\"/>\n<path d=\"M0 143L87 179L178 143L230 158L315 109L360 122V200H0Z\" fill=\"#285d55\"/>\n<path d=\"M0 180L58 169L116 185L232 167L301 141L360 183V200H0Z\" fill=\"#102e37\"/></svg><span>天文社　/　项目答辩</span><strong>观星夜<br>报名系统</strong></span>\n    <span class=\"sk-info\" hidden><strong>有了空位，谁来补？</strong><span>01　按报名时间排列候补</span><span>02　通知第一位，保留 2 小时</span><span>03　到期未确认，通知下一位</span></span>\n  </span>\n  <span class=\"sk-name\">山间暮色</span>\n</button></div>\n</div></div>",
      "refs": [
        {
          "kind": "live",
          "group": "HTML 演示文稿",
          "text": "Zara Zhang · Frontend Slides",
          "url": "https://github.com/zarazhangrui/frontend-slides"
        },
        {
          "kind": "live",
          "group": "",
          "text": "三版预览的写法",
          "url": "https://github.com/zarazhangrui/frontend-slides/blob/9906a34d640d2111f724544cbc50f7f130569ae1/SKILL.md#L134-L157"
        }
      ],
      "teaching": [],
      "source": "index.html#pslides",
      "seconds": 120,
      "topic": "三个有趣的 Skill",
      "layout": "chapter-p6",
      "scriptTarget": [
        "P6-pslides"
      ]
    },
    {
      "id": "P6-pgpu",
      "segment": "7.5 我是怎么寻找和使用 Skill 的",
      "title": "做 CUDA 开发时，我常用这三个仓库",
      "lead": "三个层次的问题，需要不同的证据。第一个仓库提供文档和源码检索，第二个能分析推理的运行记录，第三个聚焦单个 GPU 内核。",
      "steps": [
        "三个不同的问题",
        "按问题选择仓库"
      ],
      "script": [
        "【操作提示｜顺着文档、时间线和放大镜依次讲三个问题。】\n\n说几个我平时做 CUDA 开发会用到的仓库。CUDA 是在 NVIDIA 的 GPU 上编写并行程序的一套开发平台。就算你没写过 CUDA，也可以先看我碰到的是哪一类问题。\n\n一种是某条指令到底怎么用，我想看文档和能工作的代码。另一种是一次模型推理花的时间太长，我得知道时间花在哪一步。再往下，已经找到某个特别耗时的 GPU 内核，也就是在 GPU 上执行的一段程序，我才会去追问这段程序为什么慢。",
        "【操作提示｜显示对应的三个仓库入口。】\n\n查资料，我会看 slowlyC 的 agent-gpu-skills。里面既有 CUDA 和 PTX 的文档，也有 CUTLASS 这些库的源码检索入口。想看整段推理，可以看 BBuf 的合集。里面有读取 Torch Profiler 记录的工具，能对着时间线找实际执行过的操作。\n\n如果问题已经缩小到一个 GPU 内核，就可以用右边的 Skill，配合 NVIDIA 的 Nsight Compute 看更细的指标。你做前端或者后端也可以这样找。先分清自己是缺一段用法、缺一次运行记录，还是需要解释记录里的某个现象。"
      ],
      "html": "<div class=\"sk-page\"><div class=\"sk-gpu\"><div data-role=\"tool\"><svg viewBox=\"0 0 160 110\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><g stroke=\"var(--ct)\" stroke-width=\"3.2\" filter=\"url(#p-rough)\">\n<path d=\"M18 22Q51 9 79 32Q111 9 144 22V85Q110 74 79 94Q47 74 18 85Z\" fill=\"var(--cl)\"/>\n<path d=\"M79 32V94M30 37Q47 32 65 43M30 50Q47 45 65 56M30 63Q46 58 58 66M102 40L94 48L102 56M122 40L130 48L122 56M116 36L107 60\"/></g></svg><h3>查资料</h3><p>这条 CUDA 指令怎么用？<br>查文档，再看 CUTLASS 源码。</p>\n      <div data-reveal=\"1\"><a href=\"https://github.com/slowlyC/agent-gpu-skills\" target=\"_blank\" rel=\"noopener\">agent-gpu-skills</a></div></div><div data-role=\"agent\"><svg viewBox=\"0 0 160 110\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><g stroke=\"var(--ct)\" stroke-width=\"3.2\" filter=\"url(#p-rough)\">\n<path d=\"M7 9V94H155M18 20H146M18 49H146M18 78H146\" stroke-dasharray=\"3 6\"/>\n<g fill=\"var(--cl)\"><rect x=\"18\" y=\"13\" width=\"76\" height=\"15\" rx=\"3\"/><rect x=\"102\" y=\"13\" width=\"44\" height=\"15\" rx=\"3\"/>\n<rect x=\"42\" y=\"41\" width=\"25\" height=\"15\" rx=\"3\"/><rect x=\"112\" y=\"41\" width=\"34\" height=\"15\" rx=\"3\"/>\n<rect x=\"54\" y=\"70\" width=\"80\" height=\"15\" rx=\"3\"/></g><rect x=\"73\" y=\"41\" width=\"30\" height=\"15\" rx=\"3\" fill=\"var(--c)\"/></g></svg><h3>看整段推理</h3><p>时间花在了哪一步？<br>读 Torch Profiler 的时间线。</p>\n      <div data-reveal=\"1\"><a href=\"https://github.com/BBuf/AI-Infra-Auto-Driven-SKILLS\" target=\"_blank\" rel=\"noopener\">AI-Infra-Auto-Driven-SKILLS</a></div></div><div data-role=\"ctx\"><svg viewBox=\"0 0 160 110\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><g stroke=\"var(--ct)\" stroke-width=\"3.2\" filter=\"url(#p-rough)\">\n<circle cx=\"72\" cy=\"45\" r=\"37\" fill=\"var(--cl)\"/>\n<path d=\"M98 71L131 99\" stroke-width=\"11\"/><path d=\"M49 58V48M62 58V36M75 58V24M88 58V40\" stroke-width=\"7\"/></g></svg><h3>看单个算子</h3><p>这个 GPU 内核慢在哪儿？<br>用 Nsight Compute 查指标。</p>\n      <div data-reveal=\"1\"><a href=\"https://github.com/maxiaosong1124/ncu-cuda-profiling-skill\" target=\"_blank\" rel=\"noopener\">ncu-cuda-profiling-skill</a></div></div></div></div>",
      "teaching": [],
      "source": "index.html#pgpu",
      "seconds": 90,
      "topic": "我的 CUDA 工具",
      "layout": "chapter-p6",
      "scriptTarget": [
        "P6-pgpu"
      ],
      "refs": []
    },
    {
      "id": "P6-prules",
      "segment": "7.5 我是怎么寻找和使用 Skill 的",
      "title": "没有实测，能写“优化成功”吗？",
      "lead": "把容易漏掉的验证步骤写进自己的 Skill。没有基线或复测，就保留假设和下一步要查的证据。",
      "steps": [
        "一句过早下的结论",
        "给自己的 Skill 加上验证规则"
      ],
      "script": [
        "【操作提示｜先停在未经实测的性能判断。】\n\n假设 AI 帮我改了段代码，最后写了一句，改用了共享内存，性能已经明显提升。代码确实改了，可是我们一次都还没跑过。那前半句话可以看代码确认，后半句话靠什么确认呢？",
        "【操作提示｜展开示例规则，停在最后一条。】\n\n我会把反复提醒 AI 的几件事写进自己的 Skill。先说清哪张卡、什么架构、输入有多大。把原来的结果和耗时记下来，再拿性能分析数据去找值得改的地方。改完先对一下输出，确认算对了，再用相同条件比较时间。\n\n要是手头根本没有这张卡，结论就写性能未测。可以解释为什么值得试，也可以告诉我还得补什么实验。这就是我说的根据自己需求创建 Skill。别人的工具告诉你怎样拿到数据，你把自己接受一个结论需要哪些证据也写进去。"
      ],
      "html": "<div class=\"sk-page\">\n<div class=\"sk-rules\">\n  <div class=\"sk-claim\" data-role=\"gate\">\n    <small>假设只改了代码，还没有运行</small>\n    <p>“改用了共享内存，<br>性能已经<span>明显提升</span>。”</p>\n    <div data-reveal=\"1\" data-role=\"tool\">改成 <b>“性能未测”</b><br>先检查输出，再比较耗时。</div>\n  </div>\n  <div class=\"sk-file\" data-reveal=\"1\">\n    <div>SKILL.md <span>我的 CUDA 验证规则 · 示例</span></div>\n    <ol>\n      <li>写清 GPU 型号、架构和输入规模。</li>\n      <li>保留原版结果与耗时，作为基线。</li>\n      <li>用性能分析数据定位瓶颈。</li>\n      <li>改后先核对结果，再同条件复测。</li>\n      <li><b>没有实测的数据，标明“未测”。</b></li>\n    </ol>\n  </div>\n</div></div>",
      "teaching": [],
      "source": "index.html#prules",
      "seconds": 90,
      "topic": "我的 CUDA 工具",
      "layout": "chapter-p6",
      "scriptTarget": [
        "P6-prules"
      ],
      "refs": []
    },
    {
      "id": "P6-pwrite",
      "segment": "7.5 我是怎么寻找和使用 Skill 的",
      "title": "让 AI 写出来的通知，更像你写的",
      "lead": "Humanizer 可以帮你删掉空话。改完再对照原稿，尤其检查时间、操作要求和没有按时操作的后果。",
      "steps": [
        "哪句话能帮候补同学做决定",
        "删空话，保留时间和后果",
        "把反复交代的事写成自己的规则"
      ],
      "script": [
        "【操作提示｜读原稿，找到 2 小时这个条件。】\n\n最后分享一个大家都能试的写作工具。还记得观星夜的候补规则吗？现在第一位候补同学刚收到这条通知。他最关心的是我有没有机会参加、还要做什么、最晚什么时候得做。读到第一句结束，这几件事一件也没弄明白。",
        "【操作提示｜把两版文字放在一起，检查计时起点、时限与后果。】\n\n中文可以看 Humanizer-zh，英文可以看 Humanizer。右边是我们自己改的一版。把那句机制全面升级删掉，直接说有空位了。再核对一下，从收到通知开始算，两小时之内确认，没确认就顺延给下一位。这些事实都得留下。\n\n如果改完只剩一句请尽快确认，读起来再顺，这条通知也不够用。",
        "【操作提示｜落到下方的个人写作规则，结束本节。】\n\n现在可以把自己的要求写出来了。以后替天文社写通知，先说对方要做什么，写清截止时间和逾期的后果。如果材料里没写，就先问我。\n\n回想一下，你最近哪句话已经对 AI 说过好几遍了？把它写下来，找上一次出错的例子再试一遍。这就是你自己那份 Skill 的起点。"
      ],
      "html": "<div class=\"sk-page\">\n<div class=\"sk-write\">\n  <div class=\"sk-edits\">\n    <div data-role=\"gate\">\n      <small>天文社 · 通知原稿</small>\n      <p><span>为进一步提升同学们的报名体验，观星夜活动候补机制现已全面升级。</span>现有一个空位，请在收到通知后 <b>2 小时内</b>确认，逾期名额将顺延给下一位。</p>\n    </div>\n    <div data-role=\"tool\" data-reveal=\"1\">\n      <small>改写示例</small>\n      <p>观星夜有空位了！请在收到通知后 <b>2 小时内</b>确认。到时没确认，名额就留给下一位同学。</p>\n    </div>\n  </div>\n  <div class=\"sk-personal\" data-reveal=\"2\" data-role=\"tool\">我的写作规则 <b>先说要做什么，写清截止时间和逾期后果。</b></div>\n</div></div>",
      "refs": [
        {
          "kind": "live",
          "group": "中文",
          "text": "op7418 · Humanizer-zh",
          "url": "https://github.com/op7418/Humanizer-zh/blob/f4518a8eab97b8bfebc66a89d34320a89bef6930/SKILL.md"
        },
        {
          "kind": "live",
          "group": "英文",
          "text": "blader · humanizer",
          "url": "https://github.com/blader/humanizer/blob/772ddef05eaca885ea74a24eb3ff56c96a200a3b/SKILL.md"
        }
      ],
      "teaching": [],
      "source": "index.html#pwrite",
      "seconds": 90,
      "topic": "文字润色",
      "layout": "chapter-p6",
      "scriptTarget": [
        "P6-pwrite"
      ]
    }
  ],
  "segments": [],
  "sectionSegments": {
    "7.1 三课关系、产品与数据": [
      {
        "label": "认识 Harness",
        "seconds": 120
      },
      {
        "label": "要做的产品",
        "seconds": 90
      },
      {
        "label": "三课关系",
        "seconds": 60
      },
      {
        "label": "认识数据",
        "seconds": 390
      }
    ],
    "7.2 拿到产品需求，怎样设计初步 workflow": [
      {
        "label": "成品预览",
        "seconds": 30
      },
      {
        "label": "三步流程",
        "seconds": 30
      },
      {
        "label": "SPEC 拆解",
        "seconds": 270
      },
      {
        "label": "方法小结",
        "seconds": 30
      }
    ],
    "7.3 产品有第一版后，怎样有依据地迭代": [
      {
        "label": "7.3.1 搭评测体系与工具选型",
        "seconds": 60,
        "shortLabel": "搭评测体系"
      },
      {
        "label": "7.3.2 建评测集与跑初版基线",
        "seconds": 180,
        "shortLabel": "建题集与跑基线"
      },
      {
        "label": "7.3.3 迭代方法论：从读结果到判去留",
        "seconds": 180,
        "shortLabel": "迭代方法论"
      },
      {
        "label": "7.3.5 总结：协作迭代三条原则",
        "seconds": 30,
        "shortLabel": "总结"
      }
    ],
    "7.4 从产品运行理解 Harness": [
      {
        "label": "运行机制",
        "seconds": 210
      },
      {
        "label": "决定权",
        "seconds": 30
      }
    ],
    "7.5 我是怎么寻找和使用 Skill 的": [
      {
        "label": "自己的需求",
        "seconds": 90
      },
      {
        "label": "寻找渠道",
        "seconds": 90
      },
      {
        "label": "GitHub 合集",
        "seconds": 90
      },
      {
        "label": "三个有趣的 Skill",
        "seconds": 360
      },
      {
        "label": "我的 CUDA 工具",
        "seconds": 180
      },
      {
        "label": "文字润色",
        "seconds": 90
      }
    ]
  },
  "lessonUrls": {
    "0": "lessons/01-data/index.html",
    "1": "lessons/02-workflow/index.html",
    "2": "lessons/03-iteration/index.html",
    "3": "lessons/04-harness/index.html",
    "4": "lessons/05-skills/index.html",
    "-1": "../ch06/lessons/05-chatgpt-tricks/index.html"
  }
};
