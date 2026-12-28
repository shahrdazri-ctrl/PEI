// Street View source: Grey windrow below the near crest (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=PlBbzK7OAWwsXyCVbaf7Rg&heading=129&pitch=-3&fov=30.12
// The larger reddish heaps have separate grey windrows and small
// spills around their toes. Grade is applied under each vertex.
{
 const p=euston,save=seed
 seed=344571
 const chip=new T.DodecahedronGeometry(1,0)
 function heap(x,z,w,d,h,dx,dz,base,col,cap,grey=false){
  const ring=grey?39:72,layers=grey?12:24,verts=[],ix=[],fields=[]
  const radius=Array.from({length:ring},(_,i)=>1+range(-.046,.046)+.042*Math.sin(i*6*tau/ring))
  const chalk=new T.Color(cap),body=new T.Color(col),bottom=new T.Color(base)
  function add(u,y,v,t){
   const c=body.clone().lerp(bottom,softstep(.45,1,t)).lerp(chalk,range(.02,.31))
   c.multiplyScalar(range(.7,1.12))
   verts.push(u,y,v)
   fields.push(c.r,c.g,c.b)
  }
  add(0,h,0,0)
  for(let j=1;j<=layers;j++){
   const f=j/layers
   for(let i=0;i<ring;i++){
    const a=i*tau/ring,t=f*(radius[i]+range(-.013,.013))
    const u=t*w*Math.cos(a)+f*dx,v=t*d*Math.sin(a)+f*dz
    const flute=.032*Math.cos(7*a+f)+.028*Math.sin(4*a+3*f)+range(-.048,.048)
    let y=.018+(h-.018)*Math.max(0,1-f**1.39+flute*Math.sin(pi*f)**.44)
    // The grey windrow occupies the cut in the north face.
    if(!grey&&z<300)y*=.14+.86*softstep(.44,1.16,Math.hypot((u+.576)/.985,(v+1.176)/.923))
    add(u,y,v,f)
    const k=(j-1)*ring+1+i,next=k+(i===ring-1?1-ring:1)
    if(j===1)ix.push(0,next,k)
    else ix.push(k-ring,next,k,k-ring,next-ring,next)
    if(j===layers||r()>(grey?.044:.056))continue
    const b=range(.021,.077)
    part(p,chip,x+u,y,z+v,b,b*range(.61,1.04),b*range(.68,1.56),pick([col,col,cap,base]),'mulch').rotation.y=a
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(verts,3))
  g.setAttribute('fields',new T.Float32BufferAttribute(fields,3))
  g.setIndex(ix);g.computeVertexNormals()
  part(p,g,x,0,z,1,1,1,white,'mulch')
  for(let i=0;i<(grey?65:176);i++){
   const a=r()*tau,t=range(.88,1.18),b=range(.011,.048)
   part(p,chip,x+dx+t*w*Math.cos(a),.039,z+dz+t*d*Math.sin(a),b,b*.57,b*1.16,pick([col,base,cap]),'mulch')
  }
  // Only the raised body resists tyres. Use short stepped chords
  // so the car can graze the tapered foot without hitting a box.
  for(let i=-4;i<=4;i++){
   const t=i/4.5
   recordParcel(p,x+dx*.71,z+dz*.71+d*t*.79,1.68*w*Math.sqrt(1-t*t),d*.176,false,2)
  }
 }
 const red=[0x914633,0x77372a,0xb06848],grit=[0xaaa398,0x929195,0xccc4b4]
 heap(462.199,272.934,2.302,2.104,1.00,-.256,-.092,...red)
 heap(461.623,271.758,1.123,1.08,.461,-.214,-.078,...grit,true)
 heap(462.297,271.071,.615,.568,.251,.09,-.018,...grit,true)
 heap(464.176,272.139,1.109,1.031,.426,.127,-.014,...grit,true)
 heap(465.217,271.305,.706,.975,.424,-.067,.169,...grit,true)
 heap(454.389,344.571,3.021,2.577,1.493,-.105,.057,...red)
 const rack=group(450.995,0,344.776,-.198,p)
 for(let s of [-1,1]){
  for(let i of [-1,1])beam(rack,[i*.516,.057,s*.458],[i*.516,.932,0],.039,0x958e87)
  box(rack,0,.662,s*.152,1.429,.146,.036,0xf2e9df).rotation.x=s*.45
  for(let j=-1;j<=1;j++)box(rack,.457*j,.662,s*.177,.236,.137,.013,0xc76a3e).rotation.z=-.19
 }
 recordParcel(rack,0,0,1.438,.834,false,2)
 seed=save
}
