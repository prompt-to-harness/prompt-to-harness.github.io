"""真实模型服务调用，仅从环境变量读取 API Key。"""
import http.client
import json
import os
import queue
import re
import threading
import time

from agent import MODEL, TIMEOUT
from snapshot import Stop, encode


def live(key):
    if not re.fullmatch(r"[!-~]{12,1000}", key) or os.getenv("LLM_MODEL", MODEL) != MODEL:
        raise Stop("请检查 MINIMAX_API_KEY（或 LLM_API_KEY）和模型设置")

    def ask(request, cancelled):
        body = encode(request).encode()
        if key.encode() in body:
            raise Stop("请求含敏感内容")
        deadline = time.monotonic() + TIMEOUT
        result = queue.Queue()
        conn = http.client.HTTPSConnection("api.minimaxi.com", timeout=TIMEOUT)

        def send():
            try:
                conn.connect()
                if cancelled() or time.monotonic() >= deadline:
                    return
                conn.request("POST", "/v1/chat/completions", body,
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
