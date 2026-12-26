"""M1、M2 只允许在三张业务表上做只读查询。"""
import json
import sqlite3 as db

from database import FUNCTIONS, TABLES, Stop, readonly, window

# 1. M1 只给模型一个 query(sql)。模型决定选表、筛选、关联和排序，SQLite 执行计算。
# 模型在调用前能读到 description。用“摄像头最多的数据集”这道题看四条约定。
#   ① 返回列、行和展示范围。看到 80 行时，还要看有多少行没展示。
#   ② 明细最多展示 80 行、约 10 KB。宽表可能先碰到字节上限。
#   ③ 要完整清单，就按稳定顺序用 LIMIT / OFFSET 翻页，并用 id 区分并列项。
#   ④ MAX 和 COUNT(*) 对所有匹配行做聚合。80 行的展示上限不会改变全库最大值。
TOOL = {
    "type": "function",
    "function": {
        "name": "query",
        "description": (
            "执行一条 SQLite 只读查询，可筛选、计算和排序。返回本条 SQL 的列、行、已展示及未展示数量。"
            "明细最多 80 行、约 10 KB。"
            "需要更多时用稳定排序和 LIMIT/OFFSET。"
            "聚合按 SQL 全范围计算。"
        ),
        "parameters": {
            "type": "object",
            "properties": {"sql": {"type": "string"}},
            "required": ["sql"],
            "additionalProperties": False,
        },
    },
}


# 2. 只读连接防止改库，但仍可能读到表结构。业务只允许查询三张表里的数据。
# database.readonly 用 set_authorizer 注册 permit，SQLite 在准备 SQL 时逐项询问。
# 这里只放行 SELECT、指定业务表的读取和允许的函数。其余操作一律拒绝。
# 例如 PRAGMA table_info(cameras) 不改数据，仍会落到最后一行 SQLITE_DENY。
def permit(action, table, column, schema, source):
    if action == db.SQLITE_SELECT:
        return db.SQLITE_OK
    if action == db.SQLITE_READ and table in TABLES and schema in ("main", None):
        return db.SQLITE_OK
    if action == db.SQLITE_FUNCTION and (column or "").lower() in FUNCTIONS:
        return db.SQLITE_OK
    return db.SQLITE_DENY


# 3. 同样是 SQL 失败，调用方接下来能做什么？
# 写错列名时，返回具体错误，模型下一轮可以改写。单行太长时，提示少选几列。
# 越权时，M1 抛出 Stop，外层循环结束本次任务。是否允许重试是另一项设计选择。
# 执行顺序是先绑定权限检查，再执行 SQL，最后用 window 控制送回模型的内容。
def query(sql, cancelled=lambda: False):
    if not isinstance(sql, str) or not sql.strip() or len(sql.encode()) > 8192 or "\0" in sql:
        return {"error": "请传入一条非空 SQLite 查询，最多 8192 字节。"}
    with readonly(permit, cancelled) as conn:
        try:
            cursor = conn.execute(sql)
            if not cursor.description:
                return {"error": "需要一条返回结果的 SELECT。"}
            result = window([c[0] for c in cursor.description], cursor)
            if not result["rows"] and (result.get("total") or result.get("at_least")):
                # 软报错：单行过长，直接给出改写建议（少选列或 substr 分段）
                return {"error": "单行过长，请少选几列或用 substr 分段读取。"}
            return result
        except db.DatabaseError as error:
            code = getattr(error, "sqlite_errorcode", None)
            if code == db.SQLITE_AUTH or "not authorized" in str(error):
                # 权限检查已经拒绝了操作。Stop 让外层循环同时停止，模型不会再试一次。
                raise Stop("查询超出只读权限") from None
            if cancelled():
                raise Stop("已取消") from None
            if code == db.SQLITE_INTERRUPT:
                # 软报错：查询超过 5 秒，提示缩小扫描范围后重试
                return {"error": "查询超过 5 秒，请缩小扫描范围或改写 SQL。"}
            # 例如 datasets 没有 camera 列。保留错列名，下一轮可对照表结构改成 n_cameras。
            return {"error": str(error)[:180]}
        except (ValueError, TypeError):
            return {"error": "请只返回有限数值或文本。"}


# 4. 先校验工具参数。漏传 sql 时直接返回错误，数据库不会收到查询。
def run_tool(call, cancelled):
    try:
        params = json.loads(call["function"]["arguments"])
    except ValueError:
        params = None
    if not isinstance(params, dict) or set(params) != {"sql"}:
        return None, {"error": "参数应为仅含 sql 字符串的 JSON 对象。"}
    return params["sql"], query(params["sql"], cancelled)
