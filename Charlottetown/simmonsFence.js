// Street View source: Curved north wall of the campus gate (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=xmmVfwMzJnUThq_89F8_yw&heading=24&pitch=-6.33&fov=36.65
// Two brick arcs at the entrance. The crest at each lantern stands
// higher than the spear tips at the end post. The coping is almost
// level. Use distance along each arc for the bond and picket spacing.
function simmonsGateArc(s){
 const u=s<0?166.032:165.974,v=s<0?304.531:309.09
 const endX=s<0?163.795:163.706,endZ=s<0?301.462:312.127
 return t=>{
   const a=1-t,b=a*a*a,c=3*a*a*t,d=3*a*t*t,e=t*t*t
   return [u*b+(u-.048)*c+(endX+1.14)*d+endX*e,
    (v+.285*s)*b+(v+1.56*s)*c+(endZ-.488*s)*d+endZ*e]
  }
}
{
 const p=group(0,1.2,0,0,euston)
 const black=0x201f1e,edge=0x302d28
 const clay=[0x91503a,0x854633,0x944e38,0x99543e,0x874833,0x9b513b,0x924932]
 for(const s of [-1,1]){
  const curve=simmonsGateArc(s)
  const length=[0]
  let last=curve(0)
  for(let j=1;j<=60;j++){
   const pt=curve(j/60)
   length.push(length[j-1]+Math.hypot(pt[0]-last[0],pt[1]-last[1]))
   last=pt
  }
  const total=length[60]
  // Use the outward normal on the street side of both walls.
  function at(t,h,depth=0){
   const r=Math.max(0,Math.min(1,t))*total
   let i=1
   while(i<60&&r>length[i])i++
   const f=(i-1+(r-length[i-1])/(length[i]-length[i-1]))/60
   const [x,z]=curve(f),a=curve(f-.001),b=curve(f+.001)
   const dx=b[0]-a[0],dz=b[1]-a[1],k=s*depth/Math.hypot(dx,dz)
   return [x-k*dz,h,z+k*dx]
  }
  const top=t=>3.646+.011*t+(s>0?.009:0)
  const rail=t=>4.723-.342*(1-(1-t)**1.63)
  for(let i=0;i<18;i++){
   const l=i/18,r=(i+1)/18
   const A=at(l,0),B=at(r,0),dx=B[0]-A[0],dz=B[2]-A[2]
   const q=group((A[0]+B[0])/2,0,(A[2]+B[2])/2,-Math.atan2(dz,dx),p)
   const w=Math.hypot(dx,dz)
   // A recessed bed shows between individual half-lapped bricks.
   box(q,0,2.755,0,w+.017,.316,.29,0x857f73,'cement')
   box(q,0,3.215,0,w+.019,.71,.25,0xbba797,'cement')
   recordParcel(q,0,0,w+.009,.282,false,2)
   const [a,b]=[top(l),top(r)]
   for(let side of [-1,1]){
    const d=.167*side
    face(p,[at(l,a,d),at(l,a-.104,d),at(r,b-.104,d),at(r,b,d)],i%3?0xbdb5a9:0xb5ac9d,'cement')
   }
   face(p,[at(l,a,.167),at(l,a,-.167),at(r,b,-.167),at(r,b,.167)],i%3?0xc9bfaf:0xc0b8ac,'cement')
   if(!(i%2))beam(p,at(l,a,.166),at(l,a,-.166),.004,0x71685c)
   beam(p,at(l,rail(l)),at(r,rail(r)),.014,black)
   beam(p,at(l,a+.079),at(r,b+.079),.014,black)
  }
  for(let j=0;j<8;j++)for(let i=-(j%2);i<18;i++){
   const l=Math.max(0,(i+.5*(j%2)+.017)/18),r=Math.min(1,(i+1+.5*(j%2)-.017)/18)
   const a=2.907+j*.081,b=a+.073
   for(let side of [-1,1]){
    const d=side*(.138+.002*Math.cos(13*i+7*j))
    const colour=clay[(i*37+j*13+Math.abs(3*i*j)+41)%clay.length]
    const A=at(l,a,d),B=at(r,a,d),C=at(r,b,d),D=at(l,b,d)
    face(p,[A,B,C,D],colour,'cement')
    face(p,[D,C,at(r,b,.119*side),at(l,b,.119*side)],0xa6634b)
    face(p,[B,C,at(r,b,.119*side),at(r,a,.119*side)],0x703b30)
    face(p,[A,D,at(l,b,.119*side),at(l,a,.119*side)],0x773f2f)
   }
  }
  // Lime marks on two groups of bricks close to the south tablet.
  if(s===1)for(const [t,y] of [[.213,3.032],[.249,3.138],[.323,2.995],[.462,3.327]]){
   for(let j=0;j<4;j++){
    const a=t+j*.004,h=y+.028*Math.sin(5*j)
    face(p,[at(a,h,.143),at(a+.005,h+.018,.143),at(a+.006,h+.09,.143),at(a,h+.097,.143)],
     j%2?0xc19880:0xad806c,'cement')
   }
  }
  for(let i=0;i<34;i++){
   const t=(i+.5)/34,a=top(t),b=rail(t),[x,,z]=at(t,0)
   const brace=i===0||i===16||i===33,d=brace?.033:.018
   box(p,x,(a+b)*.5+.049,z,d,b-a+.033,d,black)
   if(brace){
    box(p,x,a+.038,z,d,.082,d,edge)
    box(p,x,a+.014,z,.055,.029,.055,black)
   }
   box(p,x,b+.033,z,.028,.028,.028,edge)
   part(p,new T.OctahedronGeometry(1),x,b+.069,z,.017,.048,.017,black)
  }
 }
}
