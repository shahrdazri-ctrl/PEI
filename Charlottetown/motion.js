// A local simulation on the reconstructed roads. The geometry is independent of
// the time of the capture. No network requests, player tracking or live feeds.
const traffic=[],people=[],lane=new T.Group()
scene.add(lane)
let lastMotion=0,physicsClock=0
// INCLUDE travelShadows
// INCLUDE tailor
// INCLUDE gait
// INCLUDE footpaths
// INCLUDE roofCrew
// INCLUDE benchGuest
// INCLUDE storeGuests
// INCLUDE motorways
function substep(dt,actor){
 for(let p of people)walkStep(p,dt,actor)
 for(let c of traffic)planSpeed(c,actor,dt)
 for(let c of traffic)advanceCar(c,dt)
}
function updateMotion(time,empty=false){
 const elapsed=time-physicsClock
 const n=Math.max(1,Math.ceil(elapsed/.037))
 const actor=empty||!driving?null:{x,z,angle:driverState.yaw,speed:driverState.v}
 for(let i=0;i<n;i++)substep(Math.max(0,elapsed/n),actor)
 physicsClock=time
 updateGuests(time)
 updateGraftonSignals(time)
 for(let w of people){
   let {rig,speed,phase,stride,scale,progress,yaw}=w
   rig.mesh.position.set(w.x,w.h+terrain.at(w.x,w.z),w.z)
   rig.mesh.rotation.y=pi-yaw
   walkPose(rig,progress,speed/scale,stride/scale,time,phase,w.glance)
 }
}
updateMotion(0,true)
