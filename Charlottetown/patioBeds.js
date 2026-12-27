// Street View source: Garden with lattice (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=aU3Jhmgam2GrKcF9yMDGSg&heading=335&pitch=0&fov=100
// Garden detail is generated in clumps. Ground, leaves, flowering stems and
// arching grasses share the same irregular border. The fine blades cull early.
{
 let original=seed
 seed=34581
 const P=[],C=[],out=new T.Color()
 const push=(a,b,c,col,l=1,bias=.54)=>{
  const tint=out.set(col)
  for(let [q,t] of [[a,bias],[b,.784],[c,1.041]]){
   P.push(q[0]-11,q[1],93-q[2])
   C.push(tint.r*l*t,tint.g*l*t,tint.b*l*t)
  }
 }
 function petal(x,y,s,w,h,angle,c,lum){
  const u=Math.cos(angle),v=Math.sin(angle)
  // Creased, arching blades. Narrow stems unfurl, then curl back toward the ground.
  const width=.14+.05*Math.cos(angle*1.7+h*8)
  const pt=(t,k)=>{
   const a=Math.sin(pi*t),m=Math.sin(pi*Math.pow(t,1.31))
   const l=w*(t*.927-.082*a),off=w*(width*k*Math.pow(Math.max(0,m),.74)+.043*a*Math.cos(angle))
   const bend=t*(2.674-1.972*t)+.093*a
   const edge=h*a*(.111*Math.abs(k)-.086*k*Math.sin(angle))
   return [x+l*u-off*v,y+h*bend-edge,s+l*v+off*u]
  }
  let cur=pt(0,0),left=cur,right=cur
  for(let f of [.226,.45,.69,.851,1]){
   let a=pt(f,0),b=pt(f,1),d=pt(f,-1),light=lum*(.749+.521*f)
   if(f>.226){push(left,cur,b,c,light,.76);push(cur,right,d,c,light*.795,.92)}
   if(f<1){push(b,cur,a,c,light*1.119,.818);push(cur,d,a,c,light*.898,.891)}
   cur=a;left=b;right=d
  }
 }
 function hosta(x,s,y,w,h,col,mixCol,qty=19){
  for(let k=0;k<qty;k++){
   let t=(k+.5)/qty
   const d=.335+.71*t
   const c=k%3?col:mixCol
   petal(x+range(-.044,.044),y+range(-.008,.045),s+range(-.033,.031),w*d*range(.735,1.11),h*(1.491-d*.79)*range(.784,1.254),k*2.4,c,range(.767,1.244))
  }
 }
 function plume(x,s,y,w,h,tones,qty=142){
  for(let i=0;i<qty;i++){
   let a=i*2.39996,q=r()
   let dx=Math.sin(a),dz=Math.cos(a)
   let len=w*range(.44,1.143)*Math.sqrt(q)
   let width=range(.006,.019)
   let height=h*range(.614,1.246)*(1-.298*q)
   let lean=range(-.069,.079),c=pick(tones)
   const pt=(t,u)=>[x+(len*t*t+lean*t)*dx-u*dz,y+height*t*(2.283-1.48*t),s+(len*t*t+lean*t)*dz+u*dx]
   let A=pt(0,width),B=pt(0,-width),D=pt(.578,width*.671),E=pt(.578,-width*.671),F=pt(1,0)
   push(A,B,D,c,.76)
   push(B,E,D,c,.779)
   push(D,E,F,c,1.185)
  }
 }
 function bloom(x,s,y,h,radius,col,n=23){
  for(let j=0;j<n;j++){
    let a=j*2.39996,t1=Math.sqrt(r()),t2=radius*t1
    let px=x+Math.sin(a)*t2,ps=s+Math.cos(a)*t2
    let py=y+h*(1.253-.416*t1)*range(.67,1.171)
    let c=pick(col)
    const upper=[px,py,ps],wp=range(.024,.063)*Math.min(1.47,h+.48)
    push([x-.009,y,s],[x+.014,y,s+.011],upper,0x47611f,.87)
    for(let j=0;j<6;j++){
     let u=j*1.047
     push([px,py+.001,ps],[px+Math.sin(u)*wp,py+wp*.287,ps+Math.cos(u)*wp],[px+Math.sin(u+.741)*wp,py+.002,ps+Math.cos(u+.741)*wp],c,2.876,.744)
    }
    push([px-wp*.35,py+.004,ps],[px+.41*wp,py+.013,ps+wp*.41],[px,py+.019,ps-wp*.51],0x733914,1.423)
  }
 }
 function level(x,s){
  return .047+.158*Math.sin((x-8)*.68)*Math.sin(pi*(s-84.459)/10.22)+.118*softstep(11.435,14.776,x)
 }
 const soil=[0xa89181,0xa68c7d,0xa99184,0xa68d7f,0xa68e79]
 for(let k=0;k<21;k++)for(let i=0;i<14;i++){
  let s=84.459+.492*k,x=8.55+.433*i
  let q=(u,t)=>[x+u,level(x+u,s+t),-s-t]
  face(root,[q(0,0),q(.434,0),q(.434,.495),q(0,.495)],pick(soil),'lot')
 }
 for(let k=0;k<=17;k++){
  const s=84.571+.574*k,x=8.558+.114*Math.cos(k*2.4)
  let q=box(root,x,.067,-s,.128,.101,.478,pick([0x805846,0x94654e,0xb18875,0x927059]))
  q.rotation.y=.038*Math.cos(k*2.71)
 }
 for(let [x,s,size] of [[8.99,86.161,.4],[9.124,87.751,.482],[8.876,89.493,.493],[9.53,91.183,.356],[8.908,92.117,.53],[9.677,93.521,.49],[10.663,90.868,.484],[10.334,87.629,.43],[11.548,93.896,.71],[11.615,86.726,.403]]){
  plume(x,s,level(x,s),size*1.11,size*1.487,[0xa28539,0x866e2c,0xb59454,0xc39854,0xa56935,0x67702c,0x857a35])
  shade(root,x,-s,size*2.53,size*2.34)
 }
 for(let k=0;k<6;k++){
  const x=8.859+k*.78,s=84.884+.53*Math.cos(k*2.401)
  hosta(x,s,Math.max(0,level(x,s)),.478,.435,0x9fa841,0xdbbd4b,37)
  rosette(x,.212,-s,.485,.276,.401,0x989030,9,2)
  shade(root,x,-s,1.427,1.314)
 }
 for(let j=0;j<154;j++){
  const x=range(8.711,14.471),s=range(84.659,94.615)
  if(Math.abs(x-12.036)<.805&&Math.abs(s-90.141)<.621)continue
  let w=range(.084,.435),h=range(.097,.318)+.086*Math.sin((x-8.77)*.788)
  let col=pick([0x547125,0x839225,0x858539,0x91933c,0x527026,0x688137,0x5b6b37,0x805c2a,0x7a992a,0x95a640])
  let y=level(x,s)
  if(j%3!==1)hosta(x,s,y,w,h,col,0x4a6523,14)
  if(j%3===0)plume(x,s,y,w*.744,h,[0x716627,0x6d8739,0x4f6719],24)
  rosette(x,y+h*.536,-s,w,h*.551,w,col,8,2)
  if(j%2===1)shade(root,x,-s,2.06*w,2.15*w)
 }
 const red=[0xefa526,0xffdc54,0xff9e2e,0xffb129,0xd48123,0xee702e]
 for(let [x,s,w,h] of [[12.341,87.495,.754,.633],[12.763,88.664,.664,.767],[11.917,86.732,.832,.689],[11.417,92.727,.873,.558],[10.721,93.879,.464,.392],[13.652,89.551,.438,.766],[9.457,87.96,.311,.306],[10.996,85.316,.443,.425]]){
  rosette(x,h*.583,-s,w,h*.62,w,0x566021,23,2)
  hosta(x,s,.162,w*.879,h*.82,0x677025,0x814722)
  bloom(x,s,level(x,s),h*1.213,w,red,98)
 }
 for(let k=0;k<25;k++){
   let x=range(8.672,14.268),s=range(85.197,94.609),y=level(x,s)
   bloom(x,s,y,.231,.188,k%2?[0xf0d39b,0xddc273]:[0xd2a0b4,0xa7658e],9)
 }
 for(let j=0;j<22;j++){
  let s=range(90.648,91.571),x=range(11.952,13.601)
  rosette(x,.403,-s,.401,.339,.393,0xc3bd5d,8,2)
 }
 for(let j=0;j<7;j++){
  let x=17.94+.814*j,s=95.161+.339*Math.sin(j*2.407)
  rosette(x,.767,-s,.751,.719,.834,0x4d6a24,36,2)
  bloom(x,s,.049,1.653,.748,[0xfae656,0xedac2e,0xecd547,0xffdc2c],102)
 }
 for(let [x,s,w,h,c] of [[14.341,85.913,1.28,2.723,0x314023],[14.325,92.833,1.13,1.192,0x28381b],[15.372,84.631,.882,1.654,0x453734],[17.488,84.943,1.173,1.72,0x562d29],[19.114,84.411,1.097,1.636,0x442831],[19.83,83.527,.786,1.161,0x596628],[10.138,112.912,1.283,2.836,0x514b27],[8.709,109.446,.618,.612,0x58331c],[8.708,109.937,.735,.663,0x5d492c],[25.321,98.675,1.126,1.442,0xb3ac44],[12.985,77.647,.581,1.415,0x424a22]])bush(x,s,w,h,c)
 // The large foreground hydrangea and its fading orange and rose-coloured heads.
 for(let k=0;k<4;k++){
  let x=9.437+k*.796,s=58.466+.21*Math.sin(k*4.111)
  bush(x,s,1.281,1.431,0x596623)
  for(let j=0;j<42;j++){
   let t=j*2.4,d=.8*Math.sqrt(r()),a=x+Math.sin(t)*d,b=s+Math.cos(t)*d
   let y=.667+.79*Math.sqrt(1-d*d)+.142*r()
   spray(a,y,-b,.179,.13,.208,pick([0xb47758,0x8e6f30,0x697b2a,0x939745,0x748335]))
  }
 }
 // Coloured mulch, stones and a carpet of short bedraggled ground cover.
 for(let j=0;j<1475;j++){
   let x=range(8.68,14.65),s=range(84.512,94.653)
   let y=level(x,s),w=range(.007,.066),t=range(.77,1.447)
   let c=pick([0x57483d,0x684f43,0x756559,0x3b382e,0x7f7261,0x535334])
   push([x-w,y+.016,s+.73*w],[x+w,y+.008,s+.56*w],[x,y+.027,s-w],c,t)
 }
 // Four clumps of tall grass by the apartment foundation and the hanging foliage
 // where each porch lands. This is emitted in a separate, near-only mesh.
 function finishBed(x,s){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(P,3))
  g.setAttribute('fields',new T.Float32BufferAttribute(C,3))
  g.computeVertexNormals()
  part(root,g,x,0,-s,1,1,1,white,'tuft')
  P.length=0;C.length=0
 }
 finishBed(11,93)
 for(let j=0;j<6;j++){
  let x=2.648+range(-.267,.481),s=158.617+.494*j
  plume(x,s,.017,.618,.95,[0x7a702c,0x5e611c,0x817933,0xaa7848,0x978135,0x4a6516,0x536224],180)
 }
 for(let j=0;j<58;j++){
  let s=j>31?164.412+r()*7.14:150.216+r()*5.166
  let x=4.022+(160.104-s)*.179-range(.539,2.107)
  hosta(x,s,.025,range(.116,.312),range(.063,.183),0x43591a,0x3c541c,15)
 }
 finishBed(11,93)
 seed=original
}

// Several limbs of the old silver maple meet just at the ground beside the shed.
{
 const {woodPath,place}=trunk(6.02,-38.551)
 for(let j=0;j<6;j++){
  let angle=j*2.39992+.491,h=j%2?8.19:6.774
  const point=(t,d)=>v(6.02+d*Math.sin(angle+.097*t),t,-38.551+d*Math.cos(angle+.053*t))
  woodPath([point(-.121,.181),point(.259,.289),point(.812,.29),point(2.81,.412),point(4.119,.814),point(h*.773,1.41),point(h,2.22)],[.275,.253,.202,.157,.136,.078,.047],9)
  woodPath([point(1.106,.318),point(.097,.518),point(-.041,.892)],[.101,.15,.067])
  woodPath([point(2.84,.417),point(3.43,.728),point(4.27,1.135)],[.101,.073,.028])
 }
 place()
 for(let k=0;k<11;k++){
  const x=range(5.819,6.714),s=range(30.926,35.863)
  rosette(x,range(.134,.354),-s,.324,.526,.349,0x40551e,12,2)
 }
 for(let [x,s,h,w,c] of [[10.339,5.313,9.721,3.41,0x4c6329],[15.21,36.42,11.011,3.8,0x4c5a28],[18.453,40.423,6.212,2.071,0x344419],[23.116,52.711,9.58,3.853,0x40561e],[32.276,98.342,12.675,5.766,0x303e21],[27.351,86.757,11.864,4.776,0x7a4228]]){
  tree(x,s,h,w,c)
 }
 for(let j=0;j<6;j++)bush(13.612+j*.641,40.088,1.179,1.182+j*.206,0x455725)
 for(let j=0;j<8;j++)bush(28.554,76.491+j*1.304,1.643,2.831,0x314422)
 for(let j=0;j<9;j++)bush(34.295+j*.711,98.876,.998,1.453,0x384820)
 for(let j=0;j<7;j++)bush(11.297+j*.461,22.772,.656,1.287,0x515e2c)
 for(let j=0;j<6;j++)rosette(10.448,.311,-29.613+j*.225,.516,.634,.565,0x514f22,8,2)
 for(let i=0;i<8;i++)rosette(5.57,.257,-35.06+i*.28,.385,.364,.291,0x619034,7,2)
}
