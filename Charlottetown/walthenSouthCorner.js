// Street View source: Walthen south hip (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=31EKz2QiE5RYKtRF0-bnJw&heading=108&pitch=0&fov=100
// Hillcrest corner. The enclosed sunroom projects beyond the eaves;
// a black window frame wraps to both returns above a white lattice.
{
 const chalk=0xe9e6da,trim=0x3d3633
 const f=group(-81.569,0,14.638,pi,p)
 f.scale.set(1,.955,.916)
 walls(f,7.992,10.654,7.257,chalk,.642)
 hip(f,8.217,10.892,7.421,2.639,0x433e3b)
 for(let [x,y,w,n] of [[-2.484,5.93,.827,1],[1.898,5.862,.931,1],[1.836,3.184,2.179,2]]){
  pane(f,x,y,.091,w,1.722,n,trim)
  for(let i=0;i<n;i++){
   let u=x+(i+.5-.5*n)*w/n
   box(f,u, y+.036,.214,w/n-.117,.056,.028,0xc8c1ba)
  }
 }
 for(let [x,z,rot] of [[-.252,-.668,0],[3.518,-6.142,pi*.5],[-3.628,-5.119,-pi*.5]]){
  let q=group(x,0,z,rot,f)
  box(q,0,8.218,-1.094,2.684,1.747,2.242,chalk,'side')
  pane(q,0,8.313,.124,1.712,.934,2,trim)
  hip(q,2.723,2.278,9.136,.721,0x514946)
 }
 chimneypot(f,1.144,10.603,-4.177,.629,2.454,0x814631)
 let a=group(4.024,0,-5.253,pi*.5,f)
 for(let [x,y,w,h,n] of [[-2.86,3.439,.969,.736,1],[1.568,2.783,1.861,1.613,2],[4.023,2.838,1.019,1.592,1],[1.591,5.449,.964,1.436,1],[4.046,5.432,.991,1.495,1]]){
  pane(a,x,y,.071,w,h,n,trim)
 }
 heatPump(a,2.052,2.146,.221)
 for(let i of [-3.581,1.648,4.065])pane(a,i,.343,.123,.992,.364,2,0xc5c2b9)
 let b=group(-4.028,0,-5.353,-pi*.5,f)
 for(let x of [-3.987,-1.869,2.838])pane(b,x,5.911,.127,.941,1.528,1,trim)
 door(b,-1.461,.576,.115,0x5c4d41)
 steps(b,-1.461,.21,.544,1.471,3,.296)
 const hut=group(-1.243,0,2.511,0,f)
 box(hut,0,1.493,-1.203,4.368,1.185,2.597,white,'side')
 for(let [x,z,a,n] of [[-2.177,-1.199,-pi*.5,13],[2.177,-1.199,pi*.5,13],[0,.074,0,23]]){
  let k=group(x,0,z,a,hut)
  for(let i=0;i<n;i++)box(k,(i-(n-1)*.5)*.19,.469,0,.083,.886,.073,0xb2b4ad)
  for(let j=1;j<=6;j++)box(k,0,.144*j,.016,n*.191,.061,.034,0xb9b5b0)
 }
 for(let i of [-1,1]){
  let q=group(i*2.207,0,-1.188,i*pi*.5,hut)
  pane(q,0,2.971,.071,2.424,1.854,3,trim)
  for(let j=0;j<8;j++)box(q,(j-3.5)*.302,3.569,.211,.042,.648,.023,trim)
  box(q,0,3.214,.211,2.512,.057,.03,trim)
 }
 for(let x of [-1.721,.921]){
  let w=x<0?.908:2.305
  pane(hut,x,2.974,.071,w,1.842,x<0?1:2,trim)
  let n=x<0?3:7
  for(let j=1;j<n;j++)box(hut,x-w*.5+j*w/n,3.545,.216,.031,.654,.021,trim)
  box(hut,x,3.206,.216,w,.058,.032,trim)
  box(hut,x,2.589,.201,w-.089,.947,.024,0xc9bca1)
 }
 door(hut,-.727,1.138,.197,white,false)
 box(hut,-.727,3.519,.238,.91,.612,.081,0x666159,'glass')
 box(hut,0,4.296,-1.224,4.593,.722,2.777,0xd9d5cc,'side')
 hip(hut,4.418,2.61,4.662,.413,0x3e3834)
 box(hut,0,4.574,.226,4.773,.121,.127,0x27272a)
 box(hut,.181,1.728,.179,.529,.218,.196,trim)
 box(hut,.181,1.842,.212,.554,.041,.235,0x484b4d)
 steps(hut,-.726,.202,1.128,1.668,6,.308,0x26262a,0x6f5949)
 for(let i=1;i<=6;i++)box(hut,-.727,1.132-(i-.5)*.188,.183+i*.307,1.639,.192,.041,0x6b5443,'wood')
 borderPath(p,-79.588,7.52,-79.621,10.152,1.061,0xa28e74)
 grove(p,[[-86.42,8.971,16.131,5.631,0x435733]])
 beam(p,[-86.431,.068,8.967],[-86.213,6.566,8.949],.318,0x807668)
 beam(p,[-86.328,2.963,8.989],[-85.45,7.36,8.916],.183,0x766f63)
 hydrant(p,-88.02,10.777)
 cornerStop(p,-88.328,12.626,0)
 signPost(p,-88.334,12.629,0,'HILLCREST','WALTHEN')
 // The open wooden fire escape on the driveway side of the house.
 for(let x of [-77.346,-76.269])for(let z of [20.88,22.32,25.663,27.058])box(p,x,3.77,z,.104,7.54,.101,0x98765a,'wood')
 for(let i=0;i<2;i++){
  const z=i?20.848:25.746,y=i?6.951:3.529
  box(p,-76.85,y-.121,z+.648,1.379,.223,1.402,0xa48869,'wood')
  apartmentRail(p,-76.21,y,z+.662,1.314,pi*.5,0x997e63)
  apartmentRail(p,-76.847,y,z+(i?0:1.331),1.311,0,0x997e63)
  let s=group(-76.836,i?3.421:0,z+(i?1.325:.004),i?0:pi,p)
  steps(s,0,0,3.536,1.211,17,.213,0x806343,0xa28563)
 }
}
// INCLUDE hillcrestFlats
// INCLUDE walthenCourt
