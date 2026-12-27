// Street View source: Grey crossover at 236 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=PF4-XKFeupkkzjSz8T0aEQ&heading=187&pitch=-4&fov=40.32
// A low, dark grey crossover faces 236. The tail is turned slightly
// towards the street. The wheels follow the rise across the asphalt.
{
 const keep=seed
 seed=236961
 const park=group(247.747,.35,132.738,-.006,euston)
 const q=group(0,0,0,0,park)
 q.rotation.x=-.0508
 const body=0x424e5c,highlight=0x53616f,deep=0x303b46,seal=0x171d23
 const glass=0x283647,satin=0x939da2,chrome=0xb6c1c8,rubber=0x202125,ash=0x34383d
 const red=0x9c2331,stop=0xcc3f44,light=0xcbd2cd
 const axle=1.317,hub=k=>axle*k-.103,R=.352,opening=.404
 parkCustom(park,'Grey crossover by the red door',1.878,4.505,1.785,body)
 shade(q,0,0,2.862,6.291)
 shade(q,0,-.081,2.433,5.843)
 // Smooth panels share vertices within one bend. Adjacent panels keep
 // separate normals at the pressed shoulder line and glass rubber.
 function panel(nx,ny,point,c,m='sheet',flip=false){
  const pts=[],ix=[]
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
   const id=pts.length/3
   pts.push(...point(i/nx,j/ny))
   if(!i||!j)continue
   let a=id-nx-2,b=a+1,d=id-1
   if(flip)ix.push(a,d,b,b,d,id)
   else ix.push(a,b,d,b,id,d)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pts,3))
  g.setIndex(ix);g.computeVertexNormals()
  part(q,g,0,0,0,1,1,1,c,m)
 }
 // Extrude each bead once along its centreline. Transport the frame
 // through bends to avoid seams in the gutters and wheel surrounds.
 function cord(fn,n,r,c){
  const path=Array.from({length:n+1},(_,i)=>v(...fn(i/n)))
  const around=6,points=[],ix=[]
  let normal
  for(let j=0;j<=n;j++){
   const tangent=path[Math.min(j+1,n)].clone().sub(path[Math.max(j-1,0)]).normalize()
   if(!normal)normal=Math.abs(tangent.y)>.91?v(1,0,0):v(0,1,0)
   normal.addScaledVector(tangent,-normal.dot(tangent)).normalize()
   const cross=tangent.clone().cross(normal)
   for(let i=0;i<around;i++){
    const a=tau*i/around,k=around*j+i,b=around*j+(i+1)%around
    const p=path[j].clone().addScaledVector(normal,r*Math.cos(a)).addScaledVector(cross,r*Math.sin(a))
    points.push(p.x,p.y,p.z)
    if(j)ix.push(k-around,b-around,k,b-around,b,k)
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(points,3))
  g.setIndex(ix);g.computeVertexNormals()
  part(q,g,0,0,0,1,1,1,c)
 }
 const blend=(a,b,t)=>a+(b-a)*t
 const edge=z=>1.013-.082*z+.014*Math.cos(z*1.323)-.031*softstep(1.53,2.136,z)
 const width=z=>.909-.013*z*z-.143*softstep(1.838,2.21,Math.abs(z))
 const arch=z=>Math.abs(Math.abs(z+.103)-axle)
 const floor=z=>{
  const k=arch(z)
  return k<opening?R+Math.sqrt(opening**2-k*k):.27+.052*softstep(1.37,2.05,Math.abs(z))
 }
 function skin(y,z){
  const rise=softstep(.387,.61,y)
  const a=width(z)-.042+.052*rise
  const flare=.037*softstep(.55,.231,arch(z))*softstep(.931,.618,y)
  const shoulder=softstep(edge(z)-.081,edge(z)-.029,y)
  return a+flare-.046*shoulder-.018*Math.sin(pi*softstep(.63,edge(z),y))
 }
 function side(s,z,y,offset=.001){return [s*(skin(y,z)+offset),y,z]}
 box(q,0,.362,0,1.367,.326,4.035,seal)
 for(let s of [-1,1]){
  const bands=[-2.153,hub(-1)-opening,hub(-1)+opening,hub(1)-opening,hub(1)+opening,2.009]
  for(let j=1;j<bands.length;j++){
   const bend=j===2||j===4
   const evaluate=(u,t)=>{
    const z=blend(bands[j-1],bands[j],bend?.5-.5*Math.cos(u*pi):u)
    const y=blend(floor(z),edge(z),t)
    return side(s,z,y,0)
   }
   panel(bend?24:14,15,evaluate,body,'sheet',s>0)
   if(!bend)panel(12,3,(u,t)=>{
    let z=blend(bands[j-1],bands[j],u),y=floor(z)-.084+t*.136
    return side(s,z,y,.012)
   },ash,'plain',s>0)
  }
  cord(t=>{const z=blend(-1.85,1.919,t);return side(s,z,edge(z)-.082,.003)},26,.007,deep)
  box(q,s*.884,.326,.004,.069,.077,1.813,ash)
  box(q,s*.906,.386,-.053,.019,.046,1.646,0x515d68,'sheet')
  // The bumper turns in ahead of the tyre. Dark liners sit behind
  // both cut-outs, separated from the painted arches by a narrow lip.
  for(let e of [-1,1]){
   const arc=(u,r,d)=>{
    const a=pi*u
    const z=hub(e)+r*Math.cos(a),y=R+r*Math.sin(a)
    return side(s,z,y,d)
   }
   panel(28,2,(u,t)=>arc(u,opening,.008-.16*t),seal,'plain',s<0)
   panel(28,2,(u,t)=>arc(u,opening-.005+.031*t,.009),ash,'plain',s<0)
   cord(t=>arc(t,opening+.03,.011),28,.007,highlight)
   for(let k of [-1,1]){
    const z=hub(e)+k*opening
    box(q,s*(skin(.31,z)-.027),.307,z,.082,.114,.032,ash)
   }
  }
 }
 // INCLUDE fitzroyCrossCabin
 // INCLUDE fitzroyCrossHatch
 // INCLUDE fitzroyCrossWheels
 seed=keep
}
