// 演示页、逐字稿与清单读取同一份登记。8.1 的材料可按讲述顺序连续预演。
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
  const entries = scenes.flatMap(scene => scene.cues.map((cue, step) => ({scene, cue, step})));
  const {queries} = window.lesson;
  const {copyButton} = window.storyboard;
  const queryId = key => 'query-' + key;
  document.querySelector('nav').append(link('原问与复制', 'materials.html#queries'));

  function promptDetails(cue) {
    const key = cue.frame.promptKey;
    const details = el('details');
    details.append(el('summary', '查看原问 · ' + key), el('p', cue.prompt), copyButton(key));
    return details;
  }
  const route = entries.filter(({scene, cue}) => scene.layout === 'agent-intro' && cue.source);
  const current = entries.find(({cue}) => cue.id === params.get('cue') && cue.source);
  if (current) {
    const {source, id} = current.cue;
    // 对照页可能从第二步打开第一条记录。换站时保留最初的 PPT 入口。
    const origin = route.find(({cue}) => cue.id === params.get('from')) || current;
    document.title = source.title + ' · 第 8 课';
    const back = link('返回当前 PPT 步骤', locator.href(origin.scene.id, origin.step));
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
    if (route.includes(current)) {
      nav.querySelector('a[href="materials.html"]').hash = 'section-8.1';
      renderStation(route.indexOf(current), origin.cue.id);
    } else {
      main.append(el('h1', '待补 · ' + source.title), el('p', source.need));
      if (current.cue.prompt) main.append(promptDetails(current.cue));
    }
    return;
  }

  function renderStation(index, from) {
    const {cue, scene} = route[index];
    const {source, action, paragraphs} = cue;
    const previous = route[index - 1], next = route[index + 1];
    function stationLink(label, target) {
      const query = new URLSearchParams(params);
      query.set('cue', target.cue.id);
      query.set('from', from);
      return link(label, 'materials.html?' + query);
    }
    function instruction(label, text) {
      const row = el('div');
      row.className = 'instruction';
      row.append(el('strong', label), el('p', text));
      return row;
    }
    function fold(label, lines, stops) {
      const details = el('details');
      details.append(el('summary', label));
      lines.forEach((line, index) => {
        if (stops?.[index]) details.append(el('strong', stops[index]));
        details.append(el('p', line));
      });
      return details;
    }
    main.className = 'station';
    const heading = el('h1', source.title);
    const agentStudy = ['questions', 'repeats'].includes(scene.view);
    if (agentStudy) heading.prepend('Agent · ');
    if (agentStudy || cue.frame.name === 'Agent') heading.className = 'agent';
    main.append(el('small', `8.1 预演 · 第 ${index + 1} / ${route.length} 站　${source.task}`), heading);
    if (source.url) {
      const open = link('打开' + source.title + ' ↗', source.url);
      open.target = '_blank';
      open.rel = 'noopener';
      main.append(open);
    }
    main.append(instruction('操作提示', action), instruction(source.url ? '核对材料' : '待补材料', source.need));
    const controls = el('footer');
    if (previous) controls.append(stationLink('← 上一站', previous));
    const resume = new URL(locator.href(scenes.find(page => page.view === 'choice').id));
    if (params.get('record') === '1') resume.searchParams.set('record', '1');
    controls.append(next ? stationLink('下一站 · ' + next.cue.source.title, next)
      : link('返回 PPT · 分工归纳', resume));
    main.append(controls, promptDetails(cue), fold('本步口播', paragraphs, cue.frame.stops));
  }

  main.append(el('h1','第 8 课 · 素材清单'),
    el('p','按讲述顺序登记。待补项仅用于预演，实验记录由讲师明确指定后接入。'));
  for (const [label, pages] of sections) {
    const title = el('h2', label);
    title.id = 'section-' + label.split(' ')[0];
    main.append(title);
    for (const scene of pages) {
      scene.cues.forEach(({source, url, id, frame}, index) => {
        if (!source) return;
        const row = document.createElement('article');
        const heading = document.createElement('header');
        const open = link(source.title, url);
        if (source.url) {
          open.target = '_blank';
          open.rel = 'noopener';
        }
        heading.append(link(locator.label(scene.id,index),locator.href(scene.id,index)),
          open, el('small',source.task + (source.url ? ' · 已接入' : ' · 待补')));
        if (scene.view === 'task' && source.url) heading.append(link('连续预演', 'materials.html?cue=' + id));
        heading.append(link('逐字稿','speaker.html#' + id));
        if (frame.promptKey) {
          const key = frame.promptKey;
          heading.append(link(key + ' 原问', '#' + queryId(key)));
        }
        row.append(heading,el('p',source.need));
        main.append(row);
      });
    }
  }

  const heading = el('h2', '原问与复制');
  heading.id = 'queries';
  main.append(heading);
  for (const [key, query] of Object.entries(queries)) {
    const row = el('article');
    row.className = 'query';
    row.id = queryId(key);
    const header = el('header');
    header.append(el('strong', key + ' · ' + query.title), copyButton(key));
    const pages = el('footer');
    // 同一页多次引用时，只列出首次出现这道题的步骤。
    for (const scene of scenes) {
      const step = scene.cues.findIndex(cue => cue.frame.promptKey === key);
      if (step >= 0) pages.append(link(locator.label(scene.id, step), locator.href(scene.id, step)));
    }
    row.append(header, el('p', query.text), pages);
    main.append(row);
  }
})();
