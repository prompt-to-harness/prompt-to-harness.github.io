# 数据库修改交接：任务记录保真

日期：2026-10-27（Asia/Shanghai）。状态：已实施并替换课程素材目录的数据库（r5 起点和 direct-v1 暂不改动），见[验收报告](DATABASE-V2-ACCEPTANCE-2026-10-27.md)。

本文面向接手修改数据准备程序的开发者。此次交付只有交接文档；没有修改数据库、导入代码、SPEC、产品页面或运行中的服务。

## 1. 修改目的与范围

讲师确认的原则：把 Hugging Face 上的源数据拿过来，保留原始记录和编号；准备数据库时不合并记录。读取、校验和统计由代码完成，不交给大模型。

**本轮只做一件事：任务记录保真。** 上游任务表的每一条记录逐条入库，保留原始编号和原文，不按文字去重、不截断、不静默丢弃。

本轮明确不做：

- **操作记录（episode）不进库。** 不导入操作目录、任务与操作的对应关系、数据文件位置，也不保存视频或逐时刻数据。要不要做操作级别，取决于第 7、8 课的产品要不要回答“某类任务一共录了多少段”这类问题，这是产品范围的决定，另行讨论；届时先估算规模（当前 370 个数据集共约 571 万次操作，59 个各超过 1 万次）。
- 不改产品的输出层级（仍按数据集返回结果），不改 SPEC 的产品规则。
- 不更新锁定清单：沿用 2026-10-22 的 400 项和各自的 revision，新旧库可以直接对比。
- 不改 `datasets` 表里 `tags`、`last_modified` 等字段的现有提取方式。

## 2. 当前数据库的真实现状

### 2.1 核查对象

| 对象 | 路径或标识 |
| --- | --- |
| 当前产品默认数据库 | r5/start/data/lerobot.db |
| 产品默认路径的代码依据 | [direct-v1/workflow.py:14](direct-v1/workflow.py)；命令行仍可覆盖路径，本文没有核验运行进程的实际启动参数 |
| 数据准备程序 | [build_snapshot.py](../../../../../../../courseware/ch07/materials/dataset/build_snapshot.py) |
| 来源范围和 revision | [datasets.lock.json](../../../../../../../courseware/ch07/materials/dataset/datasets.lock.json) |
| 当前构建记录 | [manifest.json](../../../../../../../courseware/ch07/materials/dataset/manifest.json) |
| 当前数据库 SHA-256 | `aadfbf0e733ad5b2c1bfccccf5c5067cb5c73d804f91f3808d097d8031d50c37` |
| 当前数据库大小 | 107,343,872 字节 |

课程素材目录中的 `courseware/ch07/materials/dataset/data/lerobot.db` 与上面的 r5 起点数据库 SHA-256 相同。工作区存在其他会话的改动；接手者应重新检查文件，不能把当前工作区直接等同于某个已提交版本。

锁定清单包含 400 个数据集，当前库收录 370 个：12 个因 `gated` 标记跳过，18 个未获得 `info.json`，另有 4 个入库但没有任务记录（`Embodied-AI-6/eval_act`、`Embodied-AI-6/eval_pi0.5`、`k1000dai/behavior1k-only-rgb`、`robot-learning-group47/eval_1_full_prompt_smolvla_blue_v2`）。这些是 2026-10-25 构建当次的状态。

### 2.2 三张表

| 表 | 行数 | 一行含义 | 字段 |
| --- | ---: | --- | --- |
| `datasets` | 370 | 一个数据集的部分说明 | `id, author, license, downloads, likes, last_modified, robot_type, fps, total_episodes, total_frames, codebase_version, n_cameras, tags, n_tasks` |
| `cameras` | 1,339 | 一个摄像头特征名的最后一段 | `dataset_id, camera` |
| `tasks` | 1,086,862 | 一个数据集内去重后的任务文字 | `dataset_id, task` |

全库不同任务文字 403,182 条；`datasets.n_tasks` 等于该数据集在 `tasks` 里的行数，即去重后的文字数，不是上游任务记录数。格式版本 v2.0 有 22 个、v2.1 有 103 个、v3.0 有 245 个。

### 2.3 现有导入对任务做了哪些有损处理

依据 [读取任务的代码](../../../../../../../courseware/ch07/materials/dataset/build_snapshot.py) 与 [构建及写入代码](../../../../../../../courseware/ch07/materials/dataset/build_snapshot.py)：

1. JSONL 只取 `task` 字段，`task_index` 和其他字段都丢掉；某行解析失败直接跳过，不留记录。
2. Parquet 找 `task` 列，没有就找 `__index_level_0__`，再没有就**取第一列**；`task_index` 丢掉。
3. 同一数据集的文字执行 `sorted(set(tasks))` 后写入，相同文字的不同源记录只剩一条。
4. `--max-tasks` 可以截断写入条数（当前快照未使用）。
5. `get()` 对 401/403/404、超时和其他异常一律返回 `None`。`tasks.jsonl` 读取超时会被当成“没有这个文件”，转去找 `tasks.parquet`，最后记成 `missing`。
6. 摄像头特征键只保留最后一段（如 `observation.images.cam_high` 存成 `cam_high`）。
7. 构建程序先删除已有输出文件再重建；`--out` 写到别处时仍会改写默认位置的 `manifest.json`。

操作记录没有被脚本删除，而是从未导入；RoboCOIN 叠毛巾数据集只有 1 条任务、387 次操作，这是上游数据本来的结构（[info.json](https://huggingface.co/datasets/RoboCOIN/Agilex_Cobot_Magic_fold_towel_brown/blob/63618b9facde6b8c56d3b05685031c616acd423b/meta/info.json)、[tasks.jsonl](https://huggingface.co/datasets/RoboCOIN/Agilex_Cobot_Magic_fold_towel_brown/blob/63618b9facde6b8c56d3b05685031c616acd423b/meta/tasks.jsonl)：1 行，`task_index=0`，`Fold towels.`）。

## 3. 用真实数据说明合并造成的丢失

来源：`jnogga/droid_success`，revision `1fac60878954ad6f6e0652b9c11a50660660c220`，格式 v3.0。2026-10-27 读取固定版本的 [meta/tasks.parquet](https://huggingface.co/datasets/jnogga/droid_success/blob/1fac60878954ad6f6e0652b9c11a50660660c220/meta/tasks.parquet)（2,349,618 字节）核实：

| 核查项 | 结果 |
| --- | ---: |
| 上游 `info.json` 声明的 `total_tasks` | 53,282 |
| 源任务表实际行数（列为 `task_index`、`task`） | 53,282 |
| `task_index` 不同取值（0–53281，无重复） | 53,282 |
| 不同任务文字 | 51,857 |
| 当前本地库 `tasks` 行数和 `n_tasks` | 51,857 |

**现有脚本把这个数据集的 1,425 条源任务记录合并掉了**：它们的文字与其他记录相同，但各有自己的 `task_index`。其他数据集的丢失量要等新版构建后逐个统计，不能从这一个例子外推。

## 4. 下一版应该是什么样子

### 4.1 表结构

在现有表上**只加列、不改已有列的位置和名字**，产品里 `SELECT dataset_id, task FROM tasks` 这类查询不用改。

| 表 | 改动 |
| --- | --- |
| `tasks` | 一行改为一条源任务记录。新增 `task_index`（原始编号，保留原始类型；源记录没有就为 NULL，不补造）、`source_file`（`meta/tasks.jsonl` 或 `meta/tasks.parquet`）、`source_row`（源文件内从 0 开始的行号）、`extra`（`task_index`、`task` 以外的源字段，JSON 文本，没有为 NULL）。主键为 `(dataset_id, source_file, source_row)`；不用 `task` 或 `task_index` 做唯一键，编号重复的记录也全部保留 |
| `datasets` | `n_tasks` 改为该数据集的源任务记录条数（等于 `tasks` 行数）。新增 `n_task_texts`（不同任务文字数）、`declared_total_tasks`（`info.json` 的 `total_tasks` 原值）、`revision`（锁定的 sha）、`tasks_status`（见 4.3） |
| `cameras` | 保留 `camera`（短名，现有查询照常用）；新增 `feature_key`（完整特征键）。两个完整键短名相同时各自一行 |

`n_tasks` 的含义从“不同文字数”变成“源记录数”，是有意的、公开的变化：所有引用它的说明都要同步改（见第 6 节），不能只改数据不改说明。

### 4.2 读取规则

- 任务原文原样入库：大小写、标点、首尾空格、空字符串、`|` 等都不处理。v2 的 JSONL 逐行读取；v3 的 Parquet 读 `task_index` 和 `task` 两列（`task` 也可能存为 `__index_level_0__`，这一种按已知格式处理）。
- 遇到不认识的列结构，该数据集记为 `unsupported`，报错并列入 manifest，不猜列、不取第一列。
- JSONL 某行解析失败，记下数据集、行号和错误，该数据集记为 `partial`；可访问的文件出现 `partial`，是需要修复的问题，不能当作构建成功。
- 网络请求区分 404（文件不存在）、401/403（无权访问）和超时等其他错误；只有确认 404 才转去找另一种任务文件或记为 `missing`。
- 去掉 `--max-tasks`。

### 4.3 状态和计数

`datasets.tasks_status` 取 `ok`、`missing`（任务文件确认不存在）、`denied`（401/403）、`error`（超时等，重试后仍失败）、`unsupported`、`partial`。manifest 为锁定清单的全部 400 项各记一条处理状态（包括 `gated` 和未取得 `info.json` 的项），并汇总：

- 每个数据集的源记录数、入库数、不同文字数、上游声明数；
- 上游声明数与实际源行数不一致的数据集清单；
- 源记录 `task_index` 重复或缺失的数据集清单。

缺失不是 0：`tasks_status` 不是 `ok` 的数据集，不能在统计里当成“没有任务”。

### 4.4 原始文件缓存和构建方式

- 构建时把读到的 `meta/info.json` 和任务文件原样存到私有缓存目录（建议 `data/raw/<作者>/<名字>/<revision>/meta/`，不进 git），并在 manifest 记下每个文件的字节数和 SHA-256。验收和重建可以离线从缓存读取，不必重新下载。当前全部任务文件估计在百 MB 量级，构建前先实测。
- 构建写到候选路径（如 `data/lerobot.v2.db`），manifest 写在候选库旁边（如 `data/lerobot.v2.manifest.json`）；不删除、不覆盖旧库和旧 manifest。验收通过后再单独决定替换，失败时旧库照常可用。

## 5. 验收标准

报告逐项填写“通过／失败／源数据受限／未执行”和证据，不能只写“已检查”。数据准备和验收都不调用大模型。

| 编号 | 检查对象 | 通过标准 |
| --- | --- | --- |
| T01 | 范围 | 锁定清单 400 项都有处理状态，revision 与 lock 一致；入库数据集与当前库的 370 个相同，有出入的逐个说明原因 |
| T02 | 逐条对应 | 每个 `tasks_status = ok` 的数据集，从缓存的源文件重新解析，`(source_row, task_index, task)` 与库中记录逐条一致；只比总行数不算通过 |
| T03 | 原文与编号 | 任务原文的大小写、标点、空格、空字符串、`|` 原样保留；`task_index` 保留原始类型，缺失为 NULL，重复的记录都在 |
| T04 | 失败可识别 | 404、401/403、超时、损坏的 JSONL 行、不认识的 Parquet 列各有对应状态和记录，不被记成 `ok` 或 0 条；用明确标为测试夹具的小样例覆盖这些分支 |
| T05 | 计数口径 | 每个数据集 `n_tasks` 等于 `tasks` 行数，`n_task_texts` 等于不同文字数；声明数不一致的数据集列在 manifest 中 |
| T06 | 失败隔离 | 构建或验收中途失败时，旧库 SHA-256 不变，候选库不会被自动换上 |
| T07 | 可重复 | 用同一份缓存离线重建两次，导出的记录清单（按主键排序）完全一致 |
| T08 | 下游回归 | 第 6 节的素材全部重跑，变化逐项列出并解释；评测集标准答案（数据集级）不应变化，变化的逐条说明 |

### 5.1 必须包含的真实样例

- **RoboCOIN** `RoboCOIN/Agilex_Cobot_Magic_fold_towel_brown`（revision `63618b9f…`，v2.1）：`tasks` 1 行，`task_index = 0`，`task = 'Fold towels.'`（保留句号），`n_tasks = 1`，`n_task_texts = 1`。
- **DROID** `jnogga/droid_success`（revision `1fac6087…`，v3.0）：`tasks` 53,282 行，`task_index` 覆盖 0–53281 且不重复，`n_tasks = 53,282`，`n_task_texts = 51,857`，`declared_total_tasks = 53,282`。
- **v2.0**：从锁定清单挑一个 v2.0 数据集，报告 ID、revision 和源文件行数与库中行数的对比。
- **当前没有任务记录的 4 个数据集**：逐个给出新状态（`missing`／`denied`／`error`），说明它们以前为什么是 0 条。

## 6. 受影响的课件素材

`tasks` 行数变多、`n_tasks` 含义改变、`cameras` 多一列后，以下素材要重跑或改说明。“预计”一栏是按代码判断的，以实际重跑结果为准。

| 素材 | 用到什么 | 预计变化 | 要做的事 |
| --- | --- | --- | --- |
| [dataset/build_snapshot.py](../../../../../../../courseware/ch07/materials/dataset/build_snapshot.py) | — | 本轮主要改动 | 按第 4 节修改 |
| [dataset/README.md](../../../../../../../courseware/ch07/materials/dataset/README.md) | 表结构、行数、“不重复任务描述”的说法、`--max-tasks`、manifest 被改写的坑 | 说明过时 | 改表结构和行数，删掉 `--max-tasks` 与 manifest 的坑，补缓存和候选路径的用法 |
| [dataset/manifest.json](../../../../../../../courseware/ch07/materials/dataset/manifest.json) | 构建统计 | 格式和数字都变 | 换库时随新库一起更新 |
| [evals/source.json](../../../../../../../courseware/ch07/materials/dataset/evals/source.json)、[make_evals.py](../../../../../../../courseware/ch07/materials/dataset/make_evals.py)、`evals/queries.json` | 5 条查询的 SQL 用 `tasks`（抽屉、洗碗机、叠毛巾候选、Franka 等），都是 `distinct` 或 `in (select …)` 的数据集级查询；摄像头查询用 `cameras.camera` | 标准答案预计不变 | 重跑 `make_evals.py`，对比 `queries.json` 的差异；私有目录的留出集同样重跑 |
| [opening/make_opening_facts.py](../../../../../../../courseware/ch07/materials/opening/make_opening_facts.py)、[opening/facts.json](../../../../../../../courseware/ch07/materials/opening/facts.json) | `tasks_stored`（`tasks` 行数）、`tasks_real`（`n_tasks` 之和，说明写的是“真实任务描述条数”）、任务总字符数、`cupboard`／`folder` 误中的数据集数、含 `@` 的任务数、两个数据集清单里的 `n_tasks` | `tasks_stored`、字符数、含 `@` 条数、`n_tasks` 会变；`tasks_real` 与 `tasks_stored` 从此相等，原来的对比失去意义；误中的数据集数预计不变 | 重跑；改写 `tasks_real` 的口径，或换成“源记录数 vs 不同文字数”；核对引用这些数字的讨论板单元（facts.json 标的是 P44-3、P45-1，编号以讨论板当前为准） |
| [opening/README.md](../../../../../../../courseware/ch07/materials/opening/README.md) | 数据库大小写的是“1.6 MB” | 本来就与实际（约 100 MB）不符，换库后还会变 | 换库时改成实测大小 |
| [l7-2/tools/make_data_map_facts.py](../../../slides/l7-2/tools/make_data_map_facts.py)、[data_map_facts.json](../../../slides/l7-2/tools/data_map_facts.json)、[data_map.py](../../../slides/l7-2/tools/data_map.py) | `towel_row`、`towel_tasks`、`towel_cameras`、`droid_row` 的 `n_tasks`、`droid_towel_tasks`、`spread_n_tasks` | 叠毛巾各项不变；DROID 的 `n_tasks` 从 51,857 变为 53,282（目前图上没显示）；页面上“任务描述 最少–最多 条（中位）”这行可能变；DROID 含 towel 的条数可能变 | 重跑 facts 和图，重建第 7 课第 2 节的 PPT 页面，核对页面文字的口径（“任务描述 N 条”现在指源记录条数） |
| [l7-3/tools/workflow_facts.json](../../../slides/l7-3/tools/workflow_facts.json) | 只用 `datasets` 的数据集数和 `total_episodes` | 不变 | 换库后重跑确认 |
| r5 起点 [SPEC.md](start/SPEC.md)（第 18、20 行）、[REQUIREMENT.md](start/REQUIREMENT.md) | 表结构说明：`n_tasks` 写的是“不重复任务描述条数”，`tasks` 约 109 万条 | 说明过时 | r5 已有的试跑记录保留原样作对照；下一轮试跑的起点用新库和更新后的说明 |
| r5 [direct-v1/store.py](direct-v1/store.py) 及 `tests/results/` 下的召回基线 | `field_meanings` 写 `n_tasks` 是“去重任务描述数”；召回时按文字分组，`frequency` 计数 | 代码能直接用新库；`frequency` 从“出现在几个数据集”变成“源记录条数”，召回基线里的频次会变 | 只在决定让 direct-v1 用新库时才改说明、重跑基线；不改已有结果文件 |

## 7. 修改顺序和交付物

1. 记录 lock、旧库、`build_snapshot.py` 的哈希；旧库只读。
2. 按第 4 节改 `build_snapshot.py`，先用 RoboCOIN、DROID 和一个 v2.0 样例跑通，再全量构建到候选路径。
3. 运行验收（T01–T07），生成验收报告。
4. 按第 6 节重跑下游素材，列出每项变化（T08）。
5. 交讲师确认后再替换课程素材目录的数据库，并同步更新各份说明。

交付物：修改后的 `build_snapshot.py`、候选数据库和它的 manifest、原始文件缓存（私有，不进 git）、验收代码和报告、第 6 节素材的变化清单、回退方法（换回旧库文件即可）。第三方源文件和数据库不提交到公开课程仓库。

## 8. 复查入口和操作注意事项

旧库的数字可以这样复查（只读打开）：

```sql
SELECT 'datasets', COUNT(*) FROM datasets
UNION ALL SELECT 'cameras', COUNT(*) FROM cameras
UNION ALL SELECT 'tasks', COUNT(*) FROM tasks;
SELECT COUNT(DISTINCT task) FROM tasks;
SELECT id FROM datasets WHERE id NOT IN (SELECT DISTINCT dataset_id FROM tasks);
SELECT codebase_version, COUNT(*) FROM datasets GROUP BY 1;
SELECT id, total_episodes, n_tasks FROM datasets
WHERE id IN ('RoboCOIN/Agilex_Cobot_Magic_fold_towel_brown', 'jnogga/droid_success');
```

只读连接示例：`sqlite3.connect('file:/绝对路径/lerobot.db?mode=ro', uri=True)`。文件哈希可用 `shasum -a 256 /绝对路径/lerobot.db` 核对。

环境上的坑和已验证的做法：

- 系统 `python3` 是 3.9.6，没有 `hashlib.file_digest`；分块读取再调用 `hashlib.sha256().update()`。
- 读 v3.0 的任务 Parquet 需要 pyarrow。仓库根目录的 `.venv` 里没装 pyarrow；2026-10-27 核查 DROID 时另建了临时 venv 安装（`python3 -m venv venv && venv/bin/pip install pyarrow`）。缺少依赖时程序要报错退出，不能把任务文件算成空。
- 私有目录 `ai-coding-resources/` 被主仓库忽略，在里面搜索代码要用 `rg --hidden --no-ignore`，并排除 `.git`、`.venv` 和 `node_modules`。
