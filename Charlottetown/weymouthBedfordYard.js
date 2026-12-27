// Street View source: Driveway at 184 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=IGe7d0fdy7zH0X6cDYbXww&heading=66&pitch=-6&fov=59.97
// Pavement rises to the concrete steps. The dark driveway and wall
// on the left appear behind the car in the view from the blue porch.
{
 const p=weymouth,save=seed
 seed=400173
 const edge=(x,z)=>{
  const front=13.127+.298*Math.cos((x+151.18)*3.072)
  const side=1-softstep(1.945,2.263,Math.abs(x+151.073))
  const lo=front-side*2.158
  return softstep(lo-.061,lo+.082,z)
 }
 const ground=(x,z)=>{
  const slope=.124+.117*softstep(9.487,14.786,z)+.007*Math.sin(x*1.357-z*.978)
  const seam=1-softstep(.696,.753,Math.abs(x+150.968))
  return slope-.048*seam
 }
 gardenSurface(p,-156.041,-145.969,9.478,15.049,(x,z)=>{
  const b=edge(x,z)
  return [ground(x,z),b*.91,.153+b*.386]
 },.139)
 for(let i=0;i<1704;i++){
  const x=range(-155.811,-146.055),z=range(10.846,14.92)
  if(edge(x,z)<.5||Math.abs(x+151)<.807)continue
  const a=range(.012,.047),b=a*range(.56,1.303),y=ground(x,z)+.009
  face(p,[[x,y,z-b],[x+a,y+.003,z],[x,y+.008,z+b],[x-a*.926,y,z-.014]],
   pick([0xbdb4a3,0x776757,0x8a827a,0x5d4a3a,0xb6b1a4,0x4f493c]))
 }
 for(let [x,z,w,h,c] of [[-153.513,13.949,.927,.653,0x344420],[-154.64,14.174,.716,.507,0x4a5929],
  [-155.051,13.716,.661,.415,0x495b2c],[-152.707,12.218,.513,.426,0x334824],
  [-146.956,13.731,.788,.613,0x415328],[-148.573,13.529,1.341,1.701,0x485632]]){
  clippedShrub(p,x,ground(x,z),z,w,h,w*.776,c,.691)
 }
 for(let [x,z,a] of [[-146.134,13.963,1.16],[-146.798,13.538,.958],[-155.629,13.767,1.229]]){
  const at=ground(x,z)
  gardenFringe(p,[x-.218,z-.138],[x+.217,z+.178],.296,a,485,[0x7a7847,0x4e562e,0x44532b,0x8d743e],ground)
  hostaClump(p,x,at,z,.591,a*.91,0x647337,0xa0a572,26)
  for(let k=0;k<26;k++){
   const u=x+range(-.297,.243),s=z+range(-.28,.245)
   const b=[u+range(-.178,.218),at+a*range(.886,1.419),s+range(-.176,.192)]
   beam(p,[u,at,s],b,.006,0x655e3f)
   post(p,...b,.018,range(.049,.145),pick([0x9c7557,0x8c6f52,0x755b41]))
  }
 }
 // Beside the driveway, only the lower half-hour marking on the sign
 // is distinct enough to read in the available close views.
 const mark=group(-146.551,0,9.876,pi-.337,p)
 box(mark,0,1.31,0,.059,2.541,.062,0x93978e)
 for(let i=0;i<42;i++)post(mark,0,.274+i*.043,.031,.012,.012,0x575d56).rotation.x=pi/2
 box(mark,0,2.371,.045,.317,.453,.026,0x828581)
 sign(mark,0,2.371,.06,.306,.442,'#e2e5de',(g,t)=>{
  g.strokeStyle='#202335';g.lineWidth=.009;g.beginPath();g.roundRect(.009,.008,.288,.425,.018);g.stroke()
  t('P',.153,.129,.171,.119,'#22242b')
  g.strokeStyle='#a32122';g.lineWidth=.021
  g.beginPath();g.arc(.153,.12,.094,0,tau);g.stroke()
  g.beginPath();g.moveTo(.083,.056);g.lineTo(.222,.186);g.stroke()
  g.fillStyle='#828486';g.fillRect(.075,.248,.156,.012)
  t('30 min',.15,.313,.061,.238,'#1e2128')
  t('→',.243,.385,.092,.093,'#20212a')
 })
 // The rear portion of the lane is lower where it meets the hatchback.
 const stripe=(x,z)=>.041+.054*(1-softstep(9.554,16.845,z))
 pathSlope(p,-144.681,9.498,-144.671,25.759,2.566,stripe,'road',0x736966,8)
 for(let i=0;i<421;i++){
  const x=range(-145.903,-143.457),z=range(9.549,24.882),d=range(.017,.058)
  patch(p,x,z,d,d*.686,pick([0xa79e91,0x716457,0x64584b,0x84817c]),'plain',stripe(x,z)+.027).rotateZ(i*.828)
 }
 const fence=group(-144.673,0,25.574,pi,p)
 for(let j=-9;j<=9;j++)box(fence,.138*j,.894,0,.13,1.796,.066,pick([0x856757,0x765c49,0x6e5543]),'wood')
 for(let x of [-1.282,1.282])box(fence,x,.933,.032,.133,1.842,.113,0x674d39)
 recordParcel(fence,0,0,2.69,.116,false,2)
 park(p,-144.678,21.114,pi-.016,0x576675,3)
 seed=save
}
