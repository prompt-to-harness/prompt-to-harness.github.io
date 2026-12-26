// 先保留原稿的编辑坐标。各节登记演示页后，chapter-slides.js 只组装一次全章页序。
(() => {
  const lesson = window.lesson;
  // queries.json 随课件重建，离线演示也能直接读取原问。
  window.lessonPrompts = Object.fromEntries(
    Object.entries(lesson.queries).map(([key, query]) => [key, query.text])
  );
  // Q3 的两次实跑共用题目和入口顺序，各自定位到自己的 FineART 工具返回。
  lesson.q3Runs = lesson.publicSlides ? [] : ['log-82-q3-1', 'log-82-q3-2']
    .map(id => window.ch08Bookmark(id)).filter(run => run.url);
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
  lesson.sourceScenes = lesson.scenes;
  lesson.sourceSections = sections;
  lesson.slideSections = new Map();
  lesson.registerSlides = (number, pages, options = {}) => {
    if (lesson.presentationPages || lesson.slideSections.has(number)) {
      throw new Error(number + ' 演示页重复登记或登记过晚');
    }
    if (!pages.length || ![...sections.keys()].some(title => title.split(' ')[0] === number)) {
      throw new Error(number + ' 缺少演示页或对应节源');
    }
    lesson.slideSections.set(number, {...options, pages});
  };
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
