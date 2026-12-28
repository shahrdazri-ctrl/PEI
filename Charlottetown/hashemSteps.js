// Street View source: Corner steps from Fitzroy (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ckr8acH97aWJq4Ox4kOiIw&heading=308&pitch=-3&fov=53.43
// Local origin (298,112) under the corner of the shop. Four levels
// in a splayed plan. The outer two treads extend farther along
// Cumberland than the canopy. Station heights are relative to the
// road, whereas all the timber stays level with the shop.
const bleached=0xc6bbaa,rim=0xcdbfaf,greyWood=0x93877a,dry=0xd3c8bb
const porchLevel=.992
function entranceBoard(p,a,b,w,h,c,material='wood'){
 const from=v(...a),to=v(...b)
 const centre=from.clone().lerp(to,.5)
 const delta=to.sub(from)
 const board=box(p,...centre.toArray(),w,h,delta.length(),c,material)
 const u=Math.hypot(delta.x,delta.z)
 board.rotation.order='YXZ'
 board.rotation.y=Math.atan2(delta.x,delta.z)
 board.rotation.x=-Math.atan2(delta.y,u)
 return board
}
{
 const levels=[
  [.447,[[-.671,.705],[.797,1.831],[1.979,.539],[2.217,-.948],[.59,-1.027]]],
  [.628,[[-.608,.672],[.507,1.548],[1.744,.322],[1.988,-.967],[.59,-1.005]]],
  [.809,[[-.568,.628],[.298,1.312],[1.513,.136],[1.728,-.973],[.596,-.997]]],
  [porchLevel,[[-.512,.592],[.078,1.153],[1.293,-.051],[1.471,-.911],[.614,-.95]]]
 ]
 for(let i=0;i<levels.length;i++){
  const [H,vtx]=levels[i],base=i?levels[i-1][0]-.008:.141
  const floor=group(0,H,0,0,entry)
  const inside=(p,f=1)=>[.321+(p[0]-.321)*f,0,.062+(p[1]-.062)*f]
  const shape=[...vtx,[.59,-.247],[-.393,.353]]
  for(let j=0;j<shape.length;j++){
   const a=shape[j],b=shape[(j+1)%shape.length],A=inside(a,.967),B=inside(b,.967)
   const y=base-H
   // Narrow shadow at the change in direction under each nosing.
   face(floor,[[A[0],y,A[2]],[B[0],y,B[2]],[B[0],-.036,B[2]],[A[0],-.036,A[2]]],pick([bleached,dry,0xc9bdaf]),'wood')
   entranceBoard(floor,[a[0],-.021,a[1]],[b[0],-.021,b[1]],.039,.042,rim)
   entranceBoard(floor,[a[0],-.044,a[1]],[b[0],-.044,b[1]],.017,.007,greyWood)
   if(j>2)continue
   const dx=b[0]-a[0],dz=b[1]-a[1]
   for(let t of [.064,.098,.893,.938]){
    post(floor,a[0]+dx*t,-.001,a[1]+dz*t,.007,.008,0x74695c)
   }
   // Pairs of tread boards meet at the mitres. Their back edges
   // follow the next riser, avoiding a visible gap at the corners.
   if(i<3){
    const near=levels[i+1][1]
    const along=(end,t)=>[a,b][end].map((v,k)=>v+t*(near[j+end][k]-v))
    const point=(end,t)=>{
     const [x,z]=along(end,t)
     return [x,0,z]
    }
    for(let t of [0,.471,.493]){
     const edge=t===0?.471:t===.471?.493:1.31
     face(floor,[point(0,t),point(1,t),point(1,edge),point(0,edge)],
      t===.471?greyWood:pick([0xb3aca7,0xb5ada4,dry]),'wood')
    }
   }
  }
 }
 const top=[[-.512,.592],[.078,1.153],[1.293,-.051],[1.471,-.911],[.614,-.95],[.59,-.247],[-.393,.353]]
 // Cast across the landing to cut each plank at both outside edges.
 const plan=top.map(([x,z])=>[(x-z)*.707107,(x+z)*.707107])
 const bound=(x,high)=>{
  const cuts=[]
  for(let j=0;j<plan.length;j++){
   const [u,w]=plan[j],[v,t]=plan[(j+1)%plan.length]
   if(x>=Math.min(u,v)-1e-7&&x<=Math.max(u,v)+1e-7&&u!==v)cuts.push(w+(t-w)*(x-u)/(v-u))
  }
  return high?Math.max(...cuts):Math.min(...cuts)
 }
 const deck=group(0,porchLevel,0,pi/4,entry)
 const low=Math.min(...plan.map(a=>a[0])),high=Math.max(...plan.map(a=>a[0]))
 const cuts=[...plan.map(a=>a[0]),...Array.from({length:17},(_,i)=>low+(high-low)*(i+1)/18)].sort((a,b)=>a-b)
 for(let i=1;i<cuts.length;i++){
  const a=cuts[i-1],b=cuts[i]
  if(b-a<.0001)continue
  face(deck,[[a,0,bound(a,false)],[a,0,bound(a,true)],[b,0,bound(b,true)],[b,0,bound(b,false)]],
   pick([0xb6ab9d,0xbcb2a5,0xc8bdb0]),'wood')
  if(bound(b,true)-bound(b,false)>.006)entranceBoard(deck,[b,.001,bound(b,false)],[b,.001,bound(b,true)],.006,.005,greyWood)
 }
 // Rounded mat immediately in front of the raised threshold.
 const rubber=group(.214,1.001,.314,.734,entry)
 part(rubber,new T.CylinderGeometry(1,1,.018,36),0,0,0,.488,1,.291,0x2c2b29)
 part(rubber,new T.CylinderGeometry(1,1,.023,36),0,.002,0,.455,1,.261,0x43403a)
 for(let j=-8;j<=8;j++){
  const x=j*.052,z=.255*Math.sqrt(1-(x/.45)**2)
  box(rubber,x,.013,0,.012,.005,z*2,0x302e2b)
 }
 recordParcel(entry,.098,.46,1.156,1.193,false,1)
 recordParcel(entry,1.315,-.398,1.279,1.186,false,1)
 const diag=group(1.049,0,.847,.808,entry)
 recordParcel(diag,0,0,1.766,.843,false,1)
}
