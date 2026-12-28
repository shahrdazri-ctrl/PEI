// Street View source: Brick path to the porch at 154 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=DbO-0ywbB0arpTbadzer5Q&heading=29&pitch=1&fov=61.67
// Between the tall fence and the first of the two maple trunks.
// The footpath is clay paving with a wider concrete pad at the porch.
{
 const p=euston,save=seed
 seed=154671
 function lawn(x,z){
  const y=.088+.298*softstep(314.484,320.241,x)+.047*softstep(320.31,328.314,x)
  const landing=.514+.025*softstep(325.78,328.76,x)
  const porch=softstep(314.444,324.187,x)*softstep(4.741,1.532,Math.abs(z-170.25))
  const side=.105+.295*softstep(314.312,318.362,x)+.328*softstep(318.542,337.219,x)+.147*softstep(325.84,332.65,x)
  const ground=y+porch*(landing-y)
  return (ground+(side-ground)*softstep(171.762,174.123,z))*softstep(157.041,158.267,z)*softstep(344.976,339.344,x)
 }
 gardenSurface(p,314.436,342.812,157.041,174.123,(x,z)=>[lawn(x,z),0,0,.18],.264)
 walkLot(p,314.381,342.812,157.041,174.123)
 const centre=x=>169.81+.441*softstep(314.45,324.061,x)
 for(let i=0;i<49;i++){
  const x=314.43+i*.196
  for(let j=-4;j<=4;j++){
   const z=centre(x)+.134*j
   const at=(a,b)=>[a,lawn(a,b)+.024,b]
   const end=x+.193
   face(p,[at(x,z-.065),at(x,z+.065),at(end,z+.065),at(end,z-.065)],pick([0xb98e75,0xb58a73,0xc19b84,0xb69981,0xbc9682]),'cement')
  }
 }
 for(let i=0;i<7;i++){
  const a=324.005+i*.358,b=a+.357
  const at=(x,z)=>[x,lawn(x,z)+.031,z]
  face(p,[at(a,168.838),at(a,171.674),at(b,171.674),at(b,168.838)],0xd3bda7,'cement')
 }
 for(let i=0;i<11;i++){
  const x=316.071+i*1.817,z=157.687+.046*i
  const y=lawn(x,z)
  box(p,x,y+.849,z,.097,1.782,.118,0xc8c1b5,'wood')
  if(i===10)break
  for(let j=0;j<13;j++){
   const u=x+.119+j*.131,v=z+.0029*j
   box(p,u,lawn(u,v)+.861,v,.128,1.678,.043,0xb6b2a7,'wood')
  }
  for(let h of [.176,1.543])beam(p,[x,y+h,z+.059],[x+1.817,lawn(x+1.817,z+.046)+h,z+.105],.042,0xa29481)
  recordParcel(p,x+.903,z+.027,1.821,.114,false,2)
 }
 for(let [x,z,w,h,c] of [[325.416,158.103,5.21,13.421,0x3f521c],[325.081,165.847,1.433,2.287,0x666822],
   [325.092,167.054,1.247,1.915,0x656424],[324.057,166.366,1.349,1.876,0x59601d],
   [324.112,167.549,.813,1.272,0x797036],[325.385,173.821,1.416,1.925,0x81753b],
   [325.524,175.449,1.497,1.454,0x534e19],[324.416,173.143,.807,1.025,0x777132]]){
  plant(p,x,z,w,h,c)
 }
 recordParcel(p,325.416,158.103,.425,.424,false,2)
 for(let j=0;j<185;j++){
  const x=range(323.191,326.884),z=range(172.45,174.116),h=range(.076,.425),y=lawn(x,z)
  beam(p,[x,y,z],[x+range(-.153,.124),y+h,z+range(-.131,.156)],.009,pick([0xa0a153,0x887643,0x797133]))
 }
 seed=save
}
