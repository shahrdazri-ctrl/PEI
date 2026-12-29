// Street View source: Lattice and doors of Performance Hall (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=xmmVfwMzJnUThq_89F8_yw&heading=47.9&pitch=2.29&fov=25.5
// Double glazed doors at 140 Weymouth. The upper light has diagonal
// bars, the two lower leaves have three separate panes apiece.
{
 const p=simmonsCentre()
 const white=0xeeeae1,al=0xc3c0b7,steel=0x696b6b,dark=0x302d2a
 const floor=4.487
 box(p,0,6.101,-1.111,2.149,3.332,.132,0x111116)
 recordParcel(p,0,-1.01,2.119,.177)
 // Ceiling, reveals and the return at the base of each jamb.
 box(p,0,7.717,-.348,2.162,.104,1.406,0xd2c3ab,'cement')
 for(let s of [-1,1]){
  const x=s*.992
  box(p,x,6.061,-.574,.153,3.239,.989,0xd9cab3,'cement')
  recordParcel(p,x,-.55,.154,1.012,false,2)
  for(let j=1;j<7;j++)box(p,x-.076*s,4.716+j*.396,-.576,.011,.012,1.002,0xa09280)
  box(p,s*.865,6.051,-.978,.148,3.173,.137,white)
  box(p,s*.806,6.051,-.892,.056,3.173,.045,al)
 }
 // A small light can be seen through the lattice. The glazing
 // stays in the reflection pass. The lattice is clipped at the frame.
 part(p,plane,0,7.226,-1.034,1.564,.788,1,0x19171a,'displayGlass')
 for(const y of [6.842,7.616])box(p,0,y,-.962,1.657,.089,.143,white)
 for(let d of [-1,1])for(let j=-2;j<=2;j++){
  const y=7.213+j*.344,k=.57*d
  const a=(6.882-y)/k,b=(7.57-y)/k,l=Math.max(-.788,Math.min(a,b)),r=Math.min(.788,Math.max(a,b))
  if(l<r)beam(p,[l,y+k*l,-.958+d*.013],[r,y+k*r,-.958+d*.013],.013,0xb1a592)
 }
 post(p,0,7.013,-1.019,.105,.058,0xffcd8c,'lamp')
 luminaire(p,0,6.993,-.748)
 for(const s of [-1,1]){
  const x=s*.397
  part(p,plane,x,5.632,-1.026,.771,2.268,1,0x15202a,'displayGlass')
  for(const u of [.056,.751])box(p,s*u,5.638,-.946,.094,2.289,.115,white)
  for(const [y,h] of [[4.601,.206],[5.352,.218],[6.219,.111],[6.691,.184]])
   box(p,x,y,-.944,.722,h,.108,white)
  for(const [a,b] of [[4.704,5.249],[5.461,6.164],[6.275,6.599]]){
   const w=.591
   for(const v of [-1,1])box(p,x+v*w/2,(a+b)/2,-.972,.023,b-a,.097,al)
   for(const y of [a,b])box(p,x,y,-.974,w,.029,.101,al)
  }
  for(const y of [4.804,5.647,6.49])post(p,s*.799,y,-.876,.019,.134,steel)
  // Hand grips stand proud of two dark circular escutcheons.
  for(const y of [5.304,5.606]){
   post(p,s*.095,y,-.878,.043,.032,dark).rotation.x=pi/2
   beam(p,[s*.095,y,-.868],[s*.095,y,-.774],.016,steel)
  }
  post(p,s*.095,5.455,-.774,.017,.314,steel)
  post(p,s*.16,5.966,-.996,.092,.024,0x485653).rotation.x=pi/2
  part(p,new T.TorusGeometry(.075,.009,5,17),s*.16,5.966,-.979,1,1,1,0xbdb3a1)
 }
 box(p,0,5.655,-.91,.022,2.311,.098,iron)
 box(p,0,4.494,-.876,1.893,.037,.237,al)
 // Notice behind left glass. The print on it isn't legible.
 box(p,-.418,5.599,-.988,.291,.288,.012,0xc8c2b3)
 for(let j=0;j<4;j++)box(p,-.418,5.671-j*.039,-.98,.204,.011,.005,0x978d7f)
 // The same two nosings feed the floor sample and the slab geometry.
 const steps=[[1.661,floor],[2.024,4.33]]
 let z=-1.098
 for(let [end,y] of steps){
  const mid=(z+end)/2,w=3.747
  box(p,0,y-.37,mid,w,.681,end-z,0x9a8975,'cement')
  box(p,0,y-.045,mid+.006,w+.024,.089,end-z+.018,0xb8ac9d,'cement')
  box(p,0,y-.022,end+.013,w+.031,.036,.037,0xc6bcb0,'cement')
  for(let x of [-1.48,-.734,0,.734,1.48])box(p,x,y+.001,mid,.009,.003,end-z,0x8e8276)
  z=end
 }
 // A brick pier with a square coping bounds each side of the steps.
 for(let s of [-1,1]){
  const x=s*1.994
  box(p,x,4.497,1.898,.374,.863,.394,simmonsBrick,'faceBrick')
  box(p,x,4.898,1.898,.427,.088,.447,0xb7a793,'cement')
  box(p,x,4.963,1.898,.495,.074,.505,0xccc1b2,'cement')
  recordParcel(p,x,1.898,.414,.426,false,2)
 }
 // Three small returns with the pipe bent over at each end.
 for(let s of [-1,0,1]){
  const u=s*1.663
  const profile=[[1.311,5.335],[1.337,5.403],[1.391,5.428],[1.624,5.428],
   [1.718,5.394],[2.067,5.126],[2.088,5.074]]
  for(let j=1;j<profile.length;j++){
   const [a,b]=profile[j-1],[c,d]=profile[j]
   beam(p,[u,b,a],[u,d,c],.024,steel)
  }
  for(let [a,b,h] of [[1.312,5.361,floor],[2.088,5.081,4.135]]){
   post(p,u,(b+h)/2,a,.023,b-h+.02,steel)
   post(p,u,h+.023,a,.071,.053,0x555456)
  }
  recordParcel(p,u,1.703,.054,.828,false,2)
 }
 const [X,Z]=axis(p,0,0),m=p.matrixWorld.elements
 const datum=terrain.floor('simmonsEntry.js')+1.2
 banks.push({X,Z,ca:m[0],sa:-m[2],x1:-1.874,x2:1.874,z1:-1.097,z2:2.024,
  sample:(x,z)=>[steps.find(row=>z<=row[0])[1]+datum-terrain.at(...axis(p,x,z))]})
}
{
 // The side walk falls away below the right pair of windows, then
 // turns diagonally to meet the wide path in front of the steps.
 // The sign hides the outer corner in the two clearest views.
 const p=simmonsCentre()
 const [X,Z]=axis(p,0,0),m=p.matrixWorld.elements
 const datum=terrain.floor('simmonsEntry.js')+1.2
 function slab(x1,x2,z1,z2,low,high,n){
  const grade=(x,z)=>low+(high-low)*(x-x1)/(x2-x1)
  const at=(x,z)=>[x,grade(x,z),z]
  for(let j=0;j<n;j++){
   const a=x1+j*(x2-x1)/n,b=a+(x2-x1)/n
   const A=at(a,z1),B=at(a,z2),C=at(b,z2),D=at(b,z1)
   face(p,[A,B,C,D],j%2?0xc1b4a2:0xcbbda9,'cement')
   face(p,[B,[a,3.865,z2],[b,3.865,z2],C],0x918370,'cement')
   beam(p,A,B,.007,0x948473)
  }
  face(p,[at(x2,z1),at(x2,z2),[x2,3.903,z2],[x2,3.903,z1]],0x9d8d7b,'cement')
  banks.push({X,Z,ca:m[0],sa:-m[2],x1,x2,z1,z2,
   sample:(x,z)=>[grade(x,z)+datum-terrain.at(...axis(p,x,z))]})
 }
 slab(1.8735,2.321,.101,1.622,4.487,4.487,1)
 slab(2.321,5.436,.102,1.619,4.487,4.279,4)
 slab(5.436,6.788,.102,1.619,4.279,4.279,1)
 // Turn across the lawn on a shallower fall. The short triangle
 // alongside this strip stays open between the two bits of paving.
 const start=[1.628,3.31],end=[6.102,1.613]
 const dx=end[0]-start[0],dz=end[1]-start[1],k=Math.hypot(dx,dz)
 const q=group(start[0],0,start[1],-Math.atan2(dz,dx),p)
 const y=x=>4.145+.136*x/k
 for(let i=0;i<6;i++){
  const l=i*k/6,r=l+k/6
  face(q,[[l,y(l),-.608],[l,y(l),.608],[r,y(r),.608],[r,y(r),-.608]],0xd2c5b7,'cement')
  beam(q,[l,y(l),-.608],[l,y(l),.608],.006,0x837464)
  for(let s of [-.608,.608])face(q,[[l,y(l),s],[r,y(r),s],[r,3.96,s],[l,3.96,s]],0x90816b,'cement')
 }
 for(let x of [0,k])
  face(q,[[x,y(x),-.608],[x,y(x),.608],[x,3.96,.608],[x,3.96,-.608]],0x958972,'cement')
 const origin=axis(q,0,0),t=q.matrixWorld.elements
 banks.push({X:origin[0],Z:origin[1],ca:t[0],sa:-t[2],x1:0,x2:k,z1:-.608,z2:.608,
  sample:(x,z)=>[y(x)+datum-terrain.at(...axis(q,x,z))]})
}
