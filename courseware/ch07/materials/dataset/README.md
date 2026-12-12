# 第 7–9 课学员数据与评测集

课程检索助手使用随仓库发放的 SQLite 快照。2026-12-12 固定学员版的 350 个数据集。它包含 1,268 条摄像头记录和 1,099,826 条任务记录。课件中的历史回放使用此前的 370 个数据集版本。

## 使用课程数据库

安装 [uv](https://docs.astral.sh/uv/getting-started/installation/) 后，在克隆的课程仓库根目录运行下列命令。也可以从[课程网站的启动页](https://prompt-to-harness.github.io/courseware/ch07/product/index.html#r5-start)下载本地版，解压后在包含 `start.py` 的目录启动。命令指定 Python 3.12，避免用到系统自带的旧版本。

```sh
uv run --no-project --python 3.12 python courseware/ch07/product/start.py
```

首次启动会解压随附的 `lerobot.db.gz`，通过 SHA-256 校验后写入检索助手目录下的 `data/lerobot.db`。后续启动会复用这个文件。运行助手里的模型查询时需要联网和自己的 API Key。

只需要数据库时，在自己的练习项目根目录运行下列命令，把示例路径换成实际的课程仓库路径。程序会保留已有的 `data/lerobot.db`。需要另存时可传入 `--out`。

```sh
uv run --no-project --python 3.12 python /path/to/courseware/ch07/materials/dataset/prepare_student_snapshot.py
```

## 数据来源与许可

候选来自 2026-10-22 保存的 LeRobot 近 30 天下载量排名。保留能匿名读取固定版本的说明和任务文件、数据卡明确采用 Apache-2.0、MIT 或 CC BY 4.0 的仓库。核验范围、来源 URL 与声明许可见[来源与许可清单](license-sources.json)。下载量与点赞等指标仍取原采集日，方便同一批数据上的排序和评测复现。

快照将各来源的公开元数据、摄像头字段和任务描述整理成 SQLite 表。原始材料由各来源保留权利，使用和署名按各来源适用的许可执行。许可证正文及上游随附文件见 [来源署名与许可证](LICENSES/README.md)。

## 三张表

| 表 | 记录数 | 用途 |
| --- | ---: | --- |
| `datasets` | 350 | 每个数据集的 ID、作者、许可证、近期下载量、机器人名称、帧率、录制数和帧数等 |
| `cameras` | 1,268 | 每路摄像头的短名及完整特征键 |
| `tasks` | 1,099,826 | 按上游版本逐行保存任务描述、任务编号、源文件、行号与扩展字段 |

本库收录 Hub 元数据、`meta/info.json` 中的选定字段、`meta/tasks.jsonl` 或 `meta/tasks.parquet` 中的原文。机器人名称和摄像头名称沿用上游写法。同一数据集内重复描述的任务记录按源编号保留。视频、每帧状态或动作值、相机分辨率和数据集文件大小仍在原始资料中。

## 7.3 评测

在评测步骤使用 [开发集 queries.json](evals/queries.json) 的 34 题。题号和原问法沿用现有课件，预期输出和边缘答案已按学员数据库重算。[核对来源](evals/source.json)保存口径、SQL 和需要人工判断的参考。留出集继续独立保管。

旧回放的结果结合对应轮次理解，在学员版上重新运行基线和复测。两次记录仅可在同一快照、同一题集和相同运行条件下直接比较。

## 维护与复建

维护者可以加 `--rebuild` 从 Hugging Face 重建，需要安装 `pyarrow==26.0.0`。已有本地缓存时可用 `--offline-cache`。重建按三张表的记录校验值验证，SQLite 版本不同可能产生字节不同的文件。发布新快照时用 `gzip -n -c` 生成 `lerobot.db.gz`，并确认解压后的 SHA-256 与 `manifest.json` 一致。

从课程仓库根目录运行构建脚本的测试时，单独加载构建依赖。首次启动使用随附的快照，只需标准库。

```sh
uv run --no-project --python 3.12 --with pyarrow==26.0.0 python -m unittest discover -s courseware/ch07/materials/dataset -p test_build_snapshot.py
```

- `datasets.lock.json` 锁定版本与 Hub 指标。更新版本时重核数据卡及匿名下载，接着重跑 `make_evals.py` 并核对标准答案与回放标签。
- `manifest.json` 保存完整构建的状态、行数、源文件哈希与讲师文件 SHA-256。`snapshot.records.sha256` 保存三张表按稳定顺序读取的记录哈希。
- `verify_snapshot.py` 从抓取缓存独立逐行核对任务记录。显式传递 `--cache` 时用绝对路径，或直接从构建脚本目录使用默认的 `data/raw`。构建脚本的相对路径以自身目录为准。
- 7.1 表格页用 `uv run python courseware/ch07/slides/l7-1/tools/build-snapshot-tables.py` 重新生成。需要本机完整 CSV 时加 `--export-csv`；这些文件留在本地。

2026-12-12 空缓存实测得到上述行数。旧版少三项的空缓存结果会被学员入口明确拒绝；相同行数但字段值有差异的文件也会被拒绝。
