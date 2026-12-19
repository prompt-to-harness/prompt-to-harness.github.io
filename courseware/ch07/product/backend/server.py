#!/usr/bin/env python3
"""Loopback-only local web server. One active request avoids accidental model storms."""
import argparse
import copy
import json
import os
import shlex
import sqlite3
import re
import secrets
import threading
import time
import urllib.parse
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from model import DEFAULT_MODEL, Model, default_effort
from workflow import ask, DEFAULT_DB

STATIC=Path(__file__).parent/'static'
MODEL_ENV = ('LLM_BASE_URL', 'LLM_API_KEY', 'LLM_MODEL')
DEFAULT_BASE_URL = 'https://api.minimaxi.com/v1'


def parse_model_settings(payload):
    base, key, model = [
        value.strip() if isinstance(value, str) else ''
        for value in (payload.get('base_url'), payload.get('api_key'), payload.get('model'))
    ]
    if not re.fullmatch(r'[!-~]{1,4096}', key):
        raise ValueError('请输入有效的 API Key')
    if not model or len(model) > 256 or any(character.isspace() for character in model):
        raise ValueError('请输入服务商提供的模型名称')
    try:
        address = urllib.parse.urlsplit(base)
        address.port  # Reject invalid port numbers before accepting the address.
    except ValueError:
        raise ValueError('请输入有效的 Base URL') from None
    local_model = address.scheme == 'http' and address.hostname in {'127.0.0.1', 'localhost', '::1'}
    if (not address.hostname or (address.scheme != 'https' and not local_model)
            or not re.fullmatch(r'[!-~]{1,2048}', base)
            or address.username is not None or '?' in base or '#' in base
            or address.path.rstrip('/').endswith('/chat/completions')):
        raise ValueError('请输入服务商的 HTTPS Base URL，末尾无需填写 /chat/completions')
    effort = payload.get('effort', default_effort(model))
    if not isinstance(effort, str) or len(effort) > 64:
        raise ValueError('请输入有效的推理档位')
    return base.rstrip('/'), key, model, effort.strip()


class Server(ThreadingHTTPServer):
 def __init__(self,address,db,site=None):
  super().__init__(address,Handler)
  self.static=Path(site).resolve() if site else STATIC
  self.db=db; self.jobs={}; self.lock=threading.Lock(); self.busy=False
  base, key, model = (os.environ.get(name, '') for name in MODEL_ENV)
  model = model or DEFAULT_MODEL
  self.model_settings = base, key, model, default_effort(model)
  self.token=secrets.token_urlsafe(32)
  self.records_dir=self.static/'.requests'
  self.records_dir.mkdir(exist_ok=True)
 def snapshot_count(self):
  with sqlite3.connect(Path(self.db).resolve().as_uri()+'?mode=ro',uri=True) as db:
   return db.execute('SELECT COUNT(*) FROM datasets').fetchone()[0]
 def launch(self,job,question,settings):
  journal=self.records_dir/(job+'.jsonl')
  journal.write_text(json.dumps({'question':question,'started_at':time.time()},ensure_ascii=False)+'\n')
  def observe(record):
   with self.lock:
    self.jobs[job]['events'].append(record)
   try:
    with journal.open('a') as out: out.write(json.dumps(record,ensure_ascii=False)+'\n')
   except OSError: pass
  try: result=ask(question,self.db,model=Model(settings=settings[:3], effort=settings[3]),observer=observe)
  except Exception as exc: result={'error':str(exc),'items':[]}
  with self.lock:
   self.jobs[job].update(status='done',result=result)
   self.busy=False
  try: (self.records_dir/(job+'.json')).write_text(json.dumps(result,ensure_ascii=False))
  except OSError: pass
class Handler(BaseHTTPRequestHandler):
 def log_message(self,*args): pass
 def send(self,code,data,content_type='application/json; charset=utf-8'):
  raw=data if isinstance(data,bytes) else json.dumps(data,ensure_ascii=False).encode()
  self.send_response(code); self.send_header('Content-Type',content_type)
  self.send_header('Content-Length',str(len(raw)))
  self.send_header('Cache-Control','no-store')
  self.send_header('X-Content-Type-Options','nosniff')
  self.send_header('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'")
  self.end_headers(); self.wfile.write(raw)
 def trusted(self):
  host=self.headers.get('Host','')
  return host in {f'127.0.0.1:{self.server.server_port}',f'localhost:{self.server.server_port}'}
 def do_GET(self):
  if not self.trusted(): return self.send(403,{'error':'仅允许本地访问'})
  path=urllib.parse.urlsplit(self.path).path
  if path=='/api/config':
   base, key, model, effort = self.server.model_settings
   return self.send(200, {
    'configured': bool(base and key and model), 'base_url': base or DEFAULT_BASE_URL,
    'model': model, 'effort': effort, 'workflow': 'direct-v1',
    'snapshot_datasets': self.server.snapshot_count(),
   })
  if path=='/api/session': return self.send(200,{'token':self.server.token})
  if path.startswith('/api/jobs/'):
   if self.headers.get('X-Session-Token')!=self.server.token: return self.send(403,{'error':'会话校验失败'})
   job=path.rsplit('/',1)[-1]
   if not re.fullmatch(r'[A-Za-z0-9_-]{10,80}',job): return self.send(400,{'error':'无效请求编号'})
   try: after=max(0,int(urllib.parse.parse_qs(urllib.parse.urlsplit(self.path).query).get('after',['0'])[0]))
   except ValueError: return self.send(400,{'error':'无效记录游标'})
   with self.server.lock:
    value=self.server.jobs.get(job)
    if value is None and (self.server.records_dir/(job+'.json')).is_file():
     result=json.loads((self.server.records_dir/(job+'.json')).read_text())
     value={'status':'done','result':result,'events':[]}
    if value is None and (self.server.records_dir/(job+'.jsonl')).is_file():
     saved=[json.loads(line) for line in (self.server.records_dir/(job+'.jsonl')).read_text().splitlines()]
     value={'status':'done','events':saved[1:],'result':{'error':'服务已重启，上次请求中断；原始执行记录已保留。','items':[],'trace':saved[1:]}}
    record=copy.deepcopy(dict(value,events=value['events'][after:],cursor=len(value['events']))) if value else None
   return self.send(200 if record else 404,record or {'error':'记录不存在或已过期'})
  files={'/product.css':('product.css','text/css; charset=utf-8'),'/live.js':('live.js','text/javascript; charset=utf-8'),'/integration.css':('integration.css','text/css; charset=utf-8'),'/workflow-panel.js':('workflow-panel.js','text/javascript; charset=utf-8'),'/workflow-panel.css':('workflow-panel.css','text/css; charset=utf-8'),'/':('index.html','text/html; charset=utf-8'),'/app.js':('app.js','text/javascript; charset=utf-8'),'/style.css':('style.css','text/css; charset=utf-8')}
  if path not in files: return self.send(404,{'error':'不存在'})
  name,typ=files[path]
  root=STATIC if name.startswith('workflow-panel.') else self.server.static
  if not (root/name).is_file(): return self.send(404,{'error':'资源不存在'})
  return self.send(200,(root/name).read_bytes(),typ)
 def do_POST(self):
  origin = self.headers.get('Origin')
  if (not self.trusted() or self.headers.get('X-Session-Token') != self.server.token
      or (origin is not None and origin != 'http://' + self.headers['Host'])):
   return self.send(403, {'error': '会话校验失败'})
  if self.path not in {'/api/ask', '/api/config'}: return self.send(404,{'error':'不存在'})
  try:
   size=int(self.headers.get('Content-Length','0'))
   if not 0<size<=16000: return self.send(413,{'error':'请求过长或缺少内容'})
   payload = json.loads(self.rfile.read(size))
   if not isinstance(payload, dict):
    raise ValueError
  except ValueError: return self.send(400,{'error':'JSON 不合法'})
  if self.path == '/api/config':
   try:
    settings = parse_model_settings(payload)
   except ValueError as exc:
    return self.send(400, {'error': str(exc)})
   with self.server.lock:
    self.server.model_settings = settings
   return self.send(200, {'configured': True, 'base_url': settings[0], 'model': settings[2], 'effort': settings[3]})
  question = payload.get('question')
  if not isinstance(question,str) or not question.strip() or len(question)>4000:
   return self.send(400,{'error':'请输入 1–4000 字的问题'})
  with self.server.lock:
   settings = self.server.model_settings
   if not all(settings[:3]): return self.send(409, {'error': '请先配置模型 API Key'})
   if self.server.busy: return self.send(409,{'error':'正在处理一个问题，请等待完成'})
   # Retain at most eight results, in local process memory only.
   while len(self.server.jobs)>=8: self.server.jobs.pop(next(iter(self.server.jobs)))
   self.server.busy=True
   job=secrets.token_urlsafe(18)
   self.server.jobs[job]={'status':'processing','created':time.monotonic(),'events':[]}
  threading.Thread(target=self.server.launch,args=(job,question.strip(),settings),daemon=True).start()
  return self.send(202,{'job_id':job})
def load_environment(path):
 allowed={'LLM_BASE_URL','LLM_API_KEY','LLM_MODEL','MINIMAX_API_KEY','LLM_TIMEOUT_SECONDS','REQUEST_TIMEOUT_SECONDS','LLM_CALL_LIMIT','TASK_BATCH_SIZE','SUMMARY_TEXT_LIMIT','LLM_REASONING_EFFORT'}
 for line in Path(path).read_text().splitlines():
  line=line.strip()
  if not line or line.startswith('#'): continue
  key,sep,value=line.removeprefix('export ').partition('=')
  if not sep or key.strip() not in allowed: continue
  parts=shlex.split(value,comments=True)
  if len(parts)!=1: raise ValueError('环境文件中的值需要用引号包裹或保持为单个值')
  os.environ.setdefault(key.strip(),parts[0])
 if os.getenv('MINIMAX_API_KEY'):
  os.environ.setdefault('LLM_API_KEY',os.environ['MINIMAX_API_KEY'])
  os.environ.setdefault('LLM_BASE_URL','https://api.minimaxi.com/v1')
  os.environ.setdefault('LLM_MODEL',DEFAULT_MODEL)

if __name__=='__main__':
 parser = argparse.ArgumentParser()
 parser.add_argument('--port', type=int, default=8767)
 parser.add_argument('--db', default=str(DEFAULT_DB))
 parser.add_argument('--site', help='指定已有产品前端目录')
 parser.add_argument('--env-file', help='显式读取本地环境文件，密钥仅存进程环境')
 parser.add_argument('--open', action='store_true', help='启动后打开本机网页')
 args = parser.parse_args()
 if args.env_file: load_environment(args.env_file)
 server=Server(('127.0.0.1',args.port),args.db,args.site)
 url = f'http://127.0.0.1:{server.server_port}/'
 print(f'打开 {url} （Ctrl+C 停止）', flush=True)
 if args.open:
  threading.Thread(target=webbrowser.open, args=(url,), daemon=True).start()
 try: server.serve_forever()
 except KeyboardInterrupt: pass
 finally: server.server_close()
