/* PPT 草稿页的评论（照讨论板 ../index.html 的评论做）：评论存在讨论板的 comments/ 里，target 写成 节/页，如 l7-3/p01。
 * 阅读模式每页末尾一个评论区；阅读和演示模式都能在正文里选一段字，点“评论选中文字”在原位弹出浮窗，评论带上原文。专注演示（录制）时全部隐藏。
 * 被评论的原文带浅色底和圆点，点开在原位看评论、回复、标记已解决、修改、删除。白板（SVG）里的字标不出底色，圆点放在页标题后面。
 * 只显示未解决的讨论串；写评论要用本地课件服务打开（sh tools/edit-courseware.sh）。直接打开文件时选中文字也出按钮，点开说明怎么换到本地服务。 */
(() => {
  const DIR = location.pathname.replace(/\/slides\/[^/]+\/[^/]*$/, '').replace(/^\//, '');
  const DECK = location.pathname.match(/\/slides\/([^/]+)\//)?.[1];
  if (!DECK || !document.querySelector('#lesson .scene')) return;
  const state = { comments: [], live: false };
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = s => String(s ?? '').replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const pref = {
    get(key, fallback) { try { const v = localStorage.getItem('hb-' + key); return v === null ? fallback : v; } catch { return fallback; } },
    set(key, value) { try { localStorage.setItem('hb-' + key, value); } catch {} }
  };
  const targetOf = section => `${DECK}/${section.id}`;
  const sectionOf = target => document.getElementById(target.slice(DECK.length + 1));

  const style = document.createElement('style');
  style.textContent = `
body[data-mode=slides] .cm, body.recording .cm-mode, body.recording .cm-sel, body.recording .cm-pop, body.recording mark.q::after { display: none !important; }
body.recording mark.q { background: none; cursor: auto; }
.cm { margin-top: var(--space-md); padding-top: 8px; border-top: 1px dashed var(--color-rule); font-family: var(--font-body); font-size: 14px; }
.cm-bar { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; color: var(--color-muted); font-size: 13px; }
.cm-btn { font: inherit; font-size: 13px; padding: 3px 10px; border: 1px solid var(--color-rule); border-radius: 6px; background: var(--color-paper-raised); color: var(--color-ink); cursor: pointer; }
.cm-list { list-style: none; margin: 6px 0 0; padding: 0; }
.cm .c, .cm-pop .c { margin: 6px 0; padding: 8px 10px; border-left: 3px solid var(--color-accent); background: var(--color-accent-soft); border-radius: 0 6px 6px 0; }
.c.resolved { border-color: var(--color-rule); background: var(--color-soft); color: var(--color-muted); }
.c.reply { margin-left: 20px; }
.c-head { display: flex; flex-wrap: wrap; gap: 8px; font-size: 12px; color: var(--color-muted); }
.c-head b { color: var(--color-ink); }
.c-text { white-space: pre-wrap; margin-top: 2px; }
.c-acts { display: flex; gap: 10px; margin-top: 4px; }
.c-acts button { font: inherit; font-size: 12px; padding: 0; border: 0; background: none; color: var(--color-accent); cursor: pointer; }
.cm-form, .c-edit { display: grid; gap: 6px; margin-top: 8px; }
.cm-form textarea, .c-edit textarea { width: 100%; min-height: 70px; box-sizing: border-box; font: inherit; padding: 8px; border: 1px solid var(--color-rule); border-radius: 6px; background: var(--color-paper-raised); color: var(--color-ink); }
.cm-form .row, .c-edit .row { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; font-size: 13px; color: var(--color-muted); }
.cm-form input { font: inherit; padding: 3px 6px; width: 8em; border: 1px solid var(--color-rule); border-radius: 4px; background: var(--color-paper-raised); color: var(--color-ink); }
.cm-err { color: var(--color-negative); font-size: 13px; }
.c.anchored { display: none; }
.cm-sel { position: fixed; z-index: 60; font: inherit; font-size: 13px; padding: 4px 10px; border: 0; border-radius: 14px; background: var(--color-accent); color: #fff; box-shadow: 0 2px 8px rgb(0 0 0 / .2); cursor: pointer; }
.cm-sel[hidden], .cm-pop[hidden] { display: none; }
mark.q { background: rgb(255 222 110 / .45); color: inherit; border-radius: 2px; cursor: pointer; }
mark.q.end::after { content: attr(data-n); display: inline-block; vertical-align: super; min-width: 8px; height: 8px; margin-left: 2px; border-radius: 4px; background: var(--color-accent); color: #fff; font: 600 9px/8px ui-monospace, Menlo, monospace; text-align: center; }
mark.q.end[data-n]::after { min-width: 13px; height: 13px; padding: 0 3px; line-height: 13px; border-radius: 7px; }
mark.q.lost { background: none; margin-left: 4px; }
mark.q.on { background: rgb(255 210 80 / .8); }
.cm-pop { position: fixed; z-index: 70; width: min(360px, calc(100vw - 16px)); max-height: 60vh; overflow: auto; box-sizing: border-box; padding: 10px 12px; background: var(--color-paper-raised); border: 1px solid var(--color-rule); border-radius: 8px; box-shadow: 0 6px 24px rgb(0 0 0 / .18); font-family: var(--font-body); font-size: 14px; color: var(--color-ink); }
.cm-pop .pop-head { display: flex; justify-content: space-between; gap: 8px; font-size: 12px; color: var(--color-muted); }
.cm-pop .pop-x { font: inherit; border: 0; background: none; color: var(--color-muted); cursor: pointer; padding: 0 2px; }
.cm-pop .quote { margin: 4px 0 6px; padding: 2px 8px; border-left: 2px solid var(--color-accent); color: var(--color-muted); font-size: 13px; max-height: 5.5em; overflow: auto; }
.cm-pop .cm-list { margin: 0; }
#scene-nav a .cm-n { margin-left: 6px; padding: 0 5px; border-radius: 7px; background: var(--color-accent); color: #fff; font-size: 11px; }
.cm-mode { font-size: 12px; color: var(--color-muted); margin-left: 8px; }`;
  document.head.append(style);

  async function loadComments() {
    try {
      const res = await fetch('/__board/comments?dir=' + encodeURIComponent(DIR), { cache: 'no-store' });
      if (!res.ok) throw new Error();
      // 已解决的讨论串不再显示：结果已经改进草稿，过程留在 git 里
      const all = (await res.json()).comments.filter(c => c.target.startsWith(DECK + '/'));
      const open = new Set(all.filter(c => !c.reply_to && c.status === 'open').map(c => c.id));
      state.comments = all.filter(c => open.has(c.reply_to || c.id));
      state.live = true;
    } catch {
      state.comments = [];
      state.live = false;
    }
  }

  const isOpen = c => !c.reply_to && c.status === 'open';
  const threadOf = target => state.comments.filter(c => c.target === target);

  function render() {
    document.querySelectorAll('#lesson mark.q').forEach(m => { const p = m.parentNode; m.replaceWith(...m.childNodes); p.normalize(); });
    document.querySelectorAll('#lesson .cm, #scene-nav .cm-n').forEach(el => el.remove());
    document.querySelectorAll('#lesson .scene').forEach(section => section.insertAdjacentHTML('beforeend', commentBlock(targetOf(section))));
    markQuotes();
    document.querySelectorAll('#scene-nav a[href^="#"]').forEach(a => {
      const n = threadOf(`${DECK}/${a.getAttribute('href').slice(1)}`).filter(isOpen).length;
      if (n) a.insertAdjacentHTML('beforeend', `<span class="cm-n" title="${n} 条未解决评论">${n}</span>`);
    });
    let mode = $('.cm-mode');
    if (!mode) $('.toolbar .crumbs')?.after(mode = Object.assign(document.createElement('span'), { className: 'cm-mode' }));
    if (mode) mode.textContent = state.live ? `可评论 · ${state.comments.filter(isOpen).length} 条未解决` : '只读：评论需用本地课件服务打开';
  }

  function commentBlock(target) {
    const thread = threadOf(target);
    const roots = thread.filter(c => !c.reply_to);
    if (!state.live && !roots.length) return '';
    const items = roots.map(r => [r, ...thread.filter(c => c.reply_to === r.id).map(c => ({ ...c, status: r.status }))]).flat();
    return `<div class="cm" data-target="${target}">
      <div class="cm-bar">${state.live ? `<button class="cm-btn" type="button" data-cm-new="${target}">评论本页</button>` : ''}
        ${roots.length ? `<span>${roots.length} 条未解决</span>` : ''}</div>
      <ul class="cm-list">${items.map(renderComment).join('')}</ul><div class="cm-slot"></div></div>`;
  }

  function renderComment(c) {
    const when = c.time.replace('T', ' ').slice(0, 16);
    const acts = state.live ? `<div class="c-acts">
        ${c.reply_to ? '' : `<button type="button" data-cm-reply="${c.id}" data-cm-target="${c.target}">回复</button>
        <button type="button" data-cm-status="${c.status === 'open' ? 'resolved' : 'open'}" data-cm-id="${c.id}">${c.status === 'open' ? '标记已解决' : '重新打开'}</button>`}
        <button type="button" data-cm-edit="${c.id}">修改</button><button type="button" data-cm-del="${c.id}">删除</button></div>` : '';
    return `<li class="c ${c.status}${c.reply_to ? ' reply' : ''}" data-root="${c.reply_to || c.id}">
      <div class="c-head"><b>${esc(c.author)}</b><span>${esc(when)}${c.edited ? '（已修改）' : ''}</span>${c.reply_to ? '' : `<span>${c.status === 'open' ? '未解决' : '已解决'}</span>`}<span>${esc(c.id)}</span></div>
      <div class="c-text">${esc(c.text)}</div>${acts}</li>`;
  }

  function formHtml(placeholder) {
    return `<form class="cm-form"><textarea required placeholder="${esc(placeholder)}"></textarea>
      <div class="row">署名 <input name="author" value="${esc(pref.get('author', ''))}" placeholder="讲师或 agent 名">
        <button class="cm-btn" type="submit">保存到仓库</button><button class="cm-btn" type="button" data-cm-cancel>取消</button><span class="cm-err"></span></div></form>`;
  }

  async function post(url, body, errEl) {
    try {
      const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || res.status);
      return data;
    } catch (err) {
      if (errEl) errEl.textContent = '没保存：' + err.message; else alert('没保存：' + err.message);
      return null;
    }
  }
  function save(form, body) {
    const author = form.author.value.trim();
    pref.set('author', author);
    return post('/__board/comment', { dir: DIR, author, ...body }, $('.cm-err', form));
  }
  async function refresh() {
    await loadComments();
    render();
  }

  // 在 slot 里放一个表单，保存成功后刷新；then 拿到新评论
  function openForm(slot, placeholder, body, then) {
    slot.innerHTML = formHtml(placeholder);
    const form = $('form', slot), box = $('textarea', form);
    box.focus();
    $('[data-cm-cancel]', form).onclick = () => { slot.innerHTML = ''; };
    form.onsubmit = async e => {
      e.preventDefault();
      const c = await save(form, { ...body, text: box.value });
      if (c) { await refresh(); then?.(c); }
    };
    return box;
  }

  // 修改：在原处把正文换成输入框；删除：点两次（不用 confirm()，有的内嵌浏览器不弹框），主评论连同回复一起删
  async function editOrDelete(t) {
    const c = state.comments.find(x => x.id === (t.dataset.cmEdit || t.dataset.cmDel));
    if (!c) return false;
    if (t.dataset.cmDel) {
      if (!t.dataset.armed) {
        const replies = state.comments.filter(x => x.reply_to === c.id).length;
        t.dataset.armed = '1';
        t.textContent = replies ? `确认删除（连同 ${replies} 条回复）` : '确认删除';
        t.title = '删除后只能从 git 历史找回';
        setTimeout(() => { if (t.isConnected) { delete t.dataset.armed; t.textContent = '删除'; } }, 4000);
        return false;
      }
      return !!(await post('/__board/delete', { dir: DIR, id: c.id }));
    }
    const li = t.closest('.c'), textEl = $('.c-text', li);
    if ($('.c-edit', li)) return false;
    textEl.hidden = true;
    textEl.insertAdjacentHTML('afterend', `<form class="c-edit"><textarea required></textarea>
      <div class="row"><button class="cm-btn" type="submit">保存</button><button class="cm-btn" type="button" data-cm-cancel-edit>取消</button><span class="cm-err"></span></div></form>`);
    const form = $('.c-edit', li), box = $('textarea', form);
    box.value = c.text;
    box.focus();
    return new Promise(done => {
      $('[data-cm-cancel-edit]', form).onclick = ev => { ev.stopPropagation(); form.remove(); textEl.hidden = false; done(false); };
      form.onsubmit = async ev => {
        ev.preventDefault();
        if (await post('/__board/edit', { dir: DIR, id: c.id, text: box.value }, $('.cm-err', form))) done(true);
      };
    });
  }

  // 评论区和浮窗里的按钮共用一套处理；inPop 时操作完在原位重新打开浮窗
  async function act(t, inPop) {
    const d = t.dataset;
    if (d.cmNew) {
      openForm($('.cm-slot', t.closest('.cm')), '对这一页的意见。评论会进 git，是公开的，不写私人信息。', { target: d.cmNew });
    } else if (d.cmReply) {
      const slot = inPop ? $('.pop-slot', pop) : $('.cm-slot', t.closest('.cm'));
      openForm(slot, '回复…', { target: d.cmTarget, reply_to: d.cmReply }, () => inPop && reopen(d.cmReply));
    } else if (d.cmStatus) {
      if (await post('/__board/status', { dir: DIR, id: d.cmId, status: d.cmStatus })) { await refresh(); if (inPop) reopen(d.cmId); }
    } else if (d.cmEdit || d.cmDel) {
      const keep = inPop && pop.mark.split(' ').find(id => id !== d.cmDel);
      if (await editOrDelete(t)) { await refresh(); if (inPop) keep ? reopen(keep) : closePop(); }
    }
  }
  document.querySelector('#lesson').addEventListener('click', e => {
    const mark = e.target.closest('mark.q');
    if (mark && !document.body.classList.contains('recording')) return showThread(mark);
    const t = e.target.closest('.cm button');
    if (t) act(t, false);
  });

  // ---- 选中文字评论 ----
  const selBtn = Object.assign(document.createElement('button'), { className: 'cm-sel', type: 'button', hidden: true, textContent: '评论选中文字' });
  const pop = Object.assign(document.createElement('div'), { className: 'cm-pop', hidden: true });
  document.body.append(selBtn, pop);
  let selTarget = null;
  function readSelection() {
    const sel = getSelection();
    const quote = sel.rangeCount && !sel.isCollapsed ? sel.toString().split(/\s+/).join(' ').trim() : '';
    if (!quote || document.body.classList.contains('recording')) return null;
    const range = sel.getRangeAt(0);
    const node = range.commonAncestorContainer;
    const el = node.nodeType === 1 ? node : node.parentElement;
    const section = el.closest('#lesson .scene');
    if (!section || el.closest('.cm')) return null;
    return { target: targetOf(section), quote: quote.slice(0, 1000), range: range.cloneRange() };
  }
  // 浮窗贴在原文下方，放不下就放上方；横向不出屏。阅读模式可能在内层容器里滚动，所以用 fixed，滚动时跟着锚点重新定位
  function place(el, rect) {
    const w = el.offsetWidth, h = el.offsetHeight;
    const below = rect.bottom + 6 + h <= innerHeight || rect.top - 6 - h < 0;
    el.style.top = (below ? rect.bottom + 6 : rect.top - 6 - h) + 'px';
    el.style.left = Math.max(8, Math.min(rect.left, innerWidth - w - 8)) + 'px';
  }
  let selTimer;
  document.addEventListener('selectionchange', () => {
    clearTimeout(selTimer);
    selTimer = setTimeout(() => {
      selTarget = readSelection();
      selBtn.hidden = !selTarget;
      if (selTarget) place(selBtn, selTarget.range.getBoundingClientRect());
    }, 150);
  });
  document.addEventListener('scroll', e => {
    if (pop.contains(e.target)) return;
    if (!selBtn.hidden && selTarget) place(selBtn, selTarget.range.getBoundingClientRect());
    if (!pop.hidden && pop.anchor) place(pop, pop.anchor());
  }, true);
  selBtn.addEventListener('mousedown', e => e.preventDefault());
  selBtn.addEventListener('click', e => {
    e.stopPropagation();
    if (!selTarget) return;
    const { target, quote, range } = selTarget;
    selBtn.hidden = true;
    getSelection().removeAllRanges();
    if (!state.live) return openPop(() => range.getBoundingClientRect(), offlineHtml());
    openPop(() => range.getBoundingClientRect(), `<div class="pop-head"><span>评论 ${esc(target)}</span><button class="pop-x" type="button" data-close title="关闭">✕</button></div>
      <div class="quote">${esc(quote)}</div><div class="pop-slot"></div>`);
    const box = openForm($('.pop-slot', pop), '对这段话的意见。评论会进 git，是公开的，不写私人信息。', { target, quote }, c => reopen(c.id));
    $('[data-cm-cancel]', pop).onclick = closePop;
    box.focus();
  });

  // 直接打开文件（file://）或服务没在跑时存不了评论：给出本地服务上的同一页
  function offlineHtml() {
    const at = location.pathname.indexOf('/docs/');
    const url = 'http://127.0.0.1:8841' + (at >= 0 ? location.pathname.slice(at) : location.pathname) + location.search + location.hash;
    return `<div class="pop-head"><span>现在不能评论</span><button class="pop-x" type="button" data-close title="关闭">✕</button></div>
      <p>评论要经本地课件服务写进仓库。在仓库根目录运行 <code>sh tools/edit-courseware.sh</code>，再打开<a href="${esc(url)}">本地服务上的这一页</a>。</p>`;
  }
  function openPop(anchor, html) {
    pop.innerHTML = html;
    pop.hidden = false;
    pop.anchor = anchor;
    place(pop, anchor());
  }
  function closePop() {
    pop.hidden = true;
    pop.innerHTML = '';
    pop.anchor = null;
    document.querySelectorAll('mark.q.on').forEach(m => m.classList.remove('on'));
  }
  // 一个标记可能对应同一段原文的几条评论；浮窗里按讨论串列出
  function showThread(mark) {
    closePop();
    mark.classList.add('on');
    const ids = mark.dataset.cs.split(' ');
    const roots = state.comments.filter(c => ids.includes(c.id));
    const list = roots.map(r => [r, ...state.comments.filter(c => c.reply_to === r.id).map(c => ({ ...c, status: r.status }))]).flat().map(renderComment).join('');
    openPop(() => mark.getBoundingClientRect(), `<div class="pop-head"><span>${esc(roots[0]?.target || '')} · ${roots.length} 条评论</span><button class="pop-x" type="button" data-close title="关闭">✕</button></div>
      <div class="quote">${esc(roots[0]?.quote || '')}</div><ul class="cm-list">${list}</ul><div class="pop-slot"></div>`);
    pop.mark = mark.dataset.cs;
  }
  function reopen(id) {
    const mark = [...document.querySelectorAll('mark.q')].find(m => m.dataset.cs.split(' ').includes(id));
    if (mark) showThread(mark); else closePop();
  }
  pop.addEventListener('click', e => {
    const t = e.target.closest('button');
    if (!t) return;
    if (t.dataset.close != null) return closePop();
    act(t, true);
  });
  // 浮窗里打字时不让播放器的快捷键（T、R、方向键）生效
  pop.addEventListener('keydown', e => { if (e.key === 'Escape') closePop(); e.stopPropagation(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !pop.hidden) closePop(); });
  document.addEventListener('mousedown', e => {
    if (!pop.hidden && !e.target.closest('.cm-pop, mark.q, .cm-sel')) closePop();
  });
  // 翻页、切换模式后原文的位置变了，浮窗收起
  document.addEventListener('lesson-position', () => { closePop(); selBtn.hidden = true; });

  // 正文里标出被评论的原文，同一段原文的几条评论共用一个标记，圆点只在最后一段。
  // 白板（SVG）里的字包不进 <mark>，原文找不到或在白板里时，圆点放在页标题后面
  function markQuotes() {
    const groups = new Map();
    for (const c of state.comments) {
      if (!c.quote || c.reply_to) continue;
      const key = c.target + '\n' + c.quote;
      groups.set(key, [...(groups.get(key) || []), c]);
    }
    for (const cs of groups.values()) {
      const { target, quote } = cs[0];
      const section = sectionOf(target);
      if (!section) continue;
      const make = cls => {
        const m = Object.assign(document.createElement('mark'), { className: 'q' + cls, title: '点击查看评论' });
        m.dataset.cs = cs.map(c => c.id).join(' ');
        return m;
      };
      const segs = locate(section, quote);
      if (segs) {
        segs.forEach(([node, from, to], i) => {
          const range = document.createRange();
          range.setStart(node, from); range.setEnd(node, to);
          const m = make(i === segs.length - 1 ? ' end' : '');
          if (i === segs.length - 1 && cs.length > 1) m.dataset.n = cs.length;
          range.surroundContents(m);
        });
      } else {
        const m = make(' end lost');
        m.title = '原文在白板里或已改动，点击查看评论';
        if (cs.length > 1) m.dataset.n = cs.length;
        $(':scope > h2', section)?.append(m);
      }
      cs.forEach(c => section.querySelectorAll(`.c[data-root="${c.id}"]`).forEach(li => li.classList.add('anchored')));
    }
  }
  // 返回 [[文本节点, 起, 止], …]；忽略空白比对。整段找不到时按原文结尾或开头尽量长的一段定位（至少 8 个字）
  function locate(host, quote) {
    const want = quote.replace(/\s+/g, '');
    if (!want) return null;
    const walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT, {
      acceptNode: n => n.parentElement.closest('.cm, svg, style, script') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    let flat = '';
    const map = [];
    for (let n; (n = walker.nextNode());) {
      for (let i = 0; i < n.data.length; i++) {
        if (/\s/.test(n.data[i])) continue;
        flat += n.data[i];
        map.push([n, i]);
      }
    }
    let at = flat.indexOf(want), len = want.length;
    for (let cut = 1; at < 0 && want.length - cut >= 8; cut++) {
      for (const part of [want.slice(cut), want.slice(0, -cut)]) {
        if ((at = flat.indexOf(part)) >= 0) { len = part.length; break; }
      }
    }
    if (at < 0) return null;
    const segs = [];
    for (const [node, i] of map.slice(at, at + len)) {
      const last = segs[segs.length - 1];
      if (last && last[0] === node) last[2] = i + 1; else segs.push([node, i, i + 1]);
    }
    return segs;
  }

  refresh();
})();
