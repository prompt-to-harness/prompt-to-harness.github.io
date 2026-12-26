"""使用 D36 的原问和模拟回复，读回 .eval 核对每轮请求、SQL 和交付。"""
import json
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import Mock

from inspect_ai.log import read_eval_log

from context import FINAL_PROMPT
from run import MODEL, ensure_db, questions, run_logged


# ── 1. 构造离线模拟模型回复（不调用真实模型，隔离随机性） ──
def reply(text="", sql=None, *, reason="stop"):
    message = dict(role="assistant", content=text, reasoning_content="PRIVATE")
    if sql:
        reason = "tool_calls"
        message["tool_calls"] = [dict(id="call", type="function",
                                      function=dict(name="query", arguments=json.dumps({"sql": sql})))]
    return dict(model=MODEL, choices=[dict(finish_reason=reason, message=message)])


# ── 2. 离线回读 .eval 核对停止路径与异常记录 ──
class TraceTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        ensure_db()

    def record(self, version, *responses):
        ask = Mock(side_effect=responses)
        events = []
        with TemporaryDirectory() as folder:
            path = run_logged(questions()["D36"], ask, lambda k, **v: events.append((k, v)),
                              version=version, log_dir=folder, sample_id="D36")
            log = read_eval_log(path, resolve_attachments="full")
        sample = log.samples[0]
        self.assertEqual((log.eval.task, sample.id), ("ch08-" + version, "D36"))
        self.assertNotIn("PRIVATE", log.model_dump_json())
        models = [e for e in sample.events if e.event == "model"]
        for invocation, event in zip(ask.call_args_list, models):
            request = invocation.args[0]
            self.assertEqual(request["model"], event.call.request["model"])
            self.assertEqual(len(event.tools), len(request.get("tools", [])))
        self.assertEqual(events[-1][0], sample.events[-1].source)
        self.assertEqual(events[-1][0] == "done", sample.metadata["delivered"])
        self.assertEqual(events[-1][1].get("text", ""), sample.output.completion)
        return sample, models

    def test_question_text_does_not_infer_case_id(self):
        question = questions()["D36"]
        with TemporaryDirectory() as folder:
            path = run_logged(question, Mock(return_value=reply("模拟回答")), lambda *a, **k: None,
                              version="M1", log_dir=folder)
            log = read_eval_log(path)
        self.assertEqual(log.samples[0].id, "custom")
        self.assertEqual(log.samples[0].input, question)

    # 8.3.3 核心单测：用 D36 固定回复验证 M1 六次请求只执行五次查询且未交付
    def test_last_request(self):
        steps = [reply(sql="SELECT count(*) FROM datasets")] * 5
        for version in ("M1", "M2", "M3", "M4"):
            last = reply("中途说明", "SELECT 1") if version == "M1" else reply("模拟回答")
            sample, models = self.record(version, *steps, last)
            self.assertEqual(len(models), 6)
            self.assertEqual(sum(e.event == "tool" for e in sample.events), 5)
            req = models[-1].call.request
            self.assertEqual(sum(m["role"] == "tool" for m in req["messages"]), 5)
            if version == "M1":
                self.assertIn("tools", req)
                self.assertFalse(sample.metadata["delivered"])
            else:
                self.assertNotIn("tools", req)
                self.assertEqual(req["messages"][-1]["content"], FINAL_PROMPT)
                self.assertTrue(sample.metadata["delivered"])

    def test_recoverable_error(self):
        sample, models = self.record("M3", reply(sql="SELECT wrong_column FROM tasks"),
                                     reply(sql="PRAGMA table_info(tasks)"), reply("模拟回答"))
        tools = [e for e in sample.events if e.event == "tool"]
        self.assertEqual(json.loads(tools[0].result)["code"], "column")
        for event, following in zip(tools, models[1:], strict=True):
            self.assertEqual(event.result, following.call.request["messages"][-1]["content"])
        self.assertTrue(sample.metadata["delivered"])

    def test_stop_without_public_reply(self):
        truncated = reply("PRIVATE", reason="length")
        truncated["usage"] = dict(prompt_tokens=17, completion_tokens=8192, total_tokens=8209)
        for response in [TimeoutError(), truncated, reply("<think>PRIVATE</think>")]:
            sample, models = self.record("M1", response)
            self.assertFalse(sample.metadata["delivered"])
            self.assertEqual(models, [])
            if response is truncated:
                self.assertEqual(sample.model_usage[MODEL].total_tokens, 8209)
            self.assertEqual(sample.events[0].source, "no_public_reply")
            self.assertIn("tools", sample.events[0].data["request"])


if __name__ == "__main__":
    unittest.main()
