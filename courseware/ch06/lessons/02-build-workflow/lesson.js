window.lesson = {
  "title": "怎样在当前仓库把 GSD 工作流建起来",
  "chapter": "第 6 章 · 社区 SDD",
  "section": "06.02",
  "summary": "从 JSON 比较图上的一句提示出发，把新需求补进原文档，选好检查方法，再让 GSD 制订计划。",
  "prep": [
    "在第 5 章的 JSON Crack 课程副本中确认当前提交、6.1 的调查记录和已有测试。核对生产代码没有改动。",
    "打开 docs/specs/ 下的五份文档。核对 Node.js 24+、node --test 和项目已有的 lint、build 入口。",
    "实操后补 p16、p17。首次导入前确认初始化情况，审批输入和目标文件，核对原需求编号、单阶段计划及 CH06_QUALITY_REPORT.md 初稿。"
  ],
  "scenes": [
    {
      "id": "p11",
      "segment": "说清需求",
      "title": "怎样在当前仓库把 GSD 工作流建起来？",
      "label": "怎样在当前仓库把 GSD 工作流建起来",
      "lead": "先说清改什么、怎么验收，再让 GSD 根据原来的文档制订计划",
      "html": "<div class=\"wf62\"><div class=\"wf-route\"><div data-reveal=\"0\"><b>01</b><strong>说清需求</strong>用户遇到了什么问题？</div><div data-reveal=\"1\"><b>02</b><strong>定好验收条件</strong>页面怎样变化才算做对？</div><div data-reveal=\"2\"><b>03</b><strong>让 GSD 排任务</strong>先做什么，后做什么？</div></div><div class=\"wf-note\" data-reveal=\"2\">这节课只做计划，先不改产品代码</div></div>",
      "steps": [
        "接着用第 5 章的项目",
        "写出能看到的变化",
        "安排任务"
      ],
      "script": [
        "【操作提示｜停留在 p11 第 1 步，接着用第 5 章的项目】\n\n上一节，我们让 GSD 看过 JSON Crack 的代码了。现在要请它帮忙，得先告诉它，用户碰到了什么问题。",
        "【操作提示｜推进到 p11 第 2 步，写出能看到的变化】\n\n接着，把做对以后用户能看到的变化写下来。",
        "【操作提示｜推进到 p11 第 3 步，安排任务】\n\n有了这些要求，GSD 才好安排任务。今天先不改代码，咱们从一张比较图说起。"
      ],
      "layout": "lesson-cover",
      "teaching": [],
      "source": "index.html#p11",
      "seconds": 90
    },
    {
      "id": "p12",
      "segment": "说清需求",
      "title": "输入已经错了，为什么还有比较图？",
      "label": "输入已经错了，为什么还有比较图",
      "lead": "页面保留了上一次的结果。CR-01 要加一句提示，让用户知道这张图是哪一次的",
      "html": "<div class=\"wf62\"><div class=\"wf-pair\">\n    <div data-reveal=\"0\">\n      <strong>① 比较成功</strong>\n      <div class=\"wf-editor\">\n        <div>Before <code>{\"n\":1}</code></div>\n        <div>After <code>{\"n\":2}</code> </div>\n      </div>\n      <div class=\"wf-tree\"><code>{ }</code><span>n：<del>1</del> → 2</span>1 处变化</div>\n    </div>\n    <div data-reveal=\"1\">\n      <strong>② 删掉 After 的后半段</strong>\n      <div class=\"wf-editor\">\n        <div>Before <code>{\"n\":1}</code></div>\n        <div class=\"wf-error\">After <code>{</code> 报错</div>\n      </div>\n      <div class=\"wf-tree\"><code>{ }</code><span>n：<del>1</del> → 2</span>1 处变化</div>\n    </div></div><div class=\"wf-note\" data-reveal=\"2\">两张图一模一样，右边的图还是上一次的结果</div><div class=\"wf-banner\" data-reveal=\"3\">③ 在结果区加一句：<b>上次有效结果（当前输入无效）</b></div></div>",
      "steps": [
        "界面示意：一处变化",
        "After 只剩左花括号",
        "认出旧图",
        "只加提示"
      ],
      "script": [
        "【操作提示｜停留在 p12 第 1 步，界面示意：一处变化】\n\n左边这次比较，n 从 1 变成了 2。图上有一处变化。",
        "【操作提示｜推进到 p12 第 2 步，After 只剩左花括号】\n\n现在把 After 删得只剩一个左花括号。它已经不是合法的 JSON 了。",
        "【操作提示｜推进到 p12 第 3 步，认出旧图】\n\n奇怪的是，图上仍然写着一处变化。因为这次没法比较，页面保留了上一次的图。",
        "【操作提示｜推进到 p12 第 4 步，只加提示】\n\n这就容易让人误会。我们给这次改动起个编号，叫 CR-01。只在结果区加一句说明，不改比较、计数、筛选和节点上限。那这句话该一直挂着吗？"
      ],
      "teaching": [],
      "source": "index.html#p12",
      "seconds": 120
    },
    {
      "id": "p13",
      "segment": "说清需求",
      "title": "这句提示什么时候出现，什么时候消失？",
      "label": "这句提示什么时候出现，什么时候消失",
      "lead": "有旧图、输入又有错，才显示提示。两边都改对并重新比较后，提示消失",
      "html": "<div class=\"wf62\">\n     <div class=\"wf-cases\">\n       <div data-reveal=\"0\"><strong>① 弄错 After</strong>Before　<code>{\"n\":1}</code><br>\n         <span class=\"wf-error\">After　{　报错</span><b>保留旧图和摘要，显示提示</b></div>\n       <div data-reveal=\"1\"><strong>② 两边都错后，只修好 After</strong>\n         <span class=\"wf-error\">Before　{　报错</span><br>After　<code>{\"n\":2}</code><b>旧图不变，提示还在</b></div>\n       <div data-reveal=\"2\"><strong>③ 再修好 Before</strong>Before　<code>{\"n\":2}</code><br>\n         After　<code>{\"n\":2}</code><b>比较完成，零差异，提示消失</b></div>\n     </div>\n     <div class=\"wf-banner\" data-reveal=\"3\">④ 另开新页面，第一次就输错　<b>只报错，没有旧图，也不显示这句提示</b></div></div>",
      "steps": [
        "有旧图",
        "还有一边错",
        "两边相同",
        "从没比较成功"
      ],
      "script": [
        "【操作提示｜停留在 p13 第 1 步，有旧图】\n\n接着刚才的例子。After 报错，图和摘要还在，所以得告诉用户这是旧结果。",
        "【操作提示｜推进到 p13 第 2 步，还有一边错】\n\n把 Before 也改错，两边都要报错。现在只修好 After，Before 还错着，提示不能撤。",
        "【操作提示｜推进到 p13 第 3 步，两边相同】\n\n再把 Before 的 n 也改成 2。等比较完成，两边一样了，差异数变成零，这时才撤掉提示。",
        "【操作提示｜推进到 p13 第 4 步，从没比较成功】\n\n换个起点。新页面第一次输入就错了，根本没有上一次的结果。报错就够了。咱们回到项目里，看看这些情况已经测过哪些。"
      ],
      "teaching": [],
      "source": "index.html#p13",
      "seconds": 120
    },
    {
      "id": "p14",
      "segment": "准备计划",
      "title": "动手之前，先确认哪几件事？",
      "label": "动手之前，先确认哪几件事",
      "lead": "打开第 5 章用的 JSON Crack 项目，查清代码改到了哪儿、需求写在哪儿、哪些还没测",
      "html": "<div class=\"wf62\"><div class=\"wf-row\" data-reveal=\"0\"><span>项目目录</span><b>找自己的 JSON Crack 分支和上次提交，别打开课件仓库</b></div><div class=\"wf-row\" data-reveal=\"1\"><span>代码怎么走</span><b>从两边的输入找到更新比较图的代码</b></div><div class=\"wf-row\" data-reveal=\"2\"><span>原来的要求</span><b>打开 docs/specs/，找到已经确认的验收条件</b></div><div class=\"wf-row\" data-reveal=\"3\"><span>现有测试</span><b>逐条对照：哪些测过了？哪些还得补？</b></div></div>",
      "steps": [
        "找对项目",
        "查看 6.1 的调查记录",
        "找原文档",
        "找漏测的情况"
      ],
      "script": [
        "【操作提示｜停留在 p14 第 1 步，找对项目】\n\n先认准目录。我们要用的是第五章自己改过的 JSON Crack，不是放课件的仓库。找到上次提交，才知道从哪儿接着做。",
        "【操作提示｜推进到 p14 第 2 步，查看 6.1 的调查记录】\n\n顺着上一节的调查记录，找出输入改动后，哪段代码决定要不要更新图。",
        "【操作提示｜推进到 p14 第 3 步，找原文档】\n\n再翻出原来的验收条件。保留旧图是原来的要求，补提示是这次新加的。",
        "【操作提示｜推进到 p14 第 4 步，找漏测的情况】\n\n比如，原来的测试可能只查了 After 有没有报错，没查图还在不在。这样的缺口要记下来。如果已经有类似提示，也照实记。那新要求写在哪儿？"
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
      "lead": "不用。先在 docs/specs/ 里补上这次确认的改动，再让 GSD 读这五份文档",
      "html": "<div class=\"wf62\"><div class=\"wf-row\" data-reveal=\"0\"><span><code>BRIEF.md</code></span><b>写原因：用户可能把旧图当成新结果</b></div><div class=\"wf-row\" data-reveal=\"1\"><span><code>SPEC.md</code></span><b>加一条 REQ-CR01：只补提示，不改比较规则</b></div><div class=\"wf-row\" data-reveal=\"2\"><span><code>ACCEPTANCE.md</code></span><b>写下刚才四种情况，编号 AC-CR01-1 到 4</b></div><div class=\"wf-row\" data-reveal=\"3\"><span><code>PLAN.md</code> 和 <code>TASKS.md</code></span><b>补上这次计划和任务的链接</b></div></div>",
      "steps": [
        "为什么改",
        "改什么",
        "怎么验收",
        "从哪里找计划"
      ],
      "script": [
        "【操作提示｜停留在 p15 第 1 步，为什么改】\n\n沿用原来的五份文档。先记下原因：用户分不清眼前这张图是哪一次的。",
        "【操作提示｜推进到 p15 第 2 步，改什么】\n\n确认改动范围后，把新规则补进 SPEC。只提醒用户，不用加历史列表、自动保存或上传。",
        "【操作提示｜推进到 p15 第 3 步，怎么验收】\n\n把刚才四种情况分别编号。以后说第二条，就知道是两边都错、只修好一边。",
        "【操作提示｜推进到 p15 第 4 步，从哪里找计划】\n\n计划和任务写好后，在原文档里补上链接。接下来要定的是，这四种情况怎么查？"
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
      "lead": "让程序核对数字和提示状态，在浏览器里走一遍操作，再看提示是否醒目",
      "html": "<div class=\"wf62\"><div class=\"wf-pair wf-tests\"><div>\n    <div data-reveal=\"0\">\n      <strong>比较结果示意</strong>\n      <div class=\"wf-editor\">\n        <div>Before <code>{\"n\":1}</code></div>\n        <div class=\"wf-error\">After <code>{</code> 报错</div>\n      </div>\n      <div class=\"wf-tree\"><code>{ }</code><span>n：<del>1</del> → 2</span>1 处变化</div>\n    </div><div class=\"wf-banner\" data-reveal=\"1\">上次有效结果（当前输入无效）</div></div><div><div data-reveal=\"0\"><b>① 单元测试</b>　n 从 1 到 2，只算一处变化</div><div data-reveal=\"1\"><b>② 状态测试</b>　还有一边错，提示就该留着</div><div data-reveal=\"2\"><b>③ 浏览器操作</b>　两边改好后，提示消失</div><div data-reveal=\"3\"><b>④ 人工检查</b>　字看得清吗？挡住图了吗？</div></div></div></div>",
      "steps": [
        "计算结果",
        "显示条件",
        "实际操作",
        "阅读感受"
      ],
      "script": [
        "【操作提示｜停留在 p15b 第 1 步，计算结果】\n\n先看数字。给比较函数两份数据，检查它算出来的差异数是不是一。这种只查一小段逻辑的办法就叫单元测试。",
        "【操作提示｜推进到 p15b 第 2 步，显示条件】\n\n要判断该不该显示提示，也可以给程序几个条件：有旧图，Before 错了，After 正常。预期是显示提示。别拿某个样式名当答案。",
        "【操作提示｜推进到 p15b 第 3 步，实际操作】\n\n程序判断该显示，不代表页面真显示了。还要在浏览器里把两边先弄错，再依次修好，看图和提示有没有跟着变。",
        "【操作提示｜推进到 p15b 第 4 步，阅读感受】\n\n还有一种问题：提示确实出现了，可字太淡，用户根本看不见。这得自己看。那前两种自动检查，用什么跑？"
      ],
      "teaching": [],
      "source": "index.html#p15b",
      "seconds": 120
    },
    {
      "id": "p15a",
      "segment": "准备计划",
      "title": "做这些测试，还要装新工具吗？",
      "label": "做这些测试，还要装新工具吗",
      "lead": "不用。Node.js 24 自带测试工具，项目里也有现成的检查命令",
      "html": "<div class=\"wf62\"><div class=\"p-shot\" style=\"--shot-h:295px\" data-reveal=\"0\"><div class=\"p-page\"><div class=\"p-page-bar\"><i></i><i></i><i></i>nodejs.org · Test runner</div><a href=\"external/nodejs-builtin-test-runner.png\"><img src=\"external/nodejs-builtin-test-runner.png\" alt=\"Node.js 官方文档中的测试和断言示例\"></a></div></div><div class=\"wf-note\" data-reveal=\"1\"><code>node:test</code> 运行测试　<code>node:assert</code> 核对结果</div><div class=\"wf-note\" data-reveal=\"2\">继续用项目里的 lint 和 build，再打开浏览器检查页面</div></div>",
      "steps": [
        "找内置工具",
        "运行和核对",
        "保留项目检查"
      ],
      "script": [
        "【操作提示｜停留在 p15a 第 1 步，找内置工具】\n\n咱们用的 Node.js 24 就带了测试工具。官方文档里这个例子，直接从 Node 引入就能用。",
        "【操作提示｜推进到 p15a 第 2 步，运行和核对】\n\nnode:test 负责跑测试，node:assert 负责比对。比如预期只有一处差异，实际算出两处，这条测试就会失败。",
        "【操作提示｜推进到 p15a 第 3 步，保留项目检查】\n\n不用为此改 package.json 和锁文件。原来的代码检查和构建也照常做。检查方法选好了，现在把这些要求交给 GSD。"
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
      "title": "怎样让 GSD 把需求排成任务？",
      "label": "怎样让 GSD 把需求排成任务",
      "lead": "先读文档，再确认范围，最后制订计划。需求看 docs/specs/，进度看 .planning/",
      "html": "<div class=\"wf62\"><div class=\"wf-route\"><div data-reveal=\"0\"><b>01</b><strong>读原文档</strong><code>$gsd-ingest-docs</code></div><div data-reveal=\"1\"><b>02</b><strong>确认这次改什么</strong><code>$gsd-discuss-phase</code></div><div data-reveal=\"2\"><b>03</b><strong>排出先后顺序</strong><code>$gsd-plan-phase</code></div></div><div class=\"wf-note\" data-reveal=\"2\">需求以 docs/specs/ 为准，执行进度记在 .planning/</div><div class=\"wf-banner\" data-reveal=\"3\">最多三项，依次做：<b>补漏掉的测试 → 先写测试再加提示 → 用浏览器复查并交付</b></div></div>",
      "steps": [
        "核对五份输入",
        "确认只加提示",
        "每项任务都要能检查",
        "这次的任务顺序"
      ],
      "script": [
        "【操作提示｜停留在 p18 第 1 步，核对五份输入】\n\n第一个命令让 GSD 读原来的文档。先核对它读的是哪五份，打算往哪里写。",
        "【操作提示｜推进到 p18 第 2 步，确认只加提示】\n\n第二个命令用来商量范围。比如保留旧图是已经定好的，不能顺手改成清空。",
        "【操作提示｜推进到 p18 第 3 步，每项任务都要能检查】\n\n第三个命令才是排任务。每项都要说清依据、能改哪些文件、怎么测、预期是什么，以及遇到什么情况得停下来。",
        "【操作提示｜推进到 p18 第 4 步，这次的任务顺序】\n\n这次最多排三项，按顺序做。先补原来漏掉的测试，再给新提示写测试、改代码，最后用浏览器复查。下面从读文档开始。"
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
      "seconds": 120
    },
    {
      "id": "p16",
      "segment": "安排任务",
      "title": "怎样把已有的需求文档交给 GSD？",
      "label": "怎样把已有的需求文档交给 GSD",
      "lead": "",
      "html": "<div class=\"wf62\"><div data-reveal=\"0\"></div></div>",
      "steps": [
        "实操"
      ],
      "script": [
        "【操作提示｜停留在课件 p16】\n\n怎样把已有的需求文档交给 GSD？"
      ],
      "teaching": [],
      "source": "index.html#p16",
      "seconds": 30
    },
    {
      "id": "p17",
      "segment": "安排任务",
      "title": "GSD 会怎样安排这次修改？",
      "label": "GSD 会怎样安排这次修改",
      "lead": "",
      "html": "<div class=\"wf62\"><div data-reveal=\"0\"></div></div>",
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
      "html": "<div class=\"wf62\">\n     <div class=\"wf-pair\">\n       <div data-reveal=\"0\"><strong>原需求</strong>输入出错时，<b>保留</b>上次的比较图\n         <div class=\"wf-tree\"><code>{ }</code><span>n：1 → 2</span>1 处变化</div></div>\n       <div data-reveal=\"1\"><strong>假设计划这样写</strong>输入出错时，<b class=\"wf-error\">清空</b>比较图\n         <div class=\"wf-tree wf-empty\">没有结果</div></div>\n     </div>\n     <div class=\"wf-banner\" data-reveal=\"2\">改回原来的要求：<b>保留旧图，再加上提示</b></div></div>",
      "steps": [
        "对照需求",
        "假设写成清空",
        "改计划"
      ],
      "script": [
        "【操作提示｜停留在 p19 第 1 步，对照需求】\n\n拿一条老要求来检查计划。输入出错时，用户还得能看到上一次的图。",
        "【操作提示｜推进到 p19 第 2 步，假设写成清空】\n\n假设计划写的是出错就清空。这样用户确实不会把旧图当新图，可原来的功能也没了。",
        "【操作提示｜推进到 p19 第 3 步，改计划】\n\n这时该改的是计划：图留下，再补提示。要是只看有没有计划文件，就发现不了这个问题。"
      ],
      "teaching": [],
      "source": "index.html#p19",
      "seconds": 90
    },
    {
      "id": "p20",
      "segment": "检查计划",
      "title": "有了计划，就可以直接写代码了吗？",
      "label": "有了计划，就可以直接写代码了吗",
      "lead": "还不能。先逐条核对需求，看计划里有没有安排对应的检查和任务",
      "html": "<div class=\"wf62\"><div class=\"wf-route\"><div data-reveal=\"0\"><b>01</b><strong>验收条件</strong>只修好一边，提示还在</div><div data-reveal=\"1\"><b>02</b><strong>怎么检查</strong>保留 Before 的错误，修好 After</div><div data-reveal=\"2\"><b>03</b><strong>哪项任务负责</strong>给提示加测试，再改代码</div></div><div class=\"wf-note\" data-reveal=\"3\">6.3 先检查计划　→　6.4 再改代码、看实际效果</div></div>",
      "steps": [
        "拿第二条验收举例",
        "对应实际操作",
        "找到负责的任务",
        "交给下一节"
      ],
      "script": [
        "【操作提示｜停留在 p20 第 1 步，拿第二条验收举例】\n\n再拿第二条验收试试。只修好 After 时，提示还得留着。",
        "【操作提示｜推进到 p20 第 2 步，对应实际操作】\n\n计划里如果只测两边都修好的情况，就漏掉了中间这一步。",
        "【操作提示｜推进到 p20 第 3 步，找到负责的任务】\n\n把每条要求、检查方法和对应任务记在质量报告初稿里。原来的对象、数组、删除、报错、筛选、节点上限和隐私要求也要逐条对上。",
        "【操作提示｜推进到 p20 第 4 步，交给下一节】\n\n下一节，我们就拿这份清单检查计划，看有没有漏项或写反的要求。等计划核对清楚了，才到 6.4 动手改代码。"
      ],
      "teaching": [],
      "source": "index.html#p20",
      "seconds": 120
    }
  ],
  "segments": [
    {
      "label": "说清需求",
      "seconds": 330
    },
    {
      "label": "准备计划",
      "seconds": 450
    },
    {
      "label": "安排任务",
      "seconds": 180
    },
    {
      "label": "检查计划",
      "seconds": 210
    }
  ]
};
