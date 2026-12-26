"""只读快照。SQLite 负责整集计算，行数和字节限制只作用于返回的明细。"""
import hashlib
import json
import sqlite3 as db
import time
from contextlib import closing, contextmanager
from functools import lru_cache
from pathlib import Path

# ── 1. 只读快照路径与业务表/函数白名单 ──
CH07 = Path(__file__).resolve().parents[2] / "ch07"
FILE = CH07 / "product" / "data" / "lerobot.db"
ARCHIVE = CH07 / "materials" / "dataset" / "lerobot.db.gz"
SHA256 = "a8c6e77cf71484be63f53f0170d8212339c109a2a7b36c65de795c97e06b8ddb"
TABLES = ("datasets", "cameras", "tasks")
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


# ── 2. 只读连接与快照 SHA-256 完整性校验 ──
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


# ── 3. 执行层安全上下文（只读模式、查询限额、权限回调与 5 秒超时） ──
@contextmanager
def readonly(permit, cancelled, *, strict=False):
    """校验快照并应用本版 SQL 授权规则。M3 起关闭双引号字符串兼容模式。"""
    schema_info()
    deadline = time.monotonic() + 5
    with closing(open_db()) as conn:
        conn.execute("PRAGMA query_only=ON")
        conn.execute("PRAGMA trusted_schema=OFF")
        if strict and hasattr(db, "SQLITE_DBCONFIG_DQS_DML"):
            conn.setconfig(db.SQLITE_DBCONFIG_DQS_DML, False)  # 未知的双引号列名不能当字符串返回。
        conn.setlimit(db.SQLITE_LIMIT_LENGTH, 65536)
        conn.setlimit(db.SQLITE_LIMIT_COLUMN, 40)
        conn.setlimit(db.SQLITE_LIMIT_EXPR_DEPTH, 80)
        conn.setlimit(db.SQLITE_LIMIT_COMPOUND_SELECT, 12)
        conn.setlimit(db.SQLITE_LIMIT_VARIABLE_NUMBER, 0)
        conn.set_authorizer(permit)
        conn.set_progress_handler(lambda: cancelled() or time.monotonic() > deadline, 5000)
        yield conn


# 4. 每条查询最多展示前 80 行。按编码后的字节数计，约 10 KB 的上限可能更早触发。
# 仍继续计数。超过 5,000 行就停止扫描，用 at_least 和 unseen_at_least 报告下界。
def window(columns, records):
    """只展示能放下的前缀。空集的 total 为 0，首行过长时有记录但 rows 为空。"""
    rows, size, total = [], len(encode(columns).encode()), 0
    for total, row in enumerate(records, 1):
        if total > 5000:
            break
        if total == len(rows) + 1 and total <= 80:
            size += len(encode(row).encode()) + 1
            if size <= 10000:
                rows.append(list(row))
    # shown 是实际送回模型的行数。total 是这条 SQL 返回的总行数，unseen 是两者之差。
    # 同样展示 80 行，全库查询可能还剩 270 行，加 LIMIT 80 后则剩 0 行。
    # 因此 unseen 为 0 也可能只看了全库的一部分。
    result = dict(columns=columns, rows=rows, shown=len(rows))
    if total <= 5000:
        return dict(result, total=total, unseen=total - len(rows))
    return dict(result, at_least=total, unseen_at_least=total - len(rows))
