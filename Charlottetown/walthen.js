// Street View source: Walthen crossing (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=9dgT_i6smYppk4lsjxJsGw&heading=245&pitch=3&fov=90.75
// At Walthen the two ends of Gerald are offset by nearly thirty metres.
// The pavement has a pair of close crosswalks, one running between the two
// sides of Gerald and a zebra crossing over the wider north/south road.
const walthen=group(32.04,0,472.184,.0097)
{
 const p=walthen,save=seed
 seed=975300
 const tar=0xa79d96
 roadRun(p,-50.948,66.834,-3.754,6.071,tar,[false,false],.0346)
 drivewayPath(p,-50.854,-4.673,-3.765,1.342,[[-30.563,-26.913],[-21.161,-17.841]])
 drivewayPath(p,4.578,66.783,-3.765,1.337,[[31.359,33.671],[42.134,49.211],[59.361,64.441]])
 drivewayPath(p,-50.831,-34.661,6.074,1.442,[])
 drivewayPath(p,-24.505,26.119,6.073,1.426,[[-13.889,-9.047],[-1.817,3.001]])
 drivewayPath(p,37.531,66.786,6.073,1.422,[[49.726,54.701],[62.363,66.344]])
 // Very short radii at all three T junctions. The sidewalk extends
 // through each curve and the rolled kerb meets the branch pavement.
 function returnKerb(x,z,sg,direction,r=1.675,walk=1.362,inner=true){
  let pt=(i,rad,y)=>{
   let angle=i*pi/18
   return [x+sg*rad*Math.sin(angle),y,z+direction*(r-rad*Math.cos(angle))]
  }
  for(let i=0;i<9;i++){
   face(p,[pt(i,r,.12),pt(i,r-walk,.117),pt(i+1,r-walk,.117),pt(i+1,r,.12)],0xdbceb9,'cement')
   face(p,[pt(i,r,.012),pt(i,r,.12),pt(i+1,r,.12),pt(i+1,r,.012)],0xb9ab98,'cement')
   if(inner)face(p,[pt(i,r,.0352),pt(i+1,r,.0352),[x+r*sg,.0352,z]],tar,'road')
  }
 }
 returnKerb(-4.673,-3.756,1,-1,1.754,1.322)
 returnKerb(4.581,-3.756,-1,-1,1.771,1.312)
 apronLot(p,-2.929,2.859,-5.903,-3.742,tar,'road',.0348)
 for(let x of [-4.637,3.842])grate(p,x,-3.392,.277)
 returnKerb(-34.648,6.071,1,1,1.895)
 returnKerb(-24.50,6.071,-1,1,1.812)
 returnKerb(26.099,6.071,1,1,1.997)
 returnKerb(37.546,6.071,-1,1,1.874)
 crosswalk(p,-20.682,-3.311,5.636,10,false)
 for(let [u,v] of [[-28.317,1.612],[-31.73,6.201],[17.76,-2.654],[38.207,5.775],[-2.087,.741]])grate(p,u,v,.297)
 for(let i=0;i<35;i++){
  let c=[[range(-47.731,62.501),range(-3.72,5.97)]]
  for(let j=0;j<16;j++)c.push([c.at(-1)[0]+range(-.15,.665),T.MathUtils.clamp(c.at(-1)[1]+range(-.355,.462),-3.741,6.041)])
  pavedPath(p,c,range(.014,.039),0x584c4a,'plain',.0462)
 }
 powerRun(p,[[-45.176,-4.886,10.618,false,true],[-26.426,-4.918,10.643,true],[4.276,-5.353,10.727,null],[34.32,-5.54,10.74,true],[55.42,-5.498,10.657,true]],[5.715,6.211,6.624,9.607],.534)
 for(let u of [-45.176,-26.426,4.276,34.32,55.42]){
  let x=u+.26,z=u<0?-4.97:u<7?-5.353:-5.483
  beam(p,[u,10.016,z],[u,10.016,z-1.383],.052,0x5d574e)
  for(let w of [0,.553,1.202])post(p,u,10.172,z-w,.063,.237,0x363d43)
  beam(p,[u,9.468,z],[u,10.022,z-.845],.032,iron)
 }
 for(let [x,z,a,b] of [[4.276,-5.354,7.136,13.927],[-26.427,-4.939,-21.119,14.264],[34.32,-5.544,37.119,9.201]])serviceLine(p,[x,7.242,z],[a,5.834,b],.416,.023)
 // School-zone sign, visually separate yellow panel and speed plate.
 let school=group(-44.142,0,-4.679,pi*.5,p)
 post(school,0,1.445,0,.037,2.926,0x7c7d71)
 box(school,0,1.807,.031,.727,.974,.056,0x93958d)
 sign(school,0,1.805,.071,.703,.944,'#e3e1d4',(g,t)=>{
  t('MAXIMUM',.35,.127,.141,.657,'#262729')
  t('30',.35,.503,.577,.63,'#202126')
  t('km/h',.35,.817,.12,.439,'#232526')
 })
 face(school,[[-.442,2.316,.063],[.442,2.316,.063],[.442,2.802,.063],[0,3.148,.063],[-.442,2.802,.063]],0xc9ce3d)
 face(school,[[-.442,2.316,.055],[.442,2.316,.055],[.442,2.802,.055],[0,3.148,.055],[-.442,2.802,.055]],0x94958e)
 for(let i of [1,-1]){
  let x=i*.151
  post(school,x,2.786,.092,.083,.049,0x222677).rotation.x=pi/2
  beam(school,[x,2.762,.091],[x+.016,2.56,.091],.084,0x272830)
  for(let s of [1,-1])beam(school,[x,2.565,.092],[x+s*.102,2.37,.092],.032,0x272830)
  beam(school,[x-.111,2.528,.094],[x+.095,2.73,.094],.035,0x272830)
 }
 hydrant(p,37.936,7.886)
 // INCLUDE walthenWest
 // INCLUDE walthenEast
 // INCLUDE walthenNorth
 // INCLUDE walthenToSummer
 // INCLUDE walthenSouth
 seed=save
}
