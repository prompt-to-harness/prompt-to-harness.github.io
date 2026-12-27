// 一个画面对应一段口播。演示模式逐帧替换，阅读模式按顺序展开。
(() => {
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  function actionLink(cue, text, cls = 'stage-link', from = cue) {
    const link = el('a', cls, text);
    link.href = cue.source.url || cue.url + '&popup=1';
    if (!cue.source.url && from !== cue) link.href += '&from=' + from.id;
    link.target = '_blank';
    link.rel = 'noopener';
    return link;
  }
  function copyButton(key) {
    const button = el('button', 'stage-copy', '复制 Prompt');
    button.type = 'button';
    button.dataset.promptKey = key;
    return button;
  }
  document.addEventListener('click', async event => {
    const button = event.target.closest('button[data-prompt-key]');
    if (!button) return;
    const prompt = window.lessonPrompts[button.dataset.promptKey];
    let copied = false;
    try {
      await navigator.clipboard.writeText(prompt);
      copied = true;
    } catch {
      const input = el('textarea', 'copy-buffer');
      input.value = prompt;
      input.readOnly = true;
      document.body.append(input);
      input.select();
      try { copied = document.execCommand('copy'); } finally { input.remove(); }
      button.focus({preventScroll:true});
    }
    if (!copied) window.prompt('请复制原问', prompt);
    else {
      button.dataset.label ||= button.textContent;
      button.textContent = '已复制';
      setTimeout(() => { button.textContent = button.dataset.label; }, 1700);
    }
  });

  // 只收纳独立操作。图内证据、代码旁的指南和阅读版补充链接留在原处。
  function render(scene, cue, step, locator) {
    const card = renderFrame(scene, cue, step, locator);
    const nav = card.querySelector(':scope > :is(.hd-controls, .task-actions, .handoff-next)');
    card.dataset.centerBody = '';
    nav?.classList.add('slide-actions');
    nav?.querySelectorAll('.hd-reading').forEach(link => link.dataset.readingOnly = '');
    return card;
  }

  function renderFrame(scene, cue, step, locator) {
    const {frame, source} = cue;
    const card = el('article', 'story-frame');
    card.dataset.reveal = step;
    if (scene.layout === 'harness-design') {
      if (scene.view === "v0") return window.renderV0(card, cue.frame);
      window.harnessDesign.render(card, scene, cue, step, {el, actionLink, copyButton, locator});
      return card;
    }
    if (scene.layout === 'harness-loop') {
      window.harnessLoop.relation(card, scene, step);
      return card;
    }
    if (scene.layout === 'agent-loop') {
      window.harnessLoop.walkthrough(card, scene, cue, copyButton);
      return card;
    }
    if (scene.layout === 'loop-code') {
      window.harnessLoop.code(card, scene, cue, step);
      if (step === scene.steps.length - 1 && window.lesson.q3Runs.length) {
        const runs = el('nav', 'lc-replays');
        runs.setAttribute('aria-label', 'Q2 与 Q3 运行记录');
        runs.append(el('span', '', '预存回放'));
        runs.append(actionLink({source:window.ch08Bookmark('log-82-q2')}, 'Q2 ↗', 'lc-demo'));
        for (const run of window.lesson.q3Runs) {
          runs.append(actionLink({source:run}, run.label + ' ↗', 'lc-demo'));
        }
        card.querySelector('.lc-panel').append(runs);
      }
      // 逐字稿定位到具体终端命令，PPT 的实操入口使用同一坐标。
      for (const link of card.querySelectorAll('a[href^="materials.html?story="]')) {
        const url = new URL(link.href);
        const row = window.ch08Storyboard?.['8.2']?.find(r => r.id === url.searchParams.get('story'));
        if (row?.sources.length === 1) url.searchParams.set('src', row.sources[0].id);
        link.href = url.href;
        link.target = '_blank';
        link.rel = 'noopener';
      }
      return card;
    }
    if (frame.diagram) {
      const image = el('img', 'story-diagram');
      image.src = frame.diagram;
      image.alt = frame.alt;
      card.append(image);
      if (cue.prompt) card.append(copyButton(frame.promptKey));
      return card;
    }
    if (scene.layout === 'agent-intro') {
      window.renderAgentIntro(card, scene, cue, step, {el, actionLink, copyButton, locator});
      return card;
    }
    // 8.4 未展开讲师课件时，节源只登记了讲述停点和可选的素材入口。
    const outline = !scene.layout && scene.segment.startsWith('8.4 ') && !frame.rows && !frame.slot;
    const focus = frame.focus || (outline && (cue.place || scene.steps[step]));
    const header = el('header', 'story-heading');
    if (focus && (!outline || focus !== scene.title)) header.append(el('h3', '', focus));
    if (cue.prompt) header.append(copyButton(frame.promptKey));
    if (source) {
      header.append(actionLink(cue, source.title + ' ↗'));
    }
    if (scene.skipTo && step === scene.steps.length - 1) {
      const skip = el('a', 'stage-link', '跳到本节小结 →');
      skip.href = locator.href(scene.skipTo);
      skip.dataset.skipTo = scene.skipTo;
      header.append(skip);
    }
    card.append(header);
    if (outline) return card;
    if (frame.slot) {
      card.append(el('p', 'material-slot', frame.slot));
    } else {
      const facts = el('div', 'facts');
      for (const [label, value, note] of frame.rows) {
        const row = el('div', 'fact');
        row.append(el('b', '', label), el('span', '', value), el('span', 'fact-note', note));
        facts.append(row);
      }
      card.append(facts);
    }
    return card;
  }
  window.storyboard = {render, copyButton, actionLink};
})();
