// 第 9 课播放器联动：底部章节进度条、逐字稿锚点同步、页码显示与一手截图点击放大
(() => {
  'use strict';

  const {scenes, segments} = window.lesson;
  const locator = createPptLocator({
    section: window.lesson.section,
    pages: scenes,
  });

  // 按小节（9.1 / 9.2 / 9.3 ...）分组，底部进度条仅显示当前小节内部的子段，避免全章挤满截断
  const sectionOf = scene => (scene.code || scene.segment || '').match(/^(\d+\.\d+)/)?.[1] || scene.segment;
  const shortLabelOf = label => label.replace(/^\d+\.\d+\s*/, '');

  const sectionStarts = new Map();
  const sectionTopics = new Map();
  scenes.forEach((scene, index) => {
    const sec = sectionOf(scene);
    if (!sectionStarts.has(sec)) {
      sectionStarts.set(sec, index);
      sectionTopics.set(sec, []);
    }
    const topics = sectionTopics.get(sec);
    const count = Math.max(1, scene.steps?.length || 1);
    const prev = topics[topics.length - 1];
    if (prev && prev.label === scene.segment) {
      prev.total += count;
    } else {
      topics.push({
        label: scene.segment,
        shortLabel: shortLabelOf(scene.segment),
        total: count,
      });
    }
  });
  const sectionKeys = [...sectionStarts.keys()];

  function updateSectionButtons(scene, mode) {
    const secIndex = sectionKeys.indexOf(sectionOf(scene));
    for (const [direction, offset] of [['previous', -1], ['next', 1]]) {
      if (mode === 'slides') {
        const stepBtn = document.getElementById(direction);
        if (stepBtn) {
          delete stepBtn.dataset.skipTo;
          stepBtn.removeAttribute('title');
        }
      }
      const btn = document.getElementById(direction + (mode === 'slides' ? '-lesson' : ''));
      if (!btn) continue;
      const targetSec = sectionKeys[secIndex + offset];
      btn.disabled = !targetSec;
      if (targetSec) {
        btn.dataset.skipTo = scenes[sectionStarts.get(targetSec)].id;
        btn.title = targetSec;
      } else {
        delete btn.dataset.skipTo;
        btn.removeAttribute('title');
      }
    }
  }

  document.addEventListener('click', event => {
    const skip = event.target.closest?.('[data-skip-to]');
    if (!skip || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = document.querySelector(`#scene-nav a[href="#${skip.dataset.skipTo}"]`);
    if (link) {
      event.preventDefault();
      link.click();
    }
  });

  let lastPosition = null;

  function updateProgress({current, step, mode}) {
    if (mode !== 'slides') return;
    const scene = scenes[current];
    const bar = document.getElementById(scene.id)?.querySelector(':scope > .segment-bar');
    if (!bar) return;

    const sec = sectionOf(scene);
    const startIndex = sectionStarts.get(sec) ?? 0;
    const elapsed = new Map();
    for (let i = startIndex; i <= current; i++) {
      const s = scenes[i];
      const done = i === current ? step + 1 : Math.max(1, s.steps?.length || 1);
      elapsed.set(s.segment, (elapsed.get(s.segment) || 0) + done);
    }

    const topicList = sectionTopics.get(sec) || [];
    const nodes = topicList.map(({label, shortLabel, total}) => {
      const topic = document.createElement('div');
      topic.className = 'section-topic';
      topic.style.flex = total;
      if (label === scene.segment) topic.setAttribute('aria-current', 'step');

      const name = document.createElement('span');
      name.textContent = shortLabel;
      name.title = label;

      const track = document.createElement('div');
      track.className = 'section-topic-track';
      track.setAttribute('role', 'progressbar');
      track.setAttribute('aria-label', label);
      const percent = Math.min(100, ((elapsed.get(label) || 0) / total) * 100);
      track.setAttribute('aria-valuenow', String(Math.round(percent)));

      const fill = document.createElement('div');
      fill.className = 'section-topic-fill';
      fill.style.width = `${percent}%`;
      track.append(fill);

      topic.append(name, track);
      return topic;
    });
    bar.replaceChildren(...nodes);
  }

  // 点击页面内一手参考资料截图，全屏弹窗放大查看原图
  function ensureLightbox() {
    let dialog = document.querySelector('dialog.ch09-lightbox');
    if (dialog) return dialog;
    dialog = document.createElement('dialog');
    dialog.className = 'ch09-lightbox';
    dialog.innerHTML = `
      <div class="ch09-lightbox-head">
        <span class="ch09-lb-title"></span>
        <a class="ch09-lb-link" target="_blank" rel="noopener">打开一手原文 ↗</a>
        <button type="button" class="ch09-lb-close">关闭</button>
      </div>
      <div class="ch09-lightbox-body"><img alt=""/></div>`;
    dialog.querySelector('.ch09-lb-close').addEventListener('click', () => dialog.close());
    dialog.querySelector('img').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
    document.body.append(dialog);
    return dialog;
  }

  document.addEventListener('click', event => {
    const shot = event.target.closest?.('.ch09-shot[data-shot]');
    if (!shot) return;
    event.preventDefault();
    const dialog = ensureLightbox();
    dialog.querySelector('.ch09-lb-title').textContent = shot.dataset.caption || '';
    const link = dialog.querySelector('.ch09-lb-link');
    if (shot.dataset.href) {
      link.href = shot.dataset.href;
      link.hidden = false;
    } else {
      link.hidden = true;
    }
    const img = dialog.querySelector('img');
    img.src = shot.dataset.shot;
    img.alt = shot.dataset.caption || '';
    dialog.showModal();
  });

  document.addEventListener('DOMContentLoaded', () => {
    if (lastPosition) {
      updateProgress(lastPosition);
      updateSectionButtons(scenes[lastPosition.current], lastPosition.mode);
    }
  }, {once: true});

  document.addEventListener('lesson-position', ({detail}) => {
    lastPosition = detail;
    updateProgress(detail);
    const {current, step, mode} = detail;
    const scene = scenes[current];
    updateSectionButtons(scene, mode);
    const displayStep = mode === 'slides' ? step : undefined;

    const badge = document.querySelector('#page-badge');
    const locLabel = locator.label(scene.id, displayStep);
    if (badge && locLabel) badge.textContent = locLabel;

    const pos = document.querySelector('#position');
    if (pos) pos.textContent = locLabel ? `${locLabel} · ${scene.title}` : scene.title;

    const scriptLink = document.querySelector('.script-link');
    if (scriptLink) scriptLink.hash = `${scene.id}-step-${step + 1}`;
  });
})();
