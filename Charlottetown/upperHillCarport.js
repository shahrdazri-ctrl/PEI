// Street View source: Blue bungalow and carport (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=A5ztpJw7zkHgdzLBx2WwtA&heading=41&pitch=1&fov=100
// One off-centre ridge runs over the front windows and the open carport.
// The right-hand slope is much longer than its opposite number.
{
 const q=group(-125.652,0,12.032,pi,p),c=0x778897,pearl=0xecebe3,slate=0x484747
 const w=6.875,d=11.947
 walls(q,w,d,3.927,c,1.419)
 box(q,-3.298,4.124,-d*.5,.286,.623,d,c,'side')
 const profile=[[-3.704,4.346],[.763,5.974],[8.766,3.12]]
 for(let z of [0,-d]){
  face(q,[[-3.439,3.905,z],[-3.439,4.42,z],[.763,5.964,z],[3.456,5.011,z],[3.456,3.904,z]],c,'side')
  face(q,[[3.431,3.141,z],[3.431,4.996,z],[8.538,3.188,z],[8.538,3.142,z]],c,'side')
 }
 for(let s of [-1,1]){
  let [u,y]=profile[1+s],[a,h]=profile[1],dist=Math.hypot(a-u,h-y)
  let beamRoof=group((a+u)*.5,(h+y)*.5,-d*.5,0,q)
  beamRoof.rotation.z=Math.atan((h-y)/(a-u))
  box(beamRoof,0,0,0,dist+.183,.135,d+.832,slate,'roof')
  for(let s of [-1,1])box(beamRoof,0,-.013,s*(d*.5+.399),dist+.121,.202,.087,pearl)
 }
 for(let [x,y] of [[-3.703,4.269],[8.747,3.049]])box(q,x,y,-d*.5,.147,.158,d+.898,pearl)
 box(q,3.352,4.044,-d*.5,.198,1.808,d,c,'side')
 box(q,0,3.89,.031,w,.255,.124,c,'side')
 for(let i=0;i<6;i++){
  let y=4.016+i*.289,u=Math.max(-3.423,.762-(5.93-y)*2.764),t=Math.min(8.461,.762+(5.93-y)*2.815)
  if(t>u)box(q,(u+t)*.5,y,.044,t-u,.026,.047,0x718590)
 }
 function slider(wall,x,y,w,h){
  box(wall,x,y,.045,w+.166,h+.151,.143,white)
  let widths=[.223,.542,.235],start=x-w*.5
  for(let [i,percent] of widths.entries()){
   let v=percent*w,u=start+v*.5
   box(wall,u,y,.151,v-.079,h-.013,.036,i===1?0x777e83:0x405362,'glass')
   if(i===1)for(let j=0;j<7;j++)box(wall,start+.063+j*(v-.148)/6,y,.171,.047,h-.064,.013,0xadb2ab)
   start+=v
  }
  box(wall,x,y-h/2-.058,.114,w+.233,.091,.222,white)
 }
 slider(q,-1.763,3.769,1.945,.513)
 slider(q,1.541,3.149,2.344,1.572)
 pane(q,-1.361,.987,.053,1.652,.625,2)
 pane(q,2.161,.982,.053,1.546,.633,2)
 const flank=group(-3.439,0,-5.923,-pi*.5,q)
 for(let u of [3.815,1.513,-.879,-4.057])pane(flank,u,2.954,.025,1.439,1.294,2)
 box(q,3.452,2.317,.046,.144,4.615,.17,pearl)
 drain(q,3.247,4.867)
 chimney(q,1.889,5.267,-8.851,2.664)
 let dish=group(2.779,5.707,-.277,1.178,q)
 beam(q,[2.995,4.174,.138],[2.911,5.982,-.284],.032,iron)
 post(dish,0,.267,0,.32,.074,0xd1d0c8).rotation.x=1.27
 beam(dish,[0,-.103,0],[0,.108,.451],.023,0x858482)
 box(dish,0,.119,.437,.093,.128,.17,0x858482)
 for(let [x,h] of [[-2.481,1.714],[.572,1.819],[2.748,1.723],[4.039,1.694]]){
  fountainGrass(q,x,1.197,h,1.392,undefined,284)
  bushlet(x)
 }
 function bushlet(x){gardenFringe(q,[x-.572,.981],[x+.51,1.275],.341,.952,121,[0x455625,0x647732,0x849544])}
 apronLot(q,3.496,8.67,-11.88,1.003,0xc0b4a7,'cement',.064)
 apronLot(q,3.378,8.645,.832,4.958,0x8c8074,'road')
 for(let z of [-.014,-5.377,-11.755]){
  box(q,8.317,1.578,z,.151,3.154,.151,pearl)
  box(q,8.317,.321,z,.274,.631,.279,0xb0ada3,'cement')
  beam(q,[8.31,2.415,z],[7.527,3.176,z],.069,white)
  beam(q,[8.271,2.416,z],[8.268,3.104,z-.739],.063,white)
 }
 box(q,8.314,3.092,-5.935,.197,.215,12.049,0xe2e2dd)
 box(q,5.982,3.118,0,5.147,.102,.139,c)
 box(q,5.988,3.176,-5.937,5.041,.101,11.88,0x9d978f)
 box(q,4.343,1.574,-.033,.149,3.148,.166,pearl)
 box(q,3.94,1.55,-3.206,.882,3.098,4.549,c,'side')
 entryGlass(group(4.363,0,-2.872,pi*.5,q),0,.411,0,white)
 steps(group(4.434,0,-2.872,pi*.5,q),0,.075,.486,1.162,3,.239,null)
 shade(q,5.997,-4.514,7.694,14.408)
 park(p,-132.234,16.514,pi+.014,0x202126,0)
 container(p,-129.384,12.334,0x2e5134)
 container(p,-129.639,11.538,0x3b5b39)
 // Two high-visibility tops are hanging above the front of the drive.
 beam(q,[3.529,3.056,.004],[8.325,3.071,.061],.01,0x82755c)
 for(let [x,t] of [[4.959,0xb4d622],[6.258,0xe67229]]){
  const garment=group(x,2.924,-.035,range(-.206,.152),q)
  let shape=[[-.094,.025],[-.241,-.022],[-.346,-.233],[-.239,-.284],[-.182,-.194],[-.211,-.722],[.217,-.698],[.185,-.198],[.241,-.279],[.342,-.221],[.227,-.016],[.084,.022],[.046,-.038],[-.074,-.038],[-.094,.025]]
  for(let j=1;j<shape.length;j++){
   let [a,h]=shape[j-1],[b,k]=shape[j]
   face(garment,[[a,h,.014*Math.cos(a*32)],[b,k,.014*Math.cos(b*32)],[0,-.133,.048]],t)
  }
  for(let i of [-1,1])beam(garment,[0,.069,0],[.197*i,-.013,0],.011,0x958965)
  beam(garment,[0,.069,0],[.019,.142,0],.011,iron)
  box(garment,0,-.485,.051,.389,.047,.016,0xd8dcac)
 }
 grove(p,[[-134.892,17.948,11.907,3.188,0x486229],[-131.381,25.657,10.569,4.071,0x374d1d]])
}
