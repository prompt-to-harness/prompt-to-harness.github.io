// 8.2 首尾复用同一张关系图。录制离开 PPT 的五个停点在阅读模式中按分镜表展开。
(() => {
  const {svg, text, arrow, rect} = window.CourseSketch;
  const {drawing} = window.introInk;
  const terminalRows = window.ch08Storyboard['8.2'].filter(row => row.screenType === 'terminal');
  const design = [
    ['tool', '工具设计', '程序能替模型做什么？', '按 ID 片段查属性', '读取能证明动作方向的原文'],
    ['ctx', '上下文工程', '下一次调用需要哪些信息？', '保留请求和返回的记录', '告诉模型查过哪里，还能查几次'],
    ['agent', '运行控制', '哪些请求可以执行，何时停止？', '校验参数，限制模型调用次数', '限制轮数、耗时和费用，检查答复依据'],
  ];
  function cycle(id, narrow = false) {
    const nodes = [
      ['model', 'agent', '决策', '模型提出查询'],
      ['program', 'tool', '行动', '程序检查并执行'],
      ['inspect', 'ctx', '观察', '模型收到反馈'],
    ];
    const label = 'Agent Loop。模型决定查询，程序检查并执行，模型在下一次调用中收到反馈，再次决策。';
    if (narrow) return svg(id + '-narrow', label, [
      ...nodes.map(([icon, role, title, detail], i) => {
        const y = 9 + i * 78;
        return [
          rect(7, y, 248, 56, {role, radius: 10, clean: true}),
          drawing(icon, 14, y + 7, 42),
          text(64, y + 28, title, {kind: 'title', role, size: 20}),
          text(116, y + 28, detail, {role, size: 17}),
          i < 2 ? arrow(131, y + 58, 131, y + 74, {role, head: 'open'}) : '',
        ];
      }),
      '<path class="cs-wire cs-open" data-role="ctx" d="M258 193 H267 Q277 193 277 183 V47 Q277 37 267 37 H258"/>',
    ], {width: 288, height: 230});
    return svg(id, label, [
      ...nodes.map(([icon, role, label, description], i) => {
        const x = 103 + i * 216;
        return [
          rect(x - 92, 9, 184, 152, {role, radius: 16, clean: true}),
          drawing(icon, x - 33, 17, 66),
          text(x, 98, label, {kind: 'title', anchor: 'middle', role, size: 27}),
          text(x, 133, description, {anchor: 'middle', role, size: 20}),
          i < 2 ? arrow(x + 95, 86, x + 120, 86, {role, head: 'open'}) : '',
        ];
      }),
      '<path class="cs-wire cs-open" data-role="ctx" d="M535 164 V188 Q535 207 515 207 H123 Q103 207 103 188 V166"/>',
      '<rect x="244" y="187" width="150" height="36" fill="var(--p-card)"/>',
      text(319, 205, '再选下一步', {anchor: 'middle', role: 'ctx', size: 23}),
    ], {width: 638, height: 227});
  }

  function relation(card, scene, step, copyButton) {
    const recap = scene.view === 'recap';
    const focus = !recap && step === 1;
    const heading = recap && step === 0 ? '最小 Agent Harness' : 'Agent Harness';
    card.classList.add('schema', focus ? 'cycle-focus' : 'whole-harness');
    const id = scene.id + '-loop-' + step;
    card.innerHTML = `<div class="harness-figure">
      <b class="harness-name">${heading}</b>
      <div class="harness-core"><b>Agent Loop</b>
        <div class="loop-wide">${cycle(id)}</div>
        <div class="loop-narrow">${cycle(id, true)}</div>
      </div>
      <dl class="harness-design">${design.map(([role, name, question, minimal, product], index) => {
        const current = recap && step === index + 1;
        const detail = !recap ? question : (step > index ? product : minimal);
        return `<div data-role="${role}" class="${current ? 'in-focus' : ''}"><dt>${name}</dt><dd>${detail}</dd></div>`;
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

  const read = {
    '8.2-3': '原问里有检索词、顺序和数量，缺少本地记录。先看 tools，再看 tool_calls。前者是程序提供的工具说明，后者是模型提出的具体请求。在这次实验中，模型请求调用 search_datasets，把参数 keyword 设为 aloha。用函数名和参数提出请求，叫作函数调用（Function Calling）。这时还没有查库。',
    '8.2-4': '程序检查工具名和参数，再查只读快照。工具按完整 ID 升序最多返回五条。在这次实验记录里，第三条是 lerobot/aloha_mobile_cabinet，帧率为 50 fps，也就是每秒 50 帧。这条记录还在程序的 results 变量里，模型尚未收到它。',
    '8.2-5': '把工具消息里的 tool_call_id 与请求中的 id 配对，在第二次模型输入中找到同一条记录和 50 fps。用户只问了一次。程序把原问、上次请求和结果一起送入模型，模型才能利用新证据。这次答复中的前三条帧率依次为 25、25、50 fps。',
    '8.2-6': '每次调用模型，程序都检查回复。没有新的工具请求就正常退出。若最后一次调用仍有请求，程序在执行前就停下。循环写明了如何推进，检索词由模型选择。次数上限保存在程序里，实验没有把剩余次数发给模型。',
    '8.2-7': '第三条记录取自 ID 含 aloha 的子集，发布者名下第一条却要从这个发布者的全部记录里找。两个排序范围不同。先遮住后续动作，看当时能否确认两条 ID 及帧率，再核对模型的选择、程序的执行和停止原因。即使正常停止，仍要检查是否有依据算出差值。',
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
    }
    card.append(notes);
  }
  window.harnessLoop = {relation, experiment};
})();
