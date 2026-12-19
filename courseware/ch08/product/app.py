"""单机本地网页服务：接收提问，驱动 Agent 循环并实时展示运行轨迹。"""
import argparse
import gzip
import json
import os
import shutil
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

import snapshot
from agent import EFFORT, MODEL, run
from service import live
from snapshot import Stop, catalog, encode

STATIC = {"/": ("index.html", "text/html"), "/app.js": ("app.js", "text/javascript"),
          "/style.css": ("style.css", "text/css")}


class Session:
    def __init__(self, ask):
        self.ask = ask
        self.lock, self.cancel = threading.Lock(), threading.Event()
        self.events, self.question, self.running = [], "", False

    def start(self, question):
        with self.lock:
            if self.running:
                return False
            self.events, self.question, self.running = [], question, True
            self.cancel.clear()
            start = time.monotonic()

            def emit(kind, **fields):
                with self.lock:
                    self.events.append(dict(kind=kind, elapsed=round(time.monotonic()-start, 3), **fields))

            def work():
                try:
                    run(question, self.ask, emit, self.cancel.is_set)
                finally:
                    with self.lock:
                        self.running = False

            threading.Thread(target=work, daemon=True).start()
            return True

    def state(self):
        with self.lock:
            model = os.getenv("LLM_MODEL") or MODEL
            effort = os.getenv("LLM_REASONING_EFFORT", EFFORT).strip()
            return dict(model=model, effort=effort, running=self.running, question=self.question, events=self.events.copy())


def serve(session, port, key=""):
    items = catalog()

    class Page(BaseHTTPRequestHandler):
        def log_message(self, *args):
            pass

        def send(self, obj, mime="application/json"):
            data = obj if isinstance(obj, bytes) else encode(obj).encode()
            self.send_response(200)
            self.send_header("Content-Type", mime + "; charset=utf-8")
            self.send_header("Content-Length", str(len(data)))
            self.send_header("Cache-Control", "no-store")
            self.send_header("X-Content-Type-Options", "nosniff")
            self.send_header("Referrer-Policy", "no-referrer")
            self.send_header("Content-Security-Policy", "default-src 'self'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'; form-action 'none'")
            self.end_headers()
            self.wfile.write(data)

        def valid(self):
            return self.headers.get("Host") == f"127.0.0.1:{self.server.server_port}"

        def do_GET(self):
            if not self.valid():
                return self.send_error(403)
            if self.path == "/state":
                return self.send(session.state())
            if self.path == "/catalog":
                return self.send(items)
            if self.path not in STATIC:
                return self.send_error(404)
            name, mime = STATIC[self.path]
            self.send(Path(__file__).with_name(name).read_bytes(), mime)

        def do_POST(self):
            if (not self.valid() or self.headers.get("Origin") != "http://" + self.headers["Host"]
                    or self.headers.get("Content-Type") != "application/json"):
                return self.send_error(403)
            if self.path == "/cancel":
                session.cancel.set()
                return self.send({})
            try:
                n = int(self.headers.get("Content-Length", "0"))
                if self.path != "/ask" or not 0 < n <= 8192:
                    raise ValueError
                q = json.loads(self.rfile.read(n))["question"].strip()
                if not q or len(q.encode()) > 6000 or (key and key in q):
                    raise ValueError
            except (ValueError, KeyError, AttributeError, TypeError):
                return self.send_error(400)
            if not session.start(q):
                return self.send_error(409)
            self.send({})

    return ThreadingHTTPServer(("127.0.0.1", port), Page)


def ensure_db():
    if snapshot.FILE.is_file():
        return
    if not snapshot.ARCHIVE.is_file():
        raise Stop(f"找不到数据库压缩包：{snapshot.ARCHIVE}")
    snapshot.FILE.parent.mkdir(parents=True, exist_ok=True)
    tmp = snapshot.FILE.with_suffix(".db.tmp")
    print(f"正在解压第 7 课只读快照至 {snapshot.FILE}...", flush=True)
    try:
        with gzip.open(snapshot.ARCHIVE, "rb") as src, tmp.open("wb") as dst:
            shutil.copyfileobj(src, dst)
        tmp.replace(snapshot.FILE)
    except BaseException:
        tmp.unlink(missing_ok=True)
        raise


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8865, help="本机服务端口（默认 8865）")
    args = parser.parse_args()
    key = (os.environ.pop("LLM_API_KEY", "") or os.environ.pop("MINIMAX_API_KEY", "")
           or os.environ.pop("KIMI_API_KEY", ""))
    session = None
    try:
        ensure_db()
        session = Session(live(key))
        with serve(session, args.port, key) as server:
            print(f"http://127.0.0.1:{server.server_port}/  {os.getenv('LLM_MODEL') or MODEL}", flush=True)
            server.serve_forever()
    except Stop as e:
        raise SystemExit(str(e)) from None
    except KeyboardInterrupt:
        if session:
            session.cancel.set()
