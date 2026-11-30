window.lesson = {
  "title": "不设边界会怎么翻车？双输入与跑偏救场",
  "chapter": "第 5 章 · SDD",
  "section": "05.03",
  "summary": "用 /diff 双输入任务做「放手抽卡 vs 守边界」实跑对照，提炼反抽卡三件套，掌握识破 Plan 外蔓延与 XY 绕弯、果断回检查点救场的方法，同时落地独立 /diff 路由与报错保留",
  "prep": [
    "确认教学分支停在 5.2 检查点，TASK-01 模型与 TASK-02 合并图映射 / DiffGraph 已完成且共享包已最新 build",
    "准备在 JSON Crack 仓库开独立临时分支 exp/vibe-diff-control 运行松散 Prompt 对照实验，录完丢弃临时分支、保持主功能分支干净",
    "准备启动 pnpm dev:www 本地服务，编辑器定位 docs/specs/TASKS.md（TASK-03）、PLAN.md §3 与 fixtures/c03、c14~c18",
    "确认终端网络/代理可访问 Google Fonts，避免运行 pnpm --filter www build 时 next/font 拉取字体报错"
  ],
  "scenes": [
    {
      "id": "p21",
      "segment": "开篇",
      "layout": "lesson-cover",
      "label": "不设边界会怎么翻车？双输入与跑偏救场",
      "title": "不设边界会怎么翻车？",
      "lead": "5.3 不再重复讲 Prompt 套路，而是用 /diff 双输入任务做实跑对照，解决抽卡与翻车救场",
      "html": "<ol class=\"p-map\"><li class=\"is-done\"><b>5.1</b>差异模型</li><li class=\"is-done\"><b>5.2</b>合并图</li><li class=\"is-now\"><b>5.3</b>双输入</li><li><b>5.4</b>整体验收</li><li><b>5.5</b>可带走的招数</li></ol><div class=\"ch5-cover-grid\"><div class=\"p-box is-soft\" data-role=\"ctx\" data-reveal=\"1\"><span class=\"p-tag\" data-role=\"ctx\">5.1–5.2 已就位</span><h3>共享包已有差异模型、映射与 DiffGraph</h3><p>纯数据层已经用脚本锁死；一进入网页双输入和交互，AI 就容易自由发挥、写歪甚至改坏旧页面</p></div><div class=\"ch5-cover-arrow\" data-reveal=\"2\" aria-hidden=\"true\">→</div><div class=\"p-box\" data-role=\"us\" data-reveal=\"2\"><span class=\"p-tag\" data-role=\"us\">5.3 要搞定两件事</span><ul class=\"ch5-mini-list\"><li>实跑对照：<b>放手抽卡 vs 守边界</b>，提炼反抽卡三件套</li><li>救场决策：识破 <b>Plan 外加戏</b>与 <b>XY 绕弯</b>，判断原地修还是回退重来</li><li>产品落地：独立路由 <code>/diff</code>、内存态 <code>useDiff</code>、报错保留与无外链超限</li></ul></div></div>",
      "steps": [
        "本章位置",
        "5.1–5.2 已就位",
        "5.3 要搞定两件事"
      ],
      "script": [
        "【操作提示｜停留课件 p21 第 1 步，指向五节路线图的 5.3；不切窗口】\n\n前两节我们在共享包里做好了差异模型、合并图映射和 DiffGraph 组件。进入 5.3，正式切换到网页端界面开发。",
        "【操作提示｜推进第 2 步，指向左侧“5.1–5.2 已就位”卡片；不切窗口】\n\n纯数据层有零依赖脚本兜底，写起来相对稳当；一旦进了界面和交互状态，AI 很容易自由发挥、写歪或者连带着把原有编辑器改坏。",
        "【操作提示｜推进第 3 步，指向右侧“5.3 要搞定两件事”卡片；讲完进入 p22】\n\n所以这一节我们不再重复讲五要素 Prompt 怎么写，而是拿 /diff 双输入任务做两件更硬的事：先拿「放手抽卡」和「守边界」做一次实跑对照，再讲写歪了、绕弯了怎么止损救场，同时把独立 /diff 路由和报错保留落下来。"
      ],
      "teaching": [],
      "source": "index.html#p21",
      "seconds": 90
    },
    {
      "id": "p22",
      "segment": "任务边界",
      "label": "30 秒定死双输入切片：改什么、绝不碰什么",
      "title": "30 秒定死双输入切片：改什么、绝不碰什么？",
      "lead": "跳过五要素模板复述，直接用架构图和 Non-goals 把 TASK-03 的改动边界与留白线画死",
      "html": "<div class=\"ch5-arch\" data-reveal=\"0\"><div class=\"ch5-arch-chain\"><div class=\"ch5-arch-node is-done\" data-role=\"ok\"><div><div class=\"ch5-arch-top\"><span><code>src/diff/ · 无 React</code></span><span class=\"ch5-arch-badge\">✓ 已验证</span></div><h3>5.1 差异模型</h3></div><p>路径比较、null 视同缺失与 check-diff</p></div><div class=\"ch5-arch-node is-done\" data-role=\"ok\"><div><div class=\"ch5-arch-top\"><span><code>DiffGraph + NodeData</code></span><span class=\"ch5-arch-badge\">✓ 已验证</span></div><h3>5.2 合并图映射</h3></div><p>保留 removed、可见集与上限</p></div><div class=\"ch5-arch-node is-active\" data-role=\"us\"><div><div class=\"ch5-arch-top\"><span><code>pages/diff + useDiff</code></span><span class=\"ch5-arch-badge\">本节实现</span></div><h3>5.3 双输入与错误</h3></div><p>独立路由、内存态与报错保留</p></div><div class=\"ch5-arch-node is-todo\" data-role=\"ctx\"><div><div class=\"ch5-arch-top\"><span><code>符号定稿 · AC-01~23</code></span><span class=\"ch5-arch-badge\">后续任务</span></div><h3>5.4 摘要 · 筛选 · 验收</h3></div><p>补齐摘要与筛选，走完三端 lint/build</p></div></div><div class=\"ch5-arch-guard\"><b>隔离保护（全程不动）：</b><span><code>parser.ts</code></span> · <span><code>JSONCrackComponent</code></span> · <span><code>pages/editor</code></span> · <span><code>features/editor</code></span> · <span><code>useFile / useJson</code></span></div></div><div class=\"ch5-2col\" style=\"display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:stretch\"><div class=\"p-box\" data-role=\"ok\" data-reveal=\"1\" style=\"padding:10px 16px\"><div class=\"p-head\"><h3 style=\"font-size:21px\">本节只做这三件事</h3><span class=\"p-tag\" data-role=\"ok\">TASK-03 目标</span></div><p style=\"font-size:17.5px;line-height:1.4\">1. 新增独立 <code>pages/diff.tsx</code>、<code>features/diff</code> 与内存态 <code>useDiff.ts</code><br>2. 报错指向出错侧并保留上次有效图（<code>c14/15</code>），首次即错显示空态（<code>c16</code>）<br>3. 传入 <code>SUPPORTED_LIMIT</code>，自建无外链超限提示，全程零外发（<code>AC-20</code>）</p></div><div class=\"p-box\" data-role=\"gate\" data-reveal=\"2\" style=\"padding:10px 16px\"><div class=\"p-head\"><h3 style=\"font-size:21px\">明确 Non-goals（绝不做什么）</h3><span class=\"p-tag\" data-role=\"gate\">反加戏防线</span></div><p style=\"font-size:17.5px;line-height:1.4\">• <b>绝不碰单输入与旧弹窗：</b><code>editor.tsx</code>、<code>useFile/useJson</code>、<code>NotSupported.tsx</code> 零改动<br>• <b>绝不抢跑未决项：</b>不做本地持久化（<code>REQ-033</code>）、不做节点详情弹窗（<code>REQ-034</code>）<br>• <b>绝不越章：</b>不做摘要筛选（留 5.4），不写第 6 章 <code>CR-01</code> 提示文案</p></div></div>",
      "steps": [
        "双输入切片在架构中的位置",
        "本节只做三件事",
        "明确 Non-goals 绝不做什么"
      ],
      "script": [
        "【操作提示｜停留课件 p22 第 1 步，指向全章架构图点亮的 5.3 节点；不切窗口】\n\n30 秒把 TASK-03 的边界划清楚，直接看架构图：这次改动落在 apps/www 的独立路由 pages/diff.tsx、features/diff 和内存态 useDiff.ts。",
        "【操作提示｜推进第 2 步，指向左下角“本节只做这三件事”卡片；不切窗口】\n\n本节只完成三件事：第一，建起双输入独立页面；第二，报错精准指向出错侧并保留上一次有效结果图，刚打开首次即错时显示空状态；第三，从 constants/graph.ts 传入 SUPPORTED_LIMIT，做出无外链的超限提示，全程本地计算不发往网络。",
        "【操作提示｜推进第 3 步，指向右下角“明确 Non-goals”卡片；讲完进入 p23】\n\n比做什么更重要的是写死绝不做什么：editor.tsx、单输入状态和带外链的 NotSupported.tsx 一行不碰；REQ-033 本地持久化、REQ-034 节点详情弹窗不抢跑；摘要筛选留到 5.4，CR-01 提示文案留到第 6 章。边界定了，我们先看如果不写这些约束会怎样。"
      ],
      "teaching": [],
      "source": "index.html#p22",
      "seconds": 90
    },
    {
      "id": "p23",
      "segment": "对照实验",
      "label": "放手让 AI「加个 Diff 页面」，会抽到什么卡",
      "title": "放手让 AI「加个 Diff 页面」，会抽到什么卡？",
      "lead": "在独立临时分支 exp/vibe-diff-control 用新手常见的松散 Prompt 实跑一次，和守边界做法正面对照",
      "html": "<div class=\"ch5-2col\" style=\"display:grid;grid-template-columns:1fr 1.05fr;gap:16px;align-items:stretch\"><div style=\"display:flex;flex-direction:column;gap:8px;min-width:0\" data-reveal=\"0\"><div class=\"p-code ch5-code is-err\"><div class=\"p-code-head\"><span>对照组 A · 临时分支 exp/vibe-diff-control</span><span>放手 Vibe 抽卡</span></div><pre><span style=\"display:block\">帮我在 JSON Crack 网页版加一个</span><span style=\"display:block\">JSON Diff 对比功能，支持同时</span><span style=\"display:block\">输入两份 JSON 看增删改，输入</span><span style=\"display:block\">报错时不要崩，做完顺便检查下</span></pre></div><div class=\"p-box is-soft\" data-role=\"gate\" style=\"padding:10px 14px\"><p style=\"font-size:17px;line-height:1.38\"><b>典型特征：</b>只说愿望，不给文件落点、不写禁区、不给错误状态反例，把规则决定权全交给模型猜</p></div></div><div class=\"p-box\" data-role=\"ok\" data-reveal=\"1\" style=\"padding:12px 16px;display:flex;flex-direction:column;justify-content:space-between\"><div><div class=\"p-head\"><h3 style=\"font-size:21px\">实验组 B · 主功能分支守边界做法</h3><span class=\"p-tag\" data-role=\"ok\">SDD 委托</span></div><ul class=\"ch5-mini-list\" style=\"margin-top:8px;gap:8px\"><li><b>指准入口：</b>先读 <code>TASKS.md §3</code>、<code>PLAN.md §3</code> 与既有共享包</li><li><b>锁死禁区：</b>六文件 + <code>NotSupported.tsx</code> 禁改，仅内存态 <code>useDiff</code></li><li><b>写死 Non-goals：</b>不做持久化、节点详情、摘要筛选与 <code>CR-01</code></li><li><b>给边界反例：</b><code>c14/15</code> 报错留旧图，<code>c16</code> 首次即错显示空态</li></ul></div><p style=\"font-size:16.5px;color:#11652F;margin:8px 0 0\">重点比较的不是「能不能跑起来」，而是<b>改动边界与极端状态是否可控</b></p></div></div><div class=\"p-bar\" data-reveal=\"2\">盯紧四条对照指标：<b>单输入禁区有没有被碰 · 超限有没有带外链 · 出错是否清空旧图 · 有没有加 Plan 外功能</b></div>",
      "steps": [
        "对照组 A：临时分支松散 Prompt",
        "实验组 B：守边界委托做法",
        "盯紧四条对照指标"
      ],
      "script": [
        "【操作提示｜停留课件 p23 第 1 步，指向左侧对照组 A 卡片，点开“复现：临时分支抽卡对照实验”弹窗展示命令后收起；不切窗口】\n\n很多人觉得“我跟 AI 说清楚我想干嘛就行了，写那么多规格和禁区是不是太繁琐”。我们直接在仓库开一个临时分支 exp/vibe-diff-control，拿一条新手最常发的松散指令实跑对比：帮我在 JSON Crack 网页版加个 JSON Diff 对比功能，支持输入两份 JSON 看增删改，报错时别崩。",
        "【操作提示｜推进第 2 步，指向右侧实验组 B 卡片；不切窗口】\n\n右边则是我们主功能分支的做法：不靠对话里长篇大论，而是指准 TASKS.md 与 PLAN.md 入口，锁死六文件和 NotSupported.tsx 禁区，写清 Non-goals，并且只补上 c14 留旧图、c16 首次空态两个关键反例。",
        "【操作提示｜推进第 3 步，指向底部深色观察指标条；讲完进入 p24】\n\n注意看，评价两组差距看的不是界面能不能点开，而是这四条硬指标：单输入禁区有没有被碰、超限提示有没有带外部链接、出错时是不是清空了旧图、有没有趁机塞进 Plan 外的功能。"
      ],
      "repro": {
        "label": "复现：临时分支抽卡对照实验",
        "steps": [
          {
            "text": "在 JSON Crack 仓库从 5.2 检查点开出临时隔离分支，专门跑松散 Prompt 对照实验",
            "code": "git checkout -b exp/vibe-diff-control"
          },
          {
            "text": "在新会话发送对照 Prompt 后，用改动统计和关键字检索核对是否触碰禁区或引入外链",
            "code": "git diff --stat && git status --short --untracked-files=all"
          },
          {
            "text": "记录对照结果后切回主功能分支并清理临时分支，保证主线干净",
            "code": "git checkout - && git branch -D exp/vibe-diff-control"
          }
        ],
        "note": "对照实验只在临时分支跑，绝不污染第 5 章主功能分支"
      },
      "teaching": [],
      "source": "index.html#p23",
      "seconds": 90
    },
    {
      "id": "p24",
      "segment": "对照实验",
      "label": "实跑对照：放手做 vs 守边界，差别出在哪",
      "title": "实跑对照：放手做 vs 守边界，差别出在哪？",
      "lead": "对照实验关注四个结构性分叉点，从文件改动面到极端交互逐项看清放手抽卡为什么不敢合入",
      "html": "<div class=\"p-grid\" style=\"--n:2;gap:12px 16px\"><div class=\"p-box\" data-role=\"gate\" data-reveal=\"0\" style=\"padding:11px 16px\"><div class=\"p-head\"><h3 style=\"font-size:21px\">① 改动范围与单输入禁区</h3><span class=\"p-tag\" data-role=\"gate\">易连带伤旧链</span></div><p style=\"font-size:17.5px;line-height:1.38\"><b>放手做常见风险：</b>顺手改 <code>editor.tsx</code> 或 <code>useJson.ts</code>，或装新 diff 依赖<br><b>守边界硬要求：</b>只增 <code>/diff</code> 路由与 <code>useDiff</code>，六文件零改动</p></div><div class=\"p-box\" data-role=\"gate\" data-reveal=\"0\" style=\"padding:11px 16px\"><div class=\"p-head\"><h3 style=\"font-size:21px\">② 超限提示与外部链接</h3><span class=\"p-tag\" data-role=\"gate\">易踩复用坑</span></div><p style=\"font-size:17.5px;line-height:1.38\"><b>放手做常见风险：</b>图省事直接复用原 <code>NotSupported.tsx</code>，把外链带进新页面<br><b>守边界硬要求：</b>自建无外链提示框，显式传入 <code>SUPPORTED_LIMIT</code></p></div><div class=\"p-box\" data-role=\"tool\" data-reveal=\"1\" style=\"padding:11px 16px\"><div class=\"p-head\"><h3 style=\"font-size:21px\">③ 报错保留与首次即错空态</h3><span class=\"p-tag\" data-role=\"tool\">易混淆两态</span></div><p style=\"font-size:17.5px;line-height:1.38\"><b>放手做常见风险：</b>要么解析一报错就清空旧图，要么首开报错也塞假示例<br><b>守边界硬要求：</b>错误态与上次有效结果分离（<code>c14/15</code> 留旧图、<code>c16</code> 空态）</p></div><div class=\"p-box\" data-role=\"agent\" data-reveal=\"1\" style=\"padding:11px 16px\"><div class=\"p-head\"><h3 style=\"font-size:21px\">④ Plan 外加戏与未决项</h3><span class=\"p-tag\" data-role=\"agent\">易顺手做满</span></div><p style=\"font-size:17.5px;line-height:1.38\"><b>放手做常见风险：</b>热心加上 localStorage 缓存、分享按钮或自造状态样式<br><b>守边界硬要求：</b>守住 <code>Non-goals</code>，未决项留白，不把无关改动混进切片</p></div></div><div class=\"p-bar is-light\" data-reveal=\"2\">本页四项对照的实跑 <code>git diff --stat</code> 与画面截取，待临时分支录制实跑后现场对照填入</div>",
      "steps": [
        "改动面与禁区、超限外链对比",
        "报错保留与 Plan 外加戏对比",
        "结合临时分支实跑结果对照"
      ],
      "script": [
        "【操作提示｜停留课件 p24 第 1 步，指向第一排“改动范围与单输入禁区”和“超限提示与外部链接”两张卡片；不切窗口】\n\n结合临时分支实跑，看前两个结构性分叉。第一是改动面：不写禁区时，Agent 很容易直接去改 editor.tsx 或 useJson.ts，把单输入和双输入揉在一起；第二是超限提示：它检索仓库发现现成的 NotSupported.tsx 就会顺手复用，连带着把原产品的外部升级链接带进新页面。",
        "【操作提示｜推进第 2 步，指向第二排“报错保留与首次即错空态”和“Plan 外加戏与未决项”两张卡片；不切窗口】\n\n再看后两个分叉。第三是状态分离：松散指令下，模型常把报错和结果写进同一个状态，要么一报错就清空旧图，要么刚打开报错却留着一份假示例；第四是热心加戏：模型常顺手给你加上 localStorage 持久化甚至分享按钮，这些全是不在当前计划里的未决项。",
        "【操作提示｜推进第 3 步，指向底部浅色说明条；讲完进入 p25】\n\n正式录制实跑完临时分支后，我们会把两组真实的 git diff --stat 和页面画面直接摆在屏幕上对照，看完就能明白“能跑起来”和“敢合入主干”之间差了多少。"
      ],
      "teaching": [],
      "source": "index.html#p24",
      "seconds": 90
    },
    {
      "id": "p25",
      "segment": "对照实验",
      "label": "不想靠运气抽卡，真正管用的约束是什么",
      "title": "不想靠运气抽卡，真正管用的约束是什么？",
      "lead": "反抽卡不是把 Prompt 写到两千字、事无巨细指挥每一行代码，而是抓准三个决定输出可控性的杠杆",
      "html": "<div class=\"p-flow\" style=\"--n:3\"><div class=\"p-node\" data-role=\"us\" data-reveal=\"0\"><span class=\"p-num\">01</span><h3>锁契约，不锁写法</h3><p>定死状态分离、只读边界与禁改文件；组件怎么拆留给 Agent 发挥</p></div><div class=\"p-node\" data-role=\"gate\" data-reveal=\"1\"><span class=\"p-num\">02</span><h3>显式写 Non-goals</h3><p>告诉它「绝不做什么」比只说「要做什么」更能拦住热心加戏</p></div><div class=\"p-node\" data-role=\"ok\" data-reveal=\"2\"><span class=\"p-num\">03</span><h3>给最小边界反例</h3><p>贴 <code>c14</code> 留旧图与 <code>c16</code> 空态，比写「做好错误处理」稳十倍</p></div></div><div class=\"p-bar\" data-reveal=\"2\">反抽卡三件套：<b>可验证契约 + 显式 Non-goals + 边界反例</b>，用仓库文档兜底而非对话堆字数</div>",
      "steps": [
        "01 锁契约不锁写法",
        "02 显式写 Non-goals",
        "03 给最小边界反例与总结"
      ],
      "script": [
        "【操作提示｜停留课件 p25 第 1 步，指向流程第 1 节点“锁契约，不锁写法”；不切窗口】\n\n从对照实验里抽离出真正管用的反抽卡做法，一共三条。第一，锁契约，不锁写法：告诉 Agent 错误状态和有效结果必须分离、禁区文件不能碰，但组件拆几个文件、函数叫什么名字交给它自己决定，别把 Prompt 写成逐行伪代码。",
        "【操作提示｜推进第 2 步，指向流程第 2 节点“显式写 Non-goals”；不切窗口】\n\n第二，显式写 Non-goals：AI 有极强的“顺手做好”倾向，只说要做什么远远不够，把“不做持久化、不做节点详情、不改单输入”明文写进禁止清单，才能真正按住它不加戏。",
        "【操作提示｜推进第 3 步，指向流程第 3 节点“给最小边界反例”与底部结论条；讲完进入 p26】\n\n第三，给最小边界反例：与其写十句“请妥善处理各种异常输入”，不如直接给 c14 出错留旧图和 c16 首次空态这两个反例，模型立刻知道边界在哪里。把这三招用进真实请求，我们进入实操。"
      ],
      "teaching": [],
      "source": "index.html#p25",
      "seconds": 90
    },
    {
      "id": "p26",
      "segment": "救场与落地",
      "label": "发出 TASK-03：怎样盯着它不跑偏",
      "title": "发出 TASK-03：怎样盯着它不跑偏？",
      "lead": "本页在正式录制演练后按真实运行结果补充",
      "html": "<div class=\"p-bar is-light\" data-reveal=\"0\">实操页占位：正式录制时在 5.2 检查点上发出带 Non-goals 的 TASK-03 请求，重点观察是否先读规格与禁区清单</div>",
      "steps": [
        "待录制演练后补充"
      ],
      "script": [
        "【操作提示｜停留课件 p26 第 1 步】\n\n本页待正式录制演练后补充。"
      ],
      "teaching": [],
      "source": "index.html#p26",
      "seconds": 30
    },
    {
      "id": "p27",
      "segment": "救场与落地",
      "label": "核对 /diff 落地：报错保留、首次空态与禁区零改动",
      "title": "核对 /diff 落地：报错保留、首次空态与禁区零改动？",
      "lead": "本页在正式录制演练后按真实运行结果补充",
      "html": "<div class=\"p-bar is-light\" data-reveal=\"0\">实操页占位：正式录制时在 dev:www 走查 AC-14~18、AC-20、www lint/build 与 git diff --stat</div>",
      "steps": [
        "待录制演练后补充"
      ],
      "script": [
        "【操作提示｜停留课件 p27 第 1 步】\n\n本页待正式录制演练后补充。"
      ],
      "teaching": [],
      "source": "index.html#p27",
      "seconds": 30
    },
    {
      "id": "p28",
      "segment": "救场与落地",
      "label": "写到一半跑偏或绕弯，怎么第一时间识破",
      "title": "写到一半跑偏或绕弯，怎么第一时间识破？",
      "lead": "工程失控很少在最后一步才发生，多数早在中途就露出了两个明显信号，看到就该立刻叫停",
      "html": "<div class=\"ch5-2col\" style=\"display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:stretch\"><div class=\"p-box\" data-role=\"gate\" data-reveal=\"0\" style=\"padding:14px 18px\"><div class=\"p-head\"><h3 style=\"font-size:22px\">信号一 · Plan 外蔓延</h3><span class=\"p-tag\" data-role=\"gate\">热心加戏</span></div><div style=\"display:flex;flex-direction:column;gap:8px;margin-top:8px;font-size:17.5px;line-height:1.4\"><p style=\"margin:0\"><b>典型表现：</b>顺手美化无关页面、塞进 localStorage 历史、改写 <code>editor.tsx</code></p><p style=\"margin:0\"><b>核对抓手：</b>扫一眼 <code>git diff --stat</code> 与 <code>git status</code>，只要出现白名单外的文件或新增依赖，立刻打断</p></div></div><div class=\"p-box\" data-role=\"agent\" data-reveal=\"1\" style=\"padding:14px 18px\"><div class=\"p-head\"><h3 style=\"font-size:22px\">信号二 · XY 绕弯</h3><span class=\"p-tag\" data-role=\"agent\">治标埋雷</span></div><div style=\"display:flex;flex-direction:column;gap:8px;margin-top:8px;font-size:17.5px;line-height:1.4\"><p style=\"margin:0\"><b>典型表现：</b><code>useDiff</code> 状态没分离，却去改共享包 <code>DiffGraph</code> 或加硬编码延迟兜底</p><p style=\"margin:0\"><b>核对抓手：</b>一旦听到 Agent 解释「为了绕过某问题额外加了一层兼容」，说明它在修手段而非修根因</p></div></div></div><div class=\"p-bar\" data-reveal=\"2\">看到跑偏或绕弯信号<b>当场打断</b>，绝不等它改完十几份文件再回头收拾</div>",
      "steps": [
        "识破信号一：Plan 外蔓延",
        "识破信号二：XY 绕弯",
        "看到苗头当场打断"
      ],
      "script": [
        "【操作提示｜停留课件 p28 第 1 步，指向左侧“信号一 · Plan 外蔓延”卡片；不切窗口】\n\n就算事前写了约束，编码中途依然可能跑偏。不要等 Agent 全部干完再看，运行过程中盯紧两个信号。第一个信号叫 Plan 外蔓延，也就是热心加戏：比如它开始顺手美化无关界面、加本地存储、或者碰了 editor.tsx。扫一眼 git diff --stat 和 git status，只要出现白名单以外的文件或新依赖，立刻打断。",
        "【操作提示｜推进第 2 步，指向右侧“信号二 · XY 绕弯”卡片；不切窗口】\n\n第二个信号更隐蔽，叫 XY 绕弯：比如网页端报错保留没接好，它不去修 useDiff 的状态分离，反过来跑去改共享包 DiffGraph 或者加一段延迟定时器硬凑。只要你在思考输出里看到它说“为了绕过某某问题，我额外加了一层兼容”，就说明它在用歪招掩盖根因。",
        "【操作提示｜推进第 3 步，指向底部结论条；讲完进入 p29】\n\n发现这两个信号，当场按停，绝对不要指望它“再多跑两步自己就会改回来”。"
      ],
      "teaching": [],
      "source": "index.html#p28",
      "seconds": 90
    },
    {
      "id": "p29",
      "segment": "救场与落地",
      "label": "真的翻车了怎么救？原地修，还是直接回退重来",
      "title": "真的翻车了怎么救？原地修，还是直接回退重来？",
      "lead": "新手最大的沉没成本陷阱是「舍不得删 AI 刚写完的代码」，结果在错架构上连补五轮越修越烂",
      "html": "<div class=\"ch5-2col\" style=\"display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:stretch\"><div class=\"p-box\" data-role=\"tool\" data-reveal=\"0\" style=\"padding:14px 18px\"><div class=\"p-head\"><h3 style=\"font-size:22px\">满足三条件 · 原地纠偏</h3><span class=\"p-tag\" data-role=\"tool\">限 1–2 轮</span></div><ul class=\"ch5-mini-list\" style=\"margin-top:8px;gap:8px\"><li>文件落点与状态架构都对，禁区一行未碰</li><li>只是漏了 1–2 个边界条件（例如首次即错没清图）</li><li>给出精准输入与期望现象，限 1–2 轮修完并复验</li></ul></div><div class=\"p-box\" data-role=\"gate\" data-reveal=\"1\" style=\"padding:14px 18px\"><div class=\"p-head\"><h3 style=\"font-size:22px\">踩中任一条 · 果断回退重来</h3><span class=\"p-tag\" data-role=\"gate\">git restore</span></div><div style=\"display:flex;flex-direction:column;gap:8px;margin-top:8px;font-size:17.5px;line-height:1.4\"><p style=\"margin:0\"><b>何时直接放弃：</b>碰了禁区、状态搅成一团，或连补两轮出现「修 A 坏 B」</p><p style=\"margin:0\"><b>正确救场动作：</b>用 <code>git restore</code> / 清理未跟踪文件回到 5.2 检查点，把刚刚踩到的坑写成 2 句约束，新开干净会话重跑</p></div></div></div><div class=\"p-bar\" data-reveal=\"2\">记住：<b>AI 吐出来的代码不值钱，干净的 Git 检查点与补齐后的约束才值钱</b></div>",
      "steps": [
        "什么时候适合原地纠偏",
        "什么时候果断回检查点重来",
        "AI 代码不值钱，检查点才值钱"
      ],
      "script": [
        "【操作提示｜停留课件 p29 第 1 步，指向左侧“原地纠偏”卡片；不切窗口】\n\n发现问题或者真的翻车之后，最难的决定是：继续在当前代码上修，还是直接清空重来？新手最容易掉进沉没成本陷阱，看着 AI 已经写了五百行，总想“再补两句应该能修好”。看清楚左侧的适用条件：只有当文件落点正确、禁区一行没碰、只是漏了一两个边界判断时，才给精准复现路径原地修，而且最多只给一两轮机会。",
        "【操作提示｜推进第 2 步，指向右侧“果断回退重来”卡片；不切窗口】\n\n一旦踩中右边任何一条——比如碰了禁区、状态流已经搅成一团，或者连补两轮出现修 A 坏 B 的情况，就必须果断止损：用 git restore 和清理未跟踪文件回到 5.2 的干净检查点。把刚才踩出来的坑补成两句新约束，新开一条干净会话重跑，往往两分钟就出干净代码，比在烂代码上修半小时快得多。",
        "【操作提示｜推进第 3 步，指向底部深色结论条；讲完进入 p30】\n\n记住这句话：AI 生成出来的代码一文不值，真正值钱的是手里干净的 Git 检查点和不断补齐的约束。"
      ],
      "teaching": [],
      "source": "index.html#p29",
      "seconds": 90
    },
    {
      "id": "p30",
      "segment": "自检与交接",
      "label": "带着什么进入 5.4",
      "title": "带着什么进入 5.4？",
      "lead": "双输入 /diff 与报错保留已落地，同时带走了反抽卡三件套与翻车回退的止损线",
      "html": "<div class=\"p-sketch\" style=\"align-items:start\"><div data-reveal=\"0\"><h3 style=\"text-align:center\">本节核心心法</h3><div class=\"ch5-takeaway-card\"><span class=\"ch5-takeaway-pin\">记住这件事</span><p>用 Non-goals 拦住加戏<br>识破 XY 绕弯当场打断<br>方向歪了果断回检查点</p></div></div><div data-reveal=\"1\"><h3>本节留下</h3><ul class=\"p-exits\" style=\"gap:10px\"><li class=\"is-pass\"><span>独立路由 <code>/diff</code>、内存态 <code>useDiff</code> 与无外链超限</span></li><li class=\"is-pass\"><span>通过走查的 <code>AC-14~18</code>、<code>AC-20</code> 与禁区零改动</span></li><li class=\"is-pass\"><span>反抽卡约束与两轮止损重跑经验</span></li></ul></div><div class=\"p-next\" data-reveal=\"2\"><h3>下一节 5.4</h3><div class=\"p-box\" data-role=\"us\"><h3>大改动 Review 与整体验收</h3><p>补齐摘要、筛选与符号定稿后，解决「改了一大堆文件怎么审才敢合入」和防 AI 幻觉</p></div></div></div>",
      "steps": [
        "本节核心心法",
        "本节留下的成果",
        "进入 5.4 分层 Review"
      ],
      "script": [
        "【操作提示｜停留课件 p30 第 1 步，指向左侧“本节核心心法”贴纸；不切窗口】\n\n收束 5.3，记住三条实战心法：用 Non-goals 拦住加戏，识破 XY 绕弯当场打断，方向歪了果断回检查点重跑。",
        "【操作提示｜推进第 2 步，指向中间“本节留下”清单；不切窗口】\n\n到这里，分支上留下了独立路由 /diff、内存态 useDiff、通过走查的报错保留与无外链超限提示，以及六项单输入禁区零改动的记录。",
        "【操作提示｜推进第 3 步，指向右侧下一节预告卡】\n\n下一节 5.4，我们补齐最后一块界面收尾并拉通整章验收，同时正面解决学员最焦虑的问题：改了十几个文件根本跟读不动，到底怎么分层 Review、怎么抓出 /review 的幻觉，才敢把代码合进去。"
      ],
      "teaching": [],
      "source": "index.html#p30",
      "seconds": 90
    }
  ],
  "segments": [
    {
      "label": "开篇",
      "seconds": 90
    },
    {
      "label": "任务边界",
      "seconds": 90
    },
    {
      "label": "对照实验",
      "seconds": 270
    },
    {
      "label": "救场与落地",
      "seconds": 240
    },
    {
      "label": "自检与交接",
      "seconds": 90
    }
  ]
};
