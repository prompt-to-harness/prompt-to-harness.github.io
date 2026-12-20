// 8.3 · 先比较查法，再在同一张运行流程图上接入已经验证的部件。
(() => {
  'use strict';
  const {svg, text, rect, arrow} = window.CourseSketch;
  const {drawing, underline} = window.introInk;
  const label = (x, y, value, size = 24, role = 'ink', anchor = 'start') =>
    text(x, y, value, {size, role, anchor});
  const title = (x, y, value, size = 28, role = 'ink', anchor = 'start') =>
    text(x, y, value, {kind: 'title', size, role, anchor});
  const t = (x, y, value, role = 'ink', size = 30) => title(x, y, value, size, role, 'middle');
  const note = (x, y, value, role = 'ink', size = 24) => label(x, y, value, size, role, 'middle');
  const mono = (x, y, value, size = 22, role = 'ink') => text(x, y, value, {kind: 'code', size, role});
  const line = (x, y, x2, y2, role = 'ink', via) => arrow(x, y, x2, y2, {role, via, head: 'open'});
  const box = (x, y, w, value, role = 'ink', size = 26) => [
    rect(x - w / 2, y - 30, w, 60, {role, radius: 13}), t(x, y, value, role, size),
  ];
  const frame = (x, y, w, h, role = 'ink') => rect(x, y, w, h, {role, dash: true, radius: 20});
  const show = (ok, parts) => ok ? parts : [];
  const icon = (name, x, y, w, angle) => drawing(name, x - w / 2, y - w / 2, w, angle);
  const question = value => title(10, 24, value, 28, 'tool');
  const mark = (x, y, w, h = 18) =>
    `<path fill="#ffe799" opacity=".76" d="M${x} ${y}l${w} -4 -6 ${h} -${w - 3} 4Z"/>`;
  const faded = (dim, parts) => dim ? ['<g opacity=".68">', parts, '</g>'] : parts;

  // 决策分两次讲。保留两种做法的位置，只给选中的做法加勾和理由。
  const pick = (x, y) => [
    `<g transform="translate(${x} ${y}) rotate(-5)">
      <path fill="#d7efe5" stroke="#0b7467" stroke-width="2" d="M-41 -19Q5 -23 42 -18L40 17Q12 21 -42 18Z"/>
      <path d="M-32 0l7 7 11 -16" fill="none" stroke="#08675f" stroke-width="4"/>`,
    t(12, -1, 'V0', 'tool', 24), '</g>',
  ];

  function queryOptions(selected) {
    return [
      question('查摄像头数量和比较帧率，能用同一个工具吗？'),
      faded(selected, [
        icon('camera', 190, 147, 103), icon('wrench', 242, 177, 72, -4),
        icon('fps', 369, 148, 104), icon('wrench', 421, 177, 72),
        t(300, 257, '每类问题做一个专用工具'),
        note(300, 312, '参数少，换个问题可能就得再写一个'),
      ]),
      icon('camera', 708, 115, 71), icon('fps', 708, 205, 71),
      line(753, 114, 810, 147), line(753, 205, 810, 170),
      icon('wrench', 864, 157, 100), line(919, 157, 965, 157), icon('database', 1030, 157, 106),
      t(865, 257, '共用只读工具 query(sql)', selected ? 'tool' : 'ink'),
      note(865, 312, '模型写 SQL，数据库负责计算'),
      show(selected, [
        pick(645, 257), mark(670, 377, 386),
        t(865, 375, '换题时不用重做工具', 'ink', 28),
      ]),
    ];
  }

  function permissionOptions(selected) {
    return [
      question('越界操作一定要拦。拦下以后呢？'),
      icon('model', 112, 225, 126), line(181, 225, 298, 225),
      note(237, 190, '查表结构', 'ink', 22),
      icon('database', 387, 215, 146), icon('lock', 434, 250, 89),
      t(387, 327, '程序拒绝执行', 'gate', 28),
      note(387, 375, '只读指定业务表'),
      faded(selected, [
        line(484, 211, 602, 124, 'ink', [540, 211, 530, 124]),
        icon('retry', 673, 124, 103),
        title(749, 104, '允许调整查询', 30),
        label(749, 153, '说明原因，让模型换个办法查'),
      ]),
      line(484, 238, 602, 304, selected ? 'tool' : 'ink', [540, 238, 530, 304]),
      icon('stop', 673, 304, 93),
      title(749, 275, '结束本次任务', 30, selected ? 'tool' : 'ink'),
      label(749, 324, '说明原因，不再执行查询'),
      show(selected, [
        pick(1001, 275), mark(732, 385, 360),
        title(749, 381, '避免反复尝试越界操作', 27),
      ]),
    ];
  }

  function inputOptions(selected) {
    return [
      question('第一轮要把所有通道名都交给模型吗？'),
      faded(selected, [
        icon('stack', 132, 154, 119, -10), icon('stack', 183, 165, 128),
        line(264, 164, 348, 164), icon('model', 426, 164, 140),
        t(297, 274, '一开始就给全部明细'),
        note(297, 330, '省去查明细这一步，也会传很多无关记录'),
      ]),
      icon('schema', 663, 162, 115), line(735, 162, 799, 162),
      icon('model', 873, 162, 133), line(946, 162, 1010, 162, selected ? 'tool' : 'ink'),
      t(978, 133, 'ID', selected ? 'tool' : 'ink', 23), icon('stack', 1072, 162, 93),
      t(878, 274, '先说明表怎么关联', selected ? 'tool' : 'ink'),
      note(878, 330, '找到数据集后，按 ID 查通道名'),
      show(selected, [
        pick(641, 274), mark(680, 391, 390),
        t(878, 389, '可能多查一轮，少传无关数据', 'ink', 28),
      ]),
    ];
  }

  // 同一串请求在选择策略和回看 D36 时复用。圆点计模型请求，不计 SQL。
  function turns(last, y) {
    const x = i => 66 + 90 * i;
    return [
      `<path d="M${x(0)} ${y} H${x(last - 1)}" stroke="#586577" stroke-width="2"/>`,
      ...Array.from({length: last}, (_, i) => [
        `<circle cx="${x(i)}" cy="${y}" r="28" fill="${i === 5 ? '#ffe5bb' : '#e0f1ec'}" stroke="#273a49" stroke-width="2"/>`,
        t(x(i), y, i + 1, 'ink', 26),
      ]),
    ];
  }

  function budgetOptions(selected) {
    return [
      question('到了第六轮，还让模型提出查询吗？'),
      icon('clock', 104, 136, 88), title(167, 136, '最多请求模型 6 次', 28),
      turns(6, 223), note(246, 295, '前五轮可以调用工具'),
      note(518, 295, '最后一轮', 'ctx'),
      line(555, 207, 661, 120, 'ink', [603, 207, 608, 120]),
      icon('wrench', 719, 119, 81), title(784, 101, '仍提供工具说明', 29, selected ? 'tool' : 'ink'),
      label(784, 146, '如果模型还要查，程序就停下'),
      show(selected, [
        pick(1064, 103), mark(777, 195, 332), title(784, 191, '沿用前五轮的请求方式', 26),
      ]),
      faded(selected, [
        line(555, 239, 661, 322, 'ink', [603, 239, 608, 322]),
        icon('answer', 719, 322, 81), title(784, 295, '不提供工具，直接回答', 29),
        label(784, 344, '用已有信息回答，说明还缺什么'),
        show(selected, label(784, 384, '效果待验证', 22, 'ctx')),
      ]),
    ];
  }

  function loggingOptions(selected) {
    return [
      question('假如助手把图像通道说成了物理相机，怎么排查？'),
      faded(selected, [
        icon('answer', 220, 167, 137), t(220, 274, '只存最终回答'),
        note(220, 325, '能看到用户收到了什么'),
      ]),
      ...[['database', '工具结果'], ['stack', '下轮输入'], ['answer', '最终回答']].map(([name, caption], i) => {
        const x = 577 + i * 231;
        return [
          icon(name, x, 147, 105), note(x, 226, caption, 'ink', 22),
          show(i > 0, line(x - 66, 146, x - 161, 146, selected ? 'tool' : 'ink')),
        ];
      }),
      t(809, 284, '保留同一次运行的记录', selected ? 'tool' : 'ink'),
      note(809, 333, '从回答倒查每一轮用到了哪些数据'),
      show(selected, [
        pick(578, 284), mark(574, 390, 467),
        t(809, 387, '能核对模型收到了哪些结果', 'ink', 26),
      ]),
    ];
  }
  const decisions = {query: queryOptions, permission: permissionOptions, input: inputOptions,
    budget: budgetOptions, logging: loggingOptions};

  function gap(step, prompt) {
    return [
      question('换一道题，上节课的工具还够用吗？'),
      icon('model', 189, 157, 139), t(189, 262, '已知名称 FineART'),
      line(283, 157, 479, 157), note(381, 122, '匹配 ID 片段'),
      icon('database', 584, 157, 142), t(584, 262, '按关键词找数据集'),
      line(683, 157, 881, 157), note(781, 122, '返回帧率'),
      icon('fps', 981, 157, 133), t(981, 262, '30 fps', 'tool'),
      show(step > 0, [
        icon('camera', 109, 365, 98),
        title(185, 357, prompt, 31),
        show(step === 1, title(785, 357, '该搜哪个名字？', 29, 'ctx')),
        show(step === 2, [
          mark(779, 359, 326), title(789, 355, '4 轮改成 40 轮呢？', 30),
        ]),
      ]),
    ];
  }

  function evidence(step, prompt) {
    if (step === 2) return [
      question('模型能自己决定怎么查了，谁来把关？'),
      ...[['model', '模型决定怎么查', '根据已有结果提出查询'],
          ['program', '程序决定能否执行', '检查权限，限制时间'],
          ['inspect', '开发者核对答案', '核对统计范围和计数单位']].map(([pic, what, how], i) => {
        const x = 200 + 384 * i;
        return [icon(pic, x, 168, 166), t(x, 298, what), note(x, 357, how)];
      }),
    ];
    return [
      question(prompt),
      icon('database', 277, 149, 145), icon('stack', 874, 149, 145),
      t(277, 264, '比较了哪些数据集？'), t(874, 264, '数的是什么？'),
      note(277, 318, '共多少份？多少份填了摄像头数量？'), note(874, 318, '对照通道名，看看哪些算进去了'),
      show(step === 1, [
        line(394, 148, 758, 148, 'tool'), mark(479, 112, 215),
        t(584, 109, '候选 ID', 'ink', 28),
        t(277, 390, '按摄像头数量从高到低排', 'tool', 27),
        t(874, 390, '按 ID 查通道名', 'tool', 27),
      ]),
    ];
  }

  // 同一套坐标贯穿 P3–P8，后一次回到运行流程图时只补上刚验证的部件。
  function assembly(stage, overview = false) {
    const names = ['发起请求', '接入工具', '送回结果', '判断何时结束', '记录全过程'];
    // 按内容首次出现或更新的步骤分组，旧内容保留一半不透明度。
    const phase = (step, parts) => {
      if (stage < step) return [];
      return overview || stage === step ? parts : ['<g opacity="0.5">', parts, '</g>'];
    };
    return [
      frame(24, 12, 816, 356), title(54, 51, 'M1 运行流程图', 27, 'ink'),
      label(463, 51, overview ? '完整流程回顾' : '第 ' + (stage + 1) + ' 步  ·  ' + names[stage], 24, 'ink'),
      phase(0, [
        box(189, 118, 264, '本轮请求', 'ink'),
        line(325, 118, 480, 118), box(639, 118, 300, '模型决定下一步'),
        icon('model', 522, 118, 54),
      ]),
      stage < 2 ? phase(0, [note(189, 182, '用户目标', 'tool', 22)])
        : phase(2, [note(189, 182, '目标、表结构和历史', 'tool', 22)]),
      phase(1, [
        line(639, 154, 639, 188, 'tool'), label(662, 172, '提出 SQL', 21, 'tool'),
        rect(489, 194, 300, 60, {role: 'ink', radius: 13}), icon('lock', 516, 224, 43),
        line(639, 258, 639, 290, 'tool'), label(662, 275, '放行', 20, 'tool'),
        box(639, 324, 300, '执行 query(sql)', 'tool'), icon('database', 516, 324, 45),
      ]),
      stage < 3 ? phase(1, [t(639, 224, '检查参数和权限', 'ink', 24)])
        : phase(3, [t(639, 224, '参数、权限和轮数', 'ink', 24)]),
      phase(2, [
        line(482, 324, 303, 324, 'tool'), note(393, 258, '结果与范围', 'tool', 22),
        note(393, 292, '或错误提示', 'tool', 21), box(180, 324, 230, '更新历史', 'tool'), icon('stack', 97, 324, 43),
        line(180, 288, 180, 208, 'tool'),
      ]),
      phase(3, [
        line(795, 118, 913, 118, 'tool'), box(1030, 118, 220, '返回答案', 'tool'),
        note(1030, 166, '回答通过检查', 'tool', 20),
        line(795, 224, 913, 224, 'gate'), box(1030, 224, 220, '说明停止原因', 'gate', 25),
        note(1030, 283, '越界或超限', 'gate', 22),
      ]),
      phase(4, [
        icon('inspect', 68, 417, 64), title(114, 417, 'Trace', 26, 'tool'),
        label(216, 417, '请求  ·  调用  ·  执行或拒绝  ·  下轮输入  ·  交付或停止', 22),
      ]),
    ];
  }

  // P3：先向 Codex 追问，再把边界写进第一份能单独测试的开发请求。
  function design(step, prompt) {
    if (step === 4) return assembly(0);
    if (step === 3) return [
      question('可以直接发给 Codex 的提示词  ·  教学示例'),
      icon('program', 117, 208, 146), t(117, 334, '先不接模型', 'tool', 27),
      rect(247, 80, 901, 311, {clean: true, role: 'ink', radius: 15}),
      mark(282, 132, 143),
      ...prompt.map((row, i) => label(289, 130 + i * 53, row, 25)),
    ];
    if (step === 2) return [
      question('提示词里写了“只读”，谁来把关？'),
      icon('model', 192, 187, 157), t(192, 326, '模型提出 SQL'),
      line(300, 185, 476, 185), note(390, 148, '请求执行'),
      icon('lock', 579, 187, 163), t(579, 326, '程序检查权限', 'tool'),
      line(689, 185, 866, 185, 'tool'), note(777, 148, '允许才执行', 'tool'),
      icon('database', 972, 187, 165), t(972, 326, '只读指定业务表'),
      underline(461, 348, 232),
    ];
    const rows = [
      ['wrench', '先做什么？', '能单独测试的只读工具', '测过再接模型'],
      ['clock', '哪些可以等？', '缓存和自动重试', '看慢查询和临时故障是否常见'],
      ['inspect', '怎么验收？', '再问一次摄像头那道题', '查统计范围和计数单位'],
    ];
    return [
      question(step ? '把第一版的范围说清楚' : '假设 Codex 还建议加缓存、做自动重试……'),
      ...rows.map(([pic, ask, what, next], i) => {
        const x = 200 + 384 * i;
        return [
          icon(pic, x, 156, 141), t(x, 269, ask),
          show(step === 1, [t(x, 337, what, 'tool', 26), note(x, 386, next, 'ink', 22)]),
        ];
      }),
    ];
  }

  // P4：对照正常返回、可修正错误和拒绝执行。
  function tools(step) {
    if (step === 3) return assembly(1);
    return [
      question(step === 2 ? '这条命令没改数据，为什么也会越权？' : '先不接模型，看看工具会怎么回应'),
      ...[
        ['database', '查数据集总数', '350 份', '与快照一致', 'tool'],
        ['retry', '漏传 sql ／ 写错列名', '缺少参数 ／ 找不到列', '改好以后可以再查', 'ink'],
      ].map(([pic, input, feedback, next, role], i) => {
        const y = 122 + i * 125;
        return show(i <= step, [
          icon(pic, 95, y, 89), label(174, y, input, 24),
          line(442, y, 493, y, role), note(645, y, feedback, 'ink', 24),
          line(803, y, 863, y, role), t(996, y, next, role, 28),
          show(step === i, underline(892, y + 24, 205, 'ctx')),
        ]);
      }),
      show(step === 2, [
        icon('stop', 95, 372, 89),
        mono(152, 354, 'PRAGMA table_info(cameras)', 20),
        note(308, 393, '查看表的列名和类型', 'ink', 22),
        line(483, 372, 518, 372, 'gate'),
        note(654, 354, 'M1 允许查表里的数据', 'ink', 23),
        note(654, 393, '查表结构未获授权', 'gate', 23),
        line(803, 372, 863, 372, 'gate'), t(996, 372, '停止本次任务', 'gate', 28),
        underline(892, 396, 205, 'gate'),
      ]),
    ];
  }

  // P5：伪代码按正常往返展开。右侧图示与代码共用同一条候选 ID 查询。
  function connect(step) {
    const rows = [
      [0, 0, 'history = [system, question]'],
      [0, 0, 'for turn in range(MAX_TURNS):'],
      [0, 1, 'reply = ask_model(history, tools=[query])'],
      [1, 1, 'if not reply.tool_calls:'],
      [1, 2, 'return reply.content'],
      [2, 1, 'history.append(reply)'],
      [2, 1, 'for call in reply.tool_calls:'],
      [2, 2, 'result = run_tool(call)'],
      [2, 2, 'history.append(tool_msg(call.id, result))'],
    ];
    return [
      question('教学伪代码 · 一次查询是怎么完成的？'),
      rect(10, 70, 717, 376, {role: 'ink', clean: true}),
      ...rows.map(([part, indent, code], i) => {
        const y = 107 + i * 37;
        return show(part <= step, [
          show(part === step, `<rect x="16" y="${y - 18}" width="705" height="37.2" fill="#e1f3ed"/>`),
          note(44, y, String(i + 1), 'ink', 18),
          mono(76 + 39 * indent, y, code, 21, part === step ? 'tool' : 'ink'),
        ]);
      }),
      ...[
        ['stack', '请求', '问题、历史和工具说明'],
        ['model', '模型请求查询', '按数量排序，找出前几名'],
        ['database', '程序执行查询', '将结果和调用编号写入历史'],
      ].map(([pic, who, what], i) => {
        const y = 125 + i * 106;
        return show(i <= step, [
          icon(pic, 805, y, 78), title(863, y - 17, who, 24, step === i ? 'tool' : 'ink'),
          label(863, y + 20, what, 22),
          show(i > 0, line(806, y - 66, 806, y - 42)),
        ]);
      }),
      show(step === 2, line(763, 339, 716, 181, 'tool', [730, 338, 763, 181])),
    ];
  }

  // P6：两次 shown 都是 80。条长按本次 SQL 返回的行数绘制，MAX 另用聚合图。
  function context(step) {
    if (step === 3) return assembly(2);
    return [
      question('看到 80 行，就说明数据库只返回了 80 行吗？'),
      ...['按摄像头数量排序', '再加 LIMIT 80'].map((sql, i) => {
        const y = 124 + i * 111;
        return show(i <= step, [
          title(35, y, sql, 26), label(35, y + 36, i ? '返回 80 行' : '返回 350 行', 21),
          `<rect x="294" y="${y - 25}" width="176" height="59" rx="5" fill="#b7e6db"/>`,
          t(382, y + 4, '展示 80 行', 'tool', 24),
          i ? [line(476, y + 4, 551, y + 4), title(570, y + 4, '未展示 0 行', 25),
            label(754, y + 4, '这条 SQL 的结果已全部展示', 23)] : [
            `<rect x="470" y="${y - 25}" width="594" height="59" rx="4" fill="#f7dfb4"/>`,
            t(767, y + 4, '还有 270 行没有展示', 'ctx', 25),
          ],
        ]);
      }),
      show(step === 2, [
        icon('database', 81, 367, 88), title(165, 343, '只要最大值？让数据库直接算', 27, 'tool'),
        mono(165, 391, 'SELECT MAX(n_cameras) FROM datasets', 24),
        line(704, 368, 788, 368, 'tool'), icon('count', 852, 365, 74),
        t(1016, 345, '返回 1 行', 'ink', 27), note(1016, 391, '全表参与计算', 'tool', 23),
      ]),
    ];
  }

  // P7：固定回复测试只说明执行路径，不推断真实模型的行为。
  function control(step) {
    if (step === 2) return assembly(3);
    return [
      question('D36 固定回复测试 · 每轮都提出一条查询'),
      turns(step === 1 ? 6 : 5, 177),
      title(42, 103, '前五轮每次都查数据集总数', 25),
      ...Array.from({length: 5}, (_, i) => icon('database', 66 + i * 90, 245, 47)),
      mono(61, 297, 'SELECT count(*) FROM datasets', 21, 'tool'),
      show(step === 1, [
        line(554, 177, 692, 177, 'gate'), mono(568, 144, 'SELECT 1', 21, 'gate'),
        icon('stop', 772, 177, 113),
        title(863, 151, '第六轮仍能请求查询', 27),
        title(863, 207, '程序没有执行', 29, 'gate'),
        mark(158, 365, 854, 24), t(584, 363, '6 次模型请求　·　5 次工具执行　·　没有返回答案', 'ink', 31),
      ]),
    ];
  }

  function trace(step) {
    if (step === 2 || step === 3) return assembly(4, step === 3);
    return [
      question(step ? '教学示例  ·  先用编号找对消息，再逐行核对内容' : '教学示例  ·  两边都是两行，就能确定是同一次查询吗？'),
      ...['工具执行结果', '下一轮请求里的工具消息'].map((origin, i) => {
        const x = 260 + i * 640;
        return [
          icon(i ? 'stack' : 'database', x - 174, 114, 72),
          title(x - 116, 116, origin, 27),
          rect(x - 214, 172, 430, 203, {clean: true, role: 'ink', radius: 14}),
          show(step, [
            mono(x - 184, 214, i ? 'tool_call_id' : 'id', 23),
            mark(x + 16, 216, 151), mono(x + 40, 214, 'call_07', 24, 'tool'),
          ]),
          label(x - 184, 272, '左腕', 23), mono(x - 46, 272, 'left_wrist', 23),
          label(x - 184, 330, '右腕', 23), mono(x - 46, 330, 'right_wrist', 23),
          show(!step, label(x - 184, 214, '共 2 行', 24, 'ctx')),
        ];
      }),
      step ? [
        note(580, 183, '同一编号', 'tool', 23), line(483, 214, 674, 214, 'tool'),
        ...[272, 330].map(y => line(483, y, 674, y, 'ink')),
        t(580, 424, '下一轮请求里，左腕和右腕的通道名都在', 'tool', 27),
      ] : [t(580, 270, '？', 'ctx', 55), note(580, 424, '同一轮的两次查询，可能刚好都返回两行', 'ink', 24)],
    ];
  }

  function channels(step) {
    return [
      question('并列第一的两份数据集通道名相同，我们看其中一份'),
      icon('camera', 95, 133, 104), title(187, 133, '常规视觉', 27),
      ...['head_left', 'left_wrist', 'right_wrist'].map((name, i) => [
        t(431 + i * 213, 108, ['头部', '左腕', '右腕'][i], 'ink', 24),
        note(431 + i * 213, 158, name, 'ink', 22),
      ]),
      t(1062, 133, '3 路', 'tool', 34),
      show(step >= 1, [
        icon('finger', 95, 274, 109), title(187, 274, '触觉图像', 27),
        mono(360, 252, 'tactile_left_deform_index', 22),
        mono(360, 298, 'tactile_left_raw_index', 22),
        line(718, 275, 763, 275), note(874, 250, '10 根手指'), note(874, 297, '每指 2 路'),
        t(1062, 274, '20 路', 'tool', 34),
      ]),
      show(step === 2, [
        mark(214, 404, 747, 23),
        t(584, 402, '3 路常规视觉 + 20 路触觉图像 = 23 路图像通道', 'ink', 30),
      ]),
    ];
  }

  function delivery(step) {
    const checks = [
      ['program', '检查代码', '权限和停止条件在哪里？', '可运行的代码'],
      ['wrench', '单独测试工具', '正常、出错、越界各试一次', '可重复运行的测试'],
      ['inspect', '用实际问题验证', '从回答倒查这次运行的输入', '完整的运行记录'],
    ];
    return [
      question(step === 3 ? '底线 · 只读、范围清楚、说清停止原因、过程可查' : '从检查代码到核对答案'),
      ...checks.map(([pic, name, q, what], i) => {
        const x = 196 + i * 388;
        return show(step >= i, [
          icon(pic, x, 147, 129), t(x, 245, name),
          note(x, 299, q, 'ink', 22), t(x, 349, what, 'tool', 24),
          show(i > 0, line(x - 278, 150, x - 112, 150)),
        ]);
      }),
      show(step === 3, [
        mark(214, 422, 742), t(584, 420, '换成 34 道题，有多少会卡在最后一轮？', 'ink', 30),
      ]),
    ];
  }

  const views = {gap, evidence, design, tools, connect, context, control, trace, channels, delivery};

  function render(card, scene, cue, step, {el, copyButton}) {
    const {view, frames} = scene;
    card.classList.add('schema', 'hd-frame', 'hd-' + view);
    const {frame} = cue;
    const link = (href, name, cls) => {
      const guide = href.startsWith('materials/m-series/walkthrough/');
      const a = el('a', 'stage-link ' + cls, guide ? name : name + ' ↗');
      if (guide) {
        a.classList.add('hd-guide-link');
        a.setAttribute('aria-haspopup', 'dialog');
      }
      a.href = href;
      a.target = '_blank';
      a.rel = 'noopener';
      return a;
    };
    const sketch = el('div', 'hd-sketch');
    // 新增的决策步骤有独立的图，不占后面代码、实验和运行流程图的展开编号。
    const part = frames.slice(0, step).filter(f => !f.decision).length;
    const art = frame.decision ? decisions[frame.decision](frame.selected) : views[view](part, frame.examplePrompt || cue.prompt);
    sketch.innerHTML = svg(scene.id + '-design-' + step, scene.steps[step], art, {height: 460});
    card.append(sketch);
    const last = step === frames.length - 1;
    // 阅读时保留选择理由、完整案例和运行流程图，略去逐项展开的中间态。
    const cases = {evidence: [1], design: [1, 3], tools: [2], context: [2, 3], control: [1, 2], trace: [1]};
    if (frame.decision ? frame.selected : cases[view]?.includes(part)) card.classList.add('hd-case');
    if (last) card.append(el('p', 'hd-summary', scene.lead));
    const controls = el('div', 'hd-controls');
    if (frame.examplePrompt) {
      window.lessonPrompts[cue.id] = frame.examplePrompt.join('\n');
      const copy = copyButton(cue.id);
      copy.classList.add('hd-open');
      copy.textContent = '复制示例提示词';
      controls.append(copy);
    }
    if (frame.href) controls.append(link(frame.href, frame.linkLabel, 'hd-open'));
    if (last) {
      // 阅读版的验收清单只显示末步，也需要保留上一步的回答选段。
      const earlier = frames.slice(0, -1).filter(f => f.href && !f.href.includes('?cmd=checks'));
      for (const item of [...earlier, ...(frame.links || [])]) {
        controls.append(link(item.href, item.linkLabel, 'hd-reading'));
      }
    }
    // 阅读模式保留补充来源，不占用录制时的展开步骤。
    for (const item of frame.references || []) {
      controls.append(link(item.original, item.caption, 'hd-reading'));
    }
    if (controls.childElementCount) card.append(controls);
  }
  // 只接管导读的普通点击。原始锚点仍可复制，或用修饰键在新标签页打开。
  document.addEventListener('click', event => {
    const link = event.target.closest('.hd-guide-link');
    if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey) return;
    // 在共用播放器将材料链接转发到新标签前打开本页弹窗。
    event.preventDefault();
    event.stopImmediatePropagation();
    const page = link.closest('.scene');
    const index = window.lesson.scenes.findIndex(scene => scene.id === page.id);
    const next = window.lesson.scenes[index + 1];
    const url = new URL(link.href);
    url.searchParams.set('embed', document.body.dataset.mode);
    const dialog = document.createElement('dialog');
    dialog.className = 'hd-guide';
    if (url.searchParams.has('cmd')) dialog.classList.add('hd-command');
    dialog.setAttribute('aria-label', link.textContent);
    const viewer = document.createElement('iframe');
    viewer.title = link.textContent;
    viewer.src = url.href;
    dialog.append(viewer);
    document.body.append(dialog);

    // 子页只发送关闭或继续的意图，去向由当前 PPT 的页序决定。
    function onGuide(event) {
      if (event.source !== viewer.contentWindow || event.origin !== url.origin) return;
      if (event.data === 'walkthrough:close') dialog.close();
      if (event.data === 'walkthrough:resume') dialog.close('resume');
    }
    window.addEventListener('message', onGuide);
    dialog.addEventListener('keydown', event => event.stopPropagation());
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
      window.removeEventListener('message', onGuide);
      dialog.remove();
      if (dialog.returnValue === 'resume' && next) {
        document.querySelector(`#scene-nav a[href="#${next.id}"]`).click();
      } else {
        link.focus({preventScroll: true});
      }
    }, {once: true});
    dialog.showModal();
    viewer.focus();
  }, {capture: true});

  window.harnessDesign = {render};
})();
