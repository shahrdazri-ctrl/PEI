// Street View source: Picket fence (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=X4s7eI5aScpMNBLI-batwA&heading=342&pitch=0&fov=100
// Painted clapboard, paired dormers and the little outbuilding inside the fence.
const corner=home(14.987,3.521,1,.035)
corner.scale.z=.899
{
 const p=corner,c=0xf3e7d4,roofTile=0x927b66,w=11.124,d=8.715
 walls(p,w,d,4.111,c,.865)
 const side=group(w*.5,0,-d*.5,pi*.5,p)
 gable(side,d,10.955,4.105,2.569,c,roofTile)
 let span=group(-4.426,0,-d*.5,-pi*.5,p)
 box(span,0,3.742,-.066,d,1.087,.135,c,'side')
 let slope=box(p,-4.351,3.971,-4.336,2.951,.172,9.279,0x87776b,'roof')
 slope.rotation.z=.267
 box(p,-5.71,3.536,-4.336,.112,.182,9.258,white)
 box(p,-4.316,3.932,.196,2.841,.155,.072,white).rotation.z=.267
 // Twin dormers break the side eave, with an enclosed porch facing Queen.
 for(let [x,dorm,w1] of [[-1.021,-.991,1.202],[2.08,2.864,2.44]]){
  pane(p,x,2.7,.008,w1,1.327,w1>2?3:2)
  for(let j of [-1,1]){
   let xx=x+j*(w1*.5+.159)
   box(p,xx,2.694,.113,.128,1.56,.071,0x8d4845)
   for(let k=0;k<26;k++)box(p,xx,2.014+k*.055,.158,.095,.014,.027,0x783732)
  }
  const win=group(dorm,0,-.197,0,p)
  box(win,0,4.868,-1.362,2.714,1.656,2.724,c,'side')
  gable(win,2.708,2.772,5.69,.653,c,roofTile)
  pane(win,0,5.09,.031,.922,.868,1,white,true)
  for(let j of [-1,1])box(win,1.307*j,4.924,0,.097,1.502,.091,white)
 }
 for(let a of [-1,1])drain(p,a*5.507,4.038)
 patch(root,2.97,-15.524,1.211,12.119,0x97785e,'lot',.046)
 for(let k=0;k<38;k++)box(p,-5.697+k*.302,.153,.886,.295,.286,.163,k%2?0x8c6752:0xa7795e)
 pane(side,-1.275,5.114,.019,1.172,1.257)
 chimney(side,-2.281,3.465,.073,6.513)
 const back=group(.962,0,1.474,0,side)
 house(back,5.122,1.546,3.272,.439,c,true,roofTile,.521)
 door(back,-.869,.905,.056,0x873e31,true)
 pane(back,1.243,1.984,.013,1.882,1.453,2)
 const q=group(2.338,0,2.221,pi*.5,back)
 box(back,0,.717,.654,4.992,.336,1.385,0x8e7965,'wood')
 for(let i=0;i<5;i++)box(back,-.858,.832-.158*i,1.431+i*.227,1.628,.162,.259,stone)
 for(let a of [-1,1]){
  const x=-.849+a*.744
  for(let y of [.981,1.751])beam(back,[x,y,1.181],[x,y-.811,2.446],.027,iron)
  for(let i=0;i<7;i++)post(back,x,1.283-i*.119,1.239+i*.197,.017,.826,iron)
 }
 let end=group(-w*.5,0,-d*.5,-pi*.5,p)
 pane(end,-.958,2.139,.014,1.751,1.247,3)
 door(end,1.039,.877,.03,0x5f443b,true)
 box(end,-.413,.822,.848,4.598,.187,1.786,0xb78175,'wood')
 for(let x of [-2.697,.123]){
  for(let z of [.094,1.711])box(end,x,1.332,z,.078,.971,.078,0x554c4a)
  for(let y of [1.06,1.787])box(end,x,y,.892,.054,.046,1.641,iron)
  for(let k=0;k<8;k++)post(end,x,1.423,.223+.187*k,.018,.748,iron)
 }
 for(let y of [.828,1.039,1.789])box(end,-1.252,y,1.741,2.85,.07,.044,iron)
 for(let k=0;k<5;k++)box(end,1.025,.748-k*.17,1.841+k*.295,1.654,.162,.301,0xa6a39c,'cement')
 for(let a of [.228,1.874]){
  for(let k=0;k<7;k++)post(end,a,1.306-k*.136,1.706+k*.239,.021,.893,iron)
  beam(end,[a,1.782,1.666],[a,.923,3.238],.026,iron)
  beam(end,[a,1.13,1.666],[a,.271,3.238],.017,iron)
 }
 const ac=group(2.541,1.948,.207,0,end)
 box(ac,0,0,0,1.175,.818,.396,0xb8b5ad)
 post(ac,-.118,0,.2,.326,.037,0x655e56).rotation.x=pi/2
 for(let k=-6;k<=6;k++){
  let length=2*Math.sqrt(.326**2-(k*.05)**2)
  box(ac,-.118,.05*k,.227,length,.016,.014,0xa6a095)
  box(ac,-.118+.05*k,0,.234,.014,length,.017,0x958f87)
 }
 box(ac,0,.512,.087,1.397,.063,.708,0x787472).rotation.x=.204
 for(let x of [-.44,.44])box(ac,x,-.421,.013,.092,.062,.459,iron)
 post(ac,.626,.23,-.101,.041,3.183,white)
 beam(ac,[.626,-1.33,-.101],[.342,-1.429,-.07],.041,white)
 for(let x of [-1.163,.184])box(end,x,2.927,.168,.131,.226,.183,iron)
 box(end,.027,3.472,.729,8.992,.136,1.757,0x887764,'roof').rotation.x=.117
 box(end,-.521,.368,1.631,3.544,.654,.131,0xa69687,'wood')
 for(let z of [1.547])box(end,0,3.326,z,9.03,.154,.119,white)
 box(end,0,3.826,.037,8.189,.821,.069,c,'side')
 face(end,[[-4.391,3.405,.083],[4.371,3.405,.083],[.071,5.988,.083]],c,'side')
 for(let a of [-1,1])box(end,a*2.168,4.732,.189,5.198,.128,.201,white).rotation.z=-a*.537
 pane(end,-.219,4.751,.128,.932,1.242)
 box(end,0,5.575,.139,.283,.278,.101,0xb4aca1)
 for(let x=-2.642;x<.066;x+=.21){
  box(end,x,1.418,1.727,.037,.898,.038,0xece7e2).rotation.z=.517
  box(end,x,1.418,1.715,.037,.898,.038,0xdcd9d2).rotation.z=-.517
 }
 for(let j=-10;j<=0;j++){
  box(end,j*.247,.484,1.728,.035,.811,.036,white).rotation.z=.662
  box(end,j*.247,.484,1.74,.035,.811,.036,white).rotation.z=-.662
 }
}
// Shed with trellises and a low lean-to at the side
{
 let p=home(33.301,7.115,1,-.028),c=0xf1e9dc
 house(p,5.71,4.016,2.666,.883,c,true,0x726451)
 door(p,-.513,.171,.04,0xe8e2d4,true)
 box(p,-.513,1.34,.177,.778,1.762,.057,0x434945,'glass')
 box(p,-.513,1.085,.21,.774,.041,.034,white)
 pane(p,.978,2.139,.023,.572,.498)
 for(let x of [.552,1.368])box(p,x,2.14,.091,.158,.563,.051,0x8b4a42)
 for(let x of [-1.876,2.242]){
  for(let j of [-.34,0,.34])beam(p,[x+j*.152,.074,.318],[x+j,2.031,.051],.018,0x736352)
  for(let j=1;j<9;j++)box(p,x,.152+j*.21,.29-j*.029,.09+j*.084,.043,.028,0x796c5a)
 }
 let end=group(-2.861,0,-2.008,-pi/2,p)
 for(let x of [-.661,.661])box(end,x,1.124,.043,1.284,2.149,.085,0xe4e4da,'side')
 for(let x of [-1.311,0,1.311])box(end,x,1.113,.109,.052,2.15,.052,0xafaa9b)
 box(end,0,2.214,.079,2.739,.117,.155,white)
 post(end,0,1.009,.127,.031,.213,iron)
 patch(root,9.531,-27.641,6.233,5.41,0xdcb1a6,'brick',.078)
 for(let k=0;k<17;k++)box(root,6.417,.074,-30.21+k*.321,.131,.084,.312,0xa78b77)
 for(let xx of [3.724,9.307])box(root,xx,.487,-20.506,.135,.951,.132,0xb7a68f)
 fence(root,12.776,-23.658,12.746,-40.647,1.269,0x826d56)
 fence(root,12.733,-23.571,9.826,-23.571,1.225,0x827264)
 let frame=home(28.156,6.615)
 for(let x of [-1.631,1.631])for(let z of [-3.461,0]){
  post(frame,x,1.363,z,.037,2.631,iron)
  beam(frame,[x,2.644,z],[0,3.232,-1.751],.031,iron)
  beam(frame,[x*.563,2.643,z],[x,2.116,z],.024,iron)
 }
 for(let z of [-3.461,0])box(frame,0,2.664,z,3.324,.054,.056,iron)
 for(let x of [-1.631,1.631])box(frame,x,2.664,-1.731,.074,.06,3.473,iron)
 for(let k of [-1,1]){
  let q=group(k*2.128,0,-1.8,-k*pi*.5,frame)
  for(let x of [-.853,.853])for(let z of [0,.466])box(q,x,.369,z,.087,.571,.087,0x66605a)
  for(let i=0;i<4;i++)box(q,0,.602,.072+i*.135,1.971,.071,.127,0x726960,'wood')
  for(let y of [.831,1.009])box(q,0,y,.014,1.957,.149,.059,0x796b57,'wood')
 }
 for(let i=0;i<7;i++)patch(frame,1.675+i*.482,-.151-i*.16,.493,.891,0x9d9281,'cement',.081)
 fence(root,3.454,-20.375,3.482,-22.835,.881,0x988871)
 fence(root,3.497,-24.193,4.395,-37.989,.861,0x897861)
 for(let j=0;j<22;j++){
   let k=j/21
   let x=2.318+k*4.525,s=23.428+.265*Math.sin(pi*k)-.489*k
   let angle=.195*Math.cos(pi*k)-.104
   let pad=box(root,x,.053,-s,.264,.094,1.134,(j%6===5)?0xc4bdae:0xd5cec0,'cement')
   pad.rotation.y=angle
 }
 for(let j=0;j<=5;j++){
  let g=group(4.264,0,-35.964+j*.707,-.36)
  box(g,0,.863,0,.031,.089,.041,0x5b5637)
 }
 let birdhouse=group(4.869,0,-35.643,.018)
 box(birdhouse,0,1.398,0,.104,2.796,.107,wood)
 box(birdhouse,0,2.544,0,.358,.371,.349,0xe2bc6c)
 box(birdhouse,0,2.737,0,.46,.081,.408,0x624c44).rotation.x=.143
 post(birdhouse,-.179,2.56,0,.045,.026,iron).rotation.z=pi*.5
 fence(root,4.395,-37.989,8.142,-40.149,.827,0x948374)
 post(root,5.508,.378,-36.846,.102,.756,0x938c80)
 post(root,5.508,.764,-36.846,.266,.094,0x90836b)
}
