// Street View source: Gravel tracks and garden fence (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=fOHxGPHVi9hkp_1LFwkLNw&heading=62&pitch=-7&fov=73.5
// The driveway under the maple is two worn tracks. It narrows and
// disappears into grass before the fence at the rear of the lot.
{
 const p=street,save=seed
 seed=3471461
 const lane=z=>204.907-.044*(z-7)+.136*Math.sin(.509*(z-6))
 const tire=(x,z)=>Math.abs(Math.abs(x-lane(z))-.804)
 const wear=(x,z)=>{
  const r=tire(x,z)+.039*Math.cos(z*5.549+x*.964)+.029*Math.sin(17.26*z-x*1.739)
  const broad=softstep(13.92,6.862,z)
  return (1-softstep(.211+broad*.172,.529+broad*.481,r))*softstep(22.332,16.343,z)
 }
 const height=(x,z)=>.024+.071*softstep(8.724,6.875,z)+.016*(1-wear(x,z))+.006*Math.sin(1.781*z-x)
 gardenSurface(p,202.517,207.466,6.861,23.298,(x,z)=>{
  const d=wear(x,z)
  return [height(x,z),d,.061*d,.498*d+.197]
 },.134)
 const chips=[0xad9178,0x99958a,0xb2a791,0x927557,0x7e776b,0xd0b79a,0x65574c]
 const leaves=[0x86532d,0xa66432,0x766935,0x78602d,0x9f5930,0xcd8a4c,0xb58a31,0x835026,0xa25732]
 for(let k=0;k<1330;k++){
  const z=range(6.943,20.068),x=lane(z)+pick([-1,1])*(.78+range(-.71,.69))
  if(wear(x,z)<range(-.076,.772))continue
  const a=range(.007,.036),b=a*range(.53,1.55),y=height(x,z)+range(.001,.009)
  face(p,[[x-a,y,z],[x+a*.438,y+.011,z-b*.931],[x+a,y,z+b*.116],[x-a*.259,y,z+b]],pick(chips))
 }
 for(let k=0;k<796;k++){
  const x=range(199.721,206.62),z=range(6.747,16.23)
  if(z>10.2&&x<201.336)continue
  const y=z<6.913?.112:x>=202.529?height(x,z)+.007:.013
  const a=range(.016,.058),b=a*range(.646,1.22),c=pick(leaves)
  face(p,[[x-a,y,z],[x-a*.62,y+.013,z-b],[x+.56*a,y+.006,z-.724*b],[x+a,y,z+b*.435],[x,y,z+b]],c)
 }
 // The asphalt repair on the road stops just short of the sidewalk.
 const joint=[[202.255,5.237],[202.498,4.748],[203.252,4.792],[205.175,4.71],[206.634,4.773],[206.963,4.877],[206.946,5.231]]
 for(let j=0;j<joint.length;j++){
  const [a,b]=joint[j],[x,z]=joint[(j+1)%joint.length]
  face(p,[[a,.043,b],[x,.043,z],[204.683,.043,5.01]],0xb8afb1,'road')
  ribbon(p,a,b,x,z,.028,0x766962,'plain',.045)
 }
 // Front edge of the board fence and upright rails on the other side.
 function boards(x,z,u,v,h){
  const len=Math.hypot(u-x,v-z),n=Math.round(len/.148),f=group(x,0,z,Math.atan2(u-x,v-z),p)
  for(let i=0;i<n;i++){
   let top=h+range(-.028,.038)+.044*Math.sin(i*.111),a=(i+.5)*len/n
   const c=pick([0x796f62,0x776c60,0x716861,0x6f6758,0x736962,0x847c70])
   box(f,0,top*.5+.032,a,.056,top-.064,len/n-.008,c,'wood')
  }
  for(let a of [.275,h-.212])box(f,-.063,a,len*.5,.079,.099,len,0x93806b,'wood')
  let d=Math.max(1,Math.round(len/2.597))
  for(let k=0;k<=d;k++){
   const b=k*len/d
   box(f,-.127,h*.51,b,.116,h+.153,.117,0x927d63,'wood')
   box(f,-.127,h+.092,b,.123,.034,.128,0x817361)
  }
  shade(f,0,len*.5,1.629,len+1.429)
 }
 boards(201.417,10.416,200.67,20.389,1.578)
 boards(200.67,20.389,200.572,26.36,1.481)
 boards(200.57,26.36,206.375,26.414,1.613)
 // A short ladder hangs on the fence across the far end.
 const ladder=group(202.547,1.119,26.222,pi-.021,p)
 for(let y of [-.153,.153])box(ladder,0,y,.018,2.924,.041,.068,0xb4afa9)
 for(let j=-4;j<=4;j++)post(ladder,j*.316,0,.018,.017,.291,0xb7b5ae)
 for(let j of [-1,1])box(ladder,j*1.437,0,.018,.107,.359,.076,j===-1?0xb4543b:0x999994)
 for(let [x,z,c] of [[201.924,10.836,0x28292b],[202.552,10.919,0x343337],[203.172,11.002,0x354735]])container(p,x,z,c)
 box(p,203.645,.462,11.016,.274,.907,.069,0xb5a98e,'wood').rotation.z=-.334
 beam(p,[200.917,.084,13.981],[198.881,.079,11.769],.058,0xddd9ca)
 for(let z of [11.967,16.952,23.602]){
  gardenFringe(p,[201.772-.061*(z-11),z],[201.594-.062*(z-11),z+1.96],.181,.295,149,[0x766537,0x506633,0x65532d,0x805639])
 }
 for(let [x,z,w,h,c] of [[201.186,8.488,3.038,11.342,0x455027],[201.444,8.263,2.157,8.493,0x754521],[200.948,8.407,2.627,9.303,0x515e29]]){
  onSite(p,x,z,(a,b)=>tree(a,b,h,w,c,21,.818))
 }
 for(let i=0;i<6;i++){
  const a=i*1.047
  beam(p,[201.159+.497*Math.cos(a),-.024,8.416+.449*Math.sin(a)],[201.16+.223*Math.cos(a),.409,8.413+.209*Math.sin(a)],.075,0x493e35)
 }
 seed=save
}
