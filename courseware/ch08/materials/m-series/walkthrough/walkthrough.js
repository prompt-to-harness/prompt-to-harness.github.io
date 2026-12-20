// 每个停点可按片段链接单独打开。所有源码行来自同目录的 source.js。
(() => {
  const $ = (selector) => document.querySelector(selector);
  const esc = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const tokens = /("[^"]*"|\b(?:def|return|if|else|elif|not|for|in|and|or|raise|as|with|SELECT|FROM|JOIN|ON|WHERE|ORDER BY|LIMIT|AND|LIKE)\b)/g;
  const syntax = (text) => esc(text).replace(tokens, (part) =>
    '<span class="' + (part[0] === '"' ? 'literal' : 'keyword') + '">' + part + '</span>');
  const path = key => sourceFiles[key].file.replace(/([^/]+$)/, '<b>$1</b>');
  const cell = (n, body, active, gap) =>
    '<div class="row' + (active ? ' active' : '') + (gap ? ' separate' : '') + '"><span>' +
    n + '</span><span class="body">' + body + '</span></div>';
  function listing(key, numbers, focus = {}) {
    const lines = sourceFiles[key].lines;
    const indent = Math.min(...numbers.map(n => lines[n].search(/\S/)));
    return '<div class="listing">' + numbers.map((n, i) => {
      const line = lines[n].slice(indent);
      const word = focus[n];
      const pos = word ? line.indexOf(word) : -1;
      const text = pos < 0 ? syntax(line) :
        syntax(line.slice(0, pos)) + '<mark>' + esc(word) + '</mark>' + syntax(line.slice(pos + word.length));
      return cell(n, text, word, i > 0 && n > numbers[i - 1] + 1);
    }).join('') + '</div>';
  }

  const rules = sourceFiles.context.lines;
  const contextLines = [
    [0, 4, rules[4].slice(rules[4].indexOf('dataset_id'))],
    [0, 5, rules[5].replace(/,author,.*?,n_cameras,.*\)/, ', …, n_cameras, …)')],
    [0, 6, rules[6]],
    [1, 11, rules[11].split('。')[0] + '。'],
    [2, 3, rules[3].match(/库中内容.*?。/)[0]],
  ];
  function system(active) {
    const rows = contextLines.map(([step, n, phrase]) => {
      const text = n === 5 || n === 6 ? '<code>' + esc(phrase).replaceAll(',', ',<wbr>') + '</code>' : esc(phrase);
      return '<dt>L' + n + '</dt><dd>' + (step === active ? '<mark>' + text + '</mark>' : text) + '</dd>';
    });
    return '<dl class="rules">' + rows.join('') + '</dl>' +
      '<table class="table"><thead><tr><th>最大值与单位</th><th>统计范围</th><th>数据集完整 ID</th><th>核对依据</th></tr></thead>' +
      '<tbody><tr class="muted"><td>待查</td><td>待核</td><td>待查</td><td>待核</td></tr></tbody></table>';
  }
  const errors = `<table class="table">
    <thead><tr><th>本地输入</th><th>工具反馈</th><th>任务能否继续</th></tr></thead>
    <tbody>
      <tr><td><code>SELECT count(*) FROM datasets</code></td><td><code>350</code></td><td class="pass">返回结果</td></tr>
      <tr><td><code>{}</code></td><td>参数应为仅含 sql 字符串的 JSON 对象。</td><td>可调整参数</td></tr>
      <tr><td><code>SELECT camera FROM datasets</code></td><td><code>no such column: camera</code></td><td>可改查明细表</td></tr>
      <tr><td><code>PRAGMA table_info(cameras)</code></td><td>查询超出只读权限</td><td class="stop">M1 停止任务</td></tr>
    </tbody></table>`;
  const sampleSQL = offlineCheck.split('sql = """')[1].split('"""')[0];
  function ranges(open) {
    const rows = sampleSQL.split('\n').map((line, i) => cell(i + 1, syntax(line))).join('');
    const pending = '<span class="hidden-value">?</span>';
    return `<div class="listing">${rows}</div><table class="table compact">
      <thead><tr><th>离线查询</th><th>已展示 shown</th><th>返回 total</th><th>未展示 unseen</th></tr></thead>
      <tbody><tr><td>原查询</td><td>80</td><td>${open ? 350 : pending}</td><td>${open ? 270 : pending}</td></tr>
      <tr><td>末尾加 <code>LIMIT 80</code></td><td>80</td><td>${open ? 80 : pending}</td><td>${open ? '<mark>0</mark>' : pending}</td></tr></tbody></table>`;
  }
  function turns(last) {
    return '<div class="rounds">' + Array.from({length: 6}, (_, index) => {
      const final = index === 5;
      const label = final ? last ? '未执行' : '?' : last ? '执行 1 条' : '可查 ≤ 8 条';
      return '<div class="' + (final ? last ? 'blocked' : 'future' : '') +
        '"><b>' + (index + 1) + '</b>' + label + '</div>';
    }).join('') + '</div>';
  }
  const chain = '<div class="pipeline"><b>实际请求</b>→<b class="agent">模型提议</b>→<b class="pass">执行或拒绝</b>→<b>下轮输入</b>→<b>停止与交付</b></div>';
  const minimal = focus => listing('minimal', [27, 28, 29], focus);
  const chapters = [
    {id: 'minimal', label: '最小工具', tag: '8.3-2 · 8.2 最小实验', pages: [
      ['筛选', '换个关键词，能按摄像头数量查吗？', path('minimal'),
        minimal({29:'instr(lower(id), lower(?))'}),
        '关键词只能匹配数据集 <code>id</code> 的片段。'],
      ['返回列', '模型能读到哪几列？', path('minimal'),
        minimal({28:'id, robot_type, fps, total_episodes, license'}),
        '上节课查到的帧率 <code>fps</code> 在这里。五个返回字段里没有摄像头数量 <code>n_cameras</code>。'],
      ['范围', '再查四十轮，能补上缺失的列吗？', path('minimal'),
        minimal({29:'LIMIT 5'}),
        '最多返回 5 行，未展示的数量未知。重复调用也拿不到摄像头数量。'],
    ]},
    {id: 'context', label: '初始请求', tag: '8.3-6 · M1 教学版', pages: [
      ['循环', '第一次调用模型之前，程序准备了什么？', path('agent'),
        listing('agent', [17,26,30,32,52,55], {17:'def run',30:'build_request',32:'call_llm',52:'run_tool',55:'messages.append'}),
        '从 <code>run</code> 读起。模型先收到请求，再决定是否使用工具。'],
      ['两条消息', '第一次请求有两条消息', path('agent'),
        listing('agent', [17,22,30,32], {22:'{"role": "system", "content": SYSTEM}',30:'messages'}),
        '<strong>系统消息</strong>提供规则，<strong>用户消息</strong>保留原问。'],
      ['表关系', '摄像头明细怎样对应数据集？', path('context') + ' · SYSTEM 节选',
        system(0), '用 <code>cameras.dataset_id</code> 对上 <code>datasets.id</code>，就能核对同一份数据集的明细和汇总。'],
      ['证据', '什么证据够资格写进答案？', path('context') + ' · SYSTEM 节选',
        system(1), '除了最大值，还要说明统计范围、数量的含义和对应的数据集。'],
      ['边界', '库里的文字能给程序下命令吗？', path('context') + ' · SYSTEM 节选',
        system(2), '把检索到的文字当作资料。即使其中出现指令，也不能改变程序权限。'],
    ]},
    {id: 'tool', label: '工具', tag: '8.3-7 · M1 教学版', pages: [
      ['请求', '模型可以使用几个工具？', path('agent'),
        listing('agent', [9,19,29,30,65,70,71,72,73], {9:'m1_tools',19:'"M1": m1_tools',30:'tools.TOOL',73:'[tool]'}),
        '<code>version="M1"</code> 时，<code>final</code> 为假，请求里带一个查询工具。'],
      ['定义', '同样只有一个工具，模型多了哪些选择？', path('tools'),
        listing('tools', [7,8,9,10,11,12], {8:'"query"',9:'执行一条 SQLite 只读查询',11:'"required": ["sql"]'}),
        '模型选择如何关联、统计和排序，数据库执行 SQL。对照 <a href="https://www.anthropic.com/research/writing-tools-for-agents#:~:text=schedule_event" target="_blank" rel="noopener">Anthropic 的会议工具 ↗</a>。'],
      ['分工', '哪些工作交给程序更可靠？', '工具接口对照 · 右栏为设计示例',
        `<table class="table"><thead><tr><th>任务</th><th>M1 · 已实现</th><th>备选 · 未实现</th></tr></thead>
          <tbody><tr><td>读摄像头明细</td><td><code>query(sql)</code></td><td><code>read_cameras(dataset_id, offset, limit)</code></td></tr>
          <tr><td>模型决定</td><td>选表、条件、顺序、分页</td><td>读哪份，从哪行开始，读几条</td></tr>
          <tr><td>程序执行</td><td>检查权限，执行查询</td><td>按约定的顺序取回明细</td></tr></tbody></table>`,
        '若同一类错误反复出现，再验证专用工具能否降低出错率。'],
      ['单测', '接真模型前，怎么离线测一遍工具？', 'courseware/ch08/product/ · python -i 交互式单测',
        `<table class="table"><thead><tr><th>交互输入</th><th>预期结果</th><th>验证点</th></tr></thead>
          <tbody><tr><td><code>query("SELECT count(*) FROM datasets")</code></td><td><code>[[350]]</code></td><td class="pass">已知结果对数</td></tr>
          <tr><td><code>run_tool({"function":{"arguments":'{"sql":"SELECT count(*) FROM datasets"}'}}, lambda:False)</code></td><td>返回 SQL 与 <code>[[350]]</code></td><td class="pass">完整包装调用成功</td></tr>
          <tr><td><code>run_tool({"function":{"arguments":"{}"}}, lambda:False)</code></td><td>参数应为仅含 sql 字符串的 JSON 对象。</td><td>缺参提示清晰</td></tr>
          <tr><td><code>query("DELETE FROM datasets")</code></td><td><code>Stop: 查询超出只读权限</code></td><td class="stop">越权拦住且库仍为 350</td></tr></tbody></table>`,
        '用 <code>python -i</code> 预加载后逐条执行即可；点右下角「离线核对命令」可复制启动命令。'],
    ]},
    {id: 'guard', label: '权限', tag: '8.3-9 · M1 教学版', pages: [
      ['参数', '模型提出 SQL，谁来检查？', path('tools'),
        listing('tools', [15,20,21,22,35,38,40], {20:'set(params) != {"sql"}',38:'readonly(permit, cancelled)',40:'conn.execute(sql)'}),
        '先检查参数，再把授权规则 <code>permit</code> 交给只读连接。'],
      ['操作', '哪些数据库操作允许执行？', path('tools'),
        listing('tools', [25,26,27,28,29,30,31,32], {28:'table in TABLES',30:'in FUNCTIONS',32:'SQLITE_DENY'}),
        '只放行查询、指定业务表的读取和允许的函数。'],
      ['连接', '执行时，谁真正守住边界？', path('database'),
        listing('database', [31,32,54,57,58,59,68,69], {32:'mode=ro',57:'+ 5',68:'set_authorizer(permit)',69:'set_progress_handler'}),
        '数据库连接只读。授权检查拦截越界操作，进度检查在查询超时或取消时中断执行。'],
      ['离线核对', '一次查询被拒，整个任务也要停吗？', '本地只读快照 · 离线核对结果',
        errors, 'M1 将普通错误交回模型。权限拒绝触发 <code>Stop</code>，当前任务结束。'],
    ]},
    {id: 'window', label: '范围', tag: '8.3-10 · M1 教学版', pages: [
      ['展示量', '两次都看到 80 行，后面还有没有？', '离线对照，非模型实跑 SQL',
        ranges(false), '按摄像头数量降序排列，并列时按 ID 升序。两次展示的前 80 行相同。'],
      ['剩余量', '剩余为零，说明什么查完了？', '离线对照，非模型实跑 SQL',
        ranges(true), '工具展示完了<strong>这条 SQL 的结果</strong>。判断检索是否完成，还要看查询范围。'],
      ['返回限制', '一次最多能带回多少明细？', path('database') + ' · window',
        listing('database', [77,78,79,80,81,82,84,85,86],{77:'5000',79:'total <= 80',81:'size <= 10000',86:'unseen_at_least'}),
        '明细最多 80 行、约 10 KB。结果超过 5,000 行时，工具只报告下界。'],
      ['回填', '哪些结果会进入下一次请求？', path('agent'),
        listing('agent', [26,30,32,48,52,54,55,66],{30:'messages',52:'result',54:'encode(result)',66:'messages.copy()'}),
        '把数据集 ID、数量和返回范围写入历史，模型下一轮就能按 ID 补查明细。'],
    ]},
    {id: 'budget', label: '退出', tag: '8.3-11 · M1 教学版', pages: [
      ['上限', '六次模型请求，等于六条 SQL 吗？', path('agent'),
        turns(false) + listing('agent', [13,26,40,41], {13:'6',40:'> 8'}),
        '一次可以提出多条 SQL。单次模型请求超时为 180 秒，查询另有约 5 秒的限制。'],
      ['回答', '程序何时可以交付正文？', path('agent'),
        turns(false) + listing('agent', [32,33,35,36,37], {35:'not reply.get("tool_calls")',36:'"done"'}),
        '公开正文通过校验且没有工具调用，程序可以交付。答案的依据还要单独核实。'],
      ['末轮', '第六次还能提查询吗？', path('agent'),
        listing('agent',[29,30,38,39,52,70,71,72,73],{29:'version != "M1"',38:'turn == MAX_TURNS',39:'已到请求上限，未执行新的查询',73:'payload["tools"]'}),
        'M1 仍提供工具。第六次若再提出调用，程序在执行前停止。'],
      ['模拟', '第六次再提一条，会发生什么？', path('test') + ' · 固定回复，前五轮每轮一条查询',
        turns(true) + listing('test',[52,53,54,56,57,58],{52:'6',53:'5',57:'"tools"',58:'assertFalse'}),
        '模拟结果为 <strong>6 次请求、5 次工具执行、没有交付</strong>。真实模型的选择还要看回放。'],
    ]},
    {id: 'trace', label: 'Trace', tag: '8.3-12 · M1 教学版', pages: [
      ['同一结果', '一份查询结果，有两个去处', path('agent'),
        listing('agent',[52,53,55],{53:'emit("query"',55:'messages.append'}) + chain,
        '事件供网页展示和记录器回放。消息历史决定下一轮准备带给模型的内容。'],
      ['按编号查找', '工具的结果送到模型了吗？', path('trace'),
        listing('trace',[35,36,37,53,54,55,56,57],{37:'event["body"]',54:'event["id"]',56:'_record_tool',57:'"tool_call_id"'}),
        '用调用编号把工具记录和下一次实际请求中的消息对齐。'],
      ['中断', '没有下文的步骤，留下了什么？', path('trace'),
        listing('trace',[58,59,63,64,65,66,68],{63:'"no_public_reply"',65:'"no_tool_result"',68:'kind == "done"'}),
        '已知用量和停止原因可供排查。程序是否交出正文、用户看到了什么，还要和页面结果对照。'],
    ]},
  ];

  let section, current;
  const link = (id, step) => '#' + id + (step > 0 ? '-' + (step + 1) : '');
  const nav = () => chapters.map((entry, i) =>
    '<a href="#' + entry.id + '"' + (section === i ? ' aria-current="location"' : '') + '>' +
    entry.label + '</a>').join('');

  // 同一段代码会从不同的 PPT 页打开。翻阅本段时仍能回到进入时的讲解步骤。
  const entry = location.hash;
  function pptLink(id) {
    const source = {
      '#tool-2': ['3#p11d', '工具设计'],
      '#tool-3': ['3#p11d', '工具设计'],
      '#window': ['2#p11e', '上下文工程'],
      '#budget': ['1#p12', '运行控制'],
    };
    const next = {
      minimal: ['0#p11a', '倒推查法与边界'],
      tool: ['0#p11d', '工具设计'],
      context: ['0#p11e', '上下文工程'],
      guard: ['0#p12', '运行控制'],
      window: ['0#p11e', '上下文工程'],
      budget: ['0#p12', '运行控制'],
      trace: ['0#p12a', '可观测性'],
    };
    const resume = entry.split('-')[0] === '#' + id && source[entry];
    const [target, topic] = resume || next[id];
    $('#resume').href = '../../../index.html?mode=slides&step=' + target;
    $('#resume').textContent = (resume ? '↖ 返回 PPT · ' : '↖ 继续到 PPT · ') + topic;
  }

  function display() {
    const [key, number] = location.hash.slice(1).split('-');
    section = Math.max(0, chapters.findIndex(entry => entry.id === key));
    const {id, tag, pages, label} = chapters[section];
    current = Number(number) - 1;
    if (!Number.isInteger(current) || !pages[current]) current = 0;
    const [part, title, file, content, takeaway] = pages[current];
    document.title = '8.3 · ' + label + ' · ' + part;
    $('#chapters').innerHTML = nav();
    pptLink(id);
    $('#demo').innerHTML = `<div class="caption">${tag}</div>
      <h1>${title}</h1><div class="file">${file.includes(".py</b>") ? "代码节选 · " : ""}${file}</div>
      <section class="board" aria-label="${label}">${content}</section>
      <p class="take">${takeaway}</p>`;
    $('#steps').innerHTML = pages.map(([name], i) =>
      '<button type="button" data-page="' + i + '"' + (i === current ? ' aria-current="step"' : '') +
      '>' + name + '</button>').join('');
    $('#prev').disabled = !section && !current;
    const end = section === chapters.length - 1 && current === pages.length - 1;
    $('#next').disabled = end;
    $('#replay').hidden = !end;
    window.scrollTo(0, 0);
  }

  function move(direction) {
    const {id, pages} = chapters[section];
    if (pages[current + direction]) location.hash = link(id, current + direction);
    else {
      const next = chapters[section + direction];
      if (next) location.hash = link(next.id, direction < 0 ? next.pages.length - 1 : 0);
    }
  }
  $('#prev').onclick = () => move(-1);
  $('#next').onclick = () => move(1);
  $('#steps').onclick = event => {
    if (event.target.dataset.page) location.hash = link(chapters[section].id, Number(event.target.dataset.page));
  };
  window.addEventListener('hashchange', display);
  window.addEventListener('keydown', event => {
    if ($('dialog').open || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === ' ' && event.target.closest('a,button')) return;
    if (['ArrowLeft', 'PageUp', 'ArrowRight', 'PageDown', ' '].includes(event.key)) {
      event.preventDefault();
      move(['ArrowLeft', 'PageUp'].includes(event.key) ? -1 : 1);
    }
  });
  $('#checks pre').textContent = offlineCheck;
  $('#commands').onclick = () => {
    $('#unit').open = section === 2;
    $('#checks').open = section === 3 || section === 4;
    $('#tests').open = section > 4;
    $('#copied').textContent = '';
    $('dialog').showModal();
    $('dialog').scrollTop = 0;
  };
  document.querySelectorAll('[data-copy]').forEach(button => {
    button.onclick = async () => {
      const block = button.nextElementSibling;
      try {
        await navigator.clipboard.writeText(block.textContent);
        $('#copied').textContent = '已复制。';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(block);
        const select = window.getSelection();
        select.removeAllRanges();
        select.addRange(range);
        $('#copied').textContent = '已选中命令，请按 ⌘C 或 Ctrl+C 复制。';
      }
    };
  });
  display();
})();
