// Centre lines for through traffic and two right-turn itineraries via Eden.
// Quadratic joins meet the tangents of each road so the car's orientation is
// continuous during a turn. The same samples are used to find and follow a leader.
function laneEnds(road,dir,side,from,to){
 const [x,z,af]=followLane(road,from,side)
 const [a,b,at]=followLane(road,to,side)
 return {road,dir,side,from,to,x,z,a,b,af,at}
}
function lineOfTravel(...segments){
 const points=[],controls=[],crosses=[]
 let distance=0
 function put(x,z,speed=50,road){
  if(points.length){
   let last=points[points.length-1],d=Math.hypot(x-last.x,z-last.z)
   if(d<.001)return
   distance+=d
  }
  points.push({x,z,s:distance,speed,road})
 }
 let corners=[]
 for(let i=1;i<segments.length;i++){
   const start=segments[i-1],end=segments[i]
   const x=start.x,z=start.z
   const dx=Math.sin(start.at)*start.dir,dz=-Math.cos(start.at)*start.dir
   const ux=Math.sin(end.af)*end.dir,uz=-Math.cos(end.af)*end.dir
   const t=((end.x-x)*uz-(end.z-z)*ux)/(dx*uz-dz*ux)
   const cx=x+t*dx,cz=z+t*dz
   const entry=nearestSegment(cx,cz,start.road).s
   const exit=nearestSegment(cx,cz,end.road).s
   let radius=5.771
   corners.push({cx,cz})
   start.to=entry-start.dir*radius
   end.from=exit+end.dir*radius
 }
 for(let i=0;i<segments.length;i++){
   let {road,side,from,to,dir}=segments[i]
   let length=dir*(to-from)
   if(i){
     let p=points.at(-1)
     let [a,b]=followLane(road,from,side),{cx,cz}=corners[i-1]
     if(segments[i-1].road===routes.e)controls.push(distance-3.48)
     for(let j=1;j<=21;j++){
      let t=j/21,k=1-t
      put(k*k*p.x+2*t*k*cx+t*t*a,k*k*p.z+2*t*k*cz+t*t*b,4.051,road)
     }
   }
   const start=distance
   const divisions=Math.max(1,Math.ceil(length/2.333))
   for(let j=0;j<=divisions;j++){
    const s=from+(to-from)*j/divisions
    // Hold clear of the parked pickup on the south side and the pair across
    // from the shop. Each direction follows the same shift of the road centre.
    let drift=0
    if(road===routes.q)drift=-dir*.731*softstep(11,27,s)*softstep(57,41,s)
    if(road===routes.e){
     drift=-1.192*softstep(106,123,s)*softstep(141,133,s)
      +.889*softstep(135,146,s)*softstep(187,171,s)
    }
    let [x,z]=followLane(road,s,side+drift)
    put(x,z,road.speed*.277778,road)
   }
   const bars=road===routes.q?[-74,-3.2,93.091,164.693].map(x=>250+x):road===routes.u?[-200.112,-125.771,-67.31,53.768].map(x=>stationAt(routes.u,university,x,1.31)):[]
   for(let s of bars){
    let d=(s-from)*dir
    if(d>=0&&d<length)crosses.push({s,road,t:start+d})
   }
 }
 for(let i=0;i<points.length-1;i++){
   let a=points[i],b=points[i+1],d=b.s-a.s
   a.dx=(b.x-a.x)/d;a.dz=(b.z-a.z)/d
 }
 return {points,controls,crosses,distance}
}
const toward=(road,dir,side,start,end)=>laneEnds(road,dir,side*dir,start,end)
const queenN=()=>toward(routes.q,1,2.218,-28,routes.q.distance+31)
const queenS=()=>toward(routes.q,-1,2.218,routes.q.distance+31,-28)
const avenueN=()=>toward(routes.u,1,4.954,-18,routes.u.distance+11)
const avenueS=()=>toward(routes.u,-1,5.119,routes.u.distance+11,-18)
const corridors=[lineOfTravel(queenN()),lineOfTravel(queenS()),lineOfTravel(avenueN()),lineOfTravel(avenueS()),
 lineOfTravel(queenN(),toward(routes.e,1,1.594,0,routes.e.distance),avenueS()),
 lineOfTravel(avenueS(),toward(routes.e,-1,1.594,routes.e.distance,0),queenN())]
function sectionAt(line,s){
 let pts=line.points,l=0,h=pts.length-1
 while(h-l>1){
  const m=(l+h)>>1
  if(pts[m].s<=s)l=m
  else h=m
 }
 return pts[l]
}
function poseCar(c){
 let {line,t,model}=c
 const p=sectionAt(line,t),f=sectionAt(line,t+.998),a=sectionAt(line,t-.998)
 const x=p.x+p.dx*(t-p.s),z=p.z+p.dz*(t-p.s)
 const dx=f.x+f.dx*(t+.998-f.s)-a.x-a.dx*(t-.998-a.s)
 const dz=f.z+f.dz*(t+.998-f.s)-a.z-a.dz*(t-.998-a.s)
 let inv=1/Math.hypot(dx,dz),yaw=Math.atan2(dx,-dz)
 c.x=x;c.z=z;c.dx=dx*inv;c.dz=dz*inv;c.yaw=yaw;c.road=p.road
 model.position.set(x,.034+.003*Math.cos(t*1.34),z)
 model.rotation.set(c.pitch,pi-yaw,c.lean,'YXZ')
 terrain.place(model)
 model.userData.vehicle.brake=c.brake
 model.userData.vehicle.hidden=!c.present
 model.visible=c.present
}
function motorist(i,t,speed,c,kind){
 const line=corridors[i]
 const model=car(0,0,0,c,kind,lane)
 let [L,B,R]=designs[kind]
 drivingShadow(model,kind)
 const carState={model,line,t,i,c,kind,half:L*.5,width:B,radius:R,desired:speed,speed,goal:speed,
  wait:0,obedience:0,halted:false,hold:false,id:traffic.length,brake:false,lean:0,pitch:0,present:true,passes:0}
 poseCar(carState);traffic.push(carState)
}
for(let a of [
 [0,31.6,10.134,0xeaeae8,1],[0,122,9.86,0x52646d,0],[0,237.1,10.813,0x313846,0],
 [0,366.3,11.18,0x683333,2],[0,458.142,10.712,0x505353,3],
 [1,53.18,9.712,0x252c37,0],[1,191.3,10.621,0x405b6b,1],[1,236.2,9.07,0xf3efe5,5],
 [1,332.46,11.257,0x313b4a,4],[1,459.381,10.253,0x1e292b,1],
 [2,18.26,10.656,0x902c24,0],[2,56,11.948,0x575f68,1],[2,122,12.45,0xd5c8b9,2],
 [3,29.343,11.535,0x2d4135,0],[3,65,11.81,0x212225,1],[3,111,12.52,0xe2dfd9,3],
 [4,191.44,9.5,0xd7dbdc,0],[4,541.04,8.22,0x334153,1],[4,684.8,8.07,0x8d9696,4],
 [5,116.616,7.713,0xf1eee4,5],[5,237.164,7.124,0x84392c,0]
])motorist(...a)

// Find the signed distance along the next part of a curved route, keeping a
// lateral clearance. Cars on the opposite side of a bend must be excluded.
function sightRange(c,x,z,tolerance,horizon){
 let u=x-c.x,v=z-c.z,dx=u*c.dx+v*c.dz
 if(u*u+v*v>horizon*horizon)return Infinity
 const e=Math.abs(u*c.dz-v*c.dx)
 if(dx>.051&&e<tolerance)return dx
 if(c.line.controls.length===0||e<.001)return Infinity
 for(let s=c.t+1.81;s<c.t+horizon&&s<=c.line.distance;s+=2.11){
   let p=sectionAt(c.line,s)
   let f=(x-p.x)*p.dx+(z-p.z)*p.dz
   if(Math.abs(f-s+p.s)>2.54)continue
   if(Math.abs((x-p.x)*p.dz-(z-p.z)*p.dx)<tolerance&&p.s+f>c.t+.06)return p.s+f-c.t
 }
 return Infinity
}
function planSpeed(c,actor,dt){
 if(!c.present)return
 let goal=Math.min(c.desired,sectionAt(c.line,c.t).speed)
 const horizon=Math.max(28,3*c.speed+9.5)
 let hard=Infinity
 const yieldTo=(gap,v,spare=1.41)=>{
   if(gap>horizon)return
   let room=Math.max(0,gap-spare)
   let safe=Math.sqrt(v*v+5.4*room)
   let follow=v+Math.max(-v,(room-.973*v)*.923)
   goal=Math.min(goal,safe,follow)
   hard=Math.min(hard,Math.max(0,gap-.354))
 }
 for(let d=2;d<horizon&&c.t+d<c.line.distance;d+=2){
   const p=sectionAt(c.line,c.t+d)
   goal=Math.min(goal,Math.sqrt(p.speed*p.speed+3.49*d))
 }
 for(let other of traffic){
   if(c===other||!other.present)continue
   let d=sightRange(c,other.x,other.z,c.width+other.width+.181,horizon)
   if(!Number.isFinite(d))continue
   let same=other.dx*c.dx+other.dz*c.dz
   if(same<-.552)continue
   yieldTo(d-c.half-other.half,Math.max(0,same*other.speed))
 }
 if(actor){
   let d=sightRange(c,actor.x,actor.z,c.width+1.127,horizon)
   yieldTo(d-c.half-2.36,Math.max(0,actor.speed*(Math.sin(actor.angle)*c.dx-Math.cos(actor.angle)*c.dz)),1.686)
 }
 for(let w of people){
   if(w.cross){
    for(let p of c.line.crosses)if(p.road===w.road&&Math.abs(p.s-w.cross.s)<.939){
      const d=p.t-c.t
      if(d>.06&&(!w.wait||d-c.half>1.815+c.speed*c.speed/9.687))yieldTo(d-c.half-.951,0,1.49)
    }
   }
   let d=sightRange(c,w.x,w.z,c.width+.52,22)
   if(d>0&&d<19)yieldTo(d-c.half-.636,0,1.126)
 }
 for(let stop of c.line.controls){
   let gap=stop-c.t
   if(gap>horizon||gap<-.5||c.obedience>stop-.44)continue
   if(gap<1.16&&c.speed<.17){
     c.wait+=dt
     if(c.wait>1.123){
       // Major-road traffic can accelerate again as soon as a pedestrian
       // clears the preceding crossing. Bound its travel over the full
       // time to clear this turn, even when it is almost stopped now.
       const after=sectionAt(c.line,stop+16)
       function conflicts(x,z,ux,uz,speed,desired,half,width){
        const dx=after.x-x,dz=after.z-z,along=dx*ux+dz*uz
        if(Math.abs(dx*uz-dz*ux)>c.width+width+.412||along<-(half+c.half+2.172))return false
        const turnTime=4.65,accel=2.311
        const ramp=Math.max(0,Math.min(turnTime,(desired-speed)/accel))
        const reach=speed*turnTime+accel*ramp*(turnTime-ramp*.5)
        return along<=reach+half+c.half+1.733
       }
       const coming=traffic.some(b=>b.present&&b!==c&&b.road===after.road&&
        conflicts(b.x,b.z,b.dx,b.dz,b.speed,b.desired,b.half,b.width))||
        actor&&conflicts(actor.x,actor.z,Math.sin(actor.angle),-Math.cos(actor.angle),Math.max(0,actor.speed),Math.max(actor.speed,10.82),2.36,1.127)
       if(!coming){c.obedience=stop+.1;c.wait=0}
     }
   }
   yieldTo(gap,0,.543)
 }
 c.goal=goal;c.hard=hard
}
function advanceCar(c,dt){
 if(!c.present){
    if(traffic.some(b=>b!==c&&b.present&&(b.x-c.x)**2+(b.z-c.z)**2<16.5**2))return
    c.present=true;c.speed=c.desired*.93;c.goal=c.desired;c.hard=Infinity
 }
 const before=c.speed,last=c.yaw
 c.speed+=Math.max(-5.861*dt,Math.min(2.311*dt,c.goal-c.speed))
 if(c.speed<.021&&c.goal<.021)c.speed=0
 let len=Math.min(c.hard,c.speed*dt)
 if(len+.00001<c.speed*dt)c.speed=0
 c.t+=len
 if(c.t>=c.line.distance){
   c.present=false;c.t=0;c.obedience=0;c.wait=0;c.passes++
 }
 c.model.userData.vehicle.spin+=len/c.radius
 const accel=(c.speed-before)/Math.max(dt,.01)
 c.brake=accel<-.454||c.speed<.314
 c.pitch+=(Math.max(-.024,Math.min(.028,-accel*.0036))-c.pitch)*(1-Math.exp(-dt*6.124))
 poseCar(c)
 c.lean+=(-Math.sin(c.yaw-last)*c.speed*.082-c.lean)*(1-Math.exp(-dt*4.12))
}
