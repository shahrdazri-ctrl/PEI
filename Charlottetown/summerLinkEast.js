// Street View source: Upper Prince crossing (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=DRi6fuGYUah1JXARZNEKWQ&heading=69&pitch=-2&fov=91.88
// The narrow unmarked continuation between Upper Prince and Walthen.
// +X follows the photos eastward. The centreline sits about two metres
// south of the wider block to the west, shifting slightly at the junction.
function summerDriveLevel(x){return .036-.114*(x+132.791)}
{
 const p=summer,save=seed
 seed=8823954
 // Follow the line of white pickets down to the side drive. Both
 // asphalt edges shift together so the road keeps its usable width.
 const offset=t=>-1.047*(1-softstep(157.648,175.006,t))
 roadRun(p,152.172,216.244,-.531,4.492,0xc1b7ae,[true,true],.0377,(t,l,r)=>[l+offset(t),r+offset(t)])
 face(p,[[150.015,.038,-2.956],[150.133,.038,4.141],[157.013,.038,3.431],[157.715,.038,-1.584]],0xc3b9ac,'road')
 face(p,[[211.812,.038,4.51],[216.588,.038,5.794],[216.63,.038,-1.691],[211.495,.038,-.551]],0xaaa39e,'road')
 for(let i=0;i<13;i++){
  let c=[[range(154.412,211.867),range(.418,3.723)]]
  for(let i=0;i<21;i++)c.push([c.at(-1)[0]+range(-.182,.381),T.MathUtils.clamp(c.at(-1)[1]+range(-.189,.249),-.455,4.286)])
  pavedPath(p,c.map(([t,z])=>[t,z+offset(t)]),.022,0x61564a,'plain',.044)
 }
 for(let [x,z] of [[213.383,2.527],[216.177,4.827]]){
  let d=x>215?2.337:2.476
  patch(p,x,z,.394,d,0xece7d9,'plain',.052)
 }
 cornerStop(p,214.684,5.378,-pi*.5)
 signPost(p,214.697,5.391,-pi*.5,'SUMMER','WALTHEN')
 powerRun(p,[[154.778,-7.619,10.627,null],[181.916,4.738,9.254,true],[213.47,6.793,10.379,null]],[6.123,8.624],.428)
 for(let j of [-1,1])beam(p,[181.896,7.69+j*.252,4.767],[183.24+j*.193,.017,5.417],.016,0x827553)
 beam(p,[182.821,2.497,5.173],[183.138,.106,5.418],.046,0xe1c580)
 serviceLine(p,[181.887,6.706,4.755],[167.263,5.584,8.964],.389,.021)
 // From Summer looking into the blue house driveway. There is room
 // to pull in on the gate side of the silver sedan. Carry asphalt to
 // both fences, continuing the grade under the parked tyres.
 {
  const q=upperPrince,x0=-132.791,x1=-139.059
  const corners=[[x0,26.491],[x0,32.463],[x1,32.534],[x1,26.691]]
  const top=corners.map(([x,z])=>[x,summerDriveLevel(x),z])
  face(q,top,0xb5aba2,'lot')
  for(let i of [1,2,3]){
   const a=top[i],b=top[(i+1)%4]
   face(q,[a,b,[b[0],.012,b[2]],[a[0],.012,a[2]]],0x706453,'lot')
  }
  // Use the same plane as the wheel contact surface for the wings
  // of the dropped lip at the two pavement edges.
  for(let a of [26.218,32.093]){
   const u=a<30?26.71:32.507
   face(q,[[-132.47,.0393,u],[-134.166,summerDriveLevel(-134.166)-.002,u],[-134.169,summerDriveLevel(-134.169)-.002,a+.231],[-132.47,.0393,a+.231]],0xafa497,'lot')
  }
  const car=park(q,-136.194,29.765,pi*.5-.013,0x627381,0)
  car.position.y=summerDriveLevel(car.position.x)+.001
  car.rotation.order='ZXY'
  car.rotation.z=-Math.atan(.114)
  walkLot(q,-139.064,-132.56,26.48,32.452)
 }
 // Keep the pre-survey seed for the neighboring cedar enclosure.
 seed=2994503179
 // Newly installed cedar fence alongside the garage.
 privacyPanels(p,195.798,5.837,pi,15.339,1.821,0xc1945e)
 // summerSide fits the individual boards along the inclined driveway.
 for(let i=0;i<33;i++)r()
 privacyPanels(p,195.912,5.899,-pi*.5,17.131,1.821,0xb8905f)
 privacyPanels(p,180.223,22.926,0,15.689,1.884,0xc09768)
 let shed=frontage(p,192.131,7.742,6.238,5.407,3.432,1.424,0x555e69,true,0x767069,.106)
 pane(shed,-.029,2.103,.099,1.611,.794,3,0xe7e5d9,true)
 const end=group(3.161,0,-2.716,pi*.5,shed)
 serviceBay(end,.596,.082,.111,2.556,2.456,white,4)
 door(end,-1.216,.123,.126,0xe9e7de)
 pane(end,.238,3.682,.121,.621,.835,1,white,true)
 redGardenSeat(p,188.069,10.248,pi*1.169,0xbe4536)
 for(let [x,z,w,h,c] of [[193.446,20.274,2.566,11.762,0x516923],[187.962,24.989,2.623,12.139,0x304725],[183.866,23.677,2.382,10.968,0x496426],[182.395,24.011,3.481,10.546,0x638034]])plant(p,x,z,w,h,c)
 for(let i=0;i<17;i++){
  let x=196.335+i*1.005
  columnFir(p,x,6.621,1.102,range(3.944,4.997),pick([0x395834,0x2d4a28,0x30532e]))
 }
 clippedHedge(p,196.039,6.595,212.811,6.742,3.3,.853,0x304724)
 gardenFringe(p,[196.995,5.576],[211.954,5.493],.49,.615,968,[0x5c792e,0x3e6231,0x586729])
 // Canada Post community boxes set off the pavement on separate pads.
 communityPost(p,167.039,-2.091,.017)
 plant(p,172.496,-3.596,1.186,4.185,0x8b8328)
 plant(p,199.676,-3.456,1.588,5.523,0x778828)
 apronLot(p,182.343,192.271,-29.866,-.392,0xc3afa8,'lot')
 for(let x of [184.974,189.079])patch(p,x,-13.483,.163,25.772,0x918375,'lot',.022)
 for(let x of [178.731,181.246])clippedHedge(p,x,-7.436,x,-24.286,.835,.447)
 for(let s of [1,-1])gardenFringe(p,[180.261+3.616*s,-1.295],[180.525+3.717*s,-6.52],.485,.217,171,[0x6c7824,0x705227,0x72742f])
 // Weathered picket fence, back of the white corner house and single garage.
 gardenPickets(p,192.319,-5.913,209.528,-5.509,1.462,0xaca395,.169)
 gardenPickets(p,192.288,-5.91,192.277,-17.987,1.419,0xbcb098,.166)
 gardenPickets(p,209.517,-5.494,209.626,-25.411,1.426,0xb7ac95,.162)
 let garage=frontage(p,189.522,-25.792,5.542,6.904,2.639,1.569,white,false,0x6a6764,.144)
 serviceBay(garage,0,.063,.122,3.826,2.333,0xfff9ef,0)
 pane(garage,.002,3.336,.095,.677,.621,2)
 seed=save
}
