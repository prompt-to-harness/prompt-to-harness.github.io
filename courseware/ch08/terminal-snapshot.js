// 只读课前记录。两次 Q3 的第三次输入已核对，表中保留的字段和行序一致。
(() => {
  const get = id => document.getElementById(id);
  const pages = [...document.querySelectorAll('article')];
  const nav = [...document.querySelectorAll('nav a')];
  const back = get('prev'), next = get('next');
  for (const page of pages.filter(p => p.id.startsWith('q3-'))) {
    page.prepend(get('common-input').content.cloneNode(true));
  }
  let current, step;
  function show(index) {
    step = index;
    const page = pages[current];
    const steps = [...page.querySelectorAll('.step')];
    for (const [n, part] of steps.entries()) part.hidden = n !== step;
    const lines = steps[step]?.dataset.lines || page.dataset.lines;
    get('origin').textContent = page.id === 'e5' ? '源码快照 · 只读' : '课前实跑摘录 · MiniMax-M4';
    get('source').textContent = '2026-12-15　' + page.dataset.run + '　·　第 ' + lines + ' 行';
    get('position').textContent = nav[current].textContent;
    document.title = page.dataset.run + ' · ' + (steps[step] || page).querySelector('h1').textContent;
    back.disabled = !current && !step;
    next.textContent = steps[step + 1] ? (step ? '查看答复 →' : '展开下一步 →')
      : (nav[current + 1]?.textContent || '回到关系图') + ' →';
    window.scrollTo(0, 0);
  }
  function openPage() {
    current = Math.max(0, pages.findIndex(p => '#' + p.id === location.hash));
    pages.forEach((page, i) => {
      page.hidden = i !== current;
      if (i === current) nav[i].setAttribute('aria-current', 'page');
      else nav[i].removeAttribute('aria-current');
    });
    show(0);
  }
  back.onclick = () => step ? show(step - 1) : nav[current - 1]?.click();
  next.onclick = () => {
    if (pages[current].querySelectorAll('.step').length > step + 1) show(step + 1);
    else if (nav[current + 1]) nav[current + 1].click();
    else document.querySelector('header > a').click();
  };
  for (const a of nav) a.onclick = () => { if (a.hash === location.hash) show(0); };
  addEventListener('hashchange', openPage);
  addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
    if (event.key === 'ArrowRight') next.click();
    if (event.key === 'ArrowLeft') back.click();
  });
  openPage();
})();
