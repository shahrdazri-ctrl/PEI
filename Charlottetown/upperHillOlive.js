// Street View source: Upper Hill • olive shingles (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=9dpHLGHN1QYAgJAsWg81xg&heading=245&pitch=0&fov=100
// Olive shingles with a large centre dormer, yellow panel door and
// canopied entrance. The roof's front face steps around the dormer.
{
 const q=group(-308.153,0,-.432,0,p)
 const olive=0x9b9b77,trim=0xf0eee0,corn=0xe8cb86,tin=0x4e5663,w=11.319,d=9.366
 box(q,0,.151,-d*.5,w,.291,d,stone,'cement')
 box(q,0,2.431,-d*.5,w,4.359,d,olive,'cedar')
 const span=.5*d+.318,high=2.681
 const lid=(x,width,front,run,h,yaw)=>{
  const section=group(x,4.613+h*.5,front-run*.5,0,q)
  section.rotation.x=yaw
  let len=Math.hypot(run,h)
  box(section,0,0,0,width,.155,len,tin,'tin')
  for(let u=-width*.5+.15;u<width*.5;u+=.313)box(section,u,.085,0,.03,.031,len,0x929594)
  box(section,0,-.031,len*.5,width+.065,.184,.089,trim)
 }
 for(let s of [-1,1]){
  const side=group(s*w*.5,0,-.5*d,s*pi*.5,q)
  face(side,[[-.5*d,4.59,.015],[0,7.222,.015],[.5*d,4.59,.015]],olive,'cedar')
  for(let u of [-1,1]){
   beam(side,[u*span,4.608,.221],[0,7.257,.224],.089,trim)
   pane(side,u*1.291,5.489,.044,.697,.926)
   pane(side,u*2.381,2.183,.061,.867,1.266)
  }
  lid(s*3.788,4.235,.316,span,high,Math.atan2(high,span))
  box(q,s*5.696,2.342,.025,.128,4.627,.151,trim)
  box(q,s*3.782,4.431,.16,4.378,.174,.321,trim)
  pane(q,s*3.171,2.083,.071,1.373,1.406,2)
  box(q,s*3.171,2.119,.204,1.362,.057,.036,trim)
  drain(q,s*5.613,4.469)
 }
 const back=group(0,5.954,-3*d/4-.159,0,q)
 back.rotation.x=-Math.atan2(high,span)
 box(back,0,0,0,w+.603,.156,Math.hypot(high,span),tin,'tin')
 const peak=group(0,0,.082,0,q)
 box(peak,0,5.168,-1.779,4.029,1.954,3.593,olive,'cedar')
 gable(peak,4.193,5.081,6.014,1.618,olive,tin,null,'tin')
 pane(peak,0,5.197,.079,1.503,1.318,2)
 box(peak,0,5.192,.213,1.497,.059,.037,trim)
 for(let s of [-1,1])beam(peak,[0,7.489,.206],[s*.447,7.148,.205],.058,trim)
 box(peak,0,7.163,.191,.832,.094,.112,trim)
 box(q,0,1.577,.108,1.268,2.419,.208,trim)
 box(q,0,1.538,.242,1.031,2.273,.083,corn)
 for(let x of [-.212,.213])for(let [y,h] of [[.811,.589],[1.712,.937],[2.444,.287]]){
  box(q,x,y,.297,.36,h,.044,0xc6a970)
  box(q,x,y,.321,.296,h-.119,.043,0xf1d596)
 }
 post(q,.363,1.373,.36,.049,.082,iron).rotation.x=pi/2
 scallopPorch(q,0,2.988,1.893,.841,trim,trim,tin)
 box(q,0,.189,.564,1.631,.371,1.124,0x9c8a78,'wood')
 steps(q,0,1.081,.241,1.631,2,.379,null,0x897461)
 borderPath(p,-308.213,1.403,-308.343,2.948,1.121)
 privacyPanels(p,-301.39,-1.687,0,1.983,1.991,0xb89670)
 // Three bank community box on the verge, next to the cross-lot driveway.
 communityPost(p,-319.076,1.942,.012,3)
 apronLot(p,-320.481,-317.641,1.433,3.375,0xd6c8b5,'cement')
 apronLot(p,-329.964,-314.837,-17.638,-.221,0x9a8f82,'road')
 apronLot(p,-328.948,-323.056,-.325,4.687,0xb1a8a1,'road')
 park(p,-319.815,-1.832,-pi*.5+.061,0xf0eee8,1)
 privacyPanels(p,-330.231,-14.098,.013,11.168,1.817,0x8e8072)
 privacyPanels(p,-316.431,-14.23,.042,9.638,1.809,0xa49480)
 for(let j=0;j<11;j++)container(p,-329.509,-2.34-j*.96,j%4===2?0x364520:0x323533)
 for(let i=0;i<5;i++)container(p,-328.448+i*.666,-13.364,i%3===2?0x343339:0x32462b)
 // The paired back stairs and the shed are visible over the fence.
 const backHouse=group(-312.518,0,-21.535,0,p)
 house(backHouse,10.199,10.128,6.589,3.242,0xa8a993,true,tin,.36,'tin')
 for(let x of [-2.696,2.01])for(let y of [2.224,5.26])pane(backHouse,x,y,.061,2.031,1.633,2)
 box(backHouse,0,7.173,-.838,7.841,1.553,1.782,0xa8a993,'side')
 box(backHouse,0,8.087,-1.487,8.104,.135,3.244,tin,'tin').rotation.x=.203
 for(let x of [-2.739,1.956])pane(backHouse,x,7.181,.132,.842,1.086)
 heatPump(backHouse,.056,3.155)
 for(let h of [.635,3.947]){
  box(backHouse,-5.491,h,1.128,3.116,.187,2.054,wood,'wood')
  plankGuard(backHouse,-5.471,h+.114,2.132,3.163,0,wood)
  plankGuard(backHouse,-7.005,h+.114,1.119,2.081,pi*.5,wood)
  for(let x of [-6.932,-3.979])box(backHouse,x,h*.5,2.044,.146,h,.152,wood)
 }
 const stairs=group(-5.696,0,1.886,-pi*.5,backHouse)
 steps(stairs,0,.147,3.936,1.317,19,.265,wood,wood)
 frontage(p,-325.894,-17.516,3.841,4.223,2.262,.708,0xdad4c5,false,0x69605a)
 grove(p,[[-327.717,-22.114,11.677,4.321,0x526834],[-334.881,-23.441,10.192,4.269,0x648237]])
}
