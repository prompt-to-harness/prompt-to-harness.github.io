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
  const box = (x, y, w, value, role = 'ink', size = 26) => [
    rect(x - w / 2, y - 28, w, 56, {role, radius: 13}), t(x, y, value, role, size),
  ];

  const articles = {
    'p19sdk-step-2': {
      linkLabel: 'OpenAI Agents SDK · The Agent Loop',
      href: 'https://openai.github.io/openai-agents-python/running_agents/#the-agent-loop:~:text=When%20you%20call%20any%20of%20the%20three%20Runner%20methods',
    },
  };

  function bookmarkLink(id) {
    const info = window.ch08Bookmark(id);
    if (!info) return null;
    if (info.kind === 'inspect') {
      return publicSlides
        ? null
        : {href: info.url, linkLabel: 'Inspect · ' + info.label};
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
      if (key === 'p19sdk-step-2') links.push(articles[key]);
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

  const codeSnippet = `async def ask(question, model, session, audit):
    shell = Shell()
    shell.bind(session)
    agent = Agent(
        name="LeRobot",
        instructions=instructions(),
        model=model,
        tools=shell.tools(),
        model_settings=SETTINGS,
    )
    result = await Runner.run(
        agent, question, max_turns=TURNS,
        hooks=audit, run_config=CONFIG,
    )
    return result.final_output`;

  const compareRows = [
    ['Agent Loop', '自己实现 for 循环', 'SDK 提供（Runner.run）'],
    ['工具调用协议', '自己拼 Schema 与解析', 'SDK 提供（标准封装）'],
    ['工具结果回填', '自己维护 messages', 'SDK 提供（自动接续）'],
    ['数据库查询工具', '自己设计与开发', '通用 Shell（SDK 内置）'],
    ['SQL 查询逻辑', '开发者预先实现/约束', '模型自主探表并编写'],
    ['业务需求表达', '提示词 + 业务代码', '主要通过提示词 + 安全沙箱'],
  ];

  const draw = fn => (cuesOnly ? [] : fn());

  const slides = [
    ...unit('8.5 从手写 Loop 到 Agent SDK', [
      lesson('p28', ['p19sdk', 1], '开篇亮成品 · 用 OpenAI Agents SDK 跑通同一道摄像头题',
        '沿用 8.3 原题 D15「摄像头最多的数据集有几个摄像头？」：不写专用数据库工具、不手写 Agent Loop，仅靠 OpenAI Agents SDK + 通用 Shell，4 轮 32.8 秒完整答对。课堂直接切 Inspect View 逐轮查看。', draw(() => [
          rect(18, 12, 1132, 54, {role: 'ink', radius: 10}),
          t(584, 39, 'D15 原问（同 8.3）：摄像头最多的数据集有几个摄像头？', 'ink', 25),
          ...[
            ['第 1 轮 · 探表结构', 'sqlite3 ".schema"', '查 350 份总数与样本', 'tool'],
            ['第 2 轮 · 聚合排序', 'GROUP BY dataset_id', '查出 23 路并列 2 份', 'tool'],
            ['第 3 轮 · 核对明细', '查 2 份全部通道名', '辨认 3 视觉 + 20 触觉', 'tool'],
            ['第 4 轮 · 完整交付', 'finish = stop', '输出口径、范围与提醒', 'ink'],
          ].map(([head, l1, l2, role], i) => {
            const x = 18 + i * 292;
            const cx = x + 128;
            return [
              rect(x, 94, 256, 218, {role, radius: 14}),
              box(cx, 140, 220, head, role, 21),
              t(cx, 210, l1, 'ink', 21),
              note(cx, 262, l2, 'ink', 19),
              i < 3 ? line(x + 260, 202, x + 288, 202, 'tool') : [],
            ];
          }),
          rect(18, 340, 1132, 76, {role: 'tool', radius: 12}),
          t(584, 378, 'SDK 版 4 轮 · 32.8 秒完整答对（对比 8.3 手搭版 3–4 轮 · 约 20 秒，零手写循环与专用工具）', 'tool', 22),
        ])),

      lesson('p29', ['p19sdk', 2, 3], '通用 Harness 可共用：14 行接入 SDK，精力留在业务定制',
        '不同 Agent 产品背后的循环调度、工具协议、结果回填与通用执行能力高度共通，可直接交由成熟 SDK 共用；开发者把精力集中在业务需求口径、只读安全沙箱以及运行审计与默认行为定制上。', draw(() => [
          // 左栏：14 行核心代码
          rect(18, 16, 556, 404, {role: 'tool', radius: 14}),
          t(296, 54, '直接复用 SDK 通用 Harness（main.py · 14 行）', 'tool', 23),
          `<path class="cs-wire" data-role="tool" opacity=".35" d="M36 78H556"/>`,
          `<foreignObject x="32" y="86" width="528" height="282">
            <pre xmlns="http://www.w3.org/1999/xhtml" style="margin:0;padding:10px 12px;background:#faf8f2;border:1px solid #c9d2cd;border-radius:8px;font:12.5px/1.34 ui-monospace,SFMono-Regular,Menlo,monospace;color:#22303c;overflow:hidden;box-sizing:border-box">${codeSnippet
              .replace(/&/g, '&amp;').replace(/</g, '&lt;')
              .replace(/(Shell\(\)|Agent\(|Runner\.run\()/g, '<strong style="color:#0b7467;background:#d7efe5;padding:0 3px;border-radius:3px">$1</strong>')}</pre>
          </foreignObject>`,
          note(296, 396, '两层抽象：运转骨架（Runner） + 底层原语（bash/read/write）', 'tool', 18),

          line(580, 218, 610, 218, 'tool'),

          // 右栏：3 张业务定制卡
          ...[
            ['① 业务需求与检索口径', 'REQUIREMENT.md → support/prompt.py', '机器人归并、摄像头与统计口径直接通过提示词表达', 'ink'],
            ['② 业务安全边界（必守）', 'support/isolate.py · sandbox-exec 只读沙箱', '仅放行 sqlite3/head/tail/grep/wc · 10 秒 / 64KB 截断', 'gate'],
            ['③ 审计与默认行为定制', 'support/runtime.py · 关远程追踪 + 审计日志', 'FineART 撞 MaxTurnsExceeded → 8.4 末轮收口思路直接复用', 'tool'],
          ].map(([head, sub, desc, role], i) => {
            const y = 16 + i * 139;
            return [
              rect(616, y, 534, 124, {role, radius: 12}),
              title(636, y + 34, head, 23, role),
              title(636, y + 68, sub, 19, 'ink'),
              label(636, y + 102, desc, 18, 'ink'),
            ];
          }),
        ])),

      lesson('p30', ['p19sdk', 4], '8.3 手搭版 vs 8.5 SDK 版：复用通用底座，聚焦业务价值',
        '前面几节亲手从零搭建一遍，是为了看透 Agent 的工作原理；实际做产品时，优先看看成熟 SDK 已经帮你解决了多少通用 Harness 问题，把开发精力集中在真正有业务价值的定制与评测上。', draw(() => [
          rect(18, 12, 1132, 330, {role: 'ink', radius: 14}),
          // 表头
          rect(30, 24, 248, 44, {role: 'ink', radius: 8}),
          t(154, 46, '能力维度', 'ink', 22),
          rect(290, 24, 394, 44, {role: 'ink', radius: 8}),
          t(487, 46, '8.3 手搭版（M1–M3）', 'ink', 22),
          rect(696, 24, 442, 44, {role: 'tool', radius: 8}),
          t(917, 46, '8.5 SDK 试作版（OpenAI Agents SDK）', 'tool', 22),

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
          t(584, 390, '先亲手搭建看透原理 → 真做产品时放心复用成熟 SDK，把精力留给业务定制与评测', 'tool', 23),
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
