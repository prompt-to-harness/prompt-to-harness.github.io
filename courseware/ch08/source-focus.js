// 两个入口使用完全相同的文件地址。只在纯文本原件上叠加行号和定位标记。
(() => {
  'use strict';
  const {bookmarks, sources} = window.ch08Bookmarks;

  async function showSource(id, trigger, outline) {
    const source = outline || sources[bookmarks[id].source];
    const choices = [...new Set([...(source.positions || []), id])];
    const dialog = document.createElement('dialog');
    dialog.className = 'source-focus';
    dialog.setAttribute('aria-label', source.title);
    dialog.innerHTML = `<header><a target="_blank" rel="noopener"></a>
      <button type="button" data-close>关闭 ×</button></header>
      <div><label>原文定位 <select></select></label>
      <button type="button" data-prev>上一处</button><button type="button" data-next>下一处</button>
      <button type="button" data-again>重新定位</button><button type="button" data-copy>复制选段</button></div>
      <pre tabindex="0">正在打开原文件…</pre>`;
    const file = dialog.querySelector('a'), pre = dialog.querySelector('pre');
    const select = dialog.querySelector('select'), copy = dialog.querySelector('[data-copy]');
    const prev = dialog.querySelector('[data-prev]'), next = dialog.querySelector('[data-next]');
    file.href = source.file;
    file.textContent = source.file + ' ↗';
    dialog.onkeydown = e => e.stopPropagation();
    dialog.querySelector('[data-close]').onclick = () => dialog.close();
    dialog.onclose = () => { dialog.remove(); trigger?.focus({preventScroll:true}); };
    document.body.append(dialog);
    dialog.showModal();
    try {
      const res = await fetch(source.file, {cache: 'no-cache'});
      if (!res.ok) throw Error('HTTP ' + res.status);
      const text = await res.text();
      const lines = text.split('\n');
      // 讲师目录链接以 Markdown 的命名锚点为准，稿件增删行后仍定位到原节标题。
      let marks = bookmarks;
      if (outline) {
        const anchor = lines.findIndex(line => line.includes('<a id="' + id + '">'));
        if (anchor < 0) throw Error('文档缺少定位标记 ' + id);
        let heading = anchor;
        while (heading + 1 < lines.length &&
               (!lines[heading+1].trim() || lines[heading+1].startsWith('<a id='))) heading++;
        if (lines[heading+1]?.startsWith('#')) heading++;
        marks = {[id]: {label:source.title, lines:[anchor+1, heading+1]}};
      }
      const ranges = choices.map(key => marks[key].lines);
      if (ranges.some(([start, end]) => start < 1 || end < start || end > lines.length))
        throw Error('定位行号超出原文件范围');
      choices.forEach((key,i) => {
        const [start, end] = ranges[i];
        select.add(new Option(`${marks[key].label} · L${start}${start === end ? '' : '–'+end}`,key));
      });
      const nodes = lines.map((line,i) => {
        const row = document.createElement('span');
        row.dataset.line = i+1;
        row.textContent = line + (i === lines.length-1 ? '' : '\n');
        if (ranges.some(([start,end]) => start <= i+1 && i+1 <= end)) row.dataset.marked = '';
        return row;
      });
      pre.replaceChildren(...nodes);
      function locate(i) {
        select.selectedIndex = i;
        prev.disabled = i === 0;
        next.disabled = i === choices.length-1;
        const [start, end] = ranges[i];
        for (const row of pre.querySelectorAll('[data-current]')) row.removeAttribute('data-current');
        for (const row of nodes.slice(start-1,end)) row.dataset.current = '';
        pre.scrollTop = nodes[start-1].offsetTop - Math.min(90, pre.clientHeight / 5);
        copy.textContent = '复制选段';
      }
      select.onchange = () => locate(select.selectedIndex);
      prev.onclick = () => locate(select.selectedIndex-1);
      next.onclick = () => locate(select.selectedIndex+1);
      dialog.querySelector('[data-again]').onclick = () => locate(select.selectedIndex);
      copy.onclick = async () => {
        const [start,end] = ranges[select.selectedIndex];
        try {
          await navigator.clipboard.writeText(lines.slice(start-1,end).join('\n'));
          copy.textContent = '已复制';
        } catch {
          const range = new Range();
          range.setStartBefore(nodes[start-1]);
          range.setEndAfter(nodes[end-1]);
          window.getSelection().removeAllRanges();
          window.getSelection().addRange(range);
          copy.textContent = '已选中，请手动复制';
        }
      };
      locate(choices.indexOf(id));
    } catch (error) {
      if (location.protocol === 'file:') {
        const name = location.pathname.split('/').pop();
        if (['index.html', 'speaker.html', 'materials.html'].includes(name)) {
          const link = document.createElement('a');
          link.href = `http://127.0.0.1:8881/courseware/ch08/${name}${location.search}${location.hash}`;
          link.textContent = '通过本机课件服务打开当前页面';
          pre.replaceChildren('直接打开本地文件时，浏览器无法读取源码。请先启动课件服务，再', link, '。');
          return;
        }
      }
      pre.textContent = `无法定位原文（${error.message}），请检查本地课件服务和文件。`;
    }
  }
  window.showChapterSource = showSource;
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href*="#code-"], .entry-links a[href*=".md#"]');
    if (!link || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    const url = new URL(link.getAttribute('href'), location.href);
    if (url.origin === location.origin && /^\/docs\/outline\/ch08-[\w-]+\.md$/.test(url.pathname)) {
      e.preventDefault();
      e.stopPropagation();
      showSource(url.hash.slice(1), link, {file:link.getAttribute('href').split('#')[0], title:link.textContent});
      return;
    }
    const id = url.hash.slice(1), source = sources[bookmarks[id]?.source];
    if (source?.kind !== 'code' || !bookmarks[id].lines ||
        url.href !== new URL(source.file + url.hash, location.href).href) return;
    e.preventDefault();
    e.stopPropagation();
    showSource(id,link);
  },true);
})();
