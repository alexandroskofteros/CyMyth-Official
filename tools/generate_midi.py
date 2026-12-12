import struct, sys
from pathlib import Path
def vlq(n):
 a=[n&127]; n>>=7
 while n:a.append((n&127)|128);n>>=7
 return bytes(reversed(a))
def compose(idx):
 bpm=[124,96,138,150,116][idx]; ppq=96; beats=32; end=beats*ppq
 # distinct harmonic and rhythmic themes
 roots=[[60,65,57,67],[50,46,53,48],[60,57,65,67],[57,53,60,55],[60,64,65,67]][idx]; minor=idx in (1,3)
 motifs=[[0,4,7,9,7,4,2,4],[0,3,7,10,7,3,2,0],[7,4,7,12,9,7,4,2],[0,7,3,10,7,12,10,3],[0,2,4,7,9,7,4,2]][idx]
 ev=[(0,0,b'\xff\x51\x03'+round(60e6/bpm).to_bytes(3,'big'))]
 for ch,program in [(0,80),(1,38),(2,10)]:ev.append((0,0,bytes([0xc0+ch,program])))
 def note(ch,p,start,dur,vel):
  ev.extend([(start,1,bytes([0x90+ch,p,vel])),(min(end,start+dur),0,bytes([0x80+ch,p,0]))])
 for b in range(8):
  root=roots[b%4]; third=3 if minor and b%2==0 else 4
  for j in range(8):
   t=b*384+j*48; note(0,min(90,root+12+motifs[(j+(b//4)*2)%8]),t,34 if j%2==0 else 42,75+(j%4==0)*10)
   note(1,root-24+(7 if j%4==3 else 0),t,38,64)
   if j%2==0:note(2,root+[0,third,7,third][j//2],t,80,48)
   note(9,36 if j%4==0 else 38 if j%4==2 else 42,t,18,65 if j%2==0 else 33)
 ev.sort(key=lambda e:(e[0],e[1])); buf=bytearray(); last=0
 for tick,_,msg in ev:buf+=vlq(tick-last)+msg;last=tick
 buf+=vlq(end-last)+b'\xff\x2f\x00';return b'MThd'+struct.pack('>IHHH',6,0,1,ppq)+b'MTrk'+struct.pack('>I',len(buf))+buf,beats*60/bpm

if __name__ == "__main__":
    out=Path(sys.argv[1]);out.mkdir(parents=True,exist_ok=True)
    for i,name in enumerate(['music-level-one-sunrise', 'music-beneath-the-obsidian-gate', 'music-coin-op-sunrise', 'music-run-for-the-gold', 'music-stage-complete']):
        data,duration=compose(i);(out/(name+".mid")).write_bytes(data)
