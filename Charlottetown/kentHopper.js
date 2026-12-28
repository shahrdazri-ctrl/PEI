// Street View source: Hopper beside the science wing (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=g0WZlDWuHw2jodmGtx2vNQ&heading=134&pitch=0&fov=47.5
// Dark gate and hopper on the east side of the science building.
// Four posts carry the square filter enclosure above a tapered cone.
{
 const p=group(405.765,1.62,275.251,-.021,euston)
 const tan=0xc4ad86,steel=0x87806f,black=0x363332,rail=0x5d5546
 box(p,0,5.489,0,1.874,2.178,1.347,0xbeaa8a,'sheet')
 for(let s of [-1,1]){
  for(let i=-1;i<=1;i++){
   box(p,i*.924,5.519,s*.686,.043,2.184,.049,steel)
   box(p,.954*s,5.513,.64*i,.054,2.171,.041,steel)
  }
  box(p,0,5.522,s*.696,1.887,.032,.023,0xaaa184)
  box(p,0,6.621,s*.68,1.968,.066,.062,steel)
  for(let t of [-1,1]){
   const x=1.238*s,z=1.072*t
   box(p,x,1.376,z,.103,5.808,.115,steel)
   box(p,x,4.245,z,.144,.208,.178,rail)
   box(p,x,4.302,0,.109,.167,2.269,tan)
   beam(p,[x,-.083,z],[-x,2.659,z],.033,rail)
   beam(p,[x,1.968,z],[x,4.241,0],.039,steel)
   beam(p,[x,-.576,z],[x,1.944,-z],.03,rail)
  }
  box(p,0,4.208,s*1.069,2.592,.201,.093,steel)
  face(p,[[s*.949,4.35,-.692],[s*.949,4.35,.692],[s*.174,2.385,.164],[s*.174,2.385,-.164]],tan)
  face(p,[[-.949,4.35,s*.69],[.949,4.35,s*.69],[.174,2.385,s*.164],[-.174,2.385,s*.164]],0xc9b797)
 }
 post(p,0,1.266,0,.239,2.371,0xaca18a)
 for(let y of [.061,.698,1.986,2.357])post(p,0,y,0,.282,.079,steel)
 box(p,1.167,5.426,.013,.481,1.142,.926,0x694e46)
 box(p,1.427,5.422,.025,.074,1.018,.829,0x42383b)
 box(p,-1.001,6.17,-.361,.199,.486,.304,steel)
 box(p,-1.406,4.311,.092,.978,.103,2.193,steel)
 for(let z of [-.96,.018,1.138])post(p,-1.883,4.867,z,.022,1.092,rail)
 for(let y of [4.874,5.41]){
  beam(p,[-1.881,y,-.962],[-1.881,y,1.144],.022,rail)
  for(let z of [-.962,1.144])beam(p,[-1.881,y,z],[-.951,y,z],.021,rail)
 }
 for(let i=0;i<6;i++){
  const point=j=>[-1.121-.626*Math.sin(j*pi/12),3.484+.646*Math.cos(j*pi/12),-.701]
  beam(p,point(i),point(i+1),.238,steel)
 }
 const duct=[[-1.747,3.239,-.701],[-1.747,2.269,-.701],[-1.826,1.812,-.701],[-2.142,1.468,-.701],[-2.51,1.377,-.701],[-3.786,1.377,-.701]]
 beam(p,duct[0],[-1.747,3.514,-.701],.233,steel)
 beam(p,[-1.121,4.13,-.701],[-.57,4.13,-.701],.238,steel)
 box(p,0,4.371,0,1.947,.131,1.464,steel)
 for(let s of [-1,1]){
  beam(p,[1.216*s,2.424,-1.062],[-1.216*s,4.263,-1.062],.026,rail)
  box(p,1.212*s,3.857,-1.121,.075,.852,.056,rail)
 }
 for(let j=1;j<duct.length;j++)beam(p,duct[j-1],duct[j],.244,0xb7afa6)
 for(let y of [2.039,3.867])post(p,-1.747,y,-.701,.257,.086,0x968875)
 const gate=group(406.47,1.62,274.058,.015,euston)
 // Seen through the residence walk, the fence turns away at the
 // fitted eastern pier. Its return runs behind the hedge toward the court.
 const turn=group(4.053,0,0,-pi/2,gate)
 for(let [q,x] of [[gate,-4.068],[gate,4.053],[turn,4.849],[turn,7.465]]){
  const dy=q===turn?-.018*x:0
  box(q,x,.177+dy,0,.588,2.894,.539,0x996259,'redBlock')
  box(q,x,1.493+dy,0,.628,.069,.588,0x946f58,'cement')
  box(q,x,1.589+dy,0,.673,.117,.642,0xac9076,'cement')
  recordParcel(q,x,0,.588,.539,false,2)
 }
 for(let [q,x,w] of [[gate,0,8.02],[turn,2.425,4.85],[turn,6.157,2.616]]){
  for(let i=-1;i<=1;i++)box(q,x,.314+i*1.177,0,w,.065,.085,black)
  const n=Math.ceil(w/.135)
  for(let k=0;k<n;k++)box(q,x+(k+.5)*w/n-w/2,.31,0,.024,2.387,.027,black)
  if(q===gate)for(let s of [-1,1])beam(q,[x,-.864,-.029],[x+w*s*.5,1.491,-.029],.032,black)
  recordParcel(q,x,0,w,.137,false,2)
 }
}
