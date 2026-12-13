/* Synchronize section progress, the transcript and the Harness canvas with the player. */
(() => {
  const {scenes, sectionSegments} = window.lesson;
  const sectionStarts = new Map();
  scenes.forEach((scene, index) => {
    if (!sectionStarts.has(scene.segment)) sectionStarts.set(scene.segment, index);
  });
  // Only the continuous presentation needs to switch destinations as slides change.
  const chapterLinks = [...document.querySelectorAll('.chapter-nav a')];
  function updateChapterLinks(current, mode) {
    const starts = [...sectionStarts.values()];
    const index = starts.findLastIndex(start => start <= current);
    for (const [side, direction] of [['previous', -1], ['next', 1]]) {
      const link = chapterLinks[direction < 0 ? 0 : 1];
      const button = document.getElementById(mode === 'slides' ? side + '-lesson' : side);
      const target = window.lesson.lessonUrls[index + direction];
      link.hidden = button.disabled = !target;
      if (target) link.href = target;
      const label = direction > 0 ? '下一节 →' : index ? '← 上一节' : '← 上一章';
      link.textContent = button.textContent = label;
      button.setAttribute('aria-label', label.replace(/[←→]/g, '').trim());
    }
  }
  let position;

  function updateProgress({current, step, mode}) {
    if (mode !== 'slides') return;
    const scene = scenes[current];
    const bar = document.getElementById(scene.id).querySelector(':scope > .segment-bar');
    if (!bar) return;
    const elapsed = new Map();
    for (let index = sectionSegments ? sectionStarts.get(scene.segment) : 0; index <= current; index++) {
      const slide = scenes[index];
      const fraction = index === current ? (step + 1) / Math.max(1, slide.steps.length) : 1;
      const topic = slide.topic ?? slide.segment;
      elapsed.set(topic, (elapsed.get(topic) ?? 0) + slide.seconds * fraction);
    }
    const segments = sectionSegments?.[scene.segment] ?? window.lesson.topics;
    const topics = segments.map(({label, seconds, shortLabel = label}) => {
      const topic = document.createElement('div');
      topic.className = 'section-topic';
      topic.style.flex = seconds;
      if (label === (scene.topic ?? scene.segment)) topic.setAttribute('aria-current', 'step');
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
    if (sectionSegments) updateChapterLinks(current, mode);
    const scene = scenes[current];
    const docLink = document.querySelector('.script-link');
    if (docLink) docLink.hash = scene.scriptTarget[step] || scene.scriptTarget[0];
    const canvas = document.getElementById(scene.id).querySelector('.dw-canvas[data-shots]');
    if (!canvas) return;
    const index = mode === 'slides' ? step : 0;
    const shot = canvas.dataset.shots.split(',')[index];
    const number = canvas.dataset.shotNums.split(',')[index];
    const iframe = canvas.querySelector('iframe');
    const sync = () => iframe.contentWindow?.postMessage({type: 'go-shot', shotId: shot}, '*');
    if (iframe.lessonShotListener) iframe.removeEventListener('load', iframe.lessonShotListener);
    iframe.lessonShotListener = sync;
    iframe.addEventListener('load', sync, {once: true});
    sync();
    canvas.querySelector('.dw-shot-status').textContent =
      `Harness 无限画布 · 第 ${number} / ${canvas.dataset.totalShots} 镜`;
    const link = canvas.querySelector('.dw-link');
    const url = new URL(link.href);
    url.searchParams.set('shot', shot);
    link.href = url.href;
  });
})();
