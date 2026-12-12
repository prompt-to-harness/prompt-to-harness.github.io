#!/usr/bin/env python3
"""Bundle archived logs for 7.3 without running evaluations or changing the viewer."""

from pathlib import Path
from tempfile import TemporaryDirectory

from inspect_ai.log import bundle_log_dir, read_eval_log, write_eval_log

ROOT = Path(__file__).resolve().parents[5]
DRYRUN = ROOT / 'ai-coding-resources/research/harness-engineering/l7-dryrun'
ITERATION = DRYRUN / 'p4-iteration-20261103'
EVALS = ITERATION / 'runs/l7-p4a/repo/artifacts'
STAGE = DRYRUN / 'p4-r5-gaps-20261206/gap2-stage-eval'


def build_viewer(sources: tuple[Path, ...], output: Path) -> None:
    # The local course server lacks byte-range support. Inspect's JSON log
    # format preserves the entire resolved log and works with the native viewer.
    with TemporaryDirectory() as temp:
        for source in sources:
            log = read_eval_log(source, resolve_attachments=True)
            write_eval_log(log, Path(temp) / source.with_suffix('.json').name)
        bundle_log_dir(log_dir=temp, output_dir=str(output), overwrite=True)


if __name__ == '__main__':
    build_viewer((
        EVALS / 'smoke/logs/2026-11-03T14-16-36-00-00_lerobot-eval-local_5RYQNVb5WQL9cBtbMrp2ap.eval',
        EVALS / 'baseline/logs/2026-11-03T14-24-23-00-00_lerobot-eval-local_hPYkyHL7GiEETZpszoWZr6.eval',
    ), ITERATION / 'recording/inspect')
    build_viewer((
        STAGE / 'logs/2026-12-06T08-35-38-00-00_r5-stage1-understand-5q_VouH4nur5CoAQAbp3BhDBZ.eval',
    ), STAGE / 'inspect')
