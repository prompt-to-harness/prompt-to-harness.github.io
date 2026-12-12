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
      svg.querySelectorAll('[data-tf]').forEach(el => {
        const transforms = JSON.parse(el.dataset.tf);
        el.style.transform = transforms[Math.min(step, transforms.length - 1)];
        el.style.transformBox = 'view-box';
        el.style.transformOrigin = '0 0';
        el.removeAttribute('data-tf');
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

// 正式 PPT 的「讲解全文」直达当前页的口播。
const scriptLink = document.querySelector('.script-link');
const updateScriptLink = (scene, step = 0) => {
  scriptLink.hash = scene ? `#P3-${scene.id}-${step}-0` : '#P3';
};
updateScriptLink(window.lesson.scenes.find(scene => scene.id === location.hash.slice(1)));
document.addEventListener('lesson-position', ({detail}) => {
  updateScriptLink(window.lesson.scenes[detail.current], detail.step);
});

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
