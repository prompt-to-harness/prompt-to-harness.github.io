"""单机本地网页，回放只读最近一问的公开事件。"""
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
from agent import run
from service import EXAMPLE, demo, live
from snapshot import Stop, catalog, encode

STATIC = {"/": ("index.html", "text/html"), "/app.js": ("app.js", "text/javascript"),
          "/style.css": ("style.css", "text/css")}


class Session:
    def __init__(self, ask, mode, once=False):
        self.ask, self.mode, self.once = ask, mode, once
        self.lock, self.cancel = threading.Lock(), threading.Event()
        self.events, self.question, self.running = [], "", False
        self.note = ""

    def start(self, question):
        with self.lock:
            if self.running or (self.once and self.question) or self.mode == "replay":
                return False
            if self.mode == "demo" and question != EXAMPLE:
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
            return dict(mode=self.mode, running=self.running, question=self.question, note=self.note,
                        example=EXAMPLE if self.mode == "demo" else "", events=self.events.copy(),
                        locked=self.mode == "replay" or bool(self.once and self.question))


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


def resolve_db(explicit=None):
    if explicit:
        path = explicit.expanduser().resolve()
        if not path.is_file():
            raise Stop(f"找不到数据库：{path}")
        return path
    local = snapshot.FILE
    if local.is_file():
        return local
    parents = Path(__file__).resolve().parents
    if len(parents) >= 3:
        ch_root = parents[2]
        ch07_db = ch_root / "ch07" / "product" / "data" / "lerobot.db"
        if ch07_db.is_file():
            return ch07_db
        ch07_gz = ch_root / "ch07" / "materials" / "dataset" / "lerobot.db.gz"
        if ch07_gz.is_file():
            local.parent.mkdir(parents=True, exist_ok=True)
            tmp = local.with_suffix(".db.tmp")
            print("正在从第 7 课随附快照解压只读数据库...", flush=True)
            try:
                with gzip.open(ch07_gz, "rb") as src, tmp.open("wb") as dst:
                    shutil.copyfileobj(src, dst)
                tmp.replace(local)
            except BaseException:
                tmp.unlink(missing_ok=True)
                raise
            return local
    raise Stop(f"找不到数据库：{local}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--live", action="store_true")
    mode.add_argument("--replay", type=Path)
    parser.add_argument("--once", action="store_true")
    parser.add_argument("--db", type=Path, help="指定已有只读快照 lerobot.db")
    parser.add_argument("--port", type=int, default=8769)
    args = parser.parse_args()
    key = os.environ.pop("LLM_API_KEY", "") if args.live else ""
    try:
        snapshot.FILE = resolve_db(args.db)
        if args.replay:
            log = json.loads(args.replay.read_bytes())
            session = Session(None, "replay")
            session.question, session.events = log["question"], log["events"]
            session.note = log.get("note", "")
        elif args.live:
            session = Session(live(key), "live", args.once)
        else:
            session = Session(demo, "demo")
        with serve(session, args.port, key) as server:
            print(f"http://127.0.0.1:{server.server_port}/  {session.mode}", flush=True)
            server.serve_forever()
    except Stop as e:
        raise SystemExit(str(e)) from None
    except KeyboardInterrupt:
        session.cancel.set()
