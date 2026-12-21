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

  function setView(design, view) {
    design.querySelectorAll('[data-view]').forEach(button =>
      button.setAttribute('aria-pressed', button.dataset.view === view));
    design.querySelectorAll('.sk-cover').forEach(cover => cover.hidden = view !== 'cover');
    design.querySelectorAll('.sk-info').forEach(info => info.hidden = view !== 'info');
  }

  document.addEventListener('lesson-position', ({detail: {current, step, mode}}) => {
    const scene = document.getElementById(window.lesson.scenes[current].id);
    if (mode !== 'slides') return;
    const play = scene.querySelector('.sk-play');
    if (play) draw(play, presets[step]);
    const design = scene.querySelector('.sk-design');
    if (design) setView(design, step ? 'info' : 'cover');
    const grill = scene.querySelector('.sk-grill');
    if (grill && !step) setBranch(grill, 'confirm');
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
    const design = document.querySelector('.sk-design');
    if (!play.querySelector('.sk-output span').textContent) draw(play, presets[0]);
    if (!design.querySelector('[data-view][aria-pressed]')) setView(design, 'cover');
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
    design.querySelectorAll('[data-view]').forEach(button =>
      button.addEventListener('click', () => setView(design, button.dataset.view)));
    design.querySelectorAll('[data-style]').forEach(button => button.addEventListener('click', () => {
      design.querySelectorAll('[data-style]').forEach(option => option.setAttribute('aria-pressed', option === button));
    }));
  });
})();
