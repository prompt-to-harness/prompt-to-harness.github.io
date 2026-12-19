/* One set of lesson nodes, two presentation modes. No external services. */
(() => {
  const scenes = window.lesson.scenes;
  const pptLocator = window.createPptLocator?.({ section: window.lesson.section, pages: scenes });
  // 三个名字各写一次：章（lesson.chapter）、段（scene.segment）、页（scene.title）。
  // 小标题拼成“章 · 节 · 段名”；侧栏按段分组；label 只在标题太长时另写短名。见 docs/agents/courseware-workflow.md。
  const [chapterName] = window.lesson.chapter.split(' · ');
  const sectionName = /^\d+\.\d+$/.test(window.lesson.section) ? window.lesson.section.split('.').map(Number).join('.') : '';
  const kickerFor = scene => [chapterName, sectionName, scene.segment].filter(Boolean).join(' · ');
  scenes.forEach(scene => { scene.label ??= scene.title.replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, ''); });
  const lesson = document.querySelector('#lesson');
  const nav = document.querySelector('#scene-nav');
  const feedback = document.querySelector('#feedback');
  const adjacentLessons = {
    previous: document.querySelector('.chapter-nav a[rel="prev"]'),
    next: document.querySelector('.chapter-nav a[rel="next"]'),
  };
  const lessonButtons = {};
  for (const [id, label, direction] of [['previous', '← 上一节', -1], ['next', '下一节 →', 1]]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.id = `${id}-lesson`;
    button.textContent = adjacentLessons[id]?.textContent.trim() || label;
    button.setAttribute('aria-label', button.textContent.replace(/[←→]/g, '').trim());
    button.hidden = true;
    button.addEventListener('click', () => navigateLesson(direction));
    document.querySelector(`#${id}`).insertAdjacentElement(direction < 0 ? 'beforebegin' : 'afterend', button);
    lessonButtons[id] = button;
  }
  const escape = (value) => value.replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  // 每页的原文链接（scene.refs）：live 在画面最下一行随最后一步出现，录制时点开；
  // read 只在阅读模式列出（source-note 在演示模式隐藏）。说明见 docs/production/lesson-authoring-playbook.md。
  const renderRefs = (scene) => {
    const refs = scene.refs || [];
    const row = (items, attrs, fallback) => {
      if (!items.length) return '';
      const groups = [];
      items.forEach(ref => {
        const group = ref.group || fallback;
        if (!groups.length || groups[groups.length - 1].group !== group) groups.push({ group, items: [] });
        groups[groups.length - 1].items.push(ref);
      });
      const inner = groups.map(g => `<b>${escape(g.group)}</b>` + g.items.map(ref => `<a href="${escape(ref.url)}" title="${escape(ref.url.split('/').pop())}" target="_blank" rel="noopener">${escape(ref.text)}</a>`).join('')).join('');
      return `<p ${attrs}>${inner}</p>`;
    };
    const last = Math.max(0, (scene.steps?.length || 1) - 1);
    return row(refs.filter(ref => ref.kind === 'live'), `class="p-refs" data-reveal="${last}"`, '原文')
      + row(refs.filter(ref => ref.kind !== 'live'), 'class="p-refs source-note"', '延伸阅读');
  };
  // 收束（scene.closing）：本页的判断和通往下一页的一句话，只在阅读模式显示。见 docs/production/lesson-authoring-playbook.md 第 4 节。
  // 复现步骤（scene.repro）：折叠按钮，点开才显示；演示模式下在标题上方一行，展开后叠在画面上方。见 docs/production/parts.md 的 .p-repro。
  // step.links 是步骤文字里的可跳转片段，文字其余部分仍转义。
  const renderStepText = (step) => {
    const links = step.links || [];
    if (!links.length) return escape(step.text);
    const pattern = new RegExp(links.map(link => link.text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g');
    let cursor = 0;
    let html = '';
    for (const match of step.text.matchAll(pattern)) {
      const link = links.find(item => item.text === match[0]);
      html += escape(step.text.slice(cursor, match.index));
      html += `<a href="${escape(link.url)}" target="_blank" rel="noopener">${escape(link.text)}</a>`;
      cursor = match.index + match[0].length;
    }
    return html + escape(step.text.slice(cursor));
  };
  const renderJump = (step) => {
    const links = step.links || [];
    if (!step.jump || links.length !== 1 || step.text !== links[0].text) return '';
    const link = links[0];
    return `<a href="${escape(link.url)}" target="_blank" rel="noopener">${escape(link.text)}</a>`;
  };
  const renderRepro = (repro) => {
    if (!repro) return '';
    const jumps = repro.steps.filter(step => renderJump(step));
    const steps = repro.steps.filter(step => !renderJump(step));
    const jumpRow = jumps.length ? `<p class="p-jumps">${jumps.map(renderJump).join('')}</p>` : '';
    return `<details class="p-repro"><summary>${escape(repro.label)}</summary><div class="p-repro-body">${jumpRow}<ol>${steps.map(step => `<li><span>${renderStepText(step)}</span>${step.code ? `<pre><code>${escape(step.code)}</code></pre>` : ''}</li>`).join('')}</ol>${repro.note ? `<p>${escape(repro.note)}</p>` : ''}${repro.html || ''}</div></details>`;
  };
  const renderCommands = (commands = []) => commands.length ? `<dl class="command-list">${commands.map(item => `<div><dt>${escape(item.label)}</dt><dd><code>${escape(item.command)}</code>${escape(item.description)}</dd></div>`).join('')}</dl>` : '';
  let mode = new URLSearchParams(location.search).get('mode') === 'scroll' ? 'scroll' : 'slides';
  let current = Math.max(0, scenes.findIndex(scene => `#${scene.id}` === location.hash));
  const hasSteps = scenes.some(scene => scene.steps?.length);
  const lastStep = index => Math.max(0, (scenes[index].steps?.length || 1) - 1);
  // 多段口播可以共用一个静态画面。直达链接仍按口播定位，翻页按画面前进。
  const lastStop = index => scenes[index].singleStop ? 0 : lastStep(index);
  let currentStep = Math.max(0, Math.min(lastStep(current), Math.trunc(Number(new URLSearchParams(location.search).get('step')) || 0)));
  let observer;
  let resume = null;
  let feedbackTimer;

  const sceneClass = (scene) => ['scene', ...(scene.layout ? [scene.layout] : [])].join(' ');
  lesson.innerHTML = scenes.map((scene, index) => `<section class="${sceneClass(scene)}" id="${scene.id}" aria-labelledby="heading-${scene.id}" data-index="${index}">
    <p class="scene-kicker">${kickerFor(scene)}</p>
    <h2 id="heading-${scene.id}" tabindex="-1">${scene.title}</h2>
    <p class="lede">${scene.lead}</p>${scene.repro?.place === 'content' ? '' : renderRepro(scene.repro)}
    <div class="scene-content">${scene.prompt ? `<div class="prompt"><div class="prompt-label"><span>发给 Codex 的请求</span><button type="button" class="copy-button" data-copy="${index}">复制请求</button></div><pre><code class="language-text">${escape(scene.prompt)}</code></pre></div>` : ''}${renderCommands(scene.commands)}${scene.html}${scene.closing ? `<p class="closing">${scene.closing}</p>` : ''}${scene.repro?.place === 'content' ? renderRepro(scene.repro) : ''}${renderRefs(scene)}</div>
  </section>`).join('');
  // 强制保持 PPT 窗口；捕获阶段也覆盖后插入内容、SVG 和全屏克隆。
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href]');
    if (!link) return;
    const href = link.getAttribute('href')?.trim();
    if (!href || href.startsWith('#')) return; // 页内翻页不是材料跳转。
    const url = new URL(href, location.href);
    if (!['http:', 'https:', 'file:'].includes(url.protocol)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    window.open(url.href, '_blank', 'noopener');
  }, true);
  const protectLinks = root => root.querySelectorAll('a[href]').forEach(link => {
    if (link.getAttribute('href').trim().startsWith('#')) return;
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', [...new Set((link.getAttribute('rel') || '').split(/\s+/).filter(Boolean).concat('noopener'))].join(' '));
  });
  protectLinks(document);
  new MutationObserver(() => protectLinks(document)).observe(lesson, {childList: true, subtree: true});
  const showGroup = (scene, index) => (index === 0 || scenes[index - 1].segment !== scene.segment)
    && !(scene.singleStop && scene.label === scene.segment);
  nav.innerHTML = scenes.map((scene, index) => (showGroup(scene, index) ? `<p class="nav-group">${scene.segment}</p>` : '')
    + `<a href="#${scene.id}" data-index="${index}">${window.lesson.navNumbers === false ? '' : `<span>${pptLocator?.label(scene.id) ?? String(index + 1).padStart(2, '0')}</span>`}${scene.label}</a>`).join('');
  const sections = [...lesson.querySelectorAll('.scene')];

  function announce(message) {
    clearTimeout(feedbackTimer);
    feedback.textContent = message;
    feedbackTimer = setTimeout(() => { feedback.textContent = ''; }, 5500);
  }
  function writeUrl() {
    const url = new URL(location.href);
    url.searchParams.set('mode', mode);
    if (hasSteps) url.searchParams.set('step', currentStep);
    url.hash = scenes[current].id;
    // Some file:// browsers reject History API writes; navigation still works.
    try { history.replaceState(null, '', url); } catch (_) { /* Direct-file preview. */ }
  }
  // 专注演示会隐藏页脚；左下角留一个淡色页码，方便和逐字稿对照。
  const pageBadge = document.createElement('p');
  pageBadge.id = 'page-badge';
  pageBadge.setAttribute('aria-hidden', 'true');
  document.body.append(pageBadge);
  pptLocator?.bindPlayer();
  function updatePosition() {
    nav.querySelectorAll('a').forEach((link, index) => {
      if (index === current) link.setAttribute('aria-current', 'step');
      else link.removeAttribute('aria-current');
    });
    const position = document.querySelector('#position');
    position.textContent = scenes[current].label;
    if (!pptLocator) {
      const page = String(current + 1).padStart(2, '0');
      const total = String(scenes.length).padStart(2, '0');
      position.textContent = `${page} / ${total} · ${position.textContent}`;
      pageBadge.textContent = `${page}/${total}`;
      if (hasSteps && mode === 'slides') position.textContent += ` · ${currentStep + 1}/${lastStep(current) + 1} 步`;
    }
    document.querySelector('#previous').disabled = mode === 'slides' ? current === 0 && (currentStep === 0 || scenes[current].singleStop) : !adjacentLessons.previous;
    document.querySelector('#next').disabled = mode === 'slides' ? current === scenes.length - 1 && currentStep >= lastStop(current) : !adjacentLessons.next;
    document.querySelector('#previous').textContent = mode === 'slides' ? (hasSteps ? '← 上一步' : '← 上一页') : adjacentLessons.previous?.textContent.trim() || '← 上一节';
    document.querySelector('#next').textContent = mode === 'slides' ? (hasSteps ? '下一步 →' : '下一页 →') : adjacentLessons.next?.textContent.trim() || '下一节 →';
    for (const id of ['previous', 'next']) {
      const button = document.querySelector(`#${id}`);
      button.setAttribute('aria-label', button.textContent.replace(/[←→]/g, '').trim());
      lessonButtons[id].hidden = mode !== 'slides';
      lessonButtons[id].disabled = !adjacentLessons[id];
    }
    writeUrl();
    document.dispatchEvent(new CustomEvent('lesson-position', { detail: { current, step: currentStep, mode } }));
  }
  function renderSteps() {
    sections.forEach((section, index) => {
      section.querySelectorAll('[data-reveal]').forEach(element => {
        const step = Number(element.dataset.reveal);
        const concealed = mode === 'slides' && step > currentStep;
        element.classList.toggle('step-hidden', concealed);
        const containsCurrent = [...element.querySelectorAll('[data-reveal]')].some(child => Number(child.dataset.reveal) >= currentStep);
        element.classList.toggle('step-past', mode === 'slides' && currentStep < lastStep(index) && step < currentStep && !containsCurrent);
        if (concealed) { element.setAttribute('aria-hidden', 'true'); element.setAttribute('inert', ''); }
        else { element.removeAttribute('aria-hidden'); element.removeAttribute('inert'); }
      });
    });
  }
  function advance(direction) {
    if (mode === 'slides' && direction > 0 && currentStep < lastStop(current)) go(current, false, currentStep + 1);
    else if (mode === 'slides' && direction < 0 && currentStep > 0 && !scenes[current].singleStop) go(current, false, currentStep - 1);
    else if (direction < 0 && current > 0) go(current - 1, false, mode === 'slides' ? lastStop(current - 1) : 0);
    else if (direction > 0 && current < scenes.length - 1) go(current + 1);
  }
  function watchScroll() {
    observer?.disconnect();
    if (mode !== 'scroll') return;
    observer = new IntersectionObserver(() => {
      if (mode !== 'scroll') return;
      const readingLine = Math.min(240, innerHeight * .3);
      let index = 0;
      sections.forEach((section, i) => { if (section.getBoundingClientRect().top <= readingLine) index = i; });
      if (index !== current) { current = index; currentStep = 0; updatePosition(); }
    }, { rootMargin: '-15% 0px -65% 0px', threshold: 0 });
    sections.forEach(section => observer.observe(section));
  }
  function go(index, focus = false, step = 0) {
    current = Math.max(0, Math.min(index, scenes.length - 1));
    currentStep = Math.max(0, Math.min(lastStep(current), step));
    sections.forEach((section, i) => { section.hidden = mode === 'slides' && i !== current; });
    renderSteps();
    updatePosition();
    if (mode === 'scroll') sections[current].scrollIntoView({ block: 'start', behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
    if (focus) sections[current].querySelector('h2').focus({ preventScroll: true });
  }
  function setMode(nextMode) {
    observer?.disconnect();
    const settings = document.querySelector('.presentation-tools');
    const focusInSettings = settings.contains(document.activeElement);
    settings.open = false;
    // Remember where the slides stopped, so reading → slides returns to the same step.
    if (mode === 'slides' && nextMode !== 'slides') resume = { index: current, step: currentStep };
    const step = nextMode === 'slides' && resume && resume.index === current ? resume.step : currentStep;
    mode = nextMode;
    document.body.dataset.mode = mode;
    if (mode === 'scroll') {
      document.body.classList.remove('recording');
      document.querySelector('#record-toggle').setAttribute('aria-pressed', 'false');
      document.querySelector('#exit-recording').hidden = true;
    }
    document.querySelectorAll('[data-mode-button]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.modeButton === mode)));
    document.querySelector('.keyboard-hint').textContent = mode === 'slides' ? (hasSteps ? '← → 分步 · T 阅读 · R 专注' : '← → 翻页 · T 切换展示方式') : 'T 切换展示方式';
    go(current, focusInSettings || document.activeElement.hidden, step);
    requestAnimationFrame(watchScroll);
  }
  nav.addEventListener('click', event => {
    const link = event.target.closest('a[data-index]');
    if (!link) return;
    event.preventDefault();
    go(Number(link.dataset.index), true);
  });
  document.querySelectorAll('[data-mode-button]').forEach(button => button.addEventListener('click', () => setMode(button.dataset.modeButton)));
  function navigateFooter(direction) {
    if (mode === 'slides') { advance(direction); return; }
    navigateLesson(direction);
  }
  function navigateLesson(direction) {
    const link = adjacentLessons[direction < 0 ? 'previous' : 'next'];
    if (!link) return;
    const url = new URL(link.href);
    url.searchParams.set('mode', mode);
    url.searchParams.delete('step');
    url.hash = '';
    window.open(url.href, '_blank', 'noopener');
  }
  document.querySelector('#previous').addEventListener('click', () => navigateFooter(-1));
  document.querySelector('#next').addEventListener('click', () => navigateFooter(1));

  // 演示模式点弹窗外部收起；图片放大等原生 dialog 由自身处理关闭。
  document.addEventListener('click', event => {
    if (mode !== 'slides' || event.target.closest('dialog')) return;
    lesson.querySelectorAll('.p-pop[open], .p-repro[open]').forEach(details => {
      const content = details.querySelector('.p-pop-body, .p-repro-body');
      const summary = details.querySelector('summary');
      if (!content.contains(event.target) && !summary.contains(event.target)) details.open = false;
    });
  }, true);

  lesson.addEventListener('click', async event => {
    const connect = event.target.closest('[data-demo-connect]');
    if (connect) {
      const panel = connect.closest('.welcome-demo');
      const url = 'http://localhost:4174/setup-check/';
      panel.querySelector('iframe').src = url;
      panel.querySelector('a').href = url;
      panel.querySelector('[data-demo-status]').textContent = '本地 course-starter · localhost:4174（请核对实际加载）';
    }
    const reload = event.target.closest('[data-demo-reload]');
    if (reload) {
      const frame = reload.closest('.welcome-demo').querySelector('iframe');
      frame.src = frame.src;
    }
    const copy = event.target.closest('button[data-copy]'); // 终端块 .p-term[data-copy] 由 parts.js 处理，这里只管请求框的按钮
    if (copy) {
      copy.disabled = true;
      copy.textContent = '复制中';
      try {
        await navigator.clipboard.writeText(scenes[Number(copy.dataset.copy)].prompt);
        copy.textContent = '已复制';
      } catch (_) {
        copy.textContent = '复制请求';
        announce('浏览器未允许自动复制，请直接选中请求文字复制。');
      } finally { copy.disabled = false; }
    }
    const reveal = event.target.closest('.reveal-button');
    if (reveal) {
      const answer = document.getElementById(reveal.getAttribute('aria-controls'));
      answer.hidden = !answer.hidden;
      reveal.setAttribute('aria-expanded', String(!answer.hidden));
      reveal.textContent = answer.hidden ? '查看解析' : '收起解析';
    }
  });
  // 人像区域只是录制时的位置参考：成片用真实画面替换，所以默认隐藏（页面带 camera-hidden），
  // 由「演示设置」里的按钮显示或隐藏。按钮文字和状态始终以 body 上的类为准。
  const cameraToggle = document.querySelector('#camera-toggle');
  function syncCameraToggle() {
    const hidden = document.body.classList.contains('camera-hidden');
    cameraToggle.setAttribute('aria-pressed', String(!hidden));
    cameraToggle.textContent = hidden ? '显示人像辅助框' : '隐藏人像辅助框';
  }
  cameraToggle.addEventListener('click', () => {
    document.body.classList.toggle('camera-hidden');
    syncCameraToggle();
  });
  syncCameraToggle();
  function toggleRecording() {
    const recording = !document.body.classList.contains('recording');
    if (recording && mode !== 'slides') setMode('slides');
    document.body.classList.toggle('recording', recording);
    document.querySelector('.presentation-tools').open = false;
    document.querySelector('#record-toggle').setAttribute('aria-pressed', String(recording));
    const exit = document.querySelector('#exit-recording');
    exit.hidden = !recording;
    requestAnimationFrame(() => {
      go(current, !recording, currentStep);
      if (recording) (hasSteps ? lesson : exit).focus({ preventScroll: true });
    });
  }
  document.querySelector('#record-toggle').addEventListener('click', toggleRecording);
  document.querySelector('#exit-recording').addEventListener('click', toggleRecording);
  const fullscreen = document.querySelector('#fullscreen');
  fullscreen.addEventListener('click', async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch (_) { announce('当前浏览器未允许网页全屏，请使用浏览器菜单中的全屏功能。'); }
  });
  document.addEventListener('fullscreenchange', () => { fullscreen.textContent = document.fullscreenElement ? '退出全屏' : '全屏'; });
  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
    const interactive = event.target.closest('button, a, summary');
    if (event.key.toLowerCase() === 't') { event.preventDefault(); setMode(mode === 'slides' ? 'scroll' : 'slides'); }
    if (event.key.toLowerCase() === 'r') { event.preventDefault(); toggleRecording(); }
    if (mode === 'slides') {
      if (['ArrowRight', 'PageDown'].includes(event.key) || (event.key === ' ' && !interactive)) { event.preventDefault(); advance(1); }
      if (['ArrowLeft', 'PageUp'].includes(event.key)) { event.preventDefault(); advance(-1); }
      if (event.key === 'Home') { event.preventDefault(); go(0); }
      if (event.key === 'End') { event.preventDefault(); go(scenes.length - 1, false, lastStop(scenes.length - 1)); }
    }
  });
  window.addEventListener('hashchange', () => {
    const index = scenes.findIndex(scene => `#${scene.id}` === location.hash);
    if (index !== -1) go(index, false, Math.trunc(Number(new URLSearchParams(location.search).get('step')) || 0));
  });
  const dialog = document.createElement('dialog');
  dialog.className = 'lesson-image-dialog';
  dialog.setAttribute('aria-label', '放大查看图片');
  dialog.innerHTML = '<div class="lesson-image-toolbar"><span></span><button type="button">关闭 · Esc</button></div><img alt="">';
  document.body.append(dialog);
  const image = dialog.querySelector('img');
  let returnFocus;
  function close() { dialog.close(); }
  dialog.querySelector('button').addEventListener('click', close);
  dialog.addEventListener('click', e => { if (e.target === dialog) close(); });
  dialog.addEventListener('close', () => { image.removeAttribute('src'); returnFocus?.focus({preventScroll:true}); });
  // 弹窗内的按键不传给播放器；Esc 仍由原生 dialog 关闭。
  window.addEventListener('keydown', e => { if (dialog.open) e.stopImmediatePropagation(); }, true);
  function imageLink(link) {
    return !link.hasAttribute('download') && !link.hasAttribute('data-no-image-preview')
      && /\.(?:png|jpe?g|gif|webp|avif|svg|bmp|ico)$/i.test(new URL(link.href).pathname);
  }
  document.querySelectorAll('a[href]').forEach(link => {
    if (imageLink(link)) {
      link.classList.add('lesson-image-link');
      link.setAttribute('aria-haspopup', 'dialog');
    }
  });
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href]');
    if (!link || !imageLink(link) || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const preview = link.querySelector('img, svg');
    e.preventDefault();
    returnFocus = link;
    image.alt = preview?.getAttribute('alt') || preview?.getAttribute('aria-label') || link.textContent.trim() || '图片';
    image.src = link.href;
    dialog.querySelector('span').textContent = image.alt;
    dialog.showModal();
  });
  setMode(mode);
  document.fonts.ready.then(() => { if (mode === 'scroll') go(current); });
})();
