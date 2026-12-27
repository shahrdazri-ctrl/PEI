// Local +Z is the nose. All widths are half widths. Surface tags are used for
// paint, glass, chrome, lenses and dark rubber within a single draw.
function modelCar(kind,detail=true){
 const [L,B,R,W,S,H,back,bow,rear,hood]=designs[kind]
 const cabrio=kind===9,canvas=0xb8ab94,jeep=kind===6,fastback=kind===7,ute=kind===8
 const truck=kind===2,van=kind===4||kind===5,boxy=truck||van||jeep||ute,sedan=kind===0,cargo=kind===5
 const D=L*.5,half=W*.5,edge=R+.057
 const rim=0xacafb3,graphite=0x1d2125,rubber=0x202022,black=0x101317,pale=0xf8fcff,red=0xb11921
 const position=[],normal=[],color=[],material=[],index=[]
 let axle=0
 const clr=new T.Color()
 const side=s=>[s,0,0],up=[0,1,0],front=s=>[0,0,s],interp=(a,b,f)=>a+(b-a)*f
 const smooth=x=>{x=Math.max(0,Math.min(x,1));return x*x*(3-2*x)}
 function append(q,n,c,m){
  position.push(q.x,q.y,q.z);normal.push(n.x,n.y,n.z)
  clr.set(c);color.push(clr.r,clr.g,clr.b)
  material.push(m,axle)
 }
 function grid(nx,ny,pos,ref,c,m=0){
  const first=position.length/3,rows=[]
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)rows.push(v(...pos(i/nx,j/ny)))
  let sign
  const cell=(i,j)=>rows[Math.max(0,Math.min(j,ny))*(nx+1)+Math.max(0,Math.min(i,nx))]
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
   let k=first+j*(nx+1)+i,u=cell(i,j)
   const a=cell(i+1,j).clone().sub(cell(i-1,j)),b=cell(i,j+1).clone().sub(cell(i,j-1))
   let n=a.cross(b).normalize()
   let f=typeof ref==='function'?ref(i/nx,j/ny):ref
   if(f){
    const expected=v(...f)
    if(!n.lengthSq())n.copy(expected)
    if(n.dot(expected)<0){n.negate();sign=-1}else sign=1
   }else sign=1
   append(u,n,c,m)
   if(i*j){
    let l=k-nx-1
    if(sign>0)index.push(l-1,l,k,l-1,k,k-1)
    else index.push(l-1,k,l,l-1,k-1,k)
   }
  }
 }
 function slab(x,y,z,w,h,d,c,m=0,rot=0,tilt=0){
  const start=position.length/3,rotor=new T.Euler(tilt,rot,0,'YXZ')
  for(let j=0;j<24;j++){
   let pt=v().fromBufferAttribute(cube.attributes.position,j)
   pt.multiply(v(w,h,d)).applyEuler(rotor).add(v(x,y,z))
   append(pt,v().fromBufferAttribute(cube.attributes.normal,j).applyEuler(rotor),c,m)
  }
  for(let id of cube.index.array)index.push(start+id)
 }
 function tube(points,radius,c,m=0,n=5){
  let first=position.length/3,pts=points.map(p=>v(...p)),axis=v(0,1,0)
  for(let i=0;i<pts.length;i++){
   const tangent=pts[Math.min(pts.length-1,i+1)].clone().sub(pts[Math.max(0,i-1)]).normalize()
   if(Math.abs(tangent.dot(axis))>.98)axis=v(0,0,1)
   let e=tangent.clone().cross(axis).normalize()
   axis=e.clone().cross(tangent).normalize()
   for(let a=0;a<n;a++){
    let normal=axis.clone().multiplyScalar(Math.cos(a*tau/n)).addScaledVector(e,Math.sin(a*tau/n))
    append(pts[i].clone().addScaledVector(normal,radius),normal,c,m)
    let k=first+i*n+a,l=first+i*n+(a+1)%n
    if(i)index.push(k-n,l-n,k,k,l-n,l)
   }
  }
 }
 function ellipse(x,y,z,w,h,d,c,m=0,n=8,rings=4){
  grid(n,rings,(a,b)=>[x+w*Math.cos(a*tau)*Math.sin(pi*b),y+h*Math.cos(pi*b),z+d*Math.sin(a*tau)*Math.sin(pi*b)],(a,b)=>[Math.cos(a*tau)*Math.sin(pi*b),Math.cos(pi*b),Math.sin(a*tau)*Math.sin(pi*b)],c,m)
 }
 const rail=q=>S-.031*q/D-(truck||jeep||ute?.012:.137)*smooth((q-bow)/(D-bow))-.034*smooth((-q-D+.44)/.44)
 const X=q=>B-.017*(q/D)**2-(cabrio?.221:boxy?.11:.17)*smooth((Math.abs(q)-D+.36)/.36)
 const corner=x=>(cabrio?.172:boxy?.049:.098)*x*x
 const base=R*(boxy?.67:.553)
 const arch=q=>{
  const d=Math.abs(Math.abs(q)-half)
  return d<edge?R+Math.sqrt(edge*edge-d*d):base
 }
 const extent=(q,y)=>{
  let factor=Math.max(0,Math.min(1,(y-base)/(rail(q)-base)))
  let flare=Math.max(0,1-Math.abs(Math.abs(q)-half)*1.66)
  return X(q)-.040+.048*Math.sin(pi*factor*.89)+flare*(cabrio?.059:.032)-.032*smooth((factor-.87)/.13)
 }
 let qs=[-D,-D+.09,-D+.221]
 for(let a of [-half,half]){
  qs.push(a-edge-.097,a-edge-.001)
  let count=detail?20:7
  for(let k=0;k<=count;k++)qs.push(a+edge*.99996*Math.cos(pi*(1-k/count)))
  qs.push(a+edge+.001,a+edge+.097)
  if(a<0)qs.push(-.61,0,.46)
 }
 qs.push(D-.22,D-.091,D)
 qs.sort((a,b)=>a-b)
 const qAt=u=>qs[Math.round(u*(qs.length-1))]
 for(let s of [-1,1]){
  grid(qs.length-1,detail?9:3,(u,t)=>{
   let q=qAt(u),h=interp(arch(q),rail(q),t)
   return [s*extent(q,h),h,q]
  },side(s),white,1)
  grid(qs.length-1,1,(u,t)=>{
   let q=qAt(u),h=arch(q)
   return [s*(extent(q,h)-t*.207),h-t*.036,q]
  },[0,-1,0],rubber)
  for(let a of [-half,half]){
   let path=[[s*(B+.006),base,a-edge]]
   for(let k=0;k<=(detail?20:8);k++){
    let ang=pi*k/(detail?20:8),q=a-edge*Math.cos(ang),h=R+edge*Math.sin(ang)
    path.push([s*(extent(q,h)+.006),h,q])
   }
   path.push([s*(B+.006),base,a+edge])
   if(detail)tube(path,boxy?.031:.019,kind===1||van?graphite:white,kind===1||van?0:1)
   if(detail)grid(16,1,(u,t)=>{
    let q=a-(edge+.005)*Math.cos(pi*u),h=R+(edge+.005)*Math.sin(pi*u)
    return [s*(extent(q,h)-.28*t),h,q]
   },[0,-1,0],black)
  }
  slab(s*(B-.046),base+.033,0,.093,.111,W-2*edge,boxy?graphite:white,boxy?0:1)
  if(truck)slab(s*(B+.012),base-.04,.077,.174,.071,W-2*edge-.167,graphite)
  if(detail){
   let q1=-half+edge+.028,q2=half-edge-.028
   tube([[s*B,base+.125,q1],[s*(B+.007),base+.148,.05],[s*B,base+.109,q2]],.012,kind===1?rim:0xbfc1c5,kind===1?3:1)
   // Door cuts follow the fender, beltline and rocker.
   for(let [q0,qEnd] of cabrio?[[-.681,q1+.116],[bow-.186,q2-.086]]:[[Math.max(back+.089,-1.461),q1+.082],[(bow+back)*.47+.087,(bow+back)*.45+.071],[bow-.08,q2-.021]]){
    const cut=[]
    for(let j=0;j<=12;j++){
     let t=j/12,q=interp(q0,qEnd,smooth(t*1.27))
     let h=Math.max(arch(q)+.01,interp(rail(q),base+.119,t))
     cut.push([s*(extent(q,h)+.003),h,q])
    }
    tube(cut,.0077,0x292c30,0,4)
   }
   for(let q of cabrio?[-.477]:[Math.max(back+.423,-1.09),(bow+back)*.45+.287]){
    let h=rail(q)-.167
    ellipse(s*(extent(q,h)+.004),h,q,.019,.048,.12,0x34383a)
    ellipse(s*(extent(q,h)+.024),h+.01,q,.029,.026,.099,0xe9eaea,3)
   }
  }
 }
 slab(0,base+.019,0,1.63*B,.113,L*.94,black)
 for(let s of [-1,1]){
  let q=s*D,y=rail(q)
  // Rolled bumper skin, rear deck and bonnet with stamped outer creases.
  grid(detail?18:6,detail?6:2,(u,t)=>{
   const k=u*2-1,h=interp(base+.021,y,t)
   return [k*extent(q,h),h,s*(D+corner(1)-corner(k)+.012*Math.sin(t*pi))]
  },front(s),white,1)
  if(!(truck&&s===-1)){
   grid(detail?18:6,detail?11:3,(u,t)=>{
    let k=2*u-1,q=interp(s*D,s<0?back+.14:bow-.105,t)
    let y=rail(q),crease=Math.max(0,1-Math.abs(Math.abs(k)-.73)*14)
    return [k*extent(q,y),y+.057*(1-k*k)+.009*crease,q+s*(corner(1)-corner(k))*(1-t)]
   },up,white,1)
  }
  const nose=s===1
  let g=boxy?.63:.449,h=truck?.459:van?.326:kind===1?.279:.193
  if(nose&&!fastback&&!jeep&&!ute){
   grid(9,2,(u,t)=>{let f=2*u-1
    return [f*(g-.06+.063*t),y-h-.072+t*h-.024*f*f,s*(D+.027+corner(1)-corner(f*g/B))]
   },front(s),0x15181a)
   if(detail)for(let k=0;k<(truck?5:3);k++){
    let yy=y-.101-k*h/(truck?5:3)
    let ww=g-.008*k
    tube([[-ww,yy-.026,D+.042+corner(1)-corner(ww/B)],[0,yy,D+.049+corner(1)],[ww,yy-.026,D+.042+corner(1)-corner(ww/B)]],truck?.021:.011,k===0?rim:0x797c80,k===0?3:0)
   }
   if(detail)ellipse(0,y-h*.43-.066,D+corner(1)+.057,.068,.046,.027,0xcdd4da,3)
  }
  if(nose&&jeep){
   slab(0,.866,D+.062,1.485,.56,.043,white,1)
   slab(0,.465,D+.118,1.903,.233,.211,0x2a2c2d)
   for(let j=-3;j<=3;j++){
    const pos=j*.128
    ellipse(pos,.875,D+.084,.048,.217,.023,black,0,8,5)
    slab(pos,.871,D+.097,.07,.286,.019,0x1b1d1e)
    if(detail)for(let k=-2;k<=2;k++)slab(pos,.879+k*.052,D+.111,.058,.008,.011,0x393938)
   }
   for(let s of [-1,1]){
    ellipse(.607*s,.951,D+.096,.122,.122,.046,0x363633,0,12,6)
    ellipse(.607*s,.951,D+.109,.096,.096,.064,0xbfbdba,4,16,10)
    ellipse(.592*s,.472,D+.225,.081,.077,.039,0x868687,3)
    for(let a of [-half,half]){
     const fender=[]
     for(let j=0;j<=14;j++)fender.push([s*(B+.027),R+(.119+R)*Math.sin(pi*j/14),a+(.095+R)*Math.cos(pi*j/14)])
     tube(fender,.068,0x303034,0,6)
    }
   }
  }
  if(nose&&ute){
   slab(0,.835,D+.061,1.461,.422,.042,0x302f32)
   for(let j=-2;j<=2;j++)slab(0,.83+j*.077,D+.091,1.239,.019,.037,0x606168,3)
   slab(0,1.096,D+.063,1.583,.034,.068,0xaba9a9,4)
   for(let j=-2;j<=2;j++)slab(.125*j,1.03,D+.109,.047,.057,.018,0xcfcdc5,3)
  }
  const regY=nose?base+.212:jeep?.456:y-.288
  if(nose&&jeep)slab(0,regY,D+.231,.347,.153,.024,0xecebdd)
  slab(0,regY,s*(D+corner(1)+.059),.369,.175,.043,black)
  slab(0,regY,s*(D+corner(1)+.083),.337,.151,.027,0xd6dad7)
  if(detail){
   for(let k of [-2,-1,0,1,2])slab(k*.038,regY,s*(D+corner(1)+.099),.019,.052,.005,0x919491)
   for(let k of [-1,1]){
    slab(k*.124,regY+.051,s*(D+corner(1)+.102),.013,.013,.009,iron)

   }
  }
  for(let k of [-1,1]){
   // Clear headlight lenses curve back along each wing.
   if(cabrio){
    let at=s*(D+.111)
    ellipse(k*.554,y-.144,at,.137,.129,.069,graphite,0,14,7)
    ellipse(k*.554,y-.144,at+s*.023,.123,.114,.068,nose?0xc4d4e3:0xb52215,4,14,7)
    ellipse(k*.551,y-.138,at+s*.069,.071,.055,.032,nose?0xe4ecec:0xf7a592,nose?3:4)
    if(!nose)slab(k*.441,.366,-D-.183,.094,.028,.025,0x90201b,4)
    continue
   }
   if(jeep){
    if(!nose)slab(k*.716,.862,-D-.032,.198,.303,.079,red,4)
    continue
   }
   let a=truck?.521:fastback?.484:ute?.596:nose?.431:.413,dy=truck?.255:fastback?.084:ute?.136:nose?.119:.146
   let lens=(u,t,off=0)=>{
    let f=Math.min(1,u*1.57),z=Math.max(0,(u-.56)/.44)
    let x=interp(a,B-.07,f),y2=y-.064-(1-t)*dy*(.87+.13*Math.sin(u*pi))+.049*u
    let q=s*(D+.033+corner(1)-corner(x/B)-z*.273+off)
    if(z>0)x=interp(B-.103,B+.004,Math.sqrt(z))
    if(!nose&&truck){x=interp(B-.246,B-.106,f);y2=y-.097-(1-t)*.496;q=s*(D+.039-z*.112)}
    return [k*x,y2,q]
   }
   grid(detail?9:4,2,(u,t)=>lens(u,t),front(s),nose?0x97a4ad:red,4)
   if(detail){
    for(let f of [0,1])tube(Array.from({length:10},(_,i)=>lens(i/9,f,.003)),.011,graphite,0,4)
    for(let pos of [.19,.44]){
     let [x,h,z]=lens(pos,.48,.014)
     if(nose)ellipse(x,h,z,.049,Math.min(.057,dy*.316),.019,0xc5d3d9,3)
    }
    grid(8,1,(u,t)=>lens(.92*u,.648+t*.19,.012),front(s),nose?pale:0xfa4330,4)
    grid(4,1,(u,t)=>lens(.114+.35*u,.099+t*.176,.013),front(s),nose?0xeaddc2:0xe9ded7,3)
   }
  }
  if(!nose){
   if(detail){
    tube([[-.56,y-.064,-D-.056],[0,y-.036,-D-corner(1)-.026],[.56,y-.064,-D-.056]],.016,rim,3)
    slab(0,y-.091,-D-corner(1)-.019,.129,.049,.059,truck?graphite:rim,truck?0:3)
    for(let i of [-1,1])slab(.635*i,base+.139,-D-.021,.233,.044,.041,red,4)
   }
  }
  if(detail&&!jeep){
    // INCLUDE trim
  }else slab(0,base+.029,q+s*.018,1.51*B,.113,.087,graphite)
 }
 if(jeep){
  for(let s of [-1,1]){
   slab(s*.959,.261,.039,.198,.078,1.816,0x353432)
   for(let a of [-.697,.22])for(let h of [.551,1.07])slab((B+.006)*s,h,a,.046,.064,.137,0x514f50)
   slab(.804*s,1.748,-.756,.074,.391,2.907,0x282a2d)
   slab(.659*s,1.962,-.776,.074,.055,2.694,0x232324)
  }
  grid(detail?26:14,6,(u,t)=>{
   const rr=R*(.727+.271*Math.cos(t*tau))
   return [rr*Math.cos(u*tau),1.019+rr*Math.sin(u*tau),-D-.154-.134*Math.sin(t*tau)]
  },(u,t)=>[Math.cos(u*tau)*Math.cos(t*tau),Math.sin(u*tau)*Math.cos(t*tau),-Math.sin(t*tau)],rubber,0)
  ellipse(0,1.018,-D-.192,.291,.291,.104,0x474644,3)
 }
 if(fastback){
  slab(0,.928,-D-.102,1.502,.036,.043,red,4)
  slab(0,1.064,-D-.016,1.611,.048,.163,black)
 }
 // INCLUDE glazingCar
 // INCLUDE rollingStock
 const g=new T.BufferGeometry()
 for(let [name,a,k] of [['position',position,3],['normal',normal,3],['color',color,3],['finish',material,2]])g.setAttribute(name,new T.Float32BufferAttribute(a,k))
 g.setIndex(index);g.computeBoundingSphere()
 return g
}
