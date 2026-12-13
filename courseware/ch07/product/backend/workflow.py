"""Five fixed stages. No model-owned tool loop or question-specific rules."""
import collections
import concurrent.futures
import copy
import json
import os
import re
import threading
import time
import uuid
from pathlib import Path
from model import Model, Halt
from store import Store, Evidence, SCHEMA, COMMERCIAL, NONCOMMERCIAL, JUDGED_FIELDS, quotes_found
from taskindex import get_index, normalize
import prompts
from execution_trace import Trace

ROOT = Path(__file__).resolve().parent
# The one course snapshot (2026-10-30): queries and second-round evidence read the same file.
DEFAULT_DB = ROOT.parents[1]/'materials/dataset/data/lerobot.db'
VARIANTS = {'双臂','换了不同的手','仿真'}
KINDS = {'set','ranked','value','irrelevant'}
# irrelevant: obviously not about these datasets; decided at ①, skips ②③④ (D8).
STATUSES = {'answered','no_match','uncertain','unanswerable','error'}
COVERAGES = {'first_match','all_texts'}
VALUE_MODES = {'filter','group'}
POSITION_NAMES = {'wrist':'手腕','overhead':'俯视','front':'正前','side':'侧面','head':'头部','external':'外部（方位看不出）'}
STAGE_NAMES = {'understand':'理解问题','prepare':'准备证据','query':'查询','check':'检查结果','answer':'写回答'}

def require(condition, message):
 if not condition: raise ValueError(message)
def fields(obj, spec):
 require(isinstance(obj,dict),'应为对象')
 for key, typ in spec.items():
  require(key in obj and isinstance(obj[key],typ), '字段类型错误：'+key+'；需要 '+typ.__name__+'，收到 '+type(obj.get(key)).__name__)
def strings(value):
 require(isinstance(value,list) and all(isinstance(x,str) for x in value),'应为字符串数组')
def unique(values, message): require(len(values)==len(set(values)),message)

class Workflow:
 def __init__(self, db_path=DEFAULT_DB, model=None, observer=None):
  self.store = Store(db_path)
  self.db_path = db_path
  self._index = None
  self.model = model or Model()
  self.context = self.store.context()
  self.context['license_policy'] = {'commercial':sorted(COMMERCIAL),'noncommercial':sorted(NONCOMMERCIAL),'otherwise':'uncertain'}
  self.trace = Trace(observer)
  self.model.trace = self.trace
  if not hasattr(self.model,'local'): self.model.local = threading.local()
  self.request_id = uuid.uuid4().hex
  self.understanding = {'goals':[],'value_criteria':[]}
  self.value_evidence = {}
  self._evidence = None
  self.results, self.sources = {}, {'schema':{'schema':SCHEMA},'product':{'scope':'仅查元数据与任务描述，不能证明训练效果或数据质量'}}
  self.evidence, self.queries = {}, []
  self.errors, self.goal_errors = [], {}
  self.progress = {}
  self.corrections = 0
  self.version = 0
  self.active_text_ids = set()
  self.text_counter = 0
  self.result_counter = 0
  self.local_retries = []
  self.assessments, self.answers = {}, {}
  self.stage = 'understand'
  self.feedback = None
  self.evidence_failed = set()
  self.partial = {}
  self.normalized = {}
 @property
 def index(self):
  # Built only when a question needs task texts; reused across requests of the same process.
  if self._index is None: self._index = get_index(self.db_path)
  return self._index
 def event(self, stage, inputs, output):
  self.trace.append({'type':'code','stage':stage,'input':inputs,'output':output})
 def invoke(self, stage, instruction, payload, validator):
  last = None
  rejected = None
  for attempt in range(2):
   data = dict(payload)
   data['current_stage']=stage
   data['expected_output_example'] = prompts.EXAMPLES.get(stage,{})
   data['format_rule'] = '严格按示例的JSON类型输出，编号替换为本次真实编号；queries[].columns 必须为对象，不能为数组。'
   if last:
    data['previous_error'] = last
    data['rejected_output'] = rejected
    data['retry_instruction'] = '只修复上次校验错误，保持当前阶段职责，不要生成下个阶段结果。'
   self.model.local.record = None
   try:
    result = self.model.call(stage,prompts.COMMON+'\n'+instruction,data)
    rejected = result
    # Use this thread's own call record: parallel batches interleave in the trace.
    record = self.call_record()
    if record is not None and attempt: record['retry'] = True
    validator(result)
    if record is not None:
     record['state']='done'; self.trace.changed(record)
    return result
   except Halt: raise
   except Exception as exc:
    last = str(exc)
    record = self.call_record()
    if record is not None:
     record['state']='error'; record['validation_error']=last; self.trace.changed(record)
    self.event('local_retry' if attempt==0 else 'operation_failed',{'operation':stage,'attempt':attempt},{'error':last,'retry_allowed':attempt==0})
    self.errors.append({'stage':stage,'attempt':attempt,'error':last})
    if attempt==0: self.local_retries.append({'stage':stage,'reason':last})
  raise ValueError(stage+' 重试后仍失败：'+last)
 def call_record(self):
  record = getattr(self.model.local,'record',None)
  # Models without per-thread records run sequentially, so the last model record is this call's.
  if record is None and not getattr(self.model,'parallel_safe',False) and self.trace and self.trace[-1].get('type')=='model': record = self.trace[-1]
  return record
 def validate_understanding(self, obj):
  obj.setdefault('value_criteria',[])
  fields(obj,{'goals':list,'value_criteria':list})
  require(0<len(obj['goals'])<=32,'目标数必须在1到32之间')
  gids, iids = [], []
  for g in obj['goals']:
   fields(g,{'goal_id':str,'request':str,'interpretation':str,'kind':str,'evidence_needed':list,'task_intents':list,'unknowns':list})
   require(g['kind'] in KINDS,'kind不合法')
   require(bool(g['goal_id']),'目标编号为空')
   if g['kind']=='irrelevant':
    require(isinstance(g.get('reason'),str) and g['reason'].strip(),'irrelevant 目标须在 reason 写明为什么和数据集无关')
    require(not g['task_intents'],'irrelevant 目标不能有任务意图')
   strings(g['evidence_needed']); strings(g['unknowns']); gids.append(g['goal_id'])
   for i in g['task_intents']:
    fields(i,{'intent_id':str,'description':str})
    require(i.setdefault('mode','find')=='find','首版只做找任务，不做概括（mode 只能是 find）')
    if 'groups' not in i and i.get('recall_terms'): i['groups'] = {'terms':i['recall_terms']}  # older output shape
    i.setdefault('groups',{}); i.setdefault('coverage','first_match')
    require(isinstance(i['groups'],dict) and len(i['groups'])<=4,'groups须为最多4个概念组的对象')
    for name,words in i['groups'].items():
     require(isinstance(words,list) and words,'概念组 '+str(name)+' 须有核心词'); strings(words)
     require(all(w.strip() for w in words),'核心词不能为空')
    require(i['intent_id'] and i['groups'],'查找意图须有概念组')
    require(i['coverage'] in COVERAGES,'coverage不合法')
    iids.append(i['intent_id'])
  unique(gids,'目标编号重复'); unique(iids,'意图编号重复')
  cids = []
  for c in obj['value_criteria']:
   fields(c,{'criterion_id':str,'goal_ids':list,'field':str,'mode':str,'description':str})
   strings(c['goal_ids']); require(c['goal_ids'] and set(c['goal_ids'])<=set(gids),'value_criteria 的 goal_ids 非法')
   require(c['field'] in JUDGED_FIELDS,'value_criteria 只用于 '+'、'.join(JUDGED_FIELDS)+'；其他字段在查询里直接用真实取值')
   require(c['mode'] in VALUE_MODES,'mode 只能是 filter 或 group')
   require(c['criterion_id'] and c['description'].strip(),'条件须有编号和口径')
   cids.append(c['criterion_id'])
  unique(cids,'条件编号重复')
 def understand(self, question):
  self.stage = 'understand'
  self.understanding = self.invoke('understand',prompts.UNDERSTAND,{'question':question,'context':self.context,'correction':self.feedback},self.validate_understanding)
  self.version += 1
  self.event('understand',{'version':self.version},self.understanding)
  # Obviously unrelated goals end here as unanswerable; anything about the datasets goes on (D8).
  self.assessments = {g['goal_id']:{'status':'unanswerable','source_ids':['product'],'reason':g['reason'],'limitations':[]} for g in self.understanding['goals'] if g['kind']=='irrelevant'}
  if self.assessments:
   self.event('route_irrelevant',{'goal_ids':sorted(self.assessments)},{'reason':{gid:a['reason'] for gid,a in self.assessments.items()},'skips':'②③④','remaining_goal_ids':[g['goal_id'] for g in self.active_goals()]})
 def active_goals(self):
  return [g for g in self.understanding['goals'] if g['kind']!='irrelevant']
 def validate_queries(self,obj,scope=False):
  fields(obj,{'queries':list})
  require(len(obj['queries'])<=32,'查询数量超过32条资源上限')
  gids = {g['goal_id'] for g in self.active_goals()}
  keys = []
  for q in obj['queries']:
   fields(q,{'query_id':str,'goal_ids':list,'purpose':str,'sql':str,'columns':dict})
   strings(q['goal_ids']); require(q['goal_ids'] and set(q['goal_ids'])<=gids,'查询目标编号非法')
   require(all(isinstance(k,str) and isinstance(v,str) for k,v in q['columns'].items()),'columns应为列名到含义')
   if not scope:
    fields(q,{'kind':str,'scope':str}); require(q['kind'] in KINDS,'查询kind非法')
    need = [c['criterion_id'] for c in self.understanding.get('value_criteria',[]) if set(c['goal_ids'])&set(q['goal_ids'])]
    if need and not q['query_id'].startswith('uncertain_'):
     require('value_match' in q['sql'].lower(),'目标有机器人/摄像头条件 '+'、'.join(need)+'，查询须关联 value_match 取判断结果，不能在 SQL 里写原名')
    require(all(q['kind']==g['kind'] for g in self.understanding['goals'] if g['goal_id'] in q['goal_ids']),'查询kind与目标不一致')
   keys.append(q['query_id'])
  unique(keys,'query_id重复')
 def execute(self,q,scope=False):
  original = copy.deepcopy(q)
  for attempt in range(2):
   try:
    rows = self.store.query(q['sql'],allowed_tables={'datasets','cameras','value_match'} if scope else None)
    require(set(q['columns'])==set(self.store.last_columns),'columns与实际结果不符')
    if scope or q.get('kind') in {'set','ranked'}:
     for r in rows:
      require('dataset_id' in r and r['dataset_id'] in self.store.ids,'结果含非法或缺失dataset_id')
     if not scope: unique([r['dataset_id'] for r in rows],'集合/排名含重复id；请按唯一id计算')
    self.queries.append(copy.deepcopy(q))
    self.event('scope_sql' if scope else 'query_sql',{'query':q,'attempt':attempt},{'rows':rows,'row_count':len(rows),'complete':True,'checks':{'single_select':True,'authorizer':'表、列与安全函数允许列表；禁止写入/ATTACH/扩展','limits':'10秒/20万行/32MB，含取数'}})
    return q,rows
   except Halt: raise
   except Exception as exc:
    self.errors.append({'stage':self.stage,'query_id':q['query_id'],'error':str(exc),'attempt':attempt})
    if attempt: raise
    self.local_retries.append({'query_id':original['query_id'],'reason':str(exc)})
    self.event('local_retry',{'operation':self.stage+'_sql','query_id':original['query_id']},{'error':str(exc),'retry_allowed':True})
    def validate(obj):
     self.validate_queries(obj,scope)
     require(len(obj['queries'])==1,'只修复当前一条查询')
     fixed = obj['queries'][0]
     require(fixed['goal_ids']==original['goal_ids'] and fixed['query_id']==original['query_id'],'修复不能更换目标/查询编号')
    # One SQL rewrite, separate from one JSON-format retry within that call.
    fixed = self.invoke(self.stage+'_sql_repair',prompts.SCOPE if scope else prompts.QUERIES,{'question':self.question,'understanding':self.understanding,'query':q,'error':str(exc),'context':self.context},validate)
    q = fixed['queries'][0]
 def goal_fail(self,gids,reason):
  if self.stage=='prepare': self.evidence_failed.update(gids)
  self.event('operation_failed',{'stage':self.stage,'goal_ids':gids},{'error':str(reason)})
  for gid in gids: self.goal_errors.setdefault(gid,[]).append(str(reason))
 def prepare(self):
  self.stage = 'prepare'
  self.prepare_values()
  goals = [g for g in self.understanding['goals'] if g['task_intents']]
  if not goals:
   self.event('prepare_skipped',{'task_intents':[]},{'reason':'本题不需要任务证据'+('，机器人/摄像头写法已判断' if self.value_evidence else '，理解后直接进入查询')})
   return
  plan = self.invoke('prepare_scope',prompts.SCOPE,{'question':self.question,'understanding':self.understanding,'context':self.context},lambda o:self.validate_queries(o,True))
  for g in goals:
   gid = g['goal_id']
   ranges = [q for q in plan['queries'] if gid in q['goal_ids']]
   if len(ranges)!=1:
    self.goal_fail([gid],'任务目标必须有且仅有一个范围查询'); continue
   try:
    _, rows = self.execute(ranges[0],True)
    ids = sorted({r['dataset_id'] for r in rows})
    for intent in g['task_intents']: self.process_intent(g,intent,ids)
   except Halt: raise
   except Exception as exc: self.goal_fail([gid],exc)
 def prepare_values(self):
  """D16: per criterion, code numbers every raw value of the field and the model judges each number;
  code checks coverage, fills the raw names back and writes value_match. Blank values are uncertain without asking."""
  for c in [c for c in self.understanding.get('value_criteria',[]) if set(c['goal_ids'])-self.evidence_failed]:
   cid, field = c['criterion_id'], c['field']
   catalog = self.store.value_catalog(field)
   rows = {}
   todo = []
   for item in catalog:
    if item['value'] is None or str(item['value']).strip().lower() in {'','unknown'}:
     rows[json.dumps(item['value'])] = dict(item,judgment='uncertain',label=None,reason='没写'+('型号' if field=='datasets.robot_type' else '名字')+'（空值或 unknown），由代码定为待确认')
    else: todo.append(item)
   numbered = {n:item for n,item in enumerate(todo,1)}
   size = max(1,int(os.getenv('VALUE_BATCH_SIZE','80')))
   # Group labels must stay consistent across batches; carrying earlier labels into later batches is in
   # the design (D16) but not built: a group criterion is judged in one call.
   batches = [list(numbered)] if c['mode']=='group' else [list(numbered)[i:i+size] for i in range(0,len(numbered),size)]
   shown = {k:c[k] for k in ('criterion_id','field','mode','description')}
   def ask_values(nums,why=None):
    def validate(obj):
     fields(obj,{'judgments':list})
     for j in obj['judgments']: require(isinstance(j,dict),'judgments 每项须为对象')
    payload = {'question':self.question,'criterion':shown,'values':[{'n':n,'value':numbered[n]['value'],'datasets':numbered[n]['datasets'],'examples':numbered[n]['examples']} for n in nums]}
    if why: payload['note'] = why
    return self.invoke('prepare_values',prompts.VALUES,payload,validate)['judgments']
   def judged(item,j,judgment=None,reason=None):
    judgment = judgment or j['judgment']
    guess = j.get('guess') if judgment=='uncertain' and isinstance(j.get('guess'),str) and j['guess'].strip().lower()!=str(item['value']).strip().lower() else None
    variant = j.get('variant') if judgment=='yes' and j.get('variant') in VARIANTS else None
    return dict(item,judgment=judgment,label=j.get('label') if c['mode']=='group' and judgment=='yes' else None,reason=reason or str(j.get('reason','')),guess=guess or None,variant=variant)
   def accept(nums,out):
    """Keep well-formed judgments for numbers in this batch; return numbers still lacking one, with why."""
    got, bad = {}, {}
    for j in out:
     n = j.get('n')
     if isinstance(n,str) and n.strip().isdigit(): n = int(n)
     if n not in nums: continue
     if n in got or n in bad: bad[n]='重复判断'; got.pop(n,None); continue
     if j.get('judgment') not in {'yes','no','uncertain'}: bad[n]='判断不合法'; continue
     if c['mode']=='group' and j['judgment']=='yes' and not (isinstance(j.get('label'),str) and j['label'].strip()): bad[n]='分组题判为是但没写归类'; continue
     name = j.get('name')
     if j['judgment']!='no' and name is not None and str(name).strip().lower()!=str(numbered[n]['value']).strip().lower():
      bad[n]=f'编号 {n} 附的名字 {name!r} 和该编号的写法 {numbered[n]["value"]!r} 对不上'; continue
     got[n]=j
    for n,j in got.items(): rows[json.dumps(numbered[n]['value'])] = judged(numbered[n],j)
    return {n:bad.get(n,'没有给出判断') for n in nums if n not in got}
   def run_batch(nums):
    try: missing = accept(set(nums),ask_values(nums))
    except Halt: raise
    except Exception as exc: return {n:'判断失败：'+str(exc) for n in nums}
    if missing:
     # Re-ask only the numbers that came back missing or inconsistent.
     self.event('local_retry',{'operation':'prepare_values','criterion_id':cid},{'numbers':missing,'retry_allowed':True})
     try: missing = accept(set(missing),ask_values(sorted(missing),'上次这些编号没有有效判断：'+'；'.join(f'{n}：{w}' for n,w in sorted(missing.items()))))
     except Halt: raise
     except Exception as exc: missing = {n:'判断失败：'+str(exc) for n in missing}
    return missing
   parallel = max(1,int(os.getenv('TASK_PARALLEL','3'))) if getattr(self.model,'parallel_safe',False) else 1
   failed = {}
   with concurrent.futures.ThreadPoolExecutor(parallel) as pool:
    for f in [pool.submit(run_batch,b) for b in batches]: failed.update(f.result())
   for n,why in failed.items():
    rows[json.dumps(numbered[n]['value'])] = dict(numbered[n],judgment='uncertain',label=None,reason='没能判断，按待确认处理：'+why)
   if failed:
    msg = f"{len(failed)} 个{'机器人写法' if field=='datasets.robot_type' else '摄像头名'}没能判断（{cid}），按待确认处理，用到它们的数据集没有算进结果"
    for gid in c['goal_ids']: self.partial.setdefault(gid,[]).append(msg)
   second = self.recheck_values(c,shown,rows,numbered,judged) if any(r['judgment']=='uncertain' for r in rows.values()) else None
   stored = [{'criterion_id':cid,'field':field,'value':r['value'],'judgment':r['judgment'],'label':r.get('label'),'reason':r['reason'],'datasets':r['datasets'],'guess':r.get('guess'),'variant':r.get('variant')} for r in rows.values()]
   self.store.add_values(stored)
   self.value_evidence[cid] = {'criterion':shown,'goal_ids':c['goal_ids'],'rows':stored,'failed':len(failed),'second_round':second}
   self.event('value_judgments',{'criterion':shown,'values':len(catalog),'batches':len(batches)},{'table':'value_match','summary':self.value_summary(cid),'failed':failed,'second_round':second})
 def evidence_source(self):
  if self._evidence is None: self._evidence = Evidence(self.db_path)
  return self._evidence
 def recheck_values(self,c,shown,rows,numbered,judged):
  """D18 second round: only names the first pass left uncertain (blank ones and ones that failed to judge excluded)
  go back to the model with evidence drawn from the snapshot. A yes must quote that evidence; code checks the quote."""
  field = c['field']
  todo = {n:item for n,item in numbered.items() if rows[json.dumps(item['value'])]['judgment']=='uncertain' and not rows[json.dumps(item['value'])]['reason'].startswith('没能判断')}
  if not todo: return None
  try:
   material = (self.evidence_source().robots if field=='datasets.robot_type' else self.evidence_source().cameras)([item['value'] for item in todo.values()])
  except Exception as exc:
   self.event('value_evidence_skipped',{'criterion_id':c['criterion_id'],'values':[i['value'] for i in todo.values()]},{'reason':str(exc)})
   return {'values':[i['value'] for i in todo.values()],'skipped':str(exc)}
  evidence = {n:m for n,m in zip(todo,material)}
  size = max(1,int(os.getenv('EVIDENCE_BATCH_SIZE','8')))
  batches = [list(todo)[i:i+size] for i in range(0,len(todo),size)]
  outcome = {}
  def run(nums):
   def validate(obj):
    fields(obj,{'judgments':list})
    for j in obj['judgments']: require(isinstance(j,dict),'judgments 每项须为对象')
   payload = {'question':self.question,'criterion':shown,'values':[dict(evidence[n],n=n) for n in nums]}
   try: out = self.invoke('prepare_values_evidence',prompts.VALUES_EVIDENCE,payload,validate)['judgments']
   except Halt: raise
   except Exception as exc: return {n:{'error':str(exc)} for n in nums}
   got = {}
   for j in out:
    n = j.get('n')
    if isinstance(n,str) and n.strip().isdigit(): n = int(n)
    if n in nums and n not in got and j.get('judgment') in {'yes','no','uncertain'} and str(j.get('name') or numbered[n]['value']).strip().lower()==str(numbered[n]['value']).strip().lower(): got[n] = j
   return got
  parallel = max(1,int(os.getenv('TASK_PARALLEL','3'))) if getattr(self.model,'parallel_safe',False) else 1
  results = {}
  with concurrent.futures.ThreadPoolExecutor(parallel) as pool:
   for f in [pool.submit(run,b) for b in batches]: results.update(f.result())
  for n,item in todo.items():
   j = results.get(n)
   key = json.dumps(item['value'])
   if not j or 'error' in j:
    outcome[item['value']] = {'judgment':'uncertain','note':'补充证据后没能重判：'+(j or {}).get('error','没有给出判断')}
    continue
   if c['mode']=='group' and j['judgment']=='yes' and not (isinstance(j.get('label'),str) and j['label'].strip()): j = dict(j,judgment='uncertain')
   found = quotes_found(j.get('quotes'),evidence[n])
   if j['judgment']=='yes' and not found:
    # A yes without a quote that is really in the evidence stays uncertain; the model's reading becomes the guess.
    j = dict(j,judgment='uncertain',guess=j.get('guess') or j.get('label') or j.get('reason'))
    rows[key] = judged(item,j,reason='补充证据后判为是，但引文在证据里找不到，仍按待确认：'+str(j.get('reason','')))
   else:
    missing = j.get('missing') if isinstance(j.get('missing'),str) else ''
    rows[key] = judged(item,j,reason='补充证据后：'+str(j.get('reason',''))+('；缺：'+missing if missing and j['judgment']=='uncertain' else ''))
   outcome[item['value']] = {'judgment':rows[key]['judgment'],'quotes':found,'guess':rows[key].get('guess')}
  return {'values':[i['value'] for i in todo.values()],'batches':len(batches),'outcome':outcome}
 def value_summary(self,cid):
  """What later stages and the answer need: yes values (with group labels) and uncertain values, by name."""
  ev = self.value_evidence[cid]
  rows = ev['rows']
  def short(r): return dict({k:r[k] for k in ('value','datasets','reason')},**{k:r[k] for k in ('guess','variant') if r.get(k)})
  out = {'criterion':ev['criterion'],'second_round':ev.get('second_round'),'no_values':sum(r['judgment']=='no' for r in rows),
         'uncertain':[short(r) for r in rows if r['judgment']=='uncertain'],
         'uncertain_datasets':self.store.datasets_with(ev['criterion']['field'],[r['value'] for r in rows if r['judgment']=='uncertain'])}
  if ev['criterion']['mode']=='group':
   groups = {}
   for r in rows:
    if r['judgment']=='yes': groups.setdefault(r['label'],[]).append(r['value'])
   out['groups'] = groups
  else: out['yes'] = [short(r) for r in rows if r['judgment']=='yes']
  return out
 def value_limitations(self,gid):
  notes = []
  for cid,ev in self.value_evidence.items():
   if gid not in ev['goal_ids']: continue
   sm = self.value_summary(cid)
   what = '机器人型号' if ev['criterion']['field']=='datasets.robot_type' else '摄像头名'
   variants = [r for r in sm.get('yes',[]) if r.get('variant')]
   if variants:
    notes.append(f"算进结果的{what}里有变体，分开说明："+'、'.join(f"{r['value']}（{r['variant']}，{r['datasets']} 个数据集）" for r in variants))
   if not sm['uncertain']: continue
   def named(r):
    hint = f"，推测是{r['guess']}" if r.get('guess') else ''
    return f"{'未写' if r['value'] in (None,'') else r['value']}（{r['datasets']} 个{hint}）"
   names = '、'.join(named(r) for r in sorted(sm['uncertain'],key=lambda r:-r['datasets'])[:12])
   more = f' 等 {len(sm["uncertain"])} 种写法' if len(sm['uncertain'])>12 else ''
   notes.append(f"{what}待确认、没有算进结果的写法：{names}{more}，涉及 {sm['uncertain_datasets']} 个数据集（口径：{ev['criterion']['description']}）")
  return notes
 def process_intent(self,goal,intent,ids):
  self.find_intent(goal,intent,ids)
 def scope_key(self,intent):
  # Judgments are cached per wording of the scope: a revised scope invalidates them, unaffected texts keep theirs.
  return intent['description']+'\n不包括：'+'；'.join(sorted(intent.get('scope_exclude',[])))
 def priority(self,groups,scope):
  # Texts hitting every concept group form the priority tier; the pool is the union.
  sets = [self.index.match(words,scope) for words in groups.values()]
  return set.intersection(*sets), set.union(*sets)
 def expand(self,goal,intent,scope):
  """Step 1b: show the model each group's strongest corpus words, let it add words (never remove), then
  check that added words exist and how much each one enlarges the priority tier; big or merged-stem
  additions go back to the model once with examples."""
  iid = intent['intent_id']
  groups = {g:list(dict.fromkeys(w)) for g,w in intent['groups'].items()}
  size = int(os.getenv('EXPAND_TABLE_SIZE','30'))
  tables = {}
  for g,words in groups.items():
   n, rows = self.index.cooccurrence(words,scope,k=size)
   tables[g] = {'texts_with_group':n,'cooccurrence':rows}
  self.event('task_expand_tables',{'intent_id':iid,'groups':groups},tables)
  def validate(obj):
   fields(obj,{'add':dict,'scope_exclude':list,'unsure':list})
   require(set(obj['add'])<=set(groups),'add 只能使用已有的组名')
   for words in obj['add'].values(): require(isinstance(words,list),'add 的值须为列表'); strings(words)
   strings(obj['scope_exclude'])
  try:
   out = self.invoke('prepare_expand',prompts.EXPAND,{'question':self.question,'goal':goal,'intent':intent,'tables':tables},validate)
  except Halt: raise
  except Exception as exc:
   # Expansion only widens recall; the original groups are always a safe fallback.
   self.event('operation_failed',{'stage':self.stage,'operation':'prepare_expand'},{'error':str(exc),'kept_groups':groups})
   return groups
  intent['scope_exclude'] = list(dict.fromkeys(intent.get('scope_exclude',[])+[x for x in out['scope_exclude'] if x.strip()]))
  base_prio, _ = self.priority(groups,scope)
  ratio = float(os.getenv('AMPLIFY_RATIO','0.5')); limit = int(os.getenv('AMPLIFY_TEXTS','500'))
  accepted, dropped, flagged = {g:[] for g in groups}, [], []
  for g,words in out['add'].items():
   seen = {tuple(self.index.stems(w)) for w in groups[g]}
   for w in words:
    w = w.strip()
    key = tuple(self.index.stems(w))
    if not w or key in seen: continue
    seen.add(key)
    if not self.index.exists(w):
     dropped.append({'group':g,'word':w,'reason':'语料里没有'}); continue
    new = self.index.match([w],scope)-self.index.match(groups[g],scope)
    if not new:
     dropped.append({'group':g,'word':w,'reason':'不新增原文（词形或含核心词的短语）'}); continue
    trial = dict(groups,**{g:groups[g]+[w]})
    prio, _ = self.priority(trial,scope)
    gain = len(prio)-len(base_prio)
    merged = self.index.merged_forms(w)
    item = {'group':g,'word':w,'new_texts_in_group':len(new),'priority_before':len(base_prio),'priority_after':len(prio),
            'priority_datasets_before':len(self.index.datasets(base_prio,scope)),'priority_datasets_after':len(self.index.datasets(prio,scope))}
    if gain >= limit or (base_prio and gain >= ratio*len(base_prio)) or (not base_prio and gain >= limit) or merged:
     added = prio-base_prio
     item.update(merged_forms=merged,examples=[self.index.text[i] for i in sorted(added,key=lambda i:('|' in self.index.text[i],len(self.index.text[i]),i))[:3]])
     flagged.append(item)
    else:
     accepted[g].append(w)
  if flagged:
   names = {f['word'] for f in flagged}
   def check(obj):
    fields(obj,{'decisions':list})
    for d in obj['decisions']: fields(d,{'word':str,'keep':bool,'reason':str})
    require({d['word'] for d in obj['decisions']}==names,'须对每个待确认的词各给一次决定')
   try:
    conf = self.invoke('prepare_expand_confirm',prompts.EXPAND_CONFIRM,{'question':self.question,'intent':intent,'words':flagged},check)
    keep = {d['word'] for d in conf['decisions'] if d['keep']}
   except Halt: raise
   except Exception as exc:
    # Unconfirmed big additions stay out: they would add judging work without evidence they help.
    self.event('operation_failed',{'stage':self.stage,'operation':'prepare_expand_confirm'},{'error':str(exc)})
    keep = set()
   for f in flagged:
    (accepted[f['group']].append(f['word']) if f['word'] in keep else dropped.append({'group':f['group'],'word':f['word'],'reason':'放大确认未通过'}))
  final = {g:groups[g]+accepted[g] for g in groups}
  intent['groups_expanded'] = final
  intent['expansion'] = {'added':accepted,'dropped':dropped,'flagged':[{k:v for k,v in f.items() if k!='examples'} for f in flagged],'unsure':out['unsure']}
  self.event('task_expand_check',{'intent_id':iid},intent['expansion'])
  return final
 def find_intent(self,goal,intent,ids):
  iid, gid = intent['intent_id'], goal['goal_id']
  scope = set(ids)
  self.progress[iid] = {'total':None,'completed':0,'failed':0,'pending':None,'recall_complete':False,'scope_ids':ids,'mode':'find','goal_id':gid}
  groups = self.expand(goal,intent,scope)
  prio, pool = self.priority(groups,scope)
  judge_all = intent['coverage']=='all_texts' or os.getenv('JUDGE_TAIL','0')=='1'
  chosen = pool if judge_all else prio
  # Within the tier: BM25 over all group words, then texts shared by more datasets first, then id.
  score = self.index.bm25([w for ws in groups.values() for w in ws],chosen)
  ordered = sorted(chosen,key=lambda i:(score.get(i,0),-len(self.index.owners[i]&scope),i))
  tail = collections.Counter(d for i in pool-chosen for d in self.index.owners[i]&scope)
  prio_ds = self.index.datasets(prio,scope)
  progress = {'total':len(ordered),'completed':0,'failed':0,'pending':len(ordered),'recall_complete':True,'scope_ids':ids,'mode':'find','goal_id':gid,
              'groups':groups,'pool_texts':len(pool),'priority_texts':len(prio),'priority_datasets':len(prio_ds),
              'pool_datasets':len(self.index.datasets(pool,scope)),'tail_judged':judge_all}
  self.progress[iid] = progress
  self.event('task_plan',{'goal_id':gid,'intent':intent},dict(progress))
  prepared = []
  for i in ordered:
   task = self.index.text[i]
   owners = sorted(self.index.owners[i]&scope)
   key = (self.scope_key(intent),task)
   if key in self.evidence:
    saved = self.evidence[key]
   else:
    self.text_counter += 1
    saved = {'task':task,'frequency':len(owners),'dataset_ids':owners,'text_id':'t'+str(self.text_counter),'judgments':{}}
    self.evidence[key] = saved
    self.sources[saved['text_id']] = saved
   saved['dataset_ids'] = sorted(set(saved['dataset_ids'])|set(owners))
   self.store.add_text(saved['text_id'],task,owners)
   prepared.append(dict(saved))
  self.event('recall',{'intent':intent,'scope_ids':ids},{'candidates':len(prepared),'pool_texts':len(pool),'priority_texts':len(prio),
    'method':'FTS5 词干检索；召回池为各概念组并集，'+('全部判断' if judge_all else '只判断同时命中所有组的优先层'),'complete':True})
  batch_size = max(1,int(os.getenv('TASK_BATCH_SIZE','24')))
  self.judge_find(goal,intent,prepared,progress,batch_size)
  # Datasets reached only through part of the concepts are reported as a count, not judged.
  progress['tail_texts_by_dataset'] = {d:n for d,n in tail.items() if d in prio_ds}
  progress['partial_concept_datasets'] = len({d for d in tail if d not in prio_ds})
 def judge_find(self,goal,intent,prepared,progress,batch_size):
  """Dataset-level search over prepared texts (already in judging order): a dataset is confirmed once one of
  its texts is judged yes (coverage=first_match) and its other texts are skipped; identical texts, and texts that
  differ only in case or punctuation, are judged once. all_texts judges every text."""
  iid, gid = intent['intent_id'], goal['goal_id']
  desc = self.scope_key(intent)
  queues = {}
  for t in prepared:
   for d in t['dataset_ids']: queues.setdefault(d,[]).append(t['text_id'])
  texts = {t['text_id']:t for t in prepared}
  reuse = self.normalized.setdefault(desc,{})
  status = {}   # dataset -> yes / no / uncertain / unresolved
  seen = {d:set() for d in queues}
  failed = set()
  def verdict(tid):
   own = self.sources[tid]['judgments'].get(desc)
   if own: return own['judgment']
   j = reuse.get(normalize(self.sources[tid]['task']))
   if j:
    # Same words after normalizing case and punctuation: reuse, and record it as this text's judgment.
    copy_ = dict(j,text_id=tid,reason=j['reason']+'（与 '+j['text_id']+' 只差大小写或标点，沿用其判断）')
    self.sources[tid]['judgments'][desc] = copy_
    self.store.add_judgments([copy_]); self.active_text_ids.add(tid)
    return copy_['judgment']
   return None
  def settle():
   for d,q in queues.items():
    if d in status: continue
    while q and verdict(q[0]) is not None:
     v = verdict(q.pop(0)); seen[d].add(v)
     if v=='yes' and intent['coverage']=='first_match': status[d]='yes'; break
    if d in status or q: continue
    if 'yes' in seen[d] and intent['coverage']=='first_match': status[d]='yes'
    elif 'failed' in seen[d]: status[d]='unresolved'
    else: status[d]='yes' if 'yes' in seen[d] else 'uncertain' if 'uncertain' in seen[d] else 'no'
  parallel = max(1,int(os.getenv('TASK_PARALLEL','3'))) if getattr(self.model,'parallel_safe',False) else 1
  round_no = 0
  while True:
   settle()
   open_sets = [d for d in sorted(queues) if d not in status]
   if not open_sets: break
   if not self.model.available(): raise Halt(self.model.locked or ('call_budget_exhausted' if self.model.calls>=self.model.limit else 'request_timeout'))
   # Keep calls and time for query, repair, check, correction and answer; undecided datasets are reported, not guessed.
   reserve_calls = int(os.getenv('RESERVED_CALLS','8'))
   reserve_seconds = float(os.getenv('RESERVED_SECONDS','90'))
   deadline = getattr(self.model,'deadline',None)
   if self.model.calls+parallel > self.model.limit-reserve_calls or (deadline and deadline-time.monotonic()<reserve_seconds):
    progress['stopped_early'] = {'reason':'为后续查询、检查和回答保留调用次数与时间，停止继续判断','calls_used':self.model.calls}
    for d in open_sets: status[d]='unresolved'
    break
   # Each round takes the next few texts of every undecided dataset; the share doubles each round.
   share = len(prepared) if intent['coverage']=='all_texts' else 2**round_no
   cap = batch_size*parallel if intent['coverage']=='first_match' else len(prepared)
   chosen, norms = [], set()
   for d in open_sets:
    for tid in [t for t in queues[d] if t not in failed][:share]:
     n = normalize(texts[tid]['task'])
     if tid not in chosen and n not in norms: chosen.append(tid); norms.add(n)
    if len(chosen)>=cap: break
   chosen = chosen[:cap]
   if not chosen: break
   batches = [[texts[t] for t in chosen[i:i+batch_size]] for i in range(0,len(chosen),batch_size)]
   def run(batch):
    todo = [dict(text_id=t['text_id'],task=t['task']) for t in batch]
    ids = {t['text_id'] for t in todo}
    def validate(obj):
     fields(obj,{'judgments':list})
     got=[]
     for j in obj['judgments']:
      fields(j,{'text_id':str,'intent_id':str,'judgment':str,'reason':str})
      require(j['intent_id']==iid and j['text_id'] in ids,'批外编号')
      require(j['judgment'] in {'yes','no','uncertain'},'非法判断'); got.append(j['text_id'])
     require(sorted(got)==sorted(ids),'判断必须覆盖每条文本且不得重复')
    shown = {k:v for k,v in intent.items() if k in {'intent_id','description','scope_exclude','coverage'}}
    return self.invoke('prepare_judge',prompts.JUDGE,{'question':self.question,'goal':goal,'intents':[shown],'texts':todo},validate)
   halt = None
   with concurrent.futures.ThreadPoolExecutor(parallel) as pool:
    futures = [(b,pool.submit(run,b)) for b in batches]
    for batch,f in futures:
     try:
      out = f.result()
      judgments = out['judgments']
      self.store.add_judgments(judgments)
      for j in judgments:
       self.sources[j['text_id']]['judgments'][desc] = j
       reuse.setdefault(normalize(self.sources[j['text_id']]['task']),j)
       self.active_text_ids.add(j['text_id'])
      progress['completed'] += len(batch)
      self.event('evidence_store',{'table':'task_match','judgments':judgments},{'stored':len(judgments),'sources_table':'task_sources','texts_table':'task_texts'})
      self.event('task_judgments',{'intent_id':iid,'text_ids':[t['text_id'] for t in batch]},{'judgments':judgments})
     except Halt as exc: halt = halt or exc
     except Exception as exc:
      # A failed batch only matters for datasets it leaves undecided (checked after the loop).
      failed.update(t['text_id'] for t in batch)
      progress['failed'] += len(batch)
      self.event('operation_failed',{'stage':self.stage,'goal_ids':[gid],'text_ids':[t['text_id'] for t in batch]},{'error':str(exc)})
   if halt: raise halt
   for d in open_sets:
    if any(t in failed for t in queues[d]): seen[d].add('failed')
    queues[d] = [t for t in queues[d] if t not in failed]
   round_no += 1
   settle()
   self.record_find_progress(progress,status,queues)
   self.event('task_progress',{'intent_id':iid,'goal_id':gid,'round':round_no},dict(progress))
  self.record_find_progress(progress,status,queues)
  self.event('task_progress',{'intent_id':iid,'goal_id':gid,'round':round_no,'final':True},dict(progress))
  progress['not_found_datasets'] = sorted(d for d in queues if status.get(d)=='no')
  unresolved = sorted(d for d in queues if status.get(d)=='unresolved')
  progress['unresolved_datasets'] = unresolved
  if unresolved:
   why = '判断预算不足，提前停止' if progress.get('stopped_early') else '任务批次判断失败'
   # Not an evidence failure: confirmed datasets still go to the query, the answer is marked partial.
   msg = f"{len(unresolved)} 个候选数据集尚未判断完（{why}）；已确认的数据集仍然有效"
   self.partial.setdefault(gid,[]).append(msg)
   self.event('task_partial',{'goal_id':gid,'intent_id':iid},{'unresolved_datasets':unresolved,'reason':msg})
 def record_find_progress(self,progress,status,queues):
  counts = {k:sum(1 for d in queues if status.get(d)==k) for k in ('yes','no','uncertain','unresolved')}
  counts['open'] = sum(1 for d in queues if d not in status)
  progress['datasets'] = counts
  progress['uncertain_datasets'] = sorted(d for d in queues if status.get(d)=='uncertain')
  # Texts left unjudged once their datasets were decided are skipped, not pending.
  progress['pending'] = len({t for d,q in queues.items() if d not in status for t in q})
  progress['skipped'] = progress['total']-progress['completed']-progress['failed']-progress['pending']
 def query(self):
  self.stage = 'query'
  runnable={g['goal_id'] for g in self.active_goals()} - self.evidence_failed
  if not runnable:
   self.event('query_skipped',{'blocked_goal_ids':sorted(self.evidence_failed)},{'reason':'所有目标的必要任务证据失败，不再生成无效查询'})
   return
  plan = self.invoke('query',prompts.QUERIES,self.payload(),self.validate_queries)
  affected = set().union(*(set(q['goal_ids']) for q in plan['queries'])) if plan['queries'] else set()
  self.invalidate(affected,clear_errors=False)
  for q in plan['queries']:
   if not set(q['goal_ids'])<=runnable:
    self.goal_fail(q['goal_ids'],'必要任务证据未完成，拒绝执行该目标查询'); continue
   try:
    q, rows = self.execute(q)
    self.result_counter += 1
    rid = 'r'+str(self.result_counter)
    record = {'query':q,'rows':rows,'row_ids':[]}
    for idx,row in enumerate(rows):
     rowid = rid+'.'+str(idx+1)
     self.sources[rowid] = row
     record['row_ids'].append(rowid)
    self.results[rid] = record
    self.sources[rid] = {'row_count':len(rows),'query_id':q['query_id']}
    ids=list(dict.fromkeys(row['dataset_id'] for row in rows if 'dataset_id' in row))
    if ids: self.event('query_metadata',{'result_id':rid,'dataset_ids':ids},{'datasets':self.store.display(ids),'unique_count':len(ids),'snapshot_datasets':len(self.store.ids)})
   except Halt: raise
   except Exception as exc: self.goal_fail(q['goal_ids'],exc)
 def payload(self):
  # Result storage/page retains full rows; models get bounded samples with explicit limits.
  results = {rid:{'query':r['query'],'row_count':len(r['rows']),'sample_rows':[dict(row,source_id=src) for row,src in zip(r['rows'][:40],r['row_ids'][:40])],'sampled':len(r['rows'])>40,
   # Ids are short: give the complete set so a 40-row sample is not mistaken for missing rows.
   'all_dataset_ids':list(dict.fromkeys(row['dataset_id'] for row in r['rows'] if 'dataset_id' in row))[:2000] or None,
   'note':'sample_rows 只是前 40 行样例；row_count 和 all_dataset_ids 是代码保存的完整结果，样例少于 row_count 不是数据缺失'} for rid,r in self.results.items()}
  evidence = [e for e in self.evidence.values() if e['text_id'] in self.active_text_ids]
  understanding = dict(self.understanding,goals=self.active_goals())
  return {'question':self.question,'understanding':understanding,'context':self.context,'queries':self.queries,'results':results,'task_progress':self.progress,'evidence_sample':evidence[:80],'evidence_sampled':len(evidence)>80,'errors':self.goal_errors,'correction':self.feedback,'source_ids':['schema','product']+list(self.results)+[src for r in self.results.values() for src in r['row_ids'][:40]]+[e['text_id'] for e in evidence[:80]],'execution_report':self.completion_report(),'blocked_goal_ids':sorted(self.evidence_failed),'runnable_goal_ids':[g['goal_id'] for g in self.active_goals() if g['goal_id'] not in self.evidence_failed],'value_evidence':{cid:self.value_summary(cid) for cid in self.value_evidence}}
 def completion_report(self):
  report = {}
  for g in self.understanding['goals']:
   gid = g['goal_id']
   mine = [p for p in self.progress.values() if p['goal_id']==gid]
   # A find intent is complete when every candidate dataset is decided; skipped texts do not count.
   complete = not self.goal_errors.get(gid) and all(p['pending']==0 and (p['failed']==0 or ('datasets' in p and p['datasets']['unresolved']==0)) for p in mine)
   uncertain = 0
   for i in g['task_intents']:
    p = self.progress.get(i['intent_id'])
    if p and 'datasets' in p and i.get('coverage','first_match')=='first_match': uncertain += len(p['uncertain_datasets'])
    else: uncertain += sum(1 for e in self.evidence.values() if e['text_id'] in self.active_text_ids and e['judgments'].get(i['description'],{}).get('judgment')=='uncertain')
   report[gid] = {'complete':complete,'uncertain_task_judgments':uncertain,'partial':self.partial.get(gid,[])}
  return report
 def refs(self,value):
  strings(value); require(set(value)<=set(self.sources),'来源编号不存在')
 def validate_check(self,obj):
  fields(obj,{'issues':list,'assessments':list})
  gids = {g['goal_id'] for g in self.active_goals()}
  seen=[]
  for a in obj['assessments']:
   fields(a,{'goal_id':str,'status':str,'source_ids':list,'reason':str,'limitations':list})
   require(a['goal_id'] in gids and a['status'] in STATUSES,'检查状态非法')
   self.refs(a['source_ids']); strings(a['limitations']); seen.append(a['goal_id'])
  require(set(seen)==gids and len(seen)==len(gids),'检查必须覆盖每个目标且不得重复')
  for i in obj['issues']:
   fields(i,{'goal_ids':list,'type':str,'reason':str,'source_ids':list})
   strings(i['goal_ids']); require(set(i['goal_ids'])<=gids and i['goal_ids'],'问题目标非法')
   require(i['type'] in {'understanding','recall','query','evidence'},'问题类型非法')
   require('correction' in i and (i['correction'] is None or isinstance(i['correction'],str)),'correction非法')
   require(isinstance(i.get('affects_result'),bool),'affects_result 须为 true 或 false：这个问题会不会改变目标的结果')
   self.refs(i['source_ids'])
 def check(self):
  self.stage = 'check'
  result = self.invoke('check',prompts.CHECK,self.payload(),self.validate_check)
  self.assessments.update({a['goal_id']:a for a in result['assessments']})
  self.event('check_decision',{'issues':result['issues'],'execution_report':self.completion_report(),'blocked_goal_ids':sorted(self.evidence_failed),'runnable_goal_ids':[g['goal_id'] for g in self.active_goals() if g['goal_id'] not in self.evidence_failed]},{'assessments':result['assessments'],'corrections_used':self.corrections})
  issues = result['issues']
  fixable = [i for i in issues if i['correction'] and i['type'] in {'understanding','recall','query'} and not (i['type']=='query' and set(i['goal_ids']) & self.evidence_failed)]
  if fixable and self.corrections<1 and self.model.available():
   self.corrections += 1
   self.feedback = fixable
   self.event('correction',{'issues':fixable},{'target':'understand' if any(i['type'] in {'understanding','recall'} for i in fixable) else 'query','corrections_used':self.corrections,'limit':1})
   affected = set().union(*(set(i['goal_ids']) for i in fixable))
   self.invalidate(affected)
   return 'understand' if any(i['type'] in {'understanding','recall'} for i in fixable) else 'query'
  for i in issues:
   for gid in i['goal_ids']:
    a = self.assessments[gid]
    # Only an issue that changes the result makes it uncertain; the rest are stated as limitations.
    if i['affects_result'] and a['status'] in {'answered','no_match'}: a['status'] = 'uncertain'
    a['limitations'].append(i['reason'])
  return 'answer'
 def invalidate(self,affected,clear_errors=True):
  for rid in list(self.results):
   r = self.results[rid]
   if affected.intersection(r['query']['goal_ids']):
    for src in r['row_ids']+[rid]: self.sources.pop(src,None)
    del self.results[rid]
  if clear_errors:
   for gid in affected: self.goal_errors.pop(gid,None)
 def validate_answer(self,obj):
  fields(obj,{'answers':list})
  gids = {g['goal_id'] for g in self.understanding['goals']}
  seen=[]
  for a in obj['answers']:
   fields(a,{'goal_id':str,'text':str,'source_ids':list,'facts':list})
   require(a['goal_id'] in gids,'回答目标非法'); seen.append(a['goal_id']); self.refs(a['source_ids'])
   for fact in a['facts']:
    fields(fact,{'result_id':str,'field':str}); require('value' in fact,'事实缺value')
    require(fact['result_id'] in self.sources and fact['result_id'].startswith('r'),'事实来源不是结果行')
    row = self.sources[fact['result_id']]
    require(fact['field'] in row and type(row[fact['field']]) is type(fact['value']) and row[fact['field']]==fact['value'],'结构化事实与代码结果不一致')
  require(set(seen)==gids and len(seen)==len(gids),'回答必须覆盖每个目标且不得重复')
 def answer(self):
  self.stage = 'answer'
  # Final status is computed before writing prose, so the writer sees code overrides.
  out = self.invoke('answer',prompts.ANSWER,dict(self.payload(),understanding=self.understanding,items=self.items()),self.validate_answer)
  self.answers = {a['goal_id']:a for a in out['answers']}
 def items(self,stop=None):
  items=[]
  report = self.completion_report()
  for g in self.understanding['goals']:
   gid = g['goal_id']
   a = self.assessments.get(gid,{'status':'error','source_ids':[],'reason':stop or '尚未完成检查','limitations':[]})
   records = [(rid,r) for rid,r in self.results.items() if gid in r['query']['goal_ids']]
   confirmed = [(rid,r) for rid,r in records if not r['query']['query_id'].startswith('uncertain_')]
   uncertain = [(rid,r) for rid,r in records if r['query']['query_id'].startswith('uncertain_')]
   ids = list(dict.fromkeys(row['dataset_id'] for _,r in confirmed for row in r['rows'] if 'dataset_id' in row))
   complete = report[gid]['complete'] and not stop and not self.partial.get(gid)
   status = a['status']
   reason = a['reason']
   partial = bool(self.partial.get(gid)) and report[gid]['complete'] and not stop
   # Confirmed results survive a partial stop: report them as uncertain, not as a failure.
   if partial and (status in {'answered','no_match','uncertain'} or (status=='error' and confirmed)):
    status='uncertain'; reason='；'.join(self.partial[gid])
   elif not complete:
    status='error'; reason=stop or '; '.join(self.goal_errors.get(gid,[])) or '处理未完成'
   if status=='no_match' and ids:
    status='uncertain'; reason='检查状态与非空结果矛盾，尚未查清'
   if status in {'answered','no_match'} and not confirmed:
    status='uncertain'; reason='没有完整查询结果支持此结论'
   # Issues and necessary unknowns cannot be promoted by the answer writer.
   # first_match: datasets judged uncertain have no confirmed text, so confirmed ids stay exact;
   # the uncertain ones are listed apart instead of downgrading the whole answer.
   task_uncertain = sorted({d for i in g['task_intents'] for d in self.progress.get(i['intent_id'],{}).get('uncertain_datasets',[]) if i.get('coverage','first_match')=='first_match'})
   other_uncertain = report[gid]['uncertain_task_judgments']-len(task_uncertain)
   if status in {'answered','no_match'} and other_uncertain>0:
    status='uncertain'; reason='任务候选存在语义待确认判断，不能声称已查清全部匹配'
   if status in {'answered','no_match'} and g['unknowns']:
    status='uncertain'; reason='必要条件仍待确认：'+'；'.join(g['unknowns'])
   limitations = list(a['limitations'])
   if g['task_intents']: limitations.append('任务语义检索可能遗漏；本次完成不代表穷尽全库。')
   if partial: limitations.append('还有候选数据集没有判断完，下面只列出已确认的部分，不是完整数量。')
   if task_uncertain: limitations.append(f'另有 {len(task_uncertain)} 个数据集的任务原文是否符合拿不准，单独列为待确认，不计入数量。')
   not_found, partial_concept = [], 0
   for i in g['task_intents']:
    p = self.progress.get(i['intent_id'],{})
    tails = p.get('tail_texts_by_dataset',{})
    not_found += [{'dataset_id':d,'tail_texts':tails.get(d,0)} for d in p.get('not_found_datasets',[])]
    partial_concept += p.get('partial_concept_datasets',0)
   if not_found: limitations.append(f'{len(not_found)} 个数据集里同时命中所有概念的原文都判过了，没有符合口径的；只命中部分概念的原文默认没有判断。')
   if partial_concept: limitations.append(f'另有 {partial_concept} 个数据集只命中部分概念，未判断。')
   limitations += self.value_limitations(gid)
   display_ids = ids if status in {'answered','no_match'} or partial or (not complete and gid in self.assessments and self.assessments[gid]['status']=='answered') else []
   candidates = list(dict.fromkeys([row['dataset_id'] for _,r in uncertain for row in r['rows'] if 'dataset_id' in row]+[d for d in task_uncertain if d not in ids]))
   if not display_ids and ids:
    candidates = list(dict.fromkeys(candidates+ids)); display_ids=[]
   if (stop or not complete) and (display_ids or candidates): limitations.append('以下仅为已确认部分，不能视为最终数量。')
   text = self.answers.get(gid,{}).get('text') or (self.failure_text(stop or reason) if status=='error' else reason)
   item={'goal_id':gid,'request':g['request'],'interpretation':g['interpretation'],'status':status,'kind':g['kind'],'ids':display_ids,'uncertain_candidates':[{'dataset_id':i,'reason':'必要条件待确认，不能计入确定匹配'} for i in candidates], 'value':None,'text':text,'scope':[r['query']['scope'] for _,r in confirmed],'source_ids':a['source_ids'],'execution_complete':complete,'reason':reason,'limitations':list(dict.fromkeys(limitations)),'datasets':self.store.display(display_ids),'count':len(display_ids) if complete and status in {'answered','no_match'} and g['kind'] in {'set','ranked'} else None,'fraction_of_snapshot':len(display_ids)/len(self.store.ids) if self.store.ids and complete and status in {'answered','no_match'} and g['kind'] in {'set','ranked'} else None,'statistics':[],'comparisons':[],'not_found_in_priority':not_found,'partial_concept_datasets':partial_concept,'value_judgments':{cid:self.value_summary(cid) for cid,ev in self.value_evidence.items() if gid in ev['goal_ids']}}
   if g['kind']=='value' and complete and status=='answered':
    item['value'] = {rid:r['rows'] for rid,r in confirmed}
   if complete and status in {'answered','no_match'}:
    item['statistics'] = [{'result_id':rid,'columns':r['query']['columns'],'rows':r['rows']} for rid,r in confirmed if r['query']['kind']=='value']
   if item['datasets']: item['comparisons']=self.compare(item['datasets'])
   items.append(item)
  return items
 def failure_text(self,reason):
  """What the user reads when a goal could not be finished; the raw reason stays in `reason`."""
  r = str(reason)
  if r.startswith('HTTP 402'):
   return '模型服务拒绝了请求（HTTP 402）。请检查当前 API Key 对应账户的余额和可用额度，或在页面顶部点击“更换 API Key”后重新查询。'
  why = '模型响应超时' if ('超时' in r or 'timeout' in r.lower()) else '模型调用次数用完' if 'budget' in r else '处理出错'
  return f"这次没能答完：在“{STAGE_NAMES.get(self.stage,self.stage)}”这一步{why}。可以稍后再问一次，或者把问题拆成几个小问题分别问。"
 def compare(self,rows):
  result=[]
  for field in ['robot_type','fps','cameras','codebase_version','license']:
   values=[r.get(field) for r in rows]
   missing = any(v is None or v=='' or v==[] or str(v).lower()=='unknown' or field=='license' and r['license_class']=='待确认' for r,v in zip(rows,values))
   # Raw robot values are not normalized by code. Expose them for model interpretation.
   normalized = {json.dumps(v,ensure_ascii=False,sort_keys=True) for v in values if v is not None}
   result.append({'field':field,'status':'未知' if missing else '一致' if len(normalized)==1 else '原值不同，型号含义见理解依据' if field=='robot_type' else '冲突','values':list(dict.fromkeys(json.dumps(v,ensure_ascii=False) for v in values))})
  return result
 def run(self,question):
  self.question=question
  stop=None
  try:
   self.understand(question)
   while self.active_goals():
    try: self.prepare()
    except Halt: raise
    except Exception as exc: self.goal_fail([g['goal_id'] for g in self.understanding['goals'] if g['task_intents']],exc)
    try: self.query()
    except Halt: raise
    except Exception as exc: self.goal_fail([g['goal_id'] for g in self.active_goals()],exc)
    branch=self.check()
    if branch=='understand':
     # Stable evidence retained; queries invalidated because revised goals may change ids/meaning.
     self.results.clear()
     self.sources={k:v for k,v in self.sources.items() if not k.startswith('r')}
     self.progress={}; self.goal_errors={}; self.active_text_ids.clear(); self.evidence_failed.clear(); self.partial={}; self.normalized={}
     self.value_evidence={}
     for table in ['task_match','task_sources','task_texts','value_match']: self.store.db.execute('DELETE FROM '+table)
     self.understand(question)
     continue
    if branch=='query':
     self.query()
     self.check()  # correction budget already used; cannot loop again
    break
   self.answer()
  except Halt as exc:
   stop=str(exc)
   self.event('stop',{'stage':self.stage},{'reason':stop,'calls_used':self.model.calls,'no_more_model_calls':True})
  except Exception as exc:
   self.errors.append({'stage':self.stage,'error':str(exc)})
   if self.stage=='answer':
    # Reliable checked results survive prose failure.
    for a in self.assessments.values(): a['limitations'].append('回答生成失败，当前展示代码结果。')
   else: stop=str(exc)
  if stop and not any(t.get('stage')=='stop' for t in self.trace):
   self.event('stop',{'stage':self.stage},{'reason':stop,'no_more_model_calls':True})
  if not self.understanding['goals']:
   self.understanding={'goals':[{'goal_id':'g1','request':question,'interpretation':'问题理解未完成','kind':'set','evidence_needed':[],'task_intents':[],'unknowns':[]}],'value_criteria':[]}
  self.event('finalize',{'calls_used':self.model.calls,'corrections_used':self.corrections},{'items':[{k:v for k,v in i.items() if k not in {'datasets','statistics'}} for i in self.items(stop)],'stop_reason':stop})
  output={'request_id':self.request_id,'question':question,'items':self.items(stop),'snapshot_datasets':len(self.store.ids),'understanding':self.understanding,'task_progress':self.progress,'evidence':list(self.evidence.values()),'results':self.results,'calls_used':self.model.calls,'call_limit':self.model.limit,'corrections_used':self.corrections,'local_retries':self.local_retries,'stop_reason':stop,'errors':self.errors,'trace':list(self.trace),'cache':'仅本请求内按意图与原文复用，不使用跨请求缓存','stage':'done'}
  self.store.close()
  return output

def ask(question,db_path=DEFAULT_DB,model=None,observer=None):
 return Workflow(db_path,model,observer).run(question)
