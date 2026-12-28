// Street View source: Wheel slots along the grass (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=jPiu6yZEhD2mUnLiWZZVxQ&heading=124.5&pitch=-5&fov=27.27
// Four bent stands with inclined wheel slots. A small dark bike is
// visible at the far one from Kent. Details behind it are obscured.
{
 const p=euston,blue=0x454e61
 for(let [x,z] of [[318.55,292.111],[322.079,292.308],[325.771,292.696],[329.557,293.111]]){
  const q=group(x,.022,z,-.396,p)
  for(let u of [-.473,.473]){
   const at=a=>[u,.245+.191*Math.sin(a),.031+.191*Math.cos(a)]
   for(let i=-5;i<3;i++)beam(q,at(i*pi/10),at((i+1)*pi/10),.015,blue)
   beam(q,at(.3*pi),[u,.682,-.269],.017,blue)
   beam(q,at(-pi/2),[u,.054,-.394],.017,blue)
   box(q,u,.028,-.336,.074,.046,.151,iron)
  }
  for(let [y,z] of [[.397,.143],[.682,-.269],[.047,-.337]])
   beam(q,[-.49,y,z],[.49,y,z],.018,blue)
  for(let i=0;i<5;i++)for(let s of [-1,1]){
   const u=(i-2)*.192+s*.042
   beam(q,[u,.397,.143],[u,.682,-.269],.011,0x404860)
  }
  recordParcel(q,0,-.065,.961,.592,false,2)
 }
 const bike=trailBike(p,329.344,293.934,-.327,0x365c62,.043,-.148)
 bike.scale.setScalar(.781)
 recordParcel(bike,0,0,1.878,.381,false,1)
}
