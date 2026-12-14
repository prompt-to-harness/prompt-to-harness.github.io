// 沿用第 7 课讲述页的定位、目录与画面预览，稿件仍写回本课 script.json。
(() => {
  const {section, scenes, sections} = window.lesson;
  const ppt = {section, pages: scenes};
  const locator = createPptLocator(ppt);
  function group(scene) {
    const segments = scene.cues.map(({id, place, action, paragraphs, source, prompt, url}, step) => ({
      id,
      blocks: [
        {type: 'location', text: place, ppt: {id: scene.id, step}},
        {type: 'operation', text: action},
        ...(source ? [{type: 'materials', items: [
          {label: source.title, url, purpose: source.url ? source.task : '待补 · ' + source.task},
        ]}] : []),
        ...(prompt ? [{type: 'prompt', label: 'Prompt', text: prompt}] : []),
        {type: 'script', scene: scene.id, step, paragraphs},
        {type: 'preview', label: '对照当前 PPT', url: locator.href(scene.id, step)},
      ],
    }));
    return {id: scene.id, title: scene.title, segments};
  }
  window.narrationData = {
    title: '第 8 课 · 逐字稿',
    ppt,
    pptPlan: {
      status: '点击页码进入对应画面。未接入的页面只标注需要补充的内容。预演时按操作提示讲解，再返回原步骤。是否展开改动与复测取决于证据。',
      pages: scenes.map(scene => ({
        id: scene.id, frames: scene.segment.split(' ')[0] + ' · ' + scene.title, content: scene.lead,
        progression: scene.steps.join(' → '),
      })),
    },
    parts: Array.from(sections, ([title, pages]) => ({
      id: 'section-' + title.split(' ')[0], title, groups: pages.map(group),
    })),
  };
  window.narrationAdapters = {
    renderScript(owner, block) {
      if (!block.paragraphs) return;
      const wrap = document.createElement('div');
      block.paragraphs.forEach((text, index) => {
        const paragraph = document.createElement('p');
        paragraph.className = 'narration';
        paragraph.textContent = text;
        // 第 0 段为操作提示，编辑正文时保留该段。
        Object.assign(paragraph.dataset, {scene: block.scene, step: block.step, part: index + 1});
        wrap.append(paragraph);
      });
      return wrap;
    },
    async enableEditing(article) {
      const editor = await import('../../shared/script-editor.js');
      await editor.enableScriptEditing(article, {commentsEnabled: false});
    },
  };
})();
