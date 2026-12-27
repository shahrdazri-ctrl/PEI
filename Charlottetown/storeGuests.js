// A pair pausing outside the pizza shop, talking. Their stances and
// glances are independent of the through walkers along University.
const storeGuests=[]
for(let i of [0,1]){
 let rig=dress({...tailors[2+i],coat:i?0x29262a:0xeae7dc,hat:0,pack:0,trousers:i?0x333033:0x34475a,hair:i?0x382720:0x1e1c1d,seed:5537+i*7})
 let [x,z]=axis(university,i?-210.696:-209.517,i?26.593:26.853)
 let mesh=rig.mesh
 lane.add(mesh)
 mesh.name='At 332 University'
 mesh.position.set(x,localBank(x,z)+.021,z)
 mesh.rotation.y=university.rotation.y+(i?1.19:-1.874)
 mesh.scale.setScalar(i?1.029:.982)
 storeGuests.push(rig)
}
// Generic figures, positioned to leave a walkway past the display.
for(let [k,x,z,angle,scale,tone] of [[1,-61.876,11.807,-.48,.944,0x4a4a40],[4,-62.235,13.117,3.344,.987,0x8d2e3b],[2,-60.736,12.584,-1.533,.918,0x524856],[3,-77.693,12.977,1.925,1.023,0x272629]]){
 let rig=dress({...tailors[k],coat:tone,pack:0,hat:0,seed:1852+k*283})
 let [u,w]=axis(walthen,x,z)
 let mesh=rig.mesh
 lane.add(mesh)
 mesh.name='Saturday sale'
 mesh.position.set(u,localBank(u,w)+.025,w)
 mesh.rotation.y=walthen.rotation.y+angle
 mesh.scale.setScalar(scale)
 storeGuests.push(rig)
}
for(let i=0;i<2;i++){
 const [x,z]=axis(upperHill,-45.101-i*.722,-7.724)
 const rig=dress({...tailors[2+i],coat:i?0x8ca7dc:0x353443,hat:0,pack:0,hair:0x29222a,seed:9812+i*347})
 const {mesh}=rig
 lane.add(mesh)
 mesh.name='Geneva court'
 mesh.position.set(x,localBank(x,z)+.029,z)
 mesh.rotation.y=upperHill.rotation.y+(i?1.036:-1.26)
 mesh.scale.setScalar(i?.93:1.017)
 storeGuests.push(rig)
}
function updateGuests(time){
 for(let [i,rig] of storeGuests.entries()){
  let {mesh,waist,chest,head,limbs}=rig
  let t=time*.861+i*4.15
  walkPose(rig,.219+i*.36,0,1.319,time,t,.121*Math.sin(.391*t))
  head.rotation.x+=.041*Math.cos(1.81*t)+.036*Math.sin(t*5.13)*Math.max(0,Math.cos(t))
  waist.rotation.y+=.086*Math.sin(t*.511)
  chest.rotation.z=.017*Math.sin(t)
  for(let {s,elbow,arm,hand} of limbs){
   const talking=.5+.5*Math.cos(t*.953)
   if(i===5){
    arm.rotation.y=.381*s
    arm.rotation.x=-.293
    elbow.rotation.x=-.543
    head.rotation.y-=.237
   }else if(i===4){
    arm.rotation.x=-.33
    elbow.rotation.x=-.641
    head.rotation.x+=.185
   }else if(s===(i===0||i===3?1:-1)){
    elbow.rotation.set(-1.967-.319*Math.sin(t*1.459),-.431*s,.056*s)
    arm.rotation.set(-.101-.226*talking,0,.292*s,'ZXY')
    hand.rotation.x=-.269*talking
   }else{
    arm.rotation.x=.116-.229*talking
    elbow.rotation.x=-.173-.183*talking
   }
  }
 }
}
