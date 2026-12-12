(() => {
  'use strict';

  const panel = document.querySelector('.panel');
  const storageKey = () => 'narration-scroll:' + location.pathname + location.search + location.hash;

  addEventListener('pagehide', () => {
    try {
      sessionStorage.setItem(storageKey(), String(panel.scrollTop));
    } catch { /* Anchor navigation still works when storage is unavailable. */ }
  });

  if (performance.getEntriesByType('navigation')[0]?.type !== 'reload') return;
  let saved;
  try {
    saved = sessionStorage.getItem(storageKey());
  } catch {
    return;
  }
  if (saved === null) return;
  const scrollTop = Number(saved);
  if (!Number.isFinite(scrollTop) || scrollTop < 0) return;

  history.scrollRestoration = 'manual';
  // The viewer queues its initial anchor jump first. Restore after that jump.
  requestAnimationFrame(() => { panel.scrollTop = scrollTop; });
})();
