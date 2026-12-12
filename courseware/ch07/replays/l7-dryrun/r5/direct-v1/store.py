"""Read-only snapshot and bounded SQL execution; only trusted code writes evidence."""
import collections
import json
import re
import sqlite3
import time
from pathlib import Path

SCHEMA = {
 'datasets': ['id','author','license','downloads','likes','last_modified','robot_type','fps','total_episodes','total_frames','codebase_version','n_cameras','tags','n_tasks','n_task_texts'],
 'cameras': ['dataset_id','camera'], 'tasks': ['dataset_id','task'],
 'task_match': ['text_id','intent_id','judgment','reason'],
 'task_sources': ['text_id','dataset_id'], 'task_texts': ['text_id','task'],
 'value_match': ['criterion_id','field','value','judgment','label','reason']}
# Fields whose raw values the model judges one by one at ② (D16); others are queried by value.
JUDGED_FIELDS = {'datasets.robot_type':('datasets','robot_type','id'),'cameras.camera':('cameras','camera','dataset_id')}
ACTIONS = {sqlite3.SQLITE_READ:'读取',sqlite3.SQLITE_FUNCTION:'调用函数',sqlite3.SQLITE_PRAGMA:'PRAGMA',sqlite3.SQLITE_ATTACH:'ATTACH',sqlite3.SQLITE_INSERT:'写入',sqlite3.SQLITE_UPDATE:'更新',sqlite3.SQLITE_DELETE:'删除'}
FUNCTIONS = set('count sum avg min max total round abs coalesce ifnull nullif lower upper trim ltrim rtrim length substr substring replace instr like glob typeof cast printf json_group_array group_concat row_number rank dense_rank percent_rank cume_dist ntile lag lead first_value last_value nth_value date datetime julianday strftime unixepoch iif'.split())

class Store:
 def __init__(self, path, timeout=10, row_limit=200000, byte_limit=32000000):
  self.db = sqlite3.connect(Path(path).resolve().as_uri()+'?mode=ro', uri=True, cached_statements=0)
  self.db.row_factory = sqlite3.Row
  self.timeout, self.row_limit, self.byte_limit = timeout, row_limit, byte_limit
  self.db.executescript('''CREATE TEMP TABLE task_match(text_id TEXT,intent_id TEXT,judgment TEXT,reason TEXT,PRIMARY KEY(text_id,intent_id));
  CREATE TEMP TABLE task_sources(text_id TEXT,dataset_id TEXT,PRIMARY KEY(text_id,dataset_id));
  CREATE TEMP TABLE task_texts(text_id TEXT PRIMARY KEY,task TEXT);
  CREATE TEMP TABLE value_match(criterion_id TEXT,field TEXT,value TEXT,judgment TEXT,label TEXT,reason TEXT);''')
  self.ids = {r[0] for r in self.db.execute('SELECT id FROM datasets')}
  # Names that are real tables; any other name a query reads is one of its own CTEs or subqueries.
  self.real_tables = {r[0] for r in self.db.execute("SELECT name FROM sqlite_master UNION SELECT name FROM sqlite_temp_master")}|{'sqlite_master','sqlite_temp_master','sqlite_schema','sqlite_temp_schema'}
  self.denied = None
 def close(self): self.db.close()
 def authorize(self, action, a, b, database, trigger):
  if action == sqlite3.SQLITE_SELECT: return sqlite3.SQLITE_OK
  if action == sqlite3.SQLITE_READ and a not in self.real_tables: return sqlite3.SQLITE_OK  # the query's own CTE
  if action == sqlite3.SQLITE_READ and a in SCHEMA and (b in SCHEMA[a] or b == ''):
   return sqlite3.SQLITE_OK
  if action == sqlite3.SQLITE_FUNCTION and (b or '').lower() in FUNCTIONS: return sqlite3.SQLITE_OK
  if action == sqlite3.SQLITE_RECURSIVE: return sqlite3.SQLITE_OK
  return self.deny(action, a, b)
 def deny(self, action, a, b):
  what = ACTIONS.get(action, '操作 '+str(action))
  self.denied = what+' '+('.'.join(x for x in (a, b) if x) or '')
  return sqlite3.SQLITE_DENY
 def query(self, sql, allowed_tables=None):
  if not isinstance(sql, str) or not re.match(r'^\s*(SELECT|WITH)\b', sql, re.I):
   raise ValueError('只允许单条 SELECT / WITH 查询')
  deadline = time.monotonic()+self.timeout
  rows, size = [], 0
  def authorize(*args):
   if args[0]==sqlite3.SQLITE_READ and allowed_tables is not None and args[1] in self.real_tables and args[1] not in allowed_tables: return self.deny(*args[:3])
   return self.authorize(*args)
  self.db.set_authorizer(authorize)
  self.db.set_progress_handler(lambda: int(time.monotonic()>deadline), 1000)
  try:
   self.denied = None
   try:
    cur = self.db.execute(sql)
   except sqlite3.Warning as exc:
    raise ValueError('只允许单条 SQL') from exc
   except sqlite3.DatabaseError as exc:
    if self.denied:
     tables = sorted(allowed_tables) if allowed_tables is not None else sorted(SCHEMA)
     raise ValueError(f'权限检查拒绝了{self.denied}；只能读取这些表及其列：{tables}，函数限允许列表') from exc
    raise
   names = [c[0] for c in cur.description]
   self.last_columns = names
   if len(names) != len(set(names)): raise ValueError('结果列名重复，请使用别名')
   for row in cur:
    if time.monotonic()>deadline: raise ValueError('SQL 取数超时')
    item = dict(row)
    size += len(json.dumps(item, ensure_ascii=False).encode())
    if len(rows)>=self.row_limit or size>self.byte_limit: raise ValueError('SQL 结果超过资源上限；未采用截断结果')
    rows.append(item)
   return rows
  finally:
   # Python 3.9.6 on this host does not clear callbacks with None.
   self.db.set_authorizer(lambda *args: sqlite3.SQLITE_OK)
   self.db.set_progress_handler(None, 0)
 def context(self):
  enums = {}
  for table, field in [('datasets','robot_type'),('cameras','camera'),('datasets','license'),('datasets','codebase_version'),('datasets','fps')]:
   identity = 'id' if table=='datasets' else 'dataset_id'
   enums[table+'.'+field] = [dict(r) for r in self.db.execute(f'SELECT {field} AS value,COUNT(DISTINCT {identity}) AS datasets FROM {table} GROUP BY {field}')]
  return {'schema':SCHEMA,'snapshot_datasets':len(self.ids),'enums':enums,
   'field_meanings': {'id':'Hugging Face 作者/名字','robot_type':'原始型号，可能空缺或 unknown','fps':'帧/秒','total_episodes':'录制段数','total_frames':'帧数','n_tasks':'上游任务文件的记录条数','n_task_texts':'其中文字不同的任务描述数','n_cameras':'摄像头数','last_modified':'YYYY-MM-DD','codebase_version':'LeRobot 数据格式版本','tags':'逗号分隔，可能是脏数据','downloads':'下载量','likes':'点赞数','tasks.task':'英文任务自由文本，一行是上游任务文件的一条记录，同一数据集里文字可能重复；不代表 episode 数'}}
 def add_text(self, text_id, text, ids):
  self.db.execute('INSERT OR IGNORE INTO task_texts VALUES (?,?)',(text_id,text))
  self.db.executemany('INSERT OR IGNORE INTO task_sources VALUES (?,?)', [(text_id,i) for i in ids])
 def add_values(self, rows):
  self.db.executemany('INSERT INTO value_match VALUES (?,?,?,?,?,?)',[(r['criterion_id'],r['field'],r['value'],r['judgment'],r.get('label'),r['reason']) for r in rows])
 def value_catalog(self, field, examples=3):
  """Every raw value of a judged field with its dataset count and a few dataset names as hints."""
  table, column, identity = JUDGED_FIELDS[field]
  rows = self.db.execute(f'SELECT {column} AS value,COUNT(DISTINCT {identity}) AS datasets,GROUP_CONCAT(DISTINCT {identity}) AS ids FROM {table} GROUP BY {column} ORDER BY {column}')
  return [{'value':r['value'],'datasets':r['datasets'],'examples':sorted((r['ids'] or '').split(','))[:examples]} for r in rows]
 def datasets_with(self, field, values):
  table, column, identity = JUDGED_FIELDS[field]
  known = [v for v in values if v is not None]
  where = ' OR '.join(([f'{column} IN ({",".join("?"*len(known))})'] if known else [])+([f'{column} IS NULL'] if None in values else []))
  if not where: return 0
  return self.db.execute(f'SELECT COUNT(DISTINCT {identity}) FROM {table} WHERE {where}',known).fetchone()[0]
 def add_judgments(self, judgments):
  self.db.executemany('INSERT OR REPLACE INTO task_match VALUES (?,?,?,?)',[(j['text_id'],j['intent_id'],j['judgment'],j['reason']) for j in judgments])
 def texts(self, ids, terms=None):
  # Stream full scope, group duplicates in Python. No candidate truncation.
  allowed = set(ids)
  # One alternation instead of one regex per term: same matches, about 10x faster on the full table.
  pattern = re.compile(r'(?<!\w)(?:'+'|'.join(re.escape(t) for t in sorted(set(terms),key=len,reverse=True))+r')(?!\w)', re.I) if terms else None
  grouped = {}
  deadline = time.monotonic()+self.timeout
  for row in self.db.execute('SELECT dataset_id,task FROM tasks'):
   if time.monotonic()>deadline: raise ValueError('任务召回超过 SQL 时限，召回未完成')
   if row[0] not in allowed or not isinstance(row[1],str): continue
   if pattern and not pattern.search(row[1]): continue
   entry = grouped.setdefault(row[1], {'task':row[1],'frequency':0,'dataset_ids':set()})
   entry['frequency'] += 1
   entry['dataset_ids'].add(row[0])
   if len(grouped)>self.row_limit: raise ValueError('任务候选超过资源上限，召回未完成')
  result = []
  size = 0
  for v in grouped.values():
   v['dataset_ids'] = sorted(v['dataset_ids'])
   size += len(json.dumps(v,ensure_ascii=False).encode())
   if size>self.byte_limit: raise ValueError('任务候选超过字节上限，召回未完成')
   result.append(v)
  return sorted(result, key=lambda v:(-v['frequency'],v['task']))
 def display(self, ids):
  result = []
  for i in ids:
   r = self.db.execute('SELECT * FROM datasets WHERE id=?',(i,)).fetchone()
   if r:
    d = dict(r)
    d['cameras'] = sorted({r[0] for r in self.db.execute('SELECT camera FROM cameras WHERE dataset_id=?',(i,)) if r[0] is not None})
    d['license_class'] = license_class(d['license'])
    result.append(d)
  return result

# Second-round evidence (D18): read only for the few names a first pass could not decide, from the
# papers and features columns of the snapshot.
BLANK = {'','unknown'}
def blank(value): return value is None or str(value).strip().lower() in BLANK
def flat_names(names):
 if isinstance(names,dict): return [x for v in names.values() for x in flat_names(v)]
 if isinstance(names,list): return [x for v in names for x in (flat_names(v) if isinstance(v,(list,dict)) else [str(v)])]
 return []
def features(text, limit=40):
 """Action/state features of one dataset, names cut to the first `limit` per feature."""
 out = {}
 for key,v in json.loads(text or '{}').items():
  names = flat_names(v.get('names'))
  out[key] = {'shape':v.get('shape'),'names':names[:limit]+([f'…共 {len(names)} 个'] if len(names)>limit else [])}
 return out
def quotes_found(quotes, item):
 """Quotes that appear verbatim (ignoring case) in this item's evidence; code's check on a yes."""
 text = json.dumps(item,ensure_ascii=False).lower()
 return [q for q in quotes or [] if isinstance(q,str) and len(q.strip())>=2 and q.strip().lower() in text]

class Evidence:
 def __init__(self, path):
  self.db = sqlite3.connect(Path(path).resolve().as_uri()+'?mode=ro', uri=True, check_same_thread=False)
  self.db.row_factory = sqlite3.Row
  cols = {r[1] for r in self.db.execute('PRAGMA table_info(datasets)')}
  if not {'papers','features'} <= cols: raise ValueError(f'{path} 没有 papers、features 列，不能补充证据')
 def robots(self, values):
  """Per robot name: authors, tags, papers, and a few datasets with cameras and action/state names."""
  out = []
  for value in values:
   ds = self.db.execute('SELECT id,author,tags,papers,features FROM datasets WHERE robot_type=? ORDER BY downloads DESC,id',(value,)).fetchall()
   tags = collections.Counter(t for r in ds for t in (r['tags'] or '').split(',') if len(t.strip())>1)
   out.append({'value':value,'datasets':len(ds),
               'authors':dict(collections.Counter(r['author'] for r in ds).most_common(8)),
               'tags':dict(tags.most_common(25)),
               'papers':sorted({p for r in ds for p in (r['papers'] or '').split(',') if p}),
               'samples':[{'id':r['id'],'cameras':sorted({c[0] for c in self.db.execute('SELECT camera FROM cameras WHERE dataset_id=?',(r['id'],))}),'features':features(r['features'])} for r in ds[:4]]})
  return out
 def cameras(self, values):
  """Per camera name: the camera layouts it sits in, the robot names that use it, a few dataset names."""
  out = []
  for value in values:
   ds = [r[0] for r in self.db.execute('SELECT DISTINCT c.dataset_id FROM cameras c JOIN datasets d ON d.id=c.dataset_id WHERE c.camera=? ORDER BY d.downloads DESC,d.id',(value,))]
   layouts = collections.Counter(tuple(sorted({c[0] for c in self.db.execute('SELECT camera FROM cameras WHERE dataset_id=?',(d,))})) for d in ds)
   robots = collections.Counter(str(self.db.execute('SELECT robot_type FROM datasets WHERE id=?',(d,)).fetchone()[0]) for d in ds)
   keys = [r[0] for r in self.db.execute('SELECT feature_key FROM cameras WHERE camera=? GROUP BY feature_key ORDER BY COUNT(*) DESC LIMIT 4',(value,))]
   out.append({'value':value,'datasets':len(ds),'feature_keys':keys,'robot_types':dict(robots.most_common(6)),
               'layouts':[{'cameras':list(l),'datasets':n} for l,n in layouts.most_common(4)],'examples':ds[:4]})
  return out

# Exact full identifiers only; unknown or extra conditions require confirmation.
COMMERCIAL = {'mit','apache-2.0','bsd-2-clause','bsd-3-clause','isc','cc0-1.0','cc-by-4.0','cc-by-3.0','cc-by-sa-4.0','cc-by-sa-3.0','odc-by','odbl','unlicense','wtfpl','gpl-2.0','gpl-3.0','lgpl-2.1','lgpl-3.0','agpl-3.0','mpl-2.0'}
NONCOMMERCIAL = {'cc-by-nc-4.0','cc-by-nc-3.0','cc-by-nc-sa-4.0','cc-by-nc-sa-3.0','cc-by-nc-nd-4.0','cc-by-nc-nd-3.0'}
def license_class(value):
 v = (value or '').strip().lower()
 return '允许商用（仍须遵守许可条件）' if v in COMMERCIAL else '非商用' if v in NONCOMMERCIAL else '待确认'
