// Street View source: Returns at the receiving steps (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=DRyEcBTgyutilY5xygO3WQ&heading=274&pitch=-3.5&fov=51.3
// Brown precast steps, three treads below the landing, four risers.
{
 const q=group(180.092,0,111.489,-.004,p)
 const slab=0xa18b7d,mix=0xb5a093,edge=0x897468
 const w=2.194
 for(let k=0;k<4;k++){
  const y=.997-k*.182,a=k?1.521+(k-1)*.302:-.095,b=1.521+k*.302
  box(q,0,(y+.059)*.5,(a+b)*.5,w,y-.109,b-a-.002,slab,'cement')
  box(q,0,y-.016,(a+b)*.5,w+.011,.032,b-a+.012,mix,'cement')
  box(q,0,y-.048,b-.002,w-.009,.008,.019,edge)
  for(let i=0;i<22;i++){
   const x=range(-1.078,1.078)
   box(q,x,y-.074+range(-.069,.028),b,.021,.008,.002,pick([edge,0xa49185,0xad9280]))
  }
 }
 // Rounded pipe elbows are independent of the concrete nosings. On
 // both sides the upper tube doubles back on itself at the bottom.
 for(let s of [-1,1]){
  const rail=group(s*1.021,0,0,0,q)
  function run(points,r=.019){
   for(let j=1;j<points.length;j++)beam(rail,[0,...points[j-1]],[0,...points[j]],r,0xa4abae)
  }
  function elbow(h,z,a,b,r){
   return Array.from({length:7},(_,j)=>[h+Math.cos(a+(b-a)*j/6)*r,z+Math.sin(a+(b-a)*j/6)*r])
  }
  for(let [a,y,z] of [[1.524,.997,1.88],[2.347,.451,1.345]]){
   post(rail,0,(y+z)*.5,a,.015,z-y,0x8b9597)
   post(rail,0,y+.012,a,.035,.023,0x717778)
   for(let dz of [-.031,.031])post(rail,0,y+.027,a+dz,.006,.011,steel)
  }
  run([[1.021,.122],...elbow(1.853,.174,-pi*.5,0,.052),[1.895,1.478],[1.88,1.544],[1.367,2.313],
   [1.348,2.363],...elbow(1.284,2.557,0,pi*.5,.064),...elbow(1.131,2.557,pi*.5,pi,.064),[1.067,2.347]])
  run([[1.45,.123],[1.443,1.481],[1.426,1.553],[.879,2.347]],.015)
  box(rail,0,1.79,.093,.061,.113,.061,steel)
 }
 recordParcel(q,0,-.132,w+.1,.309,false,1)
 // Match foot height across the landing and the four stair risers.
 const top=(_,z)=>[.997-.182*Math.min(3,Math.max(0,Math.ceil((z-1.521)/.302)))]
 const [X,Z]=axis(q,0,0),e=q.matrixWorld.elements
 banks.push({X,Z,ca:e[0],sa:-e[2],x1:-1.093,x2:1.093,z1:.009,z2:2.43,sample:top})
}
