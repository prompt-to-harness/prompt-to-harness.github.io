// PPT 和逐字稿共用同一页、同一步。操作提示来自 script.json，重建后随 lesson.js 加载。
(() => {
  const lesson = window.lesson;
  const sections = new Map();
  for (const scene of lesson.scenes) {
    if (!sections.has(scene.segment)) sections.set(scene.segment, []);
    sections.get(scene.segment).push(scene);
    if (scene.steps.length !== scene.script.length) {
      throw new Error(`${scene.id} 的展示步骤与讲述段数不一致`);
    }
    scene.cues = scene.steps.map((place, step) => {
      const [instruction, ...paragraphs] = scene.script[step].split('\n\n');
      const match = instruction.match(/^【操作提示｜(.+)】$/);
      if (!match || !paragraphs.length) throw new Error(`${scene.id} 缺少操作提示或讲述大意`);
      return {id: `${scene.id}-step-${step + 1}`, place, action: match[1], paragraphs};
    });
  }
  lesson.sections = sections;
})();
