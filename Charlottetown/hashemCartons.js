// Street View source: Flattened boxes by the gate (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=MyGhnbGPXUgig7nyU27Vlg&heading=291.5&pitch=-5&fov=32.24
// Folded corrugated board fills the cut-out between the gate and
// the garage jamb. Separate the loose standing group at the back
// from a lower bundle loosely bound with white cord in front.
{
 const stack=group(284.542,0,111.235,-.047,euston)
 const kraft=[0x86634c,0x9c7451,0x856246,0x997354,0xa17d5f,0x977557]
 const edge=[0x694f3b,0x715340,0x553d31]
 const sheet=(owner,x,y,z,w,d,a,h=.018)=>{
  const q=group(x,y,z,a,owner)
  q.rotation.order='YXZ'
  q.rotation.x=range(-.035,.037)
  q.rotation.z=range(-.028,.026)
  const c=pick(kraft)
  box(q,0,0,0,w,h,d,c)
  for(let s of [-1,1]){
   box(q,.499*w*s,-.001,0,.007,.006,d,pick(edge))
   box(q,0,.001,d*.5*s,w,.006,.008,pick(edge))
  }
  // Short folded tabs interrupt the straight edges of some sheets.
  if(r()>.34){
   const xx=range(-.128,.088)
   box(q,xx,h*.61,d*.5-.07,.378,.009,.169,pick(kraft)).rotation.x=range(-.12,.064)
   box(q,xx,h*.64,d*.5+.014,.34,.009,.014,0xbfa483)
  }
  return q
 }
 for(let j=0;j<37;j++){
  const f=j/36
  sheet(stack,.019*Math.sin(j*.415),.596+.0226*j,-.018+.043*Math.cos(.723*j),
   range(.703,.889)-.042*f,range(.578,.75),range(-.087,.081),range(.015,.024))
 }
 for(let i=0;i<15;i++){
  const j=sheet(stack,-.069,1.43+.031*i,-.252-.056*Math.sin(.68*i),.566,.542,range(-.063,.061))
  j.rotation.x=.353+range(-.12,.148)
  j.rotation.z=range(-.046,.031)
  if(i===14){
   box(j,-.042,.017,-.063,.354,.012,.041,0xad5444)
   box(j,.09,.017,-.145,.119,.012,.073,0xcebea1)
  }
 }
 const tilted=sheet(stack,-.064,1.729,-.343,.494,.683,.06,.031)
 tilted.rotation.x=.657
 for(let i=0;i<4;i++)box(tilted,-.091+.051*i,.023,.036,.017,.013,.091,0x3d476e)
 const loose=group(-.075,1.471,.177,-.19,stack)
 for(let i=0;i<4;i++)sheet(loose,.008*i,i*.025,.002,.666,.41,.005,.017)
 for(let j=-1;j<=1;j++){
  const v=group(.217*j,.095,.051,0,loose)
  v.rotation.z=-.192*j
  box(v,0,0,0,.235,.014,.359,0xb18d6b)
  box(v,0,.01,.035,.227,.006,.019,0x997858)
 }
 box(loose,-.129,.116,.011,.106,.013,.091,0xe3ded1)
 for(let x of [-.217,.151]){
  let last
  for(let i=0;i<17;i++){
   const a=tau*i/16
   const point=[x+.043*Math.sin(2*a),.036+.119*Math.cos(a),.219*Math.sin(a)+.017]
   if(last)beam(loose,last,point,.005,0xe2e0d3)
   last=point
  }
 }
 recordParcel(stack,0,0,.826,.694,false,1)
}
