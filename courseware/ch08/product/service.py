"""标准 OpenAI 兼容模型调用，仅从环境变量读取接口地址与密钥。"""
import http.client
import json
import os
import queue
import re
import threading
import time
from urllib.parse import urlparse

from agent import TIMEOUT
from snapshot import Stop, encode

DEFAULT_BASE_URL = "https://api.minimaxi.com/v1"


def live(key=None, base_url=None):
    key = key if key is not None else (
        os.getenv("LLM_API_KEY") or os.getenv("MINIMAX_API_KEY") or os.getenv("KIMI_API_KEY") or ""
    )
    if not re.fullmatch(r"[!-~]{12,1000}", key):
        raise Stop("请检查 API Key（LLM_API_KEY / MINIMAX_API_KEY / KIMI_API_KEY）")
    raw_url = (base_url or os.getenv("LLM_BASE_URL") or DEFAULT_BASE_URL).rstrip("/")
    if not raw_url.endswith("/chat/completions"):
        raw_url += "/chat/completions"
    parsed = urlparse(raw_url)
    if parsed.scheme not in ("https", "http") or not parsed.hostname:
        raise Stop("请检查 LLM_BASE_URL 配置")
    conn_cls = http.client.HTTPSConnection if parsed.scheme == "https" else http.client.HTTPConnection
    path = parsed.path + (f"?{parsed.query}" if parsed.query else "")

    def ask(request, cancelled):
        body = encode(request).encode()
        if key.encode() in body:
            raise Stop("请求含敏感内容")
        deadline = time.monotonic() + TIMEOUT
        result = queue.Queue()
        conn = conn_cls(parsed.hostname, parsed.port, timeout=TIMEOUT)

        def send():
            try:
                conn.connect()
                if cancelled() or time.monotonic() >= deadline:
                    return
                conn.request("POST", path, body,
                             {"Authorization": "Bearer " + key, "Content-Type": "application/json"})
                with conn.getresponse() as r:
                    if r.status != 200:
                        raise Stop(f"模型服务返回 HTTP {r.status}，计量待核")
                    response = json.loads(r.read(2**20))
                    if key in encode(response) or not isinstance(response.get("usage"), dict):
                        raise Stop("回执不安全或缺少用量")
                    result.put(response)
            except Stop as e:
                result.put(e)
            except TimeoutError:
                result.put(TimeoutError())
            except Exception:
                result.put(Stop("连接或回执异常，计量待核"))
            finally:
                conn.close()

        threading.Thread(target=send, daemon=True).start()
        while not cancelled() and time.monotonic() < deadline:
            try:
                item = result.get(timeout=0.1)
            except queue.Empty:
                continue
            if isinstance(item, Exception):
                raise item
            return item
        conn.close()
        if cancelled():
            raise Stop("已取消，已发请求的计量待核")
        raise TimeoutError()

    return ask
