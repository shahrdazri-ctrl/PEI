// Street View source: Driveway and four parked cars (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=acirODW0pvo1hxXiyQEJOA&heading=318&pitch=0&fov=100
// The open asphalt yard runs back to the four cars. There is a clear
// return along the west face of the chapel, with a narrow paved band at
// the rear of the neighbouring house and a repair along the dropped curb.
{
 const p=euston,save=seed
 seed=96515
 const top=(x,z)=>.061+.698*softstep(26.117,45.93,x)*(1-softstep(177.931,186.809,z))
 for(let j=0;j<6;j++){
  const x=39.418+j*3.386,u=x+3.386
  face(p,[[x,.069,149.736],[u,.069,149.736],[u,top(u,157.139),157.139],[x,top(x,157.139),157.139]],0xa29d94,'road')
 }
 for(let x of [45.73,50.081,54.431]){
  const y=top(x,157.139)
  face(p,[[x,y,157.139],[x+4.353,y,157.139],[x+4.353,y,161.893],[x,y,161.893]],0xa19c95,'road')
 }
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
 // The side fence separates this yard from the three parked cars.
 fence(p,25.939,157.121,26.718,157.103,1.963,0x7d6e59)
 fence(p,26.649,165.746,25.044,169.273,2.023,0x8d816e)
 // The taller segment beside the bay is clad in narrow vertical boards.
 const end=group(25.044,0,169.273,pi*.5,p)
 for(let j=0;j<40;j++){
  box(end,-.119*j,1.356,0,.115,2.691,.098,j%2?0xd6c9ac:0xd2c9b4,'wood')
 }
 for(let u of [-.025,-2.258,-4.632])box(end,u,1.328,-.059,.137,2.687,.113,0xc8b795)
 box(end,-2.298,2.702,.009,4.791,.065,.142,0xd8cbac)
 const post1=group(26.183,0,168.037,0,p)
 post(post1,0,2.921,0,.059,5.746,0x9e8d81)
 for(let i=0;i<5;i++)post(post1,0,.074+i*.108,0,.416-.014*i,.111,0xb5a38d,'cement')
 box(post1,0,5.821,.181,.49,.241,.389,0x454748).rotation.x=-.34
 box(post1,0,5.71,.261,.396,.061,.293,0xe1dcbb,'lamp').rotation.x=-.34
 luminaire(p,26.183,5.52,168.334)
 seed=save
}
