from pathlib import Path
from PIL import Image,ImageDraw
import json,shutil
dst=Path(__file__).resolve().parents[1]; base=dst / 'assets'
# Deliberately authored at native pixel resolution; each pose uses the same body anchor.
C={'o':'#111827','n':'#24334b','w':'#fff8e9','s':'#a7b0c3','g':'#ffc52e','a':'#d98c0c','h':'#ffe58a'}
def frame(kind,i):
 im=Image.new('RGBA',(32,32));d=ImageDraw.Draw(im)
 def r(x,y,X,Y,c):d.rectangle((x,y,X,Y),fill=C[c])
 def p(points,c):d.polygon(points,fill=C[c])
 bob= 1 if kind=='Idle' and i==1 else (1 if kind in ('Walk','Run') and i%2 else 0)
 if kind=='Jump':bob=[2,0,0][i]
 if kind=='Defeat':bob=[1,3,7][i]
 y=bob
 # scarf tail, behind body
 p([(12,17+y),(7,18+y),(2,19+y),(0,23+y),(4,22+y),(7,25+y),(12,22+y)],'o');p([(12,18+y),(7,19+y),(2,21+y),(5,21+y),(7,23+y),(12,21+y)],'g');r(5,21+y,8,21+y,'h')
 # legs and shoes; same baseline, alternate strides
 if kind in ('Walk','Run'): legs=[(10,20),(12,19),(14,18),(11,22),(10,20),(14,19)][i]; lifts=(i%3==1,i%3==2)
 elif kind=='Climb':legs=(11,19);lifts=(i%2==0,i%2==1)
 elif kind in ('Jump','Fall','Celebrate'):legs=(10,21);lifts=(i%2==0,i%2==1)
 else:legs=(12,20);lifts=(False,False)
 for x,lift in zip(legs,lifts):
  yy=2 if lift else 0; r(x,24+y//2,x+4,29-yy,'o');r(x+1,25+y//2,x+3,28-yy,'n');r(x-1,28-yy,x+5,31-yy,'o');r(x,28-yy,x+4,29-yy,'g');r(x,30-yy,x+4,30-yy,'w')
 # body
 r(11,19+y,24,26+y,'o');r(12,20+y,23,25+y,'s');r(14,20+y,23,25+y,'w');r(15,21+y,22,24+y,'n');p([(18,21+y),(16,22+y),(18,24+y),(18,23+y),(17,22+y)],'g');p([(20,21+y),(22,22+y),(20,24+y),(20,23+y),(21,22+y)],'g')
 # arms, with independent gestures
 armL=19+y;armR=19+y
 if kind in ('Walk','Run','Climb'):armL+=(-2 if i%2 else 1);armR+=(1 if i%2 else -2)
 if kind=='Shoot':armR=18+y
 if kind=='Celebrate':armL=16+y;armR=15+y
 if kind=='Fall':armL=16+y;armR=16+y
 for x,ay in [(8,armL),(25,armR)]:
  r(x,ay,x+3,ay+5,'o');r(x+1,ay+1,x+2,ay+3,'s');r(x+1,ay+3,x+2,ay+3,'g');r(x+1,ay+4,x+2,ay+5,'w')
 if kind=='Shoot' and i>0:r(26,19+y,30,22+y,'o');r(27,20+y,30,21+y,'w')
 # head and antenna
 r(17,0+y,20,3+y,'o');r(18,0+y,19,2+y,'g');r(18,0+y,18,0+y,'h');r(18,4+y,19,5+y,'a')
 p([(10,5+y),(25,5+y),(28,8+y),(28,16+y),(25,19+y),(10,19+y),(7,16+y),(7,8+y)],'o');p([(10,6+y),(25,6+y),(27,8+y),(27,16+y),(25,18+y),(10,18+y),(8,16+y),(8,8+y)],'s');p([(12,6+y),(25,6+y),(27,8+y),(27,16+y),(25,17+y),(12,17+y),(10,15+y),(10,8+y)],'w');r(12,8+y,25,15+y,'n');r(13,9+y,24,15+y,'o');r(6,10+y,9,15+y,'o');r(7,11+y,8,14+y,'g');r(7,11+y,7,12+y,'h');r(28,10+y,29,14+y,'a')
 if kind=='Idle' and i==2 or kind=='Celebrate' and i%2: r(15,11+y,17,11+y,'w');r(21,11+y,23,11+y,'w')
 elif kind=='Defeat':r(15,12+y,17,12+y,'s');r(21,12+y,23,12+y,'s')
 else:r(15,10+y,16,13+y,'w');r(22,10+y,23,13+y,'w')
 if kind=='Fall':r(19,14+y,20,15+y,'w')
 else:r(18,14+y,21,14+y,'w')
 r(12,18+y,25,19+y,'o');r(12,18+y,24,18+y,'g');r(13,19+y,23,19+y,'a')
 return im
spec=[('Idle',3),('Walk',4),('Run',6),('Jump',3),('Fall',2),('Climb',4),('Shoot',3),('Celebrate',4),('Defeat',3)]
frames=[];seq=[]; folder=dst/'assets'/'Sprites'/'CyBit';folder.mkdir(parents=True,exist_ok=True)
for kind,n in spec:
 start=len(frames)
 for i in range(n):
  im=frame(kind,i);im.save(folder/f'{kind}-{i+1:02}.png');frames.append([('#%02x%02x%02x'%v[:3]) if v[3] else None for v in im.getdata()])
 seq.append(dict(name=kind,first=start,last=len(frames)-1))
a=dict(id='cybit-deluxe',name='CyBit',category='Animation',w=32,h=32,color='#ffffff',machine='spectrum',mode='custom',fps=8,frames=frames,sequences=seq,points=[dict(name='muzzle',x=30,y=20,angle=0)])
pack=dict(format='cyengine-asset-pack',version=1,name='CyBit Starter Pack',assets=[a]);(dst/'assets'/'Sprites'/'CyBit.assetpack.json').write_text(json.dumps(pack,separators=(',',':')))
(folder/'CyBit.sprite.json').write_text(json.dumps(dict(a,format='cyengine-sprite-draft',version=2,index=0),separators=(',',':')))
# Contact sheet for visual inspection
sheet=Image.new('RGB',(800,9*78),'#171c26');dr=ImageDraw.Draw(sheet)
for j,(kind,n) in enumerate(spec):
 dr.text((8,j*78+26),kind,fill='white');
 for i in range(n):
  im=Image.open(folder/f'{kind}-{i+1:02}.png').resize((64,64),Image.Resampling.NEAREST);sheet.paste(im,(100+i*112,j*78+4),im)
sheet.save(base/'cybit-native-frames.png')
