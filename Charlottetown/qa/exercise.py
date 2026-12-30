"""QA for the interactive controls and dynamics. Requires the local study build."""
from playwright.sync_api import sync_playwright
from pathlib import Path
from argparse import ArgumentParser
import csv,json,shutil,time
project=Path(__file__).resolve().parent.parent
parser=ArgumentParser()
parser.add_argument("--file",type=Path,default=project/'qa/test.html')
parser.add_argument("--url", help="URL of the Vite server running with STUDY=1")
parser.add_argument("--out",type=Path,default=project/'qa/frames')
parser.add_argument("--tag",default='ctrl')
parser.add_argument("--size",default='944x562')
parser.add_argument("--test",nargs='+',default=['walk','drive','atlas','weather'])
args=parser.parse_args()
w,h=map(int,args.size.split('x'))
args.out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--enable-unsafe-swiftshader'])
    p=browser.new_page(viewport={'width':w,'height':h}); p.set_default_timeout(180000)
    errors=[]
    start=time.perf_counter()
    def record(msg):
        errors.append(str(msg))
        print("Problem",msg,flush=True)
    p.on('pageerror',record)
    p.on('console',lambda msg:record(msg.text) if msg.type=='error' else None)
    if args.url:p.goto(args.url)
    else:p.set_content(args.file.read_text())
    p.wait_for_selector('#loading',state="detached")
    def run(cmd,arg=None):
        return p.evaluate('arg=>{const st=window.__study;'+cmd+'}',arg)
    def snap(name,clean=False):
        p.evaluate('async()=>{await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))}')
        if clean:p.evaluate("document.body.classList.add('clean')")
        p.screenshot(path=args.out/(args.tag+name+'.jpg'),quality=93)
        if clean:p.evaluate("document.body.classList.remove('clean')")
        print(name,round(time.perf_counter()-start,1),run('return st.status()'),flush=True)
    print("Start",run("return [st.parcelCount(),st.records,st.count,st.inspectRoads()]"))
    if 'photoheight' in args.test or 'references' in args.test:
        # A close-up at walking height must not pull the next photograph
        # down to eye level. Compare with the calibrated Places camera
        # at the same station rather than baking in a terrain offset.
        heights=p.evaluate("""async () => {
          const st=window.__study, pose=[-722.18,873.13,354.57,7.66,26.317]
          const eye=async()=>{
            await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))
            return st.status().eye
          }
          st.goToName('Forked maple behind the last stair')
          const original=await eye()
          st.checkMove(0,0)
          const walking=await eye()
          st.lookAt(...pose)
          const restored=await eye()
          st.lookAt(...pose,2.02)
          const manual=await eye()
          st.lookAt(...pose)
          return [original,walking,restored,manual,await eye()]
        }""")
        print('Grafton capture, walker, restored, override and second capture', heights,flush=True)
        original,walking,restored,manual,again=heights
        assert original-walking>.5
        assert abs(original-restored)<.001 and abs(again-restored)<.001
        assert abs(original-manual-(2.595-2.02))<.001
        run("st.jump(2)")
    if 'walk' in args.test:
        rows=run("""let result=[];
        for(let i of [1,3,10,20]){
         st.jump(i);let from=st.status()
         for(let j=0;j<60;j++)st.checkMove(.09,0)
         const to=st.status(),dist=Math.hypot(to.x-from.x,to.z-from.z)
         result.push([i,+dist.toFixed(2)])
        }
        st.jump(2)
        return result""")
        print('corridor checks', rows)
        assert run("return st.parcelCount()>55")
        assert all(k>5.25 for i,k in rows)
        snap('Home')
        p.keyboard.down('ArrowLeft')
        p.evaluate("async()=>{await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))}")
        dragging=run('return st.detail()')
        p.keyboard.up('ArrowLeft')
        p.wait_for_function("!window.__study.detail().reduced")
        still=run('return st.detail()')
        print("Adaptive rendering",dragging,still)
        assert still['ratio']==still['stillRatio']
        if dragging['software']:assert dragging['reduced'] and dragging['ratio']<still['ratio']
    if 'drive' in args.test:
        rows=run("""let result=[];
         for(let i of [2,1,3,10,20]){
          st.jump(i);st.enterCar()
          for(let step=0;step<60;step++)st.step(.05,1,0,false)
          const m=st.status()
          for(let step=0;step<29;step++)st.step(.05,0,0,true)
          const n=st.status()
          for(let step=0;step<19;step++)st.step(.05,-1,.32,false)
          const a=st.status()
          st.exitCar()
          result.push([i,m.driving,m.speed,n.speed,a.speed,a.h-m.h])
         }
         st.jump(1);st.enterCar();return result""")
        print("Accelerate, brake, reverse, turn",rows)
        snap('Drive')
        p.keyboard.press("v")
        snap("Hood")
        p.keyboard.press('f')
        assert not run("return st.status().driving")
    if 'lots' in args.test or 'drive' in args.test:
        # Starting off the road must preserve the selected aisle and heading.
        # The old road-only test teleported these starts to Fitzroy.
        for X,Z in [(-468.5612,824.9906),(-463.3429,840.8544),(-473.2483,810.7417)]:
            trial=run('''const [X,Z]=arg
              st.lookAt(X,Z,316.792)
              st.enterCar()
              const a=st.status()
              for(let i=0;i<52;i++)st.step(.05,1,0,false)
              const b=st.status()
              return [a.driving,Math.hypot(X-a.x,Z-a.z),b.x-a.x,b.z-a.z,b.speed]''',[X,Z])
            print('Lot start and travel',trial,flush=True)
            assert trial[0] and trial[1]<.02 and trial[2]>9 and trial[3]<-2 and trial[4]>4
        snap('InsideYard',True)
        run('st.exitCar()')
    if 'summer' in args.test or 'drive' in args.test:
        # Facing the two garage doors from the bottom of the slope.
        # One approach has no gravel under its asphalt layer.
        for X,Z in [(148.74935,360.28116),(148.76722,363.36411)]:
            result=run("""const [X,Z]=arg
              st.lookAt(X,Z,154.667895)
              st.enterCar()
              const a=st.status()
              for(let i=0;i<30;i++)st.step(.05,1,0,false)
              const b=st.status()
              for(let i=0;i<25;i++)st.step(.05,1,0,false)
              const c=st.status()
              for(let i=0;i<32;i++)st.step(.05,-1,0,false)
              const d=st.status()
              st.exitCar()
              return [a.driving,Math.hypot(a.x-X,a.z-Z),X-b.x,b.speed,
                      X-c.x,c.speed,d.x-c.x,d.speed]""",[X,Z])
            print("Summer slope, garage stop and reverse",result,flush=True)
            assert result[0] and result[1]<.02 and 4<result[2]<5.6 and result[3]>5
            assert 6.5<result[4]<7.2 and result[5]==0 and result[6]>3 and result[7]<-3
    if 'weymouth' in args.test or 'drive' in args.test:
        # Between the porch and the hedge at 158. The sedan occupies
        # the right track. Advance to the car at the garage and back out.
        result=run("""const X=-602.6851,Z=765.3862,h=46.791612
          st.lookAt(X,Z,h)
          st.enterCar()
          const a=st.status()
          for(let i=0;i<29;i++)st.step(.05,1,0,false)
          const b=st.status()
          for(let i=0;i<34;i++)st.step(.05,1,0,false)
          const c=st.status()
          for(let i=0;i<42;i++)st.step(.05,-1,0,false)
          const d=st.status()
          st.exitCar()
          return [a.driving,Math.hypot(a.x-X,a.z-Z),Math.hypot(b.x-X,b.z-Z),
            b.speed,Math.hypot(c.x-X,c.z-Z),c.speed,Math.hypot(c.x-d.x,c.z-d.z),d.speed]""")
        print('158 Weymouth drive, parked car and reverse',result,flush=True)
        assert result[0] and result[1]<.02 and result[2]>4 and result[3]>5
        assert 8.1<result[4]<8.9 and result[5]==0 and result[6]>5 and result[7]<-4
        # The narrow lane has room to drive between 166 and 168.
        # Brake beyond the porch, then reverse back to the sidewalk.
        result=run("""const X=-582.088298,Z=758.484648,h=46.791612
          st.lookAt(X,Z,h)
          st.enterCar()
          const start=st.status()
          const travel=(n,dir,brake=false)=>{
            for(let i=0;i<n;i++)st.step(.05,dir,0,brake)
            const a=st.status()
            return [Math.hypot(a.x-X,a.z-Z),a.speed]
          }
          const forward=travel(58,1),stop=travel(18,0,true),back=travel(79,-1)
          st.exitCar()
          return [start.driving,Math.hypot(start.x-X,start.z-Z),...forward,...stop,...back]""")
        print('166 Weymouth lane, brake and reverse',result,flush=True)
        assert result[0] and result[1]<.02 and result[2]>14 and result[3]>7
        assert result[4]>17 and result[5]==0 and result[6]<3.2 and result[7]<-5
        result=run("""const X=-598.839299,Z=763.994815
          st.lookAt(X,Z,46.791612)
          st.enterCar()
          const a=st.status()
          for(let i=0;i<30;i++)st.step(.05,1,0,false)
          const b=st.status()
          for(let i=0;i<25;i++)st.step(.05,-1,0,false)
          const c=st.status()
          st.exitCar()
          return [a.driving,Math.hypot(a.x-X,a.z-Z),Math.hypot(b.x-X,b.z-Z),
             b.speed,Math.hypot(c.x-b.x,c.z-b.z),c.speed]""")
        print('164 Weymouth approach and hatchback clearance',result,flush=True)
        assert result[0] and result[1]<.02 and 1.54<result[2]<2.09
        assert result[3]==0 and result[4]>2 and result[5]<-3
    if 'court' in args.test or 'drive' in args.test:
        # Take the clear path behind 151, returning around the bins.
        # At 161 the white car occupies the rest of the gravel strip.
        for X,Z,frames,lane in [(-521.62491,888.23867,91,'court'),
                                (-522.907315,888.660516,91,'corner'),
                                (-523.334782,888.801129,91,'van'),
                                (-511.914768,885.044566,46,'gravel')]:
            result=run("""const [X,Z,n]=arg
              st.lookAt(X,Z,226.791612)
              st.enterCar()
              const a=st.status()
              for(let i=0;i<n;i++)st.step(.05,1,0,false)
              const b=st.status()
              for(let i=0;i<18;i++)st.step(.05,0,0,true)
              const c=st.status()
              for(let i=0;i<(n>50?119:34);i++)st.step(.05,-1,0,false)
              const d=st.status()
              st.exitCar()
              return [a.driving,Math.hypot(a.x-X,a.z-Z),Math.hypot(b.x-X,b.z-Z),
                b.speed,Math.hypot(c.x-X,c.z-Z),c.speed,Math.hypot(c.x-d.x,c.z-d.z),d.speed]""",[X,Z,frames])
            print('Cumberland', lane,result,flush=True)
            assert result[0] and result[1]<.02 and result[5]==0
            if lane!='gravel':
                assert result[2]>28 and result[3]>7 and result[6]>26 and result[7]<-5
                # At local z=180.52 the front corner just clears the
                # rotated van. Move 45 cm toward it for a real impact.
                if lane=='van': assert 28.85<result[4]<29.4
                else: assert 30<result[4]<32
            else:
                assert 2.93<result[2]<3.51 and result[3]==0 and result[6]>3 and result[7]<-4
    if 'montgomery' in args.test or 'drive' in args.test:
        # A powered run down the service lane and a two-way steering
        # correction through the curved driveway north of the divider.
        for X,Z,curve in [(-528.629643,903.491222,False),(-518.987891,900.319611,True)]:
            result=run("""const [X,Z,curve]=arg
              st.lookAt(X,Z,curve?52.791612:47.291612)
              st.enterCar()
              const a=st.status(),c=Math.cos(-1.253),s=Math.sin(-1.253)
              const pos=()=>{const {x,z}=st.status()
                return [(x-X)*c-(z-Z)*s,(x-X)*s+(z-Z)*c]}
              let peak=0
              for(let i=0;i<111;i++){
                const [x,z]=pos()
                peak=Math.max(peak,z)
                let steer=0
                if(curve){
                  const target=x<13?Math.min(2.75,.213*(x+5)):x<19?2.75:Math.max(-.19,2.75-.198*(x-14))
                  const yaw=(st.status().h+198.208388)*Math.PI/180
                  steer=Math.max(-.7,Math.min(.7,1.88*Math.sin(Math.atan2(target-z,5)-yaw)))
                }
                st.step(.05,1,steer,false)
              }
              const b=st.status()
              for(let i=0;i<18;i++)st.step(.05,0,0,true)
              const [x,z]=pos(),v=st.status().speed
              for(let i=0;i<38;i++)st.step(.05,-1,0,false)
              const [u,w]=pos()
              st.exitCar()
              return [a.driving,Math.hypot(a.x-X,a.z-Z),peak,b.speed,x,z,v,x-u]""",[X,Z,curve])
            print('Montgomery', 'curve' if curve else 'fire lane',result,flush=True)
            assert result[0] and result[1]<.02 and result[3]>7 and result[6]==0
            assert 37<result[4]<39 and abs(result[5])<1.15 and result[7]>4.5
            if curve: assert 2.27<result[2]<3.45
    if 'kent' in args.test or 'drive' in args.test:
        # A drive apron and a parking space can be inside the corridor's
        # nominal width. Preserve the selected position and direction.
        for X,Z,azimuth,pedal in [(-586.5033,887.5995,316.7916,1),
                                   (-596.2793,851.1279,316.7916,1),
                                   (-600.307,828.4826,316.7916,1),
                                   (-619.9704,829.3187,96.6846,-1),
                                   (-610.0707,859.2859,96.6846,-1)]:
            result=run('''const [X,Z,h,pedal]=arg
              st.lookAt(X,Z,h)
              st.enterCar()
              const a=st.status()
              for(let i=0;i<32;i++)st.step(.05,pedal,0,false)
              const b=st.status()
              st.exitCar()
              return [a.driving,Math.hypot(X-a.x,Z-a.z),a.h+245-h,
                Math.hypot(X-b.x,Z-b.z),b.speed*pedal]''',[X,Z,azimuth,pedal])
            print('Kent entry and departure',result,flush=True)
            assert result[0] and result[1]<.02 and abs(result[2])<.01
            assert result[3]>3 and result[4]>3
        # Drive through the whole sloped entrance, coast up to the garage,
        # then turn across the parking surface. Stop short of the doors.
        trial=run("""st.lookAt(-586.5033,887.5995,316.7916)
          st.enterCar()
          const start=st.status()
          let low=Infinity
          for(let i=0;i<146;i++){
            st.step(.05,st.status().speed<3.96?1:.027,i>=89&&i<139?-.77:0,false)
            if(i>24)low=Math.min(low,st.status().speed)
          }
          const end=st.status()
          const dx=end.x-start.x,dz=end.z-start.z
          for(let i=0;i<24;i++)st.step(.05,1,0,false)
          const stopped=st.status()
          for(let i=0;i<30;i++)st.step(.05,-1,0,false)
          const reversed=st.status()
          return [end.driving,.31247*dx+.94993*dz,-.94993*dx+.31247*dz,low,(end.h+605)%360,
            Math.hypot(end.x-stopped.x,end.z-stopped.z),stopped.speed,reversed.speed]""")
        print('Turn inside Kent garage lot',trial[:5],flush=True)
        assert trial[0] and trial[1]<-6 and -26<trial[2]<-21 and trial[3]>3 and 217<trial[4]<239
        limit=trial[5:]
        print('Garage lawn edge and reverse',limit,flush=True)
        assert .2<limit[0]<3.5 and limit[1]==0 and limit[2]<-2
        snap('GarageTurn',True)
        run('st.exitCar()')
    if {'pockets', 'drive'}.intersection(args.test):
        # Eight paved pockets separate from the main network while
        # parked vehicles are present. An obstructed heading must fail
        # with Shift+C, then C must line up on the same patch.
        poses=json.loads((project/'qa'/'parking-starts.json').read_text())
        trials=run("""return arg.map(([x,z,h])=>{
          st.lookAt(x,z,h)
          st.enterCar(true)
          const good=st.status()
          st.exitCar()
          let blocked=null
          for(let i=0;i<36;i++){
            const aim=h+90+i*5
            st.lookAt(x,z,aim)
            st.enterCar(true)
            if(!st.status().driving){blocked=aim;break}
            st.exitCar()
          }
          if(blocked===null)return null
          const moves=[]
          for(let sign of [1,-1]){
            st.lookAt(x,z,blocked)
            st.enterCar()
            const start=st.status()
            if(!start.driving)return null
            for(let j=0;j<10;j++)st.step(.04,sign,0,false)
            const end=st.status()
            st.exitCar()
            const turn=Math.abs((start.h+245-blocked+900)%360-180)
            moves.push([Math.hypot(start.x-x,start.z-z),turn,Math.hypot(end.x-x,end.z-z)])
          }
          return [good.driving,Math.hypot(good.x-x,good.z-z),good.h+245-h,moves]
        })""",poses)
        for position,trial in zip(poses,trials):
            print('Parked vehicle gap', position[:2],trial,flush=True)
            assert trial is not None
            active,drift,delta,moves=trial
            assert active and drift<.001 and abs(delta)<.001
            assert all(d<.001 and .49<turn<=90.01 for d,turn,_ in moves)
            assert max(m[2] for m in moves)>.21
    if {'geraldstart','gerald','drive'}.intersection(args.test):
        # Approach the actual pole and guard pipes from all four arms.
        # Seven metres before the stop, C leaves more corner clearance.
        # Shift+C still uses the exact position and angle.
        for X,Z,h in [(3.43,580.49,65),(3.59,594.49,245),(-3.54,587.82,335),(10.46,587.26,155)]:
            offsets=run("""const [x,z,h]=arg
              return [false,true].map(exact=>{
                st.lookAt(x,z,h)
                st.enterCar(exact)
                const trial=st.status()
                st.exitCar()
                return trial.driving?Math.hypot(trial.x-x,trial.z-z):-1
              })""",[X,Z,h])
            print('Gerald start',X,Z,h,offsets,flush=True)
            assert .23<offsets[0]<.42 and 0<=offsets[1]<.001
    if {'orlebar','gerald','drive'}.intersection(args.test):
        # Test both skew approaches, then steer across the dropped
        # sidewalk and through the broken lip into the apartment lot.
        entry=[
            (-433.1,589.93,47,-1,40,38,171,(-411,-406,600,604)),
            (-425.1,616.8,227,1,59,26,171,(-406,-401,601,605)),
            (-417.3,602.4,335,-1,49,46,130,(-404,-401,589,593)),
            (-401.701,601.8,335,1,52,38,130,(-390,-386,614,618))]
        # All four approaches to Gerald, both turns from Hillcrest,
        # the gravel drive and the side lane beside the white sedan.
        junction=[
            (3.6,573.35,65,-1,50,42,136,(15,18,586,589)),
            (3.6,573.35,65,1,50,42,136,(-13,-10,586,590)),
            (3.6,601.3,245,-1,50,30,136,(-14,-10,587,590)),
            (3.6,601.3,245,1,50,38,136,(18,21,585,588)),
            (-11.3,588.1,335,-1,50,42,136,(1,4,573,576)),
            (-11.3,588.1,335,1,50,46,136,(3,6,600,604)),
            (18.5,587,155,1,50,50,136,(1,4,573,576)),
            (18.5,587,155,-1,50,46,136,(2,5,598,601)),
            (-59.5,575.7,65,-1,50,38,136,(-47,-44,588,591)),
            (-59.5,575.7,65,1,50,38,136,(-77,-74,588,591)),
            (12.3,587.63,335,-1,50,42,118,(25,28,576,579)),
            (22.66,587,335,1,50,42,124,(37,40,597,600))]
        cases=[]
        if 'drive' in args.test or 'orlebar' in args.test:
            cases.extend(entry)
        if 'drive' in args.test or 'gerald' in args.test:
            cases.extend(junction)
        for X,Z,h,turn,span,first,steps,bounds in cases:
            trials=run('''const [x,z,h,turn,span,first,steps]=arg
              const ticks=[first,first+4,first+8]
              // At this driveway an extra 50 ms puts the front corner
              // inside the house. It must stop despite the bumper taper.
              if(x===-417.3)ticks.push(55)
              return ticks.map(tick=>{
                st.lookAt(x,z,h)
                st.enterCar()
                let low=Infinity
                for(let i=0;i<steps;i++){
                  const steer=i>=tick&&i<tick+span?turn*.77:0
                  st.step(.05,st.status().speed<3.96?1:.027,steer,false)
                  if(i>24)low=Math.min(low,st.status().speed)
                }
                const end=st.status()
                st.exitCar()
                return [end.driving,end.x,end.z,low]
              })''',[X,Z,h,turn,span,first,steps])
            print('Orlebar steering' if X < -100 else 'Gerald steering',X,Z,h,turn,trials,flush=True)
            if X==-417.3:
                moving,x,z,low=trials.pop()
                assert moving and low==0 and -401.6<x<-401 and 597.5<z<598.1
            for moving,x,z,low in trials:
                assert moving and low>3 and bounds[0]<x<bounds[1] and bounds[2]<z<bounds[3]
    if {'curbcuts','drive'}.intersection(args.test):
        # Start on the concrete itself. Neither the ordinary start nor
        # Shift+C should translate the car back to the nearest street.
        for name,X,Z,h in [
            ('University',172.7847,243.1066,246.4324),
            ('Summer',159.0178,184.7633,335),
            ('Walthen',85.4093,478.4506,64.4442),
            ('Upper Prince',240.0578,396.7167,245.573),
        ]:
            samples=run("""const [X,Z,h]=arg
              const a=(h-245)*Math.PI/180,c=Math.cos(a),s=Math.sin(a)
              return [false,true].map(exact=>{
                st.lookAt(X,Z,h)
                st.enterCar(exact)
                const initial=st.status()
                const along=p=>(p.x-X)*s-(p.z-Z)*c
                const across=p=>(p.x-X)*c+(p.z-Z)*s
                for(let i=0;i<30;i++)st.step(.05,1,0,false)
                const ahead=st.status()
                for(let i=0;i<20;i++)st.step(.05,0,0,true)
                for(let i=0;i<48;i++)st.step(.05,-1,0,false)
                const back=st.status()
                st.exitCar()
                return [initial.driving,Math.hypot(initial.x-X,initial.z-Z),
                        along(ahead),across(ahead),along(back),across(back)]
              })""",[X,Z,h])
            print(name,'starts on dropped crossing',samples,flush=True)
            for moving,shift,up,dx,back,dz in samples:
                assert moving and shift<.02 and 4.5<up<5.9 and back<-.32
                assert max(abs(dx),abs(dz))<.03
    if {'summerturn','drive','gospel'}.intersection(args.test):
        # From Upper Prince stop at each of three real objects. Drive
        # across the lot from Summer as well, then reverse the same way.
        passes=run("""const c=Math.cos(-.01),s=Math.sin(-.01)
            const point=(x,z)=>[283.12+c*x+s*z,401.31-s*x+c*z]
            const runs=[[-114.41,-5.982],[-111,-5.982],[-105.4,-5.982],[-129.83,-13.92]]
            return runs.flatMap(([x,z],i)=>[false,true].map(exact=>{
              const [X,Z]=point(x,z),cross=i===3
              st.lookAt(X,Z,cross?335.573:245.573)
              st.enterCar(exact)
              const a=st.status()
              const along=p=>cross?(p.x-X)*c-(p.z-Z)*s:(X-p.x)*s+(Z-p.z)*c
              let j=0
              while(j++<110&&(!cross||along(st.status())<32))st.step(.05,1,0,false)
              const end=st.status()
              for(let k=0;k<25;k++)st.step(.05,0,0,true)
              j=0
              while(j++<180&&along(st.status())>(cross?.72:-4.63))st.step(.05,-1,0,false)
              const back=st.status()
              st.exitCar()
              return [i,exact,a.driving,Math.hypot(a.x-X,a.z-Z),along(end),end.speed,along(back),back.speed]
            }))""")
        print('Gospel Hall steps, ramp, wall and through lot',passes,flush=True)
        for i,exact,active,drift,distance,speed,back,reverse in passes:
            assert active and drift<.02 and reverse<-3
            if i==3:
                assert 32<=distance<33 and speed>4 and .31<back<=.72
            else:
                assert abs(distance-[17.16,17.64,18.76][i])<.17 and speed==0 and -5<back<=-4.63
        walk=run("""const c=Math.cos(-.01),s=Math.sin(-.01)
            const path=[[-7.585,3.12],[-7.585,.57],[-1.264,.57],[-7.585,.57],[-7.585,3.12]]
            return path.map(([x,z],i)=>{
              const u=-106.937+x*Math.cos(.017)-z*Math.sin(.017)
              const v=-26.904+z*Math.cos(.017)+x*Math.sin(.017)
              const X=283.12+c*u+s*v,Z=401.31-s*u+c*v
              if(!i)st.lookAt(X,Z,245)
              const p=st.status()
              st.checkMove(p.z-Z,X-p.x)
              const q=st.status()
              return Math.hypot(q.x-X,q.z-Z)
            })""")
        print('Gospel Hall steps and ramp, metres short',walk,flush=True)
        assert max(walk)<.01

    if {'summerturn','drive','honey'}.intersection(args.test):
        # The white sedan sits to the left when looking in. Start on
        # the same dropped curb and either meet its rear bumper or
        # slip by on the other side up to the stack of pale rails.
        # Reverse back into the travel lane.
        trials=run("""const c=Math.cos(-.01),s=Math.sin(-.01)
            return [-152.6,-150.689].flatMap(x=>[false,true].map(exact=>{
              const X=283.12+c*x-s*5.991,Z=401.31-s*x-c*5.991
              st.lookAt(X,Z,245.573)
              st.enterCar(exact)
              const start=st.status()
              for(let i=0;i<91;i++)st.step(.05,1,0,false)
              const stop=st.status()
              let count=0
              while(st.status().z<Z+4.65 && count++<125)st.step(.05,-1,0,false)
              const back=st.status()
              st.exitCar()
              return [x,exact,start.driving,Math.hypot(start.x-X,start.z-Z),Z-stop.z,
                      stop.speed,back.z-Z,back.speed]
            }))""")
        print('137 Upper Prince, bumper, pass to the slats and reversing to the lane',trials,flush=True)
        for x,exact,active,drift,distance,speed,back,reverse in trials:
            assert active and drift<.02
            assert abs(distance-(2.32 if x<-151 else 12.34))<.28 and speed==0
            assert 4.64<back<4.99 and reverse<-3
    if {'summerdrive','summerturn','drive','updrive'}.intersection(args.test):
        # Two actual approaches from the pavers on Upper Prince, one
        # clear of the stairs by the second green door and one facing it.
        test=run("""const c=Math.cos(-.01),s=Math.sin(-.01)
            return [-150.667,-149.062].map(x=>{
              const X=283.12+c*x+s*3.186,Z=401.31-s*x+c*3.186
              st.lookAt(X,Z,65.573)
              st.enterCar()
              const start=st.status()
              for(let i=0;i<39;i++)st.step(.05,1,0,false)
              const rise=st.status()
              for(let i=0;i<45;i++)st.step(.05,1,0,false)
              const end=st.status()
              // Catch the pass through the travel lane before continuing
              // across it. On the shorter line the rear bumper eventually
              // reaches the real speed sign on the opposite sidewalk.
              let back
              for(let i=0;i<99;i++){
                st.step(.05,-1,0,false)
                if(!back&&st.status().z<Z-3.17)back=st.status()
              }
              const across=st.status()
              st.exitCar()
              return [x,start.driving,Math.hypot(start.x-X,start.z-Z),rise.z-Z,
                end.z-Z,end.speed,back?.z-Z,back?.speed,across.z-Z,across.speed]
            })""")
        print('138 Upper Prince, apron to porch and reverse',test,flush=True)
        for u,active,drift,distance,stop,v,back,speed,across,last in test:
            assert active and drift<.02 and 7<distance<10
            assert abs(stop-(16.91 if u<-150 else 12.95))<.29 and v==0
            assert -3.46<back<-3.17 and speed<-3
            if u>-150:
                assert -6.6<across<-6.2 and last==0
            else:
                assert -5.2<across<-4.65 and last<-3
    if {'summerturn','drive','summerdrive'}.intersection(args.test):
        # Both sides of the sedan. Test the normal C key at the mouth,
        # the uphill approach, the cedar gate and backing out onto Summer.
        runs=run("""const c=Math.cos(-.01),s=Math.sin(-.01)
          return [27.685,31.565].map(v=>{
            const X=283.12-c*130+s*v,Z=401.31+s*130+c*v
            st.lookAt(X,Z,155.573)
            st.enterCar()
            const start=st.status()
            for(let i=0;i<30;i++)st.step(.05,1,0,false)
            const halfway=st.status()
            for(let i=0;i<24;i++)st.step(.05,1,0,false)
            const gate=st.status()
            for(let i=0;i<49;i++)st.step(.05,-1,0,false)
            const end=st.status()
            st.exitCar()
            return [v,start.driving,Math.hypot(start.x-X,start.z-Z),X-halfway.x,halfway.speed,
                    X-gate.x,gate.speed,end.x-gate.x,end.speed]
          })""")
        print('Summer drive, parked sedan, gate and reverse',runs,flush=True)
        for lane,moving,shift,out,up,stop,speed,back,down in runs:
            assert moving and shift<.02 and 4<out<5.7 and up>4.9
            assert 6.53<stop<7.12 and speed==0 and back>5.65 and down<-3
    if {'summerturn','drive'}.intersection(args.test):
        # Start at the actual wheel position, without snapping to a
        # route. Turn both ways from all four approaches at 20 fps.
        turns=[
            (-131.4,-15,65.573,-1,(-117,-114,-3.1,-.5)),
            (-131.4,-15,65.573,1,(-149,-146,-3.1,-.5)),
            (-128.8,13,245.573,-1,(-146,-143,-1.5,1.1)),
            (-128.8,13,245.573,1,(-115,-111,-1.5,1.1)),
            (-144,.49,335.573,-1,(-132,-129,-17,-14)),
            (-144,.49,335.573,1,(-132,-129,15,18)),
            (-116,-2.589,155.573,-1,(-131,-128,12,15)),
            (-116,-2.589,155.573,1,(-131,-128,-20,-17)),
            # Pass through the former extra pole in both directions.
            (-131.422,-17,65.573,0,(-131.5,-131.3,9,10)),
            (-131.422,10,245.573,0,(-131.5,-131.3,-17,-16)),
            # Cross the apron into the Gospel Hall stalls.
            (-130,-15.5,335.573,0,(-116,-114,-15.6,-15.4)),
            (-130,-20,335.573,0,(-116,-114,-20.1,-19.9))]
        runs=run("""const c=Math.cos(-.01),s=Math.sin(-.01)
          return arg.map(([u,v,h,turn],j)=>{
            const X=283.12+c*u+s*v,Z=401.31-s*u+c*v
            const ticks=turn?[36,40,44]:[0]
            // Intentionally cut too close to a parked car and a sign.
            if(j===3||j===4)ticks.push(28)
            return ticks.map(t=>{
              st.lookAt(X,Z,h)
              st.enterCar(true)
              let low=Infinity
              for(let i=0;i<(j<10?139:83);i++){
                const steer=i>=t&&i<t+50?turn*.77:0
                st.step(.05,st.status().speed<3.96?1:.027,steer,false)
                if(i>24)low=Math.min(low,st.status().speed)
              }
              const end=st.status()
              st.exitCar()
              const dx=end.x-283.12,dz=end.z-401.31
              return [end.driving,dx*c-dz*s,dx*s+dz*c,low]
            })
          })""",turns)
        for j,((u,v,h,turn,bounds),trials) in enumerate(zip(turns,runs)):
            if j in (3,4):
                driving,x,z,low=trials.pop()
                assert driving and low==0 and (-122<x<-120 and 1.7<z<2.7 if j==3 else -134<x<-132 and -7.2<z<-6.1)
            for moving,x,z,low in trials:
                assert moving and low>3 and bounds[0]<x<bounds[1] and bounds[2]<z<bounds[3],(j,x,z,low)
        print('Summer at Upper Prince, 24 turns, two straight crossings, two parking entries, two contacts',flush=True)
    if 'service' in args.test or 'drive' in args.test:
        # The eastern track used to stop at the angled corner of the
        # first bin. Start in the cut and reverse out after contact.
        for lane in [397.79,406.675]:
            result=run("""const c=Math.cos(-1.253),s=Math.sin(-1.253),v=256.614
              const X=-445.95+c*arg+s*v,Z=544.9-s*arg+c*v
              st.lookAt(X,Z,136.791612)
              st.enterCar()
              const pos=()=>{const {x,z,speed}=st.status()
                return [(x-X)*c-(z-Z)*s,(x-X)*s+(z-Z)*c,speed]}
              const a=pos()
              for(let i=0;i<36;i++)st.step(.05,1,0,false)
              const b=pos()
              for(let i=0;i<55;i++)st.step(.05,1,0,false)
              const end=pos()
              for(let i=0;i<53;i++)st.step(.05,-1,0,false)
              const back=pos()
              st.exitCar()
              return [a,b,end,back]""",lane)
            print('Science yard',lane,result,flush=True)
            a,b,end,back=result
            assert max(abs(p[0]) for p in result)<.02 and abs(a[1])<.02
            assert b[1]>6 and b[2]>6 and 11<end[1]<13 and end[2]==0
            assert back[1]<end[1]-8 and back[2]<-5
    if 'blue' in args.test or 'drive' in args.test:
        # The asphalt on Edward and both gravel pads on Kent have
        # different obstacles at their heads. Start inside each lip
        # and check the vehicle stays on the chosen line in reverse.
        for u,v,east,lo,hi in [(471.9,207.464,True,7.1,10.7),
                               (467.32,216.729,True,1.85,2.58),
                               (463.41,194.953,True,1.86,2.79),
                               (475.948,237.592,False,3.67,4.38),
                               (486.715,237.482,False,3.681,4.53)]:
            result=run("""const [u,v,east]=arg,c=Math.cos(-1.253),s=Math.sin(-1.253)
              const X=-445.95+c*u+s*v,Z=544.9-s*u+c*v
              st.lookAt(X,Z,east?46.791612:316.791612)
              st.enterCar()
              const pos=()=>{const {x,z,speed,driving}=st.status()
                const a=(x-X)*c-(z-Z)*s,b=(X-x)*s+(Z-z)*c
                return east?[b,a,speed,driving]:[a,b,speed,driving]}
              const a=pos()
              for(let i=0;i<62;i++)st.step(.05,1,0,false)
              const b=pos()
              for(let i=0;i<(u===471.9?64:37);i++)st.step(.05,-1,0,false)
              const back=pos()
              st.exitCar()
              return [a,b,back]""",[u,v,east])
            print('Edward and Kent driveways',u,v,result,flush=True)
            a,b,back=result
            assert all(q[3] and abs(q[0])<.02 for q in result) and abs(a[1])<.02
            assert lo<b[1]<hi and b[2]==0 and back[1]<0 and back[2]<-2
    if 'blue' in args.test or 'walk' in args.test:
        paths=[([467.42,202.31],[472.22,202.31]),([475,204.95],[479.9,204.95]),
               ([467,214.822],[472.29,214.822]),([467,230.113],[471.952,230.113]),([467.1,225.026],[471.953,225.026]),
                          ([479.754,231.741],[479.754,227.122]),([485.309,226.411],[485.309,225.561]),([485.309,225.561],[486.122,225.561]),([486.122,225.568],[486.122,221.607])]
        distances=run("""const c=Math.cos(-1.253),s=Math.sin(-1.253)
          return arg.map(segment=>{
            const path=segment.map(([u,v])=>[-445.95+c*u+s*v,544.9-s*u+c*v])
            st.lookAt(...path[0],245)
            return [path[1],path[0]].map(([x,z])=>{
              const a=st.status()
              st.checkMove(a.z-z,x-a.x)
              const b=st.status()
              return Math.hypot(b.x-x,b.z-z)
            })
          })""",paths)
        for (stair,landing),residuals in zip(paths,distances,strict=True):
            print('Blue house stair',stair,residuals,flush=True)
            assert max(residuals)<.023
    if 'cedar' in args.test or 'drive' in args.test:
        # Take both paved branches. Check actual impact and reverse,
        # including the parked car, without a lane snap on entry.
        for lane,lo,hi in [(433.88,19,21),(436.396,4,6),(440.253,4,6)]:
            result=run("""const c=Math.cos(-1.253),s=Math.sin(-1.253),v=240.157
              const X=-445.95+c*arg+s*v,Z=544.9-s*arg+c*v
              st.lookAt(X,Z,316.791612)
              st.enterCar()
              const pos=()=>{const {x,z,speed}=st.status()
                return [(x-X)*c-(z-Z)*s,(X-x)*s+(Z-z)*c,speed]}
              const a=pos()
              for(let i=0;i<91;i++)st.step(.05,1,0,false)
              const b=pos()
              for(let i=0;i<26;i++)st.step(.05,-1,0,false)
              const back=pos()
              st.exitCar()
              return [a,b,back]""",lane)
            print('Kent gate',lane,result,flush=True)
            a,b,back=result
            assert max(abs(p[0]) for p in result)<.02 and abs(a[1])<.02
            assert lo<b[1]<hi and b[2]==0
            assert back[1]<b[1]-1 and back[2]<-2
    if 'cedar' in args.test or 'walk' in args.test:
        for u,v,x,z in [(455.48,233.01,451.101,233.01),(455.48,222.78,451.11,222.78),
                        (442.819,237.11,442.819,232.161)]:
            result=run("""const c=Math.cos(-1.253),s=Math.sin(-1.253)
              const path=arg.map(([u,v])=>[-445.95+c*u+s*v,544.9-s*u+c*v])
              st.lookAt(...path[0],245)
              return [path[1],path[0]].map(([x,z])=>{
                const a=st.status()
                st.checkMove(a.z-z,x-a.x)
                const b=st.status()
                return Math.hypot(x-b.x,z-b.z)
              })""",[[u,v],[x,z]])
            print('Edward stair',u,v,result,flush=True)
            assert max(result)<.023
    if 'weyshelter' in args.test or 'walk' in args.test:
        # Take three lines in from the sidewalk, meet the back glass
        # and both ends, then move back out with the ordinary controls.
        result=run("""const c=Math.cos(-1.253),s=Math.sin(-1.253)
          return [[266.157,164.88,266.157],[266.774,164.086,265.64],[267.525,164.088,268.24]].map(([v,end,w])=>{
            const xy=(u,v)=>[-445.95+c*u+s*v,544.9-s*u+c*v]
            st.lookAt(...xy(161.94,v),245)
            const go=(u,v)=>{
              const [x,z]=xy(u,v),q=st.status()
              st.checkMove(q.z-z,x-q.x)
              const r=st.status()
              return [u+c*(r.x-x)-s*(r.z-z),v+s*(r.x-x)+c*(r.z-z),Math.hypot(r.x-x,r.z-z)]
            }
            const first=go(164.12,v)
            const stop=go(end,w)
            const leave=go(164.12,v)
            return [first[2],...stop,leave[2],go(161.94,v)[2]]
          })""")
        print('Weymouth shelter clear opening and glazing',result,flush=True)
        for start,u,v,shortfall,back,finish in result:
            assert max(start,back,finish)<.015 and shortfall>.25
        assert 164.23<result[0][1]<164.44 and 266.06<result[1][2]<266.29 and 267.421<result[2][2]<267.65
    if 'weyshelter' in args.test or 'drive' in args.test:
        result=run("""const c=Math.cos(-1.253),s=Math.sin(-1.253)
          return [-1,1].map(dir=>{
            const u=160.362,v=dir>0?262.5:278.5
            const x=-445.95+c*u+s*v,z=544.9-s*u+c*v
            st.lookAt(x,z,dir>0?136.791612:316.791612)
            st.enterCar()
            const from=st.status()
            let slow=8,travel=0
            for(let i=0;i<120&&travel<15.92;i++){
              st.step(.05,st.status().speed<4?1:.03,i<19?.159:i<31?-.174:0,false)
              const a=st.status()
              travel=dir*(s*(a.x-x)+c*(a.z-z))
              if(i>24)slow=Math.min(slow,a.speed)
            }
            st.exitCar()
            return [from.driving,Math.hypot(from.x-x,from.z-z),slow,travel]
          })""")
        print('Weymouth curb over road stencil',result,flush=True)
        for active,drift,slow,travel in result:
            assert active and drift<.02 and slow>3 and travel>15.9

    if 'hallpoles' in args.test or 'drive' in args.test:
        # C from the edge of the actual pavement, then a series of gentle
        # turns in both directions. Switch to the driver view for the yaw.
        result=run("""const c=Math.cos(-1.253),s=Math.sin(-1.253),rows=[]
          // In the two outer runs the leading bumper intersects the
          // timber at 349.52. Check the reverse escape as well.
          for(const [u,phase,contact] of [[158.978,0,false],[158.978,Math.PI,false],[159.196,0,true]])for(const dir of [1,-1]){
            const h=dir===1?136.791612:316.791612
            const v=dir===1?259.46:353.43
            const x=-445.95+c*u+s*v,z=544.9-s*u+c*v
            st.lookAt(x,z,h)
            st.enterCar()
            const start=st.status()
            if(!start.driving)throw Error('Cannot enter at curb')
            st.enterCar()
            let low=8,high=-8,speed=9,travel=0
            for(let i=0;i<620&&travel<93.74;i++){
              const b=st.status(),side=c*(b.x-x)-s*(b.z-z)
              travel=dir*(s*(b.x-x)+c*(b.z-z))
              low=Math.min(low,side)
              high=Math.max(high,side)
              const angle=(b.h+245-h)*Math.PI/180
              const offset=.223*Math.sin(.373*travel+phase)-side
              const want=-dir*(.08318*Math.cos(.373*travel+phase)+.39*offset)
              st.step(.05,b.speed<4.07?1:.027,Math.max(-.73,Math.min(.73,3.24*Math.sin(want-angle))),false)
              if(i>24)speed=Math.min(speed,st.status().speed)
              if(speed<1)break
            }
            let escape=0
            if(contact){
              const stop=st.status()
              for(let j=0;j<28;j++)st.step(.05,-1,0,false)
              const end=st.status()
              escape=-dir*(s*(end.x-stop.x)+c*(end.z-stop.z))
            }
            st.exitCar()
            rows.push([Math.hypot(x-start.x,z-start.z),travel,low,high,speed,contact,v+dir*travel,escape])
          }
          return rows""")
        print('Weymouth curb beside four poles',result,flush=True)
        for drift,travel,low,high,speed,contact,z,escape in result:
            assert drift<.02
            if contact:
                assert speed==0 and 347<z<349 and escape>2.5
            else:
                assert travel>93.7 and -.49<low<-.2 and .2<high<.49 and speed>3.5

    if 'weygrafton' in args.test or 'drive' in args.test:
        # Cover the entire new link under power. The test starts a
        # little south of Kent, turns at the lights and crosses the seam
        # between the school and the Cumberland approach.
        result=run("""const c=Math.cos(-1.253),s=Math.sin(-1.253)
          const rows=[]
          for(let shift of [-4,0,4]){
            const u=152.91,v=273.4
            const x=-445.95+c*u+s*v,z=544.9-s*u+c*v
            st.lookAt(x,z,136.791612)
            st.enterCar(true)
            const start=st.status()
            let low=8,steering=0,turn=false
            for(let i=0;i<1220;i++){
              const b=st.status()
              const south=s*(b.x-x)+c*(b.z-z)
              if(south>86.48+.198*shift)turn=true
              st.step(.05,b.speed<3.96?1:.027,turn&&steering++<50?-.77:0,false)
              if(i>24)low=Math.min(low,st.status().speed)
              if(low<1)break
            }
            const end=st.status()
            st.exitCar()
            rows.push([start.driving,Math.hypot(start.x-x,start.z-z),low,
                       u+c*(end.x-x)-s*(end.z-z),v+s*(end.x-x)+c*(end.z-z),(end.h+605)%360])
          }
          return rows""")
        print('Weymouth and Grafton from Kent to Cumberland',result,flush=True)
        for active,drift,low,u,v,h in result:
            assert active and drift<.02 and low>3.5 and 293<u<321 and 360<v<374 and 42<h<52
    if 'grafton' in args.test or 'drive' in args.test:
        # Start under power in the court, cross both shoulders and keep
        # going over the two white lines. Return past the same crossing.
        result=run("""const c=Math.cos(-1.253),s=Math.sin(-1.253)
          const rows=[]
          for(let d of [1,-1])for(let margin of [-.59,.49]){
            const v=d>0?329:390,u=304.875+margin+.047*(v-329)
            const x=-445.95+c*u+s*v,z=544.9-s*u+c*v
            st.lookAt(x,z,(d>0?136.791612:316.791612)-Math.atan(.047)*180/Math.PI)
            st.enterCar(true)
            const start=st.status()
            let slow=8
            for(let j=0;j<310;j++){
              st.step(.05,st.status().speed<4.11?1:0,0,false)
              if(j>24)slow=Math.min(slow,st.status().speed)
            }
            const end=st.status()
            st.exitCar()
            rows.push([start.driving,Math.hypot(start.x-x,start.z-z),slow,
                       d*(s*(end.x-x)+c*(end.z-z))])
          }
          return rows""")
        print('Service lane across Grafton and back',result,flush=True)
        for active,drift,slow,travel in result:
            assert active and drift<.02 and slow>3.8 and 57<travel<65
    if 'learning' in args.test or 'drive' in args.test:
        # Drive into the recess from three starts in the service lane.
        # Turn in both directions and continue beyond the parking paint.
        result=run("""const c=Math.cos(-1.253),s=Math.sin(-1.253)
          const rows=[]
          for(let turn of [-1,1])for(let u of [303.18,304.791,306.011]){
            const v=327.48-4.11*turn
            const x=-445.95+c*u+s*v,z=544.9-s*u+c*v
            st.lookAt(x,z,turn>0?136.791612:316.791612)
            st.enterCar(true)
            const start=st.status()
            let slow=9
            for(let j=0;j<107;j++){
              st.step(.05,st.status().speed<3.25?1:0,j<42?turn:0,false)
              if(j>17)slow=Math.min(slow,st.status().speed)
            }
            const end=st.status()
            st.exitCar()
            const dx=end.x-x,dz=end.z-z
            rows.push([start.driving,Math.hypot(start.x-x,start.z-z),slow,
                       u+c*dx-s*dz,v+s*dx+c*dz])
          }
          return rows""")
        print('Service lane into pickup court',result,flush=True)
        for active,drift,slow,u,v in result:
            assert active and drift<.02 and slow>3 and 286.2<u<295 and 324<v<331
        result=run("""const c=Math.cos(-1.253),s=Math.sin(-1.253)
          return [[291.23,332,-1],[293.93,332,-1],[294.392,323,1],[290.846,323,1]].map(([u,v,d])=>{
            const x=-445.95+c*u+s*v,z=544.9-s*u+c*v
            st.lookAt(x,z,d>0?136.791612:316.791612)
            st.enterCar(true)
            const start=st.status()
            for(let j=0;j<70;j++)st.step(.05,1,0,false)
            const stop=st.status()
            for(let j=0;j<33;j++)st.step(.05,-1,0,false)
            const back=st.status()
            st.exitCar()
            const along=q=>d*(s*(q.x-x)+c*(q.z-z))
            return [start.driving,along(stop),stop.speed,along(back),back.speed]
          })""")
        print('Charge and pickup bay approach',result,flush=True)
        for active,distance,speed,retreat,reverse in result:
            assert active and 10<distance<12 and speed==0 and retreat<distance-2 and reverse<0
    if 'hallbeds' in args.test or 'walk' in args.test:
        # Pass the woody shrub on either side, cross the low leaves
        # and walk up to the post from the open side of the tablet.
        result=run("""const c=Math.cos(-1.253),s=Math.sin(-1.253)
          const world=(u,v)=>[-445.95+c*u+s*v,544.9-s*u+c*v]
          const step=([x,z])=>{
            const from=st.status()
            st.checkMove(from.z-z,x-from.x)
            const at=st.status()
            return Math.hypot(x-at.x,z-at.z)
          }
          return [-1,1].map(side=>{
            const x=189.684+side*1.245
            const route=[[189.667,280.79],[x,280.79],[x,282.46],
                         [x,283.96],[x,285.47],[189.667,285.47]].map(pair=>world(...pair))
            st.lookAt(...route[0],245)
            const approach=Math.max(...route.map(step))
            const gap=step(world(189.667,283.967))
            const back=Math.max(...route.reverse().map(step))
            return [approach,gap,back]
          })""")
        print('North lawn to plaque and return',result,flush=True)
        for approach,gap,back in result:
            assert max(approach,back)<.023 and .35<gap<.72

    if 'forecourt' in args.test or 'walk' in args.test:
        # Follow the two sides of the path, including the transition
        # from the sidewalk into the curved brick apron.
        for side in [-1.13,-.44,.44,1.13]:
            result=run("""const c=Math.cos(-1.253),s=Math.sin(-1.253)
              const route=[161.29,161.87,165.46,166.63,175.32,179.31,184,190.28,191.83].map(u=>{
                const v=306.812+.01445*(u-166)+arg
                return [-445.95+c*u+s*v,544.9-s*u+c*v]
              })
              st.lookAt(...route[0],245)
              let error=0
              for(let [x,z] of [...route,...route.slice().reverse()]){
                const from=st.status()
                st.checkMove(from.z-z,x-from.x)
                const at=st.status()
                error=Math.max(error,Math.hypot(x-at.x,z-at.z))
              }
              return error""",side)
            print('Weymouth gate to hall and return',side,result,flush=True)
            assert result<.023
    if 'performance' in args.test or 'walk' in args.test:
        # Two sets of steps either side of the middle rail, and
        # the sloping path to the south of the brick cheek.
        for path in [[[s*.85,3.81],[s*.85,2.377],[s*.85,1.792],
                      [s*.86,1.201],[s*.407,.81],[s*.407,-.485]]
                     for s in [-1,1]] + [
                         [[1.26,3.36],[1.631,3.31],[6.102,1.613],
                          [6.102,.948],[.432,.948],[.432,-.485]]]:
            result=run("""const c=Math.cos(-1.253),s=Math.sin(-1.253)
              const route=arg.map(([a,b])=>{
                const u=194.037-Math.sin(.0144)*a-Math.cos(.0144)*b
                const v=307.212+Math.cos(.0144)*a-Math.sin(.0144)*b
                return [-445.95+c*u+s*v,544.9-s*u+c*v]
              })
              st.lookAt(...route[0],245)
              let error=0
              for(let [x,z] of [...route,...route.slice().reverse()]){
                const from=st.status()
                st.checkMove(from.z-z,x-from.x)
                const at=st.status()
                error=Math.max(error,Math.hypot(x-at.x,z-at.z))
              }
              return error""",path)
            print('Performance Hall path and return',path[0],result,flush=True)
            assert result<.023
    if 'simmons' in args.test or 'walk' in args.test:
        result=run("""const c=Math.cos(-1.253),s=Math.sin(-1.253)
          const path=[[189.35,266.53],[183.13,266.83],[182.36,268.73],
           [182.24,276.3],[182.25,279.64],[184.87,280.48],[188.32,280.59],
           [191.72,280.66],[191.87,287.33],[191.97,294.22]]
           .map(([u,v])=>[-445.95+c*u+s*v,544.9-s*u+c*v])
          st.lookAt(...path[0],245)
          let drift=0
          for(const [x,z] of [...path,...path.slice().reverse()]){
            const before=st.status()
            st.checkMove(before.z-z,x-before.x)
            const end=st.status()
            drift=Math.max(drift,Math.hypot(x-end.x,z-end.z))
          }
          return drift""")
        print('From Kent around the angled bay and back',result,flush=True)
        assert result<.023
    if 'westlawn' in args.test or 'walk' in args.test:
        result=run("""const c=Math.cos(-1.253),s=Math.sin(-1.253)
          const path=[[183.31,358.12],[186.48,358.15],[190.4,358.229],[197.81,358.37],
           [203.098,358.563],[208.68,358.713],[221.4,358.941],[226.1,358.981]]
           .map(([u,v])=>[-445.95+c*u+s*v,544.9-s*u+c*v])
          st.lookAt(...path[0],245)
          let drift=0
          for(let [x,z] of [...path,...path.slice().reverse()]){
            const before=st.status()
            st.checkMove(before.z-z,x-before.x)
            const end=st.status()
            drift=Math.max(drift,Math.hypot(x-end.x,z-end.z))
          }
          return drift""")
        print('Grafton walk past West Wing and route signs',result,flush=True)
        assert result<.023
    if 'westwing' in args.test or 'walk' in args.test:
        for offset in [-.67,.67]:
            result=run("""const c=Math.cos(-1.253),s=Math.sin(-1.253)
              const path=[358.2,357.18,356.31,355.06,354.148,353.597,
                352.18,351.57,349.97,348.211,347.197,346.11]
                .map(v=>{
                  const u=203.098+arg*(v<348?.5:1)
                  return [-445.95+c*u+s*v,544.9-s*u+c*v]
                })
              st.lookAt(...path[0],245)
              let max=0
              for(let [x,z] of [...path,...path.slice().reverse()]){
                const before=st.status()
                st.checkMove(before.z-z,x-before.x)
                const after=st.status()
                max=Math.max(max,Math.hypot(x-after.x,z-after.z))
              }
              return max""",offset)
            print('West Wing entrance and back',offset,result,flush=True)
            assert result<.023
    if 'graftonexit' in args.test or 'walk' in args.test:
        result=run("""const c=Math.cos(-1.253),s=Math.sin(-1.253)
          const walks=[]
          for(const offset of [-.25,0,.25]){
            const route=[[229.846,321.378+offset],[231.757,321.378+offset],[233.925,320.332+offset],
              [236.62+offset,320.338+offset],[236.62+offset,318.498+offset],
              [232.617+offset,318.498+offset],[232.617+offset,318.144]]
            walks.push(route)
          }
          // Round the step in the wall before approaching the triples.
          walks.push([[236.426,319.876],[236.426,301.581],[238.587,301.581],[243.889,299.432],
            [246.705,294.51],[249.637,305.718],[253.984,296.521],
            [254.049,319.789],[236.426,319.876]])
          walks.push([[227.547,358.31],[227.84,343.413],[225.41,338.923],
            [224.547,333.414],[214.671,332.175],[213.742,329.456],[213.746,319.021],
            [213.586,317.185],[217.995,317.634],[223.438,318.037],[229.176,318.53],
            [229.846,321.378]])
          for(const offset of [-.81,-.446,0,.446,.81]){
            walks.push([[241.157,359.54],[241.157,357],[241.306,349],
              [241.426,338.5],[241.56,328],[241.56,320.973]]
              .map(([u,v])=>[u+offset,v]))
          }
          return walks.map(route=>{
            const path=route.map(([u,v])=>[-445.95+c*u+s*v,544.9-s*u+c*v])
            st.lookAt(...path[0],245)
            let drift=0
            for(const [x,z] of [...path,...path.slice().reverse()]){
              const before=st.status()
              st.checkMove(before.z-z,x-before.x)
              const end=st.status()
              drift=Math.max(drift,Math.hypot(x-end.x,z-end.z))
            }
            return drift
          })""")
        print('Grafton exit, two courts and lower doors, round trips', result,flush=True)
        assert len(result)==10 and max(result)<.023
    if 'cabin' in args.test or 'walk' in args.test:
        # In the fenced yard, walk around the end of the low rail and
        # into the doorway. Turn both ways and retrace the same line.
        result=run("""const c=Math.cos(-1.253),s=Math.sin(-1.253)
          const point=(u,v)=>[-445.95+c*u+s*v,544.9-s*u+c*v]
          const test=(x,z)=>{
            const path=[[250.19,z],[x,z],[x,337.513],[x,344.875],[x,z],[250.19,z]]
            st.lookAt(...point(...path[0]),245)
            let error=0
            for(const [u,v] of path.slice(1)){
              const before=st.status(),[X,Z]=point(u,v)
              st.checkMove(before.z-Z,X-before.x)
              const after=st.status()
              error=Math.max(error,Math.hypot(X-after.x,Z-after.z))
            }
            return error
          }
          const runs=[]
          for(const x of [252.568,252.911,253.076])
            for(const z of [340.666,341.34,341.961])runs.push(test(x,z))
          const stops=[]
          for(const z of [337.7,339.7,342.93,344.81]){
            const [x0,z0]=point(251.085,z),[x1,z1]=point(252.715,z)
            st.lookAt(x0,z0,245)
            st.checkMove(z0-z1,x1-x0)
            const p=st.status()
            stops.push(c*(p.x+445.95)-s*(p.z-544.9))
          }
          return [runs,stops]""")
        print('Timber addition walk and four blocked approaches', result,flush=True)
        assert len(result[0])==9 and max(result[0])<.023
        assert len(result[1])==4 and all(251.29<x<251.726 for x in result[1])
    if 'vocational' in args.test or 'walk' in args.test:
        # Leave the Grafton sidewalk at the end fence. Cross the
        # entire opening in both directions and walk back downhill.
        result=run("""const c=Math.cos(-1.253),s=Math.sin(-1.253)
          const pt=(u,v)=>[-445.95+c*u+s*v,544.9-s*u+c*v]
          const runs=[],stops=[]
          for(const v of [347.48,347.826,348.24]){
            for(const [l,r] of [[254.22,260.921],[260.921,254.22],
                                 [254.22,271.198],[271.198,254.22]]){
              st.lookAt(...pt(l,359.101),245)
              let worst=0
              for(const [u,z] of [[l,v],[r,v],[r,359.101],[l,359.101]]){
                const [X,Z]=pt(u,z+(z===v?Math.max(0,u-261.19)*.0146:0)),a=st.status()
                st.checkMove(a.z-Z,X-a.x)
                const b=st.status()
                worst=Math.max(worst,Math.hypot(b.x-X,b.z-Z))
              }
              runs.push(worst)
            }
          }
          for(const u of [254.368,255.451,257.805,258.679,260.214,
                          261.846,263.199,265.801,266.248,267.888,269.52,271.187]){
            const [x,z]=pt(u,347.792),[X,Z]=pt(u,346.77)
            st.lookAt(x,z,245)
            st.checkMove(z-Z,X-x)
            const a=st.status()
            stops.push(s*(a.x+445.95)+c*(a.z-544.9))
          }
          return [runs,stops]""")
        print('Grafton sidewalk to the Vocational Wing and back',result,flush=True)
        assert len(result[0])==12 and max(result[0])<.023
        assert len(result[1])==12 and all(347.23<z<347.645 for z in result[1])
        assert result[1][1]>347.423
    if 'graftonsteps' in args.test or 'walk' in args.test:
        result=run("""const c=Math.cos(-1.253),s=Math.sin(-1.253)
          const path=[[336.89,353.42],[336.887,355.973],[330.768,356.657],
           [324.173,356.753],[317.055,356.671],[314.312,356.494],[314.39,353.87],
           [314.421,352.43],[314.439,351.27],[314.477,350.063]]
           .map(([u,v])=>[-445.95+c*u+s*v,544.9-s*u+c*v])
          st.lookAt(...path[0],245)
          let errors=[]
          for(let [x,z] of [...path,...path.slice().reverse()]){
            const before=st.status()
            st.checkMove(before.z-z,x-before.x)
            const after=st.status()
            errors.push(Math.hypot(x-after.x,z-after.z))
          }
          return Math.max(...errors)""")
        print('Grafton shelter to landing and back',result,flush=True)
        assert result<.023
    if 'learning' in args.test or 'walk' in args.test:
        result=run("""const c=Math.cos(-1.253),s=Math.sin(-1.253)
          const path=[[303.271,327.124],[301.866,330.436],[301.38,333.689],
           [300.96,336.31],[300.433,338.7],[299.526,340.117],[298.107,340.23],
           [297.112,340.411],[295.229,340.549],[294.951,340.612]]
           .map(([u,v])=>[-445.95+c*u+s*v,544.9-s*u+c*v])
          st.lookAt(...path[0],245)
          let errors=[]
          for(let [x,z] of [...path,...path.slice().reverse()]){
            const before=st.status()
            st.checkMove(before.z-z,x-before.x)
            const after=st.status()
            errors.push(Math.hypot(x-after.x,z-after.z))
          }
          return Math.max(...errors)""")
        print('Lane to Early Learning and back',result,flush=True)
        assert result<.023
    if 'collegeapron' in args.test or 'drive' in args.test:
        # Full steering at walking speed, turning from the service lane
        # into the garage apron, then back from the opposite side.
        for u,v,turn in [(305.72,312.35,1),(306.09,312.74,1),(296.741,313.811,-1)]:
            result=run("""const [u,v,turn]=arg,c=Math.cos(-1.253),s=Math.sin(-1.253)
              const x=-445.95+c*u+s*v,z=544.9-s*u+c*v
              st.lookAt(x,z,136.791612)
              st.enterCar(true)
              const seat=st.status()
              let slow=Infinity,far=0
              for(let j=0;j<(turn===1?86:130);j++){
                st.step(.05,st.status().speed<3.25?1:0,j<84?turn:0,false)
                const q=st.status()
                if(j>17)slow=Math.min(slow,q.speed)
                far=Math.max(far,s*(q.x-x)+c*(q.z-z))
              }
              const end=st.status()
              st.exitCar()
              const dx=end.x-x,dz=end.z-z
              return [seat.driving,Math.hypot(seat.x-x,seat.z-z),slow,far,
                      (c*dx-s*dz)*turn,s*dx+c*dz]""",[u,v,turn])
            print('Garage turn',u,v,turn,result,flush=True)
            active,drift,slow,far,across,along=result
            assert active and drift<.02 and slow>3 and 4<far<6
            assert -8.6<across<-8
            if turn==1: assert -1<along<.6
            else: assert -7.9<along<-7
        # Stop at the closed garage, then repeat at the exposed frame.
        for u,v,heading,lo,hi in [(305.2,315.74,226.791612,8,10),
                                  (301.54,317.78,316.791612,3,5.5)]:
            result=run("""const [u,v,h]=arg,c=Math.cos(-1.253),s=Math.sin(-1.253)
              const x=-445.95+c*u+s*v,z=544.9-s*u+c*v
              st.lookAt(x,z,h)
              st.enterCar(true)
              const seat=st.status()
              for(let j=0;j<72;j++)st.step(.05,1,0,false)
              const stop=st.status()
              for(let j=0;j<24;j++)st.step(.05,-1,0,false)
              const back=st.status()
              st.exitCar()
              const d=q=>Math.hypot(q.x-x,q.z-z)
              return [seat.driving,d(seat),d(stop),stop.speed,d(back),back.speed]""",[u,v,heading])
            print('Garage contact and reverse',u,result,flush=True)
            active,drift,distance,speed,retreat,reverse=result
            assert active and drift<.02 and lo<distance<hi
            assert speed==0 and reverse<0 and retreat<distance-1
    if 'kentbays' in args.test or 'drive' in args.test:
        # Start each bay in ordinary C mode. Brake with the nose inside
        # the stripes. On the two obstacle lines keep applying power.
        targets=[(185.66,.233,23),(190.837,.75,26),(194.492,.756,26),
                 (198.548,.77,26),(203.225,.78,26),(183.558,0,52),(189.37,0,52)]
        results=run("""return arg.map(([a,d,n])=>{
          const c=Math.cos(-1.253),s=Math.sin(-1.253)
          const v=250.24,u=a+d*(v-251.22)
          const x=-445.95+c*u+s*v,z=544.9-s*u+c*v
          st.lookAt(x,z,136.791612-Math.atan(d)*180/Math.PI)
          st.enterCar()
          const seat=st.status()
          for(let j=0;j<n;j++)st.step(.05,1,0,false)
          const approach=st.status()
          for(let j=0;j<16;j++)st.step(.05,0,0,true)
          const end=st.status()
          for(let j=0;j<23;j++)st.step(.05,-1,0,false)
          const back=st.status()
          st.exitCar()
          const signed=q=>((q.x-x)*(c*d+s)+(q.z-z)*(c-s*d))/Math.hypot(1,d)
          return [seat.driving,Math.hypot(seat.x-x,seat.z-z),signed(end),approach.speed,
                  end.speed,signed(back),back.speed]
        })""", targets)
        for (axis,slope,_),result in zip(targets,results):
            print('Kent parking',axis,result,flush=True)
            active,drift,distance,incoming,speed,retreat,reverse=result
            assert active and drift<.02 and speed==0 and reverse<0 and retreat<distance-1.8
            if slope:
                assert incoming>4.8 and 3.81<distance/(1+slope**2)**.5<4.2
            else:
                assert incoming==0 and (.61<distance<1.2 if axis<185 else 1.14<distance<1.82)
    if 'collegeyard' in args.test or 'drive' in args.test:
        # Start in the lane beyond the pedestrian barrier. Pass the
        # crossover both ways and approach each measured obstacle.
        for offset,along,direction,lo,hi in [
                (-4.16,3.3,1,35,41),(-4.16,43,-1,35,41),
                (-2.068,28,-1,15,18),(-.379,28,-1,24,27)]:
            result=run("""const [a,b,d]=arg,c=Math.cos(-1.253),s=Math.sin(-1.253)
              const v=299.498+a*Math.sin(.029)+b*Math.cos(.029)
              const u=309.32+a*Math.cos(.029)-b*Math.sin(.029)
              const x=-445.95+c*u+s*v,z=544.9-s*u+c*v
              st.lookAt(x,z,(d>0?136.791612:316.791612)+.029*180/Math.PI)
              st.enterCar()
              const seat=st.status()
              for(let j=0;j<111;j++)st.step(.05,1,0,false)
              const end=st.status()
              for(let j=0;j<35;j++)st.step(.05,-1,0,false)
              const back=st.status()
              st.exitCar()
              const travel=q=>Math.hypot(q.x-x,q.z-z)
              return [seat.driving,travel(seat),travel(end),end.speed,travel(back),back.speed]""",
              [offset,along,direction])
            print('College service lane',offset,direction,result,flush=True)
            active,drift,distance,speed,retreat,reverse=result
            assert active and drift<.02 and lo<distance<hi
            if lo>30:assert 7<speed<=7.8
            else:assert speed==0 and reverse<0 and retreat<distance-1
    if 'sciencewalk' in args.test or 'walk' in args.test:
        # Climb between the hydrant and the first handrail to the
        # side entrance. Take the stairs to the mall and return to Kent.
        result=run("""const c=Math.cos(-1.253),s=Math.sin(-1.253)
          const path=[[314.08,256.59],[317.61,256.445],[320.247,256.493],[322.568,257.775],
            [324.313,259.484],[325.481,261.379],[326.446,263.457],[327.535,265.902],
            [328.611,268.51],[329.798,270.803],[331.711,272.092],[333.615,273.026],
            [335.146,274.08],[333.615,273.026],[330.36,272.613],[329.372,273.16],
            [325.114,276.818],[324.08,278.113],[324.08,284.96]]
            .map(([u,v])=>[-445.95+c*u+s*v,544.9-s*u+c*v])
          st.lookAt(...path[0],245)
          let errors=[]
          for(let [x,z] of [...path,...path.slice().reverse()]){
            const before=st.status()
            st.checkMove(before.z-z,x-before.x)
            const after=st.status()
            errors.push(Math.hypot(x-after.x,z-after.z))
          }
          return Math.max(...errors)""")
        print('Upper science walk, max offset',result,flush=True)
        assert result<.023
    if 'mallwalk' in args.test or 'walk' in args.test:
        # Approach from Kent between the hoops, take the side path and
        # check the double doors and the recessed service entrance before
        # returning to the mall and the brick wall under the sashes.
        result=run("""const c=Math.cos(-1.253),s=Math.sin(-1.253)
          const path=[[308.16,255.5],[308.16,260.3],[307.62,269.52],[307.62,280.061],
            [291.447,280.061],[291.447,280.53],[292.034,280.53],[292.034,282.718],
            [291.643,284.878],[292.034,282.718],[292.034,280.53],[307.62,280.061],[307.62,282.52],[308.13,293.6],
            [308.13,296.92],[308.288,299.36],[308.845,302.76],[308.845,311.23],[308.845,302.76],[308.288,299.36],[308.288,296.92],
            [314.403,296.92],[314.403,297.838]]
            .map(([u,v])=>[-445.95+c*u+s*v,544.9-s*u+c*v])
          st.lookAt(...path[0],245)
          let errors=[]
          for(let [x,z] of [...path,...path.slice().reverse()]){
            const before=st.status()
            st.checkMove(before.z-z,x-before.x)
            const after=st.status()
            errors.push(Math.hypot(x-after.x,z-after.z))
          }
          return Math.max(...errors)""")
        print('Cumberland pedestrian mall, max offset',result,flush=True)
        assert result<.023
    if 'courtwalk' in args.test or 'walk' in args.test:
        # Enter from Kent, go around the cart, through the portico and
        # across the grass to the far door. Reverse through the same gap.
        result=run("""const c=Math.cos(-1.253),s=Math.sin(-1.253)
          const path=[[416.65,256.58],[416.65,271.64],[415.81,290.33],[416.356,291.287],
            [416.356,296.546],[417.367,297.525],[417.367,305.45],[408.278,305.45],[408.278,317.62]]
            .map(([u,v])=>[-445.95+c*u+s*v,544.9-s*u+c*v])
          st.lookAt(...path[0],245)
          let errors=[]
          for(let [x,z] of [...path,...path.slice().reverse()]){
            const before=st.status()
            st.checkMove(before.z-z,x-before.x)
            const after=st.status()
            errors.push(Math.hypot(x-after.x,z-after.z))
          }
          return Math.max(...errors)""")
        print('Residence court, max offset',result,flush=True)
        assert result<.023
    if 'park' in args.test or 'walk' in args.test:
        # Move from the asphalt through both sets of posts using the
        # player controller. Walk the same path back to the crossing.
        result=run("""const c=Math.cos(-1.253),s=Math.sin(-1.253)
          const path=[[468.87,251.83],[468.87,253.32],[469.13,255.27],[473.064,259.58],
            [478.879,265.37],[481.171,268.32],[482.76,272.64],[484.14,282.79],[484.822,284.95],[486.539,288.247]]
            .map(([u,v])=>[-445.95+c*u+s*v,544.9-s*u+c*v])
          st.lookAt(...path[0],245)
          let errors=[]
          for(let [x,z] of [...path,...path.slice().reverse()]){
            const before=st.status()
            st.checkMove(before.z-z,x-before.x)
            const after=st.status()
            errors.push(Math.hypot(x-after.x,z-after.z))
          }
          return Math.max(...errors)""")
        print('Park path, max offset',result,flush=True)
        assert result<.023
    if 'works' in args.test or 'drive' in args.test:
        # Start on the roadbed itself. Drive the space between the heaps,
        # then test contact from the back of the closure and at both toes.
        for u,v,h,lo,hi in [(458.21,262,136.791612,73,83),
                            (462.19,262,136.791612,5,8),
                            (454.39,325,136.791612,14,16),
                            (455.58,271,316.791612,9,11)]:
            result=run("""const [u,v,h]=arg
              const c=Math.cos(-1.253),s=Math.sin(-1.253)
              const x=-445.95+c*u+s*v,z=544.9-s*u+c*v
              st.lookAt(x,z,h)
              st.enterCar()
              const start=st.status()
              for(let j=0;j<220;j++)st.step(.05,1,0,false)
              const end=st.status()
              for(let j=0;j<32;j++)st.step(.05,-1,0,false)
              const back=st.status()
              st.exitCar()
              const travel=p=>Math.hypot(p.x-x,p.z-z)
              return [end.driving,travel(start),travel(end),end.speed,travel(back),back.speed]""",[u,v,h])
            print('Edward roadbed',u,v,result,flush=True)
            active,offset,distance,speed,retreat,reverse=result
            assert active and offset<.02 and lo<distance<hi
            if lo>70:assert speed>7
            else:assert speed==0 and retreat<distance-1 and reverse<0
    if 'edward' in args.test or 'drive' in args.test:
        # Shift+C must refuse an occupied start without placing the
        # driver in a through lane. Normal C still offers a lane.
        run("""const c=Math.cos(-1.253),s=Math.sin(-1.253)
          st.lookAt(-445.95+c*463.37+s*199.13,544.9-s*463.37+c*199.13,46.791612)""")
        p.keyboard.press('Shift+c')
        assert not run("return st.status().driving")
        p.keyboard.press('c')
        assert run("const m=st.status();st.exitCar();return m.driving")
        # Travel the section past all five parked cars in both directions.
        for u,v,h,d in [(462.233,234.4,316.791612,-1),(459.716,177.25,136.791612,1)]:
            result=run("""const [u,v,h,d]=arg,c=Math.cos(-1.253),s=Math.sin(-1.253)
              const X=-445.95+c*u+s*v,Z=544.9-s*u+c*v
              st.lookAt(X,Z,h)
              st.enterCar(true)
              let low=Infinity,dist=0,drift=0
              for(let i=0;i<240&&dist<56;i++){
                st.step(.05,st.status().speed<7.65?1:.063,0,false)
                const {x,z,speed}=st.status()
                dist=d*((x-X)*s+(z-Z)*c)
                drift=Math.max(drift,Math.abs((x-X)*c-(z-Z)*s))
                if(i>44)low=Math.min(low,speed)
              }
              st.exitCar()
              return [dist,drift,low]""",[u,v,h,d])
            print('North Edward',d,result,flush=True)
            assert 56<=result[0]<56.6 and result[1]<.02 and result[2]>4
        # Approach the north turn on the one-way and two-way portions
        # independently. Change the steering onset by 1.6 m overall.
        for u,v,h,turn in [(447.72,248.69,47,-1),(472.44,245.94,227,1)]:
            for tick in [30,34,38]:
                result=run("""const [u,v,h,turn,tick]=arg
                  const c=Math.cos(-1.253),s=Math.sin(-1.253)
                  st.lookAt(-445.95+c*u+s*v,544.9-s*u+c*v,h)
                  st.enterCar()
                  const start=st.status()
                  let low=Infinity
                  for(let i=0;i<157;i++){
                    const steer=i>=tick&&i<tick+50?turn*.77:0
                    st.step(.05,st.status().speed<3.96?1:.027,steer,false)
                    if(i>24)low=Math.min(low,st.status().speed)
                  }
                  const end=st.status()
                  st.exitCar()
                  const dx=end.x-start.x,dz=end.z-start.z
                  return [end.driving,c*dx-s*dz,s*dx+c*dz,low,(end.h+605)%360]""",[u,v,h,turn,tick])
                print('Kent to Edward',h,tick,result,flush=True)
                assert result[0] and 8 < -turn*result[1] < 17 and result[2]<-12
                assert result[3]>3 and 300<result[4]<333
    if 'weykent' in args.test or 'drive' in args.test:
        # Start in each Weymouth lane and turn onto eastbound Kent.
        # Vary the start of steering without snapping to another lane.
        for X,Z,h,turn in [(-621.3429,763.7651,137,-1),(-644.6349,776.1641,317,1)]:
            for tick in [30,34,38]:
                result=run("""const [x,z,h,turn,tick]=arg
                  st.lookAt(x,z,h)
                  st.enterCar()
                  const start=st.status()
                  let low=Infinity
                  for(let i=0;i<176;i++){
                    const steer=i>=tick&&i<tick+50?turn*.77:0
                    st.step(.05,st.status().speed<3.96?1:.027,steer,false)
                    if(i>24)low=Math.min(low,st.status().speed)
                  }
                  const end=st.status()
                  st.exitCar()
                  const dx=end.x-start.x,dz=end.z-start.z
                  return [end.driving,.31247*dx+.94993*dz,-.94993*dx+.31247*dz,low,(end.h+605)%360]""",[X,Z,h,turn,tick])
                print('Weymouth to Kent',h,tick,result,flush=True)
                assert result[0] and result[1]>16 and 9<-turn*result[2]<17
                assert result[3]>3 and 38<result[4]<57
    if 'campus' in args.test or 'drive' in args.test:
        # Drive into the junction on Cumberland. Apply steering at walking
        # speed, release it, then follow Kent past the accessible bay.
        result=run('''st.lookAt(-574.65,909.56,137)
         st.enterCar()
         const start=st.status()
         let low=Infinity
         for(let i=0;i<186;i++){
           st.step(.05,st.status().speed<3.96?1:.027,i>=34&&i<84?-.77:0,false)
           if(i>24)low=Math.min(low,st.status().speed)
         }
         const end=st.status()
         return [end.driving,end.x-start.x,end.z-start.z,low,(end.h+605)%360]''')
        print('Cumberland turn onto Kent',result,flush=True)
        assert result[0] and result[2]>23 and result[3]>3 and 38<result[4]<57
        snap('KentTurn',True)
        run('st.exitCar()')
    if 'oneway' in args.test or 'drive' in args.test:
        # Start on the older mesh, drive through its last section and
        # cross onto the new approach to Longworth on the same route.
        dairy=run('''st.lookAt(-489.24,721.62,317)
         st.enterCar()
         const a=st.status()
         for(let j=0;j<78;j++)st.step(.05,1,0,false)
         const b=st.status()
         st.exitCar()
         return [b.driving,b.x-a.x,b.z-a.z,b.speed]''')
        print('Weymouth at the dairy',dairy,flush=True)
        assert dairy[0] and dairy[1]>14 and dairy[2]<-3 and dairy[3]>4
        snap('DairyDrive',True)
        # The two opposite photo headings must start the driver westbound
        # on Fitzroy. Follow the clear lane across Hillsborough.
        trials=run("""let result=[]
        for(const heading of [47,227]){
         st.lookAt(-552.02,607.79,heading)
         st.enterCar()
         const a=st.status()
         for(let j=0;j<99;j++)st.step(.05,1,0,false)
         const b=st.status()
         result.push({heading:a.h+245,travel:Math.hypot(b.x-a.x,b.z-a.z),
                      driving:b.driving,progress:a.z-b.z,speed:b.speed})
         st.exitCar()
        }
        st.goToName('Curved veranda')
        return result""")
        print('Fitzroy one-way starts',trials,flush=True)
        for trial in trials:
            assert trial['driving'] and 222 < trial['heading'] % 360 < 231
            assert trial['travel'] > 35 and trial['progress'] > 32
            assert trial['speed'] > 5
        snap('Fitzroy',True)
        # The west entrance to Ole King Square goes the other way. Check
        # both directions from the station outside the cream corner house.
        trials=run("""let result=[]
        for(const heading of [47,227]){
         st.lookAt(-621.81,627.15,heading)
         st.enterCar()
         const a=st.status()
         for(let j=0;j<68;j++)st.step(.05,1,0,false)
         const b=st.status()
         result.push({heading:a.h+245,travel:Math.hypot(b.x-a.x,b.z-a.z),
                      driving:b.driving,progress:b.z-a.z,speed:b.speed})
         st.exitCar()
        }
        st.goToName('Swan Chapel')
        return result""")
        print('Square one-way starts',trials,flush=True)
        for trial in trials:
            assert trial['driving'] and 43 < trial['heading'] % 360 < 51
            assert trial['travel'] > 14 and trial['progress'] > 13
            assert trial['speed'] > 5
        snap('Chapel',True)
    if 'inspect' in args.test:
        with (project/'Street-View.csv').open(encoding='utf-8', newline='') as source:
            angles=list(csv.DictReader(source))
        def inspect_file(action, name, street):
            p.evaluate('async()=>{await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))}')
            before=run('return st.status()')
            if action=='press':
                p.keyboard.press('i')
            elif action=='shift':
                p.keyboard.down('Shift')
                p.mouse.click(w//2,h//2)
                p.keyboard.up('Shift')
            else:
                p.mouse.move(w//2,h//2)
                p.mouse.down()
                p.wait_for_timeout(590)
                p.mouse.up()
            # Verify the input first. A software WebGL frame can delay layout.
            assert p.locator('#map').evaluate('el=>el.open'), (action,name)
            p.wait_for_selector('#map[open]',timeout=60000)
            file=p.locator('#find').input_value()
            label=p.locator('.sourceChoice').first.inner_text()
            url=p.locator('.sourcePhoto').first.get_attribute('href')
            print('Inspected',action,file,label,url,flush=True)
            assert file==name, (file,name)
            assert p.locator('.sourceCode').get_attribute('href').endswith('/Charlottetown/'+name)
            assert any(r['Street View link']==url and r['Street']==street for r in angles)
            if action=='press':snap('Inspect')
            if action=='shift':snap('Rear')
            p.keyboard.press('Escape')
            assert not p.locator('#map').is_visible()
            after=run('return st.status()')
            assert all(after[field]==before[field] for field in ['x','z','h','pitch','fov'])
        run("st.goToName('Four blue blinds at ADL')")
        inspect_file("press","adlWindows.js","Fitzroy Street")
        run("st.goToName('White sedan at 184')")
        inspect_file('shift','weymouthEV.js','Weymouth Street')
        run("st.goToName('Pink door at 186')")
        inspect_file('press','fitzroyRoseDoor.js','Fitzroy Street')
        run('st.lookAt(-618.85,636.87,317,4,29.47)')
        inspect_file('shift','fitzroyRoseDoor.js','Ole King Square')
        run('st.jump(2)')
        p.mouse.click(w//2,h//2)
        assert not p.locator('#map').is_visible()
        inspect_file('hold','blueHouse.js','Maloney Drive')
        run('st.lookAt(-618.85,636.87,317,81,29.47)')
        p.evaluate('async()=>{await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))}')
        p.keyboard.press('i')
        assert not p.locator('#map').is_visible()
        assert p.locator('#hint').is_visible()
    if 'references' in args.test:
        with (project/'Street-View.csv').open(encoding='utf-8', newline='') as source:
            rows=list(csv.DictReader(source))
        def find_reference(label):
            return next(r for r in rows if r['Subject']==label)
        def paste_reference(text):
            p.locator('#openMap').click()
            p.locator('#find').fill(text)
            assert p.locator('#list button').count()==1
            print('Paste view',p.locator('#list button').inner_text(),flush=True)
            p.locator('#find').press('Enter')
            assert not p.locator('#map').is_visible()
        for title, key in [('Pharmacy','Street View link'),('26 Maloney Drive','Model view'),
                           ('Fitzroy • brick chimney blue','Model view'),('End porches','Street View link')]:
            row=find_reference(title)
            paste_reference(row[key])
            view=run('return st.status()')
            assert run('return st.nearest()[2]')==row['Street View panorama ID']
            assert view['h']+245==float(row['Heading']) and view['pitch']==float(row['Pitch'])
            assert abs(view['fov']-float(row['Model view'].split(',')[-1]))<.02
        # Verify the outgoing iframe settings at the tightest zoom and on
        # a reprojected façade. No live Google page is needed for this test.
        p.route('**/maps/embed**', lambda route: route.fulfill(status=200, body=''))
        for row in [max(rows, key=lambda item: float(item['Zoom'])),
                    find_reference('Fitzroy • weathered cottage door')]:
            paste_reference(row['Model view'])
            p.locator('#compare').click()
            url=p.locator('#viewer').get_attribute('src')
            assert '!1s'+row['Street View panorama ID']+'!' in url
            values=[float(url.split(token)[-1].split('!')[0]) for token in ('!3f','!4f','!5f')]
            expected=[float(row[key]) for key in ('Heading','Pitch','Zoom')]
            assert max(abs(a-b) for a,b in zip(values,expected))<.00005,(url,expected)
            p.locator('#back').click()
        p.locator('#openMap').click()
        p.locator('#find').fill('#sv=missing,315,0,41')
        assert p.locator('#list button').count()==0
        p.locator('#map .close:visible').first.click()
        target=find_reference('Wreath at 225 Euston')
        p.evaluate('v=>location.hash=v',target['Model view'])
        p.wait_for_function('id=>window.__study.nearest()[2]===id',arg=target['Street View panorama ID'])
        snap('ReferenceLink', True)
    if 'sources' in args.test:
        with (project/'Street-View.csv').open(encoding='utf-8',newline='') as source:
            observations=list(csv.DictReader(source))
        links=p.locator('.sourcePhoto')
        find=p.locator('#find')
        p.locator('#openMap').click()
        p.locator('#sourceToggle').click()
        assert links.count()==40
        # Match the exact file tokens used by the viewer. The home and the
        # ADL entrance have different numbers of pages. Compare every result,
        # including a partial final page, with the CSV in its original order.
        def file_rows(name):
            return [r for r in observations if name in r['Model files'].split(', ')]
        def check_pages(name):
            entries=file_rows(name)
            assert entries, name
            find.fill(name)
            more=p.locator('.sourceMore')
            shown=0
            while shown<len(entries):
                if shown:
                    more.click()
                shown=min(shown+40,len(entries))
                assert links.count()==shown, (name,shown,links.count())
                assert [r['Street View link'] for r in entries[:shown]]==links.evaluate_all('all=>all.map(x=>x.href)')
                assert more.count()==int(shown<len(entries)), (name,shown,len(entries))
            print('Checked source pages',name,shown,flush=True)
            return entries
        entry=check_pages('adlReceiving.js')
        expected=check_pages('blueHouse.js')
        assert max(len(entry),len(expected))>80, 'Exercise at least three pages of links'
        find.fill('gutter west')
        p.locator('.sourceChoice').first.hover()
        gutter_rows=[r for r in expected if r['Subject']=='Gutter west']
        assert len(gutter_rows)>1 and links.first.get_attribute('href')==gutter_rows[0]['Street View link']
        assert p.locator('.sourcePhoto svg').count()==links.count()
        snap('SourceFinder')
        p.locator('.sourceChoice').nth(1).click()
        expected=gutter_rows[1]
        assert run('return st.nearest()[2]')==expected['Street View panorama ID']
        state=run('return st.status()')
        assert abs(state['fov']-float(expected['Model view'].split(',')[-1]))<.001
        assert state['h']+245==float(expected['Heading']) and state['pitch']==float(expected['Pitch'])
        p.locator('#openMap').click()
        assert find.input_value()=='gutter west'
        assert p.locator('.sourceChoice.active').count()==1
        p.locator('#sourceToggle').click()
        assert p.locator('#indexHeading').inner_text()=='Places'
        find.fill('Charlottetown/fitzroyLace.js')
        assert p.locator('#indexHeading').inner_text()=='Sources'
        assert links.count()==min(40,len(file_rows('fitzroyLace.js')))
        p.set_viewport_size({'width':390,'height':844})
        assert p.locator('#list').evaluate('el=>el.scrollWidth<=el.clientWidth+1')
        snap('SourceMobile')
        find.fill('Lace curtains and storm door')
        assert links.count()==1 and links.first.get_attribute('target')=='_blank'
        assert links.first.get_attribute('href')==next(r['Street View link'] for r in observations
                if r['Subject']=='Lace curtains and storm door')
        find.press('Enter')
        assert not p.locator('#map').is_visible()
        assert abs(run('return st.status().h')+245-160)<.001
        p.set_viewport_size({'width':w,'height':h})
        snap('SourceCloseup',True)
        p.locator('#openMap').click()
        p.locator('#sourceToggle').click()
        p.keyboard.press('Escape')
    if 'atlas' in args.test:
        p.locator('#openMap').click()
        snap('Map')
        p.locator('#find').fill('Pizza')
        # The expanded city has multiple pizza shops, sorted along each street.
        choices=p.locator('#list button')
        assert choices.count()>=3 and all('pizza' in x.lower() for x in choices.all_text_contents())
        p.locator('#list button[data-s="19"]').click()
        assert run('return st.status().selected')==19
        p.set_viewport_size({'width':390,'height':844})
        p.keyboard.press('m')
        snap("MapMobile")
        atlas=p.locator('#atlas')
        p.locator('#mapMore').hover()
        def atlas_state():
            return run('return st.inspectMap()')
        overview=atlas_state()
        initial=atlas.evaluate('c=>c.toDataURL()')
        p.locator('#mapMore').click()
        assert atlas_state()['scale']>overview['scale'] and atlas.evaluate('c=>c.toDataURL()')!=initial
        p.locator('#mapLess').click()
        restored=atlas_state()
        assert all(abs(restored[n]-overview[n])<.001 for n in ['scale','midX','midY','ox','oy']),[restored,overview]
        box=atlas.bounding_box()
        mx,my=box['x']+.52*box['width'],box['y']+.46*box['height']
        p.mouse.move(mx,my)
        p.mouse.down()
        p.mouse.move(mx+45,my+68,steps=3)
        p.mouse.up()
        assert p.locator('#map').is_visible() and abs(atlas_state()['ox']-overview['ox']-45)<1.1
        assert run('return st.status().selected')==19
        p.locator('#find').fill('Midtown')
        p.locator('#list button').first.click()
        assert run("return st.status().selected")==14
        p.set_viewport_size({'width':w,'height':h})
    if 'weather' in args.test:
        for i,icon in enumerate(['Day','Gold','Dusk','Rain']):
            run('st.jump(1)')
            p.locator('#light').click()
            p.locator('#presets button').nth(i).click()
            p.locator('#atmosphere .close').click()
            print(run("return st.inspectWeather()"))
            snap(icon,True)
        p.locator('#light').click()
        p.locator('#hour').fill("23")
        p.locator('#atmosphere .close').click()
        snap("Night",True)
    browser.close()
    if errors:raise RuntimeError(errors)
    print("Passed")
