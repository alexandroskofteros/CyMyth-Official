#!/usr/bin/env python3
"""Check every extracted JavaScript source and generated web loader with Node.js."""
from pathlib import Path
import subprocess, tempfile
from build import ROOT, build
with tempfile.TemporaryDirectory() as d:
 build(d,True)
 paths=sorted((ROOT/'src/scripts').glob('*.js'))+list(Path(d).glob('web/editor/engine.*.js'))
 for p in paths:subprocess.run(['node','--check',str(p)],check=True,capture_output=True,text=True)
 print('PASS:',len(paths),'JavaScript syntax checks')
