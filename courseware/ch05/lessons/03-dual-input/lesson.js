window.lesson = {
  "title": "不设边界会怎么翻车？双输入与跑偏救场",
  "chapter": "第 5 章 · SDD",
  "section": "05.03",
  "summary": "用 /diff 双输入任务做「放手抽卡 vs 守边界」实跑对照，提炼反抽卡三件套，掌握识破 Plan 外蔓延与 X-Y problem、果断回检查点救场的方法，同时做出独立 /diff 对比页、写错留旧图与本地超限提示",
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
      "lead": "5.3 不再讲 Prompt 套路，直接用 /diff 双输入实战，搞定对照、救场与网页落地",
      "html": "<ol class=\"p-map\"><li class=\"is-done\"><b>5.1</b>差异模型</li><li class=\"is-done\"><b>5.2</b>合并图</li><li class=\"is-now\"><b>5.3</b>双输入</li><li><b>5.4</b>整体验收</li><li><b>5.5</b>可带走的招数</li></ol><div class=\"ch5-p21-bridge\" data-reveal=\"1\"><span class=\"p-tag\" data-role=\"ctx\">5.1–5.2 已就位</span><span><b>底层差异计算和画图组件已经锁稳</b>；一进入网页双输入和交互，AI 就容易自由发挥、写歪甚至改坏旧页面</span></div><div class=\"ch5-p21-goals-wrap\" data-reveal=\"2\"><div class=\"ch5-p21-goals-head\"><span class=\"p-tag\" data-role=\"us\">5.3 要搞定三件事</span><span>一条主线把「为什么立边界 → 写歪怎么救 → 网页做出来」三件事全部落地</span></div><div class=\"ch5-p21-goals\"><div class=\"ch5-p21-card\" data-role=\"tool\"><span class=\"ch5-p21-num\">01 · 实跑对照</span><h3>对比「抽卡」和「守规矩」</h3><p>同仓库同需求实跑对照，亲眼看清不立边界会怎么写歪，总结出防抽卡三招</p></div><div class=\"ch5-p21-card\" data-role=\"gate\"><span class=\"ch5-p21-num\">02 · 翻车救场</span><h3>抓出跑偏与 X-Y problem</h3><p>识破顺手加戏和绕弯治标，学会判断什么时候限轮小修、什么时候直接回退重来</p></div><div class=\"ch5-p21-card\" data-role=\"ok\"><span class=\"ch5-p21-num\">03 · 网页落地</span><h3>做出独立的 <code>/diff</code> 对比页</h3><p>贴两份 JSON 就能实时对比，写错保留上次结果图、超限只给页内提示不跳外链，不碰旧页面</p></div></div></div>",
      "steps": [
        "本章位置",
        "5.1–5.2 已就位",
        "5.3 要搞定三件事"
      ],
      "script": [
        "【操作提示｜停留课件 p21 第 1 步，指向五节路线图的 5.3；不切窗口】\n\n前两节我们在共享包里做好了差异模型、合并图映射和 DiffGraph 组件。进入 5.3，正式切换到网页端界面开发。",
        "【操作提示｜推进第 2 步，指向中间“5.1–5.2 已就位”过渡条；不切窗口】\n\n纯数据层有零依赖脚本兜底，写起来相对稳当；一旦进了界面和交互状态，AI 很容易自由发挥、写歪或者连带着把原有编辑器改坏。",
        "【操作提示｜推进第 3 步，指向下方“5.3 要搞定三件事”三张突出卡片；讲完进入 p22】\n\n所以这一节我们要集中搞定三件实打实的事：第一，拿「放手抽卡」和「守规矩」做一次同仓库实跑对照，总结出真正管用的防抽卡三招；第二，学会抓出 AI 顺手加戏和 X-Y problem 绕弯，决定什么时候原地小修、什么时候直接回检查点重来；第三，把独立的 /diff 对比页真正做出来——左右贴两份 JSON 就能比、写错保留上次有效结果图、数据太大只在页内给提示绝不跳外链，同时一行不碰原有编辑器页面。"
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
      "lead": "用目录树标清改动落点与单输入禁区，再用集合框锁死状态线与 Non-goals 留白",
      "html": "<div class=\"ch5-arch\" data-reveal=\"0\"><div class=\"ch5-arch-chain\"><div class=\"ch5-arch-node is-done\" data-role=\"ok\"><div><div class=\"ch5-arch-top\"><span><code>src/diff/ · 无 React</code></span><span class=\"ch5-arch-badge\">✓ 已验证</span></div><h3>5.1 差异模型</h3></div><p>路径比较、null 视同缺失与 check-diff</p></div><div class=\"ch5-arch-node is-done\" data-role=\"ok\"><div><div class=\"ch5-arch-top\"><span><code>DiffGraph + NodeData</code></span><span class=\"ch5-arch-badge\">✓ 已验证</span></div><h3>5.2 合并图映射</h3></div><p>保留 removed、可见集与上限</p></div><div class=\"ch5-arch-node is-active\" data-role=\"us\"><div><div class=\"ch5-arch-top\"><span><code>pages/diff + useDiff</code></span><span class=\"ch5-arch-badge\">本节实现</span></div><h3>5.3 双输入与错误</h3></div><p>独立路由、内存态与报错保留</p></div><div class=\"ch5-arch-node is-todo\" data-role=\"ctx\"><div><div class=\"ch5-arch-top\"><span><code>符号定稿 · AC-01~23</code></span><span class=\"ch5-arch-badge\">后续任务</span></div><h3>5.4 摘要 · 筛选 · 验收</h3></div><p>补齐摘要与筛选，走完三端 lint/build</p></div></div><div class=\"ch5-arch-guard\"><b>隔离保护（全程不动）：</b><span><code>parser.ts</code></span> · <span><code>JSONCrackComponent</code></span> · <span><code>pages/editor</code></span> · <span><code>features/editor</code></span> · <span><code>useFile / useJson</code></span></div></div><div class=\"ch5-2col\" style=\"display:grid;grid-template-columns:1.06fr 0.94fr;gap:14px;align-items:stretch\"><div data-reveal=\"1\"><ul class=\"p-tree\" style=\"padding:8px 14px;font-size:15.5px;line-height:1.38\"><li class=\"is-open\"><span class=\"p-path\">apps/www/src</span><span class=\"p-note\">绿改红禁 · 物理隔离</span><ul style=\"padding-left:20px;margin-left:8px\"><li class=\"is-allow\"><span class=\"p-path\">pages/diff.tsx · features/diff/ · useDiff.ts</span><span class=\"p-note\">✓ 新增独立路由与内存态</span></li><li class=\"is-block\"><span class=\"p-path\">pages/editor.tsx · useFile.ts · useJson.ts</span><span class=\"p-note\">✗ 单输入禁区零改动</span></li><li class=\"is-block\"><span class=\"p-path\">NotSupported.tsx（含外部升级链接）</span><span class=\"p-note\">✗ 禁复用 · 需自建无外链框</span></li></ul></li></ul></div><div class=\"p-set\" data-role=\"gate\" data-reveal=\"2\" style=\"padding:9px 14px\"><h3 style=\"font-size:19px;margin:0 0 6px\">本节只落 3 条线 · 明确 Non-goals</h3><div class=\"p-items\" style=\"gap:5px\"><div class=\"p-item\" style=\"font-size:15.5px;padding:4px 10px\"><b>状态分离：</b>报错指向出错侧并保留旧图（<code>c14/15</code>），<code>c16</code> 空态</div><div class=\"p-item is-wrong\" style=\"font-size:15.5px;padding:4px 10px\">✕ 不做 <code>REQ-033</code> 本地持久化 · 不做 <code>REQ-034</code> 节点详情</div><div class=\"p-item is-wrong\" style=\"font-size:15.5px;padding:4px 10px\">✕ 不抢跑 5.4 摘要筛选 · 不写第 6 章 <code>CR-01</code> 提示文案</div></div></div></div>",
      "steps": [
        "双输入切片在架构中的位置",
        "目录树标出绿改红禁文件",
        "集合框锁死状态线与 Non-goals"
      ],
      "script": [
        "【操作提示｜停留课件 p22 第 1 步，指向全章架构图点亮的 5.3 节点；不切窗口】\n\n30 秒把 TASK-03 的边界划清楚，直接看架构图：这次改动落在 apps/www 的独立路由 pages/diff.tsx、features/diff 和内存态 useDiff.ts。",
        "【操作提示｜推进第 2 步，指向左下角目录树里的绿色允许路径与红色禁区路径；不切窗口】\n\n本节只完成三件事：第一，建起双输入独立页面；第二，报错精准指向出错侧并保留上一次有效结果图，刚打开首次即错时显示空状态；第三，从 constants/graph.ts 传入 SUPPORTED_LIMIT，做出无外链的超限提示，全程本地计算不发往网络。",
        "【操作提示｜推进第 3 步，指向右下角集合框里的两条红色 Non-goals 虚线条目；讲完进入 p23】\n\n比做什么更重要的是写死绝不做什么：editor.tsx、单输入状态和带外链的 NotSupported.tsx 一行不碰；REQ-033 本地持久化、REQ-034 节点详情弹窗不抢跑；摘要筛选留到 5.4，CR-01 提示文案留到第 6 章。边界定了，我们先看如果不写这些约束会怎样。"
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
      "lead": "在独立临时分支 exp/vibe-diff-control 用松散指令实跑一次，和守边界委托正面对照",
      "html": "<div class=\"p-pair\" style=\"align-items:stretch\"><div class=\"p-box\" data-role=\"gate\" data-reveal=\"0\" style=\"padding:12px 16px;display:flex;flex-direction:column;justify-content:space-between;gap:8px\"><div><div class=\"p-head\" style=\"margin-bottom:6px\"><h3 style=\"font-size:21px\">对照组 A · 放手 Vibe 抽卡</h3><span class=\"p-tag\" data-role=\"gate\">临时分支</span></div><div class=\"ch5-quote-bubble\" data-role=\"gate\" style=\"font-size:16.5px;padding:9px 13px\"><q>“帮我在 JSON Crack 网页版加个 JSON Diff 功能，支持输两份 JSON 看增删改，<em>报错时别崩</em>，顺便检查下”</q></div></div><div class=\"ch5-miss-chips\"><span class=\"p-chip\" data-role=\"gate\" style=\"font-size:14.5px\">✗ 无文件落点</span><span class=\"p-chip\" data-role=\"gate\" style=\"font-size:14.5px\">✗ 无禁区清单</span><span class=\"p-chip\" data-role=\"gate\" style=\"font-size:14.5px\">✗ 无 Non-goals</span><span class=\"p-chip\" data-role=\"gate\" style=\"font-size:14.5px\">✗ 无边界反例</span></div></div><div class=\"p-join\" data-reveal=\"1\"><b>VS</b><span>同仓库<br>同模型</span></div><div class=\"p-box\" data-role=\"ok\" data-reveal=\"1\" style=\"padding:12px 16px;display:flex;flex-direction:column;justify-content:space-between;gap:8px\"><div><div class=\"p-head\" style=\"margin-bottom:6px\"><h3 style=\"font-size:21px\">实验组 B · SDD 守边界</h3><span class=\"p-tag\" data-role=\"ok\">主功能分支</span></div><div class=\"p-code ch5-code\" style=\"font-size:15px\"><pre style=\"padding:7px 10px\">读 TASKS §3 / PLAN §3 与共享包\n锁死 6 文件 + NotSupported 禁区\n补 c14 留旧图、c16 首次空态反例</pre></div></div><div class=\"ch5-miss-chips\"><span class=\"p-chip\" data-role=\"ok\" style=\"font-size:14.5px\">✓ 入口可查</span><span class=\"p-chip\" data-role=\"ok\" style=\"font-size:14.5px\">✓ 物理隔离</span><span class=\"p-chip\" data-role=\"ok\" style=\"font-size:14.5px\">✓ 禁加戏</span><span class=\"p-chip\" data-role=\"ok\" style=\"font-size:14.5px\">✓ 极端可控</span></div></div></div><div class=\"p-bar\" data-reveal=\"2\" style=\"padding:8px 18px;font-size:19.5px\">盯紧四条对照指标：<b>单输入禁区 · 超限外链 · 出错留旧图 · Plan 外加戏</b></div>",
      "steps": [
        "对照组 A：只说愿望的松散指令",
        "实验组 B：带护栏的 SDD 委托",
        "盯紧四条结构化对照指标"
      ],
      "script": [
        "【操作提示｜停留课件 p23 第 1 步，指向左侧对照组 A 气泡与四枚红叉缺失标签，点开“复现：临时分支抽卡对照实验”弹窗展示命令后收起；不切窗口】\n\n很多人觉得“我跟 AI 说清楚我想干嘛就行了，写那么多规格和禁区是不是太繁琐”。我们直接在仓库开一个临时分支 exp/vibe-diff-control，拿一条新手最常发的松散指令实跑对比：帮我在 JSON Crack 网页版加个 JSON Diff 对比功能，支持输入两份 JSON 看增删改，报错时别崩。",
        "【操作提示｜推进第 2 步，指向右侧实验组 B 规格入口卡与四枚绿勾护栏标签；不切窗口】\n\n右边则是我们主功能分支的做法：不靠对话里长篇大论，而是指准 TASKS.md 与 PLAN.md 入口，锁死六文件和 NotSupported.tsx 禁区，写清 Non-goals，并且只补上 c14 留旧图、c16 首次空态两个关键反例。",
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
      "lead": "同维度四轨水平对齐：从改动面到极端交互，一眼看出「能跑起来」与「敢合入主干」的分叉点",
      "html": "<div class=\"ch5-ab-wrap ch5-keep-lit\"><div class=\"ch5-ab-head\"><span data-role=\"gate\" data-reveal=\"0\">对照组 A · 放手抽卡常见风险</span><span class=\"is-center\" data-role=\"ctx\" data-reveal=\"0\">对齐维度</span><span data-role=\"ok\" data-reveal=\"1\">实验组 B · 守边界硬要求</span></div><div class=\"ch5-ab-row\"><div class=\"ch5-ab-cell\" data-role=\"gate\" data-reveal=\"0\">顺手改 <code>editor.tsx</code> / <code>useJson</code>，甚至装新 diff 依赖</div><div class=\"ch5-ab-dim\" data-reveal=\"0\">① 改动边界</div><div class=\"ch5-ab-cell\" data-role=\"ok\" data-reveal=\"1\">只增 <code>/diff</code> 与内存态 <code>useDiff</code>，六文件零改动</div></div><div class=\"ch5-ab-row\"><div class=\"ch5-ab-cell\" data-role=\"gate\" data-reveal=\"0\">直接复用 <code>NotSupported.tsx</code>，把产品外链带进页面</div><div class=\"ch5-ab-dim\" data-reveal=\"0\">② 超限提示</div><div class=\"ch5-ab-cell\" data-role=\"ok\" data-reveal=\"1\">自建无外链提示组件，显式传入 <code>SUPPORTED_LIMIT</code></div></div><div class=\"ch5-ab-row\"><div class=\"ch5-ab-cell\" data-role=\"gate\" data-reveal=\"1\">一报错就清空旧图，或首次报错也摆出假示例</div><div class=\"ch5-ab-dim\" data-reveal=\"1\">③ 错误与旧图</div><div class=\"ch5-ab-cell\" data-role=\"ok\" data-reveal=\"1\">两态严格分离：<code>c14/15</code> 留旧图、<code>c16</code> 首次空态</div></div><div class=\"ch5-ab-row\"><div class=\"ch5-ab-cell\" data-role=\"gate\" data-reveal=\"1\">热心加 localStorage 缓存、分享按钮或自造样式</div><div class=\"ch5-ab-dim\" data-reveal=\"1\">④ 范围与留白</div><div class=\"ch5-ab-cell\" data-role=\"ok\" data-reveal=\"1\">守住 <code>Non-goals</code>，未决项与 5.4/第 6 章能力留白</div></div></div><div class=\"p-bar is-light\" data-reveal=\"2\" style=\"padding:7px 16px;font-size:18px\">本页四轨实跑 <code>git diff --stat</code> 与对照截屏，待临时分支录制实跑后现场填入</div>",
      "steps": [
        "改动边界与超限提示分叉",
        "错误状态与 Non-goals 范围分叉",
        "结合临时分支实跑结果对照"
      ],
      "script": [
        "【操作提示｜停留课件 p24 第 1 步，沿第 1、2 轨从左红到右绿对照改动边界与超限提示；不切窗口】\n\n结合临时分支实跑，看前两个结构性分叉。第一是改动面：不写禁区时，Agent 很容易直接去改 editor.tsx 或 useJson.ts，把单输入和双输入揉在一起；第二是超限提示：它检索仓库发现现成的 NotSupported.tsx 就会顺手复用，连带着把原产品的外部升级链接带进新页面。",
        "【操作提示｜推进第 2 步，沿第 3、4 轨对照错误保留与 Non-goals 范围线；不切窗口】\n\n再看后两个分叉。第三是状态分离：松散指令下，模型常把报错和结果写进同一个状态，要么一报错就清空旧图，要么刚打开报错却留着一份假示例；第四是热心加戏：模型常顺手给你加上 localStorage 持久化甚至分享按钮，这些全是不在当前计划里的未决项。",
        "【操作提示｜推进第 3 步，指向底部实跑数据占位条；讲完进入 p25】\n\n正式录制实跑完临时分支后，我们会把两组真实的 git diff --stat 和页面画面直接摆在屏幕上对照，看完就能明白“能跑起来”和“敢合入主干”之间差了多少。"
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
      "lead": "把对话堆字数换成三道物理收敛闸门：让发散的 AI 输出穿过杠杆，变成稳稳落地的切片",
      "html": "<div class=\"ch5-gate-flow ch5-keep-lit\"><div class=\"ch5-gate-end is-dashed\" data-role=\"gate\" data-reveal=\"0\"><h3>发散抽卡</h3><p>凭猜测改旧盘<br>顺手加戏</p></div><div class=\"ch5-gate-arr\" data-reveal=\"0\"><svg viewBox=\"0 0 28 18\" aria-hidden=\"true\"><defs><marker id=\"ch5-garr-p25-1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><path class=\"ch5-draw-unit\" pathLength=\"1\" style=\"--delay:0.08s\" d=\"M 2 9 L 22 9\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.6\" stroke-linecap=\"round\" marker-end=\"url(#ch5-garr-p25-1)\"/></svg></div><div class=\"ch5-gate-node\" data-role=\"us\" data-reveal=\"0\"><div><span class=\"p-num\">01</span><h3>锁契约</h3><p>定状态分离与禁区文件，写法拆包留给 AI 发挥</p></div><div class=\"ch5-gate-stop\" data-role=\"us\">拦住：接口写歪</div></div><div class=\"ch5-gate-node\" data-role=\"gate\" data-reveal=\"1\"><div><span class=\"p-num\">02</span><h3>写 Non-goals</h3><p>明文列清「绝不做什么」，按住热心扩展冲动</p></div><div class=\"ch5-gate-stop\" data-role=\"gate\">拦住：Plan 外加戏</div></div><div class=\"ch5-gate-node\" data-role=\"tool\" data-reveal=\"2\"><div><span class=\"p-num\">03</span><h3>给边界反例</h3><p>贴 <code>c14</code> 留旧图与 <code>c16</code> 空态，胜过十句空泛要求</p></div><div class=\"ch5-gate-stop\" data-role=\"tool\">拦住：异常瞎猜</div></div><div class=\"ch5-gate-arr\" data-reveal=\"2\"><svg viewBox=\"0 0 28 18\" aria-hidden=\"true\"><defs><marker id=\"ch5-garr-p25-2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#15803D\"/></marker></defs><path class=\"ch5-draw-unit\" pathLength=\"1\" style=\"--delay:0.24s\" d=\"M 2 9 L 22 9\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.6\" stroke-linecap=\"round\" marker-end=\"url(#ch5-garr-p25-2)\"/></svg></div><div class=\"ch5-gate-end\" data-role=\"ok\" data-reveal=\"2\"><h3>稳定产出</h3><p>边界干净<br>极端可控</p></div></div><div class=\"p-bar\" data-reveal=\"2\" style=\"padding:8px 18px;font-size:20px\">反抽卡三件套：<b>可验证契约 + 显式 Non-goals + 边界反例</b>，靠仓库规格兜底而非对话堆字数</div>",
      "steps": [
        "01 锁契约不锁写法",
        "02 显式写 Non-goals 拦加戏",
        "03 给边界反例收束成稳定产出"
      ],
      "script": [
        "【操作提示｜停留课件 p25 第 1 步，指向“01 锁契约”闸门与拦截标签；不切窗口】\n\n从对照实验里抽离出真正管用的反抽卡做法，一共三条。第一，锁契约，不锁写法：告诉 Agent 错误状态和有效结果必须分离、禁区文件不能碰，但组件拆几个文件、函数叫什么名字交给它自己决定，别把 Prompt 写成逐行伪代码。",
        "【操作提示｜推进第 2 步，指向“02 写 Non-goals”闸门；不切窗口】\n\n第二，显式写 Non-goals：AI 有极强的“顺手做好”倾向，只说要做什么远远不够，把“不做持久化、不做节点详情、不改单输入”明文写进禁止清单，才能真正按住它不加戏。",
        "【操作提示｜推进第 3 步，指向“03 给边界反例”闸门、右侧“稳定产出”与底部结论条；讲完进入 p26】\n\n第三，给最小边界反例：与其写十句“请妥善处理各种异常输入”，不如直接给 c14 出错留旧图和 c16 首次空态这两个反例，模型立刻知道边界在哪里。把这三招用进真实请求，我们进入实操。"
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
      "lead": "工程失控很少等到最后一步才爆：盯紧中途两件真实证物——diff 里的越界行与思考里的绕弯话术",
      "html": "<div class=\"ch5-2col\" style=\"display:grid;grid-template-columns:1.05fr 0.95fr;gap:16px;align-items:stretch\"><div style=\"display:flex;flex-direction:column;gap:8px;min-width:0\" data-reveal=\"0\"><div class=\"p-code ch5-code\" style=\"font-size:15px\"><div class=\"p-code-head\"><span>信号一 · git diff --stat 抓现行</span><span style=\"color:#A8350F\">Plan 外蔓延</span></div><pre style='padding:7px 12px'><span style=\"display:block\">  apps/www/src/pages/diff.tsx       | +68</span><span style=\"display:block\">  apps/www/src/features/diff/useDiff| +42</span><span class=\"del\">! apps/www/src/pages/editor.tsx     | +19  ← 碰禁区</span><span class=\"del\">! apps/www/package.json             | +3   ← 加依赖</span></pre></div><div class=\"p-box is-soft\" data-role=\"gate\" style=\"padding:8px 13px\"><p style=\"font-size:16.5px;line-height:1.35\"><b>当场抓手：</b>出现白名单外文件或新增依赖，立刻按停</p></div></div><div style=\"display:flex;flex-direction:column;gap:8px;min-width:0\" data-reveal=\"1\"><div class=\"p-box\" data-role=\"agent\" style=\"padding:11px 15px;flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:8px\"><div class=\"p-head\" style=\"margin-bottom:0\"><h3 style=\"font-size:21px\">信号二 · X-Y problem</h3><span class=\"p-tag\" data-role=\"agent\">治标埋雷</span></div><div class=\"ch5-quote-bubble\" data-role=\"agent\" style=\"font-size:16px;padding:9px 13px\"><q>“因为状态没对齐，<em>为了绕过这个问题</em>，我去共享包 DiffGraph 里加了一层延迟定时器做兼容”</q></div><p style=\"font-size:16.5px;line-height:1.36;color:#2A2380\"><b>当场抓手：</b>听到「为了绕过…额外加兼容层」，说明它在修手段而非修 <code>useDiff</code> 根因</p></div></div></div><div class=\"p-bar\" data-reveal=\"2\" style=\"padding:8px 18px;font-size:19.5px\">看到越界文件或 X-Y problem 绕弯话术<b>当场打断</b>，绝不等它改完十几份文件再回头收拾</div>",
      "steps": [
        "信号一：diff 里抓出越界行",
        "信号二：思考输出里抓 X-Y problem",
        "看到苗头当场打断"
      ],
      "script": [
        "【操作提示｜停留课件 p28 第 1 步，指向左侧 git diff --stat 代码块里两条标红的越界行；不切窗口】\n\n就算事前写了约束，编码中途依然可能跑偏。不要等 Agent 全部干完再看，运行过程中盯紧两个信号。第一个信号叫 Plan 外蔓延，也就是热心加戏：比如它开始顺手美化无关界面、加本地存储、或者碰了 editor.tsx。扫一眼 git diff --stat 和 git status，只要出现白名单以外的文件或新依赖，立刻打断。",
        "【操作提示｜推进第 2 步，指向右侧紫色气泡里高亮的 X-Y problem 绕弯话术；不切窗口】\n\n第二个信号更隐蔽，叫 X-Y problem：比如网页端报错保留没接好，它不去修 useDiff 的状态分离，反过来跑去改共享包 DiffGraph 或者加一段延迟定时器硬凑。只要你在思考输出里看到它说“为了绕过某某问题，我额外加了一层兼容”，就说明它在用歪招掩盖根因。",
        "【操作提示｜推进第 3 步，指向底部深色结论条；讲完进入 p29】\n\n发现这两个信号，当场按停，绝对不要指望它“再多跑两步自己就会改回来”。"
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
      "lead": "别在错架构上连续打补丁：用一条分流决策线，看清什么时候限两轮修、什么时候立刻清空重来",
      "html": "<div class=\"ch5-branch-grid ch5-keep-lit\"><div class=\"ch5-branch-root\" data-role=\"us\" data-reveal=\"0\"><h3>发现写偏 / 翻车</h3><p>先看落点、禁区与前两轮是否越修越乱，再选路线</p></div><div class=\"ch5-branch-fork\" data-reveal=\"1\"><svg viewBox=\"0 0 46 200\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><path class=\"ch5-draw-unit\" pathLength=\"1\" style=\"--delay:0.08s\" d=\"M 2 100 L 18 100 L 18 46 L 44 46\" fill=\"none\" stroke=\"#0F8A7A\" stroke-width=\"2.8\" stroke-linecap=\"round\"/><path class=\"ch5-draw-unit\" pathLength=\"1\" style=\"--delay:0.22s\" d=\"M 2 100 L 18 100 L 18 154 L 44 154\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.8\" stroke-linecap=\"round\"/></svg></div><div class=\"ch5-branch-lanes\"><div class=\"ch5-branch-lane\" data-role=\"tool\" data-reveal=\"0\"><div class=\"ch5-branch-cond\"><strong>路线 A · 原地纠偏</strong><small>落点对 · 禁区零改动 · 仅漏 1–2 个边界</small></div><div class=\"ch5-branch-arr\">→</div><div class=\"ch5-branch-step\">给出精准复现输入与期望，<b>限 1–2 轮</b>定修</div><div class=\"ch5-branch-arr\">→</div><div class=\"ch5-branch-out\" style=\"--c:#0F8A7A\">✓ 复验过关</div></div><div class=\"ch5-branch-lane\" data-role=\"gate\" data-reveal=\"1\"><div class=\"ch5-branch-cond\"><strong>路线 B · 回检查点重来</strong><small>碰禁区 / 状态搅乱 / 连补两轮修 A 坏 B</small></div><div class=\"ch5-branch-arr\">→</div><div class=\"ch5-branch-step\"><code>git restore</code> 回 5.2 检查点，把坑补成 2 句约束</div><div class=\"ch5-branch-arr\">→</div><div class=\"ch5-branch-out\" style=\"--c:#D9481C\">↺ 新会话重跑</div></div></div></div><div class=\"p-bar\" data-reveal=\"2\" style=\"padding:8px 18px;font-size:19.5px\">记住：<b>AI 吐出来的代码不值钱，干净的 Git 检查点与补齐后的约束才值钱</b></div>",
      "steps": [
        "路线 A：满足三条件才原地修",
        "路线 B：踩线立刻回检查点重来",
        "AI 代码不值钱，检查点才值钱"
      ],
      "script": [
        "【操作提示｜停留课件 p29 第 1 步，指向右上青绿通道“路线 A · 原地纠偏”；不切窗口】\n\n发现问题或者真的翻车之后，最难的决定是：继续在当前代码上修，还是直接清空重来？新手最容易掉进沉没成本陷阱，看着 AI 已经写了五百行，总想“再补两句应该能修好”。看清楚右上路线的适用条件：只有当文件落点正确、禁区一行没碰、只是漏了一两个边界判断时，才给精准复现路径原地修，而且最多只给一两轮机会。",
        "【操作提示｜推进第 2 步，指向右下红色通道“路线 B · 回检查点重来”；不切窗口】\n\n一旦踩中右下路线任何一条——比如碰了禁区、状态流已经搅成一团，或者连补两轮出现修 A 坏 B 的情况，就必须果断止损：用 git restore 和清理未跟踪文件回到 5.2 的干净检查点。把刚才踩出来的坑补成两句新约束，新开一条干净会话重跑，往往两分钟就出干净代码，比在烂代码上修半小时快得多。",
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
      "lead": "双输入 /diff 与报错保留已落地，同时带走了反抽卡三道闸门与翻车回检查点的止损线",
      "html": "<div class=\"ch5-p20-top\"><div class=\"ch5-p20-pin\" data-reveal=\"0\"><div class=\"ch5-takeaway-card\"><span class=\"ch5-takeaway-pin\">5.3 核心心法</span><p>Non-goals 拦加戏<br>方向歪了回检查点重来</p></div></div><div class=\"ch5-p20-exits\" data-reveal=\"1\"><h3>本节留下</h3><ul class=\"p-exits\"><li class=\"is-pass\"><span>独立 <code>/diff</code> 对比页：写错留上次图、超限只给页内提示不跳外链</span></li><li class=\"is-pass\"><span>通过走查的 <code>AC-14~18</code>、<code>AC-20</code> 与禁区零改动</span></li><li class=\"is-pass\"><span>反抽卡三件套与两轮止损重跑线</span></li></ul></div></div><div class=\"ch5-route-box\" data-reveal=\"2\"><div class=\"ch5-route-label\"><span class=\"p-tag\" data-role=\"us\">下一站 5.4</span><span>补齐摘要、筛选与符号定稿，正面解决「改了一大堆文件怎么敢合入」</span></div><div class=\"p-bar is-light\" style=\"padding:8px 16px;font-size:18.5px\">核心预告：<b>四层漏斗分层 Review · 抓出 <code>/review</code> 幻觉三要素 · 按不可逆风险防过度验证</b></div></div>",
      "steps": [
        "本节核心心法",
        "本节留下的成果",
        "进入 5.4 分层 Review"
      ],
      "script": [
        "【操作提示｜停留课件 p30 第 1 步，指向左上角“5.3 核心心法”贴纸；不切窗口】\n\n收束 5.3，记住三条实战心法：用 Non-goals 拦住加戏，识破 X-Y problem 当场打断，方向歪了果断回检查点重跑。",
        "【操作提示｜推进第 2 步，指向右上角“本节留下”清单；不切窗口】\n\n到这里，分支上留下了独立 /diff 对比页：写错留上次图、超限只给页内提示不跳外链，通过了走查验证，同时保持六项单输入禁区零改动。",
        "【操作提示｜推进第 3 步，指向下方“下一站 5.4”预告条】\n\n下一节 5.4，我们补齐最后一块界面收尾并拉通整章验收，同时正面解决学员最焦虑的问题：改了十几个文件根本跟读不动，到底怎么分层 Review、怎么抓出 /review 的幻觉，才敢把代码合进去。"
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
