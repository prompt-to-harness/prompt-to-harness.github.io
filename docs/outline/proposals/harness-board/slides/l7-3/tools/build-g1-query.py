#!/usr/bin/env python3
"""只读固定课程数据库，重建 G1 查询记录和录前准备页，不调用模型。"""
import hashlib
import json
import sqlite3
from html import escape
from pathlib import Path

HERE = Path(__file__).resolve().parents[1]
ROOT = HERE.parents[5]
db = ROOT / 'courseware/ch07/materials/dataset/data/lerobot.db'
sql = (HERE / 'materials/g1-query.sql').read_text()
with sqlite3.connect(f'file:{db}?mode=ro', uri=True) as connection:
    connection.row_factory = sqlite3.Row
    results = [[dict(row) for row in connection.execute(statement)]
               for statement in sql.split(';') if statement.strip()]
count = results[0][0]['dataset_count']
assert count == len(results[1])
record = dict(source=str(db.relative_to(ROOT)), sha256=hashlib.sha256(db.read_bytes()).hexdigest(),
              sql=sql, count=count, results=results)
(HERE / 'materials/g1-query-result.json').write_text(json.dumps(record, ensure_ascii=False, indent=2) + '\n')
(HERE / 'materials/g1-prep.html').write_text('''<!doctype html><html lang="zh-CN"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>G1 查询录前准备</title>
<style>body{max-width:900px;margin:40px auto;padding:20px;font:20px/1.7 system-ui}pre{white-space:pre-wrap;background:#f5f4ed;padding:20px}a{color:#235a7c}</style>
<h1>G1 查询录前准备</h1><p>只读 SQL 局部演示，不调用模型；从 PPT 第三步切到终端，执行后回到 PPT，再推进组织回答。</p>
<p>先在仓库根目录运行 <code>sh tools/edit-courseware.sh</code>；PPT 的“打开终端”仅支持这台 Mac 的本机预览服务。数据库按课程 dataset/README.md 准备。</p>
<p>点击“打开终端”，再点“复制 SQL”，在 sqlite 提示符粘贴执行。第一组 JSON 查看 dataset_count，第二组查看 id、robot_type、source。退出输入 .quit。</p>
<h2>SQL</h2><pre>''' + escape(sql) + '''</pre>
<h2>固定快照核对</h2><p>本次记录：''' + str(count) + ''' 条；不是经过型号语义判断的完整产品结果。终端现场有变化时按实际输出说明，先核对数据库版本。</p>
<p><a href="g1-query-result.json">完整结果及数据库 SHA256</a> · <a href="g1-query.sql">SQL 文件</a></p>
<h2>备用启动</h2><p>仓库根目录运行：</p><pre>zsh docs/outline/proposals/harness-board/slides/l7-3/tools/open-g1-terminal.command</pre>
<p><a href="../index.html?mode=slides&amp;step=2#p01">返回 PPT 第三步 →</a></p></html>''')
print(f'G1: {count} records; SQL and snapshot SHA256 saved')
