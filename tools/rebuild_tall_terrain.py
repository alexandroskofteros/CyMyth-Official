#!/usr/bin/env python3
"""Rebuild the six editable tall terrain definitions from the square sprites."""
from pathlib import Path
import re, json, base64
from PIL import Image, ImageColor
R=Path(__file__).resolve().parents[1]; pattern=re.compile(r'cyPackedSprite\((\{"id":"block-[^\"]+".*?\}),(\[.*?\]),"([A-Za-z0-9+/=]+)",(\d+)\)')
s=(R/'src/scripts/01-engine-core.js').read_text(); matches={json.loads(m[1])['id']:m for m in pattern.finditer(s)}
def frame(id):
 m=matches[id]; p=json.loads(m[2]); return [p[x] for x in base64.b64decode(m[3])]
for name in ['grass-dirt','dirt','sand','brick','concrete','stone']:
 id='block-'+name+'-tall'; f=frame('block-'+name+'-square')+frame('block-'+('dirt' if name=='grass-dirt' else name)+'-square'); assert frame(id)==f
 d=R/'art-source-review/legacy-terrain'; p=d/(id+'.json'); a=json.loads(p.read_text()); a['frames']=[f]; p.write_text(json.dumps(a,ensure_ascii=False,indent=2)+'\n'); im=Image.new('RGBA',(32,64)); im.putdata([ImageColor.getcolor(c,'RGBA') if c else (0,0,0,0) for c in f]); im.save(d/(id+'.png'))
