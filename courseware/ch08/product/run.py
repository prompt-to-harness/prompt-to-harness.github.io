"""直接运行一个版本：传问题或评测题号，或加 --web 打开本机网页。"""
import argparse
from functools import cache
import json
import os
from pathlib import Path

from agent import MODEL, run
from app import Session, ensure_db, serve
from database import Stop, schema_info
from service import live
from trace import DEFAULT_LOG_DIR, Trace

# ── 1. 读取第 7 课共享评测题集 ──
QUESTIONS = Path(__file__).resolve().parents[2] / "ch07/materials/dataset/evals/queries.json"


@cache
def questions():
    return {q["id"]: q["query"] for q in json.loads(QUESTIONS.read_text("utf-8"))["queries"]}


# ── 2. 一份事件双去向（publish 同时分发给展示端和 Trace 记录器） ──
def run_logged(question, ask, emit, cancelled=lambda: False, *, version="M1", model=MODEL,
               reasoning_effort="high", log_dir=DEFAULT_LOG_DIR, strict=True, sample_id="custom"):
    trace = Trace(question, version, model, sample_id, log_dir)

    def publish(kind, **event):
        emit(kind, **event)
        trace.record(kind, **event)

    run(question, ask, publish, cancelled, model=model, reasoning_effort=reasoning_effort,
        version=version, strict=strict)
    return trace.save()


def show_answer(kind, **event):
    if kind == "done":
        print(event["text"])
    elif kind == "stopped":
        print("已停止", event["reason"])


# ── 3. 命令行单题运行与本机网页入口 ──
def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("version", type=str.upper, choices=("M1", "M2", "M3", "M4"))
    parser.add_argument("case", nargs="?", type=str.upper, help="第 7 课题号，如 D15、D36")
    parser.add_argument("--question", help="直接输入问题原文")
    parser.add_argument("--web", action="store_true", help="启动本机网页")
    parser.add_argument("--port", type=int, default=8866)
    args = parser.parse_args()
    if sum((bool(args.case), args.question is not None, args.web)) != 1:
        parser.error("请选择一个题号、使用 --question 输入问题，或使用 --web")
    if args.question is not None and not args.question.strip():
        parser.error("问题不能为空")
    if args.case and args.case not in questions():
        parser.error(f"评测集没有题号 {args.case}")

    def runner(*inputs, **settings):
        path = run_logged(*inputs, version=args.version, **settings)
        print("Inspect 日志", path, flush=True)

    ensure_db()
    schema_info()
    key = (os.environ.pop("LLM_API_KEY", "") or os.environ.pop("MINIMAX_API_KEY", "")
           or os.environ.pop("KIMI_API_KEY", ""))
    if args.web:
        session = Session(key=key, runner=runner)
        with serve(session, args.port) as server:
            print(f"{args.version}  http://127.0.0.1:{server.server_port}/", flush=True)
            try:
                server.serve_forever()
            except KeyboardInterrupt:
                session.cancel.set()
    else:
        question = args.question if args.question is not None else questions()[args.case]
        print(args.version, question, flush=True)
        runner(question, live(key), show_answer, model=os.getenv("LLM_MODEL") or MODEL,
               reasoning_effort=os.getenv("LLM_REASONING_EFFORT", "high"),
               sample_id=args.case or "custom")


if __name__ == "__main__":
    try:
        main()
    except (Stop, OSError) as error:
        raise SystemExit(str(error)) from None
