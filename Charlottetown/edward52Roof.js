// Street View source: Raised roof behind the red slope (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ZpA53qO_0wRm2CtN0A0iaw&heading=27&pitch=11&fov=30.53
// Two red slopes end at the raised rear eaves. The breaks above both
// downpipes meet the main ridge just behind the brick chimney.
{
 const p=front52,cream=0xf2ede1,ruby=0xb96053,lip=0x7b3531
 function verge(z,s,x,h,top){
  const g=group(0,top,z,0,p)
  g.rotation.z=Math.atan2(h-top,x*s)
  const l=Math.hypot(top-h,x)
  box(g,l/2,-s*.099,0,l+.029,.185,.097,cream)
  box(g,l/2,-s*.017,.034,l+.046,.048,.116,lip)
  box(g,l/2,-s*.133,-.156,l,.052,.294,0xdbd5cc)
 }
 function gutter(x,y,z,b){
  const s=Math.sign(x),d=z-b,a=(z+b)/2
  box(p,x,y-.086,a,.103,.128,d,cream)
  box(p,x+s*.07,y-.073,a,.082,.096,d,0xe0d9ce)
  box(p,x+s*.086,y-.017,a,.131,.035,d,cream)
  box(p,x-s*.099,y-.134,a,.249,.04,d,0xe4ded1)
 }
 function pipe(s,z,x,y,b){
  const run=[[x,y-.074],[x-.044,y-.197],[3.25,y-.312],[3.217,b+.205],[3.267,b]]
  for(let j=1;j<run.length;j++)
   beam(p,[s*run[j-1][0],run[j-1][1],z],[s*run[j][0],run[j][1],z],.046,cream)
  for(let h of [.276,2.396,4.352])if(h>b&&h<y)box(p,3.224*s,h,z,.119,.03,.108,0xc0bcb6)
 }
 for(let s of [-1,1]){
  const x=s*3.371
  face(p,[[0,6.395,.323],[x,3.195,.323],[x,3.195,-7.648],[0,6.395,-7.648]],ruby,'roof')
  face(p,[[0,6.395,-7.636],[x,4.881,-7.636],[x,4.881,-10.003],[0,6.395,-10.003]],ruby,'roof')
  verge(.296,s,3.371,3.195,6.395)
  verge(-7.648,s,3.371,4.881,6.395)
  face(p,[[0,6.365,-7.672],[x,4.846,-7.672],[x,3.193,-7.672]],0xbeb3ae,'side')
  for(let j=0;j<14;j++){
   const t=3.29+.116*j,l=(6.395-t)*3.371/3.2
   box(p,s*(l+3.21)/2,t,-7.663,Math.max(.012,3.21-l),.012,.024,0x94857d)
  }
  gutter(x,3.194,.337,-7.706)
  gutter(x,4.863,-7.603,-10.059)
  pipe(s,-.096,3.395,3.191,-1.182)
  pipe(s,-7.818,3.414,4.868,s<0?-1.164:2.268)
  // Paired metal snow stops near the gutter.
  for(let j=0;j<7;j++)for(let k=0;k<2;k++){
   const z=-3.661-j*.573-.254*k,x=3.044-.112*k
   const clip=group(s*x,6.402-x*.949,z,0,p)
   clip.rotation.z=-s*.759
   box(clip,0,.019,0,.113,.035,.081,0x82726a)
   box(clip,s*.036,.05,0,.027,.067,.129,0xb7afa4)
  }
 }
 box(p,0,6.389,-4.842,.131,.049,10.347,ruby,'roof')
 box(p,0,6.34,-4.051,.414,1.603,.58,0x9f563e,'redBlock')
 box(p,0,5.989,-4.051,.531,.244,.709,0x665456)
 for(let z of [-1.793,-8.913]){
  const vent=group(.403,6.074,z,0,p)
  vent.rotation.z=-.755
  box(vent,0,0,0,.401,.089,.325,lip)
  box(vent,0,.063,0,.249,.096,.267,0xbdb6a5)
 }
 post(p,-.413,6.149,-4.678,.059,.632,0x58575a)
 face(house52,[[480.204,2.327,203.182],[480.204,1.771,206.194],[484.628,1.771,206.194],[484.628,2.327,203.182]],ruby,'roof')
 box(house52,480.226,1.966,204.68,.092,.113,3.063,cream).rotation.x=.1826
 box(house52,480.216,2.051,204.68,.118,.047,3.083,lip).rotation.x=.1826
 box(house52,482.388,1.692,206.187,4.474,.13,.112,cream)
}
