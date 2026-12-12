'use strict';
// Extend the archived product inspector. Never start a request or infer missing events.
const originalStages = WF_STAGES.map(s => ({...s}));
const originalStage = wfStage;
wfStage = record => record.stage === 'keyword_extract' ? 'understand'
  : record.stage === 'robot_value_preparation' || record.stage?.startsWith('value_') ? 'prepare'
  : originalStage(record);
Object.assign(WF_NAMES, {keyword_extract:'提取原词（保存字段）', robot_value_preparation:'型号准备 · 实际模型调用',
  prepare_values:'判断真实写法',prepare_values_evidence:'按需补证据',value_judgments:'汇总写法判断'});
let activeCase, returnStep, restoring = false;
function syncLocation() {
  if (restoring || !activeCase || !window.workflowPanel) return;
  const panel = window.workflowPanel, keys = [...panel.events.keys()];
  const state = new URLSearchParams({case:activeCase.id,event:String(Math.max(0,keys.indexOf(panel.focusEvent))),tab:panel.tab,view:panel.mode});
  if (returnStep !== undefined) state.set('return_step', String(returnStep));
  history.replaceState(null,'','#'+state);
}
class ReplayPanel extends WorkflowPanel {
  renderNavigation() {
    if (!activeCase || activeCase.kind === 'product' || this.mode === '时间线') return super.renderNavigation();
    this.nav.replaceChildren();
    const chain = wfNode('ol',undefined,'wf-chain');
    for (const [index,stage] of WF_STAGES.entries()) {
      const li=wfNode('li',undefined,'wf-step state-'+this.stageState(stage.id));
      const button=wfNode('button',undefined,'wf-stage '+(this.selected===stage.id?'selected':''));
      button.type='button';button.setAttribute('aria-pressed',String(this.selected===stage.id));
      const copy=wfNode('span',undefined,'wf-stage-copy');
      copy.append(wfNode('strong',stage.title),wfNode('small',stage.actor),wfNode('span',stage.detail,'wf-stage-description'));
      button.append(wfNode('span',String(index+1).padStart(2,'0'),'wf-number'),copy);
      button.onclick=()=>this.select(stage.id);li.append(button);chain.append(li);
    }
    this.nav.append(chain);
  }
  drawEdges() { if(['partial','component'].includes(activeCase?.kind)) return; super.drawEdges(); }
  render() {
    super.render();
    if(['partial','component'].includes(activeCase?.kind)) {
      if(activeCase.kind==='component') this.metrics.replaceChildren(wfNode('span',`${activeCase.result.calls_used} 次真实模型调用`),wfNode('span','局部判断与代码关联 · 无完整产品阶段'));
      else if(activeCase.id==='so-confirmed-query') this.metrics.replaceChildren(wfNode('span','复用历史型号判断'),wfNode('span','本次仅执行只读 SQL'));
      else this.metrics.replaceChildren(wfNode('span',`${this.records().filter(r=>r.type==='model').length} 次模型调用`),wfNode('span','局部运行 · SQL 来自保存字段'));
      this.controls.hidden=true;
    } else this.controls.hidden=false;
  }
  renderInspector() {
    super.renderInspector();
    const record=this.events.get(this.focusEvent),tabs=this.inspector.querySelector('.wf-tabs'),pane=this.inspector.querySelector('.wf-payload');
    if(!record || !tabs || !pane) return;
    const button=wfNode('button','模型思考',this.tab==='reasoning'?'active':'');
    button.type='button';button.disabled=record.type!=='model';
    button.onclick=()=>{this.tab='reasoning';this.renderInspector()};tabs.insertBefore(button,tabs.children[2]);
    if(this.tab==='reasoning') {
      pane.replaceChildren(wfNode('p','模型接口返回的 reasoning_content 原文','wf-empty'),
        wfNode('pre',record.reasoning_content||'这条记录没有保存 reasoning_content。'));
    }
    if(record.replay_source) pane.prepend(wfNode('p',record.replay_source,'wf-empty'));
    if(this.tab==='output' && activeCase.kind==='partial') for(const d of pane.querySelectorAll('details')) {
      if(d.querySelector('summary')?.textContent!=='耗时与实际用量') d.open=true;
    }
    if(activeCase.id==='t1b' && record.stage==='prepare_judge') {
      for(const d of pane.querySelectorAll('details')) {
        if(['question','intents','texts','judgments'].includes(d.querySelector('summary')?.textContent)) d.open=true;
      }
      // 只标出讲述所指的原始编号；不筛掉其余输入、改写原文或预先显示输出。
      for(const pre of pane.querySelectorAll('pre')) {
        const raw=pre.textContent;pre.replaceChildren();
        raw.split(/(t523|t865)/g).forEach(s=>pre.append(/^(t523|t865)$/.test(s)?wfNode('mark',s):document.createTextNode(s)));
      }
      if(['input','output'].includes(this.tab)) {
        const locate=wfNode('button','定位 t523 与 t865','secondary');locate.type='button';
        locate.onclick=()=>pane.querySelector('mark')?.scrollIntoView({block:'center'});
        pane.prepend(locate);
      }
    }
    syncLocation();
  }
  select(stage,eventId=null) { super.select(stage,eventId);syncLocation(); }
}
function renderPartial(c) {
  const r=c.raw_result;$('#results').replaceChildren();$('#audit').replaceChildren();
  const card=el('article',undefined,'card');card.append(el('span','该次 SQL 执行结果','badge'),el('h2',c.question));
  const count=el('div',String(r.count),'metric');count.append(el('small',' 个数据集 · 实际查询结果'));card.append(count,el('p',c.scope,'muted'));
  const wrap=el('div',undefined,'tablewrap'),table=el('table'),head=el('thead'),row=el('tr');
  for(const name of ['数据集','机器人原值','fps']) row.append(el('th',name));head.append(row);table.append(head);
  const body=el('tbody');for(const record of r.rows){const tr=el('tr');for(const key of ['id','robot_type','fps'])tr.append(el('td',String(record[key])));body.append(tr)}
  table.append(body);wrap.append(table);card.append(wrap);$('#results').append(card);
  const audit=el('article',undefined,'card');audit.append(el('h2','该次保存的原始结果'),details('完整结果对象',r));$('#audit').append(audit);
}
function renderComponent(c) {
  $('#results').replaceChildren();$('#audit').replaceChildren();
  const card=el('article',undefined,'card');
  card.append(el('span','局部试验 · 实际输入输出','badge'),el('h2',c.question),el('p',c.scope));
  for(const row of c.result.join?.rows||[]) {
    card.append(el('h3',`${row.text_id} · ${row.judgment}`),el('p',row.task),el('p',row.reason));
    card.append(details('代码关联的数据集',row.dataset_ids));
  }
  card.append(details('编号核对与完整关联结果',c.result.join));
  if(c.result.error)card.append(el('p','本次错误：'+c.result.error));
  $('#results').append(card);
}
function caseStages(c) {
  if(c.kind==='product') return originalStages.map(s=>({...s}));
  if(c.kind==='component') return [{id:'prepare',title:'任务判断与关联',actor:'模型 + 代码 · 局部实测',detail:'真实原文与口径 → 判断 → 关联回数据集'}];
  const first=c.id==='literal'
    ? {id:'understand',title:'提取原词',actor:'代码 · 保存的 keyword',detail:'用户原话 → so_follower；未调用模型'}
    : {id:'prepare',title:['catalog','so-confirmed-query'].includes(c.id)?'从真实候选判断写法':'自行生成型号写法',actor:c.id==='so-confirmed-query'?'模型 · 11-01 历史判断':'模型 · 原始输入与输出',detail:['catalog','so-confirmed-query'].includes(c.id)?'原问题与库内候选 → 保存的模型判断':'原问题与字段含义 → 本次模型输出'};
  return [first,{id:'query',title:'执行 SQL',actor:'代码 · 已保存的查询与结果',detail:'按实际型号值查询；帧率和摄像头字面条件固定'}];
}
function loadCase(id,params=new URLSearchParams()) {
  const c=COURSE_CASES.find(c=>c.id===id)||COURSE_CASES[0];restoring=true;activeCase=c;
  const requestedReturn = params.has('return_step') ? Number(params.get('return_step')) : NaN;
  returnStep = Number.isInteger(requestedReturn) && requestedReturn >= 0 && requestedReturn <= 6 ? requestedReturn : c.return_step;
  const panel=window.workflowPanel;
  WF_STAGES.splice(0,WF_STAGES.length,...caseStages(c));
  panel.events.clear();panel.selected=WF_STAGES[0].id;panel.focusEvent=null;panel.result=null;
  panel.tab=['input','output','reasoning','diff','raw'].includes(params.get('tab'))?params.get('tab'):'output';
  panel.mode=params.get('view')==='时间线'?'时间线':'流程';
  $('#course-case').value=c.id;$('#question').value=c.question;$('#case-version').textContent=c.version;
  $('#case-scope').textContent=c.scope;$('#case-source').textContent=`来源：${c.source.file} · SHA256 ${c.source.sha256}`;
  if(c.kind==='product')render(c.result);else if(c.kind==='component')renderComponent(c);else renderPartial(c);
  panel.finish(c.result);
  $('#state').textContent=c.kind==='product'?'保存的产品回答与运行链路':'保存的局部结果与运行链路';
  panel.status.textContent=c.version+' · '+(c.result.stop_reason?'停止：'+c.result.stop_reason:c.kind==='product'?'已载入该次结果':'局部运行已完成');
  const entries=[...panel.events.entries()],requested=Number(params.get('event')??c.default_event);
  const [key,record]=entries[Math.max(0,Math.min(entries.length-1,Number.isFinite(requested)?requested:0))];
  panel.selected=wfStage(record);panel.focusEvent=key;panel.render();
  const download=el('a','下载该案例原始记录');download.href=c.id+'.json';download.download=c.id+'.json';
  $('#case-download').replaceChildren(download);
  const back=$('#case-return');back.hidden=c.return_step===undefined;
  if(!back.hidden)back.href=window.COURSE_PPT+'?mode=slides&step='+returnStep+'#'+(c.return_scene||'pconditions');
  document.querySelector('footer').textContent='产品原界面的回放副本 · 界面基于 11-02 固定版；回答与链路来自所选运行，不重新调用模型';
  document.querySelector('main').scrollTop=0;panel.root.scrollTop=0;restoring=false;syncLocation();
  if(params.has('event'))panel.inspector.scrollIntoView({block:'nearest'});
}
const header=document.querySelector('main header');
const chooser=el('section',undefined,'course-cases');chooser.id='course-cases';
const label=el('label','课程案例');label.htmlFor='course-case';const picker=el('select');picker.id='course-case';
const requestedCase=new URLSearchParams(location.hash.slice(1)).get('case');
const menuCases=COURSE_CASES.filter(c=>!c.archived||c.id===requestedCase);
for(const group of [...new Set(menuCases.map(c=>c.group))]){const og=el('optgroup');og.label=group;for(const c of menuCases.filter(c=>c.group===group)){const o=el('option',c.title);o.value=c.id;og.append(o)}picker.append(og)}
const version=el('p',undefined,'case-version');version.id='case-version';const scope=el('p',undefined,'muted');scope.id='case-scope';
const actions=el('div',undefined,'case-actions');
for(const [name,fn] of [['问题',()=>$('#ask').scrollIntoView({block:'start'})],['结果',()=>$('#results').scrollIntoView({block:'start'})],['运行链路',()=>{document.body.classList.remove('wf-collapsed');workflowPanel.inspector.scrollIntoView({block:'nearest'})}]]){const b=el('button',name,'secondary');b.type='button';b.onclick=fn;actions.append(b)}
const copy=el('button','复制当前定位','secondary');copy.type='button';copy.onclick=async()=>{syncLocation();try{await navigator.clipboard.writeText(location.href);copy.textContent='已复制'}catch{const input=el('input');input.value=location.href;actions.append(input);input.select()}};actions.append(copy);
const back=el('a','返回对应 PPT');back.id='case-return';actions.append(back);
const source=el('details');source.append(el('summary','记录来源'));const text=el('p');text.id='case-source';source.append(text);const download=el('div');download.id='case-download';source.append(download);
chooser.append(label,picker,version,scope,actions,source);header.after(chooser);
$('#question').readOnly=true;$('#question').rows=2;$('#ask label').textContent='这次运行的问题';$('#ask .formfoot span').textContent='选择案例查看当时保存的结果与链路';$('#submit').textContent='查看结果 ↓';$('#submit').type='button';$('#submit').onclick=()=>$('#results').scrollIntoView({block:'start'});$('#ask').onsubmit=e=>e.preventDefault();
window.workflowPanel=new ReplayPanel($('#workflow-panel'));
// The archive selector is the only source of records here; keep original inspector tools.
document.querySelector('.wf-import').hidden=true;
document.querySelectorAll('.wf-toolbar button').forEach(b=>b.addEventListener('click',syncLocation));
picker.onchange=()=>loadCase(picker.value);
function restore(){const p=new URLSearchParams(location.hash.slice(1));loadCase(p.get('case'),p)}
addEventListener('hashchange',restore);restore();
