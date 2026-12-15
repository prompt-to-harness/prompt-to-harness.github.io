// 只有讲师在本机点选终端编号才请求启动。直接读材料、切分镜、刷新页面都不启动实验。
(() => {
  const local = location.protocol === 'http:' && ['127.0.0.1', 'localhost'].includes(location.hostname);
  const rows = window.ch08Storyboard?.['8.2'] || [];
  const pending = new Set();
  window.ch08LocalTerminals = local;
  window.ch08BackupLink = backup => {
    const link = document.createElement('a');
    link.href = backup.url;
    link.textContent = backup.label + ' ↗';
    link.target = '_blank';
    link.rel = 'noopener';
    link.className = 'terminal-backup';
    return link;
  };
  if (!local) return;

  const backups = new Map();
  for (const row of rows) {
    for (const {backup} of row.sources) {
      if (backup) backups.set(new URL(backup.url, location.href).href, backup.id);
    }
  }

  // 从课件或逐字稿打开失败时，留在原页并保留当前步骤。
  function showError(message, url, backup) {
    const dialog = document.createElement('dialog');
    dialog.setAttribute('aria-label', '未能打开终端');
    dialog.style.cssText = 'width:min(420px,80vw);padding:20px 24px;border:1px solid #c9d2cc;border-radius:8px;background:#fffdf7;color:#243042;font:17px/1.6 system-ui,sans-serif';
    dialog.innerHTML = '<b>未能打开终端</b><p></p><a target="_blank" rel="noopener">查看演示说明 ↗</a>　<button type="button">关闭</button>';
    dialog.querySelector('p').textContent = message;
    dialog.querySelector('a').href = url.href;
    if (backups.has(url.href)) dialog.querySelector('a').textContent = '查看终端原文 ↗';
    if (backup) dialog.querySelector('a').before(window.ch08BackupLink(backup), '　');
    dialog.querySelector('button').onclick = () => dialog.close();
    dialog.addEventListener('keydown', event => event.stopPropagation());
    dialog.onclose = () => dialog.remove();
    document.body.append(dialog);
    dialog.showModal();
  }

  document.addEventListener('click', async event => {
    const anchor = event.target.closest('a[href]');
    if (!anchor || event.defaultPrevented || !event.isTrusted || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const url = new URL(anchor.href);
    const replay = backups.get(url.href);
    // 现场报错的弹窗仍能直接打开回放。回放报错时保留原文链接。
    if (anchor.closest('dialog') && !anchor.classList.contains('terminal-backup')) return;
    const id = replay || url.searchParams.get('src');
    let source;
    if (!replay) {
      if (url.origin !== location.origin || url.pathname !== new URL('materials.html', location.href).pathname) return;
      const row = rows.find(item => item.id === url.searchParams.get('story'));
      source = row?.sources.find(src => src.id === id);
      if (row?.screenType !== 'terminal' || !source) return;
    }

    event.preventDefault();
    if (pending.has(id)) return;
    pending.add(id);
    anchor.setAttribute('aria-busy', 'true');
    const notice = document.getElementById('terminal-state');
    let message = replay ? '本机终端未连接。可双击 tools/ch08-backups 中的对应文件，或查看原文。'
      : '本机终端未连接。可用讲师课件服务打开实验，或查看本步演示说明。';
    try {
      const response = await fetch('/__ch08/terminal', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({id}),
        redirect: 'error',
      });
      const result = await response.json();
      if (response.ok && result.ok) {
        if (replay) anchor.closest('dialog')?.close();
        if (notice) notice.textContent = replay ? '已在终端打开课前回放。' : '已打开或切回 ' + id + '。';
        return;
      }
      if (typeof result.error === 'string') message = result.error;
    } catch {
      // 静态服务器和未连接的讲师机仍可阅读分镜说明。
    } finally {
      pending.delete(id);
      anchor.removeAttribute('aria-busy');
    }
    if (notice && !replay) notice.textContent = message;
    else {
      anchor.closest('dialog')?.close();
      showError(message, url, source?.backup);
    }
  });
})();
