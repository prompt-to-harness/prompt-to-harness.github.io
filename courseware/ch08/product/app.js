"use strict";
const $ = selector => document.querySelector(selector);
const node = (tag, text) => {
  const el = document.createElement(tag);
  if (text !== undefined) el.textContent = text;
  return el;
};
let datasets, state, idPattern;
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

function render(s) {
  state = s;
  const events = s.events, end = events.find(e => ["done","stopped"].includes(e.kind));
  $("#mode").textContent = [s.model || "MiniMax-M4", s.effort].filter(Boolean).join(" · ");
  $("textarea").readOnly = s.running;
  $("#go").disabled = s.running;
  $("#go").hidden = s.running;
  $("#go").textContent = "查询";
  $("#cancel").hidden = !s.running;
  $("#hint").textContent = s.running ? "正在处理，最多 6 次请求" : "问题与查询结果将发给模型";
  const usage = events.filter(e => e.kind === "usage");
  const sum = key => usage.reduce((n,e) => n+e[key], 0);
  const progress = events.some(e => e.phase === "final") ? "查询已结束，正在整理回答…" : "正在检索…";
  $("#status").textContent = [s.running ? progress : end ? (end.kind === "done" ? "正常结束" : "未完成") + " · " + end.elapsed + " 秒" : "等待提问",
    usage.length ? "已计量 " + usage.length + " 次 · 输入 " + sum("input") + " / 输出 " + sum("output") + " Token" : ""].filter(Boolean).join("　");
  delivery(end, events);
  const queries = events.filter(e => e.kind === "query");
  $("#evidence").hidden = !queries.length;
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
  $("#trace").hidden = !events.length;
  $("#save").disabled = !end;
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
