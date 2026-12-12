"""第 7 课开篇（P46、P44、P45）画面和口播里引用的数字，全部从快照算出。

用法（先按 ../dataset/README.md 构建快照）：

    python3 make_opening_facts.py

写出：
- facts.json：每个数字、对应的 SQL 和结果，进 git；
- out/datasets.csv：课程快照的主表，P45-2“直接问模型”时整份贴给模型，不进 git。
"""

import csv
import json
import sqlite3
from pathlib import Path

HERE = Path(__file__).resolve().parent
DB = HERE.parent / "dataset" / "data" / "lerobot.db"

SO = "(lower(robot_type) like 'so10%' or lower(robot_type) in ('so_follower','bi_so_follower'))"
WRIST = "exists (select 1 from cameras c where c.dataset_id = d.id and lower(c.camera) like '%wrist%')"

# (编号, 用在哪, 说明, SQL)。只取一列的结果写成一个值，多列写成行列表。
FACTS = [
    ("datasets", "P44-3", "入库数据集", "select count(*) from datasets"),
    ("cameras", "P44-3", "cameras 表行数", "select count(*) from cameras"),
    ("tasks_stored", "P44-3 P45-1", "tasks 表行数（每个数据集的任务描述全部保留）", "select count(*) from tasks"),
    ("tasks_real", "P45-1", "上游任务记录条数（n_tasks 之和，等于 tasks 表行数）", "select sum(n_tasks) from datasets"),
    ("tasks_texts", "P45-1", "不同任务描述条数（同一数据集里文字相同的记录算一条，n_task_texts 之和）",
     "select sum(n_task_texts) from datasets"),
    ("tasks_stored_chars", "P45-1", "快照里任务描述的总字符数", "select sum(length(task)) from tasks"),
    ("g1_spellings", "P44-4", "robot_type 含 g1 的写法和各自个数",
     "select robot_type, count(*) from datasets where lower(robot_type) like '%g1%' group by 1 order by 2 desc"),
    ("franka_spellings", "P44-4", "Franka 系列的写法和各自个数",
     "select robot_type, count(*) from datasets where lower(robot_type) like '%franka%' "
     "or lower(robot_type) like '%panda%' or lower(robot_type) = 'fr3' group by 1 order by 2 desc"),
    ("robot_type_unclear", "P44-4", "robot_type 为空、空字符串或 unknown",
     "select count(*) from datasets where robot_type is null or trim(robot_type) in ('', 'unknown')"),
    ("wrist_spellings", "P44-4", "摄像头名含 wrist 的写法（前 12 种）和出现次数",
     "select camera, count(*) from cameras where lower(camera) like '%wrist%' group by 1 order by 2 desc, 1 limit 12"),
    ("wrist_spelling_count", "P44-4", "摄像头名含 wrist 的写法种数",
     "select count(distinct camera) from cameras where lower(camera) like '%wrist%'"),
    ("cup_hits_cupboard", "P44-4", "任务含 cupboard 的数据集（搜 cup 会误中）",
     "select count(distinct dataset_id) from tasks where lower(task) like '%cupboard%'"),
    ("fold_hits_folder", "P44-4", "任务含 folder 的数据集（搜 fold 会误中）",
     "select count(distinct dataset_id) from tasks where lower(task) like '%folder%'"),
    ("tasks_joined_by_at", "P44-4", "用 @ 把几种说法连在一起的任务描述",
     "select count(*) from tasks where task like '%@%'"),
    ("row_g1", "P44-3", "真实数据一行：宇树 G1",
     "select id, author, license, downloads, robot_type, fps, total_episodes, n_cameras, n_tasks "
     "from datasets where id = 'unitreerobotics/G1_Dex1_Hang_Pants'"),
    ("row_g1_cameras", "P44-3", "这一行的摄像头",
     "select camera from cameras where dataset_id = 'unitreerobotics/G1_Dex1_Hang_Pants' order by camera"),
    ("row_droid", "P44-3", "对比一行：DROID",
     "select id, author, license, downloads, robot_type, fps, total_episodes, n_cameras, n_tasks "
     "from datasets where id = 'cadene/droid_1.0.1'"),
    ("demo_towel", "P44-2", "任务同时含 fold 和 towel 的数据集数（开发集 D13 的候选；另有人工确认的参考名单）",
     "select count(distinct dataset_id) from tasks where lower(task) like '%fold%' and lower(task) like '%towel%'"),
    ("demo_so_30fps_wrist", "P44-2", "成品演示：SO-100/101 系列、30 fps、带手腕摄像头",
     f"select count(*) from datasets d where {SO} and fps = 30 and {WRIST}"),
    ("demo_so_follower_literal", "P3-3", "照字面查：robot_type 是 so_follower、30 fps、带手腕摄像头（与核对全部型号写法后的结果对照）",
     f"select count(*) from datasets d where robot_type = 'so_follower' and fps = 30 and {WRIST}"),
    ("demo_spot", "P44-2", "成品演示：Spot（与开发集 D24 同口径），应为 0",
     "select count(*) from datasets where lower(robot_type) like '%spot%' or lower(id) like '%spot%'"),
    ("direct_count_30fps", "P45-2", "直接问模型·计数：帧率 30 fps 的数据集有多少个",
     "select count(*) from datasets where fps = 30"),
    ("direct_count_unitree", "P45-2", "直接问模型·计数：unitreerobotics 发布了多少个数据集",
     "select count(*) from datasets where author = 'unitreerobotics'"),
    ("direct_top_episodes", "P45-2", "直接问模型·排序：episode 最多的 5 个（第 5、6 名不并列）",
     "select id, total_episodes from datasets order by total_episodes desc limit 6"),
]

CSV_SQL = ("select id, author, license, downloads, robot_type, fps, total_episodes, n_cameras "
           "from datasets order by id")


def main():
    con = sqlite3.connect(DB)
    facts = {}
    for key, used_in, what, sql in FACTS:
        rows = con.execute(sql).fetchall()
        value = rows[0][0] if len(rows) == 1 and len(rows[0]) == 1 else [list(r) for r in rows]
        facts[key] = {"used_in": used_in, "what": what, "sql": sql, "value": value}
    (HERE / "facts.json").write_text(json.dumps(facts, ensure_ascii=False, indent=1) + "\n")

    out = HERE / "out"
    out.mkdir(exist_ok=True)
    cur = con.execute(CSV_SQL)
    with open(out / "datasets.csv", "w", newline="") as f:
        w = csv.writer(f)
        w.writerow([c[0] for c in cur.description])
        w.writerows(cur)
    print(f"facts.json: {len(facts)} 项；out/datasets.csv: {(out / 'datasets.csv').stat().st_size} 字节")


if __name__ == "__main__":
    main()
