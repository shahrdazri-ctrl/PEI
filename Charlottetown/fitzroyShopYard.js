// Street View source: Drain and cracked paving (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=PF4-XKFeupkkzjSz8T0aEQ&heading=132&pitch=-10&fov=43.16
// The shallow rise in front of the storefront continues into the
// long, cracked passage beside it. Darker repairs connect the circular
// inspection cover to the step, with a pale splash by the downspout.
{
 const p=euston,edge=251.666
 const save=seed
 seed=240582
 function spot(x,z,u,t,w,h){
  const d=Math.hypot((x-u)/w,(z-t)/h)
  return softstep(1.17,.82,d)
 }
 function wear(x,z){
  const u=x+.057*Math.sin(x*5.143+z*3.859)+.025*Math.cos(z*17.21)
  const t=z+.056*Math.sin(x*7.248+z*1.43)+.032*Math.cos(x*12.41)
  const grass=softstep(251.57,250.735,u)*softstep(134.888,135.75,t)
  const verge=softstep(263.872,264.818,u)*softstep(131.287,134.286,t)
  const repair=Math.max(
   spot(u,t,256.884,131.012,.903,1.558),
   spot(u,t,256.645,132.472,.613,.742),
   spot(u,t,256.371,133.452,.718,.877),
   spot(u,t,257.215,133.601,.988,.268),
   spot(u,t,258.152,133.401,1.08,.401))
  const dry=spot(u,t,261.934,134.637,2.37,1.266)
  const track=Math.sin((u-.066*t)*2.661)*.083+Math.sin(t*4.83+u*1.714)*.069
  let tone=2.169+track+.253*softstep(133.217,136.327,t)+repair*.98
  const older=softstep(264.676,262.96,u)*softstep(134.46,131.815,t)*softstep(257.595,258.366,u)
  tone+=.104*older
  const green=Math.max(grass,verge)
  return [shopGrade(x,z),.717-green*.72,.795-dry*.286-green*.784,tone-green*1.645]
 }
 gardenSurface(p,edge,265.721,129.777,136.416,wear,.123)
 gardenSurface(p,edge,265.721,136.416,151.846,wear,.226)
 gardenSurface(p,250.326,edge,148.799,151.846,wear,.233)
 // Narrow the planted edge where the paving passes the rear wall.
 const straw=[0x71653a,0x857344,0x525331,0x706e3a,0x4c5d2b]
 const moss=[0x354719,0x35431d,0x456421,0x545c29,0x677435]
 const fringe=(a,b,r,h,n,colors)=>gardenFringe(p,a,b,r,h,n,colors,(x,z)=>shopGrade(x,z)+.005)
 for(let [x,z,w,h] of [[259.886,134.414,.876,.142],[260.382,134.154,.486,.188],
  [260.875,134.874,1.247,.057],[261.362,133.273,.521,.061],[262.749,134.809,.979,.089],
  [264.063,134.333,.412,.079],[263.003,130.244,.316,.048],[252.709,130.177,.423,.052]]){
  fringe([x-w*.5,z],[x+w*.5,z-.078],.141,h,Math.round(196*w),straw)
 }
 for(let j=0;j<14;j++){
  const z=135.472+j*.899
  fringe([250.891,z],[250.939,z+.847],.137,range(.062,.136),111,moss)
  if(j<5)fringe([255.301,z],[255.261,z+.841],.063,.072,58,straw)
 }
 fringe([264.061,135.024],[264.749,137.247],.164,.083,189,moss)
 // INCLUDE fitzroyShopCracks
 // INCLUDE fitzroyShopBin
 // INCLUDE fitzroyShopFence
 seed=save
}
