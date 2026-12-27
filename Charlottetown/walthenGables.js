// Street View source: Dutch roof (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=Op0EG51WY4Ai_ILY6Qgndg&heading=211&pitch=4&fov=81.23
// Blue Dutch roof seen on the approach from Gay Avenue. Narrow shed
// dormer set into the gambrel, with boxed-in eaves merging at the sides.
{
 const slate=0x7d93aa,cloud=0xefeee5,grey=0x514f50
 const q=group(55.606,0,-10.864,0,p)
 const w=11.006,d=10.115
 walls(q,w,d,3.552,slate,.646)
 gable(group(-w/2,0,-d/2,-pi/2,q),d,w,3.554,4.809,slate,grey,[[-5.05,0],[-3.17,3.09],[0,4.809],[3.18,3.09],[5.058,0]])
 let boxDormer=group(.011,0,-.491,0,q)
 box(boxDormer,0,4.808,-1.441,9.891,2.45,2.982,slate,'side')
 box(boxDormer,0,6.393,-1.797,10.178,.192,4.049,grey,'roof').rotation.x=.235
 box(boxDormer,0,5.949,.192,10.283,.173,.138,cloud)
 for(let x of [-3.969,-1.269,2.911])pane(boxDormer,x,5.029,.084,.814,1.372)
 pane(boxDormer,.83,5.388,.089,.802,.634,2)
 for(let s of [-1,1]){
  let e=group(s*5.542,0,-4.979,s*pi*.5,q)
  for(let x of [-2.528,2.491]){
   pane(e,x,5.174,.096,.982,1.403)
   pane(e,x,2.294,.089,1.422,1.319,2)
  }
  pane(e,.004,7.308,.082,.62,.586)
  drain(q,s*5.481,3.513)
  box(e,0,3.54,.052,10.108,.142,.137,cloud)
 }
 const doorwall=group(-5.548,0,-5.032,-pi*.5,q)
 door(doorwall,-.083,.091,.151,cloud,true)
 wallLantern(doorwall,-.83,1.983,.114)
 door(q,.425,.662,.172,white,true)
 door(q,-4.266,.511,.112,white)
 pane(q,-3.587,2.399,.086,.443,.916)
 pane(q,1.847,2.074,.089,.999,1.087)
 gable(group(.438,0,1.718,0,q),2.472,2.22,3.675,.695,slate,grey)
 for(let j of [-1,1]){
  box(q,.432+j*1.096,2.114,1.492,.142,3.062,.149,white)
  box(q,.432+j*1.089,1.104,1.483,.195,.761,.207,cloud)
 }
 deck(q,.414,2.389,.682,1.543,0xa2978b,false,0)
 steps(q,.438,1.619,.667,2.311,4,.33,null)
 steps(q,-4.357,.222,.496,1.567,3,.269,white)
 for(let x of [51.983,54.261,57.632])columnFir(p,x,-8.925,.494,range(2.431,3.124),0x465425)
 borderPath(p,56.057,-7.788,56.343,-5.078,1.369,0xdfd8c7)
 let shed=frontage(p,45.632,-16.986,3.812,7.111,2.584,1.081,slate,false,0x5e5d59,.191)
 serviceBay(shed,-.018,.099,.083,2.657,2.142,0xe9e5de,0)
 for(let n=0;n<5;n++)box(shed,0,.305+.426*n,.188,2.529,.401,.049,0xe6e7e2,'side')
 apronLot(p,42.128,50.144,-18.575,-5.019,0xb9aca0,'lot')
 container(p,45.251,-15.278);container(p,46.094,-15.113,0x395939)
 gardenPickets(p,47.758,-17.012,49.986,-17.012,1.314,white)
 gardenFringe(p,[35.876,-5.761],[41.915,-5.788],.633,.137,442,[0x6b7334,0x456225,0x9c7935])
}
// Narrow grey cottage, porch behind the large clipped shrub.
{
 const pale=0x9ca7ac
 let q=frontage(p,44.986,15.098,7.797,10.338,5.236,2.681,pale,false,0x636667,.617)
 for(let x of [-2.291,2.207])pane(q,x,2.452,.073,.885,1.252)
 pane(q,0,5.703,.096,1.594,1.78,2,white)
 for(let x of [-3.408,-1.457,0,1.453,3.407]){
  let y=7.841-.678*Math.abs(x)
  box(q,x,y-.428,.101,.074,.709,.113,white)
  beam(q,[x,y-.659,.12],[x,y-.111,.306],.056,white)
 }
 for(let s of [-1,1]){
  let e=group(s*3.933,0,-5.128,s*pi*.5,q)
  pane(e,-2.488,2.685,.061,.881,1.146)
  pane(e,1.86,4.554,.062,.843,1.19)
  if(s<0)heatPump(e,-3.679,1.06)
 }
 let porch=group(1.179,0,2.994,0,q)
 gable(porch,4.602,3.115,3.479,1.042,pale,0x6c6e6d)
 for(let x of [-2.15,-.553,2.114])box(porch,x,2.027,-.071,.135,2.937,.139,white)
 box(porch,0,.384,-1.448,4.431,.58,3.063,0xbcb4a8,'wood')
 apartmentRail(porch,1.627,.708,-.038,.951,0,white)
 apartmentRail(porch,-1.391,.706,-.038,1.551,0,white)
 for(let x of [-2.165,2.152])apartmentRail(porch,x,.706,-1.498,2.933,pi*.5,white)
 door(q,1.416,.684,.092,0x373b41,true)
 steps(porch,.302,.103,.649,1.567,4,.261,white)
 borderPath(p,43.451,10.67,43.316,7.437,1.156)
 apronLot(p,49.04,52.294,7.359,22.591,0xb8a697,'lot')
 for(let [x,z,w,h,c] of [[45.619,10.639,1.766,2.837,0x374e23],[45.147,11.211,1.746,2.687,0x334721],[46.059,11.954,1.818,5.418,0x476128],[38.214,7.953,3.543,13.389,0x4c6424],[52.766,11.073,2.229,7.218,0x596826],[53.457,16.591,2.512,9.388,0x415623],[39.151,8.913,1.183,2.46,0x45632a]])plant(p,x,z,w,h,c)
 columnFir(p,45.628,10.978,1.473,4.987,0x3d5828)
 for(let x of [39.181,44.369])gardenFringe(p,[x,8.751],[x+3.614,8.531],.633,.476,433,[0x655431,0x488132,0x50632b])
 gardenFringe(p,[37.797,11.518],[37.486,22.213],.627,.438,581,[0x566832,0x756622,0x6c7a39])
}
// White timber house. Black shutters, a partly enclosed hipped porch,
 // satellite dish, small return stair and a red hatch beside the speed sign.
{
 const q=frontage(p,63.099,14.746,7.327,11.96,5.337,2.799,0xf7f5ee,false,0x5f5952,.564)
 for(let dx of [-1.327,1.092]){
  pane(q,dx,5.241,.112,.867,1.403)
  shutterPair(q,dx,5.236,.173,.91,1.367,0x262732)
 }
 gableVent(q,0,7.019,.294,0x282a2b)
 pane(q,1.765,2.619,.097,1.794,1.571,2)
 shutterPair(q,1.764,2.619,.149,1.866,1.577,0x242634)
 door(q,-.079,.826,.113,iron,true)
 const nook=group(-2.135,0,1.509,0,q)
 walls(nook,2.851,1.573,3.575,0xf4f5ec,.584)
 pane(nook,0,2.532,.094,1.999,1.538,2)
 shutterPair(nook,.007,2.532,.148,2.088,1.594,0x28282a)
 hip(group(.901,0,.174,0,nook),4.684,2.931,3.595,.627,0x595355)
 box(q,-.011,.722,.796,1.459,.198,1.677,0xa09788,'wood')
 box(q,.519,2.112,1.525,.145,2.756,.144,white)
 apartmentRail(q,-.126,.816,1.596,1.366)
 steps(group(.546,0,.717,pi*.5,q),0,.088,.821,1.145,4,.262,iron)
 part(nook,new T.SphereGeometry(1,14,8),-.822,4.124,.214,.323,.337,.063,0x666878).rotation.x=-.51
 beam(nook,[-.822,3.715,.123],[-.751,4.032,.149],.031,iron)
 let e=group(3.711,0,-6.105,pi/2,q)
 for(let x of [-2.141,1.47])pane(e,x,2.532,.098,.761,1.354)
 door(e,-4.855,.801,.096)
 steps(e,-4.752,.178,.789,1.43,4,.314,null)
 drain(q,3.637,5.414)
 apronLot(p,53.688,59.323,7.392,24.173,0x978982,'road')
 container(p,55.262,15.964,0x465736);container(p,56.303,16.054)
 apronLot(p,66.564,70.219,7.487,27.999,0xa08e7e,'road')
 park(p,68.408,11.89,-.074,0xad272c,3)
 gardenFringe(p,[59.842,13.814],[64.316,13.411],.514,.235,467,[0x4d6431,0x845d2b,0x5e743b])
 for(let x of [70.737,71.889,72.559])plant(p,x,10.853,.608,.827,0x78812b)
 floweringBorder(p,[[70.644,9.539],[71.591,10.544],[71.915,11.521]],.424,.348,0x758334,[0x96343c,0xe4d5b4,0xdda33d])
}
