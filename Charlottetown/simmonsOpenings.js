// Street View source: Open bays and deep board through the doorway (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=FhUciymOJuDeyF9zhVIFGw&heading=349.54&pitch=-1.89&fov=25.5
// Two banks of open lights on slightly different centres. The
// uprights show a little way behind the edges of the boards. On the
// westward view the brick and a dark panel show through the frames.
{
 const old=seed
 seed=340281
 const p=group(0,1.2,0,0,euston)
 const wood=[0x926f52,0x95755b,0x9e7d60,0x997559,0xa68365]
 const rim=0xad8b6b,inner=0x77543b,dark=0x5b4635
 const far=337.073,near=345.219,lintel=2.731
 const datum=terrain.floor('simmonsOpenings.js')+1.2
 const soil=(x,z)=>terrain.at(...axis(p,x,z))-datum
 // The fence cuts off the bottom of the walls. Let the foot of the
 // boards disappear into the yard at either end of the opening.
 function bank(x0,x1,a,b,head,base,high,posts){
  const run=Math.hypot(x1-x0,b-a)
  const q=group(x0,0,a,Math.atan2(a-b,x1-x0),p)
  const at=z=>(z-a)*run/(b-a)
  const l=-.112,r=run+.077
  const shoe=Math.min(soil(x0,a),soil(x1,b))-.049
  const x=(l+r)/2,w=r-l
  for(const [y,t] of [[shoe,base-.003],[head,lintel]]){
   const n=Math.round((t-y)/.101),h=(t-y)/n
   box(q,x,(t+y)/2,-.069,w,t-y,.087,inner,'wood')
   for(let j=0;j<n;j++){
    const g=t-h*(j+.5)
    box(q,x,g,-.015,w,h-.001,.032,pick(wood),'wood').rotation.x=-.093
    box(q,x,g-h/2+.004,.003,w,.008,.006,0x73503d)
    box(q,x,g-h/2+.009,.005,w,.005,.005,0xb3936b)
    for(let i=0;i<4;i++){
     const u=range(.11,run-.164),v=g+range(-.03,.03),d=range(.032,.159)
     face(q,[[u-d,v,.007],[u,v-.005,.007],[u+d,v+.002,.007],[u,v+.005,.007]],pick([0x947153,0x81614b,0xae8965]))
    }
   }
  }
  for(const [u,h] of [[l/2,-l],[run+.037,.074]]){
   box(q,u,(lintel+shoe)/2,-.054,h,lintel-shoe,.135,rim,'wood')
   box(q,u,(lintel+shoe)/2,-.136,h-.017,lintel-shoe,.058,0x825c41,'wood')
   for(const y of [.246,.35,1.259,2.105,2.581,2.682])
    post(q,u,y,.014,.006,.006,0x604235).rotation.x=pi/2
  }
  // A narrow sill with an inner edge in the shadow of the lip.
  const slope=Math.atan2(high-base,run)
  for(const [y,tone,z,wid,h]of [[(base+high)/2-.018,0xb08e6a,-.064,.175,.037],
   [(base+high)/2-.047,0x825f42,-.014,.044,.036],[head+.019,0xaf8966,-.061,.159,.038]]){
   box(q,run/2,y,z,run+.002,h,wid,tone,'wood').rotation.z=y<head?slope:0
  }
  for(const [z,d] of posts){
   const u=at(z),y=base+(high-base)*u/run,h=head-y
   box(q,u,y+h/2,-d,.065,h,.079,0xb08a63,'wood')
   box(q,u-.036,y+h/2,-d+.001,.008,h,.077,inner,'wood')
   for(const k of [head-.059,y+.059])post(q,u,k,.04-d,.005,.007,0x73604e).rotation.x=pi/2
  }
  recordParcel(q,x,-.069,w,.164,false,2)
  return q
 }
 const north=bank(252.009,251.974,337.194,340.226,2.045,1.32,1.34,[[338.181,.096],[339.194,.093]])
 const south=bank(251.901,251.853,342.443,345.19,2.043,1.314,1.337,[[343.448,.087],[344.333,.09]])
 // Two pale rectangles. Only the boundary of the light area is
 // legible. On the upper one the lower-left corner is worn away.
 for(const [x,y,w,h,c,k]of [[2.59,2.22,.204,.104,0xcdbda3,.024],[2.867,1.172,.151,.104,0xd8c8b9,-.151]]){
  const q=group(x,y,.011,0,north)
  q.rotation.z=k
  face(q,[[-w/2,-.16*h,0],[-.32*w,-h/2,0],[w/2,-.48*h,0],[.48*w,h/2,0],[-w/2,h/2,0]],c)
  face(q,[[-.43*w,.23*h,.002],[.36*w,.086*h,.002],[.43*w,.21*h,.002]],0xc2ac97)
 }
 for(const [x,y]of [[.582,2.175],[1.466,2.065],[2.04,2.257],[2.767,2.089]]){
  part(north,cyl,x,y,.01,.013,.008,.021,0x725342).rotation.x=pi/2
 }
 box(south,2.554,1.961,-.095,.279,.101,.092,0xaf8861,'wood')
 // The short sloping end, dark rail and two glimpses of red can
 // be seen between a swing leg and the last mullion from the west.
 const x0=252.114,x1=252.163
 for(const w of [x0,x1]){
  face(p,[[w,1.281,342.574],[w,1.281,342.864],[w,1.75,342.864],[w,1.686,342.574]],0x906141,'wood')
 }
 box(p,(x0+x1)/2,1.718,342.719,x1-x0,.019,.299,0xa77a59,'wood').rotation.x=-.217
 for(const [z,y] of [[342.574,1.686],[342.864,1.75]])
  box(p,(x0+x1)/2,(y+1.134)/2,z,x1-x0,y-1.134,.016,0x674934,'wood')
 box(p,252.092,1.218,343.674,.136,.228,2.272,0x624531,'wood')
 box(p,252.074,1.325,343.689,.183,.031,2.291,0x4f382d,'wood')
 const red=group(251.974,0,344.5,-.268,p)
 box(red,0,1.35,0,.09,.048,.479,0x9c3535)
 for(const d of [-1,1]){
  const z=d*.175
  box(red,-.034,1.366,z,.106,.061,.123,0xc34842)
  post(red,-.09,1.361,z,.019,.019,0xd97061).rotation.z=pi/2
 }
 // On the opposite wall the board is visible past the first jamb.
 // Its depth is estimated on the line inside the masonry return.
 const back=group(253.58,0,338.066,-pi/2,p)
 box(back,.895,1.447,0,1.79,.513,.065,0x936b47,'wood')
 for(const x of [.041,1.747]){
  box(back,x,.866,-.057,.082,1.67,.079,0x71523a,'wood')
  for(const y of [1.23,1.663])post(back,x,y,.035,.008,.007,0x493c36).rotation.x=pi/2
 }
 box(back,.112,1.186,.053,1.919,.044,.162,0x9e8266,'wood')
 box(back,.112,1.202,.135,1.919,.016,.012,0xcbac82,'wood')
 recordParcel(back,.895,-.018,1.79,.236,false,2)
 recordParcel(back,.112,.056,1.919,.169,false,2)
 // The far end is seen only through the openings. Match the edge
 // and value of the blue-grey panel without inferring a door.
 const a=252.012,b=253.8,end=group(0,0,far,0,p)
 const endTop=x=>2.985+.323*(x-a)
 for(const [u,v,y,t]of [[a,b,.011,1.312],[a,b,2.059,2.855],[a,a+.116,1.312,2.059],[253.24,b,1.312,2.059]]){
  box(end,(u+v)/2,(y+t)/2,.056,v-u,t-y,.096,inner,'wood')
  const n=Math.round((t-y)/.103)
  for(let i=0;i<n;i++)box(end,(u+v)/2,y+(i+.5)*(t-y)/n,.007,
   v-u,(t-y)/n-.003,.029,pick(wood),'wood')
 }
 face(end,[[a,2.849,.055],[b,2.849,.055],[b,endTop(b),.055],[a,endTop(a),.055]],0x956d49,'wood')
 const pitch=(253.24-a-.116)/9
 for(let i=0;i<9;i++){
  const x=a+.116+pitch*(i+.5)
  box(end,x,1.684,.04,pitch,.752,.043,pick([0x50565a,0x5e6260,0x595958]),'wood')
  box(end,x+pitch/2,1.684,.065,.007,.749,.008,0x383832)
 }
 for(const y of [1.313,2.057])box(end,252.678,y,.094,1.128,.029,.062,0x91785c,'wood')
 recordParcel(end,(a+b)/2,.051,b-a,.114,false,2)
 // Dark ground in the doorway. Follow the same terrain as the yard
 // beneath the boards, keeping the centre clear all the way through.
 for(let j=0;j<20;j++){
  const point=(d,i)=>{
   const z=far+(j+i)*(near-far)/20,x=d?253.803:252.009-.019*(z-far)
   return [x,soil(x,z)+.041,z]
  }
  face(p,[point(0,0),point(0,1),point(1,1),point(1,0)],pick([0x655848,0x675947,0x655948]),'mulch')
 }
 walkLot(euston,249.677,253.746,336.591,346.745)
 seed=old
}
