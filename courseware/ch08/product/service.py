"""真实服务仅从环境取密钥。离线示例与真实请求共用循环及数据库。"""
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
        raise Stop("请检查 LLM_API_KEY 和模型设置")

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


EXAMPLE = "帧率为 25 fps 的数据集有几份，占全库多少？按下载量从高到低列出 ID 和下载量。"


def demo(request, cancelled):
    """单个离线演示，查询真实执行。模型替身只在显式示例模式使用。"""
    last = request["messages"][-1]
    if last["role"] == "user":
        sql = "SELECT id, downloads FROM datasets WHERE fps=25 ORDER BY downloads DESC, id"
        call = dict(id="example", type="function", function=dict(name="query", arguments=encode({"sql": sql})))
        choice = dict(finish_reason="tool_calls", message=dict(tool_calls=[call]))
    else:
        data = json.loads(last["content"])
        if data.get("unseen") != 0:
            raise Stop("示例数据不完整")
        n = data["total"]
        details = "\n".join(f"{i}. {name}  ·  {count:,} 次" for i, (name, count) in enumerate(data["rows"], 1))
        text = f"快照中有 {n} 份数据集的帧率为 25 fps，占全部 350 份的 {n/350:.2%}。\n按下载量从高到低排列如下。\n\n{details}"
        choice = dict(finish_reason="stop", message=dict(content=text))
    return dict(model=MODEL, choices=[choice])
