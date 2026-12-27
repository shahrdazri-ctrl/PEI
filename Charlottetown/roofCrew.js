// Two roofers facing along the sloping roof. The two hand positions of
// each articulated figure constrain the ends of the board they are carrying.
const roofers=[]
{
 let support=group(-153.47,0,12.61,pi,lane)
 support.position.copy(university.localToWorld(v(-153.47,0,12.61)))
 support.rotation.y=pi+university.rotation.y
 let hands=[]
 for(let j=0;j<2;j++){
  let dir=j?-1:1,x=j?-.295:-3.17
  const rig=dress({...(j?tailors[6]:tailors[0]),seed:624+j,coat:j?0x535448:0x293856,trousers:j?0x645241:0x455e74,hat:j?0x363637:0x293236,pack:0})
  let {mesh,hips,waist,chest,head,limbs}=rig
  mesh.name='Roof crew '+(1+j)
  support.add(mesh)
  mesh.position.set(x,5.025+(x+3.245)*.341,-2.134)
  mesh.rotation.y=dir*pi*.5
  hips.position.y=.829
  waist.rotation.x=.631+.107*j
  chest.rotation.x=.186
  head.rotation.x=-.416
  mesh.children[1].visible=false
  let pair=[]
  for(let {s,hip,knee,ankle,arm,elbow,hand} of limbs){
    hip.rotation.set(-.476+s*.103,0,.132*s)
    knee.rotation.x=.965
    ankle.rotation.set(-.49-.316*dir-s*.096,0,-.132*s)
    arm.rotation.set(-1.242-.064*j,.072*s,.056*s,'ZXY')
    elbow.rotation.set(-.475+.125*j,-.041*s,0)
    hand.rotation.set(-.167,-.068*s,.095*s)
    pair.push(hand.localToWorld(v(0,-.091,.034)))
  }
  hands.push(support.worldToLocal(pair[0].add(pair[1]).multiplyScalar(.5)))
  roofers.push(rig)
 }
 let [a,b]=hands,d=b.clone().sub(a)
 let plank=new T.Mesh(cube,new T.MeshLambertMaterial({color:0xe6bd85}))
 plank.scale.set(d.length()+.228,.083,.559)
 plank.position.copy(a.lerp(b,.5));plank.position.y-=.044
 plank.rotation.z=Math.atan2(d.y,d.x)
 plank.receiveShadow=true;plank.castShadow=true
 support.add(plank)
 support.updateMatrixWorld(true)
 for(let rig of roofers)rig.mesh.castShadow=true
}
