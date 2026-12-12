// 这些链接在讲述中途使用，不能等本页末步才出现。
for (const row of document.querySelectorAll('.chapter-p4 .p-refs[data-reveal]')) {
  row.removeAttribute('data-reveal');
  row.classList.remove('step-hidden', 'step-past');
}

// 底部进度条用短名，页首和讲述页仍用完整段名。
const segmentLabels = new Map(window.lesson.scenes
  .filter(scene => scene.segmentLabel)
  .map(scene => [scene.segment, scene.segmentLabel]));
for (const label of document.querySelectorAll('.segment-bar .segment > span')) {
  const fullName = label.textContent;
  if (!segmentLabels.has(fullName)) continue;
  label.title = fullName;
  label.textContent = segmentLabels.get(fullName);
}

/* 阅读模式保留各步画面；演示仍使用唯一的原画布和连续镜头。 */
(() => {
  for (const [index, section] of [...document.querySelectorAll('.scene')].entries()) {
    const original = section.querySelector('.dw > svg');
    if (!original) continue;
    const frames = document.createElement('div');
    frames.className = 'dw-reading-frames';
    const scene = window.lesson.scenes[index];
    scene.steps.forEach((label, step) => {
      const figure = document.createElement('figure');
      const caption = document.createElement('figcaption');
      caption.textContent = label;
      const svg = original.cloneNode(true);
      const prefix = `read-${index}-${step}-`;
      svg.querySelectorAll('[id]').forEach(el => {
        const old = el.id;
        el.id = prefix + old;
        svg.querySelectorAll('[marker-end]').forEach(edge => {
          if (edge.getAttribute('marker-end') === `url(#${old})`) edge.setAttribute('marker-end', `url(#${prefix}${old})`);
        });
      });
      svg.querySelectorAll('[data-on]').forEach(el => {
        const [start, end] = el.dataset.on.split('-');
        el.classList.remove('x-off');
        el.style.display = step >= +start && (end === '' || step <= +end) ? '' : 'none';
        el.removeAttribute('data-on');
      });
      svg.querySelectorAll('[data-cams]').forEach(el => {
        const cameras = JSON.parse(el.dataset.cams);
        const [x, y, w, h] = cameras[Math.min(step, cameras.length - 1)];
        const [, , vw, vh] = svg.getAttribute('viewBox').split(' ').map(Number);
        const scale = Math.min(vw / w, vh / h);
        el.style.transform = `translate(${(vw-w*scale)/2-x*scale}px,${(vh-h*scale)/2-y*scale}px) scale(${scale})`;
        el.style.transformBox = 'view-box';
        el.style.transformOrigin = '0 0';
        el.removeAttribute('data-cams');
      });
      figure.append(caption, svg);
      frames.append(figure);
    });
    section.querySelector('.dw').after(frames);
  }
})();

// 原题定位始终限定当前弹窗；同一题在两个页面出现时也不会跳错。
document.addEventListener('click', event => {
  const button = event.target.closest('[data-query-jump]');
  if (!button) return;
  const panel = button.closest('.dw-eval-records');
  const record = [...panel.querySelectorAll('[data-query-id]')].find(el => el.dataset.queryId === button.dataset.queryJump);
  if (!record) return;
  record.open = true;
  record.scrollIntoView({block:'start', behavior:'instant'});
});
