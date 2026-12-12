/* Mirror only our navigation controls into a separate, same-origin window. */
export function attachController(host) {
  const root = host.shadowRoot;
  const key = 'p4-recording-controller';
  let saved;
  try { saved = JSON.parse(sessionStorage.getItem(key)); } catch {}
  const token = saved?.token || crypto.randomUUID();
  const pageId = crypto.randomUUID();
  let controller = null, detached = !!saved?.active, lastHTML = '', scheduled = false;
  const panel = root.querySelector('.panel');
  const open = document.createElement('button');
  open.type = 'button'; open.id = 'open-controller'; open.textContent = '打开独立控制窗';
  open.style.marginTop = '8px';
  panel.append(open);
  const notice = document.createElement('p');
  notice.id = 'controller-notice'; notice.setAttribute('role', 'status'); notice.hidden = true;
  panel.append(notice);
  // All event dispatch stays in the content window and uses existing handlers.
  const actions = [...root.querySelectorAll('button,select,a')].filter(el => !['toggle','open-controller'].includes(el.id));
  actions.forEach((el, i) => el.dataset.controllerAction = String(i));
  function visibility(active) {
    detached = active;
    if (active) host.style.setProperty('display', 'none', 'important');
    else host.style.removeProperty('display');
    sessionStorage.setItem(key, JSON.stringify({token, active}));
  }
  visibility(detached);
  function send(message) {
    if (controller && !controller.closed) controller.postMessage({channel:'p4-recording', token, ...message}, location.origin);
  }
  function sync(force = false) {
    if (!controller || controller.closed) return;
    const copy = panel.cloneNode(true);
    copy.querySelectorAll('#toggle,#open-controller,#controller-notice').forEach(el => el.remove());
    copy.querySelector('#controls')?.classList.remove('hidden');
    copy.querySelectorAll('select').forEach(el => {
      const original = actions[Number(el.dataset.controllerAction)];
      for (const option of el.options) option.toggleAttribute('selected', option.value === original.value);
    });
    copy.querySelectorAll('a[href]').forEach(el => el.href = new URL(el.getAttribute('href'), document.baseURI).href);
    const html = copy.outerHTML;
    if (force || html !== lastHTML) {
      lastHTML = html;
      send({type:'state', pageId, html, title:panel.querySelector('strong')?.textContent || document.title,
        styles:[...root.querySelectorAll('link[rel="stylesheet"]')].map(el => el.href)});
    }
  }
  new MutationObserver(() => {
    if (scheduled) return;
    scheduled = true;
    queueMicrotask(() => { scheduled = false; sync(); });
  }).observe(root, {subtree:true, childList:true, characterData:true, attributes:true});
  function restore() {
    visibility(false); controller = null; lastHTML = '';
  }
  open.onclick = () => {
    if (controller && !controller.closed) { controller.focus(); return; }
    const url = new URL('recording-controller.html', import.meta.url);
    url.hash = token;
    controller = window.open(url, '_blank', 'popup,width=440,height=700');
    if (!controller) {
      notice.textContent = '控制窗被浏览器拦截，请允许此站点弹出窗口后重试。'; notice.hidden = false;
      return;
    }
    notice.hidden = true;
    // Wait for the controller's handshake before hiding working controls.
  };
  addEventListener('message', event => {
    const message = event.data;
    if (event.origin !== location.origin || message?.channel !== 'p4-recording' || message.token !== token) return;
    if (!event.source || (controller && event.source !== controller)) return;
    try { if (event.source.opener !== window) return; } catch { return; }
    if (message.type === 'hello') {
      controller = event.source; visibility(true); sync(true); return;
    }
    if (event.source !== controller) return;
    if (message.type === 'restore') {
      send({type:'restored'}); restore(); return;
    }
    if (message.type !== 'action' || message.pageId !== pageId) return;
    if (!Number.isInteger(message.action) || message.action < 0 || message.action >= actions.length) return;
    const action = actions[message.action];
    if (!action || action.disabled) return;
    if (action.tagName === 'SELECT') {
      if (![...action.options].some(option => option.value === message.value)) return;
      action.value = message.value;
      action.dispatchEvent(new Event('change', {bubbles:true}));
    } else action.click();
    sync();
  });
  // Restore a usable page after a closed/blocked controller or a stale reload.
  setInterval(() => { if (controller?.closed) restore(); }, 500);
  setTimeout(() => { if (detached && !controller) restore(); }, 3000);
  addEventListener('pagehide', () => send({type:'loading'}));
}
