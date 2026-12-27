// Street View source: Hillcrest at Orlebar (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=7LXg5bJI1dxG7w_7uq8prg&heading=65&pitch=0&fov=100
// The cottage with a shallow centre entry sits forward of the chimney and
// pair of upper windows. Two small trees mask most of its left elevation.
{
 const q=group(78.021,0,-10.592,0,p)
 const paint=0xe5e4c7,rail=0x717e8b
 walls(q,8.176,10.642,4.223,paint,.796)
 gable(q,8.231,10.633,4.182,3.251,paint,0x6c6863)
 pane(q,.13,5.414,.092,.831,1.368)
 for(let x of [-2.562,2.644]){
  pane(q,x,2.421,.086,1.64,1.478,2,white,true)
  box(q,x,1.442,.271,1.761,.293,.31,0x817960,'wood')
  for(let i=-4;i<=4;i++)plant(q,x+.173*i,.278,.184,1.761,pick([0x6e7e3a,0x778539,0x98a437]))
 }
 for(let s of [-1,1]){
  let f=group(s*4.101,0,-5.406,s*pi/2,q)
  for(let u of [-3.714,-.151,3.034])pane(f,u,2.373,.083,.813,1.349)
 }
 let porch=group(.421,0,1.201,0,q)
 walls(porch,2.447,1.322,3.72,0xf1efe6,1.011)
 gable(porch,2.456,1.407,3.697,1.028,0xf2eee2,0x69665c)
 door(porch,.323,1.186,.121,0xebe8da)
 for(let i=-1;i<=1;i++){
  box(porch,.305+i*.183,2.608,.283,.019,.689,.023,0xe7e2d6)
  box(porch,.304,2.608+i*.19,.291,.656,.02,.028,0xe7e2d6)
 }
 box(porch,.16,1.059,.719,2.176,.239,1.414,rail,'wood')
 for(let s of [-.876,1.162]){
  box(porch,s,.946,1.341,.119,1.929,.136,rail)
  box(porch,s,1.911,.76,.102,.097,1.236,rail)
 }
 steps(porch,.744,1.428,1.164,1.132,6,.226,rail,rail)
 borderPath(p,79.188,-6.695,79.083,-4.661,.865,0xbcb5a7)
 apronLot(p,84.184,87.827,-22.379,-4.719,0xc5b197,'lot')
 park(p,86.077,-15.919,.077,0x343f44,1)
 gardenPickets(p,88.103,-5.713,88.058,-13.678,1.249,0xe5e4d4,.104)
 gardenPickets(p,87.593,-5.695,88.259,-5.712,1.206,0xe2e1d8,.107)
 grove(p,[[74.668,-9.917,8.532,2.317,0x63822c],[72.512,-7.69,4.393,1.633,0x749642],[75.315,-7.129,2.217,.899,0x526d31],[82.397,-9.89,5.823,1.717,0x7c9044],[83.59,-7.566,3.614,1.029,0x6f8132],[83.817,-17.44,10.36,2.673,0x415931],[86.718,-23.384,11.85,3.796,0x435627],[90.411,-21.743,10.627,3.754,0x445225]])
 for(let s of [-1,1]){
  for(let i=0;i<7;i++){
   plant(p,79.044+s*range(.872,2.671),range(-8.616,-7.21),.401,range(.419,.898),pick([0x343e26,0x66532c,0x742b26]))
  }
 }
 for(let i=0;i<8;i++){
  let c=pick([0x715b34,0x59622c,0x6c7635,0x95874b])
  plant(p,88.904+range(-.34,.452),-6.327-.896*i,.663,.768+.082*i,c)
 }
}
// No. 8. The open veranda returns on Orlebar, with small suspended boxes,
// a short flight of white stairs, and fine skylight muntins in a hip dormer.
{
 let q=group(102.548,0,-10.781,0,p)
 const w=7.537,d=12.476,c=0xe5dfd3,slate=0x716f6b
 walls(q,w,d,6.406,c,.611)
 hip(q,w+.311,d+.282,6.486,2.519,slate)
 for(let x of [-1.663,1.724])pane(q,x,5.192,.089,.797,1.53)
 let dormer=group(0,0,-.169,0,q)
 box(dormer,0,7.284,-1.445,2.093,1.506,2.94,c,'side')
 hip(dormer,2.104,2.997,8.086,.647,0x5a5955)
 pane(dormer,0,7.379,.116,1.509,.901,3)
 chimneypot(q,-1.534,9.137,-6.989,.671,1.531)
 for(let s of [-1,1]){
  let end=group(s*w*.5,0,-d*.5,s*pi*.5,q)
  for(let x of [-3.255,1.767]){
   pane(end,x,4.981,.092,.793,1.354)
   if(s>0||x>0)pane(end,x,2.051,.072,.812,1.28)
  }
  pane(end,4.214,2.163,.059,.872,1.22)
  drain(q,s*3.644,6.416)
  box(end,0,.402,.061,d,.747,.141,0x6a6562,'cement')
 }
 // West bay and a door under the low roof at the rear of the driveway.
 let bay=group(-4.656,0,-9.361,-pi/2,q)
 walls(bay,2.688,1.091,3.231,c,.641)
 hip(bay,2.757,1.353,3.274,.492,slate)
 pane(bay,-.019,2.137,.116,1.495,1.353,2)
 let rear=group(-3.611,0,-12.331,0,q)
 walls(rear,4.136,3.608,3.289,c,.532)
 hip(rear,4.176,3.688,3.341,.508,slate)
 door(rear,-.955,.543,.108,white)
 steps(rear,-.961,0,.541,1.277,3,.249,null)
 let sun=group(-1.825,0,.609,0,q)
 box(sun,0,2.251,-.472,2.695,2.751,.89,c,'side')
 for(let u of [-1.018,0,1.011]){
  pane(sun,u,2.304,.071,.59,1.793)
  box(sun,u,2.487,.207,.568,.029,.019,white)
 }
 door(q,1.462,1.093,.141,0xf0eee2,true)
 for(let i of [-1,1])box(q,1.462+.102*i,2.353,.311,.021,1.237,.027,white)
 box(q,1.458,2.358,.303,.64,.035,.039,white)
 box(q,.575,2.311,.148,.376,.194,.127,0x574840)
 box(q,0,.904,1.203,7.561,.214,2.422,c,'wood')
 box(q,.008,3.759,1.176,7.959,.172,2.629,0x5c5854,'roof')
 box(q,.008,3.616,1.176,7.975,.163,2.657,white)
 box(q,.009,3.402,2.361,7.694,.243,.196,white)
 for(let x of [-3.472,-1.147,1.102,3.459]){
  box(q,x,2.168,2.293,.171,2.463,.175,white)
  for(let y of [1.164,3.168,3.277])box(q,x,y,2.293,.219,.117,.225,white)
 }
 decal(q,1.082,2.901,2.407,.122,.168,'8','#eeeae3','#2e2e29')
 for(let [x,w] of [[-1.214,4.602],[2.994,.938]]){
  apartmentRail(q,x,1.027,2.292,w,0,white)
  box(q,x,.455,2.317,w,.669,.047,0x7e776b)
  for(let n=0;n<w/.14;n++)box(q,x-w*.5+n*.14,.468,2.369,.046,.688,.043,white)
  for(let j=-2;j<=2;j++)box(q,x,.458+j*.122,2.384,w,.046,.038,white)
 }
 for(let x of [-2.298,-.199]){
  box(q,x,1.926,2.46,.704,.232,.29,0x977258,'wood')
  for(let i=-3;i<=3;i++){
   let v=group(x,2.038,2.459,0,q)
   beam(v,[.071*i,0,0],[.082*i,.106,.058],.036,0x586b23)
  }
 }
 steps(q,1.791,2.291,1.019,1.417,5,.294,white,0xeeece6)
 borderPath(p,104.326,-7.1,104.305,-4.517,1.356,0xe6d7c5)
 apronLot(p,94.116,98.435,-22.933,-4.741,0xa3998d,'road')
 park(p,96.632,-15.677,pi-.053,0x354044,3)
 grove(p,[[99.181,-7.863,.652,.721,0x9a993d],[101.576,-7.221,1.47,1.062,0x905840],[106.512,-7.794,.888,.62,0x5a7528],[99.229,-19.318,1.948,1.002,0x455324]])
 privacyPanels(p,90.284,-20.441,0,4.143,1.878,0xaba9a4)
}
