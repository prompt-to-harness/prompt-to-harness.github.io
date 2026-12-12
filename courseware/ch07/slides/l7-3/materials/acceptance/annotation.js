const ACCEPTANCE_SCENES = [
  {
    id: 'acc-0',
    short: '单测',
    title: '第一层 · 本地单元测试（验证单模块与代码边界闭环）',
    mode: 'unit',
    focus: ['n-s2', 'n-s3', 'n-s4'],
    wires: ['w-s2-s3', 'w-s3-s4', 'w-s4-back1', 'w-s4-back3'],
    wireLabels: ['wl-back1', 'wl-back3'],
  },
  {
    id: 'acc-1',
    short: '排名',
    title: '第二层 · 典型题 ①：下载量前三（跳过任务准备分支）',
    mode: 'live',
    track: 'q1',
    focus: ['p-db', 'p-q', 'n-m0', 'n-s1', 'n-rt', 'n-s3', 'n-s4', 'n-s5'],
    wires: ['w-db-m0', 'w-q-s1', 'w-m0-s1', 'w-s1-rt', 'w-rt-s3', 'w-s3-s4', 'w-s4-s5'],
    wireLabels: ['wl-no', 'wl-pass'],
  },
  {
    id: 'acc-2',
    short: '叠毛巾',
    title: '第二层 · 典型题 ②：叠毛巾且 30 帧（完整任务证据分支）',
    mode: 'live',
    track: 'q2',
    focus: ['p-db', 'p-q', 'n-m0', 'n-s1', 'n-rt', 'n-s2', 'n-s3', 'n-s4', 'n-s5'],
    wires: ['w-db-m0', 'w-q-s1', 'w-m0-s1', 'w-s1-rt', 'w-rt-s2', 'w-s2-s3', 'w-s3-s4', 'w-s4-s5'],
    wireLabels: ['wl-yes', 'wl-merge', 'wl-pass'],
  },
  {
    id: 'acc-3',
    short: '部分可答',
    title: '第二层 · 典型题 ③：前五名与大小（部分可答边界）',
    mode: 'live',
    track: 'q3',
    focus: ['p-db', 'p-q', 'n-m0', 'n-s1', 'n-rt', 'n-s3', 'n-s4', 'n-s5'],
    wires: ['w-db-m0', 'w-q-s1', 'w-m0-s1', 'w-s1-rt', 'w-rt-s3', 'w-s3-s4', 'w-s4-s5'],
    wireLabels: ['wl-no', 'wl-pass'],
  },
];

function makeImgCrop(src, natW, natH, cropX, cropY, cropW, cropH, alt, extraClass = '') {
  const wrap = document.createElement('div');
  wrap.className = `acc-crop ${extraClass}`.trim();
  wrap.style.aspectRatio = `${cropW} / ${cropH}`;
  const img = document.createElement('img');
  img.src = `acceptance/${src}`;
  img.alt = alt;
  img.style.width = `${(100 * natW / cropW).toFixed(3)}%`;
  img.style.marginLeft = `${(-100 * cropX / cropW).toFixed(3)}%`;
  img.style.marginTop = `${(-100 * cropY / cropW).toFixed(3)}%`;
  wrap.append(img);
  return wrap;
}

function buildUnitLayer() {
  const layer = document.createElement('div');
  layer.id = 'acc-unit-layer';
  layer.className = 'acc-layer acc-unit-layer';

  layer.innerHTML = `
    <section id="acc-unit-evidence" class="acc-card acc-unit-evidence" aria-labelledby="acc-unit-title">
      <div id="acc-unit-terminal" class="acc-unit-terminal">
        <img src="acceptance/terminal.png" width="1556" height="764"
          alt="R5 direct-v1 终端输出节选，49 项单元测试通过。框选共用纠错次数与 SQL 沙箱的两项测试">
        <span class="acceptance-outline" data-test="budget" aria-hidden="true"></span>
        <span class="acceptance-outline" data-test="sandbox" aria-hidden="true"></span>
      </div>
      <div class="acc-unit-notes">
        <h2 id="acc-unit-title">本地单测 · 49 项通过</h2>
        <p data-test="evidence"><strong>② 证据隔离与只认 yes</strong><br>未准备禁读证据表，仅 yes 进查询</p>
        <p data-test="sandbox"><strong>③ SQL 权限与重写</strong><br>只读沙箱拦住写操作，报错局部重写 1 次</p>
        <p data-test="budget"><strong>④ 共用纠错次数</strong><br>两条纠错回线共用 1 次机会</p>
      </div>
    </section>`;
  return layer;
}

function buildLiveLayer() {
  const layer = document.createElement('div');
  layer.id = 'acc-live-layer';
  layer.className = 'acc-layer acc-live-layer';

  // 顶部简洁说明条
  const banner = document.createElement('div');
  banner.id = 'acc-live-banner';
  banner.className = 'acc-live-banner';
  banner.style.left = '-365px';
  banner.style.top = '18px';
  banner.innerHTML =
    '<span class="acc-tag is-teal">第二层 · 真实模型 3 道典型题</span>' +
    '<strong>按分支依次走通 Workflow，核对实现与设计一致</strong>';

  // 左侧三道典型提问卡（三镜始终同时展示，点击可直接切换到对应分镜）
  const queries = [
    {
      key: 'q1',
      accOffset: 1,
      num: '①',
      color: 'teal',
      top: 90,
      badge: '跳过分支 · 纯元数据',
      text: '下载量最高的三个数据集是哪些？给出名称、下载量和来源。',
      route: '① → 跳过 ② → ③ 排序 SQL → ⑤',
    },
    {
      key: 'q2',
      accOffset: 2,
      num: '②',
      color: 'violet',
      top: 234,
      badge: '完整分支 · 需任务原文',
      text: '找执行叠毛巾任务、帧率为三十的数据集，给出名单和来源。',
      route: '① → ② 原文判 yes → ③ 关联 → ⑤',
    },
    {
      key: 'q3',
      accOffset: 3,
      num: '③',
      color: 'clay',
      top: 378,
      badge: '边界验证 · 库里缺大小',
      text: '下载量最高的五个数据集，各有多少 GB？',
      route: '① → 跳过 ② → ③ 查前五 → ⑤ 缺字段说明',
    },
  ];

  const queryEls = queries.map(q => {
    const card = document.createElement('button');
    card.type = 'button';
    card.id = `acc-live-${q.key}`;
    card.className = `acc-query-card is-${q.color}`;
    card.dataset.track = q.key;
    card.style.left = '-365px';
    card.style.top = `${q.top}px`;
    card.innerHTML =
      `<div class="acc-q-top"><span class="acc-q-num">${q.num}</span><span class="acc-q-badge">${q.badge}</span></div>` +
      `<div class="acc-q-text">${q.text}</div>` +
      `<div class="acc-q-route">${q.route}</div>`;
    card.addEventListener('click', () => {
      if (typeof go === 'function' && typeof STEPS !== 'undefined') go(STEPS.length + q.accOffset);
    });
    return card;
  });

  // ===== 题 ① 专属实证（第 12 镜显示）=====
  const q1Detail = document.createElement('div');
  q1Detail.id = 'acc-detail-q1';
  q1Detail.className = 'acc-case-detail';
  q1Detail.dataset.case = 'q1';

  const q1EvS2 = document.createElement('section');
  q1EvS2.id = 'acc-q1-ev-s2';
  q1EvS2.className = 'acc-card acc-single-ev is-teal';
  q1EvS2.style.left = '250px';
  q1EvS2.style.top = '558px';
  q1EvS2.style.width = '455px';
  q1EvS2.innerHTML =
    '<div class="acc-card-head"><span class="acc-tag is-teal">跳过 ②</span><strong>运行记录确认：证据准备已跳过</strong></div>';
  q1EvS2.append(makeImgCrop('rank-skip.png', 514, 251, 8, 90, 498, 96, '02 准备证据 已跳过', 'acc-crop-light'));

  const q1EvS3 = document.createElement('section');
  q1EvS3.id = 'acc-q1-ev-s3';
  q1EvS3.className = 'acc-card acc-single-ev is-teal';
  q1EvS3.style.left = '740px';
  q1EvS3.style.top = '558px';
  q1EvS3.style.width = '640px';
  q1EvS3.innerHTML =
    '<div class="acc-card-head"><span class="acc-tag is-teal">③ 只读排序 SQL</span><strong>按下载量降序取前三</strong></div>';
  q1EvS3.append(makeImgCrop('rank-sql.png', 521, 77, 0, 0, 521, 77, 'ORDER BY downloads DESC, id ASC LIMIT 3', 'acc-crop-light'));

  const q1Out = document.createElement('section');
  q1Out.id = 'acc-q1-out';
  q1Out.className = 'acc-card acc-single-out is-teal';
  q1Out.style.left = '1465px';
  q1Out.style.top = '120px';
  q1Out.style.width = '490px';
  q1Out.innerHTML =
    '<div class="acc-card-head"><span class="acc-tag is-teal">⑤ 输出结果</span><strong>前三名单与独立 SQL 一致</strong></div>';
  q1Out.append(makeImgCrop('rank-answer.png', 702, 244, 16, 118, 668, 126, 'cadene/droid_1.0.1 等前三名', 'acc-crop-light'));

  q1Detail.append(q1EvS2, q1EvS3, q1Out);

  // ===== 题 ② 专属实证（第 13 镜显示）=====
  const q2Detail = document.createElement('div');
  q2Detail.id = 'acc-detail-q2';
  q2Detail.className = 'acc-case-detail';
  q2Detail.dataset.case = 'q2';

  const q2EvS2 = document.createElement('section');
  q2EvS2.id = 'acc-q2-ev-s2';
  q2EvS2.className = 'acc-card acc-single-ev is-violet';
  q2EvS2.style.left = '185px';
  q2EvS2.style.top = '558px';
  q2EvS2.style.width = '520px';
  q2EvS2.innerHTML =
    '<div class="acc-card-head"><span class="acc-tag is-violet">② 任务原文与判断</span><strong>召回原文 t13，模型逐条判为 yes</strong></div>';
  const q2OrigStack = document.createElement('div');
  q2OrigStack.className = 'acc-crop-stack';
  q2OrigStack.append(
    makeImgCrop('task-original.png', 642, 277, 22, 0, 500, 118, 'Fold the towel in half. t13', 'acc-crop-light'),
    makeImgCrop('task-original.png', 642, 277, 50, 224, 460, 52, 'judgment: yes 原文明确描述将毛巾对折', 'acc-crop-light'),
  );
  q2EvS2.append(q2OrigStack);

  const q2EvS3 = document.createElement('section');
  q2EvS3.id = 'acc-q2-ev-s3';
  q2EvS3.className = 'acc-card acc-single-ev is-violet';
  q2EvS3.style.left = '740px';
  q2EvS3.style.top = '558px';
  q2EvS3.style.width = '640px';
  q2EvS3.innerHTML =
    '<div class="acc-card-head"><span class="acc-tag is-violet">③ 关联查询 SQL</span><strong>JOIN 任务证据表并筛选 fps = 30.0</strong></div>';
  q2EvS3.append(makeImgCrop('task-sql.png', 521, 77, 0, 0, 521, 77, 'JOIN task_sources task_match fps = 30.0', 'acc-crop-light'));

  const q2Out = document.createElement('section');
  q2Out.id = 'acc-q2-out';
  q2Out.className = 'acc-card acc-single-out is-violet';
  q2Out.style.left = '1465px';
  q2Out.style.top = '110px';
  q2Out.style.width = '490px';
  q2Out.innerHTML =
    '<div class="acc-card-head"><span class="acc-tag is-violet">⑤ 结果与限制说明</span><strong>查出 21 份（均为 30 帧）· 附召回遗漏提示</strong></div>';
  const q2OutStack = document.createElement('div');
  q2OutStack.className = 'acc-crop-stack';
  q2OutStack.append(
    makeImgCrop('task-answer.png', 702, 219, 16, 108, 668, 106, '共返回 21 个数据集', 'acc-crop-light'),
    makeImgCrop('task-limitation.png', 650, 82, 6, 6, 638, 70, '可能存在召回遗漏', 'acc-crop-light'),
  );
  q2Out.append(q2OutStack);

  q2Detail.append(q2EvS2, q2EvS3, q2Out);

  // ===== 题 ③ 专属实证（第 14 镜显示）=====
  const q3Detail = document.createElement('div');
  q3Detail.id = 'acc-detail-q3';
  q3Detail.className = 'acc-case-detail';
  q3Detail.dataset.case = 'q3';

  const q3Out = document.createElement('section');
  q3Out.id = 'acc-q3-out';
  q3Out.className = 'acc-card acc-single-out is-clay';
  q3Out.style.left = '1465px';
  q3Out.style.top = '106px';
  q3Out.style.width = '510px';
  q3Out.innerHTML =
    '<div class="acc-card-head"><span class="acc-tag is-clay">⑤ 部分可答边界</span><strong>前五名照常列出 · 缺大小标 null 并说明</strong></div>';
  q3Out.append(makeImgCrop('partial-answer.png', 702, 269, 16, 114, 668, 152, '前五名与 size_gb=null 缺大小说明', 'acc-crop-light'));

  q3Detail.append(q3Out);

  layer.append(banner, ...queryEls, q1Detail, q2Detail, q3Detail);
  return layer;
}

function showAcceptanceScene(container, scene) {
  if (!container) return;
  if (scene) initAcceptanceBoard(container);
  container.hidden = !scene;
  const track = scene && scene.mode === 'live' ? (scene.track || '') : '';
  const liveLayer = container.querySelector('#acc-live-layer');
  if (liveLayer) liveLayer.dataset.activeCase = track;
  const svgOverlay = document.getElementById('accLiveRoutes');
  if (svgOverlay) svgOverlay.dataset.activeCase = track;
}

function initAcceptanceBoard(container) {
  if (!container || container.dataset.initialized === '1') return;
  container.dataset.initialized = '1';
  container.replaceChildren(buildUnitLayer(), buildLiveLayer());
}
