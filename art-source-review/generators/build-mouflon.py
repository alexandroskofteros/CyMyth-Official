from pathlib import Path
from PIL import Image,ImageDraw
import json
root=Path(__file__).resolve().parents[1]; folder=root/'assets/Sprites/Mouflon';folder.mkdir(exist_ok=True)
C={'o':'#302334','b':'#794627','a':'#bd804b','h':'#e5ad6a','c':'#ffe0ae','w':'#fff4d8','g':'#367c76','l':'#69c4a4','d':'#463d52','s':'#a46b3c'}
spec=[('Idle',3),('Walk',4),('Run',6),('Jump',3),('Fall',2),('Climb',4),('Shoot',3),('Celebrate',4),('Defeat',3)]
def frame(k,i):
 im=Image.new('RGBA',(32,32));d=ImageDraw.Draw(im)
 def p(points,c):d.polygon(points,fill=C[c])
 def r(x,y,X,Y,c):d.rectangle((x,y,X,Y),fill=C[c])
 def e(x,y,X,Y,c):d.ellipse((x,y,X,Y),fill=C[c])
 bob=([0,1,0][i] if k=='Idle' else i%2 if k in ('Walk','Run','Climb') else [2,0,1][i] if k=='Jump' else [0,2,4][i] if k=='Defeat' else 0)
 # tail and legs, anchored to common ground
 p([(11,20+bob),(5,18+bob),(3,21+bob),(7,24+bob),(12,23+bob)],'o');p([(10,21+bob),(6,20+bob),(5,21+bob),(8,23+bob)],'c')
 stride=([(-3,3),(-1,1),(3,-3),(1,-1)][i%4] if k=='Walk' else [(-4,4),(-2,2),(0,0),(4,-4),(2,-2),(0,0)][i] if k=='Run' else (0,0))
 for j,x in enumerate((12,20)):
  dx=stride[j]; lift=2 if k in ('Climb','Jump','Fall','Celebrate') and (i+j)%2==0 else 0
  p([(x,24),(x+3,24),(x+3+dx,28-lift),(x+5+dx,29-lift),(x+5+dx,31-lift),(x-1+dx,31-lift),(x-1+dx,28-lift)],'o');p([(x+1,25),(x+2,25),(x+2+dx,28-lift),(x+dx,29-lift)],'a');r(x+dx,29-lift,x+4+dx,30-lift,'d')
 # body and green adventurer vest
 p([(12,17+bob),(21,17+bob),(25,22+bob),(23,27),(11,27),(9,23+bob)],'o');p([(13,18+bob),(20,18+bob),(23,22+bob),(22,26),(12,26),(11,22+bob)],'g');r(15,20+bob,19,25,'c');r(13,25,21,25,'l');r(20,21+bob,21,22+bob,'l')
 # arms
 for j,x in enumerate((8,24)):
  ay=20+bob
  if k in ('Walk','Run','Climb'):ay+=(-2 if (i+j)%2 else 1)
  if k in ('Celebrate','Fall'):ay-=3+(i+j)%2
  if k=='Shoot' and j==1:ay=19
  p([(x,ay),(x+3,ay),(x+4,ay+4),(x+2,ay+6),(x,ay+5)],'o');r(x+1,ay+1,x+2,ay+3,'a');r(x+1,ay+4,x+3,ay+5,'d')
 if k=='Shoot' and i: r(25,19,30,22,'o');r(26,20,29,21,'a')
 # curled horns, back horn then front horn; head slightly right-facing
 y=bob
 p([(12,9+y),(9,6+y),(9,2+y),(12,0+y),(17,0+y),(20,3+y),(20,7+y),(17,10+y),(14,9+y),(15,6+y),(17,5+y),(16,3+y),(13,3+y),(12,5+y),(14,8+y)],'o');p([(11,6+y),(10,3+y),(13,1+y),(16,1+y),(19,4+y),(18,7+y),(16,8+y),(17,5+y),(16,2+y),(12,2+y),(11,4+y)],'h')
 p([(10,8+y),(15,5+y),(22,6+y),(26,10+y),(27,15+y),(24,19+y),(14,19+y),(9,16+y),(8,11+y)],'o');p([(12,8+y),(16,6+y),(21,7+y),(25,11+y),(26,15+y),(23,18+y),(14,18+y),(10,15+y),(9,11+y)],'a');p([(17,8+y),(22,8+y),(25,11+y),(25,14+y),(22,16+y),(17,15+y)],'h');p([(20,13+y),(27,13+y),(29,15+y),(27,18+y),(21,19+y),(18,17+y)],'o');p([(21,14+y),(27,14+y),(28,15+y),(26,17+y),(21,18+y),(19,17+y)],'c');r(26,14+y,28,15+y,'o');r(23,17+y,26,17+y,'b')
 # large spiral horn and ear
 p([(12,4+y),(8,3+y),(4,5+y),(2,9+y),(2,14+y),(5,18+y),(10,19+y),(14,16+y),(15,11+y),(13,8+y),(9,7+y),(6,10+y),(6,13+y),(8,15+y),(11,14+y),(11,11+y),(9,11+y),(9,13+y),(8,12+y),(9,9+y),(12,10+y),(13,13+y),(11,16+y),(7,16+y),(4,13+y),(4,9+y),(7,6+y),(11,6+y)],'o');p([(10,4+y),(6,5+y),(3,9+y),(3,13+y),(6,17+y),(10,18+y),(13,15+y),(14,11+y),(11,8+y),(8,9+y),(7,12+y),(9,14+y),(10,13+y),(8,12+y),(9,10+y),(11,10+y),(12,13+y),(10,16+y),(6,15+y),(5,12+y),(5,9+y),(8,6+y),(11,6+y)],'h');r(4,9+y,5,10+y,'c');r(5,15+y,6,16+y,'s');r(11,14+y,12,15+y,'s')
 if k=='Defeat' or (k=='Idle' and i==2):r(21,11+y,23,11+y,'o')
 else:r(21,9+y,23,12+y,'o');r(22,9+y,22,10+y,'w')
 return im
frames=[];seq=[]
for k,n in spec:
 start=len(frames)
 for i in range(n):
  im=frame(k,i);im.save(folder/f'{k}-{i+1:02}.png');frames.append(['#%02x%02x%02x'%v[:3] if v[3] else None for v in im.getdata()])
 seq.append(dict(name=k,first=start,last=len(frames)-1))
a=dict(id='mouflon-adventurer',name='Mouflon',category='Animation',w=32,h=32,color='#ffffff',machine='spectrum',mode='custom',fps=8,frames=frames,sequences=seq,points=[dict(name='muzzle',x=30,y=20,angle=0)])
pack=dict(format='cyengine-asset-pack',version=1,name='Mouflon Starter Pack',assets=[a]);(root/'assets/Sprites/Mouflon.assetpack.json').write_text(json.dumps(pack,separators=(',',':')));(folder/'Mouflon.sprite.json').write_text(json.dumps(dict(a,format='cyengine-sprite-draft',version=2,index=0),separators=(',',':')))
sheet=Image.new('RGB',(800,9*78),'#171c26');dr=ImageDraw.Draw(sheet)
for j,(k,n) in enumerate(spec):
 dr.text((8,j*78+26),k,fill='white')
 for i in range(n):
  im=frame(k,i).resize((64,64),Image.Resampling.NEAREST);sheet.paste(im,(100+i*112,j*78+4),im)
sheet.save(root/'assets/Sprites/mouflon-native-frames.png');sheet.save('/mnt/data/mouflon-native-frames.png')
