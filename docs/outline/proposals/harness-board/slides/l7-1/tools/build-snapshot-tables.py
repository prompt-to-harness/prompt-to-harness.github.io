#!/usr/bin/env python3
"""从只读课程 SQLite（lerobot.db）生成 7.1 配套的数据库表格查看页。

页面供讲师录播与学员自查使用，支持：
- #datasets：查看主表 datasets（全部行、20 列，支持搜索与列分组切换）
- #cameras：查看分表 cameras（全部行、3 列，支持搜索，默认置顶叠毛巾示例）
- #tasks：查看分表 tasks 的真实代表样本（标出全库计数）
- #boundary：对照 Hugging Face 原始仓库，明确哪些进库、哪些未进库
"""
import argparse
import csv
import json
import sqlite3
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parents[7]
DB_PATH = ROOT / "courseware/ch07/materials/dataset/data/lerobot.db"
OUT_PATH = Path(__file__).resolve().parents[1] / "materials/snapshot-tables.html"

TOWEL_ID = "RoboCOIN/Agilex_Cobot_Magic_fold_towel_brown"

# 用于 tasks 真实样本展示的代表数据集（涵盖单句、多句、jsonl、parquet、extra、空串等真实形态）
TASK_SAMPLE_IDS = [
    (TOWEL_ID, 5, "叠毛巾示例（单句任务）"),
    ("behavior-1k/2025-challenge-demos", 5, "多任务 + 带 extra 扩展列（jsonl）"),
    ("cadene/droid_1.0.1", 5, "大规模真实遥操作（parquet，声明 0 实际 49,607 行）"),
    ("lerobot/aloha_static_towel", 3, "v3.0 格式（parquet）"),
]


def load_data():
    con = sqlite3.connect(DB_PATH.as_uri() + "?mode=ro", uri=True)
    con.row_factory = sqlite3.Row
    try:
        counts = {
            "datasets": con.execute("select count(*) from datasets").fetchone()[0],
            "cameras": con.execute("select count(*) from cameras").fetchone()[0],
            "tasks": con.execute("select count(*) from tasks").fetchone()[0],
            "distinct_tasks": con.execute("select count(distinct task) from tasks").fetchone()[0],
            "datasets_with_tasks": con.execute("select count(distinct dataset_id) from tasks").fetchone()[0],
        }
        dataset_cols = [r[1] for r in con.execute("pragma table_info(datasets)")]
        # 把叠毛巾示例排在第一行，其余按下载量倒序，方便录播开场直接指着第一行讲
        datasets = []
        for r in con.execute(
            """
            select * from datasets
            order by case when id = ? then 0 else 1 end, downloads desc, id asc
            """,
            (TOWEL_ID,),
        ):
            d = dict(r)
            feat = d.get("features")
            if feat and len(feat) > 180:
                d["features"] = feat[:180] + f"…（共 {len(feat)} 字符）"
            datasets.append(d)
        cameras = [
            dict(r)
            for r in con.execute(
                """
                select dataset_id, camera, feature_key from cameras
                order by case when dataset_id = ? then 0 else 1 end, dataset_id asc, feature_key asc
                """,
                (TOWEL_ID,),
            )
        ]
        task_samples = []
        for did, limit, note in TASK_SAMPLE_IDS:
            rows = [
                dict(r)
                for r in con.execute(
                    """
                    select dataset_id, task, task_index, source_file, source_row, extra
                    from tasks where dataset_id = ? order by source_row asc limit ?
                    """,
                    (did, limit),
                )
            ]
            for r in rows:
                r["_note"] = note
                task_samples.append(r)

        # 再补充 1 个 RoboTwin_clean（如果存在）与 7.1 白板例子呼应
        twin = con.execute("select id from datasets where id like '%RoboTwin_clean%' limit 1").fetchone()
        if twin:
            for r in con.execute(
                """
                select dataset_id, task, task_index, source_file, source_row, extra
                from tasks where dataset_id = ? order by source_row asc limit 5
                """,
                (twin[0],),
            ):
                d = dict(r)
                d["_note"] = "一录一句示例（与 7.1 白板对应）"
                task_samples.append(d)

        return counts, dataset_cols, datasets, cameras, task_samples
    finally:
        con.close()


DATASET_FIELD_META = [
    ("标识与版本", "id", "HF Hub API", "数据集唯一 ID，如 RoboCOIN/Agilex_Cobot_Magic_fold_towel_brown"),
    ("标识与版本", "revision", "HF Hub API", "锁定的 git commit SHA，确保快照可复现"),
    ("Hub 平台信息", "author", "从 id 拆出", "上传者账号名（92 个），不是机构全称"),
    ("Hub 平台信息", "license", "HF Hub tags", "许可证（apache-2.0、mit 等；6 个缺失、3 个 other、3 个含 nc）"),
    ("Hub 平台信息", "downloads", "HF Hub API", "锁定当天（2026-10-22）的近期下载量（近 30 天，非累计）"),
    ("Hub 平台信息", "likes", "HF Hub API", "锁定当天的点赞数（0–93）"),
    ("Hub 平台信息", "last_modified", "HF Hub API", "最后更新日期（精确到天；库里无创建日期）"),
    ("Hub 平台信息", "tags", "HF Hub tags", "去除 LeRobot 和冒号前缀后的自由标签，逗号分隔（169 非空）"),
    ("Hub 平台信息", "papers", "HF Hub tags", "arXiv 论文编号，逗号分隔（93 非空；无标题与正文）"),
    ("机器人与录制参数", "robot_type", "meta/info.json", "作者填写的机器人型号原文（74 种写法；34 个为空或 unknown）"),
    ("机器人与录制参数", "fps", "meta/info.json", "帧率（每秒时刻数；30 fps 最常见，229 个）"),
    ("机器人与录制参数", "total_episodes", "meta/info.json", "总录制条数"),
    ("机器人与录制参数", "total_frames", "meta/info.json", "总帧数（与 fps 可推算总时长与平均单条时长）"),
    ("机器人与录制参数", "codebase_version", "meta/info.json", "LeRobot 格式版本（v2.0: 22 / v2.1: 103 / v3.0: 245）"),
    ("机器人与录制参数", "features", "meta/info.json", "JSON：动作、状态等非图像/非索引特征的维度 shape 与各维 names"),
    ("汇总与状态", "n_cameras", "构建时统计", "该数据集在 cameras 表的行数（1–23 路）"),
    ("汇总与状态", "n_tasks", "构建时统计", "该数据集在 tasks 表的实际行数（缺任务文件时为 NULL）"),
    ("汇总与状态", "n_task_texts", "构建时统计", "去重后的不同任务描述句数"),
    ("汇总与状态", "declared_total_tasks", "meta/info.json", "info.json 声明的任务数（10 个库与实际行数对不上）"),
    ("汇总与状态", "tasks_status", "构建时记录", "任务文件抓取状态：ok（366）或 missing（4）"),
]


def render_html(counts, dataset_cols, datasets, cameras, task_samples):
    field_rows = "".join(
        f"<tr><td><span class='grp'>{escape(g)}</span></td><td><code>{escape(c)}</code></td>"
        f"<td>{escape(src)}</td><td>{escape(desc)}</td></tr>"
        for g, c, src, desc in DATASET_FIELD_META
    )
    payload = json.dumps(
        {
            "towelId": TOWEL_ID,
            "datasetCols": dataset_cols,
            "datasets": datasets,
            "cameras": cameras,
            "tasks": task_samples,
        },
        ensure_ascii=False,
        separators=(",", ":"),
    ).replace("</", "<\\/")

    return f"""<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>检索库快照表格查看器 · lerobot.db</title>
<style>
:root {{
  --bg: #f4f2eb;
  --card: #fffdf7;
  --ink: #243042;
  --muted: #5a6577;
  --line: #d6d1c4;
  --accent: #195a46;
  --accent-bg: #e6f2ec;
  --hl: #fff1bf;
}}
* {{ box-sizing: border-box; }}
body {{
  margin: 0;
  font: 16px/1.6 system-ui, -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif;
  color: var(--ink);
  background: var(--bg);
}}
header {{
  position: sticky;
  top: 0;
  z-index: 10;
  background: rgba(244, 242, 235, 0.96);
  backdrop-filter: blur(6px);
  border-bottom: 1px solid var(--line);
}}
.topbar {{
  max-width: 1360px;
  margin: 0 auto;
  padding: 12px 24px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}}
.brand {{
  font-weight: 700;
  font-size: 18px;
}}
.brand small {{
  font-weight: 400;
  color: var(--muted);
  margin-left: 8px;
  font-size: 14px;
}}
.tabs {{
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}}
.tab {{
  appearance: none;
  border: 1px solid var(--line);
  background: var(--card);
  color: var(--ink);
  padding: 7px 14px;
  border-radius: 999px;
  font-size: 15px;
  cursor: pointer;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}}
.tab:hover {{ border-color: var(--accent); color: var(--accent); }}
.tab.active {{
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
  font-weight: 600;
}}
.badge {{
  font-size: 12px;
  padding: 1px 7px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.08);
}}
.tab.active .badge {{ background: rgba(255, 255, 255, 0.22); }}
main {{
  max-width: 1360px;
  margin: 0 auto;
  padding: 20px 24px 48px;
}}
.panel {{ display: none; }}
.panel.active {{ display: block; }}
.intro {{
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 14px 18px;
  margin-bottom: 16px;
}}
.intro h1 {{
  margin: 0 0 6px;
  font-size: 20px;
}}
.intro p {{
  margin: 0;
  color: var(--muted);
  font-size: 15px;
}}
.controls {{
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin: 14px 0;
}}
.controls input[type="search"] {{
  flex: 1 1 280px;
  max-width: 440px;
  padding: 8px 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: #fff;
  font-size: 15px;
  color: var(--ink);
}}
.btn {{
  appearance: none;
  border: 1px solid var(--line);
  background: var(--card);
  color: var(--ink);
  padding: 7px 12px;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
}}
.btn.active {{
  background: var(--accent-bg);
  border-color: var(--accent);
  color: var(--accent);
  font-weight: 600;
}}
.stat {{
  font-size: 14px;
  color: var(--muted);
  margin-left: auto;
}}
.table-wrap {{
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 12px;
  overflow: auto;
  max-height: 68vh;
}}
table {{
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  font-size: 14px;
}}
th, td {{
  padding: 9px 12px;
  border-bottom: 1px solid #e6e2d7;
  text-align: left;
  vertical-align: top;
}}
thead th {{
  position: sticky;
  top: 0;
  z-index: 2;
  background: #ede9df;
  font-weight: 700;
  white-space: nowrap;
  border-bottom: 1px solid var(--line);
}}
tbody tr.towel td {{
  background: var(--hl);
}}
tbody tr:hover td {{
  background: #f5f2e8;
}}
tbody tr.towel:hover td {{
  background: #ffe89e;
}}
code {{
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 13px;
  background: rgba(36, 48, 66, 0.06);
  padding: 1px 5px;
  border-radius: 4px;
}}
.mono {{
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 13px;
}}
.cell-clip {{
  max-width: 340px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}}
.cell-wrap {{
  max-width: 460px;
  word-break: break-word;
}}
.null {{ color: #9aa3b2; font-style: italic; }}
.grp {{
  display: inline-block;
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--accent-bg);
  color: var(--accent);
  white-space: nowrap;
}}
details.schema-box {{
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 10px 16px;
  margin-bottom: 14px;
}}
details.schema-box summary {{
  cursor: pointer;
  font-weight: 600;
  color: var(--accent);
}}
.schema-box table {{
  margin-top: 10px;
}}
.grid-2 {{
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 16px;
  margin-top: 16px;
}}
.card {{
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 16px 20px;
}}
.card h2 {{
  margin: 0 0 10px;
  font-size: 17px;
}}
.card ul {{
  margin: 0;
  padding-left: 20px;
}}
.card li {{ margin-bottom: 6px; }}
.tag-yes {{ color: #11652f; font-weight: 700; }}
.tag-part {{ color: #9a4a00; font-weight: 700; }}
.tag-no {{ color: #9c2b23; font-weight: 700; }}
.pager {{
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 10px;
  font-size: 14px;
  color: var(--muted);
}}
</style>
</head>
<body>
<header>
  <div class="topbar">
    <div class="brand">lerobot.db 快照表格 <small>2026-12-12 学员快照 · 入库 {counts['datasets']} 个</small></div>
    <nav class="tabs" aria-label="数据库表切换">
      <a class="tab" href="#datasets" data-tab="datasets">主表 datasets <span class="badge">{counts['datasets']} 行 · 20 列</span></a>
      <a class="tab" href="#cameras" data-tab="cameras">分表 cameras <span class="badge">{counts['cameras']:,} 行 · 3 列</span></a>
      <a class="tab" href="#tasks" data-tab="tasks">分表 tasks <span class="badge">{counts['tasks']:,} 行 · 6 列</span></a>
      <a class="tab" href="#boundary" data-tab="boundary">与 HF 原数据对照</a>
    </nav>
  </div>
</header>

<main>
  <!-- 1. 主表 datasets -->
  <section id="panel-datasets" class="panel">
    <div class="intro">
      <h1>主表：<code>datasets</code>（{counts['datasets']} 行，20 列）</h1>
      <p>每个数据集占一行，主键为 <code>id</code>。黄色高亮为 7.1 课上用的叠毛巾示例；其余按 2026-10-22 采集的近期下载量倒序排列。</p>
    </div>

    <details class="schema-box">
      <summary>展开查看 20 个字段清单与来源说明</summary>
      <table>
        <thead><tr><th>分组</th><th>字段名</th><th>来源</th><th>含义与注意点</th></tr></thead>
        <tbody>{field_rows}</tbody>
      </table>
    </details>

    <div class="controls">
      <input type="search" id="ds-search" placeholder="筛选数据集：输入 id、robot_type、license、tags（如 aloha / so100 / g1 / towel）">
      <button class="btn active" data-ds-view="core">常用列（9 列）</button>
      <button class="btn" data-ds-view="hub">Hub 平台列</button>
      <button class="btn" data-ds-view="all">全部 20 列</button>
      <span class="stat" id="ds-stat"></span>
    </div>

    <div class="table-wrap">
      <table>
        <thead id="ds-head"></thead>
        <tbody id="ds-body"></tbody>
      </table>
    </div>
    <div class="pager">
      <button class="btn" id="ds-more">展开更多行</button>
      <button class="btn" id="ds-all">显示全部匹配行</button>
    </div>
  </section>

  <!-- 2. 分表 cameras -->
  <section id="panel-cameras" class="panel">
    <div class="intro">
      <h1>分表：<code>cameras</code>（{counts['cameras']:,} 行，3 列）</h1>
      <p>每个数据集可以有 1–23 路摄像头，来源为 <code>meta/info.json</code> 中类型为 <code>video</code> 或 <code>image</code> 的特征。通过 <code>dataset_id</code> 与主表关联；只保留名称和完整特征键，不含分辨率与视频本身。</p>
    </div>
    <div class="controls">
      <input type="search" id="cam-search" placeholder="筛选摄像头：输入 dataset_id、camera 或 feature_key（如 wrist / head / fold_towel）">
      <span class="stat" id="cam-stat"></span>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>dataset_id</th><th>camera（短名）</th><th>feature_key（完整特征键）</th></tr></thead>
        <tbody id="cam-body"></tbody>
      </table>
    </div>
    <div class="pager">
      <button class="btn" id="cam-more">展开更多行</button>
      <button class="btn" id="cam-all">显示全部匹配行</button>
    </div>
  </section>

  <!-- 3. 分表 tasks -->
  <section id="panel-tasks" class="panel">
    <div class="intro">
      <h1>分表：<code>tasks</code>（全库 {counts['tasks']:,} 行 · {counts['distinct_tasks']:,} 种不同文字 · 6 列）</h1>
      <p>来源为 v2 的 <code>meta/tasks.jsonl</code>（127 个库）和 v3 的 <code>meta/tasks.parquet</code>（239 个库）。上游每一行原样入库，不合并去重、不改标点空格；另有 4 个数据集缺少任务文件。下方展示代表性真实样本。</p>
    </div>
    <div class="controls">
      <input type="search" id="task-search" placeholder="在当前真实样本中筛选 dataset_id 或 task 原文">
      <span class="stat" id="task-stat"></span>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr><th>样本说明</th><th>dataset_id</th><th>task（原文）</th><th>task_index</th><th>source_file</th><th>source_row</th><th>extra</th></tr></thead>
        <tbody id="task-body"></tbody>
      </table>
    </div>
  </section>

  <!-- 4. 与 HF 原数据对照 -->
  <section id="panel-boundary" class="panel">
    <div class="intro">
      <h1>快照与 Hugging Face 原始数据的关系</h1>
      <p>从 2026-10-22 保存的 LeRobot 候选中，保留数据卡许可明确、固定版本元数据和任务文件均可匿名获取的仓库，入库 <strong>{counts['datasets']}</strong> 个。核心原则：<strong>统一成 3 张表结构，但保留作者原始写法不做清洗</strong>。</p>
    </div>
    <div class="table-wrap" style="max-height:none">
      <table>
        <thead><tr><th>HF 原始仓库层级</th><th>原始位置</th><th>是否入库</th><th>进库内容 / 未入库原因</th></tr></thead>
        <tbody>
          <tr><td>1. Hub 平台元数据</td><td>Hub API 列表接口</td><td><span class="tag-yes">已入库</span></td><td>进入 <code>datasets</code>：<code>downloads</code>（近 30 天）、<code>likes</code>、<code>last_modified</code>、<code>license</code>、<code>tags</code>、<code>papers</code>、<code>revision</code></td></tr>
          <tr><td>2. 数据集级配置</td><td><code>meta/info.json</code></td><td><span class="tag-part">部分入库</span></td><td>标量参数进 <code>datasets</code>；视觉特征进 <code>cameras</code>；动作/状态维度与各维名进 <code>datasets.features</code>。未收相机分辨率、编码参数</td></tr>
          <tr><td>3. 任务描述文件</td><td><code>meta/tasks.jsonl</code> 或 <code>tasks.parquet</code></td><td><span class="tag-yes">逐行入库</span></td><td>进入 <code>tasks</code>，统一 v2/v3 两种格式，原样保留每行文本与行号</td></tr>
          <tr><td>4. 数据卡说明</td><td><code>README.md</code></td><td><span class="tag-no">未入库</span></td><td>作者文字介绍、论文内容摘要、采集背景不在库里</td></tr>
          <tr><td>5. 单条录制明细</td><td><code>meta/episodes.*</code>、<code>stats.*</code>、<code>annotations/</code></td><td><span class="tag-no">未入库</span></td><td>每条录制各自多长、子任务/分步标注不在库里</td></tr>
          <tr><td>6. 原始训练数据</td><td><code>data/</code>、<code>videos/</code></td><td><span class="tag-no">未入库</span></td><td>每帧状态/动作数值与 MP4 视频画面体积过大，仍在原仓库中</td></tr>
        </tbody>
      </table>
    </div>
    <div class="grid-2">
      <div class="card">
        <h2>库里能直接查到的</h2>
        <ul>
          <li>机器人型号原文、帧率、总条数/总帧数（可算总时长和平均时长）</li>
          <li>每路摄像头短名与完整特征键、动作与状态维度</li>
          <li>近期下载量（截至 2026-10-22）、点赞数、最后更新日期、许可证、自由标签、arXiv 编号</li>
          <li>任务文件里的每一句任务描述原文</li>
        </ul>
      </div>
      <div class="card">
        <h2>库里没有的（用户问到需如实说明）</h2>
        <ul>
          <li>数据集文件大小（GB）、相机分辨率</li>
          <li>每条录制各自的长度、子任务/分步、场景物体、采集方式</li>
          <li><code>README</code> 正文、论文标题与内容、创建日期、历史累计下载量</li>
          <li>未通过来源访问或许可核验的候选数据集</li>
        </ul>
      </div>
    </div>
  </section>
</main>

<script>
const DATA = {payload};
const DS_VIEWS = {{
  core: ["id", "robot_type", "fps", "total_episodes", "total_frames", "n_cameras", "n_tasks", "downloads", "license"],
  hub: ["id", "author", "downloads", "likes", "last_modified", "license", "tags", "papers", "revision"],
  all: DATA.datasetCols,
}};

let dsView = "core";
let dsLimit = 50;
let camLimit = 80;

function esc(v) {{
  if (v === null || v === undefined || v === "") return '<span class="null">NULL</span>';
  return String(v).replace(/[&<>"]/g, s => ({{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}}[s]));
}}

function switchTab(name) {{
  const valid = ["datasets", "cameras", "tasks", "boundary"];
  const tab = valid.includes(name) ? name : "datasets";
  document.querySelectorAll(".tab").forEach(a => a.classList.toggle("active", a.dataset.tab === tab));
  document.querySelectorAll(".panel").forEach(p => p.classList.toggle("active", p.id === "panel-" + tab));
}}

function renderDatasets() {{
  const q = document.getElementById("ds-search").value.trim().toLowerCase();
  const cols = DS_VIEWS[dsView];
  const filtered = q
    ? DATA.datasets.filter(r =>
        ["id", "author", "robot_type", "license", "tags", "papers", "codebase_version"].some(
          k => r[k] && String(r[k]).toLowerCase().includes(q)
        )
      )
    : DATA.datasets;
  const shown = filtered.slice(0, dsLimit);
  document.getElementById("ds-head").innerHTML =
    "<tr>" + cols.map(c => `<th>${{c}}</th>`).join("") + "</tr>";
  document.getElementById("ds-body").innerHTML = shown
    .map(r => {{
      const cls = r.id === DATA.towelId ? ' class="towel"' : "";
      const tds = cols
        .map(c => {{
          const v = r[c];
          const isClip = c === "features" || c === "revision" || c === "tags";
          const clsTd = (c === "id" || c === "revision" || c === "features" ? "mono " : "") + (isClip ? "cell-clip" : "");
          const title = isClip && v ? ` title="${{esc(v)}}"` : "";
          return `<td class="${{clsTd.trim()}}"${{title}}>${{esc(v)}}</td>`;
        }})
        .join("");
      return `<tr${{cls}}>${{tds}}</tr>`;
    }})
    .join("");
  document.getElementById("ds-stat").textContent = `显示 ${{shown.length}} / 匹配 ${{filtered.length}}（全表 ${{DATA.datasets.length}} 行）`;
  document.getElementById("ds-more").style.display = shown.length < filtered.length ? "" : "none";
  document.getElementById("ds-all").style.display = shown.length < filtered.length ? "" : "none";
}}

function renderCameras() {{
  const q = document.getElementById("cam-search").value.trim().toLowerCase();
  const filtered = q
    ? DATA.cameras.filter(r =>
        r.dataset_id.toLowerCase().includes(q) ||
        r.camera.toLowerCase().includes(q) ||
        r.feature_key.toLowerCase().includes(q)
      )
    : DATA.cameras;
  const shown = filtered.slice(0, camLimit);
  document.getElementById("cam-body").innerHTML = shown
    .map(r => {{
      const cls = r.dataset_id === DATA.towelId ? ' class="towel"' : "";
      return `<tr${{cls}}><td class="mono">${{esc(r.dataset_id)}}</td><td class="mono">${{esc(r.camera)}}</td><td class="mono">${{esc(r.feature_key)}}</td></tr>`;
    }})
    .join("");
  document.getElementById("cam-stat").textContent = `显示 ${{shown.length}} / 匹配 ${{filtered.length}}（全表 ${{DATA.cameras.length}} 行）`;
  document.getElementById("cam-more").style.display = shown.length < filtered.length ? "" : "none";
  document.getElementById("cam-all").style.display = shown.length < filtered.length ? "" : "none";
}}

function renderTasks() {{
  const q = document.getElementById("task-search").value.trim().toLowerCase();
  const filtered = q
    ? DATA.tasks.filter(r =>
        r.dataset_id.toLowerCase().includes(q) ||
        (r.task && r.task.toLowerCase().includes(q)) ||
        (r._note && r._note.toLowerCase().includes(q))
      )
    : DATA.tasks;
  document.getElementById("task-body").innerHTML = filtered
    .map(r => {{
      const cls = r.dataset_id === DATA.towelId ? ' class="towel"' : "";
      return `<tr${{cls}}><td>${{esc(r._note)}}</td><td class="mono">${{esc(r.dataset_id)}}</td><td class="cell-wrap">${{esc(r.task)}}</td><td class="mono">${{esc(r.task_index)}}</td><td class="mono">${{esc(r.source_file)}}</td><td class="mono">${{esc(r.source_row)}}</td><td class="mono cell-clip" title="${{esc(r.extra)}}">${{esc(r.extra)}}</td></tr>`;
    }})
    .join("");
  document.getElementById("task-stat").textContent = `显示 ${{filtered.length}} 条真实样本（全表 {counts['tasks']:,} 行）`;
}}

document.querySelectorAll("[data-ds-view]").forEach(btn => {{
  btn.addEventListener("click", () => {{
    dsView = btn.dataset.dsView;
    document.querySelectorAll("[data-ds-view]").forEach(b => b.classList.toggle("active", b === btn));
    renderDatasets();
  }});
}});
document.getElementById("ds-search").addEventListener("input", () => {{ dsLimit = 50; renderDatasets(); }});
document.getElementById("ds-more").addEventListener("click", () => {{ dsLimit += 100; renderDatasets(); }});
document.getElementById("ds-all").addEventListener("click", () => {{ dsLimit = DATA.datasets.length; renderDatasets(); }});

document.getElementById("cam-search").addEventListener("input", () => {{ camLimit = 80; renderCameras(); }});
document.getElementById("cam-more").addEventListener("click", () => {{ camLimit += 200; renderCameras(); }});
document.getElementById("cam-all").addEventListener("click", () => {{ camLimit = DATA.cameras.length; renderCameras(); }});

document.getElementById("task-search").addEventListener("input", renderTasks);

window.addEventListener("hashchange", () => switchTab(location.hash.slice(1)));
switchTab(location.hash.slice(1));
renderDatasets();
renderCameras();
renderTasks();
</script>
</body>
</html>
"""


def export_table_files():
    # .txt 让本地预览服务在浏览器中直接显示 CSV；BOM 标明 UTF-8。
    con = sqlite3.connect(DB_PATH.as_uri() + "?mode=ro", uri=True)
    try:
        for table in ("datasets", "cameras", "tasks"):
            rows = con.execute(f"select * from {table}")
            path = DB_PATH.with_name(f"{table}.csv.txt")
            temp = path.with_suffix(".tmp")
            with temp.open("w", encoding="utf-8-sig", newline="") as stream:
                writer = csv.writer(stream)
                writer.writerow(column[0] for column in rows.description)
                writer.writerows(rows)
            temp.replace(path)
    finally:
        con.close()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--export-csv", action="store_true", help="同时导出本机 CSV")
    if parser.parse_args().export_csv:
        export_table_files()
    counts, dataset_cols, datasets, cameras, task_samples = load_data()
    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUT_PATH.write_text(render_html(counts, dataset_cols, datasets, cameras, task_samples), encoding="utf-8")
    print(f"Wrote {OUT_PATH} ({OUT_PATH.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()
