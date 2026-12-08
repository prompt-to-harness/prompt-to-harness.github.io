"""复用 D08 已保存的五种型号判断，实际执行本题只读 SQL；不调用模型。"""
import hashlib
import json
import sqlite3
from datetime import datetime, timezone, timedelta
from pathlib import Path

HERE = Path(__file__).resolve().parents[1]
ROOT = HERE.parents[5]
PRIVATE = ROOT / 'ai-coding-resources/research/harness-engineering'
SAMPLES = PRIVATE / 'p3-prior-eval-audit-20261103'
DB = ROOT / 'courseware/ch07/materials/dataset/data/lerobot.db'
samples = [SAMPLES / f'D08_epoch_{n}.json' for n in [1, 2, 3]]
sets = []
for path in samples:
    sample = json.loads(path.read_text())['sample']
    event = next(e['data'] for e in sample['events'] if e.get('event') == 'info'
                 and isinstance(e.get('data'), dict) and e['data'].get('stage') == 'value_judgments')
    sets.append(sorted(x['value'] for x in event['output']['summary']['yes']))
assert sets[0] == sets[1] == sets[2] and len(sets[0]) == 5
values = ', '.join("'" + value.replace("'", "''") + "'" for value in sets[0])
query = f"""SELECT d.id, d.robot_type, d.fps,
       'https://huggingface.co/datasets/' || d.id AS source
FROM datasets d
WHERE d.robot_type IN ({values})
  AND d.fps = 30
  AND EXISTS (
    SELECT 1 FROM cameras c
    WHERE c.dataset_id = d.id AND LOWER(c.camera) LIKE '%wrist%'
  )
ORDER BY d.id"""
sql = 'SELECT COUNT(*) AS dataset_count FROM (\n' + query + '\n);\n\n' + query + ';\n'
with sqlite3.connect(f'file:{DB}?mode=ro', uri=True) as connection:
    connection.row_factory = sqlite3.Row
    rows = [dict(row) for row in connection.execute(query)]
    count = connection.execute('SELECT COUNT(*) FROM (' + query + ')').fetchone()[0]
assert count == len(rows)
record = {
    'question': '找 so_follower 系列、带手腕摄像头、30 fps 的数据',
    'scope': '型号复用 11-01 D08 历史判断；本次只执行 SQL，摄像头按名称含 wrist 匹配；不是重新运行完整产品。',
    'queried_at': datetime.now(timezone(timedelta(hours=8))).isoformat(),
    'database': str(DB.relative_to(ROOT)), 'database_sha256': hashlib.sha256(DB.read_bytes()).hexdigest(),
    'robot_types': sets[0], 'source_samples': [
        {'file': p.name, 'sha256': hashlib.sha256(p.read_bytes()).hexdigest()} for p in samples],
    'sql': query, 'count': count, 'rows': rows,
    'counts_by_robot_type': {v: sum(row['robot_type'] == v for row in rows) for v in sets[0]},
}
(HERE / 'materials/so-confirmed-query.sql').write_text(sql)
(HERE / 'materials/so-confirmed-query-result.json').write_text(json.dumps(record, ensure_ascii=False, indent=2) + '\n')
print(json.dumps({'count': count, 'counts_by_robot_type': record['counts_by_robot_type']}, ensure_ascii=False))
