// Street View source: Paired garages (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=Xl73NeL2cfsofoNPu_HOMQ&heading=335&pitch=0&fov=100
 {
  // Paired garages facing Summer. The west gable also faces the Queen
  // crossing, opposite the blue gambrel and a large tree.
  const tan=0xd8cbb8,stoneFace=0xb1a394,dark=0x514d4c
  const q=group(-235.622,0,-10.996,-.005,p)
  house(q,16.418,9.993,6.379,2.743,tan,true,dark,.912)
  const side=group(-8.219,0,-4.973,-pi*.5,q)
  pane(side,-.277,2.103,.081,1.574,1.064,2,white,true)
  pane(side,.334,4.901,.08,.988,.486,3)
  powerMeter(side,4.018,1.809,5.817)
  const other=group(8.21,0,-4.856,pi*.5,q)
  pane(other,.18,2.152,.011,1.404,.981,2,white,true)
  pane(other,-.033,4.878,.061,1.073,.478,2)
  powerMeter(other,-4.051,1.927,5.91)
  for(let s of [-1,1]){
   const g=s*2.18
   pediment(q,s*4.517,6.411,.071,7.613,2.506,5.182,0xc7966f,white,dark,'side')
   pediment(q,s*6.08,6.461,.288,4.166,1.343,4.199,0xc9946f,white,dark,'side')
   for(let x of [1.653,6.376])pane(q,s*x,5.169,.028,1.832,1.302,2,white,true)
   let wall=group(s*6.316,0,.072,0,q)
   // Split-face stone pilasters
   box(wall,0,1.184,.067,3.736,1.236,.135,stoneFace,'block')
   box(wall,0,1.784,.107,3.752,.064,.287,0xd4c8ba)
   for(let j=0;j<6;j++){
    let x=-1.861
    while(x<1.847){
     let len=Math.min(range(.342,.726),1.869-x)
     box(wall,x+len/2,.672+.195*j,.121,len-.016,.179,range(.072,.146),pick([0xa09383,0xb6ac9f,0x958975,0x82796b,0xc5b6a2]),'cement')
     x+=len
    }
   }
   box(q,g,2.031,.054,3.15,2.668,.166,0x665b50)
   for(let j=0;j<5;j++){
    let y=.991+.522*j
    box(q,g,y,.128,3.022,.508,.08,0xf1ede7)
    for(let k=0;k<4;k++)box(q,g-1.121+k*.752,y,.193,.629,.393,.058,0xe9e5de)
   }
   const front=group(5.092*s,.802,.197,0,q)
   entryGlass(front,0,.033,.052,0xf6f5ee)
   for(let j of [-1,1])box(front,0,1.437+.215*j,.241,.691,.019,.028,white)
   lightFixture(front,-.724*s,1.937,.113)
   pane(q,6.961*s,2.434,.164,2.013,1.316,2,white,true)
   box(q,s*5.943,2.105,1.357,.214,2.621,.214,0xefebe1)
   box(q,5.946*s,1.295,1.356,.358,1.048,.361,0xb9b09d,'block')
   box(q,5.946*s,1.819,1.356,.411,.073,.415,0xddd8c8)
   box(q,5.946*s,3.227,1.356,.298,.178,.31,0xf6f3ee)
   box(q,s*5.116,.775,.844,1.664,.177,1.64,0xc2b39d,'cement')
   for(let x of [5.971,8.18])post(q,x*s,3.622,.113,.039,5.524,white)
  }
  porchRoof(q,0,3.364,12.622,1.632,.581,dark)
  const ground=(x,z)=>.021+.737*(1-T.MathUtils.smoothstep(z,.061,5.169))
  gardenSurface(q,-8.334,8.41,-.126,5.923,(x,z)=>[ground(x,z),0,0,.199])
  pathSlope(q,-2.89,-.011,-2.89,5.994,5.876,ground,'lot',0xcab4a1,17)
  pathSlope(q,2.89,-.011,2.89,5.994,5.881,(x,z)=>ground(x,z)+.001,'lot',0xcab7a4,17)
  for(let s of [-1,1]){
   for(let k=0;k<3;k++){
    let x=s*(6.243+.167*k),z=2.626+k*.655
    if(k===2&&s===1)continue
    container(group(0,ground(x,z),0,0,q),x,z,k===1?0x496039:0x2c3030)
   }
  }
  // Gravel verge and wooden border on the grey corner house
  let sideG=group(152.182,0,17.901,pi*.5,street)
  for(let x of [-2.337,2.131])pane(sideG,x,2.223,0,.841,1.439)
  box(sideG,.276,1.573,.078,.423,.376,.217,0x95908b)
  drain(sideG,5.253,4.973)
  for(let j=0;j<5;j++)box(sideG,-4.363+j*2.021,.53,1.06,.119,.953,.111,0x988772,'wood')
  for(let h of [.283,.906])box(sideG,-.149,h,1.062,8.596,.083,.117,0x928473,'wood')
  for(let x of [-4.844,-4.193,-1.171,1.441,3.516,4.112]){
   plant(sideG,x,.677,.416,range(.298,1.11),pick([0x454c1c,0x53652a,0x6e742c]))
  }
  for(let u of [-4.619,-3.836,-.59,.46,2.145])gardenFringe(sideG,[u,.613],[u+1.15,.833],.237,.521,173,[0x536635,0x787540,0x93a047,0xb5a66c])
  const end=group(149.172,0,23.427,0,street)
  pane(end,-1.243,2.367,.031,.884,1.434)
  for(let x of [-1.262,1.036])pane(end,x,5.331,.041,.781,1.054)
  heatPump(end,.521,.459,.109)
  powerMeter(end,2.513,1.846,3.698)
  chimney(end,-.204,7.67,-4.637,1.216)
  for(let x of [-228.884,-229.745,-227.984])plant(p,x,5.684,.878,range(1.459,2.713),0x566732)
  plant(p,-229.643,4.75,1.662,5.242,0x7b8d29)
  // INCLUDE blueLane
 }
