"""标准 OpenAI 兼容模型调用，仅从环境变量读取接口地址与密钥。"""
import http.client
import json
import os
import queue
import re
import threading
import time
from urllib.parse import urlparse

from database import Stop, encode

OUTPUT = 8192
TIMEOUT = 180
THINK_RE = re.compile(r"<(?:think|thinking|reasoning)\b[^>]*>.*?</(?:think|thinking|reasoning)>", re.S | re.I)
DEFAULT_BASE_URL = "https://api.minimaxi.com/v1"


def public_message(choice, *, strict=False):
    reason = choice.get("finish_reason")
    if reason == "length":
        raise Stop("输出被截断")
    if reason not in ("stop", "tool_calls"):
        raise Stop("服务没有正常结束")
    message = choice["message"]
    if message.get("role", "assistant") != "assistant" or message.get("function_call"):
        raise Stop("回复格式异常")
    text = message.get("content") or ""
    if not isinstance(text, str):
        raise Stop("无法分离公开正文")
    if not strict:
        text = THINK_RE.sub("", text)
    if re.search(r"</?(?:think|thinking|reasoning)\b", text, re.I):
        raise Stop("无法分离公开正文")
    calls = []
    for call in message.get("tool_calls") or []:
        fn = call["function"]
        if call.get("type") != "function" or fn["name"] != "query":
            raise Stop("工具未获授权")
        if not isinstance(call["id"], str) or not call["id"] or not isinstance(fn["arguments"], str):
            raise Stop("工具调用格式异常")
        calls.append({"id": call["id"], "type": "function",
                      "function": {"name": "query", "arguments": fn["arguments"]}})
    if re.search(r"</?(?:think|thinking|reasoning)\b", encode(calls), re.I):
        raise Stop("工具消息含不可展示内容")
    reply = {"role": "assistant", "content": text}
    if calls:
        if len({c["id"] for c in calls}) != len(calls):
            raise Stop("工具调用标识重复")
        reply["tool_calls"] = calls
    elif reason != "stop" or not text.strip():
        raise Stop("没有可交付的公开正文")
    return reply


def checked_reply(response, model, emit, turn, elapsed, cancelled, *, strict=False):
    """先核对模型和用量，再将可公开的回复交给循环与页面。"""
    if not isinstance(response, dict):
        raise Stop("回复格式异常")
    actual_model = response.get("model") or ""
    if actual_model != model:
        if strict:
            raise Stop("响应模型不符")
        raise Stop(f"响应模型不符（期望 {model}，实际 {actual_model}）")
    usage = response.get("usage")
    if usage is not None:
        if not isinstance(usage, dict):
            raise Stop("用量异常")
        p, c, t = (usage.get(key) for key in ("prompt_tokens", "completion_tokens", "total_tokens"))
        if not all(type(x) is int and x >= 0 for x in (p, c, t)) or p + c != t or c > OUTPUT:
            raise Stop("用量异常")
        emit("usage", turn=turn, model=model, input=p, output=c, seconds=round(elapsed, 3))
    if cancelled():
        raise Stop("已取消")
    choices = response.get("choices")
    if not isinstance(choices, list) or len(choices) != 1:
        raise Stop("响应选项异常")
    choice = choices[0]
    try:
        reply = public_message(choice, strict=strict)
    except (AttributeError, KeyError, TypeError):
        raise Stop("回复格式异常") from None
    emit("reply", turn=turn, body=reply, reason=choice["finish_reason"])
    return reply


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
