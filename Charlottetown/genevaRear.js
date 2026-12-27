// Street View source: Geneva rear court (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=Lo4WLtkxCVf1Nyu6McAGdA&heading=245&pitch=0&fov=100
// West side. The north wing on Walthen already reaches its rear wall
// at z = -12.542. The jogs of the south elevations are conspicuous from
// the parking court, as are the outdoor fan units and the two-level ramp.
{
 const snow=0xe7e7e3,slate=0x797575,rail=0x8e8169
 const elevation=(x0,x1,z,h,depth,step,roofSlope=.91)=>{
  let b=group((x0+x1)*.5,0,z,0,p),w=x1-x0
  house(b,w,depth,h,roofSlope,snow,true,slate,step)
  box(b,0,h-.071,.266,w+.559,.12,.46,0xe6e3da)
  for(let j=-w*.5;j<w*.5;j+=.33)box(b,j,h-.132,.253,.058,.043,.443,white)
  return b
 }
 elevation(-44.857,-25.341,-11.529,6.884,6.672,.636,.732)
 elevation(-53.273,-44.717,-9.465,6.926,13.613,.201,.862)
 elevation(-68.42,-53.077,-8.081,6.772,15.56,.19,.894)
 const rows=(z,pts,low,high)=>{
  for(let [x,n,mask=3] of pts){
   for(let j of [0,1]){
    if(!(mask&(1<<j)))continue
    let w=n===2?1.857:n===1?.882:.793,h=n?1.439:.586
    pane(p,x,(j?high:low)+(n?0:.336),z+.024,w,h,n||1,snow)
   }
  }
 }
 rows(-12.542,[[-24.947,1],[-21.224,2],[-17.721,1]],2.444,5.645)
 box(p,-17.816,7.907,-12.291,15.417,.212,.49,white)
 for(let x of [-23.213,-18.256,-14.953]){
  box(p,x,.276,-12.511,.932,.466,.091,0x9c9381)
  pane(p,x,.282,-12.482,.693,.296)
 }
 for(let x of [-23.875,-22.753])heatPump(p,x,.924,-12.52)
 for(let x of [-22.57,-19.282,-18.286])lightFixture(p,x,3.68,-12.465)
 for(let x of [-23.219,-23.023]){
  box(p,x,4.216,-12.378,.127,7.225,.139,0xebeae7)
  beam(p,[x,.604,-12.34],[x-.096,.384,-11.96],.063,0xe1dfdb)
 }
 rows(-11.529,[[-43.481,1,2],[-40.674,2],[-37.748,0],[-35.673,1],[-33.112,2],[-30.943,0],[-28.494,2,1],[-28.652,1,2]],2.278,5.504)
 // A shallow metal projection, including the undersoffit and eave trough.
 let canopy=group(-30.611,0,-11.492,0,p)
 box(canopy,0,4.146,.477,8.621,.181,1.145,0x928f7f,'roof').rotation.x=.279
 box(canopy,0,3.961,1.046,8.749,.166,.15,white)
 for(let i=0;i<26;i++)box(canopy,-4.179+i*.334,4.018,.517,.068,.089,1.053,snow).rotation.x=.206
 for(let [x,y,z] of [[-27.957,1.939,-11.401],[-28.68,4.982,-11.414],[-48.54,1.449,-9.351]]){
  box(p,x,y,z+.243,.742,.443,.57,0xd2cfc2)
  for(let k=0;k<10;k++)box(p,x-.273+k*.061,y,z+.533,.031,.359,.013,0x6e6d64)
  for(let k of [-1,1])beam(p,[x+.299*k,y-.173,z+.439],[x+.299*k,y-.633,z],.018,0x949589)
 }
 // Climbing vine in the inside corner. Red leaves remain along its base.
 for(let j=0;j<4;j++){
  let x=-26.069+range(-.437,.189),z=-11.421+range(.019,.198),prev=[x,.05,z]
  for(let k=0;k<21;k++){
   x+=range(-.08,.076);let y=.28+k*.321
   if(k>=15)x+=range(.004,.211)
   beam(p,prev,[x,y,z],.027,0x7d6040);prev=[x,y,z]
   const [u,w]=axis(p,x,z+.22)
   spray(u,y,w,range(.341,.637),.328,.334,pick(k<10?[0x7d462e,0x935529,0x663323,0x686531]:[0x4a6725,0x456223,0x6c8124,0x606b20]))
  }
 }
 for(let x=-38.729;x<-35.59;x+=.4)plant(p,x,-10.31,.694,range(1.54,2.224),pick([0x526421,0x82943c,0x7a6023]))
 for(let [a,b] of [[-33.661,-28.529],[-23.366,-21.511]]){
  gardenFringe(p,[a,-10.129],[b,-10.171],.525,.615,471,[0x758730,0x94a335,0xa3ab45])
  for(let x=a;x<b;x+=.586)plant(p,x,-10.533,.478,range(.625,.837),pick([0x75882c,0x9cac3d]))
 }
 rows(-9.465,[[-51.998,0,1],[-50.434,0,1],[-50.432,1,2],[-48.22,1,1],[-46.681,1,1],[-46.684,0,2]],2.052,5.319)
 rows(-8.081,[[-66.195,1],[-64.439,0],[-62.594,1],[-58.641,1],[-57.191,0,1],[-55.198,1,1]],1.959,5.354)
 for(let [x,z] of [[-51.611,-9.402],[-60.49,-8.012]]){
  heatPump(p,x,1.651,z)
  box(p,x+.597,2.04,z+.194,.069,2.606,.088,white)
  beam(p,[x+.376,1.44,z+.199],[x+.568,1.12,z+.199],.04,0xceccc9)
 }
 for(let [x,z] of [[-68.234,-8.02],[-53.089,-9.438],[-44.727,-11.462],[-25.718,-11.478]])box(p,x,3.549,z+.057,.114,6.499,.17,white)
 for(let [x,z] of [[-44.118,-11.403],[-42.956,-11.403]]){
  door(p,x,.715,z,0xedece5,true)
 }
 lightFixture(p,-43.495,2.595,-11.357)
 const deck=group(-43.405,0,-10.377,0,p)
 box(deck,0,.359,0,3.425,.701,2.273,rail,'wood')
 for(let j=0;j<4;j++){
  let y=.675-j*.166
  box(deck,1.155,y*.5,1.275+j*.285,1.078,y,.293,rail,'wood')
 }
 for(let x of [-.037,.595,1.731]){
  if(x<0)continue
  let d=.96
  for(let j=0;j<=3;j++){
   let y=1.604-.174*j
   box(deck,x,y*.5,1.103+d*j/3,.068,y,.061,iron)
  }
  if(d)for(let y of [1.097,1.599])beam(deck,[x,y,1.103],[x,y-.518,2.063],.034,iron)
 }
 plankGuard(deck,-.597,.734,1.111,1.877,0,rail)
 for(let z of [-8.017,-9.224]){
  for(let i=0;i<=6;i++){
   let h=.975+.682*i/6
   box(p,-51.193+1.055*i,h*.5,z,.096,h,.092,rail,'wood')
  }
  for(let y of [.258,.635,.969])beam(p,[-51.266,y,z],[-44.831,y+.693,z],y>.91?.047:.037,rail)
 }
 let incline=group(-48.015,.356,-8.609,0,p)
 incline.rotation.z=.108
 box(incline,0,-.051,0,6.482,.127,1.316,0x9e8d74,'wood')
 for(let j of [-1,1])box(incline,0,-.127,j*.579,6.47,.214,.136,rail,'wood')
 box(p,-44.121,.352,-8.631,1.601,.713,1.342,0xa29176,'wood')
 plankGuard(p,-44.112,.717,-7.984,1.538,0,rail)
 // INCLUDE genevaLot
}
