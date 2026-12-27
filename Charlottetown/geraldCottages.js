// Street View source: Gerald 79 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=2XZYtnKF19ELqUJHWnji7w&heading=335&pitch=0&fov=100
// Paired entrances and carport at 79. The south-facing stair descends
// toward the carport rather than straight into the sidewalk.
{
 const colour=0xe0cfab,tint=0xe1e5dc
 const q=frontage(p,65.814,-8.18,7.495,13.758,3.294,2.177,colour,false,0x79736b,.532)
 for(let [x,w,n] of [[-1.997,.694,1],[2.913,1.434,2]])pane(q,x,2.292,.117,w,1.271,n)
 const porch=group(.413,0,1.889,0,q)
 walls(porch,2.419,2.017,3.033,colour,.72)
 gable(porch,2.431,3.243,3.028,.804,colour,0x635f57)
 door(porch,.141,.677,.137,0xe2ebe5,true)
 for(let x of [-.816,.981])box(porch,x,2.022,.163,.494,.194,.221,0x364247)
 lightFixture(porch,.188,2.849,.197)
 pane(group(1.244,0,-.942,pi*.5,porch),0,2.339,.093,.661,1.112)
 box(porch,.305,.621,.709,2.073,.125,1.259,0xab9a83,'wood')
 for(let x of [-.651,1.256])box(porch,x,.331,1.221,.102,.638,.117,0x827462)
 let lower=group(-.701,0,.761,-pi*.5,porch)
 steps(lower,0,.017,.725,1.26,6,.349,tint,0x866e56)
 for(let x of [-.63,.401,1.276])box(porch,x,1.151,1.313,.073,.924,.092,tint)
 for(let y of [1.363,1.647])box(porch,.329,y,1.322,1.942,.069,.051,tint)
 box(porch,-1.676,.622,-.748,1.335,1.192,1.412,tint,'side')
 box(porch,-1.716,1.345,-.749,1.502,.123,1.562,0x50504a,'roof').rotation.x=.16
 container(p,63.295,-7.373,0x344e39)
 // Lean-to with a visible timber frame and braces under the eaves.
 const lean=group(61.807,0,-7.936,0,p)
 box(lean,-1.673,3.074,-5.652,4.22,.184,12.249,0x6d6a62,'roof').rotation.z=.152
 for(let z of [.419,-11.753])box(lean,-1.687,3.028,z,4.226,.196,.119,0x8f8980,'wood').rotation.z=.152
 box(lean,-3.765,2.698,-5.684,.151,.23,12.124,0x77746b,'wood')
 for(let z of [-.174,-4.137,-7.911,-11.479]){
  box(lean,-3.677,1.387,z,.169,2.748,.171,0xeee6cf,'wood')
  beam(lean,[-3.633,1.947,z],[-2.723,2.938,z],.055,0xccbea4)
  beam(lean,[-3.641,1.901,z],[-3.637,2.564,z-.557],.053,0xe1d4bb)
 }
 apronLot(p,55.078,62.307,-20.165,-4.123,0x978984,'lot',.02)
 park(p,56.662,-9.716,pi+.012,0xc6cfd3,1)
 privacyPanels(p,55.302,-8.77,pi*.5,8.566,1.746,0x96806f)
 let end=frontage(p,56.11,-18.003,8.34,6.6,3.221,1.333,0xe2dfce,true,0x817977,.093)
 box(end,1.18,1.341,.024,1.612,2.602,.107,white)
 for(let i=0;i<3;i++)pane(end,1.199,1.313+i*.455,.121,1.219,.368,2)
 for(let x of [68.117,68.821,69.363,70.009])plant(p,x,-5.647,.924,.998,0x486332)
 floweringBorder(p,[[67.916,-5.272],[68.987,-5.127],[70.493,-5.339]],.581,.987,0x486026,[0xdca234,0xa85c25,0xe2be53])
 gardenFringe(p,[69.803,-4.459],[72.362,-4.616],.439,.533,366,[0x4c612f,0x6e822c,0x688341])
}
// Steep roof, reddish edge trim, garage court, and the side dormer at 81.
{
 const q=frontage(p,80.996,-5.674,5.167,11.247,4.191,3.218,0xebe4d7,false,0x967b6b,.488)
 const rust=0x885642
 for(let s of [-1,1]){
  let x=s*.895
  pane(q,x,4.833,.091,.501,1.115,1,rust)
  beam(q,[2.731*s,4.081,.371],[0,7.538,.371],.056,rust)
  drain(q,s*2.602,4.29)
 }
 pane(q,-.435,2.209,.092,1.544,1.433,2,rust,true)
 door(q,1.618,.662,.092,0xeee7dc)
 pane(q,1.615,2.038,.267,.67,1.174,1,rust)
 powerMeter(q,2.39,1.988,3.394)
 lightFixture(q,-1.816,3.047,.119)
 box(q,.873,.319,.553,3.517,.627,1.101,0xa5957c,'wood')
 let steps81=group(-.921,0,.543,-pi*.5,q)
 steps(steps81,0,.02,.605,1.133,4,.366,null,0x9c7857)
 for(let j=0;j<4;j++)box(steps81,0,.535-.147*j,.351+.365*j,1.099,.126,.06,0x8f775e,'wood')
 apartmentRail(q,.935,.664,1.156,3.434,0,0xb9a687)
 const dormer=group(2.357,0,-2.777,pi*.5,q)
 walls(group(0,3.941,0,0,dormer),4.749,1.903,1.546,0xebdfce,.033)
 box(dormer,0,5.801,-.881,4.786,.129,2.674,0x96796a,'roof').rotation.x=.272
 for(let x of [-1.082,1.106])pane(dormer,x,4.899,.104,.745,.923,1,rust)
 let left=group(-2.666,0,-4.912,-pi*.5,q)
 for(let x of [-3.331,.738,2.779])pane(left,x,2.286,.077,.691,1.069,1,rust)
 let g=group(.159,0,-10.561,0,q)
 walls(g,5.412,5.548,6.084,0xe0d6cb,.471)
 hip(g,5.566,5.618,6.135,.683,0x976f58)
 box(g,-3.866,4.579,-2.774,3.588,2.936,5.628,0xe3dbcd,'side')
 box(g,-3.872,6.119,-2.834,3.691,.168,6.001,0x936b50,'roof').rotation.z=.117
 pane(g,-4.196,4.571,.113,.681,.921,1,rust)
 chimneypot(q,-.853,7.389,-4.673,.442,1.782,0x9d6552)
 apronLot(p,70.096,78.37,-21.013,-4.149,0x9a8b82,'lot',.022)
 apronLot(p,83.527,90.109,-16.633,-4.087,0xc7b7a7,'lot',.021)
 let garage=frontage(p,73.872,-21.794,7.338,5.455,3.644,1.096,0xd7cfc0,false,0x6c675d,.176)
 serviceBay(garage,-.793,.063,.114,4.621,2.921,0x897667,1)
 door(garage,2.53,.127,.09,white,true)
 park(p,74.428,-14.336,pi-.004,0xbeaf90,0).scale.setScalar(.942)
 container(p,70.853,-19.076,0x475132)
 container(p,76.733,-20.083)
 const right=frontage(p,87.253,-15.836,4.953,6.964,2.893,1.158,0xe3e4dc,false,0x7f7c77,.175)
 serviceBay(right,-.453,.127,.096,3.133,2.436,white,0)
 door(right,1.773,.215,.132)
 park(p,85.573,-8.441,-.16,0x282b2c,2).scale.setScalar(.887)
 park(p,80.186,-1.941,-pi*.5+.038,0x343843,3)
 grove(p,[[88.218,-22.246,11.371,4.627,0x556e25],[90.761,-19.418,9.713,3.195,0x637824],[73.913,-28.426,10.091,3.341,0x3c592d]])
}
