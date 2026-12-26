"""M3 每次回答独享的只读结果。原始行留在程序里，模型按返回的游标读取。"""
from dataclasses import dataclass, field

from database import encode, window

# 遵守原工具的 5000 行计数边界。限制单次回答持有的序列化数据量。
MAX_BYTES = 16 * 1024 * 1024


@dataclass
class Result:
    columns: list
    rows: list
    compact: tuple
    starts: dict = field(default_factory=lambda: {"p1": 0})

    def page(self, key, token, detail):
        start = self.starts[token]
        indices = self.compact if not detail else ()
        columns = [self.columns[i] for i in indices] if indices else self.columns
        batch = self.rows[start:start + 80]
        if indices:
            batch = [tuple(row[i] for i in indices) for row in batch]
        block = window(columns, batch)
        if batch and not block["shown"]:
            return {"code": "limit", "error": "本页首行超过展示上限，请减少列或用 substr 分段读取。"}
        end = start + block["shown"]
        total = len(self.rows)
        next_page = None
        if end < total:
            next_page = f"p{end + 1}"
            self.starts[next_page] = end
        block.update(result_id=key, page_token=token, first=start + 1, total=total,
                     unseen=total - end, next_page=next_page)
        if indices:
            block["deferred"] = ["features"]
        return block


class Results:
    def __init__(self):
        self.items = {}
        self.remaining = MAX_BYTES

    def first(self, columns, records, detail):
        rows = []
        size = 0

        def capture():
            nonlocal size
            for row in records:
                if size <= self.remaining:
                    size += len(encode(row).encode()) + 1
                    if size <= self.remaining:
                        rows.append(row)
                yield row

        # 只消费一次原查询，沿用原版展示/计数边界，包括超限时的下界。
        original = window(columns, capture())
        if "at_least" in original or size > self.remaining:
            if original.get("unseen") or original.get("unseen_at_least"):
                original["hint"] = "结果超出本次托管容量。请缩小范围、精简列或用稳定排序按已展示行数续查。"
            return original
        names = [c.lower() for c in columns]
        compact = ()
        if (not detail and len(rows) > 1 and "features" in names
                and ("id" in names or "dataset_id" in names)):
            compact = tuple(i for i, name in enumerate(names) if name != "features")
        if not compact and not original["unseen"]:
            return original
        result = Result(columns, rows, compact)
        key = f"r{len(self.items) + 1}"
        page = result.page(key, "p1", detail)
        if "error" not in page:
            self.items[key] = result
            self.remaining -= size
        return page

    def read(self, key, token, detail):
        saved = self.items.get(key)
        if saved is None or token not in saved.starts:
            return {"code": "argument", "error": "结果或页码无效，请使用本次返回的 result_id 和 page_token 或 next_page。"}
        return saved.page(key, token, detail)
