// Street View source: Star porch (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=F-n_ptq7ehgK3yt-EceJPw&heading=221&pitch=8&fov=100
// Narrow clapboard house with forest-green trim. A white rail, two
// chairs and a dark star sit beneath the shallow front veranda.
{
 const a=group(-349.368,0,1.275,0,p)
 const siding=0xd8c7b1,trim=0x375441,light=0xeee8e0,roofing=0x736c61
 let w=6.112,d=13.376
 walls(a,w,d,6.336,siding,.265)
 gable(a,w,d,6.352,3.118,siding,roofing)
 let facade=group(0,0,.094,0,a)
 for(let s of [-1,1]){
  beam(facade,[0,9.556,.299],[s*3.202,6.335,.293],.137,trim)
  box(facade,s*2.977,3.232,.015,.136,6.304,.113,trim)
  let x=s>0?1.951:-.907,wide=s>0?.851:1.142
  pane(facade,x,5.045,.061,wide,1.788,1,trim,true)
  box(facade,x,5.056,.179,wide,.059,.047,light)
  box(facade,x,4.223,.194,wide,.081,.048,0x96836c)
  let wall=group(s*3.062,0,-d/2,s*pi*.5,a)
  if(s<0){
   pane(wall,3.424,2.236,.06,1.043,1.277,1,trim)
   pane(wall,-2.646,4.969,.053,.792,1.488,1,trim)
   heatPump(wall,-2.392,.732)
   powerMeter(wall,5.41,1.713,6.204)
  }else{
   pane(wall,1.124,5.031,.048,1.021,1.51,1,trim)
   pane(wall,2.454,2.148,.067,.981,1.344,1,trim)
  }
 }
 pane(facade,.018,7.667,.071,.738,1.291,1,trim,true)
 porchRoof(facade,0,3.625,6.593,1.773,.886,roofing)
 box(facade,0,3.508,1.794,6.531,.188,.163,trim)
 box(facade,0,.413,.802,6.148,.384,1.715,0x8f8271,'wood')
 box(facade,-3.022,2.041,1.566,.153,3.182,.157,light)
 box(facade,-2.217,2.053,1.531,.156,3.056,.153,trim)
 const porch=group(1.975,0,1.575,0,facade)
 box(porch,0,1.951,-.738,2.293,3.029,1.533,siding,'side')
 pane(porch,.043,2.048,.095,.964,2.043,1,trim)
 box(porch,.044,2.113,.196,.042,2.009,.031,light)
 box(porch,.044,2.071,.2,.911,.057,.03,light)
 door(group(-1.148,0,-.744,-pi*.5,porch),.049,.648,.058,trim)
 box(porch,-1.131,1.959,.063,.135,3.09,.155,light)
 pane(facade,-.968,2.212,.056,1.164,1.916,1,trim)
 starMedallion(facade,.48,2.236,.167,.411,0x39291e)
 for(let x of [-1.598,.101])porchSeat(facade,x,.873,.957,0x756e62,0xb5ad9f)
 box(facade,-2.453,1.823,.153,.375,.199,.136,0x776e5d)
 apartmentRail(facade,-1.092,.612,1.683,3.721,0,light)
 steps(group(-3.035,0,.811,-pi*.5,facade),0,.036,.581,1.389,4,.258,light,0x867b71)
 drain(facade,-3.077,3.501)
 drain(group(-3.157,0,-1.302,-pi*.5,facade),.568,6.364)
 for(let j=0;j<=10;j++){
  let x=-3.211+j*.591
  plant(a,x,2.326,.593,range(.624,.962),j%3?0x708830:0x8b942d)
  fountainGrass(a,x,2.469,.945,.784,[0x688522,0x688a27,0x4c7029,0xb6b64a],134)
 }
 floweringBorder(a,[[2.243,2.09],[3.012,1.768]],.978,.577,0x63702a,[0xdfd4b8,0xe3dbbd,0xd0b293])
 apronLot(p,-361.29,-352.536,-7.977,5.345,0xbba799,'road')
 const garage=frontage(p,-358.601,-6.871,3.596,6.247,2.778,1.024,0xdfded2,false,0x414343)
 serviceBay(garage,0,.049,.053,2.942,2.429,0xceccc4,0)
 box(garage,0,2.67,.139,3.558,.175,.159,0x2f302d)
 for(let k of [-1,1]){
  box(garage,k*1.657,1.361,.083,.167,2.722,.178,0x2e3032)
  beam(garage,[k*1.599,2.151,.189],[k*1.243,2.649,.189],.052,iron)
  lightFixture(garage,k*1.617,2.012,.155)
 }
 privacyPanels(p,-356.889,-6.82,.015,4.444,1.921,0xbf986b)
 container(p,-361.169,-5.793,0x33393c)
 gardenFringe(p,[-356.485,-6.611],[-353.319,-6.493],.312,.618,139,[0x7a8128,0x958446,0x637422])
 plant(p,-362.579,-.738,1.684,2.66,0x406221)
 clippedHedge(p,-361.864,-6.517,-361.91,2.691,1.719,.778,0x3f5d22)
 grove(p,[[-362.367,-9.846,12.831,5.251,0x516a2b],[-347.896,-16.124,8.738,3.729,0x664722]])
 // The two guys land forward of the hedge, one on either side of the walk.
 let pole=[-359.305,5.163]
 for(let [x,z,h] of [[-362.032,5.164,9.371],[-361.94,3.932,9.796]]){
  beam(p,[x,.021,z],[pole[0],h,pole[1]],.015,0xa39886)
  beam(p,[x,.033,z],[x+(pole[0]-x)*.236,.236*h,z+(pole[1]-z)*.236],.046,0xe3a039)
 }
 for(let s of [-1,1]){
  const t=group(-359.31,.011,5.314,s*1.378,p)
  permitSign(t,0,.159,-s*1.001,true)
  for(let j=0;j<3;j++)box(t,.011,.498+j*.376,.163,.054,.178,.053,0xb13025)
 }
 for(let i=0;i<6;i++){
  let x=-360.934+i*.402,z=5.758+range(-.11,.08),r=range(.169,.31),c=i===5?0x4789cf:pick([0xb9b9ac,0xd2d0cc,0x938f87])
  part(p,new T.IcosahedronGeometry(1,1),x,r*.862,z,.246,r*.823,.255,c).rotation.z=range(-.424,.618)
  part(p,new T.IcosahedronGeometry(1,0),x+.045,r*1.786,z,.084,.087,.075,c)
 }
 box(p,-361.531,.096,5.813,.792,.079,.244,0xb39677,'wood').rotation.y=.837
}
