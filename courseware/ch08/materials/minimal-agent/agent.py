"""8.2 极简 Agent Loop：1 个只读查库工具 + 原生循环 + 自动落盘 Inspect 日志。"""
import argparse, json, os, sqlite3, time
from contextlib import closing
from pathlib import Path
from urllib.request import Request, urlopen

from log_inspect import DEFAULT_LOG_DIR, Recorder, resolve_db

DEFAULT_BASE_URL = "https://api.minimaxi.com/v1"
DEFAULT_MODEL = "MiniMax-M4"

TOOL = {
    "type": "function",
    "function": {
        "name": "search_datasets",
        "description": "在 LeRobot 快照中按 id 片段查询（忽略大小写），按 id 升序最多返回 5 行。",
        "parameters": {
            "type": "object",
            "properties": {"keyword": {"type": "string", "minLength": 1, "maxLength": 96}},
            "required": ["keyword"],
            "additionalProperties": False,
        },
    },
}


def search_datasets(db: Path, keyword: str) -> list[dict]:
    sql = """SELECT id, robot_type, fps, total_episodes, license FROM datasets
             WHERE instr(lower(id), lower(?)) > 0 ORDER BY id LIMIT 5"""
    # WHERE 只拿 keyword 匹配数据集 ID。LIMIT 5 限制返回的行数。
    # SELECT 固定了每行的五列。能读到帧率 fps，却读不到摄像头数量 n_cameras。
    # 换关键词只能换一批数据集，再多查几轮也不会多出这一列。
    with closing(sqlite3.connect(db.resolve().as_uri() + "?mode=ro", uri=True)) as conn:
        conn.row_factory = sqlite3.Row
        return [dict(row) for row in conn.execute(sql, (keyword,))]


def call_llm(payload: dict) -> dict:
    api_key = os.getenv("MINIMAX_API_KEY") or os.getenv("LLM_API_KEY")
    if not api_key:
        raise SystemExit("缺少 API Key：请先设置环境变量 MINIMAX_API_KEY（或 LLM_API_KEY）。")
    url = (os.getenv("LLM_BASE_URL") or DEFAULT_BASE_URL).rstrip("/")
    if not url.endswith("/chat/completions"):
        url += "/chat/completions"
    req = Request(
        url,
        data=json.dumps(payload, ensure_ascii=False).encode(),
        headers={"Content-Type": "application/json", "Authorization": "Bearer " + api_key},
    )
    with urlopen(req, timeout=90) as resp:
        return json.load(resp)


def run_tool(db: Path, call: dict) -> str:
    fn = call["function"]
    if fn["name"] != "search_datasets":
        return json.dumps({"error": f"未知工具: {fn['name']}"}, ensure_ascii=False)
    try:
        args = json.loads(fn["arguments"])
        if set(args) != {"keyword"} or not isinstance(args["keyword"], str) or not args["keyword"].strip():
            raise ValueError("请仅传入非空字符串参数 keyword")
    except Exception as exc:
        return json.dumps({"error": f"参数错误: {exc}"}, ensure_ascii=False)
    return json.dumps(search_datasets(db, args["keyword"]), ensure_ascii=False)


def run(question: str, db: Path, model: str, max_turns: int = 4, log_dir: Path = DEFAULT_LOG_DIR, llm=call_llm):
    messages = [{"role": "user", "content": question}]
    rec = Recorder(question=question, model=model, tools=[TOOL], log_dir=log_dir)
    reason = "max_turns"

    for turn in range(1, max_turns + 1):
        payload = {"model": model, "messages": list(messages), "tools": [TOOL]}
        t0 = time.monotonic()
        resp = llm(payload)
        reply = resp["choices"][0]["message"]
        rec.record_model(payload, resp, reply, time.monotonic() - t0)
        messages.append(reply)
        if not reply.get("tool_calls"):
            reason = "stop"
            break
        if turn == max_turns:
            break
        for call in reply["tool_calls"]:
            t1 = time.monotonic()
            result = run_tool(db, call)
            rec.record_tool(call, result, time.monotonic() - t1)
            messages.append({
                "role": "tool", "tool_call_id": call["id"], "content": result,
            })

    answer = messages[-1].get("content") or "" if reason == "stop" else "（达到最大轮数上限，未生成最终回答）"
    log_path = rec.save(messages=messages, reason=reason)
    print(f"\n[完成] reason={reason}\n[回答] {answer}\n[Inspect 日志] {log_path}")
    return log_path


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("question", help="要提问的自然语言问题")
    p.add_argument("--db", type=Path, default=None, help="只读 SQLite 路径（默认自动解压第 7 课 lerobot.db.gz）")
    p.add_argument("--model", default=os.getenv("LLM_MODEL") or DEFAULT_MODEL)
    p.add_argument("--max-turns", type=int, default=4)
    p.add_argument("--log-dir", type=Path, default=DEFAULT_LOG_DIR)
    args = p.parse_args()
    run(args.question, resolve_db(args.db), args.model, args.max_turns, args.log_dir)
