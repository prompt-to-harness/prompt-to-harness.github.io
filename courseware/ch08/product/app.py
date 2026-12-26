"""单机本地网页服务：接收提问，驱动 Agent 循环并实时展示运行轨迹。"""
import argparse
import gzip
import json
import os
import shutil
import sqlite3 as db
import threading
import time
from contextlib import closing
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

import database
from agent import EFFORT, MODEL, run
from database import Stop, encode
from lerobot_config import parse_model_settings
from service import DEFAULT_BASE_URL, live

STATIC = {"/": ("index.html", "text/html"), "/app.js": ("app.js", "text/javascript"),
          "/style.css": ("style.css", "text/css")}


class Session:
    def __init__(self, key="", base_url=None, model=None, effort=None, *, runner=run):
        self.lock, self.cancel = threading.Lock(), threading.Event()
        self.events, self.question, self.running = [], "", False
        self.runner = runner
        self.key = key
        self.base_url = (base_url or os.getenv("LLM_BASE_URL") or DEFAULT_BASE_URL).strip()
        self.model = (model or os.getenv("LLM_MODEL") or MODEL).strip()
        self.effort = (os.getenv("LLM_REASONING_EFFORT", EFFORT) if effort is None else effort).strip()
        self.ask = live(self.key, self.base_url) if self.key else None

    def configure(self, payload):
        with self.lock:
            if self.running:
                raise Stop("查询进行中，请结束后再修改配置")
            base, key, model, effort = parse_model_settings(
                payload, current_base=self.base_url, current_key=self.key, default_effort=self.effort,
            )
            ask = live(key, base)
            self.base_url, self.key, self.model, self.effort, self.ask = base, key, model, effort, ask

    def start(self, question):
        with self.lock:
            if self.running or self.ask is None:
                return False
            ask_fn, model, effort = self.ask, self.model, self.effort
            self.events, self.question, self.running = [], question, True
            self.cancel.clear()
            start = time.monotonic()

            def emit(kind, **fields):
                with self.lock:
                    self.events.append(dict(kind=kind, elapsed=round(time.monotonic()-start, 3), **fields))

            def work():
                try:
                    self.runner(question, ask_fn, emit, self.cancel.is_set, model=model, reasoning_effort=effort)
                finally:
                    with self.lock:
                        self.running = False

            threading.Thread(target=work, daemon=True).start()
            return True

    def state(self):
        with self.lock:
            return dict(configured=self.ask is not None, model=self.model, effort=self.effort,
                        base_url=self.base_url, running=self.running, question=self.question,
                        events=self.events.copy())


def catalog():
    database.schema_info()
    with closing(database.open_db()) as conn:
        conn.row_factory = db.Row
        items = {}
        for row in conn.execute("SELECT id, robot_type, fps, n_cameras, codebase_version, license FROM datasets"):
            cameras = [r[0] for r in conn.execute(
                "SELECT DISTINCT camera FROM cameras WHERE dataset_id=? ORDER BY camera", (row["id"],))]
            items[row["id"]] = dict(row, cameras=cameras)
        return items


def serve(session, port):
    items = catalog()

    class Page(BaseHTTPRequestHandler):
        def log_message(self, *args):
            pass

        def send(self, obj, mime="application/json", code=200):
            data = obj if isinstance(obj, bytes) else encode(obj).encode()
            self.send_response(code)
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
                if not 0 < n <= 8192:
                    raise ValueError
                payload = json.loads(self.rfile.read(n))
            except (ValueError, TypeError):
                return self.send_error(400)
            if self.path == "/config":
                try:
                    session.configure(payload)
                except (Stop, ValueError) as e:
                    return self.send({"error": str(e)}, code=400)
                return self.send(session.state())
            try:
                if self.path != "/ask":
                    raise ValueError
                q = payload["question"].strip()
                if not q or len(q.encode()) > 6000 or (session.key and session.key in q):
                    raise ValueError
            except (ValueError, KeyError, AttributeError, TypeError):
                return self.send_error(400)
            if not session.start(q):
                return self.send_error(409)
            self.send({})

    return ThreadingHTTPServer(("127.0.0.1", port), Page)


def ensure_db():
    if database.FILE.is_file():
        return
    if not database.ARCHIVE.is_file():
        raise Stop(f"找不到数据库压缩包：{database.ARCHIVE}")
    database.FILE.parent.mkdir(parents=True, exist_ok=True)
    tmp = database.FILE.with_suffix(".db.tmp")
    print(f"正在解压第 7 课只读快照至 {database.FILE}...", flush=True)
    try:
        with gzip.open(database.ARCHIVE, "rb") as src, tmp.open("wb") as dst:
            shutil.copyfileobj(src, dst)
        tmp.replace(database.FILE)
    except BaseException:
        tmp.unlink(missing_ok=True)
        raise


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8865, help="本机服务端口（默认 8865）")
    parser.add_argument("--version", type=str.upper, choices=("M1", "M2", "M3", "M4"), default="M4",
                        help="运行版本：M1 / M2 / M3 / M4（默认 M4）")
    args = parser.parse_args()
    key = (os.environ.pop("LLM_API_KEY", "") or os.environ.pop("MINIMAX_API_KEY", "")
           or os.environ.pop("KIMI_API_KEY", ""))
    session = None
    try:
        ensure_db()
        runner = (lambda *inputs, **settings: run(*inputs, version=args.version, **settings))
        session = Session(key=key, runner=runner)
        with serve(session, args.port) as server:
            tag = session.model if session.ask else "未配置模型（可在网页右上角配置）"
            print(f"{args.version}  http://127.0.0.1:{server.server_port}/  {tag}", flush=True)
            server.serve_forever()
    except Stop as e:
        raise SystemExit(str(e)) from None
    except KeyboardInterrupt:
        if session:
            session.cancel.set()
