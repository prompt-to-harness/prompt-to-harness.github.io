"""M4 的 query 工具，支持可选分组取证。允许查表结构，将可恢复错误返回模型。"""
import json
import re
import sqlite3 as db
from time import monotonic

import database
from database import FUNCTIONS, TABLES, Stop, readonly, window

SCHEMA_HELP = "用 SELECT 查询 datasets、cameras、tasks 或 sqlite_schema，或用 PRAGMA table_info(表名) 核对字段。"
TOOL = {"type": "function", "function": {
    "name": "query",
    "description": (
        "每次执行一条 SQLite 只读查询，可筛选、计算和排序。可查 sqlite_schema（或 sqlite_master）获取表名和建表定义。"
        "开放 PRAGMA table_list、table_info(表名)、table_xinfo(表名)、index_list(表名)、index_info(索引名)、index_xinfo(索引名)。"
        "返回列、行、已展示及未展示数量。明细最多 80 行、约 10 KB。普通查询可用稳定排序和 LIMIT/OFFSET。聚合按 SQL 全范围计算。"
        "核实多份数据集的任务时，建议同时传 evidence_terms，SQL 直接选 dataset_id（或 id）和 task 原文，"
        "先筛选候选，不要全局 LIMIT。工具优先展示同时含这些词的原文，按 ID 轮流返回，每份最多 3 条不同例句。"
        "词只用于排序，语义仍需核实。total/unseen 统计原始行，evidence 给出有原文的 ID 数和已展示 ID 数。"
        "返回 error 时本次没有取得查询结果，可根据原因改查或用已有证据作答。查询失败或被拒绝不能证明没有匹配。"
    ),
    "parameters": {"type": "object", "properties": {
        "sql": {"type": "string"},
        "evidence_terms": {"type": "array", "maxItems": 8,
                           "items": {"type": "string", "minLength": 1, "maxLength": 64},
                           "description": "按数据集分组取证时填任务关键词，如动作和对象。省略或留空按原 SQL 顺序返回。"},
    }, "required": ["sql"], "additionalProperties": False},
}}


def run_tool(call, cancelled):
    try:
        params = json.loads(call["function"]["arguments"])
    except ValueError:
        params = None
    if (not isinstance(params, dict) or not isinstance(params.get("sql"), str)
            or set(params) - {"sql", "evidence_terms"}):
        return None, failure("argument", "请传入 sql 字符串，可选 evidence_terms 关键词数组。")
    terms = params.get("evidence_terms", [])
    if not isinstance(terms, list):
        return None, failure("argument", "evidence_terms 应为关键词数组。")
    return params["sql"], query(params["sql"], cancelled, evidence_terms=terms)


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


def evidence_window(columns, records, terms, cancelled, deadline):
    """对本次 SQL 的结果分组，不追加查询。先保证不同 ID 的首条例句，再展示补充例句。"""
    names = [c.lower() for c in columns]
    key = "dataset_id" if "dataset_id" in names else "id"
    if names.count(key) != 1 or names.count("task") != 1:
        return failure("argument", "分组取证需要 dataset_id（或 id）和 task 原文列，请检查别名或移除 evidence_terms。")
    key_col, text_col = names.index(key), names.index("task")
    # 英文词独立匹配，避免把反向动作的词缀当成目标动作。关键词永不拼入 SQL。
    patterns = [re.compile(r"(?<![a-z0-9])" + re.escape(t) + r"(?![a-z0-9])", re.I)
                for t in terms]
    groups = {}
    total = 0
    for total, row in enumerate(records, 1):
        if cancelled():
            raise Stop("已取消")
        if monotonic() >= deadline:
            return failure("timeout", "分组取证超时，请用 SQL 缩小候选范围。")
        uid, text = row[key_col], row[text_col]
        if uid is None or text is None:
            continue
        if not isinstance(uid, str) or not isinstance(text, str):
            return failure("argument", "请返回文本类型的数据集 ID 和任务原文。")
        if not uid.strip() or not text.strip():
            continue
        samples = groups.setdefault(uid, [])
        if len(groups) > 350:
            return failure("limit", "分组数超过快照的数据集数，请核对 ID 列。")
        if any(saved[text_col] == text for _, saved in samples):
            continue
        # 每组只保留三个候选。同一优先级稳定保留原顺序。
        if len(samples) == 3 and samples[-1][0]:
            continue
        preferred = all(pattern.search(text) for pattern in patterns)
        if preferred or len(samples) < 3:
            if len(database.encode(row).encode()) > 10000:
                return failure("limit", "取证行过长，请仅选取数据集 ID、任务原文和必要字段。")
            samples.append((preferred, row))
            samples.sort(key=lambda item: item[0], reverse=True)
            del samples[3:]

    ordered = (group[i][1] for i in range(3) for group in groups.values() if i < len(group))
    result = window(columns, ordered)
    result["evidence"] = {"groups": len(groups), "shown_groups": len({r[key_col] for r in result["rows"]})}
    if total > 5000:
        del result["total"], result["unseen"]
        result.update(at_least=5001, unseen_at_least=5001 - result["shown"])
    else:
        result.update(total=total, unseen=total - result["shown"])
    return result


def query(sql, cancelled=lambda: False, *, evidence_terms=None):
    if cancelled():
        raise Stop("已取消")
    if not isinstance(sql, str) or not sql.strip() or len(sql.encode()) > 8192 or "\0" in sql:
        return failure("argument", "SQL 无效。请传入一条非空 SQLite 查询，不能含空字符，最多 8192 字节。")
    if evidence_terms is not None:
        if (not isinstance(evidence_terms, list) or len(evidence_terms) > 8
                or any(not isinstance(t, str) or not t.strip() or len(t) > 64 for t in evidence_terms)):
            return failure("argument", "evidence_terms 最多 8 个非空关键词，每个最多 64 个字符。")
        evidence_terms = [term.strip() for term in evidence_terms]
    fields, indexes = database.schema_info()
    denied, table_list = None, False

    def permit(action, name, arg, schema, source):
        nonlocal denied, table_list
        denied = refusal(action, name, arg, schema, fields, indexes)
        if action == db.SQLITE_PRAGMA and name.lower() == "table_list":
            table_list = True
        return db.SQLITE_DENY if denied else db.SQLITE_OK

    deadline = monotonic() + 5
    with readonly(permit, cancelled, strict=True) as conn:
        try:
            cursor = conn.execute(sql)
            if not cursor.description:
                return failure("sql", "没有返回结果列。" + SCHEMA_HELP)
            columns = [c[0] for c in cursor.description]
            records = cursor
            if table_list and columns[:2] == ["schema", "name"]:
                records = (r for r in cursor if r[0] == "main" and r[1] in TABLES)
            if evidence_terms:
                result = evidence_window(columns, records, evidence_terms, cancelled, deadline)
                if cancelled():
                    raise Stop("已取消")
                if "error" in result or not result["evidence"]["groups"]:
                    return result
            else:
                result = window(columns, records)
            if cancelled():
                raise Stop("已取消")
            if not result["rows"] and (result.get("total") or result.get("at_least")):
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
