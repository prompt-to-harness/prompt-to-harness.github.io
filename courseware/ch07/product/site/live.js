'use strict';
const $=s=>document.querySelector(s),node=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n};
const statusNames={answered:'已回答',no_match:'本次口径未找到',uncertain:'待确认',unanswerable:'无法回答',error:'处理未完成'};
const fields={robot_type:'机器人',fps:'帧率',cameras:'摄像头',codebase_version:'数据格式',license:'许可证'};
const format=v=>v===null||v===undefined?'未知':Array.isArray(v)?v.join(' / '):typeof v==='number'?v.toLocaleString('zh-CN'):String(v);
const panel=new WorkflowPanel($('#workflow-panel'));
let latest=null;
let modelConfigured = false;
async function requestJSON(url,options={},timeout=15000){const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),timeout);try{const response=await fetch(url,{...options,signal:controller.signal});const data=await response.json();if(!response.ok)throw Error(data.error||'HTTP '+response.status);return data}catch(e){if(e.name==='AbortError')throw Error('本地服务响应超时，当前请求可在刷新后恢复查看');throw e}finally{clearTimeout(timer)}}
function progressText(started){const records=panel.records(),running=records.filter(r=>r.state==='running').at(-1),last=records.at(-1);const stage=running?.stage||last?.stage;const name=WF_NAMES[stage]||stage||'正在建立请求';const calls=records.filter(r=>r.type==='model').length;const progress=records.filter(r=>r.stage==='task_progress').at(-1)?.output;const batch=progress?` · 已判断 ${progress.completed} / ${progress.total} 条任务原文`:'';return `已用 ${Math.floor((Date.now()-started)/1000)} 秒 · ${name} · ${calls} 次模型调用${batch}${running?'（等待模型返回）':''}。`}
function section(title){const c=node('section',undefined,'card');if(title)c.append(node('div',title,'label'));return c}
function disclosure(title,data){const d=node('details');d.append(node('summary',title),node('pre',typeof data==='string'?data:JSON.stringify(data,null,2)));return d}
function hf(id){if(typeof id!=='string'||!/^[^/\s]+\/[^/\s]+$/.test(id))return null;return 'https://huggingface.co/datasets/'+id.split('/').map(encodeURIComponent).join('/')}
function link(id){const url=hf(id);if(!url)return node('span',String(id));const a=node('a',id,'ds');a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a}
function save(data,filename,type='application/json'){const url=URL.createObjectURL(new Blob([data],{type}));const a=node('a');a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function table(rows,item,result){
 const card=section('确定结果 · '+rows.length+' 个数据集'),tools=node('div',undefined,'live-controls'),search=node('input');search.type='search';search.placeholder='在本次结果里筛选';search.setAttribute('aria-label','在本次结果里筛选');const csv=node('button','导出 CSV');csv.type='button';tools.append(search,csv);card.append(tools,node('p','点列名排序，点一行查看字段与原文证据。链接打开 Hugging Face 当前页面；数据库未提供版本 SHA。','small'));
 const wrap=node('div',undefined,'tablewrap'),t=node('table',undefined,'res'),head=node('thead'),body=node('tbody'),hr=node('tr');let page=0,key=null,ascending=true;const pageSize=20;
 const columns=[['id','数据集'],['robot_type','机器人（原始写法）'],['fps','帧率 fps'],['cameras','摄像头'],['codebase_version','格式'],['license','许可证'],['downloads','下载量'],['total_episodes','episode'],['total_frames','帧数']];
 for(const [k,title]of columns){const th=node('th'),b=node('button',title+' ↕');b.type='button';b.onclick=()=>{ascending=key===k?!ascending:true;key=k;page=0;render()};th.append(b);hr.append(th)}head.append(hr);t.append(head,body);wrap.append(t);card.append(wrap);
 const pager=node('div',undefined,'live-pager'),previous=node('button','上一页'),position=node('span'),next=node('button','下一页');previous.type=next.type='button';previous.onclick=()=>{page--;render()};next.onclick=()=>{page++;render()};pager.append(previous,position,next);card.append(pager);
 search.oninput=()=>{page=0;render()};
 csv.onclick=()=>{const keys=columns.map(([k])=>k),cell=value=>{let s=Array.isArray(value)?value.join(' / '):String(value??'');if(/^[=+@\-\t\r]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'};save('\ufeff'+[keys.join(','),...rows.map(row=>keys.map(k=>cell(row[k])).join(','))].join('\r\n'),'lerobot-results.csv','text/csv;charset=utf-8')};
 function render(){let ordered=rows.filter(row=>!search.value||columns.some(([k])=>format(row[k]).toLowerCase().includes(search.value.toLowerCase())));if(key)ordered=[...ordered].sort((a,b)=>{const av=a[key],bv=b[key];if(av==null&&bv!=null)return 1;if(bv==null&&av!=null)return-1;return(ascending?1:-1)*(typeof av==='number'&&typeof bv==='number'?av-bv:format(av).localeCompare(format(bv)))||a.id.localeCompare(b.id)});page=Math.min(page,Math.max(0,Math.ceil(ordered.length/pageSize)-1));body.replaceChildren();for(const row of ordered.slice(page*pageSize,(page+1)*pageSize)){const tr=node('tr');tr.tabIndex=0;tr.setAttribute('aria-label','查看 '+row.id+' 的详情');for(const [k]of columns){const td=node('td');if(k==='id'){td.append(link(row.id));td.append(node('span',row.author||'','au'))}else if(k==='cameras'){for(const camera of row.cameras||[])td.append(node('span',camera,'cam'));if(!row.cameras?.length)td.textContent='未知'}else if(k==='license'){td.append(node('span',format(row[k]),row.license_class==='非商用'?'nc':''));td.append(node('div',row.license_class||'待确认','small'))}else td.textContent=format(row[k]);tr.append(td)}tr.onclick=e=>{if(!e.target.closest('a,button'))openDataset(row,item,result)};tr.onkeydown=e=>{if(e.target===tr&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openDataset(row,item,result)}};body.append(tr)}position.textContent=`${page+1} / ${Math.max(1,Math.ceil(ordered.length/pageSize))} 页 · 显示 ${ordered.length} / ${rows.length} 条`;previous.disabled=page===0;next.disabled=(page+1)*pageSize>=ordered.length}render();return card;
}
function openDataset(row,item,result){const drawer=$('#drawer');drawer.replaceChildren();const close=node('button','×','x');close.type='button';close.setAttribute('aria-label','关闭');close.onclick=()=>document.body.classList.remove('open');drawer.append(close,node('span',row.author||'','au'),node('h2',row.id));const source=node('div',undefined,'src-box');source.append(node('p','字段来自本次只读数据库快照。快照未提供版本 SHA，下列链接打开 Hugging Face 当前页面，内容可能已变化。'));const a=link(row.id);a.textContent='打开 Hugging Face 当前页面 ↗';source.append(a);drawer.append(source);
 const kv=node('div',undefined,'kv');for(const [k,title]of [['robot_type','机器人'],['fps','帧率 fps'],['total_episodes','episode'],['total_frames','帧数'],['codebase_version','数据格式'],['license','许可证'],['downloads','下载量'],['likes','点赞'],['last_modified','最后更新']]){const pair=node('div');pair.append(node('span',title),node('b',format(row[k])),node('i','datasets.'+k));kv.append(pair)}drawer.append(kv,node('h3','摄像头原值'));const cameras=node('div');for(const c of row.cameras||[])cameras.append(node('span',c,'cam'));drawer.append(cameras);
 drawer.append(node('h3','本次相关任务原文及判断'));const goal=result.understanding?.goals?.find(g=>g.goal_id===item.goal_id),intents=new Set((goal?.task_intents||[]).map(i=>i.description));const evidence=(result.evidence||[]).filter(e=>e.dataset_ids?.includes(row.id));if(!evidence.length)drawer.append(node('p','本次没有提供该数据集的任务原文证据；不能据此推断它没有任务。','small'));
 for(const e of evidence){const quote=node('div');quote.append(node('q',e.task));for(const [intent,j]of Object.entries(e.judgments||{})){if(!intents.has(intent))continue;quote.append(node('p',`${intent}：${{yes:'符合',no:'不符合',uncertain:'待确认'}[j.judgment]||j.judgment} · ${j.reason}`,'small'))}quote.append(node('span','来源 '+e.text_id,'small'));drawer.append(quote)}drawer.append(disclosure('本条完整元数据',row));drawer.scrollTop=0;document.body.classList.add('open')}
function render(result){latest=result;$('#out').replaceChildren();if(result.error){$('#out').append(node('p',result.error));return}for(const item of result.items||[]){const grid=node('div',undefined,'grid'),answer=section();const hasDatasets=Boolean(item.datasets?.length);
 answer.append(node('p',item.request,'qline'));
 if(hasDatasets){
  answer.append(node('h2',`本次找到 ${format(item.datasets.length)} 个匹配的数据集`));
  answer.append(node('p','点开数据集可查看匹配依据。实际训练前还需核对机器人和数据兼容性。','small'));
 }else{
  answer.append(node('span',statusNames[item.status]||item.status,'live-status '+item.status),node('p',item.text,'answer'));
  if(item.count!=null)answer.append(node('p',`${format(item.count)} 个数据集`));
  else if(!item.execution_complete)answer.append(node('p','处理未完成，暂时无法给出最终数量。','small'));
 }
 grid.append(answer);
 if(hasDatasets)grid.append(table(item.datasets,item,result));
 const notes=node('details');
 notes.append(node('summary','筛选口径、未确认项与运行说明'));
 if(hasDatasets&&item.text)notes.append(node('p',item.text,'small'));
 if(item.reason&&item.reason!==item.text)notes.append(node('p',item.reason,'small'));
 for(const text of new Set(item.limitations||[]))notes.append(node('p',text,'small'));
 if(item.scope?.length)notes.append(node('p',item.scope.join('；'),'live-scopes'));
 if(item.statistics?.length)notes.append(disclosure('数值、字段含义与统计结果',item.statistics));
 if(item.value!=null)notes.append(disclosure('精确统计与数据集编号',item.value));
 if(item.uncertain_candidates?.length)notes.append(disclosure('查看待确认候选和原因',item.uncertain_candidates));
 const understanding=section('问题理解与筛选依据');understanding.append(node('p',item.interpretation,'live-interpretation'));const judgments=result.understanding?.value_judgments||[];if(judgments.length)understanding.append(disclosure('真实取值判断与采用依据',judgments));understanding.append(disclosure('来源与完成情况',{source_ids:item.source_ids,execution_complete:item.execution_complete,reason:item.reason}));if(item.unresolved_robot_count)understanding.append(node('p',`机器人字段缺失或 unknown：${item.unresolved_robot_count.count} 个 · ${item.unresolved_robot_count.scope}`,'small'));notes.append(understanding);const detailsCard=section();detailsCard.append(notes);grid.append(detailsCard);
 if(item.datasets?.length&&item.comparisons?.length){const compare=section('合训属性核对'),layout=node('div',undefined,'compat');for(const c of item.comparisons||[]){const box=node('div',undefined,'ck '+(c.status==='一致'?'same':'mixed'));box.append(node('div',fields[c.field]||c.field,'k'),node('div',c.status,'s'),node('div',c.values.join(' / '),'v'));layout.append(box)}compare.append(layout,node('p','这里只比较快照中的已知属性，不能保证数据质量、动作空间兼容或实际训练效果。机器人不同写法的型号含义见真实取值判断；许可证未知及非商用项须逐项确认。','small'));grid.append(compare)}
 $('#out').append(grid)}const audit=section('完整依据与运行记录');audit.append(node('p',`模型调用 ${result.calls_used} / ${result.call_limit} · 整体纠错 ${result.corrections_used} / 1`,'small'),disclosure('原文证据与批次完成情况',{evidence:result.evidence,progress:result.task_progress,summaries:result.summaries}),disclosure('完整 SQL 结果',result.results),disclosure('每步完整输入输出与错误',{trace:result.trace,errors:result.errors,retries:result.local_retries,stop_reason:result.stop_reason}));const download=node('button','下载完整 JSON','btn');download.type='button';download.onclick=()=>save(JSON.stringify(result,null,2),(result.request_id||'record')+'.json');audit.append(download);$('#out').append(audit)}
async function observeJob(jobId,headers,started=Date.now()){
 let cursor=0,record;do{
  const response=await requestJSON('api/jobs/'+encodeURIComponent(jobId)+'?after='+cursor,{headers});record=response;
  cursor=record.cursor;panel.update(record.events||[]);
  $('#request-status').textContent=progressText(started);
  if(record.status!=='done')await new Promise(resolve=>setTimeout(resolve,1000));
 }while(record.status!=='done');
 render(record.result);panel.finish(record.result);sessionStorage.removeItem('lerobot-current-job');
 $('#request-status').textContent=record.result.stop_reason?'处理已停止：'+record.result.stop_reason:'处理结束。';
}
async function ask(question){
 if(!question.trim())return;const button=$('#ask button');button.disabled=true;$('#q').value=question;document.body.classList.remove('open');$('#out').replaceChildren();$('#request-status').textContent='正在提交问题…';panel.reset(question);
 try{const session=await requestJSON('api/session'),headers={'Content-Type':'application/json','X-Session-Token':session.token};const job=await requestJSON('api/ask',{method:'POST',headers,body:JSON.stringify({question})});const started=Date.now();sessionStorage.setItem('lerobot-current-job',JSON.stringify({jobId:job.job_id,question,started}));await observeJob(job.job_id,headers,started)}
 catch(e){$('#request-status').textContent='请求失败：'+e.message;panel.fail(e.message)}finally{button.disabled=!modelConfigured}
}
async function resumeJob(){const saved=sessionStorage.getItem('lerobot-current-job');if(!saved)return;try{const job=JSON.parse(saved);$('#q').value=job.question;$('#ask button').disabled=true;panel.reset(job.question);const session=await requestJSON('api/session');await observeJob(job.jobId,{'X-Session-Token':session.token},job.started)}catch(e){$('#request-status').textContent='上次请求无法恢复：'+e.message;sessionStorage.removeItem('lerobot-current-job');panel.fail(e.message)}finally{$('#ask button').disabled=false}}
$('#ask').addEventListener('submit',e=>{e.preventDefault();ask($('#q').value.trim())});$('#scrim').onclick=()=>document.body.classList.remove('open');document.addEventListener('keydown',e=>{if(e.key==='Escape')document.body.classList.remove('open')});
// Prompt suggestions are input shortcuts only. No precomputed answers are loaded.
for(const text of ['我要训练一个叠毛巾的策略，有哪些数据集能用？','想把几份 SO-100 / SO-101 的数据合起来训练，哪些是 30 fps、带手腕摄像头的？']){const b=node('button',text,'chip');b.type='button';b.onclick=()=>{$('#q').value=text;$('#q').focus()};$('#examples').append(b)}
window.addEventListener('workflow-record-loaded',event=>{render(event.detail);$('#request-status').textContent='已导入保存记录；没有重新调用模型。'});
const modelDialog = $('#model-dialog');
const modelKey = $('#model-key');
const modelError = $('#model-error');

function showModelDialog() {
  modelError.hidden = true;
  if (!modelDialog.open) modelDialog.showModal();
}

function showModelSettings(config) {
  const previouslyConfigured = modelConfigured;
  modelConfigured = config.configured;
  $('#model-base').value = config.base_url;
  $('#model-name').value = config.model;
  $('#connection').textContent = modelConfigured ? '已配置模型' : '模型待配置';
  $('#connection').title = modelConfigured ? config.model : '';
  $('#configure-model').textContent = modelConfigured ? '更换 API Key' : '配置 API Key';
  $('#configure-model').hidden = false;
  if (!previouslyConfigured) $('#ask button').disabled = !modelConfigured;
}

$('#configure-model').addEventListener('click', showModelDialog);
$('#cancel-model').addEventListener('click', () => modelDialog.close());
modelDialog.addEventListener('close', () => { modelKey.value = ''; });
$('#model-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const save = $('#save-model');
  save.disabled = true;
  modelError.hidden = true;
  try {
    const session = await requestJSON('api/session');
    if (!modelDialog.open) return;
    const config = await requestJSON('api/config', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Session-Token': session.token },
      body: JSON.stringify({
        base_url: $('#model-base').value,
        api_key: modelKey.value,
        model: $('#model-name').value,
      }),
    });
    showModelSettings(config);
    if (modelDialog.open) modelDialog.close();
    $('#q').focus();
  } catch (error) {
    $('#model-options').open = true;
    modelError.textContent = error.message;
    modelError.hidden = false;
  } finally {
    save.disabled = false;
  }
});

async function initializeModel() {
  try {
    const config = await requestJSON('api/config');
    $('#snap').textContent = `当前快照 · ${config.snapshot_datasets} 个数据集`;
    showModelSettings(config);
    if (modelConfigured) await resumeJob();
    else showModelDialog();
  } catch {
    $('#connection').textContent = '后端未连接';
    $('#request-status').textContent = '请用启动命令打开本机产品页。';
  }
}

initializeModel();
