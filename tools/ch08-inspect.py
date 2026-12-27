"""为本机第 8 课提供原生 Inspect View，由 8881 课件服务统一启动。"""
import argparse
import json
import os
import shutil
import tempfile
import threading
import zipfile
from pathlib import Path
from urllib.parse import unquote, urlsplit

import uvicorn
from inspect_ai._view._dist import resolve_dist_directory
from inspect_ai._view.fastapi_server import (
    AsyncFilesystem, AsyncFilesystemMiddleware, resolve_viewer_network_policy, standalone_view_app,
)

ROOT = Path(__file__).resolve().parents[1]
HOST = "127.0.0.1"
PORT = 7575
RUNS = ROOT / "lab-runs"
REPLAYS = ROOT / "courseware/ch08/materials/inspect"
LIVE = RUNS / "ch08-minimal-agent/logs"
LIVE_M1 = RUNS / "ch08/logs"
RUNTIME = RUNS / "ch08/inspect-runtime"


def restore_asset(dist, assets, relative):
    """恢复缺失的查看器文件；原子替换避免并发请求读到半份文件。"""
    source = assets.get(relative)
    target = dist / relative
    if source is None or target.is_file():
        return target.is_file()
    try:
        target.parent.mkdir(parents=True, exist_ok=True)
        with tempfile.NamedTemporaryFile(dir=target.parent, prefix=".restore-", delete=False) as temp:
            name = temp.name
        try:
            shutil.copyfile(source, name)
            os.replace(name, target)
        finally:
            Path(name).unlink(missing_ok=True)
        return True
    except OSError as exc:
        print(f"恢复 Inspect 资源失败 {relative}: {exc}", flush=True)
        return False


def filenames():
    registry = json.loads((ROOT / "courseware/ch08/bookmarks.json").read_text())
    result = set()
    for mark in registry["bookmarks"].values():
        source = registry["sources"][mark["source"]]
        if source["kind"] != "inspect":
            continue
        base, suffix = source["baseUrl"], mark.get("path", "")
        url = urlsplit(base.split("#")[0] + suffix if suffix.startswith("#") else base + suffix)
        if url.netloc != f"{HOST}:{PORT}":
            raise ValueError("Inspect 书签应统一指向本机 7575")
        if url.fragment.startswith("/tasks/"):
            name = unquote(url.fragment.split("/")[2])
            if Path(name).name != name or not name.endswith(".eval"):
                raise ValueError(name)
            result.add(name)
    return result


def originals(names, folder):
    # 默认和公开版共用教学节选。仅显式 --log-dir 时查看指定目录的原档。
    for name in sorted(names):
        path = folder / name
        if not path.is_symlink() and zipfile.is_zipfile(path):
            yield path


def sync_live(logs, stop, registered):
    # 现场实跑在启动后产生新文件。只接收已封口的日志，不覆盖登记的固定回放。
    versions = {}
    while not stop.is_set():
        paths = list(LIVE.glob("*_minimal-agent_*.eval")) + list(LIVE_M1.glob("*_M1_*.eval"))
        for path in paths:
            try:
                if path.name in registered or path.is_symlink() or not path.is_file():
                    continue
                stamp = path.stat().st_mtime_ns
                if versions.get(path) == stamp or not zipfile.is_zipfile(path):
                    continue
                tmp = logs.parent / "copy.tmp"
                shutil.copyfile(path, tmp)
                if path.stat().st_mtime_ns == stamp and zipfile.is_zipfile(tmp):
                    tmp.replace(logs / path.name)
                    versions[path] = stamp
            except OSError as exc:
                print(f"同步现场记录失败 {exc}", flush=True)
        stop.wait(1)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=PORT, choices=[PORT])
    parser.add_argument("--log-dir", type=Path, default=REPLAYS)
    args = parser.parse_args()
    # 不放在系统临时目录：长时间运行的服务不能依赖系统不会清理旧文件。
    RUNTIME.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="ch08-view-", dir=RUNTIME) as tmp:
        logs = Path(tmp) / "logs"
        logs.mkdir()
        names = filenames()
        for path in originals(names, args.log_dir):
            shutil.copyfile(path, logs / path.name)
        missing = sorted(name for name in names if not (logs / name).exists())
        # 仅在运行时副本加载导航。保留官方界面、请求校验、内容安全策略与日志格式。
        dist = Path(tmp) / "dist"
        original_dist = resolve_dist_directory()
        shutil.copytree(original_dist, dist, copy_function=shutil.copy)
        for suffix in ("js", "css"):
            filename = f"ch08-inspect-focus.{suffix}"
            shutil.copyfile(Path(__file__).with_name(filename), dist / filename)
        index = dist / "index.html"
        index.write_text(index.read_text().replace(
            "</head>", '<link rel="stylesheet" href="./ch08-inspect-focus.css">'
            '<script defer src="./ch08-inspect-focus.js"></script></head>', 1
        ))
        index_backup = Path(tmp) / "index.html"
        shutil.copyfile(index, index_backup)
        assets = {p.relative_to(original_dist).as_posix(): p
                  for p in original_dist.rglob("*") if p.is_file() and p.name != "index.html"}
        assets["index.html"] = index_backup
        for suffix in ("js", "css"):
            filename = f"ch08-inspect-focus.{suffix}"
            assets[filename] = Path(__file__).with_name(filename)
        app = standalone_view_app(
            log_dir=str(logs), dist_dir=dist, recursive=False,
            network_policy=resolve_viewer_network_policy(bind_host=HOST, port=args.port),
        )

        async def check_assets(scope, receive, send):
            if scope["type"] == "http":
                relative = scope["path"].lstrip("/") or "index.html"
                if relative == "ch08-health.json":
                    missing_assets = [name for name in assets if not restore_asset(dist, assets, name)]
                    missing_logs = sorted(name for name in names if not (logs / name).is_file())
                    with tempfile.NamedTemporaryFile(mode="w", dir=dist, prefix=".health-", delete=False) as f:
                        try:
                            json.dump({"registered": len(names), "missing": missing_logs,
                                       "missing_assets": missing_assets}, f)
                            filename = f.name
                        except BaseException:
                            Path(f.name).unlink(missing_ok=True)
                            raise
                    os.replace(filename, dist / "ch08-health.json")
                elif relative in assets:
                    restore_asset(dist, assets, relative)
            await app(scope, receive, send)
        print(f"Inspect View http://{HOST}:{PORT}/ · 回放 {len(names)-len(missing)}/{len(names)}", flush=True)
        stop = threading.Event()
        worker = threading.Thread(target=sync_live, args=(logs, stop, names), daemon=True)
        worker.start()
        try:
            uvicorn.run(AsyncFilesystemMiddleware(check_assets, fs=AsyncFilesystem()),
                        host=HOST, port=PORT, log_level="warning")
        finally:
            stop.set()
            worker.join()


if __name__ == "__main__":
    main()
