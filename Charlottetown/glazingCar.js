 // Work from the same four curves on the glass, weather seals and outer
 // sheet metal. The ends of the windscreen are the edges of the door glass.
 const suv=kind===1, hatch=kind===3, rounded=sedan||fastback||cabrio
 const crown=boxy?.024:.044
 const halfRoof=B*(boxy?.834:suv?.797:rounded?.739:.754)
 const cut=(u)=>Math.abs(2*u-1)
 const shoulder=u=>interp(back-(suv?.093:0),bow,u)
 const roofSpan=u=>interp(rear,hood,u)
 const headHeight=u=>H-.037-(boxy?.014:rounded?.084:.051)*cut(u)**2.38
 const topWidth=u=>halfRoof+.027*Math.sin(u*pi)-(boxy?.017:.051)*cut(u)**4
 const roofPoint=(k,u)=>[
  k*topWidth(u),headHeight(u)+crown*(1-.61*k*k-.39*k**6),
  roofSpan(u)+(.042*(u**4)-.055*((1-u)**5))*(1-k*k)]
 const sillHeight=u=>{
  let kick=(electric?.021:suv?.124:rounded?.119:truck?.011:boxy?.037:.065)*smooth((.28-u)/.28)
  return rail(shoulder(u))+.021+.021*(1-u)+kick
 }
 const shoulderWidth=q=>extent(q,rail(q))
 const cabin=(u,t,s,off=0)=>{
  const e=shoulder(u)
  const bottom=shoulderWidth(e)-.044-.051*cut(u)**8
  const top=topWidth(u)-(electric?0:.008)
  const x=interp(bottom,top,t)+Math.sin(t*pi)*(boxy?.019:.032)
  // With the panoramic roof there is no upright lip where the glass
  // meets the header. Ease the top edge into a continuous roof profile.
  const lip=electric?.038*(1-cut(u)**2):boxy?.059:.052
  const y=interp(sillHeight(u),headHeight(u)-lip,t)+(electric?.016*Math.sin(t*pi):0)
  return [s*(x+off),y,interp(e,roofSpan(u),t)]
 }
 const ns=detail?16:6,nt=detail?6:2,nw=detail?14:6
 const line=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n))
 const between=(a,b,t)=>[interp(a[0],b[0],t),interp(a[1],b[1],t),interp(a[2],b[2],t)]
 const edgePaint=cabrio?canvas:jeep?0x282a2d:white,edgeMaterial=cabrio||jeep?0:1
 for(let s of [-1,1]){
  grid(ns,nt,(u,t)=>cabin(u,t,s),side(s),0x24313c,2)
  // Return the shoulder to the metal at the waist. The back edge rises
  // ahead of the liftgate on the black crossover.
  grid(ns,2,(u,t)=>{
   const q=shoulder(u)
   const a=between([s*shoulderWidth(q),rail(q)-.008,q],cabin(u,0,s),t)
   a[0]+=s*.012*Math.sin(pi*t)
   return a
  },side(s),white,1)
  grid(ns,2,(u,t)=>{
   const a=between(cabin(u,1,s),roofPoint(s,u),t)
   a[0]+=s*.014*Math.sin(pi*t)
   return a
  },side(s),edgePaint,edgeMaterial)
  const pillar=(a,b,c,d,col=graphite,m=0,lift=.014)=>{
   grid(detail?(b-a>.14?5:2):2,nt,(u,t)=>cabin(interp(interp(a,b,u),interp(c,d,u),t),t,s,lift),side(s),col,m)
  }
  const split=(bow+back)*.45+.071
  let low=(split-back)/(bow-back),high=(split-rear)/(hood-rear)
  if(cabrio){
   pillar(0,.24,0,.208,canvas,0)
   pillar(low-.009,low+.009,high-.009,high+.009)
   grid(ns,1,(u,t)=>cabin(u,.937+t*.063,s,.017),side(s),canvas)
  }else{
   const base=electric?.087:cargo?.524:truck?.044:suv?.067:hatch?.094:sedan?.17:van?.104:.128
   const top=electric?.095:cargo?.532:truck?.053:suv?.193:hatch?.161:sedan?.143:van?.122:.134
   pillar(0,base,0,top,white,1)
   if(!cargo){
    pillar(low-.021,low+.023,high-.031,high+.029)
    if(van||suv||jeep||ute)pillar(.244,.26,.273,.294)
    if(sedan||fastback)pillar(base+.092,base+.105,top+.052,top+.066)
    if(detail)tube(line(nt,t=>cabin(interp(low,high,t),t,s,.019)),.0046,0x111416,0,4)
   }
  }
  // The sail panel behind the door mirror and a continuous A pillar.
  pillar(.968,1,.968,1,white,1,.013)
  grid(4,2,(u,t)=>cabin(.876+.112*u,.006+t*.236*u,s,.017),side(s),graphite)
  if(detail){
   const bright=!electric&&(suv||sedan||fastback||ute)
   for(let t of [.009,.989]){
    const stroke=t<.5&&bright
    tube(line(ns,u=>cabin(u,t,s,.01)),stroke?.0135:.011,stroke?rim:graphite,stroke?3:0,4)
   }
   if(suv)tube(line(9,t=>cabin(interp(.067,.193,t),t,s,.019)),.011,rim,3)
   tube(line(nt,t=>cabin(.969,t,s,.018)),.009,0x101518)
   const start=cabin(electric?.91:.939,.076,s)
   const x=(B+(truck?.139:.096))*s,y=start[1]+(truck?.076:.059),q=start[2]-.086
   const w=truck?.151:.126,h=truck?.092:.072,d=truck?.124:.098
   tube([start,[s*(B-.012),y-.081,q+.021],[x-.029*s,y-.042,q+.018]],.037,graphite,0,7)
   ellipse(x,y-.014,q,w+.006,h,d,black,0,10,5)
   ellipse(x,y+.012,q+.005,w,h*.876,d,white,1,10,5)
   // The reflector faces the driver, shielded by the painted housing.
   ellipse(x-.006*s,y-.011,q-d*.799,w*.88,h*.806,.027,graphite,0,10,4)
   ellipse(x-.007*s,y-.009,q-d*.872,w*.804,h*.681,.027,0x829199,3,10,4)
   if(!cabrio)tube(line(7,t=>{
    const a=pi*.5*t
    return [x+s*(w+.003)*Math.cos(a),y-.013,q+.005+(d+.003)*Math.sin(a)]
   }),.007,0xc5c6bf,4)
  }
 }
 for(const s of [-1,1]){
  const end=s===1?1:0,c=shoulder(end)
  const shield=(u,t,off=0)=>{
   const k=2*u-1,pt=cabin(end,t,1),bulge=1-k*k
   if(electric){
    const high=roofPoint(k,end),crownY=high[1]-headHeight(end)
    return [k*pt[0],pt[1]+interp(.036*bulge,crownY,t),pt[2]+interp(s*.076*bulge,high[2]-roofSpan(end),t)+s*off]
   }
   return [k*pt[0],pt[1]+.032*bulge,pt[2]+s*((.094-.034*t)*bulge+off)]
  }
  grid(nw,nt,(u,t)=>shield(u,t),front(s),0x263744,2)
  if(cabrio&&s<0){
   for(const [a,b,c,d] of [[0,1,0,.259],[0,1,.766,1],[0,.207,.257,.77],[.793,1,.257,.77]]){
    grid(detail?8:4,detail?4:2,(u,t)=>shield(interp(a,b,u),interp(c,d,t),.022),front(s),canvas)
   }
   if(detail)for(const w of [.207,.793])tube([shield(w,.259,.028),shield(w,.765,.027)],.011,0x786c5f)
  }
  grid(nw,2,(u,t)=>{
   const k=2*u-1
   return between([k*shoulderWidth(c),rail(c)-.008+.053*(1-k*k),c],shield(u,0),t)
  },front(s),s<0&&!truck?white:graphite,s<0&&!truck?1:0)
  if(!electric)grid(nw,2,(u,t)=>between(shield(u,1),roofPoint(2*u-1,end),t),front(s),edgePaint,edgeMaterial)
  for(const e of [0,1]){
   const dir=e?1:-1,w=s>0?.036:truck?.042:.062
   grid(2,nt,(u,t)=>shield(e-dir*u*w,t,.014),front(s),edgePaint,edgeMaterial)
   if(detail){
    tube(line(nt,t=>shield(e-dir*(w+.004),t,.009)),.011,0x14171b)
    tube(line(nt,t=>shield(e,t,.002)),.019,edgePaint,edgeMaterial,7)
   }
  }
  if(detail){
   for(const t of (electric?[.019]:[.019,.981]))tube(line(nw,u=>shield(u,t,.012)),electric?.009:t<.5?.019:.012,0x1a1c1f)
   if(s<0&&!truck&&!cargo)for(let i=1;i<9;i++){
    tube(line(7,u=>shield(.067+u*.866,.057+.093*i,.005)),.0023,0x525250,0,3)
   }
   if(s>0)for(let k of [0,1]){
    tube([shield(.112+k*.427,.071,.029),shield(.282+k*.372,.106,.032)],.009,0x151618)
    tube(line(9,u=>shield(.068+.387*k+.418*u,.117-.017*Math.sin(u*pi)+.046*u,.028)),.012,0x1a1e21)
   }
   if(s<0&&(suv||van||hatch||jeep||ute)){
    tube(line(9,u=>shield(.385+u*.476,.18+.033*u,.03)),.014,0x191a1c)
    tube([shield(.482,.107,.039),shield(.673,.205,.049)],.018,0x1d1f22)
   }
  }
 }
 grid(nw,ns,(u,t)=>roofPoint(2*u-1,t),up,fastback?0x36404b:edgePaint,fastback?2:edgeMaterial)
 if(detail){
  for(const s of [-1,1]){
   tube(line(ns,u=>roofPoint(s*.986,u)),.013,edgePaint,edgeMaterial)
   tube(line(ns,u=>roofPoint(s*.929,u)),.006,cabrio?0x696460:0x27292a,0,4)
   if(suv||(van&&!cargo)||ute){
    const at=t=>{
     const a=roofPoint(s*.759,.093+t*.782)
     a[1]+=.029+.044*(1-cut(t)**6)
     return a
    }
    for(const t of [0,.51,1]){
     const p=at(t)
     tube([roofPoint(s*.759,.093+t*.782),p],.033,0x343537)
     ellipse(...p,.039,.029,.102,0x26272a)
    }
    tube(line(12,at),.032,suv?0xa8a8a4:graphite,suv?3:0,6)
   }
  }
  if(!van&&!cabrio&&!jeep&&!electric){
   const [x,y,z]=roofPoint(0,.163)
   ellipse(x,y+.017,z,.041,.026,.108,graphite)
   tube([[0,y+.024,z+.067],[0,y+.09,z-.044],[0,y+.038,z-.061]],.022,black)
  }
  if(suv||hatch||kind===4||ute){
   const spoiler=(k,t)=>{
    const a=roofPoint(k,.018)
    a[1]+=.011+.006*t-.019*t*t
    a[2]-=t*(suv?.261:.199)
    return a
   }
   grid(nw,4,(u,t)=>spoiler(2*u-1,t),up,white,1)
   grid(nw,1,(u,t)=>{
    let p=spoiler(2*u-1,1)
    p[1]-=t*.048
    return p
   },front(-1),graphite)
   grid(nw,2,(u,t)=>{
    let p=spoiler(2*u-1,t)
    p[1]-=.048
    return p
   },[0,-1,0],graphite)
   for(const k of [-1,1])grid(3,1,(u,t)=>{
    const p=spoiler(k,u);p[1]-=t*.048;return p
   },side(k),white,1)
   tube(line(8,u=>{let p=spoiler((u-.5)*.681,1);p[1]-=.027;return p}),.016,0xc22a25,4)
  }
 }
 if(truck){
  const d=D+back,z=(back-D)/2
  slab(0,S-.444,z,1.81,.078,d,0x303337)
  for(let s of [-1,1]){
   slab(.877*s,S-.223,z,.184,.497,d,white,1)
   slab(.89*s,S+.018,z,.216,.061,d+.16,0x292b2d)
   slab(0,S-.207,z+d*.49*s,1.785,.434,.113,0x313338)
   if(detail){
    ellipse(.779*s,S-.415,-half,.173,.204,.362,graphite)
   }
  }
  slab(0,S+.015,-D,1.706,.066,.113,graphite)
  slab(0,S-.101,-D-.127,.284,.109,.038,graphite)
  if(detail)for(let i=-8;i<=8;i++)slab(i*.083,S-.391,z,.022,.047,d,0x434650)
 }
