// 各节按稳定段落标识和版本保存。页面坐标只用于核对本次加载的口播。
(() => {
  const {section, scenes, sections, pptCodes} = window.lesson;
  const ppt = {section, pages: scenes, codes: pptCodes};
  const locator = createPptLocator(ppt);
  function group(scene) {
    const segments = scene.cues.map(({id, place, action, paragraphs, source, prompt, url, frame}, step) => ({
      id,
      aliases: frame.legacyCue ? [...new Set([frame.legacyCue, frame.legacyCue.replace(/-step-1$/, '')])] : [],
      blocks: [
        {type: 'location', text: place, ppt: {id: scene.id, step}},
        {type: 'operation', text: action},
        ...(source ? [{type: 'materials', items: [
          {label: source.title, url, purpose: source.url ? source.task : '待补 · ' + source.task},
        ]}] : []),
        ...(prompt ? [{type: 'prompt', label: 'Prompt', text: prompt}] : []),
        {type: 'script', scene: scene.id, step, paragraphs, stops: frame.stops},
        {type: 'preview', label: '对照当前 PPT', url: locator.href(scene.id, step)},
      ],
    }));
    return {id: scene.id, title: scene.title, segments};
  }

  // 分镜表决定目录和每个停点的画面。多个停点可指向同一终端，各自有独立口播。
  function storyGroups(pages, rows) {
    const byScene = new Map(pages.map(scene => [scene.id, scene]));
    const sources = window.lessonSources || {};
    const grouped = [];
    const bySegment = new Map();

    for (const item of rows) {
      let screen;
      if (item.screenType === 'ppt') {
        const scene = byScene.get(item.pptId);
        if (!scene) continue;
        const segments = scene.cues.map(({id, paragraphs, frame}, step) => {
          const stepLabel = locator.label(scene.id, step);
          const lines = paragraphs?.length ? paragraphs : (item.points ? [item.points] : []);
          const blocks = [
            {type: 'location', kind: 'ppt', label: 'PPT', text: stepLabel, url: locator.href(scene.id, step)},
            ...[frame, ...(frame.links || [])].filter(link => link.href).map(link => ({
              type: 'location', kind: 'web', label: '素材', text: link.linkLabel, url: link.href,
            })),
            lines.length
              ? {type: 'script', scene: scene.id, step, paragraphs: lines, partBase: paragraphs?.length ? 1 : 0}
              : {type: 'script'},
          ];
          const aliases = frame.legacyCue ? [...new Set([frame.legacyCue, frame.legacyCue.replace(/-step-1$/, '')])] : [];
          return {id, aliases, blocks};
        });
        screen = {
          id: item.id,
          aliases: [item.pptId],
          title: `${item.id} · ${item.theme}`,
          segments,
        };
      } else {
        const cueBlocks = item.sources.map(src => {
          const registered = sources[src.id];
          const station = `materials.html?story=${encodeURIComponent(item.id)}&src=${encodeURIComponent(src.id)}`;
          const url = registered?.localOnly && registered?.commands ? station : src.url || registered?.url || station;
          const description = registered?.previewLabel || src.label;
          const labelText = description && description !== src.id ? `${src.id}（${description}）` : src.id;
          const label = item.screenType === 'terminal' ? '终端' : '网页';
          return {type: 'location', kind: item.screenType, label, text: labelText, url};
        });
        const lines = item.paragraphs?.length ? item.paragraphs : (item.points ? [item.points] : []);
        const segments = item.shots?.length && item.paragraphs?.length
          ? item.shots.map((shot, i) => {
              const nextStart = item.shots[i + 1]?.start ?? item.paragraphs.length;
              const slice = item.paragraphs.slice(shot.start, nextStart);
              const num = '①②③④⑤⑥⑦⑧⑨⑩⑪⑫'[i] || `${i + 1}`;
              const shotCue = {
                type: 'location',
                kind: 'shot',
                label: `镜头 ${num}`,
                text: shot.cue ? `${shot.title}｜${shot.cue}` : shot.title,
              };
              const scriptBlock = slice.length
                ? {type: 'script', scene: item.id, step: 0, offset: shot.start, paragraphs: slice, partBase: 0}
                : {type: 'script'};
              return {
                id: i === 0 ? `${item.id}-step-1` : `${item.id}-shot-${i + 1}`,
                blocks: [...(i === 0 ? cueBlocks : []), shotCue, scriptBlock],
              };
            })
          : [{
              id: item.id + '-step-1',
              blocks: [
                ...cueBlocks,
                lines.length
                  ? {type: 'script', scene: item.id, step: 0, paragraphs: lines, partBase: 0}
                  : {type: 'script'},
              ],
            }];
        screen = {
          id: item.id,
          title: `${item.id} · ${item.theme}`,
          segments,
        };
      }

      if (!bySegment.has(item.segment)) {
        const bucket = {id: 'seg-' + item.id, title: item.segment, screens: []};
        bySegment.set(item.segment, bucket);
        grouped.push(bucket);
      }
      bySegment.get(item.segment).screens.push(screen);
    }

    return grouped.map(bucket =>
      bucket.screens.length === 1
        ? {...bucket.screens[0], title: `${bucket.title} · ${bucket.screens[0].title}`}
        : bucket
    );
  }

  window.narrationData = {
    title: '第 8 课 · 逐字稿',
    ppt,
    pptPlan: {
      status: '点击页码查看对应画面。在讲师机上，8.1 首页可同时打开 Workflow 与 Agent 两版产品。8.2 在循环图和代码页后切到终端运行 minimal-agent/agent.py，并用 Inspect View 核对调用细节。8.3 先在 M1 网页用 Kimi high 提交 D15，再切到 MiniMax 第三次实测。启动命令和操作提示见素材清单。',
      pages: scenes.map(scene => ({
        id: scene.id, frames: scene.segment.split(' ')[0] + ' · ' + scene.title, content: scene.lead,
        progression: scene.steps.join(' → '),
      })),
    },
    parts: Array.from(sections, ([title, pages]) => {
      const number = title.split(' ')[0];
      const rows = window.ch08Storyboard?.[number];
      return {id: 'section-' + number, title, groups: rows?.length ? storyGroups(pages, rows) : pages.map(group)};
    }),
  };
  window.narrationAdapters = {
    renderScript(owner, block) {
      if (!block.paragraphs) return;
      const wrap = document.createElement('div');
      block.paragraphs.forEach((text, localIndex) => {
        const index = (block.offset ?? 0) + localIndex;
        if (block.stops?.[index]) {
          const stop = document.createElement('div');
          stop.className = 'location';
          stop.textContent = block.stops[index];
          wrap.append(stop);
        }
        const paragraph = document.createElement('p');
        paragraph.className = 'narration';
        paragraph.textContent = text;
        // PPT 口播第 0 段为操作提示（partBase 默认 1）；网页和终端分镜口播从 0 开始（partBase = 0）。
        const partBase = block.partBase ?? 1;
        Object.assign(paragraph.dataset, {scene: block.scene, step: block.step, part: index + partBase});
        const itemWrap = document.createElement('div');
        itemWrap.className = 'source-paragraph';
        itemWrap.append(paragraph);
        wrap.append(itemWrap);
      });
      return wrap;
    },
    async enableEditing(article) {
      const {instance, map, revision} = window.ch08Edit || {};
      if (['localhost', '127.0.0.1'].includes(location.hostname)) {
        // 有分镜表时以表中的对应关系为准，只有 PPT 的小节按节号和页 ID 标识分镜。
        const stories = new Map(scenes.map(s => [s.id, `${s.segment.split(' ')[0]}-${s.id}`]));
        for (const rows of Object.values(window.ch08Storyboard || {})) {
          for (const row of rows) stories.set(row.pptId || row.id, row.id);
        }
        const paragraphs = Array.from(article.querySelectorAll('p.narration'));
        const matched = new Map();
        const valid = instance && revision && map && paragraphs.length > 0
          && paragraphs.length === Object.keys(map).length && paragraphs.every(p => {
            const {scene, step, part} = p.dataset;
            const binding = map[[scene, step, part].join('/')];
            if (!Array.isArray(binding)) return false;
            const [ref, version, text] = binding;
            if (typeof ref !== 'string' || ref.split('/')[0] !== stories.get(scene) || matched.has(ref)
                || typeof version !== 'string' || !version || text !== p.textContent) return false;
            matched.set(ref, {p, version});
            return true;
          });
        if (!valid) {
          const warning = document.createElement('p');
          warning.className = 'warning';
          warning.textContent = '未能核对段落版本，逐字稿只读。请检查本机服务并刷新。';
          document.querySelector('aside h1').after(warning);
          return;
        }
        // 通过整页核对才允许保存，不向旧版服务提交没有标识的段落。
        for (const [sourceRef, {p, version}] of matched) {
          Object.assign(p.dataset, {sourceRef, version});
        }
      }
      const editor = await import('../../shared/script-editor.js');
      await editor.enableScriptEditing(article, {commentsEnabled: false, sourceInstance: instance});
    },
  };
})();
