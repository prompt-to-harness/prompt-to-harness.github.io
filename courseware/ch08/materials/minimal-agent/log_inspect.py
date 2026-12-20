"""辅助模块：定位第 7 课只读数据库，以及将极简 Agent Loop 落盘为标准 Inspect AI .eval 日志。"""
from datetime import datetime, timezone
import gzip
import json
from pathlib import Path
import shutil
from uuid import uuid4

from inspect_ai.event import ModelEvent, ToolEvent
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
from inspect_ai.tool import ToolCall, ToolInfo, ToolParam, ToolParams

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


def _to_tool_info(raw_tool: dict) -> ToolInfo:
    fn = raw_tool["function"]
    params = fn.get("parameters", {})
    props = {
        k: ToolParam(type=v.get("type", "string"), description=v.get("description"))
        for k, v in params.get("properties", {}).items()
    }
    return ToolInfo(
        name=fn["name"],
        description=fn.get("description", ""),
        parameters=ToolParams(
            properties=props,
            required=params.get("required", []),
            additionalProperties=params.get("additionalProperties", False),
        ),
    )


def _to_tool_calls(raw_calls: list[dict] | None) -> list[ToolCall] | None:
    if not raw_calls:
        return None
    out = []
    for c in raw_calls:
        try:
            parsed = json.loads(c["function"]["arguments"])
        except Exception:
            parsed = {"_raw": c["function"]["arguments"]}
        out.append(
            ToolCall(
                id=c["id"],
                function=c["function"]["name"],
                arguments=parsed if isinstance(parsed, dict) else {"value": parsed},
                type="function",
            )
        )
    return out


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
        tool_calls=_to_tool_calls(msg.get("tool_calls")),
    )


class Recorder:
    def __init__(self, question: str, model: str, tools: list[dict], log_dir: Path):
        self.question = question
        self.model = model
        self.tool_infos = [_to_tool_info(t) for t in tools]
        self.log_dir = Path(log_dir)
        self.started_at = _utc_now()
        self.events = []
        self.last_output: ModelOutput | None = None
        self.total_input = 0
        self.total_output = 0

    def record_model(self, payload: dict, response: dict, reply: dict, elapsed_s: float):
        usage_raw = response.get("usage") or {}
        usage = None
        if usage_raw:
            inp = int(usage_raw.get("prompt_tokens", 0))
            out = int(usage_raw.get("completion_tokens", 0))
            tot = int(usage_raw.get("total_tokens", inp + out))
            self.total_input += inp
            self.total_output += out
            usage = ModelUsage(input_tokens=inp, output_tokens=out, total_tokens=tot)

        assistant_msg = _to_chat_message(reply)
        stop_reason = "tool_calls" if reply.get("tool_calls") else "stop"
        output = ModelOutput(
            model=response.get("model", self.model),
            choices=[ChatCompletionChoice(message=assistant_msg, stop_reason=stop_reason)],
            usage=usage,
            time=round(elapsed_s, 3),
        )
        self.last_output = output
        now = _utc_now()
        self.events.append(
            ModelEvent(
                timestamp=now,
                completed=now,
                working_time=round(elapsed_s, 3),
                model=response.get("model", self.model),
                input=[_to_chat_message(m) for m in payload["messages"]],
                tools=self.tool_infos,
                tool_choice="auto",
                config=GenerateConfig(),
                output=output,
                call=ModelCall(request=payload, response=response, time=round(elapsed_s, 3)),
            )
        )

    def record_tool(self, call: dict, result: str, elapsed_s: float):
        try:
            args = json.loads(call["function"]["arguments"])
        except Exception:
            args = {"_raw": call["function"]["arguments"]}
        now = _utc_now()
        self.events.append(
            ToolEvent(
                timestamp=now,
                completed=now,
                working_time=round(elapsed_s, 3),
                id=call["id"],
                function=call["function"]["name"],
                arguments=args if isinstance(args, dict) else {"value": args},
                result=result,
            )
        )

    def save(self, messages: list[dict], reason: str) -> Path:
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
        sample = EvalSample(
            id="run-1",
            epoch=1,
            input=self.question,
            target="",
            messages=[_to_chat_message(m) for m in messages],
            output=self.last_output or ModelOutput(model=self.model),
            events=self.events,
            metadata={"stop_reason": reason},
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
                task="ch08-minimal-agent",
                dataset=EvalDataset(name="ch08-8.2", samples=1, sample_ids=["run-1"]),
                model=self.model,
                config=EvalConfig(),
            ),
            plan=EvalPlan(name="minimal-agent-loop", steps=[]),
            results=EvalResults(total_samples=1, completed_samples=1),
            stats=EvalStats(
                started_at=self.started_at.isoformat(),
                completed_at=ended_at.isoformat(),
                model_usage=usage_map,
            ),
            samples=[sample],
        )
        stamp = self.started_at.strftime("%Y-%m-%dT%H-%M-%S")
        out_path = self.log_dir / f"{stamp}_minimal-agent_{uuid4().hex[:6]}.eval"
        write_eval_log(eval_log, str(out_path))
        return out_path
