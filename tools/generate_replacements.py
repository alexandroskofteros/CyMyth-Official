from PIL import Image, ImageDraw
import io, math, random, json, base64
from pathlib import Path
import sys
def png(im):
 b=io.BytesIO();im.save(b,format='PNG',optimize=True);return b.getvalue()
def uri(b):return 'data:image/png;base64,'+base64.b64encode(b).decode()
def generate():
 # Original algorithmic landscape, no source image or external samples.
 rng=random.Random(21021); im=Image.new('RGB',(384,216)); d=ImageDraw.Draw(im)
 for y in range(216):
  t=min(y//12,12);d.line((0,y,383,y),fill=(15+t*2,24+t*3,55+t*4))
 for _ in range(78):
  x,y=rng.randrange(384),rng.randrange(99);d.point((x,y),fill=rng.choice(['#53668f','#8497bd','#c4d5dc']))
 d.ellipse((273,19,311,57),fill='#e8e1c0');d.ellipse((278,26,285,32),fill='#d4cfb3');d.ellipse((292,40,298,45),fill='#d4cfb3')
 for col,base,amp,phase in [('#34476d',108,20,0.2),('#283957',139,23,2.1),('#202e49',168,18,4.0),('#18243b',194,12,1.4)]:
  pts=[(x,round(base+amp*math.sin(x/47+phase)+amp*.31*math.sin(x/19+phase))) for x in range(0,385,3)]
  d.polygon(pts+[(384,216),(0,216)],fill=col)
 # Distant fictional tower and subtle windows, original geometry.
 d.rectangle((95,110,108,143),fill='#202c46');d.rectangle((90,107,113,113),fill='#202c46');d.polygon([(90,107),(101,91),(113,107)],fill='#202c46');d.rectangle((100,119,102,124),fill='#d0b779')
 for x in [9,37,344,369]:
  y=194+int(9*math.sin(x/47+1.4));h=rng.randrange(15,26);d.rectangle((x,y-h,x+1,y),fill='#142137');
  for i in range(3):
   yy=y-h+i*5;ww=3+i*2;d.polygon([(x,yy-5),(x-ww,yy+7),(x+ww,yy+7)],fill='#142137')
 full=im.resize((768,432),Image.Resampling.NEAREST); files={'moon-source.png':png(full)}
 dims={'spectrum':(256,192),'c64':(320,200),'cpc':(160,200),'bbc':(160,256),'cga':(320,200),'arcade':(224,256),'cyvga':(640,480),'cyclassic':(800,600),'cywide':(960,540),'cyportrait':(600,800),'cymobile':(540,960),'cysquare':(600,600),'cy320':(320,200)}
 for k,size in dims.items():files['moon-'+k+'.png']=png(im.resize(size,Image.Resampling.NEAREST))
 # Generic unbranded 3.5-inch disk drawn on a 16x16 grid.
 disk=Image.new('RGBA',(16,16)); g=ImageDraw.Draw(disk)
 g.polygon([(2,1),(12,1),(14,3),(14,14),(1,14),(1,2)],fill='#182e43');g.polygon([(3,2),(12,2),(13,3),(13,13),(2,13),(2,3)],fill='#317f94')
 g.rectangle((5,2,11,6),fill='#b9c9cc');g.rectangle((8,2,9,5),fill='#3a5263');g.rectangle((3,8,12,12),fill='#e8d4a9');g.line((4,9,10,9),fill='#8a7155');g.line((4,11,8,11),fill='#8a7155');g.point((3,13),fill='#182e43');g.point((12,13),fill='#182e43')
 files['floppy-disk.png']=png(disk)
 frame=[None if a==0 else '#%02x%02x%02x'%(r,g,b) for r,g,b,a in disk.getdata()]
 return files,frame

if __name__ == "__main__":
    out=Path(sys.argv[1]);out.mkdir(parents=True,exist_ok=True)
    files,frame=generate()
    for name,data in files.items():(out/name).write_bytes(data)
