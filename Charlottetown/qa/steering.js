// Slow steering under power, including the damping, tyre height queries
// and collision response used in the viewer. No moving actors in this
// test. junctions.js tests the traffic simulation separately.
// Additional close-ups used to verify contact with the pole in
// geraldLane.js and both guards in orlebarGerald.js. The original
// pixel picks are in measurements/orlebarGerald.json.
// https://www.google.com/maps/@?api=1&map_action=pano&pano=EMJFgyjcre9M0tZJ92tA8w&heading=155&pitch=-6&fov=86.87
// https://www.google.com/maps/@?api=1&map_action=pano&pano=Ay9kVEVD5lR7MmlPZiSo0Q&heading=333&pitch=-10&fov=81.18
// https://www.google.com/maps/@?api=1&map_action=pano&pano=77UJjFE6dDiyOhJAMLj0Gw&heading=333&pitch=-5&fov=74.35
// https://www.google.com/maps/@?api=1&map_action=pano&pano=QairpTmWBwSzrP9D10CpPw&heading=54&pitch=-3&fov=65.74
// https://www.google.com/maps/@?api=1&map_action=pano&pano=hcO8_PZQ6YzJv1wcJ-Enig&heading=332&pitch=-1&fov=48.93
import * as T from 'three'
export function steeringTest(source,scene){
 const {startOffset}=scene
 const code=source.slice(source.indexOf('function updateDriver('),source.indexOf('function chaseView('))
 // Keep the inputs local to the test car. The simulation sees the
 // original roads and obstacles. Only the dashboard is disconnected.
 const drive=new Function('T','scene',`"use strict"
 const {vehicleClear,nearestSegment,followLane,pavingHeight,terrain,routes,designs}=scene
 const pi=Math.PI,rad=pi/180,clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
 const $=()=>({}),notifyUser=()=>{},ptr={size:0}
 const hero=new T.Group(),pilot={kind:1,spin:0},taillights={}
 let x,z,driverState,heading,pitch,dirty
 ${code}
 return function(X,Z,yaw,throttle,steer,begin,angle,release,distance){
  x=X;z=Z
  if(!vehicleClear(x,z,yaw,false))return 'obstructed start'
  const b=driverState={yaw,v:3.6,cam:yaw,steer:0,roll:0,pitch:0,turn:0,viewPitch:0,impact:Infinity}
  let length=0
  while(length<distance){
   const turning=length>=begin&&Math.sign(steer)*(b.yaw-yaw)<angle-release
   updateDriver(1/60,throttle,turning?steer:0,false)
   if(!(b.v>3.4))return 'stop at '+[x,z]
   length+=b.v/60
  }
  // Maloney and the short end of Eden ease back toward the lane
  // when the wheel is released. Allow up to five degrees of correction.
  if(!(Math.abs((b.yaw-yaw)*Math.sign(steer)-angle)<5*rad))return 'wrong exit heading'
 }`)(T,scene)
 let passes=0
 // Both unit vectors point out from the intersection. Meet on the
 // same side of each road as a normal start with the C key.
 function attempt(P,A,B,enter,exit,radius){
  const e=startOffset(enter,...P),f=startOffset(exit,...P)
  const k=A[0]*B[1]-A[1]*B[0]
  const turn=Math.acos(Math.max(-1,Math.min(1,A[0]*B[0]+A[1]*B[1])))
  const angle=Math.PI-turn,yaw=Math.atan2(-A[0],A[1])
  const speed=3.6,gain=(.61+.104*(1-speed/7))/(1+.0132*speed*speed)
  const throttle=(.021+.0187*speed*speed)/4.637
  const steer=-Math.sign(k)*Math.atan(2.744/radius)/gain
  if(Math.abs(steer)>1)throw Error('Turn exceeds steering lock')
  const reach=radius/Math.tan(turn/2)+1.78
  for(const lane of [0,1]){
   const [x,z]=P.map((u,j)=>u+reach*A[j]-lane*(f*A[j]+e*B[j])/k)
   // 0.56 m lead and 0.35 m release compensate for the steering lag.
   for(const shift of [-.75,0,.75]){
    const result=drive(x,z,yaw,throttle,steer,1.78-.563+shift,angle,.354/radius,3.66+radius*angle)
    if(result)throw Error([enter.name,exit.name,P,lane,shift,result].join(' '))
    passes++
   }
  }
 }
 function check(P,A,B,m,n,p,q,radius){
  if((!m.oneWay||m.oneWay===-p)&&(!n.oneWay||n.oneWay===q))attempt(P,A,B,m,n,radius)
  if((!n.oneWay||n.oneWay===-q)&&(!m.oneWay||m.oneWay===p))attempt(P,B,A,n,m,radius)
 }
 return {check,count:()=>passes}
}
