// 演示页、逐字稿与清单共用同一份分镜表。终端入口按分镜定位，按内容源编号复用。
(() => {
  const {scenes, sections, section, pptCodes} = window.lesson;
  const locator = createPptLocator({section, pages: scenes, codes: pptCodes});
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
  const legacy = entries.find(({cue}) => cue.frame.legacyCue === params.get('cue'));
  if (legacy) params.set('cue', legacy.cue.id);
  const design = entries.find(({scene, cue}) => scene.layout === 'harness-design' && cue.id === params.get('cue'));
  if (design && !params.has('story')) {
    location.replace(locator.href(design.scene.id, design.step));
    return;
  }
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
  function promptDetailsByKey(key) {
    if (!key || !queries[key]) return null;
    const details = el('details');
    details.append(el('summary', '查看原问 · ' + key), el('p', queries[key].text), copyButton(key));
    return details;
  }

  const board = window.ch08Storyboard || {};
  const materialRows = sectionId => (board[sectionId] || []).filter(row => row.screenType !== 'ppt');
  // 分镜描述正式录制的目标。仅有预演页时，用登记的可用范围说明当前能做什么。
  function previewSource(item) {
    return item.sources.map(src => window.lessonSources[src.id]).find(source => source?.previewLabel);
  }
  function terminalLink(item, src) {
    const href = 'materials.html?' + new URLSearchParams({story: item.id, src: src.id});
    return link(`${src.id}（${src.label}）`, href);
  }
  function copyTextButton(label, text) {
    const button = el('button', label);
    button.type = 'button';
    button.className = 'stage-copy cmd-copy';
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const input = el('textarea');
        input.className = 'copy-buffer';
        input.value = text;
        document.body.append(input);
        input.select();
        try { document.execCommand('copy'); } finally { input.remove(); }
      }
      button.textContent = '已复制';
      setTimeout(() => { button.textContent = label; }, 1700);
    });
    return button;
  }
  // 兼容从原 PPT 步骤地址进入的书签。
  const storyId = params.get('story') || entries.find(({cue}) => cue.id === params.get('cue'))?.cue.frame.webStory;
  if (storyId && /^8\.[1-4]-\d+$/.test(storyId)) {
    const sectionId = storyId.split('-')[0];
    const items = materialRows(sectionId);
    const item = items.find(row => row.id === storyId);
    if (item) {
      const idx = items.indexOf(item);
      const rows = board[sectionId];
      const prev = items[idx - 1];
      const next = sectionId === '8.3' && rows[rows.indexOf(item)+1]?.screenType === 'ppt'
        ? null : items[idx + 1];
      const resume = rows.slice(rows.indexOf(item) + 1).find(row => row.screenType === 'ppt');
      const resumeLabel = sectionId === '8.3' && resume
        ? '返回 PPT · ' + resume.theme
        : sectionId === '8.2' ? '返回 PPT · 走向产品' : '返回 PPT · 归纳分工';
      const focusSrc = item.sources.find(src => src.id === params.get('src'))?.id;
      const sources = window.lessonSources || {};
      document.title = `${item.id} · ${item.theme} · 第 8 课`;
      const nav = document.querySelector('nav');
      nav.querySelector('a[href="speaker.html"]').href = 'speaker.html#' + item.id;
      nav.querySelector('a[href="materials.html"]').hash = 'section-' + sectionId;
      if (sectionId === '8.3' && next) {
        nav.append(link('下一分镜 · ' + next.id, 'materials.html?story=' + next.id));
      } else if (resume) nav.append(link(resumeLabel, locator.href(resume.pptId, 0)));

      main.className = 'station';
      main.append(
        el('small', `${item.id} · ${item.segment}${focusSrc ? `　当前源：${focusSrc}` : ''}`),
        el('h1', item.theme)
      );

      if (item.screenType === 'terminal' && !item.sources.some(src => sources[src.id]?.url)) {
        const notice = el('p', '在仓库根目录运行下列命令，并打开 Inspect View 查看每轮模型输入、工具调用与返回。');
        notice.id = 'terminal-state';
        notice.setAttribute('role', 'status');
        main.append(notice);
      }
      // 现场录制从已启动的产品页开始，让讲师直接复制原问。
      const liveD15 = item.id === '8.3-13';
      if (liveD15) {
        const question = el('div');
        question.className = 'instruction';
        const body = el('div');
        body.append(el('p', queries[item.promptKey].text), copyButton(item.promptKey));
        question.append(el('strong', item.promptKey + ' 原问'), body);
        main.append(question);
      }
      const srcWrap = el('div');
      srcWrap.className = 'instruction';
      srcWrap.append(el('strong', '对应内容源'));
      const sourceList = el('div');
      for (const src of item.sources) {
        const reg = sources[src.id];
        const line = el('p');
        if (item.screenType === 'terminal' || reg?.commands) {
          const name = src.id + ' · ' + src.label;
          const target = src.url || reg.url;
          if (target) {
            const a = link(name + ' ↗', target);
            a.target = '_blank';
            a.rel = 'noopener';
            line.append(a);
          } else line.append(el('span', name + (reg.localOnly ? '（本机启动）' : '')));
          line.append(el('small', reg.need));
          if (reg.commands?.length) {
            for (const cmd of reg.commands) {
              const row = document.createElement('div');
              row.className = 'cmd-box';
              const pre = el('pre', cmd);
              row.append(pre, copyTextButton('复制命令', cmd));
              line.append(row);
            }
          }
          line.className = 'terminal-source';
          if (src.id === focusSrc) line.setAttribute('aria-current', 'true');
        } else if (reg?.url) {
          const a = link(`${src.id} · ${reg.previewLabel || src.label} ↗`, src.url || reg.url);
          a.target = '_blank';
          a.rel = 'noopener';
          line.append(a, el('small', reg.previewLabel ? '　只读' : '　已接入'));
        } else if (reg?.localOnly) {
          line.append(el('span', `${src.id} · ${reg.previewLabel || src.label}`), el('small', '　仅限讲师机'));
        } else {
          line.append(el('span', `${src.id} · ${src.label}`), el('small', `　待补（${reg?.need || '等产品确定后接入'}）`));
        }
        sourceList.append(line);
      }
      srcWrap.append(sourceList);
      main.append(srcWrap);

      const mkBlock = (label, content) => {
        const box = el('div');
        box.className = 'instruction';
        box.append(el('strong', label), typeof content === 'string' ? el('p', content) : content);
        return box;
      };
      const preview = previewSource(item);
      main.append(mkBlock(preview ? '录制目标' : '本步讲什么', item.points));
      const terminal = item.screenType === 'terminal';
      if (item.supplement && !item.shots) main.append(mkBlock(terminal || sectionId === '8.3' ? '补充说明' : '补充说明（完整逻辑）', item.supplement));
      const status = preview?.need || item.status;
      if (status && !item.shots) main.append(mkBlock('当前状态', status));
      if (item.action) main.append(mkBlock('操作提示', item.action));

      const promptBox = promptDetailsByKey(item.promptKey);
      if (item.shots) {
        // 镜头只标记段落起点。逐字稿页保存后，这里始终使用同一份口播。
        if (promptBox) main.append(promptBox);
        item.shots.forEach(({title, frame, start}, i) => {
          const shot = el('section');
          shot.className = 'shot';
          shot.id = 'shot-' + (i + 1);
          const heading = el('h2', title);
          heading.prepend(el('small', '镜头 ' + (i + 1)));
          const voice = el('div');
          const end = item.shots[i + 1]?.start;
          for (const line of item.paragraphs.slice(start, end)) voice.append(el('p', line));
          shot.append(heading, mkBlock('画面与操作', frame), mkBlock('口播', voice));
          main.append(shot);
        });
        main.append(mkBlock('停点', item.status), mkBlock('讲师提示', item.supplement));
      }

      const controls = el('footer');
      if (prev) controls.append(link(`← 上一分镜 · ${prev.id}`, `materials.html?story=${encodeURIComponent(prev.id)}`));
      if (next) controls.append(link(`下一分镜 · ${next.id} ${next.theme} →`, `materials.html?story=${encodeURIComponent(next.id)}`));
      if (resume && (sectionId !== '8.3' || !next)) controls.append(link(`${resumeLabel}（${locator.label(resume.pptId) || resume.pptId}）`, locator.href(resume.pptId, 0)));
      main.append(controls);

      if (promptBox && !item.shots && !liveD15) main.append(promptBox);
      if (item.paragraphs?.length && !item.shots) {
        const details = el('details');
        details.append(el('summary', '本步口播参考'));
        item.paragraphs.forEach(p => details.append(el('p', p)));
        main.append(details);
      }
      return;
    }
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
    el('p','按讲述顺序登记。8.2 查看最小循环，8.3 先用 Kimi high 在网页跑 D15，再逐轮回放 MiniMax 第三次实测。点击画面名称打开素材，点击镜号查看操作和口播。'));
  for (const [label, pages] of sections) {
    const title = el('h2', label);
    const secNum = label.split(' ')[0];
    title.id = 'section-' + secNum;
    main.append(title);
    if (board[secNum]?.length) {
      const sources = window.lessonSources || {};
      for (const item of secNum === '8.3' ? board[secNum] : materialRows(secNum)) {
        if (item.screenType === 'ppt') {
          const scene = pages.find(page => page.id === item.pptId);
          const card = el('article');
          const header = el('header');
          const page = locator.href(scene.id, 0);
          header.append(link(item.id + ' · ' + item.theme, page), el('small', item.segment),
            link(item.sources[0].id, page));
          for (const frame of scene.frames.flatMap(frame => [frame, ...(frame.links || [])])) {
            if (!frame.href) continue;
            const a = link(frame.linkLabel + ' ↗', frame.href);
            a.target = '_blank';
            a.rel = 'noopener';
            header.append(a);
          }
          header.append(link('逐字稿', 'speaker.html#' + item.id));
          card.append(header, el('p', item.points));
          const ops = el('details');
          ops.append(el('summary', '操作与定位 · ' + scene.cues.length + ' 步'));
          scene.cues.forEach(({action, place}, i) => {
            const line = el('p');
            line.append(link(place, locator.href(scene.id, i)), '　' + action);
            ops.append(line);
          });
          card.append(ops);
          main.append(card);
          continue;
        }
        const row = document.createElement('article');
        if (item.screenType === 'terminal') row.className = 'terminal-item';
        const heading = document.createElement('header');
        heading.append(
          link(`${item.id} · ${item.theme}`, `materials.html?story=${encodeURIComponent(item.id)}`),
          el('small', item.segment)
        );
        for (const src of item.sources) {
          const reg = sources[src.id];
          if (item.screenType === 'terminal' && !reg?.url) {
            heading.append(terminalLink(item, src));
          } else if (reg?.url) {
            const name = reg.previewLabel || (secNum === '8.3' ? src.label : '');
            const target = reg.localOnly && reg.commands ? `materials.html?story=${item.id}&src=${src.id}` : src.url || reg.url;
            const a = link(src.id + (name ? '（' + name + '）' : '') + ' ↗', target);
            a.target = '_blank';
            a.rel = 'noopener';
            heading.append(a);
          } else {
            const label = reg?.localOnly ? '说明' : '待补';
            heading.append(link(`${src.id}（${label}）`, `materials.html?story=${encodeURIComponent(item.id)}&src=${encodeURIComponent(src.id)}`));
          }
        }
        heading.append(link('逐字稿', 'speaker.html#' + item.id));
        if (item.promptKey) heading.append(link(item.promptKey + ' 原问', '#' + queryId(item.promptKey)));
        row.append(heading, el('p', previewSource(item) ? item.action : `${item.points}　[${item.status}]`));
        main.append(row);
      }
      continue;
    }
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
    for (const story of [...materialRows('8.2'), ...materialRows('8.3')]) {
      if (story.promptKey === key) pages.append(link(story.id + ' · ' + story.theme, 'materials.html?story=' + story.id));
    }
    row.append(header, el('p', query.text), pages);
    main.append(row);
  }
})();
