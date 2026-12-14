// 演示页、逐字稿与清单读取同一份登记。未指定实际材料时只显示取材需求。
(() => {
  const {scenes, sections, section} = window.lesson;
  const locator = createPptLocator({section, pages: scenes});
  const main = document.querySelector('main');
  const params = new URLSearchParams(location.search);
  const el = (tag, text) => {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  };
  function link(label, href) {
    const a = el('a', label);
    a.href = href;
    return a;
  }
  const page = scenes.find(scene => scene.cues.some(c => c.id === params.get('cue') && c.source));
  if (page) {
    const step = page.cues.findIndex(c => c.id === params.get('cue'));
    const {source, id} = page.cues[step];
    document.title = source.title + ' · 第 8 课';
    const back = link('返回当前 PPT 步骤', locator.href(page.id, step));
    if (params.has('popup')) {
      back.onclick = event => {
        event.preventDefault();
        window.close();
        // 普通标签页若不能直接关闭，仍可回到当前画面。
        setTimeout(() => location.assign(back.href), 150);
      };
    }
    const nav = document.querySelector('nav');
    nav.querySelector('a[href="speaker.html"]').href = 'speaker.html#' + id;
    nav.append(back);
    main.append(el('h1', '待补 · ' + source.title), el('p', source.need));
    return;
  }
  main.append(el('h1','第 8 课 · 素材清单'),
    el('p','按讲述顺序登记。待补项仅用于预演，实验记录由讲师明确指定后接入。'));
  for (const [label, pages] of sections) {
    main.append(el('h2', label));
    for (const scene of pages) {
      scene.cues.forEach(({source, url, id}, index) => {
        if (!source) return;
        const row = document.createElement('article');
        const heading = document.createElement('header');
        heading.append(link(locator.label(scene.id,index),locator.href(scene.id,index)),
          link(source.title,url), el('small',source.task + (source.url ? ' · 已接入' : ' · 待补')),
          link('逐字稿','speaker.html#' + id));
        row.append(heading,el('p',source.need));
        main.append(row);
      });
    }
  }
})();
