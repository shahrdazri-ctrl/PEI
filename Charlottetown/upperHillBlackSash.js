// Street View source: Upper Hill • black sash (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=9dpHLGHN1QYAgJAsWg81xg&heading=65&pitch=0&fov=100
// White gable with the black-framed bays. Side entries are visible from
// the approach and from the asphalt court opposite the mailboxes.
{
 const whitewash=0xeee9e2,ink=0x22212b,blackRoof=0x39373c
 const q=group(-302.266,0,14.652,pi,p),d=14.501,w=8.183
 house(q,w,d,5.024,4.201,whitewash,false,blackRoof,.389)
 for(let k of [-1,1]){
  const slope=group(k*2.103,7.052,.316,0,q)
  slope.rotation.z=-k*.798
  box(slope,0,.036,0,5.999,.276,.17,ink,'wood')
  box(slope,0,.206,-.044,6.101,.073,.231,ink)
  pane(q,k*1.871,5.119,.088,.754,1.685,1,ink)
  const bay=cantedBay(q,k*1.875,2.537,1.269,.857,.463,3.844,whitewash,ink,blackRoof,.693,1.976,2.395,ink)
  box(bay,0,.356,.446,1.412,.6,.889,ink)
  box(bay,0,.649,.442,1.422,.391,.936,whitewash,'side')
  box(bay,0,2.384,1.065,.036,1.882,.046,ink)
  lightFixture(q,k*3.391,2.431,.036)
  plant(q,k*3.744,.721,.459,1.083,0x707331)
 }
 lightFixture(q,.057,2.429,.036)
 post(q,0,1.871,.105,.172,.112,0xae8852).rotation.x=pi*.5
 post(q,0,1.873,.168,.158,.048,0x241d20).rotation.x=pi*.5
 starMedallion(q,0,1.847,.199,.079,0xbc8c50)
 meterRail(q,3.518,2.119,4,4.653)
 drain(q,4.043,4.946)
 drain(q,-4.068,4.943)
 const north=group(-4.113,0,-7.22,-pi*.5,q)
 door(north,2.891,.289,.052,ink,true)
 pane(north,2.911,2.711,.047,.748,.447,1,ink)
 steps(north,2.896,.134,.262,1.134,2,.269,null,ink)
 lightFixture(north,2.042,2.316,.061)
 for(let x of [-4.255,-1.116])pane(north,x,2.158,.07,.822,1.761,1,ink)
 pane(north,1.641,4.065,.071,1.15,.66,1,ink)
 // Lower wing, upper shed dormer and the brown exterior stair at the back.
 const porch=group(5.016,0,-1.321,0,q)
 walls(porch,1.921,5.878,3.071,whitewash,.871)
 box(porch,0,3.542,-2.977,2.449,.17,6.443,blackRoof,'roof').rotation.z=-.474
 face(porch,[[-1.216,4.077,.108],[1.111,2.997,.108],[-1.216,2.977,.108]],whitewash,'side')
 beam(porch,[-1.153,4.033,.129],[1.147,2.979,.129],.099,ink)
 door(porch,-.045,.917,.056,ink,true)
 box(porch,-.043,2.116,.215,.74,1.381,.042,ink)
 pane(porch,-.035,2.648,.277,.678,.377,3)
 pane(group(.959,0,-2.683,pi*.5,porch),.284,2.047,.095,1.248,1.669,2,ink)
 box(porch,0,.487,.786,1.924,.896,1.523,whitewash,'side')
 steps(porch,0,1.477,.853,1.677,5,.267,whitewash,0xc5beb2)
 for(let s of [-1,1]){
  apartmentRail(porch,s*.82,.917,.833,1.363,pi*.5,whitewash)
  box(porch,.814*s,.98,1.586,.121,1.858,.115,whitewash)
  box(porch,.814*s,.541,2.731,.112,1.023,.112,whitewash)
 }
 const side=group(4.086,0,-9.924,pi*.5,q)
 box(side,.173,5.464,-1.722,8.473,2.147,3.441,whitewash,'side')
 box(side,.162,6.741,-1.749,8.856,.19,4.116,ink,'roof').rotation.x=.207
 pane(side,1.178,5.349,.061,1.137,1.371,2,ink)
 entryGlass(side,-1.326,3.925,.085,ink)
 box(side,-1.873,3.867,.883,2.876,.216,1.714,wood,'wood')
 plankGuard(side,-1.822,3.983,1.709,2.883,0)
 for(let i of [-1,1])box(side,-1.88+1.359*i,1.957,1.684,.151,3.889,.144,wood)
 const flight=group(-.451,0,.956,pi*.5,side)
 steps(flight,0,.018,3.967,1.411,20,.276,0xc3aa8a,0xb39579)
 for(let s of [-1,1])for(let j=1;j<20;j++){
  box(flight,s*.637,4.436-j*.196,.139+.276*j,.037,.971,.039,0xbb9d7a,'wood')
 }
 plankGuard(side,-3.274,3.983,.943,1.568,pi*.5)
 for(let j=0;j<5;j++)plant(side,-2.736+j*1.26,1.564,.622,1.136+j*.072,0x445627)
 apronLot(p,-308.533,-297.923,13.213,15.368,0x574734,'lot')
 apronLot(p,-298.327,-296.617,11.591,30.657,0x867e76,'road')
 apronLot(p,-318.211,-306.359,12.063,38.995,0x7c7471,'road')
 for(let j=0;j<6;j++)ribbon(p,-318.191,16.169+j*2.869,-313.318,16.169+j*2.869,.072,whitewash,'plain',.0282)
 ribbon(p,-313.338,13.577,-313.297,30.527,.089,whitewash,'plain',.0292)
 park(p,-315.604,32.327,pi*.5+.079,0xecece5,1)
 park(p,-311.665,35.531,pi+.031,0x35404b,0)
 gardenPickets(p,-316.166,39.151,-303.356,39.041,1.893,0x948879,.132)
 grove(p,[[-302.631,35.099,10.141,3.847,0x476432],[-310.667,41.713,12.782,3.921,0x607b31],[-320.891,38.144,10.551,4.122,0x527331]])
}
