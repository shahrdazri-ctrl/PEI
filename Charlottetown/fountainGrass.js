// Narrow ribbon leaves. The outer tier bends under its own weight while
// the upright centre stays compact. Colour is baked along each blade.
function fountainGrass(q,x,z,h,radius,palette=[0x63742d,0x89983f,0x4d6831,0xb5a452],count=233,material='tuft'){
 const xyz=[],colour=[],ix=[]
 for(let i=0;i<count;i++){
  let a=i*2.39996+range(-.108,.108),dx=Math.sin(a),dz=Math.cos(a),t=Math.sqrt(r())
  const y=h*range(.717,1.19)*(1-.216*t*t),pull=y*range(.74,1.61)*t*t
  const reach=radius*range(.869,1.197)*t
  let c=new T.Color(pick(palette)).multiplyScalar(range(.821,1.286))
  let size=y*range(.006,.0151),turn=range(-1.393,1.371)
  let point=xyz.length/3
  for(let j=0;j<=5;j++){
   let u=j*.2,r=reach*(.263+.177*u+.608*u*u)
   let s=size*(1.007-u*u*.974),b=turn+u*2.013+a
   let height=y*(1-(1-u)**2)-pull*u**4*.623
   const gain=.243+.893*Math.min(u/.561,1)-.262*u**3
   for(let k of [-1,1]){
    xyz.push(r*dx+k*s*Math.cos(b),height+.007,r*dz+k*s*Math.sin(b))
    colour.push(c.r*gain,c.g*gain,c.b*gain)
   }
   if(j>0){let n=point+j*2;ix.push(n-2,n-1,n,n,n-1,n+1)}
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 g.setAttribute('fields',new T.Float32BufferAttribute(colour,3))
 g.setIndex(ix);g.computeVertexNormals()
 part(q,g,x,0,z,1,1,1,0xffffff,material)
 shade(q,x,z,radius*2.311,radius*2.211)
}
