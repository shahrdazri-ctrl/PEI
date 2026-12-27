// Street View source: Narrow cottage beside the shop (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=u02XmDigVDjAihl4_MDQAQ&heading=133&pitch=3&fov=48.54
// Narrow cottage beside the white shop. The gable is a little
// wider than the end wall. Both the upper and lower sashes are
// offset to the left and the stoop faces the loading bay.
// Behind the roof vent the depth is only partly visible.
{
 const keep=seed
 seed=242883
 const q=group(267.904,0,135.758,pi,euston)
 const siding=0xd2e2ec,frost=0xf0f3f3,bright=0xf6f6f0,shadow=0x555960
 const zinc=0xc2c8c7,steel=0x747979,pearl=0xdae0df,slate=0x40454e
 const iron=0x2c2e32,cinder=0x616161,pale=0xf2f0e6
 const w=2.569,depth=9.146,eave=4.275,ridge=6.803
 const wall=group(w,0,0,pi*.5,q)
 box(q,0,.279,-depth*.5,w*2-.115,.559,depth-.072,0xa8a293,'cement')
 box(q,0,(eave+.518)*.5,-depth*.5,w*2,eave-.518,depth,siding,'side')
 box(q,0,.559,.031,w*2+.082,.068,.096,zinc)
 for(let z of [.003,-depth]){
  for(let j=0;j<7;j++){
   const bottom=j/7,cap=(j+1)/7
   const point=(s,t)=>[s*w*(1-t),eave-.022+t*(ridge-eave+.038),z]
   const pts=[point(-1,bottom),point(1,bottom),point(1,cap)]
   if(j<6)pts.push(point(-1,cap))
   face(q,z>0?pts:pts.reverse(),siding,'side')
  }
  for(let s of [-1,1])box(q,s*w,2.419,z,.121,3.851,.121,frost)
 }
 const vent=group(-.031,5.754,.068,0,q)
 box(vent,0,0,-.024,.184,.163,.098,pearl)
 const hood=group(0,.008,.039,0,vent)
 hood.rotation.x=-.486
 box(hood,0,0,0,.184,.118,.146,0xbbc1bf)
 box(hood,0,-.051,.066,.171,.019,.064,0x767977)
 for(let y of [-.049,-.077])box(vent,0,y,.065,.12,.018,.033,0x5d6266)
 // The exposed ends of each rake have short white boxed returns.
 const reach=2.824,rise=ridge-eave+.031
 const length=Math.hypot(reach,rise)
 for(let s of [-1,1]){
  const rafter=group(s*reach*.5,ridge-rise*.5,-depth*.5,0,q)
  rafter.rotation.z=-s*Math.atan2(rise,reach)
  box(rafter,0,-.022,0,length+.063,.096,depth+.618,pearl)
  const n=40,spacing=(depth+.604)/n
  for(let j=0;j<n;j++){
   const z=(j-(n-1)*.5)*spacing
   const coat=pick([0x999fa5,0xbac0c2,0xa7b0b7,0xa8abb2,0xb3b9bd])
   box(rafter,0,.043,z,length+.016,.031,spacing+.001,coat,'sheet')
   box(rafter,0,.071,z+spacing*.5,length+.04,.058,.037,0x454b53,'sheet')
   box(rafter,0,.107,z+spacing*.5,length+.048,.018,.042,0xc7c8c7,'sheet')
  }
  for(let d of [-1,1]){
   let z=d*(depth*.5+.293)
   box(rafter,0,-.021,z,length+.122,.177,.119,bright)
   box(rafter,0,.049,z+.052*d,length+.123,.063,.063,0x7b8187,'sheet')
   box(rafter,0,-.083,z+.059*d,length+.131,.034,.042,zinc)
  }
  const side=group(s*reach,eave,-depth*.5,0,q)
  box(side,-s*.172,-.11,0,.484,.106,depth+.417,pearl)
  box(side,0,-.054,0,.123,.142,depth+.555,frost)
  box(side,s*.067,-.059,0,.146,.113,depth+.473,zinc)
  box(side,s*.099,-.006,0,.139,.039,depth+.46,bright)
  const x=s*(reach-.199)
  box(q,x,eave-.023,.144,.419,.121,.365,frost)
  const triangle=[[s*(reach-.453),eave,.337],[s*(reach+.02),eave-.036,.337],
   [s*(reach-.453),eave+.366,.337]]
  face(q,s===1?triangle:triangle.reverse(),bright)
  box(q,s*(reach-.434),eave+.118,.332,.036,.459,.039,pearl)
 }
 box(q,0,ridge+.093,-depth*.5,.198,.097,depth+.756,0x929699,'sheet')
 // Short black vent just above the shop-side boxed return.
 const boot=group(2.322,4.803,-.153,0,q)
 const apron=group(0,-.018,0,0,boot)
 apron.rotation.z=-.737
 box(apron,0,0,0,.193,.052,.228,slate)
 post(boot,0,.026,0,.061,.202,iron)
 post(boot,0,.111,0,.071,.032,slate)
 const chimney=group(.46,ridge-.19,-7.681,0,q)
 post(chimney,0,.211,0,.108,1.012,0xb8bdb9,'sheet')
 post(chimney,0,.533,0,.156,.041,0x5c615f)
 for(let y of [.664,.736])post(chimney,0,y,0,.148,.053,0x4b4d51)
 post(chimney,0,.774,0,.129,.033,0x9c9c9a,'sheet')
 // INCLUDE fitzroyNarrowWindows
 // INCLUDE fitzroyNarrowDoor
 // INCLUDE fitzroyNarrowStoop
 // INCLUDE fitzroyNarrowMeter
 // INCLUDE fitzroyNarrowLawn
 shade(q,0,-4.521,7.64,11.33)
 seed=keep
}
