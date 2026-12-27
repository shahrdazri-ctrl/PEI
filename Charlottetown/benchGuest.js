// An anonymous visitor in a resting pose, facing the Pond Street curb.
{
 const rig=dress({...tailors[0],seed:3027,hat:0x22222e,coat:0x252733,trousers:0x25252b,sneakers:0x805e4a,pack:0})
 const {mesh,hips,waist,chest,head,limbs}=rig
 lane.add(mesh)
 mesh.name='Bench'
 mesh.rotation.y=university.rotation.y-pi/2-.086
 mesh.position.copy(summerW.localToWorld(v(-229.387,.031,63.772)))
 hips.position.y=.531
 waist.rotation.x=.313
 chest.rotation.x=.141
 head.rotation.set(.286,-.074,.046)
 mesh.castShadow=true
 for(let {s,hip,knee,ankle,arm,elbow,hand} of limbs){
  hip.rotation.set(-1.503,.181*s,.016*s,'YXZ')
  knee.rotation.set(1.57+.064*s,0,0)
  ankle.rotation.x=-.067-.064*s
  arm.rotation.set(-.731,.017*s,-.059*s,'ZXY')
  elbow.rotation.set(-1.093,-.462*s,0)
  hand.rotation.set(.167,-.128*s,.229*s)
 }
 mesh.updateMatrixWorld(true)
}
