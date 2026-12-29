// Street View source: Timber boards from the lower doors to Grafton (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=FhUciymOJuDeyF9zhVIFGw&heading=330.63&pitch=-3.75&fov=25.5
// The road face and the last few spans of both returns have two
// irregular rows of holes. Even the bright dots go dark in another
// view. Let the scene behind the board come through the opening.
{
 const old=seed
 seed=244353
 // Post centres, top of cap and height at the grass. Keep the bend
 // around the short roof, and the sag and rise near the brick corner.
 const west=[
  [244.369,321.379,1.111,-.051],[244.355,324.03,1.143,-.121],
  [244.306,326.825,1.184,-.13],[244.22,328.571,1.222,-.046],
  [244.277,330.93,1.676,.211],[244.043,334.234,1.818,.418],
  [244.025,336.695,1.833,.467],[244.226,338.69,1.887,.51],
  [244.243,341.38,1.864,.537],[244.21,343.76,1.836,.52],
  [244.153,346.356,1.818,.484],[244.099,348.871,1.814,.484],
  [244.058,350.476,1.831,.484],[244.027,352.582,1.832,.485]
 ]
 const front=[west[13],[247.62,352.661,1.801,.347],[249.443,352.702,1.769,.321],
  [251.562,352.736,1.786,.296],[253.509,352.694,1.822,.249]]
 const east=[front[4],[253.685,350.726,1.805,.286],[253.765,348.804,1.833,.278],
  [253.716,346.951,1.79,.247]]
 // For each run use metres along the relevant survey axis and
 // metres above the shared college datum, independent of the slope.
 const byPath=[[346.985,.888],[347.625,1.217],[348.939,1.246],[349.628,.854],
  [350.25,1.28],[350.772,.914],[351.558,1.27],[352.284,.855]]
 const street=[[244.306,1.269],[244.915,.833],[245.534,1.286],[246.066,.812],
  [246.732,1.22],[247.824,1.275],[249.177,1.229],[249.615,.825],
  [250.437,1.24],[251.28,.785],[251.846,1.286],[252.518,.85],[253.211,1.344]]
 const wing=[[352.369,.844],[351.063,.845],[349.085,1.38],
  [348.555,.92],[347.994,1.28],[347.426,.818]]
 const grey=[0xaaa89d,0xa9a79a,0xb0ac9f,0xa7a497,0xacaa9c,0xb4afa4,0x9a998d]
 const oldWood=[0x79736b,0x756f65,0x726c63,0x776e65,0x776f68,0x817b72,0x726a62]
 const stain=[0x70685f,0x655f56,0x6f655d,0x685e51,0x6e665a]
 function board(q,a,b,lo,hi,hole,palette){
  const w=b-a-.0037,h=hi-lo,x=(a+b)*.5,y=(lo+hi)*.5
  const t=pick(palette),z=.038+range(-.0024,.0024)
  if(hole){
   // Scale a unit board just like the unperforated wood. The bore
   // is circular in real space and elongated in the unit outline.
   const r=range(.023,.026)
   const path=new T.Path()
   path.absellipse((hole[0]-x)/w,(hole[1]-y)/h,r/w,r/h,0,2*pi,true,0)
   const shape=new T.Shape([[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]].map(c=>new T.Vector2(...c)))
   shape.holes.push(path)
   const geo=new T.ExtrudeGeometry(shape,{curveSegments:9,depth:1,bevelEnabled:false,steps:1})
   part(q,geo,x,y,z-.012,w,h,.024,t,'wood')
  }else box(q,x,y,z,w,h,.024,t,'wood')
  // Most of the soil stain disappears under grass. The pale run
  // has a few replacement planks and less discolouration at its foot.
  const dark=palette===oldWood
  const rise=range(.044,.111),tint=dark?pick(stain):pick([0x918779,0x968e7e,0xa39d8c])
  box(q,x,lo+rise/2,z+.012,w,rise,.0024,tint,'wood')
  if(r()<.31&&w>.08){
   const mark=post(q,x+range(-.022,.022),lo+range(.21,.36),z+.012,.007,.004,
    dark?0x50493f:0x766e5e)
   mark.scale.z=range(.009,.017)
   mark.rotation.x=pi/2
  }
  if(r()<.64)post(q,x+range(-.023,.023),hi-.049,z+.013,.0044,.003,0x5f5547).rotation.x=pi/2
 }
 const taper=new T.CylinderGeometry(.052,.098,.046,4)
 function head(q,x,top,foot,fresh){
  const shade=fresh?0x928f81:0x5d5146,base=foot-.115
  box(q,x,(top+base-.044)/2,-.025,.109,top-base-.044,.097,shade,'wood')
  box(q,x,top-.056,-.008,.151,.025,.148,fresh?0x8a897c:0x443e35)
  const cap=part(q,taper,x,top-.023,-.008,1,1,1,fresh?0xaca897:0x665e51,'wood')
  cap.rotation.y=pi/4
 }
 function run(nodes,marks,axis){
  for(let i=1;i<nodes.length;i++){
   const start=nodes[i-1],end=nodes[i]
   const [x,z,t,g]=start,[u,v,y,b]=end
   const w=Math.hypot(u-x,v-z),q=group(x,1.2,z,-Math.atan2(v-z,u-x),euston)
   const fresh=nodes!==west,wide=fresh||i>=11
   const railWide=wide?.183:.077
   if(i===1&&nodes===west)head(q,0,t,g,false)
   head(q,w,y,b,fresh)
   recordParcel(q,w/2,-.019,w+.043,.137,false,2)
   const span=(a,l,depth,section,h,thick,tint)=>{
    box(q,w/2,(a+l)/2,depth,Math.hypot(w,l-a)+section,h,thick,tint,'wood').rotation.z=Math.atan2(l-a,w)
   }
   // The low rail rises at the shed door and flattens by the gable.
   // Only the street-facing panels have a deep overlapping board.
   span(t-.071,y-.071,.007,.014,.037,.157,fresh?0xa7a497:0x776e61)
   span(t-.081-railWide/2,y-.081-railWide/2,.065,.006,railWide,.033,fresh?0xb0ac9f:0x7b7064)
   span(t-.148,y-.148,-.011,0,.115,.071,fresh?0x948c75:0x7b6753)
   span(g+.133,b+.133,-.011,0,.109,.071,fresh?0x948875:0x756451)
   const cuts=marks.map(([k,y])=>[(k-start[axis])/(end[axis]-start[axis])*w,y])
    .filter(([s])=>s>0&&s<w).sort((a,b)=>a[0]-b[0])
   const planks=fresh?grey:oldWood
   const plank=(a,l,hole)=>{
    const mix=(a+l)/(2*w)
    board(q,a,l,g+(b-g)*mix-range(.035,.071),t+(y-t)*mix-.089,hole,planks)
   }
   // Divide the gaps between perforated boards separately so that
   // each hole is centred on wood, clear of both vertical seams.
   let from=0
   const fill=to=>{
    if(to-from<.012)return
    const count=Math.max(1,Math.round((to-from)/.132)),step=(to-from)/count
    for(let k=0;k<count;k++)plank(from+k*step,from+(k+1)*step)
   }
   for(const hole of cuts){
    const l=Math.max(from,hole[0]-.066),a=Math.min(w,hole[0]+.066)
    fill(l)
    plank(l,a,hole)
    from=a
   }
   fill(w)
   for(const s of [.069,w-.069]){
    const level=t+(y-t)*s/w
    for(const j of [-1,1])post(q,s,level-.081-railWide*(.5+j*.23),.083,.005,.004,0x625c50).rotation.x=pi/2
   }
  }
 }
 run(west,byPath,1)
 run(front,street,0)
 run(east,wing,1)
 seed=old
}
