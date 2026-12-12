window.lesson = {
  "title": "怎样判断这条 GSD 流程符合预期",
  "chapter": "第 6 章 · 社区 SDD",
  "section": "06.03",
  "summary": "对照原需求检查 GSD 的计划，用旧图提示的例子判断该补计划，还是该查代码。",
  "prep": [
    "保留 6.2 的工作区，打开 docs/specs/ 和 .planning/。对照原验收、REQ-CR01 和 AC-CR01-1 到 4，找出各自的任务和检查方法。",
    "查看阶段计划是否在三个任务以内、是否逐项修改、何时停下让人检查。用 git status 和差异核对源码及锁文件，不在本节改产品代码。",
    "实操后补 p24 的画面、结论和口播。记录能否开始开发、理由、待补项，以及一处需要人看界面的地方。"
  ],
  "scenes": [
    {
      "id": "p21",
      "segment": "为什么要检查",
      "label": "怎样判断这条 GSD 流程符合预期",
      "title": "怎样判断这条 GSD 流程符合预期？",
      "lead": "拿原需求对照计划，看每条要求有没有人做、有没有办法检查",
      "html": "<div class=\"wf62 review63\"><div class=\"wf-route\"><div data-reveal=\"0\"><b>6.2</b><strong>制订计划</strong>给旧图加一句提示</div><div data-reveal=\"1\"><b>6.3</b><strong>检查计划</strong>四种情况都安排了吗？</div><div data-reveal=\"2\"><b>6.4</b><strong>按计划开发</strong>检查通过后，先写测试</div></div></div>",
      "steps": [
        "回到旧图提示",
        "核对四种情况",
        "何时开始写测试"
      ],
      "script": [
        "【操作提示｜指向制订计划】\n\n上一节，我们请 GSD 给旧图加提示这件事排了个计划。",
        "【操作提示｜指向检查计划】\n\n当时我们挑了一种情况：两边都输错，只修好一边，提示还得留着。那另外三种呢？",
        "【操作提示｜指向按计划开发】\n\n开工前，咱们先看看这四种情况在计划里都能不能找到。"
      ],
      "layout": "lesson-cover",
      "teaching": [],
      "source": "index.html#p21",
      "seconds": 90
    },
    {
      "id": "p22",
      "segment": "为什么要检查",
      "label": "AI 说计划做好了，为什么还要检查",
      "title": "AI 说计划做好了，为什么还要检查？",
      "lead": "计划写完了，也可能漏掉一条需求",
      "html": "<div class=\"wf62 review63\">\n     <div class=\"wf-pair\">\n       <div data-reveal=\"0\"><strong>示例 · AI 的回复</strong>“计划已经写好了。”</div>\n       <div data-reveal=\"1\"><strong>计划里列了三种情况</strong>\n         ① 一边输错<br>② 两边都错，只修好一边<br>③ 两边都修好，重新比较</div>\n     </div>\n     <div class=\"wf-banner\" data-reveal=\"2\"><b class=\"wf-error\">漏了第 ④ 种</b>　新开页面，第一次就输错</div></div>",
      "steps": [
        "示例回复",
        "三种情况的共同点",
        "从来没有旧图"
      ],
      "script": [
        "【操作提示｜指向示例回复】\n\n假设 AI 回了这么一句：“计划已经写好了。”打开一看，它安排了三项检查。",
        "【操作提示｜指向右侧三行】\n\n从一边输错，到两边都修好，这三种情况有个共同点：页面之前都成功比较过，已经有一张图了。",
        "【操作提示｜指向第四种情况】\n\n要是刚打开页面，第一回就输错了呢？根本没有上次的结果。这时候要是还冒出一句“上次有效结果”，用户就糊涂了。"
      ],
      "teaching": [],
      "source": "index.html#p22",
      "seconds": 90
    },
    {
      "id": "p23",
      "segment": "怎么检查",
      "label": "检查一份计划，主要看什么",
      "title": "检查一份计划，主要看什么？",
      "lead": "看需求有没有变、检查有没有漏、能改哪里、什么时候要停",
      "html": "<div class=\"wf62 review63\"><div class=\"wf-route\"><div data-reveal=\"0\"><b>01</b><strong>需求对吗？</strong>要保留旧图，还是清空？</div><div data-reveal=\"1\"><b>02</b><strong>检查全吗？</strong>第一次就输错，测了吗？</div><div data-reveal=\"2\"><b>03</b><strong>能改哪里？</strong>要动比较算法吗？</div><div data-reveal=\"3\"><b>04</b><strong>何时停下？</strong>哪一步得等人确认？</div></div></div>",
      "steps": [
        "需求",
        "检查",
        "范围",
        "停下确认"
      ],
      "script": [
        "【操作提示｜指向需求】\n\n看计划时，我会先打开原来的需求。比如，输入错了要保留旧图，要是计划里写着清空，方向就反了。",
        "【操作提示｜指向检查】\n\n再看每种情况打算怎么测。只写一句“测试错误输入”，看不出它会不会新开页面试一次。",
        "【操作提示｜指向范围】\n\n接着看它准备动哪些文件。加一句提示，怎么还要改比较算法？",
        "【操作提示｜指向停下确认】\n\n碰到这种事，我希望它先停下来，等我看过再继续。咱们先把前两个问题放在一起看。"
      ],
      "teaching": [],
      "source": "index.html#p23",
      "seconds": 120
    },
    {
      "id": "p23a",
      "segment": "怎么检查",
      "label": "怎么知道 AI 有没有误解或漏掉需求",
      "title": "怎么知道 AI 有没有误解或漏掉需求？",
      "lead": "从原需求出发，逐条找出计划里要检查的结果",
      "html": "<div class=\"wf62 review63\"><div class=\"wf-row\" data-reveal=\"0\"><span>① 一边输错</span><b data-reveal=\"0\">保留旧图和摘要，提示这是上次的结果</b></div><div class=\"wf-row\" data-reveal=\"1\"><span>② 两边都错，只修好一边</span><b data-reveal=\"1\">还有一边错，旧图和提示都要留着</b></div><div class=\"wf-row\" data-reveal=\"2\"><span>③ 两边都修好，重新比较</span><b data-reveal=\"2\">显示新结果，旧图提示消失</b></div><div class=\"wf-row\" data-reveal=\"3\"><span>④ 第一次就输错</span><b data-reveal=\"3\"><span class=\"wf-error\">示例计划漏了这条</span>　应当只报错，没有旧图和提示</b></div><div class=\"wf-note\" data-reveal=\"4\">程序查提示有没有出现　·　人看提示和图放在一起会不会看错</div></div>",
      "steps": [
        "旧图还在",
        "只修好一边",
        "重新比较",
        "补上第四条",
        "人看什么"
      ],
      "script": [
        "【操作提示｜指向第一行】\n\n按原需求，先成功比较一次，再把 After 改错。要检查三样东西：旧图在不在，摘要在不在，有没有告诉用户这是上次的结果。",
        "【操作提示｜指向第二行】\n\n现在把 Before 也改错，再单独修好 After。左边还是错的，这时候就把提示撤掉，用户会以为图已经更新了。",
        "【操作提示｜指向第三行】\n\n等两边都改对，重新比较成功，这时才该撤掉提示。",
        "【操作提示｜指向第四行】\n\n刚才那份示例计划少的就是这一行。补的时候要写清楚，新开页面，第一次就输错，只报输入错误，不显示旧图，也没有旧图提示。",
        "【操作提示｜指向程序和人的分工】\n\n程序能查到页面上有没有这行字。可要是提示在最上面，图在最下面，手机上得翻两屏才能看到图，人还看得出它们说的是一回事吗？这就得打开页面看了。"
      ],
      "teaching": [],
      "source": "index.html#p23a",
      "seconds": 150
    },
    {
      "id": "p23b",
      "segment": "怎么检查",
      "label": "怎么防止 AI 改了不该改的地方",
      "title": "怎么防止 AI 改了不该改的地方？",
      "lead": "写清楚允许改的文件，超出范围就停下来问人",
      "html": "<div class=\"wf62 review63\"><div class=\"wf-row\" data-reveal=\"0\"><span>“完善提示功能”</span><b data-reveal=\"0\">只改结果区的提示和对应测试</b></div><div class=\"wf-row\" data-reveal=\"1\"><span>“顺便优化一下”</span><b data-reveal=\"1\">不改比较算法，不换依赖</b></div><div class=\"wf-row\" data-reveal=\"2\"><span>“做完告诉我”</span><b data-reveal=\"2\">需要动其他文件时，先说明原因，等我确认</b></div></div>",
      "steps": [
        "允许改什么",
        "不改什么",
        "何时等人确认"
      ],
      "script": [
        "【操作提示｜指向第一组对照】\n\n检查方法有了，再看任务怎么写。“完善提示功能”太宽了。我会让它列出结果区和测试对应的文件，只动这几处。",
        "【操作提示｜指向第二组对照】\n\n“顺便优化一下”这句话我会删掉。比较算法没要求改，也用不着换依赖。",
        "【操作提示｜指向第三组对照】\n\n假如它发现还得动别的文件呢？先说清楚为什么，等我确认。这样，一项做完我就能看一眼，再让它做下一项。"
      ],
      "teaching": [],
      "source": "index.html#p23b",
      "seconds": 90
    },
    {
      "id": "p24",
      "segment": "怎么检查",
      "label": "上一节生成的计划，符合这些要求吗",
      "title": "上一节生成的计划，符合这些要求吗？",
      "lead": "",
      "html": "<div class=\"wf62 review63\"><div class=\"wf-banner\" data-reveal=\"0\">实操占位：对照原需求检查 6.2 的计划，找出需要人看的地方，判断能否开始开发</div></div>",
      "steps": [
        "现场核对计划"
      ],
      "script": [
        "【操作提示｜停留在课件 p24】\n\n上一节生成的计划，符合这些要求吗？"
      ],
      "teaching": [],
      "source": "index.html#p24",
      "seconds": 30
    },
    {
      "id": "p25",
      "segment": "发现问题怎么办",
      "label": "AI 做偏了，继续加要求有用吗",
      "title": "AI 做偏了，继续加要求有用吗？",
      "lead": "方向错了，先停下来纠正目标。顺着错路反复改，就是钻牛角尖",
      "html": "<div class=\"wf62 review63\">\n     <div class=\"wf-cases\">\n       <div data-reveal=\"0\"><strong>① AI 的提议</strong>“输入出错就清空旧图。”<div class=\"wf-tree wf-empty\">没有结果</div></div>\n       <div data-reveal=\"1\"><strong>② 我接着说</strong>“那就加一句说明。”<div class=\"wf-tree wf-empty\">结果已清空</div></div>\n       <div data-reveal=\"2\"><strong>③ 我又说</strong>“再把字放大。”<div class=\"wf-tree wf-empty\"><b class=\"wf-error\">结果已清空</b></div></div>\n     </div>\n     <div class=\"wf-banner\" data-reveal=\"3\">回到原需求：<b>保留旧图</b>，告诉用户这是上次的结果</div></div>",
      "steps": [
        "假设清空旧图",
        "补一句话",
        "放大文字",
        "纠正目标"
      ],
      "script": [
        "【操作提示｜指向第一格】\n\n假设检查时看到这么一条建议：输入一出错，就把旧图清空。",
        "【操作提示｜指向第二格】\n\n我一看，空白一片，用户不知道怎么回事。就让它补一句“结果已清空”。",
        "【操作提示｜指向第三格】\n\n字太小了，再放大一点。现在字是看清了，可用户要看的那张图呢？",
        "【操作提示｜指向原需求】\n\n这就是钻牛角尖。该改的是第一步。让它回到原来的要求，保留旧图，再说明这张图是哪一次的。"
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
      "html": "<div class=\"wf62 review63\">\n     <div class=\"wf-pair\">\n       <div data-reveal=\"0\"><strong>我问的是办法 Y</strong>“怎么把提示字调大？”</div>\n       <div data-reveal=\"1\"><strong>我想解决的问题 X</strong>“用户把旧图当成了这次的结果。”</div>\n     </div>\n     <div class=\"wf-banner\" data-reveal=\"2\">换个问法：输入错了，图还在。<b>怎么让用户知道这是上次的结果？</b></div>\n     <div class=\"wf-note\" data-reveal=\"3\">只问 Y，没说 X，这就叫 X-Y problem</div></div>",
      "steps": [
        "字号",
        "误认旧图",
        "换个问法",
        "给现象起名"
      ],
      "script": [
        "【操作提示｜指向字号问题】\n\n就算旧图保住了，我也可能问错问题。比如我只问，怎么把提示字调大？",
        "【操作提示｜指向用户的误解】\n\n为什么要调大？因为用户以为这张图是刚算出来的。可要是提示离图太远，字号调大也未必有用。",
        "【操作提示｜指向新问法】\n\n把用户遇到的麻烦说出来，答案就不止调字号了。比如，还可以把提示放到图旁边。",
        "【操作提示｜指向 X 和 Y】\n\n真正的问题叫 X，自己想到的办法叫 Y。把 X 省掉，只问 Y 怎么做，就是 X-Y problem。那要是自己也没弄清问题出在哪儿呢？"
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
      "html": "<div class=\"wf62 review63\"><strong data-reveal=\"0\">假设：只修好一边，旧图提示就消失了</strong><div class=\"wf-route\"><div data-reveal=\"0\"><b>01</b><strong>再试一次</strong>先比较成功，再把两边都改错</div><div data-reveal=\"1\"><b>02</b><strong>找到出错那一步</strong>只修好 After，提示消失</div><div data-reveal=\"2\"><b>03</b><strong>对照原需求</strong>Before 还错着，提示应该保留</div><div data-reveal=\"3\"><b>04</b><strong>查计划</strong>有没有安排这一步检查？</div></div></div>",
      "steps": [
        "重现问题",
        "只修好 After",
        "对照规则",
        "找任务"
      ],
      "script": [
        "【操作提示｜指向假设和第一步】\n\n举个例子。有人说，输入还没改对，提示就没了。先请他把那组输入和操作顺序发过来。我们照着试：先成功比较，再把两边都改错。",
        "【操作提示｜指向第二步】\n\n两边都错的时候，提示还在。只修好右边的 After，提示就消失了。现在知道该盯着哪一步了。",
        "【操作提示｜指向第三步】\n\n翻回第二条要求。左边的 Before 还没修好，图还是旧的，提示应该留着。",
        "【操作提示｜指向第四步】\n\n这时先去计划里找一找，有没有专门查过只修好一边的情况？"
      ],
      "teaching": [],
      "source": "index.html#p27",
      "seconds": 120
    },
    {
      "id": "p28",
      "segment": "发现问题怎么办",
      "label": "该补计划，还是查代码",
      "title": "该补计划，还是查代码？",
      "lead": "计划没写清就先补计划。检查方法正确、结果仍不对，再查代码",
      "html": "<div class=\"wf62 review63\">\n     <strong data-reveal=\"0\">计划里写了“只修好一边，提示还在”吗？</strong>\n     <div class=\"wf-pair\">\n       <div class=\"decision\" data-reveal=\"1\"><strong>没写 → 补计划</strong>补上这一步，写清要检查什么</div>\n       <div class=\"decision\" data-reveal=\"2\"><strong>写了 → 核对测试</strong>确认只修了一边，测试也检查了提示</div>\n     </div>\n     <div class=\"wf-banner\" data-reveal=\"3\">测试没错，提示却消失了 → <b>到 6.4 再查代码</b></div></div>",
      "steps": [
        "找这一步",
        "漏了怎么办",
        "核对测试",
        "何时查实现"
      ],
      "script": [
        "【操作提示｜指向题干】\n\n找的时候别只搜“恢复”两个字。两边都修好，和只修好一边，正好要看到相反的结果。",
        "【操作提示｜指向没写】\n\n如果计划只写了两边都修好，那就补一项：保留左边的错误，只修右边，检查提示还在不在。",
        "【操作提示｜指向写了】\n\n如果计划写了，到了开发时还得看测试到底怎么做。比如测试把两边一起修好了，就得先改测试。",
        "【操作提示｜指向查代码的条件】\n\n确认测试只修了一边，提示却真的消失了，这才有理由查代码。具体怎么改，留到下一节。"
      ],
      "teaching": [],
      "source": "index.html#p28",
      "seconds": 120
    },
    {
      "id": "p30",
      "segment": "发现问题怎么办",
      "label": "这份开发计划，哪三处需要改",
      "title": "这份开发计划，哪三处需要改？",
      "lead": "先核对需求，再按需求写测试，最后还要让人看实际页面",
      "html": "<div class=\"wf62 review63\"><div class=\"wf-row\" data-reveal=\"0\"><span>① 直接改提示</span><b data-reveal=\"1\">先核对四种情况，别漏掉第一次就输错</b></div><div class=\"wf-row\" data-reveal=\"0\"><span>② 照着改好的代码补测试</span><b data-reveal=\"2\">先按需求写测试，检查只修好一边时的提示</b></div><div class=\"wf-row\" data-reveal=\"0\"><span>③ 测试全过就算完成</span><b data-reveal=\"3\">打开页面，看看能不能一眼认出旧图</b></div></div>",
      "steps": [
        "先看三行计划",
        "先检查",
        "测试按什么写",
        "人还要看什么"
      ],
      "script": [
        "【操作提示｜展示三行计划，停顿几秒】\n\n现在换一份计划。三行看起来都挺省事。想一想，照着做，哪一步会让错误溜过去？",
        "【操作提示｜指向第一行右侧】\n\n第一行就开工，连第四种情况漏没漏都不知道。先把四条要求逐条对上。",
        "【操作提示｜指向第二行右侧】\n\n第二行，假如代码写错了，只修一边就撤掉提示，照着代码写测试，就可能把这个错误也写成正确答案。应该先按需求写下期望的结果。",
        "【操作提示｜指向第三行右侧】\n\n第三行，哪怕再加十条测试，也不代表有人看过手机上的排版。得把这一步安排给人。"
      ],
      "teaching": [],
      "source": "index.html#p30",
      "seconds": 120
    },
    {
      "id": "p31",
      "segment": "何时开始开发",
      "label": "什么时候可以让 AI 开始改代码",
      "title": "什么时候可以让 AI 开始改代码？",
      "lead": "需求对得上、检查没遗漏、改动范围清楚、知道何时停下来问人，就可以开始",
      "html": "<div class=\"wf62 review63\"><div class=\"wf-route\"><div data-reveal=\"0\"><b>6.2</b><strong>制订计划</strong>原来的要求和新增的四种情况</div><div data-reveal=\"1\"><b>6.3</b><strong>写下检查结果</strong>能否开工？还缺什么？哪一步要人看？</div><div data-reveal=\"2\"><b>6.4</b><strong>通过后再开发</strong>先写测试，再改代码，最后看页面</div></div></div>",
      "steps": [
        "原需求和新要求",
        "记录判断理由",
        "从测试开始"
      ],
      "script": [
        "【操作提示｜指向制订计划】\n\n回到咱们的项目。除了这次新增的四种情况，原来能正常比较、显示差异的功能，也得安排检查。",
        "【操作提示｜指向检查结果】\n\n检查完，写下你的判断和理由。比如，哪一条还没安排，哪一步得停下来让人看。如果有遗漏，先补齐再决定。",
        "【操作提示｜指向按计划开发】\n\n计划通过，只说明可以开工。下一节，咱们先写一条测试，看看它能不能发现旧图提示出了问题。"
      ],
      "teaching": [],
      "source": "index.html#p31",
      "seconds": 90
    }
  ],
  "segments": [
    {
      "label": "为什么要检查",
      "seconds": 180
    },
    {
      "label": "怎么检查",
      "seconds": 390
    },
    {
      "label": "发现问题怎么办",
      "seconds": 600
    },
    {
      "label": "何时开始开发",
      "seconds": 90
    }
  ]
};
