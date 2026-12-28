// Street View source: Pitched return over the narrow passage (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=iagQpc-OGIrr7oBNRPQ4vQ&heading=26&pitch=8&fov=48.12
// Pitch and chimney position from the north. Break the south gutter
// at the small projecting upper storey and carry its pipe down the side.
{
 const p=fifty,grey=0x747979,edge=0x3d4042,dark=0x252728
 function gutter(x,z,len,y){
  box(p,x,y-.079,z,.083,.156,len,edge)
  box(p,x+Math.sign(x)*.048,y-.045,z,.096,.072,len,0x474a4a)
  box(p,x+Math.sign(x)*.048,y-.006,z,.103,.018,len,0x929390)
  box(p,x-Math.sign(x)*.103,y-.129,z,.204,.043,len,dark)
 }
 for(let s of [-1,1]){
  const x=s*3.383
  for(let [a,b] of s<0?[[-7.842,.278]]:[[-7.842,-3.949],[-1.827,.278]]){
   face(p,[[0,5.959,a],[x,2.688,a],[x,2.688,b],[0,5.959,b]],grey,'roof')
   gutter(x,(a+b)/2,b-a,2.681)
  }
  for(let z of [.263,-7.837]){
   const b=group(0,5.953,z,0,p)
   b.rotation.z=Math.atan2(-3.271,x)
   box(b,2.367,-s*.081,0,4.774,.172,.082,edge)
   box(b,2.364,-s*.018,z>0?.042:-.042,4.753,.044,.027,0x9c9f9c)
   box(b,2.346,-s*.14,z>0?-.129:.129,4.731,.052,.293,dark)
  }
  for(let z of [-.036,-7.427]){
   const pipe=(a,b)=>beam(p,a,b,.04,edge)
   pipe([x,2.567,z],[s*3.291,2.397,z])
   pipe([s*3.291,2.397,z],[s*3.291,s<0?-1.01:-1.448,z])
   pipe([s*3.291,s<0?-1.01:-1.448,z],[s*3.38,s<0?-1.087:-1.584,z+.069])
   for(let y of [-.599,1.72])box(p,s*3.287,y,z,.116,.031,.099,dark)
  }
 }
 face(p,[[0,5.959,-3.949],[1.459,4.547,-3.949],[1.459,4.547,-1.827],[0,5.959,-1.827]],grey,'roof')
 face(p,[[.594,5.404,-4.097],[4.046,4.027,-4.097],[4.046,4.027,-1.705],[.594,5.404,-1.705]],grey,'roof')
 for(let z of [-4.039,-1.75]){
  const r=group(.592,5.401,z,0,p)
  r.rotation.z=-.3795
  box(r,1.863,-.073,0,3.748,.142,.087,edge)
  box(r,1.863,0,0,3.746,.021,.129,0x969a9e)
 }
 gutter(4.048,-2.903,2.413,4.04)
 beam(p,[4.074,3.965,-1.692],[3.624,3.733,-1.692],.041,dark)
 beam(p,[3.624,3.733,-1.692],[3.624,2.718,-1.692],.041,dark)
 beam(p,[3.624,2.718,-1.692],[3.382,2.627,-1.687],.041,dark)
 box(p,0,5.948,-3.774,.121,.061,8.124,0x666868,'roof')
 chimneypot(p,-.057,6.469,-4.028,.432,.946,0x93543b)
}
