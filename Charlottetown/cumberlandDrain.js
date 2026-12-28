// Street View source: Gutter extension across the flower bed (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=299oVzkirMx9Kfg01iQTIg&heading=192&pitch=-8.5&fov=44.28
// This pipe is mostly hidden in the east-facing view. It turns at
// the foot of the wall and crosses the bare gap between two plants.
{
 const white=0xe3e3db,grey=0xb4b6b5
 const tube=(a,b,w,h,c)=>{
  const d=v(...b).sub(v(...a)),mid=v(...a).lerp(v(...b),.5)
  const baffle=box(p,...mid.toArray(),w,h,d.length(),c)
  baffle.rotation.order='YXZ'
  baffle.rotation.y=Math.atan2(d.x,d.z)
  baffle.rotation.x=-Math.atan2(d.y,Math.hypot(d.x,d.z))
 }
 const A=[301.981,3.124,103.401],B=[301.986,1.201,103.417],C=[302.142,1.058,103.449],D=[303.104,.727,103.554]
 tube(A,B,.093,.108,white)
 tube(B,C,.107,.113,grey)
 tube(C,D,.121,.11,white)
 for(let y of [1.292,2.126,3.023]){
  box(p,301.978,y,103.41,.163,.03,.122,grey)
  box(p,302.061,y,103.408,.011,.013,.027,0x61615d)
 }
 tube(D,[303.121,.721,103.555],.119,.121,grey)
 tube([303.121,.721,103.555],[303.13,.718,103.555],.094,.099,0x4a463f)
 for(let i=0;i<6;i++)box(p,302.757+i*.021,.894-i*.004,103.533,.033,.012,.024,
  i%3?0xb0713f:0x915b32).rotation.y=.634*i
}
