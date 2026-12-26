"""离线核对四版逐题数据，重算成绩、能力分组和增退题。无需 Inspect AI。"""

import csv
import json
from decimal import Decimal
from pathlib import Path
from statistics import median

HERE = Path(__file__).resolve().parent
BATCHES = ("M1-E01", "M2-E02", "M3-E03", "M4-S01")
REQUEST_LIMIT = 6


def read(name):
    return (HERE / name).read_text(encoding="utf-8")


def collect():
    questions = json.loads(read("../../../ch07/materials/dataset/evals/queries.json"))
    ids = [q["id"] for q in questions["queries"]]
    if len(set(ids)) != 34:
        raise ValueError("请核对题号数量")
    runs = {batch: {} for batch in BATCHES}
    for row in csv.DictReader(read("results.csv").splitlines()):
        batch, qid = row.pop("batch"), row.pop("id")
        if batch not in runs or qid in runs[batch]:
            raise ValueError(f"{batch} 未登记或 {qid} 重复")
        row["seconds"] = Decimal(row["seconds"])
        for key in row.keys() - {"seconds", "stop"}:
            row[key] = int(row[key])
        if not (0 <= row["whole"] <= row["auto"] <= row["delivered"] <= 1
                and 0 <= row["receipts"] <= row["requests"] <= REQUEST_LIMIT
                and row["requests"] > 0):
            raise ValueError(f"请核对 {batch} {qid} 的判定与请求记录")
        runs[batch][qid] = row
    if any(list(run) != ids for run in runs.values()):
        raise ValueError("全量批次题号、排序或分母有误")
    return runs


def main():
    groups = json.loads(read("groups.json"))
    early = set(groups["previous"])
    previous = None
    for batch, run in collect().items():
        def total(key):
            return sum(row[key] for row in run.values())

        passed = {k for k, r in run.items() if r["whole"]}
        missing = [k for k, r in run.items() if not r["delivered"]]
        reviewed = [k for k, r in run.items() if r["auto"] != r["whole"]]
        print(batch, f"整题 {len(passed)}/{len(run)}，程序 {total('auto')}，交付 {total('delivered')}")
        if not early <= run.keys() or len(early) != len(groups["previous"]):
            raise ValueError("早期接触题目中有未知或重复题号")
        last = {k for k, r in run.items() if r["requests"] == REQUEST_LIMIT}
        for label, subset in [("早期接触", early), ("其余题", run.keys() - early), ("用尽请求次数", last)]:
            print(f"  {label} {len(passed & subset)}/{len(subset)}")
        print("  未交付", *missing or ["无"])
        print("  复核改判", *reviewed or ["无"])
        if previous is not None:
            print("  新增通过", *sorted(passed - previous) or ["无"])
            print("  退步", *sorted(previous - passed) or ["无"])
        previous = passed
        for name, ids in groups["groups"].items():
            if not set(ids) <= run.keys() or len(set(ids)) != len(ids):
                raise ValueError(f"{name} 分组中有未知或重复题号")
            print(f"  {name} {len(passed.intersection(ids))}/{len(ids)}，目标至少 {groups['minimum'][name]} 题")
        print(f"  请求 {total('requests')}，回执 {total('receipts')}，查询 {total('queries')}")
        inputs, outputs = total("input_tokens"), total("output_tokens")
        print(f"  已知 Token {inputs + outputs:,}，输入 {inputs:,}，输出 {outputs:,}")
        middle = median(r["seconds"] for r in run.values())
        print(f"  各题合计 {total('seconds')} 秒，中位数 {middle:.1f} 秒")


if __name__ == "__main__":
    main()
