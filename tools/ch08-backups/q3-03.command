#!/bin/sh
exec /usr/bin/python3 -IBS "$(dirname "$0")/../ch08_terminal.py" "8.2-backup-$(basename "$0" .command)"
