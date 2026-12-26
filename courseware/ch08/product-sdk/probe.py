"""Explicit opt-in for a single live question. The classroom entry is main.py."""

import argparse
import asyncio
import os
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from support.limits import PROVIDERS


if __name__ == "__main__":
    parser = argparse.ArgumentParser(allow_abbrev=False, description="单题从标准输入读取，公开 JSONL 写到标准输出")
    parser.add_argument("--live", choices=PROVIDERS, required=True)
    chosen = parser.parse_args().live
    secret = os.environ.pop(PROVIDERS[chosen][1], "")
    for _, env_name in PROVIDERS.values():
        if env_name in os.environ:
            del os.environ[env_name]
    if not secret.strip():
        parser.error("missing credential for selected model")
    from main import ask
    from support.runtime import run

    sys.exit(asyncio.run(run(ask, chosen, sys.stdin.read(), secret, transport=None)))
