// Street View source: Brick apron and concrete path at the gate (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=xmmVfwMzJnUThq_89F8_yw&heading=49&pitch=-9.38&fov=31.12
// A shallow fall out to the street, uphill between two rows of
// pavers, then a right turn onto the ramp or two steps to the doors.
// The forecourt curves back into the two brick wings of the gate.
const simmonsWalkAxis=x=>306.812+.01445*(x-166)
{
 const save=seed,p=group(0,1.2,0,0,euston)
 seed=140402
 const datum=terrain.floor('simmonsWalk.js')+1.2
 const walk=terrain.hallWalk,mid=simmonsWalkAxis
 const left=301.284,right=312.196,first=165.96
 const width=x=>x>=175.172&&x<=180.241?2.925:1.813
 const north=simmonsGateArc(-1),south=simmonsGateArc(1)
 function back(z){
  if(z>=304.257&&z<=309.357)return first
  const s=z<304.257?-1:1,curve=s===1?south:north
  let a=0,b=1
  for(let i=0;i<12;i++){
   const f=(a+b)*.5
   if(s*(curve(f)[1]-z)<0)a=f
   else b=f
  }
  return Math.min(first,curve((a+b)*.5)[0])
 }
 // The sidewalk on Weymouth changes direction close to the middle.
 const front=z=>161.699+(306.445-z)*(z>306.445?.00745:.01615)
 function y(x,z){
  const t=Math.min(1,Math.max(0,(166-x)/4.31))
  return walk(x)+(.032-.01445*(z-mid(x)))*t*t*(3-2*t)
   +.019*Math.max(0,1-(x-front(z))/.72)
 }
 const apron=(x,z,h=0)=>[x,y(x,z)+h,z]
 const path=(x,v,h=0)=>[x,walk(x)+h,mid(x)+v]
 // One coloured mesh for the rectangular, half-lapped paving blocks
 // and the paired rows of transverse bricks along the garden path.
 const pos=[],colors=[],ix=[]
 const tones=[0xa08472,0x947966,0xa58974,0x9b7e6f,0xa78976,0xa48a78,0x8d7567,0x977769]
 function brick(a,b,c,d){
  const start=pos.length/3,t=new T.Color(pick(tones))
  for(let point of [a,b,c,d]){
   pos.push(...point)
   colors.push(t.r,t.g,t.b)
  }
  ix.push(start,start+1,start+2,start,start+2,start+3)
 }
 for(let j=0;j<45;j++){
  const a=left+(right-left)*j/45,b=left+(right-left)*(j+1)/45
  const ra=back(a),rb=back(b)
  for(let k=0;k<6;k++){
   const l=k/6,r=(k+1)/6
   const pt=(t,z,x)=>apron(front(z)*(1-t)+x*t,z,-.007)
   face(p,[pt(l,a,ra),pt(l,b,rb),pt(r,b,rb),pt(r,a,ra)],0x756353,'cement')
  }
  for(let i=0;i<43;i++){
   const x=161.59+i*.102
   const u=a+.003,v=b-.003
   const A=Math.max(front(u),x+.003),B=Math.max(front(v),x+.003)
   const C=Math.min(back(v),x+.1),D=Math.min(back(u),x+.1)
   if(C<B+.004||D<A+.004)continue
   // The running bond breaks on alternate courses.
   if(!(i%2))brick(apron(A,u),apron(B,v),apron(C,v),apron(D,u))
   else{
    const l=Math.max(left,a-(b-a)/2)+.003,r=(a+b)*.5-.003
    const f=Math.max(A,front(l)),g=Math.min(D,back(l))
    if(g>f+.004)brick(apron(f,l),apron(A,r),apron(D,r),apron(g,l))
    if(j===44)brick(apron(A,r+.006),apron(B,v),apron(C,v),apron(D,r+.006))
   }
  }
 }
 for(const z of [left,right]){
  const a=front(z),b=back(z)
  face(p,[apron(a,z),apron(b,z),apron(b,z,-.173),apron(a,z,-.173)],0x86715e,'cement')
 }
 const cuts=[first,168.5,170.9,173.08,175.172,175.7,177.61,180,180.241,182.1,184,186.93,189.74,192.062]
 for(let j=1;j<cuts.length;j++){
  const a=cuts[j-1],b=cuts[j],w=width((a+b)/2)
  const v=1.421
  face(p,[path(a,-v),path(a,v),path(b,v),path(b,-v)],j%3?0xc6b39e:0xc8b6a1,'cement')
  // Shallow scored joints. The joints do not continue over the border.
  if(![5,7,8,10].includes(j))face(p,[path(a,-v,.002),path(a,v,.002),path(a+.008,v,.002),path(a+.008,-v,.002)],0x9d8a78)
  for(const s of [-1,1]){
   face(p,[path(a,s*v,-.007),path(a,s*w,-.007),path(b,s*w,-.007),path(b,s*v,-.007)],0x736252,'cement')
   face(p,[path(a,s*w),path(b,s*w),path(b,s*w,-.169),path(a,s*w,-.169)],0x93705a,'cement')
   const rows=w>2?8:2,n=Math.round((b-a)/.097)
   for(let k=0;k<rows;k++){
    const l=v+k*(w-v)/rows+.003,r=v+(k+1)*(w-v)/rows-.003
    for(let i=0;i<n;i++){
     const x=a+i*(b-a)/n+.002,u=a+(i+1)*(b-a)/n-.002
     brick(path(x,s<0?-r:l),path(x,s<0?-l:r),path(u,s<0?-l:r),path(u,s<0?-r:l))
    }
   }
  }
 }
 for(let x of [175.172,180.241])for(let s of [-1,1])
  face(p,[path(x,s*1.81),path(x,s*2.925),path(x,s*2.925,-.157),path(x,s*1.81,-.157)],0x967866,'cement')
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('fields',new T.Float32BufferAttribute(colors,3))
 g.setIndex(ix);g.computeVertexNormals()
 part(p,g,0,0,0,1,1,1,white,'cement')
 const [X,Z]=axis(p,0,0),m=p.matrixWorld.elements
 banks.push({X,Z,ca:m[0],sa:-m[2],x1:161.636,x2:192.062,z1:left,z2:right,
  sample:(x,z)=>{
   const inside=x<first?x>=front(z)&&x<=back(z):Math.abs(z-mid(x))<=width(x)
   return [inside?y(x,z)+datum-terrain.at(...axis(p,x,z)):0]
  }})
 mapleLitter(p,litter=>{
  for(let j=0;j<447;j++){
   const z=range(left+.068,right-.068),t=range(0,1)
   const a=front(z)+.052,b=back(z)-.168
   const x=a+(b-a)*(Math.abs(z-306.812)>2.08?1-t*t*t:t)
   litter(x,z,y(x,z)+.005)
  }
  for(let j=0;j<238;j++){
   const x=first+range(.06,14.34)
   const z=mid(x)+(j%2?1:-1)*(1.754-1.754*range(0,1)**2)
   litter(x,z,walk(x)+.005)
  }
 })
 // The narrow grass shoulders fold around the recesses for the
 // benches. Meet the paving edge on the same grade as the bricks.
 const floor=(x,z)=>terrain.at(X+m[0]*x+m[8]*z,Z+m[2]*x+m[10]*z)-datum
 const edge=(x,z)=>{
  const d=Math.abs(z-mid(x))
  const path=Math.max(d-1.813,first-x,x-192.062)
  const pad=Math.max(d-2.925,175.172-x,x-180.241)
  const fore=Math.max(left-z,z-right,x-back(z))
  return Math.min(path,pad,fore)
 }
 function turf(x,z){
  const d=edge(x,z)
  const fade=softstep(161.32,161.73,x)*softstep(194.48,193.32,x)*softstep(8.52,6.73,Math.abs(z-mid(x)))
  const lawn=floor(x,z)
  const rough=.011+.009*Math.sin(3.64*x-4.18*z)*Math.cos(x*3.91+z)
  const lip=y(x,z)-.028
  const fill=softstep(-.214,-.023,d)*(1-softstep(.025,.653,d))
  const h=lawn+rough+fill*(lip-lawn-rough)
  return h*fade+(lawn-.052)*(1-fade)
 }
 // A long triangle of the coarser lawn can bridge this narrow
 // shoulder. Lower just the part covered by the finer turf below.
 const inverse=euston.matrixWorld.clone().invert()
 for(const [geo,cx,cz] of campusGround){
  const a=geo.attributes.position,t=v()
  for(let i=0;i<a.count;i++){
   t.set(cx+a.getX(i),0,cz-a.getY(i)).applyMatrix4(inverse)
   const span=Math.abs(t.z-mid(t.x))
   if(t.x<162||t.x>193.61||span>7.63)continue
   const fade=softstep(162,164,t.x)*softstep(193.61,191.93,t.x)*softstep(7.63,5.68,span)
   a.setZ(i,a.getZ(i)-.138*fade)
  }
 }
 const lawn=stripYard(p,178,307,257,134,(u,t)=>{
  const x=161.32+33.16*u,z=mid(x)+(t-.5)*17.04,d=edge(x,z)
  const wear=.322*softstep(.21,0,Math.abs(d))+.159*softstep(170,164,x)
  const tint=range(-.077,.12)+.099*Math.sin(x*4.2+z*.884)**2
  const seam=Math.min(7.13-Math.abs(z-mid(x)),x-161.82,193.85-x)
  const border=softstep(2.81,.61,seam)*softstep(.25,1.44,d)
  return [x,turf(x,z),z,wear+tint,-1.62*border,.394+.879*wear]
 })
 lawn.userData.paved=false
 const grass=[0x616925,0x7d8841,0x504d22,0x6b762a,0x857f37]
 for(let s of [-1,1]){
  for(let [a,b,d] of [[166.32,175.13,1.868],[175.24,180.19,2.967],[180.27,s===1?190.13:191.63,1.868]])
   gardenFringe(p,[a,mid(a)+d*s],[b,mid(b)+d*s],.042,.073,Math.round((b-a)*76),grass,turf)
  for(let x of [175.127,180.287])
   gardenFringe(p,[x,mid(x)+s*1.877],[x,mid(x)+s*2.98],.031,.061,76,grass,turf)
 }
 mapleLitter(p,litter=>{
  for(let j=0;j<1642;j++){
   const x=range(162.192,177.613),s=j%4===1?1:-1
   const z=mid(x)+s*range(1.748,6.912)
   if(edge(x,z)>.047)litter(x,z,turf(x,z)+.009)
  }
  // A strip of curled leaves has collected in the shallow hollow
  // along the path below the gate tree. Stay clear of the pad.
  for(let j=0;j<1304;j++){
   const x=range(166.053,175.106)
   const z=mid(x)-1.891-1.992*r()**1.689
   if(edge(x,z)>.049)litter(x,z,turf(x,z)+range(.009,.019))
  }
  // Piles caught against the fence, especially below the tree.
  for(let j=0;j<646;j++){
   const s=j%4===1?1:-1
   const z=mid(first)+s*range(2.47,5.347)
   const x=back(z)-range(.179,.536)
   litter(x,z,y(x,z)+range(.009,.029))
  }
 })
 seed=save
}
