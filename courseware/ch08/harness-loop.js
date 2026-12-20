// 8.2 首尾共用嵌套关系。开场看循环，收束时从最小实验过渡到产品设计。
(() => {
  const {svg, text, arrow, rect, person, bubble} = window.CourseSketch;
  const {drawing, underline} = window.introInk;
  const terminalRows = (window.ch08Storyboard?.['8.2'] || []).filter(row => row.screenType === 'terminal');
  const center = (size, role = 'ink') => ({anchor: 'middle', size, role});
  const title = (size, role) => ({...center(size, role), kind: 'title'});
  const design = [
    {
      role: 'tool', name: '工具设计', minimal: '调用只读工具查询数据',
      question: '工具能取得所需的证据吗？', detail: '从任务目标反推工具要做什么、返回什么',
    },
    {
      role: 'ctx', name: '上下文工程', minimal: '把请求和结果写入消息历史',
      question: '模型凭什么选择下一步？', detail: '让模型看到目标、已有证据和待查范围',
    },
    {
      role: 'agent', name: '运行控制', minimal: '校验请求，限制调用轮数',
      question: '哪些限制必须由程序执行？', detail: '检查权限和参数，到限就停，核对答复依据',
    },
  ];
  const phases = [
    ['request', 'agent', '决策', '模型提出请求'],
    ['result', 'tool', '行动', '程序检查并执行'],
    ['feedback', 'ctx', '观察', '模型收到反馈'],
  ];

  // 讲师画面可以遮住外框右上角，文字和连线仍避开讲师区。
  function harness(heading) {
    return [
      '<rect class="cs-wire" data-role="ink" x="4" y="5" width="1160" height="448" rx="22"/>',
      text(36, 46, heading, {kind: 'title', size: 34}),
    ];
  }

  function overview(id) {
    return svg(id, 'Agent Harness 内部的 Agent Loop 由决策、行动、观察组成。工具设计、上下文工程和运行控制共同支持和约束循环。', [
      harness('Agent Harness'),
      '<g class="harness-core">',
      rect(30, 87, 704, 335, {role: 'agent', radius: 19, dash: true}),
      text(382, 136, 'Agent Loop', title(38, 'agent')),
      ...phases.map(([, role, name, detail], i) => {
        const x = 157 + i * 225;
        return [
          rect(x-90, 192, 180, 109, {role, radius: 14}),
          text(x, 226, name, title(33, role)),
          text(x, 270, detail, center(21)),
          i < 2 ? arrow(x+95, 246, x+130, 246, {role, head: 'open'}) : [],
        ];
      }),
      arrow(607, 310, 157, 310, {role: 'ctx', via: [590, 412, 174, 412], head: 'open'}),
      text(382, 344, '再选下一步', title(24, 'ctx')),
      '</g><g class="supporting-designs">',
      ...design.map(({role, name}, index) => {
        const y = 254 + (index-1)*98;
        return [
          text(1040, y, name, title(30, role)),
          arrow(940, y, 878, 254, {role, via: [898, y, 929, 254], head: 'none'}),
        ];
      }),
      arrow(878, 254, 746, 254, {head: 'open'}),
      text(810, 224, '支持与约束', center(22)),
      '</g>',
    ], {height: 460});
  }

  function compactCycle(x, y) {
    return [
      `<g class="compact-cycle" transform="translate(${x} ${y})">`,
      rect(0, 0, 274, 322, {role: 'agent', radius: 16, dash: true}),
      text(137, 38, 'Agent Loop', title(30, 'agent')),
      ...phases.map(([, role, name], i) => {
        const mid = 99 + i*87;
        return [
          rect(50, mid-26, 123, 52, {role, radius: 10}),
          text(111, mid, name, title(27, role)),
          i < 2 ? arrow(111, mid+28, 111, mid+58, {role, head: 'open'}) : [],
        ];
      }),
      arrow(179, 273, 179, 99, {role: 'ctx', via: [266, 268, 266, 104], head: 'open'}),
      '</g>',
    ];
  }

  // 从同一张关系图逐项展开设计问题。已讲的分支留在原位，末步也供独立阅读。
  function recapMap(id, step) {
    const label = design.map(({name, minimal, question, detail}, i) =>
      name + '，' + (i < step ? question + detail : minimal)
    ).join('。');
    return svg(id, 'Agent Harness 内的 Agent Loop 与三项设计。' + label, [
      harness(step ? 'Agent Harness' : '最小 Agent Harness'),
      compactCycle(32, 90),
      ...design.map(({role, name, minimal, question, detail}, i) => {
        const y = 134 + i*116;
        const focus = step === i+1;
        return [
          step && !focus ? '<g class="recap-muted">' : '<g>',
          arrow(309, 250, 386, y, {role, via: [359, 250, 336, y], head: 'none'}),
          focus ? underline(478-name.length*17, y+20, name.length*34, role) : [],
          text(478, y, name, title(33, role)),
          i < step ? [
            text(616, y-19, question, {kind: 'title', size: 30, role}),
            text(616, y+25, detail, {size: 23}),
          ] : text(616, y, minimal, {size: 29}),
          '</g>',
        ];
      }),
    ], {height: 460});
  }

  // 窄屏按刚才的顺序读完内圈，再看三个并列的设计位置。
  function narrowRelation(id, recap) {
    const body = design.map(({role, name, question, detail}) =>
      `<div data-role="${role}"><dt>${name}</dt>${recap ?
        `<dd>${question}</dd><dd>${detail}</dd>` : ''}</div>`
    ).join('');
    return `<div class="harness-narrow p-box" data-role="ink">
      <b>Agent Harness</b>
      ${svg(id + '-small', 'Agent Loop。决策、行动、观察，再选下一步。', compactCycle(10, 4), {width:294, height:330})}
      ${recap ? '' : '<p>三项设计共同支持和约束循环</p>'}
      <dl>${body}</dl>
    </div>`;
  }

  function relation(card, scene, step) {
    const recap = scene.view === 'recap';
    const id = scene.id + '-loop-' + step;
    card.classList.add('schema', !recap && step === 1 ? 'cycle-focus' : 'whole-harness');
    const readingStep = recap ? scene.frames.length - 1 : 0;
    card.innerHTML = `<div class="harness-wide">${recap ? recapMap(id, step) : overview(id)}</div>
      ${step === readingStep ? narrowRelation(id, recap) : ''}`;
  }

  function exchange(id, phase, request) {
    const onlyQuestion = phase === 'question';
    const isCalls = phase === 'calls';
    const detailed = !onlyQuestion && !isCalls;
    const sent = phase === 'feedback';
    const result = phase === 'result' || sent;
    const program = 675, model = 1066, tool = 114;
    const label = [
      request,
      !onlyQuestion && '用户只提问一次，这次程序调用模型两次。',
      detailed && '第一次调用时模型提出工具请求。',
      result && '程序校验并调用查询工具，30 fps 先返回程序。',
      phase === 'result' && '此时模型还没看到记录。',
      sent && '程序带上原问、请求和 30 fps 的结果再次调用模型。模型可以继续查或直接答复。',
    ].filter(Boolean).join(' ');
    const life = (x, start, end) => `<path class="cs-life" d="M${x} ${start} V${end}"/>`;
    const actor = (x, name, role, kind) => [
      drawing(kind, x - 88, 3, 96),
      text(x + 57, 52, name, title(32, role)),
    ];
    const message = (from, to, y, value, role, edge, returned = false) => [
      text((from + to)/2, y - 24, value, center(23, role)),
      arrow(from, y, to, y, {role, edge, dash: returned}),
    ];
    const call = (n, y, detail, role) => [
      text(program + 81, y-24, `第 ${n} 次调用`, title(25, role)),
      detail ? text(program + 259, y-24, detail, center(22, role)) : [],
      arrow(program, y, model, y, {role, edge: 'program:model'}),
    ];
    const question = [
      person(22, 1, {kind: 'developer', scale: .98}),
      bubble(118, 12, 428, 85, '', {tail:'left'}),
      text(332, 54, request, center(22)),
    ];
    if (onlyQuestion) return svg(id, label, question);
    return svg(id, label, [
      question,
      text(54, 143, '用户', title(28)),
      actor(program, '程序', 'ink', 'program'),
      actor(model, '模型', 'agent', 'model'),
      life(program, 105, 330), life(model, 105, 330),
      message(110, program, 146, '提问一次', 'ink', 'user:program'),
      call(1, 165, detailed ? '原问和工具说明' : '', 'agent'),
      detailed ? message(model, program, 225, '请求调用查询工具', 'agent', 'model:program', true) : [],
      result ? [
        rect(17, 210, 194, 123, {role: 'tool', radius: 14}),
        text(tool, 271, '查询工具', title(30, 'tool')),
        message(program, 211, 246, '校验通过后执行', 'tool', 'program:tool'),
        message(211, program, 305, '返回 30 fps', 'tool', 'tool:program', true),
      ] : [],
      // 第二次调用先保留淡色位置，直到观察阶段才亮起。
      [
        `<g class="second-call${!sent ? ' pending' : ''}">`,
        call(2, 324, sent ? '原问、请求和 30 fps' : '', sent ? 'ctx' : 'agent'),
        '</g>',
      ],
    ]);
  }

  function walkthrough(card, scene, cue) {
    const {id, frame} = cue;
    card.classList.add('schema', 'loop-' + frame.view);
    if (frame.view !== 'exchange') {
      card.innerHTML = exchange(id, frame.view, cue.prompt);
      return;
    }
    card.dataset.phase = frame.phase;
    card.innerHTML = `<div class="loop-phases" role="group" aria-label="查看工具往返的不同阶段">
      ${phases.map(([phase, role, name]) =>
        `<button type="button" data-role="${role}" data-phase="${phase}" aria-pressed="${phase === frame.phase}">${name}</button>`
      ).join('')}
    </div>
    <div class="loop-sequence">${exchange(id, frame.phase, cue.prompt)}</div>`;
  }

  function escapeHtml(value) {
    return value.replace(/[&<>]/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;'}[ch]));
  }

  const loopSteps = [
    {
      focus: 'decision',
      lines: {3: 'agent', 5: 'agent', 6: 'agent'},
      cards: [0],
    },
    {
      focus: 'control',
      lines: {2: 'gate', 7: 'tool', 8: 'tool'},
      cards: [1],
    },
    {
      focus: 'context',
      lines: {1: 'ctx', 3: 'ctx', 4: 'ctx', 9: 'ctx'},
      cards: [2],
    },
    {
      focus: 'review',
      allBright: true,
      lines: {},
      cards: [0, 1, 2],
    },
    {focus: 'sample', lines: {1: 'ctx', 3: 'agent'}, count: 1, send: true, label: '第一轮 · 发送原问'},
    {focus: 'firstReply', lines: {3: 'agent'}, count: 1, pending: 'reply', label: '第一轮 · 收到工具请求'},
    {focus: 'sample6', lines: {4: 'agent'}, count: 2, label: '第一轮 · 追加工具请求'},
    {focus: 'sample7', lines: {7: 'tool', 8: 'tool'}, count: 2, pending: 'result', label: '第一轮 · 查到结果'},
    {focus: 'sample8', lines: {9: 'ctx'}, count: 3, label: '第一轮 · 写回结果'},
    {focus: 'sample9', lines: {3: 'agent'}, count: 3, send: true, label: '第二轮 · 发送全部三条'},
    {focus: 'secondReply', lines: {3: 'agent'}, count: 3, pending: 'reply', label: '第二轮 · 收到回答'},
    {focus: 'sample10', lines: {4: 'agent'}, count: 4, label: '第二轮 · 追加回答'},
    {focus: 'exitLoop', lines: {5: 'gate', 6: 'gate'}, count: 4, label: '第二轮 · 退出循环'},
  ];
  const sampleCards = [
    {role: 'ctx', title: 'user · 用户原问', body: 'FineART 这个数据集的帧率是多少？'},
    {role: 'agent', title: 'assistant · 工具请求', body: 'search_datasets(keyword="FineART")'},
    {role: 'tool', title: 'tool · 查询结果（节选）', body: 'lerobot/FineART　·　fps = 30'},
    {role: 'agent', title: 'assistant · 最终回答', body: 'FineART 的帧率是每秒 30 帧。'},
  ];

  function messageHistory(spec) {
    const rows = sampleCards.slice(0, spec.count).map((item, i) => {
      const added = spec.lines[4] || spec.lines[9] ? i === spec.count - 1 : false;
      const active = added || spec.send;
      return `<section class="lc-card${active ? ' is-active' : ''}" data-role="${item.role}">
        <h3>${i + 1}　${item.title}${added ? '　＋ 新增' : ''}</h3><p>${item.body}</p></section>`;
    }).join('');
    const pending = spec.pending
      ? `<div class="lc-result">${spec.pending} 已返回，尚未写入 messages<br>${sampleCards[spec.count].body}</div>` : '';
    return `<div class="lc-history"><header>${spec.label}<span>messages · ${spec.count} 条</span></header>${rows}</div>${pending}`;
  }
  const loopCards = [
    {
      role: 'agent',
      title: '决策 · 下一步谁选的？',
      body: '发给模型 messages 与 [TOOL]，由模型返回 tool_calls 或直接作答。',
    },
    {
      role: 'tool',
      title: '行动与运行控制 · 在哪把关与叫停？',
      body: '最多跑 max_turns 轮，run_tool 校验请求后查询只读数据库。',
    },
    {
      role: 'ctx',
      title: '观察与上下文 · 模型看到了什么？',
      body: '把请求与工具结果追加回 messages，下一轮 llm() 才进入模型视野。',
    },
  ];

  function code(card, scene, cue, step) {
    const spec = loopSteps[Math.min(step, loopSteps.length - 1)];
    const lines = loopCode.split('\n');
    const first = terminalRows[0];
    const codeRows = lines.map((line, i) => {
      const n = i + 1;
      const role = spec.lines[n];
      const cls = ['lc-line', role ? 'is-hit' : spec.allBright ? 'is-clear' : 'is-dim'].join(' ');
      const attr = role ? ` data-role="${role}"` : '';
      return `<div class="${cls}"${attr}><span class="lc-num" aria-hidden="true">${n}</span><span class="lc-text">${line ? escapeHtml(line) : ' '}</span></div>`;
    }).join('');
    const cardsHtml = spec.count ? messageHistory(spec) : loopCards.map((item, idx) => {
      const active = spec.cards.includes(idx);
      const cls = ['lc-card', active ? 'is-active' : 'is-muted'].join(' ');
      return `<section class="${cls}" data-role="${item.role}"><h3>${item.title}</h3><p>${item.body}</p></section>`;
    }).join('');
    const demoLink = first
      ? `<a class="lc-demo" href="materials.html?story=${first.id}" target="_blank" rel="noopener">8.2 实操指南 ↗</a>`
      : '';
    card.classList.add('loop-code-frame');
    card.dataset.focus = spec.focus;
    card.innerHTML = `<div class="lc-grid">
      <div class="lc-panel">
        <div class="lc-code" role="region" aria-label="最小 Agent Loop 核心代码">${codeRows}</div>
        <div class="lc-foot"><span>教学伪代码 · 完整实现见 minimal-agent/agent.py</span>${demoLink}</div>
      </div>
      <div class="lc-notes">${cardsHtml}</div>
    </div>`;
    if (step === scene.steps.length - 1) experiment(card);
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('.loop-phases button');
    if (!button) return;
    // 点击和方向键走同一条放映路径，页码和逐字稿定位跟随当前步骤。
    const frames = [...button.closest('.scene').querySelectorAll('.loop-exchange')];
    const target = frames.findIndex(frame => frame.dataset.phase === button.dataset.phase);
    if (target < 0) return;
    const delta = target - frames.indexOf(button.closest('.story-frame'));
    const control = document.getElementById(delta > 0 ? 'next' : 'previous');
    for (let i = 0; i < Math.abs(delta); i++) control.click();
  });

  const read = {
    '8.2-4': '在仓库根目录运行 minimal-agent/agent.py 提问 Q2，脚本自动解压第 7 课只读数据库并将每轮调用落盘为 Inspect AI 的 .eval 日志。打开 Inspect View，可依次核对第 1 次 ModelEvent（输入只有原问与 TOOL，模型返回 search_datasets 请求）、ToolEvent（程序校验并查回 lerobot/FineART、30 fps）和第 2 次 ModelEvent（输入新增请求与工具消息、tools 仍在，模型作答且 stop_reason 为 stop）。',
    '8.2-5': '同一段 agent.py 独立运行两次 Q3，每次从空白历史起步、最多 4 轮。FineART 的机器人类型是 aloha、帧率 30 fps，核对替代候选必须同时对照同一条记录里的 robot_type 和 fps（ID 含 aloha 只是检索线索）。在 Inspect View 切换两份 .eval 日志，可观察模型看到合格候选后既可以直接推荐、也可以继续补查，同时能清楚看到单表 LIMIT 5 静默截断（看不到全库共有多少份合格记录）。',
  };
  const loopCode = `messages = [user_message(question)]
for _ in range(max_turns):
    reply = llm(messages, tools=[TOOL])
    messages.append(reply)
    if not reply.tool_calls:
        break
    for call in reply.tool_calls:
        result = run_tool(call)
        messages.append(tool_message(call, result))`;
  function experiment(card) {
    const notes = document.createElement('div');
    notes.className = 'loop-reading';
    const sources = window.lessonSources || {};
    for (const row of terminalRows) {
      const heading = document.createElement('h3');
      heading.textContent = row.theme;
      notes.append(heading);
      if (row.promptKey && window.lessonPrompts[row.promptKey]) {
        const prompt = document.createElement('blockquote');
        prompt.textContent = window.lessonPrompts[row.promptKey];
        notes.append(prompt);
        notes.append(window.storyboard.copyButton(row.promptKey));
      }
      const detail = document.createElement('p');
      detail.textContent = read[row.id] || row.points;
      notes.append(detail);
      for (const src of row.sources) {
        const commands = sources[src.id]?.commands;
        if (commands?.length) {
          const pre = document.createElement('pre');
          pre.textContent = commands.join('\n\n');
          notes.append(pre);
        }
      }
      const link = document.createElement('a');
      link.href = 'materials.html?story=' + row.id;
      link.textContent = '查看本步实操说明与镜头 ↗';
      notes.append(link);
    }
    card.append(notes);
  }
  window.harnessLoop = {relation, walkthrough, code};
})();
