from pathlib import Path
import shutil,json
from PIL import Image,ImageDraw
root=Path(__file__).resolve().parents[1]
assets=[]; out=root/'assets/Props/Arcade';out.mkdir(exist_ok=True)
def add(name,w,h,draw,n=1,fps=8):
 frames=[]; ident='arcade-'+name.lower().replace(' ','-'); folder=out/ident;folder.mkdir(exist_ok=True)
 for i in range(n):
  im=Image.new('RGBA',(w,h)); d=ImageDraw.Draw(im);draw(d,i,w,h);im.save(folder/f'{i+1:02}.png');frames.append([None if a==0 else '#%02x%02x%02x'%(r,g,b) for r,g,b,a in im.getdata()])
 assets.append(dict(id=ident,name=name,category='Props',w=w,h=h,color='#ffffff',machine='spectrum',mode='custom',fps=fps,frames=frames,sequences=[dict(name='Idle',first=0,last=n-1)],points=[]))
def brick(d,i,w,h):
 d.rectangle((0,0,w-1,h-1),fill='#50344b');
 for y in range(0,h,8):
  for x in range(-8 if y%16 else 0,w,16):
   d.rectangle((x+1,y+1,x+14,y+6),fill='#bc5b76');d.line((x+1,y+1,x+14,y+1),fill='#ed9b9f');d.line((x+1,y+6,x+14,y+6),fill='#803d58')
def platform(d,i,w,h):
 d.rectangle((0,0,w-1,h-1),fill='#4c355f');d.rectangle((0,0,w-1,2),fill='#f8b4cf');d.line((0,3,w-1,3),fill='#bb518e');
 for x in range(0,w,8): d.polygon([(x,4),(x+6,4),(x+6,7)],fill='#915a9a')
def crate(d,i,w,h):
 d.rectangle((0,0,15,15),fill='#573827');d.rectangle((1,1,14,14),fill='#bb8045');
 for x in [4,8,12]:d.line((x,2,x,13),fill='#865332')
 d.line((2,2,13,13),fill='#e8b56b',width=3);d.line((2,13,13,2),fill='#e8b56b',width=3);d.rectangle((1,1,14,14),outline='#e8b56b');d.point([(2,2),(13,2),(2,13),(13,13)],fill='#54372c')
def barrel(d,i,w,h):
 d.rounded_rectangle((1,0,14,15),radius=3,fill='#59372b');d.rounded_rectangle((2,1,13,14),radius=3,fill='#b77a43');
 for x in (4,8,11):d.line((x,2,x,13),fill='#805135')
 for y in (3,11):d.rectangle((1,y,14,y+2),fill='#50586a');d.line((2,y,13,y),fill='#b1bac8')
def ladder(d,i,w,h):
 for x in (1,5):d.rectangle((x,0,x+1,h-1),fill='#b37936');d.line((x,0,x,h-1),fill='#f6d184')
 for y in range(3,h,6):d.rectangle((1,y,6,y+1),fill='#e8b75f')
def coin(d,i,w,h):
 a=[1,3,6,3][i];d.ellipse((a,1,15-a,14),fill='#a65a18');d.ellipse((a+1,2,14-a,13),fill='#ffcb38');d.line((a+1,5,a+1,10),fill='#fff5a2');
 if a<5:d.line((8,5,8,10),fill='#a65a18',width=2)
def gem(d,i,w,h):
 d.polygon([(4,2),(11,2),(15,6),(8,14),(0,6)],fill='#4d2a82');d.polygon([(4,3),(11,3),(13,6),(8,12),(2,6)],fill='#a46cf0');d.polygon([(4,3),(7,6),(2,6)],fill='#e5c4ff');d.polygon([(7,6),(13,6),(8,12)],fill='#713bb8');d.point((3+i*2,5),fill='#ffffff')
def heart(d,i,w,h):
 d.polygon([(1,4),(3,2),(6,2),(8,4),(10,2),(13,2),(15,4),(15,7),(8,14),(1,7)],fill='#a92c4b');d.polygon([(2,4),(4,3),(6,3),(8,5),(10,3),(12,3),(14,4),(14,7),(8,12),(2,7)],fill='#ef5372');d.line((3,5,5,4),fill='#ffc0ce',width=2)
def key(d,i,w,h):
 d.ellipse((1,1,9,9),fill='#b87520');d.ellipse((2,2,8,8),fill='#ffd75a');d.ellipse((4,4,6,6),fill=(0,0,0,0));d.rectangle((7,6,9,14),fill='#ffd75a');d.rectangle((9,10,12,11),fill='#ffd75a');d.rectangle((9,13,13,14),fill='#b87520')
def door(d,i,w,h):
 d.rectangle((1,2,14,31),fill='#654532');d.rectangle((3,4,12,31),fill='#bd8854');d.rectangle((4,6,11,16),outline='#795237');d.rectangle((4,18,11,29),outline='#795237');d.point((10,18),fill='#ffdc68');d.point((10,19),fill='#ffdc68')
def spikes(d,i,w,h):
 for x in range(0,w,8):d.polygon([(x,7),(x+3,0),(x+7,7)],fill='#66758a');d.polygon([(x+1,6),(x+3,1),(x+3,6)],fill='#dce6ee')
 d.line((0,7,w-1,7),fill='#99a9b9')
def switch(d,i,w,h):
 d.rectangle((1,10,14,14),fill='#404c62');d.rectangle((2,10,13,11),fill='#9daab9');d.line((7,10,11,3),fill='#b7c3d2',width=2);d.ellipse((9,1,14,6),fill='#e65269')
def energy(d,i,w,h):
 d.ellipse((0,0,7,7),fill='#ba731b');d.ellipse((1,1,6,6),fill='#ffce38');d.rectangle((2,2,5,5),fill='#fff2a1');d.point((2+i%4,3),fill='#ffffff')
for args in [('Brick wall',16,16,brick),('Arcade platform',32,8,platform),('Wooden crate',16,16,crate),('Oak barrel',16,16,barrel),('Golden ladder',8,32,ladder),('Spinning coin',16,16,coin,4),('Shimmering gem',16,16,gem,4),('Heart',16,16,heart),('Golden key',16,16,key),('Wooden door',16,32,door),('Spikes',16,8,spikes),('Lever switch',16,16,switch),('Energy ball',8,8,energy,4)]:add(*args)
pack=dict(format='cyengine-asset-pack',version=1,name='Arcade Props',assets=assets);(root/'assets/Props/Arcade.assetpack.json').write_text(json.dumps(pack,separators=(',',':')))
# Preview montage, native frame scaled without interpolation.
preview=Image.new('RGB',(800,480),'#171c26'); d=ImageDraw.Draw(preview)
for i,a in enumerate(assets):
 x=(i%5)*160;y=(i//5)*160;im=Image.open(out/a['id']/'01.png');sc=min(5,100//max(im.size));im=im.resize((im.width*sc,im.height*sc),Image.Resampling.NEAREST);preview.paste(im,(x+(160-im.width)//2,y+12+(110-im.height)//2),im);d.text((x+80,y+138),a['name'],anchor='mm',fill='white')
preview.save(out/'preview.png')
