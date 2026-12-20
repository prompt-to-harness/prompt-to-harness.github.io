"""8.2 正式节源。讲师页和命令行共用一个锁、输入快照、版本校验与恢复日志。"""

import copy
import fcntl
import hashlib
import os
import re
import runpy
import shutil
import tempfile
import threading
import uuid
from contextlib import contextmanager
from pathlib import Path

from . import edits, fixed_paths, render
from .render import CH, ROOT, SOURCE, ensure, fmt, load, read

OUTLINE = "outline-preview.md"
LEGACY_BOARD = "storyboard-8-1.js"
MAPPING = {**fixed_paths.DEFAULT_MAPPING, LEGACY_BOARD: str(CH / LEGACY_BOARD)}
STATE = Path(".cache/ch08-sync")
LOCK = threading.RLock()


def digest(data):
    return hashlib.sha256(data).hexdigest()


def bindings(doc, meta):
    result = {}
    for s in render.stories(doc):
        ppt = s["kind"] == "ppt"
        scene = s["slide"]["id"] if ppt else s["id"]
        offset = 0
        for i, u in enumerate(render.units(s)):
            for j, p in enumerate(u["paragraphs"]):
                ref = "/".join([s["id"], u["id"] if u is not s else "body", p["id"]])
                pos = f"{scene}/{i if ppt else 0}/{j + 1 if ppt else offset + j}"
                ensure(pos not in result, "段落坐标重复")
                result[pos] = [ref, meta["tokens"][ref], p["text"]]
            offset += len(u["paragraphs"])
    return dict(instance=meta["instance"], revision=meta["revision"], map=result)


def dependency_paths(root):
    # 模板的手写部分与生成部分混在一起，另由 MAPPING 逐字节校验。
    for name in ("queries.json", "index.html", "speaker.html", "materials.html", render.TOOL):
        yield CH / name
    for pattern in (
        "courseware/ch08/terminal-output/*.txt",
        "courseware/ch08/*.svg",
        "tools/ch08-backups/*.command",
        "docs/outline/ch08-01-narrative.md",
    ):
        for p in sorted(root.glob(pattern)):
            yield p.relative_to(root)


def fingerprint(root, *, section_only=False):
    return digest(
        fmt(
            [
                (str(p), digest((root / p).read_bytes()), (root / p).stat().st_mode & 0o111)
                for p in dependency_paths(root)
                if not section_only or p.parts[0] != "docs"
            ]
        ).encode()
    )


@contextmanager
def frozen(root):
    """构建只读这一轮的副本，不反复读取可能正在变化的工作区。"""
    start = fingerprint(root)
    with tempfile.TemporaryDirectory(prefix="ch08-input-") as folder:
        snapshot = Path(folder)
        for rel in [*map(Path, MAPPING.values()), *dependency_paths(root)]:
            path = root / rel
            ensure(path.is_file() and path.resolve() == path, f"缺失文件或符号链接 {rel}")
            (snapshot / rel).parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(path, snapshot / rel)
        ensure(start == fingerprint(snapshot), "复制过程中依赖发生变化，请重新核对")
        yield snapshot, start


def outputs(doc, root):
    result = render.project(doc, root)
    ensure(result.keys() == set(render.ARTIFACTS) | {OUTLINE}, "8.2 生成项不全")
    return result


def compare(root, files):
    changed = [key for key, text in files.items() if (root / MAPPING[key]).read_bytes() != text.encode()]
    ensure(not changed, "8.2 源与下列文件不一致，已停止写入，请先核对差异：" + "、".join(changed))


def check(root=ROOT):
    """只读检查不建缓存、不修复现场。检查过程中若发生写入，重新核对。"""
    root = root.resolve()
    state = root / STATE
    ensure(not (state / fixed_paths.JOURNAL).exists(), "有未完成的保存，请先执行 recover")
    with frozen(root) as (snapshot, stamp):
        doc = load(snapshot / CH / SOURCE)
        result = outputs(doc, snapshot)
        compare(snapshot, result)
        verify_inputs(root, snapshot, stamp)
        return dict(
            section="8.2",
            stories=len(render.stories(doc)),
            paragraphs=len(render.voice_map(doc)),
            outputs=len(result),
        )


def verify_inputs(root, snapshot, stamp):
    ensure(fingerprint(root) == stamp, "生成过程中原问、终端备份或模板发生变化，请重新核对")
    for rel in MAPPING.values():
        ensure((root / rel).read_bytes() == (snapshot / rel).read_bytes(), f"文件被外部改写：{rel}")


def uid():
    return uuid.uuid4().hex


class Store:
    def __init__(self, root=ROOT):
        self.root = Path(root).resolve()
        self.state = self.root / STATE
        self.pointer = self.state / "CURRENT"
        self.versions = self.state / "versions"
        self.paths = dict(root=self.root, mapping=MAPPING)

    def version(self, rev):
        ensure(re.fullmatch("[a-f0-9]{32}", rev) is not None, "无效的版本号")
        path = self.versions / rev
        ensure(path.is_dir() and path.resolve() == path, "找不到对应版本，请刷新")
        return path

    def active(self):
        return self.version(read(self.pointer).strip()) if self.pointer.exists() else None

    @contextmanager
    def locked(self):
        ensure(self.state.resolve() == self.state, "缓存目录不能是符号链接")
        self.versions.mkdir(parents=True, exist_ok=True)
        with LOCK, (self.state / "write.lock").open("a") as file:
            fcntl.flock(file, fcntl.LOCK_EX)
            fixed_paths.recover(self.state, self.active(), **self.paths)
            yield

    def switch(self, path):
        old = self.pointer.read_bytes() if self.pointer.exists() else None
        fixed_paths._put(self.pointer, old, (path.name + "\n").encode())

    def stage(self, files, meta):
        path = self.versions / meta["revision"]
        path.mkdir()
        for key, content in {**files, "meta.json": fmt(meta)}.items():
            with (path / key).open("xb") as f:
                f.write(content.encode())
                f.flush()
                os.fsync(f.fileno())
        fixed_paths._sync(path)
        fixed_paths._sync(self.versions)
        return path

    def current(self, snapshot, stamp):
        doc = load(snapshot / CH / SOURCE)
        files = {name: read(snapshot / rel) for name, rel in MAPPING.items()}
        old = self.active()
        meta = load(old / "meta.json") if old else {}
        if (
            old
            and meta["inputs"] == stamp
            and all((old / k).read_bytes() == v.encode() for k, v in files.items())
        ):
            ensure(meta["revision"] == old.name, "本机版本索引异常")
            return doc, meta, old
        # 初次使用、git 切换、未迁移章节更新。只有完整重建一致才可接纳。
        compare(snapshot, outputs(doc, snapshot))
        verify_inputs(self.root, snapshot, stamp)
        section_stamp = fingerprint(snapshot, section_only=True)
        fresh = (
            not old
            or meta.get("section_inputs") != section_stamp
            or (old / SOURCE).read_bytes() != files[SOURCE].encode()
        )
        if fresh:
            epoch = uid()
            meta = dict(
                instance=meta.get("instance", uid()),
                epoch=epoch,
                inputs=stamp,
                tokens={k: epoch + "." + uid() for k in edits.fields(doc)},
            )
        meta.update(revision=uid(), inputs=stamp, section_inputs=section_stamp)
        active = self.stage(files, meta)
        self.switch(active)
        return doc, meta, active

    @contextmanager
    def session(self):
        with self.locked(), frozen(self.root) as (snapshot, stamp):
            doc, meta, old = self.current(snapshot, stamp)
            yield doc, meta, old, snapshot

    def publish(self, old, meta, files, snapshot):
        new = self.stage(files, meta)
        verify_inputs(self.root, snapshot, meta["inputs"])
        ensure(self.active() == old, "版本在生成期间发生变化")
        try:
            fixed_paths.install(self.state, old, new, **self.paths)
            ensure(fingerprint(self.root) == meta["inputs"], "原问或备份在写入期间变化，已中止")
            self.switch(new)
        finally:
            fixed_paths.recover(self.state, self.active(), **self.paths)
        # 最近的页面可能还在取脚本。旧版本过期后要求刷新，绝不混入新版本。
        for path in sorted(self.versions.iterdir(), key=lambda p: p.stat().st_mtime_ns, reverse=True)[
            32:
        ]:
            if path not in (old, new) and re.fullmatch("[a-f0-9]{32}", path.name):
                shutil.rmtree(path, ignore_errors=True)

    def read(self, ref, shots=False):
        with self.session() as (doc, meta, _, __):
            return edits.read_shots(doc, meta, ref) if shots else edits.read_field(doc, meta, ref)

    def read_section(self):
        with self.session() as (doc, meta, _, __):
            return dict(rev=meta["revision"], section=doc)

    def edit(
        self, payload, *, cli=False, shots=False, section=False, preview=False, update_narrative=False
    ):
        if shots or section:
            ensure(cli and isinstance(payload, dict), "只有命令行可以调整镜头结构")
        else:
            edits.validate_field(payload, cli)
        with self.session() as (doc, meta, old, snapshot):
            rev = uid()
            if shots or section:
                if payload.get("rev") != meta["revision"]:
                    return 409, dict(error="小节已有其他修改，请重新读取分镜后核对")
                if section:
                    ensure(
                        set(payload) == {"rev", "section"} and isinstance(payload["section"], dict),
                        "节源提交格式错误",
                    )
                    candidate = payload["section"]
                    ensure(
                        candidate.keys() == doc.keys()
                        and candidate["playerSection"] == doc["playerSection"],
                        "仅接受同一小节的完整节源",
                    )
                    ref = None
                else:
                    candidate = edits.change_shots(doc, payload)
                    ref = payload["story"]
            else:
                ref = payload["ref"]
                if payload["version"].partition(".")[0] != meta["epoch"]:
                    return 412, dict(error="分镜结构、节源或依赖已变化，请先复制草稿，再刷新页面核对")
                field = edits.read_field(doc, meta, ref)
                if payload["old"] != field["old"] or payload["version"] != field["version"]:
                    return 409, dict(
                        current=field["old"], version=field["version"], error="这段内容已有新版本"
                    )
                candidate = copy.deepcopy(doc)
                obj, key = edits.fields(candidate)[ref]
                obj[key] = payload["new"]
            changed = []
            if candidate != doc:
                result = outputs(candidate, snapshot)
                changed = [k for k, v in result.items() if (old / k).read_bytes() != v.encode()]
                if not section:
                    expected = edits.allowed_outputs(doc, ref, shots)
                    ensure(
                        set(changed) == expected,
                        "意外的变更范围，请核对生成器与现有稿件：" + str(changed),
                    )
                if preview:
                    import difflib

                    return 200, dict(
                        changed=changed,
                        requires_narrative=OUTLINE in changed,
                        diff={
                            k: "".join(
                                difflib.unified_diff(
                                    read(old / k).splitlines(True),
                                    result[k].splitlines(True),
                                    fromfile=MAPPING[k],
                                    tofile=MAPPING[k],
                                )
                            )
                            for k in changed
                        },
                    )
                ensure(
                    OUTLINE not in changed or ((shots or section) and update_narrative),
                    "本次会更新分节稿，须获得相应授权后使用 --update-narrative",
                )
                meta["revision"] = rev
                if shots or section:
                    meta["epoch"] = uid()
                    meta["tokens"] = {k: meta["epoch"] + "." + rev for k in edits.fields(candidate)}
                else:
                    meta["tokens"][ref] = meta["epoch"] + "." + rev
                files = {**result, SOURCE: fmt(candidate) + "\n", LEGACY_BOARD: read(old / LEGACY_BOARD)}
                self.publish(old, meta, files, snapshot)
            return 200, dict(
                source=str(CH / SOURCE),
                text=payload.get("new"),
                version=meta["tokens"].get(ref),
                revision=meta["revision"],
                changed=changed,
            )

    def edit_legacy(self, payload):
        """同章旧小节仍按原坐标修改。只在临时副本调用原生成器，避免绕锁和半写入。"""
        with self.session() as (doc, meta, old, snapshot):
            ch = snapshot / CH
            scene = payload["scene"]
            ensure(
                isinstance(scene, str)
                and not scene.startswith("8.2-")
                and scene not in {s["slide"]["id"] for s in render.stories(doc) if s["kind"] == "ppt"},
                "8.2 已切换为按段落版本保存，请重新打开逐字稿",
            )
            new = " ".join(payload["new"].split())
            ensure(new and payload.get("intro") is None, "请核对稿件与口播")
            part = payload["part"]
            files = {k: read(old / k) for k in MAPPING}
            page = load(ch / "script.json")
            if scene in page:
                step = payload["step"]
                ensure(0 <= step < len(page[scene]), "步骤不存在")
                parts = page[scene][step].split("\n\n")
                ensure(
                    0 <= part < len(parts) and parts[part] == payload["old"], "原文已变化，请刷新后核对"
                )
                parts[part] = new
                page[scene][step] = "\n\n".join(parts)
                name = "script.json"
                files[name] = fmt(page) + "\n"
                lesson = render.split_js(files["lesson.js"], "window.lesson = ")[1]
                next(s for s in lesson["scenes"] if s["id"] == scene)["script"] = page[scene]
                files["lesson.js"] = "window.lesson = " + fmt(lesson) + ";\n"
            else:
                name = "storyboard-scripts.json"
                voices = load(ch / name)
                ensure(scene.startswith("8.1-") and scene in voices, "分镜不存在")
                parts = voices[scene].setdefault("paragraphs", [])
                if not parts and part == 0:
                    parts.append(new)
                else:
                    ensure(
                        0 <= part < len(parts) and parts[part] == payload["old"],
                        "原文已变化，请刷新后核对",
                    )
                    parts[part] = new
                files[name] = fmt(voices) + "\n"
                legacy = runpy.run_path(str(ch / render.TOOL))
                files[LEGACY_BOARD] = legacy["build_output"]("8.1", voices)[0]
            meta["revision"] = uid()
            self.publish(old, meta, files, snapshot)
            return dict(source=str(CH / name), text=new)


def rebuild_other_lessons(merged_text):
    """旧工具只能合并 8.2 以外的口播、以及核实过的共享原问。"""
    store = Store()
    with store.locked(), frozen(store.root) as (snapshot, stamp):
        ch = snapshot / CH
        path = ch / "lesson.js"
        before = path.read_bytes()
        result = merged_text(ch).encode()
        if before != result:
            old = render.split_js(before.decode(), "window.lesson = ")[1]
            new = render.split_js(result.decode(), "window.lesson = ")[1]

            def section(obj):
                return [s for s in obj["scenes"] if s["segment"].startswith("8.2 ")]

            ensure(
                section(old) == section(new),
                "8.2 口播不能再由 script.json 写回，请用 tools/ch08-edit.py",
            )
            path.write_bytes(result)
        compare(snapshot, outputs(load(ch / SOURCE), snapshot))
        if before != result:
            path.write_bytes(before)
            verify_inputs(store.root, snapshot, stamp)
            fixed_paths._put(store.root / CH / "lesson.js", before, result)
