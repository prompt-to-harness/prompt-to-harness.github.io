"""第 8 课的讲师页与命令行共用写锁、版本校验与恢复日志。"""

import copy
import difflib
import fcntl
import hashlib
import os
import re
import shutil
import tempfile
import threading
import uuid
from contextlib import contextmanager
from pathlib import Path

from . import edits, fixed_paths, render
from .render import CH, OUTLINES, ROOT, SECTIONS, SOURCES, ensure, fmt, load, read

QUERIES = "queries.json"
INPUTS = (*SOURCES.values(), QUERIES)
MAPPING = {
    **{name: str(CH / name) for name in (*INPUTS, *render.ARTIFACTS)},
    **{name: str(Path("docs/outline") / name) for name in OUTLINES.values()},
}
STATE = Path(".cache/ch08-sync")
LOCK = threading.RLock()


def digest(data):
    return hashlib.sha256(data).hexdigest()


def documents(folder):
    return {s: load(folder / name) for s, name in SOURCES.items()}


def bindings(docs, meta, queries):
    result = {}
    for section, doc in docs.items():
        tokens = meta["sections"][section]["tokens"]
        for s in render.stories(doc):
            ppt = s["kind"] == "ppt"
            scene = s["slide"]["id"] if ppt else s["id"]
            offset = 0
            for i, u in enumerate(render.units(s)):
                for j, p in enumerate(u["paragraphs"]):
                    ref = "/".join([s["id"], u["id"] if u is not s else "body", p["id"]])
                    pos = f"{scene}/{i if ppt else 0}/{j + 1 if ppt else offset + j}"
                    ensure(pos not in result, "段落坐标重复")
                    result[pos] = [ref, tokens[ref], render.voice_text(p["text"], queries)]
                offset += len(u["paragraphs"])
    return dict(instance=meta["instance"], revision=meta["revision"], map=result)


def dependency_paths(root):
    for name in ("index.html", "speaker.html", "materials.html", render.TOOL):
        yield CH / name
    for pattern in (
        "courseware/ch08/terminal-output/*.txt",
        "courseware/ch08/*.svg",
        "tools/ch08-backups/*.command",
    ):
        for p in sorted(root.glob(pattern)):
            yield p.relative_to(root)


def fingerprint(root):
    return digest(
        fmt(
            [
                (str(p), digest((root / p).read_bytes()), (root / p).stat().st_mode & 0o111)
                for p in dependency_paths(root)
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


def outputs(docs, root, queries=None):
    result = (
        render.project(docs, root) if queries is None else render.project(docs, root, queries=queries)
    )
    ensure(result.keys() == set(MAPPING) - set(INPUTS), "第 8 课生成项不全")
    return result


def compare(root, files):
    changed = [key for key, text in files.items() if (root / MAPPING[key]).read_bytes() != text.encode()]
    ensure(not changed, "第 8 课节源与下列文件不一致，已停止写入，请先核对差异：" + "、".join(changed))


def describe(doc):
    slides = [s["slide"] for s in render.stories(doc) if s["kind"] == "ppt"]
    sources = doc.get("sources", doc.get("terminals", {}))
    return dict(
        stories=len(render.stories(doc)),
        pages=len(slides),
        steps=sum(len(p["steps"]) for p in slides),
        paragraphs=len(render.voice_map(doc)),
        materials=len(sources),
        pending=[k for k, v in sources.items() if "url" in v and v["url"] is None],
        drafts=[s["id"] for s in doc.get("drafts", [])],
    )


def check(root=ROOT):
    """只读检查不建缓存、不修复现场。检查过程中若发生写入，重新核对。"""
    root = root.resolve()
    state = root / STATE
    ensure(not (state / fixed_paths.JOURNAL).exists(), "有未完成的保存，请先执行 recover")
    with frozen(root) as (snapshot, stamp):
        docs = documents(snapshot / CH)
        result = outputs(docs, snapshot)
        compare(snapshot, result)
        verify_inputs(root, snapshot, stamp)
        return dict(sections={s: describe(doc) for s, doc in docs.items()}, outputs=len(result))


def verify_inputs(root, snapshot, stamp):
    ensure(fingerprint(root) == stamp, "生成过程中终端备份或模板发生变化，请重新核对")
    for key, rel in MAPPING.items():
        label = "原问" if key == QUERIES else "文件"
        ensure((root / rel).read_bytes() == (snapshot / rel).read_bytes(), f"{label}被外部改写：{rel}")


def uid():
    return uuid.uuid4().hex


def fresh_section(doc):
    epoch = uid()
    return dict(revision=uid(), epoch=epoch, tokens={k: epoch + "." + uid() for k in edits.fields(doc)})


def section_of(ref):
    ensure(isinstance(ref, str), "分镜标识须为字符串")
    section = ref.partition("-")[0]
    ensure(section in SECTIONS, "未知小节")
    return section


def make_preview(old, files, changed):
    return dict(
        changed=changed,
        requires_narrative=bool(set(OUTLINES.values()).intersection(changed)),
        diff={
            k: "".join(
                difflib.unified_diff(
                    read(old / k).splitlines(True),
                    files[k].splitlines(True),
                    fromfile=MAPPING[k],
                    tofile=MAPPING[k],
                )
            )
            for k in changed
        },
    )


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
        docs = documents(snapshot / CH)
        files = {name: (snapshot / rel).read_bytes().decode() for name, rel in MAPPING.items()}
        old = self.active()
        meta = load(old / "meta.json") if old else {}
        compatible = (
            old and set(meta.get("sections", {})) == set(SECTIONS) and meta.get("inputs") == stamp
        )
        if compatible and all((old / k).read_bytes() == v.encode() for k, v in files.items()):
            ensure(meta["revision"] == old.name, "本机版本索引异常")
            return docs, meta, old
        # 首次使用、升级、切换分支或外部修改。只接纳可完整重建的工作区。
        compare(snapshot, outputs(docs, snapshot))
        verify_inputs(self.root, snapshot, stamp)
        shared = compatible and (old / QUERIES).read_bytes() == files[QUERIES].encode()
        sections = {}
        for s, doc in docs.items():
            name = SOURCES[s]
            if shared and (old / name).read_bytes() == files[name].encode():
                sections[s] = meta["sections"][s]
            else:
                sections[s] = fresh_section(doc)
        meta = dict(
            instance=meta.get("instance", uid()), revision=uid(), inputs=stamp, sections=sections
        )
        active = self.stage(files, meta)
        self.switch(active)
        return docs, meta, active

    @contextmanager
    def session(self):
        with self.locked(), frozen(self.root) as (snapshot, stamp):
            docs, meta, old = self.current(snapshot, stamp)
            yield docs, meta, old, snapshot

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
        section = section_of(ref)
        with self.session() as (docs, meta, old, _):
            state = meta["sections"][section]
            if shots:
                return edits.read_shots(docs[section], state, ref)
            return edits.read_field(docs[section], state, ref, load(old / QUERIES))

    def read_section(self, section="8.2"):
        ensure(section in SECTIONS, "未知小节")
        with self.session() as (docs, meta, _, __):
            return dict(rev=meta["sections"][section]["revision"], section=docs[section])

    def read_queries(self):
        with self.session() as (_, meta, old, __):
            return dict(rev=meta["revision"], queries=load(old / QUERIES))

    def edit_queries(self, payload, *, preview_only=False):
        ensure(isinstance(payload, dict) and set(payload) == {"rev", "queries"}, "原问提交格式错误")
        with self.session() as (docs, meta, old, snapshot):
            if payload["rev"] != meta["revision"]:
                return 409, dict(error="全课已有其他修改，请重新核对原问及引用")
            queries = payload["queries"]
            ensure(isinstance(queries, dict), "原问提交格式错误")
            previous = load(old / QUERIES)
            if queries == previous:
                queries = previous
            result = outputs(docs, snapshot, queries)
            changed = [k for k, v in result.items() if (old / k).read_bytes() != v.encode()]
            ensure(
                set(changed)
                <= {"lesson.js", "script.json", "storyboard-scripts.json", *render.BOARDS.values()},
                "原问变更涉及额外文件，请检查素材",
            )
            if queries != previous:
                result[QUERIES] = fmt(queries) + "\n"
                changed.append(QUERIES)
            if preview_only:
                return 200, make_preview(old, result, changed)
            if changed:
                meta.update(revision=uid(), sections={s: fresh_section(doc) for s, doc in docs.items()})
                self.publish(
                    old,
                    meta,
                    {**{name: (old / name).read_bytes().decode() for name in INPUTS}, **result},
                    snapshot,
                )
            return 200, dict(revision=meta["revision"], changed=changed)

    def edit(
        self, payload, *, cli=False, shots=False, section=False, preview=False, update_narrative=False
    ):
        if shots or section:
            ensure(cli and isinstance(payload, dict), "只有命令行可以调整镜头结构")
            if section:
                ensure(
                    set(payload) == {"rev", "section"} and isinstance(payload["section"], dict),
                    "节源提交格式错误",
                )
                key = payload["section"].get("section")
                ensure(key in SECTIONS, "未知小节")
                ref = None
            else:
                ref = payload.get("story")
                key = section_of(ref)
        else:
            edits.validate_field(payload, cli)
            ref = payload["ref"]
            key = section_of(ref)
        with self.session() as (docs, meta, old, snapshot):
            doc = docs[key]
            state = meta["sections"][key]
            if shots or section:
                if payload.get("rev") != state["revision"]:
                    return 409, dict(error="小节已有其他修改，请重新读取分镜后核对")
                if section:
                    candidate = payload["section"]
                    ensure(
                        candidate.keys() == doc.keys()
                        and candidate["playerSection"] == doc["playerSection"],
                        "仅接受同一小节的完整节源",
                    )
                else:
                    candidate = edits.change_shots(doc, payload)
            else:
                if payload["version"].partition(".")[0] != state["epoch"]:
                    return 412, dict(error="分镜结构、节源或依赖已变化，请先复制草稿，再刷新页面核对")
                queries = load(old / QUERIES)
                field = edits.read_field(doc, state, ref, queries)
                if payload["old"] != field["old"] or payload["version"] != field["version"]:
                    return 409, dict(
                        current=field["old"], version=field["version"], error="这段内容已有新版本"
                    )
                candidate = copy.deepcopy(doc)
                obj, name = edits.fields(candidate)[ref]
                obj[name] = (
                    render.voice_source(payload["new"], queries) if name == "text" else payload["new"]
                )
            changed = []
            if candidate != doc:
                result = outputs({**docs, key: candidate}, snapshot)
                changed = [k for k, v in result.items() if (old / k).read_bytes() != v.encode()]
                if not section:
                    ensure(
                        set(changed) == edits.allowed_outputs(doc, ref, shots),
                        "意外的变更范围，请核对生成器与现有稿件：" + str(changed),
                    )
                affected = set(OUTLINES.values()).intersection(changed)
                ensure(affected <= {OUTLINES[key]}, "不得修改其他小节的分节稿")
                if section:
                    result[SOURCES[key]] = fmt(candidate) + "\n"
                    changed.append(SOURCES[key])
                if preview:
                    return 200, make_preview(old, result, changed)
                ensure(
                    not affected or ((shots or section) and update_narrative),
                    "本次会更新分节稿，须获得相应授权后使用 --update-narrative",
                )
                meta["revision"] = uid()
                if shots or section:
                    state = meta["sections"][key] = fresh_section(candidate)
                else:
                    state["revision"] = uid()
                    state["tokens"][ref] = state["epoch"] + "." + uid()
                files = {
                    **{name: (old / name).read_bytes().decode() for name in INPUTS},
                    **result,
                    SOURCES[key]: fmt(candidate) + "\n",
                }
                self.publish(old, meta, files, snapshot)
            elif preview:
                return 200, make_preview(old, {}, [])
            return 200, dict(
                source=str(CH / SOURCES[key]),
                text=payload.get("new"),
                version=state["tokens"].get(ref),
                revision=meta["revision"],
                changed=changed,
            )
