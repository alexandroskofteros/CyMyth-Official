from pathlib import Path
from PIL import Image,ImageDraw
import json, math
root=Path(__file__).resolve().parents[1]; folder=root/'assets/Sprites/CyFox';folder.mkdir(exist_ok=True)
C={'o':'#35243b','a':'#e87525','h':'#ffb34e','b':'#a34425','c':'#fff0c9','w':'#ffffff','g':'#258f99','l':'#63d6cb','d':'#4a3544'}
spec=[('Idle',3),('Walk',4),('Run',6),('Jump',3),('Fall',2),('Climb',4),('Shoot',3),('Celebrate',4),('Defeat',3)]
def frame(k,i):
 im=Image.new('RGBA',(32,32));d=ImageDraw.Draw(im)
 def p(points,c):d.polygon(points,fill=C[c])
 def r(x,y,X,Y,c):d.rectangle((x,y,X,Y),fill=C[c])
 bob=(i%2 if k in ('Walk','Run','Climb','Idle') else [2,0,1][i] if k=='Jump' else 0)
 if k=='Defeat':bob=i*2
 # sweeping bushy tail, cream tip
 t=[0,1,0,-1][i%4] if k!='Defeat' else 2
 p([(12,21),(8,17+t),(4,16+t),(1,19+t),(0,23+t),(3,26+t),(8,26+t),(13,24)],'o');p([(11,22),(7,18+t),(4,17+t),(2,20+t),(1,23+t),(4,25+t),(8,25+t)],'a');p([(4,17+t),(2,20+t),(1,23+t),(4,25+t),(6,24+t),(4,22+t),(6,20+t)],'c')
 stride=([(-3,3),(-1,1),(3,-3),(1,-1)][i] if k=='Walk' else [(-4,4),(-2,2),(0,0),(4,-4),(2,-2),(0,0)][i] if k=='Run' else (0,0))
 for j,x in enumerate((13,20)):
  dx=stride[j];lift=(2+(i%2)) if k in ('Jump','Fall','Climb','Celebrate') and (i+j)%2==0 else 0
  p([(x,24),(x+3,24),(x+3+dx,28-lift),(x+5+dx,29-lift),(x+5+dx,31-lift),(x-1+dx,31-lift),(x-1+dx,28-lift)],'o');p([(x+1,25),(x+2,25),(x+2+dx,28-lift),(x+dx,29-lift)],'a');r(x+dx,29-lift,x+4+dx,30-lift,'d');r(x+dx+2,29-lift,x+4+dx,29-lift,'h')
 # jacket and scarf
 p([(12,17+bob),(21,17+bob),(25,22+bob),(23,27),(11,27),(9,23+bob)],'o');p([(13,18+bob),(20,18+bob),(23,22+bob),(22,26),(12,26),(11,22+bob)],'g');r(16,21+bob,19,25,'c');r(13,25,21,25,'l')
 for j,x in enumerate((9,24)):
  ay=20+bob
  if k in ('Walk','Run','Climb'):ay+=(-2 if (i+j)%2 else 1)
  if k in ('Celebrate','Fall'):ay-=3+(i+j)%2
  if k=='Shoot' and j==1:ay=19
  p([(x,ay),(x+3,ay),(x+4,ay+4),(x+2,ay+6),(x,ay+5)],'o');r(x+1,ay+1,x+2,ay+3,'a');r(x+1,ay+4,x+3,ay+5,'c')
 if k=='Shoot' and i:r(25,19,30,22,'o');r(26,20,29,21,'c')
 y=bob
 # angular ears and fox head, cream cheeks and right-facing muzzle
 p([(9,10+y),(8,1+y),(11,0+y),(17,6+y),(22,6+y),(26,1+y),(28,1+y),(28,12+y),(30,15+y),(29,18+y),(24,20+y),(15,20+y),(8,16+y),(7,12+y)],'o')
 p([(10,10+y),(9,2+y),(11,2+y),(16,7+y),(23,7+y),(26,3+y),(27,3+y),(27,12+y),(29,15+y),(28,17+y),(24,19+y),(15,19+y),(9,15+y),(8,12+y)],'a')
 p([(10,3+y),(11,4+y),(14,7+y),(11,9+y)],'c');p([(24,7+y),(26,4+y),(26,9+y)],'b');p([(13,8+y),(20,7+y),(25,9+y),(26,12+y),(17,12+y)],'h')
 p([(9,14+y),(14,13+y),(18,16+y),(22,13+y),(27,13+y),(29,15+y),(28,17+y),(24,19+y),(15,19+y),(10,16+y)],'c');r(27,14+y,29,15+y,'o');r(24,17+y,26,17+y,'b')
 if k=='Defeat' or (k=='Idle' and i==2):r(21,11+y,23,11+y,'o')
 else:r(21,9+y,23,12+y,'o');r(22,9+y,22,10+y,'w')
 r(12,19+y,20,20+y,'o');r(12,19+y,20,19+y,'l')
 return im
frames=[];seq=[]
for k,n in spec:
 start=len(frames)
 for i in range(n):
  im=frame(k,i);im.save(folder/f'{k}-{i+1:02}.png');frames.append(['#%02x%02x%02x'%v[:3] if v[3] else None for v in im.getdata()])
 seq.append(dict(name=k,first=start,last=len(frames)-1))
a=dict(id='cyfox-adventurer',name='CyFox',category='Animation',w=32,h=32,color='#ffffff',machine='spectrum',mode='custom',fps=8,frames=frames,sequences=seq,points=[dict(name='muzzle',x=30,y=20,angle=0)])
pack=dict(format='cyengine-asset-pack',version=1,name='CyFox Starter Pack',assets=[a]);(root/'assets/Sprites/CyFox.assetpack.json').write_text(json.dumps(pack,separators=(',',':')));(folder/'CyFox.sprite.json').write_text(json.dumps(dict(a,format='cyengine-sprite-draft',version=2,index=0),separators=(',',':')))
sheet=Image.new('RGB',(800,9*78),'#171c26');dr=ImageDraw.Draw(sheet)
for j,(k,n) in enumerate(spec):
 dr.text((8,j*78+26),k,fill='white')
 for i in range(n):
  im=frame(k,i).resize((64,64),Image.Resampling.NEAREST);sheet.paste(im,(100+i*112,j*78+4),im)
sheet.save(root/'assets/Sprites/cyfox-native-frames.png');sheet.save('/mnt/data/cyfox-native-frames.png')
