// 8.1 的路径页逐行加入真实记录。教学假设单独作图，绝不据此填充路径。
(() => {
  const {svg, text, arrow, node, person, paper, bubble} = window.CourseSketch;
  const {drawing, icon, underline} = window.introInk;
  const center = (size, role) => ({size, role, anchor: 'middle'});
  const title = (size, role) => ({...center(size, role), kind: 'title'});

  function task(card, cue, {copyButton, actionLink}) {
    card.innerHTML = `
      <div class="cup-task">
        <div>
          ${responsive(svg('cup-question', '找一个包含“把杯子放到桌上”这项任务的数据集', [
            person(14, 57, {kind: 'developer', scale: 1.24}),
            bubble(151, 14, 531, 172, '', {tail: 'left'}),
            text(412, 57, '找一个包含这项任务的数据集', center(25)),
            underline(213, 146, 382, 'ctx'),
            text(412, 122, '把杯子放到桌上', title(55)),
          ], {width: 708, height: 220}), svg('cup-small', '找一个包含“把杯子放到桌上”这项任务的数据集', [
            person(2, 31, {kind: 'developer', scale: .9}),
            bubble(94, 9, 357, 138, '', {tail: 'left'}),
            text(269, 49, '找一个包含这项任务的数据集', center(23)),
            underline(126, 116, 290, 'ctx'),
            text(269, 96, '把杯子放到桌上', title(41)),
          ], {width: 462, height: 166}))}
          <div class="task-actions"></div>
        </div>
        <img src="cup-task.svg" alt="机器人把杯子放到桌上">
      </div>`;
    const pages = demoPages(cue.source);
    const label = pages.length > 1 ? '打开演示页' : pages.length ? '打开 Workflow' : '预演检索助手';
    const open = actionLink(cue, label + ' ↗');
    open.dataset.demoSource = cue.frame.source;
    card.querySelector('.task-actions').append(copyButton(cue.frame.promptKey), open);
  }

  function demoPages(source) {
    return source.url ? [source, ...source.additionalPages.filter(page => page.url)] : [];
  }

  // 单页用原生链接。多页只在讲师点击时打开，浏览器拦截后留出逐个打开的入口。
  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-demo-source]');
    if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const pages = demoPages(window.lessonSources[link.dataset.demoSource]);
    if (pages.length < 2) return;
    event.preventDefault();
    for (const [index, page] of pages.entries()) {
      const tab = window.open('about:blank', '_blank');
      if (!tab) {
        const dialog = createDialog('以下演示页被浏览器拦截，请逐个打开');
        for (const pending of pages.slice(index)) {
          const row = document.createElement('p');
          row.append(window.storyboard.actionLink({source: pending}, pending.title + ' ↗'));
          dialog.append(row);
        }
        dialog.showModal();
        break;
      }
      tab.opener = null;
      tab.location.replace(page.url);
    }
  });

  // 每个来源可附 trace，包含 runId、version、diagram（本地路径）、alt、fields、answer、stop。
  // 一条记录一行。取材前只画图位，不预画实际调用或分歧。
  function paths(card, scene, current, step, {el, actionLink}) {
    const columns = {
      versions: ['检索助手', '检索路径'],
      questions: ['检索任务', 'Agent 执行路径'],
      repeats: ['比较帧率 · 独立运行', 'Agent 执行路径'],
    };
    const [subject, path] = columns[scene.view];
    const lanes = el('div', 'trace-lanes ' + scene.view);
    const header = el('div', 'trace-header');
    const heading = el('span', '', path);
    const visible = scene.cues.slice(0, step + 1);
    if (visible.some(cue => !cue.source.trace?.diagram)) heading.append(el('small', '', '待补'));
    header.append(el('span', '', subject), heading, el('span', '', '运行记录'));
    lanes.append(header);
    lanes.style.setProperty('--runs', scene.cues.length);
    const symbols = scene.view === 'versions' ? ['workflow', 'model'] : ['cup', 'count'];
    for (const [index, cue] of visible.entries()) {
      const {frame, source} = cue;
      const data = source.trace || {};
      const row = el('div', 'trace-lane');
      const name = el('div', 'trace-identity');
      const sketch = el('span', 'trace-symbol');
      if (scene.view === 'repeats') {
        sketch.innerHTML = `<svg class="intro-icon" viewBox="0 0 100 100" aria-hidden="true">
          <g class="intro-ink" transform="rotate(${index * 8 - 7} 50 50)">
            <path d="M76 20C38 -9 2 24 12 62S83 97 89 54Q93 18 54 12"/>
            <path class="pen-fine" d="M19 70Q-7 13 58 9M36 87Q77 103 92 60"/>
          </g><text x="50" y="71" text-anchor="middle">${index+1}</text></svg>`;
      } else sketch.innerHTML = icon(symbols[index]);
      const question = el('button', 'trace-query', '原问');
      question.type = 'button';
      question.dataset.question = frame.promptKey;
      question.setAttribute('aria-label', '查看' + frame.name + '原问');
      const label = el('div', 'trace-heading');
      if (scene.view !== 'repeats') label.append(el('b', '', frame.name));
      label.append(question);
      name.append(label);
      if (frame.caption) name.append(el('span', 'trace-question', frame.caption));
      if (data.runId) name.append(el('span', '', '运行编号 ' + data.runId));
      if (data.version) name.append(el('span', '', data.version));

      const body = el('div', 'trace-body');
      const plot = el('div', 'trace-plot');
      if (data.diagram) {
        const diagram = el('img');
        diagram.src = data.diagram;
        diagram.alt = data.alt;
        plot.append(diagram);
      } else {
        plot.innerHTML = `<svg class="blank-sheet" viewBox="0 0 650 112" preserveAspectRatio="none" aria-hidden="true">
          <path d="M7 6Q258 2 611 5L643 32L645 106Q398 103 5 108Z" fill="#fffdf7" stroke="#90928f" stroke-width="1.6"/>
          <path d="M611 5L611 34L643 32Z" fill="#f2ede1" stroke="#90928f" stroke-width="1.6"/>
          <path d="M12 111Q345 105 640 109M647 39L648 100" fill="none" stroke="#c2bfb3" stroke-width="1.5"/>
        </svg>`;
      }
      body.append(plot);
      const facts = el('div', 'trace-fields');
      for (const key of frame.fields) {
        if (data.fields?.[key] != null) facts.append(el('span', '', key + '　' + data.fields[key]));
      }
      if (facts.childElementCount) body.append(facts);

      const result = el('div', 'trace-result');
      const link = actionLink(cue, 'Inspect AI ↗', 'trace-link', current);
      link.setAttribute('aria-label', frame.name + ' · Inspect AI' + (source.url ? '' : '（待补）'));
      link.insertAdjacentHTML('afterbegin', icon('inspect'));
      result.append(link);
      if (data.answer) result.append(el('span', '', '答复　' + data.answer));
      if (data.stop) result.append(el('span', '', (scene.view === 'repeats' ? '停止位置' : '停止原因') + '　' + data.stop));
      row.append(sketch, name, body, result);
      lanes.append(row);
    }
    card.append(lanes);
  }

  function createDialog(label) {
    const dialog = document.createElement('dialog');
    dialog.className = 'query-dialog';
    dialog.setAttribute('aria-label', label);
    dialog.innerHTML = '<form method="dialog"><b></b><button>关闭</button></form>';
    dialog.querySelector('b').textContent = label;
    dialog.addEventListener('keydown', e => e.stopPropagation());
    dialog.addEventListener('close', () => dialog.remove(), {once: true});
    document.body.append(dialog);
    return dialog;
  }

  // 同题只显示简述，查看原问时再呈现和复制完整文本。
  document.addEventListener('click', event => {
    const trigger = event.target.closest('[data-question]');
    if (!trigger) return;
    const key = trigger.dataset.question;
    const dialog = createDialog('检索原问');
    const prompt = document.createElement('p');
    prompt.textContent = window.lessonPrompts[key];
    dialog.append(prompt, window.storyboard.copyButton(key));
    dialog.showModal();
  });

  // 配套阅读页在窄栏中改为从上到下读，保留相同的角色、方向和选中项。
  function responsive(wide, narrow) {
    return `<div class="wide-diagram">${wide}</div><div class="narrow-diagram">${narrow}</div>`;
  }

  function narrowChoice() {
    return svg('decision-narrow', '没有找到时，程序按规则继续，模型可选继续读或换词查。', [
      node(60, 6, 310, 78, '本批未找到', {role: 'ctx', sub: '假设还有原文'}),
      ...[99, 327].map(x => [
        arrow(215, 88, x, 131, {via: [215,110,x,97], head: 'open'}),
        node(x - 83, 420, 166, 70, '再读一批', {role: 'tool'}),
      ]),
      text(99, 158, 'Workflow', title(28)),
      text(99, 218, '模型判为不符', center(23)),
      arrow(99, 246, 99, 290),
      text(99, 321, '程序按规则继续', center(23)),
      arrow(99, 347, 99, 409),
      text(327, 158, 'Agent', title(28, 'agent')),
      text(327, 218, '模型选择', center(23, 'agent')),
      arrow(327, 243, 276, 284, {role: 'agent', via: [288,243], head: 'open'}),
      arrow(327, 243, 384, 284, {role: 'agent', via: [370,243], head: 'open', dash: true}),
      node(224, 296, 104, 54, '继续读', {role: 'agent', size: 24}),
      text(384, 323, '换词查', center(23)),
      arrow(276, 358, 276, 408),
      text(352, 383, '程序放行', center(21)),
    ], {width: 430, height: 500});
  }

  function narrowTrip(id, returned) {
    return svg(id + '-narrow', '模型请求再读一批。' + (returned ? '程序执行后把原文传回模型。' : ''), [
      text(218, 23, '请求再读一批', title(30, 'agent')),
      text(218, 74, '工具名　读取原文', center(23)),
      text(218, 110, '参数　数据集、读取范围', center(23)),
      drawing('model', 11, 139, 112),
      drawing('program', 308, 145, 106),
      text(69, 267, '模型', title(26, 'agent')), text(361, 267, '程序', title(26, 'tool')),
      arrow(145, 170, 292, 170, {role: 'agent'}),
      returned ? [
        arrow(292, 204, 145, 204, {role: 'tool', dash: true, via: [261,280,166,280]}),
        text(218, 225, '任务原文', center(22, 'tool')),
        text(81, 307, '再判断动作方向', center(22, 'agent')),
        text(360, 307, '检查并执行', center(22, 'tool')),
      ] : '',
    ], {width: 436, height: returned ? 340 : 294});
  }

  // 两条分支共用前提。先看相同的结果，再逐行展开是谁做了决定。
  function choice(step) {
    const end = y => [
      paper(954, y-42, 175, 84, {role: 'ink', stack: 3}),
      underline(977, y+15, 124, 'tool'),
      text(1039, y+1, '再读一批', title(31, 'tool')),
    ];
    const hidden = y => arrow(416, y, 922, y, {via: [617,y-20], head: 'open'});
    const diagram = svg('decision-' + step, '假设这一批没有找到，两个助手都再读一批。' +
      (step > 0 ? 'Workflow 由模型判读，程序按规则继续。' : '') +
      (step > 1 ? 'Agent 的模型可以换词查，这次选择继续读，程序放行。' : ''), [
      node(8, 118, 202, 104, '本批未找到', {role: 'ctx', size: 30, sub: '假设还有原文'}),
      ...[80, 248].map(y => arrow(212, 170, 265, y, {via: [242,170,222,y], head: 'open'})),
      drawing('workflow', 301, 1, 71),
      text(340, 90, 'Workflow', title(28)),
      drawing('model', 301, 161, 78),
      text(340, 258, 'Agent', title(31, 'agent')),
      step < 1 ? hidden(80) : [
        arrow(416, 80, 458, 80, {head: 'open'}),
        text(545, 80, '模型判为不符', title(26)),
        arrow(638, 80, 693, 80, {head: 'open'}),
        text(782, 80, '程序按规则继续', title(24)),
        arrow(878, 80, 928, 80, {head: 'open'}),
      ],
      end(80),
      step < 2 ? hidden(248) : [
        arrow(416, 248, 473, 248, {head: 'open'}),
        text(537, 248, '模型选择', title(30, 'agent')),
        arrow(615, 248, 685, 248, {role: 'agent'}),
        arrow(615, 248, 685, 331, {role: 'agent', dash: true, via: [655,248,645,331], head: 'open'}),
        underline(704, 264, 114, 'agent'),
        text(761, 248, '继续读', title(30, 'agent')),
        text(761, 331, '换词查', title(26)),
        arrow(837, 248, 928, 248, {head: 'open'}),
        text(877, 214, '程序放行', center(19)),
      ],
      end(248),
    ]);
    return step === 2 ? responsive(diagram, narrowChoice()) : diagram;
  }

  function autonomy(step) {
    const rule = ['必须再查一次', '检索词由模型自选'];
    const answer = ['模型不能取消', '“杯子”或“放到桌上”'];
    const label = rule.join('，') + (step ? '。' + answer.join('，') : '');
    const wide = svg('permission-' + step, label, [
      person(52, 22, {kind: 'developer', scale: 1.38}),
      bubble(197, 12, 920, 135, '', {tail: 'left'}),
      ...rule.map((part, i) => {
        const x = i ? 864 : 431;
        const role = i ? 'agent' : 'ink';
        return [
          underline(x - 145, 97, 290, i ? role : 'ctx'),
          text(x, 77, part, title(39)),
          step ? [
            arrow(x, 121, x - 47, 227, {role, via: [x + 16,192], head: 'open'}),
            drawing(i ? 'model' : 'lock', x - (i ? 216 : 162), 240, 92, -5),
            text(x + (i ? 48 : 36), 286, answer[i], title(32, role)),
          ] : '',
        ];
      }),
    ]);
    const narrow = svg('permission-small-' + step, label, rule.map((part, i) => [
      text(210, 35 + 176*i, part, title(32)),
      underline(82, 54 + 176*i, 256, i ? 'agent' : 'ctx'),
      step ? [
        drawing(i ? 'model' : 'lock', 30, 80 + 176*i, 72),
        text(254, 117 + 176*i, answer[i], title(27, i ? 'agent' : 'ink')),
      ] : '',
    ]), {width: 420, height: 342});
    return responsive(wide, narrow);
  }

  // 请求与返回共用两个端点。转入 8.2 时退回请求刚发出的位置。
  function roundTrip(id, returned) {
    const diagram = svg(id, '模型请求再读一批，指定工具、数据集和读取范围。' +
      (returned ? '程序检查并执行，把任务原文传回模型，模型再判断。' : ''), [
      drawing('model', 50, 24, 183),
      text(143, 237, '模型', title(36, 'agent')),
      drawing('program', 926, 31, 180, 2),
      text(1016, 237, '程序', title(36, 'tool')),
      text(578, 28, '请求再读一批', title(36, 'agent')),
      text(578, 75, '工具名　读取原文', center(23)),
      text(578, 109, '参数　数据集、读取范围', center(23)),
      arrow(252, 158, 902, 149, {role: 'agent', via: [410,128,705,130], head: 'open'}),
      returned ? [
        text(1016, 285, '检查并执行', center(24, 'tool')),
        arrow(903, 184, 255, 188, {role: 'tool', dash: true, via: [798,360,350,358], head: 'open'}),
        paper(437, 200, 254, 77, {role: 'ink', stack: 2}),
        text(567, 240, '任务原文', title(32, 'tool')),
        text(143, 285, '再判断动作方向', center(24, 'agent')),
      ] : '',
    ], {height: 348});
    return responsive(diagram, narrowTrip(id, returned));
  }

  function loop(step) {
    return roundTrip('read-' + step, step > 0);
  }

  // 从模型引出三个开发问题。右侧纸面每次只讲当前这一项。
  function harness(step) {
    const aspects = [
      ['工具设计', 'tool', '只能查数据集 ID', '还能读任务原文'],
      ['上下文工程', 'ctx', '“找到 0 条”', '“本批 0 条，还有原文未读”'],
      ['运行控制', 'gate', '调用次数已用完', '停止补查'],
    ];
    const [label, role, before, after] = aspects[step];
    const alt = label + '，' + before + '，' + after;
    const line = [55, 178, 300];
    const example = svg('design-' + step, alt, [
      drawing('model', 8, 80, 178),
      text(97, 284, '模型', title(30, 'agent')),
      ...aspects.map(([name, tone], i) => {
        const y = line[i];
        return [
          arrow(187, 174, 310, y, {role: tone, head: 'none', via: [252,174,222,y]}),
          i === step ? underline(323, y + 17, 188, tone) : '',
          text(416, y, name, title(i === step ? 38 : 32, i === step ? tone : 'ink')),
        ];
      }),
      arrow(526, line[step], 660, 180, {role, head: 'open', via: [604,line[step],576,180]}),
      paper(690, 40, 442, 278, {role: 'ink', stack: 3}),
      text(911, 104, before, title(32)),
      arrow(916, 145, 910, 202, {role, via: [902,174], head: 'open'}),
      text(911, 252, after, title(33, role)),
    ]);
    const compact = svg('design-narrow-' + step, alt, [
      text(210, 26, label, title(34, role)),
      underline(126, 46, 168, role),
      paper(14, 92, 382, 190, {role: 'ink', stack: 2}),
      text(210, 134, before, title(26)),
      arrow(210, 162, 210, 207, {role, head: 'open'}),
      text(210, 243, after, title(27, role)),
    ], {width: 420, height: 295});
    return responsive(example, compact);
  }

  function cupDirection(x, lift) {
    const role = lift ? 'gate' : 'tool';
    return [
      `<g class="intro-ink" transform="translate(${x} 0)">
        <path d="M-106 160Q-22 157 99 160L98 173Q24 170-105 174Z" fill="#e7dcc3"/>
        <path d="M-92 174L-93 194M-82 174L-82 194M76 173L75 193M86 173L86 193"/>
        <path class="pen-fine" d="M-88 162l-9 8m18-8-8 8m17-8-8 8m18-8-8 8m17-8-8 8M71 163l-8 7m16-7-7 7m17-7-8 7"/>
      </g>`,
      drawing('cup', x - 94, lift ? -10 : 32, 156, lift ? -7 : 0),
      arrow(x+69, lift ? 121 : 31, x+70, lift ? 31 : 121, {role, via:[x+85, 67], head: 'open'}),
      text(x, 232, lift ? '从桌上拿走' : '放到桌上', title(36, role)),
      underline(x - 78, 255, 155, role),
    ];
  }

  // 动作方向的教学对照，不代表某次运行的返回值。
  function evaluation(step) {
    const checks = [['找到', '原文中的动作相符'], ['没找到', '说明已查范围']];
    const alt = '用户要求放到桌上，从桌上拿走不符。找到时核对原文，没找到时核对范围。' +
      (step ? '额外开销包括调用次数与等待时间。' : '');
    const wide = svg('evidence-' + step, alt, [
      cupDirection(156, false), cupDirection(493, true),
      paper(687, 25, 450, 218, {role: 'ink', stack: 2}),
      ...checks.map(([label, test], i) => [
        text(786, 96+i*80, label, title(31)),
        text(984, 96+i*80, test, center(25)),
      ]),
      step ? [
        drawing('clock', 253, 286, 72, -10),
        text(410, 325, '额外开销', title(32, 'ctx')),
        text(696, 325, '调用次数  +  等待时间', title(32)),
        underline(522, 347, 344, 'ctx'),
      ] : '',
    ]);
    const narrow = svg('evidence-small-' + step, alt, [
      cupDirection(129, false), cupDirection(400, true),
      ...checks.map(([label, test], i) => [
        text(118, 350+66*i, label, title(32)),
        text(337, 350+66*i, test, center(29)),
      ]),
      step ? [drawing('clock', 52, 475, 70), text(312, 513, '调用次数  +  等待时间', title(32))] : '',
    ], {width: 530, height: 560});
    return responsive(wide, narrow);
  }

  function handoff(card, scene, {el, locator}) {
    const link = el('a', 'stage-link', '进入 8.2 →');
    link.href = locator.href(scene.skipTo);
    link.dataset.skipTo = scene.skipTo;
    card.innerHTML = `<div class="handoff">${roundTrip('handoff', false)}</div>`;
    card.querySelector('.handoff').append(link);
  }

  const diagrams = {choice, autonomy, loop, harness, evaluation};
  window.renderAgentIntro = (card, scene, cue, step, ui) => {
    // 对照页的终帧包含前面所有行。阅读模式只保留完整对照，Harness 则保留三个例子。
    if (scene.view !== 'harness' && step < scene.steps.length - 1) card.classList.add('increment');
    if (scene.view === 'task') task(card, cue, ui);
    else if (cue.source) paths(card, scene, cue, step, ui);
    else if (scene.view === 'handoff') handoff(card, scene, ui);
    else card.innerHTML = diagrams[scene.view](step);
  };
})();
