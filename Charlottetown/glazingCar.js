 // The cut line at the base of each glass panel follows the shoulder of the body.
 const topWidth= B*(boxy?.869:kind===1?.824:.786)
 const bottomWidth=q=>extent(q,rail(q))+.002
 const baseWidth=q=>Math.min(.946*B,bottomWidth(q))
 const cabin=(u,t,s,off=.0)=>{
   let q=interp(interp(back,bow,u),interp(rear,hood,u),t)
   let x=interp(baseWidth(q),topWidth,t)+.029*Math.sin(pi*t)-.037*Math.abs(2*u-1)**9
   let h=interp(rail(q)+.017+u*.013,H-.076+.014*Math.sin(pi*u),t)
   return [s*(x+off),h,q]
 }
 for(let s of [-1,1]){
  let join=truck?.446:van?.501:.498
  grid(detail?18:6,detail?5:2,(u,t)=>cabin(u,t,s),side(s),0x24313c,2)
  if(cabrio){
   grid(7,6,(u,t)=>cabin(u*(.224-.161*t),t,s,.022),side(s),canvas)
   grid(11,1,(u,t)=>cabin(u,.933+.067*t,s,.017),side(s),canvas)
  }
  for(let bound of [0,1]){
   let q=bound===0?back:bow
   grid(detail?17:5,1,(u,t)=>{
    let a=cabin(u,bound,s),z=interp(back,bow,u)
    return [interp(a[0],bound?s*(topWidth-.017):s*bottomWidth(z),t),interp(a[1],bound?H-.013:rail(z)-.02,t),a[2]]
   },side(s),cabrio&&bound?canvas:white,cabrio&&bound?0:1)
  }
  const uprights=[[0,truck?.072:van?.113:sedan?.134:.086,1],[join-.019,join+.021,0],[.958,1,1]]
  if(van||kind===1||jeep||ute)uprights.push([.203,.229,0])
  if(cabrio)uprights.splice(0,2,[.408,.415,0])
  if(cargo)uprights[0]=[0,.505,1]
  for(let [a,b,m] of uprights){
   grid(detail?4:1,detail?6:2,(u,t)=>cabin(interp(a,b,u),t,s,.014),side(s),m?white:graphite,m)
  }
  if(detail){
   for(let t of [.006,.984]){
    tube(Array.from({length:15},(_,i)=>cabin(i/14,t,s,.01)),.013,t<.5?rim:graphite,t<.5?3:0)
   }
   const door=bow-.286
   let y=rail(door)+.127
   tube([[s*(B-.059),y-.068,door-.04],[s*(B+.023),y-.026,door],[s*(B+.19),y,door]],.025,graphite)
   ellipse(s*(B+.112),y+.034,door,.125,.071,.095,white,1,12,6)
   ellipse(s*(B+.115),y+.031,door-.064,.102,.054,.032,0x62747f,3)
   slab(s*(B+.201),y+.026,door+.035,.067,.015,.068,0xcaccce,4)
  }
 }
 for(let s of [-1,1]){
  let c=s===1?bow:back,l=s===1?hood:rear
  let shield=(u,t,offset=0)=>{
   let k=2*u-1
   const pt=cabin(s===1?1:0,t,1)
   let q=pt[2]+s*(.084*(1-k*k)+offset)
   let y=pt[1]+.029*(1-k*k)
   return [k*pt[0],y,q]
  }
  grid(detail?17:6,detail?6:2,(u,t)=>shield(u,t),front(s),0x263744,2)
  if(cabrio&&s<0){
   for(let [a,b,c,d] of [[0,1,0,.259],[0,1,.766,1],[0,.207,.257,.77],[.793,1,.257,.77]]){
    grid(10,6,(u,t)=>shield(interp(a,b,u),interp(c,d,t),.027),front(s),canvas)
   }
   if(detail)for(let w of [.207,.793])tube([shield(w,.259,.036),shield(w,.765,.031)],.011,0x786c5f)
  }
  grid(detail?16:6,1,(u,t)=>{
   let bot=shield(u,0),f=2*u-1
   return [interp(bot[0],f*bottomWidth(c),t),interp(bot[1],rail(c)+.052*(1-f*f),t),interp(bot[2],c+.039*s,t)]
  },front(s),graphite,0)
  grid(detail?16:6,1,(u,t)=>{
   let top=shield(u,1),f=2*u-1
   return [interp(top[0],f*(topWidth-.013),t),interp(top[1],H-.007,t),interp(top[2],l,t)]
  },front(s),cabrio?canvas:white,cabrio?0:1)
  if(detail){
   for(let u of [.019,.965]){
    grid(1,6,(a,t)=>shield(u+.017*a,t,.007),front(s),black)
   }
   if(s===-1&&!truck){
    for(let i=1;i<9;i++)tube(Array.from({length:8},(_,j)=>shield(.054+j*.128,.075+.085*i,.005)),.0025,0x5d5e59,0,3)
   }
   if(s===1)for(let k of [0,1])tube([shield(.068+.413*k,.109,.019),shield(.247+.373*k,.09,.018),shield(.468+.379*k,.162,.019)],.011,0x171a1d)
  }
 }
 grid(detail?14:5,detail?9:3,(u,t)=>{
  let f=2*u-1
  return [f*(topWidth-.012),H-.009+.033*(1-f*f)+.024*Math.sin(t*pi),interp(rear,hood,t)]
 },up,cabrio?canvas:jeep?0x282a2d:fastback?0x323537:white,jeep||cabrio?0:fastback?2:1)
 if(detail){
  for(let s of [-1,1]){
   tube([[s*(topWidth-.017),H-.009,rear],[s*(topWidth+.008),H+.012,interp(rear,hood,.37)],[s*(topWidth-.001),H+.006,interp(rear,hood,.71)],[s*(topWidth-.017),H-.008,hood]],.023,cabrio?canvas:white,cabrio?0:1)
   if(kind===1||kind===4)tube([[s*.578,H+.027,rear+.056],[s*.578,H+.109,rear+.229],[s*.578,H+.108,hood-.283],[s*.578,H+.031,hood-.126]],.023,graphite)
  }
  if(!van&&!cabrio)tube([[0,H+.036,rear+.314],[0,H+.104,rear+.249],[0,H+.063,rear+.217]],.022,black)
  if(kind===1||kind===3||kind===4){
   slab(0,H-.031,rear-.071,1.51,.079,.22,white,1,-.002,-.118)
   slab(0,H-.064,rear-.195,.544,.036,.031,0xab1221,4)
  }
 }
 if(truck){
  const d=D+back,z=(back-D)/2,h=rail(-D)
  slab(0,S-.444,z,1.81,.078,d,0x303337)
  for(let s of [-1,1]){
   slab(.877*s,S-.223,z,.184,.497,d,white,1)
   slab(.89*s,S+.018,z,.216,.061,d+.16,0x292b2d)
   slab(0,S-.207,z+d*.49*s,1.785,.434,.113,0x313338)
   if(detail){
    ellipse(.779*s,S-.415,-half,.173,.204,.362,graphite)
    slab(.819*s,h-.19,-D-.05,.198,.44,.071,red,4)
   }
  }
  slab(0,S+.015,-D,1.706,.066,.113,graphite)
  slab(0,S-.101,-D-.127,.284,.109,.038,graphite)
  if(detail)for(let i=-8;i<=8;i++)slab(i*.083,S-.391,z,.022,.047,d,0x434650)
 }
