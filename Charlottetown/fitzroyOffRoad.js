// Street View source: Red two-door on Fitzroy (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=u02XmDigVDjAihl4_MDQAQ&heading=95&pitch=-7&fov=81.28
// Views from both sides of the two-door vehicle on Fitzroy. The visible wheel
// centres are about 2.38 m apart, with the front tyre a little farther
// from the kerb. The spare hangs beyond the projecting rear bumper.
{
 const save=seed,p=fitzroy
 seed=24681
 const q=group(275.018,.036,6.87,-pi*.5+.016,p)
 const red=0xab242d,lit=0xb82a2d,lip=0x891b22,ink=0x191b20,alloy=0x686b70
 const rubber=0x222226,gun=0x343539,glass=0x2d3842,shadow=0x0d1117,cap=0x292d37
 parkCustom(q,'Red two-door off-road vehicle',1.956,4.031,1.897,red)
 const mat='sheet'
 const span=(x,y,z,w,h,d,c,m=mat)=>box(q,x,y,z,w,h,d,c,m)
 const axle=1.192
 shade(q,0,0,3.222,6.244)
 shade(q,0,0,2.805,5.531)
 // Chassis and the high horizontal rails behind the flared arches.
 span(0,.561,.012,1.291,.479,3.576,ink,'plain')
 span(0,.846,-.513,1.593,.585,2.547,red)
 span(0,.781,-.199,1.616,.594,1.775,red)
 for(let s of [-1,1]){
  span(.854*s,.481,.033,.26,.061,1.563,gun,'plain')
  span(.886*s,.532,.031,.163,.043,1.217,rubber,'plain')
  for(let k=-10;k<=10;k++)span(.887*s,.561,k*.054,.124,.019,.015,ink,'plain')
  span(.971*s,.487,.014,.039,.062,1.347,0x3e3e42)
  for(let z of [-.428,.464])span(.811*s,.41,z,.221,.088,.087,ink,'plain')
 }
 // A nearly vertical hardtop over the cargo window. The top rolls
 // over each edge, with six shallow ridges running front to back.
 const profile=[[-1.858,1.101],[-1.838,1.654],[-1.812,1.811],[-1.766,1.847],[-1.629,1.866],[-.716,1.879],[-.608,1.872],[-.572,1.838],[-.572,1.069]]
 for(let s of [-1,1]){
  face(q,profile.map(([z,y])=>[.801*s,y,z]),cap)
  for(let i=1;i<profile.length;i++){
   const [u,v]=profile[i-1],[z,y]=profile[i]
   face(q,[[.801*s,v,u],[.801*s,y,z],[.738*s,y+.035,z],[.738*s,v+.035,u]],cap)
   if(s===1)face(q,[[-.738,v+.035,u],[-.738,y+.035,z],[.738,y+.035,z],[.738,v+.035,u]],cap)
  }
  span(.785*s,1.147,-1.164,.074,.109,1.339,cap,'plain')
 }
 span(0,1.867,-.132,1.577,.071,.966,cap,'plain')
 for(let x of [-.666,-.437,-.132,.132,.437,.666])span(x,1.912,-.647,.045,.017,1.986,0x383a41,'plain')
 span(0,1.902,-.563,1.517,.012,.026,ink,'plain')
 // INCLUDE fitzroyOffRoadGlass
 // INCLUDE fitzroyOffRoadFront
 // INCLUDE fitzroyOffRoadTyres
 seed=save
}
