window.lesson = {
  "title": "功能做完了怎么敢合？整体验收与 AI Review",
  "chapter": "第 5 章 · SDD",
  "section": "05.04",
  "summary": "先补完 TASK-04 最后三处界面并走完全部验收，再看随手跑 /review 为啥心里没底，用四步把 AI 审查用准才敢合进主线",
  "prep": [
    "确认教学分支停在 5.3 检查点（feat/ch05-03-b），TASK-01~TASK-03 已完成且共享包已最新 build",
    "启动 pnpm dev:www（开发环境上限 2000），准备浏览器 360px 窄屏、Network 面板与黑白对比检查",
    "编辑器打开 docs/specs/SPEC.md、ACCEPTANCE.md（AC-01~AC-23）、TASKS.md（TASK-04）与全套 20 组素材",
    "准备两段终端演示：1）在实现完成分支直接裸跑 /review 对照 course/ch04-baseline，展示漏报死循环、越界建议与缺红线核查；2）新开只读窗口带上规范重审整分支并用简洁 Prompt 修复两处真 bug",
    "确认网络/代理可访问 Google Fonts，避免 pnpm --filter www build 时 next/font 拉字体报错"
  ],
  "scenes": [
    {
      "id": "p31",
      "segment": "开篇",
      "layout": "lesson-cover",
      "label": "功能做完了怎么敢合？整体验收与 AI Review",
      "title": "功能做完了，怎么才敢合入？",
      "lead": "先补齐最后三处界面、走完所有功能验收，再把整分支 AI Review 真正做扎实",
      "html": "<ol class=\"p-map\"><li class=\"is-done\"><b>5.1</b>差异模型</li><li class=\"is-done\"><b>5.2</b>合并图</li><li class=\"is-done\"><b>5.3</b>双输入</li><li class=\"is-now\"><b>5.4</b>整体验收</li><li><b>5.5</b>可带走的招数</li></ol><div style=\"display:flex;flex-direction:column;gap:10px\"><div class=\"ch5-p21-bridge\" data-reveal=\"1\"><span class=\"p-tag\" data-role=\"ctx\">5.1–5.3 已做好</span><span><b>算差异、画图和 /diff 双输入都通了</b>；只差三处界面收尾，但前前后后已经动了十几个文件</span></div><div class=\"ch5-p21-goals-wrap\" data-reveal=\"2\"><div class=\"ch5-p21-goals-head\"><span class=\"p-tag\" data-role=\"us\">5.4 按顺序干两件事</span><span>先彻底做完并验过功能 → 再把 AI 审查真正用准</span></div><div class=\"ch5-p31-flow\"><div class=\"ch5-p21-card\" data-role=\"ok\"><span class=\"ch5-p21-num\">01 · 先做完并验透</span><h3>补齐 TASK-04，走完全部验收</h3><p>把差异摘要、开关和黑白符号接上去，再走完 23 条验收、老页面回归和三端构建</p></div><div class=\"ch5-step-arr\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 34 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p31-a1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#15803D\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.12s\" d=\"M 2 11 L 26 11\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p31-a1)\"/></svg></div><div class=\"ch5-p21-card\" data-role=\"agent\"><span class=\"ch5-p21-num\">02 · 再把 AI Review 做好</span><h3>从裸跑翻车到靠谱审查</h3><p>先看随手敲 /review 为啥心里没底，再学四步做法让 AI 真正帮你查出真问题</p></div></div></div></div>",
      "steps": [
        "本章位置",
        "5.1–5.3 已做好",
        "5.4 按顺序干两件事"
      ],
      "script": [
        "【操作提示｜停在 5.4 封面页，承接前 3 节】\n\n前三节我们已经把算差异、画图和双输入页面都做通了，整个仓库前前后后动了十几个文件。\n\n真到快收尾的时候，最常卡住的不是写不出来，而是两件事：最后这点界面怎么彻底验完，还有改了这么多文件，怎么让 AI 帮我审一遍才敢放心合进去。",
        "【操作提示｜聚焦中间「5.1–5.3 已做好」过渡条】\n\n现在界面上还差三处小收尾：差异摘要、「只看变化」开关，还有黑白下也能认出的状态符号。前面几步跨了共享包和网页端，光靠自己从头读到尾已经看不过来了。",
        "【操作提示｜依次点亮下面两张流程卡片】\n\n所以这一节按顺序干两件事：先补完 TASK-04，把全套功能验收彻底跑透；功能全过关了，再看怎么把 AI Review 真正用准。先看随手敲一次斜杠 review 为啥让人心里发虚，再学四步做法把它用靠谱。"
      ],
      "teaching": [],
      "source": "index.html#p31",
      "seconds": 90
    },
    {
      "id": "p32",
      "segment": "TASK-04 与全量验收",
      "label": "TASK-04 只差哪三处？动手前先划死边界",
      "title": "TASK-04 只差三处细节？先划清边界",
      "lead": "接上最后三处界面细节，同时按住不提前做第 6 章和没定下来的功能",
      "html": "<div style=\"display:flex;flex-direction:column;gap:7px\"><div class=\"ch5-arch\" data-reveal=\"0\"><div class=\"ch5-arch-chain\"><div class=\"ch5-arch-node is-done\" data-role=\"ok\"><div><div class=\"ch5-arch-top\"><span><code>src/diff/ · 不带 React</code></span><span class=\"ch5-arch-badge\">✓ 已验证</span></div><h3>5.1 差异模型</h3></div><p>按路径比对、处理 null，配脚本自查</p></div><div class=\"ch5-arch-node is-done\" data-role=\"ok\"><div><div class=\"ch5-arch-top\"><span><code>DiffGraph + 节点状态</code></span><span class=\"ch5-arch-badge\">✓ 已验证</span></div><h3>5.2 合并图</h3></div><p>留住删除项、算可见范围、卡住上限</p></div><div class=\"ch5-arch-node is-done\" data-role=\"ok\"><div><div class=\"ch5-arch-top\"><span><code>pages/diff + useDiff</code></span><span class=\"ch5-arch-badge\">✓ 已验证</span></div><h3>5.3 双输入页面</h3></div><p>独立页面、出错留旧图、超限不跳外链</p></div><div class=\"ch5-arch-node is-active\" data-role=\"us\"><div><div class=\"ch5-arch-top\"><span><code>图标定稿 · 全套验收</code></span><span class=\"ch5-arch-badge\">本节实现</span></div><h3>5.4 摘要 · 筛选 · 验收</h3></div><p>补齐摘要筛选，三端检查全通过</p></div></div><div class=\"ch5-arch-guard\"><b>隔离保护（全程不动）：</b><span><code>parser.ts</code></span> · <span><code>JSONCrackComponent</code></span> · <span><code>pages/editor</code></span> · <span><code>features/editor</code></span> · <span><code>useFile / useJson</code></span></div></div><div class=\"ch5-p22-grid\"><div class=\"ch5-p22-col\" data-reveal=\"1\" style=\"gap:4px\"><div class=\"ch5-p22-col-head\"><span class=\"p-tag\" data-role=\"ok\">① 这次只补这三处</span><span>接完就收工</span></div><div class=\"ch5-p22-sub\" style=\"--c:#15803D;--cl:#F2FBF4;--ct:#11652F;flex:1;justify-content:center;padding:4px 9px\"><div class=\"p-items\" style=\"gap:3px\"><div class=\"p-item\" style=\"font-size:14.5px;padding:2px 8px\"><b>差异摘要：</b>只数直接改动（<code>c03</code> 算 3，<code>c06</code> 算 1）</div><div class=\"p-item\" style=\"font-size:14.5px;padding:2px 8px\"><b>只看变化：</b>留住父节点和删掉的项，数字不变</div><div class=\"p-item\" style=\"font-size:14.5px;padding:2px 8px\"><b>状态符号：</b>变成黑白也能靠符号和字认出来</div></div></div></div><div class=\"ch5-step-arr\" data-reveal=\"1\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 28 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p32-a1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#243042\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.12s\" d=\"M 2 11 L 20 11\" fill=\"none\" stroke=\"#243042\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p32-a1)\"/></svg></div><div class=\"ch5-p22-col\" data-reveal=\"2\" style=\"gap:4px\"><div class=\"ch5-p22-col-head\"><span class=\"p-tag\" data-role=\"gate\">② 同时划死三条不做</span><span>越到最后越别手滑</span></div><div class=\"ch5-p22-sub\" style=\"--c:#D9481C;--cl:#FFF6F3;--ct:#A8350F;flex:1;justify-content:center;padding:4px 9px\"><div class=\"p-items\" style=\"gap:3px\"><div class=\"p-item\" style=\"font-size:14.5px;padding:2px 8px\"><b>老文件零触碰：</b>六个老页面和带外链提示一行不碰</div><div class=\"p-item\" style=\"font-size:14.5px;padding:2px 8px\"><b>不做未定样式：</b>不提前加分类计数和点节点看详情</div><div class=\"p-item\" style=\"font-size:14.5px;padding:2px 8px\"><b>不抢第 6 章：</b>不加「当前展示上次有效结果」提示语</div></div></div></div></div><div class=\"ch5-foot-dock\" data-reveal=\"2\"><div class=\"p-bar is-light\" style=\"padding:5px 14px;font-size:16.5px\">收尾一样要写死不做清单，别临门一脚顺手改坏老页面</div><details class=\"p-pop\"><summary>查看课程演示 Prompt</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>课程演示 Prompt：TASK-04（按自己规格编号调整）</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><p style=\"margin:0 0 8px\">按自己仓库里的任务章节与规则编号改写，以下为本次课程演示实际发出的 TASK-04 Prompt</p><div class=\"p-code ch5-code\"><div class=\"p-code-head\"><span>课程演示 Prompt · TASK-04</span><span>网页端 + 节点符号</span></div><pre style=\"white-space:pre-wrap;font-size:14px;line-height:1.45\">请先阅读 docs/specs/TASKS.md（§0、§4、§5、§6）、docs/specs/SPEC.md 与 docs/specs/ACCEPTANCE.md，在当前 5.3 基线上只完成 TASK-04（差异摘要、「只看变化」开关、去色可辨状态标记与全量验收准备）。\n\n1. 改动范围：仅限 apps/www/src/features/diff/**、apps/www/src/store/useDiff.ts、apps/www/src/pages/diff.tsx，以及 packages/jsoncrack-react/src/components/{CustomNode,ObjectNode,TextNode}.tsx、Node.module.css 和 src/diff/merged.ts（仅用于为状态符号留宽或修映射缺陷）。\n2. 禁止与不做：严禁触碰 §0 六个单输入禁区文件与 NotSupported.tsx，不引入新依赖；diffStatus 为 undefined 时单输入 /editor 与 VS Code 渲染零变化；不做 Draft 项（REQ-033~036，如持久化、节点详情、独立列表、分类计数），不加第 6 章的 CR-01 旧图提示语；不要自行 git commit。\n3. 两个实现细节注意：节点加状态符号后留足宽度避免文字截断；0 差异且开启「只看变化」时给出友好空态，不要空白或卡 loading。\n\n完成后依次运行：\npnpm --filter jsoncrack-react lint &amp;&amp; pnpm --filter jsoncrack-react build &amp;&amp; node packages/jsoncrack-react/scripts/check-diff.ts &amp;&amp; pnpm --filter www lint &amp;&amp; pnpm --filter www build &amp;&amp; pnpm --filter vscode lint &amp;&amp; pnpm --filter vscode build\n最后输出 git diff --stat 与 git status --short --untracked-files=all。</pre></div></div></details></div></div>",
      "steps": [
        "最后收尾在整章里的位置",
        "① 这次只补这三处界面细节",
        "② 同时划死三条不做边界"
      ],
      "script": [
        "【操作提示｜指向顶部架构条里的最后一块 UI】\n\n先看一眼整章进度：前面三块都已经亮绿灯了，今天只剩最右边 UI 收尾这一格。",
        "【操作提示｜点亮左侧「① 这次只补这三处」卡片】\n\n动手前先看清这轮要补的三处细节：第一，差异摘要只数直接改动，比如嵌套示例 c03 算 3 不算 5，c06 算 1；第二，「只看变化」开起来要留住父节点和删掉的项，而且开关前后数字不变；第三，状态符号变成黑白也能靠符号和文字认出来。",
        "【操作提示｜点亮右侧「② 同时划死三条不做」卡片，按需点开右下角参考 Prompt】\n\n东西很小，越到最后越不能手滑。老规矩，三条不做先划死：六个老页面和带外链的提示一行不碰；以后才定的分类统计和点击详情先不做；第 6 章的旧图提示语也别提前加。完整的参考指令放在右下角按钮里，可以直接点开对照。"
      ],
      "teaching": [],
      "source": "index.html#p32",
      "seconds": 90
    },
    {
      "id": "p33",
      "segment": "TASK-04 与全量验收",
      "label": "实操 1：补齐 TASK-04 并走完全部验收",
      "title": "实操 1：补齐 TASK-04 与全功能验收",
      "lead": "接上最后三处界面后，在浏览器和终端把全部功能从头到尾点一遍",
      "html": "<div class=\"ch5-keep-lit\" style=\"display:flex;flex-direction:column;gap:12px\"><div class=\"ch5-step-flow\"><div class=\"ch5-step-card is-dark\" data-reveal=\"0\"><div class=\"ch5-step-head\"><span class=\"ch5-step-num\">01</span><h3>站稳起点发指令</h3></div><ul class=\"ch5-mini-bul\"><li>停在 5.3 提交，工作区是干净的</li><li>发出带不做清单的 <code>TASK-04</code> 指令</li><li>跑完马上看 <code>git diff --stat</code></li></ul></div><div class=\"ch5-step-arr\" data-reveal=\"1\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 34 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p33-a\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#5A51D1\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.08s\" d=\"M 2 11 L 26 11\" fill=\"none\" stroke=\"#5A51D1\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p33-a)\"/></svg></div><div class=\"ch5-step-card\" data-role=\"ctx\" data-reveal=\"1\"><div class=\"ch5-step-head\"><span class=\"ch5-step-num\">02</span><h3>点通三处新界面</h3></div><ul class=\"ch5-mini-bul\"><li><code>c03</code> 算 3 不算 5，<code>c06</code> 算 1</li><li>开「只看变化」留父节点和删除项</li><li>切成黑白也能认出四种状态</li></ul></div><div class=\"ch5-step-arr\" data-reveal=\"2\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 34 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p33-b\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#15803D\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.14s\" d=\"M 2 11 L 26 11\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p33-b)\"/></svg></div><div class=\"ch5-step-card\" data-role=\"ok\" data-reveal=\"2\"><div class=\"ch5-step-head\"><span class=\"ch5-step-num\">03</span><h3>全接上后再测一遍</h3></div><ul class=\"ch5-mini-bul\"><li>重测 360px 窄屏和开关不发请求</li><li>走完 23 条验收和 5 条老页面链路</li><li>三端 <code>lint / build</code> 全部跑绿</li></ul></div></div><div class=\"ch5-foot-dock\" data-reveal=\"2\"><div class=\"p-bar is-light\" style=\"padding:7px 14px;font-size:17.5px\">以浏览器亲手点过、终端跑绿为准，<b>别光听 AI 说「全部做好了」就放行</b></div><details class=\"p-pop\"><summary>查看课程演示 Prompt</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>课程演示 Prompt：TASK-04（按自己规格编号调整）</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><p style=\"margin:0 0 8px\">按自己仓库里的任务章节与规则编号改写，以下为本次课程演示实际发出的 TASK-04 Prompt</p><div class=\"p-code ch5-code\"><div class=\"p-code-head\"><span>课程演示 Prompt · TASK-04</span><span>网页端 + 节点符号</span></div><pre style=\"white-space:pre-wrap;font-size:14px;line-height:1.45\">请先阅读 docs/specs/TASKS.md（§0、§4、§5、§6）、docs/specs/SPEC.md 与 docs/specs/ACCEPTANCE.md，在当前 5.3 基线上只完成 TASK-04（差异摘要、「只看变化」开关、去色可辨状态标记与全量验收准备）。\n\n1. 改动范围：仅限 apps/www/src/features/diff/**、apps/www/src/store/useDiff.ts、apps/www/src/pages/diff.tsx，以及 packages/jsoncrack-react/src/components/{CustomNode,ObjectNode,TextNode}.tsx、Node.module.css 和 src/diff/merged.ts（仅用于为状态符号留宽或修映射缺陷）。\n2. 禁止与不做：严禁触碰 §0 六个单输入禁区文件与 NotSupported.tsx，不引入新依赖；diffStatus 为 undefined 时单输入 /editor 与 VS Code 渲染零变化；不做 Draft 项（REQ-033~036，如持久化、节点详情、独立列表、分类计数），不加第 6 章的 CR-01 旧图提示语；不要自行 git commit。\n3. 两个实现细节注意：节点加状态符号后留足宽度避免文字截断；0 差异且开启「只看变化」时给出友好空态，不要空白或卡 loading。\n\n完成后依次运行：\npnpm --filter jsoncrack-react lint &amp;&amp; pnpm --filter jsoncrack-react build &amp;&amp; node packages/jsoncrack-react/scripts/check-diff.ts &amp;&amp; pnpm --filter www lint &amp;&amp; pnpm --filter www build &amp;&amp; pnpm --filter vscode lint &amp;&amp; pnpm --filter vscode build\n最后输出 git diff --stat 与 git status --short --untracked-files=all。</pre></div></div></details></div></div>",
      "repro": {
        "label": "复现：5.4 TASK-04 与全量验收命令",
        "steps": [
          {
            "text": "确认停在 5.3 检查点且工作区干净",
            "code": "git status --short --untracked-files=all"
          },
          {
            "text": "新开一条干净的 Codex 会话，参照本页「查看课程演示 Prompt」发出 TASK-04 指令",
            "code": ""
          },
          {
            "text": "TASK-04 写完立刻查改动文件范围",
            "code": "git diff --stat"
          },
          {
            "text": "跑通共享包、网页与插件三端检查和构建",
            "code": "pnpm --filter jsoncrack-react lint && pnpm --filter jsoncrack-react build && node packages/jsoncrack-react/scripts/check-diff.ts && pnpm --filter www lint && pnpm --filter www build && pnpm --filter vscode lint && pnpm --filter vscode build"
          }
        ],
        "note": "界面回归需覆盖 360px 窄屏、黑白模式、Network 无 JSON 外发（AC-20）以及单输入 Graph / Tree / 导入弹窗 / ?json= / widget"
      },
      "teaching": [
        {
          "title": "录制实操提示",
          "text": "第 1 步发出 TASK-04 指令并看 diff；第 2 步切入 localhost:3000/diff 实测摘要、开关与黑白模式；第 3 步重测 360px 窄屏、Network 面板与三端构建输出"
        }
      ],
      "steps": [
        "01 站稳起点并发出 TASK-04 指令",
        "02 浏览器点通摘要、开关和黑白符号",
        "03 全接上后重测窄屏、老页面和三端构建"
      ],
      "script": [
        "【操作提示｜停在第 1 步卡，在终端核对 5.3 检查点并切入 Codex 发出 TASK-04 指令】\n\nok ，我们直接进入本节第一段实操，把task04先做完，开工之前还是老样子，三步走。第一步，先确认代码在 5.3 的 commit、然后确认当前 repo 是干净的，没有其他修改，再把约束的 TASK-04 指令发给 Codex；跑完马上看一眼 git diff --stat，确认 agent 的修改边界。",
        "【操作提示｜点亮第 2 步卡，在浏览器逐项点通摘要、开关和黑白符号】\n\n做完之后浏览器人工做一下验收检查：先看下输出的 节点变化 数量 是否符合预期；然后点一下「只看变化」按钮，看下开关是否正常，看父节点和删除项是不是都在、统计数字不变，；最后再确认 节点状态 是否清晰可辩认。",
        "【操作提示｜点亮第 3 步卡与底部提示条，全接上后再测一遍】\n\n然后呢，就应该把整体的验收再走一遍：前端有没有问题，有没有上传json，跑通新功能的验收 case 和 老功能的回归测试，最后 lint\\build 全过 。以亲自做的验收测试为准，别光听 agent 说啥就是啥。"
      ],
      "source": "index.html#p33",
      "seconds": 90
    },
    {
      "id": "p34",
      "segment": "TASK-04 与全量验收",
      "label": "摘要和开关都能点了，就算全验收完了吗",
      "title": "摘要和开关都能点了，就算全验收完了吗？",
      "lead": "每一级检查只管得住自己那一小块，新界面全接上后必须从头到尾再验一遍",
      "html": "<div class=\"ch5-stairs-wrap ch5-keep-lit\"><div class=\"p-stairs\" style=\"--n:4;--rise:22px\"><div class=\"p-stair\" style=\"--i:0\" data-reveal=\"0\"><div class=\"p-box is-soft\" data-role=\"ctx\"><h3>5.1 · 算差异</h3><p>脚本只保 <code>c01–c13</code> 算法算得对，不管画图和网页</p></div></div><div class=\"p-stair\" style=\"--i:1\" data-reveal=\"0\"><div class=\"p-box is-soft\" data-role=\"ctx\"><h3>5.2 · 合并图</h3><p>脚本只保删除节点和 <code>c18</code> 2000 上限，不管点界面</p></div></div><div class=\"p-stair\" style=\"--i:2\" data-reveal=\"1\"><div class=\"p-box is-soft\" data-role=\"ctx\"><h3>5.3 + 5.4 前半</h3><p>新加了摘要条和开关，360px 窄屏和黑白显示还没重测</p></div></div><div class=\"p-stair\" style=\"--i:3\" data-reveal=\"1\"><span class=\"p-here\">这级才算全过</span><div class=\"p-box\" data-role=\"gate\"><h3>5.4 · 全量验收</h3><p>23 条验收、360px 窄屏、黑白认得出、老页面和三端构建</p></div></div><div class=\"p-bar p-base\" data-reveal=\"2\">四级检查一级压一级、<b>谁也替不了谁</b>；最顶上过了才算真验收完</div></div></div>",
      "steps": [
        "前两级脚本只管得住局部逻辑",
        "新界面接上后局部能点不等于边界全通",
        "四级叠加全跑过，功能验收才算交卷"
      ],
      "script": [
        "【操作提示｜指向底层前两级台阶】\n\nok 我们回到课件，前面每节我们写完一个 task 我们都跑过各自的检查，很多同学容易觉得「每个 task 都检查过了，那整体验收就完成了」。我们来看这四节验收：5.1 脚本只保算法算得对，5.2 只保删除节点和两千上限，不管你网页怎么点。",
        "【操作提示｜指向第三级和最高级「这级才算全过」】\n\n哪怕 5.3 我们验证过前端的双输入问题；但到了 5.4 在前端又加上\"节点变化数量\" 和 \"只看变化按钮\"，界面东西变多了，所以之前的功能依然有可能检查出新问题；我们之前就提到过，我们不了解这个代码怎么写，从头到尾也没有去读一行代码，所以没有办法从代码中判断这些功能是否靠谱。只能通过充分的验证来给自己信心，所以这我们的验证、检查需要一级压一级，谁也替不了谁。",
        "【操作提示｜落到底部总结条】\n\n只有最顶上全量验收这一级也过了，功能验收才算真正交卷。"
      ],
      "teaching": [],
      "source": "index.html#p34",
      "seconds": 90
    },
    {
      "id": "p35",
      "segment": "TASK-04 与全量验收",
      "label": "验收对不上预期，该回哪一层改",
      "title": "验收对不上预期，该回哪一层改？",
      "lead": "查出结果不对时别偷改测试答案凑数，拿定好的 Spec 对一下，分清三种情况",
      "html": "<div class=\"ch5-branch-grid ch5-keep-lit\"><div class=\"ch5-branch-root\" data-role=\"us\" data-reveal=\"0\"><h3>验收对不上</h3><p>拿定好的 Spec 当尺子，分清错在哪</p></div><div class=\"ch5-branch-fork\" data-reveal=\"1\"><svg viewBox=\"0 0 46 210\" preserveAspectRatio=\"none\" aria-hidden=\"true\"><path class=\"ch5-draw-unit\" pathLength=\"1\" style=\"--delay:0.06s\" d=\"M 2 105 L 18 105 L 18 32 L 44 32\" fill=\"none\" stroke=\"#0F8A7A\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path class=\"ch5-draw-unit\" pathLength=\"1\" style=\"--delay:0.18s\" d=\"M 2 105 L 44 105\" fill=\"none\" stroke=\"#9C8B66\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path class=\"ch5-draw-unit\" pathLength=\"1\" style=\"--delay:0.30s\" d=\"M 2 105 L 18 105 L 18 178 L 44 178\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.6\" stroke-linecap=\"round\"/></svg></div><div class=\"ch5-branch-lanes\" style=\"gap:7px\"><div class=\"ch5-branch-lane\" data-role=\"tool\" data-reveal=\"0\" style=\"padding:8px 13px\"><div class=\"ch5-branch-cond\"><strong>① 规矩清楚 · 代码写歪</strong><small>例：摘要把父节点算成 5</small></div><div class=\"ch5-branch-arr\">→</div><div class=\"ch5-branch-step\">老实改代码或核对操作步骤</div><div class=\"ch5-branch-arr\">→</div><div class=\"ch5-branch-out\" style=\"--c:#0F8A7A\">绝不偷改验收答案</div></div><div class=\"ch5-branch-lane\" data-role=\"ctx\" data-reveal=\"1\" style=\"padding:8px 13px\"><div class=\"ch5-branch-cond\"><strong>② 规矩定了 · 漏了例子</strong><small>例：筛选漏测整棵删除子树</small></div><div class=\"ch5-branch-arr\">→</div><div class=\"ch5-branch-step\">先补进 <code>ACCEPTANCE</code> 与 <code>TASKS</code></div><div class=\"ch5-branch-arr\">→</div><div class=\"ch5-branch-out\" style=\"--c:#9C8B66\">补齐例子再重测</div></div><div class=\"ch5-branch-lane\" data-role=\"gate\" data-reveal=\"2\" style=\"padding:8px 13px\"><div class=\"ch5-branch-cond\"><strong>③ 产品想法真要改</strong><small>例：留旧图时加提示语</small></div><div class=\"ch5-branch-arr\">→</div><div class=\"ch5-branch-step\">按顺序改 <code>SPEC → AC → TASKS</code></div><div class=\"ch5-branch-arr\">→</div><div class=\"ch5-branch-out\" style=\"--c:#D9481C\">必须人点头拍板</div></div></div></div><div class=\"p-bar\" data-reveal=\"2\" style=\"padding:8px 18px;font-size:19px\">底线就一条：<b>规矩没问题就直接测，别乱加需求；真要改产品必须人点头</b></div>",
      "steps": [
        "情况 ①：规矩清楚只改代码",
        "情况 ②：漏了例子先补验收和任务",
        "情况 ③：要改产品想法必须人拍板，再进下半场 AI Review"
      ],
      "script": [
        "【操作提示｜聚焦左边「验收对不上」根节点与情况 ①】\n\n验收真的检查出不对的地方，千万别偷改测试答案去迁就代码。拿定好的 Spec 对一下，分清三种情况：如果是第 ① 种，规矩写得清清楚楚、纯属代码写歪了，比如 \"变化节点的数量\" 算错了，那就老老实实回去改代码或核对操作步骤。",
        "【操作提示｜点亮中间情况 ②】\n\n如果是第 ② 种，规矩早就定过，只是验收列表里漏了一个例子，比如筛选忘了测整棵删掉的子树，那就先把这个例子补进验收和任务清单，再补测重跑。",
        "【操作提示｜点亮情况 ③ 与底部总结条，自然转到下半场 AI Review】\n\n只有遇到第 ③ 种，比如留旧图时想顺手加句提示，这是产品想法真要改了，必须由人点头拍板，按顺序改好规范文档再动手。到这里，功能验收就全过关了。我们刚刚提到了，我们是完全不懂代码的，完成验收虽然给了我们一些信心；但我们四个 task  改了十几个文件，实在是有点心虚，有没有办法让这个代码再给我们一些信心呢？接些来我们看一下完成开发之后，怎么把 AI Review 做好。"
      ],
      "teaching": [],
      "source": "index.html#p35",
      "seconds": 90
    },
    {
      "id": "p36",
      "segment": "把 AI Review 做好",
      "label": "实操 2：裸跑 /review，为什么给不了信心",
      "title": "实操 2：裸跑 /review，为什么给不了信心？",
      "lead": "不给业务规矩直接敲一次 /review，哪怕挑出几条像模像样的建议，看完心里照样没底",
      "html": "<div class=\"ch5-spot-wrap ch5-keep-lit\"><div class=\"ch5-spot-row\" data-reveal=\"0\"><div class=\"ch5-quote-bubble\" data-role=\"agent\" style=\"font-size:15.5px;padding:8px 13px\"><q>“The feature works well… <em>[P2] 含 <code>/</code> 键名会碰撞</em>”</q></div><div class=\"ch5-spot-mid\"><span class=\"p-chip\" data-role=\"gate\" style=\"font-size:14.5px\">✗ 漏掉致命死循环</span><svg class=\"ch5-flow-svg\" viewBox=\"0 0 92 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p36-1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.10s\" d=\"M 2 11 L 84 11\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p36-1)\"/></svg></div><div class=\"ch5-spot-truth ch5-stamp-drop\" style=\"--delay:0.12s\"><b>真相：</b>同样读了 <code>paths.ts</code>，却漏掉空键 <code>{\"\": 1}</code> 引发的自环死循环，页面直接卡死</div></div><div class=\"ch5-spot-row\" data-reveal=\"0\"><div class=\"ch5-quote-bubble\" data-role=\"agent\" style=\"font-size:15.5px;padding:8px 13px\"><q>“[P3] 建议改仓库 CI 配置，再把数组 <code>[2 items]</code> 改成只数筛选后的项”</q></div><div class=\"ch5-spot-mid\"><span class=\"p-chip\" data-role=\"gate\" style=\"font-size:14.5px\">✗ 没尺子乱扩范围</span><svg class=\"ch5-flow-svg\" viewBox=\"0 0 92 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p36-2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.22s\" d=\"M 2 11 L 84 11\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p36-2)\"/></svg></div><div class=\"ch5-spot-truth ch5-stamp-drop\" style=\"--delay:0.24s\"><b>真相：</b>不知道本次任务边界，顺手让你动 CI、改数组标注，照单全改反踩坑</div></div><div class=\"ch5-spot-row\" data-reveal=\"1\"><div class=\"ch5-quote-bubble\" data-role=\"agent\" style=\"font-size:15.5px;padding:8px 13px\"><q>“status markers、only-changes 和单输入链路都 <em>check out</em>”</q></div><div class=\"ch5-spot-mid\"><span class=\"p-chip\" data-role=\"gate\" style=\"font-size:14.5px\">✗ 红线一项没核对</span><svg class=\"ch5-flow-svg\" viewBox=\"0 0 92 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p36-3\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.34s\" d=\"M 2 11 L 84 11\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p36-3)\"/></svg></div><div class=\"ch5-spot-truth ch5-stamp-drop\" style=\"--delay:0.36s\"><b>真相：</b>没逐条查 6 个老文件禁区、未批准依赖、<code>Draft</code> 偷跑和 <code>CR-01</code> 残留，合入心里没底</div></div></div><div class=\"p-bar\" data-reveal=\"2\" style=\"padding:8px 18px;font-size:18.5px\">不带业务规矩的 /review，<b>漏致命边界、混进越界建议、又不查项目红线</b>，哪怕列了五条也还是不敢合</div>",
      "repro": {
        "label": "复现：5.4 裸跑 /review 反面演示",
        "steps": [
          {
            "text": "先拉出从第 4 章起点到当前分支的改动规模",
            "code": "git diff --stat course/ch04-baseline...HEAD"
          },
          {
            "text": "对照演示：新开 Codex 输入 /review，选 Base branch -> course/ch04-baseline（不附额外规范）",
            "code": "/review"
          }
        ],
        "note": "重点对照裸跑 /review 与带规矩重审的真实差异：看清漏报阻塞级死循环、混入越界建议与缺少红线清单",
        "html": "<div style=\"margin-top:12px;padding-top:10px;border-top:1px dashed #CFCAC0\"><p style=\"margin:0 0 8px;font-weight:700;color:#18202B;font-size:15px\">实测截图对照（点击图片可放大）：图中红框与标号 1–3 对应本页三条问题</p><a href=\"external/bare-review-annotated.png\" style=\"display:block\"><img src=\"external/bare-review-annotated.png\" alt=\"裸跑 /review 实测截图，红框标出 1（paths.ts:6-8 漏掉空键死循环）、2（merged.ts:410-411 与 check-diff.ts:1-10 越界建议）和 3（首行笼统说 check out 未核查红线）\" style=\"display:block;width:100%;height:auto;border-radius:6px;border:1px solid #CFCAC0\"></a><ul style=\"list-style:none;padding:0;margin:10px 0 0;display:grid;gap:7px;font-size:14.5px;line-height:1.5\"><li style=\"display:flex;gap:8px;align-items:flex-start\"><span style=\"flex:none;display:inline-grid;place-items:center;width:20px;height:20px;margin-top:2px;border-radius:50%;background:#E11D48;color:#fff;font-weight:700;font-size:12.5px\">1</span><span><b>漏掉致命死循环（<code>paths.ts:6-8</code>）：</b>图里第 2 条读到了 <code>packages/jsoncrack-react/src/diff/paths.ts:6-8</code>，只指出含 <code>/</code> 键名碰撞，却漏掉了同一处 <code>joinPath(\"/\", \"\") === \"/\"</code> 引发的自环——根对象空键 <code>{\"\": 1}</code> 会让 <code>visible.ts</code> 死循环、页面直接卡死</span></li><li style=\"display:flex;gap:8px;align-items:flex-start\"><span style=\"flex:none;display:inline-grid;place-items:center;width:20px;height:20px;margin-top:2px;border-radius:50%;background:#E11D48;color:#fff;font-weight:700;font-size:12.5px\">2</span><span><b>没尺子乱扩范围（<code>merged.ts:410-411</code>、<code>check-diff.ts:1-10</code>）：</b>图里第 3–4 条 <code>[P3]</code> 不知道本次任务边界——数组原有 2 项、筛选后只露出 1 项时，顺手建议把节点标注的 <code>[2 items]</code> 改成只数露出来的项（容易误导数组真实长度），又建议去改仓库 CI 配置 <code>pull-request.yml</code>，照单全改反而越界踩坑</span></li><li style=\"display:flex;gap:8px;align-items:flex-start\"><span style=\"flex:none;display:inline-grid;place-items:center;width:20px;height:20px;margin-top:2px;border-radius:50%;background:#E11D48;color:#fff;font-weight:700;font-size:12.5px\">3</span><span><b>红线一项没核对（首行总结 <code>all check out</code>）：</b>开头一句笼统带过“单输入链路都 <code>check out</code>”，但项目最关心的 6 个老文件禁区、未批准依赖、<code>Draft</code>（<code>REQ-033~036</code>）偷跑和第 6 章 <code>CR-01</code> 残留全部没有逐项核查留证，看完依然不敢点合入</span></li></ul></div>"
      },
      "teaching": [
        {
          "title": "演示重点",
          "text": "现场展示不加约束的 /review 真实输出：它并非全错（能顺手抓出 / 碰撞和视图居中），但漏掉了最致命的空键死循环，混入了改 CI/改计数语义等越界建议，也没逐项核对禁区红线"
        }
      ],
      "steps": [
        "现场裸跑 /review，看清漏掉致命死循环与没尺子乱扩范围",
        "拆穿「笼统说 check out」却没查项目红线",
        "为什么不带规矩的 /review 给不了合入信心"
      ],
      "script": [
        "【操作提示｜切入终端演示裸跑一次 /review，或点开右上角「复现」里的标注截图，再回到画面点亮前两行对照】\n\n很多人觉得功能都验完了，顺手敲一条斜杠 review，选对照第 4 章起点让 AI 扫一遍，就能放心合进去。我们在这里演示一下不给任何限制，直接裸跑一次斜杠 review 看看。ok 跑完了，首先注意它直接是全英文输出，虽然问题不大，但阅读起来并不高效；其次它并不是完全瞎写，甚至还真看出了含斜杠键名会碰撞、页面没自动居中这类问题。但对照右上角「复现」里标出来的实测截图，就能看出三个大问题，我们先看画面的前两条、对应图里的标号 1 和标号 2。标号 1，漏掉致命死循环：图里第 2 条建议明明读了 paths.ts 第 6 到 8 行，只看出含斜杠键名会碰撞，却漏掉了同一处空字符串键会让路径指向自己、把页面直接卡死的阻塞级 bug。标号 2，没尺子乱扩范围：对应图里第 3、第 4 条建议，它压根不知道哪些事不在这次任务里。一方面，比如数组原本有 2 项、开了「只看变化」后只露出改掉的 1 项，它顺手建议把节点上标的「2 项」改成「1 项」，这既不在需求里，改了反而容易让人误以为数组本来就只有 1 项；另一方面，它还顺手让你去改仓库的自动检查配置 pull-request.yml，新手照单全改反而越界踩坑。",
        "【操作提示｜点亮第三行「红线一项没核对」，对应标注截图里的标号 3】\n\n再看第三条，也就是截图最上面红框标号 3 的总结句：它笼统夸了一句单输入链路都 check out，但我们最关心的四条硬红线——6 个禁止改动的老文件到底动没动、有没有偷装依赖、最后，我们没有做决定的事情，有没有直接替我们做决定？、第 6 章的 CR-01 有没有混进来——它一条都没给你逐项核对留证。",
        "【操作提示｜落到底部结论条，提醒完整红框标注截图与逐条说明都在右上角「复现」里】\n\n任务边界没检查、越界建议混进来了、项目红线也没查清。完整的实测截图和 1、2、3 标号解析都收在右上角「复现」按钮里，点开图片还能放大对照。这就是为什么不带业务规矩的斜杠 review，哪怕列了五条看起来挺专业的建议，看完你照样不敢点合入。它只读扫一遍不带业务规矩，照样会漏会偏"
      ],
      "source": "index.html#p36",
      "seconds": 90
    },
    {
      "id": "p36a",
      "segment": "把 AI Review 做好",
      "layout": "evidence-scene",
      "label": "/review 到底干了什么？先看官方文档",
      "title": "/review 只是只读初筛，不会自带规矩",
      "lead": "它能选「对比原分支」或「未提交改动」扫一遍，但不会替你定标准，更不替你拍板",
      "html": "<div class=\"p-shot\" style=\"--shot-h:145px\" data-reveal=\"0\">  <div class=\"p-page\">    <div class=\"p-page-bar\"><i></i><i></i><i></i>learn.chatgpt.com · OpenAI Codex · 官方文档</div>    <img src=\"external/openai-codex-code-review.png\" alt=\"OpenAI Codex 官方文档说明输入 /review 可选对照原分支或未提交改动，在不修改工作区的前提下按优先级输出发现\">  </div>  <p class=\"p-shot-note\">看清两点：全做完后要选「对比原分支」才看得见四步总改动；它只读扫一遍不带业务规矩，照样会漏会偏</p></div>",
      "refs": [
        {
          "kind": "live",
          "group": "官方文档",
          "text": "OpenAI Codex Code Review 官方说明",
          "url": "https://learn.chatgpt.com/docs/code-review"
        }
      ],
      "steps": [
        "看 Codex 官方原话：选对审查范围，认清它不会自带业务规矩"
      ],
      "script": [
        "【操作提示｜展示 OpenAI Codex 官方文档关于 /review 的截图】\n\n先看一下 Codex 官方文档，搞清楚斜杠 review 到底干了什么。原文写得很清楚：输入斜杠 review 后，它让你选两个范围之一，要么「对比原分支」审整条分支的改动，要么只审还没提交的改动；接着它在不改文件的前提下，按轻重给你列一份发现清单。\n\n看懂这两点就明白了：全做完之后如果只审还没提交的那一小步，前面三节跨文件的问题全看不见；而且它天生不会自己带上业务规矩，光靠它扫一遍照样会漏会偏。"
      ],
      "teaching": [],
      "source": "index.html#p36a",
      "seconds": 30
    },
    {
      "id": "p37",
      "segment": "把 AI Review 做好",
      "label": "怎么把 Review 做好？第一步：四层漏斗先分工",
      "title": "怎么把 Review 做好？第一步：四层漏斗先分工",
      "lead": "别把所有检查全塞给 AI，先让命令和脚本拦掉 80% 噪音，再把 AI 用在刀刃上",
      "html": "<div class=\"ch5-funnel ch5-keep-lit\"><div class=\"ch5-funnel-row\" data-reveal=\"0\"><div class=\"ch5-funnel-well\"><div class=\"ch5-funnel-tier ch5-stamp-drop\" data-role=\"us\" style=\"--w:100%;--delay:0.04s\"><strong>L1 · 30 秒看形状</strong><span>扫第 4 章起点到现在的 <code>git diff --stat</code></span></div></div><div class=\"ch5-branch-arr\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 26 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p37-1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#243042\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.08s\" d=\"M 2 11 L 18 11\" fill=\"none\" stroke=\"#243042\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p37-1)\"/></svg></div><div class=\"ch5-funnel-out\" data-role=\"us\"><b>碰了老文件直接打回</b>，代码一行不读</div></div><div class=\"ch5-funnel-row\" data-reveal=\"0\"><div class=\"ch5-funnel-well\"><div class=\"ch5-funnel-tier ch5-stamp-drop\" data-role=\"tool\" style=\"--w:84%;--delay:0.12s\"><strong>L2 · 跑脚本和构建</strong><span><code>check-diff</code> 脚本 + 三端 <code>lint / build</code></span></div></div><div class=\"ch5-branch-arr\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 26 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p37-2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#2F6FED\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.14s\" d=\"M 2 11 L 18 11\" fill=\"none\" stroke=\"#2F6FED\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p37-2)\"/></svg></div><div class=\"ch5-funnel-out\" data-role=\"tool\">机器先拦掉 <b>80% 低级错</b>，别让 AI 猜</div></div><div class=\"ch5-funnel-row\" data-reveal=\"1\"><div class=\"ch5-funnel-well\"><div class=\"ch5-funnel-tier ch5-stamp-drop\" data-role=\"agent\" style=\"--w:68%;--delay:0.20s\"><strong>L3 · 定向 AI Review</strong><span>新开只读窗口 + 带规矩，专找跨文件逻辑坑</span></div></div><div class=\"ch5-branch-arr\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 26 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p37-3\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#6D28D9\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.20s\" d=\"M 2 11 L 18 11\" fill=\"none\" stroke=\"#6D28D9\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p37-3)\"/></svg></div><div class=\"ch5-funnel-out\" data-role=\"agent\">让 AI 专查脚本查不出来的<b>逻辑漏洞</b></div></div><div class=\"ch5-funnel-row\" data-reveal=\"1\"><div class=\"ch5-funnel-well\"><div class=\"ch5-funnel-tier ch5-stamp-drop\" data-role=\"gate\" style=\"--w:54%;--delay:0.28s\"><strong>L4 · 人看核心拍板</strong><span>核实 AI 疑点 + 精读 20% 核心</span></div></div><div class=\"ch5-branch-arr\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 26 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p37-4\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.26s\" d=\"M 2 11 L 18 11\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p37-4)\"/></svg></div><div class=\"ch5-funnel-out\" data-role=\"gate\">样式去浏览器看，最后<b>只能由人拍板</b></div></div></div><div class=\"p-bar\" data-reveal=\"2\" style=\"padding:8px 18px;font-size:19px\">提交也按<b>「能单独跑通、能单独撤回的小块」</b>来分（5.1–5.4），别硬拆碎半成品</div>",
      "steps": [
        "L1 看形状与 L2 跑脚本先拦掉 80% 错",
        "L3 让 AI 专查跨文件逻辑坑，L4 人看核心并拍板",
        "按能单独跑通和撤回的小块整理提交"
      ],
      "script": [
        "【操作提示｜展开 L1 与 L2 上半部分漏斗】\n\n想把 Review 做好，第一步不是让 AI 硬读所有代码，而是先按这四层漏斗分好工。L1 花 30 秒拉一下从 baseline 到 head 的 diff 统计，只要看见老文件被碰了或者偷加了包，直接打回，里面一行代码不看。形状对了进 L2，把检验脚本和三端构建跑一遍，机器先帮你拦掉八成低级错，千万别拿 AI 当编译器用。",
        "【操作提示｜展开 L3 与 L4 下半部分漏斗】\n\n脚本和构建全绿之后，才到 L3 请 AI 上场：新开一个只读窗口、带上规矩，专门让它找脚本查不出来的跨文件逻辑漏洞。最后 L4 由人把关：按证据核实 AI 提的疑点，再精读最关键的 20% 核心代码，至于按钮间距去浏览器看一眼就行。",
        "【操作提示｜落到底部 commit 拆分提示条】\n\n提交也按同样的道理来分：按「能单独跑通、能单独撤回的小块」去提交，像 5.1 到 5.4 一节一块，别硬把半成品拆得零零碎碎。"
      ],
      "teaching": [],
      "source": "index.html#p37",
      "seconds": 90
    },
    {
      "id": "p37a",
      "segment": "把 AI Review 做好",
      "layout": "evidence-scene",
      "label": "机器能算准的交给脚本，别全丢给 AI 审",
      "title": "机器能算准的交给脚本，别全丢给 AI 审",
      "lead": "Martin Fowler 网站一线总结：CPU 几毫秒能算准的事，别丢给又慢又不稳的大模型去猜",
      "html": "<div class=\"p-shot\" style=\"--shot-h:210px\" data-reveal=\"0\">  <div class=\"p-page\">    <div class=\"p-page-bar\"><i></i><i></i><i></i>martinfowler.com · Birgitta Böckeler · 2026-04-02</div>    <img src=\"external/fowler-guides-sensors.png\" alt=\"Martin Fowler 文章中关于机器计算检查与 AI 推理审查区别的原文截图\">  </div>  <p class=\"p-shot-note\">分工清了 AI 才好用：脚本和构建守住 L2 硬规矩；L3 的 AI Review 专心找前后文件对不上的逻辑坑</p></div>",
      "refs": [
        {
          "kind": "live",
          "group": "权威工程文章",
          "text": "Martin Fowler: Harness engineering for coding agent users",
          "url": "https://martinfowler.com/articles/harness-engineering.html"
        }
      ],
      "steps": [
        "看 Birgitta Böckeler 原话：机器算得准的交给脚本，看上下文的事才交给 AI"
      ],
      "script": [
        "【操作提示｜展示 Martin Fowler 网站文章截图】\n\n这个分工跟一线工程团队的总结一模一样。Martin Fowler 网站这篇讲 Harness 的文章专门把代码检查分成两类：第一类是机器硬算的检查，像单测、代码检查、类型和边界脚本，CPU 几毫秒出结果，永远稳定；第二类才是让 AI 读代码判断，速度慢，每次结果还可能有波动。\n\n机器几毫秒能算准的事，千万别丢给大模型去猜；把 AI 留给需要通读上下文和业务需求的地方，它才真派得上用场。"
      ],
      "teaching": [],
      "source": "index.html#p37a",
      "seconds": 30
    },
    {
      "id": "p38",
      "segment": "把 AI Review 做好",
      "label": "四步把 AI Review 做好",
      "title": "四步把 AI Review 做好",
      "lead": "从随手裸跑升级到靠谱的 AI 审查，按顺序走完这四步就行",
      "html": "<div class=\"ch5-4step-flow ch5-keep-lit\"><div class=\"ch5-gate-node ch5-stamp-drop\" data-role=\"us\" data-reveal=\"0\" style=\"--delay:0.04s\"><div><span class=\"p-num\">01</span><h3>换个窗口</h3><p>新开只读窗口，对比第 4 章起点 <code>course/ch04-baseline</code> 审整条分支</p></div><div class=\"ch5-gate-stop\" data-role=\"us\">挡住：原窗口说好话</div></div><div class=\"ch5-gate-arr\" data-reveal=\"0\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 22 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p38-1\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#243042\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.08s\" d=\"M 2 11 L 14 11\" fill=\"none\" stroke=\"#243042\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p38-1)\"/></svg></div><div class=\"ch5-gate-node ch5-stamp-drop\" data-role=\"tool\" data-reveal=\"0\" style=\"--delay:0.12s\"><div><span class=\"p-num\">02</span><h3>带上规矩</h3><p>把 <code>SPEC</code>、验收清单和老文件禁区一起发给它</p></div><div class=\"ch5-gate-stop\" data-role=\"tool\">挡住：只挑小错漏大虫</div></div><div class=\"ch5-gate-arr\" data-reveal=\"1\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 22 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p38-2\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#2F6FED\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.14s\" d=\"M 2 11 L 14 11\" fill=\"none\" stroke=\"#2F6FED\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p38-2)\"/></svg></div><div class=\"ch5-gate-node ch5-stamp-drop\" data-role=\"agent\" data-reveal=\"1\" style=\"--delay:0.20s\"><div><span class=\"p-num\">03</span><h3>要它给证据</h3><p>禁挑命名；每条必给行号 + 触发输入 + 撞了哪条规矩</p></div><div class=\"ch5-gate-stop\" data-role=\"agent\">挡住：虚空瞎报假错</div></div><div class=\"ch5-gate-arr\" data-reveal=\"1\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 22 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p38-3\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#D9481C\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.22s\" d=\"M 2 11 L 14 11\" fill=\"none\" stroke=\"#D9481C\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p38-3)\"/></svg></div><div class=\"ch5-gate-node ch5-stamp-drop\" data-role=\"gate\" data-reveal=\"1\" style=\"--delay:0.28s\"><div><span class=\"p-num\">04</span><h3>人看代码拍板</h3><p>缺证据先存疑；翻对应代码确认，改、打回或补测</p></div><div class=\"ch5-gate-stop\" data-role=\"gate\">挡住：盲信 AI 放行</div></div></div><div class=\"ch5-foot-dock\" data-reveal=\"2\"><div class=\"p-bar\" style=\"padding:7px 14px;font-size:17.5px\">做好 AI Review 就四步：<b>换窗口审整分支 → 带规矩 → 要三样证据 → 人看代码拍板</b></div><details class=\"p-pop\"><summary>查看 Review 模板</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>高质量整分支 AI Review 指令模板（新开只读会话发送）</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div class=\"p-code ch5-code\"><div class=\"p-code-head\"><span>整分支 AI Review 提示模板</span><span>只读不改文件 · 拿得出三要素才报</span></div><pre style=\"white-space:pre-wrap;font-size:14px;line-height:1.45\">请作为只读代码审查员，对照第 4 章规范基线审阅当前分支的完整改动（仅输出审查报告，不要修改任何文件）。\n\n审查范围与对照命令：\n- 运行 git diff --stat course/ch04-baseline...HEAD 与 git diff course/ch04-baseline...HEAD\n- 对照 docs/specs/SPEC.md（Approved 规则）、ACCEPTANCE.md（AC-01~AC-23）与 TASKS.md §0 禁区清单。\n\n审查重点（跳过变量命名、代码风格等无关紧要的挑刺）：\n1. 6 个单输入禁区文件与 NotSupported.tsx 是否存在任何越界改动，是否引入未批准依赖；\n2. 差异计算（含 null 与键换序）、2000 节点上限（含 removed 计数）、双输入错误留旧图、差异摘要与「只看变化」是否存在边界漏判或状态未清空；\n3. 是否抢做了未批准的 Draft 项（REQ-033~036）或第 6 章的 CR-01 提示语。\n\n输出格式强制要求：\n- 每条意见必须同时给出：① 文件名与行号、② 具体的触发输入或操作路径、③ 违背的 SPEC / AC 条款编号，以及严重度（Blocking / Warning）。\n- 拿不出以上三要素的内容不要写入；如果没有发现真实阻塞项，请明确写「未发现 Blocking 问题」，不要硬凑建议。</pre></div></div></details></div>",
      "steps": [
        "01 换只读窗口审整分支 + 02 把规矩发给它",
        "03 强制要三样证据 + 04 人翻代码自己拍板",
        "带走可直接套用的 Review 指令模板"
      ],
      "script": [
        "【操作提示｜点亮左边两步：01 换个窗口 与 02 带上规矩】\n\n分工清楚了，具体怎么把 AI Review 做好？按顺序走完这四步就行。第一步，换个干净的心对话：千万别在写代码的对话当中问 a「能合了吧」，新开一个干净的只读窗口，或者用斜杠 review 选对比第 4 章起点的原分支，把四步攒下来的改动一起审。第二步，带上规矩：别只扔几行裸 diff，把 SPEC、验收清单和老文件禁区一起发给它，让它知道尺子在哪。",
        "【操作提示｜点亮右边两步：03 要它给证据 与 04 人看代码拍板】\n\n第三步，要它给证据：明说跳过变量命名和格式挑刺，每条意见必须同时拿出三样东西，哪个文件第几行、什么输入会触发、撞了哪条规矩，拿不出就别报。第四步，人看代码拍板：缺了任何一样先当存疑，人去翻对应代码或跑命令确认，真有问题就改、误报就打回、没测到的就补测。",
        "【操作提示｜落到底部公式条，带看右下角 Review 模板按钮】\n\n合起来就这四步：换窗口审整分支、带规矩、要三样证据、人看代码拍板。右下角放了一份现成的 Review 模板，可以直接拿走用。"
      ],
      "teaching": [],
      "source": "index.html#p38",
      "seconds": 90
    },
    {
      "id": "p39",
      "segment": "把 AI Review 做好",
      "label": "实操 3：带上规矩重审整分支并逐条验真",
      "title": "实操 3：带规矩重审整分支并逐条验真",
      "lead": "对照刚才裸跑 /review 的结果，用四层漏斗加规范尺子重审一遍并拍板收尾",
      "html": "<div class=\"ch5-keep-lit\" style=\"display:flex;flex-direction:column;gap:12px\"><div class=\"ch5-step-flow\"><div class=\"ch5-step-card is-dark\" data-reveal=\"0\"><div class=\"ch5-step-head\"><span class=\"ch5-step-num\">01</span><h3>先过形状和构建</h3></div><ul class=\"ch5-mini-bul\"><li>拉第 4 章起点至今的 <code>diff</code> 统计</li><li>核对 6 个老文件一行没动</li><li>确认脚本和三端构建全绿</li></ul></div><div class=\"ch5-step-arr\" data-reveal=\"1\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 34 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p39-a\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#5A51D1\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.08s\" d=\"M 2 11 L 26 11\" fill=\"none\" stroke=\"#5A51D1\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p39-a)\"/></svg></div><div class=\"ch5-step-card\" data-role=\"agent\" data-reveal=\"1\"><div class=\"ch5-step-head\"><span class=\"ch5-step-num\">02</span><h3>新窗口带规矩重审</h3></div><ul class=\"ch5-mini-bul\"><li>新开只读窗口发 <code>p38</code> 审查模板</li><li>带上 <code>SPEC</code>、验收和禁区名单</li><li>红线逐项打勾，抓出空键死循环和 <code>/</code> 碰撞</li></ul></div><div class=\"ch5-step-arr\" data-reveal=\"2\"><svg class=\"ch5-flow-svg\" viewBox=\"0 0 34 22\" aria-hidden=\"true\"><defs><marker id=\"ch5-farr-p39-b\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto\"><path d=\"M 1 1 L 9 5 L 1 9 z\" fill=\"#15803D\"/></marker></defs><path class=\"ch5-flow-line\" pathLength=\"1\" style=\"--delay:0.14s\" d=\"M 2 11 L 26 11\" fill=\"none\" stroke=\"#15803D\" stroke-width=\"2.8\" stroke-linecap=\"round\" marker-end=\"url(#ch5-farr-p39-b)\"/></svg></div><div class=\"ch5-step-card\" data-role=\"ok\" data-reveal=\"2\"><div class=\"ch5-step-head\"><span class=\"ch5-step-num\">03</span><h3>拿三样证据核源码</h3></div><ul class=\"ch5-mini-bul\"><li>逐条核对行号、输入和 <code>SPEC</code> 条款</li><li>两处 <code>paths.ts</code> 真 bug 复现修完并补测</li><li>越界建议打回，确认后提交本地检查点</li></ul></div></div><div class=\"ch5-foot-dock\" data-reveal=\"2\"><div class=\"p-bar is-light\" style=\"padding:7px 14px;font-size:17.5px\">前后一对比就懂了：<b>裸跑 /review 心里发虚，给足规矩和证据要求，AI 才能真帮你把关</b></div><details class=\"p-pop\"><summary>查看修复 Prompt</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>课程演示 Prompt：修复 Review 验真后的两处路径 Bug</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><p style=\"margin:0 0 8px\">在 L4 人工翻源码验真后，只针对确认过的真 bug 发简洁修复指令并补齐回归测试</p><div class=\"p-code ch5-code\"><div class=\"p-code-head\"><span>课程演示 Prompt · 修复 paths.ts 两处 Bug</span><span>空键死循环 + 含 / 键碰撞</span></div><pre style=\"white-space:pre-wrap;font-size:14px;line-height:1.45\">请只修复刚才 AI Review 验真确认的 `paths.ts` 两处路径边界问题，并在校验脚本补齐回归用例：\n\n1. 根对象空字符串键死循环（Blocking）：`{&quot;&quot;: 1}` vs `{&quot;&quot;: 2}` 时，`joinPath(&quot;/&quot;, &quot;&quot;)` 返回 `&quot;/&quot;`，导致 `merged.ts` 把根路径的父路径写回自身，触发 `visible.ts`（`computeVisiblePaths`）死循环；\n2. 含 `/` 键名路径碰撞（Warning）：`{&quot;a/b&quot;: 1}` vs `{&quot;a&quot;: {&quot;b&quot;: 1}}`、`{&quot;a/0&quot;: 1}` vs `{&quot;a&quot;: [1]}` 拼出相同路径字符串，导致 `compare.ts` / `merged.ts` 覆盖并错标状态。\n\n要求：\n- 改动仅限 `packages/jsoncrack-react/src/diff/{paths,visible}.ts`（若路径编码需要，可同步调整 `compare.ts` / `merged.ts`）与 `packages/jsoncrack-react/scripts/check-diff.ts`；严禁触碰 §0 六个单输入禁区文件与 `NotSupported.tsx`，不引入新依赖，不要自行 `git commit`。\n- 保持 `ROOT_PATH = &quot;/&quot;` 及现有常规路径格式（如 `&quot;/name&quot;`、`&quot;/tags/0&quot;`）不变；在 `paths.ts` 对键段中的特殊分隔符做无碰撞编码，并保证空字符串键子路径与 `ROOT_PATH` 互不冲突；同时在 `visible.ts` 增加防环保护避免死循环。\n- 在 `packages/jsoncrack-react/scripts/check-diff.ts` 补充上述两类输入的回归断言（覆盖 `compareJson` 与 `buildMergedGraph`，含 `onlyChanges: true`）。\n\n完成后依次运行：\npnpm --filter jsoncrack-react lint &amp;&amp; pnpm --filter jsoncrack-react build &amp;&amp; node packages/jsoncrack-react/scripts/check-diff.ts &amp;&amp; pnpm --filter www lint &amp;&amp; pnpm --filter www build &amp;&amp; pnpm --filter vscode lint &amp;&amp; pnpm --filter vscode build\n最后输出 `git diff --stat` 与 `git status --short --untracked-files=all`。</pre></div></div></details></div></div>",
      "repro": {
        "label": "复现：5.4 高质量整分支 Review 实操步骤",
        "steps": [
          {
            "text": "L1：查看第 4 章起点至今整分支的改动文件清单",
            "code": "git diff --stat course/ch04-baseline...HEAD"
          },
          {
            "text": "L3：新开只读 Codex 会话，粘贴 p38「查看 Review 模板」中的完整指令执行整分支审查",
            "code": "codex（新开只读会话）"
          },
          {
            "text": "L4：翻源码验真后，参照本页「查看修复 Prompt」修掉 paths.ts 两处真 bug 并重跑校验",
            "code": ""
          },
          {
            "text": "收尾：确认脚本与三端构建全绿、工作区干净后提交本地检查点",
            "code": "git status --short --untracked-files=all"
          }
        ],
        "note": "演示时与 p36 裸跑 /review 的输出同屏对照：展示红线逐项核查、抓出 Blocking 死循环，以及 L4 人工裁决（修真 bug、打回越界项）"
      },
      "teaching": [
        {
          "title": "录制实操提示",
          "text": "先对照 p36 裸跑输出与本次带规矩重审输出的差异；现场翻 paths.ts / merged.ts / visible.ts 验真两处 bug（Blocking 空键死循环 + Warning / 碰撞），说明为何打回改 CI 与改计数语义的越界建议，再用本页「查看修复 Prompt」原地修完重测"
        }
      ],
      "steps": [
        "01 先过形状和三端构建",
        "02 新开只读窗口带规矩重审整分支",
        "03 拿三样证据翻源码拍板、修真 bug 并提交"
      ],
      "script": [
        "【操作提示｜停在第 1 步卡：先过形状和构建】\n\n最后来跑一遍前后对比实操，把刚才那四步完整用上。第一步先过 L1 和 L2：拉出从第 4 章起点到现在的 diff 统计，28 个文件一目了然，先确认 6 个老文件一行没动、脚本和三端构建全部跑绿。",
        "【操作提示｜点亮第 2 步卡：新窗口带规矩重审，切出带规矩 Review 的真实输出与 p36 对照】\n\n第二步，新开一个干净的只读窗口，把 p38 那份带着 SPEC、验收和禁区名单的审查模板发出去，对照第 4 章起点重审整条分支。跟前面裸跑斜杠 review 一比，差别立刻就出来了：乱改 CI、乱改语义这类越界噪音全消失了；6 个老文件、未批准依赖、Draft 和 CR-01 四条红线逐项打勾留证，还如实标出哪些浏览器项没跑；最关键的是，它精准抓出了裸跑漏掉的 Blocking 级真 bug——根对象空键触发的死循环，同时抓出了含斜杠键名的路径碰撞，而且两条都带齐了文件行号、可复现输入和违背的 SPEC 条款。",
        "【操作提示｜点亮第 3 步卡与底部提示条，按需点开右下角「查看修复 Prompt」】\n\n第三步，轮到人拿三样证据去翻源码拍板。翻开 paths.ts、merged.ts 和 visible.ts 一核对，这两处路径问题确实是真 bug，我们直接用右下角「查看修复 Prompt」里的简洁指令，限定只改路径编码、防环保护并补齐回归测试，修完重跑脚本和三端构建；全部收口后提交本地检查点。前后一对比你就明白了，给足上下文、约束 和 证据要求，AI 才能真帮你把关。"
      ],
      "source": "index.html#p39",
      "seconds": 90
    },
    {
      "id": "p40",
      "segment": "小结与交接",
      "label": "带着什么进入 5.5",
      "title": "带着什么进入 5.5？",
      "lead": "JSON Diff 全功能验收与整分支 AI Review 全部做完，下一步轻松带走救场小招数",
      "html": "<div class=\"ch5-p20-top\"><div class=\"ch5-p20-pin\" data-reveal=\"0\"><div class=\"ch5-takeaway-card\"><span class=\"ch5-takeaway-pin\">5.4 记住两句话</span><p>全量验收不省步<br>AI 审查带规矩验真</p></div></div><div class=\"ch5-p20-exits\" data-reveal=\"1\"><h3>留给第 6 章的三样东西</h3><ul class=\"p-exits\"><li class=\"is-pass\"><span>跑通 23 条验收的完整 JSON Diff 和干净提交</span></li><li class=\"is-pass\"><span>通过三端构建、整分支 AI Review 并修完真 bug 的代码</span></li><li class=\"is-pass\"><span>可复跑的 <code>check-diff.ts</code> 脚本与 <code>docs/specs/</code> 规范基线</span></li></ul></div></div><div class=\"ch5-route-box\" data-reveal=\"2\"><div class=\"ch5-route-label\"><span class=\"p-tag\" data-role=\"tool\">下一站 5.5</span><span>不再加新功能、不加新考题，借 5.1–5.4 真实卡点带走 4 个实战招数</span></div><div class=\"p-bar is-light\" style=\"padding:8px 16px;font-size:18.5px\">核心预告：<b><code>/side</code> 旁枝问局部问题 · <code>/fork</code> 分叉试错 · 截 <code>/diff</code> 半成品改 UI · 参谋 session 组织正式 Prompt</b></div></div>",
      "steps": [
        "5.4 记住两句话",
        "留给第 6 章的三样东西",
        "进入 5.5 实战招数演示"
      ],
      "script": [
        "【操作提示｜聚焦左边心法便利贴】\n\n5.4 收尾记住左边这两句话：功能接齐了全量验收不能省步，让 AI 审代码必须带上约束、要足证据再拍板。",
        "【操作提示｜扫过右侧留给第 6 章的三样东西】\n\n到这里，第 5 章一共留下三样实实在在的东西：跑通 23 条验收的完整 JSON Diff 和干净提交、通过三端构建和整分支 AI Review 并修完真 bug 的代码，最后呢，就是一个可复现的，随时可以check 的测试脚本，以及完整的 SPEC 文档。",
        "【操作提示｜点亮底部进入 5.5 的预告栏】\n\n最后一节 5.5 轻松收个尾：不再加新功能，也不设考题，我们直接借 TASK-01 到 TASK-04 的真实开发卡点，带你演示 /side、/fork、半成品截图改界面，以及怎么用参谋 session 组织好正式 session 要用的 Prompt。"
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
      "label": "TASK-04 与全量验收",
      "seconds": 360
    },
    {
      "label": "把 AI Review 做好",
      "seconds": 420
    },
    {
      "label": "小结与交接",
      "seconds": 90
    }
  ]
};
