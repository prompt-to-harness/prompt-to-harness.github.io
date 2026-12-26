"""为本机第 8 课提供原生 Inspect View，由 8881 课件服务统一启动。"""
import argparse
import json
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
    # 只取登记的原档。录制后可把各批次统一放入本机目录，也可保留实验各自的输出目录。
    candidates = {}
    for path in RUNS.rglob("*.eval"):
        if path.name in names and not path.is_symlink() and path.is_file():
            candidates.setdefault(path.name, []).append(path)
    for name in sorted(names):
        path = folder / name
        if not path.is_file():
            choices = candidates.get(name, [])
            # 换机时直接使用随课节选，不用复制私人实验目录。
            path = choices[0] if len(choices) == 1 else REPLAYS / name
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
    parser.add_argument("--log-dir", type=Path, default=RUNS / "ch08/inspect")
    args = parser.parse_args()
    with tempfile.TemporaryDirectory(prefix="ch08-view-") as tmp:
        logs = Path(tmp) / "logs"
        logs.mkdir()
        names = filenames()
        for path in originals(names, args.log_dir):
            shutil.copyfile(path, logs / path.name)
        missing = sorted(name for name in names if not (logs / name).exists())
        # 仅在运行时副本加载导航。保留官方界面、请求校验、内容安全策略与日志格式。
        dist = Path(tmp) / "dist"
        shutil.copytree(resolve_dist_directory(), dist)
        for suffix in ("js", "css"):
            filename = f"ch08-inspect-focus.{suffix}"
            shutil.copyfile(Path(__file__).with_name(filename), dist / filename)
        index = dist / "index.html"
        index.write_text(index.read_text().replace(
            "</head>", '<link rel="stylesheet" href="./ch08-inspect-focus.css">'
            '<script defer src="./ch08-inspect-focus.js"></script></head>', 1
        ))
        (dist / "ch08-health.json").write_text(json.dumps({
            "registered": len(names), "missing": missing,
        }))
        app = standalone_view_app(
            log_dir=str(logs), dist_dir=dist, recursive=False,
            network_policy=resolve_viewer_network_policy(bind_host=HOST, port=args.port),
        )
        print(f"Inspect View http://{HOST}:{PORT}/ · 回放 {len(names)-len(missing)}/{len(names)}", flush=True)
        stop = threading.Event()
        worker = threading.Thread(target=sync_live, args=(logs, stop, names), daemon=True)
        worker.start()
        try:
            uvicorn.run(AsyncFilesystemMiddleware(app, fs=AsyncFilesystem()),
                        host=HOST, port=PORT, log_level="warning")
        finally:
            stop.set()
            worker.join()


if __name__ == "__main__":
    main()
