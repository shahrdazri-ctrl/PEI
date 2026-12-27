// Street View source: The Fitzroy stop (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=PaDgJeMH_4heUAT612koyQ&heading=137&pitch=2&fov=100
// Same axes as Euston. The side streets are almost perpendicular at
// Fitzroy. Keep the measured 1.5 m shift of the lane across the stop.
const fitzroy=group(0,0,120.5,0,euston)
const belowFitzroy=[
 [-187.218,-8.264,4.365],[-183.334,-8.215,4.406],
 [-180.982,-8.156,4.476],[-175.092,-8.021,4.576],
 [-169.94,-7.878,4.712],[-164.237,-7.767,4.808],[-159.936,-7.689,4.852],
 [-157.081,-7.64,4.93],[-153.91,-7.578,4.96],[-149.65,-7.493,5.011],[-140.289,-7.41,5.033],
 [-134.633,-7.384,4.96],[-129.619,-7.263,4.641],[-126.621,-7.219,4.594]
]
const fitzroyCuts=[
 [-36.138,-4.021,4.42],[-28.704,-4.067,4.447],[-18.335,-4.119,4.513],
 [-11.411,-4.147,4.557],[-9.16,-4.161,4.621],[-6.722,-4.126,4.613],
 [-.821,-4.079,4.627],[5.323,-4.164,4.575],[7.913,-4.189,4.606],
 [13.669,-4.16,4.622],[19.049,-4.117,4.671],[20.53,-4.116,4.85],
 [22.473,-4.122,6.051],[27.664,-4.08,6.123],[29.517,-4.046,4.724],
 [34.254,-4.032,4.751],[36.341,-4.021,4.843],[37.932,-4.01,6.27],[42.377,-4.007,6.343],
 [46.092,-4.031,6.342],[50.273,-4.096,6.465],[55.557,-4.137,6.614],
 [60.374,-4.211,6.755],[66.18,-4.258,6.892],[70.895,-4.329,6.978],
 [76.225,-4.381,7.002],[79.64,-4.365,7.041],[83.245,-4.342,7.023],
 [86.512,-4.305,7.041],[90.335,-4.29,7.081],[93.745,-4.308,7.098],
 [96.731,-4.336,7.118],[101.864,-4.327,7.119],[104.642,-4.272,7.138],
 [109.815,-4.222,7.161],[113.624,-4.245,7.127],[116.381,-4.208,7.078],
 [120.194,-4.216,7.097],[124.938,-4.206,7.11],[128.39,-4.185,7.124]
]
{
 const p=fitzroy,save=seed
 seed=642897
 const ash=0xb4acaa,line=0xe6e3d8,amber=0xe1ba63
 const lower=curvingRoad(hillsborough,belowFitzroy,0xb1a9a5,.0324,[false,false])
 const side=curvingRoad(p,fitzroyCuts,ash,.0311,[false,false])
 // Only the north edge on the east arm carries a sidewalk at the curb.
 side.walk(0,7.913,128.39,1.341,[[7.91,9.246],[25.637,31.463],[35.723,38.771],[81.307,89.153],[90.312,102.484],[112.32,115.354],[118.097,127.168]])
 lower.walk(0,-187.218,-126.621,1.361,[[-170.041,-166.643],[-155.76,-152.683],[-147.626,-144.395],[-127.733,-126.614]])
 lower.walk(1,-187.218,-126.621,1.266,[[-187.249,-186.941],[-165.771,-152.831],[-127.381,-126.619]])
 function separatedWalk(i,a,b,width,inset,gaps=[]){
  const dir=i?1:-1
  const n=Math.ceil((b-a)/1.469)
  const profile=x=>[x,side.edge(x,i+1)+dir*inset(x),side.edge(x,i+1)]
  for(let j=0;j<n;j++){
   const [x,z,l]=profile(a+(b-a)*j/n),[u,t,r]=profile(a+(b-a)*(j+1)/n-.011)
   const drop=gaps.some(([lo,hi])=>u>lo&&x<hi)
   const y=drop?.051:.111
   face(p,[[x,y,z],[u,y,t],[u,y+.012,t+dir*width],[x,y+.012,z+dir*width]],pick([0xcbbfb0,0xe1d4c6,0xcfc5b6]),'cement')
   face(p,[[x,y,z],[u,y,t],[u,.018,t],[x,.018,z]],0x817d71)
   for(let k of [x,u]){
    const t=k===x?z:profile(k)[1]
    face(p,[[k,y,t],[k,y+.012,t+dir*width],[k,.012,t+dir*width],[k,.012,t]],0x948778)
   }
   const len=Math.hypot(x-u,l-r),yaw=-Math.atan2(r-l,u-x)
   const curb=group((x+u)*.5,0,(l+r)*.5,yaw,p)
   box(curb,0,y*.452,dir*.063,len,.907*y,.139,0xc3b9a7,'cement')
   walkStrips.push([axis(p,x,z+dir*.5*width),axis(p,u,t+dir*.5*width),width])
  }
 }
 separatedWalk(0,-36.138,-9.16,1.344,x=>2.329+softstep(-28,-11,x)*.164)
 separatedWalk(1,-36.138,-9.16,1.367,x=>2.092+.044*Math.sin(x*.23))
 separatedWalk(1,7.913,58.783,1.349,x=>7.069-side.edge(x,2),[[24.034,27.13],[35.9,40.429],[56.713,58.788]])
 side.walk(1,58.783,128.39,1.33,[[58.779,60.211],[95.675,104.91],[125.41,128.391]])
 const fan=[-.706,.0338,.21]
 // Each ramp has its own curb profile. The inner nodes also describe
 // the edge of the tarmac, so there are no triangular gaps at the corners.
 function turn(points){
  let A=points[0]
  for(let n=1;n<points.length;n++){
   const B=points[n]
   const [x,z,a,b,h]=A,[u,t,c,d,l]=B
   face(p,[[x,h,z],[u,l,t],[c,l+.016,d],[a,h+.016,b]],0xd9ccbe,'cement')
   face(p,[[x,.011,z],[u,.011,t],[u,l,t],[x,h,z]],0x928578)
   face(p,[[a,h+.016,b],[c,l+.016,d],[c,.021,d],[a,.021,b]],0xb5a695)
   face(p,[[x,.0338,z],[u,.0338,t],fan],ash,'road')
   walkStrips.push([axis(p,(x+a)*.5,(z+b)*.5),axis(p,(u+c)*.5,(t+d)*.5),1.284])
   A=B
  }
 }
 turn([[-6.974,-6.016,-8.28,-6.016,.047],[-7.25,-5.224,-8.651,-5.54,.054],[-7.926,-4.518,-9.16,-5.404,.085],[-9.16,-4.161,-9.16,-5.451,.104]])
 turn([[5.309,-6.016,6.565,-6.016,.047],[5.679,-5.141,6.935,-5.715,.05],[6.614,-4.476,7.361,-5.626,.047],[7.913,-4.189,7.913,-5.53,.049]])
 turn([[-7.219,6.121,-8.58,6.121,.047],[-7.437,5.353,-8.81,6.406,.044],[-8.11,4.81,-9.121,6.399,.049],[-9.16,4.621,-9.16,6.504,.048]])
 turn([[4.594,6.121,5.86,6.121,.048],[4.936,5.27,6.082,5.776,.055],[5.942,4.837,6.952,6.042,.067],[7.913,4.606,7.913,5.781,.071]])
 for(let [a,b,c,d] of [[-6.974,-6.016,5.309,-6.016],[-7.219,6.121,4.594,6.121]]){
  face(p,[[a,.0338,b],[c,.0338,d],fan],ash,'road')
 }
 // The grass verges on three sides bring the footways away from traffic.
 for(let [x,z,u,t,w] of [[-8.288,-5.669,-8.459,-7.269,1.278],[-8.569,5.688,-8.842,7.429,1.293],[5.59,5.611,7.467,7.748,1.483]]){
  pathSlope(p,x,z,u,t,w,(x,z)=>.041+softstep(5.673,7.112,Math.abs(z))*.059,'cement',0xdbcebd,3)
 }
 function pad(x,z,rot,h){
  const q=group(x,h,z,rot,p)
  box(q,0,0,0,1.111,.025,.623,0xd5a951)
  for(let j=0;j<9;j++)for(let k=0;k<5;k++)box(q,(j-4)*.12,.014,(k-2)*.112,.039,.012,.034,0xc89b4c)
 }
 pad(-7.926,5.992,pi*.5,.067)
 pad(-8.503,5.24,0,.069)
 pad(5.252,6.844,pi*.5,.119)
 pad(7.334,5.327,0,.082)
 // Crossing outlines, broad stop bars and westbound lane separators.
 const stripe=(x,z,u,t,w,colour=line)=>ribbon(p,x,z,u,t,w,colour,'plain',.0458)
 for(let x of [-8.849,-7.314,5.605,7.241])stripe(x,-4.113,x+.025,4.641,.17)
 stripe(9.675,-4.168,9.67,4.637,.454)
 stripe(-7.247,4.927,4.638,4.951,.178)
 stripe(-7.202,6.551,4.613,6.585,.177)
 stripe(-.742,8.946,4.153,8.952,.419)
 stripe(-.749,8.867,-.876,33.404,.103,amber)
 stripe(-.876,33.404,-1.176,49.44,.103,amber)
 stripe(-1.176,49.44,-1.456,66.718,.103,amber)
 stripe(9.988,1.179,26.411,1.223,.106)
 stripe(-21.395,1.207,-8.992,1.203,.1)
 for(let x of [-35.928,-29.438,-23.48,28.377,34.993,40.635,46.59,52.564,58.64,64.616,70.597,76.53,82.576,88.631,94.643,100.621,106.644,112.729,118.761,124.804])stripe(x,1.225,x+1.721,1.231,.096)
 for(let x of [20.644,36.223]){stripe(x,4.6,x,2.653,.086,amber);stripe(x-.484,2.65,x+.489,2.65,.081,amber)}
 for(let x of [24.692,38.211])noParkingRoundel(p,x,5.548,pi*.5)
 for(let x of [44.886,55.985,64.249,75.858]){
  const z=side.edge(x,2)
  stripe(x,z,x,z-2.018,.085,amber)
  stripe(x-.513,z-2.018,x+.516,z-2.018,.079,amber)
 }
 for(let x of [45.214,62.236,75.642]){
  const z=side.edge(x,1)
  stripe(x,z,x,z+2.103,.089,amber)
  stripe(x-.473,z+2.103,x+.476,z+2.103,.078,amber)
 }
 noParkingRoundel(p,58.812,5.684,pi*.5)
 for(let x of [97.294,103.367])noParkingRoundel(p,x,5.917,pi*.5)
 grate(p,58.711,-.916,.284)
 grate(p,67.896,.17,.293)
 grate(p,88.617,4.938,.356)
 grate(p,4.128,5.897,.284)
 grate(p,-6.284,3.88,.23)
 grate(p,31.086,.36,.287)
 for(let j=0;j<39;j++){
  let x=range(-34.038,126.849),z=range(-3.839,4.22)
  const row=[[x,z]]
  for(let k=0;k<11;k++)row.push([x+=range(-.166,.293),z+=range(-.288,.24)])
  pavedPath(p,row,range(.011,.028),0x695d54,'plain',.0382)
 }
 seed=save
}
