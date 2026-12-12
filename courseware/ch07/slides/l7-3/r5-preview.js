document.addEventListener('click', async (event) => {
  const link = event.target.closest('[data-r5-preview]');
  if (!link) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  const status = link.closest('.dw').querySelector('[data-r5-status]');
  if (link.getAttribute('aria-busy') === 'true') return;

  status.hidden = false;
  if (location.protocol !== 'http:' || !['localhost', '127.0.0.1'].includes(location.hostname)) {
    status.textContent = '请通过本机课件服务打开此页，或点击「回放这次检索」。';
    return;
  }

  const tab = window.open('about:blank', '_blank');
  if (!tab) {
    status.textContent = '请允许此页打开新标签页，再试一次。';
    return;
  }
  tab.opener = null;
  status.textContent = '正在打开本地成品…';
  link.setAttribute('aria-busy', 'true');
  try {
    const response = await fetch('/__demo/r5-preview', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{}',
      signal: AbortSignal.timeout(20000),
    });
    const result = await response.json().catch(() => null);
    if (!response.ok || !result?.ok) {
      throw new Error(result?.error || '请用 sh tools/edit-courseware.sh 启动或重启本机课件服务。');
    }
    if (!tab.closed) tab.location.replace(link.href);
    status.hidden = true;
  } catch (error) {
    tab.close();
    status.textContent = error.message;
  } finally {
    link.removeAttribute('aria-busy');
  }
}, true);
