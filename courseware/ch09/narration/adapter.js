// 第 9 课讲述页适配器：复用第 8 课 narration/viewer.js，将 window.lesson 映射为标准分节视图与可编辑段落。
(() => {
  'use strict';

  const {chapter, section, scenes} = window.lesson;
  const ppt = {section, pages: scenes};
  const locator = createPptLocator(ppt);

  const SECTION_TITLES = {
    '9.1': '9.1 开篇定调与演进框架',
    '9.2': '9.2 工程落地与走到 Goal',
    '9.3': '9.3 下半场：从 Goal 往后看',
    '9.4': '9.4 统一收尾',
  };
  const sectionOf = scene => (scene.code || scene.segment || '').match(/^(\d+\.\d+)/)?.[1] || '9';

  const groupedParts = new Map();
  for (const scene of scenes) {
    const key = sectionOf(scene);
    if (!groupedParts.has(key)) groupedParts.set(key, []);
    groupedParts.get(key).push(scene);
  }

  function makeGroup(scene) {
    const steps = scene.steps?.length ? scene.steps : [scene.title];
    const scripts = scene.script || [];
    const segments = steps.map((stepLabel, step) => {
      const raw = scripts[step] || '';
      const paragraphs = raw ? raw.split('\n\n') : [];
      const blocks = [
        {
          type: 'location',
          kind: 'ppt',
          label: 'PPT',
          text: `${locator.label(scene.id, step)} · ${scene.title}（${stepLabel}）`,
          url: locator.href(scene.id, step),
          linkClass: 'ppt-location',
        },
      ];
      if (step === steps.length - 1 && scene.refs?.length) {
        for (const ref of scene.refs) {
          blocks.push({
            type: 'location',
            kind: 'web',
            label: ref.kind === 'live' ? '原文' : '延伸阅读',
            text: ref.text,
            url: ref.url,
          });
        }
      }
      blocks.push(
        paragraphs.length
          ? {type: 'script', scene: scene.id, step, paragraphs}
          : {type: 'script'}
      );
      return {
        id: `${scene.id}-step-${step + 1}`,
        aliases: step === 0 ? [scene.id] : [],
        blocks,
      };
    });
    return {
      id: `page-${scene.id}`,
      title: `${locator.label(scene.id)} · ${scene.title}`,
      segments,
    };
  }

  window.narrationData = {
    title: '第 9 课 · 逐字稿',
    ppt,
    pptPlan: {
      pages: scenes.map(scene => ({
        id: scene.id,
        position: `${locator.label(scene.id)} · ${scene.title}`,
        content: scene.lead || scene.title,
        progression: (scene.steps || []).join(' → '),
      })),
    },
    parts: Array.from(groupedParts, ([key, pages]) => ({
      id: `section-${key}`,
      title: SECTION_TITLES[key] || key,
      groups: pages.map(makeGroup),
    })),
  };

  const editorUrl = new URL('../../shared/script-editor.js', document.currentScript?.src || location.href).href;

  window.narrationAdapters = {
    renderScript(owner, block) {
      if (!block.paragraphs) return;
      const wrap = document.createElement('div');
      block.paragraphs.forEach((text, part) => {
        const paragraph = document.createElement('p');
        paragraph.className = 'narration';
        paragraph.textContent = text;
        Object.assign(paragraph.dataset, {scene: block.scene, step: block.step, part});
        const itemWrap = document.createElement('div');
        itemWrap.className = 'source-paragraph';
        itemWrap.append(paragraph);
        wrap.append(itemWrap);
      });
      return wrap;
    },
    async enableEditing(article) {
      const editor = await import(editorUrl);
      await editor.enableScriptEditing(article);
    },
  };
})();
