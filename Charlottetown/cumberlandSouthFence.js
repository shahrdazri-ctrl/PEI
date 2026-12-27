// Street View source: Tapered end of grass behind ramp (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=HzExHrZ_ecJ_LvdqBobLlw&heading=87&pitch=-10.5&fov=59.13
// Plank fence behind the row of cabinets, the narrow return across
// the grass, and the rectangular utility hatch near the driveway.
{
 const height=(x,z)=>.088+.067*softstep(315.146,316.52,x)+.082*softstep(316.347,320.442,x)*softstep(141,133,z)
 function bank(x,z){
  const h=height(x,z)
  const mood=softstep(316.318,315.556,x)*softstep(133.617,134.825,z)
  return [h+.044*Math.sin(2*z+.38)*Math.cos(x*2.048)*softstep(315.88,317,x),mood*.602,0,mood*.349]
 }
 gardenSurface(p,315.149,322.431,130.38,152.353,bank,.197)
 gardenSurface(p,322.417,331.186,130.329,134.614,bank,.234)
 function planks(x,z,u,v,top1,top2){
  const d=Math.hypot(u-x,v-z),n=Math.round(d/.154),w=d/n
  const q=group(x,0,z,Math.atan2(z-v,u-x),p)
  for(let i=0;i<n;i++){
   const s=(i+.5)/n,bottom=height(x+s*(u-x),z+s*(v-z))-.016
   const h=top1+(top2-top1)*s+range(-.012,.012)-bottom
   const board=box(q,s*d,bottom+h*.5,range(-.004,.005),w-.005,h,.036,pick([0xb0b1ae,0xa7aaa8,0xb6b7b2,0xbbbbb6]),'wood')
   board.rotation.z=range(-.005,.005)
  }
  for(let j=0,k=Math.ceil(d/2.35);j<=k;j++){
   const t=j/k,h=top1+(top2-top1)*t+.044
   box(q,d*t,h*.5,-.067,.098,h,.097,0xbabcb7,'wood')
   box(q,d*t,h,-.067,.106,.036,.107,0xd5d6d2)
  }
  for(let y of [.359,1.054])box(q,d*.5,y,-.059,d,.083,.049,0xa3a5a3,'wood')
 }
 planks(316.067,134.601,316.019,152.291,1.336,1.38)
 planks(322.419,134.543,316.067,134.601,1.549,1.336)
 const hatch=group(315.531,.153,152.358,-.056,p)
 box(hatch,0,0,0,.673,.105,.698,0x938e84,'cement')
 box(hatch,0,.064,0,.649,.042,.678,0xd4d0c1,'cement')
 for(let s of [-1,1])post(hatch,.246*s,.085,.263*s,.011,.008,0x767672)
 post(p,318.08,1.471,147.231,.059,2.768,0xc4c4bc)
 post(p,318.08,2.854,147.231,.064,.067,0xe6e5df)
 // The broad tree crowns overhang the iron post and mailbox bank.
 for(let [x,z,w,h,tone] of [[317.061,137.719,2.654,6.387,0x5a6528],[317.824,139.715,2.549,7.341,0x53632f],[317.613,141.464,2.611,6.33,0x606d31],[317.11,135.429,2.098,5.221,0x465423]]){
  plant(p,x,z,w,h,tone)
 }
 // Low boughs below the larger crowns follow the top edge of the fence.
 for(const [x,z,w,h,tone] of [[316.59,137.279,1.403,2.867,0x445021],[316.788,139.376,1.558,2.845,0x3f5321],[316.712,140.965,1.236,2.661,0x4d6024],[316.722,142.342,1.517,2.547,0x4c5a1b]])plant(p,x,z,w,h,tone)
 for(let j=0;j<338;j++){
  const t=range(135.511,147.472)
  const s=range(-.234,.641)
  const x=s<0?314.065+s:315.213+s
  const h=s<0?.047:height(x,t)+.009
  patch(p,x,t,range(.021,.115),range(.022,.086),pick([0x7b5236,0x685032,0x9a652c,0xb78958,0xaf7d49,0xa26541]),'plain',h+range(0,.008)).rotateZ(range(0,pi))
 }
}
