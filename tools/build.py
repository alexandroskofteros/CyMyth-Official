#!/usr/bin/env python3
"""Rebuild the v1.1.0 release build from editable sources (Python stdlib only)."""
from pathlib import Path
import argparse, hashlib, json, re, shutil
ROOT=Path(__file__).resolve().parents[1]
sha=lambda data:hashlib.sha256(data).hexdigest()
def read(path):return (ROOT/path).read_bytes().decode('utf-8')
def put(path,text):path.parent.mkdir(parents=True,exist_ok=True);path.write_bytes(text.encode('utf-8'))
def render(name):
 return re.sub(r'@@CYMYTH_SOURCE:([^@]+)@@',lambda m:read(m[1]),read('src/'+name+'.html.template'))
def build(dest,verify=False):
 dest=Path(dest).resolve();dest.mkdir(parents=True,exist_ok=True)
 put(dest/'standalone/index.html',render('standalone'))
 blocks=[read(p) for p in json.loads(read('src/web-blocks.json'))]
 js=read('src/web-loader-prefix.js.txt')+json.dumps(blocks,ensure_ascii=True,separators=(',',':'))+read('src/web-loader-suffix.js.txt')
 filename='engine.'+sha(js.encode('utf-8'))[:12]+'.js'; editor=dest/'web/editor';editor.mkdir(parents=True,exist_ok=True)
 for old in editor.glob('engine.*.js'):
  if old.name!=filename:old.unlink()
 put(editor/filename,js);put(editor/'index.html',render('web').replace('@@CYMYTH_ENGINE_FILENAME@@',filename))
 shutil.copytree(ROOT/'src/web-assets',editor,dirs_exist_ok=True)
 for p in dest.rglob('*'):
  if p.is_file():p.chmod(0o644)
  elif p.is_dir():p.chmod(0o755)
 if verify:
  expected=json.loads(read('baseline-sha256.json')); actual={str(p.relative_to(dest)):sha(p.read_bytes()) for p in dest.rglob('*') if p.is_file()}
  if actual!=expected:
   raise SystemExit('Baseline mismatch: '+str(sorted(set(expected)^set(actual)|{k for k in expected.keys()&actual.keys() if expected[k]!=actual[k]})))
  print('PASS: all',len(expected),'distribution files match baseline SHA-256 exactly')
 print('Build output:',dest)
if __name__=='__main__':
 p=argparse.ArgumentParser(description=__doc__);p.add_argument('--out',default=str(ROOT/'dist'));p.add_argument('--verify',action='store_true',help='compare unmodified source build to v1.1.0 baseline');a=p.parse_args();build(a.out,a.verify)
