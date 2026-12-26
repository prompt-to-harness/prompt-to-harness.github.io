// 三个入口共用这一份页序。分节脚本只提供本节页面，不能根据入口或 URL 改变页集。
(() => {
  'use strict';
  const lesson = window.lesson;
  const {sourceSections, slideSections} = lesson;
  const sections = new Map();
  const byId = new Map();
  const byCue = new Map();
  const legacy = new Map();
  const targetOf = id => byCue.get(id) || (byId.has(id) && {id, step: 0});
  for (const [segment, source] of sourceSections) {
    const number = segment.split(' ')[0];
    const registration = slideSections.get(number);
    if (!registration && ['8.3', '8.4', '8.5'].includes(number)) {
      throw new Error(number + ' 演示页未登记，请检查入口脚本');
    }
    const pages = registration?.pages || source;
    sections.set(segment, pages);
    for (const page of pages) {
      if (!page.id || byId.has(page.id)) throw new Error('全章 PPT 页 ID 缺失或重复：' + page.id);
      if (!page.steps.length || page.steps.length !== page.frames.length || page.cues.length !== page.steps.length) {
        throw new Error(page.id + ' 的画面、步骤与讲述定位数量不一致');
      }
      page.segment = segment;
      byId.set(page.id, page);
      page.cues.forEach((cue, step) => {
        if (!cue.id) throw new Error(page.id + ' 缺少讲述定位');
        const target = {id: page.id, step};
        for (const id of [cue.id, ...(cue.also || [])]) {
          if (!byCue.has(id)) byCue.set(id, target);
        }
        const old = page.frames[step].legacyCue;
        if (old) legacy.set(old, target);
      });
    }
    // 旧稿可能在同一张图上停留多次。显式绑定优先，未绑定的旧停点只用于返回相关画面。
    for (const [cue, id] of Object.entries(registration?.fallbacks || {})) {
      const target = targetOf(id);
      if (!target) throw new Error(cue + ' 指向不存在的画面 ' + id);
      if (!byCue.has(cue)) byCue.set(cue, target);
    }
    for (const scene of source) {
      for (const {id, frame} of scene.cues) {
        const target = byCue.get(id);
        if (!target) throw new Error(id + ' 未关联演示页');
        if (frame.legacyCue) legacy.set(frame.legacyCue, target);
      }
    }
    for (const [alias, id] of Object.entries(registration?.aliases || {})) {
      const target = targetOf(id);
      if (!target) throw new Error(alias + ' 指向不存在的画面 ' + id);
      legacy.set(alias, target);
    }
  }
  lesson.sections = sections;
  lesson.scenes = lesson.presentationPages = [...byId.values()];
  lesson.legacySlides = legacy;
  lesson.slideById = byId;
  // 逐字稿和素材清单从原始停点定位，播放页和稿件页同名时也不能混用两套步号。
  const locator = createPptLocator({section: lesson.section, pages: lesson.scenes, codes: lesson.pptCodes});
  // 页脚、逐字稿和逐页安排共用展示页的坐标与标题。分镜名、步骤说明不充当页名。
  const chapter = createPptLocator({section: lesson.section, pages: lesson.scenes});
  lesson.slidePosition = (id, step) => {
    const number = chapter.label(id, step);
    const code = locator.label(id, step);
    return [number, code !== number && code, byId.get(id).title].filter(Boolean).join(' · ');
  };
  lesson.slideForCue = id => {
    const target = byCue.get(id);
    if (!target) return null;
    const cue = byId.get(target.id).cues[target.step];
    const url = new URL(locator.href(target.id, target.step));
    if (cue.also?.includes(id)) url.searchParams.set('cue', id);
    return {...target, href: url.href, label: locator.label(target.id, target.step),
      position: lesson.slidePosition(target.id, target.step)};
  };
})();
