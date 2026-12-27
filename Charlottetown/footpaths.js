// Waypoints are in sidewalk coordinates. Every marked crossing joins two
// dropped curbs. The pedestrians look both ways while negotiating a crossing.
function itinerary(road,points){
 let plan=[]
 for(let i=0;i<points.length;i++){
  const [s,z,across=false,h]=points[i]
  const [x0,z0]=followLane(road,s,z)
  let elevation=h??(road===routes.q?.109:road===routes.u?.119:.096)
  plan.push({x:x0,z:z0,crossing:across,h:elevation,s,zLocal:z})
 }
 return plan
}
function character(style,coat,trousers,sneakers,complexion,hair,hat,pack,scale){
 return {style,coat,trousers,sneakers,complexion,hair,hat,pack,scale}
}
const tailors=[
 character(0,0x38445b,0x273142,0x543423,0xdea47e,0x352a25,0x282a31,0x602e26,1.029),
 character(1,0x96775e,0x283e50,0xe5e4dd,0xeeb594,0x4b3025,0,0,.927),
 character(2,0x877e70,0x3a3430,0x161617,0x854e31,0x231f1b,0,0x212731,1.051),
 character(0,0x38472d,0x323239,0x292523,0xad7050,0x2c221e,0xd4c5a2,0,.984),
 character(1,0x76302f,0x363947,0x292528,0xd5916f,0x25201b,0,0x262029,.96),
 character(2,0x3b524e,0x26314a,0xece7e1,0x70462f,0x15110e,0x262d31,0,.998),
 character(0,0x393b3e,0x464a40,0xb2ae9b,0xddaa86,0x777570,0,0,1.017),
 character(1,0x434b57,0x273532,0xcac5b6,0xa5624a,0x15130f,0,0,.901),
 character(2,0x3a2d35,0x514031,0xefe9d9,0xe2a97f,0xba7755,0x363745,0x434040,1.067),
 character(1,0x395d60,0x262633,0x30262a,0xe7b29b,0xc8a267,0,0,.978),
 character(1,0x27252c,0xb7b5b4,0x222025,0xb4775d,0x37272a,0,0,.964),
 character(1,0x4b4e63,0xa6a0a2,0xf3f2ed,0xc88763,0x4a2928,0,0x383742,.943)
]
tailors.push({...character(2,0xc7cd44,0x39587c,0x855536,0xba714c,0x4c3a28,0xbe332d,0,1.012),hiVis:true})
function onFoot(index,road,speed,points,start=0){
 const spec=tailors[index%tailors.length],plan=road?itinerary(road,points):points
 const rig=dress({...spec,seed:index*12891+people.length*9817+313})
 const scale=spec.scale
 rig.mesh.scale.setScalar(scale)
 rig.mesh.name='Walker '+(people.length+1)
 lane.add(rig.mesh)
 const a=plan[0],b=plan[1]
 const heading=Math.atan2(b.x-a.x,a.z-b.z)
 let w={rig,scale,road,plan,index:0,dir:1,stride:(1.18+.148*speed)*scale,
  preferred:speed,speed,progress:index*.3247,phase:index*1.498,
  x:a.x+start*(b.x-a.x),z:a.z+start*(b.z-a.z),h:a.h,
  yaw:heading,glance:0,dwell:0,demand:0,cross:null,wait:false,arrivals:0,crossings:0}
 people.push(w)
}
function queenWalk(i,speed,stops,t=0){
 onFoot(i,routes.q,speed,stops.map(([x,z,f,h])=>[x+250,z,f,h]),t)
}
queenWalk(0,1.353,[[35,-6.18],[93.091,-6.18,true],[93.091,6.15],[111.215,6.15],[112.883,6.036],[113.778,6.095],[114.894,6.618],[116.208,7.109],[117.47,7.6],[146.24,7.6]],.32)
queenWalk(1,1.23,[[25.42,7.59],[-3.2,7.59,true],[-3.2,-6.17],[-68.83,-6.17]],.566)
queenWalk(2,1.587,[[-41.2,7.46],[-54,7.44],[-57.89,7.087],[-61.53,7.12],[-64.24,7.41],[-74.03,7.65,true],[-74.03,-6.11],[-132.31,-6.11]],.11)
queenWalk(7,1.31,[[-218,-6.22],[-117.3,-6.22]],.626)
queenWalk(8,1.5,[[216.48,6.15],[164.693,6.15,true],[164.693,-6.12],[99.166,-6.12]],.646)
queenWalk(3,1.121,[[-192.2,6.19],[-98.5,6.19]],.02)
onFoot(4,routes.e,1.442,[[24.212,4.54],[119,4.54],[124,4.914],[250.168,4.914]],.383)
onFoot(5,routes.e,1.574,[[249.691,4.696],[126.94,4.696]],.22)
alongSidewalk(6,routes.u,university,1.206,[[-50.619,-8.073],[53.768,-8.063,true],[53.768,10.633],[8.141,10.642]],.482)
alongSidewalk(9,routes.u,university,1.347,[[40.228,10.844],[-58.139,10.844]],.445)
// Road distances are measured from their first route point. Origins can
// move as additional blocks are observed, while corners stay in place.
function stationAt(road,p,x,z=0){return nearestSegment(...axis(p,x,z),road).s}
function alongSidewalk(index,road,p,speed,points,start=0){
 const f=points.map(([x,z,c,y])=>{
  const a=nearestSegment(...axis(p,x,z),road)
  return [a.s,a.offset,c,y]
 })
 onFoot(index,road,speed,f,start)
}
alongSidewalk(0,routes.sm,summer,1.012,[[66.984,-3.887],[63.354,-3.914],[57.896,-3.855],[52.903,-3.944]],.087)
alongSidewalk(1,routes.sm,summer,1.228,[[76.415,-3.987],[90.379,-3.916],[110.055,-3.994],[138.911,-3.894]],.272)
alongSidewalk(0,routes.u,university,1.504,[[-199.941,10.616],[-218.317,10.959],[-230.53,11.153]],.127)
// Shoppers seen crossing the aisles between parked vehicles. Ground levels
// interpolate at the ramp and at either end of the sidewalk along the shops.
function walkAisle(index,p,speed,points,start){
 let path=points.map(([u,v,h=.034])=>{
  const [x,z]=axis(p,u,v)
  return {x,z,h}
 })
 onFoot(index,null,speed,path,start)
}
walkAisle(6,university,1.262,[[-150.814,-102.165],[-150.681,-88.128],[-151.991,-79.111],[-156.214,-74.401]],.407)
walkAisle(2,university,1.42,[[-155.47,-78.355],[-153.55,-92.149],[-154.524,-104.483],[-160.322,-109.812],[-171.283,-113.41],[-172.614,-114.412,.146],[-172.764,-115.269,.146]],.34)
walkAisle(5,university,1.283,[[-205.658,-121.462,.132],[-221.37,-121.53,.132],[-223.87,-121.843,.132]],.369)
for(let i=0;i<2;i++){
 let d=i*.587+.301
 walkAisle(10+i,upperHill,1.223,[[-15.65,4.051+d,.111],[-25.193,4.405+d,.119],[-37.314,4.471+d,.101],[-50.182,4.715+d,.073],[-70.045,5.318+d,.089],[-92.661,5.959+d,.087],[-113.823,6.704+d,.099]],i?.86:.939)
}
function sidewalkY(w,progress,approach){
 let {road}=w
 if(road===routes.sm){
  let y=.109
  for(let [a,b] of [[14.866,56.81],[68.609,73.608],[84.087,91.736],[110.422,139.666]])y-=.059*softstep(a-.39,a+.31,progress)*softstep(b+.38,b-.32,progress)
  return y
 }
 if(road===routes.e)return .091
 if(road===routes.q){
  let x=progress-250
  const gaps=approach>0?[[-158,4.7],[154,4.51],[225,4.64],[19,5],[-46,5],[85.378,6.497]]:[[-205,5],[-83,5],[168,4.1],[0,3.5],[-38.47,3.64],[85.219,7.848]]
  let y=.108
  for(let [a,b] of gaps)y-=.069*softstep(b+.43,b-.43,Math.abs(x-a))
  return y
 }
 if(road===routes.u){
  let y=.119,x=progress-stationAt(road,university,0,1.31)
  for(let [a,b] of (approach<0?[[-207,-199],[-138,-125],[-96,-88],[-75,-65],[-52,-42],[-6,6]]:[[-199,-191],[-149,-141],[-129,-102],[-76,-65],[-61,-52],[50.4,60.9]]))y-=.078*softstep(a-.37,a+.33,x)*softstep(b+.37,b-.33,x)
  return y
 }
 return .033
}
function waitingIsSafer(w,actor){
 const {road,cross}=w
 for(let c of traffic){
   if(!c.present)continue
   let d=(cross.x-c.x)*c.dx+(cross.z-c.z)*c.dz
   if(d< -c.half-1.251||d>Math.max(6,c.speed*2.183+c.half))continue
   const lateral=Math.abs((cross.x-c.x)*c.dz-(cross.z-c.z)*c.dx)
   if(lateral<road.half+.66&&(c.speed>.221||d<c.half+1.14))return true
 }
 if(actor){
  let [x,z]=[cross.x-actor.x,cross.z-actor.z]
  let d=Math.sin(actor.angle)*x-Math.cos(actor.angle)*z
  if(d> -4&&d<Math.max(actor.speed*2.11+4,4)&&Math.abs(Math.cos(actor.angle)*x+Math.sin(actor.angle)*z)<road.half+1.118)return true
 }
 return false
}
function walkStep(w,dt,actor){
 const {road,plan,index:i,dir}=w,a=plan[i],b=plan[i+dir]
 const dx=b.x-a.x,dz=b.z-a.z,total=Math.hypot(dx,dz)
 const dist=Math.hypot(w.x-b.x,w.z-b.z)
 const crossing=plan[Math.min(i,i+dir)].crossing
 let next=i+dir*2
 let before=next<0||next>=plan.length?false:plan[Math.min(i+dir,next)].crossing
 let pace=w.preferred
 if(crossing&&!w.cross){
   const [x,z]=followLane(road,a.s)
   w.cross={x,z,road,s:a.s}
   w.demand=0;w.wait=true
 }
 if(w.dwell>0){w.dwell-=dt;pace=0}
 if(w.wait){
   w.demand+=dt
   w.glance=.763*Math.sin((dir>0?1:-1)*w.demand*3.129)
   if(w.demand<1.736||waitingIsSafer(w,actor))pace=0
   else{w.wait=false;w.glance=0}
 }else if(crossing)pace*=1.106
 if(!crossing&&(before||next<0||next>=plan.length))pace=Math.min(pace,Math.sqrt(3.79*dist))
 if(!crossing&&actor){
  let u=actor.x-w.x,v=actor.z-w.z
  if(u*u+v*v<9.51&&(u*dx+v*dz)>0)pace=0
 }
 let heading=Math.atan2(dx,-dz)
 w.yaw+=Math.atan2(Math.sin(heading-w.yaw),Math.cos(heading-w.yaw))*(1-Math.exp(-dt*6.83))
 w.speed+=Math.max(-2.63*dt,Math.min(1.97*dt,pace-w.speed))
 let len=Math.max(0,Math.min(dist,w.speed*dt))
 let p=saturate((total-dist+len)/total)
 w.progress+=len/w.stride
 w.x=a.x+p*dx;w.z=a.z+p*dz
 w.h=!road?a.h+(b.h-a.h)*p:sidewalkY(w,a.s+(b.s-a.s)*p,a.zLocal)
 if(crossing){
   const curb=1-softstep(.58,1.668,Math.min(p,1-p)*total)
   w.h=.056+curb*(road===routes.q?.086:.061)
 }
 if(dist-len<.004){
   w.index+=dir
   if(crossing){w.cross=null;w.crossings++}
   if(next<0||next>=plan.length){w.dir=-dir;w.dwell=2.863+.71*Math.sin(w.phase);w.arrivals++}
 }
}
