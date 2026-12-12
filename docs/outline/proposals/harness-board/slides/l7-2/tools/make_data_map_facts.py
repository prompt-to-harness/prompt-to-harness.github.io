#!/usr/bin/env python3
"""第 7 课第 2 节“数据长什么样”画布（pdata）上用到的数字，全部从快照和固定版本的原始文件算出。

用法（先按 courseware/ch07/materials/dataset/README.md 构建快照）：

    uv run --with pyarrow python make_data_map_facts.py
    python3 make_data_map_facts.py --db-only   # 只重算快照里的数字，原始文件的数字沿用已有的 data_map_facts.json

（RoboTwin_clean 是 v3.0 格式，每条数据的描述在 parquet 里，要 pyarrow。）

写出同目录的 data_map_facts.json：每个数字、对应的 SQL 或原始文件链接和结果，进 git；
build-lesson.py 只读这份文件，不手抄数字。
"""

import json
import sqlite3
import sys
import urllib.request
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[6]
DB = ROOT / "courseware" / "ch07" / "materials" / "dataset" / "data" / "lerobot.db"

TOWEL = "RoboCOIN/Agilex_Cobot_Magic_fold_towel_brown"
TOWEL_SHA = "63618b9facde6b8c56d3b05685031c616acd423b"  # 与 datasets.lock.json 一致
DROID = "jnogga/droid_success"
DROID_SHA = "1fac60878954ad6f6e0652b9c11a50660660c220"  # 与 datasets.lock.json 一致
TWIN = "suz22/RoboTwin_clean"
TWIN_SHA = "1a4227f2ccce3148adc786bd0d2d9d7d971a9086"  # 与 datasets.lock.json 一致
RAW = f"https://huggingface.co/datasets/{TOWEL}/resolve/{TOWEL_SHA}/meta/"

SO_WHERE = ("robot_type in ('so100', 'so100_follower', 'so101_follower', 'so_follower', 'bi_so_follower') and fps = 30 "
            "and exists (select 1 from cameras c where c.dataset_id = d.id and c.camera like '%wrist%')")

# (编号, 说明, SQL)。只取一列一行的结果写成一个值，否则写成行列表。
FACTS = [
    ("datasets", "入库数据集", "select count(*) from datasets"),
    ("towel_row", "叠毛巾在 datasets 表里的一行",
     f"select id, robot_type, fps, total_episodes, total_frames, codebase_version, n_cameras, n_tasks from datasets where id = '{TOWEL}'"),
    ("towel_cameras", "叠毛巾在 cameras 表里的行", f"select camera from cameras where dataset_id = '{TOWEL}'"),
    ("towel_tasks", "叠毛巾在 tasks 表里的行", f"select task from tasks where dataset_id = '{TOWEL}'"),
    ("droid_row", "droid_success 的操作次数和任务描述条数",
     f"select total_episodes, n_tasks from datasets where id = '{DROID}'"),
    ("droid_towel_tasks", "droid_success 的任务描述里提到 towel 的条数",
     f"select count(*) from tasks where dataset_id = '{DROID}' and lower(task) like '%towel%'"),
    ("episodes_all", "快照里的数据集按操作次数排开（画分布用，0 次的是说明文件没填，画布上不画）",
     "select id, total_episodes from datasets order by total_episodes"),
    ("episodes_zero", "操作次数为 0 的数据集个数", "select count(*) from datasets where total_episodes = 0"),
    ("fmt_pipe", "一条数据配几种说法、用 | 连成一串的数据集个数", "select count(distinct dataset_id) from tasks where task like '%|%'"),
    ("fmt_at", "几种说法用 @ 连成一条的数据集个数", "select count(distinct dataset_id) from tasks where task like '%@%'"),
    ("fmt_at_example", "@ 连成一条的例子（宇树 G1 挂裤子）",
     "select task from tasks where dataset_id = 'unitreerobotics/G1_Dex1_Hang_Pants' order by task limit 1"),
    ("fmt_long", "有超过 200 个字符的描述的数据集个数", "select count(distinct dataset_id) from tasks where length(task) > 200"),
    ("fmt_long_example", "最长的一条描述（droid 1.0.1）",
     "select task from tasks where dataset_id = 'cadene/droid_1.0.1' order by length(task) desc limit 1"),
    ("fmt_cjk", "有中文描述的数据集", "select dataset_id, task from tasks where task glob '*[一-龥]*' limit 1"),
    ("fmt_junk", "有空的、N/A 或不到 4 个字符的描述的数据集个数",
     "select count(distinct dataset_id) from tasks where trim(task) = '' or task = 'N/A' or length(trim(task)) <= 3"),
    ("fmt_junk_example", "这类描述的例子（droid 1.0.1）",
     "select distinct task from tasks where dataset_id = 'cadene/droid_1.0.1' and (trim(task) = '' or task = 'N/A' or length(trim(task)) <= 3) order by task limit 4"),
    ("twin_row", "RoboTwin_clean 的机器人、数据条数、任务描述条数",
     f"select robot_type, total_episodes, n_tasks from datasets where id = '{TWIN}'"),
    ("task_patterns", "任务描述的几种情况（不含操作次数为 0 的）：没写、只有 1 句、一句对应一批（句数少于数据条数的一半）、差不多每条一句",
     "select case when coalesce(n_tasks, 0) = 0 then 'none' when n_tasks = 1 then 'one' "
     "when n_tasks < total_episodes * 0.5 then 'batch' else 'each' end, count(*) "
     "from datasets where total_episodes > 0 group by 1 order by 2 desc"),
    ("so_match", "第 1 页那句提问（SO-100 / SO-101、30 fps、带手腕摄像头）三条都符合的数据集，按下载量排；SO 系列五种写法同第 3 节",
     f"select id from datasets d where {SO_WHERE} order by downloads desc"),
    ("so_example", "其中下载量最高的一个：机器人、帧率、摄像头、一句任务描述",
     f"select d.id, robot_type, fps, (select group_concat(camera, ', ') from cameras c where c.dataset_id = d.id), "
     f"(select task from tasks t where t.dataset_id = d.id order by source_row limit 1) from datasets d where {SO_WHERE} order by downloads desc limit 1"),
]

# 各项的中位数和范围：对 快照里的数据集逐列排序后取中间值和两端（不含 0 次操作的说明缺失项）
SPREADS = [("total_episodes", "操作次数"), ("n_cameras", "摄像头"), ("n_tasks", "任务描述"), ("fps", "每秒时刻数")]


def pa_buffer(blob):
    import pyarrow as pa
    return pa.BufferReader(blob)


def get(name):
    with urllib.request.urlopen(RAW + name, timeout=60) as r:
        return r.read().decode()


def main():
    db = sqlite3.connect(DB)
    out = {"source": str(DB.relative_to(ROOT)), "facts": {}}
    db_only = "--db-only" in sys.argv
    if db_only:
        out["facts"] = json.loads((HERE / "data_map_facts.json").read_text())["facts"]
    for key, note, sql in FACTS:
        rows = db.execute(sql).fetchall()
        value = rows[0][0] if len(rows) == 1 and len(rows[0]) == 1 else [list(r) for r in rows]
        out["facts"][key] = {"note": note, "sql": sql, "value": value}
    for col, note in SPREADS:
        sql = f"select {col} from datasets where total_episodes > 0 and {col} is not null order by {col}"
        v = [r[0] for r in db.execute(sql)]
        out["facts"][f"spread_{col}"] = {"note": f"{note}：最少、中位数、最多（不含 0 次操作的数据集）", "sql": sql,
                                         "value": [v[0], v[len(v) // 2], v[-1]]}

    if db_only:
        (HERE / "data_map_facts.json").write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n")
        return

    # 原始文件：叠毛巾每次操作的长度（画 387 格）、每个时刻的字段
    episodes = [json.loads(line) for line in get("episodes.jsonl").splitlines() if line.strip()]
    info = json.loads(get("info.json"))
    features = {k: v.get("shape") for k, v in info["features"].items()}
    out["facts"]["towel_episode_lengths"] = {"note": "叠毛巾每次操作记录的时刻数，按编号排列", "sql": RAW + "episodes.jsonl",
                                            "value": [e["length"] for e in episodes]}
    out["facts"]["towel_episode_tasks"] = {"note": "叠毛巾各次操作登记的任务（去重）", "sql": RAW + "episodes.jsonl",
                                          "value": sorted({t for e in episodes for t in e["tasks"]})}
    out["facts"]["towel_features"] = {"note": "叠毛巾每个时刻的字段和形状", "sql": RAW + "info.json", "value": features}
    out["facts"]["towel_fps"] = {"note": "叠毛巾每秒记录的时刻数", "sql": RAW + "info.json", "value": info["fps"]}

    # RoboTwin_clean：每条数据各有一句描述，取前 4 条
    import pyarrow.parquet as pq
    url = f"https://huggingface.co/datasets/{TWIN}/resolve/{TWIN_SHA}/meta/episodes/chunk-000/file-000.parquet"
    with urllib.request.urlopen(url, timeout=120) as r:
        blob = r.read()
    rows = pq.read_table(pa_buffer(blob), columns=["episode_index", "tasks"]).slice(0, 4).to_pylist()
    out["facts"]["twin_first_tasks"] = {"note": "RoboTwin_clean 前 4 条数据各自的任务描述", "sql": url,
                                       "value": [[r["episode_index"], r["tasks"][0]] for r in rows]}

    # droid_success：一条数据登记了几种说法（原始目录里是一个列表，库里存成用 | 连起来的一串）
    url = f"https://huggingface.co/datasets/{DROID}/resolve/{DROID_SHA}/meta/episodes/chunk-000/file_000.parquet"
    with urllib.request.urlopen(url, timeout=300) as r:
        blob = r.read()
    row = pq.read_table(pa_buffer(blob), columns=["episode_index", "tasks"]).slice(0, 1).to_pylist()[0]
    out["facts"]["droid_first_tasks"] = {"note": "droid_success 第 0 条数据登记的几种说法", "sql": url, "value": row["tasks"]}

    (HERE / "data_map_facts.json").write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n")
    f = out["facts"]
    print(f"towel: {len(episodes)} episodes, first two {f['towel_episode_lengths']['value'][:2]}, "
          f"state {features.get('observation.state')}, action {features.get('action')}")


if __name__ == "__main__":
    main()
