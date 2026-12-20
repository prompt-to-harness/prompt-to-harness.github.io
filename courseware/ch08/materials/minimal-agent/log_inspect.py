"""第 8 课共用的只读库入口和 Inspect AI .eval 记录器。"""
from datetime import datetime, timezone
import gzip
import json
from pathlib import Path
import re
import shutil
from uuid import uuid4

from inspect_ai.event import InfoEvent, ModelEvent, ToolEvent
from inspect_ai.log import (
    EvalConfig,
    EvalDataset,
    EvalLog,
    EvalPlan,
    EvalResults,
    EvalSample,
    EvalSpec,
    EvalStats,
    write_eval_log,
)
from inspect_ai.model import (
    ChatCompletionChoice,
    ChatMessageAssistant,
    ChatMessageSystem,
    ChatMessageTool,
    ChatMessageUser,
    GenerateConfig,
    ModelCall,
    ModelOutput,
    ModelUsage,
)
from inspect_ai.tool import ToolCall, ToolInfo

REPO_ROOT = Path(__file__).resolve().parents[4]
CH07_DB_GZ = REPO_ROOT / "courseware/ch07/materials/dataset/lerobot.db.gz"
DEFAULT_RUN_DIR = REPO_ROOT / "lab-runs/ch08-minimal-agent"
DEFAULT_DB_PATH = DEFAULT_RUN_DIR / "lerobot.db"
DEFAULT_LOG_DIR = DEFAULT_RUN_DIR / "logs"


def resolve_db(db_path: Path | None = None) -> Path:
    """优先使用显式传入的 --db；未指定时自动从第 7 课 lerobot.db.gz 解压到 lab-runs/。"""
    if db_path is not None:
        return db_path
    if not DEFAULT_DB_PATH.exists():
        if not CH07_DB_GZ.exists():
            raise FileNotFoundError(f"未找到第 7 课数据库压缩包: {CH07_DB_GZ}")
        DEFAULT_DB_PATH.parent.mkdir(parents=True, exist_ok=True)
        tmp = DEFAULT_DB_PATH.with_suffix(".db.tmp")
        with gzip.open(CH07_DB_GZ, "rb") as src, open(tmp, "wb") as dst:
            shutil.copyfileobj(src, dst)
        tmp.replace(DEFAULT_DB_PATH)
    return DEFAULT_DB_PATH


def _utc_now() -> datetime:
    return datetime.now(timezone.utc)


def _only(data: dict, *keys: str) -> dict:
    return {k: data[k] for k in keys if k in data}


def _public_message(msg: dict) -> dict:
    """只记录本课用到的公开字段，尤其注意下一轮请求也会带上历史回复。"""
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


def _to_tool_call(call: dict) -> ToolCall:
    fn = call["function"]
    try:
        args = json.loads(fn["arguments"])
    except (TypeError, ValueError):
        args = {"_raw": fn["arguments"]}
    return ToolCall(
        id=call["id"], function=fn["name"], type="function",
        arguments=args if isinstance(args, dict) else {"value": args},
    )


def _to_chat_message(msg: dict):
    role = msg["role"]
    if role == "system":
        return ChatMessageSystem(content=msg.get("content") or "")
    if role == "user":
        return ChatMessageUser(content=msg.get("content") or "")
    if role == "tool":
        return ChatMessageTool(
            content=msg.get("content") or "",
            tool_call_id=msg.get("tool_call_id"),
            function=msg.get("name"),
        )
    return ChatMessageAssistant(
        content=msg.get("content") or "",
        tool_calls=[_to_tool_call(c) for c in msg.get("tool_calls") or []] or None,
    )


class Recorder:
    def __init__(self, question: str, model: str, tools: list[dict] | None = None, log_dir: Path = DEFAULT_LOG_DIR,
                 *, task: str = "ch08-minimal-agent", sample_id: str = "run-1"):
        self.question = question
        self.model = model
        self.task = task
        self.sample_id = sample_id
        self.log_dir = Path(log_dir)
        self.started_at = _utc_now()
        self.events = []
        self.last_output: ModelOutput | None = None
        self.total_input = 0
        self.total_output = 0

    def info(self, kind: str, **fields):
        """调用方只传入已脱敏的事件字段。"""
        self.events.append(InfoEvent(source=kind, data={"kind": kind, **fields}))

    def add_usage(self, inp: int, out: int):
        self.total_input += inp
        self.total_output += out

    def record_model(self, payload: dict, response: dict, reply: dict, elapsed_s: float):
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
            inp = int(usage_raw.get("prompt_tokens", 0))
            out = int(usage_raw.get("completion_tokens", 0))
            tot = int(usage_raw.get("total_tokens", inp + out))
            self.add_usage(inp, out)
            usage = ModelUsage(input_tokens=inp, output_tokens=out, total_tokens=tot)

        assistant_msg = _to_chat_message(_public_message(reply))
        finish = response["choices"][0].get("finish_reason")
        stop_reason = {"length": "max_tokens", "tool_calls": "tool_calls", "stop": "stop",
                       "content_filter": "content_filter"}.get(finish, "unknown")
        output = ModelOutput(
            model=response.get("model", self.model),
            choices=[ChatCompletionChoice(message=assistant_msg, stop_reason=stop_reason)],
            usage=usage,
            time=round(elapsed_s, 3),
        )
        self.last_output = output
        now = _utc_now()
        # 构造参数 tools 兼容 8.2。M2 末轮撤掉工具，必须以当轮请求为准。
        tools = [ToolInfo.model_validate(t["function"]) for t in request.get("tools") or []]
        self.events.append(
            ModelEvent(
                timestamp=now,
                completed=now,
                working_time=round(elapsed_s, 3),
                model=response.get("model", self.model),
                input=[_to_chat_message(m) for m in request["messages"]],
                tools=tools,
                tool_choice="auto" if tools else "none",
                config=GenerateConfig(),
                output=output,
                call=ModelCall(request=request, response=result, time=round(elapsed_s, 3)),
            )
        )

    def record_tool(self, call: dict, result: str, elapsed_s: float):
        tool = _to_tool_call(call)
        now = _utc_now()
        self.events.append(
            ToolEvent(
                timestamp=now,
                completed=now,
                working_time=round(elapsed_s, 3),
                id=tool.id,
                function=tool.function,
                arguments=tool.arguments,
                result=result,
            )
        )

    def save(self, messages: list[dict], reason: str, *, delivered: bool | None = None) -> Path:
        self.log_dir.mkdir(parents=True, exist_ok=True)
        ended_at = _utc_now()
        total_time = round((ended_at - self.started_at).total_seconds(), 3)
        usage_map = (
            {
                self.model: ModelUsage(
                    input_tokens=self.total_input,
                    output_tokens=self.total_output,
                    total_tokens=self.total_input + self.total_output,
                )
            }
            if (self.total_input or self.total_output)
            else {}
        )
        if delivered is None:
            delivered = bool(reason == "stop" and self.last_output and self.last_output.completion
                             and self.last_output.stop_reason in ("stop", "unknown"))
        sample = EvalSample(
            id=self.sample_id,
            epoch=1,
            input=self.question,
            target="",
            messages=[_to_chat_message(_public_message(m)) for m in messages],
            output=self.last_output if delivered and self.last_output else ModelOutput(model=self.model),
            events=self.events,
            metadata={"stop_reason": reason, "delivered": delivered},
            model_usage=usage_map,
            started_at=self.started_at.isoformat(),
            completed_at=ended_at.isoformat(),
            total_time=total_time,
            working_time=total_time,
        )
        eval_log = EvalLog(
            version=2,
            status="success",
            eval=EvalSpec(
                eval_id=uuid4().hex[:12],
                run_id=uuid4().hex[:12],
                created=self.started_at.isoformat(),
                task=self.task,
                dataset=EvalDataset(
                    name="ch08-8.2" if self.task == "ch08-minimal-agent" else self.task,
                    samples=1, sample_ids=[self.sample_id],
                ),
                model=self.model,
                config=EvalConfig(),
            ),
            plan=EvalPlan(name=self.task, steps=[]),
            results=EvalResults(total_samples=1, completed_samples=1),
            stats=EvalStats(
                started_at=self.started_at.isoformat(),
                completed_at=ended_at.isoformat(),
                model_usage=usage_map,
            ),
            samples=[sample],
        )
        stamp = self.started_at.strftime("%Y-%m-%dT%H-%M-%S")
        out_path = self.log_dir / f"{stamp}_{self.task.removeprefix('ch08-')}_{uuid4().hex[:6]}.eval"
        write_eval_log(eval_log, str(out_path))
        return out_path
