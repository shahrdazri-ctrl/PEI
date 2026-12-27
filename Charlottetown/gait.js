// Alternating contact, push off, toe clearance and heel strike. Progress derives
// from distance, so a pedestrian can slow at the curb without skating forward.
const saturate=t=>Math.max(0,Math.min(1,t))
function walkPose(rig,step,speed,stride,seconds,phase,look=0){
 const {hips,head,neck,waist,chest,limbs}=rig
 const move=softstep(.018,.83,speed)
 const p=step-Math.floor(step)
 const cycle=tau*p
 const breathing=Math.sin(seconds*2.037+phase)
 const swing=Math.cos(cycle-.154)
 const bounce=Math.cos(2*cycle-.21)
 const side=Math.sin(cycle-.372)
 const amplitude=move*stride/1.373
 hips.position.set(.023*side*move+.008*breathing*(1-move),.914+move*(-.025-.031*bounce)-.014*(stride-1.361)*move+.002*breathing,.002)
 hips.rotation.set(.012*move,.103*swing*move,-.025*side*move,'YXZ')
 waist.rotation.set(.033+.024*move+.011*breathing,-.123*swing*move,.028*side*move)
 chest.rotation.set(.011+.005*breathing,-.116*swing*move,.029*side*move)
 let glance=Math.sin(phase+seconds*.73)*.089+Math.sin(phase*.21+seconds*1.838)*.039+look
 neck.rotation.y=glance*.32
 head.rotation.set(-.037+.013*bounce*move+.037*Math.sin(seconds*.551+phase),.117*swing*move+glance*.68,-.019*side*move+.019*breathing)
 for(const {s,hip,knee,ankle,arm,elbow,hand} of limbs){
   const f=(p+(s<0?.5:0))%1
   const u=saturate((f-.598)/.402)
   const lift=Math.sin(u*pi)
   const contact=(.274-f)*stride
   let along=contact+stride*u*u*(3-2*u)
   let angle=-.213*(1-softstep(0,.121,f))+.568*softstep(.418,.607,f)*(1-softstep(.633,.94,f))-.213*softstep(.812,.997,f)
   angle*=move
   const pivot=angle<0?-.083:.184
   const upper=.430042,lower=.422043
   const footY=.077*Math.cos(angle)+pivot*Math.sin(angle)+.113*lift*lift*move
   const footZ=move*along+.077*Math.sin(angle)+pivot*(1-Math.cos(angle))
   const z=footZ+s*.09*hips.rotation.y+(1-move)*s*.042
   const y=hips.position.y+.09*s*hips.rotation.z-footY
   const length=Math.min(upper+lower-.0004,Math.sqrt(y*y+z*z))
   const phi=Math.atan2(z,y)
   const alpha=Math.acos(Math.min(1,(length*length+upper*upper-lower*lower)/(2*length*upper)))
   const beta=Math.acos(Math.min(1,(length*length+lower*lower-upper*upper)/(2*length*lower)))
   hip.rotation.set(-phi-alpha+.013952-hips.rotation.x,-hips.rotation.y+s*.044,-hips.rotation.z-hips.position.x*1.107-s*.019,'YXZ')
   knee.rotation.x=alpha+beta-.02817
   ankle.rotation.set(angle-hip.rotation.x-knee.rotation.x-hips.rotation.x,s*.059,.031*side*move)
   const sway=-s*swing
   arm.rotation.set(.143+.037*move+.313*sway*amplitude,.023*s,.061*s+.02*side*move,'ZXY')
   elbow.rotation.set(-.273-.146*move+.113*sway*move,-.073*s,.007*s)
   hand.rotation.set(.036-.139*sway*move,-.182*s,.039*s)
 }
}
function characterLOD(eye,bird){
 for(let rig of storeGuests){
  let mesh=rig.mesh,d=eye.distanceTo(mesh.position)
  mesh.visible=!bird&&d<97
  if(mesh.visible)mesh.geometry.setDrawRange(0,rig.levels[d>28?0:d>11?1:2])
 }
 for(let rig of roofers){
  let mesh=rig.mesh,d=eye.distanceTo(mesh.getWorldPosition(v(0,0,0)))
  mesh.parent.visible=!bird&&d<119
  mesh.geometry.setDrawRange(0,rig.levels[d>23?0:d>11?1:2])
 }
 for(const w of people){
   const mesh=w.rig.mesh
   let d=mesh.position.distanceTo(eye)
   mesh.visible=!bird&&d<91&&d>.378&&!w.absent
   if(mesh.visible){
     mesh.geometry.setDrawRange(0,w.rig.levels[d>27?0:d>10?1:2])
     mesh.children[1].visible=d<45
   }
 }
}
