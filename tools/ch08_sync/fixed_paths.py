"""把已冻结的版本投影到固定路径。调用者持写锁并负责 CURRENT 的原子切换。

install 后无论成功与否，按实际 CURRENT 调 recover。单文件原子替换，
跨文件一致的读操作必须从同一个版本目录读取，不能直接读固定路径。
"""

import json
import os
import tempfile
from functools import wraps
from hashlib import sha256
from pathlib import Path

JOURNAL = "fixed-paths.json"
DEFAULT_MAPPING = {
    "section-8.2.json": "courseware/ch08/section-8.2.json",
    **{
        name: "courseware/ch08/" + name
        for name in (
            "lesson.js",
            "script.json",
            "storyboard-scripts.json",
            "storyboard-8-2.js",
            "lesson-sources.js",
            "harness-loop.js",
        )
    },
    "outline-preview.md": "docs/outline/ch08-02-narrative.md",
}


def _api(fn):
    @wraps(fn)
    def call(*args, **kwargs):
        try:
            return fn(*args, **kwargs)
        except (OSError, KeyError, TypeError) as exc:
            raise ValueError(f"固定路径操作失败，须保留现场核对：{exc}") from exc

    return call


def _targets(state, root, mapping):
    if root is not None and not mapping:
        raise ValueError("指定固定根目录时须显式指定映射")
    root = Path(root) if root is not None else Path(state) / "preview"
    if root.is_symlink():
        raise ValueError("固定根目录不能是符号链接")
    root = root.resolve()
    result = {}
    for name, rel in (DEFAULT_MAPPING if mapping is None else mapping).items():
        p = root / rel
        if (
            not name
            or Path(name).name != name
            or name == ".."
            or Path(rel).is_absolute()
            or ".." in Path(rel).parts
            or p == root
            or p.resolve() != p
            or p in result.values()
            or p == Path(state).resolve() / JOURNAL
        ):
            raise ValueError(f"固定路径映射无效或重复：{name}")
        result[name] = p
    if not result:
        raise ValueError("固定路径映射不能为空")
    return result


def _read(path):
    if path.is_symlink() or (path.exists() and not path.is_file()):
        raise ValueError(f"路径不是普通文件：{path.name}")
    return path.read_bytes() if path.exists() else None


def _snapshot(version, paths):
    if version is None:
        return dict.fromkeys(paths)
    data = {k: _read(Path(version) / k) for k in paths}
    if None in data.values():
        raise ValueError("版本目录缺少文件")
    return data


def _digest(data):
    return None if data is None else sha256(data).hexdigest()


def _hashes(files):
    return {k: _digest(v) for k, v in files.items()}


def _sync(directory):
    fd = os.open(directory, os.O_RDONLY)
    try:
        os.fsync(fd)
    finally:
        os.close(fd)


def _check(path, expected):
    if path.resolve() != path or _read(path) != expected:
        raise ValueError(f"固定路径被外部修改：{path.name}")


def _put(path, before, after):
    if after is None:
        _check(path, before)
        path.unlink()
    else:
        path.parent.mkdir(parents=True, exist_ok=True)
        with tempfile.NamedTemporaryFile(dir=path.parent, prefix=".fixed-", delete=False) as f:
            tmp = Path(f.name)
            try:
                f.write(after)
                f.flush()
                if before is not None:
                    os.fchmod(f.fileno(), path.stat().st_mode & 0o777)
                os.fsync(f.fileno())
                _check(path, before)
                os.replace(tmp, path)
            finally:
                tmp.unlink(missing_ok=True)
    _sync(path.parent)


def _apply(paths, current, desired):
    for k, path in paths.items():
        if current[k] != desired[k]:
            _put(path, current[k], desired[k])
    for k, path in paths.items():
        _check(path, desired[k])


@_api
def verify(state, active, *, root=None, mapping=None):
    """只读比对所有目标文件和版本目录。"""
    paths = _targets(state, root, mapping)
    for k, data in _snapshot(active, paths).items():
        _check(paths[k], data)


@_api
def install(state, old, new, *, root=None, mapping=None):
    """首次安装 old=None 时目标须全空。保留日志直至 recover。"""
    journal = Path(state).resolve() / JOURNAL
    paths = _targets(state, root, mapping)
    if new is None or _read(journal) is not None:
        raise ValueError("没有新版本或上次替换尚未恢复")
    before, after = _snapshot(old, paths), _snapshot(new, paths)
    for k, p in paths.items():
        _check(p, before[k])
    log = dict(paths={k: str(p) for k, p in paths.items()}, old=_hashes(before), new=_hashes(after))
    _put(journal, None, json.dumps(log).encode())
    _apply(paths, before, after)


@_api
def recover(state, active, *, root=None, mapping=None):
    """可重复执行。只允许日志中匹配旧版或新版的内容，发现第三种状态则保留现场。"""
    journal = Path(state).resolve() / JOURNAL
    raw = _read(journal)
    if raw is None:
        return
    paths = _targets(state, root, mapping)
    log = json.loads(raw)
    desired = _snapshot(active, paths)
    if log["paths"] != {k: str(p) for k, p in paths.items()} or _hashes(desired) not in (
        log["old"],
        log["new"],
    ):
        raise ValueError("固定路径或 CURRENT 版本与日志不符")
    current = {k: _read(p) for k, p in paths.items()}
    for k, data in current.items():
        if _digest(data) not in (log["old"][k], log["new"][k]):
            raise ValueError(f"固定路径存在外部改动，保留日志：{k}")
    _apply(paths, current, desired)
    _put(journal, raw, None)
