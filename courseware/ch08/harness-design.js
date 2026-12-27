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

  // P3：确定第一版的范围、测试顺序和验收依据。
  function design(step) {
    if (step === 3) return assembly(0);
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
      question(step ? '把第一版的范围说清楚' : '模型和工具一起跑，查不出结果怎么排查？'),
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

  // 8.4 每页一次展示。保留逐字稿原有的页码与段落。
  function evaluation({frames: [f], lead}) {
    const {rows, heading, chart} = f;
    const parts = [];
    const roles = ['agent', 'tool', 'ctx', 'agent'];
    const header = (names, xs) => names.map((name, i) => t(xs[i], 26, name, 'agent', 25));
    const table = (xs, top, gap) => f.table.map((row, i) => [
      i && chart !== 'batch' ? rule(top + gap * (i - .5)) : [],
      row.map((v, j) => note(xs[j], top + i * gap, v, i ? 'ink' : 'agent', 23)),
    ]);
    if (chart !== 'practice' && chart !== 'goal') parts.push(title(35, 25, heading, 26, 'agent'), rule(56));
    if (chart === 'goal') {
      parts.push(title(35, 27, heading, 27, 'agent'), rule(59));
      rows.forEach(([name, check, result, count], i) => {
        const y = 120 + i * 104;
        parts.push(box(106, y, 134, name, roles[i]), label(206, y, check, 24));
        if (count !== undefined) {
          for (let j = 0; j < f.targets; j++) {
            const x = 492 + j * 27;
            const hit = j < count;
            parts.push(rect(x, y - 14, 21, 28, {role: hit ? roles[i] : 'ink', dash: !hit, radius: 4}));
            if (hit) parts.push(note(x + 10, y, '●', roles[i], 15));
          }
          parts.push(title(884, y, result, 24, roles[i]));
        } else parts.push(label(492, y, result, 24, roles[i]));
      });
    } else if (chart === 'diagnose') {
      rows.forEach(([name, focus, first, second], i) => {
        const x = 196 + 388 * i;
        parts.push(box(x, 117, 296, name, roles[i], 25), t(x, 204, focus, roles[i], 25),
          note(x, 265, first, 'ink', 22), note(x, 317, second, 'ink', 22));
        if (i) parts.push(line(x - 231, 117, x - 157, 117));
      });
    } else if (chart === 'choose') {
      rows.forEach(([where, symptom, fix], i) => {
        const y = 101 + i * 77;
        parts.push(label(34, y, symptom, 23), line(429, y, 480, y, roles[i]),
          box(614, y, 246, where, roles[i], 23), line(746, y, 792, y, roles[i]), label(810, y, fix, 22));
      });
    } else if (chart === 'practice') {
      parts.push(header(heading.split('|'), [111, 421, 906]), rule(58));
      rows.forEach(([area, practice, example], i) => {
        const y = 103 + i * 77;
        parts.push(t(111, y, area, roles[i], 24),
          note(421, y, practice, 'ink', 24), line(620, y, 689, y, roles[i]), note(906, y, example, 'ink', 24));
      });
    } else if (chart === 'cases') {
      rows.forEach(([name, detail], i) => {
        const y = 83 + i * 107;
        parts.push(title(32, y, name, 23, roles[i]), label(302, y, detail, 22),
          '<image data-evidence="' + i + '" x="302" y="' + (y + 16) + '" width="815" height="79" preserveAspectRatio="xMinYMin meet"/>');
      });
    } else if (chart === 'batch') {
      rows.forEach(([name, method, result], i) => {
        const y = 100 + i * 101;
        parts.push(title(36, y, name, 26, roles[i]), label(124, y, method, 24), label(36, y + 40, result, 22));
      });
      parts.push(table([568, 686, 808, 948, 1081], 105, 74));
    } else if (chart === 'next') {
      parts.push(table([202, 454, 654, 846, 1046], 96, 55), rule(243));
      rows.forEach(([name, first, second], i) => {
        const x = 193 + i * 388;
        parts.push(t(x, 273, name, roles[i], 24), note(x, 316, first, 'ink', 22), note(x, 355, second, 'ink', 22));
      });
    }
    parts.push(rule(388), title(34, 424, lead, 23));
    return parts;
  }

  const views = {gap, evidence, design, tools, connect, context, control, trace, channels, delivery};

  function render(card, scene, cue, step, {el}) {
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
    if (view === 'deck84') {
      const boxEl = el('div', 'hd-deck84-wrap');
      boxEl.innerHTML = frame.html;
      if (frame.reference) {
        const ref = boxEl.querySelector('a[data-reference]');
        ref.href = frame.reference.href;
        ref.textContent = frame.reference.linkLabel + ' ↗';
      }
      card.append(boxEl);
      if (frame.links.length) {
        const controls = el('div', 'hd-controls');
        for (const item of frame.links) controls.append(link(item.href, item.linkLabel, 'hd-open'));
        card.append(controls);
      }
      return;
    }
    const sketch = el('div', 'hd-sketch');
    // 新增的决策步骤有独立的图，不占后面代码、实验和运行流程图的展开编号。
    const part = frames.slice(0, step).filter(f => !f.decision).length;
    const art = view === 'evaluation'
      ? evaluation(scene)
      : (frame.decision ? decisions[frame.decision](frame.selected) : views[view](part, cue.prompt));
    sketch.innerHTML = svg(scene.id + '-design-' + step, scene.steps[step], art, {height: 460});
    for (const image of sketch.querySelectorAll('image[data-evidence]')) {
      const i = Number(image.dataset.evidence);
      image.setAttribute('href', frame.evidence[i]);
      image.setAttribute('aria-label', frame.rows[i].join(' '));
    }
    card.append(sketch);
    const last = step === frames.length - 1;
    // 阅读时保留选择理由、完整案例和运行流程图，略去逐项展开的中间态。
    const cases = {evidence: [1], design: [1, 3], tools: [2], context: [2, 3], control: [1, 2], trace: [1]};
    if (frame.decision ? frame.selected : cases[view]?.includes(part)) card.classList.add('hd-case');
    if (last) card.append(el('p', 'hd-summary', scene.lead));
    const controls = el('div', 'hd-controls');
    if (frame.chart === 'practice') {
      const refs = el('div', 'hd-open hd-controls');
      for (const item of [frame, ...frame.links]) {
        refs.append(link(item.href, item.linkLabel.split(' · ')[0], 'hd-source'));
      }
      controls.append(refs);
    } else if (frame.href) {
      controls.append(link(frame.href, frame.linkLabel, 'hd-open'));
    }
    if (last && frame.chart !== 'practice') {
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
  const cuesOnly = document.currentScript.hasAttribute('data-cues-only');
  if (!cuesOnly) document.addEventListener('click', event => {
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

  // 8.4 的讲师版和公开版共用演示页，只有材料入口不同。
  {
    const {publicSlides} = window.lesson;
    const loopTitle = '末轮撤下工具后，逐题核对进步和退步';
    const oldPass = 16, newPass = 27, total = 34;
    // 两版按题号配对。上排是两版都通过的 16 题，下排是 M1 未通过的 18 题。
    // 下排按新版结果分组，先排新增通过题，再排两版都未通过的题。
    const pitch = 28, w = 22, leftX = 15, rightX = 655;
    const gained = newPass - oldPass;
    const bracket = (x, count, caption, role) => {
      const end = x + (count - 1) * pitch + w;
      const mid = (x + end) / 2;
      return [
        `<path class="cs-wire" data-role="${role}" d="M${x} 273v10H${mid - 9}l9 7 9-7H${end}v-10"/>`,
        t(mid, 321, caption, role, 26),
      ];
    };
    const grid = (x, passed) => Array.from({length: total}, (_, i) => {
      const top = i < oldPass;
      const col = top ? i + (total - 2 * oldPass) / 2 : i - oldPass;
      const left = x + col * pitch, y = top ? 199 : 246;
      const hit = i < passed;
      const role = !top && hit ? 'tool' : 'ink';
      return [
        rect(left, y - 16, w, 32, {role, radius: 4, dash: !hit}),
        hit ? t(left + w / 2, y, '✓', role, 20) : [],
      ];
    });
    const overview = svg('iteration84', loopTitle, [
      t(264, 102, '旧版 · M1', 'ink', 30),
      t(904, 102, '复测 · M2', 'ink', 30),
      t(264, 151, '通过 16 / 34 题', 'ink', 26),
      t(904, 151, '通过 27 / 34 题', 'tool', 26),
      note(584, 99, '末轮申请查询 13 → 0 题', 'gate', 23),
      line(430, 131, 738, 131),
      note(584, 164, '目标行为已改变', 'ink', 22),
      '<g transform="translate(0 49)">',
      grid(leftX, oldPass), grid(rightX, newPass),
      t(584, 170, '无退步', 'ink', 22),
      line(515, 199, 653, 199),
      bracket(leftX, total - oldPass, `${total - oldPass} 题未通过`, 'ink'),
      bracket(rightX, gained, `新增通过 ${gained} 题`, 'tool'),
      bracket(rightX + gained * pitch, total - newPass, `${total - newPass} 题仍未通过`, 'ink'),
      '</g>',
      line(1058, 386, 939, 418, 'ink', [1008,418]), title(912, 418, '进入下一轮排查', 23, 'ink', 'end'),
    ], {height: 460});
    // 原文截图链接到保留题号、原问及评分的 Inspect 截图。
    const reviewShot = (key, x, y, width, height) =>
      `<foreignObject x="${x}" y="${y}" width="${width}" height="${height}" style="background:#fffdf8;border-left:3px solid #8493a2;box-sizing:border-box;padding:2px 7px"><a xmlns="http://www.w3.org/1999/xhtml" href="materials/m-series/inspect/84/${key}.png" target="_blank" rel="noopener" aria-label="放大查看 ${key} 评分记录">
        <img src="materials/m-series/inspect/84/${key}-reason.png" alt="${key} Inspect 复核原文" style="display:block;width:100%;height:100%;object-fit:contain;cursor:zoom-in"/>
      </a></foreignObject>`;
    // 书签跟随网页口播停点。PPT 合并相邻停点时，逐字稿仍只在实际切到 Inspect 时显示链接。
    const articles = {
      'p18-step-9': {linkLabel: 'LangChain · 收敛控制',
        href: 'https://www.langchain.com/blog/improving-deep-agents-with-harness-engineering#:~:text=We%20inject%20time%20budget%20warnings'},
      'p18-step-10': {linkLabel: 'LangChain · 上下文工程',
        href: 'https://www.langchain.com/blog/context-engineering-for-agents#:~:text=General%20categories%20of%20context%20engineering'},
      'p18-step-11': {linkLabel: 'Anthropic · 简化 Harness',
        href: 'https://www.anthropic.com/engineering/harness-design-long-running-apps#:~:text=simplify%20the%20harness%20without%20degrading'},
    };
    const diagnose = {href: window.ch08Bookmark('code-diagnose-1').url + '#code-diagnose-1', linkLabel: '查看完整排查指令'};
    const inspectByCue = new Map();
    function inspectLink(id, prefix = 'Inspect · ') {
      const {url, label, fallback} = window.ch08Bookmark(id);
      return publicSlides || url === fallback
        ? {href: fallback, linkLabel: label + '（截图）'}
        : {href: url, linkLabel: prefix + label};
    }
    for (const scene of window.lesson.sourceScenes) {
      for (const cue of scene.cues) {
        if (articles[cue.id]) cue.material = articles[cue.id];
        if (cue.id === 'p17-step-3') cue.material = diagnose;
        if (!cue.frame.bookmarks) continue;
        const links = cue.frame.bookmarks.map(id => inspectLink(id));
        // 静态站没有原档服务，沿用原有的两张截图分别展示回答与复核。
        if (publicSlides && cue.frame.bookmarks.includes('log-84-m3-d36-messages')) {
          links[0].linkLabel = 'D36 · 第 6 轮回答（截图）';
          links.push(inspectLink('log-84-m3-d36-scoring'));
        }
        const reference = cue.frame.reference && inspectLink(cue.frame.reference, '');
        cue.inspect = {links, reference};
        inspectByCue.set(cue.id, cue.inspect);
      }
    }
    // 第二项依次为原稿场景和停点（从 1 起），第一个停点用于从 PPT 打开逐字稿。
    const lesson = (id, [source, ...stops], heading, lead, parts, ...links) => {
      const [cue, ...also] = stops.map(n => source + '-step-' + n);
      const records = [cue, ...also].map(key => inspectByCue.get(key)).filter(Boolean);
      for (const record of records) links.push(...record.links);
      const frame = {html: cuesOnly ? null : svg(id, heading,
        ['<g transform="translate(0 17)">', parts, '</g>'], {height: 460}),
        reference: records.find(record => record.reference)?.reference,
        // 静态版的对话和复核可能共用同一张截图。
        links: links.filter((item, i) => links.findIndex(other => other.href === item.href) === i)};
      return {id, title: heading, lead, layout: 'harness-design', view: 'deck84',
        frames: [frame], steps: [heading], cues: [{id: cue, also, frame}]};
    };
    // 画面保留原始像素比例。截取日志字段时，点击局部可回看带上下文的原图。
    const detail = (key, x, y, w, h, description, full = key) =>
      `<foreignObject x="${x}" y="${y}" width="${w}" height="${h}">
        <a xmlns="http://www.w3.org/1999/xhtml" href="materials/m-series/inspect/84/m3-d36-${full}.png" target="_blank" rel="noopener" aria-label="放大查看${description}" style="display:block;width:100%;height:100%">
          <img src="materials/m-series/inspect/84/m3-d36-${key}.png" alt="${description}" style="display:block;width:100%;height:100%;object-fit:contain;cursor:zoom-in"/>
        </a></foreignObject>`;
    const coverage = (cx, cy, matches) => Array.from({length: 14}, (_, i) => {
      const x = cx + (i - 6.5) * 28, ok = i < matches;
      return [rect(x - 11.5, cy - 14, 23, 28, {role: ok ? 'tool' : 'ink', dash: !ok, radius: 4}),
        ok ? t(x, cy, '✓', 'tool', 18) : []];
    });
    // 两张复核截图仅展示原文中与改判直接相关的一句，点击可读完整评分。
    const reviewExcerpt = (sample, cx, y, left, top, width, description) =>
      `<foreignObject x="${cx - width / 2 - 10}" y="${y}" width="${width + 20}" height="46">
        <a xmlns="http://www.w3.org/1999/xhtml" href="materials/m-series/inspect/84/m3-${sample}.png" target="_blank" rel="noopener" aria-label="放大查看 ${sample.toUpperCase()} 评分记录" style="display:block;position:relative;overflow:hidden;padding:4px 10px;background:white;cursor:zoom-in">
          <span style="display:block;overflow:hidden;width:${width}px;height:38px">
            <img src="materials/m-series/inspect/84/m3-${sample}-reason.png" alt="${description}" width="664" height="114" style="display:block;max-width:none;transform:translate(-${left}px,-${top}px)"/>
          </span>
        </a></foreignObject>`;
    // 按原图坐标取出关键字段，点击可以核对相邻事件或完整评分。
    const traceCrop = (source, cx, y, [left, top, width, height], description, scale = 1) => {
      const url = 'materials/m-series/inspect/84/' + source + '.png';
      return `<foreignObject x="${cx - width * scale / 2}" y="${y}" width="${width * scale}" height="${height * scale}">
        <a xmlns="http://www.w3.org/1999/xhtml" href="${url}" aria-label="放大查看${description}" target="_blank" rel="noopener"
           style="display:block;overflow:hidden;width:100%;height:100%;cursor:zoom-in">
          <img src="${url}" alt="${description}" style="display:block;max-width:none;transform-origin:top left;transform:scale(${scale}) translate(-${left}px,-${top}px)"/>
        </a></foreignObject>`;
    };
    const shot = (key,x,y,w,h) =>
      `<image href="materials/m-series/inspect/${key}.png" x="${x}" y="${y}" width="${w}" height="${h}" style="mix-blend-mode:multiply"/>`;
    const highlight = (x,y,w,h,role) =>
      `<rect class="cs-wire" data-role="${role}" x="${x}" y="${y}" width="${w}" height="${h}" rx="6" style="fill:none"/>`;
    const excerpt = (key,x,y,w,h,view) =>
      `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${view}" style="mix-blend-mode:multiply">
      <image href="materials/external/design/${key}.png" width="1328" height="${key==='eval'?254:354}"/></svg>`;
    const fork = () => [line(528,137,276,202,'ink',[299,153]),line(640,137,892,202,'ink',[869,153])];

    // 目录是播放顺序的唯一来源。节内层级不改变整课的 segment 和翻节边界。
    const unit = (topic, blocks) => blocks.flat().map((page, index) => {
      window.lesson.pptCodes[page.id] = topic.split(' ')[0] + ' · ' + (index + 1);
      return {...page, topic};
    });
    const block = (subtopic, pages) => pages.map(page => ({...page, subtopic}));
    const slides = [
      ...unit('8.4.1 迭代总览', [
        lesson('p15', ['p15', 1, 2], '用评测驱动 Agent Harness 迭代',
          '沿用第 7 课 Workflow 的底座、题集与“人抽查 + Agent 扫全量”。到了 Agent，三步闭环骨架不变，但每步多出一块核心工作：评什么加依据/红线/稳定性；怎么查沿循环分清 Harness 还是模型；怎么改与验防副作用并在模型升级后重审分工。', [
            ...[
              ['count', '评什么（8.4.2）', '定成功标准与核心指标', '+ 轨迹依据 · 红线 · 稳定性'],
              ['inspect', '怎么查（8.4.3）', '从运行记录定位断点', '+ 分清 Harness 还是模型'],
              ['wrench', '怎么改与验（8.4.4）', '一次改一项，同题复测', '+ 防副作用 · 升级重审分工'],
            ].map(([symbol, name, action, delta], i) => {
              const x = 188 + 396 * i;
              return [
                icon(symbol, x, 114, 104),
                t(x, 202, name, 'ink', 32),
                note(x, 248, action, 'ink', 23),
                box(x, 302, 344, delta, 'tool', 21),
                i < 2 ? line(x + 94, 114, x + 302, 114) : [],
              ];
            }),
            '<path class="cs-wire" data-role="tool" d="M980 342 Q980 392 925 392 H766 M402 392 H243 Q188 392 188 342 l-11 14 m11 -14 l11 14"/>',
            t(584, 392, '把失败题带入下一轮', 'tool', 27),
          ]),
        lesson('p15versions', ['p15', 3, 4], 'Inspect · 四版检索助手的整题通过率',
          'MiniMax-M4 · 同一套 34 道开发题', [
            rect(0, 71, 830, 278, {role: 'ink', radius: 14}),
            `<foreignObject x="10" y="81" width="810" height="259">
              <a data-reference="screenshot" xmlns="http://www.w3.org/1999/xhtml" href="materials/m-series/inspect/inspect-batches.png" target="_blank" rel="noopener" aria-label="放大查看 Inspect 四版评测记录" style="display:block;cursor:zoom-in">
                <img src="materials/m-series/inspect/inspect-batches.png" alt="Inspect Tasks · MiniMax-M4 四版整题通过率 47.1%、79.4%、85.3%、88.2%" style="display:block;width:100%"/>
              </a>
            </foreignObject>`,
            t(1016, 119, 'Harness 迭代', 'ink', 26),
            ...['初版 Agent', '末轮强制作答', '权限控制与错误恢复', '按数据集分组取证'].map((change, i) => {
              const y = 81 + (76 + 44 * i) * 810 / 720;
              const role = i === 3 ? 'tool' : 'ink';
              return [
                line(874, y, 835, y, role),
                rect(874, y-20, 284, 40, {role, radius: 10}),
                label(1016, y, change, 23, role, 'middle'),
              ];
            }),
          ]),
      ]),
      ...unit('8.4.2 定义成功标准与核心指标', [
        block('单题验收与日志', [
          lesson('p15c', ['p16', 1, 2], '不锁路径的四栏成功标准：结果、依据、红线、代价',
            '只约束结果与边界，不锁死路径。结果正确、依据充分且不触红线（一票否决），整题才通过；代价另记。同时覆盖“该做与不该做（不编造）”。M3 的 D36 列对了 14 个 ID，但 380 行原文仅覆 1 份，人工复核未过。', [
              box(144, 88, 224, '结果正确', 'ink', 28), t(278, 88, '＋', 'ink', 26),
              box(420, 88, 224, '依据充分', 'ink', 28), t(554, 88, '＋', 'ink', 26),
              box(704, 88, 240, '红线一票否决', 'gate', 27),
              '<path class="cs-wire" data-role="ink" opacity=".45" stroke-dasharray="6 5" d="M848 56v64"/>',
              box(1004, 88, 256, '代价另记', 'tool', 27),
              '<path class="cs-wire" data-role="ink" opacity=".65" d="M144 120v44 M420 120v44"/>',
              rect(24, 164, 920, 236, {role: 'ink', radius: 14}),
              t(484, 206, '实证 · M3 的 D36（查找机械臂叠毛巾数据集）', 'ink', 25),
              coverage(254, 276, 14), coverage(714, 276, 1),
              t(254, 342, '14 个 ID 全对（auto = 1）', 'tool', 26),
              t(714, 342, '仅 1 份有原文（whole = 0）', 'gate', 26),
              line(432, 342, 532, 342, 'gate'),
              t(484, 424, '结果对 ≠ 依据够 · 关键任务必须抽查轨迹', 'gate', 25),
            ]),
          lesson('p15d', ['p16', 3], 'Agent 全量日志比 Workflow 多记 4 项',
            '承接第 7 课全量日志底座，Agent 阶段必须沿单轮执行链多记四项：每轮实际视野、提议与执行分离、结构化停点、动态代价与批次元数据。少记任意一项，后续归因就会变成猜。', [
              // 上方挂接 ① 与 ②
              rect(42, 34, 430, 102, {role: 'tool', radius: 12}),
              t(257, 70, '① 每轮实际视野', 'tool', 26),
              note(257, 108, '发给模型的完整消息 + 可用工具', 'ink', 21),
              line(156, 136, 156, 192, 'tool'),

              rect(560, 34, 512, 102, {role: 'tool', radius: 12}),
              t(816, 70, '② 提议与执行分离', 'tool', 26),
              note(816, 108, '模型申请了什么 vs 程序执行/拦截了什么', 'ink', 21),
              line(640, 136, 584, 192, 'tool'),

              // 中间主轴：单轮执行链
              box(156, 224, 224, '模型输入', 'ink', 27), line(276, 224, 326, 224),
              box(446, 224, 224, '模型提议', 'ink', 27), line(566, 224, 616, 224),
              box(736, 224, 224, '程序执行', 'ink', 27), line(856, 224, 906, 224),
              box(1026, 224, 224, '停点 / 回传', 'gate', 27),

              // 下方挂接 ④ 与 ③
              '<path class="cs-wire" data-role="ink" d="M56 274v12H364l12 9 12-9H696v-12"/>',
              rect(42, 312, 654, 102, {role: 'ink', radius: 12}),
              t(369, 348, '④ 动态代价与批次元数据', 'ink', 26),
              note(369, 386, '每题请求数 · 查询数 · Token · 模型与代码版本', 'ink', 21),

              line(1026, 256, 1026, 312, 'gate'),
              rect(738, 312, 412, 102, {role: 'gate', radius: 12}),
              t(944, 348, '③ 结构化停点', 'gate', 26),
              note(944, 386, '交付 / 撞上限 / 权限拒 / 异常', 'ink', 21),
            ]),
        ]),
        block('整批读法与实战对照', [
          lesson('p15f', ['p16', 4], '整批指标的三栏读法：质量、代价、稳定性',
            '读整批结果不能只盯总通过率，应按题号拆成质量、代价、稳定性三栏：质量分开交付与通过，代价只在共同通过题配对，稳定性按交付方式区分 pass@k 与 pass^k。', [
              // 左侧：质量 + 代价
              rect(26, 56, 466, 146, {role: 'tool', radius: 12}),
              t(259, 98, '① 质量 · 交付与通过分开', 'tool', 27),
              note(259, 142, '未交付样本留在分母', 'ink', 22),
              note(259, 178, '自动判分与人工复核并排看', 'ink', 22),

              rect(26, 232, 466, 146, {role: 'tool', radius: 12}),
              t(259, 274, '② 代价 · 只比共同通过题', 'tool', 27),
              note(259, 318, '两版都通过的题配对比查询/Token', 'ink', 22),
              note(259, 354, '提前放弃调用少，不是省钱', 'ink', 22),

              // 虚线分隔
              '<path class="cs-wire" data-role="ink" opacity=".35" stroke-dasharray="7 6" d="M532 52v336"/>',

              // 右侧：稳定性分叉图
              t(850, 74, '③ 稳定性 · 单次 80% 跑 3 次', 'ink', 27),
              ...[true, false, true].map((ok, i) => {
                const x = 850 + (i - 1) * 78, role = ok ? 'tool' : 'gate';
                return [rect(x - 28, 108, 56, 56, {role, radius: 9}), t(x, 136, ok ? '✓' : '×', role, 34)];
              }),
              line(772, 174, 694, 218, 'tool', [730, 198]),
              line(928, 174, 1006, 218, 'gate', [970, 198]),
              box(694, 250, 248, '可自动挑答案', 'tool', 23),
              box(1006, 250, 248, '直接交给用户', 'gate', 23),
              t(694, 312, 'pass@3 = 99.2%', 'tool', 27),
              t(1006, 312, 'pass^3 = 51.2%', 'gate', 27),
              note(694, 354, '至少成功一次', 'ink', 22),
              note(1006, 354, '三次全部成功', 'ink', 22),
            ]),
          lesson('p15e', ['p16', 5, 6], '按题号核对判分、代价与停点',
            '从两份判定找出需要抽查的题。比较共同通过题的代价，再按停止原因归类。', [
              t(290, 56, '左 · 哪两题需要复核？', 'ink', 27),
              '<path class="cs-wire" data-role="ink" opacity=".35" d="M30 82H552"/>',
              note(290, 122, 'M3-E03  ·  同一批 34 题', 'ink', 22),
              t(141, 182, '程序通过 31 题', 'ink', 26),
              line(251, 182, 310, 182),
              t(441, 182, '复核通过 29 题', 'tool', 26),
              t(290, 256, '按题号找出判定不同的两题', 'gate', 24),
              note(290, 325, 'D34   首选推荐缺少任务原文', 'ink', 24),
              note(290, 383, 'D36   名单正确，缺少逐份原文', 'ink', 24),
              // 竖向分隔
              '<path class="cs-wire" data-role="ink" opacity=".35" stroke-dasharray="7 6" d="M584 44v384"/>',

              // 右上：共同通过题代价配对
              t(878, 56, '右上 · 共同通过题代价配对', 'tool', 26),
              rect(618, 96, 520, 126, {role: 'tool', radius: 12}),
              t(878, 134, '末轮收尾前后 · 全批 72.3 万 → 88.9 万 Token', 'ink', 22),
              t(878, 184, '共同通过 16 题 · 19.2 万 → 20.6 万 Token', 'tool', 22),

              // 右下：收尾前未交付 18 题停点分布
              t(878, 258, '右下 · 收尾前未交付 18 题停点', 'gate', 26),
              ...[
                ['撞轮次上限', 310, '13 题', 'gate'],
                ['外部异常', 72, '3 题', 'ink'],
                ['权限拒绝', 48, '2 题', 'ink'],
              ].map(([lbl, w, cnt, role], i) => {
                const y = 304 + i * 44;
                return [
                  title(618, y, lbl, 22, 'ink'),
                  rect(748, y - 14, w, 26, {role, radius: 5}),
                  title(760 + w, y, cnt, 22, role),
                ];
              }),
            ]),
        ]),
      ]),
      ...unit('8.4.3 定位失败原因', [
        block('排查顺序与链路', [
          lesson('p16diag', ['p17', 1], '先归类再排优先级：红线 → 共性停点 → 抽查通过题',
            '拿到一批运行记录，按漏斗收口：先按结果分层，再按行为归类（该停没停、选错工具、拿到反馈没用上），最后按优先级三原则筛出最值得查的一类。', [
              box(208, 66, 260, '整批结果分层', 'ink', 24), line(346, 66, 424, 66),
              box(584, 66, 296, '按行为归类', 'ink', 24), line(740, 66, 818, 66),
              box(972, 66, 280, '优先级三原则', 'tool', 24),
              ...[
                ['lock', '① 红线最优先', '越权 / 越界动作最先查'],
                ['count', '② 高频共性停点', '先抓末轮撞上限，不追偶发限流'],
                ['inspect', '③ 抽查通过题', '防结果蒙对、过程缺依据'],
              ].map(([symbol, action, example], i) => {
                const x = 188 + 396 * i;
                return [icon(symbol, x, 198, 108), t(x, 288, action, i === 0 ? 'gate' : 'ink', 30),
                  note(x, 338, example, 'ink', 22),
                  i < 2 ? line(x + 92, 198, x + 304, 198) : []];
              }),
              `<foreignObject x="140" y="384" width="888" height="40" data-role="tool">
                <div xmlns="http://www.w3.org/1999/xhtml" style="text-align:center;font:21px/40px var(--p-body);color:var(--ct)">
                  <a data-reference="article" href="https://www.langchain.com/blog/improving-deep-agents-with-harness-engineering#:~:text=The%20Trace%20Analyzer%20Skill" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline;cursor:pointer">参考 · LangChain Trace Analyzer 先批量归类轨迹，再挑重点下钻 ↗</a>
                </div>
              </foreignObject>`,
            ]),
          lesson('p17diag', ['p17', 2], '沿执行链逐段找断点：前段未核实不跳下段',
            '沿 8.2 工具往返链条把一次行动拆成四段逐段核对：提议、执行、送达、使用。先分清是 Harness 哪一环的问题，还是模型本身误判。核心纪律：前一段没核实通过，不准跳到下一段猜原因。', [
              ...[
                ['① 提议', '发起前看到了什么？', '工具与预算合理吗', 'ink'],
                ['② 执行', '程序改写或拒绝了吗？', '有无截断？覆盖了谁？', 'ink'],
                ['③ 送达', '进下轮输入了吗？', '有无同轮中断或裁历史', 'gate'],
                ['④ 使用', '证据齐仍答错吗？', '先查约束，最后查模型', 'tool'],
              ].map(([name, q1, q2, role], i) => {
                const x = 146 + i * 292;
                return [
                  box(x, 114, 224, name, role, 29),
                  i < 3 ? line(x + 124, 114, x + 168, 114) : [],
                  line(x, 146, x, 184, role),
                  rect(x - 126, 184, 252, 134, {role: i === 2 ? 'gate' : 'ink', radius: 12}),
                  t(x, 230, q1, i === 2 ? 'gate' : 'ink', 23),
                  note(x, 280, q2, 'ink', 21),
                ];
              }),
              rect(134, 356, 900, 62, {role: 'gate', radius: 10}),
              t(584, 387, '核心纪律：前一段没核实通过，不准跳到下一段猜原因', 'gate', 26),
            ]),
        ]),
        block('人机协作查日志', [
          lesson('p18diag', ['p17', 3], '让 AI 批量查日志，人管视角与抽查',
            '真实开发里几十上百份日志由 Coding Agent 批量扫；人学排查框架不是当人肉扫描仪，而是给 AI 定视角、防瞎归因、抽查原始记录并拍板优先级。', [
              // 左侧：人机双向协作
              icon('model', 120, 128, 76),
              t(330, 108, 'AI · 只读扫全量', 'tool', 28),
              note(330, 148, '分层归类 · 摘轮次与反例', 'ink', 22),

              line(270, 192, 270, 246, 'tool'),

              icon('inspect', 120, 304, 76),
              t(330, 284, '人 · 定视角与抽查', 'ink', 28),
              note(330, 324, '核对原始记录 · 拍板先改谁', 'ink', 22),

              // 箭头连向右侧提示词骨架
              line(500, 214, 574, 214, 'tool'),

              // 右侧：只读排查提示词 3 条硬约束
              rect(584, 62, 558, 314, {role: 'ink', radius: 14}),
              t(863, 108, '只读排查提示词 · 三条硬约束', 'tool', 27),
              '<path class="cs-wire" data-role="ink" opacity=".35" d="M610 138H1116"/>',
              title(616, 184, '1. 只读日志，严禁直接改代码', 24, 'gate'),
              title(616, 248, '2. 按结果分层、按行为归类', 24, 'ink'),
              title(616, 312, '3. 沿四段举证，并给同轮反例', 24, 'ink'),
            ], diagnose),
        ]),
      ]),
      ...unit('8.4.4 改进、验证与社区共识', [
        block('总 · 改与验的通用纪律', [
          lesson('p19', ['p18', 1], '改与验的通用纪律：Harness 在前，一次只改一项',
            '改动顺序：断在哪段就优先改直接控制这一段的 Harness 模块，换模型放在最后。验证纪律：一次只改一项，按题拆四类（双过 / 新增 / 退步 / 双错）决定保留、继续改还是撤回。', [
              // 左侧：改动顺序
              t(252, 62, '改动顺序：先外层后模型', 'ink', 27),
              box(252, 134, 412, '① 先改外层 Harness', 'tool', 27),
              note(252, 186, '工具 · 上下文 · 运行控制 · 验收', 'ink', 22),
              line(252, 214, 252, 266, 'ink'),
              box(252, 302, 412, '② 换模型放在最后', 'ink', 27),
              note(252, 356, '外层未修好，换强模型仍卡断点', 'ink', 22),

              // 竖向分隔
              '<path class="cs-wire" data-role="ink" opacity=".35" stroke-dasharray="7 6" d="M512 48v344"/>',

              // 右侧：单变量 + 四象限
              t(842, 62, '一次只改一项 · 按题拆四类', 'tool', 27),
              rect(558, 104, 270, 124, {role: 'tool', radius: 12}),
              t(693, 148, '新增通过', 'tool', 26), note(693, 192, '核实改善原因', 'ink', 22),

              rect(856, 104, 270, 124, {role: 'gate', radius: 12}),
              t(991, 148, '原本过 → 退步', 'gate', 26), note(991, 192, '超底线 → 撤回', 'ink', 22),

              rect(558, 252, 270, 124, {role: 'ink', radius: 12}),
              t(693, 296, '两边都过', 'ink', 26), note(693, 340, '配对核查代价', 'ink', 22),

              rect(856, 252, 270, 124, {role: 'ink', dash: true, radius: 12}),
              t(991, 296, '两边都错', 'ink', 26), note(991, 340, '查下一个断点', 'ink', 22),
            ]),
        ]),
        block('分 · 三大实战对照', [
          lesson('p20check', ['p18', 2, 3], '实战 1 · 停不下来 / 不交卷：扩预算 vs 末轮收尾',
            '末轮仍挂查询工具导致 13 题撞上限未交付（断点在运行控制）。对照两方案：放宽 6→16 轮 Token 增至 3.67 倍、通过持平且退步 D28/D30 → 撤回；末轮撤工具+收尾，撞上限 13→0、通过 16→27 无退步 → 采纳。', [
              // 顶部问题与分叉
              box(584, 58, 690, '断点：末轮仍挂工具 → 13 题撞上限未交付', 'gate', 25),
              line(440, 90, 292, 134, 'gate', [340, 102]),
              line(728, 90, 876, 134, 'tool', [828, 102]),

              // 左支：放宽上限（撤回）
              rect(28, 136, 526, 276, {role: 'gate', radius: 14}),
              t(291, 178, '方案 A · 放宽 6→16 轮（撤回）', 'gate', 27),
              title(54, 232, '6 轮', 22, 'ink'), rect(126, 218, 100, 28, {role: 'ink', radius: 5}), title(238, 232, '39.4 万', 22, 'ink'),
              title(54, 282, '16 轮', 22, 'gate'), rect(126, 268, 310, 28, {role: 'gate', radius: 5}), title(446, 282, '144.5 万', 22, 'gate'),
              t(291, 340, 'Token 3.67× · 通过持平 3 / 8', 'gate', 24),
              note(291, 382, '另测 8 道难题 · D28、D30 退步', 'ink', 22),

              // 右支：末轮撤工具（采纳）
              rect(614, 136, 526, 276, {role: 'tool', radius: 14}),
              t(877, 178, '方案 B · 末轮撤工具+收尾（采纳）', 'tool', 27),
              box(756, 250, 234, '撞上限 13 → 0', 'tool', 25),
              box(1008, 250, 234, '通过 16 → 27', 'tool', 25),
              t(877, 326, '原有 16 题均通过 · 仍有 1 题未交付', 'tool', 24),
              note(877, 376, '预算不变，对症补齐收敛机制', 'ink', 22),
            ]),
          lesson('p22paging', ['p18', 4], '实战 2 · 方案 A：分页回读（撤回）',
            '面对 M3 窗口截断，先试分页回读（result_id + page_token）。在 15 道截断题上复测，整题通过从 11 降至 9，目标题 D14、D36 仍未修好，D08、D30 退步；翻页耗轮次且未改返回结构，直接撤回退回 M3。', [
              box(584, 52, 740, 'M3 截断 15 题对照 · 方案 A：加分页回读（M4-A）', 'gate', 25),
              // 左：15 题数据对照
              rect(28, 114, 536, 294, {role: 'gate', radius: 14}),
              t(296, 158, '15 道截断题整题通过', 'ink', 26),
              title(54, 218, 'M3 基线', 23, 'ink'),
              rect(192, 202, 242, 30, {role: 'ink', radius: 6}),
              title(448, 218, '11 / 15', 24, 'ink'),
              title(54, 276, '分页 M4-A', 23, 'gate'),
              rect(192, 260, 198, 30, {role: 'gate', radius: 6}),
              title(404, 276, '9 / 15（-2）', 24, 'gate'),
              t(296, 336, '目标题 D14、D36 未修好', 'gate', 23),
              note(296, 378, 'D08、D30 退步 · 仅 3/15 题成功续读', 'ink', 21),
              // 右：为何失效 + 撤回结论
              rect(604, 114, 536, 294, {role: 'ink', radius: 14}),
              t(872, 158, '顺序翻页没改返回结构', 'ink', 26),
              rect(646, 198, 178, 86, {role: 'gate', radius: 10}),
              t(735, 228, '第 1 页 · 80 行', 'gate', 21),
              note(735, 262, '全是同一 ID', 'ink', 19),
              line(832, 241, 910, 241, 'gate'),
              note(871, 216, '耗 1 轮', 'gate', 19),
              rect(918, 198, 178, 86, {role: 'gate', dash: true, radius: 10}),
              t(1007, 228, '第 2 页 · 80 行', 'gate', 21),
              note(1007, 262, '仍可能同一 ID', 'ink', 19),
              box(872, 348, 360, '撤回，退回 M3 重做', 'gate', 26),
            ]),
          lesson('p22', ['p18', 5, 6], '实战 2 · 方案 B：按 ID 分组取证（保留）',
            '退回 M3 改为可选参数 evidence_terms 按 ID 分组轮流取样。先固定同条 SQL 离线验证（80 行 1/14 → 42 行 14/14），再全量回归核对：不看净增 1 题，拆开目标机制证实与退步解耦决定保留。', [
              ...[
                [22, '顺序截取（M3）', '80 行 · 1 / 14', 1, 'gate'],
                [598, '按 ID 分组（M4）', '42 行 · 14 / 14', 14, 'tool'],
              ].map(([x, name, stat, covered, role]) => [
                rect(x, 38, 548, 166, {role, radius: 12}),
                title(x + 22, 74, name, 25, role),
                title(x + 526, 74, stat, 24, role, 'end'),
                Array.from({length: 14}, (_, i) => [
                  rect(x + 23 + i * 36, 106, 30, 38, {role: i < covered ? role : 'ink', dash: i >= covered, radius: 4}),
                  i < covered ? t(x + 38 + i * 36, 125, '✓', role, 21) : [],
                ]),
                note(x + 274, 176, covered === 1 ? '固定同条 SQL 离线回放' : '可选参数 evidence_terms · 零侵入', 'ink', 21),
              ]),
              // 下半部：两张极简留撤卡 + 一句底栏
              rect(22, 238, 548, 114, {role: 'tool', radius: 12}),
              t(296, 276, '目标机制证实', 'tool', 26),
              note(296, 322, 'D14、D36 用分组补齐证据', 'ink', 23),

              rect(598, 238, 548, 114, {role: 'gate', radius: 12}),
              t(872, 276, '退步与改动解耦', 'gate', 26),
              note(872, 322, 'D30、D31 均未调用分组', 'ink', 23),

              t(584, 398, '保留确定性有效且零侵入的能力；退步题转入下轮', 'tool', 24),
            ]),
          lesson('p24', ['p18', 7, 8], '实战 3 · 换模型对照：先看质量与取证，再看代价与反例',
            '固定普通查询工具 只换模型。D36 上 MiniMax 380 行仅覆 1 份，Kimi 用 ROW_NUMBER() 一次覆全 14 份；共同 27 题查询 199 vs 74；但 D32 暴露 Kimi 缺证据时编造命令；末轮收尾触发 18→1，仍需撤除对照才知道是否必要。', [
              t(584, 54, '固定普通查询工具 · D36 原文覆盖对照（14 个目标）', 'ink', 26),
              ...[0, 1].map(j => {
                const x = 36 + 590 * j;
                return [
                  title(x, 108, j ? 'Kimi（ROW_NUMBER 分组）' : 'MiniMax（380 行未分组）', 25, j ? 'tool' : 'ink'),
                  title(x + 516, 108, j ? '14 / 14' : '1 / 14', 28, j ? 'tool' : 'gate', 'end'),
                  Array.from({length: 14}, (_, i) => [
                    rect(x + i * 37, 134, 30, 38, {role: j || !i ? 'tool' : 'ink', dash: !j && !!i, radius: 4}),
                    j || !i ? t(x + i * 37 + 15, 153, '✓', 'tool', 22) : [],
                  ]),
                ];
              }),
              // 下方 3 条大字结论卡
              line(584, 192, 584, 232, 'ink'),
              ...[
                ['① 共同 27 题代价', '查询 199 → 74 次', '整题通过 29 → 31', 'tool'],
                ['②', '缺依据时编造命令', '能力强 ≠ 边界稳', 'gate'],
                ['③ 末轮收尾 18 → 1', '唯一 1 次用在 D36', '低频规则不能盲删', 'tool'],
              ].map(([h, v, s, role], i) => {
                const x = 198 + i * 386;
                return [
                  rect(x - 174, 236, 348, 162, {role, radius: 12}),
                  i === 1 ? `<foreignObject x="${x - 170}" y="254" width="340" height="44" data-role="gate">
                    <div xmlns="http://www.w3.org/1999/xhtml" style="text-align:center;font:22px/44px var(--p-title);color:var(--ct)">
                      ${h} <a data-reference target="_blank" rel="noopener" style="color:inherit"></a>
                    </div></foreignObject>` : t(x, 276, h, role, 24),
                  t(x, 324, v, 'ink', 25),
                  note(x, 368, s, 'ink', 21),
                ];
              }),
            ]),
        ]),
        block('总 · 社区共识、标准流程与升维', [
          lesson('p25', ['p18', 9, 10, 11], '社区共识 · 常见瓶颈的工程解法与模型演进',
            '把前面三类实战放到行业工程实践里看：收敛控制（LangChain/OpenAI）、工具与上下文（Anthropic/LangChain/OpenAI）、模型升级后重审旧假设（Anthropic/Cursor）。点击截图查看原文。', [
              ...[
                {
                  x: 18, role: 'tool', head: '1. 收敛控制',
                  l1: '· 剩余预算提醒（上下文）', l2: '· 死循环检测打断（运行控制）',
                  img: 'materials/external/design/langchain-harness.png', fit: 'cover', pos: 'center 62%',
                  src: 'LangChain · OpenAI Agents',
                },
                {
                  x: 401, role: 'tool', head: '2. 工具返回与上下文',
                  l1: '· 按任务选择证据', l2: '· 压缩时保留来源与原文',
                  img: 'materials/external/design/context.png', fit: 'contain', pos: 'center',
                  src: 'LangChain · Context Engineering',
                },
                {
                  x: 784, role: 'ink', head: '3. 模型升级重审分工',
                  l1: '· 写出旧假设 → 逐项撤测', l2: '· 权限 / 验收 / 日志永不交出',
                  img: 'materials/external/design/anthropic-harness-evolution.png', fit: 'contain', pos: 'center',
                  src: 'Anthropic (2026) · Cursor',
                },
              ].map(({x, role, head, l1, l2, img, fit, pos, src}, i) => {
                const article = articles['p18-step-' + [9, 10, 11][i]];
                const cx = x + 183;
                return [
                  rect(x, 22, 366, 404, {role, radius: 14}),
                  t(cx, 62, head, role, 26),
                  `<path class="cs-wire" data-role="${role}" opacity=".35" d="M${x + 20} 88H${x + 346}"/>`,
                  title(x + 22, 128, l1, 21, 'ink'),
                  title(x + 22, 168, l2, 21, 'ink'),
                  `<foreignObject x="${x + 18}" y="198" width="330" height="168">
                    <a xmlns="http://www.w3.org/1999/xhtml" href="${article.href}" aria-label="${article.linkLabel}" target="_blank" rel="noopener"
                       style="display:block;width:100%;height:100%;border:1px solid #c9d2cd;border-radius:8px;overflow:hidden;background:#fff;cursor:pointer;box-sizing:border-box">
                      <img src="${img}" alt="${head}" style="display:block;width:100%;height:100%;object-fit:${fit};object-position:${pos}"/>
                    </a>
                  </foreignObject>`,
                  note(cx, 398, src, 'ink', 20),
                ];
              }),
            ]),
          lesson('p26', ['p18', 12], '标准工程流程 · 工具与 Harness 改完后的检查闭环',
            '落到真实开发里，改 Harness 代码通常也交给 Coding Agent；人最核心的职责是严控变量，并按社区共识的四步标准检查流程完成验证与留撤。', [
              ...[
                ['01 只改一项', '人定方案拍板', '约束 AI 单次只动一处', 'tool'],
                ['02 离线验行为', '固定输入重放', '先验生效与红线 100%', 'tool'],
                ['03 整批查四象限', '拆新增与退步', '共同题比代价 · 抽查通过', 'tool'],
                ['04 定留撤 + 沉淀', '权衡收益与退步', '失败题加入回归集', 'ink'],
              ].map(([head, l1, l2, role], i) => {
                const x = 18 + i * 292;
                const cx = x + 128;
                return [
                  rect(x, 54, 256, 236, {role, radius: 14}),
                  box(cx, 102, 212, head, role, 23),
                  t(cx, 178, l1, 'ink', 22),
                  note(cx, 230, l2, 'ink', 20),
                  i < 3 ? line(x + 260, 172, x + 288, 172, 'tool') : [],
                ];
              }),
              '<path class="cs-wire" data-role="tool" d="M1022 290 Q1022 326 986 326 H182 Q146 326 146 290 l-10 13 m10 -13 l10 13"/>',
              rect(146, 354, 876, 66, {role: 'gate', radius: 12}),
              t(584, 387, '红线警示：绝不让 AI 一次同时改提示词、工具和预算', 'gate', 25),
            ]),
        ]),
      ]),
    ];
    window.lesson.registerSlides('8.4', slides, {
      aliases: {
        p15eval: 'p15c', p15b: 'p15c', p15trace: 'p15d', p15batch: 'p15e', p15g: 'p15e',
        p20: 'p17diag', p21: 'p20check', p19tool: 'p22', p23: 'p22',
      },
      // 旧图版与节源的 p16–p18 同号异义，仅在还原旧链接时使用。
      deckAliases: {p16: 'p16diag', p17: 'p17diag', p18: 'p18diag'},
    });
    if (cuesOnly) return;

    // 共享播放器按导航链接次序定位，只插入非链接的分组标题。
    document.addEventListener('DOMContentLoaded', () => {
      const nav = document.querySelector('#scene-nav');
      slides.forEach(({id, topic, subtopic}, i) => {
        const section = document.getElementById(id);
        const link = nav.querySelector(`a[href="#${id}"]`);
        const parent = slides[i - 1];
        const newUnit = parent?.topic !== topic;
        section.querySelector('.scene-kicker').textContent =
          ['第 8 课', topic, subtopic].filter(Boolean).join(' · ');
        function heading(level, value) {
          const h = document.createElement('p');
          h.className = 'hd84-level-' + level;
          h.textContent = value;
          link.before(h);
        }
        if (newUnit) heading(1, topic);
        if (subtopic && (newUnit || parent.subtopic !== subtopic)) heading(2, subtopic);
        link.classList.add('hd84-page');
      });
    }, {once: true});
  }
  window.harnessDesign = {render};
})();
