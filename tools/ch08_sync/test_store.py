"""在临时工作区验证第 8 课四节共用的写锁、独立版本、生成范围和崩溃恢复。"""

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
from .render import BOARDS, CH, OUTLINES, ROOT, SECTIONS, SOURCES, load


class JointEditing(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name).resolve()
        for folder in (CH, Path("tools/ch08_sync")):
            shutil.copytree(
                ROOT / folder, self.root / folder, ignore=shutil.ignore_patterns("__pycache__")
            )
        for p in [
            *(Path(store.MAPPING[name]) for name in OUTLINES.values()),
            Path("tools/ch08-edit.py"),
            Path("courseware/tools/rebuild-lesson.py"),
        ]:
            (self.root / p.parent).mkdir(parents=True, exist_ok=True)
            shutil.copy2(ROOT / p, self.root / p)
        self.store = store.Store(self.root)
        self.ref = "8.2-4/code/v01"
        self.request = dict(self.store.read(self.ref), new="验证实际修改。")
        self.original = self.snapshot()

    def snapshot(self):
        return {k: (self.root / v).read_bytes() for k, v in store.MAPPING.items()}

    def changes(self, before=None):
        if before is None:
            before = self.original
        return {k for k, v in self.snapshot().items() if before[k] != v}

    def test_all_sections_rebuild_from_sources(self):
        self.assertEqual(SECTIONS, ("8.1", "8.2", "8.3", "8.4"))
        self.assertEqual(set(BOARDS), {"8.1", "8.2", "8.3"})
        self.assertEqual(set(OUTLINES), set(SECTIONS))
        self.assertEqual(set(SOURCES), set(SECTIONS))
        docs = {sec: load(self.root / CH / SOURCES[sec]) for sec in SECTIONS}
        result = render.project(docs, self.root)
        self.assertEqual(set(result), set(render.ARTIFACTS) | set(OUTLINES.values()))
        self.assertTrue(set(BOARDS.values()) <= result.keys())
        self.assertEqual(set(store.MAPPING), result.keys() | set(SOURCES.values()) | {"queries.json"})
        for key, content in result.items():
            self.assertEqual(self.original[key], content.encode(), key)
        self.assertFalse(self.changes())

    def test_shared_queries_are_versioned_and_regenerated(self):
        payload = self.store.read_queries()
        payload["queries"]["total"]["text"] += "核对实际口径。"
        code, info = self.store.edit_queries(payload, preview_only=True)
        self.assertEqual(code, 200)
        self.assertEqual(set(info["changed"]), {"queries.json", "lesson.js"})
        self.assertFalse(self.changes())
        self.assertEqual(self.store.edit_queries(payload)[0], 200)
        self.assertEqual(self.changes(), {"queries.json", "lesson.js"})
        self.assertEqual(self.store.read_queries()["queries"], payload["queries"])
        self.assertEqual(self.store.edit_queries(payload)[0], 409)
        self.assertEqual(self.store.edit(self.request)[0], 412)
        store.check(self.root)

    def test_bad_queries_are_rejected(self):
        original = self.store.read_queries()
        for key in ("total", "D36", None):
            payload = copy.deepcopy(original)
            if key is None:
                payload["queries"] = None
            elif key == "total":
                del payload["queries"][key]
            else:
                payload["queries"][key]["title"] = " "
            with self.assertRaises(ValueError):
                self.store.edit_queries(payload)
            self.assertFalse(self.changes())

    def test_exact_quotes_roundtrip_in_both_speech_formats(self):
        queries = self.store.read_queries()["queries"]
        for ref, key, marker in (
            ("8.2-2/step1/v01", "Q2", "{{query:Q2}}"),
            ("8.2-4/decision/v01", "Q2", "{{queryStem:Q2}}。"),
            ("8.3-1/step2/v01", "D15", "{{query:D15}}"),
        ):
            query = queries[key]["text"]
            payload = self.store.read(ref)
            self.assertIn(query, payload["old"])
            self.assertNotIn("{{", payload["old"])
            edited = "请留意。" + payload["old"]
            if "queryStem" in marker:
                edited = edited.replace(query, query[:-1] + "。")
            code, _ = self.store.edit(dict(payload, new=edited))
            self.assertEqual(code, 200)
            section = self.store.read_section(ref.split("-")[0])
            raw = render.voice_map(section["section"])[ref]["text"]
            self.assertIn(marker, raw)
            self.assertNotIn(query.rstrip("？"), raw)
            self.assertEqual(self.store.read(ref)["old"], edited)
        store.check(self.root)

    def test_unpunctuated_query_keeps_spoken_question_mark(self):
        queries = self.store.read_queries()["queries"]
        self.assertEqual(render.voice_source(queries["D36"]["text"] + "？", queries), "{{query:D36}}？")

    def test_section_page_and_web_links_must_bind(self):
        for key in ("8.1", "8.3", "8.4"):
            payload = self.store.read_section(key)
            story = render.stories(payload["section"])[0]
            if key == "8.1":
                story["slide"]["steps"][0]["frame"]["webStory"] = "8.1-5"
            else:
                story["id"] += "-lost"
            with self.assertRaises(ValueError):
                self.store.edit(payload, section=True, cli=True)
            self.assertFalse(self.changes())

    def test_design_references_have_local_images_and_public_sources(self):
        doc = self.store.read_section("8.3")["section"]
        frames = [step["frame"] for story in render.stories(doc)
                  for step in story.get("slide", {}).get("steps", [])]
        references = [
            item
            for f in frames
            for item in (f["references"] if "references" in f else ([f] if "referenceImage" in f else []))
        ]
        self.assertTrue(references)
        for item in references:
            with self.subTest(image=item["referenceImage"]):
                self.assertTrue((self.root / CH / item["referenceImage"]).is_file())
                self.assertTrue(item["original"].startswith("https://"))
                self.assertTrue(item["caption"].strip() and item["citation"].strip())

    def test_design_slide_links_and_off_slide_progress(self):
        payload = self.store.read_section("8.3")
        doc = payload["section"]
        design = next(s for s in render.stories(doc) if s["id"] == "8.3-5")
        frame = design["slide"]["steps"][-1]["frame"]
        original = copy.deepcopy(frame)
        scene = render.render_slide(
            doc, doc["groups"][0], design, self.root / CH, self.store.read_queries()["queries"]
        )
        self.assertEqual(frame, original)
        last = scene["frames"][-1]
        self.assertEqual(doc["groups"][1]["stories"][0]["id"], "8.3-7")
        self.assertEqual(last["topic"], doc["groups"][1]["label"].split(" · ")[-1])
        self.assertTrue(last["href"].endswith("walkthrough/index.html#tool-2"))
        self.assertTrue(last["links"][-1]["href"].endswith("replay/index.html#start"))

        # 讲师机的服务只能从素材页进入，不能由公开 PPT 直接打开。
        frame["links"][-1]["source"] = "8.3-html-2"
        with self.assertRaisesRegex(ValueError, "可公开"):
            self.store.edit(payload, section=True, cli=True, preview=True)
        self.assertFalse(self.changes())

    def test_design_guide_matches_code_stories_and_offline_checks(self):
        doc = self.store.read_section("8.3")["section"]
        stories = {s["id"]: s for s in render.stories(doc)}
        for before, code in (("1", "2"), ("5", "7"), ("28", "6"), ("22", "11"), ("23", "12")):
            with self.subTest(code=code):
                frame = stories["8.3-" + before]["slide"]["steps"][-1]["frame"]
                link = stories["8.3-" + code]["links"][0]
                self.assertEqual(frame["source"], link["source"])
                self.assertEqual(frame["anchor"], link["anchor"])
        self.assertEqual(stories["8.3-11"]["links"][0]["promptKey"], "D36")
        for step in stories["8.3-21"]["slide"]["steps"][:3]:
            frame = step["frame"]
            href = render.linked_url(doc["sources"][frame["source"]], frame)
            self.assertTrue(href.endswith("walkthrough/index.html?cmd=checks#guard-4"))

    def test_archived_material_uses_per_story_anchor(self):
        payload = self.store.read_section("8.3")
        story = next(s for s in render.stories(payload["section"]) if s["id"] == "8.3-14")
        archive = next(link for link in story["links"] if link["source"] == "8.3-html-3")
        archive["anchor"] = "range-sql"
        code, info = self.store.edit(payload, cli=True, section=True, preview=True)
        self.assertEqual(code, 200)
        self.assertFalse(info["requires_narrative"])
        self.assertEqual(set(info["changed"]), {SOURCES["8.3"], BOARDS["8.3"]})
        self.assertIn("replay/index.html#range-sql", info["diff"][BOARDS["8.3"]])
        self.assertFalse(self.changes())

    def test_output_does_not_depend_on_previous_chapter_data(self):
        docs = store.documents(self.root / CH)
        for name in (*render.ARTIFACTS, *OUTLINES.values()):
            if name != "harness-loop.js":
                (self.root / store.MAPPING[name]).unlink()
        result = store.outputs(docs, self.root)
        self.assertEqual(len(result), 12)
        for key, content in result.items():
            self.assertEqual(self.original[key], content.encode())

    def test_preview_then_update_title(self):
        payload = self.store.read_section()
        story = next(s for s in render.stories(payload["section"]) if s["id"] == "8.2-4")
        story["shots"][0]["title"] = "新标题"
        code, info = self.store.edit(payload, cli=True, section=True, preview=True)
        self.assertEqual(code, 200)
        self.assertTrue(info["requires_narrative"])
        self.assertIn("新标题", info["diff"][OUTLINES["8.2"]])
        self.assertFalse(self.changes())
        with self.assertRaisesRegex(ValueError, "授权"):
            self.store.edit(payload, cli=True, section=True)
        self.assertFalse(self.changes())
        self.store.edit(payload, cli=True, section=True, update_narrative=True)
        self.assertIn("新标题", (self.root / store.MAPPING[OUTLINES["8.2"]]).read_text())
        store.check(self.root)
        self.assertEqual(self.store.edit(payload, cli=True, section=True, update_narrative=True)[0], 409)

    def test_action_ref_follows_reordered_shot(self):
        shots = self.store.read("8.2-4", True)
        shots["shots"][:2] = reversed(shots["shots"][:2])
        self.store.edit(shots, cli=True, shots=True, update_narrative=True)
        story = load(self.root / CH / "storyboard-scripts.json")["8.2-4"]
        self.assertIn("镜 ①", story["action"])
        store.check(self.root)

    def test_authorized_outline_edits_keep_other_sections_current(self):
        # 三份编辑副本和 8.2 的段落请求都在第一份保存前取出。
        pending = {sec: self.store.read_section(sec) for sec in ("8.1", "8.3", "8.4")}
        original_82 = self.store.read_section()
        for sec, payload in pending.items():
            with self.subTest(section=sec):
                doc = payload["section"]
                self.assertEqual(doc["section"], sec)
                doc["teachingMarkdown"].extend(["", "仅用于核对本节修改。"])
                before = self.snapshot()
                code, info = self.store.edit(payload, cli=True, section=True, preview=True)
                self.assertEqual(code, 200)
                self.assertTrue(info["requires_narrative"])
                self.assertIn("仅用于核对本节修改。", info["diff"][OUTLINES[sec]])
                self.assertFalse(self.changes(before))
                with self.assertRaisesRegex(ValueError, "授权"):
                    self.store.edit(payload, cli=True, section=True)
                self.assertFalse(self.changes(before))
                code, _ = self.store.edit(payload, cli=True, section=True, update_narrative=True)
                self.assertEqual(code, 200)
                self.assertEqual(self.changes(before), {SOURCES[sec], OUTLINES[sec]})
                self.assertNotEqual(self.store.read_section(sec)["rev"], payload["rev"])
        self.assertEqual(self.store.read_section("8.2"), original_82)
        self.assertEqual(self.store.edit(self.request)[0], 200)
        store.check(self.root)

    def test_unpublished_drafts_only_change_their_source(self):
        for sec in ("8.3", "8.4"):
            with self.subTest(section=sec):
                payload = self.store.read_section(sec)
                note = {"id": "draft-note", "text": "待复核的草稿"}
                payload["section"]["drafts"].append(note)
                before = self.snapshot()
                code, preview = self.store.edit(payload, cli=True, section=True, preview=True)
                self.assertEqual(code, 200)
                self.assertFalse(preview["requires_narrative"])
                self.assertIn(note["text"], preview["diff"][SOURCES[sec]])
                self.assertFalse(self.changes(before))
                self.assertEqual(self.store.edit(payload, cli=True, section=True)[0], 200)
                self.assertEqual(self.changes(before), {SOURCES[sec]})
                self.assertIn(note, self.store.read_section(sec)["section"]["drafts"])
                self.assertEqual(self.store.edit(payload, cli=True, section=True)[0], 409)
        store.check(self.root)

    def test_draft_cannot_reuse_a_published_story_id(self):
        for sec in ("8.3", "8.4"):
            with self.subTest(section=sec):
                payload = self.store.read_section(sec)
                doc = payload["section"]
                doc["drafts"].append({"id": render.stories(doc)[0]["id"], "text": "与正式分镜重名"})
                with self.assertRaisesRegex(ValueError, "重复"):
                    self.store.edit(payload, cli=True, section=True)
                self.assertFalse(self.changes())

    def test_authorization_does_not_bypass_narrative_length_limit(self):
        for sec in SECTIONS:
            with self.subTest(section=sec):
                payload = self.store.read_section(sec)
                payload["section"]["teachingMarkdown"].extend(["检查行数"] * 301)
                with self.assertRaisesRegex(ValueError, "超长|300"):
                    self.store.edit(payload, cli=True, section=True, update_narrative=True)
                self.assertFalse(self.changes())

    def test_check_rejects_missing_script_and_does_not_repair(self):
        for page in ("index.html", "speaker.html", "materials.html"):
            path = self.root / CH / page
            original = path.read_text()
            for board in BOARDS.values():
                with self.subTest(page=page, board=board):
                    stale = original.replace(board, "old.js")
                    path.write_text(stale)
                    with self.assertRaisesRegex(ValueError, "分镜脚本"):
                        store.check(self.root)
                    self.assertEqual(path.read_text(), stale)
            path.write_text(original)
        self.assertFalse(self.changes())

    def test_scoped_updates(self):
        slide = dict(self.store.read("8.2-2/lead"), new="一次提问，多次调用")
        self.assertEqual(self.store.edit(self.request)[0], 200)
        terminal = {SOURCES["8.2"], BOARDS["8.2"], "storyboard-scripts.json"}
        self.assertEqual(self.changes(), terminal)
        self.assertEqual(self.store.edit(slide, cli=True)[0], 200)
        self.assertEqual(self.changes(), terminal | {"lesson.js"})
        store.check(self.root)

    def test_accepted_voice_edits_merge_across_shared_files(self):
        # 网页和终端共用一份口播文件，四节 PPT 还要合入同一份 lesson.js。
        ppt = {"lesson.js", "script.json"}
        refs = {
            "8.1-2/body/v01": {"storyboard-scripts.json", BOARDS["8.1"]},
            self.ref: {"storyboard-scripts.json", BOARDS["8.2"]},
            "8.1-1/step1/v01": ppt,
            "8.2-2/step1/v01": ppt,
            "8.3-1/step1/v01": ppt,
            "8.3-6/body/v01": {"storyboard-scripts.json", BOARDS["8.3"]},
            "8.3-13/body/v01": {"storyboard-scripts.json", BOARDS["8.3"]},
            "8.4-p15/step1/v01": ppt,
        }
        stale = {sec: self.store.read_section(sec) for sec in SECTIONS}
        pending = [dict(self.store.read(ref), new=f"核对第 {i} 处口播。") for i, ref in enumerate(refs)]
        for request in pending:
            ref = request["ref"]
            sec = ref.split("-")[0]
            with self.subTest(ref=ref):
                before = self.snapshot()
                code, _ = self.store.edit(request)
                self.assertEqual(code, 200)
                self.assertEqual(self.changes(before), refs[ref] | {SOURCES[sec]})
        for request in pending:
            self.assertEqual(self.store.read(request["ref"])["old"], request["new"])
        for sec, payload in stale.items():
            with self.subTest(stale_section=sec):
                self.assertEqual(self.store.edit(payload, cli=True, section=True)[0], 409)
        store.check(self.root)

    def test_stale_and_aba(self):
        self.store.edit(self.request)
        self.store.edit(dict(self.store.read(self.ref), new=self.request["old"]))
        self.assertFalse(self.changes())
        self.assertEqual(self.store.edit(self.request)[0], 409)

    def test_external_source(self):
        p = self.root / CH / SOURCES["8.2"]
        doc = load(p)
        render.voice_map(doc)[self.ref]["text"] = "外部尚未同步的稿件"
        p.write_text(render.fmt(doc) + "\n")
        with self.assertRaisesRegex(ValueError, "不一致"):
            self.store.edit(self.request)
        self.assertEqual(self.changes(), {p.name})

    def test_check_rejects_direct_changes_to_any_narrative(self):
        for name in OUTLINES.values():
            with self.subTest(outline=name):
                path = self.root / store.MAPPING[name]
                path.write_bytes(self.original[name] + b"\n")
                with self.assertRaisesRegex(ValueError, "不一致"):
                    store.check(self.root)
                self.assertEqual(self.changes(), {name})
                path.write_bytes(self.original[name])

    def test_web_sources_and_secondary_query_are_validated(self):
        original = self.store.read_section("8.1")
        for key in ("source", "promptKey"):
            with self.subTest(key=key):
                payload = copy.deepcopy(original)
                story = next(s for s in render.stories(payload["section"]) if s["id"] == "8.1-5")
                self.assertEqual([link["promptKey"] for link in story["links"]], ["D04", "install"])
                story["links"][1][key] = "unregistered"
                with self.assertRaises(ValueError):
                    self.store.edit(payload, cli=True, section=True, update_narrative=True)
                self.assertFalse(self.changes())

    def test_unrelated_edit_is_not_overwritten(self):
        p = self.root / CH / "storyboard-scripts.json"
        p.write_text(p.read_text() + " ")
        with self.assertRaises(ValueError):
            self.store.edit(self.request)
        self.assertEqual(self.changes(), {p.name})

    def test_dependency_changes_during_render(self):
        project = render.project

        def changing(*args, **kwargs):
            result = project(*args, **kwargs)
            p = self.root / CH / "queries.json"
            p.write_text(p.read_text() + " ")
            return result

        with patch.object(render, "project", side_effect=changing):
            with self.assertRaisesRegex(ValueError, "原问"):
                self.store.edit(self.request)
        self.assertEqual(self.changes(), {"queries.json"})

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
        shots = self.store.read("8.2-4", True)
        shots["shots"].reverse()
        self.store.edit(self.request)
        self.assertEqual(self.store.edit(shots, cli=True, shots=True, update_narrative=True)[0], 409)
        self.assertTrue(self.changes().isdisjoint(OUTLINES.values()))

    def test_structure_authorization_and_old_page(self):
        shots = self.store.read("8.2-4", True)
        extra = copy.deepcopy(shots["shots"][-1])
        extra.update(id="new-shot", title="补充一镜")
        shots["shots"].append(extra)
        with self.assertRaisesRegex(ValueError, "分节稿"):
            self.store.edit(shots, cli=True, shots=True)
        self.assertFalse(self.changes())
        self.store.edit(shots, cli=True, shots=True, update_narrative=True)
        self.assertEqual(self.store.edit(self.request)[0], 412)
        store.check(self.root)
        shots = self.store.read("8.2-4", True)
        shots["shots"].pop()
        self.store.edit(shots, cli=True, shots=True, update_narrative=True)
        self.assertFalse(self.changes())
        self.assertEqual(self.store.edit(self.request)[0], 412)

    def test_browser_has_no_structure_or_slide_access(self):
        for payload in [
            dict(self.request, chapter7=True),
            dict(self.request, new=""),
            dict(self.request, ref="8.2-2/lead"),
            dict(self.request, ref="8.3-1/lead"),
            self.store.read_section("8.4"),
        ]:
            with self.assertRaises(ValueError):
                self.store.edit(payload)
        for scene in ("8.1-2", "8.2-3", "p01", "p03f", "p11", "p15"):
            with self.assertRaises(ValueError):
                self.store.edit(dict(scene=scene, old="旧", new="新", step=0, part=0))
        self.assertFalse(self.changes())

    def test_versions_cannot_be_reused_across_sections(self):
        other = self.store.read("8.1-2/body/v01")
        request = dict(other, new="错误版本。", version=self.request["version"])
        self.assertIn(self.store.edit(request)[0], (409, 412))
        self.assertFalse(self.changes())

    def crash(self, when):
        script = """
import json, os, sys
from tools.ch08_sync import fixed_paths, render, store
s=store.Store()
put=fixed_paths._put
def die(path,before,after):
    put(path,before,after)
    if (sys.argv[1]=='during' and path.name==render.SOURCES['8.2']) or (sys.argv[1]=='after' and path==s.pointer):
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
        self.assertEqual(self.changes(), {SOURCES["8.2"]})
        with self.assertRaises(ValueError):
            store.check(self.root)
        self.assertEqual(self.changes(), {SOURCES["8.2"]})
        self.assertEqual(self.store.read(self.ref)["old"], self.request["old"])
        self.assertFalse(self.changes())
        store.check(self.root)

    def test_interrupted_after_switch(self):
        self.crash("after")
        self.assertEqual(self.store.read(self.ref)["old"], self.request["new"])
        store.check(self.root)

    def test_recovery_protects_external_changes(self):
        self.crash("during")
        p = self.root / CH / SOURCES["8.2"]
        p.write_text("外部独立更改")
        with self.assertRaisesRegex(ValueError, "外部改动"):
            self.store.read(self.ref)
        self.assertEqual(p.read_text(), "外部独立更改")

    def test_old_commands_refuse_to_publish_manually_edited_outputs(self):
        for name, args, targets in (
            (
                "script.json",
                ["courseware/tools/rebuild-lesson.py", "courseware/ch08"],
                ("p01", "p03f", "p11", "p15"),
            ),
            (
                "storyboard-scripts.json",
                ["courseware/ch08/tools/sync-storyboard.py"],
                ("8.1-2", "8.2-4"),
            ),
        ):
            path = self.root / CH / name
            for target in targets:
                with self.subTest(target=target):
                    scripts = json.loads(self.original[name])
                    parts = scripts[target] if name == "script.json" else scripts[target]["paragraphs"]
                    parts[0] += "不应写入"
                    path.write_text(render.fmt(scripts) + "\n")
                    before = self.snapshot()
                    result = subprocess.run(
                        [sys.executable, "-B", *args],
                        capture_output=True,
                        cwd=self.root,
                        timeout=10,
                    )
                    self.assertNotEqual(result.returncode, 0)
                    self.assertNotIn(b"Traceback", result.stderr)
                    self.assertFalse(self.changes(before))
            path.write_bytes(self.original[name])
        store.check(self.root)


if __name__ == "__main__":
    unittest.main()
