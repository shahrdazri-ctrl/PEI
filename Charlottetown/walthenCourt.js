// Street View source: Geneva Villa (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=3EtYZOmRZ3z74ykUqsNrbw&heading=65&pitch=1&fov=95.23
// Geneva Villa. The new wing is visible broadside from Hillcrest. Older
// views from Walthen have an earlier house on this plot. The shallow
// foundation windows, paired heat pumps and equipment lines are picked
// from the later side and oblique views of the courtyard.
{
 const snow=0xe9ebea,slate=0x858484
 const q=frontage(p,-110.41,18.206,15.211,28.057,7.946,.449,snow,false,slate,.761)
 // Shallow transverse roof above the taller white north elevation.
 const hill=group(-7.648,0,-14.034,-pi*.5,q)
 for(let [u,n] of [[-12.05,1],[-8.967,1],[-4.729,2],[-1.746,1],[1.923,1],[6.973,2],[11.937,1]]){
  u=-u
  let w=n===2?1.823:.814
  for(let y of [.526,3.193,6.176]){
   pane(hill,u,y,.073,w,y<1?.73:1.321,n)
   if(y>1&&y<4&&(u>0||u<-11)){
    const b=group(u+(n-1)*.444,y-.132,.224,0,hill)
    b.rotation.x=-.357
    box(b,0,-.208,.028,.767,.571,.064,0xd5d8d4)
    box(b,0,-.212,.072,.696,.513,.035,0x6b7877,'glass')
   }
  }
 }
 for(let x of [-10.233,-9.076,-2.923,1.17,8.741,9.868]){
  x=-x
  heatPump(hill,x,.985,.161)
  for(let y of [.549,.635])beam(hill,[x-.341,y,.119],[x-.328,y,.562],.026,0x969393)
 }
 for(let x of [-12.897,-6.37,-.225,5.638,10.387]){
  post(hill,x,4.25,.163,.039,7.265,0xd0d1c9)
  box(hill,x,7.573,.118,.191,.473,.229,0xe0e2e0)
 }
 for(let x of [-7.417,-2.419,.978,3.375,5.484,8.174])plant(p,-101.883,32.216+x,.561,.464,0x738444)
 // Wrap the corner with a window angled toward the driveway.
 const corner=group(-7.313,0,-.288,-.767,q)
 box(corner,0,4.31,.415,1.462,7.207,.285,snow,'side')
 box(corner,0,1.043,.41,1.411,1.078,.263,0xbda993,'brick')
 for(let y of [2.972,6.082])pane(corner,-.002,y,.655,.788,1.434)
 for(let [x,n] of [[-6.495,1],[-4.294,2],[-.317,1],[3.476,2],[5.744,1]]){
  for(let y of [3.228,6.069])pane(q,x,y,.103,n===1?.819:1.598,1.334,n)
 }
 const doors=group(.085,0,1.713,0,q)
 box(doors,0,1.145,-.79,6.376,.183,1.827,0xb7a68d,'wood')
 door(q,1.737,1.208,.145,0x916245,true)
 porchRoof(q,0,3.987,6.637,2.017,.668,slate)
 for(let x of [-3.114,-1.257,2.975])box(doors,x,2.376,0,.152,2.931,.163,0xc0b398,'wood')
 steps(doors,1.699,.049,1.236,1.711,6,.273,0x877260,0xa19178)
 apartmentRail(doors,-1.107,1.219,.059,3.969,0,0xa79c83)
 apartmentRail(doors,2.814,1.212,.059,.596,0,0xb39c7a)
 // The ramp turns back beside the parking spaces.
 const ramp=group(3.064,0,1.972,0,q)
 for(let i=0;i<2;i++){
  let x=1.683+i*1.441
  const h=t=>1.219-.582*(i+(i?1-t:t))
  face(ramp,[[x-.728,h(0),0],[x+.728,h(0),0],[x+.728,h(1),-10.421],[x-.728,h(1),-10.421]],0x927a5e,'wood')
  for(let k=0;k<=16;k++)for(let s of [-1,1]){
   let v=k/16
   box(ramp,x+s*.674,(h(v)+.981)*.5,-v*10.421,.079,h(v)+.981,.086,0xa79478,'wood')
  }
  for(let s of [-1,1])for(let y of [.356,1.013])beam(ramp,[x+s*.682,h(0)+y,0],[x+s*.682,h(1)+y,-10.421],.042,0xbbaa91)
 }
 box(ramp,.629,.598,0,1.118,1.202,1.229,0x8d806a,'wood')
 box(ramp,2.346,.319,-11.183,2.874,.639,1.569,0xb6a185,'wood')
 // Twin main-floor sash and central inset at the back of the court.
 const b=frontage(p,-126.126,32.134,16.531,11.726,7.633,1.021,snow,true,0x827871,.416)
 for(let [x,y,w,h] of [[-6.918,2.929,1.176,1.38],[-4.115,3.013,1.185,1.357],[-1.389,3.195,1.037,1.733],[.219,3.775,.788,.677],[3.712,3.074,.939,1.446],[6.031,3.141,.876,1.436],[-7.021,6.166,1.112,1.351],[-4.067,6.131,.969,1.476],[-1.433,6.16,1.381,1.424],[.028,6.428,.673,.682],[2.114,6.124,.988,1.514],[5.002,6.102,.973,1.422]]){
  pane(b,x,y,.107,w,h)
 }
 for(let x of [-4.135,-1.513,3.716,6.093])pane(b,x,.394,.082,.962,.395)
 heatPump(b,-4.147,2.571,.18)
 box(b,2.009,.224,.132,4.326,.111,.414,0x747475)
 for(let x of [1.667,4.161])box(b,x,.425,.104,.754,.778,.161,snow)
 // A curved timber sign, inset oval landscape and end scrolls.
 let name=group(0,5.111,.143,0,b)
 box(name,0,-.064,0,2.427,.519,.105,0x442636)
 post(name,0,.25,0,.579,.131,0x402a39).rotation.x=pi*.5
 sign(name,0,.21,.078,2.591,1.204,'rgba(0,0,0,0)',(g,t)=>{
  function oval(x,y,w,h,col){
   g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fillStyle=col;g.fill()
  }
  for(let side of [-1,1]){
   oval(1.295+side*.638,.48,.343,.186,'#442a32')
   oval(1.295+side*.639,.479,.292,.139,'#b6945c')
  }
  g.fillStyle='#492930';g.fillRect(.033,.561,2.498,.566)
  g.fillStyle='#e3dbce';g.fillRect(.104,.594,2.38,.469)
  t('Geneva Villa',1.281,.85,.347,2.241,'#582535','italic bold')
  oval(1.287,.372,.548,.351,'#352d2b')
  oval(1.287,.362,.511,.315,'#c19c5a')
  oval(1.287,.364,.463,.276,'#94a49e')
  oval(1.29,.433,.432,.174,'#53623c')
  oval(1.266,.512,.326,.085,'#7d9765')
  for(let x of [.95,1.036,1.341,1.408,1.526])oval(x,.354,.035,.097,'#484930')
 })
 apronLot(p,-133.119,-117.393,13.573,32.124,0xb7aca2,'lot')
 apronLot(p,-129.796,-123.364,7.374,14.318,0xb9ac9f,'lot',.0214)
 face(p,[[-131.485,.021,7.343],[-129.783,.021,7.343],[-129.783,.021,14.112],[-131.781,.021,13.716]],0xb5aba1,'lot')
 apronLot(p,-106.48,-100.329,7.472,16.843,0xac9d90,'lot')
 park(p,-102.327,11.744,.039,0xe8e6de,0)
 park(p,-120.93,15.449,1.54,0xe5e7e6,0)
 park(p,-120.898,29.671,-.036,0xa52b2b,1)
 stallRow(p,-120.277,14.751,5,2.719,5.537,-pi*.5,0xd0a839)
 for(let z of [12.662,14.738])patch(p,-104.718,z,.089,4.296,0xc2a24c,'plain',.048)
 borderPath(p,-114.537,7.533,-112.117,14.686,1.089,0xaaa090)
 for(let [x,z,r] of [[-113.691,9.247,1.695],[-116.552,11.147,1.816],[-112.226,13.942,1.734],[-107.977,11.308,1.94],[-100.515,15.499,1.448]]){
  let a=group(x,.037,z,0,p)
  for(let i=0;i<11;i++){
   let v=i*pi*2/11,w=(i+1)*pi*2/11
   face(a,[[0,0,0],[r*Math.sin(v),0,r*1.04*Math.cos(v)],[r*Math.sin(w),0,r*1.04*Math.cos(w)]],0x614536,'lot')
  }
  for(let j=0;j<6;j++){
   const v=j*pi/3
   plant(p,x+Math.cos(v)*r*.646,z+Math.sin(v)*r*.731,.47,.494,pick([0x798837,0x8d9449,0x586e38]))
  }
 }
 grove(p,[[-113.51,9.397,12.217,2.889,0x47532b],[-117.237,14.011,8.433,2.156,0x843d2c],[-121.316,9.496,3.711,.834,0x9bb632],[-100.194,16.371,5.789,1.346,0x4a6e29],[-99.187,31.555,7.757,2.173,0x5b782e],[-99.951,39.179,4.392,.998,0x839b45]])
 gardenFringe(p,[-110.138,8.944],[-107.313,8.785],.55,.691,496,[0x667739,0x758a4a,0x516234])
 for(let [x,z] of [[-114.813,10.611],[-119.133,11.713],[-117.61,13.138],[-113.041,12.832]]){
  gardenFringe(p,[x-.712,z-.381],[x+.772,z+.318],.474,.67,544,[0x718039,0x949442,0xc4ad44,0x5d712b])
 }
 for(let j=0;j<4;j++)plant(p,-117.452-j*.866,11.67+j*1.703,.765,1.137,0x728437)
 let skeleton=group(-116.227,0,9.968,0,p)
 beam(skeleton,[0,0,0],[.036,5.848,.211],.147,0x84796a)
 for(let i=0;i<17;i++){
  let origin=[.027,3.07+i*.124,.114],tip=[1.074*Math.sin(i*2.41),range(5.564,7.441),1.247*Math.cos(i*2.41)]
  beam(skeleton,origin,tip,.037,0x756f65)
  for(let j=0;j<4;j++)beam(skeleton,tip,[tip[0]+range(-.83,.812),tip[1]+range(.469,1.472),tip[2]+range(-.758,.826)],.009,0x5e564e)
 }
 let pole=group(-118.429,0,20.509,-pi*.5,p)
 utility(pole,0,-.001,9.016,true)
 serviceLine(p,[-119.12,6.451,-5.213],[-118.434,7.087,20.51],.39,.016)
 // INCLUDE walthenBalcony
}
