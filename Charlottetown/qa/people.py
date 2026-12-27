"""Frame the street simulation without changing character or vehicle placement."""
from pathlib import Path
import argparse,shutil,math,time
from playwright.sync_api import sync_playwright
root=Path(__file__).absolute().parent.parent
a=argparse.ArgumentParser()
a.add_argument('--out',type=Path,default=root/'qa'/'frames')
a.add_argument('--file',type=Path,default=root/'qa'/'test.html')
a.add_argument('--tag',default='people')
a.add_argument('--size',default='696x698')
a.add_argument('views',nargs='*',default=['p0','p1','p2','p3'])
args=a.parse_args()
args.out.mkdir(exist_ok=True,parents=True)
width,height=map(int,args.size.split('x'))
errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium') or None,args=['--enable-unsafe-swiftshader'])
 page=b.new_page(viewport={'width':width,'height':height},device_scale_factor=1)
 page.set_default_timeout(125000)
 def err(msg):
  print('error',str(msg)[:410]);errors.append(str(msg)[:1024])
 page.on('pageerror',err)
 page.on('console',lambda s:err(s.text) if s.type=='error' else None)
 page.set_content(args.file.read_text())
 page.wait_for_selector('#loading',state='detached')
 page.evaluate("()=>document.body.classList.add('clean')")
 for k,v in enumerate(args.views):
  actor,*p=v.split(',')
  car=actor[0]=='c'
  i=int(actor[1:])
  dt,yaw,d,h,y,f=(list(map(float,p))+[0,27,3,1.24,.984,36][len(p):])
  page.evaluate('t=>window.__study.advance(t)',dt)
  x,z,heading=page.evaluate('x=>window.__study[x[0]]()[x[1]].slice(0,3)',['traffic' if car else 'walkers',i])
  hd=heading+math.radians(yaw)
  px=x+d*math.sin(hd)
  pz=z-d*math.cos(hd)
  ft=math.degrees(math.atan2(y-h,d))
  page.evaluate('p=>window.__study.lookAt(...p)',[px,pz,425+math.degrees(hd),ft,f,h])
  page.evaluate('async()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))')
  page.screenshot(path=args.out/(args.tag+str(k)+'.jpg'),quality=96)
  print(v,x,z)
 b.close()
if errors:raise RuntimeError(errors[:2])
