// 第 9 课 · 从 Prompt 到 Harness：先建系统，再靠验证做减法
// 统一单入口课件（9.1 开篇定调 5 页 + 9.2 上半年与 Goal 11 页 + 9.3 下半场 6 页 + 9.4 统一收尾 4 页，共 26 页）
// 风格与坐标系对齐第 8 课：CourseSketch 手绘矢量（1168×448）+ 固定语义色 + 一手截图点击放大。
(() => {
  'use strict';

  const {svg, text, rect, arrow, pill, paper, folder, reveal} = window.CourseSketch;

  const label = (x, y, value, size = 19, role = 'ink', anchor = 'start', leading = 28) =>
    text(x, y, value, {size, role, anchor, leading});
  const title = (x, y, value, size = 24, role = 'ink', anchor = 'start', leading = 30) =>
    text(x, y, value, {kind: 'title', size, role, anchor, leading});
  const code = (x, y, value, size = 17, role = 'ink', anchor = 'start') =>
    text(x, y, value, {kind: 'code', size, role, anchor});
  const t = (x, y, value, role = 'ink', size = 24, leading = 30) =>
    title(x, y, value, size, role, 'middle', leading);
  const note = (x, y, value, role = 'ink', size = 19, leading = 28) =>
    label(x, y, value, size, role, 'middle', leading);
  const line = (x, y, x2, y2, role = 'ink', via, dash = false) =>
    arrow(x, y, x2, y2, {role, via, dash, head: 'open'});
  const solid = (x, y, x2, y2, role = 'ink', via, dash = false) =>
    arrow(x, y, x2, y2, {role, via, dash, head: 'solid'});
  const badge = (x, y, w, value, role = 'ink', size = 18, h = 36) => [
    rect(x - w / 2, y - h / 2, w, h, {role, radius: h / 2}),
    t(x, y, value, role, size),
  ];

  // 一手截图卡（对齐第 8 课 .d84-shot：顶部独立图注条 + 点击放大）
  const shot = (x, y, w, h, src, caption, href = '', {fit = 'contain', pos = 'center'} = {}) => `
    <foreignObject x="${x}" y="${y}" width="${w}" height="${h}">
      <figure xmlns="http://www.w3.org/1999/xhtml" class="ch09-shot"
        data-shot="${src}" data-caption="${caption}" data-href="${href}"
        title="点击放大查看原图">
        <figcaption class="ch09-shot-bar"><span>${caption}</span><span class="ch09-shot-zoom">放大 ↗</span></figcaption>
        <div class="ch09-shot-body">
          <img src="${src}" alt="${caption}" style="object-fit:${fit};object-position:${pos}"/>
        </div>
      </figure>
    </foreignObject>`;

  const wrap = (id, heading, parts, height = 448) =>
    `<div class="ch09-stage">${svg(id, heading, ['<g transform="translate(0 6)">', parts, '</g>'], {height})}</div>`;

  // =========================================================================
  // p01 · 封面：2026 全年时间线总览（单步）
  // =========================================================================
  const p01Html = wrap('ch09-p01', '2026 全年演进总览', [
    pill(18, 22, 220, '第 9 课 · 收官', {role: 'ink', height: 42}),
    label(260, 43, '从 Prompt 到 Harness：先建系统，再靠验证做减法', 20, 'ctx'),

    rect(18, 96, 526, 232, {role: 'agent', radius: 16}),
    badge(164, 138, 220, '上半场', 'agent', 18, 36),
    t(281, 206, '先建系统', 'agent', 34),
    note(281, 266, 'Vibe → SDD → Harness → Goal', 'ink', 20),

    line(554, 212, 614, 212, 'ink'),

    rect(624, 96, 526, 232, {role: 'ok', radius: 16}),
    badge(778, 138, 220, '下半场', 'ok', 18, 36),
    t(887, 206, '靠验证做减法', 'ok', 34),
    note(887, 266, '重审规则 · 验证收益 · 守住底线', 'ink', 20),

    rect(18, 356, 1132, 64, {role: 'tool', radius: 12}),
    t(584, 388, '核心主线：责任移交边界与人工判断保留', 'tool', 22),
  ]);

  // =========================================================================
  // p01a · 底层视角：Coding Agent 也是 Agent 产品（模型基座 + 两层 Harness，单步）
  // =========================================================================
  const p01aHtml = wrap('ch09-p01a', 'Coding Agent 也是 Agent 产品', [
    pill(18, 24, 260, '底层视角 · 先看本质', {role: 'ink', height: 40}),
    label(296, 44, 'Coding Agent = 面向开发者的 Agent 产品', 20, 'ctx'),

    // 左：模型基座
    rect(18, 96, 370, 296, {role: 'ok', radius: 16}),
    badge(132, 140, 180, '① 模型基座', 'ok', 18, 36),
    title(44, 206, '决定能力上限', 24, 'ok'),
    label(44, 256, '· 跨过新的能力门槛', 18, 'ink'),
    label(44, 296, '· 决定省不省轮次', 18, 'ink'),
    label(44, 336, '· 升级后会消化旧兜底', 18, 'ink'),

    // 右：外围 Harness（产品自带 + 开发者自建）
    t(422, 244, '+', 'ink', 38),

    rect(456, 96, 694, 296, {role: 'agent', radius: 16}),
    badge(610, 138, 260, '② 外围 Harness（两层）', 'agent', 18, 34),
    label(762, 138, '决定能力能否稳定落地', 17, 'ink'),

    rect(478, 176, 316, 192, {role: 'tool', radius: 12}),
    title(498, 214, '产品自带', 21, 'tool'),
    label(498, 252, 'Codex / Claude Code 内建', 16.5, 'ink'),
    label(498, 290, '工具 · 权限 · Plan Mode', 16.5, 'ctx'),
    label(498, 326, '上下文压缩 · /goal', 16.5, 'ctx'),

    rect(812, 176, 316, 192, {role: 'ctx', radius: 12}),
    title(832, 214, '开发者自建', 21, 'ctx'),
    label(832, 252, '我们在外围为项目搭建', 16.5, 'ink'),
    label(832, 290, 'AGENTS.md · Skills · Hooks', 16.5, 'agent'),
    label(832, 326, '验收脚本 · 评审与工作流', 16.5, 'agent'),
  ]);

  // =========================================================================
  // p02 · 第 8 课两维实测（左：Inspect 真实截图；右：固定 M3 换模型数字对比）
  // =========================================================================
  const p02Html = wrap('ch09-p02', '第 8 课两维实测对照', [
    // 左：Inspect 真实批测截图（直接看 MiniMax-M4 M1→M4，含“新增 3 题、回退 2 题”）
    badge(174, 48, 312, '① 固定模型，改 Harness（M1→M4）', 'agent', 17.5, 34),
    shot(18, 78, 650, 312,
      '../ch08/materials/m-series/inspect/inspect-batches.png',
      'Inspect Tasks · MiniMax-M4 high · 34 题四版实测',
      '',
      {fit: 'contain', pos: 'center'}),

    // 右：固定 M3，换模型配置（极简 2 张数字卡）
    reveal(1, [
      badge(854, 48, 306, '② 固定 M3，换模型配置（34 题）', 'ok', 17.5, 34),

      rect(690, 78, 460, 144, {role: 'ctx', radius: 14}),
      title(714, 122, 'MiniMax-M4 high', 21, 'ink'),
      label(714, 168, '交付 33/34 · 通过 29/34', 18, 'ink'),
      pill(952, 108, 180, '第 6 轮收口 18 次', {role: 'gate', height: 42}),

      rect(690, 246, 460, 144, {role: 'ok', radius: 14}),
      title(714, 290, 'Kimi K3.1 Pro low', 21, 'ok'),
      label(714, 336, '交付 34/34 · 通过 31/34', 18, 'ink'),
      pill(952, 276, 180, '第 6 轮收口 1 次', {role: 'ok', height: 42}),
    ]),
  ]);

  // =========================================================================
  // p03 · 社区信号与工程瓶颈移位（双 X 原帖截图，单步）
  // =========================================================================
  const p03Html = wrap('ch09-p03', '社区信号与工程瓶颈移位', [
    // 左图：Karpathy 原帖截图
    shot(18, 16, 548, 416,
      'external/karpathy-behind.png',
      'x.com · @karpathy · 2025-12-27',
      'https://x.com/karpathy/status/2004607146781278521',
      {fit: 'contain', pos: 'center'}),

    // 右图：Boris Cherny 原帖截图（6/ not too prescriptive）
    shot(586, 16, 564, 416,
      'external/boris-2026-12-goals.png',
      'x.com · @bcherny · 2026-12-24',
      'https://x.com/bcherny/status/2135821793848156191',
      {fit: 'contain', pos: 'center'}),
  ]);

  // =========================================================================
  // p03a · 9.1 过渡页：引出 9.2 上半年与 9.3 下半年
  // =========================================================================
  const p03aHtml = wrap('ch09-p03a', '下面分两段看全年演进', [
    rect(18, 66, 528, 310, {role: 'agent', radius: 16}),
    badge(186, 122, 260, '9.2 · 上半年', 'agent', 19, 38),
    t(282, 214, '先建系统', 'agent', 36),
    note(282, 294, ['产品节点 · 三轴演进', 'Claude Routines · /goal'], 'ink', 19, 32),

    solid(558, 221, 610, 221, 'ink'),

    rect(622, 66, 528, 310, {role: 'ok', radius: 16}),
    badge(790, 122, 260, '9.3 · 下半年', 'ok', 19, 38),
    t(886, 214, '重审与做减法', 'ok', 36),
    note(886, 294, ['检验规则 · 精简 Harness', '守住工程底线'], 'ink', 19, 32),
  ]);

  // 通用四段演进路线条（用于 Goal 开篇页：active = 0..3）
  const timelineBanner = (active) => {
    const items = [
      {tag: '① Vibe 段', sub: 'Prompt 手工凑结果'},
      {tag: '② SDD 段', sub: 'Artifact 与计划接口'},
      {tag: '③ Harness 段', sub: '三轴工程化系统'},
      {tag: '④ Goal 节点', sub: '目标即入口'},
    ];
    const w = 256, gap = 36;
    return items.map((item, i) => {
      const x = 18 + i * (w + gap);
      const isCur = i === active;
      const isPast = i < active;
      const role = isCur ? 'agent' : isPast ? 'ok' : 'ctx';
      return [
        i > 0 ? solid(x - gap + 4, 60, x - 4, 60, isPast || isCur ? 'ink' : 'ctx') : '',
        rect(x, 16, w, 88, {role, radius: 14, dash: !isCur && !isPast}),
        t(x + w / 2, 48, item.tag, isCur ? 'agent' : isPast ? 'ok' : 'ctx', 23),
        note(x + w / 2, 82, item.sub, isCur ? 'ink' : 'ctx', 16.5),
      ];
    });
  };

  // =========================================================================
  // 9.2 上半年：先建系统（复用《从 Ultrathink 到 Goal》原版页面与逐字稿）
  // =========================================================================

  // p15 · 产品开始承认 artifact 是一等对象（Claude Code × Codex 双端版本对照）
  const p15Html = wrap('ch09-p15', '产品承认 Artifact 一等地位', [
    rect(18, 22, 270, 286, {role: 'ctx', radius: 14}),
    badge(153, 62, 186, 'Plan Mode', 'ctx', 19, 34),
    t(153, 108, 'CC 1.0.33 · Codex 0.94', 'ctx', 15.5),
    note(153, 204, ['把计划从“Prompt 里', '求它先想”变成显式模式', '和可审查 Artifact'], 'ink', 17.5, 30),

    rect(305, 22, 270, 286, {role: 'tool', radius: 14}),
    badge(440, 62, 164, 'Hooks', 'tool', 19, 34),
    t(440, 108, 'CC 1.0.38 · Codex 0.114', 'tool', 15.5),
    note(440, 204, ['把流程边界与自动检查', '接到执行链上，用机制', '补强静态文档'], 'ink', 17.5, 30),

    rect(592, 22, 270, 286, {role: 'agent', radius: 14}),
    badge(727, 62, 188, 'Subagent', 'agent', 19, 34),
    t(727, 108, 'CC 1.0.41 · Codex 0.85', 'agent', 15.5),
    note(727, 204, ['子任务放进隔离上下文', '不再把所有信息挤在', '同一段对话里'], 'ink', 17.5, 30),

    rect(879, 22, 270, 286, {role: 'ok', radius: 14}),
    badge(1014, 62, 208, '/todos · 计划状态', 'ok', 18, 34),
    t(1014, 108, 'CC 1.0.94 · Codex 0.42', 'ok', 15.5),
    note(1014, 204, ['执行进度与下一步成为', '产品可见状态，不再靠', '人脑和聊天记录硬记'], 'ink', 17.5, 30),

    reveal(1, [
      rect(18, 336, 1132, 90, {role: 'ink', radius: 12}),
      t(584, 368, '双端共同收口：给 Spec · Workflow · State · Context 留标准接口', 'ink', 21),
      note(584, 403, '产品开始正式承认：持久化产物（Artifact）才是 Coding Agent 的关键接口', 'ctx', 18),
    ]),
  ]);

  // p16 · 社区把 SDD 推成方法论
  const p16Html = wrap('ch09-p16', '社区 SDD 方法论收敛', [
    // 工整表格头部
    rect(18, 12, 1132, 48, {role: 'ink', clean: true, radius: 8}),
    title(42, 36, '社区流派', 20, 'ink'),
    title(366, 36, '聚焦的 Artifact', 20, 'ink'),
    title(746, 36, '证明了什么', 20, 'ink'),

    // 行 1
    rect(18, 72, 1132, 82, {role: 'ctx', clean: true, radius: 10}),
    title(42, 113, 'Spec-Kit / OpenSpec / BMAD', 21, 'ctx'),
    code(366, 113, 'spec / requirements / decisions', 18, 'ink'),
    label(746, 113, '需求先结构化，Agent 才能稳定执行', 18.5, 'ink'),

    // 行 2
    rect(18, 166, 1132, 82, {role: 'agent', clean: true, radius: 10}),
    title(42, 207, 'GSD / gstack', 21, 'agent'),
    code(366, 207, 'phase / plan / state / verification', 16, 'ink'),
    label(746, 207, 'SDD 可被打包成可复用的工作流', 18.5, 'ink'),

    // 行 3
    rect(18, 260, 1132, 82, {role: 'ok', clean: true, radius: 10}),
    title(42, 301, 'Superpowers / skills', 21, 'ok'),
    code(366, 301, 'TDD / review / quality gate', 18, 'ink'),
    label(746, 301, '工程纪律可以变成必经的质量门', 18.5, 'ink'),

    reveal(1, [
      rect(18, 360, 1132, 68, {role: 'ink', radius: 12}),
      t(584, 394, '社区先探路，产品再内建最通用部分', 'ink', 21),
    ]),
  ]);

  // p20 · Harness 三轴总览（承接第 7–8 课四块运行模块）
  const p20Html = wrap('ch09-p20', '把 Harness 拆成三条演进轴', [
    rect(18, 12, 1132, 74, {role: 'agent', radius: 14}),
    badge(172, 49, 268, '承接第 7–8 课视角', 'agent', 17.5, 34),
    label(328, 49, '产品内四块（工具 · 上下文 · 运行控制 · 评测） → Coding Agent 三条演进轴', 18.5, 'ink'),

    // ① Skill 轴
    rect(18, 108, 360, 224, {role: 'tool', radius: 14}),
    badge(132, 144, 180, '① Skill 轴', 'tool', 18, 34),
    title(42, 194, '它能调什么？', 22, 'tool'),
    label(42, 232, '对应：受控工具与能力封装', 16.5, 'ctx'),
    label(42, 276, ['从手工写指令到按需加载', 'MCP → Skills → Routines'], 16.5, 'ink', 'start', 26),

    // ② Context 轴
    rect(404, 108, 360, 224, {role: 'ctx', radius: 14}),
    badge(530, 144, 204, '② Context 轴', 'ctx', 18, 34),
    title(428, 194, '它看到了什么？', 22, 'ctx'),
    label(428, 232, '对应：上下文工程', 16.5, 'ctx'),
    label(428, 276, ['从全量堆历史到高信号提纯', '@import → Subagent → Compact'], 16.5, 'ink', 'start', 26),

    // ③ Verification 轴
    rect(790, 108, 360, 224, {role: 'ok', radius: 14}),
    badge(932, 144, 236, '③ Verification 轴', 'ok', 18, 34),
    title(814, 194, '谁在判定完成？', 22, 'ok'),
    label(814, 232, '对应：停止条件与评测闭环', 16.5, 'ctx'),
    label(814, 276, ['从主观说 Done 到可复查证据', '人工 → 循环内查 → 独立评审'], 16.5, 'ink', 'start', 26),

    rect(18, 354, 1132, 70, {role: 'ink', radius: 12}),
    t(584, 389, '权限、沙箱与轮数等运行控制沉在底层做硬底线；上面这三条轴决定能力演进主线', 'ink', 19.5),
  ]);

  // p21 · Skill 轴
  const p21Html = wrap('ch09-p21', 'Skill 轴：能力封装与调度', [
    rect(18, 28, 248, 250, {role: 'ctx', radius: 14}),
    badge(142, 66, 166, '2025 · MCP', 'ctx', 18, 34),
    t(142, 116, '工具暴露出来', 'ink', 22),
    note(142, 190, ['接入外部能力，但早期', '常把说明全塞进', 'System Prompt，噪音大'], 'ink', 17, 27),

    solid(272, 153, 308, 153, 'tool'),

    rect(314, 28, 248, 250, {role: 'tool', radius: 14}),
    badge(438, 66, 192, '2025-10 · Skills', 'tool', 18, 34),
    t(438, 116, '能力按需加载', 'ink', 22),
    note(438, 190, ['说明、脚本、模板打包', 'Agent 需要时再读取', '不污染无关上下文'], 'ink', 17, 27),

    solid(568, 153, 604, 153, 'tool'),

    rect(610, 28, 248, 250, {role: 'agent', radius: 14}),
    badge(734, 66, 206, '2026-02 · Codex', 'agent', 18, 34),
    t(734, 116, '跨产品生态跟进', 'ink', 22),
    note(734, 190, ['Codex Skills 采纳同模式', '任务经验不再散在聊天里', '变成可安装的能力包'], 'ink', 17, 27),

    solid(864, 153, 900, 153, 'ok'),

    rect(906, 28, 244, 250, {role: 'ok', radius: 14}),
    badge(1028, 66, 192, '2026 · Routines', 'ok', 18, 34),
    t(1028, 116, '能力可被调度', 'ink', 22),
    note(1028, 190, ['封装角色、流程与触发', '不再问一次做一次', '而是周期性长期运行'], 'ink', 17, 27),

    reveal(1, [
      rect(18, 314, 1132, 108, {role: 'ink', radius: 12}),
      badge(208, 350, 346, 'Boris Cherny @ Code w/ Claude', 'ink', 16.5, 32),
      t(712, 350, '“Routines are higher-order prompts.”', 'tool', 22),
      note(584, 396, '演进方向：从“每次告诉 Agent 怎么做” → “系统备好能力，Agent 按需加载与自动调度”', 'ink', 18.5),
    ]),
  ]);

  // p22 · Context 轴
  const p22Html = wrap('ch09-p22', 'Context 轴：高信号 Token', [
    rect(18, 12, 1132, 84, {role: 'ctx', radius: 12}),
    badge(194, 40, 316, 'Anthropic · Context Engineering', 'ctx', 16.5, 30),
    label(368, 40, '“Find the smallest set of high-signal tokens that maximize the likelihood of your desired outcome.”', 15, 'ink'),
    label(36, 76, '上下文是有限资源 · 目标是提高高信号 Token 命中率', 17.5, 'ink'),

    rect(18, 120, 248, 216, {role: 'ctx', radius: 14}),
    badge(142, 154, 206, '@import / AGENTS.md', 'ctx', 16, 32),
    t(142, 198, '分层手动裁剪', 'ink', 21.5),
    note(142, 248, ['拆文件与逐层发现', '仍靠人判断给哪几份'], 'ink', 16.5, 25),
    t(142, 310, 'CC 0.2.107 · Codex 0.24', 'ctx', 14.5),

    solid(272, 228, 308, 228, 'ctx'),

    rect(314, 120, 248, 216, {role: 'agent', radius: 14}),
    badge(438, 154, 180, 'Subagent', 'agent', 17, 32),
    t(438, 198, '子任务隔离', 'ink', 21.5),
    note(438, 248, ['独立上下文窗口', '不污染主会话主线'], 'ink', 16.5, 25),
    t(438, 310, 'CC 1.0.41 · Codex 0.85', 'agent', 14.5),

    solid(568, 228, 604, 228, 'ctx'),

    rect(610, 120, 248, 216, {role: 'tool', radius: 14}),
    badge(734, 154, 206, 'Progress / Compact', 'tool', 16.5, 32),
    t(734, 198, '状态持久化与压缩', 'ink', 21.5),
    note(734, 248, ['进度文件留中间状态', 'Auto Compact 控长度'], 'ink', 16.5, 25),
    t(734, 310, 'Codex 0.40 · Auto Compact', 'tool', 14.5),

    solid(864, 228, 900, 228, 'ok'),

    rect(906, 120, 244, 216, {role: 'ok', radius: 14}),
    badge(1028, 154, 190, '记忆提纯与蒸馏', 'ok', 16.5, 32),
    t(1028, 198, '主动提纯记忆', 'ink', 21.5),
    note(1028, 248, ['复盘对话沉淀偏好', '把高信号留作长期记忆'], 'ink', 16.5, 25),
    t(1028, 310, 'Codex 0.97 · 离线复盘', 'ok', 14.5),

    rect(18, 358, 1132, 68, {role: 'ink', radius: 12}),
    t(584, 392, '从“把全部历史倒给模型” → “只给当前任务最需要的高信号信息”', 'ink', 21),
  ]);

  // p23 · Verification 轴
  const p23Html = wrap('ch09-p23', 'Verification 轴：证据闭环', [
    // 四阶段递进阶梯
    rect(18, 34, 250, 274, {role: 'gate', radius: 14}),
    badge(143, 74, 196, '① Manual Review', 'gate', 17, 32),
    t(143, 128, '人肉看输出', 'ink', 22),
    note(143, 212, ['Agent 自己说 Done', '人再看 diff 和截图', '补最后一道质量门'], 'ink', 17, 30),

    solid(274, 171, 308, 171, 'ink'),

    rect(314, 34, 250, 274, {role: 'tool', radius: 14}),
    badge(439, 74, 196, '② In-loop Checks', 'tool', 17, 32),
    t(439, 128, '检查进执行循环', 'ink', 22),
    note(439, 212, ['Tests / Lint / Rubric', '放进执行流程里', '边跑边自动校准'], 'ink', 17, 30),

    solid(570, 171, 604, 171, 'ink'),

    rect(610, 34, 250, 274, {role: 'agent', radius: 14}),
    badge(735, 74, 206, '③ Fresh Evaluator', 'agent', 17, 32),
    t(735, 128, '生成者 ≠ 评审者', 'ink', 22),
    note(735, 212, ['干净上下文里的评审', '按标准读 Artifact', '减少自我乐观偏差'], 'ink', 17, 30),

    solid(866, 171, 900, 171, 'ok'),

    rect(906, 34, 244, 274, {role: 'ok', radius: 14}),
    badge(1028, 74, 198, '④ Evidence Loop', 'ok', 17, 32),
    t(1028, 128, '证据闭环', 'ink', 22),
    note(1028, 212, ['生成 → 评审 → 修改', '交出日志与截图证据', '“完成”可复查可重跑'], 'ink', 17, 30),

    rect(18, 344, 1132, 74, {role: 'ink', radius: 12}),
    t(584, 381, '从“模型自己宣布 Done” → “独立评审与可复查的证据闭环”', 'ink', 21),
  ]);

  // =========================================================================
  // 9.2 云端调度与选型（p29, p32）
  // =========================================================================

  // p29 · Claude Routines 实证
  const p29Html = wrap('ch09-p29', 'Claude Routines 云端实证', [
    // 上排四步浓缩流
    rect(18, 10, 252, 86, {role: 'tool', radius: 12}),
    t(144, 38, '1 · Trigger', 'tool', 20),
    note(144, 70, '定时 / API / GitHub 事件', 'ink', 16),

    solid(276, 53, 308, 53, 'ink'),

    rect(314, 10, 252, 86, {role: 'ctx', radius: 12}),
    t(440, 38, '2 · Package', 'ctx', 20),
    note(440, 70, 'Prompt + Repo + 环境封装', 'ink', 16),

    solid(572, 53, 604, 53, 'ink'),

    rect(610, 10, 252, 86, {role: 'agent', radius: 12}),
    t(736, 38, '3 · Clean Run', 'agent', 20),
    note(736, 70, '独立云端会话，不混本地', 'ink', 16),

    solid(868, 53, 900, 53, 'ok'),

    rect(906, 10, 244, 86, {role: 'ok', radius: 12}),
    t(1028, 38, '4 · Evidence', 'ok', 20),
    note(1028, 70, 'Label / Comment / PR 留痕', 'ink', 16),

    // 下排三张真实截图
    shot(18, 116, 360, 252,
      'external/u2g/routines-calendar.png',
      'schedule · daily_duty 定时触发记录',
      'https://code.claude.com/docs/en/routines',
      {fit: 'contain', pos: 'center'}),

    shot(404, 116, 360, 252,
      'external/u2g/routines-issue-label-list.png',
      'label · issue_label 自动分类结果',
      'https://code.claude.com/docs/en/routines',
      {fit: 'contain', pos: 'center'}),

    shot(790, 116, 360, 252,
      'external/u2g/routines-pr-example.png',
      'auto_pr · 云端自动产出可审查 PR',
      'https://code.claude.com/docs/en/routines',
      {fit: 'contain', pos: 'center'}),

    rect(18, 382, 1132, 48, {role: 'ink', radius: 10}),
    t(584, 406, '现已更名 Cloud Scheduled Tasks · 同类范式已普及（Codex / Cursor / GitHub）· 超界交回本地', 'ink', 18),
  ]);

  // p32 · 四象限：哪类活配哪种 harness
  const p32Html = wrap('ch09-p32', '任务与 Harness 选型四象限', [
    // 坐标轴
    solid(108, 384, 108, 22, 'ink'),
    title(48, 56, '验证风险', 19, 'gate', 'middle'),
    label(48, 86, '高 ↑', 17, 'gate', 'middle'),
    label(48, 360, '低', 17, 'ok', 'middle'),

    solid(108, 384, 1140, 384, 'ink'),
    label(360, 412, '模糊（需求未定）', 18, 'ctx', 'middle'),
    title(624, 412, '任务清晰度  →', 19, 'ink', 'middle'),
    label(890, 412, '清晰（口径明确）', 18, 'ok', 'middle'),

    // 下排：低验证风险（Step 1）
    reveal(1, [
      rect(134, 206, 480, 162, {role: 'ctx', radius: 14}),
      badge(262, 240, 212, '模糊 × 低风险', 'ctx', 17, 32),
      title(384, 240, '先问清楚', 22, 'ink'),
      code(158, 286, 'grill-me / office-hours', 18, 'tool'),
      label(158, 326, ['风险不高但意图模糊：最便宜的动作是', '让 Agent 反问，把想法压成可执行判断'], 16.5, 'ink', 'start', 24),

      rect(638, 206, 480, 162, {role: 'tool', radius: 14}),
      badge(766, 240, 212, '清晰 × 低风险', 'tool', 17, 32),
      title(888, 240, '云端固定调度', 22, 'ink'),
      code(662, 286, 'Scheduled Tasks / Automations', 18, 'tool'),
      label(662, 326, ['目标清楚、风险可控且重复发生：', '每小时巡检、每天兜底，交给云端流水线'], 16.5, 'ink', 'start', 24),
    ]),

    // 上排：高验证风险（Step 2）
    reveal(2, [
      rect(134, 24, 480, 162, {role: 'gate', radius: 14}),
      badge(262, 58, 212, '模糊 × 高风险', 'gate', 17, 32),
      title(384, 58, '先规格化，再分 Phase', 21, 'ink'),
      code(158, 104, 'GSD / gstack plan pipeline', 18, 'agent'),
      label(158, 144, ['需求还不稳但错不起：先把目标、约束、', '验收标准写清楚，再拆阶段执行'], 16.5, 'ink', 'start', 24),

      rect(638, 24, 480, 162, {role: 'ok', radius: 14}),
      badge(766, 58, 212, '清晰 × 高风险', 'ok', 17, 32),
      title(888, 58, '长程执行 + 证据包', 21, 'ink'),
      code(662, 104, '/goal + 自动化证据包', 17.5, 'ok'),
      label(662, 144, ['目标明确但验证贵：让 Agent 扛长程目标', '同时靠证据包把人工审查压短'], 16.5, 'ink', 'start', 24),
    ]),
  ]);

  // =========================================================================
  // 段 5 · 走到 Goal（p33–p35）
  // =========================================================================

  // p33 · 走到 Goal 开篇
  const p33Html = wrap('ch09-p33', '走到 Goal：表面回归 Vibe', [
    ...timelineBanner(3),

    rect(18, 134, 1132, 84, {role: 'agent', radius: 14}),
    badge(170, 176, 252, '表面入口 · 看似回到 Vibe', 'agent', 18.5, 36),
    title(320, 176, '“帮我完成这个目标，达到这些验收条件”', 24, 'ink'),

    solid(584, 224, 584, 256, 'ink'),

    rect(18, 262, 1132, 158, {role: 'ink', radius: 16}),
    badge(182, 298, 276, '底层支撑 · 工程化反而更重', 'ink', 18.5, 34),

    pill(48, 336, 200, 'Skills & Tools', {role: 'tool', height: 48}),
    pill(268, 336, 206, 'Permissions', {role: 'gate', height: 48}),
    pill(494, 336, 200, 'Subagents', {role: 'agent', height: 48}),
    pill(714, 336, 200, 'Context Mgmt', {role: 'ctx', height: 48}),
    pill(934, 336, 188, 'Verify Loop', {role: 'ok', height: 48}),
  ]);

  // p34 · /goal 双端对比
  const p34Html = wrap('ch09-p34', '/goal 双端产品入口', [
    // 左：Codex
    rect(18, 10, 550, 326, {role: 'agent', radius: 14}),
    badge(164, 42, 256, 'Codex 0.128.0', 'agent', 16, 32),
    title(314, 42, 'Objective Loop', 20, 'ink'),
    label(36, 78, '/goal <objective>：交出目标，自动拆动作、循环推进、持续收尾', 16, 'ink'),
    shot(34, 102, 518, 218,
      'external/u2g/goal_codex.png',
      'Codex 0.128.0 · /goal &lt;objective&gt;',
      'https://developers.openai.com/codex/changelog/',
      {fit: 'contain', pos: 'center'}),

    // 右：Claude Code
    rect(600, 10, 550, 326, {role: 'ok', radius: 14}),
    badge(756, 42, 276, 'Claude Code 2.1.139', 'ok', 16, 32),
    title(916, 42, 'Exit Condition', 20, 'ink'),
    label(618, 78, '/goal：把 task completion criteria 显式写成命令，直说何为完成', 16, 'ink'),
    shot(616, 102, 518, 218,
      'external/u2g/goal_claude.png',
      'Claude Code 2.1.139 · /goal task completion criteria',
      'https://code.claude.com/docs/en/changelog',
      {fit: 'contain', pos: 'center'}),

    reveal(1, [
      rect(18, 352, 1132, 76, {role: 'ink', radius: 12}),
      t(584, 380, '共同信号：产品入口围绕“目标”与“完成条件”重设计', 'ink', 20.5),
      note(584, 410, '不是替代 AGENTS.md / Skills / 权限 / Subagents，而是把它们收进同一个目标入口', 'ctx', 17),
    ]),
  ]);

  // p35 · 产品内建也会引入新失败模态（衔接 9.3）
  const p35Html = wrap('ch09-p35', '产品内建的新失败模态', [
    badge(284, 30, 532, '活教材 · Anthropic Quality Post-mortem', 'gate', 17.5, 36),

    rect(18, 70, 548, 174, {role: 'gate', radius: 14}),
    badge(128, 108, 176, '失败模态 ①', 'gate', 18, 34),
    title(232, 108, 'Reasoning Effort 改默认', 22, 'ink'),
    label(42, 166, ['产品默认推理强度静默调整，用户未必感知，', '但复杂任务的输出质量出现不易察觉的退化'], 18, 'ink', 'start', 28),

    rect(602, 70, 548, 174, {role: 'gate', radius: 14}),
    badge(712, 108, 176, '失败模态 ②', 'gate', 18, 34),
    title(816, 108, 'Thinking-history 清理 Bug', 22, 'ink'),
    label(626, 166, ['长会话历史被错误压缩或清理，', '导致 Agent 在长程任务中丢失关键上下文'], 18, 'ink', 'start', 28),

    reveal(1, [
      rect(18, 272, 1132, 152, {role: 'ink', radius: 14}),
      badge(136, 310, 190, '上半场收束', 'ink', 18, 34),
      title(252, 310, 'Harness 接走得越多，反向出错的隐蔽成本也越高', 22, 'gate'),
      label(44, 360, '上半场：Vibe → SDD → Harness → Goal（先建系统）', 18.5, 'ink'),
      label(44, 396, '下半年：系统跑起来后，转向验证与做减法 →', 18.5, 'agent'),
    ]),
  ]);

  // =========================================================================
  // 段 6 · 9.3 下半年：重审与做减法（p36–p39，6 页：拐点 + 三轴下半场各 1 页 + 分层 + 收束）
  // =========================================================================

  // p36 · 拐点：Harness 是有生命周期的活系统
  const p36Html = wrap('ch09-p36', '拐点：Harness 是有生命周期的活系统', [
    rect(18, 42, 512, 356, {role: 'ctx', radius: 16}),
    badge(176, 94, 240, '上半场的默认假设', 'ctx', 18.5, 36),
    title(48, 168, '把 Harness 当成一次性装修', 24, 'ink'),
    label(48, 232, ['搭完 AGENTS.md、Skills、工作流', '就默认能长期稳定运行'], 18.5, 'ink', 'start', 32),
    label(48, 342, '默认前提：模型能力边界相对静止', 17, 'ctx'),

    solid(544, 220, 624, 220, 'ink'),

    rect(638, 42, 512, 356, {role: 'agent', radius: 16}),
    badge(796, 94, 240, '下半场的新现实', 'agent', 18.5, 36),
    title(668, 168, '旧脚手架会变成新束缚', 24, 'agent'),
    label(668, 232, ['· 第 8 课换 Kimi 后，第 6 轮兜底 18 次 → 1 次', '· Boris：从一步步写死，转向只给高层目标'], 18.5, 'ink', 'start', 34),
    label(668, 342, '模型跨门槛后，外围系统必须跟着演化', 17, 'agent'),
  ]);

  // p37 · Skill 轴下半场：实测去留与收窄触发（呼应 9.2 p21）
  const p37Html = wrap('ch09-p37', 'Skill 轴：实测去留与收窄触发', [
    // 上左：gstack 360 次对照实验删 /investigate
    rect(18, 10, 688, 222, {role: 'gate', radius: 16}),
    badge(204, 44, 320, '① 实测决定去留 · gstack 360 次对照', 'gate', 17.5, 34),
    label(382, 44, '18 个真实 Bug × 20 次尝试', 17, 'ink'),

    rect(42, 76, 306, 134, {role: 'ctx', clean: true, radius: 12}),
    t(195, 112, '50.0% vs 47.2%', 'ink', 24),
    note(195, 166, ['强制 /investigate vs 普通提示', '95% 置信区间跨零，未见提升'], 'ctx', 17, 25),

    rect(374, 76, 308, 134, {role: 'gate', clean: true, radius: 12}),
    t(528, 112, '$0.86 → $1.24', 'gate', 24),
    note(528, 166, ['每次成功修复贵约 43%', '团队果断删掉 /investigate'], 'gate', 17, 25),

    // 上右：保留实测有效的 /review
    rect(730, 10, 420, 222, {role: 'ok', radius: 16}),
    badge(866, 44, 224, '同套评测 · 留优去劣', 'ok', 17.5, 34),
    title(756, 100, '精简保留有效的 /review', 22.5, 'ok'),
    label(756, 164, ['同一套评测下，精简后的 /review', '在留出样本上确实改善交付质量', '去留不凭感觉，凭对照数据'], 17, 'ink', 'start', 26),

    // Step 2：留下来的能力也要收窄触发条件
    reveal(1, [
      rect(18, 250, 1132, 178, {role: 'tool', radius: 16}),
      badge(176, 284, 268, '② 留下后收窄触发条件', 'tool', 17.5, 34),
      label(328, 284, '流程本身有用，但触发太宽同样既慢又费钱 · 以 JSON Diff 浏览器验收为例', 17.5, 'ink'),

      rect(42, 314, 252, 42, {role: 'ctx', clean: true, radius: 10}),
      label(60, 335, '只改一行说明文档', 17.5, 'ctx'),
      solid(302, 335, 346, 335, 'ctx'),
      rect(354, 314, 214, 42, {role: 'ctx', dash: true, radius: 10}),
      t(461, 335, '跳过浏览器验收', 'ctx', 18),

      rect(42, 368, 252, 42, {role: 'tool', clean: true, radius: 10}),
      label(60, 389, '改了对比页交互逻辑', 17.5, 'tool'),
      solid(302, 389, 346, 389, 'tool'),
      rect(354, 368, 214, 42, {role: 'ok', radius: 10}),
      t(461, 389, '✓ 触发验收脚本', 'ok', 18),

      solid(576, 389, 616, 389, 'tool'),
      paper(626, 318, 492, 92, {role: 'tool', stack: 2}),
      title(650, 346, '保留项目特有的边界用例与确定性脚本', 19.5, 'tool'),
      label(650, 384, '如首次输错 vs 先比成功再输错的校验脚本', 17.5, 'ink'),
    ]),
  ]);

  // p37a · Context 轴下半场：按范围放置与团队共享（呼应 9.2 p22）
  const p37aHtml = wrap('ch09-p37a', 'Context 轴：按范围放置与团队共享', [
    // 左栏：局部约定下沉到对应目录，避免根目录膨胀污染
    rect(18, 10, 552, 346, {role: 'ctx', radius: 16}),
    badge(190, 44, 296, '① 局部约定 · 按目录就近放置', 'ctx', 17.5, 34),

    rect(42, 76, 504, 114, {role: 'gate', clean: true, radius: 12}),
    paper(54, 92, 196, 82, {role: 'gate'}),
    title(70, 118, '根目录全局指令', 18, 'gate'),
    label(70, 150, '“一律用认证函数”', 17, 'ink'),
    solid(258, 120, 290, 108, 'gate'),
    solid(258, 146, 290, 158, 'gate'),
    rect(298, 90, 234, 38, {role: 'gate', dash: true, radius: 8}),
    label(312, 109, '改账单 → 绕去看认证', 17, 'gate'),
    rect(298, 140, 234, 38, {role: 'gate', dash: true, radius: 8}),
    label(312, 159, '改搜索 → 塞入无关噪音', 17, 'gate'),

    folder(42, 206, 240, 128, {role: 'ctx'}),
    code(60, 254, '/ 根目录', 17.5, 'ctx'),
    label(60, 296, ['只放全局硬约束', '公共命令与安全红线'], 17, 'ink', 'start', 24),

    folder(302, 206, 244, 128, {role: 'ok'}),
    code(320, 254, 'auth/ 认证目录', 17.5, 'ok'),
    label(320, 296, ['放认证辅助函数约定', '进该目录才按需读取'], 17, 'ink', 'start', 24),

    // Step 2：右栏团队共享 + 底部收束条
    reveal(1, [
      rect(598, 10, 552, 346, {role: 'agent', radius: 16}),
      badge(774, 44, 304, '② 全局共识 · 跨人与 Agent 共享', 'agent', 17.5, 34),

      paper(674, 86, 392, 102, {role: 'agent', stack: 2}),
      t(870, 118, '统一的需求、任务记录与验收标准', 'agent', 20),
      note(870, 156, '如 Cursor 多人项目 · 走出单人本地会话', 'ink', 17),

      solid(790, 196, 742, 232, 'tool'),
      solid(950, 196, 998, 232, 'ok'),

      rect(622, 238, 240, 96, {role: 'tool', clean: true, radius: 12}),
      t(742, 268, '开发成员 + Agent', 'tool', 19.5),
      note(742, 304, '按最新共识实现功能', 'ink', 17),

      rect(886, 238, 240, 96, {role: 'ok', clean: true, radius: 12}),
      t(1006, 268, '测试成员 + Agent', 'ok', 19.5),
      note(1006, 304, '对齐同套标准验收防撞车', 'ink', 17),

      rect(18, 372, 1132, 58, {role: 'ink', radius: 12}),
      t(584, 401, '指令放在哪，取决于谁需要看到它：模块私有的下沉进目录，全队对齐的上升归共享', 'ink', 19.5),
    ]),
  ]);

  // p37b · Verification 轴下半场：审查护栏与自动回归（呼应 9.2 p23）
  const p37bHtml = wrap('ch09-p37b', 'Verification 轴：审查护栏与自动回归', [
    // 上左：Anthropic 一夜 50+ 轮审改死循环与原因
    rect(18, 10, 576, 224, {role: 'gate', radius: 16}),
    badge(204, 44, 324, 'Anthropic 复盘 · 一夜审改 50+ 轮', 'gate', 17.5, 34),

    rect(42, 78, 210, 68, {role: 'agent', clean: true, radius: 12}),
    t(147, 102, '写代码 Agent', 'agent', 19.5),
    note(147, 128, '修掉一处 · 提交改动', 'ink', 17),

    solid(258, 98, 344, 98, 'agent'),
    solid(344, 126, 258, 126, 'gate'),

    rect(352, 78, 218, 68, {role: 'gate', clean: true, radius: 12}),
    t(461, 102, '审查 Agent', 'gate', 19.5),
    note(461, 128, '从头全量重扫一遍', 'ink', 17),

    rect(42, 162, 528, 52, {role: 'ctx', clean: true, radius: 10}),
    t(306, 188, '约 59% 被指出的问题在首轮就已存在 · 反复翻旧账', 'gate', 17.5),

    solid(604, 122, 640, 122, 'ok'),

    // 上右：两道审查停止护栏
    rect(650, 10, 500, 224, {role: 'ok', radius: 16}),
    badge(802, 44, 256, '工程改法 · 给审查加停止护栏', 'ok', 17.5, 34),

    rect(674, 74, 452, 62, {role: 'ok', clean: true, radius: 10}),
    title(692, 95, '① 控轮数：满 3 轮提醒作者重审整体方案', 19, 'ok'),
    label(692, 119, '不在错误方案上无限修修补补', 17, 'ctx'),

    rect(674, 148, 452, 66, {role: 'ok', clean: true, radius: 10}),
    title(692, 170, '② 控范围：后续复查只看新增改动', 19, 'ok'),
    label(692, 196, '最终能否合并，仍以验收标准是否满足为准', 17, 'ink'),

    // Step 2：OpenAI Afterlight 从静态证据包升级到 CI 自动回归
    reveal(1, [
      rect(18, 252, 1132, 178, {role: 'tool', radius: 16}),
      badge(208, 286, 332, 'OpenAI Afterlight · 沉淀自动化回归', 'tool', 17.5, 34),
      label(392, 286, '一次性证据包只能看清这一次；已修好的故障要靠回归测试守住每一次', 17.5, 'ink'),

      rect(42, 318, 326, 94, {role: 'gate', clean: true, radius: 12}),
      title(62, 346, '① 真实故障：穿过门口闪一下', 19, 'gate'),
      label(62, 382, '单张静态截图很难拍到跨帧闪烁', 17, 'ink'),

      solid(376, 365, 412, 365, 'tool'),

      rect(420, 318, 342, 94, {role: 'tool', clean: true, radius: 12}),
      title(440, 346, '② 固化动作：写成浏览器测试', 19, 'tool'),
      label(440, 382, '把穿门检查接进 CI，每次提交必跑', 17, 'ink'),

      solid(770, 365, 806, 365, 'ok'),

      rect(814, 318, 312, 94, {role: 'ok', clean: true, radius: 12}),
      title(834, 346, '③ 持续兜底：新房间再次抓错', 19, 'ok'),
      label(834, 382, '同类闪烁复发时自动拦截', 17, 'ink'),
    ]),
  ]);

  // p38 · 分层：哪些东西会变薄，哪些东西不会变
  const p38Html = wrap('ch09-p38', '分层：哪些会变薄，哪些不会变', [
    // 左：会变薄的一层
    rect(18, 32, 546, 376, {role: 'gate', radius: 16}),
    badge(194, 84, 276, '越薄、越短命的一层', 'gate', 18.5, 38),
    title(48, 152, '教模型“一步步怎么做”', 25, 'gate'),
    label(48, 214, [
      '· 针对旧模型短板的临时补丁',
      '· 写死每一步的微操提示词',
      '· 靠文字叮嘱维持的软约束',
    ], 19, 'ink', 'start', 38),
    rect(48, 336, 486, 48, {role: 'ctx', clean: true, radius: 10}),
    t(291, 360, '模型越强，这一层越会被底座与产品消化', 'gate', 17.5),

    // 右：永远不变的一层
    rect(604, 32, 546, 376, {role: 'ok', radius: 16}),
    badge(780, 84, 276, '越重、越长期的一层', 'ok', 18.5, 38),
    title(634, 152, '定义目标、锁死边界与验证', 25, 'ok'),
    label(634, 214, [
      '· 清晰的产品意图与业务边界',
      '· 权限、Hook、CI 等确定性工程红线',
      '· 独立可信的端到端验证闭环',
    ], 19, 'ink', 'start', 38),
    rect(634, 336, 486, 48, {role: 'ctx', clean: true, radius: 10}),
    t(877, 360, '任何时候都要留在工程机制里，不能省', 'ok', 17.5),
  ]);

  // p39 · 收束：建系统与做减法，本质是同一件事
  const p39Html = wrap('ch09-p39', '建系统与做减法，本质是同一件事', [
    rect(18, 46, 336, 224, {role: 'ctx', radius: 16}),
    badge(186, 94, 210, '阶段 ① · 早期', 'ctx', 18, 36),
    t(186, 166, '替模型补短板', 'ink', 26),
    note(186, 226, '手写长 Prompt · 人工盯每一步', 'ctx', 17.5),

    solid(364, 158, 406, 158, 'ink'),

    rect(416, 46, 336, 224, {role: 'agent', radius: 16}),
    badge(584, 94, 210, '阶段 ② · 上半场', 'agent', 18, 36),
    t(584, 166, '给系统搭脚手架', 'agent', 26),
    note(584, 226, 'SDD · 三轴工程化 · Routines · /goal', 'ink', 17.5),

    solid(762, 158, 804, 158, 'ok'),

    rect(814, 46, 336, 224, {role: 'ok', radius: 16}),
    badge(982, 94, 210, '阶段 ③ · 下半场', 'ok', 18, 36),
    t(982, 166, '角色继续上移', 'ok', 26),
    note(982, 226, '定义目标 · 守住边界 · 持续演化系统', 'ink', 17.5),

    rect(18, 314, 1132, 92, {role: 'ink', radius: 14}),
    t(584, 360, '上半场把能力接进来，下半场把过时约束减出去 —— 围绕的始终是人与 Agent 的边界', 'ink', 20.5),
  ]);


  // =========================================================================
  // p46 · 9.4 日常排错四问（三轴诊断 + 旧规则/Skill 过时排查）
  // =========================================================================
  const p46Html = wrap('ch09-p46', '日常排错四问', [
    // ① Context
    rect(18, 12, 552, 146, {role: 'ctx', radius: 14}),
    badge(142, 46, 200, '① Context 轴', 'ctx', 17, 32),
    title(42, 86, '它看到了什么？', 22, 'ctx'),
    label(42, 124, ['该读的文件与契约读到了吗？', '长会话有没有被噪音或压缩洗掉？'], 16.5, 'ink', 'start', 24),

    // ② Skill
    rect(598, 12, 552, 146, {role: 'agent', radius: 14}),
    badge(712, 46, 180, '② Skill 轴', 'agent', 17, 32),
    title(622, 86, '它能调什么？', 22, 'agent'),
    label(622, 124, ['需要的工具、命令、权限配齐了吗？', '还是全堆进提示让模型自己猜？'], 16.5, 'ink', 'start', 24),

    // ③ Verification
    rect(18, 178, 552, 146, {role: 'ok', radius: 14}),
    badge(156, 212, 228, '③ Verification 轴', 'ok', 17, 32),
    title(42, 252, '谁在判定完成？', 22, 'ok'),
    label(42, 290, ['有没有独立测试、回归或证据包？', '还是放任初稿自己宣布 Done？'], 16.5, 'ink', 'start', 24),

    // ④ Drift（Step 2 露出：下半年新增的动态维护排查视角）
    reveal(1, [
      rect(598, 178, 552, 146, {role: 'gate', radius: 14}),
      badge(744, 212, 244, '④ Drift · 过时排查', 'gate', 17, 32),
      title(622, 252, '旧规则 / Skill 过时了吗？', 22, 'gate'),
      label(622, 290, ['模型升级后，有没有旧补丁在帮倒忙？', '有没有 Skill 只加成本、实测不提分？'], 16.5, 'ink', 'start', 24),

      rect(18, 346, 1132, 76, {role: 'ink', radius: 14}),
      t(584, 384, 'Agent 跑偏时别急着重写长 Prompt，先按这四问定位卡在哪一层', 'ink', 21),
    ]),
  ]);

  // =========================================================================
  // p47 · 9.4 持续关注：一手信息源清单（8 位一线个人 + 7 家模型与工具团队）
  // =========================================================================
  const p47Html = wrap('ch09-p47', '持续关注：一手信息源清单', [
    // 左栏：8 位个人
    rect(18, 12, 552, 314, {role: 'agent', radius: 14}),
    badge(176, 48, 268, '8 位一线开发者 / 个人', 'agent', 17.5, 34),
    code(44, 96, '@bcherny · @karpathy · @trq212 · @garrytan', 16.5, 'ink'),
    code(44, 130, '@steipete · @simonw · @HiTw93 · @dotey', 16.5, 'ink'),
    label(44, 178, '看什么：', 18, 'agent'),
    label(44, 244, ['· 复杂项目怎么起步、多任务并行怎么评估效率', '· 真实故障怎样沉淀成回归测试', '· 日常开发里 Claude / Codex 的实际取舍'], 17, 'ink', 'start', 30),

    // 右栏：7 家公司与团队
    rect(598, 12, 552, 314, {role: 'tool', radius: 14}),
    badge(756, 48, 268, '7 家模型与工具团队', 'tool', 17.5, 34),
    code(624, 96, '@AnthropicAI · @OpenAI · @cursor', 16.5, 'ink'),
    code(624, 130, '@GoogleDeepMind · @Kimi_Moonshot · @MiniMax_AI · @Zai_org', 14.5, 'ink'),
    label(624, 178, '看什么：', 18, 'tool'),
    label(624, 244, ['· 模型门槛与官方最佳实践重审', '· 产品更新日志（自动续跑、团队共享上下文等）', '· 官方工程复盘与跨 Harness 实测数据'], 17, 'ink', 'start', 30),

    // Step 2：怎么看才不焦虑
    reveal(1, [
      rect(18, 346, 1132, 76, {role: 'ink', radius: 14}),
      t(584, 374, '别刷“新工具焦虑”：带着自己项目里的具体问题去看一手复盘与更新日志', 'ink', 20),
      note(584, 404, '完整 15 个 X 关注清单与选读链接见课程仓库课后资料（ch09-x-follow-list.md）', 'ctx', 16),
    ]),
  ]);

  // =========================================================================
  // p47a · 9.4 同一件事能做得更快，自己学会了吗？
  const p47aHtml = wrap('ch09-p47a', 'AI 是加速器，哪些事能做得更快？', [
    rect(18, 6, 552, 134, {role: 'agent', radius: 14}),
    title(42, 36, '并行试方案', 24, 'agent'),
    label(42, 77, '用不同的 Git 工作树试两种改法，按同一标准验收', 19),
    label(42, 113, 'Orca · Qoder', 18, 'ctx'),

    rect(598, 6, 552, 134, {role: 'tool', radius: 14}),
    title(622, 36, '从聊天里接任务', 24, 'tool'),
    label(622, 77, '在群里收到反馈，先请 Agent 整理复现步骤', 19),
    label(622, 113, '飞书 CodeM · QoderWork · Slack', 18, 'ctx'),

    rect(18, 156, 552, 134, {role: 'ctx', radius: 14}),
    title(42, 186, '在后台跑检查', 24, 'ctx'),
    label(42, 227, '让测试先跑起来，回来再看失败记录', 19),
    label(42, 263, 'OpenAI dots · 定时任务 · Stripe Minions', 18, 'ctx'),

    rect(598, 156, 552, 134, {role: 'ok', radius: 14}),
    title(622, 186, '对着界面改', 24, 'ok'),
    label(622, 227, '指出哪里不对，把共用的检查写进 AGENTS.md', 19),
    label(622, 263, 'Skydive · TraeWork', 18, 'ctx'),

    reveal(1, [
      rect(18, 308, 1132, 76, {role: 'ink', radius: 14}),
      t(584, 346, 'AI 帮我更快做完了项目。那我自己呢，学会了吗？', 'ink', 26),
    ]),
  ], 398);

  // p48 · 9.4 三件作品对应三次判断，最后把视线移到拿笔的人。
  const homepageIcon = `
    <rect x="-56" y="-36" width="112" height="72" rx="4" fill="#fffdf5"/>
    <path d="M-56 -21H56"/>
    <path d="M-47 -28h.1 M-37 -28h.1 M-27 -28h.1" stroke-width="5"/>
    <circle cx="-30" cy="-2" r="9" fill="#ffda8f"/>
    <path d="M-46 23Q-43 9 -30 10Q-16 10 -14 23Z M-2 -6H37M-2 3H24"/>
    <rect x="-2" y="14" width="19" height="11" rx="1" fill="#91d4ca"/>
    <rect x="23" y="14" width="19" height="11" rx="1" fill="#ffda8f"/>`;
  const diffIcon = `
    <path d="M0 -25V-12M-32 1V-12H32V1M-32 4V16H-53V28M-32 16H-11V28M32 4V16H53V28M32 16H11V28"/>
    <g fill="#e9f3f1">
      <rect x="-10" y="-36" width="20" height="12" rx="2" fill="#fffdf5"/>
      <rect x="-42" y="-5" width="20" height="12" rx="2" fill="#91d4ca"/>
      <rect x="22" y="-5" width="20" height="12" rx="2" fill="#ffbb9c"/>
      <rect x="-63" y="26" width="20" height="12" rx="2" fill="#91d4ca"/>
      <rect x="-21" y="26" width="20" height="12" rx="2"/>
      <rect x="1" y="26" width="20" height="12" rx="2"/>
      <rect x="43" y="26" width="20" height="12" rx="2" fill="#ffbb9c"/>
    </g>`;
  const gripperIcon = `
    <rect x="-58" y="30" width="51" height="8" rx="4" fill="#e9f3f1"/>
    <path d="M-44 29L-50 -2L-36 -2L-26 29Z M-46 -10L-13 -39L-4 -30L-37 3Z M-8 -40L31 -26L29 -15L-12 -28Z"/>
    <circle cx="-43" cy="-3" r="9" fill="#ffda8f"/><circle cx="-43" cy="-3" r="2"/>
    <circle cx="-9" cy="-34" r="8" fill="#ffda8f"/><circle cx="-9" cy="-34" r="2"/>
    <rect x="20" y="-28" width="18" height="16" rx="4" fill="#e9f3f1"/>
    <path d="M29 -11V-5M20 9L15 4L23 -5H35L43 4L38 9"/>
    <rect x="5" y="30" width="50" height="8" rx="4" fill="#91d4ca"/>
    <rect x="5" y="22" width="50" height="8" rx="4" fill="#91d4ca"/>`;

  const projectQuestion = (x, icon, name, ability, question) => [
    rect(x - 179, 8, 358, 320, {role: 'ink', radius: 16}),
    `<g transform="translate(${x} 73)" stroke="#243042" stroke-linecap="round" stroke-linejoin="round" fill="none" stroke-width="2.55">${icon}</g>`,
    t(x, 151, name, 'ink', 27),
    note(x, 183, ability, 'ctx', 19),
    note(x, 249, question, 'ink', 21, 31),
  ];

  const p48Html = wrap('ch09-p48', '做完三个项目，我能讲清自己的判断吗？', [
    projectQuestion(198, homepageIcon, '个人主页', '讲清需求',
      ['参考别人的主页换风格，', '哪些可以改，', '哪些一定要保留？']),
    projectQuestion(584, diffIcon, 'JSON Diff', '验证结果',
      ['第一次就输错，', '成功比较后再输错，', '为什么两种情况都要测？']),
    projectQuestion(970, gripperIcon, '数据集检索助手', '维护 Harness',
      ['换了模型以后，', '最后一轮强制收尾的规则，', '怎么判断能不能删？']),
    t(584, 382, '“请根据这三个项目的记录来考考我。先听我讲，再指出我漏掉了什么。”', 'agent', 26),
  ]) + `
    <div class="ch09-growth" data-reveal="1">
      <h3>聊了这么多 AI，咱们也聊聊自己</h3>
      <img src="assets/learning-with-ai.jpg" width="1983" height="793"
        alt="个人主页、JSON 差异图和机械臂摆在桌上。AI 指着笔记，学员笔下的线延伸到与同事讨论的白板和骑车的小路。">
    </div>`;

  // =========================================================================
  // 整课元信息与统一场景注册（9.1 5 页 + 9.2 11 页 + 9.3 6 页 + 9.4 4 页，共 26 页）
  // =========================================================================
  window.lesson = {
    chapter: '第 9 课 · 从 Prompt 到 Harness：先建系统，再靠验证做减法',
    section: '9',
    segments: [
      {label: '9.1 开篇定调', seconds: 5},
      {label: '9.2 上半年：先建系统', seconds: 8},
      {label: '9.2 走到 Goal', seconds: 3},
      {label: '9.3 下半年：重审与做减法', seconds: 6},
      {label: '9.4 统一收尾', seconds: 4},
    ],
    scenes: [
      {
        id: 'p01',
        code: '9.1-ppt-1',
        storyId: 'Slide 01',
        screenType: 'PPT',
        segment: '9.1 开篇定调',
        title: '2026 全年演进总览',
        lead: '',
        steps: [
          '展开第 9 课全年时间线与上下半场主线',
        ],
        html: p01Html,
        script: [
          '前八课我们用三个项目，走完了 Prompt、Vibe、SDD 和 Harness。第 9 课是收官课，我们从 2025 年底到今天这个时间点，看看 Coding Agent 经历了哪些发展阶段，以及对我们开发有什么影响。\n\n整节课分两部分：上半年主要是给 Coding Agent 搭建系统；下半年开始，社区更倾向于给搭建好的系统做减法，明确人和 Agent 的责任边界，把注意力放回人更应该关注的地方。',
        ],
        closing: '',
        refs: [],
      },
      {
        id: 'p01a',
        code: '9.1-ppt-1a',
        storyId: 'Slide 01a',
        screenType: 'PPT',
        segment: '9.1 开篇定调',
        title: 'Coding Agent 也是 Agent 产品',
        lead: '',
        steps: [
          '展示模型基座与两层 Harness（产品自带 / 开发者自建）',
        ],
        html: p01aHtml,
        script: [
          'Coding Agent 本质上也是 Agent 产品，就像我们前面搭的数据检索 Agent 一样，只不过用户是开发者、场景是写代码。\n\n它的效果由模型基座和两层 Harness 共同决定：一层是产品自带的，随着 Codex、Claude Code 版本迭代会越来越强；另一层是我们自己为项目搭的，比如 AGENTS.md 和 Skills。\n\n因为底座模型和产品自带的 Harness 一直在变，我们自己搭的 Harness 也得跟着调整。每次大版本更新或新模型发布，社区都在讨论新的最佳实践，原因就在这儿。所以我们这节课教的是当下相对可靠的做法，课后大家也要持续关注社区的变化。',
        ],
        closing: '',
        refs: [],
      },
      {
        id: 'p02',
        code: '9.1-ppt-2',
        storyId: 'Slide 02',
        screenType: 'PPT',
        segment: '9.1 开篇定调',
        title: '第 8 课两维实测对照',
        lead: '',
        steps: [
          '固定 MiniMax-M4 high，从 M1 改到 M4',
          '固定 M3 换 Kimi K3.1 Pro low，第 6 轮收口 18 次 → 1 次',
        ],
        html: p02Html,
        script: [
          '以我们上节课做的产品为例。M1 版本测同一批 34 道题只对了 16 道，到 M4 版本，底座模型还是 MiniMax 没换，准确率就已经到了 30 道。模型不变时，光改外围 Harness 就能大幅拉高交付质量。',
          '模型基座也很重要。同样这 34 题，固定 M3 版本换到 Kimi K3.1 Pro low 之后，整题通过从 29 提到 31，轮次也明显减少，准确率提升的同时速度也快了不少。之前针对 MiniMax 加的“第 6 轮强制结束”机制，在 Kimi 这里就基本用不上了。随着模型能力提升，原来的一些限制就可以考虑去掉。',
        ],
        closing: '',
        refs: [],
      },
      {
        id: 'p03',
        code: '9.1-ppt-3',
        storyId: 'Slide 03–05',
        screenType: 'PPT',
        segment: '9.1 开篇定调',
        title: '社区信号与工程瓶颈移位',
        lead: '',
        steps: [
          '展示 Karpathy 与 Boris Cherny 的 X 原帖',
        ],
        html: p03Html,
        script: [
          'Karpathy 去年 12 月发过一条帖子，说自己作为程序员从来没有觉得这么落后过，手写代码越来越少，更多是在把各种工具串起来。\n\n今年 12 月 Claude Code 的创建者 Boris Cherny 也分享了自己的变化：以前用老模型时，得一步步写清楚、紧盯着进度；现在模型变强了，只给一个高层目标就行，不再把步骤写死。',
        ],
        closing: '',
        refs: [
          {kind: 'live', group: '一手原帖', text: 'Andrej Karpathy · X 原帖 (2025-12-27)', url: 'https://x.com/karpathy/status/2004607146781278521'},
          {kind: 'live', group: '一手原帖', text: 'Boris Cherny · X 原帖 6/ not too prescriptive (2026-12-24)', url: 'https://x.com/bcherny/status/2135821793848156191'},
        ],
      },
      {
        id: 'p03a',
        code: '9.1-ppt-4',
        storyId: 'Transition',
        screenType: 'PPT',
        segment: '9.1 开篇定调',
        title: '下面分两段看全年演进',
        lead: '',
        steps: ['引出 9.2 上半年建系统与 9.3 下半年做减法'],
        html: p03aHtml,
        script: [
          '前八课我们一直用 Codex 做项目实操；收官课我们把视野放到整个 Coding Agent 生态，对照 Claude Code 和 Codex 的版本演进，分两段拆这一年的变化：9.2 先看上半年，工具和社区怎么一步步把系统建起来；9.3 再看下半年，系统跑起来之后怎么重审和做减法。',
        ],
        closing: '',
        refs: [],
      },
      {
        id: 'p15',
        code: '9.2-ppt-1',
        storyId: 'U2G-P15',
        screenType: 'PPT',
        segment: '9.2 上半年：先建系统',
        title: '产品承认 Artifact 一等地位',
        lead: 'Claude Code 与 Codex 的四组关键节点合在一起，都在为 Spec、Workflow、State、Context 留出产品接口。',
        steps: [
          '对照 Claude Code 与 Codex 的四个核心产品节点',
          '收束口径：产品开始承认持久化产物（Artifact）是 Coding Agent 的关键接口',
        ],
        html: p15Html,
        script: [
          '上半年，先看工具帮我们解决了什么问题。还记得 JSON Diff 吗？咱们比成功过一次，接着把右边的 JSON 改错了。页面得报错，还要保留原来的图，标上“上次有效结果”。可要是第一次就输错了呢？这时候只有报错，哪来的上一次？\n\n用 Vibe Coding 做这个功能，漏了第二种情况，在对话里补一句就行。可明天换个人接手，他去哪儿找这句话？\n\n看看 Claude Code 和 Codex 提供的这几样工具。用 Plan Mode 先列计划，动手前就能看出有没有漏掉第一次输错的情况。配好 Hooks，改完代码就能自动跑检查。还可以让子 Agent 单独去查测试，看看两种情况都测了没有。哪一项还没做完，打开任务清单就能看到。',
          '现在把这两种情况写进规格，把检查步骤写成脚本，再把没测完的那一项记进进度文件。明天换个会话，Agent 读完就知道按什么标准验收、从哪儿接着做。\n\n规格、脚本、进度文件，都是能留下来反复用的产物，也就是 Artifact。我们从 Vibe Coding 走到 SDD，关键的一步就是把对话里补的那句话，变成一条随时能核对的规格。',
        ],
        refs: [
          {kind: 'live', group: '官方更新', text: 'OpenAI Codex Releases (GitHub)', url: 'https://github.com/openai/codex/releases'},
          {kind: 'live', group: '官方更新', text: 'Claude Code Changelog', url: 'https://code.claude.com/docs/en/changelog'},
        ],
      },
      {
        id: 'p16',
        code: '9.2-ppt-2',
        storyId: 'U2G-P16',
        screenType: 'PPT',
        segment: '9.2 上半年：先建系统',
        title: '社区 SDD 方法论收敛',
        lead: '社区三条流派先证明 Vibe 不够，产品再把最稳定通用的部分吸收进去。',
        steps: [
          '对照三类社区 SDD 生态的关注对象与证明结论',
          '收束社区探路与产品收敛的共同逻辑',
        ],
        html: p16Html,
        script: [
          '这件事不只发生在产品里，社区探路其实更早、更激进。\n\n看表里三类流派：Spec-Kit、OpenSpec、BMAD 聚焦需求规格和决策文档；GSD、gstack 把阶段、计划、状态和验收打包成可复用的工作流；Superpowers、skills 则把 TDD 和 review 做成硬性质量门——不通过检查，agent 就不能往下走。',
          '这些工具形态各异，共同点只有一句：先把意图写成结构，再让 agent 执行结构。\n\n社区先跑通了“光靠 vibe 不够，必须有规格和流程”，产品再把其中最稳定、最通用的部分收进去。',
        ],
      },
      {
        id: 'p20',
        code: '9.2-ppt-3',
        storyId: 'Slide 20',
        screenType: 'PPT',
        segment: '9.2 上半年：先建系统',
        title: '把 Harness 拆成三条演进轴',
        lead: '承接第 7–8 课的运行模块视角，将 Coding Agent 的外围演进收拢为 Skill、Context、Verification 三条轴。',
        steps: ['展示第 7–8 课四块运行模块到本课三条能力轴的映射'],
        html: p20Html,
        script: [
          '规格和工作流立住之后，接下来就是把整个 Harness 工程化。怎么拆解 Coding Agent 的外围系统？其实跟我们第 7、8 课造产品时的四块是完全对得上的。\n\n第 8 课里我们按运行模块拆了受控工具、上下文工程、运行控制和运行记录与评测；站在使用 Coding Agent 的演进视角，权限、沙箱和轮数这些运行控制沉在底层做硬底线，剩下的演进主线收拢为三条能力轴：\n\n第一条 Skill 轴，对应工具和能力封装，问的是“它能调什么”；第二条 Context 轴，对应上下文工程，问的是“它看到了什么”；第三条 Verification 轴，对应停止条件和评测闭环，问的是“谁在判定完成”。下面我们一条一条拆。',
        ],
      },
      {
        id: 'p21',
        code: '9.2-ppt-4',
        storyId: 'U2G-P21',
        screenType: 'PPT',
        segment: '9.2 上半年：先建系统',
        title: 'Skill 轴：能力封装与调度',
        lead: '从 MCP 全量暴露到 Skills 按需加载，再到 Routines 的周期调度。',
        steps: [
          '沿 MCP → Claude Skills → Codex Skills → Routines 展开演进',
          '揭示 Boris Cherny 对 Routines 的定位',
        ],
        html: p21Html,
        script: [
          '先拆第一条，Skill 轴。\n\n这条线不是“把 prompt 越写越长”，而是把稳定动作封装成 agent 可以自己发现、加载、调用甚至调度的能力。\n\n看这四步：最早接 MCP 工具时，很容易把说明全塞进系统提示，上下文又脏又乱；2025 年底 Skills 出来后，说明和脚本可以按需加载，不污染无关对话；到了 2026 年初，Codex 也跟进了同一套 Skills 模式，跨产品生态开始对齐；再往后，Routines 进一步把角色、流程和触发条件打包起来，不再问一次干一次，而是能周期性长期运行。',
          'Boris Cherny 说 Routines 是“更高阶的 prompt”，这个定位很准——它封装的不只是一句话，而是 prompt、上下文、触发条件和职责边界一整套。\n\n所以 Skill 轴的演进很清楚：从“每次都要手把手告诉 agent 怎么做”，变成“系统备好能力，agent 需要时自己调用和调度”。',
        ],
        refs: [
          {kind: 'live', group: '官方参考', text: 'Claude Code · Routines (Cloud Scheduled Tasks)', url: 'https://code.claude.com/docs/en/routines'},
          {kind: 'live', group: '官方活动', text: 'Code with Claude (Boris Cherny)', url: 'https://claude.com/code-with-claude/san-francisco'},
        ],
      },
      {
        id: 'p22',
        code: '9.2-ppt-5',
        storyId: 'U2G-P22',
        screenType: 'PPT',
        segment: '9.2 上半年：先建系统',
        title: 'Context 轴：高信号 Token',
        lead: '提高每个 Token 的命中率：从手动裁剪到子任务隔离、状态持久化与离线蒸馏。',
        steps: ['展示 Anthropic 原则与 Context 轴四步演进'],
        html: p22Html,
        script: [
          '再看第二条，Context。假设有人给 JSON Diff 提了个 Bug，说“输入框都报错了，下面怎么还显示着一处差异？”光看这句话，Agent 能判断该不该改吗？\n\n得先知道，报错之前有没有比成功过。比成功过，就要保留上次的结果，再加一句提示。第一次就输错了，下面就不该有结果。像这样能改变判断的信息，正是 Anthropic 说的高信号。\n\n所以，Agent 得拿到两样东西，一份验收规则，还有这次报错前的操作记录。Claude Code 可以通过 CLAUDE.md 引用规格文件，Codex 可以沿目录逐层读取 AGENTS.md 里的项目约定。至于操作记录，可以让子 Agent 单独去翻日志，只带回出错前的几步操作和相关证据。\n\n会话长了，工具可以自动压缩历史，腾出空间。哪条还没测，另写进进度文件，方便下次接着做。\n\n最后再想想，哪些信息值得长期记住？这个项目用什么命令跑测试，以后还用得上。今天哪条还没测，明天可能就变了，留在这次的进度里就够了。',
        ],
        refs: [
          {kind: 'live', group: '一手原文', text: 'Anthropic · Effective context engineering for AI agents', url: 'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents#context-engineering-vs-prompt-engineering'},
        ],
      },
      {
        id: 'p23',
        code: '9.2-ppt-6',
        storyId: 'U2G-P23',
        screenType: 'PPT',
        segment: '9.2 上半年：先建系统',
        title: 'Verification 轴：证据闭环',
        lead: '把判断标准、判断角色和判断证据从生成过程里拆出来，让“完成”可复查。',
        steps: [
          '展示从 Manual Review 到 Evidence Loop 的四阶段演进与核心收敛',
        ],
        html: p23Html,
        script: [
          '第三条是 Verification 轴，也是我自己越来越重视的一条。\n\n它不只是加一个独立评审器这么简单，更大的变化是：“完成”从模型的一句主观声明，变成了可复查的证据循环。\n\n看这四个阶段。第一阶段是人肉检查：agent 写完自己说做好了，人来看 diff 和截图拍板。\n\n第二阶段是把检查嵌进循环里：测试、lint 和检查清单在执行过程中随时拦，不是写完才想起来查。\n\n第三阶段是换一双干净的眼睛：干活的和评审的分开，用一个独立上下文的评审者按标准看产物，减少模型对自己输出的乐观偏差。\n\n第四阶段是证据闭环：生成、评审、修改，最后交出一份包含测试日志、截图和 diff 的证据包，让人几分钟就能复查拍板。\n\n独立评审不是让第一稿突然变聪明，而是让第一稿再也不能自己宣布过线——一句话总结：从“模型自己宣布 Done”，变成“独立评审与可复查的证据闭环”。',
        ],
      },
      {
        id: 'p29',
        code: '9.2-ppt-7',
        storyId: 'U2G-P29',
        screenType: 'PPT',
        segment: '9.2 上半年：先建系统',
        title: 'Claude Routines 云端实证',
        lead: '以 Claude Routines（现 Cloud Scheduled Tasks）为例，展示固定维护职责的云端定时/事件调度、行业趋同与超界交回本地边界。',
        steps: ['展示四步工作流与三份实证截图，说明现称、多厂商跟进与超界交回本地边界'],
        html: p29Html,
        script: [
          '三条轴拆完，我们看一个把三轴串起来的落地案例：Claude Routines。顺带提一句，Anthropic 后来在官方文档里把它改名叫 Cloud Scheduled Tasks，核心机制没变。而且这也不只是 Claude 一家在做，Codex、Cursor、GitHub Copilot 现在都推出了各自的 Automations，已经成了云端后台调度的通行做法。\n\n它移走的是固定职责的调度和上下文切换瓶颈。当一个 harness 被整理成稳定配置以后，就不必一直留在本地长会话里。我们可以把 prompt、仓库、连接器、环境和触发条件打包存好，让它在独立的云端环境里按时间、API 或 GitHub 事件自动启动。\n\n实际落地时，可以把几个固定的日常仓库维护职责封装进去：auto_pr 负责周期性推进 PR，issue_label 负责 issue 分类，pr_again 负责对 PR 做二次推进，daily_duty 负责每天兜底。\n\n看下面这三张截图的实测记录：定时任务在按点触发，issue 被自动打标签，PR 也在云端直接产出。\n\n这类任务的共同点是职责固定、触发条件清晰、验证风险可控，交给云端调度正合适；但云端自动化也不是万能的，不管用 Claude 的 Cloud Scheduled Tasks 还是 Codex、Cursor 的 Automations，一旦任务超出资源、时长或验证风险边界，都要立刻交回本地更重的 harness。',
        ],
        refs: [
          {kind: 'live', group: '官方文档', text: 'Claude Code · Routines (Cloud Scheduled Tasks)', url: 'https://code.claude.com/docs/en/routines'},
        ],
      },
      {
        id: 'p32',
        code: '9.2-ppt-8',
        storyId: 'U2G-P32',
        screenType: 'PPT',
        segment: '9.2 上半年：先建系统',
        title: '任务与 Harness 选型四象限',
        lead: '按任务清晰度与验证风险两个维度，把不同工程任务匹配到合适的 Harness。',
        steps: [
          '展开坐标轴：横轴任务清晰度（模糊→清晰），纵轴验证风险（低→高）',
          '揭示低验证风险下排：先问清楚 vs 云端固定调度（Scheduled Tasks / Automations）',
          '揭示高验证风险上排：先规格化分 Phase vs 长程执行 + 证据包',
        ],
        html: p32Html,
        script: [
          '这页是实践部分的收束。\n\n哪类活配哪种 harness，这本身就是工程判断。我们按横轴“任务清晰度”和纵轴“验证风险”两个维度来对照。',
          '先看下排低验证风险。如果任务模糊但风险不高，先问清楚。用 grill-me、office-hours 这类工具，先把意图压成可执行判断。\n\n如果任务清楚、风险可控，而且重复发生，适合交给云端固定调度，比如 Claude 的 Scheduled Tasks，或者 Codex、Cursor 的 Automations。每小时跑一次、每天兜底，这类固定职责就该由云端流水线接走。',
          '再看上排高验证风险。如果任务模糊、验证风险高，先规格化，再分阶段执行，不要急着让 agent 写代码。\n\n如果任务清晰、验证风险高，适合长程执行加证据包，比如用后面马上会讲到的 /goal 配合自动化证据包。\n\n这就是我想让大家带走的实践判断：不是“哪个工具最好”，而是“这个任务应该交给哪种 harness”。看清了怎么按任务选 harness，最后我们来看上半场的终点——产品层把这些能力收成了什么样子。',
        ],
      },
      {
        id: 'p33',
        code: '9.2-ppt-9',
        storyId: 'U2G-P33',
        screenType: 'PPT',
        segment: '9.2 走到 Goal',
        title: '走到 Goal：表面回归 Vibe',
        lead: '产品演进到 Goal 阶段的显著趋势：用户表面回到一句目标的 Vibe，底层工程化反而更重。',
        steps: ['展示表面极简入口与底层五项工程支撑的反差'],
        html: p33Html,
        script: [
          '走到 Goal 这个阶段，产品演进出现了一个很明显的方向：用户表面回到 vibe，底层工程化反而更重。\n\n也就是说，我们表面上好像又只是在说“帮我完成这个目标”，但这次不一样。底下已经有 skills、权限、subagents、上下文管理和验证闭环在支撑。',
        ],
      },
      {
        id: 'p34',
        code: '9.2-ppt-10',
        storyId: 'U2G-P34',
        screenType: 'PPT',
        segment: '9.2 走到 Goal',
        title: '/goal 双端产品入口',
        lead: 'Codex 的 Objective Loop 与 Claude Code 的 Exit Condition 同向收敛到目标入口。',
        steps: [
          '并排对照 Codex 0.128.0 与 Claude Code 2.1.139 的 /goal 截图与侧重',
          '揭示生态共同信号：产品围绕“目标”与“完成条件”重设计入口',
        ],
        html: p34Html,
        script: [
          '/goal 就是很典型的例子：Codex 和 Claude Code 都支持了 /goal。\n\n它不是替代 AGENTS.md、skills、权限和 subagents，而是把这些东西收进“我说目标”的入口。\n\n看左边，Codex 0.128.0 推出了 /goal <objective>。这里的重心是目标循环：把目标交给 Codex，让它拆动作、循环推进、持续收尾。\n\n看右边，Claude Code 2.1.139 的更新日志明确写着用 /goal 指定任务完成标准。这个重心稍微不一样，它更像把退出条件变成命令，直接告诉 agent 什么叫完成。',
          '所以同样叫 /goal，Codex 偏目标循环，Claude Code 偏完成条件命令。这不是谁抄谁的问题，而是一个很强的生态信号：大家都发现，光给下一步指令已经不够了，产品入口开始围绕“目标”和“完成条件”重新设计。\n\n表面上它很 vibe：我说一句目标；底层其实更工程化：它在组织 skill、context 和 verification。',
        ],
        refs: [
          {kind: 'live', group: '官方更新', text: 'Codex Changelog', url: 'https://developers.openai.com/codex/changelog/'},
          {kind: 'live', group: '官方更新', text: 'Claude Code Changelog', url: 'https://code.claude.com/docs/en/changelog'},
        ],
      },
      {
        id: 'p35',
        code: '9.2-ppt-11',
        storyId: 'U2G-P35',
        screenType: 'PPT',
        segment: '9.2 走到 Goal',
        title: '产品内建的新失败模态',
        lead: '以 Anthropic 质量复盘收束上半场，引出 9.3 下半场重审与做减法。',
        steps: [
          '展示 Anthropic 复盘中的两类产品内建失败模态',
          '收束上半场，自然引出 9.3 下半场的新问题与做减法',
        ],
        html: p35Html,
        script: [
          '但产品内建不是终点。\n\nAnthropic 的质量复盘就是一个很好的提醒：产品把更多责任接走以后，也会引入新的失败模态。\n\n比如默认推理强度静默改了，用户未必感知，但复杂任务的质量会退化；再比如 thinking-history 的清理 bug，会让长会话丢失关键上下文。',
          '这说明产品化不是“从此不用管”。harness 接走得越多，反向出错的隐蔽成本也越高。以前错在 prompt 里，现在可能错在产品默认配置、运行时续跑、上下文压缩，或者评审器的打分标准里。\n\n所以工程师的新工作不是消失，而是判断瓶颈现在被移动到了哪里。\n\n到这里，上半场的演进线就走完了：我们一直在做加法，把越来越多的工程责任放进系统、放进 Harness、收进 Goal。那么进入下半年，大家真的把这套流程用起来以后，又撞上了什么新问题？下一节我们接着往下看。',
        ],
        refs: [
          {kind: 'live', group: '一手复盘', text: 'Anthropic Quality Post-mortem', url: 'https://www.anthropic.com/engineering/april-23-postmortem'},
        ],
      },
      {
        id: 'p36',
        code: '9.3-ppt-1',
        storyId: 'Slide 36',
        screenType: 'PPT',
        segment: '9.3 下半年：重审与做减法',
        title: '拐点：Harness 是有生命周期的活系统',
        lead: '',
        steps: ['对比一次性基建假设与模型升级后的新现实'],
        html: p36Html,
        script: [
          '上半年大家都在往外围加系统，潜意识里把 Harness 当成一次性装修，搭完 AGENTS.md、Skills 和工作流就能一直用。\n\n但模型能力一直在往上跨门槛。我们自己在第 8 课也见过，把模型换成 Kimi 之后，原来用来兜底的“第 6 轮强制结束”从 18 次降到了 1 次，唯一触发的还是叠毛巾那道难题；Boris Cherny 也分享过，以前得一步步写死，现在只给一个高层目标就行。\n\n这说明 Harness 不是静态配置，而是有生命周期的活系统。昨天用来补短板的脚手架，今天很可能变成限制模型的束缚；但一条低频规则到底该留还是该删，不能靠感觉拍板，得靠对照实验说话。',
        ],
        refs: [
          {kind: 'live', group: '一手原帖', text: 'Boris Cherny · X 原帖 6/ not too prescriptive (2026-12-24)', url: 'https://x.com/bcherny/status/2135821793848156191'},
        ],
      },
      {
        id: 'p37',
        code: '9.3-ppt-2',
        storyId: 'Slide 37',
        screenType: 'PPT',
        segment: '9.3 下半年：重审与做减法',
        title: 'Skill 轴：实测去留与收窄触发',
        lead: '以 gstack 360 次对照实验决定 Skill 去留，再收窄有效流程的触发条件并保留项目特有用例。',
        steps: [
          '以 gstack 360 次对照实验说明 Skill 靠实测决定去留',
          '收窄保留流程的触发条件，留下项目特有的边界用例与脚本',
        ],
        html: p37Html,
        script: [
          '回看我们在 9.2 拆过的三条轴，下半年每一条都走到了重审和做减法的阶段。先看第一条，Skill 轴。\n\n上半年大家默认多加一层 Skill 总比没有强，下半年才发现，Skill 本身也会空转、失效、拉高成本。前面提到的社区项目 gstack 做过一次很实在的对照实验：拿 18 个真实 bug、每个跑 20 次，一共 360 次对照。结果发现，强制用调试 Skill /investigate，通过率和普通提示拉不开统计差距，每次成功修复的成本却从 0.86 美元涨到了 1.24 美元，贵了 43%。团队直接把它删了，只精简保留了实测确实有效的 /review。也就是说，Skill 该留还是该删，同样要靠实测数据说话。',
          '除了像 gstack 那样删掉实测无效的 Skill，更常见的情况是流程本身有用，但触发得太宽。\n\n比如改一行说明文档，也把整套浏览器验收跑一遍，既慢又费钱。下半年的做法是把触发条件收窄：改了对比页的交互逻辑才跑验收，同时把像 JSON Diff 里“第一次输错”和“先比成功再输错”这种项目特有的边界用例和脚本稳稳留下来。',
        ],
        refs: [
          {kind: 'live', step: 0, group: '一手实测', text: 'gstack-evals PR #259 & cut-skills.md', url: 'https://github.com/garrytan/gstack/blob/34db7fa2473e1a5584b733b066e6e01972c12a36/docs/cut-skills.md'},
          {kind: 'live', step: 1, group: '一手参考', text: 'OpenAI · Skills', url: 'https://developers.openai.com/plugins/build/skills#define-the-workflow-boundary'},
        ],
      },
      {
        id: 'p37a',
        code: '9.3-ppt-3',
        storyId: 'Slide 37a',
        screenType: 'PPT',
        segment: '9.3 下半年：重审与做减法',
        title: 'Context 轴：按范围放置与团队共享',
        lead: '将模块约定下沉到对应目录避免全局噪音，将需求与验收标准上升为团队共享上下文。',
        steps: [
          '局部约定按目录就近放置，避免根目录指令污染无关任务',
          '全局需求与验收标准上升为跨人与多 Agent 的团队共享上下文',
        ],
        html: p37aHtml,
        script: [
          '再看第二条，Context 轴，核心是按适用范围放置指令，避免上下文膨胀。\n\nAnthropic 复盘过一个典型例子：把“一律使用认证辅助函数”写在项目根目录里，结果 Agent 改账单、改搜索时也会绕去看认证代码，反而多出一堆噪音。只管认证模块的约定，就该放进认证目录里，进到那个模块再按需读取。',
          '反过来，全队刚拍板的验收标准和任务记录，开发和测试都需要看到，就不能只留在某一个人的本地会话里，而应该通过像 Cursor 多人项目这类机制让团队和多个 Agent 共享。\n\n说到底，一条指令放在哪儿，取决于谁需要看到它：模块私有的往下沉，全队对齐的往上收。',
        ],
        refs: [
          {kind: 'live', step: 0, group: '一手参考', text: 'Anthropic · 项目指令', url: 'https://claude.dev/blog/rethinking-claude-code-best-practices/#remove-unnecessary-instructions'},
          {kind: 'live', step: 1, group: '一手参考', text: 'Cursor · 团队共享', url: 'https://cursor.com/blog/projects-multiplayer#a-unified-context-system-for-a-whole-team'},
        ],
      },
      {
        id: 'p37b',
        code: '9.3-ppt-4',
        storyId: 'Slide 37b',
        screenType: 'PPT',
        segment: '9.3 下半年：重审与做减法',
        title: 'Verification 轴：审查护栏与自动回归',
        lead: '给自动代码审查加上轮次上限与增量范围，并把已修复的真实故障沉淀为 CI 回归测试。',
        steps: [
          '拆解 Anthropic 一夜审改 50 多轮的原因，控制审查轮数与复查范围',
          '以 OpenAI Afterlight 门槛闪烁为例，把真实故障沉淀为 CI 自动回归测试',
        ],
        html: p37bHtml,
        script: [
          '最后看第三条，Verification 轴：自动审改本身也要有停止条件和回归防线。\n\nAnthropic 团队复盘过一次自动代码审查，同一个改动一夜之间审了又改，跑了五十多轮都没停。事后翻记录发现，被挑出问题的代码里，大约 59% 在第一轮审查时就已经存在。每一轮修掉一处，下一轮审查又从头翻出另一处老问题，一直停不下来。\n\n他们的改法很工程化：先控轮数，审完三轮就提醒作者重新审视整体方案；再控范围，前几轮过后，复查只看新增改动，当然最终能不能合并，依然看验收标准是否满足。',
          '那已经修好的老问题怎么防它再犯？一次性证据包只能帮我们看清这一次，守住以后靠的是自动化回归。\n\n像 OpenAI 做 Afterlight 时，发现角色穿过门口画面会闪一下，单张静态截图很难拍到，就把这个动作写成了浏览器回归测试。后来做新房间，同一条测试又抓到了同类闪烁。把真实故障写成自动化回归测试接进 CI，让每次提交都自动过一遍，才是最稳的防线。',
        ],
        refs: [
          {kind: 'live', step: 0, group: '一手参考', text: 'Anthropic · 审改复盘', url: 'https://claude.dev/blog/solving-code-review-at-anthropic/#how-we-make-the-reviewer-better'},
          {kind: 'live', step: 1, group: '一手参考', text: 'OpenAI · Afterlight', url: 'https://developers.openai.com/blog/building-afterlight-with-astra#sending-a-screenshot-and-describing-how-i-moved'},
        ],
      },
      {
        id: 'p38',
        code: '9.3-ppt-5',
        storyId: 'Slide 38',
        screenType: 'PPT',
        segment: '9.3 下半年：重审与做减法',
        title: '分层：哪些会变薄，哪些不会变',
        lead: '',
        steps: ['区分随模型变薄的文字指导与长期不变的工程边界和验证闭环'],
        html: p38Html,
        script: [
          '把下半年三条轴的变化放在一起看，就能把工程体系里“会变的”和“不变的”分开了。\n\n会越来越薄、越来越短命的，是教模型“一步步怎么做”的文字提示和针对旧模型短板的临时补丁。模型越强，这部分越会被底座和产品自己消化掉。\n\n真正长期不变的，是另一层：把意图和业务边界讲清楚，把权限、Hook、CI 这些硬底线锁进工程机制，再守住独立可信的端到端验证闭环。教它怎么写可以随时做减法，但守住边界和验收，任何时候都不能省。',
        ],
        refs: [],
      },
      {
        id: 'p39',
        code: '9.3-ppt-6',
        storyId: 'Slide 39',
        screenType: 'PPT',
        segment: '9.3 下半年：重审与做减法',
        title: '建系统与做减法，本质是同一件事',
        lead: '',
        steps: ['收束上下半场的共同本质：开发者角色持续上移，切入 9.4 收尾'],
        html: p39Html,
        script: [
          '所以回头看，下半年做减法并不是在否定上半年建系统，这两半场本质上是同一件事：随着模型和工具持续变强，开发者的重心在不断上移。\n\n我们不再和工具比拼记住多少最新技巧，而是把精力收拢到三件最值钱的事上：定义清楚目标、守住工程边界、把自己的 Harness 当成活的系统持续演化。\n\n最后 9.4，我们留三页最实用的东西带走：日常排错四问、一份一手信息源清单，然后把整门课收个尾。',
        ],
        refs: [],
      },
      {
        id: 'p46',
        code: '9.4-ppt-1',
        storyId: 'Slide 46',
        screenType: 'PPT',
        segment: '9.4 统一收尾',
        title: '日常排错四问',
        lead: '把三轴框架和下半场的过时复测收成一张日常排错清单，让学员离开课程后随时可用。',
        steps: [
          '展开前三问：Context（看到了什么）、Skill（能调什么）、Verification（谁判完成）',
          '补上第四问 Drift（旧规则 / Skill 是否过时），收束为日常诊断清单',
        ],
        html: p46Html,
        script: [
          '进入 9.4 统一收尾。第一页，把前面讲的三轴变成你每天都能拿来用的排错清单。\n\n以后在自己项目里，如果 Agent 输出跑偏了，别急着把 Prompt 重写一遍，先按这前三个问题查：\n\n第一问 Context：它看到了什么？该读的文件和契约读到了吗，长会话有没有被噪音或压缩洗掉？\n\n第二问 Skill：它能调什么？需要的工具、命令、权限配齐了吗，还是全塞进提示让它自己猜？\n\n第三问 Verification：谁在判定完成？有没有独立测试、回归或证据包，还是放任初稿自己宣布完成了？',
          '再补上 2026 下半年多出来的第四问：旧规则和 Skill 过时了吗？\n\n模型和工具升级以后，会不会是仓库里某条旧补丁在帮倒忙，或者某个 Skill 一直在多花成本、实测却不提分？\n\n把这四问留成日常诊断表：Agent 跑偏时先定位卡在哪一层，再动手改，比盲目加长 Prompt 管用得多。',
        ],
        refs: [],
      },
      {
        id: 'p47',
        code: '9.4-ppt-2',
        storyId: 'Slide 47',
        screenType: 'PPT',
        segment: '9.4 统一收尾',
        title: '持续关注：一手信息源清单',
        lead: '呼应 9.1 的“持续关注演进”，提供 15 个一线 X（推特）信息源与不焦虑的跟踪方法。',
        steps: [
          '介绍 8 位一线开发者与 7 家模型/工具团队的一手关注清单',
          '强调“带着问题看复盘与更新日志”，附课后资料入口',
        ],
        html: p47Html,
        script: [
          '第二页，呼应我们在 9.1 讲的“持续关注演进”。\n\n我们把这节课背后追踪的一手信息源，整理成了一份 15 个账号的 X 关注清单放在课后资料里。\n\n左边是 8 位一线开发者，像 Boris、Karpathy、Thariq、Garry Tan、Tw93、宝玉等等，看他们怎么起步复杂项目、怎么衡量多开并行的效率、怎么把真实故障写成回归测试。\n\n右边是 7 家主流模型和工具团队，重点看官方对最佳实践的重审、产品更新日志和跨 Harness 的实测数据。',
          '给这份清单不是让大家每天刷“新工具焦虑”，而是带着自己项目里的具体问题去看。\n\n比如需求模糊怎么起步、多任务并行怎么控节奏、模型升级后哪些旧规则该删——遇到好做法，先拿自己手头的小任务测一测，有效再收进自己的 Harness。完整清单和选读链接附在课后资料里。',
        ],
        refs: [
          {kind: 'live', group: '课后资料', text: '第 9 课 · AI 编程 X（推特）关注清单（15 个一手信息源）', url: 'https://github.com/prompt-to-harness/prompt-to-harness.github.io/blob/main/docs/research/ch09-x-follow-list.md'},
        ],
      },
      {
        id: 'p47a',
        code: '9.4-ppt-3',
        storyId: 'Slide 47a',
        screenType: 'PPT',
        segment: '9.4 统一收尾',
        title: 'AI 是加速器，哪些事能做得更快？',
        lead: '从日常工作里挑一个费时的环节，再看看做完以后，自己能不能解释其中的决定。',
        steps: [
          '并行尝试、聊天接任务、后台检查和桌面协作',
          '跑步应用已经能用了，为什么作者第一次自测没通过？',
        ],
        html: p47aHtml,
        refs: [
          {kind: 'live', group: '社区案例', text: 'Brett Marlin · 跑步应用作者的自测', url: 'https://brettmarlin.substack.com/p/my-ai-wont-let-me-ship-what-i-dont#:~:text=The%20Flashcard%20Moment'},
        ],
      },
      {
        id: 'p48',
        code: '9.4-ppt-4',
        storyId: 'Slide 48',
        screenType: 'PPT',
        segment: '9.4 统一收尾',
        title: '做完三个项目，我能讲清自己的判断吗？',
        lead: '从自己做过的选择里找一个值得追问的问题。把当时的记录交给 AI，请它先听你解释，再一起找出遗漏。',
        steps: [
          '个人主页、JSON Diff 和数据集检索助手各留下一道题',
          '聊了这么多 AI，咱们也聊聊自己',
        ],
        html: p48Html,
      },
    ],
  };

  if (window.ch09Scripts) {
    window.lesson.scenes.forEach(scene => {
      if (Array.isArray(window.ch09Scripts[scene.id])) {
        scene.script = window.ch09Scripts[scene.id];
      }
    });
  }
})();
