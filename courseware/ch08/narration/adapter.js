// 沿用第 7 课讲述页的定位、目录与画面预览，稿件仍写回本课 script.json。
(() => {
  const {section, scenes, sections} = window.lesson;
  const ppt = {section, pages: scenes};
  const locator = createPptLocator(ppt);
  function group(scene) {
    const segments = scene.cues.map(({id, place, action, paragraphs, source, prompt, url, frame}, step) => ({
      id,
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

  // 8.1 的讲述按备课稿分段，仍用原页码和步骤定位、编辑口播。
  function introGroups(pages) {
    const byId = new Map(pages.map(scene => [scene.id, group(scene)]));
    const opening = byId.get('p01');
    const script = opening.segments[0].blocks.find(block => block.type === 'script');
    // p01 同一步含开场和产品演示。拆开显示时保留源稿段落序号。
    const products = {...script, paragraphs: script.paragraphs.slice(1), offset: 1};
    script.paragraphs = script.paragraphs.slice(0, 1);
    return [
      {...opening, title: '第一段 · 从第 7 课的检索助手开始'},
      {id: 'p01-products', title: '第二段 · 两个助手完成同一个任务', segments: [{blocks: [products]}]},
      {...byId.get('p01a'), title: '第三段 · 从答复看模型与程序的分工'},
      {id: 'compare-runs', title: '第四段 · 同题重跑与换题',
        screens: [byId.get('p02'), byId.get('p02a')]},
      {id: 'autonomy', title: '第五段 · 分工与自主程度',
        screens: [byId.get('p03'), byId.get('p03a')]},
      {id: 'knowledge-map', title: '第六段 · 怎样支持自主行动',
        screens: [byId.get('p03b'), byId.get('p03c'), byId.get('p03d'),
          {...byId.get('p03e'), title: '转场 · 从一次查询进入 8.2'}]},
    ];
  }

  // 8.2 按开场、终端三段和收束组织。E3、E4 共用 p06，沿用各步原有的定位。
  function loopGroups(pages) {
    const byId = new Map(pages.map(scene => [scene.id, group(scene)]));
    const result = byId.get('p06');
    return [
      {id: 'loop-opening', title: '开场 · 图解决策、行动与观察',
        screens: [byId.get('p03f'), {...byId.get('p04'), title: '配套阅读 · 只看原问能知道什么？'}]},
      {id: 'tool-roundtrip', title: '第一段 · 分步完成一次工具往返',
        screens: [
          {...byId.get('p05'), title: 'E2 · 模型提出查询请求'},
          {...result, title: 'E3 · 程序查到记录', segments: result.segments.slice(0, 2)},
          {id: 'p06-feedback', title: 'E4 · 模型收到查询结果', segments: result.segments.slice(2)},
        ]},
      {...byId.get('p07'), title: '第二段 · 读自动循环代码（E5）'},
      {...byId.get('p07a'), title: '第三段 · 对照两次运行中的选择（E6）'},
      {id: 'loop-recap', title: '收束 · 谁来决定下一步？',
        screen: 'PPT · 沿回线看补查和答复两个出口', ppt: {id: 'p03f', step: 2},
        screens: [{...byId.get('p07b'), title: '转场 · 回到杯子题，进入 8.3'}]},
    ];
  }

  const sectionGroups = {'8.1': introGroups, '8.2': loopGroups};
  window.narrationData = {
    title: '第 8 课 · 逐字稿',
    ppt,
    pptPlan: {
      status: '点击页码查看对应画面。8.1 首页直达 Workflow，在产品侧栏查看本次运行。Agent 和课前记录可从素材清单的「连续预演」进入，点「下一站」切换，最后回到分工归纳页。其余各节按操作提示返回原步骤。',
      pages: scenes.map(scene => ({
        id: scene.id, frames: scene.segment.split(' ')[0] + ' · ' + scene.title, content: scene.lead,
        progression: scene.steps.join(' → '),
      })),
    },
    parts: Array.from(sections, ([title, pages]) => {
      const number = title.split(' ')[0];
      const buildGroups = sectionGroups[number];
      return {id: 'section-' + number, title, groups: buildGroups ? buildGroups(pages) : pages.map(group)};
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
