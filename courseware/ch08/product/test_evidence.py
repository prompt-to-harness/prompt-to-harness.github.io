"""M4 分组取证的离线对照。"""
import json
import unittest

from database import encode
from test_agent import call, reply, simulate
from tools import query, run_tool


SQL = """
WITH samples(dataset_id, task, n) AS (VALUES
    ('b', 'unfold the towel', 1), ('b', 'fold cloth', 2),
    ('b', 'fold the towel', 3), ('b', 'fold the towel', 4),
    ('b', 'other', 5), ('b', 'FOLD a towel.', 6),
    ('a', '   ', 7), ('a', 'fold a towel', 8), ('a', 'fold a towel twice', 9)
)
SELECT * FROM samples ORDER BY n
"""
TERMS = ["fold", "towel"]


class GroupedEvidence(unittest.TestCase):
    def test_plain_query_preserves_order_and_duplicates(self):
        plain = query(SQL)
        self.assertEqual(query(SQL, evidence_terms=[]), plain)
        self.assertNotIn("evidence", plain)
        self.assertEqual([r[2] for r in plain["rows"]], list(range(1, 10)))

    def test_distinct_examples_in_rounds_with_whole_word_preference(self):
        result = query(SQL, evidence_terms=TERMS)
        self.assertEqual(result["columns"], ["dataset_id", "task", "n"])
        self.assertEqual([r[2] for r in result["rows"]], [3, 8, 6, 9, 1])
        self.assertEqual((result["shown"], result["total"], result["unseen"]), (5, 9, 4))

    def test_empty_text_has_no_evidence_but_keeps_source_count(self):
        sql = "SELECT 'a' AS id, '   ' AS task UNION ALL SELECT 'b', NULL"
        result = query(sql, evidence_terms=TERMS)
        self.assertEqual(result["rows"], [])
        self.assertEqual(result["evidence"], {"groups": 0, "shown_groups": 0})
        self.assertEqual((result["shown"], result["total"], result["unseen"]), (0, 2, 2))

    def test_group_after_count_boundary(self):
        sql = """SELECT 'a' AS id, 'fold towel' AS task
                 FROM (SELECT dataset_id FROM tasks LIMIT 5001)
                 UNION ALL SELECT 'b', 'fold towel'"""
        result = query(sql, evidence_terms=TERMS)
        self.assertEqual(result["rows"], [["a", "fold towel"], ["b", "fold towel"]])
        self.assertGreaterEqual(result["at_least"], 5001)
        self.assertEqual(result["unseen_at_least"], result["at_least"] - 2)

    def test_group_coverage_respects_both_window_limits(self):
        for task in ("'fold towel'", "printf('%02000d', 1)"):
            sql = f"SELECT id, {task} AS task FROM datasets ORDER BY id LIMIT 100"
            result = query(sql, evidence_terms=TERMS)
            self.assertEqual(result["evidence"]["groups"], 100)
            self.assertEqual(result["evidence"]["shown_groups"], result["shown"])
            if task.startswith("printf"):
                self.assertTrue(0 < result["shown"] < 5)
            else:
                self.assertEqual(result["shown"], 80)

    def test_recoverable_errors_and_read_only_boundary(self):
        for sql, terms, code in [
            ("SELECT 1 AS id", TERMS, "argument"),
            ("SELECT 't' AS task", TERMS, "argument"),
            (SQL, "fold", "argument"),
            (SQL, [42], "argument"),
            ("DELETE FROM tasks", TERMS, "denied"),
        ]:
            with self.subTest(sql=sql, terms=terms):
                req = call(sql)
                req["function"]["arguments"] = encode(dict(sql=sql, evidence_terms=terms))
                _, result = run_tool(req, lambda: False)
                self.assertEqual(result["code"], code)
                self.assertNotIn("rows", result)

    def test_agent_receives_logged_grouped_rows(self):
        req = call(SQL)
        req["function"]["arguments"] = encode(dict(sql=SQL, evidence_terms=TERMS))
        ask, events = simulate(reply(calls=[req]), reply("已核对"))
        response = next(e["result"] for e in events if e["kind"] == "query")
        message = ask.call_args.args[0]["messages"][-1]
        self.assertEqual(message["tool_call_id"], req["id"])
        self.assertEqual(json.loads(message["content"]), response)
        self.assertEqual(response["evidence"]["shown_groups"], 2)
        self.assertEqual(events[-1]["kind"], "done")
