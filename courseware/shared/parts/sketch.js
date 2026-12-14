/* Inline, editable SVG for course slides. No DOM or network dependency.
 * Load tokens.css + parts.css + sketch.css. See demos/parts/sketch.html.
 * Coordinates use the 1168 × 370 content area. Text y is the centre line.
 */
(() => {
  'use strict';

  const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
  const roles = ['ink', 'us', 'agent', 'tool', 'ctx', 'gate', 'ok'];
  function tone(role = 'ink') {
    if (!roles.includes(role)) throw new Error(`Unknown course role: ${role}`);
    return `data-role="${role}"`;
  }
  const attr = (name, value) => value == null ? '' : ` ${name}="${escape(value)}"`;
  const join = parts => parts.flat(Infinity).join('');
  const reveal = (step, parts) => step == null ? join(parts) : `<g${attr('data-reveal', step)}>${join(parts)}</g>`;

  // Keep definitions local. A marker in a hidden slide cannot be relied on.
  function svg(id, label, parts, {x = 0, y = 0, width = 1168, height = 370} = {}) {
    if (typeof id !== 'string' || !/^[a-zA-Z][\w-]*$/.test(id) || !label)
      throw new Error('Expected a unique diagram ID and label');
    const key = 'cs-' + id;
    const filters = (name, area, scale) => `<filter id="${key}-${name}" ${area}>
      <feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="7" result="noise"/>
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="${scale}" xChannelSelector="R" yChannelSelector="G"/>
    </filter>`;
    const refs = ['rough', 'line', 'solid', 'open'].map(name => `--cs-${name}:url(#${key}-${name})`);
    // Horizontal and vertical paths have a zero-sized bounding box on one axis.
    const area = `filterUnits="userSpaceOnUse" x="${x-20}" y="${y-20}" width="${width+40}" height="${height+40}"`;
    return `<svg xmlns="http://www.w3.org/2000/svg" id="${key}" class="course-sketch lesson-diagram p-root" data-role="ink"
      role="img" aria-label="${escape(label)}" viewBox="${x} ${y} ${width} ${height}" style="${refs.join(';')}">
      <defs>
        ${filters('rough', 'x="-10%" y="-10%" width="120%" height="120%"', 3)}
        ${filters('line', area, 2.2)}
        <marker id="${key}-solid" markerWidth="8" markerHeight="8" refX="7.5" refY="4" orient="auto-start-reverse">
          <path d="M0 0L8 4L0 8Z" fill="context-stroke"/>
        </marker>
        <marker id="${key}-open" markerWidth="8" markerHeight="12" refX="7" refY="6" orient="auto-start-reverse">
          <path d="M1 1L7 6L1 11" fill="none" stroke="context-stroke"/>
        </marker>
      </defs>${join(parts)}</svg>`;
  }

  function text(x, y, value, {kind = 'body', anchor = 'start', role, size, leading = 34} = {}) {
    const lines = Array.isArray(value) ? value : [value];
    return lines.map((line, i) => `<text x="${x}" y="${y + (i - (lines.length-1)/2)*leading}" class="cs-${escape(kind)}"
      text-anchor="${escape(anchor)}"${role ? ' ' + tone(role) : ''}${size ? attr('style', `font-size:${Number(size)}px`) : ''}>${escape(line)}</text>`).join('');
  }

  function shape({role, dash, clean, mark, selection}, type = '') {
    const cls = ['cs-shape', type, dash && 'cs-dash', clean && 'cs-clean', mark && 'cs-mark', selection && 'cs-selection'];
    return `${tone(role)} class="${cls.filter(Boolean).join(' ')}"`;
  }

  function rect(x, y, w, h, options = {}) {
    return `<rect ${shape(options)} x="${x}" y="${y}" width="${w}" height="${h}" rx="${options.radius ?? 12}"/>`;
  }

  function node(x, y, w, h, title, {role, sub, name, ...options} = {}) {
    const label = {role, anchor: 'middle'};
    return `<g${attr('data-node', name)}>` + rect(x, y, w, h, {...options, role})
      + text(x+w/2, y+h/2-(sub ? 14 : 0), title, {...label, kind: 'title', size: options.size})
      + (sub ? text(x+w/2, y+h/2+17, sub, {...label, size: 19}) : '') + '</g>';
  }

  function pill(x, y, w, title, {role = 'ctx', height = 46} = {}) {
    return rect(x, y, w, height, {role, radius: height/2})
      + text(x+w/2, y+height/2, title, {role, anchor: 'middle'});
  }

  // via: one control point for a quadratic curve, two for a cubic curve.
  function arrow(x1, y1, x2, y2, {role, via, dash, head = 'solid', edge, clean} = {}) {
    if (via && ![2, 4].includes(via.length)) throw new Error('Expected one or two control points');
    if (!['open', 'solid', 'none'].includes(head)) throw new Error('Unknown arrowhead');
    const route = via ? `${via.length === 2 ? 'Q' : 'C'}${via.join(' ')}` : 'L';
    return `<path ${tone(role)} class="cs-wire cs-${escape(head)}${dash ? ' cs-dash' : ''}${clean ? ' cs-clean' : ''}"
      d="M${x1} ${y1} ${route} ${x2} ${y2}"${attr('data-edge', edge)}/>`;
  }

  function paper(x, y, w, h, {role = 'ctx', stack = 1} = {}) {
    const fold = Math.min(28, w/3, h/3);
    const layers = [];
    for (let i = stack-1; i >= 0; i--) {
      const l = x+i*9, t = y-i*9, r = l+w, b = t+h;
      layers.push(`<path ${shape({role}, 'cs-paper')} d="M${l} ${t} H${r-fold} L${r} ${t+fold} V${b} H${l} Z M${r-fold} ${t} V${t+fold} H${r}"/>`);
    }
    return layers.join('');
  }

  function folder(x, y, w, h, {role = 'ctx'} = {}) {
    const tab = Math.min(28, h/5, w/5);
    return `<path ${shape({role}, 'cs-paper')} d="M${x} ${y} h${w*.34} l${tab} ${tab} H${x+w} V${y+h} H${x} Z"/>`;
  }

  // 3.2 developer and robot, 7.1 speaker silhouette. All occupy 64 × 120.
  function person(x, y, {kind = 'user', scale = 1} = {}) {
    const faces = {
      user: '<g class="cs-silhouette"><circle cx="32" cy="25" r="24"/><rect y="57" width="64" height="62" rx="23"/></g>',
      developer: `<path d="M4 116V93Q4 70 32 70T60 93V116Z"/><path fill="var(--p-card)" d="M24 72L32 91L41 72"/>
        <ellipse class="cs-face" cx="32" cy="36" rx="22" ry="27"/><path d="M10 32Q8 4 34 7Q56 8 55 30Q40 31 28 17Q20 30 10 32"/>
        <circle cx="25" cy="38" r="1.6"/><circle cx="41" cy="38" r="1.6"/><path d="M26 51Q32 56 39 50" fill="none" stroke="var(--c)" stroke-width="2"/>`,
      agent: `<path class="cs-face" d="M32 5V16M27 5H37M0 31V47M64 31V47"/>
        <rect class="cs-face" x="6" y="17" width="52" height="47" rx="13"/><circle cx="23" cy="39" r="4"/><circle cx="42" cy="39" r="4"/>
        <path class="cs-face" d="M23 53H42"/><path d="M4 113V88Q4 73 20 73H44Q60 73 60 88V113Z"/><rect x="23" y="87" width="18" height="10" rx="3" fill="var(--cl)"/>`
    };
    if (!Object.hasOwn(faces, kind)) throw new Error(`Unknown speaker: ${kind}`);
    return `<g ${tone(kind === 'agent' ? 'agent' : 'ink')} class="cs-${kind}" fill="var(--c)" transform="translate(${x} ${y}) scale(${scale})">${faces[kind]}</g>`;
  }

  function bubble(x, y, w, h, lines, {tail = 'bottom-left', role = 'ink', ...options} = {}) {
    const r = x+w, b = y+h, m = y+h/2;
    const tails = {
      left: `V${m+13} l-23 -13 23 -13`,
      right: `V${m-13} l23 13 -23 13`,
      'bottom-left': `H${x+56} l-28 25 6 -25`,
      'bottom-right': `H${r-34} l6 25 -28 -25`,
    };
    if (!Object.hasOwn(tails, tail)) throw new Error(`Unknown bubble tail: ${tail}`);
    const d = `M${x+14} ${y} H${r-14} q14 0 14 14 ${tail === 'right' ? tails[tail] : ''}
      V${b-14} q0 14 -14 14 ${tail.startsWith('bottom') ? tails[tail] : ''}
      H${x+14} q-14 0 -14 -14 ${tail === 'left' ? tails[tail] : ''} V${y+14} q0 -14 14 -14 Z`;
    return `<path ${shape({role})} d="${d}"/>` + text(x+24, m, lines, {role, ...options});
  }

  // 3.2 p07d / p07d-implicit. Keep participant order, even when a lane is idle.
  function sequence(id, label, {actors, messages}) {
    const spacing = 960 / (actors.length - 1);
    const lanes = new Map(actors.map((actor, i) => [actor.id, {...actor, x: 104+i*spacing}]));
    if (actors.length < 2 || lanes.size !== actors.length || lanes.has(undefined))
      throw new Error('Sequence needs at least two participants with distinct IDs');
    function lane(key) {
      if (!lanes.has(key)) throw new Error(`Unknown participant: ${key}`);
      return lanes.get(key);
    }
    const w = Math.min(170, spacing-20), end = 46 + 43*messages.length;
    const height = Math.max(370, end+20);
    const offset = (height-end-4)/2;
    const parts = [];
    for (const {x, label, role, id} of lanes.values()) {
      parts.push(`<g ${tone(role)}${attr('data-node', id)} class="cs-actor">
        <path class="cs-life" d="M${x} ${offset+46}V${offset+end}"/>
        <rect x="${x-w/2}" y="${offset+4}" width="${w}" height="42" rx="7"/>
        ${text(x, offset+25, label)}</g>`);
    }
    messages.forEach(({from, to, label, returned, at, note, role, step}, i) => {
      const y = offset + 46 + (i+1)*43;
      if (note != null) {
        const speaker = lane(at);
        const width = Math.min(1128, 36 + Array.from(note).reduce((sum, ch) => sum + (ch.charCodeAt(0) < 128 ? 13 : 22), 0));
        const x = Math.min(speaker.x+12, 1148-width);
        const colour = role || speaker.role;
        parts.push(reveal(step, [
          rect(x, y-36, width, 34, {role: colour, clean: true, radius: 7}),
          text(x+16, y-19, note, {role: colour, size: 21}),
        ]));
      } else {
        const a = lane(from), b = lane(to);
        if (a === b) throw new Error('Use a note for an action within one lane');
        const colour = role || a.role;
        parts.push(reveal(step, [`<g class="cs-message">`,
          text((a.x+b.x)/2, y-19, label, {role: colour, anchor: 'middle', size: 21}),
          arrow(a.x, y, b.x, y, {role: colour, dash: returned, edge: `${from}:${to}`}), '</g>',
        ]));
      }
    });
    return svg(id, label, parts, {height});
  }

  // 3.2 p07. A speaker's question becomes a reusable document.
  function dialogue(id, label, {speaker = 'developer', lines, title, body, role = 'ctx', step}) {
    return svg(id, label, [
      person(28, 125, {kind: speaker}),
      bubble(124, 95, 422, 180, lines, {tail: 'left', role: speaker === 'agent' ? 'agent' : 'ink', size: 26, leading: 42}),
      reveal(step, [
        arrow(570, 185, 670, 185, {role}),
        paper(698, 78, 440, 214, {role}),
        text(730, 126, title, {kind: 'title'}),
        text(730, 208, body),
      ]),
    ]);
  }

  // 7.1 p02. Return edges go above the main path, without moving a node.
  function workflow(id, label, {rows}) {
    const height = Math.max(370, rows.length*184);
    const parts = [];
    rows.forEach(({title, nodes, back, step}, row) => {
      if (nodes.length < 2) throw new Error('A flow needs at least two nodes');
      const y = height/rows.length*(row+.5) + (title || back ? 33 : 0);
      const gap = 58, w = (1136-gap*(nodes.length-1))/nodes.length;
      const left = i => 16+i*(w+gap);
      parts.push(reveal(step, [text(16, y-93, title || '', {kind: 'title', size: 25})]));
      nodes.forEach(({title, role, sub, name, end, step: start}, i) => {
        parts.push(reveal(start ?? step, [
          i ? arrow(left(i)-gap+6, y, left(i)-7, y) : '',
          end ? pill(left(i), y-23, w, title, {role})
              : node(left(i), y-36, w, 72, title, {role, sub, name, size: 24}),
        ]));
      });
      if (back) {
        const {from, to, label, role} = back;
        if (!nodes[from] || !nodes[to] || to >= from) throw new Error('Return edge must go to an earlier node');
        const a = left(from)+w/2, b = left(to)+w/2;
        parts.push(reveal(back.step ?? step, [
          arrow(a, y-42, b, y-42, {via: [a,y-80,b,y-80], dash: true, role}),
          text((a+b)/2, y-93, label, {anchor: 'middle', size: 19, role}),
        ]));
      }
    });
    return svg(id, label, parts, {height});
  }

  function files(id, label, {folderTitle, files, selected = 0, filename, lines}) {
    if (files.length > 4 || !Number.isInteger(selected) || !files[selected] || !lines.length || lines.length > 6)
      throw new RangeError('Expected 1–4 files, a valid selected index and 1–6 lines');
    const row = 236 / files.length;
    const line = Math.min(46, 240 / lines.length);
    return svg(id, label, [
      folder(16, 14, 442, 342, {role: 'ctx'}),
      text(44, 78, folderTitle, {kind: 'title'}),
      ...files.map((file, i) => {
        const {name, sub} = typeof file === 'string' ? {name: file} : file;
        const y = 104 + (i + .5) * row;
        return [
          i === selected ? rect(34, y - 28, 404, 56, {selection: true, radius: 7}) : '',
          paper(50, y - 17, 29, 34, {role: i === selected ? 'ink' : 'ctx'}),
          text(96, y - (sub ? 11 : 0), name, {kind: 'code'}),
          sub ? text(96, y + 11, sub, {kind: 'note'}) : ''
        ];
      }),
      text(524, 174, '展开', {kind: 'note', anchor: 'middle'}),
      arrow(476, 204, 574, 204, {role: 'ctx', head: 'solid'}),
      paper(594, 40, 558, 316, {role: 'ink'}),
      text(622, 78, filename, {kind: 'code', size: 25}),
      ...lines.map((item, i) => {
        const y = 104 + (i + .5) * line;
        return reveal(item.step, [
          item.selected ? rect(613, y - 18, 520, 36, {selection: true, clean: true, radius: 5}) : '',
          text(628, y, item.text ?? item, {kind: item.kind ?? 'code'})
        ]);
      })
    ]);
  }

  function branches(id, label, {question, choices}) {
    if (choices.length < 2 || choices.length > 4) throw new RangeError('Expected 2–4 choices');
    const gap = Math.min(142, 360 / choices.length);
    return svg(id, label, [
      person(26, 125),
      bubble(132, 110, 360, 150, question, {tail: 'left', role: 'ink', kind: 'title'}),
      ...choices.map(({title, sub, role = 'ink', icon, step}, i) => {
        const y = 185 + (i - (choices.length - 1) / 2) * gap;
        const h = Math.min(96, gap - 14);
        const symbol = {
          stack: () => paper(668, y-24, 64, 62, {stack: 3}),
          folder: () => folder(662, y-35, 86, 70),
          user: () => person(682, y-38, {scale: .64}),
          agent: () => person(682, y-38, {scale: .64, kind: 'agent'}),
        }[icon];
        return reveal(step, [
          arrow(516, 185, 638, y, {head: 'open', via: [577, 185, 577, y]}),
          symbol ? [
            symbol(), text(778, y-(sub ? 16 : 0), title, {kind: 'title', role}),
            sub ? text(778, y+20, sub, {size: 20}) : '',
          ] : node(656, y-h/2, 490, h, title, {role, sub}),
        ]);
      })
    ]);
  }

  function matching(id, label, {leftTitle, rightTitle, pairs}) {
    if (pairs.length < 2 || pairs.length > 4) throw new RangeError('Expected 2–4 pairs');
    const gap = 260 / pairs.length;
    return svg(id, label, [
      person(12, 125),
      bubble(110, 16, 394, 338, [], {tail: 'left', role: 'ink'}),
      text(140, 56, leftTitle, {kind: 'title'}),
      rect(626, 16, 526, 338, {role: 'ink'}),
      text(656, 56, rightTitle, {kind: 'title'}),
      ...pairs.map(({phrase, key, meaning, role = 'ink', step}, i) => {
        const y = 80 + (i + .5) * gap;
        return reveal(step, [
          rect(136, y - 23, 342, 46, {role, radius: 7}),
          text(154, y, phrase, {role}),
          arrow(518, y, 610, y, {role}),
          rect(652, y - 23, 474, 46, {role, radius: 7, mark: true}),
          text(670, y, key, {kind: 'code'}),
          text(1108, y, meaning, {kind: 'note', anchor: 'end'})
        ]);
      })
    ]);
  }

  const api = Object.freeze({
    sequence, dialogue, workflow, files, branches, matching,
    svg, reveal, text, rect, node, pill, arrow, person, bubble, paper, folder,
  });
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else window.CourseSketch = api;
})();
