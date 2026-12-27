// Street View source: Twin bays (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=G0MShgo3E7IdGos55_MpNQ&heading=335&pitch=6&fov=84.89
// Corner house with two equally spaced projecting bays on Gerald and a
// gabled entrance porch facing Upper Prince. Coordinates are measured on
// both streets and the wings share a single roof frame.
{
 const pale=0xf1e5cb,rust=0x974631,red=0x934434,film=0x723432
 const w=9.302,d=8.531,height=7.131
 const f=frontage(p,128.088,-16.571,w,d,height,3.914,pale,true,red,1.016)
 box(f,0,.557,-d*.5,w+.041,1.051,d+.057,0xaf6543,'redBlock')
 for(let y of [4.161,5.086])box(f,0,y,.034,w+.117,.107,.097,rust)
 for(let x of [-2.467,2.461]){
  const bay=group(x,0,0,0,f)
  const pair=[[-1.794,0],[-.739,1.014],[.741,1.014],[1.794,0]]
  box(bay,0,4.093,.442,1.455,6.329,.896,pale,'side')
  for(let j=1;j<4;j++){
   let [a,b]=pair[j-1],[u,v]=pair[j],l=Math.hypot(u-a,v-b)
   let panel=group(.5*(a+u),0,.5*(b+v),Math.atan2(b-v,u-a),bay)
   box(panel,0,4.068,0,l+.042,6.241,.128,pale,'side')
   box(panel,0,.578,0,l+.034,.839,.131,0xa05d46,'redBlock')
   for(let y of [1.149,4.171,5.117,7.163])box(panel,0,y,.079,l+.065,.096,.092,y===1.149||y>7?white:rust)
   for(let y of [2.908,6.16]){
    pane(panel,0,y,.113,j===2?.904:.618,j===2&&y<5?1.854:1.573,1,white)
    box(panel,0,y+(y<5?1.032:.926),.184,j===2?1.265:.953,.076,.155,0xe1dcd3)
   }
   for(let t of [-1,1])box(panel,t*(l*.5-.023),4.167,.089,.087,5.996,.071,white)
  }
  const cap=group(0,0,1.208,0,bay)
  gable(cap,3.719,3.579,7.221,1.945,pale,rust)
  box(cap,0,7.169,-.729,3.694,.144,1.548,0xe1d7c1)
  box(cap,0,7.236,.034,3.729,.051,.045,0xaca495)
  for(let s of [-1,1]){
   for(let j=1;j<=4;j++)box(cap,j*.364*s,9.018-j*.396,.097,.079,.174,.227,white)
  }
 }
 for(let x of [-w/2,w/2])drain(f,x,height+.042)
 // Tall gable over the right-hand side and suspended porch baskets.
 const u=group(w/2,0,-d*.5,pi/2,f)
 for(let x of [-1.315,1.103])pane(u,x,8.118,.116,.782,1.396)
 pane(u,1.992,5.627,.086,.819,1.47)
 pane(u,-2.621,2.423,.097,.973,1.737)
 pane(u,2.765,2.423,.094,1.041,1.752)
 door(u,1.061,.976,.09,0x83523b)
 wallLantern(u,.242,2.754,.181)
 box(u,0,.842,.908,8.091,.191,1.948,0x99795a,'wood')
 box(u,0,.449,1.816,8.033,.658,.062,0xe8dbca,'chain')
 for(let x of [-3.938,-1.436,.261,1.967,3.971]){
  for(let [y,h,r] of [[.52,.934,.18],[2.039,2.342,.141],[1.081,.291,.198],[3.111,.203,.211]])box(u,x,y,1.737,r,h,r,white)
 }
 for(let [a,b] of [[-3.898,.228],[2.032,3.966]]){
  for(let y of [1.106,1.783])box(u,(a+b)*.5,y,1.749,b-a,.081,.107,white)
  for(let x=a+.155;x<b;x+=.146)box(u,x,1.435,1.74,.043,.644,.043,white)
 }
 let canopy=group(0,3.655,.838,0,u)
 canopy.rotation.x=.254
 box(canopy,0,0,.129,8.664,.192,2.468,red,'roof')
 box(canopy,0,-.128,1.331,8.751,.203,.112,white)
 steps(group(1.054,0,1.847,0,u),0,0,.959,1.521,5,.297,0x8e7651,0x997c5e)
 pathSlope(u,1.058,3.251,1.057,8.63,1.006,()=>.02,'cement',0xcebfaf,4)
 for(let x of [-2.549,-.435,2.795]){
  post(u,x,3.069,1.714,.012,.506,0x5b5a53)
  post(u,x,2.798,1.738,.177,.174,0x59372b)
  onSite(u,x,1.739,(X,Z)=>sprigColumn(X,Z,2.873,.477,.648,0x628333))
 }
 for(let x of [-3.536,-2.667,-1.227,2.676,3.801])plant(u,x,2.426,.96,1.692,0x77872b)
 floweringBorder(u,[[-3.668,2.37],[-.42,2.442]],.953,.755,0x4e5e2b,[0xddd9ce,0xddc1ce,0xe7dfe6,0xe39ac7])
 plant(u,-1.377,6.213,.731,.438,0x9b7a51)
 const g=group(2.023,0,-8.553,0,f)
 walls(g,4.226,5.426,4.709,pale,.776)
 gable(g,4.226,5.426,4.72,1.969,pale,0x863e32)
 const out=group(4.155,0,-10.94,pi*.5,f)
 for(let x of [-1.64,1.453])wallLantern(out,x,2.89,.071)
 door(out,-1.094,.821,.063,0x5f5e4f)
 box(out,-1.127,3.289,.596,2.137,.116,1.521,rust,'roof').rotation.x=.212
 pane(out,.712,2.073,.106,.789,1.447)
 steps(group(-1.069,.023,.217,0,out),0,0,.788,1.222,4,.347,0x3f4143)
 chimneypot(f,-2.772,11.288,-4.735,.486,1.23)
 // Open gallery on the other side on both levels
 let back=group(-4.65,0,-6.632,-pi/2,f)
 for(let x of [-.831,1.807])for(let y of [2.739,5.927])pane(back,x,y,.086,.929,1.649)
 for(let x of [-1.918,.072,1.994])box(back,x,3.518,1.878,.161,6.981,.161,white)
 for(let y of [.958,4.143]){
  box(back,.033,y,.97,4.161,.178,2.027,0xd9c6ac,'wood')
  for(let v of [.221,.931])box(back,.027,y+v,1.874,4.013,.089,.089,white)
  for(let j=-12;j<13;j++)box(back,.151*j,y+.574,1.875,.052,.708,.054,white)
 }
 box(back,0,6.904,1.103,4.326,.158,2.464,red,'roof').rotation.x=.159
 fence(p,111.179,-14.546,123.337,-15.512,1.263,0xa95043)
 fence(p,123.331,-15.495,123.335,-20.771,1.224,0x94372e)
 for(let x of [123.346,125.489,133.837])plant(p,x,-14.996,1.468,1.468,0x777f26)
}
