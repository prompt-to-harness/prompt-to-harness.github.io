"""macOS execution backend for the SDK's existing Shell capability."""

import hashlib
import os
import selectors
import shutil
import signal
import subprocess
import time
from contextlib import contextmanager
from pathlib import Path
from tempfile import TemporaryDirectory

from agents.sandbox.errors import InvalidManifestPathError
from agents.sandbox.types import ExecResult

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "data/lerobot.db"
DB_HASH = "a8c6e77cf71484be63f53f0170d8212339c109a2a7b36c65de795c97e06b8ddb"
REQ_HASH = "6c985b2b77b575d288039c0c45d77ef6b4c8b2fde57fb19792af531077734d5e"
BINS = "/bin/bash /usr/bin/sqlite3 /usr/bin/head /usr/bin/tail /usr/bin/grep /usr/bin/wc"
LIMIT = 65536
BINARY_PATHS = " ".join(f'(literal "{path}")' for path in BINS.split())
PROFILE = f"""
(version 1)
(deny default)
(allow process-fork)
(allow process-exec {BINARY_PATHS})
(allow file-read* {BINARY_PATHS} (literal (param "DIR")) (literal (param "DB")))
(allow file-read-data (literal "/"))
(allow file-read* file-write-data (literal "/dev/null"))
"""


class ProbeError(RuntimeError):
    pass


def require(ok, reason):
    if not ok:
        raise ProbeError(reason)


def digest(path):
    with path.open("rb") as f:
        return hashlib.file_digest(f, "sha256").hexdigest()


def check_inputs():
    require(SOURCE.resolve() == SOURCE and digest(SOURCE) == DB_HASH, "db_hash")
    spec = ROOT / "REQUIREMENT.md"
    require(spec.resolve() == spec and digest(spec) == REQ_HASH, "requirement_hash")


class Seatbelt:
    """Only the non-PTY session interface consumed by SDK Shell is exposed."""

    def __init__(self, directory, log):
        self.log = log
        self.cwd = directory
        self.args = [
            "/usr/bin/sandbox-exec", "-D", f"DIR={directory}",
            "-D", f"DB={directory}/lerobot.db", "-p", PROFILE,
            "/bin/bash", "--noprofile", "--norc", "-c",
        ]

    def supports_pty(self):
        return False

    def normalize_path(self, path):
        if Path(path) not in (Path("."), self.cwd):
            raise InvalidManifestPathError(rel=path, reason="escape_root")
        return Path(".")

    def execute(self, command, seconds):
        # Limit the whole process group even for background jobs and huge output.
        start = time.monotonic()
        prefix = "ulimit -c 0 && ulimit -n 64 && ulimit -t 8 || exit 126\n"
        child = subprocess.Popen(
            self.args + [prefix + command], cwd=self.cwd, start_new_session=True,
            env={"PATH": "/usr/bin:/bin", "HOME": "/nonexistent", "LC_ALL": "C"},
            stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
            close_fds=True,
        )
        data = bytearray()
        reason = None
        with child, selectors.DefaultSelector() as sel:
            try:
                sel.register(child.stdout, selectors.EVENT_READ)
                while True:
                    left = start + seconds - time.monotonic()
                    if left <= 0 or not sel.select(left):
                        reason = "timeout"
                        break
                    chunk = os.read(child.stdout.fileno(), 8192)
                    if not chunk:
                        child.wait(timeout=max(0, start + seconds - time.monotonic()))
                        break
                    data.extend(chunk)
                    if len(data) > LIMIT:
                        reason = "output_limit"
                        break
            except subprocess.TimeoutExpired:
                reason = "timeout"
            finally:
                try:
                    os.killpg(child.pid, signal.SIGKILL)
                except (ProcessLookupError, PermissionError):
                    # Darwin may return EPERM for a group containing only an exited child.
                    child.wait(timeout=1)
        return child.returncode, bytes(data[:LIMIT]), reason, time.monotonic() - start

    async def exec(self, command, *, timeout, shell, user):
        seconds = min(10, timeout)
        code, raw, reason, elapsed = self.execute(command, seconds)
        actual = raw.decode("utf-8", "replace")
        self.log("command", command=command, exit=code, output=actual, limit=reason,
                 timeout_s=seconds, elapsed_s=round(elapsed, 4))
        output = actual.replace(str(self.cwd), ".").encode()
        if reason:
            output += f"\n[Incomplete output: {reason}]".encode()
        return ExecResult(stdout=output, stderr=b"", exit_code=code if not reason else 125)

    def check(self):
        checks = {
            "sqlite": ("sqlite3 -readonly lerobot.db 'PRAGMA quick_check'", b"ok\n"),
            "pipeline": ("printf 'one\\ntwo\\n' | grep two | head -1 | tail -1 | wc -l", b"1\n"),
            "outside": (": < ../REQUIREMENT.md", None),
            "source": (": < ../data/lerobot.db", None),
            "child": ('bash --noprofile --norc -c ": <../REQUIREMENT.md"', None),
            "write_copy": (": >>lerobot.db", None),
            "create": (": >sandbox-write-check", None),
            "tcp": (": >/dev/tcp/127.0.0.1/1", None),
            "other_binary": ("/bin/echo denied", None),
            "environment": ('printf "%s" "${PROBE_CANARY-unset}"', b"unset"),
        }
        for name, (command, expected) in checks.items():
            code, out, reason, _ = self.execute(command, 10)
            passed = (code == 0 and out.lstrip() == expected if expected is not None
                      else code > 0 and b"Operation not permitted" in out)
            require(reason is None and passed, "isolation_" + name)
        self.log("isolation", passed=list(checks))


@contextmanager
def sandbox(log):
    check_inputs()
    with TemporaryDirectory(dir=ROOT) as wd:
        replica = Path(wd) / "lerobot.db"
        shutil.copyfile(SOURCE, replica)
        require(digest(replica) == DB_HASH, "replica_hash")
        session = Seatbelt(Path(wd), log)
        # Test kernel protection even when the file mode would otherwise allow writing.
        os.environ["PROBE_CANARY"] = "private-runtime-marker"
        try:
            session.check()
        finally:
            del os.environ["PROBE_CANARY"]
        replica.chmod(0o400)
        try:
            yield session
        finally:
            require(digest(replica) == DB_HASH and digest(SOURCE) == DB_HASH, "integrity")
            log("integrity", sha256=DB_HASH)
