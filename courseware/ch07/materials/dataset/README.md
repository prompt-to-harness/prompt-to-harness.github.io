# 第 7–9 课学员数据与评测集

课程检索助手使用在本地生成的 SQLite 数据库。2026-12-12 固定学员版的 350 个数据集。它包含 1,268 条摄像头记录和 1,099,826 条任务记录。课件中的历史回放使用此前的 370 个数据集版本。

## 课前生成数据库

从同一目录取得 [学员构建入口](prepare_student_snapshot.py)、[下载与构建代码](build_snapshot.py)、[校验代码](verify_snapshot.py)、[锁定清单](datasets.lock.json)、[预期结果](manifest.json) 和[记录校验值](snapshot.records.sha256)。六个文件放在同一目录。[来源与许可清单](license-sources.json)列明每项数据卡的固定版本。

在练习项目的根目录运行，把命令里的路径换成上述文件保存的位置：

```sh
uv run --no-project --python 3.12 --with pyarrow==26.0.0 python /path/to/prepare_student_snapshot.py
```

脚本匿名下载固定版本的元数据、摄像头信息和任务描述。下载并核对记录后，在练习项目中生成 `data/lerobot.db`。它会报告访问失败或记录差异，并保留当前已有的数据库文件。使用不同版本的 SQLite 时，文件字节可能不同，课程入口以三张表的记录校验值判断是否一致。

## 数据来源与许可

候选来自 2026-10-22 保存的 LeRobot 近 30 天下载量排名。保留能匿名读取固定版本的说明和任务文件、数据卡明确采用 Apache-2.0、MIT 或 CC BY 4.0 的仓库。核验范围、来源 URL 与声明许可见[来源与许可清单](license-sources.json)。下载量与点赞等指标仍取原采集日，方便同一批数据上的排序和评测复现。

学员从上游直接获取文件，并按各数据卡要求使用和署名。仓库保存锁定清单、代码和核验值，数据库与抓取缓存生成在本机。许可证原文可从 [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0)、[MIT](https://opensource.org/license/mit) 和 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 查看。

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

- `datasets.lock.json` 锁定版本与 Hub 指标。更新版本时重核数据卡及匿名下载，接着重跑 `make_evals.py` 并核对标准答案与回放标签。
- `manifest.json` 保存完整构建的状态、行数、源文件哈希与讲师文件 SHA-256。`snapshot.records.sha256` 保存三张表按稳定顺序读取的记录哈希。
- `verify_snapshot.py` 从抓取缓存独立逐行核对任务记录。显式传递 `--cache` 时用绝对路径，或直接从构建脚本目录使用默认的 `data/raw`。构建脚本的相对路径以自身目录为准。
- 7.1 表格页用 `uv run python docs/outline/proposals/harness-board/slides/l7-1/tools/build-snapshot-tables.py` 重新生成。需要本机完整 CSV 时加 `--export-csv`；这些文件留在本地。

2026-12-12 空缓存实测得到上述行数。旧版少三项的空缓存结果会被学员入口明确拒绝；相同行数但字段值有差异的文件也会被拒绝。
