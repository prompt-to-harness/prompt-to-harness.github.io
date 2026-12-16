// 讲述安排按内部大纲 6.5 的环节组织。每一页的口播、操作提示和步骤均来自课件。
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
    {id: 'questions', number: '6.5.1', title: '学员的共同问题', preparation: lesson.prep.join('\n'), groups: [
      group('effort', '6.5.1.1', '时间花在哪儿了', ['p62a'],
        '按反复尝试、审查改动、反复交代背景三次换图。每次挑一句学员原话讲，最后停在写文档和不写文档都费时间的两难上。'),
      group('tradeoff', '6.5.1.2', '怎样放心用，又能省事', ['p62b'],
        '两句原话与放大镜、时钟同时出现。再展开两个追问，拿只改对右边时的报错判断结果，算清自己花的时间。最后按出错后补救的难度决定查多细。'),
    ]},
    {id: 'method', number: '6.5.2', title: 'AI Working 的四步思路', groups: [
      group('four-steps', '6.5.2.1', '四步与小范围抽卡', ['p63'],
        '用四步回答刚才的问题。括线只连前两步。两种做法只用来比较要留什么、去掉什么，讲清谁决定和什么时候停。'),
      group('breakdown', '6.5.2.2', '怎样拆，怎么查', ['p64'],
        '先从结果找必要条件，再试着删去一步。最后看每一步能拿到什么、凭什么继续。'),
    ]},
    {id: 'warnings', number: '6.5.3', title: '和 Agent 合作，别忽略这两件事', groups: [
      group('headlines', '6.5.3.1', '标题省去了什么', ['p65'],
        '先只看两篇标题。展开第一篇正文，指向“挑选”，再用第二篇对照谁来定内容和语气。文章用时未经实测。'),
      group('privacy', '6.5.3.2', '材料会发给谁', ['p66'],
        '先看请求被转给了谁，略过已遮盖的名称，接着切到同一份报告里的敏感信息段落。按 Anthropic 的说法讲，回到发送前该确认的接收方和许可。'),
    ]},
    {id: 'workflows', number: '6.5.4', title: '高校报销的 Skill 工作流', groups: [
      group('sort', '6.5.4.1', '先做好整理发票这一步', ['p67'],
        '沿用四步图的位置。要逐张核对，才需要清单。手里已有票，这次可以省掉下载。先把整理这件事写成 Skill。'),
      group('sequence', '6.5.4.2', '串起整套报销流程', ['p68'],
        '停在内网上传之前，讲清核对和授权条件。条件齐了才往下走。沿虚线回看审核所需的清单，再讲总 Skill 管哪些事。'),
      group('refine', '6.5.4.3', '从一次返工到自己的 Skill 库', ['p69'],
        '对照同一张票的三种画面，看圆印和边角。只改缩放要求，再用原票复查。一个月是讲师的个人经验。'),
    ]},
    {id: 'tools', number: '6.5.5', title: '我常用的工具搭配', groups: [
      group('domestic', '6.5.5.1', '写材料与查消息', ['p70'],
        '先说国产搭配，再讲豆包检索与千问接入的服务。头条只讲个人找线索的习惯。讲到查淘宝时指向公告标题。'),
      group('choice', '6.5.5.2', '通用选择与中文偏好', ['p71'],
        '三套并排，上面是客户端，下面是模型。第一组用 ChatGPT app 图标，说明 Codex 和 ChatGPT app 都能用 GPT。再标出写中文时的首选和备选，GPT 版本随备选一起出现。'),
    ]},
  ];
  if (plan.map(page => page.id).join() !== [...scenes.keys()].join()) {
    throw new Error('讲述安排和 PPT 页序不一致');
  }
  window.narrationData = {title: '6.5 ' + lesson.title, ppt, resources, pptPlan: {pages: plan}, parts};
  window.narrationAdapters = {
    renderScript: (_, block) => scripts.get(block.ref),
    async enableEditing(article) {
      const {enableScriptEditing} = await import(editor.href);
      await enableScriptEditing(article);
    },
  };
})();
