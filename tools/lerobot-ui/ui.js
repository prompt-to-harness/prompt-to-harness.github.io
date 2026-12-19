"use strict";

// 页面只掌握显示状态。适配器负责各自的会话校验、请求和日志。
function createSearchUI({ask, cancel, configURL, configHeaders, onConfigured}) {
  const $ = selector => document.querySelector(selector);
  const input = $("#q"), dialog = $("#model-dialog"), key = $("#cfg-key");
  const examples = document.querySelectorAll("#examples button");
  let model = {}, running = false, submitting = false;

  function answer(ready, pending = false) {
    $("#answer-empty").textContent = pending ? "正在检索…" : "暂无回答";
    $("#answer-empty").hidden = ready;
    $("#delivery").hidden = !ready;
    if (!ready) {
      $("#mentions").hidden = true;
      $("#compare").hidden = true;
    }
  }

  function showAnswer({title = "", stopped = false, content = "", renderText} = {}) {
    answer(true);
    const root = $("#delivery"), text = $("#text"), heading = $("#delivery > h3");
    root.querySelector(":scope > details")?.remove();
    root.classList.toggle("stopped", stopped);
    heading.textContent = title;
    heading.hidden = !title;
    text.replaceChildren();
    if (renderText) renderText(text, content);
    else text.textContent = content;
    if (!stopped && content && text.textContent !== content) {
      const raw = document.createElement("details");
      const summary = document.createElement("summary");
      summary.textContent = "查看原始正文";
      const pre = document.createElement("pre");
      pre.textContent = content;
      raw.append(summary, pre);
      root.append(raw);
    }
    return text;
  }

  function controls() {
    const locked = submitting || running;
    input.readOnly = locked;
    for (const button of examples) button.disabled = locked;
    $("#go").disabled = locked || !model.configured;
    $("#go").hidden = Boolean(cancel && running);
    $("#cancel").hidden = !cancel || !running;
    $("#configure-model").disabled = locked;
  }

  function busy(value) {
    running = value;
    controls();
    if (value) answer(false, true);
  }

  function update({configured, model: name, base_url, effort, running = false}) {
    const first = !model.name;
    model = {configured, name, base_url, effort};
    $("#mode").textContent = configured ? [name, effort].filter(Boolean).join(" · ") : "未配置模型";
    $("#mode").classList.toggle("warn-pill", !configured);
    $("#hint").textContent = !configured ? "请先点击右上角「配置 API Key」" :
      running ? "正在处理…" : "问题与查询结果将发给模型";
    busy(running);
    if (first && !configured && !running) openSettings();
  }

  for (const button of examples) {
    button.onclick = () => {
      input.value = button.textContent;
      input.focus();
    };
  }
  $("#ask").onsubmit = async event => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question || $("#go").disabled) return;
    submitting = true;
    controls();
    answer(false, true);
    try {
      await ask(question);
    } finally {
      submitting = false;
      controls();
    }
  };
  if (cancel) $("#cancel").onclick = cancel;
  $("#toggle-log").onclick = () => {
    const collapsed = document.body.classList.toggle("log-collapsed");
    $("#toggle-log").textContent = collapsed ? "展开" : "收起";
    $("#toggle-log").setAttribute("aria-expanded", String(!collapsed));
  };

  function requireKey() {
    const base = $("#cfg-url").value.trim().replace(/\/+$/, "");
    key.required = !model.configured || base !== (model.base_url || "").replace(/\/+$/, "");
    key.placeholder = key.required ? "输入 API Key" : "留空沿用当前 API Key";
  }
  $("#cfg-url").oninput = requireKey;
  function openSettings() {
    $("#cfg-model").value = model.name || "";
    $("#cfg-url").value = model.base_url || "";
    $("#cfg-effort").value = model.effort ?? "high";
    requireKey();
    $("#model-error").textContent = "";
    dialog.showModal();
  }
  $("#configure-model").onclick = openSettings;
  $("#cancel-model").onclick = () => dialog.close();
  dialog.onclose = () => { key.value = ""; };
  $("#model-form").onsubmit = async event => {
    event.preventDefault();
    $("#model-error").textContent = "";
    $("#save-model").disabled = true;
    try {
      const settings = {api_key: key.value, model: $("#cfg-model").value, base_url: $("#cfg-url").value};
      settings.effort = $("#cfg-effort").value;
      const headers = configHeaders ? await configHeaders() : {};
      if (!dialog.open) return;
      const res = await fetch(configURL, {
        method: "POST", headers: {"Content-Type": "application/json", ...headers},
        body: JSON.stringify(settings), redirect: "error", signal: AbortSignal.timeout(15000),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "配置失败，请检查输入");
      if (onConfigured) onConfigured(data);
      else update(data);
      dialog.close();
      input.focus();
    } catch (error) {
      $("#model-error").textContent = error.message;
    } finally {
      $("#save-model").disabled = false;
    }
  };

  function snapshot(count) {
    $("#snapshot").textContent = "只读快照 · " + count + " 份数据集";
  }
  return {update, snapshot, answer, showAnswer, busy};
}
