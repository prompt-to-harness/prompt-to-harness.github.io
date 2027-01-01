// 仅供 9.4 候选页预览。用第 9 章同一套 CourseSketch 图元，正式课件不加载本文件。
(() => {
  const {svg, text, rect, reveal} = window.CourseSketch;
  const rows = [
    {
      role: 'tool', name: '群里接任务', title: '把一句反馈变成复现步骤',
      check: '先列出用户做过的操作，等人确认再动手',
      links: [
        ['飞书 CodeM', 'https://project.feishu.cn/home/news/feishu-codem'],
        ['企微 × CodeBuddy', 'https://www.codebuddy.cn/docs/cli/wecom-bot-setup#_6-消息处理流程和状态指示'],
        ['QoderWork', 'https://docs.qoder.com/zh/qoderwork/im-channels'],
        ['Slack × Vercel', 'https://vercel.com/blog/introducing-vercel-for-slack#answers-in-one-place-speed-up-the-whole-team']
      ]
    },
    {
      role: 'agent', name: '并行试方案', title: '同一个起点，试两种改法',
      check: '各用一份工作目录，拿同一组测试比较结果',
      links: [
        ['Orca', 'https://orca.dev/docs/recipes/parallel-agents#steps'],
        ['amux', 'https://github.com/andyrewlee/amux#how-it-works'],
        ['Codex', 'https://learn.chatgpt.com/docs/environments/git-worktrees'],
        ['Qoder', 'https://docs.qoder.com/zh/qoder/execution-environments#worktree'],
        ['TRAE', 'https://docs.trae.cn/ide_worktree?lang=zh'],
        ['WorkBuddy', 'https://www.codebuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/Worktree-Task']
      ]
    },
    {
      role: 'ctx', name: '后台跟进', title: '人离开工位，任务还能推进',
      check: '先约定做到哪一步，回来核对改动和测试',
      links: [
        ['Orca Bots', 'https://orca.dev/docs/bots/use-cases#fix-a-bug-someone-reports-in-slack'],
        ['OpenAI dots', 'https://developers.openai.com/training/walkthroughs/dots/work-and-codex#build-a-checklist-app-with-codex'],
        ['Stripe Minions', 'https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents'],
        ['Cursor', 'https://cursor.com/blog/agent-computer-use']
      ]
    },
    {
      role: 'ok', name: '看屏幕验收', title: '把出错那一步再走一遍',
      check: '指出哪里不对，改完再用原来的操作复测',
      links: [
        ['Skydive', 'https://learn.chatgpt.com/docs/features/skydive#interrupt-and-steer'],
        ['TraeWork', 'https://docs.trae.cn/work_html-artifacts'],
        ['Claude Code × Chrome', 'https://code.claude.com/docs/en/chrome#example-workflows']
      ]
    }
  ];
  const center = (x, y, label, role, size) => text(x, y, label, {role, size, anchor: 'middle', kind: 'title'});
  const panels = rows.map(({role, name, title, check, links}, i) => {
    const x = 10 + 584 * (i % 2), y = 7 + 157 * Math.floor(i / 2);
    return [
      rect(x, y, 564, 141, {role, radius: 15}),
      rect(x+19, y+17, 149, 34, {role, radius: 17, clean: true}),
      center(x+94, y+34, name, role, 18),
      text(x+186, y+34, title, {kind:'title', size:22, role}),
      text(x+24, y+78, check, {size:19, role:'ink'}),
      text(x+24, y+114, links.map(([name])=>name).join('  ·  '), {size:16, role})
    ];
  });
  const figure = svg('ch09-practices', '四种工作方式和可以试的一步', [
    panels,
    reveal(1, [
      rect(10, 324, 1148, 74, {role:'ink', radius:13}),
      center(584, 361, '不用学完这一页。挑一件你总想做、却没空做的小事，先做出一个能试的版本。', 'ink', 23)
    ])
  ], {height:410});
  const entries = new Map(rows.flatMap(row=>row.links));
  const refs = ['飞书 CodeM', 'Orca', 'Orca Bots', 'OpenAI dots', 'Skydive'].map(name=>({
    kind:'live', group:'实例', text:name, url:entries.get(name)
  }));
  refs.push({kind:'live', group:'图解', text:'Tw93 · 工作方式', url:'https://tw93.fun/2026-03-21/agent#多-agent-如何组织'});
  window.practicePreview = {
    title:'AI 是我们的加速器，你想先试哪一步？',
    lead:'从群里的反馈到屏幕上的结果，挑一件值得加速的小事。',
    steps:['从一个报错看四种工作方式','挑一个想法，给真正会用它的人试一次'],
    html:'<div class="ch09-stage">'+figure+'</div>',
    refs,
    script:[
      '这一页的名字，一个都不用背。还记得咱们做的 JSON Diff 吗？假设同学在飞书群里发了一句，“右边都报错了，怎么下面还留着一张旧图？”\n\n这时候，最有用的一步可能是先问他，报错之前有没有比成功过。飞书的 CodeM 能从群里接任务，等人确认后才上传提审。Orca Bots 的例子里，机器人先把问题复现出来，等人点头了才开始修。\n\n假如旧图该留，只是提示没看见，我们可以试两版。一版把图上方的提示放大，一版直接标在图里。用两份独立的工作目录，就能把两个方案摆在一起看。\n\n如果你得去上课了，也可以让 OpenAI 的 dot 把任务交给 Codex 继续做。回来以后，试着让 Skydive 在屏幕上把刚才输错 JSON 的过程再走一遍。但提示够不够明显，得找刚才那位同学试试。别提醒他，看看他能不能一眼认出这是上一次的结果。',
      '刚才这些办法，选一个用上就够了。哪怕你只学会了把群里那句“怎么又坏了”变成一条下次还能跑的测试，今天就少了一件得靠自己记着的事。\n\n我更期待的是，以前有些想法，光想想得花几个周末，就被咱们搁下了。以后也许一个晚上，你就能做出第一版，第二天拿给真正需要它的人试。\n\nAI 是我们的加速器。这九课带大家入了门。接下来，你最想帮身边的谁，把哪件麻烦事变简单一点？'
    ]
  };
  window.practiceRows = rows;
})();
