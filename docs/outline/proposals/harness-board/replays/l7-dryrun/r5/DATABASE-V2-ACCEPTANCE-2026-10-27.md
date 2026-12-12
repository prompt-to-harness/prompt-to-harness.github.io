# 数据库任务记录保真：验收报告

日期：2026-10-27。依据：[交接文档](DATABASE-V2-HANDOFF-2026-10-27.md)。状态：候选库通过验收，2026-10-27 已按讲师要求替换课程素材目录的 `data/lerobot.db`（旧库留作 `data/lerobot.v1.db`），评测集、开场素材、第 7 课第 2 节的数据地图已重跑；r5 起点和 direct-v1 按讲师要求暂不改动。

## 交付物

| 素材 | 位置 | 大小 | 状态 |
| --- | --- | --- | --- |
| 构建脚本 | [build_snapshot.py](../../../../../../../courseware/ch07/materials/dataset/build_snapshot.py)（公开仓库，未提交） | — | 已改 |
| 验收脚本 | [verify_snapshot.py](../../../../../../../courseware/ch07/materials/dataset/verify_snapshot.py)（公开仓库，未提交） | — | 新增 |
| 测试夹具 | [test_build_snapshot.py](../../../../../../../courseware/ch07/materials/dataset/test_build_snapshot.py)（公开仓库，未提交） | 10 项 | 新增，全部通过 |
| 候选库 | `courseware/ch07/materials/dataset/data/lerobot.v2.db`（不进 git） | 145,764,352 字节 | 已建成；SHA-256 `3894c28a3c3120e23fd32030953529f3a70f039045a5f2a603e4b0d9d85fdb8b` |
| 候选库 manifest | `courseware/ch07/materials/dataset/data/lerobot.v2.manifest.json`（不进 git） | 273 KB | 400 项逐个记状态和源文件哈希 |
| 源文件缓存 | `courseware/ch07/materials/dataset/data/raw/`（不进 git） | 78 MB，736 个文件 | 每个文件旁有 `.status.json`（状态、字节数、SHA-256） |
| 旧库 | `courseware/ch07/materials/dataset/data/lerobot.db` 与 r5 `start/data/lerobot.db` | 107,343,872 字节 | 未改动，SHA-256 仍为 `aadfbf0e…` |

复现：

```bash
cd courseware/ch07/materials/dataset
python3 -m venv .venv && .venv/bin/pip install pyarrow
.venv/bin/python build_snapshot.py build --out data/lerobot.v2.db          # 联网，约 80 秒；已有缓存时加 --offline，约 4 秒
.venv/bin/python verify_snapshot.py --db data/lerobot.v2.db --old data/lerobot.db
.venv/bin/python -m unittest test_build_snapshot
```

## 新库和旧库的差别

| 项 | 旧库 | 新库 |
| --- | ---: | ---: |
| 数据集 | 370 | 370（同一批 id） |
| `tasks` 行数 | 1,086,862 | 1,102,449 |
| 不同任务文字 | 403,182 | 403,182 |
| 有任务记录的数据集 | 366 | 366 |
| `cameras` 行数 | 1,339 | 1,339（多了 `feature_key` 完整键） |

**旧库合并掉的源记录共 15,587 条，只出在 4 个数据集**，其余 362 个数据集逐条一致：

| 数据集 | 源记录 | 不同文字 | 旧库少了 |
| --- | ---: | ---: | ---: |
| `jnogga/droid_failure` | 13,747 | 1 | 13,746（13,747 条全是空字符串） |
| `jnogga/droid_success` | 53,282 | 51,857 | 1,425 |
| `jnogga/droid_success_high_quality` | 16,767 | 16,392 | 375 |
| `meituan/LIBERO-X` | 428 | 387 | 41 |

其他发现：

- 原来没有任务记录的 4 个数据集，`tasks.jsonl` 和 `tasks.parquet` 都确认是 HTTP 404，状态记为 `missing`，`n_tasks` 为 NULL（旧库是 0）。
- 原来“读不到 `info.json`”的 18 个，确认都是 HTTP 404；12 个 gated 的仍按锁定清单跳过。
- `JUNTAO123/something_something_v2_lerobot` 的 174 条记录，上游把 `task_index` 写成字符串（`"0"`），原样保留为文字类型。
- 150 条记录带 `task_index`、`task` 以外的源字段（例如 `task_name`），保存在 `extra`。
- 10 个数据集上游 `info.json` 声明的任务数和源文件行数不同（例如 `cadene/droid_1.0.1` 声明 0、实际 49,607 行；6 个 RoboCOIN／宇树数据集声明 2、实际 1 行），列在候选 manifest 的 `declared_vs_rows`。

## 验收结果

| 编号 | 结果 | 证据 |
| --- | --- | --- |
| T01 范围 | 通过 | lock 400 项在 manifest 里都有状态，revision 全部与 lock 一致；入库 370 个，与旧库的 id 完全相同 |
| T02 逐条对应 | 通过 | 验收脚本用另写的解析器重读缓存的源文件，1,102,449 行逐条比对（行号、`task_index` 及类型、原文、其他字段），无不一致；缓存文件哈希全部相符 |
| T03 原文与编号 | 通过 | 含首尾空格、空字符串或 `|` 的 84,082 行一并逐字比对；编号重复的 0 组，缺编号的 0 行；文字类型的编号原样保留 |
| T04 失败可识别 | 通过（测试夹具） | 10 项人工夹具：文字相同编号不同全部保留、编号重复保留、缺编号为 NULL、原文含空格和 `|`、损坏的 JSONL 行记为 `partial`、确认 404 后才读 Parquet、不认识的列记为 `unsupported`、403 记为 `denied`、超时记为 `error` 且不写缓存、完整摄像头键。夹具只验证程序行为，不代表真实数据里出现过这些情况；本次真实构建没有出现 `partial`／`unsupported`／`denied`／`error` |
| T05 计数口径 | 通过 | 每个数据集 `n_tasks` 等于行数、`n_task_texts` 等于不同文字数；非 `ok` 的数据集 `n_tasks` 为 NULL |
| T06 失败隔离 | 通过 | 构建前后旧库和旧 manifest 的 SHA-256 不变；脚本拒绝覆盖已存在的输出，先写临时文件，成功后才改名；夹具验证了构建中途崩溃时不留下输出文件 |
| T07 可重复 | 通过 | 用同一份缓存离线构建两次，三张表按主键排序后的记录摘要相同（`9a7c3a29…`） |
| T08 下游回归 | 通过，有数字变化 | 见下一节 |

真实样例：叠毛巾 1 行（`task_index=0`，`Fold towels.` 保留句号）；DROID 53,282 行、编号 0–53281 不重复、51,857 种文字、声明 53,282；`physical-intelligence/libero`（v2.0）40 行，与源文件一致。

资源：联网全量构建 80 秒，峰值内存约 330 MB；离线重建约 4 秒；验收约 14 秒。没有调用大模型。

## 下游素材的变化（T08）

在临时目录里分别对旧库和新库跑一遍，正式文件都没有覆盖。

| 素材 | 变化 | 换库时要做的事 |
| --- | --- | --- |
| 评测集（开发集 34 条、留出集 18 条，加上 `not_in_set` 共 54 条源定义） | 标准答案全部不变 | 重跑 `make_evals.py`，更新文件里的快照哈希 |
| 开场素材 `opening/facts.json` | `tasks_stored`、`tasks_real` 都从 1,086,862 变为 1,102,449，两者从此相等；任务总字符数 63,096,388 → 63,241,083；其余各项不变 | `tasks_real` 原来的说明是“真实任务描述条数（n_tasks 之和）”，要改口径或改成“源记录数 vs 不同文字数”；核对讨论板上引用这几个数字的单元 |
| 第 7 课第 2 节数据地图 `l7-2/tools/data_map_facts.json` | DROID 的 `n_tasks` 51,857 → 53,282（图上不显示）；DROID 任务里提到 towel 的条数 5,167 → 5,243；“任务描述的几种情况”中“只有 1 句”237 → 236、“差不多每条一句”18 → 19（`droid_failure` 换了类）；任务描述条数分布的最小值 0 → 1（缺失的 4 个改成 NULL，不再算 0） | 重跑 facts 和图，重建第 7 课第 2 节的页面；页面上“任务描述 N 条”现在指源记录条数 |
| 第 7 课第 3 节 `l7-3/tools/workflow_facts.json` | 不变 | 换库后重跑确认 |
| r5 direct-v1 | 能直接读新库：计数和召回正常，自带测试通过；新列不在列白名单里，`select * from tasks` 会被拒绝；召回频次的含义从“几个数据集含这句”变成“源记录条数” | 决定让它用新库时，再把新列补进 `store.py` 的列白名单和列含义 |
| `dataset/README.md`、r5 起点 SPEC／REQUIREMENT、`opening/README.md` | 表结构、`--max-tasks`、行数、库大小等说明过时 | 换库时一起改 |

## 过程中的坑

- 第一版表结构给 `tasks` 加了普通主键，库从 107 MB 涨到 210 MB，因为主键另建了一份索引。改成聚簇主键（`without rowid`）后是 146 MB，多出来的部分是新增的几列。已写进 `build_snapshot.py`。
- 仓库根目录的 `.venv` 里没有 pyarrow；数据目录下的 `.venv` 照 README 新建后安装成功（pyarrow 21.0.0）。

## 待讲师决定

- 是否用候选库替换 `data/lerobot.db`，并同步更新上面列出的素材和说明；
- 是否提交 `build_snapshot.py`、`verify_snapshot.py`、`test_build_snapshot.py`（公开仓库，提交前跑 `make check`）。

## 替换记录（2026-10-27）

- 旧库挪到 `data/lerobot.v1.db`（旧 manifest 复制为 `data/lerobot.v1.manifest.json`），再用 `--offline` 构建到默认路径。新 `data/lerobot.db` 与候选库逐字节相同（SHA-256 `3894c28a…`），验收重跑全部通过。回退：把 `lerobot.v1.db` 改回 `lerobot.db`，用 `lerobot.v1.manifest.json` 覆盖 `manifest.json`，再重跑下面三项。
- 评测集：重跑 `make_evals.py`，开发集 34 条、留出集 18 条的期望答案和替换前逐条相同，只有文件里的快照哈希变了。
- 开场素材：重跑 `make_opening_facts.py`。`tasks_real` 的说明改为“上游任务记录条数（n_tasks 之和，等于 tasks 表行数）”，另加 `tasks_texts`（不同任务描述条数，1,086,862）；`facts.json` 现为 23 项。
- 第 7 课第 2 节：重跑 `make_data_map_facts.py` 和 `build-lesson.py`。页面上只有两处变化：“只有 1 句”237 → 236 个，“差不多每条一句”18 → 19 个；`index.html`、`script.json` 不变。
- 说明：`courseware/ch07/materials/dataset/README.md`（文件表、重建步骤、表结构、行数、数据里的坑）和 `opening/README.md`（库大小、facts 项数）已更新。
- 未改：r5 起点的 `start/data/lerobot.db`、SPEC、REQUIREMENT，以及 direct-v1。第 7 课第 3 节的数字不受影响，没有重跑。
