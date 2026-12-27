// Local +Z is the nose. All widths are half widths. Surface tags are used for
// paint, glass, chrome, lenses and dark rubber within a single draw.
function modelCar(kind,detail=true){
 const [L,B,R,W,S,H,back,bow,rear,hood]=designs[kind]
 const electric=kind===10,cabrio=kind===9,canvas=0xb8ab94,jeep=kind===6,fastback=kind===7||electric,ute=kind===8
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
 const rail=q=>S-.031*q/D-(truck||jeep||ute?.012:electric?.204:.137)*smooth((q-bow)/(D-bow))-.034*smooth((-q-D+.44)/.44)
 const X=q=>{
  const t=Math.max(0,(Math.abs(q)-D+.394)/.394)
  return B-.017*(q/D)**2-(cabrio?.18:boxy?.088:.147)*(1-Math.sqrt(Math.max(0,1-t*t)))
 }
 const corner=x=>(electric?.126:cabrio?.172:boxy?.049:.098)*x*x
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
 let qs=[-D,-D+.023,-D+.09,-D+.221]
 for(let a of [-half,half]){
  qs.push(a-edge-.097,a-edge-.001)
  let count=detail?20:7
  for(let k=0;k<=count;k++)qs.push(a+edge*.99996*Math.cos(pi*(1-k/count)))
  qs.push(a+edge+.001,a+edge+.097)
  if(a<0)qs.push(-.61,0,.46)
 }
 qs.push(D-.22,D-.091,D-.023,D)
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
  if(truck||kind===1){
   const stepper=truck?B+.042:B-.012,ht=truck?base-.042:base+.027
   const span=W-2*edge-.136
   slab(s*stepper,ht,0,truck?.212:.142,.071,span,graphite)
   if(detail){
    for(const e of [-1,1]){
     const z=e*(span*.5-.017)
     tube([[s*(stepper+.063),ht,z],[s*(stepper+.031),ht+.006,z+e*.067],[s*(B-.118),ht+.017,z+e*.071]],.047,graphite,0,7)
     slab(s*stepper,ht+.036,e*.476,truck?.156:.084,.017,truck?.559:.426,0x26282b)
     if(truck)for(let j=-5;j<=5;j++)slab(s*stepper,ht+.048,e*.476+j*.045,.128,.006,.008,0x454845)
    }
    tube([[s*(stepper+.067),ht,span*.5],[s*(stepper+.067),ht,-span*.5]],truck?.041:.029,truck?0x202326:0x8a8d8f,truck?0:3,8)
   }
  }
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
    tube(cut,electric?.0041:.0077,electric?0x626260:0x292c30,0,4)
   }
   if(electric){
    for(const q of [-1.048,.018]){
     const y=rail(q)-.124,x=s*(extent(q,y)+.004)
     slab(x,y,q,.009,.023,.214,0x1a1d23,0,0,.035)
     slab(x+s*.001,y+.006,q-.073,.01,.032,.069,graphite)
    }
    // Dark triangular side repeater behind the front wheel.
    grid(5,2,(t,u)=>{
     const y=S-.236+.045*t+(u-.5)*.063*(t+.079),z=.86+.155*t+.034*(u-.5)
     return [s*(extent(z,y)+.007),y,z]
    },side(s),0x181b22,5)
   }else for(let q of cabrio?[-.477]:[Math.max(back+.423,-1.09),(bow+back)*.45+.287]){
    let h=rail(q)-.167
    ellipse(s*(extent(q,h)+.004),h,q,.019,.048,.12,0x34383a)
    const painted=kind===1||truck||kind===3
    ellipse(s*(extent(q,h)+.024),h+.01,q,.029,.026,.099,painted?white:0xe9eaea,painted?1:3)
   }
  }
 }
 slab(0,base+.019,0,1.63*B,.113,L*.94,black)
 for(let s of [-1,1]){
  let q=s*D,y=rail(q)
  const nose=s===1
  const deck=(k,t)=>{
   const z=interp(q,nose?bow-.105:back+.14,t),h=rail(z)
   const crease=Math.max(0,1-Math.abs(Math.abs(k)-.75)*12)
   return [k*extent(z,h),h+.057*(1-k*k)+.012*crease*Math.sin(pi*t),z+s*(corner(1)-corner(k))*(1-t)]
  }
  const endDepth=(k,h)=>D+corner(1)-corner(k)+
   (.012-.053*(1-smooth((h-base)/.29)))*(1-k**10)*Math.sin(pi*Math.min(1,Math.max(0,(h-base)/(y-base))))
  const skin=(k,t)=>{
   const h=interp(base,y,t)+.057*(1-k*k)*smooth(t)
   return [k*extent(q,h),h,s*endDepth(k,h)]
  }
  const panels=detail?16:6
  // A common crown across the front closes the hood and deck even at low detail.
  grid(panels,detail?8:3,(u,t)=>skin(u*2-1,t),front(s),white,1)
  if(!(truck&&s===-1)){
   grid(panels,detail?12:4,(u,t)=>deck(2*u-1,t),up,white,1)
   if(detail){
    tube(Array.from({length:panels+1},(_,i)=>deck(2*i/panels-1,0)),electric?.0034:.0068,electric?0x6f7377:graphite,0,4)
    for(const k of [-1,1]){
     tube(Array.from({length:11},(_,i)=>deck(k*(.814-.049*i/10),i/10)),.0049,0x414247,0,4)
    }
   }
  }
  let g=truck?.566:boxy?.59:kind===1?.441:.413,h=truck?.459:van?.326:kind===1?.279:.193
  if(nose&&!fastback&&!jeep&&!ute){
   const grille=(f,t,b=0)=>{
    const x=f*(g-(truck?.014:.068)*(1-t)-.034*Math.pow(Math.abs(2*t-1),6))
    const ht=y-h-.042+t*h-(truck?.012:.039)*f*f
    return [x,ht,endDepth(x/extent(q,ht),ht)+.016+b]
   }
   grid(detail?14:6,detail?8:3,(u,t)=>grille(2*u-1,t),front(s),0x111316)
   if(detail){
    for(const k of [-1,1]){
     tube(Array.from({length:9},(_,i)=>grille(k,i/8,.009)),truck?.024:.012,truck?0x303439:rim,truck?0:3)
    }
    for(const j of [0,1]){
     tube(Array.from({length:13},(_,i)=>grille(i/6-1,j,.009)),truck?.024:.012,truck?0x303439:rim,truck?0:3)
    }
    const ribs=truck?4:kind===1?2:3
    for(let k=0;k<ribs;k++){
     const t=1-(k+.72)/(ribs+.51)
     tube(Array.from({length:11},(_,i)=>grille(i*.2-1,t,.013)),truck?.029:kind===1?.018:.011,truck?0x35393b:rim,truck?0:3)
    }
    if(truck)for(let j=-8;j<=8;j++)tube([grille(j*.107,.05),grille(j*.107,.978)],.009,0x282a2c,0,4)
    ellipse(...grille(0,.537,.029),.083,.056,.026,truck?0x84888a:0xd4d5d6,3)
    ellipse(...grille(0,.537,.043),.069,.04,.016,truck?0x181e24:0x383f47)
   }
  }
  if(nose&&truck&&detail){
   tube([grilleCross(0),grilleCross(.5),grilleCross(1)],.041,graphite,0,6)
   function grilleCross(t){
    const ht=y-h-.043+h*t
    return [0,ht,endDepth(0,ht)+.043]
   }
   tube(Array.from({length:13},(_,i)=>{const f=i/6-1;return [.55*f,y-h*.5-.057,endDepth(f*.67,y-.246)+.048]}),.036,0x22262a,0,6)
   ellipse(0,y-h*.481-.055,D+corner(1)+.085,.079,.081,.018,0xb4b7bc,3)
   ellipse(0,y-h*.481-.055,D+corner(1)+.091,.056,.063,.016,graphite)
   const z=bow+.369,ht=rail(z)+.036
   // Short mast on the near wing.
   tube([[-B+.171,ht-.025,z],[-B+.171,ht+.064,z]],.027,graphite,0,7)
   tube([[-B+.171,ht+.036,z],[-B+.171,H+.181,z-.057]],.006,graphite,0,4)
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
  const regY=jeep?.456:electric?y-.38:y-.271
  // The local reference cars have a rear registration plate.
  if(!nose){
   slab(0,regY,s*(D+corner(1)+.017),.369,.175,.055,black)
   slab(0,regY,s*(D+corner(1)+.051),.337,.151,.019,0xd6dad7)
   if(detail){
    for(let k of [-2,-1,0,1,2])slab(k*.038,regY,s*(D+corner(1)+.063),.019,.052,.005,0x919491)
    for(let k of [-1,1]){
     slab(k*.124,regY+.051,s*(D+corner(1)+.066),.013,.013,.009,iron)
    }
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
   // Sweep the housing around the corner along the actual side panels.
   // At the join the last front vertex is the first point of the fender.
   const vertical=!nose&&(truck||van)
   const inside=electric?(nose?.44:.332):vertical?B-.349:nose?(fastback?.419:ute?.538:g-.018):kind===1?.298:.383
   const dy=electric?(nose?.126:.159):vertical?truck?.425:.408:truck?.264:fastback?.093:ute?.136:nose?.147:.161
   const reach=electric?(nose?.407:.283):vertical?.142:truck?.247:kind===1? (nose?.413:.465):fastback?.383:.339
   const lens=(u,t,off=0)=>{
    const f=Math.min(1,u*2),a=Math.max(0,u*2-1)
    const z=D-reach*a
    const rise=electric?(nose?.219:.033):vertical?.021:truck?.016:kind===1&&!nose?.103:.053
    const dh=(.72+.28*Math.sin(pi*u))*(1-(vertical?.084:truck?.176:.743)*a**2)
    const top=y-(vertical?.08:truck?.069:.087)+rise*(.22*f+.78*a)+.017*(1-f)**2
    const height=top-dy*(1-t)*dh
    const b=extent(s*z,height),x=interp(inside,b,f)
    const dist=endDepth(x/b,height)-(D-z)
    const turn=smooth((u-.37)/.296)*pi*.5
    const gap=.013+.015*Math.sin(pi*t)+off
    return [k*(x+gap*Math.sin(turn)),height,s*(dist+gap*Math.cos(turn))]
   }
   const count=detail?12:6
   const dir=u=>[k*u,0,(1-u)*s]
   grid(count,detail?4:2,(u,t)=>lens(u,t),dir,nose?(electric?0x44484e:0x727e89):(electric?0x3f1b26:0x8f1420),4)
   if(detail){
    for(const t of [0,1]){
     grid(count,1,(u,d)=>lens(u,t,-.036*d),[0,t*2-1,0],graphite)
     tube(Array.from({length:count+1},(_,i)=>lens(i/count,t,.002)),.009,graphite,0,4)
    }
    for(const u of [0,1])tube([lens(u,0),lens(u,.5),lens(u,1)],.009,graphite,0,4)
    const strip=(a,b,c,d,col,m)=>{
     const n=Math.max(3,Math.ceil(12*(b-a)))
     grid(n,2,(u,t)=>lens(interp(a,b,u),interp(c,d,t),.009),u=>dir(interp(a,b,u)),col,m)
    }
    if(nose){
     for(const t of [.148,.361]){
      const p=lens(t,.47,.008)
      const r=Math.min(.058,dy*.316)
      ellipse(...p,r,r,.022,0xc5d3d9,3,10,4)
      p[2]+=.013
      ellipse(...p,.63*r,.63*r,.016,0xd3e0ea,4)
     }
     strip(.042,.94,.716,.907,pale,4)
     if(!electric)strip(.631,.846,.125,.638,0xdc8832,4)
     if(truck)strip(.027,.504,.071,.22,0xdee3e8,4)
    }else{
     strip(.032,.951,.646,.862,0xf13e26,4)
     strip(.082,.461,.124,.361,0xe3d9cd,3)
     strip(.475,.743,.158,.365,0xe12b19,4)
    }
   }
  }
  if(!nose){
   if(detail){
    if(!truck&&!jeep&&kind!==1&&!electric)tube(Array.from({length:13},(_,i)=>{const f=(i-6)/9;return [extent(q,y)*f,y-.036-.037*f*f,-endDepth(f,y)-.009]}),.011,rim,3)
    if(!electric)slab(0,y-.091,-D-corner(1)-.019,.129,.049,.059,truck?graphite:rim,truck?0:3)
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
  }
  grid(detail?26:14,6,(u,t)=>{
   const rr=R*(.727+.271*Math.cos(t*tau))
   return [rr*Math.cos(u*tau),1.019+rr*Math.sin(u*tau),-D-.154-.134*Math.sin(t*tau)]
  },(u,t)=>[Math.cos(u*tau)*Math.cos(t*tau),Math.sin(u*tau)*Math.cos(t*tau),-Math.sin(t*tau)],rubber,0)
  ellipse(0,1.018,-D-.192,.291,.291,.104,0x474644,3)
 }
 if(fastback&&!electric){
  const light=[]
  for(let i=-7;i<=7;i++)light.push([.079*i,S-.122,-D-corner(1)+corner(i/10)-.022])
  tube(light,.018,red,4)
 }
 // INCLUDE glazingCar
 // INCLUDE rollingStock
 const g=new T.BufferGeometry()
 for(let [name,a,k] of [['position',position,3],['normal',normal,3],['color',color,3],['finish',material,2]])g.setAttribute(name,new T.Float32BufferAttribute(a,k))
 g.setIndex(index);g.computeBoundingSphere()
 return g
}

// Sculpted parked vehicles use their own silhouettes and materials.
// Keep the tessellation and the frame for trim in one place.
function bodyPanels(q){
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
 return {panel,cord,blend}
}
