// Street View source: Driveway and four parked cars (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=acirODW0pvo1hxXiyQEJOA&heading=318&pitch=0&fov=100
// The open asphalt yard runs back to the four cars. There is a clear
// return along the west face of the chapel, with a narrow paved band at
// the rear of the neighbouring house and a repair along the dropped curb.
{
 const p=euston,save=seed
 seed=96515
 const top=(x,z)=>.061+.698*softstep(26.117,45.93,x)*(1-softstep(177.931,186.809,z))
 const sections=[25.371,26.702,28.579,31.641,35.693,39.844,42.435,45.736]
 for(let j=1;j<sections.length;j++){
  const a=sections[j-1],b=sections[j]
  for(let k=0;k<16;k++){
   const u=157.129+k*1.866,t=u+1.866
   face(p,[[a,top(a,u),u],[b,top(b,u),u],[b,top(b,t),t],[a,top(a,t),t]],0xb2aaa2,'road')
  }
 }
 for(let z of [183.866,184.475]){
  const a=z>184?34.661:33.06,b=45.597
  pathSlope(p,a,z,b,z,1.269,(x,t)=>top(x,t)-.014,'road',0x79706d,9)
 }
 pathSlope(p,43.611,181.896,45.761,181.902,.961,(x,t)=>top(x,t)+.021,'cement',0xcdbfab,4)
 for(let j=0;j<23;j++){
  const x=range(26.762,43.028),z=range(164.412,182.74)
  pathSlope(p,x,z,x+range(-.7,1.48),z+range(.677,1.531),.023,(x,t)=>top(x,t)-.015,'plain',0x615a53,4)
 }
 // The chapel return on the east has its own single-car lane.
 pathSlope(p,67.227,186.882,67.234,167.74,3.482,.064,'road',0x928a86,1)
 for(let [x,z,a,c,k] of [[32.708,160.211,-.014,0x5c6267,1],[35.416,160.281,pi-.018,0x222429,1],
  [38.125,160.409,.046,0x394050,0],[40.913,160.56,.023,0xe8e8e1,1]]){
  const q=group(x,top(x,z)-.029,z,0,p)
  q.rotation.z=Math.atan((top(x+.952,z)-top(x-.952,z))/1.904)
  park(q,0,0,a,c,k)
 }
 park(group(0,.053,0,0,p),67.143,181.464,.056,0xe2e1db,1)
 // The two plain retaining fences visible at the rear and side.
 fence(p,26.688,155.095,31.389,155.861,1.863,0xa28b69)
 fence(p,31.389,155.861,36.787,155.868,1.992,0x877967)
 fence(p,26.649,165.746,26.691,169.569,1.924,0x8d816e)
 const post1=group(27.336,0,166.691,0,p)
 post(post1,0,2.492,0,.054,4.902,0x92918a)
 box(post1,0,4.934,.181,.49,.241,.389,0x454748).rotation.x=-.34
 box(post1,0,4.823,.261,.396,.061,.293,0xe1dcbb,'lamp').rotation.x=-.34
 luminaire(p,27.336,4.65,166.988)
 seed=save
}
