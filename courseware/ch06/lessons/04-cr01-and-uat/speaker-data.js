// 讲述安排按内部大纲 6.4 的环节组织。每一页的口播、操作提示和步骤均来自课件。
(() => {
  const editor = new URL('../../../shared/script-editor.js', document.currentScript.src);
  const scripts = new Map();
  const scenes = new Map(lesson.scenes.map(scene => [scene.id, scene]));
  const ppt = {section: lesson.section, pages: lesson.scenes};
  const locator = createPptLocator(ppt);
  const resources = {};
  const plan = [];

  function screen(id, number) {
    const scene = scenes.get(id);
    resources[id] = {kind: 'material', label: scene.title, purpose: scene.lead, ppt: {id}};
    plan.push({id, frames: number, content: scene.title, role: '主讲', presentation: '顺序展示',
      progression: scene.steps.join(' → '), narration: 'required'});
    const blocks = [];
    scene.script.forEach((raw, step) => {
      const parts = raw.split('\n\n');
      const cue = parts[0].match(/^【操作提示｜(.+)】$/);
      if (!cue) throw new Error('缺少操作提示 ' + id);
      blocks.push({type: 'cue', surface: 'ppt', text: cue[1], ppt: {id, step}});
      parts.slice(1).forEach((text, index) => {
        const part = index + 1;
        const ref = [id, step, part].join('-');
        const node = document.createElement('p');
        Object.assign(node.dataset, {scriptEdit: '', scene: id, step, part});
        node.textContent = text;
        scripts.set(ref, node);
        blocks.push({type: 'script', ref});
      });
    });
    blocks.push({type: 'preview', label: '预览完整画面', url: locator.href(id, scene.steps.length - 1)});
    return {id, title: scene.title, segments: [{blocks}]};
  }

  function group(id, number, title, pages, explanation) {
    return {id, number, title, arrangement: {explanation, resources: pages},
      screens: pages.map(page => screen(page, number))};
  }

  const parts = [
    {id: 'start', number: '6.4.1', title: '按计划执行', preparation: lesson.prep.join('\n'), groups: [
      group('launch', '6.4.1.1', '从 6.3 的计划接着做', ['p32'],
        '从上节审完的计划接到执行命令和 Execute 选项。沿流程图讲到“等我确认”，点出要查清测试失败的原因，再讲改功能、重跑测试和看页面。'),
      group('reason', '6.4.1.2', '什么时候能继续改', ['p34'],
        '回到上节结尾那张图。对照两边都输错却只报左边的现象和测试报告，确认测试确实查到了同一个问题。'),
    ]},
    {id: 'change', number: '6.4.2', title: '检查改动', groups: [
      group('rerun', '6.4.2.1', '按原来的要求复查', ['p35'],
        '对照同一套测试改前和改后的结果，点明原有比较功能也已复查。再问用户能不能认出旧图。'),
      group('restore', '6.4.2.2', '只改好一边时该看到什么', ['p36'],
        '用同一次操作的三张图。中间停一下，检查右边的报错和旧结果提示，把两者消失的时间分开。'),
    ]},
    {id: 'accept', number: '6.4.3', title: '人工验收', groups: [
      group('width', '6.4.3.1', '核实窄屏问题', ['p37'],
        '宽屏和窄屏是同一版的两种窗口宽度。新旧版本的比较来自讲师复查，用它解释为什么要纠正 GSD 的总结。'),
      group('report', '6.4.3.2', '记录没通过的项目', ['p40'],
        '展示验收命令和两次回复。旧问题另行处理，记录里仍留一项没通过。收在由谁判断能不能继续。'),
    ]},
    {id: 'recap', number: '6.4.4', title: '第二部分 · 第六章回顾', groups: [
      group('one-line', '6.4.4.1', '加一句提示要做这么多事吗', ['p41'],
        '从改好后的提示切回一句假设的请求。先试第一次就输错，留下流程是否太重的问题。'),
      group('two-messages', '6.4.4.2', '报错和旧图提示分别看什么', ['p42'],
        '第一种情况没有旧图。后两种从成功比较开始，比较只改好右边前后的两条报错和旧图提示。'),
      group('acceptance-cases', '6.4.4.3', '把操作和预期结果写进规范', ['p43'],
        '旧图原来就在，右边漏报是原页面的现象。提示撤早是用来检查计划的假设。沿着第二条验收追到下页的任务。'),
      group('gsd-tools', '6.4.4.4', '让 GSD 接手现有项目', ['p44'],
        '依次展开导入清单、审计划、执行和验收时的决定。上排只用命令名帮助回忆，不重演导入和排障。'),
      group('how-much', '6.4.4.5', '根据改错的影响决定查多细', ['p45'],
        '回答开头的问题。对照改错字、加提示和假设的导出按钮，最后一个例子留到下一页定规则。'),
      group('sdd', '6.4.4.6', '换个工具还能沿用的做法', ['p46'],
        '把命令换成问题。用只改好右边来验假设的导出规则。最后用同一条线串起第四至第六章，接到 6.5。'),
    ]},
  ];
  if (plan.map(page => page.id).join() !== [...scenes.keys()].join()) {
    throw new Error('讲述安排和 PPT 页序不一致');
  }
  window.narrationData = {title: '6.4 ' + lesson.title, ppt, resources, pptPlan: {pages: plan}, parts};
  window.narrationAdapters = {
    renderScript: (_, block) => scripts.get(block.ref),
    async enableEditing(article) {
      const {enableScriptEditing} = await import(editor.href);
      await enableScriptEditing(article);
    },
  };
})();
