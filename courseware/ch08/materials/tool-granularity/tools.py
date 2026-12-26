"""8.3.2 专用 3 工具版：只包含工具定义、白名单校验、执行与离线自检（不含 Loop）。"""
import json
import sqlite3
from contextlib import closing
from pathlib import Path

# 1. 模型选工具、填参数，程序按预设模板执行 SQL。先看这三个工具怎样配合。
# 查摄像头数量时，先统计全库最大值，再找排名靠前的 ID，最后按 ID 核对通道明细。
# metric 只能从下面四个数值字段中选。统计工具会同时返回总数和非空数，便于核对范围。
# 排名能查下载量前五。加上“仅限 MIT”就做不到了，参数和返回值里都没有 license。
# 三个工具的定义用紧凑 JSON 编码约占 1.5 KB。工具越多，模型每轮要读的说明也越多。
ALLOWED_METRICS = {"n_cameras", "fps", "downloads", "total_episodes"}

TOOLS = [
    {
        "type": "function",
        "function": {
            "name": "get_dataset_stats",
            "description": "统计 datasets 表中指定数值字段的全库范围：总数据集数、非空记录数、最大值和最小值。",
            "parameters": {
                "type": "object",
                "properties": {
                    "metric": {
                        "type": "string",
                        "enum": sorted(ALLOWED_METRICS),
                        "description": "要统计的数值字段名。",
                    }
                },
                "required": ["metric"],
                "additionalProperties": False,
            },
        },
    },
    {  # 排名只接受排序字段、方向和条数。能取下载量前五，无法再限定 MIT 许可证。
        "type": "function",
        "function": {
            "name": "rank_datasets",
            "description": "按指定数值字段对 datasets 表排序，返回前 limit 份数据集的 id 和该字段值（并列按 id 升序）。",
            "parameters": {
                "type": "object",
                "properties": {
                    "sort_by": {
                        "type": "string",
                        "enum": sorted(ALLOWED_METRICS),
                        "description": "排序字段名。",
                    },
                    "order": {
                        "type": "string",
                        "enum": ["desc", "asc"],
                        "description": "降序 desc 或升序 asc。",
                    },
                    "limit": {
                        "type": "integer",
                        "minimum": 1,
                        "maximum": 20,
                        "description": "返回条数，1 到 20。",
                    },
                },
                "required": ["sort_by", "order", "limit"],
                "additionalProperties": False,
            },
        },
    },
    {  # 一次最多查 5 个 ID。逐条核对通道名，区分常规视觉和触觉图像。
        "type": "function",
        "function": {
            "name": "get_camera_channels",
            "description": "按给定的 dataset_id 列表查询 cameras 表，返回每份数据集的全部图像通道名明细。",
            "parameters": {
                "type": "object",
                "properties": {
                    "dataset_ids": {
                        "type": "array",
                        "items": {"type": "string"},
                        "minItems": 1,
                        "maxItems": 5,
                        "description": "要查询明细的数据集 ID 列表，最多 5 个。",
                    }
                },
                "required": ["dataset_ids"],
                "additionalProperties": False,
            },
        },
    },
]


# 2. Schema 告诉模型可以填什么，执行函数还要再检查一次。
# 例如 metric="sqlite_master" 和 limit=99 都会在执行查询前被拒绝。
# 列名经白名单检查后才能拼入 SQL，条数和数据集 ID 则通过占位符绑定。
def _open_ro(db: Path) -> sqlite3.Connection:
    conn = sqlite3.connect(db.resolve().as_uri() + "?mode=ro&immutable=1", uri=True)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA query_only=ON")
    return conn


def execute_tool(db: Path, name: str, args: dict) -> dict:
    with closing(_open_ro(db)) as conn:
        # 分支 1：全库聚合统计（仅允许白名单内的 4 个数值字段）
        if name == "get_dataset_stats":
            metric = args.get("metric")
            if metric not in ALLOWED_METRICS:
                return {"error": f"不支持的 metric: {metric}，仅允许 {sorted(ALLOWED_METRICS)}"}
            row = conn.execute(
                f"SELECT COUNT(*) AS total_datasets, COUNT({metric}) AS non_null_count, "
                f"MAX({metric}) AS max_value, MIN({metric}) AS min_value FROM datasets"
            ).fetchone()
            return dict(row)

        # 分支 2：只返回 id 和排序值。结果里也没有 license，无法事后筛出 MIT 数据集。
        if name == "rank_datasets":
            sort_by = args.get("sort_by")
            order = args.get("order", "desc")
            limit = args.get("limit", 10)
            if sort_by not in ALLOWED_METRICS:
                return {"error": f"不支持的 sort_by: {sort_by}，仅允许 {sorted(ALLOWED_METRICS)}"}
            if order not in {"desc", "asc"}:
                return {"error": "order 必须为 desc 或 asc"}
            if not isinstance(limit, int) or isinstance(limit, bool) or not (1 <= limit <= 20):
                return {"error": "limit 必须为 1 到 20 的整数"}
            sql_order = "DESC" if order == "desc" else "ASC"
            rows = conn.execute(
                f"SELECT id, {sort_by} FROM datasets WHERE {sort_by} IS NOT NULL "
                f"ORDER BY {sort_by} {sql_order}, id ASC LIMIT ?",
                (limit,),
            ).fetchall()
            total = conn.execute(f"SELECT COUNT(*) FROM datasets WHERE {sort_by} IS NOT NULL").fetchone()[0]
            return {
                "sort_by": sort_by,
                "order": order,
                "shown": len(rows),
                "total": total,
                "unseen": max(0, total - len(rows)),
                "rows": [dict(r) for r in rows],
            }

        # 分支 3：按给定 ID 查通道明细（限制单次最多 5 个 ID，控制返回体积）
        if name == "get_camera_channels":
            ids = args.get("dataset_ids")
            if not isinstance(ids, list) or not (1 <= len(ids) <= 5) or not all(isinstance(x, str) for x in ids):
                return {"error": "dataset_ids 必须是 1 到 5 个字符串组成的列表"}
            placeholders = ",".join("?" for _ in ids)
            rows = conn.execute(
                f"SELECT dataset_id, camera, feature_key FROM cameras "
                f"WHERE dataset_id IN ({placeholders}) ORDER BY dataset_id ASC, camera ASC",
                ids,
            ).fetchall()
            return {
                "requested_ids": ids,
                "total_channels": len(rows),
                "rows": [dict(r) for r in rows],
            }

        return {"error": f"未知工具: {name}"}


# ── 3. 调用入口（解析模型传入的 JSON 参数） ──
def run_tool(db: Path, call: dict) -> str:
    fn = call["function"]
    try:
        args = json.loads(fn["arguments"])
        if not isinstance(args, dict):
            raise ValueError("参数必须是 JSON 对象")
    except Exception as exc:
        return json.dumps({"error": f"参数解析失败: {exc}"}, ensure_ascii=False)
    return json.dumps(execute_tool(db, fn["name"], args), ensure_ascii=False)


# 4. 固定输入，单独验证三种工具。快照共 350 份，前两份合计 46 路图像通道。
# 再故意传入非法字段和越界条数，检查两个错误入口能否拒绝请求。
def offline_check(db: Path) -> None:
    """不调用模型，离线验证 3 个专用工具的正常输出与白名单拦截。"""
    stats = execute_tool(db, "get_dataset_stats", {"metric": "n_cameras"})
    assert stats["total_datasets"] == 350 and stats["max_value"] == 23, stats
    ranked = execute_tool(db, "rank_datasets", {"sort_by": "n_cameras", "order": "desc", "limit": 2})
    assert ranked["shown"] == 2 and ranked["rows"][0]["n_cameras"] == 23, ranked
    channels = execute_tool(db, "get_camera_channels", {"dataset_ids": [r["id"] for r in ranked["rows"]]})
    assert channels["total_channels"] == 46, channels
    bad_metric = execute_tool(db, "get_dataset_stats", {"metric": "sqlite_master"})
    assert "error" in bad_metric, bad_metric
    bad_limit = execute_tool(db, "rank_datasets", {"sort_by": "n_cameras", "order": "desc", "limit": 99})
    assert "error" in bad_limit, bad_limit
    print("[离线自检通过] 350 份统计、前 2 名排名、46 条通道明细、非法字段与越界 limit 拦截均正常。")
