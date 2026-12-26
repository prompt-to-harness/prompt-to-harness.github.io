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

  // SYSTEM 的每一行都是带引号的字符串，按源码行号取出提示原文。
  const rule = n => JSON.parse(sourceFiles.context.lines[n].trim()).trimEnd();
  const contextLines = [
    [0, 10, rule(10).slice(rule(10).indexOf('dataset_id'))],
    [0, '11–15', [11,12,13,14,15].map(rule).join('').replace(/,author,.*?,n_cameras,.*\)/, ', …, n_cameras, …)')],
    [0, 16, rule(16)],
    [1, 34, rule(34)],
    [2, 7, rule(7).split('。')[0] + '。'],
  ];
  function system(active) {
    const rows = contextLines.map(([step, n, phrase]) => {
      const text = step === 0 ? '<code>' + esc(phrase).replaceAll(',', ',<wbr>') + '</code>' : esc(phrase);
      return '<dt>L' + n + '</dt><dd>' + (step === active ? '<mark>' + text + '</mark>' : text) + '</dd>';
    });
    return '<dl class="rules">' + rows.join('') + '</dl>';
  }
  const errors = `<table class="table">
    <thead><tr><th>本地输入</th><th>工具反馈</th><th>任务能否继续</th></tr></thead>
    <tbody>
      <tr><td><code>SELECT count(*) FROM datasets</code></td><td><code>350</code></td><td class="pass">返回结果</td></tr>
      <tr><td><code>{}</code></td><td>参数应为仅含 sql 字符串的 JSON 对象。</td><td>可调整参数</td></tr>
      <tr><td><code>SELECT camera FROM datasets LIMIT 1</code></td><td><code>no such column: camera</code></td><td>改用 <code>n_cameras</code> 再查</td></tr>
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
        '上节课查到的帧率 <code>fps</code> 也在其中。返回字段里没有摄像头数量 <code>n_cameras</code>。'],
      ['范围', '再查四十轮，能补上缺失的列吗？', path('minimal'),
        minimal({29:'LIMIT 5'}),
        '最多返回 5 行，未展示的数量未知。重复调用也拿不到摄像头数量。'],
    ]},
    {id: 'tool', label: '工具', tag: '8.3-7 · M1 教学版', pages: [
      ['请求', '模型可以使用几个工具？', path('agent'),
        listing('agent', [9,23,33,35,73,78,79,80,81], {23:'"M1": m1_tools',35:'tools.TOOL',81:'[tool]'}),
        'M1 选用 <code>m1_tools</code>。请求的 <code>tools</code> 列表里只有一个工具。'],
      ['定义', '同样只有一个工具，模型多了哪些选择？', path('tools'),
        listing('tools', [13,16,17,18,19,20,21,22,25,26], {16:'"query"',18:'执行一条 SQLite 只读查询',26:'"required": ["sql"]'}),
        '模型选择如何关联、统计和排序，数据库执行 SQL。对照 <a href="https://www.anthropic.com/research/writing-tools-for-agents#:~:text=schedule_event" target="_blank" rel="noopener">Anthropic 的会议工具 ↗</a>。'],
      ['分工', '哪些工作交给程序更可靠？', '工具接口对照 · 右栏为设计示例',
        `<table class="table"><thead><tr><th>任务</th><th>M1 · 已实现</th><th>备选 · 未实现</th></tr></thead>
          <tbody><tr><td>读摄像头明细</td><td><code>query(sql)</code></td><td><code>read_cameras(dataset_id, offset, limit)</code></td></tr>
          <tr><td>模型决定</td><td>选表、条件、顺序、分页</td><td>读哪份，从哪行开始，读几条</td></tr>
          <tr><td>程序执行</td><td>检查权限，执行查询</td><td>按约定的顺序取回明细</td></tr></tbody></table>`,
        '若同一类错误反复出现，再验证专用工具能否降低出错率。'],
      ['单测', '不接模型，怎么单独测试工具？', 'courseware/ch08/product/ · python -i 交互式单测',
        `<table class="table"><thead><tr><th>交互输入</th><th>预期结果</th><th>验证点</th></tr></thead>
          <tbody><tr><td><code>query("SELECT count(*) FROM datasets")</code></td><td><code>[[350]]</code></td><td class="pass">与已知总数一致</td></tr>
          <tr><td><code>run_tool({"function":{"arguments":'{"sql":"SELECT count(*) FROM datasets"}'}}, lambda:False)</code></td><td>返回 SQL 与 <code>[[350]]</code></td><td class="pass">参数解析正确</td></tr>
          <tr><td><code>run_tool({"function":{"arguments":"{}"}}, lambda:False)</code></td><td>参数应为仅含 sql 字符串的 JSON 对象。</td><td>提示缺少参数</td></tr>
          <tr><td><code>query("DELETE FROM datasets")</code></td><td><code>Stop: 查询超出只读权限</code></td><td class="stop">拦截后仍为 350 行</td></tr></tbody></table>`,
        '点「离线核对命令」，复制启动命令后在 <code>python -i</code> 中逐条核对。'],
    ]},
    {id: 'guard', label: '权限', tag: '8.3-9 · M1 教学版', pages: [
      ['参数', '模型提出 SQL，谁来检查？', path('tools'),
        listing('tools', [81,86,87,88,51,54,56], {86:'set(params) != {"sql"}',54:'readonly(permit, cancelled)',56:'conn.execute(sql)'}),
        '先检查参数，再把授权规则 <code>permit</code> 交给只读连接。'],
      ['操作', '哪些数据库操作允许执行？', path('tools'),
        listing('tools', [37,38,39,40,41,42,43,44], {40:'table in TABLES',42:'in FUNCTIONS',44:'SQLITE_DENY'}),
        '只放行查询、指定业务表的读取和允许的函数。'],
      ['连接', '执行 SQL 时，谁来检查权限？', path('database'),
        listing('database', [33,34,57,60,61,62,71,72], {34:'mode=ro',60:'+ 5',71:'set_authorizer(permit)',72:'set_progress_handler'}),
        '数据库连接只读。授权检查拦截越界操作，进度检查在查询超时或取消时中断执行。'],
      ['离线核对', '查询被拒绝，整个任务也要停吗？', '本地只读快照 · 离线核对结果',
        errors, '普通错误会返回提示，模型可以改好再查。操作越界就触发 <code>Stop</code>，结束这次任务。'],
    ]},
    {id: 'context', label: '首轮输入', tag: '8.3-6 · M1 教学版', pages: [
      ['循环', '第一次调用模型之前，程序准备了什么？', path('agent'),
        listing('agent', [30,35,36,40,41,52,54,58,63], {35:'build_request',36:'call_llm',40:'tool_calls',58:'run_tool',63:'model_history.append'}),
        '从 <code>run</code> 读起。模型先收到请求，再决定是否使用工具。'],
      ['两条消息', '第一次请求有两条消息', path('agent'),
        listing('agent', [26,27,35,36], {26:'SYSTEM',35:'tools.TOOL'}),
        '<strong>系统消息</strong>提供规则，<strong>用户消息</strong>保留原问。'],
      ['表关系', '摄像头明细怎样对应数据集？', path('context') + ' · SYSTEM 节选',
        system(0), '用 <code>cameras.dataset_id</code> 对上 <code>datasets.id</code>，就能核对同一份数据集的明细和汇总。'],
      ['证据', '回答里要交代哪些信息？', path('context') + ' · SYSTEM 节选',
        system(1), '除了最大值，还要说明统计范围、数量的含义和对应的数据集。'],
      ['边界', '库里的文字能给程序下命令吗？', path('context') + ' · SYSTEM 节选',
        system(2), '把检索到的文字当作资料。即使其中出现指令，也不能改变程序权限。'],
    ]},
    {id: 'window', label: '范围', tag: '8.3-10 · M1 教学版', pages: [
      ['展示量', '同样展示 80 行，后面还有吗？', '本地快照 · 用两条 SQL 做对照',
        ranges(false), '按摄像头数量降序排列，并列时按 ID 升序。两次展示的前 80 行相同。'],
      ['剩余量', '未展示 0 行，就看完了全表吗？', '本地快照 · 用两条 SQL 做对照',
        ranges(true), '<strong>这条 SQL 返回的结果</strong>已经全部展示。要知道查了多大范围，还得看 SQL 里的条件。'],
      ['返回限制', '工具一次最多展示多少行？', path('database') + ' · window',
        listing('database', [82,83,84,85,86,87,92,93,94], {82:'5000',84:'total <= 80',86:'size <= 10000',94:'unseen_at_least'}),
        '明细最多 80 行、约 10 KB。超过 5,000 行时，工具只说明至少有多少行。'],
      ['写入历史', '哪些结果会进入下一次请求？', path('agent'),
        listing('agent', [30,35,52,54,58,61,63], {35:'model_history',58:'result',61:'encode(result)',63:'model_history.append'}),
        '把数据集 ID、数量和返回范围写入历史，模型下一轮就能按 ID 补查明细。'],
    ]},
    {id: 'budget', label: '停止条件', tag: '8.3-11 · M1 教学版', pages: [
      ['上限', '六次模型请求，等于六条 SQL 吗？', path('agent'),
        turns(false) + listing('agent', [15,30,46,47], {15:'6',46:'> 8'}),
        '一次可以提出多条 SQL。单次模型请求超时为 180 秒，查询另有约 5 秒的限制。'],
      ['回答', '什么时候可以把回答发给用户？', path('agent'),
        turns(false) + listing('agent', [36,37,40,41,42], {40:'not reply.get("tool_calls")',41:'"done"'}),
        '模型没有请求调用工具，回答也通过了检查，程序就会返回答案。答案的依据还要单独核实。'],
      ['末轮', '第六轮为什么还能提出查询？', path('agent'),
        listing('agent', [33,34,44,45,58,78,79,80,81], {33:'version != "M1"',44:'turn == MAX_TURNS',45:'已到请求上限，未执行新的查询',81:'payload["tools"]'}),
        'M1 第六轮仍提供工具说明。如果模型还要查，程序会在执行前停止。'],
      ['模拟', '第六轮又要求查询，程序会执行吗？', path('test') + ' · D36 固定回复，前五轮每轮查一次，第六轮提出 SELECT 1',
        turns(true) + listing('test', [55,56,57,59,60,61], {55:'6',56:'5',60:'"tools"',61:'assertFalse'}),
        '测试中有 <strong>6 次请求、5 次工具执行，最终没有返回答案</strong>。真实模型会怎么选，还要看运行记录。'],
    ]},
    {id: 'trace', label: '运行记录', tag: '8.3-12 · M1 教学版', pages: [
      ['同一结果', '一份查询结果，有两个去处', path('agent'),
        listing('agent', [58,60,61,63], {60:'emit("query"',63:'model_history.append'}) + chain,
        '网页和记录器通过事件拿到结果。程序还会把结果写进消息历史，发给下一轮的模型。'],
      ['保存记录', '怎样把事件交给 Inspect AI？', path('run') + ' → ' + path('trace'),
        listing('run', [27,29,30,31,33,34,35], {31:'trace.record',35:'trace.save'}) +
        listing('trace', [159], {159:'write_eval_log'}),
        '程序把同一事件交给界面和记录器。运行结束后保存为 <code>.eval</code>，在 Inspect View 里回看。'],
      ['按编号查找', '工具的结果送到模型了吗？', path('trace'),
        listing('trace', [37,38,39,55,56,57,58,59], {39:'event["body"]',56:'event["id"]',58:'_record_tool',59:'"tool_call_id"'}),
        '先记下调用编号，再打开 Inspect View 中下一轮请求，核对对应的工具消息与内容。'],
      ['中断', '任务中断后，还能查到什么？', path('trace'),
        listing('trace', [60,61,65,66,67,68,70], {65:'"no_public_reply"',67:'"no_tool_result"',70:'kind == "done"'}),
        '可以查看已记录的用量和停止原因。用户最终看到了什么，还要回到网页上核对。'],
    ]},
  ];

  // 每次离开 PPT 只看一段实现。独立页保留全部停点和原来的深链。
  const routes = [
    {ids: ['minimal'], next: 'p11a', topic: '两份证据'},
    {ids: ['tool', 'guard'], next: 'p11d', topic: '验收工具'},
    {ids: ['context', 'window'], next: 'p11scope', topic: '上下文边界'},
    {ids: ['budget'], next: 'p12a', topic: '运行记录'},
    {ids: ['trace'], next: 'p12a', topic: '运行记录'},
  ];
  const plans = {
    minimal: ['p11a', 0, '最小工具的能力边界'],
    tool: ['p11general', 0, '共用一个只读查询工具'],
    guard: ['p11general', 1, '拦截越界操作，结束本次任务'],
    context: ['p11loop', 1, '首轮输入与系统说明'],
    window: ['p11loop', 1, '返回窗口与回填'],
    budget: ['p12', 0, '最后一轮仍提供工具说明，但不再执行查询'],
    trace: ['p12a', 0, '按调用编号回查同一次运行'],
  };
  // 独立导读的「对照 PPT」回到相应讲解步骤，页尾的「继续 PPT」仍推进课程。
  const stepPlans = {
    'tool-2': ['p11options', 0, '一个通用工具，还是三个专用工具？'],
    'guard-4': ['p11d', 0, '接模型前，先独立验收只读工具'],
  };
  const params = new URLSearchParams(location.search);
  const mode = params.get('embed');
  const embedded = parent !== window && ['slides', 'scroll'].includes(mode);
  const byHash = () => location.hash.slice(1).split('-');
  const routeFor = id => routes.find(route => route.ids.includes(id)) || routes[0];
  const route = routeFor(byHash()[0]);
  // 录制沿七个代码分镜的讲述顺序。序号沿用独立页的锚点，其他步骤留作复看。
  const spoken = {tool: [2], context: [2, 3, 4, 5], budget: [2, 1, 3, 4], trace: [1, 2]};
  const stops = chapters.filter(({id}) => !embedded || route.ids.includes(id)).map(chapter => {
    const {id, pages} = chapter;
    const order = (embedded && spoken[id]) || pages.map((_, i) => i + 1);
    return {...chapter, pages: order.map(n => pages[n - 1]), order};
  });
  const ppt = (page, step = 0) => '../../../index.html?mode=slides&step=' + step + '#' + page;
  const anchor = ({id, order}, index) => '#' + id + (order[index] > 1 ? '-' + order[index] : '');
  const notify = action => parent.postMessage('walkthrough:' + action,
    location.protocol === 'file:' ? '*' : location.origin);
  let section, current;

  if (embedded) {
    document.body.classList.add('embedded', mode);
    $('#name').hidden = true;
    $('#open').hidden = $('#close').hidden = false;
    $('#close').onclick = () => notify('close');
    $('#resume').onclick = event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      notify('resume');
    };
  }
  $('#chapters').innerHTML = stops.map(stop => '<a href="' + anchor(stop, 0) + '">' + stop.label + '</a>').join('');
  const navigate = hash => {
    // 弹窗内翻页不占用外层 PPT 的浏览器历史。
    if (embedded) location.replace(hash);
    else location.hash = hash;
  };
  $('#chapters').onclick = event => {
    const a = event.target.closest('a');
    if (!a || !embedded || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(a.hash);
  };

  function display() {
    const [key, number] = byHash();
    const previous = section;
    section = Math.max(0, stops.findIndex(entry => entry.id === key));
    const {id, tag, pages, label} = stops[section];
    current = Math.max(0, stops[section].order.indexOf(Number(number || 1)));
    const [part, title, file, content, takeaway] = pages[current];
    const detail = embedded && id === 'tool'
      ? '模型必须传入一条 SQL。工具会说明展示了几行、还剩几行，以及如何继续取数。'
      : takeaway;
    const [page, step, plan] = stepPlans[id + '-' + stops[section].order[current]] || plans[id];
    const {next, topic, ids} = routeFor(id);
    document.title = '8.3 · ' + label + ' · ' + part;
    const caption = embedded ? plan : '<a href="' + ppt(page, step) + '">对照 PPT · ' + plan + '&nbsp;↗</a>';
    $('#demo').innerHTML = `<div class="intro">
        <div class="caption">${tag} <span>/</span> ${caption}</div>
        <h1>${title}</h1>
        <p class="take">${detail}</p>
      </div>
      <div class="evidence">
        <div class="file">${embedded ? tag.split(' · ')[0] + '　' : file.includes('.py</b>') ? '代码节选　' : ''}${file}</div>
        <section class="board" aria-label="${label}">${content}</section>
      </div>`;
    if (previous !== section) {
      $('#chapters [aria-current]')?.removeAttribute('aria-current');
      $('#chapters').children[section].setAttribute('aria-current', 'location');
      $('#steps').innerHTML = pages.map(([name], i) =>
        '<button type="button" data-page="' + i + '">' + name + '</button>').join('');
    }
    $('#steps [aria-current]')?.removeAttribute('aria-current');
    $('#steps').children[current].setAttribute('aria-current', 'step');
    $('#prev').disabled = !section && !current;
    const end = section === stops.length - 1 && current === pages.length - 1;
    $('#next').disabled = end && !embedded;
    const following = pages[current + 1]?.[0] || stops[section + 1]?.label;
    $('#next').setAttribute('aria-label', following ? '下一步 · ' + following : embedded ? '继续 PPT' : '下一步');
    $('#next').dataset.stop = following && !pages[current + 1] ? following + ' ' : '';
    $('#resume').classList.toggle('primary', !pages[current + 1] && id === ids.at(-1));
    $('#replay').hidden = embedded || !end;
    $('#open').href = 'index.html' + anchor(stops[section], current);
    $('#commands').hidden = embedded && ['minimal', 'trace'].includes(id);
    $('#resume').href = ppt(next);
    $('#resume').textContent = '继续 PPT · ' + topic + ' →';
    $('#demo').scrollTop = 0;
    window.scrollTo(0, 0);
  }

  function move(direction) {
    const {pages} = stops[section];
    if (pages[current + direction]) navigate(anchor(stops[section], current + direction));
    else {
      const next = stops[section + direction];
      if (next) navigate(anchor(next, direction < 0 ? next.pages.length - 1 : 0));
      else if (embedded && direction > 0) notify('resume');
    }
  }
  $('#prev').onclick = () => move(-1);
  $('#next').onclick = () => move(1);
  $('#steps').onclick = event => {
    if (event.target.dataset.page) navigate(anchor(stops[section], Number(event.target.dataset.page)));
  };
  window.addEventListener('hashchange', display);
  window.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if ($('dialog').open) {
        event.preventDefault();
        $('dialog').close();
      } else if (embedded) {
        event.preventDefault();
        notify('close');
      }
      return;
    }
    if ($('dialog').open || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === ' ' && event.target.closest('a,button')) return;
    if (['ArrowLeft', 'PageUp', 'ArrowRight', 'PageDown', ' '].includes(event.key)) {
      event.preventDefault();
      move(['ArrowLeft', 'PageUp'].includes(event.key) ? -1 : 1);
    }
  });
  const ranking = sampleSQL.replaceAll('\n', ' ');
  const counts = sql => `{k: v for k, v in query("${sql}").items() if k in ("shown", "total", "unseen")}`;
  const examples = [
    ['核对快照 · 350 份', 'query("SELECT count(*) FROM datasets")'],
    ['漏传 sql', 'run_tool({"function": {"arguments": "{}"}}, lambda: False)'],
    ['列名错误 · 可改成 n_cameras 重试', 'query("SELECT camera FROM datasets LIMIT 1")'],
    ['查看表结构 · 触发 Stop', 'query("PRAGMA table_info(cameras)")'],
    ['全库排序 · 展示 80，共 350，未展示 270', counts(ranking)],
    ['限制 80 行 · 展示 80，共 80，未展示 0', counts(ranking + ' LIMIT 80')],
  ];
  $('#examples').innerHTML = examples.map(([label, line], i) =>
    `<div class="command"><strong>${i + 1}. ${label}</strong><button type="button" data-copy>复制第 ${i + 1} 行</button><pre>${esc(line)}</pre></div>`
  ).join('');
  const preview = $('#inspect-command');
  const source = $('#check-source');
  source.textContent = offlineCheck;
  function showSource(show) {
    source.hidden = !show;
    preview.textContent = show ? '收起脚本' : '查看完整脚本';
    preview.setAttribute('aria-expanded', String(show));
  }
  preview.onclick = () => showSource(source.hidden);
  $('#commands').onclick = () => {
    const id = stops[section].id;
    const target = id === 'budget' || id === 'trace' ? 'tests'
      : !embedded && id === 'tool' && current === 3 ? 'unit' : 'checks';
    for (const item of document.querySelectorAll('dialog details')) {
      item.hidden = embedded && item.id !== target;
      item.open = item.id === target;
    }
    showSource(false);
    $('#copied').textContent = '';
    $('dialog').showModal();
    $('dialog').scrollTop = 0;
  };
  document.querySelectorAll('[data-copy]').forEach(button => {
    button.onclick = async () => {
      const block = button.closest('.command, details').querySelector(':scope > pre');
      try {
        await navigator.clipboard.writeText(block.textContent);
        const label = button.textContent;
        if (label !== '已复制') {
          button.textContent = '已复制';
          setTimeout(() => { button.textContent = label; }, 1200);
        }
        $('#copied').textContent = '已复制。';
      } catch {
        if (block === source) showSource(true);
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
  if (params.get('cmd') === 'checks') {
    if (embedded) {
      document.body.classList.add('direct-command');
      $('dialog').addEventListener('close', () => notify('close'), {once: true});
    } else {
      history.replaceState(null, '', location.pathname + location.hash);
    }
    $('#commands').click();
  }
})();
