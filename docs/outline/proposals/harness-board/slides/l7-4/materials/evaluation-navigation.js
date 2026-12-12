/* The source is one untouched text node. All controls live in this overlay. */
(async () => {
  const embed = new URLSearchParams(location.search).has('embed');
  const index = JSON.parse(document.getElementById('source-index').textContent);
  const source = document.getElementById('source');
  const host = document.createElement('aside'); host.id = 'material-navigation';
  const shadow = host.attachShadow({mode:'open'});
  shadow.innerHTML = `<link rel="stylesheet" href="material-navigation.css"><div class="panel">
    <div class="row"><strong>原始题集 · ${index.questions.length} 题</strong><button id="toggle" aria-expanded="true">收起</button></div>
    <div id="controls"><select id="question-select" aria-label="题号"></select>
    <div class="row"><button id="prev">上一题</button><button id="next">下一题</button><button data-field="raw">完整题目</button></div>
    <div class="controls"><button data-field="category">类别 category</button><button data-field="query">问题 query</button><button data-field="kind">判分 kind</button><button data-field="expected">预期 expected</button></div>
    <div class="controls"><button data-jump="kinds">判分类型原文</button><button data-jump="overview">文件开头</button></div>
    <a class="button wide" href="ranking.html#overview">继续核对排名 SQL</a>
    <a class="wide" href="../../../../../../../courseware/ch07/materials/dataset/evals/queries.json" target="_blank" rel="noopener">打开 queries.json 原文件</a>
    <p id="status" role="status"></p></div></div>`;
  if (embed) {
    const barStyle = document.createElement('style');
    barStyle.textContent = 'html,body{overflow-y:auto;scrollbar-width:thin;scrollbar-color:rgba(36,48,66,.28) transparent}html::-webkit-scrollbar,body::-webkit-scrollbar{width:6px}html::-webkit-scrollbar-thumb,body::-webkit-scrollbar-thumb{background:rgba(36,48,66,.28);border-radius:3px}';
    document.head.append(barStyle);
    document.body.style.margin = '0';
    document.body.style.padding = '6px 14px 80vh';
    document.body.style.background = '#fffdf9';
    source.style.fontSize = '12.5px';
    source.style.lineHeight = '1.42';
  } else {
    document.body.append(host);
  }
  const select = shadow.querySelector('select'), status = shadow.querySelector('#status');
  for (const q of index.questions) select.add(new Option(`${q.id} · ${q.query}`, q.id));
  let current = 0, activeRange = null;
  function clear() {
    activeRange = null;
    if (CSS.highlights) CSS.highlights.delete('course-current');
    else getSelection()?.removeAllRanges();
  }
  function alignEmbed() {
    if (!embed || !activeRange) return;
    const rect = activeRange.getBoundingClientRect();
    if (!rect.height && !rect.width) return;
    const targetY = Math.max(0, scrollY + rect.top - 4);
    if (Math.abs(scrollY - targetY) > 1) scrollTo(0, targetY);
  }
  function show(id) {
    // Old entry URLs still resolve to the actual first question, never a summary.
    if (id === 'categories') id = 'D01-raw';
    const bounds = index.points[id];
    if (!bounds && id !== 'overview') { status.textContent = '未找到该字段，请重新选择题号'; return; }
    clear();
    if (bounds) {
      const range = document.createRange();
      range.setStart(source.firstChild, bounds[0]); range.setEnd(source.firstChild, bounds[1]);
      activeRange = range;
      if (CSS.highlights) CSS.highlights.set('course-current', new Highlight(range));
      else getSelection()?.addRange(range);
      if (embed) {
        alignEmbed();
        requestAnimationFrame(alignEmbed);
      } else {
        scrollBy(0, range.getBoundingClientRect().top - 48);
      }
      const question = index.questions.findIndex(q => id.startsWith(q.id + '-'));
      if (question >= 0) { current = question; select.value = index.questions[current].id; }
      status.textContent = `${id.replace('-raw',' · 完整题目').replace('-', ' · ')} · 原文`;
    } else { scrollTo(0,0); status.textContent = 'queries.json · 文件开头'; }
    shadow.querySelector('#prev').disabled = current === 0;
    shadow.querySelector('#next').disabled = current === index.questions.length - 1;
    shadow.querySelectorAll('[data-field]').forEach(b => b.setAttribute('aria-current', String(id === select.value + '-' + b.dataset.field)));
  }
  function go(id) {
    history.replaceState(null,'','#' + id); show(id);
  }
  select.onchange = () => go(select.value + '-raw');
  shadow.querySelector('#prev').onclick = () => go(index.questions[Math.max(0,current-1)].id + '-raw');
  shadow.querySelector('#next').onclick = () => go(index.questions[Math.min(index.questions.length-1,current+1)].id + '-raw');
  shadow.querySelectorAll('[data-field]').forEach(b => b.onclick = () => go(select.value + '-' + b.dataset.field));
  shadow.querySelectorAll('[data-jump]').forEach(b => b.onclick = () => go(b.dataset.jump));
  shadow.querySelector('#toggle').onclick = e => {
    const hidden = shadow.querySelector('#controls').classList.toggle('hidden');
    e.currentTarget.textContent = hidden ? '展开' : '收起';
    e.currentTarget.setAttribute('aria-expanded',String(!hidden));
  };
  addEventListener('hashchange', () => show(decodeURIComponent(location.hash.slice(1))));
  if (!embed) {
    try {
      const {attachController} = await import('./recording-link.js');
      attachController(host);
    } catch {}
  }
  const initial = () => show(decodeURIComponent(location.hash.slice(1)) || 'D01-raw');
  document.fonts.ready.then(initial);
  if (embed) {
    let userScrolled = false;
    let wasVisible = false;
    const markUserScroll = () => { userScrolled = true; };
    addEventListener('wheel', markUserScroll, {passive: true});
    addEventListener('touchmove', markUserScroll, {passive: true});
    addEventListener('pointerdown', markUserScroll, {passive: true});
    addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        try { window.parent.document.body.dispatchEvent(new KeyboardEvent('keydown', {key: e.key, bubbles: true})); } catch {}
      }
    });
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(() => {
        if (innerWidth > 0 && !userScrolled) { if (!activeRange) initial(); else alignEmbed(); }
      }).observe(document.documentElement);
    }
    if (typeof IntersectionObserver !== 'undefined') {
      new IntersectionObserver((entries) => {
        const visible = entries.some(e => e.isIntersecting);
        if (visible && !wasVisible) {
          userScrolled = false;
          if (!activeRange) initial(); else { alignEmbed(); requestAnimationFrame(alignEmbed); }
        }
        wasVisible = visible;
      }).observe(document.documentElement);
    }
  }
})();
