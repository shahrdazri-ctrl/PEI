// Street View source: White porch (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=XQ_RKHphvoDggYgPt3mPBQ&heading=335&pitch=0&fov=100
// From the white porch past the lane beside the car wash. No inferred side streets
// are constructed here. The lane is extended in its own survey frame.
{
 const saved=seed,p=eden
 seed=111429
 let porchHouse=frontage(p,86.47,-10.08,7.3,13.72,5.4,2.71,0xeeeae1,false,0x999b9d,.861)
 for(let i of [-1,1]){
  pane(porchHouse,i*1.38,5.32,0,.695,1.274)
  drain(porchHouse,i*3.56,5.42)
 }
 pane(porchHouse,-1.61,2.68,0,1.52,1.32,2)
 let q=group(1.92,0,2.26,0,porchHouse)
 gable(q,3.82,2.39,3.91,.783,0xebe6d7)
 box(q,0,3.83,-1.11,3.93,.14,2.38,0xf6f1e5)
 box(q,0,.567,-1.14,3.73,1.137,2.3,0x795f4c)
 for(let i=-10;i<=10;i++)box(q,i*.176,.6,.019,.082,1.09,.1,0x948672)
 for(let s of [-1,1]){
  box(q,s*1.18,1.67,0,1.21,1.19,.121,0xe8e7dd,'side')
  box(q,s*1.777,1.67,-1.12,.115,1.19,2.27,0xe7e6dc,'side')
  for(let x of [.597,1.76])box(q,s*x,2.49,0,.125,2.735,.127,white)
 }
 door(porchHouse,1.83,1.14,0)
 pane(porchHouse,2.95,2.59,0,.72,1.013)
 deck(q,0,1.56,1.139,.08,wood,false,6)
 for(let s of [-1,1])beam(q,[s*.726,2.12,0],[s*.726,.693,1.92],.033,wood)
 heatPump(porchHouse,-1.29,1.69)
 let end=group(3.65,0,-7.09,pi*.5,porchHouse)
 pane(end,2.11,2.41,0,.77,1.17)
 for(let k of [-5.74,-4.21])pane(end,k,2.625,0,1.128,1.357,2)
 pane(end,-2.84,4.49,0,1.157,.53,2)
 for(let k of [-5.27,3.11])pane(end,k,.617,.007,1.07,.409,2)
 heatPump(end,3.54,1.24)
 container(p,92.44,-23.05);container(p,91.65,-23.08,0x3a5731)
 pavedPath(p,[[88.39,-6.01],[89.66,-3.55]],1.07,0xcabfac,'cement')
 plant(p,87.77,-5.9,.826,.68)
 plant(p,82.68,-8.34,2.06,3.83)
 for(let [x,z,col,wide] of [[98.06,12.29,0xabc2d3,true],[122.13,11.99,0xdfdbd3,false]]){
  const w=wide?6.3:6.23,h=wide?5.99:6.13
  const houseMain=frontage(p,x,z,w,14.65,h,1.82,col,false,0x929592,.224)
  for(let y of [1.89,4.837])pane(houseMain,1.585,y,0,1.243,1.227,2)
  pane(houseMain,-.743,4.828,0,.632,1.244)
  let doorway=group(-1.18,0,1.74,0,houseMain)
  walls(doorway,3.72,1.89,2.86,col)
  box(doorway,0,3.17,-.927,4.19,.18,2.38,0x83888e,'roof').rotation.x=.271
  box(doorway,0,2.852,.201,4.22,.157,.189,0xf3f3ec)
  for(let d of [-1,1]){
   box(doorway,d*2.051,3.17,-.927,.104,.169,2.437,white).rotation.x=.271
   face(doorway,[[d*1.858,2.846,.012],[d*1.858,3.48,-1.841],[d*1.858,2.846,-1.841]],col,'side')
  }
  door(doorway,-.966,.19,0,white)
  door(group(1.86,0,-.91,pi*.5,doorway),.105,.187,0,white)
  pane(doorway,.876,1.694,0,.537,1.19)
  box(doorway,-.181,1.578,.118,.264,.336,.217,iron)
  lightFixture(doorway,-.182,2.391)
  drain(doorway,1.75,2.83)
  for(let s of [-1,1]){
   const side=group(w*.501*s,0,-7.31,s*pi*.5,houseMain)
   for(let a of [-4.79,1.455]){
    pane(side,a,4.59,0,a<0?.657:.738,a<0?1.18:.632)
    if(!wide)pane(side,a,1.653,0,a<0?.621:.891,1.161)
   }
   if(!wide){
    heatPump(side,.296,.647)
    door(side,2.46,.158,0)
    if(s>0){
     let arm=group(4.99,3.925,.31,1.04,side)
     beam(arm,[0,-.28,-.48],[0,.17,.36],.04,iron)
     post(arm,0,.17,.367,.321,.096,0x91908c).rotation.x=.8
     beam(arm,[0,-.019,.53],[0,-.118,.764],.021,iron)
    }
   }
   for(let j=0;j<2;j++)container(p,x+s*(w*.51+.51+.636*j),z+.917,j?0x333c3c:0x36492c)
  }
  drain(houseMain,w*.49,h)
  if(wide)plant(p,x+.36,z-2.37,.998,1.28,0x562630)
  else plant(p,x-.91,z-.366,.4,.631,0x51682e)
  apronLot(p,x-6.85,x-3.52,5.35,26.48,0xc3c1be,'road')
  apronLot(p,x+3.69,x+7.05,5.35,19.76,0xc8c7bd,'road')
  pavedPath(p,[[x+2.18,z-1.82],[x+4.7,z-2.42]],.774)
  let extension=group(0,0,-14.59,pi,houseMain)
  house(extension,5.31,3.91,3.021,.989,col,true)
 }
 stackCones(p,110.59,32.59,2.76,10.62)
 for(let x of [103.98,109.66,120.28])plant(p,x,38.18,4.93,10.57)
 fence(p,100.46,30.65,121.22,30.91,1.469,0x917961)
 for(let x of [101.8,108.41,115.97])grate(p,x,3.278)
 roadRun(p,120,208,-3.75,4.29,0xb9babb,[false,false])
 promenade(p,120,208,4.279,1.49,[],.086)
 for(let i=0;i<3;i++){
  patch(p,127+i*13.51,-1.42,13.5,4.57,0xb2b0ae,'road',.033)
 }
 patch(p,149.56,2.63,45.819,3.16,0x94949a,'road',.035)
 // INCLUDE wash
 // INCLUDE autoElectric
 seed=saved
}
