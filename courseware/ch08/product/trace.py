"""同一组公开事件供网页展示和 Inspect AI 回看。记录未完成的请求，不补造模型回答。"""
from datetime import datetime, timezone
import json
from pathlib import Path
import re
from uuid import uuid4

from inspect_ai.event import InfoEvent, ModelEvent, ToolEvent
from inspect_ai.log import (
    EvalConfig, EvalDataset, EvalLog, EvalPlan, EvalResults,
    EvalSample, EvalSpec, EvalStats, write_eval_log,
)
from inspect_ai.model import (
    ChatCompletionChoice, ChatMessageAssistant, ChatMessageSystem,
    ChatMessageTool, ChatMessageUser, GenerateConfig,
    ModelCall, ModelOutput, ModelUsage,
)
from inspect_ai.tool import ToolCall, ToolInfo

from database import encode

DEFAULT_LOG_DIR = Path(__file__).resolve().parents[3] / "lab-runs/ch08/logs"


# ── 1. Trace 记录器（收集公开事件、消息历史与 Token 用量） ──
# 公开记录不含私有推理；中途停止或超时也会落盘 no_public_reply / no_tool_result。
class Trace:
    def __init__(self, question, version, model, sample_id, log_dir=DEFAULT_LOG_DIR):
        self.question, self.model, self.sample_id = question, model, sample_id
        self.task, self.log_dir = f"ch08-{version}", Path(log_dir)
        self.started_at = datetime.now(timezone.utc)
        self.events, self.messages, self.calls = [], [], {}
        self.pending, self.usage, self.last_output = None, None, None
        self.total_input = self.total_output = 0
        self.reason, self.delivered = "unknown", False

    def record(self, kind, **event):
        if kind == "request":
            self.pending = event["body"]
            self.messages = self.pending["messages"].copy()
            self.usage = None
        elif kind == "usage":
            self.usage = event
        elif kind == "reply":
            reply = event["body"]
            response = {"model": self.pending["model"],
                        "choices": [{"message": reply, "finish_reason": event["reason"]}]}
            if self.usage:
                p, c = self.usage["input"], self.usage["output"]
                response["usage"] = {"prompt_tokens": p, "completion_tokens": c, "total_tokens": p + c}
            self._record_model(self.pending, response, reply, (self.usage or {}).get("seconds", 0))
            self.pending = None
            self.messages.append(reply)
            self.calls = {call["id"]: call for call in reply.get("tool_calls", [])}
        elif kind == "query":
            call = self.calls.pop(event["id"])
            result = encode(event["result"])
            self._record_tool(call, result, event.get("seconds", 0))
            self.messages.append({"role": "tool", "tool_call_id": call["id"], "content": result})
        elif kind in ("done", "stopped"):
            if self.pending:
                if self.usage:
                    self.total_input += self.usage["input"]
                    self.total_output += self.usage["output"]
                self._info("no_public_reply", request=self.pending, usage=self.usage, reason=event["reason"])
            if self.calls:
                self._info("no_tool_result", call_ids=list(self.calls))
            self._info(kind, **event)
            self.reason = event.get("reason", kind)
            self.delivered = kind == "done"

    def _info(self, kind, **fields):
        self.events.append(InfoEvent(source=kind, data={"kind": kind, **fields}))

    # ── 2. 记录单轮模型调用（ModelEvent）与工具执行（ToolEvent） ──
    def _record_model(self, payload, response, reply, elapsed_s):
        request = _only(payload, "model", "tools", "tool_choice", "stream", "temperature",
                        "reasoning_effort", "reasoning_split", "max_tokens", "max_completion_tokens")
        request["messages"] = [_public_message(m) for m in payload["messages"]]
        result = _only(response, "model")
        result["choices"] = [
            {**_only(c, "index", "finish_reason"), "message": _public_message(c["message"])}
            for c in response["choices"]
        ]
        usage_raw = _only(response.get("usage") or {}, "prompt_tokens", "completion_tokens", "total_tokens")
        usage = None
        if usage_raw:
            result["usage"] = usage_raw
            inp, out = int(usage_raw.get("prompt_tokens", 0)), int(usage_raw.get("completion_tokens", 0))
            tot = int(usage_raw.get("total_tokens", inp + out))
            self.total_input += inp
            self.total_output += out
            usage = ModelUsage(input_tokens=inp, output_tokens=out, total_tokens=tot)

        finish = response["choices"][0].get("finish_reason")
        stop_reason = {"length": "max_tokens", "tool_calls": "tool_calls", "stop": "stop",
                       "content_filter": "content_filter"}.get(finish, "unknown")
        output = ModelOutput(
            model=response.get("model", self.model),
            choices=[ChatCompletionChoice(message=_to_chat_message(_public_message(reply)), stop_reason=stop_reason)],
            usage=usage, time=round(elapsed_s, 3),
        )
        self.last_output = output
        now = datetime.now(timezone.utc)
        tools = [ToolInfo.model_validate(t["function"]) for t in request.get("tools") or []]
        self.events.append(ModelEvent(
            timestamp=now, completed=now, working_time=round(elapsed_s, 3),
            model=response.get("model", self.model),
            input=[_to_chat_message(m) for m in request["messages"]],
            tools=tools, tool_choice="auto" if tools else "none",
            config=GenerateConfig(), output=output,
            call=ModelCall(request=request, response=result, time=round(elapsed_s, 3)),
        ))

    def _record_tool(self, call, result, elapsed_s):
        tool = _to_tool_call(call)
        now = datetime.now(timezone.utc)
        self.events.append(ToolEvent(
            timestamp=now, completed=now, working_time=round(elapsed_s, 3),
            id=tool.id, function=tool.function, arguments=tool.arguments, result=result,
        ))

    # ── 3. 写入 Inspect AI .eval 日志文件（write_eval_log） ──
    def save(self):
        self.log_dir.mkdir(parents=True, exist_ok=True)
        ended_at = datetime.now(timezone.utc)
        total_time = round((ended_at - self.started_at).total_seconds(), 3)
        usage_map = (
            {self.model: ModelUsage(input_tokens=self.total_input, output_tokens=self.total_output,
                                    total_tokens=self.total_input + self.total_output)}
            if (self.total_input or self.total_output) else {}
        )
        sample = EvalSample(
            id=self.sample_id, epoch=1, input=self.question, target="",
            messages=[_to_chat_message(_public_message(m)) for m in self.messages],
            output=self.last_output if self.delivered and self.last_output else ModelOutput(model=self.model),
            events=self.events,
            metadata={"stop_reason": self.reason, "delivered": self.delivered},
            model_usage=usage_map,
            started_at=self.started_at.isoformat(), completed_at=ended_at.isoformat(),
            total_time=total_time, working_time=total_time,
        )
        eval_log = EvalLog(
            version=2, status="success",
            eval=EvalSpec(
                eval_id=uuid4().hex[:12], run_id=uuid4().hex[:12],
                created=self.started_at.isoformat(), task=self.task,
                dataset=EvalDataset(name=self.task, samples=1, sample_ids=[self.sample_id]),
                model=self.model, config=EvalConfig(),
            ),
            plan=EvalPlan(name=self.task, steps=[]),
            results=EvalResults(total_samples=1, completed_samples=1),
            stats=EvalStats(started_at=self.started_at.isoformat(), completed_at=ended_at.isoformat(),
                            model_usage=usage_map),
            samples=[sample],
        )
        stamp = self.started_at.strftime("%Y-%m-%dT%H-%M-%S")
        out_path = self.log_dir / f"{stamp}_{self.task.removeprefix('ch08-')}_{uuid4().hex[:6]}.eval"
        write_eval_log(eval_log, str(out_path))
        return out_path


def _only(data, *keys):
    return {k: data[k] for k in keys if k in data}


def _public_message(msg):
    public = _only(msg, "role", "content", "name", "tool_call_id", "tool_calls")
    if msg.get("role") == "assistant" and isinstance(msg.get("content"), str):
        public["content"] = re.sub(
            r"<(think|thinking|reasoning)\b[^>]*>.*?(?:</\1>|$)", "", msg["content"], flags=re.I | re.S,
        )
    if msg.get("tool_calls"):
        public["tool_calls"] = [
            {**_only(c, "id", "type"), "function": _only(c["function"], "name", "arguments")}
            for c in msg["tool_calls"]
        ]
    return public


def _to_tool_call(call):
    fn = call["function"]
    try:
        args = json.loads(fn["arguments"])
    except (TypeError, ValueError):
        args = {"_raw": fn["arguments"]}
    return ToolCall(id=call["id"], function=fn["name"], type="function",
                    arguments=args if isinstance(args, dict) else {"value": args})


def _to_chat_message(msg):
    role = msg["role"]
    if role == "system":
        return ChatMessageSystem(content=msg.get("content") or "")
    if role == "user":
        return ChatMessageUser(content=msg.get("content") or "")
    if role == "tool":
        return ChatMessageTool(content=msg.get("content") or "",
                               tool_call_id=msg.get("tool_call_id"), function=msg.get("name"))
    return ChatMessageAssistant(
        content=msg.get("content") or "",
        tool_calls=[_to_tool_call(c) for c in msg.get("tool_calls") or []] or None,
    )
