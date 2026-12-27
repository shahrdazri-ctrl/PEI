// Local terrain follows visible curb cuts, foundation heights and worn tracks.
// Surfaces keep their own height sampler for the walk camera and contact tests.
const banks=[]
function gardenSurface(p,x1,x2,z1,z2,sample,spacing=.334){
 const [X,Z]=axis(p,0,0),m=p.matrixWorld.elements
 banks.push({X,Z,ca:m[0],sa:-m[2],x1,x2,z1,z2,sample})
 stripYard(p,(x1+x2)*.5,(z1+z2)*.5,Math.ceil((x2-x1)/spacing),Math.ceil((z2-z1)/spacing),(u,t)=>{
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
