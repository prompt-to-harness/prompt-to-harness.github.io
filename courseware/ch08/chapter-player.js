/* 第 7 课的全课进度与逐字稿联动，按第 8 课的操作提示逐步预演。 */
(() => {
  const {scenes, sections, pptCodes} = window.lesson;
  const locator = createPptLocator({section: window.lesson.section, pages: scenes, codes: pptCodes});
  const launchCommands = [
    ['Workflow', 'uv run --no-project --python 3.12 python courseware/ch07/product/start.py'],
    ['Agent', 'uv run --no-project --python 3.12 python courseware/ch08/product/app.py'],
  ];
  if (!window.lesson.publicSlides) scenes.find(scene => scene.id === 'p01').repro = {
    label: '启动两版产品',
    steps: [{text: '在仓库根目录打开两个终端，各运行一条命令。'}],
    html: launchCommands.map(([name, command]) =>
      `<p>${name}</p><div class="p-term" data-copy="${command}">${command}</div>`
    ).join('') + '<p>两个服务就绪后，点「打开两版产品」。结束时在两个终端分别按 Ctrl+C。</p>',
  };
  const gap = scenes.find(scene => scene.id === 'p11');
  if (!window.lesson.publicSlides && gap) {
    const question = gap.cues[2].prompt.replaceAll("'", "'\\''");
    const command = `uv run python courseware/ch08/materials/minimal-agent/agent.py '${question}'`;
    gap.repro = {
      label: '命令行',
      steps: [{text: '在仓库根目录配置好 MINIMAX_API_KEY 后，从前两条命令中任选一条提问，运行结束后用第三条打开日志。调用模型可能产生费用。'}],
      html: [
        ['8.2 最小 Agent · 最多 4 轮', command],
        ['8.2 最小 Agent · 最多 40 轮', command + ' --max-turns 40'],
        ['Inspect View · 查看运行日志', window.lessonSources['8.2-terminal-1'].commands[1]],
      ].map(([label, line]) => {
        const term = document.createElement('div');
        term.className = 'p-term';
        term.dataset.copy = term.textContent = line;
        return `<p>${label}</p>${term.outerHTML}`;
      }).join(''),
    };
  }
  const oldCues = new Map();
  // 占位页只显示标题。保留每个口播停点的链接，正常翻页时一页只停一次。
  for (const scene of scenes) {
    scene.frames.forEach(({legacyCue}, step) => {
      if (legacyCue) oldCues.set(legacyCue, {id: scene.id, step});
    });
    scene.singleStop = scene.layout === 'title-only';
    scene.seconds = scene.singleStop ? 1 : scene.steps.length;
    scene.stepTopics = scene.singleStop ? [scene.topic] : scene.frames.map(frame => frame.topic || scene.topic);
    scene.html = scene.singleStop ? '' : scene.cues.map((cue, step) =>
      window.storyboard.render(scene, cue, step, locator).outerHTML
    ).join('');
  }
  // 旧备课链接仍定位到原口播，页码和目录只使用合并后的节标题页。
  function resolveOldSlide() {
    const url = new URL(location.href);
    const id = url.hash.slice(1);
    if (!id || scenes.some(scene => scene.id === id)) return;
    // 只换锚点可能带着上一页的步数，越界时落在旧页的第一段。
    const prefix = id + '-step-';
    const target = oldCues.get(prefix + (Number(url.searchParams.get('step')) + 1)) || oldCues.get(prefix + 1);
    if (!target) return;
    url.hash = target.id;
    url.searchParams.set('step', target.step);
    history.replaceState(history.state, '', url);
  }
  resolveOldSlide();
  window.addEventListener('hashchange', resolveOldSlide);

  // 预排阶段按停留点分配进度条宽度，试讲后再按时长调整。
  const sectionSegments = {};
  window.lesson.segments = [];
  for (const [label, pages] of sections) {
    // 同一话题可以跨几页，只画一条进度。
    const topics = [];
    for (const label of pages.flatMap(scene => scene.stepTopics)) {
      const previous = topics[topics.length - 1];
      if (previous?.label === label) previous.seconds++;
      else topics.push({label, seconds: 1});
    }
    sectionSegments[label] = topics;
    window.lesson.segments.push({label, seconds: pages.reduce((sum, page) => sum + page.seconds, 0)});
  }
  // 通过现有目录跳转，保留专注演示状态，并从目标页第一步开始。
  document.addEventListener('click', event => {
    // 材料预演在新标签页连续切换，回到分工页时沿用出发时的演示模式。
    const station = event.target.closest('.agent-intro a[href^="materials.html?"]');
    if (station) {
      const target = new URL(station.href);
      if (document.body.classList.contains('recording')) target.searchParams.set('record', '1');
      else target.searchParams.delete('record');
      station.setAttribute('href', 'materials.html' + target.search);
    }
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
    if (mode !== 'slides' || scenes[current].singleStop) return;
    const scene = scenes[current];
    const bar = document.getElementById(scene.id).querySelector(':scope > .segment-bar');
    if (!bar) return;
    const elapsed = new Map();
    for (let index = sectionStarts.get(scene.segment); index <= current; index++) {
      const slide = scenes[index];
      const active = index === current ? slide.stepTopics.slice(0, step + 1) : slide.stepTopics;
      for (const topic of active) elapsed.set(topic, (elapsed.get(topic) ?? 0) + 1);
    }
    const topics = sectionSegments[scene.segment].map(({label, seconds, shortLabel = label}) => {
      const topic = document.createElement('div');
      topic.className = 'section-topic';
      // 8.3 的代码与网页演示在 PPT 外展开，各段等宽以免短标题被截断。
      topic.style.flex = scene.layout === 'harness-design' ? 1 : seconds;
      if (label === scene.stepTopics[step]) topic.setAttribute('aria-current', 'step');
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
    const url = new URL(location.href);
    if (url.searchParams.get('record') === '1') {
      url.searchParams.delete('record');
      history.replaceState(null, '', url);
      document.querySelector('#record-toggle').click();
    }
  }, {once: true});
  document.addEventListener('lesson-position', ({detail}) => {
    position = detail;
    updateProgress(detail);
    const {current, step, mode} = detail;
    const scene = scenes[current];
    updateSectionButtons(scene, mode);
    const commands = document.querySelector('#p11 .p-repro');
    if (commands) {
      commands.hidden = mode === 'slides' && (scene !== gap || step !== 2);
      if (commands.hidden) commands.open = false;
    }
    const docLink = document.querySelector('.script-link');
    if (docLink) docLink.hash = scene.cues[step].id;
    const page = locator.label(scene.id, mode === 'slides' && !scene.singleStop ? step : undefined);
    document.querySelector('#page-badge').textContent = page;
    document.querySelector('#position').textContent = `${page} · ${scene.title}`;
    if (mode === 'scroll') {
      document.querySelectorAll('.story-frame[hidden]').forEach(frame => { frame.hidden = false; });
    } else {
      document.getElementById(scene.id).querySelectorAll('.story-frame').forEach((frame, index) => {
        frame.hidden = index !== step;
      });
    }
  });
})();
