(() => {
  const token = location.hash.slice(1), source = window.opener;
  const root = document.getElementById('controls').attachShadow({mode:'open'});
  const connection = document.getElementById('connection'), restore = document.getElementById('restore');
  let pageId = '', lastHTML = '', lastSeen = 0;
  function send(message) {
    if (source && !source.closed) source.postMessage({channel:'p4-recording', token, ...message}, location.origin);
  }
  function connected(value) { root.host.inert = !value; restore.disabled = !value; }
  connected(false);
  addEventListener('message', event => {
    const message = event.data;
    if (event.source !== source || event.origin !== location.origin || message?.channel !== 'p4-recording' || message.token !== token) return;
    if (message.type === 'restored') { window.close(); return; }
    if (message.type === 'loading') {
      connected(false); connection.textContent = '内容窗口正在切换…'; return;
    }
    if (message.type !== 'state') return;
    lastSeen = Date.now(); connected(true); pageId = message.pageId;
    root.host.dataset.pageId = pageId;
    connection.textContent = '已连接 · ' + message.title;
    document.title = message.title + ' · 录制控制窗';
    const signature = message.styles.join('|') + message.html;
    if (signature !== lastHTML) {
      lastHTML = signature; root.innerHTML = message.html;
      for (const href of [...message.styles, new URL('recording-controller.css', location.href).href]) {
        const link = document.createElement('link'); link.rel = 'stylesheet'; link.href = href; root.append(link);
      }
    }
  });
  root.addEventListener('click', event => {
    const el = event.target.closest('[data-controller-action]');
    if (!el || el.tagName === 'SELECT' || el.disabled) return;
    // Source-file links may open separately; in-page/material jumps target the
    // recorded content window through its existing navigation handler.
    if (el.tagName === 'A' && el.target === '_blank') return;
    event.preventDefault();
    send({type:'action', pageId, action:Number(el.dataset.controllerAction)});
  });
  root.addEventListener('change', event => {
    const el = event.target;
    if (el.matches('select[data-controller-action]')) send({type:'action', pageId, action:Number(el.dataset.controllerAction), value:el.value});
  });
  restore.onclick = () => send({type:'restore'});
  function poll() {
    if (!source || source.closed) {
      connected(false); connection.textContent = '内容窗口已关闭。请从材料页重新打开控制窗。'; return;
    }
    if (Date.now() - lastSeen > 2500) {
      connected(false); connection.textContent = '等待内容窗口连接；该页面可能正在加载，或没有录制定位控件。';
    }
    send({type:'hello'});
  }
  poll(); setInterval(poll, 500);
})();
