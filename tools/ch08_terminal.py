"""打开 8.2 的四个讲师终端。已打开的实验只切回原窗口。"""
import hashlib
import json
import os
import shlex
import shutil
import subprocess
import sys
import tempfile
import threading
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ENTRIES = {f'8.2-terminal-{number}': number for number in range(1, 5)}
SNAPSHOT = 'a8c6e77cf71484be63f53f0170d8212339c109a2a7b36c65de795c97e06b8ddb'
LOCK = threading.Lock()

# Only start a process in a newly created window. Never type into an existing shell.
# A busy tab can be paused between E2 and E4, or waiting at the end of a replay.
APPLE_SCRIPT = '''
on run argv
    set tabName to item 1 of argv
    set launchLine to item 2 of argv
    tell application "Terminal"
        repeat with w in windows
            repeat with t in tabs of w
                if (custom title of t is tabName) and (busy of t) then
                    set selected of t to true
                    set miniaturized of w to false
                    set index of w to 1
                    activate
                    return
                end if
            end repeat
        end repeat
        set demo to do script launchLine
        set custom title of demo to tabName
        activate
    end tell
end run
'''


def experiment_dir():
    # The lesson and experiment have different checkouts. No host-specific paths in the deck.
    result = subprocess.run(['git', 'worktree', 'list', '--porcelain', '-z'], cwd=ROOT,
                            capture_output=True, timeout=4, check=True)
    for record in os.fsdecode(result.stdout).split('\0\0'):
        fields = record.split('\0')
        if 'branch refs/heads/productbuild' in fields:
            return Path(fields[0].removeprefix('worktree ')) / 'products/lerobot-experiments/minimal-agent'
    return None


def launch(entry):
    """Return a user-facing error or None. Never accept paths, questions or commands from HTTP."""
    if sys.platform != 'darwin':
        return '本机快捷启动适用于 macOS。其他设备可按讲师备查从终端运行。'
    with LOCK:
        try:
            folder = experiment_dir()
            if folder is None or not (folder / 'present.py').is_file():
                return '本机未找到 productbuild 中的 8.2 终端演示入口，请先核对实验版本。'
            command = shlex.join([sys.executable, '-B', str(Path(__file__).resolve()), entry])
            subprocess.run(['/usr/bin/osascript', '-e', APPLE_SCRIPT, '--', entry, command],
                           capture_output=True, check=True, timeout=12)
        except (OSError, subprocess.SubprocessError):
            return '终端未能打开。请检查本机实验目录以及 macOS 对“终端”的自动化权限。'
    return None


def snapshot(folder, tmp):
    # E2–E4 使用独立的只读副本。也可以指定讲师课前备好的同版快照。
    if os.environ.get('DB'):
        path = Path(os.environ['DB']).expanduser().resolve()
    else:
        path = Path(tmp) / 'lerobot.db'
        shutil.copyfile(folder.parents[1] / 'lerobot-agent/data/lerobot.db', path)
        path.chmod(0o400)
    digest = hashlib.sha256()
    with path.open('rb') as stream:
        for block in iter(lambda: stream.read(1024 * 1024), b''):
            digest.update(block)
    if digest.hexdigest() != SNAPSHOT:
        raise ValueError('快照与 P0 登记版本不一致，请检查 DB。')
    return str(path)


def run_demo(folder, number, tmp):
    # 模型地址、凭据与回放位置从讲师的终端环境读取，不经过网页或命令行。
    env = os.environ.copy()
    if number == 1:
        env['DB'] = snapshot(folder, tmp)
        env.setdefault('LLM_MODEL', 'MiniMax-M4')
    if number in (3, 4):
        queries = json.loads((ROOT / 'courseware/ch08/queries.json').read_text(encoding='utf-8'))
        env['CH08_EXPECTED_Q3'] = queries['Q3']['text']
    return subprocess.run([sys.executable, '-B', 'present.py', str(number)], cwd=folder, env=env).returncode


def present(entry):
    status = 1
    try:
        print('\033[2J\033[H', end='', flush=True)
        folder = experiment_dir()
        if folder is None or not (folder / 'present.py').is_file():
            print('缺少 productbuild 工作树中的演示入口。')
        else:
            with tempfile.TemporaryDirectory(prefix='ch08-') as tmp:
                status = run_demo(folder, ENTRIES[entry], tmp)
    except (OSError, subprocess.SubprocessError, KeyError, ValueError):
        print('演示准备失败。请检查实验版本、快照校验值和原问表。')
    try:
        input('\n演示已停。回车释放此窗口。')
        return status
    except (KeyboardInterrupt, EOFError):
        return 1


if __name__ == '__main__':
    if len(sys.argv) != 2 or sys.argv[1] not in ENTRIES:
        sys.exit('请选择 8.2-terminal-1 至 8.2-terminal-4')
    sys.exit(present(sys.argv[1]))
