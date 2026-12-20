"""M1、M2 只允许在三张业务表上做只读查询。"""
import json
import sqlite3 as db

from database import FUNCTIONS, TABLES, Stop, readonly, window

TOOL = {"type": "function", "function": {
    "name": "query",
    "description": "执行一条 SQLite 只读查询，可筛选、计算和排序。返回本条 SQL 的列、行、已展示及未展示数量。明细最多 80 行、约 10 KB。需要更多时用稳定排序和 LIMIT/OFFSET。聚合按 SQL 全范围计算。",
    "parameters": {"type": "object", "properties": {"sql": {"type": "string"}},
                   "required": ["sql"], "additionalProperties": False},
}}


def run_tool(call, cancelled):
    try:
        params = json.loads(call["function"]["arguments"])
    except ValueError:
        params = None
    if not isinstance(params, dict) or set(params) != {"sql"}:
        return None, {"error": "参数应为仅含 sql 字符串的 JSON 对象。"}
    return params["sql"], query(params["sql"], cancelled)


def permit(action, table, column, schema, source):
    if action == db.SQLITE_SELECT:
        return db.SQLITE_OK
    if action == db.SQLITE_READ and table in TABLES and schema in ("main", None):
        return db.SQLITE_OK
    if action == db.SQLITE_FUNCTION and (column or "").lower() in FUNCTIONS:
        return db.SQLITE_OK
    return db.SQLITE_DENY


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
                return {"error": "单行过长，请少选几列或用 substr 分段读取。"}
            return result
        except db.DatabaseError as error:
            code = getattr(error, "sqlite_errorcode", None)
            if code == db.SQLITE_AUTH or "not authorized" in str(error):
                raise Stop("查询超出只读权限") from None
            if cancelled():
                raise Stop("已取消") from None
            if code == db.SQLITE_INTERRUPT:
                return {"error": "查询超过 5 秒，请缩小扫描范围或改写 SQL。"}
            return {"error": str(error)[:180]}
        except (ValueError, TypeError):
            return {"error": "请只返回有限数值或文本。"}
