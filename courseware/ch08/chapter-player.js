/* 第 7 课的全课进度与逐字稿联动，按第 8 课的操作提示逐步预演。 */
(() => {
  const {scenes, sections} = window.lesson;
  const locator = createPptLocator({section: window.lesson.section, pages: scenes});
  // 预排阶段按停留点分配进度条宽度，试讲后再按时长调整。
  const sectionSegments = {};
  window.lesson.segments = [];
  for (const [label, pages] of sections) {
    sectionSegments[label] = pages.map(scene => ({
      label: scene.topic, seconds: scene.steps.length,
    }));
    window.lesson.segments.push({label, seconds: pages.reduce((sum, page) => sum + page.steps.length, 0)});
  }
  const comparison = window.lessonSources.comparison;
  const promptDialog = document.createElement('dialog');
  promptDialog.className = 'query-dialog';
  promptDialog.setAttribute('aria-label', '检索 Prompt');
  promptDialog.innerHTML = '<form method="dialog"><strong>检索 Prompt</strong><p></p><button type="button">复制 Prompt</button> <button>关闭</button><small role="status"></small></form>';
  document.body.append(promptDialog);
  const question = promptDialog.querySelector('p');
  const status = promptDialog.querySelector('small');
  promptDialog.querySelector('button').onclick = async () => {
    try {
      await navigator.clipboard.writeText(question.textContent);
      status.textContent = '已复制';
    } catch {
      const selection = window.getSelection();
      selection.selectAllChildren(question);
      status.textContent = document.execCommand('copy') ? '已复制' : '已选中原问，请按 ⌘C 或 Ctrl+C';
    }
  };
  function addActions(task, viewId) {
    const view = comparison.views[viewId];
    const actions = document.createElement('div');
    actions.className = 'query-actions';
    if (view.prompt) {
      const prompt = document.createElement('button');
      prompt.type = 'button';
      prompt.dataset.question = view.prompt;
      prompt.textContent = '查看 Prompt';
      actions.append(prompt);
    }
    const entry = document.createElement(comparison.ready ? 'a' : 'button');
    entry.textContent = view.label;
    if (comparison.ready) {
      entry.href = comparison.path + '#' + viewId;
      entry.target = '_blank';
      entry.rel = 'noopener';
    } else {
      entry.disabled = true;
      entry.textContent += '（占位）';
    }
    actions.append(entry);
    task.append(actions);
  }
  document.addEventListener('click', event => {
    const button = event.target.closest('button[data-question]');
    if (!button) return;
    question.textContent = comparison.prompts[button.dataset.question];
    status.textContent = '';
    promptDialog.showModal();
  });
  for (const scene of scenes) {
    scene.seconds = scene.steps.length;
    if (scene.html) continue;
    const route = document.createElement('ol');
    route.className = 'cue-list';
    scene.cues.forEach(({place, action}, step) => {
      const row = document.createElement('li');
      row.dataset.reveal = step;
      const medium = document.createElement('span');
      medium.textContent = place;
      const task = document.createElement('strong');
      task.textContent = action;
      if (scene.views?.[step]) addActions(task, scene.views[step]);
      if (scene.skipTo && step === scene.steps.length - 1) {
        const target = locator.entries.get(scene.skipTo);
        const skip = document.createElement('a');
        skip.href = locator.href(target.id);
        skip.textContent = '跳到' + target.topic;
        if (scene.id === 'p03a') skip.textContent = '进入 8.2 →';
        skip.dataset.skipTo = target.id;
        task.append('　', skip);
      }
      row.append(medium, task);
      route.append(row);
    });
    scene.html = route.outerHTML;
  }
  // 通过现有目录跳转，保留专注演示状态，并从目标页第一步开始。
  document.addEventListener('click', event => {
    const skip = event.target.closest('[data-skip-to]');
    if (!skip || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = document.querySelector(`#scene-nav a[href="#${skip.dataset.skipTo}"]`);
    if (link) {
      event.preventDefault();
      link.click();
    }
  });
  const sectionStarts = new Map();
  scenes.forEach((scene, index) => {
    if (!sectionStarts.has(scene.segment)) sectionStarts.set(scene.segment, index);
  });
  const sectionLabels = [...sectionStarts.keys()];
  function updateSectionButtons(scene, mode) {
    const index = sectionLabels.indexOf(scene.segment);
    for (const [direction, offset] of [['previous', -1], ['next', 1]]) {
      const button = document.getElementById(direction + (mode === 'slides' ? '-lesson' : ''));
      const label = sectionLabels[index + offset];
      button.disabled = !label;
      if (label) {
        button.dataset.skipTo = scenes[sectionStarts.get(label)].id;
        button.title = label;
      } else {
        delete button.dataset.skipTo;
        button.removeAttribute('title');
      }
    }
  }
  let position;

  function updateProgress({current, step, mode}) {
    if (mode !== 'slides') return;
    const scene = scenes[current];
    const bar = document.getElementById(scene.id).querySelector(':scope > .segment-bar');
    if (!bar) return;
    const elapsed = new Map();
    for (let index = sectionStarts.get(scene.segment); index <= current; index++) {
      const slide = scenes[index];
      const fraction = index === current ? (step + 1) / Math.max(1, slide.steps.length) : 1;
      elapsed.set(slide.topic, (elapsed.get(slide.topic) ?? 0) + slide.seconds * fraction);
    }
    const topics = sectionSegments[scene.segment].map(({label, seconds, shortLabel = label}) => {
      const topic = document.createElement('div');
      topic.className = 'section-topic';
      topic.style.flex = seconds;
      if (label === scene.topic) topic.setAttribute('aria-current', 'step');
      const name = document.createElement('span');
      name.textContent = shortLabel;
      name.title = label;
      const track = document.createElement('div');
      track.className = 'section-topic-track';
      track.setAttribute('role', 'progressbar');
      track.setAttribute('aria-label', label);
      const percent = Math.min(100, (elapsed.get(label) ?? 0) / seconds * 100);
      track.setAttribute('aria-valuenow', Math.round(percent));
      const fill = document.createElement('div');
      fill.className = 'section-topic-fill';
      fill.style.width = `${percent}%`;
      track.append(fill);
      topic.append(name, track);
      return topic;
    });
    bar.replaceChildren(...topics);
  }

  // The shared player creates its bars after emitting the first position event.
  document.addEventListener('DOMContentLoaded', () => {
    if (position) updateProgress(position);
  }, {once: true});
  document.addEventListener('lesson-position', ({detail}) => {
    position = detail;
    updateProgress(detail);
    const {current, step, mode} = detail;
    const scene = scenes[current];
    updateSectionButtons(scene, mode);
    const docLink = document.querySelector('.script-link');
    if (docLink) docLink.hash = scene.cues[step].id;
    const page = locator.label(scene.id, mode === 'slides' ? step : undefined);
    document.querySelector('#page-badge').textContent = page;
    document.querySelector('#position').textContent = `${page} · ${scene.title}`;
    const rows = document.getElementById(scene.id).querySelectorAll('.cue-list li');
    rows.forEach((row, index) => {
      if (mode === 'slides' && index === step) row.setAttribute('aria-current', 'step');
      else row.removeAttribute('aria-current');
    });
  });
})();
