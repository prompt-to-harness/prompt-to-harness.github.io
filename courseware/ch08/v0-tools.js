// 讲师与公开课件共用的 8.3 视图。讲述稿保留原场景和编辑坐标。
(() => {
  'use strict';
  const {publicSlides, pptCodes} = window.lesson;
  const {text, svg, rect, arrow, paper, folder, bubble} = window.CourseSketch;
  const body = (x,y,v,size=23,role='ink') => text(x,y,v,{size,role});
  const h = (x,y,v,size=29,role='ink') => text(x,y,v,{kind:'title',size,role});
  const mid = (x,y,v,size=25,role='ink') => text(x,y,v,{anchor:'middle',size,role,kind:'title'});
  const code = (x,y,v,size=21,role='ink') => text(x,y,v,{kind:'code',size,role});
  const box = (x,y,w,height,role='ink') => rect(x,y,w,height,{radius:7,role});
  const shade = (x,y,w,height,role='ctx') => `<rect data-role="${role}" fill="var(--cl)" x="${x}" y="${y}" width="${w}" height="${height}" rx="6"/>`;
  const line = (x,y,u,v,role='ink',dash=false) => arrow(x,y,u,v,{head:'none',role,dash,clean:true});
  const to = (x,y,u,v,role='ink',via) => arrow(x,y,u,v,{head:'solid',role,via});
  const terminal = (x,y,w,height,rows) => [
    `<rect class="v0-term" x="${x}" y="${y}" width="${w}" height="${height}" rx="9"/>`,
    rows.map(([v,top,alt],i)=>{
      const row = Array.isArray(v)
        ? v.map(([offset,value])=>code(x+offset,y+top,value,21)).join('')
        : code(x+23,y+top,v,i?22:21);
      return `<g class="v0-out ${alt?'v0-command':''}">${row}</g>`;
    }),
  ];
  const shots='materials/m-series/inspect/';
  const source = key => key.startsWith('design/') ? 'materials/external/'+key+'.png' : shots+(key==='m3-d31'?'':'83/')+key+'.png';
  // 讲师机从图中直达对应的原始记录。无本机日志的静态课件仍可放大原图。
  function shot(key,x,y,w,height,view,width,pixels,target) {
    const area = `x="${x-2}" y="${y-2}" width="${w+4}" height="${height+4}" rx="7"`;
    const action = target && target.url
      ? `<a href="${target.url}" target="_blank" rel="noopener" data-no-image-preview aria-label="${target.label}"><rect ${area} fill="transparent" style="cursor:pointer"/></a>`
      : publicSlides ? `<rect data-shot="${key}" aria-label="放大原图 ${key}" role="button" tabindex="0" ${area} fill="transparent"/>` : '';
    return `<rect class="v0-shot-frame" ${area}/>
      <svg x="${x}" y="${y}" width="${w}" height="${height}" viewBox="${view}" preserveAspectRatio="xMinYMid meet" overflow="hidden">
      <image width="${width}" height="${pixels}" href="${source(key)}"/></svg>${action}`;
  }
  const cardBg = (x,y,w,height,rx=10) => `<rect class="v0-card" x="${x}" y="${y}" width="${w}" height="${height}" rx="${rx}"/>`;
  const pillTag = (x,y,w,height,label,role='ctx',size=20) => [
    shade(x,y,w,height,role),
    text(x+w/2,y+height/2,label,{anchor:'middle',size,role,kind:'title'})
  ];
  // 统一全宽画幅锚点，避免单页内容偏移且确保右上角避让人像框（x>880, y<90）。
  const fullBounds = '<rect width="1168" height="444" fill="none" pointer-events="none"/>';
  const link = (label,url,logId) => ({label,url,logId});
  // 源码按分镜取实际锚点。共用同一个终端编号的两段口播可能打开不同位置。
  const storyLinks = id => publicSlides ? [] : window.ch08Storyboard['8.3']
    .find(item => item.id === id).sources.map(({label,url}) => link(label,url));
  const frameLinks = id => {
    if (publicSlides) return [];
    const {frame} = window.lesson.sourceScenes.flatMap(scene => scene.cues).find(cue => cue.id === id);
    return [frame, ...(frame.links || [])].map(item => link(item.linkLabel,item.href));
  };
  const bookmark = (label,id) => link(label,window.ch08Bookmark(id).url,id);
  const topics=['定交付条件','设计并验收只读工具','上下文工程','运行控制与验收'];
  let part=1;
  const pages=[];
  const cuesOnly=document.currentScript?.hasAttribute('data-cues-only');
  const step=(cue,parts,...links)=>({cue,parts,links});
  const generalCue=n=>'v0-8.3-7-'+n;
  const specialCue=n=>'v0-8.3-9-'+n;
  function page(id,heading,lead,...steps) {
    const frames = steps.map(({cue,parts,links,label,legacyCue},i)=>({
      label,legacyCue,
      html:cuesOnly?null:svg(id+'-v0-'+i,heading,parts,{height:450}), links,
      topic:topics[part-1], cue,
    }));
    pptCodes[id]='8.3.'+part+' · '+(1+pages.filter(p=>p.part===part).length);
    pages.push({id,title:heading,lead,part,topic:frames[0].topic,layout:'harness-design',view:'v0',
      steps:frames.map(f=>f.label||heading),frames,cues:frames.map((f,i)=>({id:f.cue,also:steps[i].also,frame:f}))});
  }

  // 一页对应一个教学判断。保留讲述稿的独立段落坐标，实测与读图分步。
  // 从演示页切到日志和源码后，逐字稿有独立的讲述段。两边共用链接，保留稿件的行号提示。
  const record = id => publicSlides ? null : bookmark(window.ch08Bookmark(id).label,id);
  const minimal = record('log-d15-minimal'), d15 = publicSlides
    ? link('在 Inspect View 查看 D15 记录', './inspect-d15/index.html#/tasks/2026-12-20T06-35-34_M1_63f1c1.json/samples/sample/D15/1/event?event=Koa6prwqywNG8ZNdnRdzqn')
    : record('log-d15-m1-turn1');
  // 三条日志按口播顺序一起打开。静态课件使用同一条书签登记的回放或截图。
  const generalLogs = ['log-d15-m1-turn1','log-d31-m3-error','log-d33-m1-stop'].map(id => {
    const {label, url, fallback} = window.ch08Bookmark(id);
    return link(label, publicSlides ? fallback : url, id);
  });
  const d01 = record('log-d01-special'), d03 = record('log-d03-special');
  const generalCode = storyLinks('8.3-7')[0], specialCode = storyLinks('8.3-9')[0];
  const practice = {
    [generalCue(6)]: generalLogs,
    [generalCue(9)]: [generalCode],
    [specialCue(5)]: [specialCode],
  };
  const local = (...items) => publicSlides ? [] : items;
  const center = (x,y,v,size=23,role='ink') => text(x,y,v,{anchor:'middle',size,role});
  const note = (label,frame,old,also) => ({...frame,label,also,legacyCue:old && old+'-step-1'});

  // 8.3.1 · 开场，给出这次开发的明确交付物。
  page('p11','第一版要完成一次能复查的真实检索','从看懂工具调用，到在只读快照上交付一份有依据的检索答案。',
    step('p11-step-1',[
      fullBounds,
      cardBg(16,146,218,140,12),
      mid(125,194,'8.2  最小循环',25),center(125,242,'看懂工具调用',21,'ctx'),
      to(244,216,304,216,'ctx'),
      paper(316,84,536,262,{role:'ink'}),
      h(354,136,'8.3  第一版检索助手',31),
      shade(348,178,470,66,'tool'),h(372,211,'用只读数据回答一道真题',28,'tool'),
      body(354,294,'给出答案，留下可核对的查询记录',24),
      to(862,216,922,216,'ctx'),
      cardBg(934,146,218,140,12),
      mid(1043,194,'8.4  批量评测',25),center(1043,242,'用一批题找问题',21,'ctx')
    ]));

  // 两栏直接读图，点击查看对应记录。
  page('p11a','同样跑三轮，换了工具才查到最大值','最小版只能按名字搜。V0 能比较全库的通道数，再查明细。23 是图像通道数，实体摄像头的台数仍无法确认。',
    step('p11-step-2',[
      fullBounds,
      bubble(260,8,530,62,window.lessonPrompts.D15,{tail:'left',role:'us',kind:'title',size:30}),

      cardBg(12,92,554,326,12),
      cardBg(602,92,554,326,12),
      h(32,130,'8.2  最小版',27),body(212,130,'按名字搜数据集',22,'ctx'),
      h(622,130,'8.3  V0',27,'tool'),body(770,130,'按数量比较全库',22,'ctx'),

      shot('minimal-d15-call',32,166,514,54,'0 0 566 58',1020,262,minimal),
      shot('m1-d15-raw',622,166,514,54,'0 0 594 60',840,182,d15),
      body(32,260,'换 5 个关键词搜名字，仍只返回 5 列',22),
      body(32,298,'返回字段里没有摄像头数量',22,'ctx'),
      body(622,260,'全库 350 份均有值，2 份并列第一',22),
      body(622,298,'每份含 3 路常规视觉 + 20 路触觉图像',22,'ctx'),
      shade(32,336,514,62,'gate'),mid(289,367,'无法按摄像头数量排名',27,'gate'),
      shade(622,336,514,62,'tool'),mid(879,367,'最多 23 路图像通道',27,'tool'),
    ],...frameLinks('p11-step-2')));

  // V0 Agent Harness 四大核心模块：与 8.1–8.4 整课术语统一（受控工具 / 上下文工程 / 运行控制 / 运行记录）。
  const v0Modules = [
    ['受控工具','接口、契约与报错'],
    ['上下文工程','表结构与结果回填'],
    ['运行控制','权限、上限与停止'],
    ['运行记录','Trace 全程可复查']
  ];
  function scopeOverview() {
    return [
      fullBounds,
      line(12,248,1156,248,'ctx',true),
      h(14,296,'V0',24,'tool'),
      h(14,328,'Harness',22,'tool'),
      shade(154,266,238,88,'tool'),
      box(154,266,238,88,'tool'),
      mid(273,294,v0Modules[0][0],23,'tool'),
      center(273,331,v0Modules[0][1],18,'tool'),
      ...v0Modules.slice(1).map(([name,detail],idx)=>{
        const x=410+idx*254;
        return [
          cardBg(x,266,238,88,10),
          mid(x+119,294,name,23),
          center(x+119,331,detail,18,'ctx')
        ];
      }),
      h(14,399,'暂缓',22,'ctx'),
      body(154,399,'缓存  ·  自动重试  ·  历史压缩',22,'ctx')
    ];
  }
  // 上置模块定位模板：无多余外框，左侧轻标 V0 Harness，四张舒展卡片排在讲师框左侧，高亮当前块并向下指。
  function moduleBar(activeIndex, statusLabel) {
    const startX=138, w=174, gap=14;
    const activeX=startX+activeIndex*(w+gap)+w/2;
    return [
      fullBounds,
      h(14,35,'V0',22,'ctx'),
      h(14,63,'Harness',21,'ctx'),
      ...v0Modules.map(([name],i)=>{
        const x=startX+i*(w+gap);
        if (i<activeIndex) return [cardBg(x,14,w,66),mid(x+w/2,47,'✓  '+name,20,'tool')];
        if (i===activeIndex) {
          return [
            shade(x,10,w,74,'tool'),
            box(x,10,w,74,'tool'),
            mid(x+w/2,36,name,21,'tool'),
            center(x+w/2,64,statusLabel,16,'tool')
          ];
        }
        return [
          '<g opacity="0.46">',
          rect(x,14,w,66,{dash:true,role:'ctx',radius:8}),
          mid(x+w/2,47,name,19,'ctx'),
          '</g>'
        ];
      }),
      to(activeX,86,activeX,118,'tool')
    ];
  }
  page('p11c','V0 怎么分工，第一版先做什么？','策略留给模型自己选，底线写死在代码里。第一版只搭齐四项必做能力，其余优化留到评测后再定。',
    step('p11-step-3',[
      box(12,92,522,126,'agent'),
      shade(14,94,518,44,'agent'),
      h(36,116,'模型自主决定',25,'agent'),
      body(36,164,'查什么 · 分几轮 · 怎么组合条件',23,'ink'),
      body(36,198,'如查到 23 后，自主决定作答或查明细',19,'ctx'),

      to(542,155,618,155,'tool'),
      mid(580,132,'调用',18,'tool'),

      box(626,92,530,126,'tool'),
      shade(628,94,526,44,'tool'),
      h(650,116,'程序代码硬控',25,'tool'),
      body(650,164,'只读白名单 · 精确计算 · 轮数上限 · 记录',23,'ink'),
      body(650,198,'越权或超限直接拦停',19,'ctx'),

      scopeOverview()
    ]));

  // 8.3.2 · 从四项工作中只展开工具。中间三个需求，左侧共用一个入口，右侧分别对应一个。
  part=2;
  page('p11options','一个通用工具，还是三个专用工具？','同样要查摄像头数量的最大值。模型可以自己写 SQL，或是选择程序预先写好的统计、排名和明细工具，再填入参数。',
    note('同一题的两种接口',step(generalCue(0),[
      fullBounds,
      h(14,34,'D15  ·  查摄像头数量最大值',28),
      h(14,116,'通用工具',26,'agent'),body(148,116,'模型写 SQL',22,'ctx'),
      h(686,116,'专用工具',26,'tool'),body(820,116,'预写 SQL，模型填参数',22,'ctx'),
      box(14,198,296,86,'agent'),code(84,241,'query(sql)',27,'agent'),
      ...[
        ['求最大值','get_dataset_stats'],
        ['按数量排名','rank_datasets'],
        ['查通道明细','get_camera_channels']
      ].map(([op,fn],i)=>{
        const y=170+i*70;
        return [
          arrow(312,241,416,y,{head:'none',role:'agent',via:[360,241,368,y]}),
          mid(498,y,op,23),line(584,y,672,y,'tool'),
          box(684,y-25,468,50,'tool'),code(718,y,fn,23,'tool')
        ];
      }),
      shade(12,368,1144,54,'tool'),
      mid(584,395,'两套工具均跑 3 轮，结果均为 23 路',25,'tool')
    ],...storyLinks('8.3-7'))));

  page('p11general','通用 query(sql) 给模型多大自由？','模型自行组合查询条件。工具说明写清结果范围，程序负责检查权限。',
    note('查询契约与 D15 首轮记录',step(generalCue(3),[
      fullBounds,
      paper(12,92,580,296,{role:'ink'}),
      h(36,134,'query(sql)  ·  工具说明',25,'agent'),
      ...[
        ['1','只读查询，返回已展示 / 未展示数',false],
        ['2','明细上限 80 行 / 10 KB','agent'],
        ['3','翻页用稳定排序 + LIMIT / OFFSET',false],
        ['4','聚合按 SQL 全表范围计算','tool']
      ].map(([n,v,hl],i)=>{
        const y=188+i*54;
        return [
          hl ? shade(26,y-20,544,40,hl) : [],
          mid(46,y,n,21,hl||'ctx'),
          body(72,y,v,22,hl||'ink')
        ];
      }),
      to(596,350,646,262,'tool',[622,350,624,262]),
      cardBg(650,92,506,296,12),
      h(676,134,'D15  ·  首轮实测',25,'tool'),
      code(676,182,'SELECT MAX(n_cameras), COUNT(*)',20,'ink'),
      shot('m1-d15-raw',676,214,332,76,'28 114 190 48',840,182),
      body(1028,240,'MAX = 23',20,'agent'),
      body(1028,270,'350 / 350',20,'tool'),
      body(676,336,'全库聚合只返 1 行；同轮另取前 20 排名',21,'ctx')
    ])),
    note('普通错与越权请求',step(generalCue(4),[
      fullBounds,
      cardBg(12,92,556,246,12),
      cardBg(600,92,556,246,12),
      h(34,126,'普通错误  →  允许自纠',25,'tool'),
      h(622,126,'越权请求  →  代码硬拦',25,'gate'),
      terminal(34,156,512,108,[['SELECT camera FROM datasets',33,true],['no such column: camera',77]]),
      terminal(622,156,512,108,[['PRAGMA table_info(cameras)',33,true],['Stop: 查询超出只读权限',77]]),
      body(34,298,'返回具体列名，下一轮改查（D31 同理自纠）',21,'ctx'),
      body(622,298,'permit() 三层白名单，直接 Stop',21,'ctx'),
      shade(12,366,340,56,'tool'),mid(182,394,'只读 · 白名单',23,'tool'),
      to(358,394,398,394,'ctx'),
      shade(404,366,356,56,'ctx'),mid(582,394,'本地写 · 沙箱 + Git',23,'ink'),
      to(766,394,806,394,'ctx'),
      shade(812,366,344,56,'gate'),mid(984,394,'外部不可逆 · 人工确认',23,'gate')
    ],...generalLogs,...local(generalCode))));

  // 两题排名参数与结果相同，只替换问法和答复。
  function ranking(mit) {
    return [
      fullBounds,
      h(14,34,mit?'D03 · 许可证是 MIT 的数据集里，下载量最高的 5 个':'D01 · '+window.lessonPrompts.D01,28),
      mit?line(86,58,270,58,'gate'):[],
      ...[[465,'下载量'],[704,'从高到低'],[867,'取前五']].map(([x,t])=>[
        mid(x,110,t,23,'tool'),to(x,132,x,162,'tool')
      ]),
      shot('ranking',14,172,890,56,'24 0 1510 95',1758,114,mit?d03:d01),
      mit?[
        mid(1042,110,'只看 MIT',23,'gate'),to(1042,132,1042,162,'gate'),
        rect(930,172,224,56,{dash:true,role:'gate',radius:7}),mid(1042,200,'没有筛选参数',23,'gate'),
        shot('D03-result',14,256,680,60,'24 113 895 78',1758,339,d03),
        shade(720,256,434,60,'gate'),mid(937,286,'返回无许可证字段',24,'gate'),
        line(14,344,1154,344,'ctx',true),
        pillTag(14,368,114,44,'Python','ctx',19),
        pillTag(140,368,132,44,'HTTP API','ctx',19),
        pillTag(284,368,90,44,'MCP','ctx',19),
        pillTag(386,368,82,44,'CLI','ctx',19),
        body(494,390,'按场景选形态，避免 1:1 裸搬底层接口',21,'ctx'),
      ]:[
        shot('D01-result',14,250,700,90,'24 406 1180 158',1758,894,d01),
        cardBg(740,250,414,90,10),
        h(766,282,'全库前五名 · 节选',25,'tool'),
        body(766,318,'固定 SQL · 2 轮 · 13s',21,'ctx'),
        shade(14,364,1140,58,'gate'),
        h(34,393,'非法参数拦截',23,'gate'),
        code(202,393,'metric="sqlite_master"',20,'ink'),body(490,393,'不在枚举',21,'gate'),
        code(648,393,'limit=99',20,'ink'),body(772,393,'超上限 20',21,'gate'),
      ]
    ];
  }
  page('p11specific','专用工具能筛什么，取决于预设参数','把下载量、顺序、条数对到排名参数。加上 MIT 以后，现有接口既不能按许可证筛选，也不返回许可证。',
    note('D01 按下载量取前五',step(specialCue(0),ranking(false)),'p11switch'),
    note('D03 只增加 MIT 条件',step(specialCue(3),ranking(true),...local(specialCode)),'p11mit'));

  const schedule=link('Anthropic · schedule_event','https://www.anthropic.com/research/writing-tools-for-agents#:~:text=schedule_event');
  const owasp=link('OWASP · 权限控制','https://genai.owasp.org/llmrisk/llm062025-excessive-agency/#:~:text=Limit%20the%20permissions%20that%20LLM%20extensions');
  // 口播明确请学员在底部查看右侧的三篇原文。
  const design=link('Anthropic · 工具职责与重叠',
    'https://www.anthropic.com/research/writing-tools-for-agents#:~:text=Too%20many%20tools%20or%20overlapping%20tools');
  const openai=bookmark('OpenAI · Agent 设计指南','ext-openai-guide');
  page('p11community','工具怎么选，写完怎么查？','结合 Vercel 和 Anthropic 的案例选接口，再按职责、契约、权限和离线测试复查。',
    note('两种场景与 V0 选型',step('p11d-step-1',[
      fullBounds,
      box(12,92,554,244,'agent'),
      shade(14,94,550,50,'agent'),
      h(36,119,'开放探索  ·  通用工具（SQL / Bash）',25,'agent'),
      body(36,174,'问题难穷举 · 只读或沙箱可控 · 强模型',21,'ctx'),
      cardBg(36,198,506,120,9),
      h(56,226,'Vercel d0  ·  删 80% 专用工具改用 Bash',22,'ink'),
      shade(56,248,176,38,'agent'),mid(144,267,'4/5 → 5/5',22,'agent'),
      shade(246,248,144,38,'tool'),mid(318,267,'提速 3.5×',22,'tool'),
      body(56,302,'前提：数据文档清晰',19,'ctx'),

      box(602,92,554,244,'tool'),
      shade(604,94,550,50,'tool'),
      h(626,119,'固定流程  ·  按意图封装专用工具',25,'tool'),
      body(626,174,'固定动作 · 高风险写入 · 偏弱模型',21,'ctx'),
      body(626,208,'Anthropic：合并为 schedule_event',19,'ink'),
      shot('design/tools',626,232,506,86,'0 0 1280 158',1280,158,schedule),

      shade(12,360,1144,62,'tool'),
      box(12,360,1144,62,'tool'),
      pillTag(26,371,116,40,'V0 拍板','tool',21),
      h(162,391,'query(sql)',25,'tool'),
      body(318,391,'模型够强 · 需组合条件（D03）· 白名单可控',22,'ink')
    ])),
    note('拓展阅读 · 社区原则与四步检查流',step('p11d-step-2',[
      fullBounds,
      // 左侧：四步竖向标准检查流（1→2→3→4）
      line(46,114,46,386,'tool'),
      ...[
        ['1','查职责与数量','无重叠，不 1:1 裸搬底层接口','agent'],
        ['2','查契约与范围','名称、参数、上限、分页写清楚','tool'],
        ['3','查报错线索','指明怎么改，不甩代码堆栈','tool'],
        ['4','查权限并单测','代码硬拦越权，隔离模型先单测','gate']
      ].map(([n,title,desc,role],i)=>{
        const y=114+i*90;
        return [
          cardBg(82,y-36,570,72,10),
          `<circle cx="46" cy="${y}" r="22" data-role="${role}" fill="var(--cl)" stroke="var(--c)" stroke-width="2.5"/>`,
          mid(46,y,n,23,role),
          h(104,y-12,title,22,role),
          body(104,y+18,desc,20,'ink')
        ];
      }),

      // 右侧（y >= 92，避开右上人像框）：只精选 1 张高可读原文大图强佐证，其余原文收进底部“材料”
      cardBg(684,92,472,184,10),
      `<rect class="v0-shot-bar" x="685" y="93" width="470" height="28" rx="9"/>`,
      body(700,107,'Anthropic · 防工具重叠与数量膨胀（佐证第 ① 步）',16,'ink'),
      shot('design/overlap',698,134,444,126,'0 0 1328 152',1328,152,design),

      cardBg(684,292,472,130,10),
      `<rect class="v0-shot-bar" x="685" y="293" width="470" height="28" rx="9"/>`,
      body(700,307,'延伸规范（完整原文见底部材料）',16,'ctx'),
      h(702,346,'OpenAI 指南',19,'tool'),body(838,346,'名称、参数、描述清晰无歧义',18,'ink'),
      h(702,388,'OWASP 原则',19,'gate'),body(838,388,'最小权限 + 高风险操作人工确认',18,'ink')
    ],design,openai,owasp)));

  page('p11d','接模型前，先独立验收只读工具','四种固定输入，检查正常结果、可修正错误和越权拒绝。只有工具完成了独立验收，接下来要把结果传给下一轮模型。',
    note('四种输入与三类结果',step('p11d-step-3',[
      moduleBar(0,'✓  已独立验收'),
      // 下方展开区：明确归属于上方亮起的“受控工具”模块
      cardBg(12,122,1144,230,10),
      shade(14,124,1140,46,'tool'),
      `<rect data-role="tool" class="cs-shape" style="fill:none" x="12" y="122" width="1144" height="230" rx="10"/>`,
      h(36,147,'受控工具  ·  query(sql) 独立验收清单',24,'tool'),
      line(566,184,566,334,'ctx',true),
      ...[
        ['工具说明','写清范围与返回上限','COUNT(*)','350','tool'],
        ['错误处理','指出错在参数或列名','缺 sql / 错列名','错误提示','agent'],
        ['权限控制','只读连接与白名单','PRAGMA 越权','拒绝执行','gate']
      ].map(([item,rule,input,output,role],i)=>{
        const y=204+i*54;
        return [
          h(36,y,item,23,'ink'),body(164,y,rule,21,'ctx'),
          code(604,y,input,20,'ink'),
          to(808,y,898,y,role),
          shade(910,y-18,218,36,role),
          mid(1019,y,output,21,role)
        ];
      }),
      h(14,394,'下一步',23,'tool'),
      body(122,394,'接入 Agent Loop，把查询结果回填给下一轮模型',22,'ctx')
    ],...frameLinks('p11d-step-3')),'p11done',['p11d-step-4']));

  // 8.3.3 · 从首轮的表结构，到逐轮增加的调用和结果。
  part=3;
  const ink=(...args)=>cuesOnly?'':window.introInk.drawing(...args);
  // 表示一次完整请求：左侧固定前缀压淡为中性底座，右侧逐轮累加用语义色高亮。
  function requestRow(y,turn,pairs) {
    return [
      h(24,y,'第 '+turn+' 轮',21,'ink'),
      cardBg(124,y-21,118,42,7),mid(183,y,'工具定义',18,'ctx'),
      cardBg(252,y-21,118,42,7),mid(311,y,'系统提示',18,'ctx'),
      cardBg(380,y-21,118,42,7),mid(439,y,'用户问题',18,'ctx'),
      ...Array.from({length:pairs},(_,i)=>{
        const x=546+i*256;
        return [
          pillTag(x,y-21,112,42,'调用 '+(i+1),'agent',19),
          to(x+115,y,x+133,y,'ctx'),
          pillTag(x+136,y-21,112,42,'结果 '+(i+1),'tool',19)
        ];
      }),
      pairs===2?mid(1088,y,'…',28,'gate'):''
    ];
  }
  page('p11loop','每一轮，模型需要看到什么？','首轮交代表结构和判断标准，数据留在库里。模型按需查询，下一轮接收调用记录和工具返回。',
    note('首轮先给表结构，数据按需查',step('p11loop-step-1',[
      moduleBar(1,'每轮给哪些信息'),
      cardBg(12,122,1144,230,10),
      shade(14,124,1140,46,'tool'),
      `<rect data-role="tool" class="cs-shape" style="fill:none" x="12" y="122" width="1144" height="230" rx="10"/>`,
      h(36,147,'任务表约 110 万行  ·  不塞进首轮，按需查库',24,'tool'),
      ink('database',48,204,96),h(166,232,'留在库里',24),body(166,272,'任务原文与明细',21,'ctx'),
      to(346,252,418,252,'tool'),
      ink('schema',440,204,92),h(552,232,'首轮给结构',24,'agent'),body(552,272,'三张表关联方式',21,'ctx'),
      to(728,252,800,252,'tool'),
      ink('model',818,202,98),h(936,232,'按需取数',24,'tool'),code(936,272,'query(sql)',22,'tool'),
      h(14,394,'首轮提示',22,'tool'),
      pillTag(140,373,190,42,'角色与安全边界','ctx',19),
      pillTag(346,373,124,42,'表结构','ctx',19),
      pillTag(486,373,138,42,'证据口径','ctx',19),
      pillTag(640,373,138,42,'输出规范','ctx',19)
    ])),
    note('下一轮在原有输入上增加了什么',step('p11loop-step-2',[
      fullBounds,
      // 两大视觉分区：左侧“固定前缀底座” vs 右侧“逐轮膨胀历史区”
      shade(112,90,400,204,'ctx'),
      mid(312,68,'固定前缀 · 每轮不变',20,'ctx'),
      cardBg(530,90,626,204,10),
      `<rect data-role="agent" class="cs-shape cs-dash" style="fill:none" x="530" y="90" width="626" height="204" rx="10"/>`,
      h(548,68,'逐轮累加 · 上下文越来越长 →',20,'agent'),

      requestRow(126,1,0),
      requestRow(192,2,1),
      requestRow(258,'N',2),

      // 从“结果”和“整段历史”直接向下引出两个核心问题，建立因果视觉对应
      to(738,296,380,350,'tool',[738,324,380,320]),
      to(960,296,900,350,'agent',[960,324,900,320]),

      shade(12,354,556,76,'tool'),
      `<rect data-role="tool" class="cs-shape" style="fill:none" x="12" y="354" width="556" height="76" rx="10"/>`,
      h(34,382,'① 单次“结果”给多少？',23,'tool'),
      body(34,412,'避免一条大查询瞬间塞爆上下文',19,'ctx'),

      shade(592,354,564,76,'agent'),
      `<rect data-role="agent" class="cs-shape" style="fill:none" x="592" y="354" width="564" height="76" rx="10"/>`,
      h(614,382,'② 历史越来越长，怎么控制？',23,'agent'),
      body(614,412,'V0 短会话先控单次增量、留报错，避免注意力被稀释',19,'ctx')
    ],...storyLinks('8.3-6'),...storyLinks('8.3-10'))));

  // 两组从同一轮明细查询分开。讲师机直达事件，公开版保留实测摘要。
  function listComparison(x,group,label,role) {
    const m1=group==='m1';
    const stop=(y,key,title,value)=>{
      const id='log-list-'+group+'-'+key;
      const mark=window.ch08Bookmark(id);
      // 前三行的值直接在图里，只有末行需要打开两组决策记录。
      const linked=key==='next' && !publicSlides && mark.url;
      return [
        linked ? `<a href="${mark.url}" target="_blank" rel="noopener" data-no-image-preview data-log-id="${id}" aria-label="${mark.label}" style="cursor:pointer;text-decoration:underline"><title>${mark.locate}</title>` : '',
        h(x+24,y,title+(linked?' ↗':''),20,role),linked ? '</a>' : '',
        body(x+200,y,value,21)
      ];
    };
    return [
      cardBg(x,116,560,240),pillTag(x+16,130,528,44,label,role,23),
      stop(200,'count','第 1 轮统计','符合条件的有 83 份'),
      stop(244,'rows','第 3 轮返回',m1?'展示 80 行，共 83 行，余 3 行':'同样的 80 行，未标明余量'),
      stop(288,'input','第 4 轮输入',m1?'明细与展示范围（+33 字节）':'只回填明细和列名'),
      stop(332,'next','第 4 轮决策',publicSlides
        ? (m1?'从第 81 条查起，补齐 3 个 ID':'直接交卷，实际只列了 80 个 ID')
        : '接着查询，还是直接回答？')
    ];
  }
  page('p11e','只收到 80 行，模型会继续查吗？','两组使用同一份 M1 工具说明，复用前三轮的查询。对照组只去掉这次明细的展示范围。',
    note('完整 ID 清单 · 对比第 3 轮返回和第 4 轮决策',step('p11e-step-1',[
      fullBounds,
      h(14,30,'按 ID 升序列出恰好有 3 路摄像头的全部数据集（完整清单）',26),
      body(14,78,'MiniMax-M4 high  ·  同一条明细查询  ·  同一批前 80 行',21,'ctx'),
      listComparison(12,'control','对照组 · 静默截断','gate'),
      listComparison(596,'m1','实验组 · M1 显式截断','tool'),
      center(584,404,'工具说明给出上限，每次返回再说明这一页展示了多少、还剩多少。',23)
    ])));

  page('p11scope','V0 的上下文工程做到哪一步？','V0 限制每次查询送回的内容，明确展示范围，保留纠错线索。压缩等长任务策略暂缓，窗口大小留待评测。',
    note('已做、暂缓与待评测',step('p11e-step-2',[
      moduleBar(1,'✓  已接入回填'),
      cardBg(12,124,1144,240,10),
      shade(14,126,1140,46,'tool'),
      `<rect data-role="tool" class="cs-shape" style="fill:none" x="12" y="124" width="1144" height="240" rx="10"/>`,
      h(36,149,'上下文工程 · V0 边界清单',24,'tool'),
      line(612,186,612,346,'ctx',true),

      // 左侧：V0 已做到
      pillTag(36,192,118,38,'V0 已做','tool',19),
      body(174,211,'固定首轮表结构，按需查库',21,'ink'),
      body(174,255,'截断时明报 shown / total / unseen',21,'ink'),
      body(174,299,'保留普通报错，供下一轮改写',21,'ink'),

      // 右侧：留给 8.4 评测与暂缓
      pillTag(642,192,126,38,'留给 8.4','agent',19),
      body(788,211,'单条上限 80 行 / 10 KB 是否合适？',20,'agent'),
      body(788,255,'要不要向模型透传剩余轮数？',20,'agent'),
      pillTag(642,292,126,38,'长任务暂缓','ctx',18),
      body(788,311,'历史压缩等长会话策略先不做',20,'ctx'),

      h(14,404,'下一步',22,'tool'),body(118,404,'如果模型一直想查，谁让它停下来？',22,'ctx')
    ])));

  // 8.3.4 · 运行控制和记录接回同一次 D15 的最终交付。
  part=4;
  page('p12','模型一直想查，谁让它停下来？','V0 最多请求模型 6 次。第 6 轮可以交付回答，若还要查，程序在执行前停止。末轮是否继续提供工具，留给 8.4 对照。',
    note('对照第 6 轮的两条退出路径',step('p12-step-1',[
      moduleBar(2,'代码限定上限'),
      cardBg(12,124,1144,196,10),
      `<rect data-role="tool" class="cs-shape" style="fill:none" x="12" y="124" width="1144" height="196" rx="10"/>`,
      h(36,158,'V0 硬控 · 最多请求模型 6 次（含超时限制）',23,'tool'),
      ...[1,2,3,4,5,6].map((n,i)=>{
        const x=36+i*74;
        return [pillTag(x,196,46,46,n+'',n===6?'gate':'agent',22),
          i<5?to(x+50,219,x+68,219,'ctx'):''];
      }),
      to(458,217,544,174,'tool',[500,217,492,174]),
      to(458,221,544,246,'gate',[500,221,492,246]),
      h(564,174,'第 6 轮直接回答',22,'tool'),to(760,174,826,174,'tool'),
      pillTag(838,154,284,40,'正常交付答案','tool',21),
      h(564,246,'第 6 轮仍要查询',22,'gate'),to(760,246,826,246,'gate'),
      pillTag(838,226,284,40,'执行前拦截停止','gate',21),
      body(36,288,'调用模型或执行查询超时，程序同样主动停止',19,'ctx'),

      shade(12,344,1144,64,'agent'),
      `<rect data-role="agent" class="cs-shape cs-dash" style="fill:none" x="12" y="344" width="1144" height="64" rx="10"/>`,
      h(36,376,'8.4 可调旋钮',22,'agent'),body(208,376,'第 6 轮撤掉工具、强制基于已有证据作答，效果会更好吗？',21,'ink')
    ])));

  page('p12a','一份查询结果，两个去处','调用编号把工具结果接回下一轮，也让我们能沿运行记录复查每次调用的输入、结果、成本和停止原因。',
    note('给模型继续判断，给人复查过程',step('p12a-step-1',[
      moduleBar(3,'保存 Trace'),
      ink('database',48,162,96),mid(96,282,'查询结果',21),
      pillTag(26,306,144,34,'tool_call_id','tool',16),
      to(178,234,312,178,'agent',[244,234,244,178]),
      to(178,242,312,320,'tool',[244,242,244,320]),

      cardBg(326,124,352,110,10),
      shade(328,126,348,44,'agent'),
      `<rect data-role="agent" class="cs-shape" style="fill:none" x="326" y="124" width="352" height="110" rx="10"/>`,
      h(348,148,'给模型 · 下一轮输入',23,'agent'),
      code(348,200,'model_history',21,'agent'),

      cardBg(326,266,352,110,10),
      shade(328,268,348,44,'tool'),
      `<rect data-role="tool" class="cs-shape" style="fill:none" x="326" y="266" width="352" height="110" rx="10"/>`,
      h(348,290,'给人 · 运行记录',23,'tool'),
      code(348,342,'emit → Trace → .eval',20,'tool'),

      to(684,321,734,321,'tool'),
      cardBg(744,124,412,252,10),
      `<rect data-role="tool" class="cs-shape" style="fill:none" x="744" y="124" width="412" height="252" rx="10"/>`,
      h(768,156,'用 Inspect View 复查四件事',22,'tool'),
      ...['哪一轮发起了哪次调用','每轮的公开输入与输出','耗时与 Token 用量','为何结束、停在哪一步'].map((item,i)=>[
        pillTag(768,184+44*i,32,32,String(i+1),'tool',18),body(816,200+44*i,item,20,'ink')
      ])
    ])),
    note('D15 真实 Trace 留存（Inspect View 截图）',step('p12a-step-2',[
      fullBounds,
      // 左侧：Inspect View 真实截图（顶部元数据 + SYSTEM + USER + 首条 SQL 与返回列），点击查看对应记录
      cardBg(12,18,654,410,10),
      `<rect class="v0-shot-bar" x="13" y="19" width="652" height="28" rx="9"/>`,
      body(28,33,'Inspect View · D15（MiniMax-M4 · 15.1s） · 点击打开运行记录',16,'ink'),
      shot('m1-d15-queries',22,52,634,366,'0 0 2560 1736',2560,1736,d15),

      // 右侧（y >= 92，完全避开右上人像框）：4 项与左侧截图逐层对应的留存要点
      ...[
        ['1','顶部运行元数据','模型 MiniMax-M4 · 任务 D15 · 总耗时 15.1s','tool'],
        ['2','首轮 SYSTEM 与 USER','350 份表结构关联 + 原始提问完整落盘','agent'],
        ['3','工具调用与返回列','聚合 SQL、列名与返回结果按轮次串起','tool'],
        ['4','留给 8.4 批量评测','同一次运行全链留存，排查与评测有据可查','ctx']
      ].map(([n,title,desc,role],i)=>{
        const y=92+i*85;
        return [
          cardBg(692,y,464,74,10),
          pillTag(706,y+19,36,36,n,role,19),
          h(758,y+24,title,20,role==='ctx'?'ink':role),
          body(758,y+52,desc,17,'ctx')
        ];
      })
    ])));

  // 两步保持通道证据不动，第二步只揭示可下的结论。
  function channels(reveal) {
    return [
      fullBounds,
      h(14,32,'46 条明细 · 两份并列，单份拆解如下',24,'ctx'),
      cardBg(12,94,504,196,10),
      shade(14,96,500,46,'tool'),
      `<rect data-role="tool" class="cs-shape" style="fill:none" x="12" y="94" width="504" height="196" rx="10"/>`,
      h(34,119,'常规视觉 · 3 路',24,'tool'),
      ink('camera',34,166,100,-5),
      code(164,174,'head_left',20),code(164,216,'left_wrist',20),code(164,258,'right_wrist',20),

      mid(558,192,'+',38,'ctx'),

      cardBg(600,94,556,196,10),
      shade(602,96,552,46,'agent'),
      `<rect data-role="agent" class="cs-shape" style="fill:none" x="600" y="94" width="556" height="196" rx="10"/>`,
      h(622,119,'触觉图像 · 10 根手指 × 2 路',24,'agent'),
      ink('finger',616,164,100),body(744,174,'以左手食指为例',19,'ctx'),
      code(744,216,'tactile_left_deform_index',20),code(744,258,'tactile_left_raw_index',20),
      reveal?[
        shade(12,314,1144,54,'gate'),
        mid(584,341,'最多 23 路图像通道；全库物理摄像头台数仍未确认',23,'gate'),
        pillTag(12,388,166,40,'stop / done','tool',20),
        body(198,408,'只代表循环正常结束，答案边界仍须看证据',21,'ctx')
      ]:[
        shade(12,318,1144,54,'tool'),
        mid(584,345,'3 路常规视觉  +  20 路触觉图像  =  23 路图像通道',26,'tool'),
        center(584,406,'3 次模型请求  ·  4 条 SQL  ·  正常结束',20,'ctx')
      ]
    ];
  }
  page('p12b','23 路图像，等于 23 台摄像头吗？','两份并列数据集各有 3 路常规视觉和 20 路触觉图像。记录能确认通道数，物理摄像头台数仍待核实。',
    note('拆开一份数据集的 23 路图像',step('p12b-step-1',channels(false))),
    note('区分通道、设备与结束状态',step('p12b-step-2',channels(true))));

  page('p13','V0 做到了什么，还要评什么？','D15 跑通了一条可复查的检索路径。守住底线不能靠感觉，8.4 用 34 道题的真实评测数据说话。',
    note('四项验收与整批评测',step('p13-step-1',[
      fullBounds,
      // 上半区：V0 四项底线（已用离线单测与 D15 单题实证跑通）
      h(14,46,'V0 底线 · 已通过单测与 D15 单题实证',23,'tool'),
      ...[
        ['受控工具','离线 4 用例验白名单与报错'],
        ['上下文工程','83 份清单对照验 shown / unseen'],
        ['运行控制','固定回复单测验 6 轮硬停'],
        ['运行记录','Inspect 核对 3 轮 4 SQL']
      ].map(([name,proof],i)=>{
        const x=12+i*290;
        return [
          cardBg(x,86,274,104,10),
          pillTag(x+14,98,176,34,'✓  '+name,'tool',18),
          body(x+14,162,proof,18,'ctx')
        ];
      }),

      // 下半区：核心方法论升华 —— 守住底线不能靠感觉，必须用真实评测数据说话
      cardBg(12,224,424,196,10),
      shade(14,226,420,44,'tool'),
      `<rect data-role="tool" class="cs-shape" style="fill:none" x="12" y="224" width="424" height="196" rx="10"/>`,
      h(34,248,'单题实证（D15 · 1 / 1 通过）',22,'tool'),
      body(34,302,'证明“能跑通”，但 D15 第 3 轮就答完',20,'ink'),
      body(34,344,'没撞 6 轮上限，也没触发越权拦截',20,'ctx'),
      body(34,386,'→  单题通过 ≠ 整批稳定',21,'gate'),

      to(444,322,494,322,'agent'),

      cardBg(502,224,654,196,10),
      shade(504,226,650,44,'agent'),
      `<rect data-role="agent" class="cs-shape cs-dash" style="fill:none" x="502" y="224" width="654" height="196" rx="10"/>`,
      h(526,248,'8.4 整批评测 · 用 34 道题真实数据说话',22,'agent'),
      body(526,298,'守住底线不能靠开发者自评，必须用整批实测验证：',20,'ink'),
      pillTag(526,326,184,36,'撞 6 轮上限多少题？','agent',16),
      pillTag(722,326,184,36,'越权拦截多少题？','agent',16),
      pillTag(918,326,214,36,'窗口 / 工具选型怎么调？','agent',16),
      body(526,390,'用真实失败分布与代价数据，决定优先改哪一颗旋钮',19,'ctx')
    ])));

  // 旧稿的多次停留与历史锚点兼容。
  window.lesson.registerSlides('8.3', pages, {
    practice,
    // 图中链接和逐字稿共用目标，菜单不重复列出图中已有的记录。
    inline: {
      'p11-step-2': [minimal,d15],
      [specialCue(0)]: [d01], [specialCue(3)]: [d03],
      'p11d-step-1': [schedule], 'p11d-step-2': [design,openai,owasp],
      'p11e-step-1': [record('log-list-control-next'),record('log-list-m1-next')],
      'p12a-step-2': [d15],
    },
    fallbacks: {
      'p11loop-step-3':'p11loop', 'p11loop-step-4':'p11loop-step-2', 'p11loop-step-5':'p11loop-step-2',
      'p11e-step-3':'p11e', 'p11e-step-4':'p11e',
      'p11e-step-5':'p12', 'p11e-step-6':'p12',
      'p12-step-2':'p12', 'p12-step-3':'p12', 'p12-step-4':'p12a', 'p12-step-5':'p12a',
      'p12a-step-3':'p12a', 'p12a-step-4':'p12a-step-2',
      'p12b-step-3':'p12b-step-2', 'p13-step-2':'p13', 'p13-step-3':'p13', 'p13-step-4':'p13',
    },
    aliases: {p30:'p11c', p30a:'p11c', p11history:'p11loop-step-2', p12check:'p12a-step-2'},
  });
  if (cuesOnly) return;
  document.addEventListener('DOMContentLoaded',()=>{
    const labels={
      p11options:'两种工具设计',
      p11general:'通用工具', p11specific:'专用工具',
      p11community:'工具选型与检查', p11d:'V0 的工具验收',
      p12:'运行控制', p12a:'运行记录', p12b:'D15 证据与结论', p13:'V0 总验收'
    };
    for (const page of pages) {
      const kicker=document.querySelector('#'+page.id+' .scene-kicker');
      const label=page.part===1?'第一版的范围':labels[page.id]||page.topic;
      if(kicker)kicker.textContent='第 8 课 · 8.3.'+page.part+' · '+label;
    }
    // 兼容已有的代码深链，菜单不再重复挂这两份代码。
    if (!publicSlides && location.hash==='#p11e') {
      const id=new URLSearchParams(location.search).get('code');
      if (['code-list-control','code-m1-window'].includes(id)) window.showChapterSource(id);
    }
  },{once:true});

  window.renderV0=(card,f)=>{
    card.classList.add('hd-frame','v0-frame','hd-case');
    card.innerHTML='<div class="hd-sketch">'+f.html+'</div>';
    const nav=document.createElement('div');
    nav.className='hd-controls v0-nav';
    // 共用播放器将三个及以上的操作收进材料菜单。
    for(const {label,url,logId} of f.links){
      const a=document.createElement('a');
      a.className='stage-link';
      a.textContent=label+' ↗';
      if(logId) a.dataset.logId=logId;
      if(url.includes('#code-')) a.setAttribute('aria-haspopup','dialog');
      a.href=url; a.target='_blank'; a.rel='noopener';
      nav.append(a);
    }
    if(f.links.length)card.append(nav);
    return card;
  };
  document.addEventListener('keydown',e=>{
    if(e.target.closest('[data-shot]') && ['Enter',' '].includes(e.key)){
      e.preventDefault();
      e.stopPropagation();
      e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}));
    }
  },true);
  document.addEventListener('click',e=>{
    const shot=e.target.closest("[data-shot]");
    if(shot){
      e.stopPropagation();
      const viewer=document.createElement('dialog');
      viewer.className='v0-image';
      viewer.innerHTML='<button>返回 PPT　×</button><img alt="查看原始材料">';
      viewer.querySelector('img').src=source(shot.dataset.shot);
      viewer.onclick=()=>viewer.close();
      viewer.onkeydown=ev=>ev.stopPropagation();
      viewer.onclose=()=>viewer.remove();
      document.body.append(viewer);
      viewer.showModal();
    }
  },true);
})();
