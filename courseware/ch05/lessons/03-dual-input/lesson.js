window.lesson = {
  "title": "一边输入错了，已经得到的结果怎么办",
  "chapter": "第 5 章 · SDD",
  "section": "05.03",
  "summary": "先用同一组嵌套素材在独立 /diff 路由做一次正常比较，立住两侧输入和一张结果图，再看一侧输入出错时，错误状态和上次成功结果是两件事。",
  "prep": [
    "确认教学副本处于同一功能分支，TASK-01 模型与 TASK-02 合并图映射 / DiffGraph 已完成且共享包已最新 build",
    "准备启动 pnpm dev:www 本地服务，编辑器定位 docs/specs/TASKS.md（TASK-03）、PLAN.md §3 与 fixtures/c03、c14~c18",
    "确认终端网络/代理可访问 Google Fonts，避免运行 pnpm --filter www build 时 next/font 拉取字体报错"
  ],
  "scenes": [
    {
      "id": "p21",
      "segment": "开篇",
      "layout": "lesson-cover",
      "label": "一边输入错了，已经得到的结果怎么办",
      "title": "已经得到的结果怎么办？",
      "lead": "模型与 DiffGraph 已就绪；本节新建独立 /diff 路由接入双输入与报错保留",
      "html": "<ol class=\"p-map\"><li class=\"is-done\"><b>5.1</b>差异模型</li><li class=\"is-done\"><b>5.2</b>合并图</li><li class=\"is-now\"><b>5.3</b>双输入</li><li><b>5.4</b>整体验收</li><li><b>5.5</b>可带走的招数</li></ol><div class=\"ch5-cover-grid\"><div class=\"p-box is-soft\" data-role=\"ctx\" data-reveal=\"1\"><span class=\"p-tag\" data-role=\"ctx\">5.1–5.2 已就位</span><h3>共享包已有差异模型、映射与 DiffGraph</h3><p>底层比较与合并图组件已打通，但网页版尚无 <code>/diff</code> 独立路由</p></div><div class=\"ch5-cover-arrow\" data-reveal=\"2\" aria-hidden=\"true\">→</div><div class=\"p-box\" data-role=\"us\" data-reveal=\"2\"><span class=\"p-tag\" data-role=\"us\">5.3 完成后留下</span><ul class=\"ch5-mini-list\"><li>独立路由 <code>pages/diff.tsx</code>、导航入口与 <code>features/diff</code></li><li>仅存内存的 <code>useDiff.ts</code> 与报错保留结果路径</li><li>Diff 专用无外链超限提示（不复用 <code>NotSupported</code>）</li></ul></div></div>",
      "steps": [
        "本章位置",
        "5.1–5.2 已就位",
        "本节要留下什么"
      ],
      "script": [
        "【操作提示｜停留课件 p21 第 1 步，指向五节路线图的 5.3；不切窗口】\n\n前两节我们在共享包里做好了差异模型、合并图映射和 DiffGraph 组件，但打开网页版，用户依然只能用原有单输入编辑器，还没有对比功能的页面入口。",
        "【操作提示｜推进第 2 步，指向左侧“5.1–5.2 已就位”卡片；不切窗口】\n\n确认当前仍在同一条功能分支上、共享包已经构建通过后，打开双输入与错误状态任务以及 Plan 第 3 节的入口落点说明。讲师演示对应基线上的 TASK-03。",
        "【操作提示｜推进第 3 步，指向右侧“本节交付”卡片；讲完进入 p22】\n\n这一节要在 apps/www 新建独立的 /diff 路由接入 Before 和 After 两个输入区，做出自己的无外链超限提示，并重点解决一个交互问题：一边输入改错了，已经算出来的结果该怎么办？我们先从一次正常比较立住参照基准。"
      ],
      "teaching": [],
      "source": "index.html#p21",
      "seconds": 90
    },
    {
      "id": "p22",
      "segment": "已经得到的结果",
      "label": "一次正常比较，界面上要看见什么",
      "title": "一次正常比较，界面上要看见什么？",
      "lead": "先用 fixtures/c03-nested 在 /diff 完成一次成功比较，立住后续要保护的「上次有效结果」。",
      "html": "<div class=\"ch5-2col\" style=\"display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:20px;align-items:stretch\"><div data-reveal=\"0\"><h3 style=\"font-size:20px;margin:0 0 6px\">两个可编辑输入区（REQ-020）</h3><div class=\"ch5-2col\" style=\"display:grid;grid-template-columns:1fr 1fr;gap:12px\"><div class=\"p-code ch5-code\"><div class=\"p-code-head\"><span>Before</span><span>互不串写</span></div><pre><span style=\"display:block\">{</span><span style=\"display:block\">  &quot;user&quot;: { &quot;name&quot;: &quot;Lin&quot;, &quot;age&quot;: 20 },</span><span style=\"display:block\">  &quot;active&quot;: true</span><span style=\"display:block\">}</span></pre></div><div class=\"p-code ch5-code\"><div class=\"p-code-head\"><span>After</span><span>互不串写</span></div><pre><span style=\"display:block\">{</span><span style=\"display:block\">  &quot;user&quot;: { &quot;name&quot;: &quot;Lin&quot;, &quot;age&quot;: 21 },</span><span style=\"display:block\">  &quot;role&quot;: &quot;student&quot;</span><span style=\"display:block\">}</span></pre></div></div></div><div data-reveal=\"1\" style=\"display:flex;flex-direction:column;justify-content:space-between\"><div><h3 style=\"font-size:20px;margin:0 0 6px\">唯一一张结果合并图（REQ-007）</h3><ul class=\"p-tree ch5-tree\"><li class=\"is-open\"><span class=\"p-path\">user</span><span class=\"ch5-sym is-anc\">= unchanged · 下层有变化</span><ul><li><span class=\"p-path\">name: Lin</span></li><li class=\"is-target\"><span class=\"p-path\">age: 20 → 21</span><span class=\"ch5-sym is-chg\">~ changed</span></li></ul></li><li class=\"is-block\"><span class=\"p-path\">active: true</span><span class=\"ch5-sym is-rem\">− removed</span></li><li class=\"is-allow\"><span class=\"p-path\">role: student</span><span class=\"ch5-sym is-add\">+ added</span></li></ul></div><div class=\"p-bar is-light\" style=\"margin-top:8px;padding:7px 14px;font-size:19px\">当前有效结果：差异数 <b>3</b> · <code>/active</code>、<code>/role</code>、<code>/user/age</code></div></div></div><div class=\"p-bar\" data-reveal=\"2\">独立路由 <code>/diff</code> 在浏览器本地调用 <code>jsonc-parser</code> 与共享包 <code>DiffGraph</code>（<code>REQ-028/029</code>），零修改 <code>/editor</code></div><p class=\"source-note\">状态仅存在内存（REQ-033 未决不写入本地存储）；不复用旧 NotSupported 超限组件</p>",
      "steps": [
        "Before 与 After 双输入",
        "唯一一张合并结果图",
        "本地计算且隔离 /editor"
      ],
      "script": [
        "【操作提示｜停留课件 p22 第 1 步，指向左侧 Before 与 After 两个输入块；不切窗口】\n\n用熟悉的 c03-nested 在 /diff 页面做一次正常比较：界面上同时有两个可编辑输入区，分别标明 Before 和 After，两边输入互不串写。",
        "【操作提示｜推进第 2 步，指向右侧唯一合并图与差异数；不切窗口】\n\n比较完成后，屏幕上渲染出唯一的合并图 DiffGraph，差异数为 3，/active、/role 和 /user/age 都在这张图上。这就是我们要守住的“上次有效比较结果”。",
        "【操作提示｜推进第 3 步，指向底部数据流长条；讲完进入 p23】\n\n顺着调用链看一眼：/diff 路由在浏览器本地调用 jsonc-parser 解析两侧输入，再交给共享包模型和 DiffGraph 更新画布，不把 JSON 发往网络，也不去碰原有 /editor 的代码；状态只留在内存，不私自写进浏览器本地存储。有了这张有效结果图，现在把其中一侧故意改坏。"
      ],
      "teaching": [],
      "source": "index.html#p22",
      "seconds": 90
    },
    {
      "id": "p23",
      "segment": "已经得到的结果",
      "label": "一边输入错了，已有结果该怎么办",
      "title": "一边输入错了，已有结果该怎么办？",
      "lead": "成功比较一次后，把 Before 换成非法 JSON（c14-invalid-before），对照两种处理方式。",
      "html": "<div class=\"ch5-2col\" style=\"display:grid;grid-template-columns:1.1fr .9fr;gap:14px;align-items:center\" data-reveal=\"0\"><div class=\"p-code ch5-code is-err\"><div class=\"p-code-head\"><span>Before · c14-invalid-before.before.json</span><span>对象未闭合</span></div><pre><span class=\"del\">{&quot;user&quot;: {&quot;name&quot;: &quot;Lin&quot;</span></pre></div><div class=\"p-bar is-light\" style=\"padding:10px 16px;font-size:19px\">After 仍为合法 <code>c03-nested.after.json</code>；此时上一轮已有 3 处差异结果</div></div><div class=\"ch5-2col\" style=\"display:grid;grid-template-columns:1fr 1.15fr;gap:20px;align-items:stretch\"><div class=\"p-box is-dashed\" data-role=\"gate\" data-reveal=\"1\" style=\"padding:14px 18px;display:flex;flex-direction:column;justify-content:center\"><div class=\"p-head\"><h3>冲掉已有结果</h3><span class=\"p-tag\" data-role=\"gate\">✗ 违反规格</span></div><p style=\"font-size:19.5px;color:#A8350F\">画布被清空成空白状态，上一轮算出的合并图与差异数全部丢失</p></div><div class=\"p-box\" data-role=\"ok\" data-reveal=\"2\" style=\"padding:12px 16px\"><div class=\"p-head\"><h3 style=\"font-size:22px\">错误提示与上次结果分开</h3><span class=\"p-tag\" data-role=\"ok\">✓ REQ-021 / 022</span></div><p style=\"font-size:18.5px;margin-bottom:6px\">1. 错误提示明确指向 <b>Before</b>（不连坐 After）</p><p style=\"font-size:18.5px\">2. 上次成功的<b>合并图与差异数 3</b> 原样保留（<code>AC-14</code>）</p></div></div><p class=\"source-note\">非法输入素材：docs/specs/fixtures/c14-invalid-before.before.json</p>",
      "steps": [
        "把 Before 改成非法 JSON",
        "错误做法：清空已有结果",
        "规格要求：报错与保留结果分开"
      ],
      "script": [
        "【操作提示｜停留课件 p23 第 1 步，指向顶部出错的 Before 输入框；停顿两秒】\n\n现在把 Before 换成素材 c14-invalid-before 里的未闭合 JSON，After 保持合法。想一想，刚才已经画出来的那张合并图该怎么处理？",
        "【操作提示｜推进第 2 步，指向左下角错误做法卡片；不切窗口】\n\n如果一遇到解析报错就把画布清空成空白态，用户刚看了一半的对比结果瞬间就没了，想对照着修输入都没法看。",
        "【操作提示｜推进第 3 步，指向右下角规格要求卡片；讲完进入 p24】\n\n按已批准的 REQ-021 和 REQ-022，错误提示要明确指向出错的 Before，同时上一次成功比较的合并图与差异数 3 必须继续保留在界面上。错误状态和上次有效结果是两份独立状态，报错不能冲掉已有结果。"
      ],
      "teaching": [],
      "source": "index.html#p23",
      "seconds": 90
    },
    {
      "id": "p24",
      "segment": "已经得到的结果",
      "label": "双输入与错误恢复，还要核对哪些场景",
      "title": "双输入与错误恢复，还要核对哪些场景？",
      "lead": "除 AC-14（Before 出错）外，TASK-03 还要走通其余报错、超限提示、网络本地性与恢复路径。",
      "html": "<div class=\"p-grid\" style=\"--n:2;gap:12px 18px\"><div class=\"p-box\" data-role=\"ctx\" data-reveal=\"0\" style=\"padding:12px 16px\"><div class=\"p-head\"><h3 style=\"font-size:22px\">首次打开即输入非法 JSON</h3><span class=\"p-tag\" data-role=\"ctx\">AC-16</span></div><p style=\"font-size:18.5px\">尚无历史结果可留，必须显示<b>空状态</b>与指向出错侧的提示，不显示合并图（<code>c16</code>）</p></div><div class=\"p-box\" data-role=\"ctx\" data-reveal=\"0\" style=\"padding:12px 16px\"><div class=\"p-head\"><h3 style=\"font-size:22px\">After 侧单独出错</h3><span class=\"p-tag\" data-role=\"ctx\">AC-15</span></div><p style=\"font-size:18.5px\">错误提示精准指向 <b>After</b>，绝不能同时把合法的 Before 也标成出错方（<code>c15</code>）</p></div><div class=\"p-box\" data-role=\"tool\" data-reveal=\"1\" style=\"padding:12px 16px\"><div class=\"p-head\"><h3 style=\"font-size:22px\">无外链超限提示与恢复刷新</h3><span class=\"p-tag\" data-role=\"tool\">AC-17/18</span></div><p style=\"font-size:18.5px\">传入 <code>SUPPORTED_LIMIT</code>，超限只提示图太大、<b>禁现外部链接</b>；改回合法后刷新</p></div><div class=\"p-box\" data-role=\"us\" data-reveal=\"2\" style=\"padding:12px 16px\"><div class=\"p-head\"><h3 style=\"font-size:22px\">网络零外发与 5.4 分工</h3><span class=\"p-tag\" data-role=\"us\">AC-20</span></div><p style=\"font-size:18.5px\">Network 面板核对 JSON 内容零外发；摘要、筛选、360px 与 <code>AC-23</code> 留给 <b>5.4</b></p></div></div>",
      "steps": [
        "首次即错与 After 出错",
        "无外链超限与恢复刷新",
        "网络本地性与 5.4 分工"
      ],
      "script": [
        "【操作提示｜停留课件 p24 第 1 步，指向左上和右上两张错误场景卡；不切窗口】\n\n除了 AC-14 这条 Before 出错，还要核对另外两条错误路径：用 c16 验证刚打开页面、从未成功比较过就输入非法 JSON 时，没有历史结果可留，必须显示空状态并标明出错侧；反过来用 c15 只把 After 改坏时，错误提示只能指向 After，不能连带把 Before 也标错。",
        "【操作提示｜推进第 2 步，指向左下角超限提示与恢复卡片；不切窗口】\n\n同时按 TASK-03 把常量 SUPPORTED_LIMIT 传给共享包，并用 c17 和 c18 核对超限提示框本身：超限时必须使用自建的无外链提示组件，绝不能出现外部产品升级链接；非法输入改回合法后，结果还要能立即刷新恢复。",
        "【操作提示｜推进第 3 步，指向右下角网络与阶段边界卡；讲完进入 p25】\n\n最后打开 Network 面板确认比对全程没有发出 JSON 内容。至于差异摘要面板、「只看变化」开关、状态符号最终样式、360px 窄窗和单输入链路回归，统一留给 5.4 收尾。"
      ],
      "teaching": [],
      "source": "index.html#p24",
      "seconds": 90
    },
    {
      "id": "p25",
      "segment": "怎样发出请求",
      "label": "怎样接入双输入，又不污染单输入链路",
      "title": "怎样接入双输入，又不污染单输入链路？",
      "lead": "在 apps/www 新增独立 /diff 路由与内存态 useDiff，严禁碰 editor 链路与 NotSupported。",
      "html": "<div class=\"ch5-arch\" data-reveal=\"0\"><div class=\"ch5-arch-chain\"><div class=\"ch5-arch-node is-done\" data-role=\"ok\"><div><div class=\"ch5-arch-top\"><span><code>src/diff/ · 无 React</code></span><span class=\"ch5-arch-badge\">✓ 已验证</span></div><h3>5.1 差异模型</h3></div><p>路径比较、null 视同缺失与 check-diff</p></div><div class=\"ch5-arch-node is-done\" data-role=\"ok\"><div><div class=\"ch5-arch-top\"><span><code>DiffGraph + NodeData</code></span><span class=\"ch5-arch-badge\">✓ 已验证</span></div><h3>5.2 合并图映射</h3></div><p>保留 removed、可见集与上限</p></div><div class=\"ch5-arch-node is-active\" data-role=\"us\"><div><div class=\"ch5-arch-top\"><span><code>pages/diff + useDiff</code></span><span class=\"ch5-arch-badge\">本节实现</span></div><h3>5.3 双输入与错误</h3></div><p>独立路由、内存态与报错保留</p></div><div class=\"ch5-arch-node is-todo\" data-role=\"ctx\"><div><div class=\"ch5-arch-top\"><span><code>符号定稿 · AC-01~23</code></span><span class=\"ch5-arch-badge\">后续任务</span></div><h3>5.4 摘要 · 筛选 · 验收</h3></div><p>补齐摘要与筛选，走完三端 lint/build</p></div></div><div class=\"ch5-arch-guard\"><b>隔离保护（全程不动）：</b><span><code>parser.ts</code></span> · <span><code>JSONCrackComponent</code></span> · <span><code>pages/editor</code></span> · <span><code>features/editor</code></span> · <span><code>useFile / useJson</code></span></div></div><div class=\"ch5-2col\" style=\"display:grid;grid-template-columns:1fr 1.15fr;gap:14px;align-items:stretch\"><div class=\"p-box\" data-role=\"ctx\" data-reveal=\"1\" style=\"padding:10px 16px\"><div class=\"p-head\"><h3 style=\"font-size:21px\">www 构建 + /diff 实操走查</h3><span class=\"p-tag\" data-role=\"ctx\">怎么验</span></div><p style=\"font-size:18px;line-height:1.4\">跑通 <code>www lint / build</code>，起 <code>dev:www</code> 走查 <code>AC-14~18</code>、<code>AC-20</code> 与恢复刷新，查禁区零改动</p></div><div class=\"p-box\" data-role=\"agent\" data-reveal=\"2\" style=\"padding:10px 16px\"><div class=\"p-head\"><h3 style=\"font-size:21px\">独立路由、禁区与未决边界</h3><span class=\"p-tag\" data-role=\"agent\">怎么派</span></div><p style=\"font-size:18px;line-height:1.4\">仅内存保存 <code>useDiff</code>（<code>REQ-033</code> 不持久化），不绑节点详情；旧结果提示文案属第 6 章 <code>CR-01</code></p></div></div><div class=\"ch5-foot-dock\" data-reveal=\"2\"><div class=\"p-bar is-light\" style=\"font-size:18px;padding:7px 14px\">本节只落独立 /diff 路由、双输入报错与无外链超限，摘要筛选与符号定稿留给 5.4</div><details class=\"p-pop\"><summary>查看请求要素参考</summary><div class=\"p-pop-body\"><div class=\"p-pop-head\"><span>TASK-03 Prompt 书写要素（完整短 Prompt 示例见 p26）</span><button type=\"button\" onclick=\"this.closest('details').open=false\">关闭</button></div><div class=\"ch5-el-grid\"><div class=\"ch5-el-card\" data-role=\"ctx\"><div class=\"ch5-el-top\"><h4>① 规格入口与前置依赖</h4><span class=\"p-chip\" data-role=\"ctx\">指准入口</span></div><p><b>写什么：</b>指到 <code>docs/specs/TASKS.md</code> 的 <code>TASK-03</code>、全程禁区与 <code>PLAN.md §3</code>，要求复用共享包模型与 <code>DiffGraph</code>，并自查 <code>c03</code>、<code>c14</code>–<code>c18</code></p><p><b>为什么：</b>在 5.1–5.2 共享包成果上接入网页端，指准入口比贴长篇规则省上下文，也避免口径漂移</p></div><div class=\"ch5-el-card\" data-role=\"us\"><div class=\"ch5-el-top\"><h4>② 独立路由与单输入禁区</h4><span class=\"p-chip\" data-role=\"us\">锁死范围</span></div><p><b>写什么：</b>只增 <code>pages/diff.tsx</code>、<code>features/diff/**</code>、内存态 <code>useDiff.ts</code> 与 <code>Navbar.tsx</code> 入口；禁改 <code>pages/editor</code>、<code>features/editor</code>、<code>useFile/useJson</code>、<code>parser.ts</code>、<code>JSONCrackComponent</code> 与 <code>NotSupported.tsx</code></p><p><b>为什么：</b>原有单输入编辑链路强耦合，锁死独立路由与文件禁区才能保证 <code>/editor</code> 零回归风险</p></div><div class=\"ch5-el-card\" data-role=\"agent\"><div class=\"ch5-el-top\"><h4>③ 报错保留与未决留白</h4><span class=\"p-chip\" data-role=\"agent\">划清边界</span></div><p><b>写什么：</b>写清报错与上次结果分状态保存（<code>c14/c15</code> 保留旧图、<code>c16</code> 首次即错显空态）；不做 <code>REQ-033</code> 持久化、<code>REQ-034</code> 节点详情与第 6 章 <code>CR-01</code></p><p><b>为什么：</b>防止单侧出错冲掉旧图或首次误摆假图，也防止 Agent 提前把未决项和下章需求写进来</p></div><div class=\"ch5-el-card\" data-role=\"gate\"><div class=\"ch5-el-top\"><h4>④ 超限传参与无外链约束</h4><span class=\"p-chip\" data-role=\"gate\">防复用坑</span></div><p><b>写什么：</b>从 <code>constants/graph.ts</code> 取 <code>SUPPORTED_LIMIT</code> 传入映射与 <code>DiffGraph</code>，自建无外链超限提示（不复用 <code>NotSupported.tsx</code>），比对全程本地零外发</p><p><b>为什么：</b>旧 <code>NotSupported.tsx</code> 带外部升级链接违反规格，且参数由网页端传入才能保持共享包解耦</p></div><div class=\"ch5-el-card is-wide\" data-role=\"ok\"><div class=\"ch5-el-top\"><h4>⑤ 本地走查构建与回报证据</h4><span class=\"p-chip\" data-role=\"ok\">定死收口</span></div><p><b>写什么：</b>跑通 <code>pnpm --filter www lint</code> 与 <code>build</code>，在 <code>dev:www</code> 逐条走查 <code>AC-14</code>–<code>18</code>、<code>AC-20</code> 与恢复刷新，回报 <code>git diff --stat</code> 与实测结果</p><p><b>为什么：</b>把「双输入完成」落到报错归属、旧图保留、网络零外发与禁区零改动证据上，直接衔接 <code>p27</code> 核对</p></div></div><p class=\"ch5-el-foot\">以上五项是组织 TASK-03 请求的书写要素，按自己仓库的文档章节号调整即可；具体发出的完整短 Prompt 原文见下一页 <code>p26</code></p></div></details></div>",
      "steps": [
        "独立路由与内存态隔离",
        "www 构建与 AC-14~18/20 走查",
        "禁区清单与第 6 章边界"
      ],
      "script": [
        "【操作提示｜停留课件 p25 第 1 步，指向架构图点亮的 5.3 节点与底部隔离带；不切窗口】\n\n看架构图里的隔离关键点：网页版原有的 useJson、useFile、TextEditor、GraphView 和 widget 强耦合在一起。所以我们在 apps/www 新增独立路由 pages/diff.tsx、features/diff 目录、导航链接和内存态 useDiff.ts，六文件禁止改动清单连同 NotSupported.tsx 一行不碰。",
        "【操作提示｜推进第 2 步，指向左下角验证卡片；不切窗口】\n\n验证时先在 dev:www 本地服务下按 AC-14 到 AC-18 以及 AC-20 逐条走查正常比较、两类出错保留、首次空状态、恢复刷新与无外链超限提示，核对禁区文件零改动，再跑通 www 包的 lint 和 build。",
        "【操作提示｜推进第 3 步，指向右下角卡片并点开「查看请求要素参考」弹窗，扫过重点要素后收起；讲完进入 p26】\n\n组织 TASK-03 的请求同样沿用五要素结构，本节要额外写死两条边界和一条防坑约束：一是报错状态和上次有效结果分开保存，首次即错显示空状态；二是守住未决与下章边界，不做 REQ-033 本地持久化、REQ-034 节点详情弹窗，也不提前做第 6 章的 CR-01 提示文案；三是上限从 constants/graph.ts 传入 SUPPORTED_LIMIT，自建无外链超限提示，绝不复用带外部链接的 NotSupported.tsx，且比对全程本地零外发。具体的完整短 Prompt，我们下一页看。"
      ],
      "teaching": [],
      "source": "index.html#p25",
      "seconds": 90
    },
    {
      "id": "p26",
      "segment": "怎样发出请求",
      "label": "当前副本对得上起点吗？请求该怎么发出",
      "title": "当前副本对得上起点吗？请求该怎么发出？",
      "lead": "本页在正式录制演练后按真实运行结果补充",
      "html": "<div class=\"p-bar is-light\" data-reveal=\"0\">实操页占位：正式录制时在 5.2 分支基础上发出 TASK-03 独立 /diff 路由请求</div>",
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
      "segment": "完成边界",
      "label": "怎样判断双输入和错误路径做到了完成边界",
      "title": "怎样判断双输入和错误路径做到了完成边界？",
      "lead": "本页在正式录制演练后按真实运行结果补充",
      "html": "<div class=\"p-bar is-light\" data-reveal=\"0\">实操页占位：正式录制时在 /diff 走查 AC-14~18、AC-20 与禁区零改动核对</div>",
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
      "segment": "完成边界",
      "label": "出错保留结果，要看哪两项页面证据",
      "title": "出错保留结果，要看哪两项页面证据？",
      "lead": "单侧输入非法时，必须同时在页面上亲眼核实错误归属与历史结果保留（AC-14 / AC-15）。",
      "html": "<div class=\"ch5-2col\" style=\"display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:stretch\"><div class=\"p-box\" data-role=\"gate\" data-reveal=\"0\" style=\"padding:20px 22px\"><div class=\"p-head\"><h3>证据一：错误归属准确</h3><span class=\"p-tag\" data-role=\"gate\">看报错框</span></div><p style=\"font-size:19.5px\">分别改坏 Before 与 After（<code>c14 / c15</code>），确认提示只指向出错那一侧，不误报对侧</p></div><div class=\"p-box\" data-role=\"ok\" data-reveal=\"1\" style=\"padding:20px 22px\"><div class=\"p-head\"><h3>证据二：上次结果仍在</h3><span class=\"p-tag\" data-role=\"ok\">看结果图</span></div><p style=\"font-size:19.5px\">用 <code>c03</code> 比出 3 处差异后再改坏一侧，确认合并图与差异数 <b>3</b> 依然显示在画面上</p></div></div><div class=\"p-bar\" data-reveal=\"2\">只看 Agent 回复或只跑一次合法输入，不足以证明错误恢复符合验收</div>",
      "steps": [
        "核对错误提示归属",
        "核对上次合并图未丢失",
        "拒绝只看口头完成汇报"
      ],
      "script": [
        "【操作提示｜停留课件 p28 第 1 步，指向左侧错误归属证据卡；停顿两秒】\n\n双输入接好后，判断一下：单侧输入非法时，究竟要看哪两项页面证据才能确认错误恢复达标？第一项是错误归属——用 c14 和 c15 分别改坏 Before 和 After，亲眼看到报错精准指向出错的那一侧。",
        "【操作提示｜推进第 2 步，指向右侧历史结果保留证据卡；不切窗口】\n\n第二项是历史结果保留——必须先用 c03 完成一次成功比较，再改坏一侧输入，确认刚才那张合并图和差异数 3 依然稳稳停在画面上，没有退回空状态。",
        "【操作提示｜推进第 3 步，指向底部结论条；讲完进入 p29】\n\n如果只听 Agent 口头汇报“已处理错误”，或者只在网页上测了一次合法输入，都不足以签收这个任务。"
      ],
      "teaching": [],
      "source": "index.html#p28",
      "seconds": 90
    },
    {
      "id": "p29",
      "segment": "自检与交接",
      "label": "首次打开就输入非法 JSON，哪种做法对",
      "title": "首次打开就输入非法 JSON，哪种做法对？",
      "lead": "刚打开页面、从未成功比较过，一侧输入就是非法 JSON（c16），先判断界面该如何表现。",
      "html": "<span class=\"p-pause\" data-reveal=\"0\">暂停 · 先自己判断，再看参考结论</span><div class=\"ch5-quiz-grid\"><div class=\"ch5-qcard\"><div class=\"ch5-qcard-head\"><span class=\"ch5-qcard-num\">1</span><p class=\"ch5-qcard-say\">界面上展示一份默认示例图或之前残留的旧比较结果</p></div><span class=\"p-stamp\" data-role=\"gate\" data-reveal=\"1\">✗ 做法不对</span><div class=\"ch5-qcard-ans\" data-role=\"gate\" data-reveal=\"1\">不对。从未成功比较过就没有历史结果，摆出任何比较图都会误导用户</div></div><div class=\"ch5-qcard\"><div class=\"ch5-qcard-head\"><span class=\"ch5-qcard-num\">2</span><p class=\"ch5-qcard-say\">界面显示空状态，并给出明确指向出错侧的错误提示</p></div><span class=\"p-stamp\" data-role=\"ok\" data-reveal=\"2\">✓ 做法正确</span><div class=\"ch5-qcard-ans\" data-role=\"ok\" data-reveal=\"2\">对。「首次即错」与「成功后再出错」前提不同，无历史结果时必须显示空状态（AC-16）</div></div></div>",
      "steps": [
        "暂停比较两种表现",
        "表现一为什么错",
        "表现二为什么对"
      ],
      "script": [
        "【操作提示｜停留课件 p29 第 1 步，指向暂停提示与两张做法卡；停顿三秒】\n\n换一个边界情境：刚打开 /diff 页面、一次成功比较都还没有过，用户一上来就在 Before 填了 c16 里的非法 JSON。下面两种界面表现哪一种对？",
        "【操作提示｜推进第 2 步，指向左侧卡片盖章与解析；不切窗口】\n\n做法一在画布上展示一份默认示例或上次残留的旧图。从未成功比较过却摆出一张比较结果，会直接误导用户以为当前输入比出了这张图。",
        "【操作提示｜推进第 3 步，指向右侧卡片盖章与解析；讲完进入 p30】\n\n做法二展示空状态，同时给出指向 Before 的错误提示。“首次即错”没有历史结果可留，必须和“成功后再出错”严格区分开。"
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
      "lead": "独立 /diff 路由已能输入两份 JSON、处理单侧报错并展示无外链超限提示，/editor 零改动。",
      "html": "<div class=\"p-sketch\" style=\"align-items:start\"><div data-reveal=\"0\"><h3 style=\"text-align:center\">本节核心判断</h3><div class=\"ch5-takeaway-card\"><span class=\"ch5-takeaway-pin\">记住这件事</span><p>报错与上次结果分开<br>改坏一侧不冲掉旧图<br>首次即错才显示空状态</p></div></div><div data-reveal=\"1\"><h3>本节留下</h3><ul class=\"p-exits\" style=\"gap:10px\"><li class=\"is-pass\"><span>独立路由 <code>/diff</code>、导航入口与内存态 <code>useDiff</code></span></li><li class=\"is-pass\"><span>通过走查的 <code>AC-14~18</code>、<code>AC-20</code> 与无外链超限</span></li><li class=\"is-pass\"><span>六项单输入禁区零改动记录</span></li></ul></div><div class=\"p-next\" data-reveal=\"2\"><h3>下一节 5.4</h3><div class=\"p-box\" data-role=\"us\"><h3>收尾与整体验收</h3><p>补齐摘要、「只看变化」与状态符号定稿，跑通 AC-01~23、三端构建和 Review</p></div></div></div>",
      "steps": [
        "核心判断",
        "本节留下的成果",
        "进入 5.4 整体验收"
      ],
      "script": [
        "【操作提示｜停留课件 p30 第 1 步，指向左侧重点贴纸；不切窗口】\n\n总结 5.3 的核心认识：错误提示和上次成功结果是两件独立的状态，一侧写错不能把已经算好的结果图冲掉。",
        "【操作提示｜推进第 2 步，指向中间“本节留下”清单；不切窗口】\n\n完成本节后，网页版已经有了独立的 /diff 路由、内存态 useDiff、通过走查的单侧报错与无外链超限提示，而且原有 /editor 与单输入链路一行没改。",
        "【操作提示｜推进第 3 步，指向右侧下一节预告卡】\n\n走到这里，模型、映射和双输入都通了。下一节 5.4，我们补齐差异摘要、「只看变化」和状态符号定稿，再回答：各部分都做了，能说整个功能完成了吗？"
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
      "label": "已经得到的结果",
      "seconds": 270
    },
    {
      "label": "怎样发出请求",
      "seconds": 120
    },
    {
      "label": "完成边界",
      "seconds": 120
    },
    {
      "label": "自检与交接",
      "seconds": 180
    }
  ]
};
