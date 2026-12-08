#!/usr/bin/env python3
"""本节 PPT 源入口；页面在 design_workflow.py，口播在本节 script.json。"""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[2]))
sys.path.insert(0,str(Path(__file__).resolve().parent))
from design_workflow import build
from spec_material import build as build_spec
build_spec()
build()
