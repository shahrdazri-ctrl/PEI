// Bicycle model with continuous road and static-body checks, axle load and steering lag.
const motorSpace=new T.Group()
scene.add(motorSpace)
const hero=car(0,0,pi,0x336477,1,motorSpace)
const pilot=hero.userData.vehicle
pilot.hidden=true
drivingShadow(hero,1)
const stopGlow=new T.MeshBasicMaterial({color:0xff3621,toneMapped:false})
const taillights=group(0,0,0,0,hero)
for(let k of [-1,1]){
 let lens=new T.Mesh(new T.BoxGeometry(.361,.058,.036),stopGlow)
 lens.position.set(k*.646,.884,-2.277);taillights.add(lens)
}
const driverState={yaw:0,v:0,steer:0,unwind:0,roll:0,pitch:0,last:0,cam:0,drag:0,turn:0,view:0,viewPitch:0,road:null,impact:0}
const wheelPoint=new T.Vector3()
function walkHeight(){
 let surface=nearestSegment(x,z,null,true)
 if(x>driveMargin(-z,1)&&x<29.5&&z< -111.7&&z>=-138.773)return yardHeight(x,-z)
 if(surfaceAt(x,z))return pavingHeight(x,z)
 if(surface.error<.16)return 0
 return Math.max(.094,localBank(x,z))
}
function revertVehicle(){
 pilot.hidden=true;hero.visible=false
 driverState.v=0
 driving=false
 document.body.classList.remove('inCar')
 $('gauge').hidden=true
}
function unseat(dismount=false){
 if(!driving)return
 const body=driverState
 revertVehicle()
 if(dismount){
  for(let side of [-1,1]){
   let dx=x+1.679*side*Math.cos(body.yaw),dz=z+1.679*side*Math.sin(body.yaw)
   if(walkable(dx,dz)){x=dx;z=dz;break}
  }
 }
 heading=body.yaw/rad;pitch=-1;fov=68
 dirty=true
}
// Standard C starts follow the lane. At Gerald and Orlebar the wood
// pole sits on the crossing itself, opposite the two hydrant guards.
// Give both turns a wider approach over the last two car lengths.
// Shift+C and starts facing into drives retain the chosen position.
function startOffset(row,X,Z){
 if(row===routes.geL||row===routes.orG){
  const d=Math.hypot(X-3.461,Z-587.494)
  if(d<9)return .32+.74*Math.max(0,d-8)
 }
 return row===routes.u?4.11:row===routes.q?2.235:row===routes.m?.245:row===routes.y?.813:row===routes.ee?.237:1.06
}
// Try a different heading on the same patch of asphalt before
// looking for a through lane. A single valid angle at a wall can
// box in both bumpers. Check for room to pull out or back away.
// The static clearance checks and the live traffic test are the
// same ones that will run on the first frame of motion.
function yardHeading(X,Z,yaw,active=true){
 let best=null,room=0
 for(let n=1;n<=180;n++){
  for(const dir of [1,-1]){
   const a=yaw+dir*n*Math.PI/360
   if(!vehicleClear(X,Z,a,active))continue
   const u=.08*Math.sin(a),v=-.08*Math.cos(a)
   let available=0
   for(let sign of [1,-1]){
    for(let j=1;j<=8;j++){
     if(!vehicleClear(X+sign*j*u,Z+sign*j*v,a,active))break
     if(++available===8)return a
    }
   }
   if(available>room){room=available;best=a}
  }
 }
 return best
}
function driveAt(exact=false){
 if(driving){swapView();return}
 if(bird)jump(1)
 pause();select(-1)
 const loc=nearestSegment(x,z)
 const along=Math.cos((heading-loc.angle)*rad)
 const direction=loc.road.oneWay||(loc.road===routes.m&&loc.s>111&&along<.53?-1:along>=0?1:-1)
 const row=loc.road
 // A driver facing out across the lane may already be lined up
 // with a driveway. Test for paving beyond the edge of the road.
 const yaw=heading*rad,dx=Math.sin(yaw),dz=-Math.cos(yaw)
 const across=dz*loc.tx-dx*loc.tz
 const inYard=row.serviceEnd!==undefined&&loc.s<=row.serviceEnd
 const offLane=loc.distance>Math.min(3.5,loc.width+.3)
 let mouth=false
 if(!offLane&&Math.abs(across)>.64){
  const ahead=(loc.width+1.85-Math.sign(across)*loc.offset)/Math.abs(across)
  mouth=surfaceAt(x+ahead*dx,z+ahead*dz)>0
 }
 let found=(exact||inYard||offLane||mouth)&&surfaceAt(x,z)&&vehicleClear(x,z,yaw,true)
 if(exact&&!found){notifyUser('Find clear pavement with room for the car.');return}
 if(!found&&(offLane||inYard)&&surfaceAt(x,z)){
  const angle=yardHeading(x,z,yaw)
  if(angle!==null){
   heading=angle/rad
   found=true
  }
 }
 if(!found)for(let move of [0,3,-3,5,-5,9,-9,12,-12,16,-16]){
  let s=clamp(loc.s+move,2.61,row.distance-2.61)
  const center=followLane(row,s)
  const offset=direction*startOffset(row,center[0],center[1])
  let [X,Z,a]=followLane(row,s,offset)
  let rot=a+(direction<0?pi:0)
  if(vehicleClear(X,Z,rot,true)){
   x=X;z=Z;heading=rot/rad;found=true;break
  }
 }
 if(!found){notifyUser('Move closer to a clear section of road.');return}
 Object.assign(driverState,{v:0,steer:0,unwind:0,yaw:heading*rad,cam:heading*rad,view:0,viewPitch:0,roll:0,pitch:0,turn:0,road:row,impact:0})
 driving=true
 document.body.classList.add('inCar')
 $('gauge').hidden=false;pilot.hidden=false;hero.visible=true
 pitch=-8;fov=63;dirty=true
 notifyUser(matchMedia('(pointer:coarse)').matches?'Steer with the pad. Use the pedals on the right.':'W to accelerate   ·   S to reverse   ·   V for hood view')
 updateDriver(0,0,0,0)
}
function swapView(){
 if(!driving)return
 driverState.view=1-driverState.view
 driverState.turn=driverState.viewPitch=0;fov=driverState.view?70:63
 dirty=true
}
function vehicleClear(X,Z,angle,active=true){
 const cx=Math.sin(angle),cz=-Math.cos(angle)
 for(let off of [-1.369,0,1.369]){
  const a=X+cx*off,b=Z+cz*off
  if(!onPaving(a,b)&&nearestSegment(a,b,null,true).error>.25)return false
  if(driverHits(a,b,cx,cz))return false
  if(active&&typeof traffic!=='undefined'){
   for(let obj of traffic){
    let model=obj.model
    if(!model||model.userData.vehicle.hidden||!model.visible)continue
    let dx=a-obj.x,dz=b-obj.z
    if(Math.abs(dx*obj.dx+dz*obj.dz)<obj.half+.707&&Math.abs(dx*obj.dz-dz*obj.dx)<obj.width+.809)return false
   }
   for(let w of people){
    if((a-w.x)**2+(b-w.z)**2<1.347)return false
   }
  }
 }
 return true
}
function updateDriver(dt,accel,lateral,braking){
 const b=driverState
 // Wheel angle in radians at full input.
 const steerLock=v=>(.61+.104*Math.max(0,1-Math.abs(v)/7))/(1+.0132*v*v)
 const sub=dt>0?Math.ceil(dt/.015):1,t=dt/sub
 let approach=nearestSegment(x,z,null,true)
 const inYard=approach.road.serviceEnd!==undefined&&approach.s<=approach.road.serviceEnd
 let top=inYard||approach.error>1?7.8:approach.road===routes.ee?6.412:approach.road===routes.m?6.13:approach.road===routes.y||approach.road===routes.sm?7.82:approach.road===routes.e?11.9:17.164
 const before=b.v
 const demand=Math.abs(lateral)
 let hit=false,slowing=false
 for(let j=0;j<sub;j++){
  const previous=b.v
  let oppose=b.v*accel<-.07
  if(braking||oppose){
   let q=(braking?11.93:8.645)*t
   b.v=Math.sign(b.v)*Math.max(0,Math.abs(b.v)-q)
  }else if(accel!==0){
   b.v+=accel*(accel>0?4.637:3.026)*t
  }
  let drag=(accel?.021:.453)+.0187*b.v*b.v
  b.v=Math.sign(b.v)*Math.max(0,Math.abs(b.v)-drag*t)
  b.v=clamp(b.v,-5.42,Math.max(top,Math.abs(before)-dt*4.72))
  // Hold a tight bend under power without running up to road speed.
  // Start reducing torque as the front wheels wind up and brake
  // progressively on sustained lock. Release restores normal power.
  if(b.v>5.38&&demand>.32&&lateral*b.steer>0&&!braking&&!oppose){
   const limit=5.38/demand
   const fraction=Math.abs(b.steer)/steerLock(previous)
   const blend=clamp((fraction-.19)/.35,0,1)
   if(b.v>limit){
    b.v-=blend*Math.max(0,Math.min(b.v-limit,b.v-previous+5.95*t))
    if(b.v<previous-1.7*t)slowing=true
   }
  }
  let steering=lateral*steerLock(b.v)
  // Give the wheels time to straighten before the narrow-lane aid
  // on Maloney or Eden can pull against a turn into either road.
  b.unwind=demand>.08?.51:Math.max(0,b.unwind-t)
  if(!b.unwind&&approach.error<-.55&&Math.abs(Math.cos(b.yaw-approach.angle*rad))>.91&&(approach.road===routes.m||approach.road===routes.ee)&&demand<.08&&b.v>.25){
   const here=nearestSegment(x,z,approach.road),s=Math.sign(Math.cos(b.yaw-here.angle*rad))
   const [mx,mz]=followLane(approach.road,here.s+s*5.36,s*.213)
   let diff=Math.atan2(mx-x,z-mz)-b.yaw
   steering=clamp(.99*Math.sin(diff),-.293,.293)
  }
  // Quicker turn-in at junction speeds. Keep the parking response,
  // feathered input and high speed corrections gentle.
  const wind=6.03+demand*clamp((b.v-5.4)*2.6,0,5)*8/Math.max(8,b.v)
  b.steer+=(steering-b.steer)*(1-Math.exp(-t*(lateral?wind:8.902)))
  const delta=b.v*t*Math.tan(b.steer)/2.744,mid=b.yaw+delta*.53
  let X=x+Math.sin(mid)*b.v*t,Z=z-Math.cos(mid)*b.v*t
  if(Math.abs(b.v)>.001){
   if(vehicleClear(X,Z,b.yaw+delta)){
    x=X;z=Z;b.yaw+=delta
    pilot.spin+=t*b.v/designs[pilot.kind][2]
   }else{
    b.v=0;hit=true;break
   }
  }
 }
 let av=dt===0?0:(b.v-before)/dt
 b.roll+=((-.0032*b.v*b.v*Math.tan(b.steer))-b.roll)*(1-Math.exp(-dt*7.1))
 b.pitch+=(clamp(-av*.0034,-.027,.043)-b.pitch)*(1-Math.exp(-dt*7.54))
 // Fit a plane through the four contact patches on sloping lots.
 const fx=Math.sin(b.yaw),fz=-Math.cos(b.yaw)
 const contact=(u,w)=>pavingHeight(x+fx*u-fz*w,z+fz*u+fx*w)
 const fl=contact(1.372,-.79),fr=contact(1.372,.79),rl=contact(-1.372,-.79),rr=contact(-1.372,.79)
 const slope=clamp((fl+fr-rl-rr)/5.488,-.25,.25)
 const bank=clamp((fl+rl-fr-rr)/3.16,-.25,.25)
 b.floor=Math.max(.033,(fl+fr+rl+rr)*.25)
 hero.position.set(x,b.floor+.005+.003213*Math.sin(pilot.spin*.597),z)
 hero.rotation.set(b.pitch-Math.atan(slope),pi-b.yaw,b.roll+Math.atan(bank),'YXZ')
 terrain.place(hero,designs[pilot.kind])
 taillights.visible=braking||accel<0||hit||slowing;pilot.brake=taillights.visible
 b.cam+=(b.yaw-b.cam)*(1-Math.exp(-dt*7.3))
 if(!ptr.size&&performance.now()>b.drag+990&&Math.abs(b.v)>.55){
  let r=1-Math.exp(-dt*3.58);b.turn-=r*b.turn;b.viewPitch-=r*b.viewPitch
 }
 heading=(b.view?b.yaw:b.cam)/rad+b.turn
 pitch=(b.view?-3.64:-10.76)+b.viewPitch
 if(hit&&performance.now()-b.impact>2500){
  b.impact=performance.now()
  if(approach.s<4.4||approach.s>approach.road.distance-4.4)notifyUser('End of this modeled section')
 }
 $('velocity').textContent=Math.round(Math.abs(b.v)*3.6)
 $('gear').textContent=b.v<-.01?'R':braking?'P':'D'
 const wrong=approach.error<0&&approach.road.oneWay&&b.v>1.3&&Math.cos(b.yaw-approach.angle*rad)*approach.road.oneWay<-.72
 if(wrong&&!b.wrongWay)notifyUser(approach.road.name+' is one way')
 b.wrongWay=wrong
 b.road=approach.road
 if(Math.abs(before)+Math.abs(b.v)>.001||Math.abs(b.cam-b.yaw)>.0004||Math.abs(b.turn)+Math.abs(b.viewPitch)>.008||Math.abs(b.pitch)+Math.abs(b.roll)>.001||hit||braking)dirty=true
}
function chaseView(){
 const b=driverState
 let theta=heading*rad,h=Math.sin(theta),k=-Math.cos(theta)
 let dist=6.82+.067*Math.abs(b.v)
 let height=2.989+b.floor-.059*b.viewPitch
 if(b.view)return [x+.832*Math.sin(b.yaw),1.623+b.floor+.034*Math.sin(pilot.spin*.007),z-.832*Math.cos(b.yaw)]
 for(let d=1.8;d<dist;d+=.34){
  if(meets(x-h*d,z-k*d,.321)&&d>2.52){
   height+=Math.max(0,dist-d)*.135
   dist=d-.192;break
  }
 }
 return [x-h*dist,clamp(height,1.398,5.86),z-k*dist]
}
revertVehicle()
