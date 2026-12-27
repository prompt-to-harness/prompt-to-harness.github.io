// 8.5 · 从手写 Loop 到 Agent SDK：复用通用 Harness，聚焦业务定制。
(() => {
  'use strict';
  const cuesOnly = document.currentScript?.hasAttribute('data-cues-only');
  const publicSlides = Boolean(window.lesson?.publicSlides);

  const {svg, text, rect, arrow} = cuesOnly ? {} : window.CourseSketch;
  const label = (x, y, value, size = 24, role = 'ink', anchor = 'start') =>
    text(x, y, value, {size, role, anchor});
  const title = (x, y, value, size = 28, role = 'ink', anchor = 'start') =>
    text(x, y, value, {kind: 'title', size, role, anchor});
  const t = (x, y, value, role = 'ink', size = 30) => title(x, y, value, size, role, 'middle');
  const note = (x, y, value, role = 'ink', size = 24) => label(x, y, value, size, role, 'middle');
  const line = (x, y, x2, y2, role = 'ink', via) => arrow(x, y, x2, y2, {role, via, head: 'open'});
  const articles = {
    'p19sdk-step-3': {
      linkLabel: 'OpenAI Agents SDK · The Agent Loop',
      href: 'https://openai.github.io/openai-agents-python/running_agents/#the-agent-loop:~:text=When%20you%20call%20any%20of%20the%20three%20Runner%20methods',
    },
  };

  function bookmarkLink(id) {
    const info = window.ch08Bookmark(id);
    if (!info) return null;
    if (info.kind === 'inspect') {
      return {href: info.url, linkLabel: 'Inspect · ' + info.label};
    }
    return {href: info.url + '#' + id, linkLabel: '代码 · ' + info.label};
  }

  const linksByCue = new Map();
  for (const scene of window.lesson.sourceScenes) {
    if (scene.id !== 'p19sdk') continue;
    for (const cue of scene.cues) {
      if (articles[cue.id]) cue.material = articles[cue.id];
      if (!cue.frame.bookmarks) continue;
      const links = cue.frame.bookmarks.map(bookmarkLink).filter(Boolean);
      if (links.length) {
        cue.inspect = {links};
        linksByCue.set(cue.id, links);
      }
    }
  }

  const lesson = (id, [source, ...stops], heading, lead, parts, ...extraLinks) => {
    const [cue, ...also] = stops.map(n => source + '-step-' + n);
    const links = [...extraLinks];
    for (const key of [cue, ...also]) {
      if (key === 'p19sdk-step-3') links.push(articles[key]);
      const items = linksByCue.get(key);
      if (items) links.push(...items);
    }
    const frame = {
      html: cuesOnly ? null : svg(id, heading, ['<g transform="translate(0 17)">', parts, '</g>'], {height: 460}),
      links: links.filter((item, i) => links.findIndex(other => other.href === item.href) === i),
    };
    return {
      id, title: heading, lead, layout: 'harness-design', view: 'deck84',
      frames: [frame], steps: [heading], cues: [{id: cue, also, frame}],
    };
  };

  const unit = (topic, pages) => pages.map((page, index) => {
    window.lesson.pptCodes[page.id] = '8.5 · ' + (index + 1);
    return {...page, topic};
  });

  // 与 minimal.py 的 ask 同步，仅将 Runner.run 的长行折行。
  const codeSnippet = `async def ask(question, model):
    agent = SandboxAgent(
        name="LeRobot",
        model=model,
        base_instructions=ROLE,
        instructions=INSTRUCTIONS,
        capabilities=[Shell()],
    )
    result = await Runner.run(
        agent, question, max_turns=8,
        run_config=run_config(),
    )
    return result.final_output`;

  const sdkRef = (x, y, width, size, name, href) =>
    `<foreignObject x="${x}" y="${y - 20}" width="${width}" height="40">
      <a xmlns="http://www.w3.org/1999/xhtml" data-reference="article" href="${href}" target="_blank"
        rel="noopener noreferrer" style="font:${size}px/40px sans-serif;color:#096a61;text-underline-offset:4px">${name} ↗</a>
    </foreignObject>`;

  const compareRows = [
    ['多轮循环', '自己写循环，判断下一步', 'Runner.run 调度'],
    ['工具与消息', '定义工具协议，回填结果', 'SDK 封装调用，接续消息'],
    ['查库入口', '专用工具 query(sql)', '通用 Shell 调用 sqlite3'],
    ['SQL 从哪来', '模型编写 SQL', '模型编写 SQL'],
    ['权限边界', '在查询工具里限制 SQL', '在 macOS 上只读授权数据库'],
    ['最后一轮', 'M2 撤掉工具，要求作答', '提示模型作答，仍可请求工具'],
  ];

  const draw = fn => (cuesOnly ? [] : fn());

  const slides = [
    ...unit('8.5 从手写 Loop 到 Agent SDK', [
      lesson('p28', ['p19sdk', 1], '用 OpenAI Agents SDK 再查一次摄像头数量',
        '沿用 8.3 的 D15 原题，跟着 MiniMax-M4 的四轮回复，看模型怎样查库、核对通道并给出答案。', draw(() => [
          t(584, 48, '摄像头最多的数据集有几个摄像头？', 'ink', 34),
          note(584, 99, 'D15  ·  MiniMax-M4  ·  350 份数据集', 'ink', 22),
          ...[
            ['第 1 轮', '查最大值', '两份并列 23 路'],
            ['第 2 轮', '核对通道数', '各有 23 个通道名'],
            ['第 3 轮', '核对通道明细', '3 路视觉 + 20 路触觉'],
            ['第 4 轮', '交付答案', '说明 23 路包含什么'],
          ].map(([turn, action, evidence], i) => {
            const x = 18 + i * 292;
            const role = i === 3 ? 'tool' : 'ink';
            return [
              rect(x, 154, 256, 182, {role, radius:12}),
              note(x+128, 192, turn, role, 21),
              t(x+128, 245, action, role, 27),
              note(x+128, 300, evidence, 'ink', 21),
              i < 3 ? line(x+260, 245, x+288, 245, 'ink') : [],
            ];
          }),
          t(584, 390, '4 轮回复  ·  3 次 Shell 调用  ·  17.89 秒', 'tool', 25),
        ])),

      lesson('p28choice', ['p19sdk', 2], '同一道查库题，为什么选 OpenAI Agents SDK？',
        '四种实现都能组织工具调用。沿用前面的模型和数据，更容易看清 SDK 接手了哪些工作。', draw(() => [
          ...[
            ['Claude Agent SDK', '复用 Claude Code 的循环和内置工具', 'https://code.claude.com/docs/en/agent-sdk/overview'],
            ['smolagents', '让模型写 Python 代码调用工具', 'https://huggingface.co/docs/smolagents/en/index'],
            ['Vercel AI SDK', '在 TypeScript 应用里循环调用工具', 'https://ai-sdk.dev/docs/agents/overview'],
            ['OpenAI Agents SDK', '用 Runner.run 驱动多轮工具调用', 'https://openai.github.io/openai-agents-python/running_agents/#the-agent-loop'],
          ].map(([name, description, href], i) => {
            const y = 36 + i * 56;
            return [
              i === 3 ? rect(18, y-26, 1132, 52, {role:'tool', radius:10}) : [],
              sdkRef(48, y, 345, 25, name, href),
              label(415, y, description, 25),
            ];
          }),
          label(48, 278, '沿用 Python、MiniMax-M4 和同一份数据库，看看手写循环去了哪里。', 25),
          label(48, 325, '4 轮回复、3 次 Shell 调用，代码里只调用一次 Runner.run。', 26, 'tool'),
          label(48, 372, '数据库能不能写、最多跑几轮，仍由我们决定。', 25),
          sdkRef(48, 416, 480, 21, 'OpenAI Agents SDK 文档 · 模型接入', 'https://openai.github.io/openai-agents-python/models/'),
          sdkRef(550, 416, 400, 21, 'Runner 如何执行循环', articles['p19sdk-step-3'].href),
        ])),

      lesson('p29', ['p19sdk', 3], '一次 Runner.run，为什么能查好几轮？',
        'ask 声明助手和工具，Runner 负责循环。开发者决定检索口径、执行权限和轮数预算。', draw(() => [
          rect(18, 12, 548, 408, {role:'tool', radius:14}),
          t(292, 44, 'minimal.py  ·  ask() 主流程', 'tool', 25),
          `<foreignObject x="42" y="76" width="500" height="334">
            <pre xmlns="http://www.w3.org/1999/xhtml" style="margin:0;padding:12px 16px;background:#faf8f2;border:1px solid #c9d2cd;border-radius:8px;font:18px/1.28 ui-monospace,SFMono-Regular,Menlo,monospace;color:#22303c;box-sizing:border-box">${codeSnippet
              .replace(/(Shell\(\)|SandboxAgent|Runner\.run|max_turns=8)/g, '<strong style="color:#0b7467;background:#d7efe5">$1</strong>')}</pre>
          </foreignObject>`,
          ...[
            ['ROLE 和 INSTRUCTIONS', '定义检索任务，给出统计口径和查询策略', 'ink'],
            ['Shell() 和 run_config()', '允许通过 sqlite3 查库，数据库只读', 'tool'],
            ['max_turns=8', '最多允许模型回复 8 次，刚才用了 4 次', 'ink'],
          ].map(([head, desc, role], i) => {
            const y = 12 + i * 141;
            return [
              rect(602, y, 548, 126, {role, radius: 12}),
              title(622, y + 38, head, 25, role),
              label(622, y + 87, desc, 20, 'ink'),
            ];
          }),
        ])),

      lesson('p29limit', ['p19sdk', 4], '同样是给 FineART 找替代品，为什么这次第 4 轮就答完了？',
        '两次都用 MiniMax-M4 查询同一份快照，最多回复 8 轮。沿着记录看，模型在哪一轮拿到了需要的证据？', draw(() => [
          t(584, 34, window.lesson.queries.Q3.text, 'ink', 23),
          ...['指令与路径用法', '查到基准', '找到 18 份候选', '用户收到什么'].map((v,i) =>
            note([152,445,735,1024][i], 93, v, 'ink', 22)),
          ...[
            ['旧版 · 完整需求文档', '相对路径打开失败', '第 4 轮', '第 6 轮', '第 8 轮仍要查', '超限，未交答', 'gate'],
            ['新版 · 8.3 系统提示', '补充路径和查询策略', '第 1 轮', '第 2 轮', '第 4 轮交答', '给出推荐及依据', 'tool'],
          ].map(([version, detail, base, found, result, desc, role], i) => {
            const y = 122 + i * 126;
            return [
              rect(14, y, 1140, 110, {role, radius: 12}),
              t(152, y+34, version, role, 22),
              note(152, y+77, detail, 'ink', 20),
              t(445, y+34, base, 'ink', 24),
              note(445, y+77, 'aloha · 30 fps', 'ink', 21),
              line(552, y+55, 608, y+55, role),
              t(735, y+34, found, 'ink', 24),
              note(735, y+77, 'aloha · 50 fps', 'ink', 21),
              line(842, y+55, 898, y+55, role),
              t(1024, y+34, result, role, 24),
              note(1024, y+77, desc, role, 21),
            ];
          }),
          note(584, 403, '同题各跑三次　　旧版  8 / 8 / 8 轮（第二次超限）　　新版  4 / 7 / 5 轮（均交答）', 'ink', 22),
        ])),

      lesson('p30', ['p19sdk', 5], '换成 SDK，哪些决定还得自己做？',
        '两版都由模型写 SQL。复用 SDK 的循环和工具后，仍要决定执行权限与最后一轮的行为。', draw(() => [
          rect(18, 12, 1132, 330, {role: 'ink', radius: 14}),
          // 表头
          rect(30, 24, 248, 44, {role: 'ink', radius: 8}),
          t(154, 46, '能力维度', 'ink', 22),
          rect(290, 24, 394, 44, {role: 'ink', radius: 8}),
          t(487, 46, '手搭版（8.3–8.4）', 'ink', 22),
          rect(696, 24, 442, 44, {role: 'tool', radius: 8}),
          t(917, 46, 'SDK 单文件版（8.5）', 'tool', 22),

          ...compareRows.map(([dim, manual, sdk], i) => {
            const y = 94 + i * 42;
            return [
              i > 0 ? `<path class="cs-wire" data-role="ink" opacity=".2" d="M36 ${y - 21}H1132"/>` : [],
              t(154, y, dim, 'ink', 21),
              note(487, y, manual, 'ink', 20),
              t(917, y, sdk, 'tool', 21),
            ];
          }),

          rect(18, 358, 1132, 64, {role: 'tool', radius: 12}),
          t(584, 390, 'Runner 能限制总轮数。要给交答留一轮，还得设计最后一轮能做什么。', 'tool', 23),
        ])),
    ]),
  ];

  window.lesson.registerSlides('8.5', slides);
  if (cuesOnly) return;

  document.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('#scene-nav');
    slides.forEach(({id, topic}, i) => {
      const section = document.getElementById(id);
      const link = nav.querySelector(`a[href="#${id}"]`);
      if (!section || !link) return;
      section.querySelector('.scene-kicker').textContent = '第 8 课 · ' + topic;
      if (i === 0) {
        const h = document.createElement('p');
        h.className = 'hd84-level-1';
        h.textContent = topic;
        link.before(h);
      }
      link.classList.add('hd84-page');
    });
  }, {once: true});
})();
