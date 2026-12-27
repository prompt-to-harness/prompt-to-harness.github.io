"""Build the public chapter 8 teaching excerpts with the native static Inspect viewer."""
import hashlib
import json
import shutil
import re
from pathlib import Path
from tempfile import TemporaryDirectory

from inspect_ai.log import bundle_log_dir, read_eval_log, write_eval_log

ROOT = Path(__file__).resolve().parents[1]
REPLAYS = ROOT / 'courseware/ch08/materials/inspect'
MANIFEST = Path(__file__).with_name('ch08-inspect-files.json')
SENSITIVE = re.compile(r'/Users/|/home/|[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}|sk-[A-Za-z0-9]{12,}|api[_-]?key|/private/|/tmp/|authorization|bearer |password|localhost|127\.0\.0\.1|<think>', re.I)


def build(output: Path):
    files = json.loads(MANIFEST.read_text())
    aliases = {}
    with TemporaryDirectory() as tmp:
        for name, digest in files.items():
            source = REPLAYS / name
            if source.is_symlink() or source.name != name or hashlib.sha256(source.read_bytes()).hexdigest() != digest:
                raise ValueError(f'{name} 需要重新审核公开内容和指纹')
            log = read_eval_log(str(source), resolve_attachments=True)
            if SENSITIVE.search(log.model_dump_json()):
                raise ValueError(f'{name} 包含需检查的敏感字段')
            # Inspect 只枚举日期开头的 JSON。打包后还原课件使用的稳定文件名。
            filename = source.with_suffix('.json').name
            staged = log.eval.created[:19].replace(':', '-') + '_course_' + filename
            aliases[staged] = filename
            write_eval_log(log, str(Path(tmp) / staged), format='json')
        bundle_log_dir(log_dir=tmp, output_dir=str(output), overwrite=True)
    logs = output / 'logs'
    listing = logs / 'listing.json'
    records = json.loads(listing.read_text())
    if records.keys() != aliases.keys():
        raise ValueError(f'Inspect 打包缺项 {aliases.keys() ^ records.keys()}')
    for staged, filename in aliases.items():
        (logs / staged).rename(logs / filename)
    listing.write_text(json.dumps({aliases[k]: v for k, v in records.items()}, ensure_ascii=False))
    for name in files:
        source = REPLAYS / name
        exported = output / 'logs' / source.with_suffix('.json').name
        if (read_eval_log(str(exported), resolve_attachments=True).model_dump(mode='json') !=
               read_eval_log(str(source), resolve_attachments=True).model_dump(mode='json')):
            raise ValueError(f'{name} 导出内容变化')
    for ext in ('js', 'css'):
        shutil.copy(Path(__file__).with_name('ch08-inspect-focus.' + ext), output)
    index = output / 'index.html'
    index.write_text(index.read_text().replace('</head>',
        '<link rel="stylesheet" href="./ch08-inspect-focus.css">'
        '<script defer src="./ch08-inspect-focus.js"></script></head>', 1))
