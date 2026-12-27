// 各节按稳定段落标识和版本保存。页面坐标只用于核对本次加载的口播。
(() => {
  const {section, sourceScenes: scenes, sourceSections: sections, presentationPages, slideForCue, pptCodes} = window.lesson;
  const ppt = {section, pages: presentationPages, codes: pptCodes};
  const locator = createPptLocator(ppt);
  function pptCue(id) {
    const target = slideForCue(id);
    return {type: 'location', kind: 'ppt', label: 'PPT', text: target.position,
      url: target.href, linkClass: 'ppt-location'};
  }
  // 8.3 的实操稿按段落切换画面。编辑器仍使用原来的 scene/step/part。
  const slideLinks = new Map();
  const v0 = window.lesson.slideSections.get('8.3');
  function material({label, url, logId}) {
    const code = url?.includes('#code-');
    return {type: 'location', kind: code ? 'terminal' : 'web',
      label: code ? '代码' : logId?.startsWith('log-') ? 'Inspect' : '原文', text: label, url};
  }
  const inline = id => (v0.inline[id] || []).map(material);
  for (const page of v0.pages) {
    for (const {id} of page.cues) {
      if (id.startsWith('v0-')) slideLinks.set(id, [pptCue(id), ...inline(id)]);
    }
  }
  for (const [id, links] of Object.entries(v0.practice)) slideLinks.set(id, links.map(material));
  function group(scene) {
    const segments = scene.cues.map(({id, place, paragraphs, source, url, frame, inspect, material: original}, step) => {
      const isWeb = /·\s*网页\s*·/.test(place || '');
      const blocks = [pptCue(id)];
      if (original) blocks.push(material({label: original.linkLabel, url: original.href}));
      const inspectItems = inspect
        ? [...inspect.links, ...(inspect.reference ? [inspect.reference] : [])]
        : [];
      if (inspectItems.length > 1 && paragraphs?.length === inspectItems.length) {
        // 多个网页画面与逐字稿段落严格一一对应：一个画面紧跟一段逐字稿，同时保持编辑坐标连续。
        inspectItems.forEach(({href, linkLabel}, i) => {
          blocks.push(
            {type: 'location', kind: 'web', label: '网页', text: linkLabel, url: href},
            {type: 'script', scene: scene.id, step, offset: i, paragraphs: [paragraphs[i]], stops: frame.stops},
          );
        });
      } else {
        if (inspect) {
          for (const {href, linkLabel} of inspect.links) {
            blocks.push({type: 'location', kind: 'web', label: '网页', text: linkLabel, url: href});
          }
          if (inspect.reference) {
            blocks.at(-1).backup = {label: inspect.reference.linkLabel, url: inspect.reference.href};
          }
        } else if (isWeb && (source || url)) {
          blocks.push({
            type: 'location',
            kind: 'web',
            label: '网页',
            text: source?.title || place,
            url: url || undefined,
          });
        }
        blocks.push(
          paragraphs?.length
            ? {type: 'script', scene: scene.id, step, paragraphs, stops: frame.stops}
            : {type: 'script'}
        );
      }
      return {
        id,
        aliases: frame.legacyCue ? [...new Set([frame.legacyCue, frame.legacyCue.replace(/-step-1$/, '')])] : [],
        blocks,
      };
    });
    return {id: scene.id, title: scene.title, segments};
  }

  // 分镜表决定目录和每个停点的画面。多个停点可指向同一终端，各自有独立口播。
  function storyGroups(pages, rows) {
    const byScene = new Map(pages.map(scene => [scene.id, scene]));
    const sources = window.lessonSources || {};
    const grouped = [];
    const bySegment = new Map();

    for (const item of rows) {
      // 兼容仍含旧场景的讲稿。8.3-1 已覆盖第一段的三帧。
      if (['8.3-2', '8.3-3', '8.3-5'].includes(item.id)) continue;
      let screen;
      if (item.screenType === 'ppt') {
        const scene = byScene.get(item.pptId);
        if (!scene) continue;
        const segments = scene.cues.map(({id, paragraphs, frame}, step) => {
          const lines = paragraphs?.length ? paragraphs : (item.points ? [item.points] : []);
          const materialBlocks = [frame, ...(frame.links || [])].filter(link => link.href).map(link => ({
            type: 'location', kind: 'web', label: '素材', text: link.linkLabel, url: link.href,
          }));
          if (step === scene.cues.length - 1) {
            for (const ref of scene.refs || []) {
              materialBlocks.push({type:'location', kind:'web', label:ref.kind === 'live' ? '原文' : '延伸阅读',
                text:ref.text, url:ref.url});
            }
          }
          const pptBlocks = scene.segment.startsWith('8.3 ') ? [pptCue(id)] : [
            {type:'location', kind:'ppt', label:'PPT', text:locator.label(scene.id, step), url:locator.href(scene.id, step)},
          ];
          const partBase = paragraphs?.length ? 1 : 0;
          const script = (offset, end) => ({
            type: 'script', scene: scene.id, step, offset, paragraphs: lines.slice(offset, end), partBase,
          });
          const blocks = [...pptBlocks];
          // 两组日志在交代完前三轮的共同条件后再打开，编辑坐标保持连续。
          const inlineAfter = frame.inlineAfter ?? 0;
          if (inlineAfter) blocks.push(script(0, inlineAfter));
          blocks.push(...inline(id));
          if (frame.optionalReading) {
            // 拓展前后仍属于同一页，按原段落坐标保存，提示条不写入口播。
            const {start, end, seconds, resume} = frame.optionalReading;
            blocks.push(...materialBlocks.slice(1), script(0, start),
              {...materialBlocks[0], kind: 'optional', label: '可选拓展', detail: `约 ${seconds} 秒`},
              script(start, end),
              {type: 'location', kind: 'shot', label: '回到主线', text: resume},
              script(end));
          } else if (id === 'p11d-step-3' && lines.length === 2) {
            blocks.push(script(0, 1), {...materialBlocks[0], kind: 'terminal', label: '终端'}, script(1));
          } else {
            blocks.push(...materialBlocks, lines.length ? script(inlineAfter) : {type: 'script'});
          }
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
        // 专用工具在 D01、D03 实测之后单独打开源码。
        const cueSources = item.id === '8.3-9' ? [] : item.sources;
        const cueBlocks = cueSources.map(src => {
          const registered = sources[src.id];
          const station = `materials.html?story=${encodeURIComponent(item.id)}&src=${encodeURIComponent(src.id)}`;
          const url = registered?.localOnly && registered?.commands ? station : src.url || registered?.url || station;
          const description = registered?.previewLabel || src.label;
          // 终端编号只用于找源，链接本身与 PPT 使用同一个材料名。
          if (item.id.startsWith('8.3-') && description && item.screenType === 'terminal') {
            return {type: 'location', kind: 'terminal', label: '终端', text: description, url, sourceId: src.id};
          }
          const labelText = description && description !== src.id ? `${src.id}（${description}）` : src.id;
          const label = item.screenType === 'terminal' ? '终端' : '网页';
          return {type: 'location', kind: item.screenType, label, text: labelText, url};
        });
        if (item.id === '8.2-5') {
          for (const run of window.lesson.q3Runs) {
            cueBlocks.push(material({...run, logId: run.id}));
          }
        }
        const lines = item.paragraphs?.length ? item.paragraphs : (item.points ? [item.points] : []);
        const pptSplits = item.paragraphs?.length
          ? item.paragraphs.map((_, i) => i).filter(i => slideLinks.has(`v0-${item.id}-${i}`))
          : [];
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
          : pptSplits.length
            ? (pptSplits[0] === 0 ? pptSplits : [0, ...pptSplits]).map((start, i, starts) => {
                const nextStart = starts[i + 1] ?? item.paragraphs.length;
                const slice = item.paragraphs.slice(start, nextStart);
                const cueId = `v0-${item.id}-${start}`;
                const pptCues = slideLinks.get(cueId) || [];
                const scriptBlock = slice.length
                  ? {type: 'script', scene: item.id, step: 0, offset: start, paragraphs: slice, partBase: 0}
                  : {type: 'script'};
                return {
                  id: pptCues.length ? cueId : `${item.id}-step-1`,
                  aliases: pptCues.length && i === 0 ? [`${item.id}-step-1`] : [],
                  blocks: [...pptCues, ...(i === 0 ? cueBlocks : []), scriptBlock],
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
      status: '点击页码查看对应画面。在讲师机上，8.1 首页可同时打开 Workflow 与 Agent 两版产品。8.2 在循环图和代码页后切到终端运行 minimal-agent/agent.py，并用 Inspect View 核对调用细节。8.3 从 D15 两版实测开始，验收只读工具，接入上下文、运行控制与记录，再沿同一份 D15 实测倒查。8.3.3 的回填实验待补。后两小节保留原逐字稿，新画面以本表为准。',
      pages: ppt.pages.map(scene => ({
        // 没有对应口播的新画面先定位到逐页安排，避免跳到旧稿的其他实验。
        anchor: scene.frames?.[0]?.cue?.startsWith('plan-') ? scene.frames[0].cue : undefined,
        id: scene.id, frames: scene.segment.split(' ')[0] + ' · ' + scene.title, content: scene.lead,
        position: ['v0', 'deck84'].includes(scene.view) ? window.lesson.slidePosition(scene.id, 0) : undefined,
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
