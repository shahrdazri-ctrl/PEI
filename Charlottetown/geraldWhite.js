// Street View source: White shutters (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=w4oYKfRbjb3Pcbr80Z2YdQ&heading=335&pitch=6&fov=91.88
// Two façades and the gravel drive between them. Shutter, sill, screen
// and landing depths are distinct so the side views read consistently.
{
 const first=frontage(p,48.152,-7.287,7.31,10.631,5.591,2.59,0xf2efe7,false,0x7a8489,.771,'sheet')
 const panel=(q,x,y,w,h,trim,split=1,grid=false)=>{
  pane(q,x,y,.081,w,h,split,white,grid)
  shutterPair(q,x,y,.102,w,h,trim)
 }
 const accent=0x3c4044
 panel(first,1.493,2.867,1.631,1.499,accent,2)
 for(let x of [-1.546,1.377])panel(first,x,4.842,.829,1.433,accent)
 door(first,-1.261,1.203,.067,0xf0ede4,true)
 wallLantern(first,-1.269,3.617,.091)
 channelLetters(first,-2.05,2.706,.171,.169,.271,'5','#2e2e2b','800')
 for(let u of [-1,1]){
  let side=group(3.686*u,0,-4.953,u*pi*.5,first)
  pane(side,u*2.713,2.789,.061,1.206,.914,2)
  pane(side,-u*2.148,2.718,.083,1.299,1.476,2)
  if(u<0){
   for(let x of [1.479,2.591])pane(side,x,4.962,.0798,.615,1.128)
   door(side,3.881,1.451,.072)
  }else{
   shutterPair(side,2.713,2.789,.095,1.235,.899,accent)
   shutterPair(side,-2.148,2.718,.118,1.329,1.482,accent)
  }
  drain(first,3.685*u,5.677)
  beam(first,[3.712*u,.691,.262],[4.42*u,.207,1.167],.051,0xd9dddb)
 }
 // Raised fenced deck to the west
 const deckA=group(-4.763,0,-3.51,0,first)
 box(deckA,0,1.281,-.07,2.329,.212,5.074,0xb59879,'wood')
 for(let x of [-1.01,1.017])for(let z of [2.191,-2.304])box(deckA,x,.824,z,.153,1.112,.161,wood)
 privacyPanels(deckA,-1.19,2.327,pi/2,4.933,1.762,0xcfac86)
 deckA.children.at(-1).position.y=1.343
 privacyPanels(deckA,-1.194,2.303,0,2.317,1.747,0xd0b592)
 deckA.children.at(-1).position.y=1.343
 box(deckA,-.821,1.936,2.417,.491,.166,.093,0x302c2b)
 steps(group(-1.283,.163,.065,0,first),0,.22,1.083,1.494,5,.331,0x323436)
 const sage=0xa5bfaf,green=0x94c5b7
 const second=frontage(p,61.318,-7.595,8.122,9.493,6.756,1.691,0xece9db,true,0x736e63,.977)
 box(second,0,.5,.023,8.027,.957,.091,green,'block')
 for(let x of [-1.366,1.93])panel(second,x,5.581,.902,1.282,sage,1,true)
 panel(second,1.967,2.951,1.624,1.432,sage,2,true)
 const porch=group(-1.629,0,2.066,0,second)
 walls(porch,3.311,2.103,3.907,0xefece7,.943)
 box(porch,0,.519,-.947,3.288,.971,2.031,0x87b1a5,'cement')
 for(let x of [-1.641,1.644])box(porch,x,.513,-1.022,.131,.986,2.13,green,'cement')
 gable(porch,3.385,2.085,3.899,1.069,0xf5f3eb,0x666968)
 pane(porch,0,2.969,.093,2.407,1.507,3,white,false)
 for(let x of [-1.366,1.366])box(porch,x,2.968,.112,.253,1.576,.114,sage,'wood')
 let left=group(-1.677,0,-1.033,-pi/2,porch),right=group(1.673,0,-1.033,pi/2,porch)
 pane(right,0,2.917,.046,1.321,1.407,2,white,false)
 door(left,.296,1.838,.067)
 channelLetters(left,-.381,3.229,.111,.176,.277,'7','#364137','700')
 box(left,0,1.767,.711,1.898,.158,1.378,white,'wood')
 box(left,0,.942,1.333,1.913,1.383,.042,white,'chain')
 for(let k of [0,1]){
  let q=group(.931*k,0,1.398,k*pi/2,left)
  let len=k?1.416:1.954
  if(k)q.position.z=.713
  for(let u=0;u<=10;u++)box(q,(u/10-.5)*len,2.269,.02,.062,.946,.071,white)
  for(let y of [1.931,2.739])box(q,0,y,0,len+.103,.099,.105,white)
 }
 steps(group(-.976,.241,.751,-pi/2,left),0,0,1.593,1.36,8,.304,0x949592)
 for(let dir of [-1,1]){
  let q=group(dir*4.085,0,-4.587,dir*pi/2,second)
  panel(q,dir*.976,5.467,1.113,.762,sage)
  panel(q,dir*1.556,2.874,1.154,.828,sage,2)
  pane(q,-2.92*dir,5.282,.068,.945,1.017)
  drain(second,dir*4.113,6.799)
 }
 chimneypot(second,.591,9.48,-4.919,.538,1.063)
 const slope=(x,z)=>{
  let t=T.MathUtils.smoothstep(-z,2.547,7.218)
  let drive=T.MathUtils.smoothstep(x,51.969,53.976)*T.MathUtils.smoothstep(-x,-57.262,-55.854)
  let top=.437*T.MathUtils.smoothstep(x,41.912,45.324)*T.MathUtils.smoothstep(-x,-52.794,-50.512)+.312*T.MathUtils.smoothstep(x,56.173,57.421)*T.MathUtils.smoothstep(-x,-68.361,-64.538)
  let h=.025+t*(.108+top)+.266*T.MathUtils.smoothstep(-z,7.321,14.556)
  return [h,0,Math.max(drive,T.MathUtils.smoothstep(-x,-44.71,-42.816)),.064]
 }
 gardenSurface(p,42.781,67.954,-21.722,-2.442,slope,.248)
 const gx=(x,z)=>slope(x,z)[0]
 pathSlope(p,54.852,-2.489,54.671,-15.84,3.141,gx,'washed',0xd8bd9f,23)
 park(group(0,.341,0,0,p),54.703,-13.576,3.159,0xeceeeb,0)
 for(let col of [-.793,0,.793]){
  for(let j=0;j<7;j++){
   const y=3.604-.043*j
   box(porch,col-.199-j*.0087,y,.207,.331-.038*j,.049,.029,0xc9c2b9)
   box(porch,col+.199+j*.0087,y,.207,.331-.038*j,.049,.029,0xcfcbc2)
  }
 }
 for(let j=0;j<3;j++)container(group(0,.387,0,0,p),56.69,-8.197-j*.708,j===0?0x262828:0x2e3f34)
 gardenFringe(p,[45.494,-3.367],[51.894,-3.399],.404,.142,603,[0x779138,0xada545,0x436a27],gx)
 gardenFringe(p,[48.174,-6.678],[50.593,-6.768],.407,.336,319,[0x9e9836,0x8f982c,0xb9ab49],gx)
 for(let i=0;i<76;i++){
  let x=range(47.934,50.811),z=range(-6.895,-6.341),y=gx(x,z)+range(.154,.322)
  part(p,new T.IcosahedronGeometry(1,0),x,y,z,.043,.039,.043,pick([0xffdf71,0xebe1b4,0xecd45e]))
 }
 for(let [x,z] of [[58.716,-4.948],[59.879,-5.028],[61.691,-6.121],[62.142,-6.32],[64.197,-6.513]]){
  let h=gx(x,z)
  onSite(p,x,z,(u,s)=>sprigColumn(u,s,h+.319,.392,.376,pick([0x647541,0x657639,0x71913d])))
  gardenFringe(p,[x-.079,z+.079],[x+.334,z],.281,.36,87,[0x8d9c49,0x8f923b],gx)
 }
 for(let [x,z,h] of [[44.041,-5.823,.669],[65.189,-7.479,.994],[66.718,-7.398,.874]])plant(p,x,z,.542,h,0x5c7026)
}
