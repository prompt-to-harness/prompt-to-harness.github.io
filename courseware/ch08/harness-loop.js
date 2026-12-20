// 8.2 首尾复用同一张关系图。录制离开 PPT 的五个停点在阅读模式中按分镜表展开。
(() => {
  const {svg, text, arrow, person, bubble} = window.CourseSketch;
  const {drawing, icon, underline} = window.introInk;
  const terminalRows = window.ch08Storyboard['8.2'].filter(row => row.screenType === 'terminal');
  const center = (size, role = 'ink') => ({anchor: 'middle', size, role});
  const title = (size, role) => ({...center(size, role), kind: 'title'});
  const design = [
    ['program', 'tool', '工具设计', '按 ID 片段查属性', '读任务原文，分清放下和拿走'],
    ['workflow', 'ctx', '上下文工程', '保留请求和查询结果', '已查范围、待核对的原文和剩余次数'],
    ['lock', 'agent', '运行控制', '校验参数，限制调用次数', '限制轮数、耗时和费用，核对证据'],
  ];
  const phases = [
    ['request', 'agent', '决策', 'model', '模型提出请求'],
    ['result', 'tool', '行动', 'program', '程序检查并执行'],
    ['feedback', 'ctx', '观察', 'inspect', '模型收到反馈'],
  ];

  // 首镜和收束共用循环图。聚焦时只展开内圈，每个动作标出执行者。
  function cycle(id, focus = false) {
    const width = focus ? 1168 : 660;
    const size = focus ? 154 : 92;
    const gap = focus ? 407 : 225;
    const top = focus ? 3 : 55;
    const mid = top + size / 2;
    const label = 'Agent Loop。模型提出请求，程序检查并执行，模型收到反馈后再选下一步。';
    const base = focus ? 253 : 200;
    return svg(id, label, [
      focus ? [] : [
        underline(238, 39, 184, 'agent'),
        text(330, 21, 'Agent Loop', title(31, 'agent')),
      ],
      ...phases.map(([, role, name, kind, detail], i) => {
        const x = width / 2 + gap * (i - 1);
        const dx = size / 2 + 22;
        return [
          drawing(kind, x - size / 2, top, size),
          text(x, top + size + 24, name, title(focus ? 39 : 30, role)),
          focus ? text(x, 223, detail, center(25)) : [],
          i < 2 ? arrow(x + dx, mid, x + gap - dx, mid, {role, head: 'open'}) : [],
        ];
      }),
      arrow(width/2 + gap, base, width/2 - gap, base, {
        role: 'ctx', head: 'open', via: [width/2 + gap - 20, base + 105, width/2 - gap + 20, base + 105],
      }),
      text(width/2, base + 46, '再选下一步', title(focus ? 30 : 24, 'ctx')),
    ], {width, height: focus ? 370 : 290});
  }

  function relation(card, scene, step, copyButton) {
    const recap = scene.view === 'recap';
    const focus = !recap && step === 1;
    const id = scene.id + '-loop-' + step;
    card.classList.add('schema', focus ? 'cycle-focus' : 'whole-harness');
    if (focus) {
      card.innerHTML = cycle(id, true);
      return;
    }
    const heading = recap && step === 0 ? '最小 Agent Harness' : 'Agent Harness';
    card.innerHTML = `<div class="harness-figure p-box" data-role="ink">
      <b class="harness-name">${heading}</b>
      <div class="harness-core">${cycle(id)}</div>
      <dl class="harness-design">${design.map(([kind, role, name, minimal, product], index) => {
        const current = recap && step === index + 1;
        const detail = step > index ? product : minimal;
        return `<div data-role="${role}" class="${current ? 'in-focus' : ''}">
          <dt>${icon(kind)}${name}</dt>${recap ? `<dd>${detail}</dd>` : ''}
        </div>`;
      }).join('')}</dl>
    </div>`;
    if (recap && (scene.frames[step].promptKey || step === scene.frames.length - 1)) {
      const key = scene.frames.find(frame => frame.promptKey).promptKey;
      const copy = copyButton(key);
      copy.textContent = '复制杯子题';
      if (!scene.frames[step].promptKey) {
        const question = document.createElement('p');
        question.className = 'recap-question';
        question.textContent = window.lessonPrompts[key];
        card.append(question);
        copy.classList.add('recap-question');
      }
      card.append(copy);
    }
  }

  function question(id, prompt) {
    return svg(id, prompt, [
      person(74, 51, {kind: 'developer', scale: 1.85}),
      bubble(242, 57, 865, 185, '', {tail: 'left'}),
      text(674, 149, prompt, title(46)),
    ]);
  }

  function calls(id, prompt, lead) {
    return svg(id, prompt + ' ' + lead, [
      person(58, 112, {kind: 'developer', scale: 1.29}),
      bubble(36, 6, 466, 73, '', {tail: 'bottom-left'}),
      text(275, 42, prompt, center(25)),
      drawing('program', 490, 95, 170),
      drawing('model', 952, 95, 170),
      text(100, 304, '用户', title(30)),
      text(575, 304, '程序', title(30)),
      text(1037, 304, '模型', title(30, 'agent')),
      arrow(183, 193, 463, 193, {edge: 'user:program'}),
      text(323, 162, '提问一次', title(28)),
      ...[138, 246].map((y, i) => [
        arrow(687, y, 925, y, {role: 'agent', edge: 'program:model'}),
        text(806, y - 31, '第 ' + (i + 1) + ' 次调用', title(27, 'agent')),
      ]),
    ]);
  }

  // 演示时，每个阶段接住上一步最后一条消息。阅读时把消息串成完整时序。
  function exchange(id, prompt, phase) {
    const full = phase === 'all';
    const ask = phase === 'request', act = phase === 'result', see = phase === 'feedback';
    const tool = 122, program = 575, model = 1037;
    const label = [
      (full || ask) && prompt + ' 程序第一次调用模型，模型请求查询 FineART。',
      (full || act) && '程序校验并调用查询工具，记录先返回程序，模型还没看到。',
      (full || see) && '第二次调用带上原问、请求和结果，模型可以继续查或直接答复。',
    ].filter(Boolean).join(' ');
    const life = (x, start, end) => `<path class="cs-life" d="M${x} ${start} V${end}"/>`;
    const actor = (x, name, role, kind, y = 0) => {
      const size = full ? 55 : 94;
      const offset = name.length * (full ? 12 : 16);
      return [
        drawing(kind, x - size/2 - offset - 7, y, size),
        text(x + size/2 + 7, y + size/2, name, title(full ? 24 : 32, role)),
      ];
    };
    const message = (from, to, y, value, role, edge, returned = false) => [
      text((from + to) / 2, y - (full ? 21 : 29), value, center(full ? 23 : 26, role)),
      arrow(from, y, to, y, {role, edge, dash: returned}),
    ];
    return svg(id, label, [
      actor(program, '程序', 'ink', 'program'),
      actor(model, '模型', 'agent', 'model'),
      life(program, full ? 60 : 99, see ? 258 : 346),
      life(model, full ? 60 : 99, act ? 264 : see ? 245 : 334),
      ask || full ? [
        person(full ? 20 : 30, 0, {kind: 'developer', scale: full ? .62 : .82}),
        text(full ? 40 : 137, full ? 99 : 47, '用户', title(full ? 22 : 32)),
        full ? [] : life(100, 99, 183),
        message(full ? 88 : 100, program, full ? 108 : 164, prompt, 'ink', 'user:program'),
        message(program, model, full ? 132 : 242, '第 1 次调用　原问和工具说明', 'ink', 'program:model'),
      ] : [],
      see ? [] : message(model, program, full ? 183 : ask ? 322 : 164,
        '请求查询 FineART', 'agent', 'model:program', true),
      ask ? [] : [
        actor(tool, '查询工具', 'tool', 'inspect', full ? 138 : 0),
        life(tool, full ? 196 : 99, full ? 301 : see ? 188 : 338),
        see ? [] : message(program, tool, full ? 239 : 242, '校验通过后查库', 'tool', 'program:tool'),
        message(tool, program, full ? 292 : see ? 164 : 322, '返回含帧率的记录', 'tool', 'tool:program', true),
      ],
      act ? [
        underline(615, 330, 205, 'tool'),
        text(718, 306, '程序拿到帧率', title(32, 'tool')),
        text(model, 306, '模型还没看到', title(30)),
      ] : [],
      see || full ? message(program, model, full ? 311 : 240,
        '第 2 次调用　原问、请求和结果', 'ctx', 'program:model') : [],
      full ? text(model, 349, '继续查或直接答复', title(24, 'agent')) : [],
      see ? [
        arrow(model, 246, 824, 306, {role: 'agent', via: [1020, 281, 835, 258], head: 'open'}),
        arrow(model, 246, 1081, 306, {role: 'agent', via: [1040, 275, 1081, 272], head: 'open'}),
        text(824, 339, '继续查', title(31, 'agent')),
        text(1081, 339, '直接答复', title(31, 'agent')),
      ] : [],
    ]);
  }

  function walkthrough(card, scene, cue, copyButton) {
    const {id, prompt, frame} = cue;
    card.classList.add('schema', 'loop-' + frame.view);
    if (frame.view === 'question') {
      card.innerHTML = question(id, prompt);
    } else if (frame.view === 'calls') {
      card.innerHTML = calls(id, prompt, scene.lead);
    } else {
      card.dataset.phase = phases[0][0];
      card.innerHTML = `<div class="loop-phases" role="group" aria-label="查看工具往返的不同阶段">
        ${phases.map(([phase, role, label], i) =>
          `<button type="button" data-role="${role}" data-phase="${phase}" aria-pressed="${i === 0}">${label}</button>`
        ).join('')}
      </div>
      <div aria-live="polite">
        ${[...phases.map(([phase]) => phase), 'all'].map(phase => `<div class="loop-sequence" data-view="${phase}">
          ${exchange(id + '-' + phase, prompt, phase)}
        </div>`).join('')}
      </div>`;
      experiment(card, copyButton(frame.promptKey));
    }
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
