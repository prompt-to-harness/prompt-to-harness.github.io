// 8.1 的路径页逐行加入真实记录。教学假设单独作图，绝不据此填充路径。
(() => {
  const {svg, text, arrow, node, person, paper, rect, bubble} = window.CourseSketch;
  const {drawing, icon, underline} = window.introInk;
  const center = (size, role) => ({size, role, anchor: 'middle'});
  const title = (size, role) => ({...center(size, role), kind: 'title'});

  function task(card, cue, {el}) {
    const goal = '找出符合条件的数据集';
    const question = '谁决定下一步？';
    const label = `把同一个检索目标交给 Workflow 和 Agent。${question}`;
    const approaches = [['workflow', 'Workflow', 'ink'], ['model', 'Agent', 'agent']];
    const wide = svg('shared-goal', label, [
      person(12, 71, {kind: 'developer', scale: 1.17}),
      bubble(128, 84, 328, 110, '', {tail: 'left'}),
      text(292, 139, goal, center(28)),
      ...approaches.map(([kind, name, role], i) => {
        const y = 62 + i*154;
        return [
          arrow(460, 139, 532, y, {via: [505,139,487,y], role, head: 'open'}),
          drawing(kind, 547, y-54, 102),
          text(729, y, name, title(34, role)),
        ];
      }),
      '<path class="cs-wire" data-role="ink" d="M816 36 Q834 36 834 53 V113 Q834 139 855 139 Q834 139 834 164 V224 Q834 242 816 242"/>',
      underline(878, 163, 264),
      text(1015, 138, question, title(40)),
    ], {height: 282});
    const narrow = svg('shared-goal-small', label, [
      person(12, 7, {kind: 'developer', scale: .84}),
      bubble(95, 14, 327, 83, '', {tail: 'left'}),
      text(258, 55, goal, center(27)),
      ...approaches.map(([kind, name, role], i) => {
        const x = 112 + 213*i;
        return [
          arrow(218, 102, x, 154, {via: [218,136,x,117], role, head: 'open'}),
          drawing(kind, x-49, 164, 98),
          text(x, 281, name, title(31, role)),
        ];
      }),
      underline(99, 367, 231),
      text(218, 344, question, title(36)),
    ], {width: 436, height: 388});
    card.innerHTML = responsive(wide, narrow) + '<div class="task-actions"></div>';
    const actions = card.querySelector('.task-actions');
    const story = cue.frame.webStory;
    const pages = demoPages(story);
    if (window.lesson.publicSlides) {
      for (const id of ['log-81-d01-a', 'log-81-d01-b', 'log-81-d04']) {
        const source = window.ch08Bookmark(id);
        actions.append(window.storyboard.actionLink({source}, source.label + ' ↗'));
      }
    } else if (pages.length === 2) {
      const open = el('button', 'stage-link', '打开两版产品 ↗');
      open.type = 'button';
      open.dataset.demoSource = story;
      const preview = pages.find(page => page.previewLabel);
      if (preview) open.setAttribute('aria-description', preview.previewLabel + '（只读）');
      actions.append(open);
      const menu = el('details', 'slide-materials');
      const entries = el('div', 'slide-material-list');
      menu.append(el('summary', '', '对照记录'), entries);
      // 接着讲的日志和同题对照仍停留在开场页，沿用逐字稿里的同一批原始记录。
      for (const row of window.ch08Storyboard['8.1']) {
        if (!['8.1-3', '8.1-4', '8.1-5'].includes(row.id)) continue;
        for (const ref of row.sources) {
          const source = window.lessonSources[ref.id];
          const url = ref.url || source?.url;
          if (source?.url && !pages.some(page => page.url === url)) {
            entries.append(window.storyboard.actionLink({source:{url}}, ref.label + ' ↗'));
          }
        }
      }
      if (entries.childElementCount) actions.append(menu);
    }
  }

  // 只打开双版同题分镜的两页。后续分镜即使补齐快照，也不会在开场一起打开。
  function demoPages(story) {
    const row = window.ch08Storyboard?.['8.1']?.find(item => item.id === story && item.screenType === 'web');
    const pages = row?.sources.map(src => window.lessonSources[src.id]) || [];
    return pages.every(page => page?.url) ? pages : [];
  }

  function openProduct(page) {
    const tab = window.open('about:blank', '_blank');
    if (!tab) return false;
    tab.opener = null;
    tab.location.replace(page.url);
    return true;
  }

  function showProductLinks(pages, message) {
    const dialog = createDialog(message);
    for (const source of pages) {
      const row = document.createElement('p');
      const retry = window.storyboard.actionLink({source}, (source.previewLabel || source.title) + ' ↗');
      retry.addEventListener('click', () => {
        row.remove();
        if (!dialog.querySelector('a')) dialog.close();
      });
      row.append(retry);
      dialog.append(row);
    }
    dialog.showModal();
  }

  // 讲师机由课件服务一次交给系统浏览器打开两页，避免浏览器只接受一个弹窗。
  document.addEventListener('click', async event => {
    const button = event.target.closest('button[data-demo-source]');
    if (!button || button.disabled || event.defaultPrevented || !event.isTrusted) return;
    const id = button.dataset.demoSource;
    const pages = demoPages(id);
    if (pages.length !== 2) return;
    if (window.ch08OpenProducts) {
      button.disabled = true;
      try {
        const opened = await window.ch08OpenProducts(id);
        if (opened) return;
        if (opened !== null) {
          return showProductLinks(pages, '本机服务未能打开两版产品，请分别打开');
        }
      } catch {
        return showProductLinks(pages, '未收到本机服务的确认，可单独打开产品');
      } finally {
        button.disabled = false;
      }
    }
    // 未连接本机服务时仍可用浏览器打开，任何情况下都不替换 PPT。
    const blocked = pages.filter(page => !openProduct(page));
    if (blocked.length) showProductLinks(blocked, '浏览器拦截了新标签页，点击下方链接打开');
  });

  // 每个来源可附 trace，包含 runId、version、diagram（本地路径）、alt、fields、answer、stop。
  // 一条记录一行。取材前只画图位，不预画实际调用或分歧。
  function paths(card, scene, current, step, {el, actionLink}) {
    const columns = {
      versions: ['检索助手', '检索路径'],
      questions: ['检索任务', 'Agent 执行路径'],
      repeats: ['同题重跑 · 独立运行', 'Agent 执行路径'],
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
    const symbols = scene.view === 'versions' ? ['workflow', 'model'] : ['inspect', 'count'];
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
      arrow(262, 243, 262, 408, {role: 'agent'}),
      arrow(262, 243, 308, 275, {role: 'agent', via: [276,275], head: 'open', dash: true}),
      text(371, 276, '换个检索词', center(21)),
      text(349, 352, '程序校验后执行', center(21)),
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
        arrow(615, 248, 928, 248, {role: 'agent'}),
        text(793, 218, '程序校验后执行', center(23)),
        arrow(615, 248, 705, 331, {role: 'agent', dash: true, via: [668,248,643,331], head: 'open'}),
        text(804, 331, '换个检索词', title(26)),
      ],
      end(248),
    ]);
    return step === 2 ? responsive(diagram, narrowChoice()) : diagram;
  }

  function autonomy(step) {
    const rule = ['必须再查一次', '检索词由模型自选'];
    const answer = ['模型不能取消', '模型可以换词'];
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

  // 第六段。演示与阅读共用图中的角色、节点文案和箭头方向。
  function plate(id, alt, wide, narrow, height) {
    const plot = (name, parts, size) => svg(name, alt, ['<g class="schema">', parts, '</g>'], size);
    return responsive(plot(id, wide), plot(id + '-small', narrow, {width: 460, height}));
  }

  const label = (x, y, value, role = 'ink', size = 27) => text(x, y, value, title(size, role));
  const detail = (x, y, value, role = 'ink', size = 22) => text(x, y, value, center(size, role));
  const rule = (x, y, dx, dy = 0) => `<path class="rule" d="M${x} ${y}l${dx} ${dy}"/>`;
  const edge = (x1, y1, x2, y2, role = 'ink', options) =>
    arrow(x1, y1, x2, y2, {role, clean:true, ...options});
  const segment = (x1, y1, x2, y2) => edge(x1,y1,x2,y2,'ink',{head:'none'});
  const box = (x, y, w, h, role, options) =>
    rect(x-w/2, y-h/2, w, h, {role, clean:true, radius:5, ...options});

  function block(x, y, w, heading, role = 'ink', sub, size = 26) {
    return [
      box(x, y, w, sub ? 94 : 60, role),
      label(x, sub ? y-17 : y, heading, role, size),
      sub && detail(x, y+20, sub, role, 21),
    ];
  }

  // 三次对照共用相同的列与阅读方向。上排用第 7 课的 Workflow 作参照。
  function compare(id, alt, headings, rows) {
    const wide = [], narrow = [];
    wide.push(rule(8, 5, 1152), rule(8, 58, 1152),
      ...headings.map((name,i) => detail([92, 335, 674, 1014][i], 31, name, 'ink', 22)));
    rows.forEach(([start, note, focus, sub, result, role], i) => {
      const name = i ? 'Agent' : 'Workflow', y = 134+150*i;
      const split = Array.isArray(result);
      wide.push(label(92, y, name, 'ink', 28), label(335, y-17, start, 'ink', 26),
        detail(335, y+20, note), edge(465,y,527,y),
        block(674, y, 274, focus, role, sub),
        split ? result.map((v,j) => {
          const end = y + (j ? 33 : -33);
          return [edge(811,y,915,end,role,{via:[861,y,861,end],head:'open'}), label(1014,end,v)];
        }) : [edge(811,y,887,y,role), label(1014,y,result,'ink',26)],
        rule(8,y+75,1152));
      const t = i*251;
      narrow.push(rule(6,t+2,448), label(230,t+36,name),
        detail(230,t+84,start+' · '+note,'ink',21),
        block(121,t+172,224,focus,role,sub,23),
        split ? result.map((v,j) => {
          const end = t+(j ? 206 : 138);
          return [edge(233,t+172,321,end,role,{via:[277,t+172,277,end],head:'open'}),label(390,end,v,'ink',23)];
        }) : [edge(233,t+172,275,t+172,role),label(370,t+172,result,'ink',22)]);
    });
    return plate(id, alt, wide, narrow, rows.length*251);
  }

  function decisions(step) {
    const rows = [
      ['安排主要步骤', '预设分支规则', '模型作出判断', '核查证据、建议纠错', '程序按规则推进', 'agent'],
    ];
    if (step) rows.push(['划定选择范围', '指定可用工具', '模型选择下一步', '依据目标和反馈', ['请求工具','给出答复'], 'agent']);
    return compare('decisions-'+step, '第 7 课的模型在指定步骤作判断，程序按规则推进。' +
      (step ? '在 Agent 中，模型还可以根据目标和反馈选择请求工具或直接回答。' : ''),
      ['系统','开发者的安排','模型的职责','后续动作'], rows);
  }

  // 先展示工具的实现，再按时序分开工具说明、调用请求与执行。
  function toolAccess(step) {
    if (step) return requestSequence();
    const features = ['Python 函数', '数据库访问', '外部服务 API', '文件读写'];
    const featureList = (x,y,w,h) => [
      box(x,y,w,4*h,'ink'),
      ...features.map((v,i) => [
        detail(x,y+(i-1.5)*h,v,'ink',25),
        i < features.length-1 ? rule(x-w/2+15,y+(i-1)*h,w-30) : '',
      ]),
    ];
    const alt = '开发者通过函数、数据库、服务 API 或文件读写实现功能，把允许模型请求的操作封装成工具。';
    return plate('tools', alt, [
      label(114,185,'开发者','ink',31),
      edge(190,185,336,185), detail(263,153,'实现或接入'),
      featureList(471,185,260,72),
      edge(601,185,817,185,'tool'), detail(716,153,'选择并封装','tool'),
      box(980,185,316,208,'tool'),
      label(980,128,'工具  Tool','tool',30), rule(853,165,254),
      detail(980,204,'允许模型请求的操作','tool',24),
      detail(980,250,'名称 · 用途 · 参数','tool'),
    ], [
      label(230,34,'开发者实现或接入的功能'),featureList(230,189,372,58),
      edge(230,315,230,406,'tool'),detail(315,359,'选择并封装','tool'),
      box(230,503,396,174,'tool'),label(230,454,'工具  Tool','tool'),
      detail(230,505,'允许模型请求的操作','tool',24),
      detail(230,553,'名称 · 用途 · 参数','tool'),
    ], 605);
  }

  function requestSequence() {
    const actors = [['模型','agent'],['程序','ink'],['工具','tool']];
    const plot = small => {
      const [m,p,t] = small ? [57,232,403] : [120,624,1048];
      const l = (m+p)/2, r = (p+t)/2;
      const a = small ? 150 : 145, b = small ? 275 : 224, c = small ? 426 : 320;
      return [
        ...actors.map(([name,role],i) => {
          const x = [m,p,t][i];
          return [block(x,39,small?106:202,name,role),
            `<path class="cs-life" d="M${x} 70V${c+26}"/>`];
        }),
        edge(p,a,m+3,a), detail(l,a-29,'提供工具说明','ink',small?21:25),
        box(p,(b+c)/2,12,c-b+22,'ink',{radius:1}),
        edge(m,b,p-7,b,'agent'),
        label(l,b-30,small?'调用请求':'函数调用请求  Function Calling','agent',small?23:24),
        detail(l,b+27,'函数名和参数','agent',small?20:23),
        edge(p+6,c,t-3,c,'tool'),
        label(r,c-30,small?'检查后调用':'检查通过后调用工具','tool',small?22:24),
        detail(r,c+26,'行动  Action','tool',small?20:22),
      ];
    };
    return plate('tool-request','程序提供工具说明。模型用函数名和参数提出请求，程序检查通过后调用工具。',
      plot(false),plot(true),484);
  }

  function feedback(step) {
    if (step) return cycle(false);
    return compare('results','第 7 课由程序按预设规则安排后续。这里把结果反馈给模型，让模型选择下一步。',
      ['系统','收到执行结果后','后续决策','下一步'], [
        ['模型核查证据','给出判断或建议', '程序选择分支','依据预设规则','进入指定步骤','ink'],
        ['模型核查证据','对照目标看进展', '模型再次决策','依据新的观察','请求工具或答复','agent'],
      ]);
  }
  // 第六镜和第九镜共用同一个循环。新增的设计工作以引线标注，不参与执行顺序。
  function cycle(design) {
    const alt = '模型根据用户目标作决策，可以给出答复或请求工具。程序调用工具，模型收到反馈后再次选择。' +
      (design ? '开发者设计工具、组织上下文，通过运行控制检查权限、校验参数和执行停止规则。' : '');
    const boundary = (w,h) => box(w/2,h/2,w-10,h-10,'ink',{mark:true,dash:true,radius:9});
    const controls = '权限检查  ·  参数校验  ·  停止条件';
    const steps = (small) => [
      block(small?230:584,small?157:97,small?188:268,'模型决策','agent','Decision'),
      block(small?114:318,small?377:250,small?184:264,'程序执行工具','tool','行动  Action',small?24:26),
      block(small?346:850,small?377:250,small?184:264,'模型收到反馈','ctx','观察  Observation',small?24:26),
    ];
    return plate(design ? 'support' : 'cycle', alt, [
      label(155,97,'用户目标'), edge(240,97,445,97),
      edge(718,97,925,97), label(1013,97,'给出答复'),
      steps(false),
      edge(508,144,318,198,'tool',{via:[508,186,318,155]}),
      detail(286,150,'请求工具','tool'),
      edge(450,250,713,250,'ctx'),detail(584,223,'程序回传结果','ctx'),
      edge(850,203,660,149,'ctx',{via:[850,161,660,194],dash:true}),
      detail(882,150,'再次决策','ctx'),
      design ? [
        boundary(1168,370),
        label(584,27,'上下文工程','agent',22),
        label(85,250,'工具设计','tool',23), rule(145,250,36),
        rule(22,311,1124),label(421,337,'运行控制','ink',23),detail(681,337,controls),
      ] : label(584,338,'Agent Loop','ink',26),
    ], [
      label(81,49,'用户目标','ink',23),edge(145,49,188,105,'ink',{via:[188,49]}),
      edge(272,110,315,49,'ink',{via:[272,49]}),label(378,49,'给出答复','ink',23),
      steps(true),
      edge(181,204,114,325,'tool',{via:[181,265,114,258]}),
      detail(83,240,'请求工具','tool',21),
      edge(206,377,249,377,'ctx'),
      detail(230,301,'回传结果','ctx',20),
      edge(346,330,279,209,'ctx',{via:[346,258,279,265],dash:true}),
      detail(377,240,'再次决策','ctx',21),
      design ? [
        boundary(460,587),
        label(66,157,['上下文','工程'],'agent',21),rule(108,157,24),
        label(114,456,'工具设计','tool',22),rule(20,488,420),
        label(230,514,'运行控制','ink',23), detail(230,552,controls,'ink',21),
      ] : label(230,473,'Agent Loop'),
    ], design?587:505);
  }

  function inputs(step) {
    if (!step) return compare('progress',
      '第 7 课按步骤提供信息，模型完成当前判断。Agent 还要让模型看到任务进展，供它选择下一步。',
      ['系统','信息范围','模型的判断依据','任务'], [
        ['当前步骤','按步骤准备输入','本步所需信息','当前要核查的证据','完成本步判断','agent'],
        ['整个任务','按进展更新输入','目标与任务进展','已做的事、可选行动','选择下一步','agent'],
      ]);
    const groups = [
      ['目标与要求','用户目标、任务指令'],
      ['执行历史','已有行动、执行反馈'],
      ['当前条件','可用工具、运行限制'],
    ];
    const alt = '程序从目标与要求、执行历史和当前条件中选择并组织信息，构成本轮送给模型的上下文。';
    return plate('context-inputs',alt,[
      ...groups.map(([name,sub],i) => {
        const y = 58+i*127;
        return [block(163,y,292,name,'ink',sub),
          edge(309,y,457,185+34*(i-1),'ctx',{via:[384,y,384,185+34*(i-1)]})];
      }),
      block(584,185,242,'程序选择并组织','ink','上下文工程'),
      edge(705,185,802,185,'agent'),
      block(978,185,340,'本轮上下文','agent','模型这一轮的输入'),
      detail(584,270,'Context Engineering','ink',22),
    ],[
      ...groups.map(([name,sub],i) => {
        const y = 53+113*i;
        return [block(150,y,286,name,'ink',sub,24),segment(293,y,376,y)];
      }),
      segment(376,53,376,375),edge(376,375,343,375),
      label(201,375,'程序选择并组织','ink',24),detail(201,415,'上下文工程','ink',21),
      edge(201,444,201,493,'agent'),
      block(201,545,315,'本轮上下文','agent','模型这一轮的输入'),
    ],605);
  }

  function support(step) {
    if (!step) return cycle(true);
    const alt = '开发者分析运行记录，结合结果评测，验证设计是否有效，再决定是否调整 Agent Harness。';
    const system = (x,y,w) => [
      box(x,y,w,190,'ink',{mark:true,dash:true,radius:9}),
      label(x,y-56,'Agent Harness','ink',28),rule(x-w/2+18,y-22,w-36),
      label(x-76,y+16,'工具设计','tool',22),label(x+61,y+16,'上下文工程','agent',22),
      detail(x,y+61,'运行控制'),
    ];
    return plate('assessment',alt,[
      system(188,144,342),
      edge(359,95,562,95), detail(462,67,'运行记录'),
      edge(359,211,562,211), detail(462,183,'任务结果'),
      block(695,95,254,'行为分析','ink','依据、新证据与代价'),
      block(695,211,254,'结果评测','ink','沿用第 7 课的评测集'),
      edge(822,95,929,133,'ink',{via:[875,95,875,133]}),
      edge(822,211,929,173,'ink',{via:[875,211,875,173]}),
      block(1041,153,212,'验证设计','tool','对用户的帮助'),
      segment(1041,200,1041,321),segment(1041,321,188,321),
      edge(188,321,188,244,'ink'),
      detail(615,292,'开发者根据证据决定是否调整'),
    ],[
      system(230,104,400),
      edge(124,199,124,290),detail(65,242,'运行记录','ink',21),
      edge(325,199,325,290),detail(388,242,'任务结果','ink',21),
      block(110,342,208,'行为分析','ink','决策依据与代价',23),
      block(330,342,208,'结果评测','ink','第 7 课评测集',23),
      edge(110,389,169,447,'ink',{via:[110,430]}),
      edge(330,389,271,447,'ink',{via:[330,430]}),
      block(220,482,189,'验证设计','tool',undefined,24),
      detail(219,552,'开发者根据证据决定是否调整','ink',22),
      segment(220,512,220,524),segment(220,524,451,524),segment(451,524,451,104),edge(451,104,433,104),
    ],582);
  }


  function handoff(card, scene, {el, locator}) {
    const link = el('a', 'stage-link', '进入 8.2 →');
    link.href = locator.href(scene.skipTo);
    link.dataset.skipTo = scene.skipTo;
    card.innerHTML = `<div class="handoff">${roundTrip('handoff', false)}</div>`;
    card.querySelector('.handoff').append(link);
  }

  // 三项设计平行展开。最后一镜收起例子，把两份验证依据放在设计旁边。
  function threeQuestions(step) {
    const items = [
      ['tool', '工具设计', '把查库、读写文件等操作封装成工具'],
      ['ctx', '上下文工程', '为模型组织用户目标、查询结果和限制'],
      ['agent', '运行控制', '检查权限和参数，规定何时停止'],
    ];
    const shown = items.slice(0, step + 1);
    const complete = step === items.length;
    const alt = shown.map(([, name, example]) => name + '，' + example + '。').join('')
      + (complete ? '这三项构成 Agent Harness，用运行记录和评测验证设计。' : '');
    const wide = [
      drawing('model', 13, 68, 176),
      label(101, 278, '模型自主决策', 'agent', 29),
      ...shown.map(([role, name, example], i) => {
        const y = 175 + (i - (shown.length - 1) / 2) * (complete ? 86 : 114);
        return [
          arrow(203, 175, 365, y, {role, via: [292, 175, 284, y], head: 'none'}),
          label(495, y, name, role, 36),
          !complete && i === step ? underline(495 - name.length * 18, y + 20, name.length * 36, role) : [],
          complete ? [] : text(635, y, example, {size: 27}),
        ];
      }),
      complete ? [
        rect(312, 10, 365, 305, {mark: true, dash: true, radius: 18}),
        label(494, 29, 'Agent Harness', 'agent', 27),
        arrow(696, 169, 826, 169, {head: 'open'}),
        detail(762, 138, '验证设计', 'ink', 24),
        drawing('inspect', 854, 50, 96),
        label(1054, 98, '运行记录', 'ink', 32),
        drawing('count', 854, 191, 96),
        label(1054, 239, '任务评测', 'ink', 32),
      ] : [],
    ];
    const narrow = [
      ...shown.map(([role, name, example], i) => {
        const y = 64 + 107 * i;
        return [
          text(230, y - 23, name, title(29, role)),
          text(230, y + 18, example, center(22)),
        ];
      }),
      complete ? [
        arrow(230, 339, 230, 396, {head: 'open'}),
        detail(309, 369, '验证设计', 'ink', 22),
        drawing('inspect', 34, 407, 65),
        label(159, 441, '运行记录', 'ink', 25),
        drawing('count', 256, 407, 65),
        label(385, 441, '任务评测', 'ink', 25),
      ] : [],
    ];
    const diagram = (suffix, parts, size) => svg('three-questions-' + step + suffix, alt,
      ['<g class="schema">', parts, '</g>'], size);
    return responsive(
      diagram('', wide, {width: 1168, height: complete ? 320 : 370}),
      diagram('-small', narrow, {width: 460, height: complete ? 484 : 20 + shown.length * 107})
    );
  }

  const diagrams = {choice, autonomy, decisions, toolAccess, feedback, inputs, support, threeQuestions};
  window.renderAgentIntro = (card, scene, cue, step, ui) => {
    // 逐步补齐的对照只读末步。第六段后四页的两张图各自承载不同的信息。
    if (!['toolAccess', 'feedback', 'inputs', 'support'].includes(scene.view) && step < scene.steps.length - 1) card.classList.add('increment');
    if (scene.view === 'task') task(card, cue, ui);
    else if (cue.source) paths(card, scene, cue, step, ui);
    else if (scene.view === 'handoff') handoff(card, scene, ui);
    else {
      card.innerHTML = diagrams[scene.view](step);
      if (scene.skipTo && step === scene.steps.length - 1) {
        const nav = ui.el('div', 'handoff-next');
        const link = ui.el('a', 'stage-link', '进入 8.2 →');
        link.href = ui.locator.href(scene.skipTo);
        link.dataset.skipTo = scene.skipTo;
        nav.append(link);
        card.append(nav);
      }
    }
  };
})();
