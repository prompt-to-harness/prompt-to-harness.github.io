// 8.3 的每一帧对应一个讲述停点。精简为 9 页：破题、倒推分工、总装图、四关各一页、通道归类、交验收口。
(() => {
  'use strict';
  const {svg, text, rect, arrow} = window.CourseSketch;
  const {drawing, underline} = window.introInk;
  const label = (x, y, value, size = 24, role = 'ink', anchor = 'start') =>
    text(x, y, value, {size, role, anchor});
  const title = (x, y, value, size = 29, role = 'ink', anchor = 'start') =>
    text(x, y, value, {kind: 'title', size, role, anchor});

  // 8.2 收尾页左侧的三步循环。回顾与破题保持同一阅读方向。
  function cycle(active) {
    return [
      '<g class="compact-cycle" transform="translate(31 90)">',
      rect(0, 0, 274, 322, {role: 'agent', radius: 16, dash: true}),
      title(137, 38, 'Agent Loop', 30, 'agent', 'middle'),
      ...['决策', '行动', '观察'].map((name, i) => {
        const role = ['agent', 'tool', 'ctx'][i];
        const y = 99 + i * 87;
        return [
          rect(50, y - 26, 123, 52, {role, radius: 10}),
          title(111, y, name, 27, role, 'middle'),
          i === active ? underline(83, y + 15, 55, role) : [],
          i < 2 ? arrow(111, y + 28, 111, y + 58, {role, head: 'open'}) : [],
        ];
      }),
      arrow(179, 273, 179, 99, {role: 'ctx', via: [266, 268, 266, 104], head: 'open'}),
      '</g>',
    ];
  }

  const t = (x, y, value, role = 'ink', size = 30) => title(x, y, value, size, role, 'middle');
  const note = (x, y, value, role = 'ink', size = 24) => label(x, y, value, size, role, 'middle');
  const line = (x, y, x2, y2, role = 'ink', via) => arrow(x, y, x2, y2, {role, via, head: 'open'});
  const box = (x, y, w, value, role = 'agent', size = 27) => [
    rect(x - w / 2, y - 30, w, 60, {role, radius: 13}), t(x, y, value, role, size),
  ];
  const branch = (x, y, x2, y2, role) => line(x, y, x2, y2, role, [(x + x2) / 2, y, (x + x2) / 2, y2]);
  const rule = y => '<path class="hd-rule" d="M32 ' + y + ' H1136"/>';
  const frame = (x, y, w, h, role = 'agent') => rect(x, y, w, h, {role, dash: true, radius: 20});
  const show = (ok, parts) => ok ? parts : [];
  const conclusion = (value, y = 406) => [rule(y - 34), t(584, y, value, 'ink', 28)];

  // P1: 最小工具查不到摄像头数量
  function gap(step, prompt) {
    const rows = [
      ['tool', '工具设计', '能查哪些数据？', '只按 ID 搜索'],
      ['ctx', '上下文工程', '模型收到了什么？', '上一轮的查询结果'],
      ['agent', '运行控制', '何时停止？', '最多请求 4 轮'],
    ];
    return [
      '<rect class="cs-wire" data-role="ink" x="4" y="5" width="1160" height="448" rx="22"/>',
      title(31, 43, 'Agent Harness', 34), cycle(step ? 2 : -1),
      show(step > 0, t(735, 47, prompt || '', 'tool', 28)),
      rows.map(([role, name, q, example], i) => {
        const y = 125 + i * 109;
        return [
          arrow(309, 250, 386, y, {role, via: [359, 250, 336, y], head: 'none'}),
          t(478, y, name, role, 32), title(615, y - 13, q, 29, role),
          show(step > 0, label(615, y + 28, example, 23)),
          show(step === 2 && !i, underline(411, y + 23, 133, role)),
        ];
      }),
    ];
  }

  // P2: 从交付目标倒推查法与边界（合并原 P2 + P3）
  function evidence(step) {
    return [
      box(164, 46, 224, '用户目标'), line(280, 46, 428, 46),
      box(584, 46, 296, '验收条件', 'tool'), line(736, 46, 876, 46),
      box(1004, 46, 244, '所需证据', 'ctx'),
      note(164, 102, '找最大值', 'ink', 22),
      note(584, 102, '最大值与统计口径', 'ink', 22),
      note(1004, 102, '全库统计与通道明细', 'ink', 22),
      show(step >= 1, [
        frame(226, 134, 716, 226),
        drawing('model', 44, 186, 102), note(95, 306, '模型选查法', 'agent', 23),
        ...[['先查汇总', '按 ID 查明细', 'tool'], ['先按 ID 计数', '对照汇总', 'ctx']].map(([a, b, r], i) => {
          const y = 192 + 86 * i;
          return [
            branch(154, 240, 306, y, r), box(418, y, 212, a, r, 25), line(530, y, 636, y, r),
            box(752, y, 212, b, r, 25), branch(866, y, 994, 240, r),
          ];
        }),
        box(1068, 240, 140, '交付', 'tool', 26),
      ]),
      show(step >= 2, [
        drawing('lock', 240, 140, 50),
        t(584, 341, '每次调用前由程序检查权限、参数和预算', 'agent', 22),
        conclusion('查法留给模型选择，只读权限与交付证据由程序守住', 412),
      ]),
    ];
  }

  // P3: 第一版 Agent Harness 总装图
  function design(stage) {
    const step = stage + 1;
    return [
      frame(26, 15, 816, 357), title(54, 51, 'Agent Loop', 28, 'agent'),
      show(step >= 2, note(509, 51, '运行控制  ·  权限、轮数、耗时', 'agent', 23)),
      box(189, 121, 259, '本轮请求', 'ctx'), note(189, 183, '目标、指令与历史', 'ctx', 22),
      line(323, 121, 481, 121, 'agent'), box(639, 121, 300, '模型决定下一步'),
      show(step >= 2, [
        line(639, 155, 639, 191, 'tool'), label(657, 173, '工具请求', 21, 'tool'),
        box(639, 225, 300, '程序检查', 'agent'), line(639, 260, 639, 291, 'tool'),
        box(639, 324, 300, '执行工具', 'tool'), label(658, 276, '允许', 20, 'tool'),
      ]),
      show(step >= 3, [
        line(483, 324, 304, 324, 'ctx'), note(393, 253, '结果与范围', 'ctx', 22),
        note(393, 292, '或错误提示', 'ctx', 20), box(180, 324, 230, '更新历史', 'ctx'),
        line(180, 289, 180, 208, 'ctx'),
      ]),
      show(step >= 4, [
        line(795, 121, 921, 121, 'tool'), box(1033, 121, 212, '检查后交付', 'tool'),
        note(1033, 68, '直接回答', 'tool', 22),
        line(795, 225, 921, 225, 'gate'), box(1033, 225, 212, '说明停止原因', 'gate', 25),
        note(1033, 282, '触发停止条件', 'gate', 22),
        title(35, 411, 'Trace', 30, 'agent'), label(156, 411, '请求  →  行动  →  反馈  →  交付或停止', 25),
      ]),
    ];
  }

  // P4: 工具设计：分工粒度与模型接口（合并原 P5 + P6）
  function tools(step) {
    return [
      drawing('program', 34, 16, 76), title(130, 54, '封装固定步骤', 27, 'agent'),
      box(470, 54, 276, 'schedule_event', 'agent', 25), line(614, 54, 672, 54, 'agent'),
      label(692, 54, '程序包办查人、查日程、建会', 23, 'ink'),
      drawing('model', 34, 102, 76), title(130, 140, '放权组合查询', 27, 'tool'),
      box(470, 140, 276, 'query(sql)', 'tool', 26), line(614, 140, 672, 140, 'tool'),
      label(692, 140, '模型选表、聚合、排序，数据库执行', 23, 'ink'),
      show(step >= 1, [
        rule(194),
        title(48, 236, '模型看到的接口', 26, 'ctx'),
        label(292, 236, '输入：必填 sql 字符串   ·   返回：列、行、已展示与未展示行数', 22, 'ink'),
        label(292, 278, '续查：稳定排序 + LIMIT / OFFSET   ·   说明与报错仍可按实测迭代', 22, 'ctx'),
      ]),
      show(step >= 2, [
        rule(306),
        title(48, 356, '接入前先单测', 27, 'agent'), line(234, 356, 282, 356, 'agent'),
        ...[['已知结果', '核对数值和范围', 'tool'], ['缺少参数', '提示修正方式', 'ctx'], ['越权操作', '硬拒绝且不改库', 'gate']].map(([a, b, r], i) => [
          t(404 + 266 * i, 344, a, r, 26), note(404 + 266 * i, 384, b, 'ink', 22),
        ]),
      ]),
    ];
  }

  // P5: 上下文工程：按需查询与返回范围（合并原 P7 + P8，改用真实数字 350 / 80 / 270）
  function context(step) {
    return [
      frame(36, 12, 472, 142, 'ctx'), frame(660, 12, 472, 142, 'tool'),
      title(66, 52, '首轮输入 · 给地图', 26, 'ctx'),
      label(66, 94, '用户目标、表关系、证据规则与工具', 22, 'ink'),
      label(66, 128, '检索到的文本只作资料，不改权限', 20, 'ctx'),
      title(690, 52, '按需查询 · 取明细', 26, 'tool'),
      label(690, 94, '大量明细留在库里，凭数据集 ID 补查', 22, 'ink'),
      label(690, 128, '候选列表 → 选定 ID → 通道明细与出处', 20, 'tool'),
      line(516, 58, 650, 58, 'tool'), note(583, 36, '按需查', 'tool', 21),
      line(650, 114, 516, 114, 'ctx'), note(583, 142, '带回结果', 'ctx', 21),
      show(step >= 1, [
        rule(176),
        title(40, 214, 'M1 实测对比 · 同样展示 80 行，后面还有没有？', 25, 'ink'),
        ...[['查全表 350 行', '展示 80 行', '未展示 270 行', 'tool', ''],
            ['加 LIMIT 80', '展示 80 行', '本次未展示 0 行', 'ctx', '不代表全库查完']].map(([a, b, c, r, sub], i) => {
          const y = 266 + 72 * i;
          return [
            t(186, y, a, r, 25), line(320, y, 390, y, r), box(540, y, 272, b, r, 25),
            line(684, y, 754, y, r), t(940, y, c, r, 25),
            show(Boolean(sub), note(940, y + 36, sub, 'ink', 20)),
          ];
        }),
      ]),
      show(step >= 2, [
        rule(396), title(40, 434, '核对下轮输入', 26, 'agent'),
        label(238, 434, '查询范围  ·  出处与 ID  ·  剩余行数或下界  ·  续查方式', 23),
      ]),
    ];
  }

  // P6: 运行控制：执行层边界与停止条件（精简原 P9）
  function control(step) {
    return [
      box(140, 174, 210, '工具请求'), line(250, 174, 352, 174), box(491, 174, 265, '程序检查'),
      drawing('lock', 450, 32, 82), note(491, 244, '只读连接、参数、权限、预算'),
      ...[['符合条件', '执行工具', 'tool'], ['可以修正', '反馈原因', 'ctx'], ['越权或超限', '拒绝或停止', 'gate']].map(([why, v, r], i) => {
        const y = 65 + 103 * i;
        return show(i === 0 || step > 0, [
          branch(628, 174, 897, y, r),
          note(827, y + (i === 2 ? 29 : -28), why, r, 22),
          box(1022, y, 222, v, r),
        ]);
      }),
      show(step >= 1, conclusion('M1 起步线：执行层硬拦截，PRAGMA 拒停与末轮上限留给 8.4 调优', 402)),
    ];
  }

  // P7: 可观测性：从执行结果追到下轮输入（精简原 P10）
  function trace(step) {
    return [
      box(168, 145, 252, '工具执行结果', 'tool'),
      ...[['写入记录', '开发者回查', 'agent'], ['更新历史', '下一次模型请求', 'ctx']].map(([a, b, r], i) => {
        const y = 67 + 156 * i;
        return [branch(300, 145, 453, y, r), box(584, y, 247, a, r), line(713, y, 843, y, r), box(991, y, 280, b, r)];
      }),
      note(784, 145, '对照 tool_call_id', 'agent'), underline(665, 167, 236, 'agent'),
      show(step >= 1, [
        rule(300), title(41, 347, 'Trace', 30, 'agent'),
        label(188, 347, '请求  →  工具请求  →  执行或拒绝  →  下一次输入  →  用户所见', 26),
        label(188, 407, '耗时、用量、异常（截断 / 未执行调用）与停止原因', 23, 'ctx'),
      ]),
    ];
  }

  // P8: 23 路图像包含 3 路常规视觉与 20 路触觉（保留原 P11）
  function channels(step) {
    return [
      t(145, 80, '常规视觉', 'agent', 32),
      ...['head_left', 'left_wrist', 'right_wrist'].map((name, i) => [
        note(365 + i * 214, 53, ['头部', '左腕', '右腕'][i]),
        note(365 + i * 214, 103, name, 'agent', 26),
      ]),
      box(1042, 78, 164, '3 路', 'agent', 31),
      rule(148),
      show(step >= 1, [
        t(145, 239, '触觉图像', 'tool', 32),
        note(458, 195, '左手食指', 'ink', 25),
        note(458, 245, 'tactile_left_deform_index', 'tool', 24),
        note(458, 290, 'tactile_left_raw_index', 'tool', 24),
        line(654, 239, 714, 239, 'tool'),
        note(830, 219, '10 根手指'),
        note(830, 264, '每指 2 路'),
        box(1042, 239, 164, '20 路', 'tool', 31),
      ]),
      show(step === 2, conclusion('3 路常规视觉 + 20 路触觉图像 = 23 路图像', 388)),
    ];
  }

  // P9: 第一版验收三步与交付物（合并原 P12 + P13）
  function delivery(step) {
    const checks = [
      ['读代码', '执行层只读与上限边界', '→ 交付：可运行的实现', 'program', 'agent'],
      ['测工具', '正常、缺参、越权离线测', '→ 交付：独立测试结果', 'lock', 'tool'],
      ['看回放', '核对输入送达与口径依据', '→ 交付：完整运行记录', 'inspect', 'ctx'],
    ];
    return [
      ...checks.map(([name, q, what, icon, r], i) => {
        const x = 196 + i * 387;
        return show(step >= i, [
          drawing(icon, x - 58, 18, 116),
          t(x, 174, name, r, 33),
          note(x, 232, q, 'ink', 23),
          note(x, 282, what, r, 23),
          show(i > 0, line(x - 255, 173, x - 130, 173, r)),
        ]);
      }),
      show(step >= 3, conclusion('D15 已走通；换成整批 34 道题，哪些短板会暴露？→ 8.4', 392)),
    ];
  }

  const views = {gap, evidence, design, tools, context, control, trace, channels, delivery};

  function render(card, scene, cue, step, {el}) {
    const {view, frames} = scene;
    card.classList.add('schema', 'hd-frame', 'hd-' + view);
    const {frame} = cue;
    const link = (href, name, cls) => {
      const a = el('a', 'stage-link ' + cls, name + ' ↗');
      a.href = href;
      a.target = '_blank';
      a.rel = 'noopener';
      return a;
    };
    const refs = frame.references || (frame.referenceImage ? [frame] : null);
    if (refs) {
      card.classList.add('hd-reference');
      if (refs.length > 1) card.classList.add('hd-reference-pair');
      const group = refs.length > 1 ? el('div', 'hd-ref-grid') : card;
      for (const item of refs) {
        const host = refs.length > 1 ? el('div', 'hd-ref-item') : group;
        const a = link(item.original, item.citation, 'hd-citation');
        const img = el('img');
        img.src = item.referenceImage;
        img.alt = item.citation + ' · ' + item.caption;
        a.prepend(img);
        host.append(el('p', 'hd-caption', item.caption), a);
        if (refs.length > 1) group.append(host);
      }
      if (refs.length > 1) card.append(group);
      return;
    }
    const sketch = el('div', 'hd-sketch');
    // 引文可穿插在图示之间，增减引文不改变机制图的展开顺序。
    const stage = frames.slice(0, step).filter(item => !item.referenceImage && !item.references).length;
    sketch.innerHTML = svg(scene.id + '-design-' + step, scene.steps[step], views[view](stage, cue.prompt), {height: 460});
    card.append(sketch);
    const last = step === frames.length - 1;
    if (last) card.append(el('p', 'hd-summary', scene.lead));
    const controls = el('div', 'hd-controls');
    if (frame.href) controls.append(link(frame.href, frame.linkLabel, 'hd-open'));
    if (last) {
      for (const item of frame.links || []) controls.append(link(item.href, item.linkLabel, 'hd-reading'));
    }
    if (controls.childElementCount) card.append(controls);
  }
  window.harnessDesign = {render};
})();
