/* 课件零件库 v0.1 的运行部分：
 * 1. 注入一次手绘抖动滤镜 #p-rough，供零件的边框使用；
 * 2. 标注了 expressive 的页，在阅读模式里显示一行提示，提醒这页等待定制重刷。
 * 零件本身都是 HTML + CSS，不依赖这里的脚本也能显示（只是边框不抖）。 */
(() => {
  if (!document.getElementById('p-rough')) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('width', '0');
    svg.setAttribute('height', '0');
    svg.style.position = 'absolute';
    svg.innerHTML = '<filter id="p-rough" x="-5%" y="-5%" width="110%" height="110%">'
      + '<feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="7"/>'
      + '<feDisplacementMap in="SourceGraphic" scale="3"/></filter>';
    document.body.prepend(svg);
  }
  // data-only="n"：高亮带、括号等只在第 n 步出现；其余步骤与阅读模式隐藏。
  // 正式播放器每次翻页/推进都会派发 lesson-position（shared/app.js）。
  const applyOnly = (current, step, mode) => {
    document.querySelectorAll('.scene').forEach((section, index) => {
      section.querySelectorAll('[data-only]').forEach(el => {
        el.classList.toggle('p-only-off', !(mode === 'slides' && index === current && Number(el.dataset.only) === step));
      });
    });
  };
  document.addEventListener('lesson-position', event => applyOnly(event.detail.current, event.detail.step, event.detail.mode));
  // 本脚本在播放器之后加载，首次派发可能已错过：按当前画面补算一次。
  const scenes = [...document.querySelectorAll('.scene')];
  const visible = scenes.findIndex(s => !s.hidden);
  if (visible >= 0) applyOnly(visible, Number(new URLSearchParams(location.search).get('step')) || 0, document.body.dataset.mode);
  // 终端块 .p-term[data-copy]：右上角加复制按钮，复制属性里的原始命令（不含提示符 $ 与画面换行）。
  const addCopy = () => document.querySelectorAll('.p-term[data-copy]').forEach(term => {
    if (term.querySelector('.p-term-copy')) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'p-term-copy';
    button.textContent = '复制';
    button.setAttribute('aria-label', '复制命令');
    button.addEventListener('click', async event => {
      event.stopPropagation();
      const text = term.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
      } catch (_) {
        const area = Object.assign(document.createElement('textarea'), { value: text });
        document.body.append(area);
        area.select();
        document.execCommand('copy');
        area.remove();
      }
      button.textContent = '已复制';
      setTimeout(() => { button.textContent = '复制'; }, 1500);
    });
    term.append(button);
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addCopy); else addCopy();
  const lesson = window.lesson;
  if (!lesson) return;
  const mark = () => lesson.scenes.forEach(scene => {
    if (!scene.expressive) return;
    const section = document.getElementById(scene.id);
    if (!section || section.querySelector('.p-expressive-note')) return;
    const note = document.createElement('p');
    note.className = 'p-expressive-note';
    note.textContent = `待定制：${scene.expressive}`;
    section.querySelector('.scene-content')?.append(note);
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mark); else mark();
})();


// 独立材料入口和正文居中分别接入。旧课未标记的页面保持原布局。
(() => {
  function prepareActions(nav) {
    if (nav.querySelector('.slide-materials')) return;
    const actions = nav.querySelectorAll(':is(a,button):not([data-reading-only])');
    if (actions.length < 3) return;
    const menu = document.createElement('details');
    menu.className = 'slide-materials';
    menu.innerHTML = '<summary>材料</summary><div class="slide-material-list"></div>';
    menu.lastElementChild.append(...actions);
    nav.append(menu);
  }
  function init() {
    document.querySelectorAll('.slide-actions').forEach(prepareActions);
    alignArtwork();
  }
  function closeMaterials(event) {
    for (const menu of document.querySelectorAll('.slide-materials[open]')) {
      if (event?.type === 'click' && menu.contains(event.target) && !event.target.closest('a,button')) continue;
      menu.open = false;
      if (event?.key === 'Escape' || (event?.type === 'click' && menu.contains(event.target))) {
        menu.querySelector('summary').focus({preventScroll: true});
      }
    }
  }
  // 资料弹窗在 document 捕获阶段接管点击，先收起菜单。
  window.addEventListener('click', closeMaterials, true);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMaterials(event);
  });

  // 独立入口固定在右下角。图内标注、阶段按钮和代码说明随正文一起居中。
  function alignArtwork() {
    const frame = document.querySelector('body[data-mode="slides"] .scene:not([hidden]) [data-center-body]:not([hidden],.step-hidden,.step-past)');
    if (!frame) return;
    frame.style.removeProperty('--art-center');
    const scene = frame.closest('.scene');
    const canvas = scene.getBoundingClientRect();
    const scale = canvas.width / scene.offsetWidth;
    if (!scale) return;
    const bounds = [];
    function measure(node) {
      if (node.matches('defs, title, desc')) return;
      // 嵌套 SVG 用 viewBox 裁切截图，整张原图的尺寸不能计入可见范围。
      if (node.matches('svg')) {
        const m = node.parentNode.getScreenCTM();
        bounds.push(new DOMRect(m.e + node.x.baseVal.value * m.a, m.f + node.y.baseVal.value * m.d,
          node.width.baseVal.value * m.a, node.height.baseVal.value * m.d));
      } else if (node.querySelector('svg')) {
        for (const child of node.children) measure(child);
      } else {
        const rect = node.getBoundingClientRect();
        if (rect.width || rect.height) bounds.push(rect);
      }
    }
    for (const part of frame.children) {
      if (part.matches('.slide-actions') || !part.getClientRects().length) continue;
      const svg = part.matches('svg') ? part : part.querySelector('svg.course-sketch');
      if (svg) {
        for (const child of svg.children) measure(child);
      } else {
        bounds.push(part.getBoundingClientRect());
      }
    }
    if (!bounds.length) return;
    const edge = (key, fn) => fn(...bounds.map(rect => rect[key]));
    const top = scene.querySelector('h2').getBoundingClientRect().bottom;
    const actionsTop = parseFloat(getComputedStyle(scene).getPropertyValue('--actions-top') || '628');
    const bottom = canvas.top + actionsTop * scale;
    const dx = (canvas.left + canvas.right - edge('left', Math.min) - edge('right', Math.max)) / 2;
    const dy = (top + bottom - edge('top', Math.min) - edge('bottom', Math.max)) / 2;
    frame.style.setProperty('--art-center', dx / scale + 'px ' + dy / scale + 'px');
  }
  document.fonts.ready.then(alignArtwork);
  document.addEventListener('lesson-position', () => {
    closeMaterials();
    init();
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
