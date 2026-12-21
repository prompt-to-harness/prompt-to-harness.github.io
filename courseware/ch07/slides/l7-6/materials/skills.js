/* 课内示意只在本地变化。翻到相应步骤时恢复讲解稿描述的状态。 */
(() => {
  if (!window.lesson.scenes.some(scene => scene.id === 'P6-pplay')) return;
  const presets = [[12, 12], [28, 20], [28, 12]];
  function draw(play, values) {
    const pad = play.querySelector('[data-size="pad"]');
    const radius = play.querySelector('[data-size="radius"]');
    if (values) [pad.value, radius.value] = values;
    for (const slider of [pad, radius]) {
      slider.nextElementSibling.textContent = slider.value + ' px';
    }
    const card = play.querySelector('.sk-event');
    card.style.padding = pad.value + 'px';
    card.style.borderRadius = radius.value + 'px';
    const edits = [];
    if (pad.value !== pad.defaultValue) edits.push('将四周内边距设为 ' + pad.value + 'px');
    if (radius.value !== radius.defaultValue) edits.push('将圆角半径设为 ' + radius.value + 'px');
    play.querySelector('.sk-output span').textContent = edits.length
      ? '请修改观星夜报名卡片，' + edits.join('，') + '。' : '观星夜报名卡片保持默认样式。';
    const copy = play.querySelector('[data-prompt-copy]');
    copy.disabled = !edits.length;
    copy.textContent = '复制';
    play.querySelectorAll('[data-preset]').forEach(button => {
      const [p, r] = presets[button.dataset.preset];
      button.setAttribute('aria-pressed', pad.valueAsNumber === p && radius.valueAsNumber === r);
    });
  }

  function setBranch(grill, branch) {
    grill.querySelectorAll('[data-branch]').forEach(button =>
      button.setAttribute('aria-pressed', button.dataset.branch === branch));
    grill.querySelectorAll('[data-answer]').forEach(answer =>
      answer.hidden = answer.dataset.answer !== branch);
  }

  function setView(design, step) {
    const buttons = design.querySelectorAll('[data-view]');
    const view = buttons[step].dataset.view;
    buttons.forEach((button, index) => button.setAttribute('aria-pressed', index === step));
    const panel = view === 'skills' ? 'skills' : 'samples';
    design.querySelectorAll('[data-panel]').forEach(item => item.hidden = item.dataset.panel !== panel);
    design.querySelectorAll('.sk-cover').forEach(cover => cover.hidden = view !== 'cover');
    design.querySelectorAll('.sk-info').forEach(info => info.hidden = view !== 'info');
  }

  function setPlayView(play, recommendations) {
    const view = recommendations ? 'skills' : 'playground';
    play.querySelectorAll('[data-view]').forEach(button =>
      button.setAttribute('aria-pressed', button.dataset.view === view));
    play.querySelectorAll('[data-panel]').forEach(item => item.hidden = item.dataset.panel !== view);
  }

  function setGrillView(shell, recommendations) {
    const view = recommendations ? 'recommend' : 'demo';
    shell.querySelectorAll('[data-grill-view]').forEach(button =>
      button.setAttribute('aria-pressed', button.dataset.grillView === view));
    shell.querySelectorAll('[data-grill-label]').forEach(label =>
      label.hidden = label.dataset.grillLabel !== view);
    shell.querySelectorAll('[data-grill-panel]').forEach(panel =>
      panel.hidden = panel.dataset.grillPanel !== view);
  }

  function goToStep(step) {
    const url = new URL(location.href);
    url.searchParams.set('step', step);
    history.replaceState(null, '', url);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  }

  // 示例占前几步，推荐占最后一步。点回示例时回到上次查看的那一步。
  function bindDemoTabs(root, setPanel) {
    const scene = root.closest('.scene');
    const last = window.lesson.scenes[scene.dataset.index].steps.length - 1;
    root.querySelectorAll('.sk-tabs button').forEach((button, index) => {
      button.addEventListener('click', () => {
        if (button.getAttribute('aria-pressed') === 'true') return;
        const recommendations = index === 1;
        if (document.body.dataset.mode !== 'slides') return setPanel(root, recommendations);
        goToStep(recommendations ? last : (root.dataset.demoStep ?? 0));
      });
    });
  }

  document.addEventListener('lesson-position', ({detail: {current, step, mode}}) => {
    if (mode !== 'slides') return;
    const page = window.lesson.scenes[current];
    const scene = document.getElementById(page.id);
    const recommendations = step === page.steps.length - 1;
    const play = scene.querySelector('.sk-play');
    if (play) {
      setPlayView(play, recommendations);
      if (!recommendations) {
        play.dataset.demoStep = step;
        draw(play, presets[step]);
      }
    }
    const design = scene.querySelector('.sk-design');
    if (design) setView(design, step);
    const grillShell = scene.querySelector('.sk-grill-shell');
    if (grillShell) {
      setGrillView(grillShell, recommendations);
      if (!recommendations) grillShell.dataset.demoStep = step;
      if (!step) setBranch(grillShell, 'confirm');
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
    // 学员在第一次看到案例时就能知道 Skill 名称，开场提问仍在第二步揭晓。
    document.querySelectorAll('.chapter-p6:not(#P6-pown) .p-refs[data-reveal]').forEach(row => {
      row.removeAttribute('data-reveal');
      row.removeAttribute('inert');
      row.removeAttribute('aria-hidden');
      row.classList.remove('step-hidden', 'step-past');
    });
    const play = document.querySelector('.sk-play');
    const grill = document.querySelector('.sk-grill');
    const grillShell = document.querySelector('.sk-grill-shell');
    const design = document.querySelector('.sk-design');
    bindDemoTabs(play, setPlayView);
    bindDemoTabs(grillShell, setGrillView);
    if (!play.querySelector('.sk-output span').textContent) draw(play, presets[0]);
    if (!design.querySelector('[data-view][aria-pressed]')) setView(design, 0);
    play.addEventListener('input', () => draw(play));
    play.querySelectorAll('[data-preset]').forEach(button => button.addEventListener('click', () => {
      const preset = button.dataset.preset;
      draw(play, preset === '2' ? [play.querySelector('[data-size="pad"]').value, 12] : presets[preset]);
    }));
    play.querySelector('[data-prompt-copy]').addEventListener('click', async event => {
      const button = event.currentTarget;
      const sentence = play.querySelector('.sk-output span');
      try {
        await navigator.clipboard.writeText(sentence.textContent);
        button.textContent = '已复制';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(sentence);
        window.getSelection().removeAllRanges();
        window.getSelection().addRange(range);
        button.textContent = '请手动复制';
      }
    });
    grill.querySelectorAll('[data-branch]').forEach(button => button.addEventListener('click', () => {
      setBranch(grill, button.dataset.branch);
      if (grill.querySelector('.sk-next').classList.contains('step-hidden')) {
        document.querySelector('#next').click();
      }
    }));
    // 按钮顺序对应演示步骤。演示时让播放器同步页码和进度，阅读时只切换本页内容。
    design.querySelectorAll('[data-view]').forEach((button, step) => button.addEventListener('click', () => {
      if (document.body.dataset.mode !== 'slides') return setView(design, step);
      goToStep(step);
    }));
    design.querySelectorAll('[data-style]').forEach(button => button.addEventListener('click', () => {
      design.querySelectorAll('[data-style]').forEach(option => option.setAttribute('aria-pressed', option === button));
    }));
  });
})();
