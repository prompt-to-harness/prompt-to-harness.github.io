"""8.2 的现场窗口可切回，课前记录每次在新终端里从指定停点打开。"""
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
LIVE = {f'8.2-terminal-{number}': number for number in range(1, 5)}
Q2_STEPS = ('e2', 'e3', 'e4')
BACKUPS = {f'8.2-backup-{name}': name for name in (*Q2_STEPS, 'e5', 'q3-03', 'q3-04')}
ENTRIES = LIVE.keys() | BACKUPS.keys()
SNAPSHOT = 'a8c6e77cf71484be63f53f0170d8212339c109a2a7b36c65de795c97e06b8ddb'
LOCK = threading.Lock()

# Only start a process in a newly created window. Never type into an existing shell.
# A busy tab can be paused between E2 and E4, or waiting after a run.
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
    if entry in BACKUPS:
        # 由 Terminal 自己打开固定文件，不依赖现场窗口、Apple 事件或模型配置。
        path = ROOT / 'tools/ch08-backups' / (BACKUPS[entry] + '.command')
        try:
            subprocess.run(['/usr/bin/open', '-b', 'com.apple.Terminal', str(path)],
                           capture_output=True, check=True, timeout=5)
        except (OSError, subprocess.SubprocessError):
            return '未能打开课前记录，请检查本机终端和备份文件。'
        return None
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
    # 各次现场实验使用独立的只读副本，也可以指定课前备好的同版快照。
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


def model_environment(env):
    # 新开的 macOS Terminal 不继承课件服务的环境。可选的本机配置只引用现有凭据文件。
    # 显式设置的地址和密钥视为一组，绝不从另一套配置补齐其中一项。
    if 'LLM_API_KEY' in env or 'LLM_BASE_URL' in env:
        return
    profile = Path.home() / '.config/lerobot-experiments/ch08.json'
    if not profile.is_file():
        return
    config = json.loads(profile.read_text(encoding='utf-8'))
    if config['workspace'] != str(ROOT):
        return
    keys = []
    for line in Path(config['key_file']).expanduser().read_text(encoding='utf-8').splitlines():
        key, sep, value = line.partition('=')
        if sep and key.strip().removeprefix('export ') == 'LLM_API_KEY':
            keys.extend(shlex.split(value, comments=True))
    if len(keys) != 1 or not keys[0].strip():
        raise ValueError('请核对现场实验配置')
    env.update(LLM_BASE_URL=config['base_url'], LLM_API_KEY=keys[0])


def run_demo(folder, number, tmp):
    # 网页仅传终端编号。打开窗口后，讲师在终端确认才发题。
    env = os.environ.copy()
    args = ['--walkthrough'] if number == 1 else [str(number)]
    if number in (1, 3, 4):
        model_environment(env)
        env['DB'] = snapshot(folder, tmp)
        env.setdefault('LLM_MODEL', 'MiniMax-M4')
    if number in (3, 4):
        queries = json.loads((ROOT / 'courseware/ch08/queries.json').read_text(encoding='utf-8'))
        env['CH08_EXPECTED_Q3'] = queries['Q3']['text']
        args = ['--live-q3']
    return subprocess.run([sys.executable, '-B', 'present.py', *args], cwd=folder, env=env).returncode


def replay(name):
    """只输出原程序的终端文本。Q2 可从任一停点走到同次运行的结尾。"""
    steps = Q2_STEPS[Q2_STEPS.index(name):] if name in Q2_STEPS else (name,)
    try:
        for step in steps:
            text = (ROOT / 'courseware/ch08/terminal-output' / (step + '.txt')).read_text(encoding='utf-8')
            if any(c != '\n' and not c.isprintable() for c in text):
                raise ValueError('意外的终端控制字符')
            if sys.stdout.isatty():
                label = ('Q2-01 · ' if step in Q2_STEPS else '') + step.upper()
                sys.stdout.write(f'\033]0;8.2 · 课前回放 · {label}\007')
                if step == name:
                    sys.stdout.write('\033[2J\033[H')
                else:
                    sys.stdout.write('\n')
            for line in text.splitlines(keepends=True):
                # 保留现场的两次输入位置。命令和原问已录入，回车仅展示下一段。
                if step == 'e2' and line.startswith(('>>> ', '> ')):
                    if input(line.rstrip('\n')):
                        return 0
                    if not sys.stdin.isatty():
                        print()
                    continue
                sys.stdout.write(line)
                if line.startswith(('回车查看 TOOL，', '回车进入 E3（', '回车进入 E4（', '回车查看下一条事件，')):
                    if input():
                        return 0
        # 保持最后一屏，直到讲师按回车释放窗口。
        if sys.stdin.isatty():
            input()
    except (EOFError, KeyboardInterrupt):
        return 0
    except (OSError, ValueError):
        print('无法读取本步的课前终端记录。')
        return 1
    return 0


def present(entry):
    if entry in BACKUPS:
        return replay(BACKUPS[entry])
    status = 1
    try:
        print('\033[2J\033[H', end='', flush=True)
        folder = experiment_dir()
        if folder is None or not (folder / 'present.py').is_file():
            print('缺少 productbuild 工作树中的演示入口。')
        else:
            with tempfile.TemporaryDirectory(prefix='ch08-') as tmp:
                status = run_demo(folder, LIVE[entry], tmp)
    except (OSError, subprocess.SubprocessError, KeyError, TypeError, ValueError):
        print('演示准备失败。可打开本步备份画面，另行检查实验配置、快照和原问表。')
    try:
        input('\n演示已停。回车释放此窗口。')
        return status
    except (KeyboardInterrupt, EOFError):
        return 1


if __name__ == '__main__':
    if len(sys.argv) != 2 or sys.argv[1] not in ENTRIES:
        sys.exit('请使用 8.2 已登记的现场或备份编号')
    sys.exit(present(sys.argv[1]))
