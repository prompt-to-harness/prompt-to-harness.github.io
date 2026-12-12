/* Navigation and text-range highlights only; never rewrite or wrap Inspect content. */
(async () => {
  const {attachController} = await import('./recording-link.js');
  const stops = await (await fetch('course-stops.json')).json();
  const highlightStyle = document.createElement('link');
  highlightStyle.rel = 'stylesheet'; highlightStyle.href = 'course-highlight.css';
  document.head.append(highlightStyle);
  const host = document.createElement('aside');
  host.id = 'course-navigation';
  const shadow = host.attachShadow({mode: 'open'});
  shadow.innerHTML = `<link rel="stylesheet" href="course-navigation.css"><div class="panel"><div class="row"><strong>录制定位</strong><small>11月1日 · 第1遍</small><button id="toggle" aria-expanded="true">收起</button></div>
  <div id="controls"><select aria-label="讲述位置"></select><div class="row"><button id="prev">上一处</button><button id="next">下一处</button><button id="again">重新定位</button></div><p id="status" role="status"></p></div></div>`;
  document.body.append(host);
  const select = shadow.querySelector('select'), status = shadow.querySelector('#status');
  for (const [i, stop] of stops.entries()) select.add(new Option(`${i+1}/${stops.length} · ${stop.label}`, stop.id));
  let current = 0, generation = 0;
  const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
  const highlightName = 'course-current';
  function clearHighlight() {
    if (CSS.highlights) CSS.highlights.delete(highlightName);
    else window.getSelection()?.removeAllRanges();
  }
  function mark(range) {
    clearHighlight();
    if (CSS.highlights) CSS.highlights.set(highlightName, new Highlight(range));
    else window.getSelection()?.addRange(range);
  }
  // Read offsets from the original JSON, including string, array and object
  // outputs. Only the requested top-level field is selected, not later fields.
  function fieldOffsets(text, key) {
    JSON.parse(text);
    const stringEnd = start => {
      let end = start + 1;
      while (end < text.length) {
        if (text[end] === '\\') end += 2;
        else if (text[end++] === '"') return end;
      }
    };
    let i = text.indexOf('{') + 1;
    while (i < text.length) {
      while (/\s/.test(text[i])) i++;
      if (text[i] !== '"') return null;
      const start = i, end = stringEnd(i), name = JSON.parse(text.slice(i, end));
      i = text.indexOf(':', end) + 1;
      let depth = 0;
      for (; i < text.length; i++) {
        const c = text[i];
        if (c === '"') { i = stringEnd(i) - 1; continue; }
        if (!depth && (c === ',' || c === '}')) break;
        if (c === '{' || c === '[') depth++;
        if (c === '}' || c === ']') depth--;
      }
      if (name === key) return [start, text.slice(0, i).trimEnd().length];
      if (text[i++] !== ',') return null;
    }
    return null;
  }
  function textRange(root, start, end) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    let offset = 0, started = false, node;
    while ((node = walker.nextNode())) {
      const next = offset + node.length;
      if (!started && start < next) {
        range.setStart(node, start - offset); started = true;
      }
      if (started && end <= next) { range.setEnd(node, end - offset); return range; }
      offset = next;
    }
    return null;
  }
  function controls(busy) {
    shadow.querySelector('#prev').disabled = busy || current === 0;
    shadow.querySelector('#next').disabled = busy || current === stops.length-1;
    shadow.querySelector('#again').disabled = busy;
    select.disabled = busy;
  }
  async function go(index) {
    current = index; const stop = stops[index], token = ++generation;
    clearHighlight();
    select.value = stop.id; controls(true); status.textContent = '正在定位原记录…';
    const url = new URL(location.href); url.searchParams.set('stop', stop.id);
    history.replaceState(null, '', url.pathname + url.search + location.hash);
    location.hash = stop.route;
    for (let attempt = 0; attempt < 120; attempt++) {
      await delay(100); if (token !== generation) return;
      if (!stop.event) {
        // Wait for the native sample heading before accepting a question stop.
        const heading = [...document.querySelectorAll('a,div,span')].find(el =>
          el.children.length === 0 && el.textContent.trim() === stop.sample);
        if (!heading || !location.hash.includes(`/sample/${stop.sample}/1/`)) continue;
        const label = [...document.querySelectorAll('div')].find(el =>
          !el.children.length && el.textContent === 'Input');
        const input = label?.nextElementSibling;
        if (!input?.textContent.trim()) continue;
        const range = document.createRange(); range.selectNodeContents(input);
        // Native route navigation handles sample rendering and scroll reset.
        heading.scrollIntoView({block:'start'});
        mark(range);
        status.textContent = `${stop.label} · INPUT 原文`; controls(false); return;
      }
      const panel = document.getElementById('event-panel-' + stop.event);
      if (!panel) continue;
      const more = [...panel.querySelectorAll('button')].find(b => b.textContent.trim() === 'more...');
      if (more) { more.click(); await delay(100); }
      // Use Inspect's own expansion and select the existing syntax-highlighted
      // text nodes. No spans, styles or attributes are added to the native app.
      const pre = panel.querySelector('pre');
      if (!pre) continue;
      let offsets;
      try { offsets = fieldOffsets(pre.textContent, stop.part); } catch { continue; }
      if (!offsets) continue;
      const range = textRange(pre, ...offsets);
      if (!range) continue;
      range.startContainer.parentElement.scrollIntoView({block:'center'});
      mark(range);
      status.textContent = `${stop.label} · ${stop.part} 原文`; controls(false); return;
    }
    status.textContent = '未能定位，请用原页目录核对后重新定位'; controls(false);
  }
  select.addEventListener('change', () => go(stops.findIndex(s => s.id === select.value)));
  shadow.querySelector('#prev').onclick = () => go(Math.max(0,current-1));
  shadow.querySelector('#next').onclick = () => go(Math.min(stops.length-1,current+1));
  shadow.querySelector('#again').onclick = () => go(current);
  shadow.querySelector('#toggle').onclick = e => {
    const hidden = shadow.querySelector('#controls').classList.toggle('hidden');
    e.currentTarget.textContent = hidden ? '展开' : '收起';
    e.currentTarget.setAttribute('aria-expanded', String(!hidden));
  };
  // Leaving this stop through Inspect's own navigation clears the old mark.
  window.addEventListener('hashchange', () => {
    if (location.hash !== stops[current].route) { generation++; clearHighlight(); controls(false); }
  });
  const initial = new URL(location.href).searchParams.get('stop');
  attachController(host);
  go(Math.max(0, stops.findIndex(s => s.id === initial)));
})();
