"""只读快照。SQLite 负责整集计算，行数和字节限制只作用于返回的明细。"""
import hashlib
import json
import sqlite3 as db
import time
from contextlib import closing
from functools import lru_cache
from pathlib import Path

CH07 = Path(__file__).resolve().parents[2] / "ch07"
FILE = CH07 / "product" / "data" / "lerobot.db"
ARCHIVE = CH07 / "materials" / "dataset" / "lerobot.db.gz"
SHA256 = "a8c6e77cf71484be63f53f0170d8212339c109a2a7b36c65de795c97e06b8ddb"
TABLES = ("datasets", "cameras", "tasks")
SCHEMA_HELP = "用 SELECT 查询 datasets、cameras、tasks 或 sqlite_schema，或用 PRAGMA table_info(表名) 核对字段。"
FUNCTIONS = set("""
abs avg cast coalesce count dense_rank first_value glob group_concat ifnull instr
json_array_length json_extract json_group_array json_valid lag last_value lead length
like lower ltrim max min nullif printf rank replace round row_number rtrim substr
substring sum total trim typeof upper iif
""".split())


def encode(obj):
    return json.dumps(obj, ensure_ascii=False, allow_nan=False, separators=(",", ":"))


class Stop(Exception):
    """仅携带可公开的停止原因。"""


def open_db():
    return db.connect(FILE.resolve().as_uri() + "?mode=ro&immutable=1", uri=True)


@lru_cache(maxsize=1)
def verified_schema(path, signature):
    # 文件变化时重新校验。只从已核实的快照获取字段和索引名。
    with path.open("rb") as f:
        if hashlib.file_digest(f, "sha256").hexdigest() != SHA256:
            raise Stop("快照校验失败")
    with closing(open_db()) as conn:
        fields = {t: [r[1] for r in conn.execute(f"PRAGMA main.table_info({t})")] for t in TABLES}
        indexes = {r[1].lower() for t in TABLES for r in conn.execute(f"PRAGMA main.index_list({t})")}
    names = "，".join(f"{t}({', '.join(cols)})" for t, cols in fields.items())
    return f"已核对的业务表字段为 {names}。", indexes


def schema_info():
    stat = FILE.stat()
    return verified_schema(FILE, (stat.st_dev, stat.st_ino, stat.st_size, stat.st_mtime_ns, stat.st_ctime_ns))


def catalog():
    schema_info()
    with closing(open_db()) as conn:
        conn.row_factory = db.Row
        items = {}
        for row in conn.execute("SELECT id, robot_type, fps, n_cameras, codebase_version, license FROM datasets"):
            cameras = [r[0] for r in conn.execute(
                "SELECT DISTINCT camera FROM cameras WHERE dataset_id=? ORDER BY camera", (row["id"],))]
            items[row["id"]] = dict(row, cameras=cameras)
        return items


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


def query(sql, cancelled=lambda: False):
    if cancelled():
        raise Stop("已取消")
    if not isinstance(sql, str) or not sql.strip() or len(sql.encode()) > 8192 or "\0" in sql:
        return failure("argument", "SQL 无效。请传入一条非空 SQLite 查询，不能含空字符，最多 8192 字节。")
    fields, indexes = schema_info()
    denied, table_list = None, False

    def permit(action, name, arg, schema, source):
        nonlocal denied, table_list
        denied = refusal(action, name, arg, schema, fields, indexes)
        if action == db.SQLITE_PRAGMA and name.lower() == "table_list":
            table_list = True
        return db.SQLITE_DENY if denied else db.SQLITE_OK

    deadline = time.monotonic() + 5
    with closing(open_db()) as conn:
        conn.execute("PRAGMA query_only=ON")
        conn.execute("PRAGMA trusted_schema=OFF")
        if hasattr(db, "SQLITE_DBCONFIG_DQS_DML"):
            conn.setconfig(db.SQLITE_DBCONFIG_DQS_DML, False)  # 未知的双引号列名不能当字符串返回。
        conn.setlimit(db.SQLITE_LIMIT_LENGTH, 65536)
        conn.setlimit(db.SQLITE_LIMIT_COLUMN, 40)
        conn.setlimit(db.SQLITE_LIMIT_EXPR_DEPTH, 80)
        conn.setlimit(db.SQLITE_LIMIT_COMPOUND_SELECT, 12)
        conn.setlimit(db.SQLITE_LIMIT_VARIABLE_NUMBER, 0)
        conn.set_authorizer(permit)
        conn.set_progress_handler(lambda: cancelled() or time.monotonic() > deadline, 5000)
        try:
            cursor = conn.execute(sql)
            if not cursor.description:
                return failure("sql", "没有返回结果列。" + SCHEMA_HELP)
            columns = [c[0] for c in cursor.description]
            records = cursor
            if table_list and columns[:2] == ["schema", "name"]:
                records = (r for r in cursor if r[0] == "main" and r[1] in TABLES)
            rows, size, total = [], len(encode(columns).encode()), 0
            for total, row in enumerate(records, 1):
                if total > 5000:
                    break
                if total == len(rows) + 1 and total <= 80:
                    size += len(encode(row).encode()) + 1
                    if size <= 10000:
                        rows.append(list(row))
            if cancelled():
                raise Stop("已取消")
            if total and not rows:
                return failure("limit", "单行超过展示上限，请少选几列或用 substr 分段读取。")
            result = dict(columns=columns, rows=rows, shown=len(rows))
            if total <= 5000:
                return dict(result, total=total, unseen=total - len(rows))
            return dict(result, at_least=total, unseen_at_least=total - len(rows))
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
