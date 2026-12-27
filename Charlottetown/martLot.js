// Street View source: Price Mart (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=6aSI4ei0sFxaZvll5CLkdQ&heading=67&pitch=2&fov=81.23
{
 const ochre=0xe0ba78
 apronLot(p,66.75,118.485,17.055,43.663,0xf9e6d1,'washed',.023)
 apronLot(p,66.411,76.16,43.508,73.433,0xecdbc7,'washed',.024)
 apronLot(p,61.937,69.778,32.313,40.978,0xf8e4d5,'washed',.0182)
 apronLot(p,63.732,68.884,55.741,62.962,0xf8e0c5,'washed',.022)
 box(p,96.621,.094,41.677,42.027,.155,2.819,0xcab9a7,'cement')
 // Painted pedestrian route under the front sign and around the end of the building.
 for(let j=0;j<17;j++)patch(p,74.407+j*2.282,39.696,1.087,1.603,0xd6cdb5,'plain',.05)
 for(let [u,n] of [[69.011,7],[74.39,7],[90.873,7],[96.235,7],[112.441,7]]){
  stallRow(p,u,17.423,n,2.913,5.407,-pi*.5,ochre)
 }
 for(let i=0;i<4;i++)patch(p,71.213,45.316+i*2.851,7.987,.127,ochre,'plain',.045)
 const spots=[
 [69,19,1,0xab6940],[69,27.67,4,0x8f252b],
 [74.448,18.971,1,0xf2f2ee],[74.372,21.791,0,0xdee1ea],[74.364,24.691,1,0xe8e8e2],
 [74.361,30.524,0,0x803635],[74.326,33.473,1,0xf1eee4],
 [90.721,19.003,1,0x2e3238],[90.749,21.824,0,0x374054],[90.714,27.639,0,0x383842],
 [90.731,30.535,0,0xbe382d],[90.73,33.49,1,0xe7e7e2],[90.72,36.518,0,0xdcdedd],
 [96.402,18.941,0,0xf0f0ed],[96.404,21.824,0,0x3b4658],[96.402,24.673,0,0xe7e9e3],
 [96.386,30.731,0,0xbb945d],[96.374,36.293,0,0x47383b],[112.24,18.913,1,0x363d44],
 [112.392,21.787,1,0x868e9b],[112.244,27.628,1,0x253349],[112.413,30.672,0,0x922d27],
 [112.311,33.519,0,0x474a55],[112.359,36.21,4,0xc8c1b7]]
 for(let [x,z,k,c] of spots)park(p,x,z,(x<72||x>95&&x<99?-1:1)*pi/2+range(-.04,.04),c,k)
 parkingLight(p,93.617,27.427,10.142,0)
 parkingLight(p,71.811,27.523,8.366,.187)
 for(let xx of [71.821,93.563]){
  box(p,xx,.157,27.635,1.045,.31,2.426,0xb69863,'cement')
  for(let s of [-1,1])bollard(p,xx,27.56+s*.823,0xb18637,1.212)
 }
 plant(p,75.121,14.054,1.527,8.449,0x5c762d)
 plant(p,65.348,25.891,2.19,6.018,0x8c9539)
 for(let i=0;i<7;i++)plant(p,65.181+range(-1.2,1.2),12.223+i*.766,range(.73,1.38),range(.84,2.646),pick([0x40552c,0x806144,0x627437]))
 const hydrant=group(109.934,0,12.591,0,p)
 post(hydrant,0,.413,0,.112,.826,0xbb4332)
 for(let a of [.097,.644,.84])post(hydrant,0,a,0,.163,.087,0x9d3723)
 post(hydrant,0,.932,0,.092,.146,0x9b7155)
 for(let s of [1,-1])post(hydrant,.167*s,.524,-.058,.109,.206,0x9f3625).rotation.z=pi*.5
 const transformer=group(70.421,0,68.519,.086,p)
 box(transformer,0,1.081,0,2.817,2.149,4.156,0x3a7338)
 box(transformer,0,2.181,0,2.926,.118,4.261,0x467d43)
 for(let side of [-1,1]){
  const panel=group(side*1.411,0,0,side*pi*.5,transformer)
  for(let x of [-1.202,.144]){
   box(panel,x,1.163,.063,1.263,1.716,.092,0x343332)
   for(let j=-6;j<7;j++)box(panel,x,1.19+j*.123,.166,1.186,.033,.139,0x586654)
  }
 }
 box(p,67.567,.728,69.491,2.164,1.38,3.51,0xab7b4b)
 box(p,67.547,1.47,69.49,2.283,.121,3.611,0x48413a).rotation.z=-.071
 park(p,68.114,62.147,pi-.116,0xf7f8f0,1)
 walkLot(p,63.319,118.525,11.221,42.913)
 walkLot(p,61.884,75.419,32.365,73.471)
}
