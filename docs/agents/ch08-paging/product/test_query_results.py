"""M3 托管结果的离线回归测试。"""
import json
import unittest
from tempfile import TemporaryDirectory
from unittest.mock import Mock, patch

from inspect_ai.log import read_eval_log

from database import Stop, encode, open_db
from run import ensure_db, run_logged
from test_agent import call, reply
from tools import QuerySession


class Paging(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        ensure_db()

    def setUp(self):
        self.session = QuerySession()

    def query(self, **params):
        return self.session.run_tool({"function": {"arguments": encode(params)}}, lambda: False)[1]

    def test_read_and_revisit_without_another_sql(self):
        sql = ("SELECT camera,feature_key,COUNT(*) c FROM cameras "
               "GROUP BY camera,feature_key ORDER BY c DESC,camera,feature_key")
        conn = open_db()
        self.addCleanup(conn.close)
        expected = [list(row) for row in conn.execute(sql)]
        first = self.query(sql=sql)
        ref = first["result_id"]
        with patch("tools.query", side_effect=AssertionError("不应重新执行 SQL")):
            second = self.query(result_id=ref, page_token=first["next_page"])
            last = self.query(result_id=ref, page_token=second["next_page"])
            self.assertEqual(self.query(result_id=ref), first)
            self.assertEqual(self.query(result_id=ref, page_token=second["page_token"]), second)
        self.assertEqual([page["shown"] for page in (first, second, last)], [80, 80, 27])
        self.assertEqual(first["rows"] + second["rows"] + last["rows"], expected)
        self.assertEqual([page["unseen"] for page in (first, second, last)], [107, 27, 0])
        self.assertIsNone(last["next_page"])

    def test_byte_limit_and_separate_results(self):
        first = self.query(sql="SELECT id,printf('%3000d',1) AS txt FROM datasets ORDER BY id LIMIT 8")
        other = self.query(sql="SELECT id FROM datasets ORDER BY id DESC")
        self.assertNotEqual(first["result_id"], other["result_id"])
        self.assertEqual(first["shown"], 3)
        mid = self.query(result_id=first["result_id"], page_token=first["next_page"])
        self.assertEqual((mid["first"], mid["shown"], mid["total"]), (4, 3, 8))
        self.assertEqual(self.query(result_id=other["result_id"]), other)
        self.assertEqual(self.query(result_id=other["result_id"], page_token=first["next_page"])["code"], "argument")

    def test_deferred_column_and_explicit_request(self):
        sql = "SELECT id,features FROM datasets ORDER BY id LIMIT 10"
        brief = self.query(sql=sql)
        self.assertEqual(brief["columns"], ["id"])
        self.assertEqual(brief["deferred"], ["features"])
        full = self.query(result_id=brief["result_id"], detail=True)
        self.assertEqual(full["columns"], ["id", "features"])
        self.assertEqual(full["rows"], self.query(sql=sql, detail=True)["rows"])
        self.assertEqual(self.query(sql="SELECT features FROM datasets LIMIT 2")["columns"], ["features"])

    def test_incomplete_results_and_large_rows(self):
        big = self.query(sql="SELECT dataset_id FROM tasks LIMIT 5001")
        self.assertEqual(big["at_least"], 5001)
        self.assertIn("hint", big)
        self.assertNotIn("result_id", big)
        self.session.results.remaining = 20
        limited = self.query(sql="SELECT id FROM datasets ORDER BY id")
        self.assertEqual(limited["unseen"], 270)
        self.assertIn("hint", limited)
        self.assertNotIn("next_page", limited)
        self.assertEqual(self.query(sql="SELECT printf('%11000d',1)")["code"], "limit")

    def test_invalid_args_isolation_and_cancel(self):
        first = self.query(sql="SELECT id FROM datasets")
        self.session = QuerySession()
        for args in ({"result_id": first["result_id"]}, {"sql": "SELECT 1", "result_id": "r1"},
                     {"page_token": "p1"}, {"result_id": []}, {"detail": 1, "sql": "SELECT 1"}):
            self.assertEqual(self.query(**args)["code"], "argument")
        self.assertEqual(self.query(sql="DELETE FROM datasets")["code"], "denied")
        with self.assertRaises(Stop):
            self.session.run_tool({"function": {"arguments": "{}"}}, lambda: True)

    def test_model_and_trace_see_the_same_two_pages(self):
        follow = call("", ref="b")
        follow["function"]["arguments"] = encode({"result_id": "r1", "page_token": "p81"})
        ask = Mock(side_effect=[reply(calls=[call("SELECT id FROM datasets ORDER BY id LIMIT 83")]),
                                reply(calls=[follow]), reply("已读取")])
        with TemporaryDirectory() as folder:
            path = run_logged("读回结果", ask, lambda *a, **k: None, version="M3", log_dir=folder)
            sample = read_eval_log(path, resolve_attachments="full").samples[0]
        received = [m["content"] for m in ask.call_args.args[0]["messages"] if m["role"] == "tool"]
        self.assertEqual(received, [e.result for e in sample.events if e.event == "tool"])
        self.assertEqual([json.loads(msg)["shown"] for msg in received], [80, 3])
        self.assertEqual(sample.output.completion, "已读取")
