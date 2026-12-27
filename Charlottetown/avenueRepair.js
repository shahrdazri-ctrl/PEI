// Street View source: Roof repairs (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=zg4SFkJONGAzSchj5lvy7A&heading=103&pitch=4&fov=83.68
// University at the north side of Gerald. A narrow shop is being re-roofed
// in this pass. The origin here and in roofCrew.js is the face of the shop.
{
 const save=seed
 seed=3718017
 const q=group(-153.47,0,12.61,pi,p)
 const cream=0xf0e9da,blue=0x426182,w=6.49,d=17.553
 walls(q,w,d,4.817,cream,1.47)
 box(q,0,.723,-d*.5,w+.037,1.463,d+.06,blue,'cement')
 box(q,-.43,.725,.062,1.221,1.444,.062,0xae7b5e,'cement')
 gable(q,w,d,4.817,1.107,cream,0x606065)
 // The fascia is off in places. A strip of bright blue underlayment
 // comes through along the east side of the ridge.
 const pitch=Math.atan2(1.107,w*.5)
 for(let side of [-1,1]){
  const f=group(w*side*.25,5.398,-2.785,0,q)
  f.rotation.z=-side*pitch
  for(let j=0;j<4;j++){
   let x=range(-.021,.029)
   box(f,x,.112,-2.376+1.527*j,3.484,.042,1.511,j===1?0xa26a37:0xc39762,'wood')
  }
  box(f,.855*side,.146,1.994,1.723,.018,1.839,0x48618d)
 }
 box(q,.007,5.531,.104,.34,.559,.089,0xb7b192)
 for(let i=-3;i<=3;i++)box(q,.005,5.536+i*.06,.168,.296,.038,.081,0x595749).rotation.x=.224
 box(q,.012,5.825,.382,.158,1.218,.107,0xb09371,'wood')
 for(let [u,b,y,h,n] of [[-1.917,1.647,3.029,1.611,2],[1.871,1.409,3.162,1.328,1]]){
  pane(q,u,y,.122,b,h,n)
  box(q,u,y+h/2+.161,.162,b+.273,.093,.155,0xccc8b4)
  sign(q,u,3.131,.25,b+.022,.295,'#f4f1e8',(g,t)=>t('Opening Soon',b*.501,.166,.224,b-.052,'#b9595a'))
 }
 door(q,-.519,1.576,.141,0xf0ede5,true)
 box(q,-.519,2.074,.313,.681,.684,.063,0xe3e1d8)
 for(let x of [-.668,-.371])box(q,x,2.076,.363,.257,.554,.063,0xf0ece0)
 for(let side of [-1,1]){
  let f=group(side*w*.5,0,-d*.5,side*pi*.5,q)
  for(let u of (side===1?[-3.116,2.762,6.163]:[-3.236,.51]))pane(f,u,2.837,.077,.891,1.738)
  if(side===1){
   meterRail(f,4.527,2.278,2,4.342)
   serviceLine(f,[4.532,4.341,.101],[8.967,6.021,1.434],.372)
  }else{
   // Looking down the gravel drive from the north.
   box(f,6.821,3.909,.081,3.214,.98,.04,0x332b29)
   sign(f,6.821,3.913,.113,3.164,.936,'#211e21',(g,t)=>{
    g.font='italic .52px Georgia';g.fillStyle='#e5e3d9';g.textAlign='center';g.fillText('Bombshell',1.606,.506,2.631)
    t('A E S T H E T I C    L O U N G E',1.594,.634,.102,2.421,'#e7dcd1')
    t('Opening Soon',1.689,.833,.128,1.526,'#ae4344','italic')
   })
  }
 }
 for(let dz of [-2.476,-1.953]){
  beam(q,[-5.584,.577,dz],[-3.14,5.244,dz],.047,0xc4b8a1)
  beam(q,[-5.522,.581,dz],[-3.081,5.251,dz],.032,0x8a8878)
 }
 for(let j=1;j<=18;j++){
  let h=j*.248
  beam(q,[-5.579+h*.524,h+.579,-2.476],[-5.579+h*.524,h+.579,-1.953],.028,j%3?0xd1ccbe:iron)
 }
 const surface=(x,z)=>{
  let a=T.MathUtils.smoothstep(z,11.13,14.833),b=1-T.MathUtils.smoothstep(z,33.001,40.282)
  let track=-145.532-(z-10.9)*.035
  let gravel=T.MathUtils.smoothstep(2.566-Math.abs(x-track),0,1.435)
  let lot=T.MathUtils.smoothstep(z,25.336,29.651)*T.MathUtils.smoothstep(x,-162.731,-154.975)
  let path=T.MathUtils.smoothstep(1.576-Math.abs(x+153.015+(z-12.582)*.18),.82,1.254)
  const bank=.852*T.MathUtils.smoothstep(z,11.057,12.651)*T.MathUtils.smoothstep(x,-160.191,-156.106)*T.MathUtils.smoothstep(-x,144.511,150.521)*T.MathUtils.smoothstep(-z,-22.644,-14.234)
  return [.052+a*b*.352+bank,Math.max(gravel,lot,path*.765),0,.251]
 }
 gardenSurface(p,-164.382,-129.426,11.028,36.928,surface)
 for(let x of [-146.153,-144.436])pathSlope(p,x,11.04,x-.788,32.111,.439,(u,z)=>surface(u,z)[0]+.006,'washed',0xb9ad93,23)
 gardenFringe(p,[-154.518,11.896],[-154.005,12.522],.193,.573,222,[0x57712c,0x867d28,0x687834],(x,z)=>surface(x,z)[0])
 for(let i=0;i<7;i++){
  const X=range(-3.593,-.444),Z=range(.285,1.121)
  let wood=box(q,X,surface(-153.47-X,12.61-Z)[0]+.049,Z,range(.139,.918),.032,.062,0xdbceac,'wood')
  wood.rotation.order='YXZ';wood.rotation.x=.606;wood.rotation.y=range(-.108,.156)
 }
 const stump=group(-159.24,.072,15.787,0,p)
 beam(stump,[0,0,0],[.599,7.028,.071],.231,0x817863)
 beam(stump,[.453,5.72,.084],[.118,6.641,.379],.166,0x786855)
 for(let i=0;i<6;i++)beam(stump,[.61,6.937,.116],[.603+range(-.221,.134),range(7.062,7.681),range(-.137,.147)],.063,0x9b8d73)
 grove(p,[[-161.223,18.13,4.491,1.878,0x596727],[-160.463,22.61,6.911,2.146,0x58692d],[-143.874,36.914,11.134,3.047,0x526b28],[-156.007,38.117,8.494,2.931,0x384b2a],[-161.475,35.468,5.982,2.881,0x55572d]])
 privacyPanels(p,-140.836,35.23,0,10.594,1.974,0x918575)
 let lot=group(0,.401,0,0,p)
 park(lot,-150.553,31.619,1.642,0xbc3833,1)
 park(lot,-141.998,33.216,-3.109,0x2f373a,2)
 park(lot,-154.196,33.692,1.553,0xf1ece0,4)
 // INCLUDE avenueRow
 seed=save
}
