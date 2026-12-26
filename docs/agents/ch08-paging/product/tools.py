"""8.1 与 M3 的 query 工具。允许查表结构，将可恢复错误返回模型。"""
import json
import sqlite3 as db

import database
from query_results import Results
from database import FUNCTIONS, TABLES, Stop, readonly, window

SCHEMA_HELP = "用 SELECT 查询 datasets、cameras、tasks 或 sqlite_schema，或用 PRAGMA table_info(表名) 核对字段。"
TOOL = {"type": "function", "function": {
    "name": "query",
    "description": (
        "每次执行一条 SQLite 只读查询，可筛选、计算和排序。可查 sqlite_schema（或 sqlite_master）获取表名和建表定义。"
        "开放 PRAGMA table_list、table_info(表名)、table_xinfo(表名)、index_list(表名)、index_info(索引名)、index_xinfo(索引名)。"
        "每次返回本条 SQL 的列、行及数量，最多 80 行、约 10 KB。只选判断必需的列，聚合按 SQL 全范围计算。"
        "大结果由程序保管，无需自己 LIMIT 80。续读只传 result_id 和 page_token（填 next_page 的值），回看用旧页的 page_token。"
        "unseen 表示本页之后的行数。多行带 ID 的 features 默认暂存，需读取时传 result_id 和 detail=true，或在新 SQL 上加 detail=true。"
        "返回 error 时本次没有取得查询结果，可根据原因改查或用已有证据作答。查询失败或被拒绝不能证明没有匹配。"
    ),
    "parameters": {"type": "object", "properties": {
        "sql": {"type": "string", "description": "新查询。与读取结果的参数互斥。"},
        "result_id": {"type": "string", "description": "读取本次已保存的结果。"},
        "page_token": {"type": "string", "description": "省略则从首页读取。"},
        "detail": {"type": "boolean", "description": "包含暂存的 features。"},
    }, "additionalProperties": False},
}}


class QuerySession:
    TOOL = TOOL

    def __init__(self):
        self.results = Results()

    def run_tool(self, call, cancelled):
        if cancelled():
            raise Stop("已取消")
        try:
            params = json.loads(call["function"]["arguments"])
        except (ValueError, TypeError):
            params = None
        if isinstance(params, dict) and isinstance(params.get("detail", False), bool):
            detail = params.pop("detail", False)
            if set(params) == {"sql"} and isinstance(params["sql"], str):
                sql = params["sql"]
                return sql, query(sql, cancelled, results=self.results, detail=detail)
            if ("result_id" in params and set(params) <= {"result_id", "page_token"}
                    and all(isinstance(value, str) for value in params.values())):
                key, token = params["result_id"], params.get("page_token", "p1")
                return database.encode(dict(params, detail=detail)), self.results.read(key, token, detail)
        return None, failure("argument", "新查询请传 sql。读取已有结果请传 result_id，可选 page_token。")


def refusal(action, name, arg, schema, fields, indexes):
    # SQLite 在编译阶段报告操作及参数。仅授权已知读操作。
    if action == db.SQLITE_SELECT:
        return None
    if action == db.SQLITE_READ:
        if schema in ("main", None) and name in (*TABLES, "sqlite_master", "sqlite_schema"):
            return None
        return "该表不在只读范围内。" + fields
    if action == db.SQLITE_FUNCTION:
        return None if (arg or "").lower() in FUNCTIONS else "该函数未开放，请换用允许的查询函数。"
    if action == db.SQLITE_PRAGMA:
        pragma, target = name.lower(), (arg or "").lower()
        if schema in ("main", None):
            if pragma == "table_list" and (arg is None or target in TABLES):
                return None
            if pragma in ("table_info", "table_xinfo", "index_list") and target in TABLES:
                return None
            if pragma in ("index_info", "index_xinfo") and target in indexes:
                return None
        return "仅开放业务表和索引的结构查询，请核对 PRAGMA 名称和对象，可用 PRAGMA index_list(表名) 查索引名。"
    return "快照只读，禁止修改数据、表结构或配置，也不能连接其他数据库。"


def failure(code, message):
    return {"code": code, "error": message}


def query(sql, cancelled=lambda: False, *, results=None, detail=False):
    if cancelled():
        raise Stop("已取消")
    if not isinstance(sql, str) or not sql.strip() or len(sql.encode()) > 8192 or "\0" in sql:
        return failure("argument", "SQL 无效。请传入一条非空 SQLite 查询，不能含空字符，最多 8192 字节。")
    fields, indexes = database.schema_info()
    denied, table_list = None, False

    def permit(action, name, arg, schema, source):
        nonlocal denied, table_list
        denied = refusal(action, name, arg, schema, fields, indexes)
        if action == db.SQLITE_PRAGMA and name.lower() == "table_list":
            table_list = True
        return db.SQLITE_DENY if denied else db.SQLITE_OK

    with readonly(permit, cancelled, strict=True) as conn:
        try:
            cursor = conn.execute(sql)
            if not cursor.description:
                return failure("sql", "没有返回结果列。" + SCHEMA_HELP)
            columns = [c[0] for c in cursor.description]
            records = cursor
            if table_list and columns[:2] == ["schema", "name"]:
                records = (r for r in cursor if r[0] == "main" and r[1] in TABLES)
            result = (results.first(columns, records, detail) if results is not None
                      else window(columns, records))
            if cancelled():
                raise Stop("已取消")
            if "error" not in result and not result["rows"] and (result.get("total") or result.get("at_least")):
                return failure("limit", "单行超过展示上限，请少选几列或用 substr 分段读取。")
            return result
        except db.DatabaseError as e:
            if cancelled():
                raise Stop("已取消") from None
            code = getattr(e, "sqlite_errorcode", None)
            if denied or code == db.SQLITE_AUTH:
                return failure("denied", "本次操作未执行。" + (denied or "没有访问权限。") + SCHEMA_HELP)
            if code == db.SQLITE_INTERRUPT:
                return failure("timeout", "本次查询超过 5 秒，已取消。请缩小扫描范围或改写 SQL。此前成功的结果仍有效。")
            if code == db.SQLITE_TOOBIG:
                return failure("limit", "查询数据过长，请减少返回字段或用 substr 分段读取。")
            if code == db.SQLITE_ERROR or isinstance(e, db.ProgrammingError):
                reason = str(e)[:180]
                if reason.startswith(("no such column:", "ambiguous column name:")):
                    return failure("column", f"当前 SQL 无法解析列（{reason}）。请检查列名、表别名及作用域。" + fields)
                if reason.startswith("no such table:"):
                    return failure("sql", f"当前 SQL 无法解析表名（{reason}）。" + SCHEMA_HELP)
                return failure("sql", f"查询失败（{reason}）。请检查表名和语法，每次只提交一条只读查询。")
            raise Stop("读取快照异常，已停止查询") from None
        except (ValueError, TypeError):
            return failure("result", "结果无法编码，请只返回有限数值或文本。")
