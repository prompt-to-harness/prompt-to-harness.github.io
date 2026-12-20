"""Bounded OpenAI-compatible transport, with no SDK and no secret logging."""
import json
import os
import re
import threading
import time
import urllib.error
import urllib.request

DEFAULT_MODEL = 'MiniMax-M4'


def default_effort(model):
 default = ''
 if model.lower() == DEFAULT_MODEL.lower(): default = 'high'
 elif model.lower().startswith('minimax-m3'): default = 'medium'
 return os.getenv('LLM_REASONING_EFFORT', default).strip()


class Halt(Exception): pass
class RateLimited(Halt): pass

class Model:
 parallel_safe = True
 def __init__(self, call_limit=None, total_seconds=None, settings=None, effort=None):
  self.settings = settings
  self.effort = effort
  self.limit = int(call_limit if call_limit is not None else os.getenv('LLM_CALL_LIMIT','48'))
  self.deadline = time.monotonic()+float(total_seconds if total_seconds is not None else os.getenv('REQUEST_TIMEOUT_SECONDS','300'))
  self.calls = 0
  self.locked = None
  self.trace = []
  # Batches may run in parallel: counters are locked, each thread keeps its own record.
  self.lock = threading.Lock()
  self.local = threading.local()
 def available(self):
  return not self.locked and self.calls<self.limit and time.monotonic()<self.deadline
 def call(self, stage, instruction, payload):
  base, key, model = self.settings or (os.getenv(n,'') for n in ('LLM_BASE_URL','LLM_API_KEY','LLM_MODEL'))
  if not all((base,key,model)): raise Halt('请设置 LLM_BASE_URL、LLM_API_KEY、LLM_MODEL')
  messages = [{'role':'system','content':instruction}, {'role':'user','content':json.dumps(payload,ensure_ascii=False)}]
  with self.lock:
   if not self.available():
    raise Halt(self.locked or ('call_budget_exhausted' if self.calls>=self.limit else 'request_timeout'))
   self.calls += 1
   record = {'type':'model','stage':stage,'input':messages,'model':model,'call':self.calls,'retry':False}
  self.local.record = record
  self.trace.append(record)
  start = time.monotonic()
  try:
   body={'model':model,'messages':messages,'temperature':0.1}
   effort=default_effort(model) if self.effort is None else self.effort
   if effort: body['reasoning_effort']=effort
   record['request_parameters']={k:v for k,v in body.items() if k!='messages'}
   request = urllib.request.Request(base.rstrip('/')+'/chat/completions', data=json.dumps(body).encode(), headers={'Content-Type':'application/json'})
   request.add_unredirected_header('Authorization', 'Bearer '+key)
   timeout = min(float(os.getenv('LLM_TIMEOUT_SECONDS','180')),self.deadline-start)
   with urllib.request.urlopen(request,timeout=max(.01,timeout)) as response:
    chunks=[];size=0
    while True:
     if time.monotonic()>self.deadline: raise Halt('request_timeout')
     chunk=response.read1(min(65536,8000001-size))
     if not chunk: break
     chunks.append(chunk);size+=len(chunk)
     if size>8000000: raise ValueError('模型响应超过资源上限')
    raw=b''.join(chunks)
   if time.monotonic()>self.deadline: raise Halt('request_timeout')
   if len(raw)>8000000: raise ValueError('模型响应超过资源上限')
   data = json.loads(raw)
   choice=data['choices'][0]
   content = choice['message']['content']
   record['reasoning_content']=choice['message'].get('reasoning_content')
   record['finish_reason']=choice.get('finish_reason')
   if choice.get('finish_reason')=='length': raise ValueError('模型输出达到长度上限，不能采用截断JSON')
   record['output'] = content
   record['usage'] = data.get('usage')
   content = re.sub(r'<think>.*?</think>','',content,flags=re.S).strip()
   content = re.sub(r'^```(?:json)?\s*|\s*```$','',content).strip()
   result = json.loads(content)
   if not isinstance(result,dict): raise ValueError('模型必须输出 JSON 对象')
   return result
  except urllib.error.HTTPError as exc:
   record['error'] = 'HTTP '+str(exc.code)
   if exc.code==402:
    self.locked = 'HTTP 402，模型服务要求付费，请检查账户余额或可用额度'
    raise Halt(self.locked) from exc
   if exc.code==429:
    self.locked = 'HTTP 429'
    raise RateLimited(self.locked) from exc
   raise ValueError(record['error']) from exc
  except (TimeoutError,OSError) as exc:
   record['error'] = type(exc).__name__
   raise ValueError('模型网络失败或超时：'+type(exc).__name__) from exc
  except Exception as exc:
   record['error'] = str(exc)
   raise
  finally:
   record['seconds'] = round(time.monotonic()-start,3)
   record['state'] = 'error' if record.get('error') else 'done'
   if hasattr(self.trace,'changed'): self.trace.changed(record)
