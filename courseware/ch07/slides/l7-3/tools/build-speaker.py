#!/usr/bin/env python3
"""Compatibility command: chapter 7 now has one narration page; PPT is untouched."""
import runpy
from pathlib import Path


def render():
    root = Path(__file__).resolve().parents[5]
    return runpy.run_path(str(root / 'tools/build-ch07-narration.py'))['build']()


if __name__ == '__main__':
    render()
