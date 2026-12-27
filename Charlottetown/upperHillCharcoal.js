// Street View source: Charcoal bay window (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=YZeGJTXfwQBk_FWlfFhwXA&heading=94&pitch=6&fov=100
// Drive, maples and side lane between the green mansard and dark gable.
{
 const gray=0x54575f,cap=0x353740,fascia=0xe0ddd4
 apronLot(p,-255.58,-250.354,10.783,24.78,0x968675,'lot')
 apronLot(p,-265.463,-258.411,11.034,29.692,0xa99882,'lot')
 for(let i=0;i<2;i++)apronLot(p,-261.41+i*1.69,-260.572+i*1.69,11.089,21.814,0xac9e8f,'road',.0224)
 apronLot(p,-255.814,-246.874,14.541,22.882,0x9b865f,'lot',.018)
 plant(p,-250.838,22.046,3.75,10.712,0x3d591e)
 plant(p,-255.927,26.177,4.417,11.926,0x586f31)
 plant(p,-258.242,16.387,1.527,2.171,0x425530)
 let treeX=-256.485,treeZ=14.842
 onSite(p,treeX,treeZ,(u,s)=>tree(u,s,9.385,3.715,0x6f7834,38,.908,1.411))
 for(let j=0;j<4;j++){
  let x=treeX+range(-2.213,1.528),z=treeZ+range(-1.293,1.232)
  plant(p,x,z,1.074,range(4.244,5.146),pick([0x92422a,0x8a753b,0x6a7d32]))
 }
 gardenFringe(p,[-257.213,12.931],[-256.329,17.812],.973,.431,504,[0x6b633e,0x56742d,0x815732])
 gardenFringe(p,[-248.116,13.35],[-249.859,16.554],1.154,.509,292,[0x617234,0x857239,0x847b47])
 for(let [x,z,c] of [[-254.454,12.806,0x374c29],[-255.139,12.732,0x3c5438],[-255.932,13.045,0x2d2e31],[-256.211,13.709,0x363534],[-254.917,13.581,0x282d2e],[-256.263,14.172,0x294980]])container(p,x,z,c)
 box(p,-256.504,.359,12.788,1.114,.666,.64,0x726d62)
 box(p,-256.504,.743,12.794,1.213,.104,.743,0xa49b8e)
 box(p,-256.529,.523,12.461,.767,.168,.042,0x353432)
 box(p,-252.771,.241,14.862,1.014,.132,.761,0xbca782,'wood')
 park(p,-261.863,19.419,.066,0x23242e,1)
 // The main metal roof projects past a second, smaller bay gable.
 const q=group(-270.976,0,15.419,pi,p),d=12.178,w=8.918
 house(q,w,d,4.481,3.838,gray,false,cap,.363,'tin')
 gableVent(q,.333,7.321,.322,fascia)
 pane(q,-2.476,2.306,.051,.829,1.731)
 pane(q,-1.171,5.261,.056,.778,1.359)
 drain(q,-w*.5,4.465)
 drain(q,w*.5,4.465)
 let bay=group(1.242,0,1.106,0,q)
 walls(bay,2.519,1.293,6.42,gray,.257)
 gable(bay,2.723,2.377,6.457,1.391,gray,cap,null,'tin')
 for(let y of [2.297,5.158]){
  pane(bay,0,y,.057,2.079,y<3?1.864:1.531,2,fascia)
  for(let s of [-1,1])pane(group(s*1.265,0,-.518,s*pi*.5,bay),0,y,.032,.685,y<3?1.762:1.494)
  box(bay,0,y-(y<3?1.024:.868),.132,2.617,.154,.254,fascia)
 }
 for(let k of [-1,1])box(bay,k*1.216,3.355,.087,.132,6.083,.099,fascia)
 const array=group(0,8.319,0,0,q)
 array.rotation.z=-Math.atan2(3.838,4.459)
 for(let i=0;i<7;i++)for(let j=0;j<3;j++){
  let x=.921+j*1.501,z=-3.49-i*1.171
  box(array,x,.211,z,1.475,.071,1.154,0x929ba4,'sheet')
  box(array,x,.261,z,1.378,.037,1.097,0x243850,'paint')
  for(let k=0;k<5;k++)box(array,x+k*.224-.448,.283,z,.012,.012,1.086,0x465869)
 }
 const side=group(-4.467,0,-5.99,-pi*.5,q)
 for(let x of [-3.757,-1.37,3.774,5.093])pane(side,x,2.111,.039,.755,1.693)
 const wing=group(-5.884,0,-2.026,0,q)
 walls(wing,2.796,8.411,2.903,gray,.292)
 box(wing,0,3.243,-4.128,3.115,.144,8.812,cap,'tin').rotation.z=.293
 box(wing,0,3.209,.259,3.204,.154,.084,white).rotation.z=.293
 face(wing,[[-1.419,2.814,.078],[1.412,3.631,.078],[1.417,2.814,.078]],gray,'side')
 pane(wing,-.267,1.773,.07,1.047,1.372)
 chimneypot(q,-3.411,5.718,-5.358,.407,1.356,0x6d4338)
 box(q,4.981,1.663,-2.453,2.542,3.009,4.685,gray,'side')
 entryGlass(q,5.234,.487,-.065,0x53473c)
 box(q,4.882,3.293,-.333,3.285,.14,2.43,cap,'tin').rotation.x=.094
 box(q,4.946,.375,.526,2.757,.193,1.64,0x766657,'wood')
 for(let k of [-1,1])box(q,4.789+k*1.212,1.787,.659,.141,2.852,.164,0x9d764b,'wood')
 steps(q,5.347,1.295,.424,1.557,2,.335,iron,wood)
 borderPath(p,-276.426,13.554,-276.511,12.776,1.371,0x645e52)
 box(q,3.74,3.712,.184,.342,.47,.24,0x807e77)
 for(let z of [.183,.224])post(q,3.745,2.267,z,.033,3.618,0x6a6662)
 post(q,3.717,4.421,.229,.043,1.146,0x6d6760)
 post(q,3.717,4.913,.363,.271,.073,0xa4a39a).rotation.x=pi*.5
 for(let [x,z,r,h,c] of [[-2.07,1.119,1.455,1.945,0x526530],[3.232,1.146,1.392,2.309,0x50622c],[3.541,1.793,1.057,1.817,0x6b7c21],[6.834,-.154,1.211,1.899,0x7a843a]])plant(q,x,z,r,h,c)
 for(let j=0;j<2;j++)gardenFringe(q,[-3.676,1.34+j*.189],[3.731,1.126+j*.291],.571,.562,498,[0x365523,0x4b6624,0x446329])
 onSite(p,-264.858,13.741,(u,s)=>tree(u,s,14.552,5.577,0x4e6724,33,1.371,1.713))
 gardenFringe(p,[-266.667,13.43],[-262.023,13.076],.609,.515,544,[0x587138,0x6a622d,0x4b531b])
}
