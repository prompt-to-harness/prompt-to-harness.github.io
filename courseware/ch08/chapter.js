// PPT 和逐字稿共用同一页、同一步。操作提示来自 script.json，重建后随 lesson.js 加载。
(() => {
  const lesson = window.lesson;
  // queries.json 随课件重建，离线演示也能直接读取原问。
  window.lessonPrompts = Object.fromEntries(
    Object.entries(lesson.queries).map(([key, query]) => [key, query.text])
  );
  const sections = new Map();
  for (const scene of lesson.scenes) {
    if (!sections.has(scene.segment)) sections.set(scene.segment, []);
    sections.get(scene.segment).push(scene);
    if (lesson.publicSlides) {
      scene.cues = scene.frames.map((frame, step) => ({
        id: scene.id + '-step-' + (step + 1), frame, prompt: window.lessonPrompts[frame.promptKey],
      }));
      continue;
    }
    if (scene.steps.length !== scene.script.length || scene.frames.length !== scene.steps.length) {
      throw new Error(`${scene.id} 的展示步骤与讲述段数不一致`);
    }
    scene.cues = scene.steps.map((place, step) => {
      const [instruction, ...paragraphs] = scene.script[step].split('\n\n');
      const match = instruction.match(/^【操作提示｜(.+)】$/);
      if (!match || !paragraphs.length) throw new Error(`${scene.id} 缺少操作提示或讲述大意`);
      const id = `${scene.id}-step-${step + 1}`;
      const frame = scene.frames[step];
      if (frame.stops && frame.stops.length !== paragraphs.length) {
        throw new Error(`${id} 的出镜位置与口播段落不一致`);
      }
      const source = window.lessonSources[frame.source];
      if (frame.source && !source) throw new Error(`${id} 缺少材料登记 ${frame.source}`);
      const prompt = window.lessonPrompts[frame.promptKey];
      if (frame.promptKey && !prompt) throw new Error(`${id} 缺少 Prompt`);
      const url = source && (source.url || 'materials.html?cue=' + id);
      return {id, place, action: match[1], paragraphs, frame, source, prompt, url};
    });
  }
  lesson.sections = sections;
  const pptCodes = {};
  for (const rows of Object.values(window.ch08Storyboard || {})) {
    for (const row of rows) {
      if (row.screenType === 'ppt' && row.pptId && row.sources?.[0]?.id) {
        pptCodes[row.pptId] = row.sources[0].id;
      }
    }
  }
  lesson.pptCodes = pptCodes;
})();
