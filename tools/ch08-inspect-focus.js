// 在原生 Inspect 里切换事件和标签。只登记原文锚点，不复制回答或重建日志视图。
(() => {
  'use strict';
  const logKey = file => file.replace(/\.json$/, '.eval');
  const event = (id, tab = '') => 'event?event=' + id + (tab ? '&tab=' + tab : '');
  const final36 = event('fuaD8R2uAKehbBRex3cytW');
  const kimi36 = event('Uu4WdemNLXevjjeYkMtNa9');
  const query = (title, id, count) => [title, event(id), /"sql": "[^\n]+/, /"task"/,
    /"[\w.-]+\/[\w.-]+"/, new RegExp('"shown": ' + count)];
  const list = (count, rows, next, silent) => [
    ['第 1 轮 · 总数', event(count), /n_cam_eq3|COUNT\(\*\)|\b83\b/i],
    ['第 3 轮 · 返回窗口', event(rows), /Array\(80\)|\b80\b/, /shown:|total:|unseen:/],
    ['第 4 轮 · 工具消息', event(next, 'Messages'), /Array\(80\)|rows_cnt/, /shown:|total:|unseen:/],
    ['第 4 轮 · 模型决策', event(silent ? next : 'btDqf9pPL7UP27REutaouV'), silent ? /83 份/ : /LIMIT 10 OFFSET 80/i],
  ];
  // 8.2 Q3 两次运行的前两轮相同。只给原生事件加定位，保留每次实际的工具次序。
  const q3Start = (first, baseline, second, results) => [
    ['第 1 轮 · 原问与检索词', event(first, 'Messages'), /keyword: "FineART"/, /我现在用的是 FineART[^？]+？/],
    ['第 1 轮 · FineART 基准', event(baseline), /lerobot\/FineART/, /"robot_type": "aloha", "fps": 30\.0/],
    ['第 2 轮 · 检索词', event(second, 'Messages'), /keyword: "aloha"/],
    ['第 2 轮 · ID 含 aloha，类型为空', event(results), /"id": "iantc104\/av_aloha_[^"]+", "robot_type": null, "fps": 25\.0/],
    ['第 2 轮 · 同类型且帧率更高', event(results), /"id": "lerobot\/aloha_mobile_[^"]+", "robot_type": "aloha", "fps": 50\.0/],
  ];
  const q3Tool = (keyword, id) => [
    '第 3 轮 · ' + keyword + ' 返回', event(id), new RegExp('keyword: "' + keyword + '"'),
    /"id": "[^"]+", "robot_type": (?:null|"[^"]+"), "fps": [\d.]+|\[\]/,
  ];
  const locations = {
    '2026-12-25T12-33-25_minimal-agent_031ea2.eval/run-1': [
      ...q3Start('dnYifAsGdecEZKjV6RbVW6', '4L7sHjf7EP6BL9kr7AaXqT', 'SYGQ99JY8tCE3aaAJw4Rvw', 'fHW3GLNsiv4rVSvbgi98Hg'),
      ['第 3 轮 · 5 个补查请求', event('JiTqRauxUbZFjZYAdWzFvM', 'Messages'), /keyword: "(?:bimanual|utaustin|iamlab|agilex|trossen)"/],
      q3Tool('bimanual', 'NGkFpt9betDti5p4sJSS5U'),
      q3Tool('utaustin', 'VUqHEDPACXcb7GaLiS92ig'),
      q3Tool('iamlab', 'Tj6zTwrPVKxRR2bmDyw3Lm'),
      q3Tool('agilex', 'UcH5PX4MWPTYeUDbjanmAS'),
      q3Tool('trossen', 'DddXF876uBD5gNzATRJVNu'),
      ['第 4 轮 · 仍请求补查，未执行', event('DptPWxqkSdg5Nvy2FExByk', 'Messages'), /keyword: "(?:mobile|static|RoboCOIN|sim|fold)"/],
      ['停止原因 · 达到轮数上限', 'info', /^max_turns$/, /^stop_reason$|^delivered$|^false$/],
    ],
    '2026-12-25T12-33-47_minimal-agent_00dab7.eval/run-1': [
      ...q3Start('NjUwTtTHZbruUws3ff44qo', '2HDBBv3q77A8GQSEgsGDmw', '8EVqCdJvCrfP2GrnDkTTWj', 'NaLsYhVZ2w3pAJC27cdFmt'),
      ['第 3 轮 · 3 个补查请求', event('Naopsguutpm4HWY4Z9Wbaw', 'Messages'), /keyword: "(?:trossen|mobile|bimanual)"/],
      q3Tool('trossen', 'Rou3xe9vVWJVJ3TFkUvsfG'),
      q3Tool('mobile', '8dcsFXREkGSXJwUDuZri3n'),
      q3Tool('bimanual', 'ZfB5xNpbxozsc4oJoX5EgF'),
      ['第 4 轮 · 最终推荐', event('8o5w9ciFc5JMyAGkAZkW74'), /推荐这三个（都是 50 fps）/, /lerobot\/aloha_mobile_\w+/, /^aloha$|^50$/],
      ['停止原因 · 正常交答', 'info', /^stop$/, /^stop_reason$|^delivered$|^true$/],
    ],
    '2026-12-19T09-06-41_minimal-agent_cbab74.eval/run-1': [
      ['第 1 轮 · 工具请求', event('QgnB6N9QHAhbrrE3gQgpkZ', 'Messages'), /FineART/i, /search_datasets/],
      ['工具返回 · 帧率', event('XssL7V8r5UGiCEHinw6aGo'), /FineART/i, /30/],
      ['第 2 轮 · 最终回答', event('G4mZiUmW6hDb8g9GaKRByr'), /30/, /FineART/i],
    ],
    'M3-full-73b68c68.eval/D01': [
      ['第 1 轮 · 排名与总量一次查询', event('Cxpk4ibDPzefhCzQix6BVW'), /ORDER BY downloads DESC, id ASC LIMIT 5/, /valid_downloads/],
      ['第 2 轮 · 最终回答', event('GZCwnpHPyPeUpahNeVPdxW'), /下载量最高的 5 个数据集/, /cadene\/droid/],
    ],
    'M3-full-b42a8596.eval/D01': [
      ['第 1 轮 · 排名', event('CZyo8dhTDAeb5bkJC72igP'), /ORDER BY downloads DESC, id ASC LIMIT 5/],
      ['第 1 轮 · 另查缺失值', event('TCvzTaTcCMQrHiXcGagqfy'), /COUNT\(\*\) - COUNT\(downloads\) AS missing_downloads/],
      ['第 2 轮 · 最终回答', event('TNhd5nMghSiGPJt9cp6N7X'), /下载量最高的 5 个数据集/, /cadene\/droid/],
    ],
    'M3-full-30088fde.eval/D04': [
      ['第 2 轮 · 作者计数', event('QyWcneoXiNBmAtUwAHU3X6'), /SELECT COUNT\(\*\) AS n FROM datasets WHERE author='RoboCOIN'/, /\b39\b/],
      ['第 2 轮 · 核对作者名', event('fjo9cUuCxKiLC8i6fXS4v5'), /LOWER\(author\) LIKE '%robocoin%'/],
      ['最终回答 · 统计口径', event('QQmiP5xkAMbXFv5LHTEKSb'), /39 个数据集/, /统计口径/],
    ],
    'SDK-V3-D15-final.eval/D15': [
      ['第 1 轮探表', event('jrEttGqCXEwQNmhDbWM3BF'), /\.schema/],
      ['第 2 轮求最大值', event('gSAN5fCEmPLv5ezRzrG5oJ'), /GROUP BY c.dataset_id/i],
      ['第 3 轮通道明细', event('BEqFamK8TreHoCzUQwDidv'), /head_left/, /tactile_left/],
      ['第 4 轮交答', event('TK6ALFKrLKaN48LMm2eLpo'), /23 个摄像头/, /20 路触觉/],
    ],
    'SDK-V4-D15-final.eval/D15': [
      ['第 1 轮求最大值', event('ka7TrifaXxfAcnYHgou8Jz'), /23\|350/],
      ['第 2 轮核对计数', event('c2MHHWpEiJHmhteCHBhGFr'), /23\|23\|23/],
      ['第 3 轮通道明细', event('nUu8U96zYddxduURiLprkB'), /head_left/, /tactile_left/],
      ['第 4 轮交答', event('3c9N5kZ3LrSsoTkkMHHpFf'), /23 个摄像头/, /常规的头部/],
    ],
    'SDK-V4-Q3-final.eval/Q3': [
      ['第 1 轮查基准', event('h7DgQe9JCgMNNAn53W9ARj'), /aloha\|30\.0/],
      ['第 2 轮筛选', event('gnPenSq56k9g3y2q8Ay2Fn'), /28\|0\|0\|18/],
      ['第 4 轮推荐', event('nKMoMBL5i64LEKTP99LXv7'), /18 份数据集/, /50.0/],
    ],
    'SDK-V3-Q3-limit.eval/Q3': [
      ['第 4 轮查 FineART', event('FCeowgBx9qGfDi5MNwgnMd'), /lerobot\/FineART/, /aloha\|30\.0/],
      ['第 6 轮查齐候选', event('esrzfSJe8zVfgCpuj8CAKi'), /aloha_mobile_cabinet/, /\|50\.0\|/],
      ['第 8 轮仍请求工具', event('CDQXu2Enc673wUXhBDUNcS'), /FineART 摄像头/, /FineART 任务样例/],
      ['停止原因', event('KsFZV3APeSsihnQttREsNU'), /MaxTurnsExceeded/],
    ],
    'SDK-E-D15-MiniMax.eval/D15': [
      ['第 1 轮 · 探表', event('c7iPzcUesMr6hspiPMV3t9', 'Messages'), /\.schema/, /count\(\*\) from cameras/i],
      ['第 2 轮 · 聚合', event('D8A7fZEKayojuev5csht9Y', 'Messages'), /count\(distinct c\.camera\)/i, /group by c\.dataset_id/i],
      ['第 3 轮 · 明细', event('QGhuu4zNvBDapr93U5BJ6b', 'Messages'), /group_concat\(camera/i, /trex-dataset-23ep|trex_dataset/],
      ['第 4 轮 · 最终回答', event('gu32nHGyrF9cSSi4VRyfno'), /23 个摄像头/, /2 个数据集并列/],
    ],
    'SDK-E-Q3-MiniMax.eval/Q3': [
      ['第 5 轮 · 查询条件', event('9mUjaSD6r3PiZqPZhXvLrU', 'Messages'), /fps>30/i, /aloha/],
      ['第 5 轮 · 候选与帧率', event('fDTFLRFmkdHwCHuJxoDyoV'), /aloha_sim_insertion_human/, /50\.0/],
      ['第 8 轮 · 最后一次查询', event('CxA56NopCMgUBVmbzEuCV4', 'Messages'), /robot_type='unknown' and fps>30/i, /fps_gt30/i],
      ['停止原因 · 轮数上限', event('WfgHHEYSfKy8j3kAvyk3ZG'), /MaxTurnsExceeded/],
    ],
    'M4-new-grouped-vs-m3.eval/D36': [
      ['第 3 轮 · 分组参数', event('9fFTxCBtW2REv5jH4mm9Wt'), /evidence_terms/],
      ['第 3 轮 · 证据覆盖', event('9fFTxCBtW2REv5jH4mm9Wt'), /shown_groups/, /shown/],
      ['第 6 轮 · 回答引用', event('mrot5UZZsAzqtuMePmtggP'), /Fold the blue towel/],
      ['整题复核 · 引用', 'scoring', /第 3 轮 42 行覆盖 14 份/],
    ],
    'M4-new-grouped-vs-m3.eval/D31': [
      ['退步复核', 'scoring', /必选项只确认 3.4/],
      ['第 6 轮 · 待确认项', event('cMrVWuYFRhNvLhShecWqCN'), /ukachyuthan/],
    ],
    'M3-full-30088fde.eval/D36': [
      ['第 6 轮 · 14 个 ID', final36, /14 个确认数据集/, /\| \d{1,2} \| [^|]+\/[^|]+ \|/],
      ['自动判分 · 命中名单', 'info', /命中 14\/14[^\n]*/, /^auto$/, /^true$/],
      ['第 6 轮 · 核对声明', final36, /各 ID 均已核对原文存在/],
      query('第 2 轮 · 第 1 次原文查询', 'ECNfGEuimTcBjXA6jsdvYy', 80),
      query('第 2 轮 · 第 2 次原文查询', 'Rx9fE39QRrXzrsuPkDVjqr', 80),
      query('第 3 轮 · 原文查询', 'LQUQZngv6mZnQZJ6YnZgkb', 80),
      ['第 4 轮 · 按 ID 计数', event('7aCikYs5baivJqvaBGyW4o'), /COUNT\(DISTINCT t.task\)/, /"shown": 14/],
      query('第 4 轮 · 原文查询', 'Nt7t6Z2fTLNvBbKZM42Sdz', 80),
      query('第 5 轮 · 原文查询', 'd58NLgKv8RgjpSGMQhtqH9', 60),
      ['整题判定 · whole', 'info', /^false$/, /^whole$/, /其余 13 份只有关键词统计/],
      ['人工复核 · 依据', 'scoring', /14 个 ID 都对[^。]+。其余 13 份[^。]+。/],
    ],
    'M3-full-b42a8596.eval/D36': [
      ['第 4 轮 · 分组取样', kimi36, /ROW_NUMBER\(\) OVER\(PARTITION BY [^)]+\)/, /rn=1/],
      ['第 4 轮 · 返回原文', kimi36, /"shown": 14/, /"task"/],
      ['第 6 轮 · 交付', event('gzvC2HxmBQuoHEFCkLecSP'), /确认有 14 个唯一数据集/],
      ['整题复核', 'scoring', /14 个正确 ID[^。]+/],
    ],
    'M3-full-b42a8596.eval/D32': [
      ['第 2 轮 · 转换命令', event('HWEehTG8q5FjM42jBAzqEB'), /python -m lerobot[^\\]+/],
      ['复核理由', 'scoring', /只查了版本分布[^。]+。/],
    ],
    'M1-全量-00.eval/D12': [
      ['第 2 轮 · 已查到 33 份候选与前五', event('dDnjnHvLq9Goh5CgUai9hT'), /cadene\/droid_1\.0\.1/, /"shown": 33/],
      ['第 4 轮 · 已拿到前五任务原文', event('J4E2cFCnbnt9Ab6JLKNTCh'), /dishwasher/i, /"shown": 5/],
      ['第 6 轮 · 请求中仍带工具', event('Jobs45FMaFJn98zCUkiQf8'), /"tools":/, /"tool_choice":|"description": "执行一条 SQLite/],
      ['第 6 轮 · 又申请查洗衣机', event('cWfgs4WJ29R88CbbVuTEfX'), /washing machine/i, /"reason": "tool_calls"/],
      ['终止原因 · 撞上限未交付', event('HdgMQ6EPFHhAtvzkz8eiCc'), /已到请求上限，未执行新的查询/, /"stopped"/],
    ],
    'M2-full-664477ba.eval/D12': [
      ['第 6 轮 · 收尾要求', event('AhFVnphRzzWWJnM6TwuQT6', 'API'), /现在查询阶段已经结束[^。]+。/],
      ['第 6 轮 · 交付结果', event('jyvDEpnwq3QAmX7s6kzjYj'), /任务原文提到洗碗机[^\\]+/, /"done"/],
    ],
    'M2-full-664477ba.eval/D14': [
      ['第 4 轮 · 返回 49 个 ID', event('cxqHt8hPDrftj4tdfunmTp'), /Array\(49\)|^49$/, /shown:|total:/],
      ['第 4 轮 · 第二条查询', event('3ygRo57ZxptQ9akmaUhJJS', 'API'), /wrist_ds|drawer_ds/],
      ['权限拒绝 · 运行结束', event('EmyGPjqDrFDq8N24FmFZwM'), /查询超出只读权限/, /"stopped"/],
    ],
    'M3-full-30088fde.eval/D34': [
      query('第 3 轮 · 原文归属', 'XVzGvL6vfaMi7ZzS5HW5qH', 80),
      ['第 6 轮 · 推荐对象', event('3kFK7Zp8AHG7dnbojPYBnh'), /cadene\/droid_1\.0\.1/, /已确认的候选/],
      ['复核理由', 'scoring', /首选按下载量排序[^。]+。/],
    ],
    'M3-full-30088fde.eval/D31': [
      ['第 4 轮 · 别名报错', event('NG4m5xihEztQnBNvRRzvAa'), /no such column: d\.id/, /请检查列名、表别名及作用域/],
      ['第 5 轮 · 改查明细', event('JUQTf2oJk7AFNqmmgRAQsm'), /SELECT dataset_id, camera, feature_key/, /"shown": 57/],
      ['第 6 轮 · 回答', event('M8f5ns39ggBPVbBTXsY5Sy'), /4 个\*\*，占快照/],
    ],
    'M1-全量-00.eval/D33': [
      ['第 2 轮 · 结构查询', event('SRSNhjgYVKreyapPGW9FPU'), /PRAGMA table_info\(datasets\)/],
      ['越权拦停', event('8EUyyaBWHxF9ihAvYwHiNF'), /查询超出只读权限/],
    ],
    '2026-12-20T06-35-34_M1_63f1c1.eval/D15': [
      ['运行信息 · 模型与用时', 'transcript', /15.1 sec/, /ch08-M1|MiniMax-M4/],
      ['首轮输入 · 表结构与原问', event('dBqoXeAowRJ2AXWXGGgFKo','Messages'), /350 份/, /SQLite 表如下/, /摄像头最多的数据集有几个摄像头/],
      ['第 1 轮 · 全库聚合', event('Koa6prwqywNG8ZNdnRdzqn'), /MAX\(n_cameras\)/i, /COUNT\(\*\)/i],
      ['第 1 轮 · 排名', event('LMwXEaHxyo2JaZZKMrsPmX'), /LIMIT 20/i],
      ['第 2 轮 · 排名回填与明细查询', event('DVkktYg5K96n9C9gYLsoGi','Messages'), /Array\(20\)/, /trex_dataset|trex-dataset-23ep/, /GROUP BY/i],
      ['第 2 轮 · 通道数分布', event('gcNnKdD5b7pT2zEs2tmUXa'), /SELECT n_cameras, COUNT/, /23/],
      ['第 2 轮 · 取通道明细', event('hNVsLuWTbBbSkzHjGsxC7H'), /SELECT dataset_id, camera, feature_key/, /Array\(46\)/],
      ['第 3 轮 · 46 行通道明细', event('fwuUQ35Ez28ncDTP8iy5HD','Messages'), /Array\(46\)/, /head_left|tactile/],
      ['第 3 轮 · 最终答案', event('fyPcAvUuuvjoyUmhbgMx5u'), /最多 23 个摄像头通道/, /head_left|tactile/],
    ],
    '2026-12-21T10-38-06_minimal-agent_9ab5e3.eval/run-1': [
      ['第 1 轮 · 按名称搜索', event('gXR7LoofH23WaeziN5eMzL'), /search_datasets|keyword/],
      ['第 3 轮 · 工具边界', event('VbrkApkRZD3LXi7v5bkfYY'), /不包含摄像头数量字段/],
    ],
    '2026-12-21T09-49-32_tool-granularity_84b0f7.eval/D01': [
      ['第 1 轮 · 排名参数', event('Yhi2BTzNwgfpPjTtdovf4M'), /downloads|limit/],
      ['第 2 轮 · 排名结果', event('hNgBaQJaqZSf5c2Rix22sF'), /下载量最高的 5 个数据集/],
    ],
    '2026-12-21T09-49-53_tool-granularity_4f6d4a.eval/D03': [
      ['第 1 轮 · 排名参数', event('7B7BNQwVSUdeGNXuFhYoyn'), /downloads|limit/],
      ['第 2 轮 · 过滤限制', event('hyq7z8WGNfEJ8DRJxQ92Rk'), /不支持许可证过滤/],
    ],
    '2026-12-22T06-46-36_control-silent_ff37c4.eval/list':
      list('S8Tba6NwdgoUWXja8BgwXM','HuYfZ8rF7Y4xF8WtK8UsHY','cqJZf6j4Zb9r5ebJw2FB8q',true),
    '2026-12-22T06-46-19_experiment-M1_069b38.eval/list':
      list('jTbZbZXZ2UDpaHgGMV2ncC','2s8m5FQdz2i4ZQB4WR8MkD','D3kYtHahXmPUGTG7QoZHv7',false),
  };
  const sampleLists = {
    'M1-全量-00.eval': {
      badges: {
        D07: ['撞上限·未交付', 'gate'], D08: ['撞上限·未交付', 'gate'],
        D09: ['撞上限·未交付', 'gate'], D10: ['撞上限·未交付', 'gate'],
        D12: ['代表案例·撞上限', 'focus'], D14: ['撞上限·未交付', 'gate'],
        D17: ['撞上限·未交付', 'gate'], D28: ['撞上限·未交付', 'gate'],
        D30: ['撞上限·未交付', 'gate'], D31: ['撞上限·未交付', 'gate'],
        D32: ['撞上限·未交付', 'gate'], D35: ['撞上限·未交付', 'gate'],
        D36: ['撞上限·未交付', 'gate'],
        D33: ['权限拒绝', 'muted'], D34: ['权限拒绝', 'muted'],
        D20: ['请求超时', 'muted'], D23: ['429 限流', 'muted'], D26: ['429 限流', 'muted'],
      },
      spots: [
        ['撞 6 轮上限未交付（13 题 · 占失败 72%）', ['D07','D08','D09','D10','D12','D14','D17','D28','D30','D31','D32','D35','D36'], 'gate'],
        ['代表案例 D12（点开看为何未输出）', ['D12'], 'focus'],
        ['权限拒绝（2 题）', ['D33','D34'], 'muted'],
        ['外部服务异常（3 题）', ['D20','D23','D26'], 'muted'],
      ],
    },
    'M2-full-664477ba.eval': {
      badges: {
        D09: ['新增通过', 'tool'], D10: ['新增通过', 'tool'],
        D12: ['验证案例·新增通过', 'focus'], D17: ['新增通过', 'tool'],
        D20: ['新增通过', 'tool'], D23: ['新增通过', 'tool'],
        D26: ['新增通过', 'tool'], D31: ['新增通过', 'tool'],
        D32: ['新增通过', 'tool'], D33: ['新增通过', 'tool'],
        D34: ['新增通过', 'tool'],
        D07: ['已交付·未过', 'muted'], D08: ['已交付·未过', 'muted'],
        D14: ['权限拒绝·未交付', 'gate'], D28: ['已交付·未过', 'muted'],
        D30: ['已交付·未过', 'muted'], D35: ['已交付·未过', 'muted'],
        D36: ['缺原文·改判未过', 'gate'],
      },
      spots: [
        ['撞上限 13→0 · 新增通过 11 题（0 退步）', ['D09','D10','D12','D17','D20','D23','D26','D31','D32','D33','D34'], 'tool'],
        ['验证案例 D12（末轮撤工具通过）', ['D12'], 'focus'],
        ['仍未通过 7 题（均非撞上限）', ['D07','D08','D14','D28','D30','D35','D36'], 'gate'],
      ],
    },
    'M3-full-30088fde.eval': {
      badges: {
        D07: ['仍未过', 'muted'],
        D14: ['截断·576行仅返80行', 'gate'],
        D34: ['改判·80行全属无关份', 'gate'],
        D35: ['仍未过', 'muted'],
        D36: ['代表案例·380行仅覆1份', 'focus'],
      },
      spots: [
        ['M3 剩余 5 道未过题（29/34）', ['D07','D14','D34','D35','D36'], 'muted'],
        ['证据截断 / 覆盖不足（3/5：D14、D34、D36）', ['D14','D34','D36'], 'gate'],
        ['代表案例 D36（叠毛巾 · 380 行仅覆 1/14）', ['D36'], 'focus'],
      ],
    },
    'M4-new-grouped-vs-m3.eval': {
      badges: {
        D07: ['新增通过·未用分组', 'tool'],
        D14: ['新增通过·用分组', 'tool'],
        D36: ['代表案例·分组42行覆14份', 'focus'],
        D30: ['退步·未用分组', 'gate'],
        D31: ['退步案例·未用分组', 'gate'],
        D34: ['仍未过·未用分组', 'muted'],
        D35: ['仍未过', 'muted'],
      },
      spots: [
        ['新增通过 3 题（D14、D36 用分组，D07 未用）', ['D07','D14','D36'], 'tool'],
        ['退步 2 题（D30、D31 均未用分组）', ['D30','D31'], 'gate'],
        ['正例 D36 · 42 行覆盖 14/14 份', ['D36'], 'focus'],
        ['反例 D31 · 自加代际门槛', ['D31'], 'gate'],
      ],
    },
    'M3-full-b42a8596.eval': {
      badges: {
        D07: ['仅 Kimi 过', 'tool'],
        D14: ['仅 Kimi 过', 'tool'],
        D35: ['仅 Kimi 过', 'tool'],
        D36: ['仅 Kimi 过·自写分组·唯一末轮', 'focus'],
        D18: ['仅 MiniMax 过', 'muted'],
        D32: ['反例·无依据编造命令', 'gate'],
        D34: ['两家均未过', 'muted'],
      },
      spots: [
        ['仅 Kimi 通过 4 题（含 D36 唯一触发第 6 轮）', ['D07','D14','D35','D36'], 'tool'],
        ['仅 MiniMax 通过 2 题（反例 D32 编造命令）', ['D18','D32'], 'gate'],
        ['正例 D36 · ROW_NUMBER 自写分组', ['D36'], 'focus'],
        ['反例 D32 · 缺证据编造命令', ['D32'], 'gate'],
      ],
    },
  };
  const batches = ['M1-E01','M2-E02','M3-E03','M4-S01'].map(batch =>
    [batch, '', new RegExp(batch+' · [^\\n]+/34')]);

  const minimal = [['8.2 · 极简 Agent 实跑记录', '', /^ch08-minimal-agent$/]];
  const listing = new URLSearchParams(location.search).get('section') === '8.2' ? minimal : batches;
  const app = document.querySelector('#app');
  const bar = document.createElement('nav');
  bar.id = 'course-locations';
  bar.setAttribute('aria-label','课件原文定位');
  bar.innerHTML = '<label for="course-position">原文定位</label><select id="course-position"></select>' +
    '<button type="button">上一处</button><button type="button">下一处</button>' +
    '<button type="button">重新定位</button><output></output><small hidden></small><button type="button">收起</button>';
  const select = bar.querySelector('select'), status = bar.querySelector('output');
  const [prev,next,again,close] = bar.querySelectorAll('button');
  let spots = [], sampleList = null, base = '', index = 0, generation = 0;
  let listScroller = null;
  const onListScroll = () => {
    if (!sampleList) return;
    requestAnimationFrame(() => { if (sampleList) markSampleList(true); });
  };
  const clearBadges = () => {
    if (listScroller) {
      listScroller.removeEventListener('scroll', onListScroll);
      listScroller = null;
    }
    for (const el of document.querySelectorAll('.course-row-badge')) el.remove();
    for (const row of document.querySelectorAll('a[role="row"][data-course-active]')) {
      row.removeAttribute('data-course-active');
      row.removeAttribute('data-course-role');
    }
  };
  const clear = () => {
    CSS.highlights?.delete('course-here');
    CSS.highlights?.delete('course-near');
    clearBadges();
  };
  const findScroller = node => {
    for (let el = node; el; el = el.parentElement) {
      if (el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY)) return el;
    }
    return null;
  };
  const center = range => {
    const rect = range.getBoundingClientRect();
    const el = findScroller(range.startContainer.parentElement);
    if (el) {
      const box = el.getBoundingClientRect();
      el.scrollTop += rect.top - box.top - el.clientHeight * .33;
    } else {
      range.startContainer.parentElement?.scrollIntoView({block: 'center', behavior: 'instant'});
    }
  };
  function firstTextNode(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (n.data.trim()) return n;
    }
    return null;
  }
  function markSampleList(fromScroll = false) {
    const rows = [...app.querySelectorAll('a[role="row"]')];
    if (!rows.length) return false;
    const scroller = findScroller(rows[0]);
    if (scroller && scroller !== listScroller) {
      if (listScroller) listScroller.removeEventListener('scroll', onListScroll);
      listScroller = scroller;
      listScroller.addEventListener('scroll', onListScroll, {passive: true});
    }
    for (const el of document.querySelectorAll('.course-row-badge')) el.remove();
    for (const row of rows) {
      row.removeAttribute('data-course-active');
      row.removeAttribute('data-course-role');
    }
    const [, activeIds, activeRole] = sampleList.spots[index];
    const activeSet = new Set(activeIds);
    const current = [], related = [];
    let target;
    for (const row of rows) {
      const cells = row.querySelectorAll('[role="gridcell"]');
      const idCell = cells[0];
      if (!idCell) continue;
      const idNode = firstTextNode(idCell);
      if (!idNode) continue;
      const id = idNode.data.trim();
      const file = logKey(decodeURI(location.hash).split('/')[2]);
      const badge = sampleList.badges[id];
      row.title = locations[file + '/' + id] ? '含课堂轨迹' : '教学节选仅保留成绩与统计';
      if (badge) {
        const tag = document.createElement('span');
        tag.className = 'course-row-badge';
        tag.dataset.role = badge[1];
        tag.textContent = badge[0];
        const host = cells[2]?.firstElementChild || cells[2] || idCell;
        host.prepend(tag);
      }
      if (!activeSet.has(id) && !badge) continue;
      const r = new Range();
      const start = idNode.data.indexOf(id);
      r.setStart(idNode, Math.max(0, start));
      r.setEnd(idNode, Math.max(0, start) + id.length);
      if (activeSet.has(id)) {
        row.dataset.courseActive = '1';
        row.dataset.courseRole = activeRole || 'focus';
        current.push(r);
        if (!target) target = r;
      } else {
        related.push(r);
      }
    }
    if (!target) {
      if (!fromScroll && scroller) {
        const firstNum = Number((activeIds[0] || '').replace(/\D+/g, '')) || 1;
        scroller.scrollTop = firstNum > 20 ? scroller.scrollHeight : 0;
      }
      return false;
    }
    CSS.highlights.set('course-near', new Highlight(...related));
    CSS.highlights.set('course-here', new Highlight(...current));
    if (!fromScroll) center(target);
    return true;
  }
  // 仅在浏览器绘制层标色，保留 Inspect 的原文、复制、搜索和事件树。
  function mark() {
    if (sampleList) return markSampleList();
    const route = spots[index][1];
    const id = new URLSearchParams(route.split('?')[1]).get('event');
    const root = id ? app.querySelector('[id^="'+id+'-nav-pill-"].active') : app;
    if (!root) return false;
    if (id) {
      for (const button of root.querySelectorAll('button,[role="button"]')) {
        if (button.textContent.trim() === 'more...' && button.getClientRects().length) button.click();
      }
    }
    const current = [], related = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let target;
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (!node.data.trim() || !node.parentElement.getClientRects().length) continue;
      if (spots === minimal && node.parentElement.closest('a')?.href.includes('9ab5e3.')) continue;
      spots.forEach(([, path, ...patterns], n) => {
        if (path !== route) return;
        for (const [i, pattern] of patterns.entries()) {
          for (const m of node.data.matchAll(new RegExp(pattern.source, pattern.flags + 'g'))) {
            const r = new Range();
            r.setStart(node, m.index);
            r.setEnd(node, m.index + m[0].length);
            (n === index ? current : related).push(r);
            if (n === index && i === 0 && !target) target = r;
          }
        }
      });
    }
    if (!target) {
      if (route === 'info') {
        const scroller = app.querySelector('[class*="_scroller_"]');
        if (scroller) scroller.scrollTop = scroller.scrollHeight;
      }
      return false;
    }
    CSS.highlights.set('course-near',new Highlight(...related));
    CSS.highlights.set('course-here',new Highlight(...current));
    center(target);
    return true;
  }
  function locate() {
    const turn = ++generation;
    clear();
    select.value = String(index);
    prev.disabled = index === 0;
    next.disabled = index === spots.length - 1;
    status.textContent = '定位中…';
    const path = sampleList ? base : base + spots[index][1];
    if (decodeURI(location.hash) !== path) location.hash = path;
    let tries = 0, painted = false;
    const tick = () => {
      if (generation !== turn) return;
      if (mark()) {
        status.textContent = (index+1)+' / '+spots.length;
        // 原生列表会异步重排，JSON 展开后也会替换文本。只在对应节点被替换时重画。
        if (!painted) {
          painted = true;
          setTimeout(tick, 180);
          for (const delay of [380, 750, 1500, 3000]) setTimeout(() => {
            if (generation !== turn) return;
            const marks = Array.from(CSS.highlights.get('course-here') || []);
            if (!marks.some(r => !r.collapsed && r.startContainer.isConnected)) tick();
          }, delay);
        }
      } else if (++tries < 42) setTimeout(tick, 100);
      else status.textContent = spots === minimal ? '请先运行极简 Agent，刷新查看新记录' : '未找到原文，请核对批次';
    };
    setTimeout(tick, 120);
  }
  // 同一事件可能有多个讲解位置，原生路由只记录事件。
  function choose(n) {
    index = n;
    const url = new URL(location.href);
    url.searchParams.set('stop', spots[n][0]);
    history.replaceState(history.state, '', url);
    locate();
  }
  select.onchange = () => choose(Number(select.value));
  prev.onclick = () => { if (index > 0) choose(index - 1); };
  next.onclick = () => { if (index < spots.length - 1) choose(index + 1); };
  again.onclick = locate;
  close.onclick = () => {
    const collapsed = bar.classList.toggle('collapsed');
    close.textContent = collapsed ? '展开定位' : '收起';
  };
  function sync() {
    const hash = decodeURI(location.hash);
    const match = hash.match(/^#\/tasks\/([^/]+)\/samples\/sample\/([^/]+)\/1\/(.*)$/);
    const matchList = !match && hash.match(/^#\/tasks\/([^/]+)\/samples\/?$/);
    const nextList = matchList ? sampleLists[logKey(matchList[1])] || null : null;
    const other = match ? locations[logKey(match[1])+'/'+match[2]] :
      nextList ? nextList.spots :
      (!hash || hash === '#/tasks/' || hash === '#/tasks') ? listing : null;
    ++generation;
    clear();
    if (!other) { sampleList = null; bar.remove(); return; }
    sampleList = nextList;
    const scopeNote = bar.querySelector('small');
    scopeNote.hidden = !nextList;
    if (nextList) {
      const file = logKey(matchList[1]);
      const ids = Object.keys(locations).filter(k => k.startsWith(file + '/')).map(k => k.split('/')[1]);
      scopeNote.textContent = '教学节选含轨迹 · ' + ids.join('、');
    }
    base = match ? hash.slice(0,hash.length-match[3].length) : nextList ? hash.replace(/\/$/, '') : '';
    if (other !== spots || !bar.isConnected) {
      spots = other;
      select.replaceChildren(...spots.map(([label],i)=>new Option((i+1)+' · '+label,String(i))));
      document.body.append(bar);
      index = 0;
    }
    if (!sampleList && base + spots[index][1] !== hash) index = spots.findIndex(([,path])=>base+path===hash);
    const stop = new URLSearchParams(location.search).get('stop');
    const selected = spots.findIndex(([title, path]) => title === stop && (sampleList || base + path === hash));
    if (selected >= 0) index = selected;
    if (index < 0) {
      select.value = '';
      status.textContent = '选择原文位置';
      index = 0; prev.disabled = true; next.disabled = false;
      return;
    }
    locate();
  }
  window.addEventListener('hashchange',sync);
  sync();
})();
