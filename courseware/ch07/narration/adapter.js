/* One source node per paragraph. Navigation never reconstructs edited nodes. */
(() => {
  const nodes = new Map();
  for (const [ref, source] of Object.entries(window.ch07Sources)) {
    const p = document.createElement('p');
    p.id = ref; p.className = 'narration'; p.dataset.sourceRef = ref;
    p.textContent = source.text;
    if (source.frozen) {
      p.dataset.frozen = 'true';
      p.title = '本节逐字稿已冻结（只读）';
    }
    const wrap = document.createElement('div'); wrap.className = 'source-paragraph'; wrap.append(p);
    nodes.set(ref, wrap);
  }
  window.narrationAdapters = {
    renderScript(owner, block) {
      if (!block.refs) return nodes.get(block.ref);
      const group = document.createElement('div');
      for (const ref of block.refs) group.append(nodes.get(ref));
      return group;
    },
    enableEditing(article) {
      // 直接复用第三章等正式课的共享保存与冲突合并逻辑
      import('/courseware/shared/script-editor.js')
        .then(module => module.enableScriptEditing(article, { commentsEnabled: false }));
    }
  };
})();
