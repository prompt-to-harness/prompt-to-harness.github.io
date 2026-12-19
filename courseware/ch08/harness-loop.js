// 8.2 首尾共用嵌套关系。开场看循环，收束时从最小实验过渡到产品设计。
(() => {
  const {svg, text, arrow, rect, person, bubble} = window.CourseSketch;
  const {drawing, underline} = window.introInk;
  const terminalRows = window.ch08Storyboard['8.2'].filter(row => row.screenType === 'terminal');
  const center = (size, role = 'ink') => ({anchor: 'middle', size, role});
  const title = (size, role) => ({...center(size, role), kind: 'title'});
  const design = [
    {
      role: 'tool', name: '工具设计', minimal: '调用只读工具查询数据',
      question: '工具能取得所需的证据吗？', detail: '从任务目标反推工具要做什么、返回什么',
    },
    {
      role: 'ctx', name: '上下文工程', minimal: '把请求和结果写入消息历史',
      question: '模型凭什么选择下一步？', detail: '让模型看到目标、已有证据、待查范围和剩余额度',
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

  // 画面只表达查询意图，完整原问仍由实验入口按题号复制。
  function exchange(id, phase) {
    const request = '帮我查一下这个数据集的属性。';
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
      result && '程序校验并调用查询工具，记录先返回程序。',
      phase === 'result' && '此时模型还没看到记录。',
      sent && '程序带上原问、请求和结果再次调用模型。模型可以继续查或直接答复。',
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
      text(332, 54, request, center(25)),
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
        message(211, program, 305, '返回查询结果', 'tool', 'tool:program', true),
      ] : [],
      // 第 2 步先画出两次模型调用；第 3 步逐段展开中间往返，尚未发生的第 2 次调用保留淡色定位。
      isCalls ? [
        '<g class="second-call">',
        call(2, 324, '', 'agent'),
        '</g>',
      ] : detailed ? [
        `<g class="second-call${!sent ? ' pending' : ''}">`,
        call(2, 324, sent ? '原问、请求和结果' : '', sent ? 'ctx' : 'agent'),
        '</g>',
      ] : [],
    ]);
  }

  function walkthrough(card, scene, cue, copyButton) {
    const {id, frame} = cue;
    card.classList.add('schema', 'loop-' + frame.view);
    if (frame.view !== 'exchange') {
      card.innerHTML = exchange(id, frame.view);
      return;
    }
    card.dataset.phase = phases[0][0];
    card.innerHTML = `<div class="loop-phases" role="group" aria-label="查看工具往返的不同阶段">
      ${phases.map(([phase, role, name], i) =>
        `<button type="button" data-role="${role}" data-phase="${phase}" aria-pressed="${i === 0}">${name}</button>`
      ).join('')}
    </div>
    <div aria-live="polite">
      ${phases.map(([phase]) => `<div class="loop-sequence" data-view="${phase}">
        ${exchange(id + '-' + phase, phase)}
      </div>`).join('')}
    </div>`;
    experiment(card, copyButton(frame.promptKey));
  }

  document.addEventListener('click', event => {
    const button = event.target.closest('.loop-phases button');
    if (!button) return;
    const card = button.closest('.story-frame');
    const phase = button.dataset.phase;
    for (const tab of card.querySelectorAll('.loop-phases button')) {
      tab.setAttribute('aria-pressed', String(tab === button));
    }
    card.dataset.phase = phase;
  });

  const read = {
    '8.2-3': '同一个 search_datasets 函数，先由人填入 coffee 直接查询，再由程序通过 tools 把用法告诉模型。数据库由程序指定，模型只需提供 keyword。在这次回复的 tool_calls 里，模型选了这个函数，填入 FineART。这就是函数调用（Function Calling）中模型提出请求的一步。此时程序只查过 coffee。',
    '8.2-4': '程序检查函数名和参数，把模型填的检索词交给同一个只读函数。沿 tool_call_id 找到这次查询的结果，再用数据集 ID 找到 lerobot/FineART。该行的 fps 是 30，即每秒 30 帧。此时结果在程序手里。',
    '8.2-5': '第一次输入的 messages 只有原问。第二次还带上模型的请求和程序返回的工具消息。用 tool_call_id 对上原请求的 id，在这条消息的 content 中找到 lerobot/FineART 和 30 fps。程序调用了两次模型，用户只问了一次。',
    '8.2-6': '每次调用模型，程序都检查回复。没有新的工具请求就正常退出。若最后一次调用仍有请求，程序在执行前就停下。循环写明了如何推进，检索词由模型选择。次数上限保存在程序里，实验没有把剩余次数发给模型。',
    '8.2-7': 'FineART 的机器人类型是 aloha，帧率是 30 fps。要推荐另一份数据集，还要核对候选的 robot_type 和 fps。例如 lerobot/aloha_mobile_cabinet 的类型是 aloha，帧率为 50 fps，两项都符合。ID 里有 aloha 只能提供检索线索。看到合格候选后，模型可以答复，也可以再查。对照两次运行，分别检查程序为什么停、推荐有没有依据。',
  };
  const loopCode = `history = [user]
for turn in range(1, max_turns + 1):
    reply = ask(history)
    if not reply.get("tool_calls"):
        reason = "stop"
        break
    if turn == max_turns:
        reason = "max_turns"
        break
    history.append(reply)
    history.extend(execute(reply))`;
  function experiment(card, copy) {
    const first = terminalRows[0];
    const actions = document.createElement('div');
    actions.className = 'loop-actions';
    actions.append(copy);
    const open = document.createElement('a');
    open.className = 'stage-link';
    open.href = `materials.html?story=${first.id}&src=${first.sources[0].id}`;
    open.target = '_blank';
    open.rel = 'noopener';
    open.textContent = '工具调用实验 ↗';
    actions.append(open);
    const backup = window.ch08BackupLink(first.sources[0].backup);
    backup.classList.add('stage-link');
    actions.append(backup);
    card.append(actions);
    const notes = document.createElement('div');
    notes.className = 'loop-reading';
    for (const row of terminalRows) {
      const heading = document.createElement('h3');
      heading.textContent = row.theme;
      notes.append(heading);
      if (row === first || row.promptKey === 'Q3') {
        const prompt = document.createElement('blockquote');
        prompt.textContent = window.lessonPrompts[row.promptKey];
        notes.append(prompt);
        if (row.promptKey === 'Q3') notes.append(window.storyboard.copyButton(row.promptKey));
      }
      const detail = document.createElement('p');
      detail.textContent = read[row.id] || row.points;
      notes.append(detail);
      if (row.id === '8.2-5' || row.id === '8.2-6') {
        const code = document.createElement('pre');
        code.textContent = row.id === '8.2-6' ? loopCode :
          'reply = ask([user])\nresults = execute(reply)\nfollowup = ask([user, reply, *results])';
        notes.append(code);
      }
      const link = document.createElement('a');
      link.href = 'materials.html?story=' + row.id;
      link.textContent = '查看本步演示说明 ↗';
      notes.append(link);
      for (const src of row.sources) notes.append('　', window.ch08BackupLink(src.backup));
    }
    card.append(notes);
  }
  window.harnessLoop = {relation, walkthrough};
})();
