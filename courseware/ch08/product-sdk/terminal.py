"""显式单题实测或离线回看。使用 -IB 直接运行此文件。"""
import argparse
import hashlib
import json
import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT))
from support.limits import PROVIDERS
from support.screen import Screen, say

MODEL = "MiniMax-M4"
QUESTION_HASH = "4c5c26ac4e665a47cdc71be74f4fd36e549617658ae7423ce0b33187616fad08"


class Parser(argparse.ArgumentParser):
    def error(self, message):
        self.print_usage(sys.stderr)
        self.exit(2, "请指定 --live 或 --replay。运行 --help 查看参数，切勿在命令中填写密钥。\n")


def record(file, screen):
    def write(line):
        file.write(line + "\n")
        file.flush()
        screen.show(json.loads(line))
    return write


def replay(file, screen):
    for line in file:
        screen.show(json.loads(line))
    if not screen.stopped:
        say("记录中断 · 缺少结束事件，无法确认交答或后续回传。")
        return 1
    return int(not screen.ok)


def main():
    parser = Parser(description="8.5 · LeRobot 课堂终端", allow_abbrev=False)
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--live", action="store_true", help="获准后单次实测 MiniMax-M4，需 MINIMAX_API_KEY")
    mode.add_argument("--replay", action="store_true", help="仅阅读本地记录，不调用模型或执行工具")
    parser.add_argument("--file", default="m4-01.jsonl", help="本目录中的记录名，默认 m4-01.jsonl")
    parser.add_argument("--full", action="store_true", help="展开完整结果和工具消息")
    parser.add_argument("--step", action="store_true", help="回看时按回车逐步展示")
    args = parser.parse_args()
    path = ROOT / args.file
    if path.name != args.file or path.suffix != ".jsonl" or path.is_symlink():
        say("请指定本目录中的 .jsonl 文件名。")
        return 2
    if args.step and (args.live or not sys.stdin.isatty()):
        say("--step 只用于交互终端的 --replay。")
        return 2

    screen = Screen(replay=args.replay, full=args.full, step=args.step)
    if args.replay:
        with path.open(encoding="utf-8") as file:
            return replay(file, screen)

    key = os.environ.pop(PROVIDERS[MODEL][1], "")
    if not key.strip():
        say("缺少 MINIMAX_API_KEY · 未发起实测。")
        return 2
    question = (ROOT / "question.txt").read_bytes()
    if hashlib.sha256(question).hexdigest() != QUESTION_HASH:
        say("question.txt 与课堂原问指纹不符 · 未发起实测。")
        return 2
    import asyncio
    from main import ask
    from support.runtime import run

    with path.open("x", encoding="utf-8", opener=lambda p, f: os.open(p, f, 0o600)) as file:
        say("本地公开记录（请私存）", path.name)
        code = asyncio.run(run(ask, MODEL, question.decode("utf-8"), key, transport=None,
                               write=record(file, screen)))
    return code or int(not screen.ok)


if __name__ == "__main__":
    try:
        sys.exit(main())
    except FileExistsError:
        say("记录已存在 · 未发起实测。使用 --replay 回看，或获准后用 --file 指定新文件。")
    except FileNotFoundError:
        say("未找到本地文件 · 请核对原问或记录名。")
    except (KeyboardInterrupt, EOFError):
        say("已中断 · 仅保留已有记录。")
    except Exception as exc:
        say("停止 ·", type(exc).__name__, "· 请检查本地记录是否完整及文件权限。")
    sys.exit(1)
