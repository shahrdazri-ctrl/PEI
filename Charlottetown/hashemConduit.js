// Street View source: Service window facing the lane (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=KHkcyXrh7MCkHBucfpLAzg&heading=186.5&pitch=0.5&fov=25.83
// The rear wall faces away from Fitzroy. From the second Cumberland
// position the red car hides the lower ends of the white pipes.
{
 const p=service,faceZ=-9.576
 for(let [x,y,w,h,c] of [[-1.203,2.609,.211,.297,0xcbc9bc],[-1.467,2.603,.147,.308,0xb5b3ae]]){
  box(p,x,y,faceZ+.071,w,h,.264,c)
  box(p,x,y+.013,faceZ-.068,w*.956,h*.854,.027,aluminium)
  for(let i=0;i<3;i++)box(p,x,y+.061+i*.024,faceZ-.087,w*.6,.011,.01,zinc)
  for(let t of [-1,1])box(p,x+t*w*.302,y-.085,faceZ-.091,.011,.017,.009,iron)
 }
 for(let y of [2.972,3.304]){
  box(p,-1.148,y,-9.495,.102,.231,.137,pearl)
  box(p,-1.148,y,-9.571,.084,.203,.029,0xe0d7c0)
 }
 function route(rows,r,col){
  for(let j=1;j<rows.length;j++)beam(p,rows[j-1],rows[j],r,col)
 }
 route([[-.92,5.045,-9.509],[-1.654,4.626,-9.519],[-1.655,2.687,-9.532],
   [-1.475,2.415,-9.613],[-1.197,2.413,-9.607],[-.987,2.329,-9.556]],.013,iron)
 route([[-1.45,2.588,-9.627],[-1.398,2.361,-9.615],[-1.128,2.357,-9.615],[-.997,2.323,-9.554]],.008,soot)
 route([[-1.786,.862,-9.495],[-1.786,3.199,-9.495],[-2.64,3.192,-9.496],[-2.643,.838,-9.512]],.024,pearl)
 for(let x of [-2.643,-1.786])for(let y of [1.152,2.821]){
  box(p,x,y,-9.486,.057,.047,.158,0xb6b3ab)
  box(p,x,y,-9.536,.041,.018,.013,white)
 }
 box(p,-2.81,3.581,-9.495,.16,.16,.201,0xddd6bf)
 post(p,-2.81,3.566,-9.601,.059,.154,0xc7bc9c).rotation.x=-1.181
 post(p,-2.81,3.537,-9.675,.069,.028,0xf1eed7).rotation.x=-1.181
}
