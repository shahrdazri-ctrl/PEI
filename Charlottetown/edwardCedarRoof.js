// Street View source: Two peaks and two shed dormers (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=By7F3nJthWUqyarzn8YB0Q&heading=227&pitch=21&fov=62.48
// Two sharp wall gables and a shallow shed over each outside sash.
// Carry the main roof between the valleys, stopping the fascia at
// each opening rather than crossing the glass.
{
 const p=cedarFront,cream=0xf2ebdf,drip=0xccc5b9,tile=0x9a8c78
 const front=.361,top=3.895,peak=7.677,half=6.954,mid=-3.444
 const slope=(peak-top)/(front-mid)
 const at=y=>front-(y-top)/slope
 face(p,[[-half,top,-7.249],[-half,peak,mid],[half,peak,mid],[half,top,-7.249]],tile,'roof')
 box(p,0,peak,mid,13.936,.113,.162,0x716355,'roof')
 box(p,0,top-.082,-7.234,13.918,.156,.106,cream)
 function roof(l,r,lo=top,hi=peak){
  face(p,[[l,lo,at(lo)],[r,lo,at(lo)],[r,hi,at(hi)],[l,hi,at(hi)]],tile,'roof')
  if(lo===top){
   box(p,(l+r)/2,lo-.069,.342,r-l,.134,.087,cream)
   box(p,(l+r)/2,lo-.031,.369,r-l,.056,.061,drip)
   box(p,(l+r)/2,lo-.116,.164,r-l,.047,.369,0xe4d8c8)
  }
 }
 roof(-.869,.869)
 for(let s of [-1,1]){
  const x=s*2.092,a=1.223,y=6.301,d=.418,b=at(y)
  roof(x-a,x+a,y)
  face(p,[[x-a,top,.025],[x+a,top,.025],[x,y,.025]],0x9e4d31,'cedar')
  for(let k of [-1,1]){
   const l=x+a*k
   face(p,[[l,top,front],[l,y,b],[x,y,b]],tile,'roof')
   face(p,[[l,top,d],[l,top,front],[x,y,b],[x,y,d]],tile,'roof')
   // The white verge is broad on the slope, with a narrower metal
   // drip and a separate painted soffit back to the cedar face.
   const rake=group(x,y,d,0,p)
   rake.rotation.z=Math.atan2(top-y,a*k)
   const length=Math.hypot(a,top-y)
   box(rake,length/2,-.068*k,-.047,length+.052,.15,.113,cream)
   box(rake,length/2,-.005*k,.012,length+.072,.04,.033,drip)
   box(rake,length/2,-.049*k,-.239,length,.068,.357,0xe2dace)
  }
  const u=s*5.025,left=u-.673,right=u+.673
  roof(...[s*3.315,u-s*.673].sort((a,b)=>a-b))
  roof(...[u+s*.673,s*half].sort((a,b)=>a-b))
  const h=4.522,z=.403,h2=4.762,z2=at(h2)
  roof(left,right,h2)
  face(p,[[left-.113,h,z],[right+.113,h,z],[right+.113,h2,z2],[left-.113,h2,z2]],tile,'roof')
  box(p,u,h-.064,z-.02,1.574,.134,.098,cream)
  box(p,u,h-.123,.192,1.454,.048,.473,0xe1d7bf)
  box(p,u,4.151,-.018,1.346,.722,.089,0xac5939,'cedar')
  for(let l of [left,right]){
   face(p,[[l,top,front],[l,h2,z2],[l,h,.109],[l,top,.109]],0x965034,'cedar')
   box(p,l,4.164,.079,.076,.561,.107,cream)
   box(p,l+s*.018,h-.005,z,.096,.063,.178,drip)
  }
 }
 for(let q of [cedarNorth,cedarSouth])for(let s of [-1,1]){
  const rake=group(0,peak,.354,0,q)
  rake.rotation.z=Math.atan2(top-peak,s*3.805)
  const len=Math.hypot(peak-top,3.805)
  box(rake,len/2,-s*.093,0,len+.026,.185,.102,cream)
  box(rake,len/2,-s*.025,.065,len+.056,.066,.033,drip)
  box(rake,len/2,-s*.159,-.201,len,.061,.364,0xe4dac9)
 }
 const q=cedarEntry
 face(q,[[-1.046,1.541,.314],[.91,2.167,.314],[.91,2.167,-5.939],[-1.046,1.541,-5.939]],tile,'roof')
 box(q,-1.036,1.453,-2.817,.079,.167,6.264,cream)
 box(q,-.063,1.783,.289,2.058,.142,.089,cream).rotation.z=.31
 box(p,0,7.889,-3.794,.486,1.352,.46,0xa95f46,'brick')
 box(p,0,8.563,-3.794,.532,.078,.509,0x8d8376,'cement')
 for(let x of [-.119,.119]){
  post(p,x,8.621,-3.794,.094,.107,iron)
  post(p,x,8.699,-3.794,.122,.034,0xa79f8d)
 }
}
