// Street View source: Upper Prince crossing (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=DRi6fuGYUah1JXARZNEKWQ&heading=69&pitch=-2&fov=91.88
// The narrow unmarked continuation between Upper Prince and Walthen.
// +X follows the photos eastward. The centreline sits about two metres
// south of the wider block to the west, shifting slightly at the junction.
{
 const p=summer,save=seed
 seed=8823954
 roadRun(p,152.172,216.244,-.531,4.492,0xc1b7ae,[true,true],.0377)
 face(p,[[150.015,.038,-1.451],[150.133,.038,5.614],[157.013,.038,4.466],[157.715,.038,-.62]],0xc3b9ac,'road')
 face(p,[[211.812,.038,4.51],[216.588,.038,5.794],[216.63,.038,-1.691],[211.495,.038,-.551]],0xaaa39e,'road')
 for(let i=0;i<13;i++){
  let c=[[range(154.412,211.867),range(.418,3.723)]]
  for(let i=0;i<21;i++)c.push([c.at(-1)[0]+range(-.182,.381),T.MathUtils.clamp(c.at(-1)[1]+range(-.189,.249),-.455,4.286)])
  pavedPath(p,c,.022,0x61564a,'plain',.044)
 }
 for(let [x,z] of [[152.649,1.989],[155.993,.689],[213.383,2.527],[216.177,4.827]]){
  let d=x<154?4.761:x>215?2.337:2.476
  patch(p,x,z,x<154?.116:.394,d,0xece7d9,'plain',.052)
 }
 cornerStop(p,156.011,-2.586,pi*.5)
 signPost(p,156.022,-2.578,0,'UPPER PRINCE','SUMMER')
 cornerStop(p,214.684,5.378,-pi*.5)
 signPost(p,214.697,5.391,-pi*.5,'SUMMER','WALTHEN')
 powerRun(p,[[154.778,-7.619,10.627,null],[180.786,5.34,9.254,true],[213.47,6.793,10.379,null]],[6.123,8.624],.428)
 for(let j of [-1,1])beam(p,[180.761,7.69+j*.252,5.372],[183.24+j*.193,.017,5.417],.016,0x827553)
 beam(p,[182.355,2.497,5.411],[183.138,.106,5.418],.046,0xe1c580)
 serviceLine(p,[180.715,6.706,5.354],[167.263,5.584,8.964],.389,.021)
 // White fence on the edge of the blue house's lawn, split for the side drive.
 gardenPickets(p,154.767,5.447,174.982,5.36,1.141,0xf2eee2,.161)
 gardenPickets(p,160.951,5.379,160.958,8.842,1.096,0xe6e3d8,.138)
 for(let x of [154.791,160.946,167.12,174.958])post(p,x,.662,5.372,.095,1.299,white)
 plant(p,155.583,6.561,5.376,14.224,0x4d6924)
 plant(p,171.347,7.357,3.146,11.654,0x465e2e)
 plant(p,170.121,8.291,1.287,1.823,0x665630)
 for(let i=0;i<16;i++)box(p,160.436+i*.994,.02,6.958,.883,.045,.643,0xb4a697,'cement')
 for(let x of [161.869,163.141,164.141,165.779,168.573,169.862])plant(p,x,8.917,.693,.674,0x4b6936)
 gardenFringe(p,[162.583,8.678],[169.331,8.809],.488,.397,494,[0x68842e,0x606927,0x687833])
 apronLot(p,175.006,180.068,4.286,12.863,0xb5a69b,'lot',.0285)
 park(p,177.444,8.825,pi-.174,0x485461,0)
 privacyPanels(p,171.238,11.109,-.048,9.198,1.942,0xae9573)
 // Coiled hose hangs from the fence by the gate.
 let hook=group(174.042,1.144,10.808,pi,p)
 post(hook,0,-.366,.042,.053,1.401,0x4a5348)
 for(let j=0;j<4;j++){
  let pos=i=>[(.319+.03*j)*Math.cos(i*tau/28)-j*.02,(.493+.034*j)*Math.sin(i*tau/28)-.299,.096+.029*j]
  for(let k=0;k<28;k++)beam(hook,pos(k),pos(k+1),.02,0x739064)
 }
 // Newly installed cedar fence alongside the garage.
 privacyPanels(p,195.798,5.837,pi,15.683,1.821,0xc1945e)
 privacyPanels(p,180.214,5.847,-pi*.5,5.866,1.878,0xb48e60)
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
