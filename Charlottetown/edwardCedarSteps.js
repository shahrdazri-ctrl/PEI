// Street View source: Concrete steps at 47 Edward (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=aZQWQOpyu_MEU51n5rsyTg&heading=255&pitch=-6&fov=59.56
// Both front landings give onto a short timber flight, a deeper
// concrete landing, then a second set of steps cut into the bank.
const cedarPads=[]
{
 const cream=0xeee6d6,wood=0x948671,save=seed
 seed=475323
 walkLot(euston,441.694,455.72,218.904,241.984)
 function flight(q,top,rear,north){
  const land=rear?.554:1.096,run=rear?.942:.963,num=rear?4:5
  const riser=rear?.178:.165,w=rear?.531:.589
  const toe=land+run,low=top-num*riser,rail=rear?.856:.969
  box(q,0,top-.071,land/2,w*2+.111,.141,land,wood,'wood')
  for(let j=0;j<7;j++)box(q,0,top-.013,(j+.5)*land/7,w*2+.1,.027,land/7-.006,0xb1a08a,'wood')
  for(let s of [-1,1]){
   for(let i=0;i<8;i++)box(q,s*w,top-.359,land*(i+.5)/8,.057,.52,land/8-.009,cream,'wood')
   for(let [d,y] of [[.094,top],[land,top],[toe,low+.138]]){
    box(q,s*w,y+rail/2-.032,d,.084,rail+.129,.084,cream)
    box(q,s*w,y+rail+.042,d,.134,.036,.134,0xf5efdf)
   }
   const at=t=>[w*s,top+rail-(num-1)*riser*t,land+t*run]
   for(let dy of [0,-rail+.144]){
    const a=at(0),b=at(1)
    a[1]+=dy;b[1]+=dy
    box(q,s*w,a[1],land/2,.086,.047,land,cream)
    const slope=group(...a,0,q)
    slope.rotation.x=Math.atan((a[1]-b[1])/run)
    const d=Math.hypot(a[1]-b[1],run)
    box(slope,0,0,d/2,.078,.057,d,cream)
   }
   for(let j=1;j<8;j++){
    const [x,y,z]=at(j/8)
    box(q,x,y-rail/2,z,.036,rail,.036,cream)
    box(q,x,top+rail/2,land*j/8,.033,rail,.033,cream)
   }
   recordParcel(q,s*w,toe/2,.093,toe,false,2)
  }
  for(let j=0;j<num;j++){
   const d=land+j*run/num,y=top-j*riser
   box(q,0,y-riser/2,d,w*2,riser,.041,cream)
   box(q,0,y-riser-.022,d+.5*run/num,w*2+.056,.044,run/num+.023,0x948975,'wood')
   for(let s of [-1,1])box(q,s*w,y-riser-.102,d+run/num*.5,.075,.194,run/num+.01,cream)
  }
  // Keep the walk height tied to each actual board. The concrete
  // follows the same survey datum, with one fewer riser at 49.
  const [X,Z]=axis(q,0,0),m=q.matrixWorld.elements
  const datum=terrain.floor('edwardCedarSteps.js')+2.56
  const pads=[]
  let end=toe
  if(!rear){
   for(let j=0;j<(north?3:4);j++){
    const z=end
    end+=j===0?.593:j===(north?2:3)?(north?.587:.412):.337
    const y=datum+low-.051-j*(north?.216:.212)
    pads.push([end,y])
    cedarPads.push({q,z,end,y})
   }
  }
  banks.push({X,Z,ca:m[0],sa:-m[2],x1:-w,x2:w,z1:0,z2:end,
   sample:(x,z)=>{
    const y=z<=toe?datum+top-riser*Math.max(0,Math.ceil((z-land)*num/run)):pads.find(([limit])=>limit>=z)[1]
    return [Math.max(.04,y-terrain.at(...axis(q,x,z)))]
   }})
  if(north)pumpkin(q,-.338,top,land-.161,.137)
 }
 flight(group(-5.134,0,0,0,cedarFront),-.702,false,false)
 flight(group(5.11,0,0,0,cedarFront),-.724,false,true)
 flight(cedarEntry,-.534,true,false)
 seed=save
}
