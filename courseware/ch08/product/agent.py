"""8.3 看 M1 的 run。8.4 分别改变末轮可选动作（M2）、错误反馈（M3）和证据组织（M4）。"""
import os
from time import monotonic

from context import FINAL_PROMPT, SYSTEM
from database import Stop, encode
from service import OUTPUT, TIMEOUT, checked_reply
import tools as m4_tools
import tools_m1 as m1_tools
import tools_m3 as m3_tools
# ── 1. 默认模型与轮数预算上限 ──
# MAX_TURNS 限制的是模型请求次数（不是 SQL 条数，一轮可并发提多条 SQL）。
MODEL = "MiniMax-M4"
EFFORT = "high"
MAX_TURNS = 6
REQUESTS = MAX_TURNS


# 2. 首轮的两条消息分别是 context.py 里的 SYSTEM 和用户原问。明细留在库里，按需查询。
# M1 选用 tools_m1，工具定义 tools.TOOL 在组装请求时单独传入，和这两条消息分开。
def run(question, ask, emit, cancelled=lambda: False, model=None, reasoning_effort=None,
        *, version="M4", strict=False):
    tools = {"M1": m1_tools, "M2": m1_tools, "M3": m3_tools, "M4": m4_tools}[version]
    target_model = (model or os.getenv("LLM_MODEL") or MODEL).strip()
    effort = (os.getenv("LLM_REASONING_EFFORT", EFFORT) if reasoning_effort is None else reasoning_effort).strip()
    messages = [{"role": "system", "content": SYSTEM}, {"role": "user", "content": question}]
    model_history = [msg.copy() for msg in messages]

    try:
        for turn in range(1, MAX_TURNS + 1):
            if cancelled():
                raise Stop("已取消")
            final = version != "M1" and turn == MAX_TURNS
            public_req = build_request(messages, tools.TOOL, final, target_model, effort)
            model_req = build_request(model_history, tools.TOOL, final, target_model, effort)
            reply, raw_msg = call_llm(public_req, model_req, ask, emit, turn, cancelled, strict=strict)
            messages.append(reply)

            # 退出路径 1：模型未提工具调用，直接交付最终回答
            if not reply.get("tool_calls"):
                emit("done", text=reply["content"])
                return
            # 退出路径 2：已达最大轮数仍提出查询，在执行前硬拦停
            if turn == MAX_TURNS:
                raise Stop("最终回答阶段不再执行查询" if final else "已到请求上限，未执行新的查询")
            if len(reply["tool_calls"]) > 8:
                raise Stop("单轮查询超过 8 条，未执行这一批")

            model_reply = dict(reply)
            if "reasoning_content" in raw_msg:
                model_reply["reasoning_content"] = raw_msg["reasoning_content"]
            model_history.append(model_reply)
            # messages 用于公开记录，model_history 供下一轮请求使用。两边都要保留工具结果。
            for call in reply["tool_calls"]:
                if cancelled():
                    raise Stop("已取消")
                start = monotonic()
                sql, result = tools.run_tool(call, cancelled)
                # emit 留下运行记录。把同一结果按调用 ID 回填到 model_history，下一轮才能读到余量。
                emit("query", turn=turn, id=call["id"], sql=sql, result=result, seconds=monotonic() - start)
                tool_msg = {"role": "tool", "tool_call_id": call["id"], "content": encode(result)}
                messages.append(tool_msg)
                model_history.append(tool_msg)
    except Stop as error:
        emit("stopped", reason=str(error))
    except TimeoutError:
        emit("stopped", reason="请求超时，计量待核")
    except Exception:
        emit("stopped", reason="服务或数据异常，无法继续")


# 3. 每轮把此前的对话、工具调用和返回一起发给模型。M1 的 tools 列表里只有 query。
def build_request(messages, tool, final, model, effort):
    payload = dict(model=model, messages=messages.copy(), stream=False, max_completion_tokens=OUTPUT)
    if effort:
        payload["reasoning_effort"] = effort
    # M1 每次都开放查询。M2 起，最后一次保留已有证据，只请模型回答。
    if final:
        payload["messages"].append({"role": "user", "content": FINAL_PROMPT})
    else:
        payload["tools"] = [tool]
    return payload


# ── 4. 调用模型并校验公开回复 ──
def call_llm(public_req, model_req, ask, emit, turn, cancelled, *, strict=False):
    phase = "explore" if "tools" in public_req else "final"
    emit("request", turn=turn, phase=phase, body=public_req, timeout=TIMEOUT)
    start = monotonic()
    response = ask(model_req, cancelled)
    reply = checked_reply(response, public_req["model"], emit, turn, monotonic() - start, cancelled, strict=strict)
    return reply, response["choices"][0]["message"]
