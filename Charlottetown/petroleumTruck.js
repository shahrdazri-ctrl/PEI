// Street View source: Island Petroleum tanker (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=qyn4qoS5uuc3aoBGa-eWHA&heading=170&pitch=-1&fov=100
// Local axes run across the cab and out through the grille. The Google
// car and this tanker passed each other. The comparison scene represents
// the side view with the truck drawn up at the west edge of the street.
{
 const truck=group(-98.491,.032,-.121,-pi*.5+.018,p)
 recordParcel(truck,0,-.052,2.429,9.302,false,1)
 const teal=0x247663,shadow=0x114740,black=0x242222,silver=0xb9b8ae,alloy=0x93968e,chrome=0xdbd9cd,coal=0x353435
 const tank=group(0,2.349,-1.582,0,truck)
 const oval=new T.SphereGeometry(1,28,12)
 function capsule(wall,x,y,z,w,h,d,c,m='paint'){return part(wall,oval,x,y,z,w,h,d,c,m)}
 const polished=new T.CylinderGeometry(1,1,1,40,1,true)
 function band(r,h,z,len,col){
  part(tank,polished,0,0,z,r,len,h,col,'sheet').rotation.x=pi*.5
 }
 band(1.177,1.044,0,5.728,0xd0d1ca)
 for(let sign of [-1,1]){
  capsule(tank,0,0,2.842*sign,1.172,1.04,.179,0xbcbeba,'sheet')
  band(1.181,1.055,2.827*sign,.063,alloy)
 }
 for(let z of [-1.798,-.022,1.732]){
  band(1.182,1.049,z,.031,0xc0c1bc)
  const a=group(0,1.062,z,0,tank)
  post(a,0,.056,0,.332,.184,alloy,'sheet')
  post(a,0,.145,0,.371,.068,silver,'sheet')
  box(a,0,.189,.093,.404,.037,.047,black)
 }
 const span=3.932
 for(let k of [0,1]){
  let s=k?-1:1,a=pi*.5+k*pi
  for(let [rad,ht,ang,b,c] of [[1.186,1.058,.399,.498,white],[1.191,1.065,.349,.497,0x255f4f]]){
   const stripe=new T.CylinderGeometry(1,1,1,16,1,true,a-ang,ang*2)
   part(tank,stripe,0,0,b,rad,4.687,ht,c,'paint').rotation.x=pi*.5
  }
  // Lettering sits parallel to the tank axis on the slightly proud band.
  const side=group(s*1.194,0,0,s*pi*.5,tank)
  sign(side,-s*1.109,0,.009,3.164,.391,'rgba(0,0,0,0)',(g,t)=>{
   g.fillStyle='#fbf6e9';g.font='.382px "Liberation Serif", serif';g.textAlign='center';g.textBaseline='middle';g.fillText('Island Petroleum',1.579,.204,3.097)
  })
  sign(side,s*1.246,.005,.016,1.083,.914,'rgba(0,0,0,0)',(g,t)=>{
   for(let [w,d,c] of [[.537,.454,'#243435'],[.52,.427,'#f2ede1'],[.501,.405,'#193d34'],[.477,.389,'#edb459']]){
    g.fillStyle=c;g.beginPath();g.ellipse(.541,.457,w,d,0,0,tau);g.fill()
   }
   g.fillStyle='#213837';g.font='bold 0.66px "Liberation Serif", serif';g.textAlign='center';g.textBaseline='middle';g.fillText('IP',.543,.49,.797)
  })
  decal(side,s*2.325,.002,.007,.748,.145,'FLAMMABLE','#c8c7bd','#1c523f')
  box(tank,s*.684,.9,0,.065,.082,5.457,silver,'sheet')
  for(let z of [-2.116,-.948,.361,1.897])box(tank,s*.661,.799,z,.092,.197,.093,alloy,'sheet')
 }
 box(truck,0,.822,-.099,1.078,.41,8.469,0x262626)
 box(truck,0,1.119,-1.094,1.697,.327,6.914,0x2c2c29)
 shade(truck,0,0,4.162,13.762)
 shade(truck,0,-.415,3.804,11.033)
 const tread=new T.CylinderGeometry(1,1,1,26)
 const hoop=new T.TorusGeometry(1,.068,6,26)
 function wheel(x,z,s,dual){
  const t=group(s*x,.511,z,0,truck)
  const puck=(u,w,r,c,m)=>{part(t,tread,u*s,0,0,r,w,r,c,m).rotation.z=pi*.5}
  puck(0,.304,.511,black)
  if(dual)puck(-.342,.297,.514,black)
  for(let u of [.15,.037,-.117])puck(u,.013,.515,0x2e2c2a)
  for(let [u,w,r,c] of [[.146,.04,.439,0x2e2d2b],[.151,.043,.361,black],[.157,.066,.287,alloy],[.191,.019,.241,0x696860],[.185,.052,.151,silver],[.215,.096,.113,alloy],[.262,.023,.077,chrome]])puck(u,w,r,c,'sheet')
  part(t,hoop,.182*s,0,0,.274,.274,.274,chrome,'sheet').rotation.y=pi*.5
  for(let j=0;j<10;j++){
   let a=j*pi*.2,b=a+.124
   post(t,.203*s,Math.sin(a)*.194,Math.cos(a)*.194,.036,.018,coal).rotation.z=pi*.5
   post(t,.229*s,Math.sin(b)*.138,Math.cos(b)*.138,.017,.043,chrome).rotation.z=pi*.5
  }
  shade(truck,x*s,z,1.229,1.641)
 }
 for(let z of [-3.157,-1.944,3.444])for(let s of [-1,1])wheel(.974,z,s,z<0)
 for(let s of [-1,1]){
  // Mud guards, spare pipe, tool locker and reflective strip.
  let f=group(1.079*s,.85,-2.514,s*pi*.5,truck)
  box(f,0,.257,-.201,2.643,.103,.754,alloy,'sheet')
  for(let i=0;i<6;i++)box(f,-1.018+i*.406,.313,-.203,.036,.061,.752,0x393b35)
  for(let j of [-1,1]){
   box(f,1.397*j,.145,-.192,.158,.322,.731,alloy,'sheet').rotation.z=j*.553
   box(f,1.464*j,-.272,-.191,.055,.672,.692,black)
   box(f,1.496*j,-.494,-.199,.037,.064,.668,0x969690)
  }
  let locker=group(.902*s,.838,.095,s*pi*.5,truck)
  box(locker,0,0,0,2.119,.861,.532,silver,'sheet')
  box(locker,0,0,.274,1.945,.716,.021,0x8d8f8c,'sheet')
  for(let j of [-1,1]){
   box(locker,j*.475,-.009,.296,.917,.652,.042,0xadaea5,'sheet')
   box(locker,j*.144,.019,.318,.112,.143,.03,iron)
   box(locker,j*.144,.019,.337,.079,.092,.025,silver)
  }
  box(locker,0,-.392,.363,2.141,.099,.159,0x858177,'sheet')
  beam(truck,[s*1.061,1.281,-3.51],[s*1.061,1.281,1.025],.058,alloy)
  for(let u of [-1.508,-.719,.012,.737])box(truck,1.121*s,1.403,u,.024,.046,.421,u<0?white:0xb6271c)
 }
 function hazard(p,x,y,z){
  sign(p,x,y,z,.422,.422,'rgba(0,0,0,0)',(g,t)=>{
   for(let [r,c] of [[.209,'#a13028'],[.187,'#e8e2d5'],[.162,'#ab352c']]){
    g.fillStyle=c;g.beginPath();g.moveTo(.212,.212-r);g.lineTo(.212+r,.212);g.lineTo(.212,.212+r);g.lineTo(.212-r,.212);g.closePath();g.fill()
   }
   g.fillStyle='#eee8d9';g.fillRect(.08,.175,.263,.076)
   t('1202',.212,.214,.074,.206,'#312d2a');t('3',.212,.325,.05,.097)
  })
 }
 const rear=group(0,0,-4.585,pi,truck)
 box(rear,0,.719,.02,2.417,.233,.108,alloy,'sheet')
 box(rear,0,1.094,-.214,2.162,.381,.491,coal)
 for(let s of [-1,1]){
  box(rear,s*1.035,1.525,-.369,.279,.729,.932,0x797770,'sheet')
  for(let k=0;k<3;k++)post(rear,s*(.658+k*.177),1.036,.054,.079,.029,k===1?0xc08e38:0x922a21).rotation.x=pi*.5
 }
 for(let u of [-.863,-.461])post(rear,u,2.251,.089,.03,2.634,silver,'sheet')
 for(let j=0;j<9;j++)box(rear,-.661,1.175+j*.294,.089,.422,.048,.071,silver,'sheet')
 for(let j=0;j<3;j++){
  post(rear,-.209+j*.239,1.347,.017,.103,.143,alloy,'sheet').rotation.x=pi*.5
  post(rear,-.209+j*.239,1.347,.103,.081,.098,0x423d37).rotation.x=pi*.5
 }
 hazard(rear,.438,2.244,.056)
 hazard(group(1.232,0,-.447,pi*.5,truck),0,.871,0)
 // INCLUDE petroleumCab
}
