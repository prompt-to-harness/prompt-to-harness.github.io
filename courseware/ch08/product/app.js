"use strict";
const $ = selector => document.querySelector(selector);
const node = (tag, text) => {
  const el = document.createElement(tag);
  if (text !== undefined) el.textContent = text;
  return el;
};
let datasets, state, idPattern, logView = "chain", activeStep = null;
const selected = new Set();

async function api(path, data) {
  const r = await fetch(path, data === undefined ? {} : {
    method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(data)
  });
  if (!r.ok) throw new Error("请求未被接受，请核对输入或刷新页面。");
  return r.json();
}

function link(id) {
  const a = node("a", id);
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.href = "https://huggingface.co/datasets/" + id.split("/").map(encodeURIComponent).join("/");
  return a;
}

function compare() {
  const root = $("#compare");
  root.replaceChildren();
  root.hidden = !selected.size;
  if (!selected.size) return;
  const header = node("div"), clear = node("button", "清空选择");
  header.className = "bar";
  clear.id = "clear";
  clear.onclick = () => {
    selected.clear();
    document.querySelectorAll("input").forEach(box => box.checked = false);
    compare();
  };
  header.append(node("h2", "比较数据集 · " + selected.size), clear);
  root.append(header);
  if (selected.size < 2) return root.append(node("p", "再勾选一份数据集即可比较。"));
  const ids = [...selected], table = node("table"), scroller = node("div");
  scroller.className = "scroll";
  const row = table.insertRow();
  row.insertCell().textContent = "快照属性";
  row.insertCell().textContent = "比较结果";
  ids.forEach(id => row.insertCell().append(link(id)));
  for (const [field, title] of Object.entries({robot_type:"机器人", fps:"帧率", cameras:"摄像头集合", codebase_version:"数据格式", license:"许可证"})) {
    const tr = table.insertRow();
    tr.insertCell().textContent = title;
    const verdict = tr.insertCell(), known = new Set();
    let unknown = false;
    for (const id of ids) {
      const val = datasets[id][field], cell = tr.insertCell();
      const label = Array.isArray(val) ? val.join("、") : val;
      cell.textContent = label || (label === 0 ? "0" : "未知");
      if (!label && label !== 0) unknown = true;
      else known.add(JSON.stringify(val).toLowerCase());
      if (field === "license" && !["mit","apache-2.0","cc-by-4.0"].includes(val)) {
        cell.className = "warn";
        cell.append(/-nc(?:-|$)/i.test(val) ? " · 不可商用" : " · 商用许可不明");
        unknown = true;
      }
    }
    verdict.textContent = known.size > 1 ? "冲突" : unknown ? "未知" : "一致";
    if (verdict.textContent !== "一致") verdict.className = "warn";
  }
  scroller.append(table);
  root.append(scroller, node("p", "按快照字段比较，摄像头按名称集合比较。已知属性一致也不能保证可直接合训。"));
}

function grid(columns, rows, sequence) {
  const box = node("div"), table = node("table"), head = table.createTHead().insertRow(), body = table.createTBody();
  box.className = "scroll";
  box.append(table);
  const list = rows.map((row, i) => [i + 1, ...row]);
  const hasIDs = rows.some(row => row.some(x => Object.hasOwn(datasets, x)));
  if (hasIDs) head.append(node("th", "比较"));
  let sort = 0, direction = 1;
  function draw() {
    body.replaceChildren();
    const numeric = x => /^-?\d+(,\d{3})*(\.\d+)?%?$/.test(x) ? Number(String(x).replace(/[,%]/g,"")) : NaN;
    list.sort((a,b) => {
      const diff = numeric(a[sort]) - numeric(b[sort]);
      const order = Number.isNaN(diff) ? String(a[sort]).localeCompare(String(b[sort]), "zh", {numeric:true}) : diff;
      return direction * order || a[0] - b[0];
    });
    for (const row of list) {
      const tr = body.insertRow();
      if (hasIDs) {
        const pick = tr.insertCell();
        for (const id of new Set(row.filter(x => Object.hasOwn(datasets, x)))) {
          const input = node("input");
          input.type = "checkbox";
          input.value = id;
          input.checked = selected.has(id);
          input.setAttribute("aria-label", "比较 " + id);
          input.onchange = () => {
            if (input.checked) selected.add(id); else selected.delete(id);
            document.querySelectorAll("input").forEach(b => b.checked = selected.has(b.value));
            compare();
          };
          pick.append(input);
        }
      }
      for (const x of sequence ? row : row.slice(1)) {
        const cell = tr.insertCell();
        if (Object.hasOwn(datasets, x)) cell.append(link(x));
        else cell.textContent = x ?? "未知";
      }
    }
  }
  [sequence, ...columns].forEach((label, i) => {
    if (!i && !sequence) return;
    const th = node("th"), btn = node("button", label + " ↕");
    btn.onclick = () => {
      direction = sort === i ? -direction : 1;
      sort = i;
      head.querySelectorAll("button").forEach(b => b.textContent = b.textContent.slice(0,-1) + "↕");
      btn.textContent = label + (direction === 1 ? " ↑" : " ↓");
      draw();
    };
    th.append(btn);
    head.append(th);
  });
  draw();
  return box;
}

// 只排版常用的标题、强调和表格。所有外部内容始终以文本节点写入。
function format(root, content) {
  function inline(el, value) {
    for (const part of value.split(/(\*\*[^*\n]+\*\*|`[^`\n]+`)/)) {
      if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
        const bold = node("strong");
        inline(bold, part.slice(2,-2));
        el.append(bold);
        continue;
      }
      const plain = part.replace(/^`([^`]+)`$/, "$1");
      let offset = 0;
      for (const m of plain.matchAll(idPattern)) {
        el.append(plain.slice(offset,m.index),link(m[0]));
        offset = m.index + m[0].length;
      }
      el.append(plain.slice(offset));
    }
  }
  const cells = line => line.slice(1,-1).split("|").map(c => c.trim().replace(/^`([^`]+)`$/, "$1").replace(/\*\*([^*]+)\*\*/g, "$1"));
  const lines = content.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line && (/^#{1,4} /.test(lines[i-1]) || /^#{1,4} /.test(lines[i+1]) || /^\|/.test(lines[i-1]))) continue;
    if (/^\|.+\|$/.test(line) && /^\|(?:\s*:?-{3,}:?\s*\|)+$/.test(lines[i+1])) {
      const labels = cells(line), rows = [];
      let j = i+2;
      while (/^\|.+\|$/.test(lines[j])) rows.push(cells(lines[j++]));
      if (rows.length && rows.every(r => r.length === labels.length)) {
        root.append(grid(labels,rows,null));
        i = j-1;
        continue;
      }
    }
    const title = line.match(/^#{1,4} (.+)$/);
    if (title) {
      const h = node("h3");
      inline(h,title[1]);
      root.append(h);
    } else {
      inline(root, line);
      if (i < lines.length-1) root.append("\n");
    }
  }
}

function delivery(end, events) {
  const root = $("#delivery"), text = $("#text"), mentions = $("#mentions");
  root.querySelector(":scope > details")?.remove();
  root.hidden = !end;
  $("#answer-empty").hidden = !!end;
  if (!end) $("#answer-empty").textContent = state?.running ? "正在检索…" : "暂无回答";
  mentions.hidden = true;
  if (!end) return;
  const stopped = end.kind === "stopped";
  root.classList.toggle("stopped", stopped);
  $("#delivery > h3").textContent = stopped ? "已停止 · " + end.reason : "";
  $("#delivery > h3").hidden = !stopped;
  const progress = events.filter(e => e.kind === "reply" && e.body.tool_calls && e.body.content).at(-1);
  const content = stopped ? (progress ? "中途说明，尚未确认\n" + progress.body.content + "\n\n" : "") +
    (events.some(e => e.kind === "query" && e.result.rows) ? "下方保留已查资料，尚未得到最终结论。" : "没有可核对的查询结果。") : end.text;
  text.replaceChildren();
  format(text,content);
  const ids = new Set(content.match(idPattern) || []);
  if (!stopped && text.textContent !== content) {
    const raw = node("details");
    raw.append(node("summary","查看原始正文"),node("pre",content));
    root.append(raw);
  }
  if (ids.size && !stopped && !text.querySelector("input")) {
    mentions.hidden = false;
    mentions.replaceChildren(node("h2","回答提到的数据集"),node("p","按正文首次提及顺序展示。勾选任意两份或更多进行比较。"),
      grid(["数据集 ID","机器人","帧率","格式","许可证"], [...ids].map(id => {
        const d = datasets[id];
        return [id,d.robot_type,d.fps,d.codebase_version,d.license];
      }), "提及序号"));
  }
}

function renderChain(s, events, end) {
  const host = $("#chain");
  host.replaceChildren();
  const wrap = node("div");
  wrap.className = "react-chain";

  // 提问前：展示 Agent 的 ReAct 循环骨架（与 Workflow 固定 01-05 业务阶段形成直观对照）
  if (!events.length) {
    const skeleton = [
      {num: "01", title: "思考与决策", sub: "模型 · 读问题与已有观察 → 选工具写 SQL 或直接作答", badge: "模型"},
      {num: "02", title: "执行工具", sub: "代码 · SQLite 只读授权校验与执行（限 80 行 / 10 KB）", badge: "代码"},
      {num: "03", title: "观察与反馈", sub: "代码 → 模型 · 返回结果计数或可行动报错，进入下一轮", badge: "反馈"},
    ];
    skeleton.forEach((step, idx) => {
      const card = node("div");
      card.className = "react-card" + (idx === 0 ? " selected" : "");
      const head = node("div");
      head.className = "react-head";
      const num = node("span", step.num);
      num.className = "react-num";
      const copy = node("div");
      copy.className = "react-copy";
      copy.append(node("strong", step.title), node("small", step.sub));
      const pill = node("span", step.badge);
      pill.className = "react-pill";
      head.append(num, copy, pill);
      card.append(head);
      wrap.append(card);
      if (idx < skeleton.length - 1) {
        const arrow = node("div", idx === 0 ? "↓ 模型提出 query(sql) 请求 · 若证据已够则直接结束" : "↓ 只读查库结果与截断/报错信息送回模型");
        arrow.className = "react-arrow";
        wrap.append(arrow);
      }
    });
    const loop = node("div", "↺ 循环：没有预设业务流程，每轮由模型根据观察决定下一步（最多 5 轮查询，第 6 轮关工具总结）");
    loop.className = "react-arrow loop-note";
    wrap.append(loop);
    host.append(wrap);
    return;
  }

  // 运行中 / 结束后：把每轮拆成独立的「思考与决策（模型）」与「工具查询（代码）」模块卡片
  const turns = [];
  const byTurn = new Map();
  for (const e of events) {
    if (e.turn) {
      if (!byTurn.has(e.turn)) {
        const item = {turn: e.turn, phase: "explore", request: null, usage: null, reply: null, queries: []};
        byTurn.set(e.turn, item);
        turns.push(item);
      }
      const item = byTurn.get(e.turn);
      if (e.kind === "request") { item.request = e; item.phase = e.phase || "explore"; }
      else if (e.kind === "usage") item.usage = e;
      else if (e.kind === "reply") item.reply = e;
      else if (e.kind === "query") item.queries.push(e);
    }
  }

  const cards = [];
  turns.forEach((t, ti) => {
    const isLastTurn = ti === turns.length - 1;
    const isFinal = t.phase === "final";
    const calls = t.reply?.body?.tool_calls || [];
    const hasTools = calls.length > 0;
    const isStoppedHere = isLastTurn && end?.kind === "stopped" && !t.queries.length;
    const isDoneHere = isLastTurn && end?.kind === "done" && !hasTools && !!t.reply;
    const isThinking = isLastTurn && s.running && !t.reply;

    // 模块 A：思考与决策（模型）
    let thinkTitle = `第 ${t.turn} 轮 · 思考与决策`;
    let thinkSub = "";
    let thinkBadge = "查看";
    let thinkBadgeCls = "";
    if (isStoppedHere) {
      thinkTitle = `第 ${t.turn} 轮 · 思考与决策（已停止）`;
      thinkSub = end.reason || "运行提前终止";
      thinkBadge = "已停止";
      thinkBadgeCls = " warn";
    } else if (isFinal) {
      thinkTitle = `第 ${t.turn} 轮 · 末轮回答（已关工具）`;
      thinkSub = isDoneHere ? "模型 · 基于已有观察交付最终回答" : "模型 · 正在整理最终回答…";
      thinkBadge = isDoneHere ? "已交付" : "进行中";
      thinkBadgeCls = isDoneHere ? " done" : " running";
    } else if (isThinking) {
      thinkSub = "模型 · 正在阅读问题与已有观察，决定下一步…";
      thinkBadge = "进行中";
      thinkBadgeCls = " running";
    } else if (hasTools) {
      thinkSub = `模型 · 决定调用 query（${calls.length} 条 SQL）`;
    } else if (isDoneHere) {
      thinkTitle = `第 ${t.turn} 轮 · 思考与决策（交付回答）`;
      thinkSub = "模型 · 判断证据充分，直接输出最终回答";
      thinkBadge = "已交付";
      thinkBadgeCls = " done";
    } else {
      thinkSub = "模型 · 已返回公开回复";
    }
    cards.push({
      key: `t${t.turn}-think`,
      kind: "think",
      turn: t.turn,
      title: thinkTitle,
      sub: thinkSub,
      badge: thinkBadge,
      badgeCls: thinkBadgeCls,
      stopped: isStoppedHere,
      isRunning: isThinking,
      arrowAfter: hasTools ? "↓ 模型提出只读 SQL 请求，交给代码执行" : "",
      data: t,
      calls,
      end: isStoppedHere ? end : null,
    });

    // 模块 B：工具查询（代码）——只要模型发起了工具调用或已有查询返回，就单独成模块
    if (hasTools || t.queries.length) {
      const qRunning = isLastTurn && s.running && t.queries.length < calls.length;
      const errCount = t.queries.filter(q => q.result?.error).length;
      const totalHits = t.queries.filter(q => !q.result?.error).map(q => q.result.total ?? `≥${q.result.at_least}`);
      const qStopped = isLastTurn && end?.kind === "stopped" && t.queries.length > 0;
      let qSub = qRunning
        ? `代码 · 正在执行只读 SQL（${t.queries.length}/${calls.length}）…`
        : errCount
          ? `代码 · 执行 ${t.queries.length} 条 SQL（含 ${errCount} 条报错反馈）`
          : `代码 · 执行 ${t.queries.length} 条只读 SQL` + (totalHits.length ? `（命中 ${totalHits.join(" / ")} 行）` : "");
      const nextTurn = turns[ti + 1];
      let arrowAfter = "";
      if (nextTurn) {
        arrowAfter = nextTurn.phase === "final"
          ? "↓ 已达 5 轮查询上限，程序关闭工具，进入第 6 轮总结"
          : "↓ 观察结果送回模型，由模型决定下一步";
      }
      cards.push({
        key: `t${t.turn}-tool`,
        kind: "tool",
        turn: t.turn,
        title: `第 ${t.turn} 轮 · 工具查询` + (t.queries.length > 1 ? `（${t.queries.length} 条）` : ""),
        sub: qSub,
        badge: qRunning ? "执行中" : qStopped ? "已停止" : errCount ? "含报错" : "查看",
        badgeCls: qRunning ? " running" : (qStopped || errCount) ? " warn" : "",
        stopped: qStopped,
        isRunning: qRunning,
        arrowAfter,
        data: t,
        end: qStopped ? end : null,
      });
    }
  });

  if (activeStep === null || !cards.some(c => c.key === activeStep)) {
    activeStep = cards.length ? cards[cards.length - 1].key : null;
  }

  cards.forEach((c, idx) => {
    const isSelected = activeStep === c.key;
    const card = node("div");
    card.className = "react-card" + (isSelected ? " selected" : "") + (c.stopped ? " stopped" : "");
    card.onclick = () => { activeStep = (activeStep === c.key ? null : c.key); render(state); };

    const head = node("div");
    head.className = "react-head";
    const num = node("span", String(idx + 1).padStart(2, "0"));
    num.className = "react-num";

    const copy = node("div");
    copy.className = "react-copy";
    copy.append(node("strong", c.title), node("small", c.sub));

    const pill = node("span", isSelected && c.badge === "查看" ? "收起" : c.badge);
    pill.className = "react-pill" + c.badgeCls;
    head.append(num, copy, pill);
    card.append(head);

    if (isSelected) {
      const detail = node("div");
      detail.className = "react-detail";
      detail.onclick = ev => ev.stopPropagation();

      if (c.kind === "think") {
        const t = c.data;
        const box = node("div");
        box.className = "react-sub";
        const th = node("div");
        th.className = "react-sub-head";
        const tag = node("span", t.phase === "final" ? "末轮总结 · 模型" : "思考与决策 · 模型");
        tag.className = "actor-tag model";
        const meta = t.usage ? `${t.usage.seconds}s · 输入 ${t.usage.input} / 输出 ${t.usage.output}` : (c.isRunning ? "等待模型响应…" : "");
        th.append(tag, node("span", meta));
        box.append(th);
        if (t.reply?.body?.content) {
          const preview = t.reply.body.content.length > 320 ? t.reply.body.content.slice(0, 320) + "…" : t.reply.body.content;
          box.append(node("p", preview));
        }
        if (c.calls.length) {
          c.calls.forEach((call, ci) => {
            let sqlText = call.function?.arguments || "";
            try { sqlText = JSON.parse(sqlText).sql ?? sqlText; } catch {}
            const label = node("p", `决策请求 #${ci + 1}：query(sql)`);
            box.append(label, node("pre", sqlText));
          });
        } else if (c.end) {
          box.append(node("p", `停止原因：${c.end.reason}`));
        }
        detail.append(box);
      } else {
        const t = c.data;
        t.queries.forEach((q, qi) => {
          const r = q.result || {};
          const qBox = node("div");
          qBox.className = "react-sub";
          const qh = node("div");
          qh.className = "react-sub-head";
          const cTag = node("span", r.error ? `报错反馈 · 代码 #${qi + 1}` : `只读查库 · 代码 #${qi + 1}`);
          cTag.className = "actor-tag " + (r.error ? "err" : "code");
          const qSummary = r.error ? (r.code || "error") : `命中 ${r.total ?? "至少 " + r.at_least} 行 · 展示 ${r.shown} 行`;
          qh.append(cTag, node("span", qSummary));
          qBox.append(qh, node("pre", q.sql ?? "参数格式有误"));
          if (r.error) {
            qBox.append(node("p", r.error));
          } else if (r.rows?.length) {
            const tblDetails = node("details");
            tblDetails.append(node("summary", `查看返回明细（${r.rows.length} 行）`), grid(r.columns, r.rows, "行"));
            qBox.append(tblDetails);
          }
          detail.append(qBox);
        });
        if (!t.queries.length && c.isRunning) {
          const waitBox = node("div");
          waitBox.className = "react-sub";
          waitBox.append(node("p", "代码正在执行只读 SQL 查询…"));
          detail.append(waitBox);
        }
      }

      card.append(detail);
    }

    wrap.append(card);
    if (c.arrowAfter) {
      const arrow = node("div", c.arrowAfter);
      arrow.className = "react-arrow";
      wrap.append(arrow);
    }
  });

  host.append(wrap);
}

function render(s) {
  state = s;
  const events = s.events, end = events.find(e => ["done","stopped"].includes(e.kind));
  const modeEl = $("#mode");
  modeEl.textContent = s.configured ? [s.model || "MiniMax-M4", s.effort].filter(Boolean).join(" · ") : "未配置模型";
  modeEl.classList.toggle("warn-pill", !s.configured);
  $("textarea").readOnly = s.running;
  for (const button of examples) button.disabled = s.running;
  $("#go").disabled = s.running || !s.configured;
  $("#go").hidden = s.running;
  $("#go").textContent = "查询";
  $("#cancel").hidden = !s.running;
  $("#hint").textContent = !s.configured ? "请先点击右上角「配置 API Key」" :
    s.running ? "正在处理，最多 6 次请求" : "问题与查询结果将发给模型";

  const usage = events.filter(e => e.kind === "usage");
  const queries = events.filter(e => e.kind === "query");
  const reqCount = events.filter(e => e.kind === "request").length;
  const errCount = queries.filter(e => e.result?.error).length;
  const sum = key => usage.reduce((n,e) => n+e[key], 0);
  const progress = events.some(e => e.phase === "final") ? "查询已结束，正在整理回答…" : "正在检索…";

  const st = $("#status");
  st.className = "log-status" + (s.running ? " running" : end?.kind === "stopped" ? " warning" : "");
  st.textContent = [s.running ? progress : end ? (end.kind === "done" ? "正常结束" : "未完成") + " · " + end.elapsed + " 秒" : "等待提问",
    usage.length ? "输入 " + sum("input") + " / 输出 " + sum("output") + " Token" : ""].filter(Boolean).join("　");

  $("#metrics").replaceChildren(
    node("span", `${usage.length || reqCount} 次模型调用`),
    node("span", `${queries.length} 次工具查询` + (errCount ? `（${errCount} 报错）` : "")),
    node("span", `轮次 ${reqCount} / 6`)
  );

  delivery(end, events);

  $("#tab-chain").setAttribute("aria-pressed", String(logView === "chain"));
  $("#tab-timeline").setAttribute("aria-pressed", String(logView === "timeline"));
  $("#chain").hidden = logView !== "chain";
  $("#trace").hidden = logView !== "timeline" || !events.length;
  $("#evidence").hidden = logView !== "timeline" || !queries.length;
  $("#save").disabled = !end;

  if (logView === "chain") {
    renderChain(s, events, end);
  } else {
    $("#evidence").replaceChildren(node("h2", "查询依据"));
    queries.forEach((e,i) => {
      const r = e.result, title = node("div");
      title.className = "query";
      const status = r.code === "denied" ? "权限拒绝" : r.code === "timeout" ? "查询超时" : "参数或查询错误";
      title.append(node("b", "查询 " + (i+1)), node("span", r.error ? "　" + status :
        "　该 SQL 返回 " + (r.total ?? "至少 " + r.at_least) + " 行，展示 " + r.shown + " 行"));
      $("#evidence").append(title, node("pre", e.sql ?? "参数格式有误"));
      if (r.error) $("#evidence").append(node("p", r.error));
      else $("#evidence").append(grid(r.columns,r.rows,"原序号"));
    });
    const labels = {request:"模型请求",usage:"模型服务回执",reply:"模型公开回复",query:"查询返回",done:"正文交付",stopped:"运行停止"};
    const open = [...$("#steps").children].map(x => x.open);
    $("#steps").replaceChildren();
    events.forEach((e,i) => {
      const detail = node("details");
      detail.open = !!open[i];
      const label = e.phase === "final" ? "最终回答请求 · 查询工具已关闭" : labels[e.kind];
      detail.append(node("summary", (i+1) + "　" + label + " · " + e.elapsed + " 秒"), node("pre", JSON.stringify(e,null,2)));
      $("#steps").append(detail);
    });
  }
}

async function sync(initial=false) {
  try {
    const s = await api("/state");
    if (initial && s.question) $("textarea").value = s.question;
    if (s.running && state && state.events.length === s.events.length && state.question === s.question) return;
    render(s);
  } catch {
    $("#status").textContent = "本地服务连接中断，刷新页面可重新查看。";
  } finally {
    if (state?.running) setTimeout(sync, 700);
  }
}

const examples = document.querySelectorAll("#examples button");
for (const button of examples) {
  button.onclick = () => {
    const input = $("textarea");
    input.value = button.textContent;
    input.focus();
  };
}

$("form").onsubmit = async event => {
  event.preventDefault();
  $("#go").disabled = true;
  $("#delivery").hidden = true;
  $("#mentions").hidden = true;
  $("#compare").hidden = true;
  $("#evidence").hidden = true;
  $("#trace").hidden = true;
  $("#answer-empty").hidden = false;
  $("#answer-empty").textContent = "正在检索…";
  $("#status").textContent = "正在提交…";
  activeStep = null;
  try {
    await api("/ask", {question:$("textarea").value});
    selected.clear();
    compare();
    state = null;
    await sync(true);
  } catch (e) {
    if (state) {render(state); compare();}
    $("#status").textContent = e.message;
    $("#go").disabled = false;
  }
};
$("#tab-chain").onclick = () => { logView = "chain"; if (state) render(state); };
$("#tab-timeline").onclick = () => { logView = "timeline"; if (state) render(state); };
$("#toggle-log").onclick = () => {
  const collapsed = document.body.classList.toggle("log-collapsed");
  $("#toggle-log").textContent = collapsed ? "展开" : "收起";
  $("#toggle-log").setAttribute("aria-expanded", String(!collapsed));
};
$("#configure-model").onclick = () => {
  $("#cfg-key").value = "";
  $("#cfg-model").value = state?.model || "MiniMax-M4";
  $("#cfg-url").value = state?.base_url || "https://api.minimaxi.com/v1";
  $("#cfg-effort").value = state?.effort ?? "high";
  $("#model-error").textContent = "";
  $("#model-dialog").showModal();
};
$("#cancel-model").onclick = () => $("#model-dialog").close();
$("#model-form").onsubmit = async event => {
  event.preventDefault();
  $("#model-error").textContent = "";
  $("#save-model").disabled = true;
  try {
    const res = await fetch("/config", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({
        api_key: $("#cfg-key").value,
        model: $("#cfg-model").value,
        base_url: $("#cfg-url").value,
        effort: $("#cfg-effort").value,
      }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "配置失败，请检查输入");
    $("#model-dialog").close();
    render(data);
  } catch (e) {
    $("#model-error").textContent = e.message;
  } finally {
    $("#save-model").disabled = false;
  }
};
$("#cancel").onclick = () => api("/cancel", {});
$("#save").onclick = () => {
  const a = node("a");
  a.download = "lerobot-replay.json";
  a.href = URL.createObjectURL(new Blob([JSON.stringify({...state, displayed:$("#text").textContent})], {type:"application/json"}));
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
api("/catalog").then(items => {
  datasets = items;
  idPattern = new RegExp("(?<![\\w./-])(?:" + Object.keys(items).map(x => x.replaceAll(".", "\\.")).join("|") + ")(?![\\w/-]|\\.[\\w])","g");
  $("#snapshot").textContent = "只读快照 · " + Object.keys(items).length + " 份数据集";
  sync(true);
});
