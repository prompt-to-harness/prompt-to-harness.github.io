"""M1、M2 只允许在三张业务表上做只读查询。"""
import json
import sqlite3 as db

from database import FUNCTIONS, TABLES, Stop, readonly, window

# ── 1. 工具定义（给模型看的接口说明书） ──
# description 是面向模型的契约，至少明确 4 件事：
#   1) 返回结构：包含列、行、已展示及未展示数量，避免把截断结果当全库
#   2) 体积上限：单次明细最多 80 行、约 10 KB，控制上下文开销
#   3) 翻页方式：用稳定排序 + LIMIT/OFFSET 获取后续数据
#   4) 聚合语义：聚合按 SQL 全范围计算，不受 80 行展示上限影响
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


# ── 2. 权限白名单（执行层三层硬控） ──
# 允许模型自由写 SQL 时，仅靠只读连接不够（只读模式下仍可执行 PRAGMA 或查系统表）。
# 执行层白名单硬控：只放行 SELECT、3 张业务表与白名单函数，其余操作一律拒绝。
# 延伸：若涉及写操作，本地改代码需沙箱隔离 + Git 回退；不可逆外部操作需人工确认。
def permit(action, table, column, schema, source):
    if action == db.SQLITE_SELECT:
        return db.SQLITE_OK
    if action == db.SQLITE_READ and table in TABLES and schema in ("main", None):
        return db.SQLITE_OK
    if action == db.SQLITE_FUNCTION and (column or "").lower() in FUNCTIONS:
        return db.SQLITE_OK
    return db.SQLITE_DENY


# ── 3. 查询执行与两类报错分流 ──
# • 软报错（return {"error": ...}）：模型可自行修正的普通错（过长、超时、语法/列名错），返回提示供下一轮改写
# • 硬拦停（raise Stop）：越权等安全底线必须由代码强制拦停，不能依赖提示词约束
# 注：越权后直接中止任务，还是拒绝单步并允许改写，属于可按评测数据调整的设计取舍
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
                # 硬拦停：命中权限白名单拒绝，抛出 Stop 强制中止
                raise Stop("查询超出只读权限") from None
            if cancelled():
                raise Stop("已取消") from None
            if code == db.SQLITE_INTERRUPT:
                # 软报错：查询超过 5 秒，提示缩小扫描范围后重试
                return {"error": "查询超过 5 秒，请缩小扫描范围或改写 SQL。"}
            # 软报错：普通 SQL 语法或错列名，返回具体报错供下一轮修正
            return {"error": str(error)[:180]}
        except (ValueError, TypeError):
            return {"error": "请只返回有限数值或文本。"}


# ── 4. 调用入口（解析模型传入的 JSON 参数） ──
def run_tool(call, cancelled):
    try:
        params = json.loads(call["function"]["arguments"])
    except ValueError:
        params = None
    if not isinstance(params, dict) or set(params) != {"sql"}:
        return None, {"error": "参数应为仅含 sql 字符串的 JSON 对象。"}
    return params["sql"], query(params["sql"], cancelled)
