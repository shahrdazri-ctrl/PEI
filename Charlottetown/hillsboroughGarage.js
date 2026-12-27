// Street View source: Hillsborough • garage pair (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=GOP_PC7ggKNX4a7tmhfF2Q&heading=227&pitch=0&fov=100
// The uphill drives at the south end of Hillsborough. Both sectional
// garage doors sit ahead of the upper floor. The shared porch is recessed.
{
 const save=seed,p=hillsborough
 seed=60834
 const coffee=0x4b3537,shadow=0x302329,coal=0x202226,frost=0xeeeae2,tin=0xb8b3a9
 const cedar=0x4c3a30,soffit=0xdbd9d0
 const home=group(-149.94,0,-15.63,0,p)
 const grade=1.047/5.833
 function bank(x,z){
  const h=.068+Math.min(1,Math.max(0,(-z-8.81)/5.833))*1.047
  return h*softstep(-157.495,-156.104,x)*(1-softstep(-143.42,-142.402,x))*softstep(-29,-26.84,z)
 }
 gardenSurface(p,-157.495,-142.402,-29,-8.81,(x,z)=>{
  const gravel=Math.max(0,1-Math.min(Math.abs(x+154.228),Math.abs(x+146.021))/2.114)
  const lawn=softstep(-13.451,-9.821,z)*.13
  return [bank(x,z),gravel,.068+lawn]
 })
 for(const [x,z,dir,color,design] of [[-154.228,-11.539,0,0x343437,2],[-145.991,-11.664,pi,0x252732,0]]){
  pathSlope(p,x,-8.807,x,-14.925,3.01,bank,'cement',0xbeae99,5)
  // Rotate the supporting frame first. Both sets of wheels then follow
  // the plane of the ramp, even on the car facing towards its door.
  const slope=group(x,bank(x,z)+.001,z,0,p)
  slope.rotation.x=Math.atan(grade)
  const vehicle=park(slope,0,0,dir,color,design)
  if(design===2){
   // This truck has a polished lower bumper and a double grille surround.
   const polished=0xc5c7c9,edge=0x8c8d8f
   const nose=(t,y,z=0)=>[.592*t,y-.014*t*t,2.959-.024*t*t+z]
   for(let y of [.718,.937,1.189]){
    for(let i=-5;i<5;i++)beam(vehicle,nose(i/5,y),nose((i+1)/5,y),y===.937?.038:.023,polished)
   }
   for(let s of [-1,1]){
    beam(vehicle,nose(s,.718),nose(s,1.19),.026,polished)
    box(vehicle,.734*s,.557,2.838,.371,.228,.163,edge).rotation.y=s*.269
    box(vehicle,.734*s,.618,2.849,.372,.054,.171,polished).rotation.y=s*.269
    beam(vehicle,[.562*s,.926,2.937],[.885*s,.894,2.869],.024,polished)
    box(vehicle,s*.437,.556,2.957,.151,.086,.038,coal)
    post(vehicle,s*.443,.548,2.971,.022,.059,tin).rotation.x=pi/2
   }
   box(vehicle,0,.543,2.901,1.173,.221,.111,edge)
   box(vehicle,0,.614,2.932,1.181,.047,.061,polished)
   box(vehicle,0,.521,2.965,.49,.087,.025,coal)
   post(vehicle,0,.94,2.987,.062,.036,0xb98a44).rotation.x=pi*.5
  }
 }
 box(home,0,2.191,-6.211,11.964,4.382,9.471,coffee,'side')
 box(home,0,4.223,-5.518,12.9,.119,10.999,soffit)
 box(home,0,5.638,-5.48,12.901,2.781,10.961,coffee,'side')
 box(home,0,7.054,-5.456,13.608,.164,11.537,0x6a6766,'roof')
 box(home,0,6.933,.171,13.398,.093,.531,soffit)
 box(home,0,7.034,.378,13.551,.162,.109,frost)
 box(home,0,7.082,.463,13.59,.064,.055,tin)
 for(let s of [-1,1]){
  box(home,s*6.424,5.613,.017,.104,2.715,.091,frost)
  box(home,s*6.727,7.021,-5.406,.119,.205,11.669,frost)
 }
 for(let x of [-5.09,-2.49,-.105,2.33,4.93]){
  pane(home,x,6.113,.045,1.063,1.222,1,frost)
  shutterPair(home,x,6.121,.077,1.062,1.195,coal)
  for(let k=0;k<5;k++)box(home,x,6.491+.041*k,.159,.946,.017,.015,0xc3bdb8)
  if(x<0){
   box(home,x+.029,5.675,.206,.68,.171,.178,0xc7c5c3)
   box(home,x+.043,5.683,.296,.337,.129,.02,0x5a5b5d)
  }
 }
 // Stepped door casing, five horizontal rows and a single small dark pane.
 for(let [x,dir] of [[-154.251,-1],[-145.975,1]]){
  const g=group(x,0,-14.692,0,p)
  box(g,0,2.231,-1.786,3.647,4.454,3.537,coffee,'side')
  box(g,0,4.419,-1.397,3.652,.311,2.791,coffee,'side')
  pediment(g,0,4.553,.081,4.099,.816,2.811,coffee,frost,0x464044,'side',.123)
  for(let s of [-1,1]){
   box(g,s*1.798,2.778,.043,.108,3.397,.128,frost)
   box(g,s*1.479,2.262,.099,.108,2.362,.167,frost)
   lightFixture(g,s*1.632,3.213,.124)
   for(let t of [-1,1])post(g,s*1.632+t*.058,3.21,.341,.008,.158,iron)
  }
  box(g,0,3.434,.094,3.101,.112,.163,soffit)
  box(g,0,2.229,.021,2.918,2.281,.094,0xa8a49f)
  for(let j=0;j<5;j++){
   const y=1.378+.439*j
   box(g,0,y,.064,2.843,.432,.063,0xe0dfdb)
  }
  box(g,0,2.523,.106,.614,.36,.021,0x494a49)
  box(g,0,2.523,.123,.553,.301,.018,0x25272b)
  box(g,0,1.125,.16,2.891,.067,.199,0xb1a9a1,'cement')
  box(g,dir*1.738,4.443,-1.454,.379,.127,3.471,soffit)
  const water=[[2.036,4.548,.331],[2.103,4.365,.348],[1.818,4.191,.253],[1.818,1.474,.253],[1.858,1.342,.358],[1.966,1.244,.927]]
  for(let i=1;i<water.length;i++){
   const reflect=([u,v,w])=>[u*dir,v,w]
   beam(g,reflect(water[i-1]),reflect(water[i]),.059,frost)
  }
 }
 // Two front doors face the same landing. The left approach has a long
 // railing which bends around the walk from the pickup side of the yard.
 const porch=group(-150.066,0,-17.114,0,p)
 box(porch,0,4.377,.877,4.794,.176,1.903,soffit)
 box(porch,0,4.37,1.832,4.761,.153,.128,tin)
 box(porch,0,1.525,.799,4.792,.852,1.607,cedar,'wood')
 box(porch,0,1.912,.853,4.848,.094,1.746,0x8d8273,'wood')
 box(porch,0,3.098,1.581,.189,2.441,.213,frost)
 for(let s of [-1,1]){
  const door=group(s*1.067,1.963,0,0,porch)
  box(door,0,1.073,.114,1.211,2.214,.137,soffit)
  box(door,0,1.074,.205,1.063,2.136,.069,0x141b1a)
  box(door,0,1.315,.246,.829,1.41,.061,0x777570)
  box(door,0,1.315,.282,.774,1.354,.052,0x25282a,'glass')
  post(door,.385*s,.943,.374,.037,.107,0x978052).rotation.x=pi/2
  lightFixture(porch,1.836*s,3.776,.086)
 }
 for(let i=0;i<5;i++){
  const h=.838-i*.166
  box(porch,1.222,1.104+h*.5,1.842+i*.293,2.021,h,.32,0x493a30,'wood')
  box(porch,1.222,1.106+h,1.988+i*.293,2.054,.053,.064,0x655b52)
 }
 function rail(a,b,n){
  const lerp=(t,y)=>a.map((x,i)=>x+t*(b[i]-x)+(i===1?y:0))
  for(let i=0;i<=n;i++){
   const end=i===0||i===n
   const [x,h,z]=lerp(i/n,.448)
   if(end){
    box(porch,x,h,z,.119,1.032,.114,frost)
    box(porch,x,h+.484,z,.141,.047,.154,soffit)
    post(porch,x,h+.549,z,.054,.09,frost)
   }else{
    post(porch,x,h,z,.025,.847,frost)
    for(let y of [-.189,.171])post(porch,x,h+y,z,.032,.148,frost)
   }
  }
  for(let y of [.077,.864])beam(porch,lerp(0,y),lerp(1,y),.049,frost)
 }
 const A=[-1.941,1.061,3.741],B=[-.961,1.172,3.396],C=[-1.032,1.584,2.353],D=[-1.073,1.965,1.687],E=[-.037,1.965,1.687]
 rail([-2.637,.947,4.796],A,7);rail(A,B,6);rail(B,C,7);rail(C,D,4);rail(D,E,7)
 for(let i=0;i<5;i++)box(porch,-1.562,1.106+.077*(5-i),1.801+i*.301,1.01,.154*(5-i),.337,0x69533f,'wood')
 for(let i=0;i<5;i++){
  const u=-151.623-.178*i,z=-13.63+.342*i
  box(p,u,bank(u,z),z,1.163,.101,.369,0xae987d,'cement').rotation.x=.18
 }
 const side=group(-143.967,1.051,-15.084,pi*.5,p)
 for(let x of [3.129,4.422])heatPump(side,x,1.231,0)
 const fence=group(-143.125,.467,-22.843,0,p)
 for(let i=-5;i<=5;i++)box(fence,i*.108,1.069,0,.103,2.141,.121,i%2?0x866148:0x8f6b4a,'wood')
 for(let y of [.215,1.871])box(fence,0,y,.098,1.191,.115,.094,0x71503a)
 for(let z of [-14.373,-15.271])onSite(p,-143.414,z,(u,s)=>bin(u,s,z<-15?0x2d4532:0x252c2f,bank(-143.414,z)))
 const meter=group(-156.066,1.084,-15.213,-pi*.5,p)
 powerMeter(meter,0,1.698,3.296)
 // The fall ornaments are attached at the two porch lamps and fixed to
 // stakes in the grass. Keep them small enough to sit below the railing.
 for(let x of [-147.614,-144.36]){
  const g=group(x,3.082,-14.323,0,p)
  post(g,0,-.103,0,.057,.114,x<-146?0xd1b096:frost)
  for(let k=-2;k<=2;k++){
   const h=.66+range(-.104,.121)
   face(g,[[0,-.113,0],[k*.074,-h,.038],[k*.07+.082,-h+.117,.022]],x<-146?k%2?0x713932:0x292829:frost)
  }
 }
 for(let [x,z] of [[-148.582,-13.527],[-151.566,-13.112]]){
  const g=group(x,bank(x,z),z,0,p)
  post(g,0,.159,0,.013,.321,0x574e3f)
  post(g,0,.383,0,.18,.067,x<-150?frost:0xea6323).rotation.x=pi*.5
  for(let i of [-1,1])post(g,.069*i,.419,.043,.028,.022,coal).rotation.x=pi*.5
  box(g,0,.344,.046,.129,.03,.018,coal)
  box(g,0,.56,0,.047,.081,.043,0x41612b)
  decal(g,0,.192,.049,.371,.106,'HAPPY','#4d6a2b','#c1dc3e')
  pumpkin(g,.289,0,.277,.119)
 }
 for(let [x,z] of [[-150.465,-11.522],[-149.415,-12.705],[-150.051,-12.737]]){
  const y=bank(x,z)
  post(p,x,y+.324,z,.013,.635,frost)
  post(p,x,y+.643,z,.055,.059,frost)
 }
 gardenFringe(p,[-152.51,-14.361],[-148.284,-14.14],.19,.277,165,[0x654526,0x56662f,0x475e27],bank)
 // The birch splits low into three chalk-white stems. The outer limbs
 // lean across the approach but leave the lower half of each drive clear.
 const birch=group(-149.95,bank(-149.95,-10.169),-10.169,0,p)
 const leaves=[0x50622c,0x414f1f,0x738032,0x65732c,0x465724,0x597535,0x8c8433]
 function crown(x,y,z,w,h){
  const pt=birch.localToWorld(v(x,y,z))
  spray(pt.x,pt.y,pt.z,w,h,w*.874,pick(leaves))
 }
 for(let [ax,az,ht,radius] of [[-.283,.016,7.942,.113],[.064,-.139,9.539,.122],[.254,.127,7.434,.097]]){
  const point=y=>[ax*(.619+y)+.071*Math.sin(y*.793),y,az*(.722+y)+.076*Math.cos(y*1.492)]
  for(let j=0;j<12;j++){
   const h=ht*j/12,base=point(h),end=point(h+ht/12+.034)
   const rad=radius*(1.19-j*.066)
   beam(birch,base,end,rad,h<4.23?0xe3ddcc:h<6.013?0xcac0a8:0x817361)
   if(j<6)for(let k=0;k<7;k++){
    const y=h+range(.033,.569),[x,,z]=point(y),a=range(-1.58,1.58)
    box(birch,x+Math.sin(a)*rad,y,z+Math.cos(a)*rad,range(.024,.093),range(.012,.047),.026,pick([0x756251,0xb0a695,0x554b47])).rotation.y=a
   }
   if(j<4)continue
   const angle=j*2.4+az*11,dx=Math.cos(angle),dz=Math.sin(angle)
   const [x,y,z]=end,side=range(.745,1.791)
   const b=[x+dx*side,y+range(.084,.851),z+dz*side]
   beam(birch,base,b,rad*.367,h<4.45?0x989280:0x5e4e3f)
   crown(...b,range(.636,1.258),range(.97,1.77))
   for(let n=0;n<5;n++){
    const t=angle+n*1.778,d=range(.427,.981)
    const u=[b[0]+Math.cos(t)*d,b[1]+range(-1.181,.861),b[2]+Math.sin(t)*d]
    beam(birch,b,u,.012,0x696045)
    crown(...u,range(.341,.598),range(.414,.964))
   }
   if(j>=6)crown(x,y,z,1.356,1.792)
  }
 }
 gardenFringe(p,[-150.433,-10.227],[-149.552,-10.169],.23,.173,111,[0x656026,0x64752a,0x867336],bank)
 seed=save
}
