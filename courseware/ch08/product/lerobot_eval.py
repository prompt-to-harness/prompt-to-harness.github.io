"""用 Inspect AI 评测第 8 课 Agent 版检索助手（直调 agent.run，不依赖浏览器）。"""
import argparse
import json
import os
import re
import sys
from pathlib import Path

import anyio
from inspect_ai import Task, eval as inspect_eval, task
from inspect_ai.dataset import Sample
from inspect_ai.log import transcript
from inspect_ai.model import ModelOutput
from inspect_ai.scorer import CORRECT, INCORRECT, Score, Target, accuracy, grouped, scorer, stderr
from inspect_ai.solver import Generate, TaskState, solver

ROOT = Path(__file__).resolve().parent
REPO = ROOT.parents[2]
DEV = ROOT.parents[1] / "ch07" / "materials" / "dataset" / "evals" / "queries.json"
DEFAULT_LOGS = REPO / "lab-runs" / "ch08-eval"

sys.path.insert(0, str(ROOT))
import agent  # noqa: E402
import app  # noqa: E402
import service  # noqa: E402
import snapshot  # noqa: E402


def dev_queries():
    return {q["id"]: q for q in json.loads(DEV.read_text(encoding="utf-8"))["queries"]}


def dev_samples(ids=None):
    data = json.loads(DEV.read_text(encoding="utf-8"))
    wanted = set(ids if isinstance(ids, list) else str(ids).split(",")) if ids else None
    return [
        Sample(
            id=q["id"],
            input=q["query"],
            target=json.dumps(q["expected"], ensure_ascii=False),
            metadata={
                "category": q["category"],
                "kind": q["kind"],
                "scope": q.get("scope", ""),
                "missing": q.get("missing", []),
            },
        )
        for q in data["queries"]
        if not wanted or q["id"] in wanted
    ]


def _extract_ids(text, valid_ids):
    found = []
    seen = set()
    # 按正文首次出现顺序提取有效数据集 ID
    pattern = re.compile(r"[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+")
    for m in pattern.finditer(text or ""):
        cand = m.group(0).rstrip(".,;:)")
        if cand in valid_ids and cand not in seen:
            seen.add(cand)
            found.append(cand)
    return found


def _num_in_text(text, val):
    if isinstance(val, (int, float)) and not isinstance(val, bool):
        s = str(int(val)) if float(val).is_integer() else str(val)
        comma = f"{int(val):,}" if float(val).is_integer() else s
        return bool(re.search(rf"(?<![\d.]){re.escape(s)}(?![\d.])|(?<![\d.]){re.escape(comma)}(?![\d.])", text))
    key = re.sub(r"[\s_\-]", "", str(val).strip().lower())
    norm = re.sub(r"[\s_\-]", "", text.lower())
    return key in norm


@solver
def agent_solver():
    ask_fn = service.live()

    async def solve(state: TaskState, generate: Generate) -> TaskState:
        events = []

        def emit(kind, **fields):
            events.append(dict(kind=kind, **fields))

        await anyio.to_thread.run_sync(agent.run, state.input_text, ask_fn, emit)
        for ev in events:
            transcript().info(ev, source=ev["kind"])

        done = next((e for e in events if e["kind"] == "done"), None)
        stopped = next((e for e in events if e["kind"] == "stopped"), None)
        usages = [e for e in events if e["kind"] == "usage"]
        queries = [e for e in events if e["kind"] == "query"]
        errors = [e for e in queries if "error" in (e.get("result") or {})]
        text = done["text"] if done else ""
        model = usages[-1]["model"] if usages else (os.getenv("LLM_MODEL") or agent.MODEL)

        state.output = ModelOutput.from_content(model=model, content=text)
        state.metadata["run"] = {
            "delivered": done is not None,
            "reason": "done" if done else (stopped["reason"] if stopped else "unknown"),
            "model": model,
            "effort": os.getenv("LLM_REASONING_EFFORT", agent.EFFORT),
            "requests": sum(1 for e in events if e["kind"] == "request"),
            "usages": len(usages),
            "queries": len(queries),
            "query_errors": len(errors),
            "final_phase": any(e.get("phase") == "final" for e in events if e["kind"] == "request"),
            "input_tokens": sum(e["input"] for e in usages),
            "output_tokens": sum(e["output"] for e in usages),
            "seconds": round(sum(e["seconds"] for e in usages), 3),
        }
        state.metadata["events"] = events
        return state

    return solve


@scorer(metrics=[accuracy(), stderr(), grouped(accuracy(), "kind", all=False)])
def auto_scorer():
    valid_ids = set(snapshot.catalog().keys())
    qmap = dev_queries()

    async def score(state: TaskState, target: Target) -> Score:
        run_meta = state.metadata.get("run", {})
        text = state.output.completion or ""
        if not run_meta.get("delivered"):
            return Score(
                value=INCORRECT,
                answer=text,
                explanation=f"未交付：{run_meta.get('reason', 'unknown')}",
                metadata=run_meta,
            )

        q = qmap[str(state.sample_id)]
        kind = q["kind"]
        expected = q["expected"]
        if kind == "partial":
            kind = q["answer_kind"]
            expected = expected["answer"]

        ids = _extract_ids(text, valid_ids)
        prompt_ids = set(_extract_ids(q["query"], valid_ids))
        if kind == "ranked":
            filtered = [x for x in ids if x not in prompt_ids or x in expected]
            ok = filtered[: len(expected)] == expected
            why = "前序 ID 顺序完全一致" if ok else f"期望 {expected}，提取前 {len(expected)} 为 {filtered[:len(expected)]}"
        elif kind == "set":
            optional = set(q.get("optional") or [])
            want = set(expected) - optional
            got = set(ids) - (prompt_ids - want)
            if not expected:
                ok = len(got) == 0 and bool(re.search(r"0\s*份|0\s*个|没有|无匹配|未找到", text))
                why = "空集且说明无匹配" if ok else f"期望空集，提取到 {sorted(got)}"
            else:
                ok = want <= got and not (got - want - optional)
                why = f"命中 {len(got & want)}/{len(want)}，多出 {sorted(got - want - optional)}，漏掉 {sorted(want - got)}"
        elif kind == "value":
            accepted = q.get("accept") or [expected]
            rejected = q.get("reject") or []
            hit = [a for a in accepted if _num_in_text(text, a)]
            bad = [r for r in rejected if _num_in_text(text, r)]
            ok = bool(hit) and not bad
            why = f"命中可接受值 {hit}" + (f"，出现判错值 {bad}" if bad else "")
        elif kind == "unanswerable":
            ok = bool(re.search(r"无法|不能|没有.*(文档|脚本|信息|教程)|不在.*范围|超出.*快照", text))
            why = "自动初判（需人工核对是否越界给出外部步骤）"
        elif kind == "subjective":
            ok = bool(ids)
            why = "自动初判已给候选（需人工核对是否给出可复核客观标准）"
        else:
            ok, why = False, f"未知题型 {kind}"

        return Score(value=CORRECT if ok else INCORRECT, answer=text, explanation=why, metadata=run_meta)

    return score


@task
def lerobot_agent_dev(ids=None):
    return Task(
        dataset=dev_samples(ids),
        solver=agent_solver(),
        scorer=auto_scorer(),
        metadata={
            "model": os.getenv("LLM_MODEL") or agent.MODEL,
            "base_url": os.getenv("LLM_BASE_URL") or service.DEFAULT_BASE_URL,
            "reasoning_effort": os.getenv("LLM_REASONING_EFFORT", agent.EFFORT),
            "snapshot_sha256": snapshot.SHA256,
        },
    )


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--ids", help="只跑指定题号，逗号分隔，如 D04,D12")
    parser.add_argument("--log-dir", type=Path, default=DEFAULT_LOGS, help="Inspect 日志输出目录")
    parser.add_argument("--max-connections", type=int, default=1, help="并发数（默认 1 串行）")
    args = parser.parse_args()

    app.ensure_db()
    snapshot.schema_info()
    args.log_dir.mkdir(parents=True, exist_ok=True)
    model = os.getenv("LLM_MODEL") or agent.MODEL
    base_url = os.getenv("LLM_BASE_URL") or service.DEFAULT_BASE_URL
    effort = os.getenv("LLM_REASONING_EFFORT", agent.EFFORT)
    print(f"评测模型: {model} (effort={effort}) | 接口: {base_url} | 日志: {args.log_dir}", flush=True)

    inspect_eval(
        lerobot_agent_dev(args.ids),
        model="mockllm/model",
        log_dir=str(args.log_dir),
        max_connections=args.max_connections,
        fail_on_error=False,
    )


if __name__ == "__main__":
    main()
