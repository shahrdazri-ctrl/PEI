// Street View source: Cedar fence (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=zIi3pro_Mha41rATD9CMQQ&heading=191&pitch=1&fov=98.48
// Route past the red hatch to the white house and stop, with each of the
// three bungalows measured separately from the adjacent stations.
{
 const p=walthen,flash=0xe2e1d8
 const q=frontage(p,78.821,14.458,8.807,16.066,3.197,3.025,0x485d68,false,0x8b887c,.266)
 for(let j=-14;j<15;j++){
  let x=j*.299,h=5.97-.679*Math.abs(x)
  box(q,x,(3.244+h)*.5,.071,.041,h-3.244,.062,0x5f7579,'wood')
 }
 box(q,0,3.124,.129,8.924,.121,.191,white)
 gableVent(q,.01,5.194,.467,white)
 for(let s of [-1,1]){
  let u=group(s*4.443,0,-8.057,pi*.5*s,q)
  for(let x of [-3.44,.753,3.144])pane(u,x,2.04,.068,.756,.913)
  if(s>0)meterRail(u,.411,1.628,1,3.091)
  drain(q,s*4.442,3.147)
 }
 door(q,.589,.366,.104,white)
 pane(q,.588,2.004,.225,.621,.938)
 box(q,1.402,1.422,.262,.432,.211,.173,0x423b37)
 wallLantern(q,1.397,2.707,.152)
 steps(q,.633,.208,.344,1.57,2,.309,null)
 const bay=group(3.079,0,.459,0,q)
 walls(bay,2.516,.498,2.971,0x54616a,.361)
 pane(bay,-.012,2.016,.127,1.864,1.509,3,white)
 hip(bay,2.496,1.371,2.928,.168,0x83867e)
 let wrap=group(4.441,0,-.998,pi*.5,q)
 pane(wrap,-.048,1.996,.099,2.766,1.461,3)
 container(p,83.944,16.996)
 container(p,84.848,17.311,0x41662f)
 apronLot(p,74.404,82.873,7.441,14.528,0xb19480,'redBlock',.0231)
 borderPath(p,78.416,13.618,71.557,13.527,.953,0xa99581)
 for(let x of [79.04,81.25,82.189])plant(p,x,13.404,.779,x<80?.692:2.733,x<80?0x80482a:0x556429)
 gardenFringe(p,[80.02,12.374],[82.728,12.662],.427,.286,328,[0x5a7831,0x85772c,0x5d6233])
 post(p,74.012,1.146,10.793,.047,2.211,iron)
 box(p,74.017,1.997,10.795,.31,.508,.31,0xe6dcbf)
 for(let x of [-.17,.17])for(let z of [-.166,.167])box(p,74.017+x,1.991,10.795+z,.038,.558,.038,iron)
 hip(group(74.021,0,11.007,0,p),.211,.197,2.339,.158,0x4a4034)
 // Fallen orange marker with rocks at the outside of the paver strip.
 let marker=group(82.421,.516,9.217,.646,p)
 marker.rotation.x=.42
 for(let j of [-1,1])box(marker,j*.455,.001,0,.129,1.015,.089,0x805940,'wood')
 box(marker,0,.204,0,1.272,.48,.086,0xdd632f)
 for(let x of [-.476,-.112,.261])box(marker,x,.204,.061,.174,.529,.031,white).rotation.z=.334
 for(let j=0;j<19;j++)part(marker,new T.IcosahedronGeometry(1,0),range(-.621,.622),-.364,range(-.478,.025),.129,.117,.122,pick([0x7b756d,0x938476,0x66635c]))
}
{
 const q=frontage(p,95.922,14.813,8.162,12.602,3.969,3.274,0xeae7d7,true,0x575350,.514)
 const shed=group(0,0,.046,0,q)
 box(shed,0,5.294,-1.551,5.469,2.25,3.102,0xeeeada,'side')
 box(shed,0,6.698,-1.74,5.781,.161,4.168,0x4e4e4c,'roof').rotation.x=.139
 box(shed,0,6.447,.27,5.861,.129,.183,0xe0dfd5)
 for(let i=-1;i<=1;i++)pane(shed,1.591*i,5.367,.093,.879,1.576,1,0x847b68,true)
 const sunroom=group(1.939,0,2.18,0,q)
 walls(sunroom,3.344,2.233,3.467,0xe3e6dd,.408)
 hip(sunroom,3.433,3.102,3.465,.863,0x696364)
 pane(sunroom,-.015,2.623,.094,2.99,1.747,3,0x4c4941,true)
 for(let s of [-1,1]){
  let e=group(s*1.709,0,-1.059,pi*.5*s,sunroom)
  pane(e,.031,2.607,.087,1.913,1.528,2,0x4c4a40,true)
 }
 pane(q,-1.619,2.524,.086,3.38,1.584,3,0x746f65,true)
 let e=group(4.127,0,-5.96,pi*.5,q)
 for(let x of [-.431,1.39])pane(e,x,2.692,.106,.943,1.436)
 pane(e,.38,5.468,.116,.869,1.229)
 pane(e,-1.478,5.127,.088,.564,.739)
 door(e,2.017,.121,.156,0x666257,true)
 gable(group(2.017,0,.813,0,e),1.499,1.023,2.423,.373,white,0x646366)
 powerMeter(e,-3.642,1.759,4.284)
 chimneypot(q,-.937,6.987,-4.13,.772,1.447,0x99543f)
 apronLot(p,85.314,91.191,7.442,27.996,0xa89987,'road',.024)
 apronLot(p,100.373,103.476,7.392,23.341,0xaa9f95,'lot')
 container(p,86.568,18.386);container(p,88.796,25.667,0x345930)
 plant(p,93.679,7.984,4.443,14.885,0x69752c)
 columnFir(p,99.198,14.566,1.782,6.121,0x324622)
 plant(p,98.622,16.94,2.973,10.583,0x324f2c)
}
{
 const q=frontage(p,109.21,15.633,8.7,11.08,3.782,2.145,0x968064,true,0x6f6c60,.529)
 let canopy=group(.232,0,1.338,0,q)
 gable(canopy,3.323,4.327,3.466,1.167,0xa69272,0x69645b)
 for(let x of [-1.313,1.788])box(q,x,2.039,1.289,.172,2.926,.162,0xf1e5cd)
 door(q,.244,.639,.128,0x71472e,true)
 for(let s of [-1,1])pane(q,2.472*s,2.229,.113,1.961,1.382,2,0xe1dbca)
 steps(q,.21,1.47,.674,1.707,4,.241,null,0x937c66)
 box(q,.239,.363,.748,2.885,.601,1.559,0x887357,'wood')
 borderPath(p,109.04,13.082,109.23,7.483,.838,0xa7896c)
 plant(p,104.941,8.688,5.239,15.597,0x3d5b21)
 plant(p,112.238,10.214,5.712,16.294,0x486729)
 clippedHedge(p,104.167,10.039,104.119,14.496,1.205,.567,0x435832)
 clippedHedge(p,115.52,9.521,115.569,31.853,2.221,.643,0x52652c)
 for(let x of [-2.237,1.367])plant(q,x,1.076,.842,.929,0x495a24)
}
{
 const q=frontage(p,104.959,-10.634,10.711,10.625,3.476,1.476,0xeeeae2,true,0x787469,.344)
 pane(q,-.052,2.349,.085,2.752,1.488,3)
 shutterPair(q,-.052,2.349,.157,2.76,1.472,0x384d43)
 pane(q,3.881,2.692,.083,1.371,.611)
 shutterPair(q,3.881,2.692,.146,1.424,.767,0x40584b)
 door(q,-2.731,.615,.124,0x876956)
 steps(q,-2.705,.176,.607,1.199,4,.264,iron)
 let end=group(5.418,0,-4.826,pi*.5,q)
 pane(end,-.415,2.307,.086,1.876,.794,2)
 shutterPair(end,-.415,2.301,.164,1.942,.784,0x3b4e39)
 let carport=group(-7.372,0,.134,0,q)
 for(let x of [-1.966,1.936]){
  for(let z of [-.051,-3.693,-7.724])box(carport,x,1.739,z,.107,3.376,.124,white)
  beam(carport,[x,1.023,-3.715],[x,3.329,-1.135],.034,white)
 }
 gable(group(-1.949,0,-5.265,-pi*.5,carport),10.236,4.012,3.401,1.491,0xecebe5,0x75746d)
 apronLot(p,95.323,99.477,-19.569,-5.037,0xad9989,'lot')
 pavedPath(p,[[98.764,-6.83],[102.221,-8.939]],.734,0xc2b1a5,'cement')
 borderPath(p,102.267,-8.863,102.219,-9.782,.992)
 for(let x of [99.877,101.344,103.39,105.172,106.718,109.522])plant(p,x,-9.818,.746,.969,0x6f783a)
 clippedHedge(p,116.426,-5.64,116.528,-23.207,2.951,.977,0x385328)
}
