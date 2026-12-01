window.lesson = {
  "title": "改了一大堆怎么敢用？分层 Review 与整体验收",
  "chapter": "第 5 章 · SDD",
  "section": "05.04",
  "summary": "补齐摘要、「只看变化」与状态符号并完成全量验收；重点掌握多文件大改动的四层漏斗 Review、抓出 /review 幻觉的方法，以及按风险拿捏验证尺度",
  "prep": [
    "确认教学分支处于 5.3 检查点，TASK-01~TASK-03 已完成且共享包已最新 build",
    "启动 pnpm dev:www（开发环境上限 2000），准备浏览器 360px 屏幕尺寸、Network 面板与灰度检查",
    "编辑器打开 ACCEPTANCE.md（AC-01~AC-23）、TASKS.md（TASK-04）与全部 20 组素材（含 c23-single-input）",
    "确认终端网络/代理可访问 Google Fonts，避免运行 pnpm --filter www build 时 next/font 拉取字体报错"
  ],
  "scenes": [
    {
      "id": "p31",
      "segment": "开篇",
      "label": "改了一大堆怎么敢用？分层 Review 与整体验收",
      "title": "改了一大堆，怎么才敢合入？",
      "lead": "5.4 一边补齐摘要筛选和状态符号，一边解决多文件大改动怎么审、怎么抓 AI Review 幻觉、验证做多重",
      "html": "<ol class=\"p-map\"><li class=\"is-done\"><b>5.1</b>差异模型</li><li class=\"is-done\"><b>5.2</b>合并图</li><li class=\"is-done\"><b>5.3</b>双输入</li><li class=\"is-now\"><b>5.4</b>整体验收</li><li><b>5.5</b>可带走的招数</li></ol><div class=\"ch5-cover-grid\"><div class=\"p-box is-soft\" data-role=\"ctx\" data-reveal=\"1\"><span class=\"p-tag\" data-role=\"ctx\">5.1–5.3 已就位</span><h3>模型、合并图与 /diff 双输入已通</h3><p>界面尚缺差异摘要、「只看变化」与符号定稿；四切片累计已跨共享包与网页端十几个文件</p></div><div class=\"ch5-cover-arrow\" data-reveal=\"2\" aria-hidden=\"true\">→</div><div class=\"p-box\" data-role=\"us\" data-reveal=\"2\"><span class=\"p-tag\" data-role=\"us\">5.4 要拿下三件事</span><ul class=\"ch5-mini-list\"><li>功能收尾：补齐摘要、筛选、非纯颜色符号（<code>AC-21</code>）与三端回归</li><li>大改动 Review：<b>四层漏斗审法</b>，外加抓出 <code>/review</code> 幻觉三要素</li><li>验证尺度：区分<b>高风险硬保护</b>与<b>过度验证</b>，冲突按层级回溯</li></ul></div></div>",
      "steps": [
        "本章位置",
        "5.1–5.3 已就位",
        "5.4 要拿下三件事"
      ],
      "script": [
        "【操作提示｜停留课件 p31 第 1 步，指向五节路线图的 5.4；不切窗口】\n\n前三节我们把差异模型、合并图映射和独立 /diff 路由一层层做了出来。走到这里，很多人卡在同一个问题上：改了一大堆文件，到底怎么审才敢合入？",
        "【操作提示｜推进第 2 步，指向左侧“5.1–5.3 已就位”卡片；不切窗口】\n\n界面上还缺差异摘要、「只看变化」开关和四状态符号定稿；而把前三个切片加起来，改动已经横跨共享包和网页端十几个文件。",
        "【操作提示｜推进第 3 步，指向右侧“5.4 要拿下三件事”卡片；讲完进入 p32】\n\n所以 5.4 我们一边把最后三块拼图接上、跑通全量验收，一边集中解决三个敢不敢用的核心问题：多文件大改动怎么分层 Review、用 /review 怎么抓出 AI 幻觉，以及怎么避免过度验证把开发锁死。"
      ],
      "teaching": [],
      "source": "index.html#p31",
      "seconds": 90
    },
    {
      "id": "p32",
      "segment": "收尾锚点",
      "label": "收尾只补三块拼图，为什么现在不敢直接合",
      "title": "收尾只补三块拼图，为什么现在不敢直接合？",
      "lead": "最后一片 TASK-04 只补三处可见细节，但四切片攒下的跨包改动量已经让「逐行通读」彻底失灵",
      "html": "<div class=\"ch5-arch\" data-reveal=\"0\"><div class=\"ch5-arch-chain\"><div class=\"ch5-arch-node is-done\" data-role=\"ok\"><div><div class=\"ch5-arch-top\"><span><code>src/diff/ · 无 React</code></span><span class=\"ch5-arch-badge\">✓ 已验证</span></div><h3>5.1 差异模型</h3></div><p>路径比较、null 视同缺失与 check-diff</p></div><div class=\"ch5-arch-node is-done\" data-role=\"ok\"><div><div class=\"ch5-arch-top\"><span><code>DiffGraph + NodeData</code></span><span class=\"ch5-arch-badge\">✓ 已验证</span></div><h3>5.2 合并图映射</h3></div><p>保留 removed、可见集与上限</p></div><div class=\"ch5-arch-node is-done\" data-role=\"ok\"><div><div class=\"ch5-arch-top\"><span><code>pages/diff + useDiff</code></span><span class=\"ch5-arch-badge\">✓ 已验证</span></div><h3>5.3 双输入与错误</h3></div><p>独立路由、内存态与报错保留</p></div><div class=\"ch5-arch-node is-active\" data-role=\"us\"><div><div class=\"ch5-arch-top\"><span><code>符号定稿 · AC-01~23</code></span><span class=\"ch5-arch-badge\">本节实现</span></div><h3>5.4 摘要 · 筛选 · 验收</h3></div><p>补齐摘要与筛选，走完三端 lint/build</p></div></div><div class=\"ch5-arch-guard\"><b>隔离保护（全程不动）：</b><span><code>parser.ts</code></span> · <span><code>JSONCrackComponent</code></span> · <span><code>pages/editor</code></span> · <span><code>features/editor</code></span> · <span><code>useFile / useJson</code></span></div></div><div class=\"ch5-2col\" style=\"display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:stretch\"><div class=\"p-set\" data-role=\"ctx\" data-reveal=\"1\" style=\"padding:9px 14px\"><h3 style=\"font-size:19px;margin:0 0 6px\">TASK-04 只补这三处细节</h3><div class=\"p-items\" style=\"gap:5px\"><div class=\"p-item\" style=\"font-size:15.5px;padding:4px 10px\"><b>差异摘要：</b>只计直接差异（<code>c03</code> 计 3 非 5），不抢跑 <code>REQ-036</code></div><div class=\"p-item\" style=\"font-size:15.5px;padding:4px 10px\"><b>只看变化：</b>保留必要祖先与 <code>removed</code>，切换不改计数</div><div class=\"p-item\" style=\"font-size:15.5px;padding:4px 10px\"><b>符号定稿：</b>去色可辨四状态（<code>AC-21</code>），不写 <code>CR-01</code></div></div></div><div class=\"p-box\" data-role=\"gate\" data-reveal=\"2\" style=\"padding:10px 16px;display:flex;flex-direction:column;justify-content:space-between;gap:6px\"><div><div class=\"p-head\" style=\"margin-bottom:4px\"><h3 style=\"font-size:20px\">合入前的真实冲突</h3><span class=\"p-tag\" data-role=\"gate\">不敢签收</span></div><p class=\"p-big\" style=\"font-size:23px;color:#A8350F\">4 个切片 · 跨两包 · 十几个文件</p></div><div class=\"ch5-miss-chips\"><span class=\"p-chip\" data-role=\"gate\" style=\"font-size:14.5px\">✗ 从头读到尾看麻</span><span class=\"p-chip\" data-role=\"gate\" style=\"font-size:14.5px\">✗ 拆碎 commit 割裂</span><span class=\"p-chip\" data-role=\"gate\" style=\"font-size:14.5px\">✗ 盲信 AI 总结没底</span></div></div></div>",
      "steps": [
        "四切片架构合拢位置",
        "TASK-04 只补三处可见细节",
        "面对十几个文件的合入焦虑"
      ],
      "script": [
        "【操作提示｜停留课件 p32 第 1 步，指向全章架构图点亮的 5.4 节点；不切窗口】\n\n先看架构图上的收尾落点：TASK-04 只在 features/diff 补摘要和筛选开关，并在节点组件定稿状态符号，底部六项禁区继续一行不动。",
        "【操作提示｜推进第 2 步，指向左下角集合框里的三处 TASK-04 可见细节；不切窗口】\n\n业务规则上只有三处关键口径：第一，摘要只统计直接差异处，祖先标记不重复计入，比如 c03 是 3 不是 5；第二，打开「只看变化」保留通向差异的必要祖先和 removed 节点，切换开关不改变摘要数字；第三，状态符号在灰度下必须可分辨，同时克制住不抢跑分类明细等未决项和第 6 章的 CR-01。",
        "【操作提示｜推进第 3 步，指向右下角“4 个切片 · 跨两包 · 十几个文件”大字与红叉焦虑标签；讲完进入 p33】\n\n拼图看着不大，但合入前面对四切片攒下来的十几个改动文件，很多同学会陷入两难：逐行通读看麻了，强拆成十几个碎 commit 又把完整逻辑割裂得没法读，只听 AI 说全过了又不敢签收。怎么破？"
      ],
      "teaching": [],
      "source": "index.html#p32",
      "seconds": 90
    },
    {
      "id": "p33",
      "segment": "大改动 Review",
      "label": "改了十几个文件跟读不动，大改动怎么 Review",
      "title": "改了十几个文件跟读不动，大改动怎么 Review？",
      "lead": "别在十几份文件上平均用力：用四层渐窄漏斗逐级过滤，把人的精力全部留给那 20% 核心状态与契约",
      "html": "<div class=\"ch5-funnel ch5-keep-lit\"><div class=\"ch5-funnel-row\" data-reveal=\"0\"><div class=\"ch5-funnel-well\"><div class=\"ch5-funnel-tier\" data-role=\"us\" style=\"--w:100%\"><strong>L1 · 30 秒审形状</strong><span>扫 <code>git diff --stat</code> · 落点与依赖</span></div></div><div class=\"ch5-branch-arr\">→</div><div class=\"ch5-funnel-out\" data-role=\"us\"><b>形状错直接打回</b>，一行代码不读</div></div><div class=\"ch5-funnel-row\" data-reveal=\"0\"><div class=\"ch5-funnel-well\"><div class=\"ch5-funnel-tier\" data-role=\"tool\" style=\"--w:84%\"><strong>L2 · 跑工具筛错</strong><span>脚本 + 三端 <code>lint/build</code> + 走查</span></div></div><div class=\"ch5-branch-arr\">→</div><div class=\"ch5-funnel-out\" data-role=\"tool\">确定性检查先筛掉 <b>80% 表面错</b></div></div><div class=\"ch5-funnel-row\" data-reveal=\"1\"><div class=\"ch5-funnel-well\"><div class=\"ch5-funnel-tier\" data-role=\"gate\" style=\"--w:68%\"><strong>L3 · 精读 20% 核心</strong><span>只逐行看状态流、契约与上限</span></div></div><div class=\"ch5-branch-arr\">→</div><div class=\"ch5-funnel-out\" data-role=\"gate\">样式 JSX <b>浏览器看</b>，不死磕代码</div></div><div class=\"ch5-funnel-row\" data-reveal=\"1\"><div class=\"ch5-funnel-well\"><div class=\"ch5-funnel-tier\" data-role=\"agent\" style=\"--w:54%\"><strong>L4 · 反问 AI 自证</strong><span>追问假设与最怕回归点</span></div></div><div class=\"ch5-branch-arr\">→</div><div class=\"ch5-funnel-out\" data-role=\"agent\">顺着声明<b>定向抽查源码</b></div></div></div><div class=\"p-bar\" data-reveal=\"2\" style=\"padding:8px 18px;font-size:19.5px\">提交粒度按<b>「可独立验证、可独立回退的完整切片」</b>（5.1–5.4），不为形式硬拆碎 commit</div>",
      "steps": [
        "L1 审形状与 L2 工具先筛 80% 错",
        "L3 精读 20% 高风险与 L4 反问自证",
        "按可验证完整切片组织提交"
      ],
      "script": [
        "【操作提示｜停留课件 p33 第 1 步，指向渐窄漏斗上层 L1（100% 宽）与 L2（84% 宽）；不切窗口】\n\n大改动千万不要从第一行到最后一行平均用力去读，改用四层漏斗从外到内筛。L1 花 30 秒审形状与边界：先看 git diff --stat，禁区没碰、没乱加依赖、职责放在了该放的层，形状错了直接打回，一行代码不用读。L2 审实测输出：跑校验脚本、三端 lint 和 build 以及核心操作走查，让确定性工具替你筛掉百分之八十的表面错误。",
        "【操作提示｜推进第 2 步，指向漏斗下层 L3（68% 宽）与最窄层 L4（54% 宽）；不切窗口】\n\n筛完前两层，L3 把人的注意力全部集中到那百分之二十的高风险核心：状态流转比如 useDiff 的错误与旧结果分离、公共数据结构、节点上限与零外发边界；至于 JSX 模板和间距样式，直接开浏览器看效果，不在代码行里死磕。L4 再反问 AI 一句：列出你改动了哪几个关键状态、做了哪几条假设、最可能在哪里出回归，你顺着这份清单去核对源码。",
        "【操作提示｜推进第 3 步，指向底部深色提交粒度条；讲完进入 p34】\n\n顺带解决提交粒度的问题：不要按文件或者按对话轮次硬拆碎提交，而是像 5.1 到 5.4 这样，按「可独立验证、可独立回退的完整切片」来组织提交。"
      ],
      "teaching": [],
      "source": "index.html#p33",
      "seconds": 90
    },
    {
      "id": "p34",
      "segment": "大改动 Review",
      "label": "用 /review 让 AI 帮审代码，怎么抓出它的幻觉",
      "title": "用 /review 让 AI 帮审代码，怎么抓出它的幻觉？",
      "lead": "把 /review 吐出来的常见假意见摆在桌面上逐行拆穿：AI 只是第一道筛子，人靠三要素拍板",
      "html": "<div class=\"ch5-spot-wrap ch5-keep-lit\"><div class=\"ch5-spot-row\" data-reveal=\"0\"><div class=\"ch5-quote-bubble\" data-role=\"agent\" style=\"font-size:16px;padding:8px 13px\"><q>“这里 <code>node.path</code> <em>没有判空</em>，运行时可能抛 TypeError”</q></div><div class=\"ch5-spot-mid\"><span class=\"p-chip\" data-role=\"gate\" style=\"font-size:14.5px\">✗ 误报幻觉</span><svg viewBox=\"0 0 112 16\" aria-hidden=\"true\"><defs><marker id=\"ch5-sarr-1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><path class=\"ch5-draw-unit\" pathLength=\"1\" style=\"--delay:0.10s\" d=\"M 4 8 L 102 8\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.6\" stroke-linecap=\"round\" marker-end=\"url(#ch5-sarr-1)\"/></svg></div><div class=\"ch5-spot-truth\"><b>真相：</b>只看局部 diff 片段，没看上游类型收窄，虚空挑刺</div></div><div class=\"ch5-spot-row\" data-reveal=\"0\"><div class=\"ch5-quote-bubble\" data-role=\"agent\" style=\"font-size:16px;padding:8px 13px\"><q>“建议把变量 <code>cnt</code> <em>重命名为 count</em> 以提升可读性”</q></div><div class=\"ch5-spot-mid\"><span class=\"p-chip\" data-role=\"gate\" style=\"font-size:14.5px\">✗ 漏报盲区</span><svg viewBox=\"0 0 112 16\" aria-hidden=\"true\"><defs><marker id=\"ch5-sarr-2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><path class=\"ch5-draw-unit\" pathLength=\"1\" style=\"--delay:0.28s\" d=\"M 4 8 L 102 8\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.6\" stroke-linecap=\"round\" marker-end=\"url(#ch5-sarr-2)\"/></svg></div><div class=\"ch5-spot-truth\"><b>真相：</b>紧盯命名微瑕，却漏掉 <code>c18</code> 少算 <code>removed</code> 节点上限</div></div><div class=\"ch5-spot-row\" data-reveal=\"1\"><div class=\"ch5-quote-bubble\" data-role=\"agent\" style=\"font-size:16px;padding:8px 13px\"><q>“整体结构很清晰，<em>微调两处注释</em>后即可合入”</q></div><div class=\"ch5-spot-mid\"><span class=\"p-chip\" data-role=\"gate\" style=\"font-size:14.5px\">✗ 迎合敷衍</span><svg viewBox=\"0 0 112 16\" aria-hidden=\"true\"><defs><marker id=\"ch5-sarr-3\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><path class=\"ch5-draw-unit\" pathLength=\"1\" style=\"--delay:0.46s\" d=\"M 4 8 L 102 8\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.6\" stroke-linecap=\"round\" marker-end=\"url(#ch5-sarr-3)\"/></svg></div><div class=\"ch5-spot-truth\"><b>真相：</b>顺着乐观问法直接放行，放过跨状态重置漏洞</div></div></div><div class=\"p-bar\" data-reveal=\"2\" style=\"padding:8px 18px;font-size:19px\">防幻觉三要素：每条评论必须给出<b>① 文件行号 + ② 触发输入路径 + ③ 与哪条规则冲突</b>，拿不出就存疑核源码</div>",
      "steps": [
        "拆穿误报幻觉与漏报盲区",
        "拆穿迎合式敷衍放行",
        "用三要素反查幻觉，人做最终裁决"
      ],
      "script": [
        "【操作提示｜停留课件 p34 第 1 步，沿前两行抓包轨道从左侧 /review 气泡高亮词指向右侧红色真相拆穿框；不切窗口】\n\n很多同学会顺手跑内置的 /review 让 AI 帮着审 diff，但这东西如果不加甄别一样会坑人。常见有三种失效：第一种是误报幻觉，它只看局部 diff 片段，不知道上游已经做了类型收窄或参数检查，凭空报一个不存在的空指针；第二种是漏报盲区，它很擅长挑变量命名和格式，却常看不出跨模块契约违背，比如 c18 算节点上限时漏算了 removed 节点。",
        "【操作提示｜推进第 2 步，沿第 3 行抓包轨道指向“迎合敷衍”真相框；不切窗口】\n\n第三种更常见，叫迎合敷衍：如果你的问法流露出“帮我确认是不是可以合并了”，它往往顺着你的意思只提两条无关痛痒的命名建议，把真正的状态漏洞放过去。",
        "【操作提示｜推进第 3 步，指向底部深色三要素结论条；讲完进入 p35】\n\n抓幻觉就用一条铁律，要求每条 Review 意见必须同时给出「具体文件行号 + 触发输入路径 + 与哪条规则冲突」。拿不出具体触发路径的评论一律先存疑、亲自核对源码。定位很清楚：AI Review 只是帮你抓盲区的第一道筛子，拍板签字永远是人。"
      ],
      "teaching": [],
      "source": "index.html#p34",
      "seconds": 90
    },
    {
      "id": "p35",
      "segment": "验证尺度",
      "label": "是不是每个小改动都要写 23 条验收？防过度验证",
      "title": "是不是每个小改动都要写 23 条验收？防过度验证",
      "lead": "用情境×尺度矩阵把保护力气花在刀刃上：哪些必须硬锁死，哪些靠肉眼 5 秒确认更划算",
      "html": "<div class=\"p-matrix ch5-matrix ch5-keep-lit\" style=\"--n:3\"><div class=\"is-head\"><span>改动对象</span><span class=\"p-c\">硬断言</span><span class=\"p-c\">肉眼看</span><span class=\"p-c\">不锁死</span><span>判断依据</span></div><div><span class=\"is-key\" data-reveal=\"0\"><code>/editor</code> 与零外发</span><span class=\"p-c is-key\" data-mk=\"fit\" data-reveal=\"0\"></span><span class=\"p-c is-key\" data-mk=\"lack\" data-reveal=\"0\"></span><span class=\"p-c is-key\" data-mk=\"lack\" data-reveal=\"0\"></span><span class=\"is-key\" data-reveal=\"0\">不可逆破坏与隐私底线</span></div><div><span class=\"\" data-reveal=\"0\"><code>src/diff/</code> 与 <code>c18</code> 上限</span><span class=\"p-c\" data-mk=\"fit\" data-reveal=\"0\"></span><span class=\"p-c\" data-mk=\"lack\" data-reveal=\"0\"></span><span class=\"p-c\" data-mk=\"lack\" data-reveal=\"0\"></span><span class=\"\" data-reveal=\"0\">纯规则算法，脚本稳快准</span></div><div><span class=\"\" data-reveal=\"0\">报错留旧图 / 首次空态</span><span class=\"p-c\" data-mk=\"fit\" data-reveal=\"0\"></span><span class=\"p-c\" data-mk=\"fit\" data-reveal=\"0\"></span><span class=\"p-c\" data-mk=\"lack\" data-reveal=\"0\"></span><span class=\"\" data-reveal=\"0\">状态机分支，脚本加走查</span></div><div><span class=\"\" data-reveal=\"1\">按钮间距、圆角与配色</span><span class=\"p-c\" data-mk=\"over\" data-reveal=\"1\"></span><span class=\"p-c\" data-mk=\"fit\" data-reveal=\"1\"></span><span class=\"p-c\" data-mk=\"lack\" data-reveal=\"1\"></span><span class=\"\" data-reveal=\"1\">5 秒看浏览器，写断言易误报</span></div><div><span class=\"\" data-reveal=\"1\">内部函数名与 DOM 层级</span><span class=\"p-c\" data-mk=\"over\" data-reveal=\"1\"></span><span class=\"p-c\" data-mk=\"lack\" data-reveal=\"1\"></span><span class=\"p-c\" data-mk=\"fit\" data-reveal=\"1\"></span><span class=\"\" data-reveal=\"1\">一换写法就红，纯属自我捆绑</span></div><div class=\"p-legend\" data-reveal=\"1\"><span><i data-mk=\"fit\"></i> 刚好</span><span><i data-mk=\"over\"></i> 过度保护</span><span><i data-mk=\"lack\"></i> 不够</span><b>按不可逆风险分层</b></div></div><div class=\"p-bar\" data-reveal=\"2\" style=\"padding:8px 18px;font-size:19px\">剪枝准绳：<b>行为没变、只换写法它就红，或维护成本高于拦下的 bug，就是过度保护，果断删</b></div>",
      "steps": [
        "前三行高风险必须硬保护",
        "后两行不要过度保护",
        "用一条准绳做减法剪枝"
      ],
      "script": [
        "【操作提示｜停留课件 p35 第 1 步，扫过矩阵前三行绿点“硬断言”情境；不切窗口】\n\n说完怎么审，再校准一个很容易走偏的尺度问题：是不是以后写个小功能都要配 23 条验收、把每根毛都锁死？不用。把保护力量按风险分层：前三行这三类必须硬验证——不可逆破坏点比如原有 /editor 链路和零外发、核心纯逻辑与 c18 节点上限、以及出错保留和首次空态这样的关键状态转换。",
        "【操作提示｜推进第 2 步，指向矩阵后两行红圈“过度保护”与图例；不切窗口】\n\n后两行这几类则不要过度保护：会频繁调整的按钮间距和配色，开浏览器 5 秒肉眼确认比写脆弱断言划算得多；不要把测试写死在内部函数名或 DOM 嵌套层级上；更不要每遇到一个偶发小错，就往规矩里永久叠三条补丁。",
        "【操作提示｜推进第 3 步，指向底部深色准绳条；讲完进入 p36】\n\n用这一条准绳来剪枝：只要产品行为没变、仅仅换一种内部写法这条检查就红，或者维护这条规则的成本已经高于它能拦下的 bug，它就是过度保护，果断删掉。尺度和方法齐了，我们把 TASK-04 跑通收口。"
      ],
      "teaching": [],
      "source": "index.html#p35",
      "seconds": 90
    },
    {
      "id": "p36",
      "segment": "整体验收",
      "label": "发出 TASK-04 收尾与整体验收请求",
      "title": "发出 TASK-04 收尾与整体验收请求？",
      "lead": "本页在正式录制演练后按真实运行结果补充",
      "html": "<div class=\"p-bar is-light\" data-reveal=\"0\">实操页占位：正式录制时在 5.3 检查点上发出 TASK-04 摘要、筛选、符号定稿与回归请求</div>",
      "steps": [
        "待录制演练后补充"
      ],
      "script": [
        "【操作提示｜停留课件 p36 第 1 步】\n\n本页待正式录制演练后补充。"
      ],
      "teaching": [],
      "source": "index.html#p36",
      "seconds": 30
    },
    {
      "id": "p37",
      "segment": "整体验收",
      "label": "实测核对：四层漏斗 Review、/review 排幻觉与三端构建",
      "title": "实测核对：四层漏斗 Review、/review 排幻觉与三端构建？",
      "lead": "本页在正式录制演练后按真实运行结果补充",
      "html": "<div class=\"p-bar is-light\" data-reveal=\"0\">实操页占位：正式录制时演示按四层漏斗审 diff、核验 /review 评论三要素，并展示 AC-01~23 与三端 lint/build 结果</div>",
      "steps": [
        "待录制演练后补充"
      ],
      "script": [
        "【操作提示｜停留课件 p37 第 1 步】\n\n本页待正式录制演练后补充。"
      ],
      "teaching": [],
      "source": "index.html#p37",
      "seconds": 30
    },
    {
      "id": "p38",
      "segment": "整体验收",
      "label": "摘要和筛选能用了，就算功能做完了吗",
      "title": "摘要和筛选能用了，就算功能做完了吗？",
      "lead": "每一级检查只兜住它踩的那一级台阶：前面三级全绿，也绝不等于最顶层的整体验收过关",
      "html": "<div class=\"ch5-stairs-wrap ch5-keep-lit\"><div class=\"p-stairs\" style=\"--n:4;--rise:22px\"><div class=\"p-stair\" style=\"--i:0\" data-reveal=\"0\"><div class=\"p-box is-soft\" data-role=\"ctx\"><h3>5.1 · 纯函数</h3><p><code>check-diff</code> 只保 c01–c13 模型逻辑，不保画布与页面</p></div></div><div class=\"p-stair\" style=\"--i:1\" data-reveal=\"0\"><div class=\"p-box is-soft\" data-role=\"ctx\"><h3>5.2 · 映射与上限</h3><p>映射脚本只保图数据与 <code>c18</code>，不保网页交互</p></div></div><div class=\"p-stair\" style=\"--i:2\" data-reveal=\"1\"><div class=\"p-box is-soft\" data-role=\"ctx\"><h3>5.3 + 5.4 前半</h3><p>nested 上能读摘要、切开关，未覆全量边界</p></div></div><div class=\"p-stair\" style=\"--i:3\" data-reveal=\"1\"><span class=\"p-here\">这里才算收口</span><div class=\"p-box\" data-role=\"gate\"><h3>5.4 后半 · 整体验收</h3><p><code>AC-01~23</code>、360px 屏幕尺寸、<code>AC-23</code>、三端构建与 Review</p></div></div><div class=\"p-bar p-base\" data-reveal=\"2\">四层检查逐级叠加、<b>不能互相替代</b>；全部过关才算交付第 5 章</div></div></div>",
      "steps": [
        "前两级离线脚本台阶",
        "局部界面台阶 vs 顶层收口台阶",
        "四层检查逐级叠加不可替代"
      ],
      "script": [
        "【操作提示｜停留课件 p38 第 1 步，指向四级阶梯前两级离线脚本台阶；不切窗口】\n\n现在摘要数字对了，「只看变化」也能切了，能不能就此宣布整个功能做完了？回看四层检查各自保了什么就清楚：5.1 脚本只保纯函数模型，5.2 只保映射结构和 c18 超限，都不保网页交互。",
        "【操作提示｜推进第 2 步，指向第 3 级局部界面与最高第 4 级“这里才算收口”红标；不切窗口】\n\n5.3 加 5.4 前半段在嵌套案例上跑通，也只证明界面局部接通。只有把 5.4 后半段的整体验收全部跑完，才算真正收口。",
        "【操作提示｜推进第 3 步，指向底部通栏结论条；讲完进入 p39】\n\n全套 AC-01 到 AC-23、360px 屏幕尺寸、灰度符号可辨认、AC-23 单输入回归、www 与 jsoncrack-react 和 vscode 三端 lint 与 build，再加上按四层漏斗完成分层 Review，缺一不可。"
      ],
      "teaching": [],
      "source": "index.html#p38",
      "seconds": 90
    },
    {
      "id": "p39",
      "segment": "自检与交接",
      "label": "整体验收对不上预期，该回到哪一层处理",
      "title": "整体验收对不上预期，该回到哪一层处理？",
      "lead": "发现偏差不靠改期望迁就代码，沿三条分诊路线回到对应文档或代码层精准处置",
      "html": "<div class=\"ch5-branch-grid ch5-keep-lit\"><div class=\"ch5-branch-root\" data-role=\"us\" data-reveal=\"0\"><h3>走查发现偏差</h3><p>先拿已批准 Spec 做标尺，看问题出在哪一层</p></div><div class=\"ch5-branch-fork\" data-reveal=\"1\"><svg viewBox=\"0 0 46 210\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><path class=\"ch5-draw-unit\" pathLength=\"1\" style=\"--delay:0.06s\" d=\"M 2 105 L 18 105 L 18 32 L 44 32\" fill=\"none\" stroke=\"#0F8A7A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path class=\"ch5-draw-unit\" pathLength=\"1\" style=\"--delay:0.18s\" d=\"M 2 105 L 44 105\" fill=\"none\" stroke=\"#9C8B66\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path class=\"ch5-draw-unit\" pathLength=\"1\" style=\"--delay:0.30s\" d=\"M 2 105 L 18 105 L 18 178 L 44 178\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></svg></div><div class=\"ch5-branch-lanes\" style=\"gap:7px\"><div class=\"ch5-branch-lane\" data-role=\"tool\" data-reveal=\"0\" style=\"padding:8px 13px\"><div class=\"ch5-branch-cond\"><strong>① 规则清楚 · 写偏</strong><small>例：摘要把祖先算成 5 非 3</small></div><div class=\"ch5-branch-arr\">→</div><div class=\"ch5-branch-step\">直接修实现或核对操作步骤</div><div class=\"ch5-branch-arr\">→</div><div class=\"ch5-branch-out\" style=\"--c:#0F8A7A\">绝不改期望</div></div><div class=\"ch5-branch-lane\" data-role=\"ctx\" data-reveal=\"1\" style=\"padding:8px 13px\"><div class=\"ch5-branch-cond\"><strong>② 规则已定 · 漏案</strong><small>例：筛选漏了被删子树用例</small></div><div class=\"ch5-branch-arr\">→</div><div class=\"ch5-branch-step\">先补 <code>ACCEPTANCE</code> 与 <code>TASKS</code></div><div class=\"ch5-branch-arr\">→</div><div class=\"ch5-branch-out\" style=\"--c:#9C8B66\">补齐再回归</div></div><div class=\"ch5-branch-lane\" data-role=\"gate\" data-reveal=\"2\" style=\"padding:8px 13px\"><div class=\"ch5-branch-cond\"><strong>③ 产品行为要改</strong><small>例：保留旧图加提示（<code>CR-01</code>）</small></div><div class=\"ch5-branch-arr\">→</div><div class=\"ch5-branch-step\">同步改 <code>SPEC → AC → TASKS</code></div><div class=\"ch5-branch-arr\">→</div><div class=\"ch5-branch-out\" style=\"--c:#D9481C\">须由人批准</div></div></div></div><div class=\"p-bar\" data-reveal=\"2\" style=\"padding:8px 18px;font-size:19px\">守住底线：<b>没有规格缺口就直接验证，绝不生造问题；确需改产品行为必须由人批准</b></div>",
      "steps": [
        "路线 ①：规则清楚只修代码",
        "路线 ②：漏了案例先补 AC 与 Tasks",
        "路线 ③：产品行为要改必须人批"
      ],
      "script": [
        "【操作提示｜停留课件 p39 第 1 步，沿上方分叉路线 ① 指向“绝不改期望”；不切窗口】\n\n整体验收走查时，如果发现实际效果和预期对不上，别拍脑袋改期望去迁就代码，按这三条路径分流回溯。第一种：规则很清楚、只是实现偏离，比如摘要把 c03 祖先算成了 5 而不是 3。这时直接修实现或者核对操作步骤，绝不篡改期望。",
        "【操作提示｜推进第 2 步，沿中间分叉路线 ② 指向“补齐再回归”；不切窗口】\n\n第二种：规则早就定过，只是验收清单漏了一个具体案例，比如「只看变化」漏了整棵被删子树。这时回到文档先补齐 ACCEPTANCE 和 TASKS，再回来跑回归。",
        "【操作提示｜推进第 3 步，沿下方分叉路线 ③ 指向“须由人批准”与底部结论条；讲完进入 p40】\n\n第三种：确实需要改变产品行为本身，比如后续希望在保留旧结果时加一句可见提示文本——这就是下一章要做的 CR-01。必须由人批准并同步修改 Spec、Acceptance 和 Tasks。没有规格缺口就直接验证，绝不生造问题。"
      ],
      "teaching": [],
      "source": "index.html#p39",
      "seconds": 90
    },
    {
      "id": "p40",
      "segment": "自检与交接",
      "label": "带着什么进入 5.5",
      "title": "带着什么进入 5.5？",
      "lead": "JSON Diff 在第 5 章的开发、分层 Review 与整体验收至此收口，成果将交接给第 6 章",
      "html": "<div class=\"ch5-p20-top\"><div class=\"ch5-p20-pin\" data-reveal=\"0\"><div class=\"ch5-takeaway-card\"><span class=\"ch5-takeaway-pin\">大改动收口心法</span><p>四层漏斗先筛边界<br>三要素抓死幻觉</p></div></div><div class=\"ch5-p20-exits\" data-reveal=\"1\"><h3>交接给第 6 章</h3><ul class=\"p-exits\"><li class=\"is-pass\"><span>通过 <code>AC-01~23</code> 的 JSON Diff 与本地检查点</span></li><li class=\"is-pass\"><span>三端 <code>lint/build</code>、分层 Review 与可解释 diff</span></li><li class=\"is-pass\"><span>完整的 <code>CH05_IMPLEMENTATION.md</code></span></li></ul></div></div><div class=\"ch5-route-box\" data-reveal=\"2\"><div class=\"ch5-route-label\"><span class=\"p-tag\" data-role=\"tool\">下一站 5.5</span><span>不再写新功能、不设门禁，轻松带走 4 个高频卡点招数并校准大项目能力坐标</span></div><div class=\"p-bar is-light\" style=\"padding:8px 16px;font-size:18.5px\">核心预告：<b><code>/side</code> 保信噪比 · <code>/fork</code> 平行试错 · 半成品截图 · 只读参谋写 Prompt · 中场能力阶梯</b></div></div>",
      "steps": [
        "大改动收口心法",
        "交接给第 6 章的成果",
        "进入 5.5 招数与复盘"
      ],
      "script": [
        "【操作提示｜停留课件 p40 第 1 步，指向左上角“大改动收口心法”贴纸；不切窗口】\n\n收束 5.4：面对多文件大改动，用四层漏斗先筛形状和边界，拿三要素抓 /review 幻觉，把硬验证留给不可逆高风险。",
        "【操作提示｜推进第 2 步，指向右上角“交接给第 6 章”清单；不切窗口】\n\n到这里，我们交接给第 6 章的是通过 AC-01 到 AC-23 验收的 JSON Diff、三端 lint 与 build 输出、分层 Review 结论、本地检查点，以及完整的实施记录。",
        "【操作提示｜推进第 3 步，指向下方“下一站 5.5”预告条】\n\nJSON Diff 在第 5 章的开发收口圆满结束。最后一节 5.5 换个节奏，不写新功能、不设门禁，带走四个卡点高频招数，并做一次大项目中场能力校准。"
      ],
      "teaching": [],
      "source": "index.html#p40",
      "seconds": 90
    }
  ],
  "segments": [
    {
      "label": "开篇",
      "seconds": 90
    },
    {
      "label": "收尾锚点",
      "seconds": 90
    },
    {
      "label": "大改动 Review",
      "seconds": 180
    },
    {
      "label": "验证尺度",
      "seconds": 90
    },
    {
      "label": "整体验收",
      "seconds": 150
    },
    {
      "label": "自检与交接",
      "seconds": 180
    }
  ]
};
