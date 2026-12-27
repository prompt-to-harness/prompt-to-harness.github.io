/* 第 7 课的全课进度与逐字稿联动，按第 8 课的操作提示逐步预演。 */
(() => {
  const {scenes, sections, pptCodes} = window.lesson;
  const locator = createPptLocator({section: window.lesson.section, pages: scenes, codes: pptCodes});
  const library = document.querySelector('.inspect-library');
  if (library) {
    const nav = library.querySelector('nav');
    for (const segment of new Set(scenes.map(scene => scene.segment))) {
      const number = segment.split(' ')[0];
      const group = document.createElement('details');
      const heading = document.createElement('summary');
      heading.textContent = segment;
      group.append(heading);
      for (const id of Object.keys(window.ch08Bookmarks.bookmarks)) {
        const mark = window.ch08Bookmark(id);
        if (mark.kind !== 'inspect' || mark.section !== number || !mark.url) continue;
        const link = document.createElement('a');
        link.dataset.replay = id;
        link.href = mark.url;
        link.target = '_blank';
        link.rel = 'noopener';
        link.textContent = id === 'log-82-inspect' && window.lesson.publicSlides ? '极简 Agent 预存记录' : mark.label;
        group.append(link);
      }
      if (group.childElementCount > 1) nav.append(group);
    }
    document.addEventListener('click', e => {
      if (!library.contains(e.target) || e.target.closest('a')) library.open = false;
    });
  }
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
  if (!window.lesson.publicSlides && gap && gap.view !== 'v0') {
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
  if (!window.lesson.publicSlides) {
    const comparison = scenes.find(scene => scene.id === 'p11a');
    if (comparison) {
      const question = window.lesson.queries.D15.text.replaceAll("'", "'\\''");
      const commands = [
        ['8.2 最小版', `uv run --locked python courseware/ch08/materials/minimal-agent/agent.py '${question}'`],
        ['8.3 M1', `uv run --locked python courseware/ch08/product/run.py M1 --question '${question}'`],
      ];
      comparison.repro = {
        label: '命令行运行两版',
        steps: [{text: '在仓库根目录配置模型密钥后分别运行。完成后在 Inspect View 按各自输出的日志文件名查找。每次运行独立，结果可能与画面中的历史记录不同。'}],
        html: commands.map(([label, command]) => {
          const term = document.createElement('div');
          term.className = 'p-term';
          term.dataset.copy = term.textContent = command;
          return `<p>${label}</p>${term.outerHTML}`;
        }).join('') + '<p><a href="http://127.0.0.1:7575/" target="_blank" rel="noopener">打开 Inspect View ↗</a></p>',
      };
    }
    const demo = scenes.find(scene => scene.id === 'p12b');
    if (demo) {
      const question = window.lesson.queries.D15.text.replaceAll("'", "'\\''");
      const commands = [
        ['运行 M1 · 原始问题', `uv run --locked python courseware/ch08/product/run.py M1 --question '${question}'`],
        ['Inspect View · 打开运行日志', "open 'http://127.0.0.1:7575/'"],
      ];
      demo.repro = {
        label: '命令行实跑 M1',
        steps: [{text: '在仓库根目录配置模型密钥后运行。结束后刷新 Inspect View，按终端打印的日志文件名找到本次记录。模型调用可能产生费用；现场结果与课件历史记录分别核对。'}],
        html: commands.map(([label, command]) => {
          const term = document.createElement('div');
          term.className = 'p-term';
          term.dataset.copy = term.textContent = command;
          return `<p>${label}</p>${term.outerHTML}`;
        }).join(''),
      };
    }
  }
  // 占位页只显示标题。保留每个口播停点的链接，正常翻页时一页只停一次。
  for (const scene of scenes) {
    scene.singleStop = scene.layout === 'title-only';
    scene.seconds = scene.singleStop ? 1 : scene.steps.length;
    scene.stepTopics = scene.singleStop ? [scene.topic] : scene.frames.map(frame => frame.topic || scene.topic);
    scene.html = scene.singleStop ? '' : scene.cues.map((cue, step) =>
      window.storyboard.render(scene, cue, step, locator).outerHTML
    ).join('');
  }
  // 页集已经固定。旧版 deck 参数仅用一次，区分旧图版和原稿的同名锚点。
  function resolveOldSlide() {
    const {slideById, slideSections, slideForCue, legacySlides} = window.lesson;
    const url = new URL(location.href);
    const id = url.hash.slice(1);
    const step = Math.max(0, Math.trunc(Number(url.searchParams.get('step')) || 0));
    const deck = url.searchParams.get('deck');
    const alias = slideSections.get(deck)?.deckAliases?.[id];
    url.searchParams.delete('deck');
    const key = id + '-step-' + (step + 1);
    // 有效的展示步优先。已撤下的场景和越界的原稿步号按停点查找。
    if (alias && slideById.has(alias)) {
      url.hash = alias;
      url.searchParams.set('step', 0);
    } else if (id && step >= (slideById.get(id)?.steps.length ?? 0)) {
      const target = legacySlides.get(key) || legacySlides.get(id) || slideForCue(key)
        || legacySlides.get(id + '-step-1') || slideForCue(id + '-step-1');
      if (target) {
        url.hash = target.id;
        url.searchParams.set('step', target.step);
        if (slideById.get(target.id).cues[target.step].also?.includes(key)) url.searchParams.set('cue', key);
      }
    }
    if (url.href !== location.href) history.replaceState(history.state, '', url);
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
      // 阅读和演示复用页脚按钮。进入演示后，普通翻步不能再触发阅读模式的跨节跳转。
      if (mode === 'slides') {
        const stepButton = document.getElementById(direction);
        delete stepButton.dataset.skipTo;
        stepButton.removeAttribute('title');
      }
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
    const cue = scene.cues[step];
    const url = new URL(location.href);
    const from = url.searchParams.get('cue');
    const sameFrame = cue.also?.includes(from);
    if (docLink) docLink.hash = sameFrame ? from : cue.id;
    if (from && !sameFrame) {
      url.searchParams.delete('cue');
      history.replaceState(history.state, '', url);
    }
    const displayStep = mode === 'slides' && !scene.singleStop ? step : undefined;
    document.querySelector('#page-badge').textContent = locator.label(scene.id, displayStep);
    document.querySelector('#position').textContent = window.lesson.slidePosition(scene.id, displayStep);
    if (mode === 'scroll') {
      document.querySelectorAll('.story-frame[hidden]').forEach(frame => { frame.hidden = false; });
    } else {
      document.getElementById(scene.id).querySelectorAll('.story-frame').forEach((frame, index) => {
        frame.hidden = index !== step;
      });
    }
  });
})();
