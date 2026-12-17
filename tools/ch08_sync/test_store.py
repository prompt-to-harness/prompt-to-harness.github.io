"""以临时工作区验证实际写锁、字段校验、生成范围和崩溃恢复。"""

import copy
import json
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from . import fixed_paths, render, store
from .render import CH, MD, ROOT, SOURCE, load


class JointEditing(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name).resolve()
        for folder in (CH, Path("tools/ch08-backups"), Path("tools/ch08_sync")):
            shutil.copytree(
                ROOT / folder, self.root / folder, ignore=shutil.ignore_patterns("__pycache__")
            )
        for p in [
            MD,
            MD.with_name("ch08-01-narrative.md"),
            Path("tools/ch08-edit.py"),
            Path("courseware/tools/rebuild-lesson.py"),
        ]:
            (self.root / p.parent).mkdir(parents=True, exist_ok=True)
            shutil.copy2(ROOT / p, self.root / p)
        self.store = store.Store(self.root)
        self.ref = "8.2-3/function/v01"
        self.request = dict(self.store.read(self.ref), new="验证实际修改。")
        self.original = self.snapshot()

    def snapshot(self):
        return {k: (self.root / v).read_bytes() for k, v in store.MAPPING.items()}

    def changes(self):
        return {k for k, v in self.snapshot().items() if self.original[k] != v}

    def test_preview_then_update_title(self):
        payload = self.store.read_section()
        story = next(s for s in render.stories(payload["section"]) if s["id"] == "8.2-3")
        story["shots"][0]["title"] = "新标题"
        code, info = self.store.edit(payload, cli=True, section=True, preview=True)
        self.assertEqual(code, 200)
        self.assertTrue(info["requires_narrative"])
        self.assertIn("新标题", info["diff"][store.OUTLINE])
        self.assertFalse(self.changes())
        with self.assertRaisesRegex(ValueError, "授权"):
            self.store.edit(payload, cli=True, section=True)
        self.assertFalse(self.changes())
        self.store.edit(payload, cli=True, section=True, update_narrative=True)
        self.assertIn("新标题", (self.root / MD).read_text())
        store.check(self.root)
        self.assertEqual(self.store.edit(payload, cli=True, section=True, update_narrative=True)[0], 409)

    def test_action_ref_follows_reordered_shot(self):
        shots = self.store.read("8.2-4", True)
        shots["shots"][-2:] = reversed(shots["shots"][-2:])
        self.store.edit(shots, cli=True, shots=True, update_narrative=True)
        story = load(self.root / CH / "storyboard-scripts.json")["8.2-4"]
        self.assertIn("镜 ⑤", story["action"])
        store.check(self.root)

    def test_other_outline_does_not_invalidate_82(self):
        path = self.root / MD.with_name("ch08-01-narrative.md")
        path.write_text(path.read_text() + "\n")
        self.assertEqual(self.store.edit(self.request)[0], 200)
        store.check(self.root)

    def test_check_rejects_missing_script_and_does_not_repair(self):
        path = self.root / CH / "materials.html"
        stale = path.read_text().replace("storyboard-8-2.js", "old.js")
        path.write_text(stale)
        with self.assertRaisesRegex(ValueError, "分镜脚本"):
            store.check(self.root)
        self.assertEqual(path.read_text(), stale)
        self.assertFalse(self.changes())

    def test_scoped_updates(self):
        slide = dict(self.store.read("8.2-2/lead"), new="一次提问，多次调用")
        self.assertEqual(self.store.edit(self.request)[0], 200)
        self.assertEqual(self.changes(), {SOURCE, render.BOARD, "storyboard-scripts.json"})
        self.assertEqual(self.store.edit(slide, cli=True)[0], 200)
        self.assertEqual(self.changes(), {SOURCE, render.BOARD, "storyboard-scripts.json", "lesson.js"})
        store.check(self.root)

    def test_stale_and_aba(self):
        self.store.edit(self.request)
        self.store.edit(dict(self.store.read(self.ref), new=self.request["old"]))
        self.assertFalse(self.changes())
        self.assertEqual(self.store.edit(self.request)[0], 409)

    def test_external_source(self):
        p = self.root / CH / SOURCE
        doc = load(p)
        render.voice_map(doc)[self.ref]["text"] = "外部尚未同步的稿件"
        p.write_text(render.fmt(doc) + "\n")
        with self.assertRaisesRegex(ValueError, "不一致"):
            self.store.edit(self.request)
        self.assertEqual(self.changes(), {SOURCE})

    def test_unrelated_edit_is_not_overwritten(self):
        p = self.root / CH / "storyboard-scripts.json"
        p.write_text(p.read_text() + " ")
        with self.assertRaises(ValueError):
            self.store.edit(self.request)
        self.assertEqual(self.changes(), {p.name})

    def test_dependency_changes_during_render(self):
        project = render.project

        def changing(doc, bundle):
            result = project(doc, bundle)
            p = self.root / CH / "queries.json"
            p.write_text(p.read_text() + " ")
            return result

        with patch.object(render, "project", side_effect=changing):
            with self.assertRaisesRegex(ValueError, "原问"):
                self.store.edit(self.request)
        self.assertFalse(self.changes())

    def test_failure_during_install(self):
        put = fixed_paths._put

        def fail(path, before, after):
            if path == self.root / CH / "storyboard-scripts.json":
                raise OSError("模拟写入失败")
            put(path, before, after)

        with patch.object(fixed_paths, "_put", side_effect=fail):
            with self.assertRaisesRegex(ValueError, "模拟写入失败"):
                self.store.edit(self.request)
        self.assertFalse(self.changes())
        store.check(self.root)

    def test_overlapping_edits_are_refused(self):
        shots = self.store.read("8.2-3", True)
        shots["shots"].reverse()
        self.store.edit(self.request)
        self.assertEqual(self.store.edit(shots, cli=True, shots=True, update_narrative=True)[0], 409)
        self.assertNotIn(store.OUTLINE, self.changes())

    def test_structure_authorization_and_old_page(self):
        shots = self.store.read("8.2-3", True)
        extra = copy.deepcopy(shots["shots"][-1])
        extra.update(id="new-shot", title="补充一镜")
        shots["shots"].append(extra)
        with self.assertRaisesRegex(ValueError, "分节稿"):
            self.store.edit(shots, cli=True, shots=True)
        self.assertFalse(self.changes())
        self.store.edit(shots, cli=True, shots=True, update_narrative=True)
        self.assertEqual(self.store.edit(self.request)[0], 412)
        store.check(self.root)
        shots = self.store.read("8.2-3", True)
        shots["shots"].pop()
        self.store.edit(shots, cli=True, shots=True, update_narrative=True)
        self.assertFalse(self.changes())
        self.assertEqual(self.store.edit(self.request)[0], 412)

    def test_browser_has_no_structure_or_slide_access(self):
        for payload in [
            dict(self.request, chapter7=True),
            dict(self.request, new=""),
            dict(self.request, ref="8.1-2/body/v01"),
            dict(self.request, ref="8.2-2/lead"),
        ]:
            with self.assertRaises(ValueError):
                self.store.edit(payload)
        for scene in ("8.2-3", "p03f"):
            with self.assertRaises(ValueError):
                self.store.edit_legacy(dict(scene=scene, old="旧", new="新", step=0, part=0))
        self.assertFalse(self.changes())

    def crash(self, when):
        script = """
import json, os, sys
from tools.ch08_sync import fixed_paths, store
s=store.Store()
put=fixed_paths._put
def die(path,before,after):
    put(path,before,after)
    if (sys.argv[1]=='during' and path.name==store.SOURCE) or (sys.argv[1]=='after' and path==s.pointer):
        os._exit(47)
fixed_paths._put=die
s.edit(json.load(sys.stdin))
"""
        result = subprocess.run(
            [sys.executable, "-B", "-c", script, when],
            cwd=self.root,
            text=True,
            input=json.dumps(self.request),
            timeout=10,
        )
        self.assertEqual(result.returncode, 47)
        self.assertTrue((self.store.state / fixed_paths.JOURNAL).exists())

    def test_interrupted_before_switch(self):
        self.crash("during")
        self.assertEqual(self.changes(), {SOURCE})
        with self.assertRaises(ValueError):
            store.check(self.root)
        self.assertEqual(self.changes(), {SOURCE})
        self.assertEqual(self.store.read(self.ref)["old"], self.request["old"])
        self.assertFalse(self.changes())
        store.check(self.root)

    def test_interrupted_after_switch(self):
        self.crash("after")
        self.assertEqual(self.store.read(self.ref)["old"], self.request["new"])
        store.check(self.root)

    def test_recovery_protects_external_changes(self):
        self.crash("during")
        p = self.root / CH / SOURCE
        p.write_text("外部独立更改")
        with self.assertRaisesRegex(ValueError, "外部改动"):
            self.store.read(self.ref)
        self.assertEqual(p.read_text(), "外部独立更改")

    def test_old_rebuild_preserves_new_source(self):
        p = self.root / CH / "script.json"
        scripts = load(p)

        def run():
            p.write_text(render.fmt(scripts) + "\n")
            return subprocess.run(
                [sys.executable, "-B", "courseware/tools/rebuild-lesson.py", "courseware/ch08"],
                capture_output=True,
                cwd=self.root,
                timeout=10,
            )

        scripts["p01"][0] += "修改其他小节"
        result = run()
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertEqual(self.store.edit(self.request)[0], 200)
        self.assertIn("修改其他小节", (self.root / CH / "lesson.js").read_text())
        scripts["p03f"][0] += "不应写入"
        self.assertNotEqual(run().returncode, 0)
        self.assertNotIn("不应写入", (self.root / CH / "lesson.js").read_text())


if __name__ == "__main__":
    unittest.main()
