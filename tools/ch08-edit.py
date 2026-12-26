#!/usr/bin/env python3
"""第 8 课统一改稿。read 后只增加 new，原样带回 ref、old 和 version。"""

import argparse
import json
import sys

from ch08_sync import render
from ch08_sync.store import Store, check


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("check", help="只读重建、逐字节核对")
    commands.add_parser("recover", help="在锁内恢复上次中断的保存，再核对全课")
    commands.add_parser("read", help="读取口播或 PPT 引导语").add_argument("ref")
    commands.add_parser("save", help="从标准输入提交一条带版本的修改")
    commands.add_parser("read-shots", help="读取分镜中的全部镜头和小节版本").add_argument("ref")
    commands.add_parser("save-shots", help="从标准输入提交镜头结构调整").add_argument(
        "--update-narrative", action="store_true", help="历史兼容参数；分节稿已与课件同步解耦，无需传此参数"
    )
    commands.add_parser("read-section", help="导出带版本的整节编辑副本").add_argument(
        "section", choices=render.SECTIONS, nargs="?", default="8.2", help="指定节号，省略时兼容 8.2"
    )
    commands.add_parser("read-queries", help="读取原问与整课版本")
    commands.add_parser("preview-queries", help="预览共享原问及其引用的变化")
    commands.add_parser("save-queries", help="提交共享原问，拒绝和实跑证据不符的改动")
    commands.add_parser(
        "preview-section", help="从标准输入预览整节修改引起的各项差异，不替换任何教学文件"
    )
    commands.add_parser("save-section", help="从标准输入提交整节改动，拒绝过期版本").add_argument(
        "--update-narrative", action="store_true", help="历史兼容参数；分节稿已与课件同步解耦，无需传此参数"
    )
    args = parser.parse_args()
    store = Store()
    code = 200
    if args.command in ("check", "recover"):
        if args.command == "recover":
            with store.locked():
                pass
        result = check()
    elif args.command == "read-section":
        result = store.read_section(args.section)
    elif args.command == "read-queries":
        result = store.read_queries()
    elif args.command in ("preview-queries", "save-queries"):
        payload = json.load(sys.stdin, object_pairs_hook=render.unique)
        code, result = store.edit_queries(payload, preview_only=args.command == "preview-queries")
    elif args.command in ("read", "read-shots"):
        result = store.read(args.ref, args.command == "read-shots")
    else:
        payload = json.load(sys.stdin, object_pairs_hook=render.unique)
        code, result = store.edit(
            payload,
            cli=True,
            shots=args.command == "save-shots",
            section=args.command in ("preview-section", "save-section"),
            preview=args.command == "preview-section",
            update_narrative=getattr(args, "update_narrative", False),
        )
    print(render.fmt(result))
    return 0 if code == 200 else 3


if __name__ == "__main__":
    try:
        sys.exit(main())
    except (OSError, ValueError, KeyError, TypeError, IndexError, AttributeError) as exc:
        print(f"第 8 课改稿中止，{exc}", file=sys.stderr)
        sys.exit(1)
