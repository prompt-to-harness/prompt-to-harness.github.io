"""第 8 课本机依赖。只监护本次启动的子进程，已有服务只探测。"""
import json
import os
import socket
import subprocess
import sys
import threading
import time
from http.client import HTTPConnection, HTTPException
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
HOST = "127.0.0.1"
PREVIEW = 8881
PRODUCT = ROOT / "courseware/ch07/product"
DB = PRODUCT / "data/lerobot.db"
COMMANDS = {
    7575: [ROOT / "tools/ch08-inspect.py"],
    8865: [ROOT / "courseware/ch08/product/app.py", "--version", "M4"],
    8866: [ROOT / "courseware/ch08/product/run.py", "M1", "--web"],
    8863: [PRODUCT / "backend/server.py", "--site", PRODUCT / "site", "--db", DB],
}
PATHS = {7575: "/ch08-health.json", 8865: "/state", 8866: "/state", 8863: "/api/config"}


def environment(port):
    env = os.environ.copy()
    # M1 的 Kimi 演示不能继承另一家模型服务的凭据，反向也一样。
    if port == 8866:
        env.pop("MINIMAX_API_KEY", None)
        env.pop("LLM_API_KEY", None)
        env.update(LLM_BASE_URL="https://api.moonshot.cn/v1", LLM_MODEL="kimi-k3.1-pro",
                   LLM_REASONING_EFFORT="high")
    else:
        env.pop("KIMI_API_KEY", None)
    return env


def listening(port):
    with socket.socket() as sock:
        sock.settimeout(0.3)
        return sock.connect_ex((HOST, port)) == 0


def probe(port):
    conn = HTTPConnection(HOST, port, timeout=1)
    try:
        conn.request("GET", PATHS[port])
        response = conn.getresponse()
        if response.status != 200:
            return {"ready": False}
        data = json.loads(response.read())
        if port == 7575:
            assets = data.get("missing_assets", [])
            return {"ready": data["registered"] > 0 and not data["missing"] and not assets,
                    "registered": data["registered"], "missing": data["missing"],
                    "missing_assets": assets}
        if port in (8865, 8866):
            return {"ready": "running" in data and "events" in data}
        return {"ready": data["workflow"] == "direct-v1" and data["snapshot_datasets"] > 0}
    except (OSError, HTTPException, ValueError, TypeError, KeyError):
        return {"ready": False}
    finally:
        conn.close()


def health():
    checks = {port: probe(port) for port in COMMANDS}
    return {"ready": all(check["ready"] for check in checks.values()), "services": checks}


class Companions:
    def __init__(self):
        python = ROOT / ".venv/bin/python"
        self.python = str(python) if python.is_file() else sys.executable
        self.children = {}
        self.retry = {}
        self.stop = threading.Event()
        self.starting = True
        self.worker = threading.Thread(target=self.watch, daemon=True)

    def ensure(self):
        for port, command in COMMANDS.items():
            child = self.children.get(port)
            if child and child.poll() is None:
                continue
            if time.monotonic() < self.retry.get(port, 0) or listening(port):
                continue
            # Agent 首次运行会从仓库快照解压共享库，Workflow 只读打开。
            if port in (8863, 8866) and not DB.is_file():
                continue
            self.retry[port] = time.monotonic() + 5
            try:
                self.children[port] = subprocess.Popen(
                    [self.python, "-B", "-u", *command, "--port", str(port)], cwd=ROOT,
                    stdin=subprocess.DEVNULL, env=environment(port),
                )
            except OSError as exc:
                print(f"第 8 课服务 {port} 启动失败 {exc}", file=sys.stderr, flush=True)

    def watch(self):
        deadline = time.monotonic() + 15
        while not self.stop.is_set():
            self.ensure()
            if self.starting:
                checks = health()["services"]
                if all(c["ready"] or "missing" in c for c in checks.values()) or time.monotonic() >= deadline:
                    self.starting = False
                    for port, check in checks.items():
                        if not check["ready"]:
                            print(f"第 8 课服务 {port} 未就绪 {check}", file=sys.stderr, flush=True)
            self.stop.wait(0.2 if self.starting else 2)

    def close(self):
        self.stop.set()
        self.worker.join()
        for child in self.children.values():
            if child.poll() is None:
                child.terminate()
        for child in self.children.values():
            try:
                child.wait(timeout=4)
            except subprocess.TimeoutExpired:
                child.kill()
                child.wait()
