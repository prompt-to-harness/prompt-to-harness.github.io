/* 录课实际跳转统一归 PPT；口播及操作提示只写材料名称与定位。 */
(async () => {
  const response = await fetch('operation-links.json');
  if (!response.ok) return;
  const links = await response.json();
  const local = ['127.0.0.1', 'localhost', '[::1]'].includes(location.hostname);
  const style = document.createElement('style');
  style.textContent = '.ppt-operations{position:fixed;right:16px;bottom:64px;z-index:60;font:16px/1.5 system-ui;max-width:min(440px,90vw);background:#fffdf7;border:1px solid #a5b5a5;border-radius:8px;box-shadow:0 2px 10px #0001}.ppt-operations summary{cursor:pointer;padding:7px 14px}.ppt-operations nav{display:grid;gap:6px;padding:8px 14px;max-height:45vh;overflow:auto}.ppt-operations a{color:#175c43}.ppt-operations[hidden],body:not([data-mode="slides"]) .ppt-operations{display:none}';
  document.head.append(style);
  const panel = document.createElement('details');
  panel.className = 'ppt-operations';
  const summary = document.createElement('summary');
  summary.textContent = '操作入口';
  const list = document.createElement('nav');
  list.setAttribute('aria-label', '当前 PPT 的操作跳转');
  panel.append(summary, list); document.body.append(panel);
  function render(current, step) {
    const scene = window.lesson.scenes[current];
    const entries = (links[`${scene?.id}:${step}`] || []).filter(entry => local || !entry.localOnly);
    list.replaceChildren(...entries.map(entry => {
      const a = document.createElement('a'); a.textContent = entry.label; a.href = entry.href; return a;
    }));
    panel.hidden = !entries.length;
  }
  document.addEventListener('lesson-position', e => render(e.detail.current, e.detail.step));
  const current = Math.max(0, window.lesson.scenes.findIndex(s => '#'+s.id === location.hash));
  render(current, Number(new URLSearchParams(location.search).get('step') || 0));
})();
