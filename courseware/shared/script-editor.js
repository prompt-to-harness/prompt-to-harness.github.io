// Shared editor: source coordinates stay on the original paragraph nodes.
export async function enableScriptEditing(root, {commentsEnabled = true, renderParagraph, sourceInstance} = {}) {
  const commentsModule = new URL('speaker-comments.js', import.meta.url);
  // 只有 tools/serve-courseware.py 提供写入，预览与离线页面保持只读。
  async function enableEditing() {
    if (!['localhost', '127.0.0.1'].includes(location.hostname)) {
      if (location.protocol !== 'file:') enableReader();
      return;
    }
    let server = false, comments = false;
    try {
      const ping = await fetch('/__script/ping', { cache: 'no-store' });
      server = ping.ok;
      if (server) { const info = await ping.json(); server = info.ok === true; comments = info.comments === true; }
    } catch { /* 不是通过服务打开的 */ }
    if (!server) {
      if (['localhost', '127.0.0.1'].includes(location.hostname)) addBanner('当前是只读页面。要改口播，运行 sh tools/edit-courseware.sh，从打开的浏览器进入逐字稿页。');
      return;
    }
    makeEditable(async ({ ref, version, intro, scene, screen, step, part, old, text, onDraft, onLatest, strict = false }) => {
      while (true) {
        const body = version ? {ref, version, old, new: text} : ref
          ? { chapter7: true, ref, old, new: text }
          : { page: location.pathname, intro, scene, screen, step, part, old, new: text };
        const response = await fetch('/__script/edit', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(body),
        });
        const result = await response.json();
        if (response.status === 409 && typeof result.current === 'string') {
          if (version) {
            if (!result.version) throw new Error('缺少最新段落版本，请刷新后核对');
            onLatest(result.current, result.version);
            version = result.version;
          }
          if (strict) throw new Error('源文件已在别处修改，未执行撤销或重做；请刷新后核对');
          const merged = await resolveConflict(result.current, text, onDraft);
          if (merged.cancelled) {
            const error = new Error('暂未保存，草稿已保留，可再次编辑后保存');
            error.draft = merged.text;
            throw error;
          }
          old = result.current;
          text = merged.text;
          continue; // 再次比较最新值；对照期间发生的更新也不能被覆盖。
        }
        if (!response.ok) throw new Error(result.error);
        if (version && !result.version) throw new Error('未收到保存后的段落版本，请刷新后核对');
        return { text: result.text, before: old, previous: version, version: result.version, note: `已写回 ${result.source}` };
      }
    }, '逐字稿可点击修改。Shift+Enter 换行，Enter 或点别处自动保存，Esc 撤销当前修改。');
    if (comments && commentsEnabled) {
      try { (await import(commentsModule.href)).enableComments(root); }
      catch { addBanner('评论功能加载失败，请刷新页面重试。'); }
    } else if (commentsEnabled) {
      addBanner('如需选中文字评论，请重启课件预览服务后刷新页面。');
    }
  }

  // 经局域网在 Pad / 手机上照稿录制：服务端对非本机只读，这里调整整页字号并给一组 A−/A+，字号记在这台设备上。
  // 档位覆盖手机横屏（0.45–0.85）到 Pad 远距离照稿（到 2.1）；没记过字号时，短边小于 600px 的设备（手机）从 0.65 起，其余从 1.4 起。
  function enableReader() {
    const KEY = 'speaker-reader-scale-v2';
    const STEPS = [0.45, 0.55, 0.65, 0.75, 0.85, 1, 1.2, 1.4, 1.6, 1.8, 2.1];
    let index = Math.min(screen.width, screen.height) < 600 ? 2 : 7;
    try {
      const stored = Number(localStorage.getItem(KEY));
      if (stored) index = STEPS.reduce((best, step, i) => Math.abs(step - stored) < Math.abs(STEPS[best] - stored) ? i : best, 0);
    } catch { /* 隐私模式下读不到就用默认 */ }
    document.body.classList.add('script-reader');
    const stylesheet = document.createElement('link');
    stylesheet.rel = 'stylesheet';
    stylesheet.href = new URL('speaker-reader.css', import.meta.url);
    document.head.append(stylesheet);
    const apply = () => {
      const scale = STEPS[index];
      document.documentElement.style.setProperty('--reader-scale', scale);
      try { localStorage.setItem(KEY, scale); } catch { /* 记不住也不影响阅读 */ }
    };
    const bar = document.createElement('div');
    bar.className = 'reader-size'; bar.setAttribute('aria-label', '阅读设置');
    const sidebar = document.querySelector('#script > aside, main > aside');
    if (sidebar && !sidebar.parentElement.querySelector('.discussion-restore')) {
      const layout = sidebar.parentElement;
      const toggle = document.createElement('button');
      sidebar.id ||= 'reader-directory';
      toggle.type = 'button';
      toggle.setAttribute('aria-controls', sidebar.id);
      const updateDirectory = collapsed => {
        layout.classList.toggle('reader-directory-collapsed', collapsed);
        toggle.setAttribute('aria-expanded', String(!collapsed));
        toggle.textContent = collapsed ? '展开目录' : '收起目录';
      };
      toggle.addEventListener('click', () => updateDirectory(!layout.classList.contains('reader-directory-collapsed')));
      updateDirectory(false);
      bar.append(toggle);
    }
    [['A−', -1], ['A+', 1]].forEach(([label, delta]) => {
      const button = document.createElement('button');
      button.type = 'button'; button.textContent = label;
      button.addEventListener('click', () => { index = Math.min(Math.max(index + delta, 0), STEPS.length - 1); apply(); });
      bar.append(button);
    });
    document.body.append(bar);
    apply();
  }

  function addBanner(text) {
    const banner = document.createElement('p');
    banner.className = 'edit-banner'; banner.textContent = text;
    (document.querySelector('.script-page header') || root).prepend(banner);
  }

  function resolveConflict(current, draft, onDraft) {
    return new Promise(resolve => {
      const dialog = document.createElement('dialog');
      dialog.className = 'script-conflict';
      dialog.style.cssText = 'width:min(900px,90vw);max-height:85vh;overflow:auto;padding:24px;color:#243042;background:#f4f2eb;border:1px solid #aaa;border-radius:12px';
      const title = document.createElement('h2'); title.textContent = '这段口播有新的修改';
      const hint = document.createElement('p'); hint.textContent = '对照源文件最新稿，整理下方要保存的文字。只替换这一段，其余内容不动。';
      const label = document.createElement('h3'); label.textContent = '源文件最新稿';
      const source = document.createElement('pre'); source.textContent = current || '（空段落）';
      source.style.cssText = 'white-space:pre-wrap;font:inherit;padding:16px;background:white';
      const fieldLabel = document.createElement('label'); fieldLabel.textContent = '本次要保存的文字';
      const field = document.createElement('textarea'); field.value = draft;
      field.setAttribute('aria-label', '本次要保存的文字');
      field.addEventListener('input', () => onDraft(field.value));
      field.style.cssText = 'display:block;box-sizing:border-box;width:100%;min-height:180px;font:inherit;margin:12px 0';
      fieldLabel.append(field);
      const cancel = document.createElement('button'); cancel.textContent = '保留草稿，稍后处理';
      const submit = document.createElement('button'); submit.textContent = '保存整理后的这一段';
      const finish = value => { dialog.close(); dialog.remove(); resolve(value); };
      cancel.onclick = () => finish({cancelled:true, text:field.value}); submit.onclick = () => finish({text:field.value});
      dialog.addEventListener('cancel', event => { event.preventDefault(); finish({cancelled:true, text:field.value}); });
      dialog.append(title, hint, label, source, fieldLabel, cancel, submit);
      document.body.append(dialog); dialog.showModal(); field.focus();
    });
  }

  function makeEditable(save, bannerText) {
    document.body.classList.add('script-editable');
    addBanner(bannerText);
    const historyKey = sourceInstance ? 'script-history-v2:' + sourceInstance : 'script-history-v1:' + location.pathname;
    const draftPrefix = 'script-draft:v2:' + sourceInstance + ':';
    let history = {undo: [], redo: []};
    try {
      const stored = JSON.parse(sessionStorage.getItem(historyKey));
      if (stored && ['undo', 'redo'].every(key => Array.isArray(stored[key]) && stored[key].every(
        item => typeof item.key === 'string' && typeof item.before === 'string' && typeof item.after === 'string'))) history = stored;
    } catch { /* 当前页面仍可撤销 */ }
    const normalize = text => text.replace(/\r\n?/g, '\n').replace(/\n{2,}/g, '\n').trim();
    const editors = new Map();
    let pending = 0, replaying = false;
    const bar = document.createElement('nav');
    bar.className = 'script-history'; bar.setAttribute('aria-label', '口播修改历史');
    bar.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:1000;display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:8px;background:#f4f2eb;border:1px solid #aaa;border-radius:8px;font:14px system-ui;max-width:calc(100vw - 32px);box-sizing:border-box';
    const undo = document.createElement('button'), redo = document.createElement('button');
    undo.type = redo.type = 'button';
    undo.textContent = '撤销已保存修改'; redo.textContent = '重做';
    undo.title = 'Command/Ctrl+Z；历史保留在当前标签页，刷新后可继续';
    redo.title = 'Command/Ctrl+Shift+Z 或 Ctrl+Y';
    const status = document.createElement('span'); status.setAttribute('role', 'status');
    status.style.cssText = 'max-width:280px;overflow-wrap:anywhere';
    bar.append(undo, redo, status); document.body.append(bar);
    function updateHistory() {
      undo.disabled = !!pending || replaying || !history.undo.length;
      redo.disabled = !!pending || replaying || !history.redo.length;
      try { sessionStorage.setItem(historyKey, JSON.stringify(history)); } catch { /* 内存历史仍可用 */ }
    }
    async function replay(direction) {
      if (pending || replaying || !history[direction].length) return;
      if ([...editors.values()].some(editor => editor.dirty())) {
        status.textContent = '请先保存当前编辑，或按 Esc 取消'; return;
      }
      const entry = history[direction].at(-1), editor = editors.get(entry.key);
      const expected = direction === 'undo' ? entry.after : entry.before;
      if (!editor || editor.value() !== expected || entry.version !== editor.node.dataset.version) {
        status.textContent = '这段口播已变化，请核对后再操作'; return;
      }
      replaying = true; updateHistory();
      // 撤销期间不接受另一段的修改，防止异步保存改变栈顶。
      for (const value of editors.values()) value.node.inert = true;
      try {
        if (!await editor.commit(direction === 'undo' ? entry.before : entry.after, true)) return;
        history[direction].pop();
        if (entry.version) {
          entry.version = editor.node.dataset.version;
          // 只接续同一标签页连续修改的历史，不能跨过其他人的修改。
          const next = history[direction].findLast(h => h.key === entry.key);
          if (next && (direction === 'undo' ? entry.parent === next.id : next.parent === entry.id)) {
            next.version = entry.version;
          }
        }
        history[direction === 'undo' ? 'redo' : 'undo'].push(entry);
        status.textContent = (direction === 'undo' ? '已撤销：' : '已重做：') + editor.label;
      } finally {
        for (const value of editors.values()) value.node.inert = false;
        replaying = false; updateHistory();
      }
    }
    // 点击历史按钮不先触发输入框失焦保存，避免撤销目标在点击过程中变化。
    for (const button of [undo, redo]) button.addEventListener('mousedown', event => event.preventDefault());
    undo.onclick = () => replay('undo'); redo.onclick = () => replay('redo');
    document.addEventListener('keydown', event => {
      if (event.defaultPrevented || event.isComposing || event.altKey || !(event.metaKey || event.ctrlKey)) return;
      const key = event.key.toLowerCase();
      if (key !== 'z' && !(key === 'y' && event.ctrlKey)) return;
      const active = document.activeElement;
      if (active?.closest('dialog, input, textarea')) return;
      const editor = [...editors.values()].find(item => item.node === active);
      // 尚未保存的输入交给浏览器原生逐次撤销；已保存的改动使用源文件历史。
      if (editor?.dirty() || editor?.nativePending() || (active?.isContentEditable && !editor)) return;
      event.preventDefault();
      replay(key === 'y' || event.shiftKey ? 'redo' : 'undo');
    });
    updateHistory();
    root.querySelectorAll('p.narration, [data-script-edit]').forEach(p => {
      if (p.dataset.frozen === 'true') return;
      p.contentEditable = 'plaintext-only';
      p.setAttribute('role', 'textbox');
      p.setAttribute('aria-multiline', 'true');
      p.setAttribute('aria-label', p.dataset.sourceRef
        ? p.dataset.sourceRef
        : p.dataset.intro === undefined
          ? `${p.dataset.screen || p.dataset.scene} 第 ${Number(p.dataset.step) + 1} 步 · 口播 ${Number(p.dataset.part) + 1}`
          : `开场白 ${Number(p.dataset.intro) + 1}`);
      p.title = '点击编辑，Shift+Enter 换行，Enter 或点别处保存，Esc 撤销';
      p.spellcheck = false;
      // content-visibility 隐藏的段落可能返回空 innerText，不能当作被清空。
      const hasSource = renderParagraph && p.dataset.source !== undefined;
      let showingRenderedText = Boolean(hasSource);
      let saved = hasSource ? p.dataset.source : p.textContent;
      const readText = () => showingRenderedText ? saved : (p.innerText || p.textContent);
      const showSaved = () => {
        if (hasSource) {
          renderParagraph(p, saved);
          showingRenderedText = true;
        } else {
          p.textContent = saved;
        }
      };
      let saving = false, nativeHistory = false;
      const versioned = Boolean(sourceInstance && p.dataset.sourceRef && p.dataset.version);
      let latest = {text: saved, version: p.dataset.version};
      // 版本的第一段对应讲稿结构。结构变动后仅供复制，不能把草稿自动填到另一段。
      const draftKey = versioned ? draftPrefix + p.dataset.version.split('.')[0] + ':' + p.dataset.sourceRef
        : p.dataset.sourceRef
        ? 'script-draft:' + location.pathname + ':' + p.dataset.sourceRef
        : 'script-draft:' + location.pathname + ':' + JSON.stringify([p.dataset.intro, p.dataset.scene, p.dataset.screen, p.dataset.step, p.dataset.part]);
      const keepDraft = () => {
        try {
          sessionStorage.setItem(draftKey, JSON.stringify({old: saved, text: readText(), version: p.dataset.version}));
          return true;
        } catch { return false; }
      };
      const clearDraft = () => { try { sessionStorage.removeItem(draftKey); } catch {} };
      try {
        const draft = JSON.parse(sessionStorage.getItem(draftKey) || 'null');
        if (draft && draft.text !== saved) {
          showingRenderedText = false;
          p.textContent = draft.text; saved = draft.old;
          if (versioned) p.dataset.version = draft.version;
          p.dataset.state = 'error'; p.title = '已恢复未保存草稿，编辑后按 Enter 保存；Esc 撤销';
        } else if (draft) clearDraft();
      } catch { /* 无可恢复草稿 */ }
      p.addEventListener('input', () => { nativeHistory = true; keepDraft(); });
      const intro = p.dataset.intro === undefined ? undefined : Number(p.dataset.intro);
      p.addEventListener('focus', () => {
        if (showingRenderedText) {
          p.textContent = saved;
          showingRenderedText = false;
        }
        p.dataset.state = 'editing';
      });
      p.addEventListener('keydown', event => {
        if (event.isComposing || event.keyCode === 229) return;
        if (event.key === 'Escape') {
          event.preventDefault();
          if (versioned) { saved = latest.text; p.dataset.version = latest.version; }
          p.textContent = saved; clearDraft(); p.blur();
        }
        if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); p.blur(); }
      });
      async function commit(text, replay = false) {
        if (saving) return false;
        if (normalize(text) === normalize(saved)) {
          if (versioned) { saved = latest.text; p.dataset.version = latest.version; }
          if (hasSource || versioned) showSaved();
          nativeHistory = false; clearDraft(); delete p.dataset.state;
          return true;
        }
        if (!replay) keepDraft();
        pending++; updateHistory();
        saving = true;
        p.contentEditable = 'false';
        p.dataset.state = 'saving';
        try {
          const result = await save({
            ref: p.dataset.sourceRef, version: versioned ? p.dataset.version : undefined,
            intro, scene: p.dataset.scene, screen: p.dataset.screen, step: Number(p.dataset.step),
            part: Number(p.dataset.part), old: saved, text, strict: replay,
            onLatest: (text, version) => { latest = {text, version}; },
            onDraft: draft => { p.textContent = draft; keepDraft(); },
          });
          if (!replay && result.text !== result.before) {
            const entry = {key: draftKey, before: result.before, after: result.text};
            if (versioned) {
              const prev = history.undo.findLast(h => h.key === draftKey);
              entry.version = entry.id = result.version;
              entry.parent = prev?.version === result.previous ? prev.id : null;
            }
            history.undo.push(entry);
            history.undo = history.undo.slice(-100); history.redo = [];
            status.textContent = '已保存，可撤销';
          }
          if (versioned) {
            latest = {text: result.text, version: result.version};
            p.dataset.version = result.version;
          }
          saved = result.text; nativeHistory = false;
          showSaved();
          clearDraft();
          p.dataset.state = 'saved'; p.title = result.note;
          root.dispatchEvent(new Event('script:changed'));
          return true;
        } catch (error) {
          if (replay) {
            p.dataset.state = 'error'; p.title = error.message;
            status.textContent = error.message; return false;
          }
          if (typeof error.draft === 'string') p.textContent = error.draft;
          const kept = keepDraft();
          p.dataset.state = 'error'; p.title = error.message;
          const tip = kept ? '草稿保留在本标签页，刷新后可核对。' : '无法保留草稿，请先复制文字再刷新。';
          alert(`保存未确认。${error.message}\n\n${tip}`);
        } finally {
          saving = false;
          pending--; updateHistory();
          p.contentEditable = 'plaintext-only';
        }
      }
      const value = () => normalize(readText());
      editors.set(draftKey, {node: p, label: p.getAttribute('aria-label'), value: () => saved,
        dirty: () => value() !== normalize(saved), nativePending: () => nativeHistory, commit});
      p.addEventListener('blur', () => commit(value()));
    });
    if (sourceInstance) showDetachedDrafts(draftPrefix, editors);
  }

  function showDetachedDrafts(prefix, editors) {
    const group = document.createElement('details');
    const title = document.createElement('summary');
    title.textContent = '旧版口播草稿（可复制）';
    group.append(title);
    try {
      for (const key of Object.keys(sessionStorage)) {
        if (!key.startsWith(prefix) || editors.has(key)) continue;
        const draft = JSON.parse(sessionStorage.getItem(key));
        const label = document.createElement('label');
        label.textContent = key.slice(key.lastIndexOf(':') + 1);
        const field = document.createElement('textarea');
        field.readOnly = true; field.value = draft.text;
        field.rows = 5; field.style.width = '100%';
        label.append(field); group.append(label);
      }
    } catch { /* 浏览器可能禁用会话存储。 */ }
    if (group.childElementCount > 1) document.querySelector('aside h1')?.after(group);
  }

  await enableEditing();
}
