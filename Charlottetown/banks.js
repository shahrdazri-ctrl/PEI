// Local terrain follows visible curb cuts, foundation heights and worn tracks.
// Surfaces keep their own height sampler for the walk camera and contact tests.
const banks=[]
function gardenSurface(p,x1,x2,z1,z2,sample,spacing=.334){
 const [X,Z]=axis(p,0,0),m=p.matrixWorld.elements
 banks.push({X,Z,ca:m[0],sa:-m[2],x1,x2,z1,z2,sample})
 return stripYard(p,(x1+x2)*.5,(z1+z2)*.5,Math.ceil((x2-x1)/spacing),Math.ceil((z2-z1)/spacing),(u,t)=>{
  let x=x1+(x2-x1)*u,z=z1+(z2-z1)*t
  let [h,gravel=0,path=0,fade=0]=sample(x,z)
  return [x,h,z,gravel,path,fade]
 })
}
function localBank(X,Z){
 for(let b of banks){
  const u=X-b.X,v=Z-b.Z
  let x=u*b.ca-v*b.sa,z=u*b.sa+v*b.ca
  if(x>=b.x1&&x<=b.x2&&z>=b.z1&&z<=b.z2)return b.sample(x,z)[0]
 }
 return 0
}
function pathSlope(p,x,z,u,b,widthH,height,material='cement',color=0xcbc1ae,segments=9){
 let length=Math.hypot(u-x,b-z),end=typeof height==='function'?height:()=>height
 function pt(t,side){
  const xx=x+(u-x)*t+(z-b)*widthH*.5*side/length
  const zz=z+(b-z)*t+(u-x)*widthH*.5*side/length
  return [xx,end(xx,zz)+.024,zz]
 }
 for(let i=0;i<segments;i++){
  let a=i/segments,c=(i+.989)/segments
  face(p,[pt(a,-1),pt(a,1),pt(c,1),pt(c,-1)],color,material)
 }
}
// A tapering, locally clipped garden bed with blades, flower heads, stems
// and scattered dry seed pods. All positions are deterministic.
function gardenFringe(p,a,b,radius,hh,n,col,high){
 let pts=[],ix=[],colors=[]
 const point=(x,y,z,c)=>{
  pts.push(x,y,z);colors.push(c.r,c.g,c.b)
 }
 for(let j=0;j<n;j++){
  let t=r(),x=a[0]+(b[0]-a[0])*t+range(-radius,radius),z=a[1]+(b[1]-a[1])*t+range(-radius,radius)
  let h=range(hh*.347,hh*1.15),y=high?high(x,z):.012
  const c=new T.Color(pick(col)).multiplyScalar(range(.67,1.21))
  const c0=c.clone().multiplyScalar(.356),c1=c.clone().multiplyScalar(.817),c2=c.clone().multiplyScalar(1.146)
  let angle=range(0,2*pi),ax=Math.cos(angle),az=Math.sin(angle),s=h*range(.01,.032)
  let dx=az*h*range(.115,.621),dz=ax*h*range(.036,.671)
  let k=pts.length/3
  for(let v of [-1,1])point(x+v*s*ax,y,z+v*s*az,c0)
  for(let v of [-1,1])point(x+v*s*ax*.692+dx*.331,y+.657*h,z+v*s*az*.692+dz*.331,c1)
  point(x+dx,y+h*.964,z+dz,c2)
  ix.push(k,k+1,k+2,k+2,k+1,k+3,k+2,k+3,k+4)
  if(r()<.094){
   let seed=new T.Color(pick([0xb09b60,0xc9b686,0x9a8c5b]))
   point(x+dx-.013,y+h*.882,z+dz+.014,seed)
   point(x+dx+.023,y+h*.891,z+dz-.014,seed)
   point(x+dx*1.151,y+h*1.082,z+dz*1.064,seed)
   ix.push(k+5,k+6,k+7)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 geo.setAttribute('fields',new T.Float32BufferAttribute(colors,3))
 geo.setIndex(ix);geo.computeVertexNormals()
 part(p,geo,0,0,0,1,1,1,0xffffff,'tuft')
}

// A trimmed hedge has a continuous dark core, bright leaf tips and a
// ragged silhouette. The exponent sets the roundness of the sheared sides.
// The core stays visible after the close-up leaf fans leave the draw list.
function clippedShrub(p,x,y,z,w,h,d,col,roundness=.637){
 const pts=[],tints=[],idx=[],base=new T.Color(col)
 const signed=t=>Math.sign(t)*Math.abs(t)**roundness
 function pt(a,b){
  const r=pts.length/3
  pts.push(...a)
  tints.push(base.r*b,base.g*b,base.b*b)
  return r
 }
 function pointAt(a,b){
  const t=Math.max(0,Math.cos(b))**roundness,r=signed(Math.sin(b))
  return [.5*w*t*signed(Math.cos(a))*(1+.066*r),h*(.5+.5*r),.5*d*t*signed(Math.sin(a))*(1+.065*r)]
 }
 const n=Math.ceil((w+d)*3.5+12),m=10
 for(let j=0;j<=m;j++)for(let i=0;i<n;i++){
  let u=pt(pointAt(i*tau/n,(j/m-.5)*pi),(.292+.307*j/m)*range(.731,1.048))
  if(j===0)continue
  let b=i+1===n?u+1-n:u+1
  idx.push(u-n,u,b,b,b-n,u-n)
 }
 const core=new T.BufferGeometry()
 core.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 core.setAttribute('fields',new T.Float32BufferAttribute(tints,3))
 core.setIndex(idx);core.computeVertexNormals()
 part(p,core,x,y,z,1,1,1,0xffffff)
 pts.length=tints.length=idx.length=0
 // Instanced leaves get the ground offset at their origin in
 // leaves(). Account for a fixed datum on the shrub's core.
 const floor=terrain.floor(modelFile)
 // Texture cards break up the flat, shaded areas between the tips.
 for(let j=0;j<Math.ceil((w*h+w*d+h*d)*9.4);j++){
  const a=j*2.39996,b=range(-1.28,1.566)
  const [dx,dy,dz]=pointAt(a,b)
  const origin=p.localToWorld(v(x+.928*dx,y+dy-.131,z+.913*dz))
  const tip=p.localToWorld(v(x+1.012*dx,y+dy+.019,z+1.022*dz))
  if(floor!==undefined){
   const base=terrain.at(origin.x,origin.z)
   for(const pt of [origin,tip])pt.y+=terrain.offset(pt.x,pt.y,pt.z,floor)-base
  }
  pushFrond(origin,tip,range(.193,.442),col,range(.712,1.36),2,range(-1.411,1.424))
 }
 const count=Math.ceil(136*(w*h+w*d+h*d))
 for(let j=0;j<count;j++){
  const az=j*2.399963,b=range(-1.471,1.553)
  const v0=pointAt(az,b),[dx,dy,dz]=v0
  const angle=range(0,tau),k=range(.022,.069),u=Math.cos(angle)*k,t=Math.sin(angle)*k
  const c=range(.716,1.417)*(.33+dy*.84/h)
  const fat=range(.016,.06)
  const tip=[dx*(1+fat/w)+t,dy+Math.sin(b)*fat+range(.008,.045),dz*(1+fat/d)-u]
  const a=pt([dx*.965,dy-.039,dz*.972],c*.51)
  pt([dx+u*.6,dy+.024,dz+t*.6],c)
  pt(tip,c*1.22)
  pt([dx-u*.6,dy-.003,dz-t*.6],c*.841)
  idx.push(a,a+1,a+2,a+2,a+3,a)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 g.setAttribute('fields',new T.Float32BufferAttribute(tints,3))
 g.setIndex(idx)
 g.computeVertexNormals()
 part(p,g,x,y,z,1,1,1,0xffffff,'tuft')
}
// Broad, folded leaves radiate out and dip near their tips.
function hostaClump(p,x,y,z,radius,h,tint,edge,qty=22,material='tuft'){
 const pts=[],fields=[],ix=[]
 for(let j=0;j<qty;j++){
  const a=j*2.4,f=(j+.5)/qty,k=h*(.46+.54*f)
  const w=range(.118,.229)*radius,l=radius*(1-.61*f)*range(.8,1.21)
  const blade=new T.Color(tint).multiplyScalar(range(.68,1.149))
  const margin=new T.Color(edge).multiplyScalar(range(.73,1.218))
  for(let n=0;n<5;n++){
   let t=n*.25,u=t*t*l*.837+t*l*.161,hh=k*(Math.sin(t*2.041)+.258*t-.407*t*t)
   for(let s=-1;s<2;s++){
    let d=s*w*Math.max(.033,Math.sin(pi*t))**.568
    pts.push(u*Math.cos(a)-d*Math.sin(a),hh+Math.abs(d)*.311,u*Math.sin(a)+d*Math.cos(a))
    fields.push(...(s?margin:blade).toArray())
    let i=pts.length/3-1
    if(s>-1&&n)ix.push(i-4,i-3,i-1,i-1,i-3,i)
   }
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pts,3))
 g.setAttribute('fields',new T.Float32BufferAttribute(fields,3))
 g.setIndex(ix);g.computeVertexNormals()
 part(p,g,x,y,z,1,1,1,0xffffff,material)
}

function mapleLitter(p,scatter){
 // Small curls of fallen leaves, including the ones caught in
 // the joints of the gutter. Two sides meet along the midrib.
 const verts=[],fields=[],idx=[]
 function litter(x,z,h){
  const a=range(0,tau),c=Math.cos(a),s=Math.sin(a)
  const w=range(.031,.087),tint=new T.Color(pick([0x896a39,0xb88549,0xb6945c,0x9c7229,0xc6a070,0x906249]))
  let start=verts.length/3
  function pt(u,d,y,k){
   verts.push(x+w*(c*u+s*d),h+w*y,z+w*(s*u-c*d))
   fields.push(tint.r*k,tint.g*k,tint.b*k)
  }
  pt(0,0,0,.69)
  for(const s of [-1,1]){
   const j=verts.length/3
   pt(-.63,0,.106,.74);pt(-.31,.439*s,.083,1.013)
   pt(-.109,.231*s,.08,.94);pt(.219,.536*s,.126,1.146)
   pt(.283,.211*s,.079,.924);pt(.759,0,.25,.999)
   for(let k=0;k<5;k++)idx.push(start,j+k,j+k+1)
  }
 }
 scatter(litter)
 const leaves=new T.BufferGeometry()
 leaves.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 leaves.setAttribute('fields',new T.Float32BufferAttribute(fields,3))
 leaves.setIndex(idx);leaves.computeVertexNormals()
 part(p,leaves,0,0,0,1,1,1,white,'tuft')
}
// Cupped clumps with seed stems on sloping ground.
function gardenHosta(p,x,z,w,tone,base){
 const h=base(x,z),q=group(x,h,z,0,p)
 for(let i=0;i<26;i++){
  const a=i*2.4,d=range(.433,1.143)*w
  const u=Math.cos(a),b=Math.sin(a),H=range(.329,.854)*w
  const c=new T.Color(tone).multiplyScalar(range(.654,1.25)).getHex()
  const k=(r,y,s=0)=>[u*d*r-b*s,H*y,b*d*r+u*s]
  for(let s of [-1,1]){
   const mid=.115*w*s
   face(q,[k(0,-.06),k(.67,1.013),k(.588,.839,mid)],c)
   face(q,[k(.67,1.013),k(1,.26),k(.855,.71,mid*.983),k(.588,.839,mid)],c)
  }
 }
 for(let i=0;i<6;i++){
  const u=range(-.169,.187),w=range(-.121,.142),h=range(.444,.783)
  beam(q,[u*.457,-.041,w*.38],[u,h,w],.004,0x97775b)
  beam(q,[u,h,w],[u+.035,h+.035,w],.008,0x84603c)
 }
}
