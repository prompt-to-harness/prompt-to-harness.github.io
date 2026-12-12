/* Keep the transcript and the Harness canvas on the current chapter stop. */
(() => {
  document.addEventListener('lesson-position', ({detail}) => {
    const {current, step, mode} = detail;
    const scene = window.lesson.scenes[current];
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
