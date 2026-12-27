// Street View source: Mint dormers (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=DDl7ocsyfCI7srxxg_A4lw&heading=264&pitch=6&fov=100
// Continuation below the red shutters. Re-use the last cross-section
// so the old and new paving meet along a common edge.
{
 const previous=seed
 seed=192511
 const road=curvingRoad(p,southHillCuts,0xb6ada4,.0322,[false,false])
 road.walk(0,-377.638,-218.068,1.291,[[-369.696,-364.971],[-361.161,-352.686],[-346.118,-339.586],[-328.769,-322.251],[-289.557,-280.623],[-265.486,-260.804],[-254.124,-251.023],[-225.191,-218.064]])
 road.walk(1,-377.638,-218.066,1.393,[[-358.944,-352.814],[-349.775,-340.817],[-329.137,-323.722],[-315.984,-306.263],[-296.519,-289.71],[-264.664,-258.392],[-254.342,-248.461],[-248.039,-241.662],[-225.274,-222.696]])
 for(let a=-376.24;a<-219.27;){
  let pts=[],u=range(-.86,1.368)
  for(let j=0,n=Math.floor(range(42,113));j<n&&a<-218.21;j++){
   let z=(road.edge(a,1)+road.edge(a,2))*.5+u
   pts.push([a,z])
   if(r()<.118){
    let side=pick([-1,1]),arm=[[a,z]]
    let t=a
    for(let k=0;k<13;k++)arm.push([t+=range(-.12,.172),z+=side*range(.02,.175)])
    pavedPath(p,arm,.016,0x846f60,'plain',.0381)
   }
   a+=range(.097,.324);u+=range(-.091,.082)
  }
  if(pts.length>1)pavedPath(p,pts,.023,0x786963,'plain',.0374)
  a+=range(.379,2.451)
 }
 for(let [x,z,r] of [[-226.749,2.846,.217],[-256.902,6.775,.29],[-289.856,4.358,.203],[-289.607,10.36,.274],[-326.086,6.146,.296],[-327.166,11.432,.212],[-356.943,7.418,.253],[-374.152,9.68,.312]])grate(p,x,z,r)
 powerRun(p,[[-378.935,4.456,10.533],[-359.305,5.163,10.67,true,true],[-319.543,4.409,10.812,true],[-277.477,3.508,10.739,false,true],[-249.29,2.823,10.885,true],[-202.192,.753,10.627,null]],[6.071,6.451,7.418,9.801],.456,1)
 for(let [x,z,y,u,w,h] of [[-249.29,2.823,6.933,-239.537,15.332,6.131],[-249.29,2.823,6.436,-239.935,-.378,6.632],[-249.29,2.823,6.577,-254.084,-1.144,5.706],[-249.29,2.823,6.14,-235.856,-.925,4.353],[-277.477,3.508,5.465,-274.69,15.191,4.956],[-277.477,3.508,6.656,-276.884,-3.246,4.011],[-319.54,4.409,5.895,-305.817,14.532,4.648],[-319.54,4.409,6.144,-321.627,15.927,5.587],[-319.543,4.409,6.217,-330.16,16.45,5.412],[-319.54,4.409,7.346,-331.906,.586,5.44],[-359.305,5.163,6.647,-347.011,1.307,6.116],[-359.305,5.163,7.621,-359.834,16.748,7.209],[-359.305,5.163,6.086,-371.651,1.038,5.984]]){
  serviceLine(p,[x,y,z],[u,h,w],.512,.015)
 }
 park(p,-286.966,10.257,pi*.5+.03,0x4d5259)
 park(p,-302.127,10.571,pi*.5+.015,0xb8aa94,4)
 park(p,-318.336,10.965,pi*.5+.037,0xb0b2b3,1)
 park(p,-331.963,11.174,pi*.5+.022,0xb7a88b)
 park(p,-363.371,11.885,pi*.5+.015,0xb92b25,3)
 // INCLUDE cantedBay
 // INCLUDE upperHillMint
 // INCLUDE upperHillSage
 // INCLUDE upperHillUmber
 // INCLUDE upperHillEscape
 // INCLUDE upperHillCaution
 // INCLUDE upperHillDaffodil
 // INCLUDE upperHillRed
 // INCLUDE upperHillOlive
 // INCLUDE upperHillCharcoal
 // INCLUDE upperHillGingerbread
 // INCLUDE upperHillBlackSash
 // INCLUDE upperHillArch
 // INCLUDE upperHillStar
 // INCLUDE upperHillMarine
 // INCLUDE upperHillFlag
 // INCLUDE upperHillLanding
 // INCLUDE eustonShop
 // INCLUDE upperHillHydrangea
 seed=previous
}
