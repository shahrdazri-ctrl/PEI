// Street View source: Pole above the service lane (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=KHkcyXrh7MCkHBucfpLAzg&heading=177.5&pitch=3&fov=87.41
// The slender pole beside the third tree. Middle and eastern pins
// overlap when seen from the middle of the Cumberland intersection.
// At the top there are two short upturned steel arms instead of a
// wooden crossarm like the other pole further along Cumberland.
{
 const postAt=y=>[303.146+.033*Math.sin(y*1.237),y,98.997+.017*Math.sin(.99*y)]
 const metal=0x65686a,lacquer=0x4d4743,steel=0x343836,cable=0x333233
 const diameter=y=>.303-y*.0124
 const bark=(a,b,col)=>{
  const r=v(...postAt(a)),s=v(...postAt(b)),delta=s.clone().sub(r)
  const g=new T.CylinderGeometry(.5*diameter(b),.5*diameter(a),delta.length()+.018,14)
  const pole=part(p,g,...r.lerp(s,.5).toArray(),1,1,1,col,'barkpole')
  pole.quaternion.setFromUnitVectors(v(0,1,0),delta.normalize())
 }
 bark(.402,1.135,0x8f7860)
 bark(1.135,2.809,0x9b8873)
 bark(2.809,4.136,0xb2a18c)
 bark(4.136,6.31,0xaba090)
 bark(6.31,7.628,0xc4b8a4)
 bark(7.628,8.878,0xbaaf9d)
 bark(8.878,10.761,0xd0c7ba)
 function pin(x,y,z){
  post(p,x,y-.047,z,.021,.177,metal)
  post(p,x,y-.021,z,.054,.079,lacquer)
  post(p,x,y-.029,z,.082,.029,steel)
  post(p,x,y+.004,z,.072,.028,0x857566)
  post(p,x,y+.044,z,.051,.025,lacquer)
  post(p,x,y+.076,z,.057,.017,zinc)
  return [x,y+.066,z]
 }
 const zinc=0x909392
 const cross=[pin(302.614,10.487,98.947),pin(303.17,10.856,98.89),pin(303.721,10.467,99.053)]
 const end=[303.162,10.762,98.908]
 beam(p,end,cross[1],.032,steel)
 beam(p,end,postAt(10.54),.029,metal)
 for(let k of [0,2]){
  const [x,y,z]=cross[k],elbow=[x,y-.155,z]
  beam(p,postAt(10.059),elbow,.021,metal)
  beam(p,elbow,[x,y-.102,z],.017,metal)
  const hook=part(p,new T.TorusGeometry(.032,.006,4,9),x,y-.202,z,1,1,1,metal)
  hook.rotation.y=.224
 }
 const clamp=y=>{
  const [x,,z]=postAt(y)
  post(p,x,y,z,diameter(y)*.5+.008,.026,metal)
  for(let s of [-1,1])post(p,x+diameter(y)*.51*s,y,z,.024,.035,steel).rotation.z=1.571
 }
 for(let y of [6.233,6.331,6.414,6.765,8.099,8.687,10.085])clamp(y)
 // The black ceramic spools face north. The twisted service drops
 // and short landing links leave the rack at different heights.
 box(p,303.157,8.395,98.861,.063,.927,.059,steel)
 for(let y of [8.125,8.407,8.682]){
  for(let s of [-1,1])box(p,303.158,y+s*.075,98.791,.055,.023,.16,metal)
  post(p,303.155,y,98.738,.017,.186,zinc)
  post(p,303.155,y,98.738,.042,.112,steel)
  for(let j of [-1,1])post(p,303.155,y+j*.031,98.738,.062,.026,lacquer)
 }
 beam(p,postAt(8.983),[303.187,8.981,99.355],.021,steel)
 post(p,303.188,8.988,99.286,.039,.112,lacquer).rotation.x=pi*.5
 box(p,303.124,7.151,99.11,.066,.134,.032,metal)
 // Exposed threaded tensioner below the yellow sleeve.
 const foot=[303.012,.636,101.347],knee=[303.09,3.371,100.408],mount=[303.124,7.153,99.113]
 beam(p,foot,[303.038,.938,101.216],.017,steel)
 beam(p,[303.038,.938,101.216],knee,.035,0xd5a648)
 beam(p,knee,mount,.009,zinc)
 beam(p,knee,[303.105,3.52,100.362],.029,metal)
 beam(p,[303.044,.738,101.309],[303.073,1.101,101.199],.01,metal)
 recordParcel(p,303.149,98.993,.314,.314,false,1)
 // INCLUDE cumberlandLaneWires
}
