"""Append/update notifications preserve the full canonical trace for local viewers."""
import copy
import threading
import time

class Trace(list):
 def __init__(self, observer=None):
  super().__init__()
  self.observer=observer
  self.started=time.monotonic()
  self.lock=threading.RLock()
 def append(self, record):
  with self.lock:
   record.setdefault('trace_id','e'+str(len(self)+1))
   record.setdefault('at_seconds',round(time.monotonic()-self.started,3))
   record.setdefault('state','running' if record.get('type')=='model' else 'done')
   super().append(record)
   self.changed(record)
 def changed(self, record):
  with self.lock:
   if self.observer: self.observer(copy.deepcopy(record))
