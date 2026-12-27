// Street View source: Upper Hill • small blue (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=leT5eIG87B4yMqVAUgK5Og&heading=245&pitch=0&fov=100
// The first blue gable has a shallow two-window strip, black shutters
// and a small, unroofed wood stoop. The green house beyond has a deep
// enclosed porch and photovoltaic panels on both slopes.
{
 const dusk=0x333339,grey=0xbac8d4,sea=0x7a8d8d,cream=0xede9df
 function edgePane(wall,x,y,z,w,h,n=1,col=cream){
  box(wall,x,y,z,w+.118,h+.137,.135,col)
  for(let j=0;j<n;j++){
   let a=x+(j-.5*(n-1))*w/n
   box(wall,a,y,z+.082,w/n-.05,h-.029,.061,0x5f6a6d,'glass')
   if(j<n-1)box(wall,a+w/(2*n),y,z+.103,.044,h,.098,col)
  }
  box(wall,x,y-.5*h-.052,z+.075,w+.195,.063,.234,col)
 }
 const a=group(-134.938,0,-5.173,0,p),w=6.144,d=12.639,h=5.484
 box(a,0,.18,-d*.5,w,.354,d,0x908577,'cement')
 box(a,0,2.883,-d*.5,w,5.221,d,grey,'cedar')
 gable(a,w,d,h,3.469,grey,0x7e7770)
 for(let s of [-1,1]){
  box(a,s*w*.5,h*.5,0,.128,h,.121,cream)
  drain(a,s*(w*.5-.007),5.566)
  let wall=group(w*.5*s,0,-d*.5,pi*.5*s,a)
  for(let [u,y,w,h] of (s<0?[[1.553,2.37,1.543,1.201],[-3.215,2.407,1.188,1.221]]:[[.35,2.563,.865,.667],[2.742,2.491,.88,.652],[1.024,4.929,.977,.477]]))edgePane(wall,u,y,.044,w,h)
 }
 for(let j=0;j<15;j++){
  box(a,0,.494+j*.364,.022,6.078,.039,.044,0x9faebc)
  box(a,0,.578+j*.364,.023,6.056,.113,.038,0xb1c0cc,'cedar')
 }
 for(let [x,y,w,h,n] of [[-1.187,4.958,1.802,.764,2],[1.787,4.953,.841,.759,1],[-.991,2.317,2.133,1.149,3]]){
  edgePane(a,x,y,.087,w,h,n)
  shutterPair(a,x,y,.098,w,h,dusk)
  if(n===3)for(let j=0;j<9;j++)box(a,x+.276+j*.063,y,.206,.027,h-.078,.019,0xc5bfb3)
 }
 box(a,2.066,1.967,.063,.967,2.223,.102,cream)
 box(a,2.061,1.965,.129,.793,2.13,.067,0x29272b)
 edgePane(a,2.061,2.425,.182,.571,.986,1,0x998976)
 box(a,2.061,1.411,.189,.633,.689,.043,dusk)
 box(a,1.139,1.601,.162,.514,.251,.281,iron)
 box(a,1.139,1.709,.181,.579,.073,.317,dusk)
 lightFixture(a,1.384,2.645,.084)
 let stoop=group(1.923,0,.233,0,a),cedar=0xae9a7c
 box(stoop,0,.739,.327,2.244,.138,.968,cedar,'wood')
 steps(stoop,0,.821,.714,1.081,4,.252,null,cedar)
 for(let s of [-1,1]){
  box(stoop,.951*s,.689,.759,.094,1.434,.098,cedar)
  plankGuard(stoop,1.036*s,.812,.354,.967,s*pi*.5,cedar)
  box(stoop,.477*s,.498,1.673,.079,1.034,.079,cedar)
  box(stoop,.477*s,1.177,.771,.087,.927,.087,cedar)
  beam(stoop,[s*.473,1.583,.712],[s*.475,1.011,1.75],.052,cedar)
  box(stoop,.741*s,1.505,.769,.587,.105,.114,cedar)
  for(let j=0;j<3;j++)box(stoop,s*(.565+j*.134),1.098,.779,.056,.665,.056,cedar)
 }
 borderPath(a,1.923,1.978,1.816,3.262,.939)
 shade(stoop,0,.796,4.311,4.317)
 chimney(a,1.393,6.908,-6.812,2.01)
 apronLot(a,-3.16,.984,.101,1.793,0x94785a,'lot')
 for(let j=0;j<7;j++){
  let u=-2.87+.507*j
  plant(a,u,.738+range(-.183,.551),range(.52,.737),range(.937,1.402),pick([0x577330,0x60732a,0x4d642d,0x6f4734]))
  fountainGrass(a,u,2.022,range(.593,.981),.449,undefined,57)
 }
 floweringBorder(a,[[-2.716,1.738],[-.313,1.247],[.631,1.683]],.736,.424,0x536123,[0xc67240,0xb48159,0xb25547])
 shade(a,0,-5.574,9.226,18.478)
 shade(a,0,.301,10.333,3.671)
 apronLot(p,-141.04,-138.131,-17.96,-.584,0xe4d3bc,'lot')
 park(p,-139.922,-5.247,.206,0x555866,1)
 apronLot(p,-146.286,-141.038,-23.774,-.432,0x8d8988,'road')
 privacyPanels(p,-146.617,-26.827,0,14.941,1.862,0x9e8365)
 container(p,-143.212,-19.731,0x436137)
 plant(p,-143.199,-23.957,2.651,9.982,0x506524)
 // INCLUDE upperHillSolar
}
