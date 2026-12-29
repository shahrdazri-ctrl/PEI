// A projecting pediment over an entrance or a roof slope. The back extends
// under the host roof so the fascia and soffit stay continuous at the valley.
function pediment(p,x,y,z,w,h,depth,wall,trim=white,top=0x42484b,mat='brick',thick=.175,cover='roof'){
 const q=group(x,y,z,0,p)
 face(q,[[-w/2,0,0],[w/2,0,0],[0,h,0]],wall,mat)
 const a=Math.atan2(h,w*.5),len=Math.hypot(w*.5,h)
 for(let s of [-1,1]){
  const slope=group(s*w*.25,h*.5,0,0,q)
  slope.rotation.z=-s*a
  box(slope,0,.061,-depth*.5,len+.274,.173,depth+.367,top,cover)
  if(cover==='tin')for(let j=.008;j<depth+.214;j+=.294)box(slope,0,.155,.134-j,len+.271,.025,.022,0x909698)
  box(slope,0,-.068,.194,len+.253,thick,.053,trim)
  box(slope,0,-.093,.122,len+.25,.082,.171,trim)
 }
 return q
}
function metalSoffit(p,x,y,z,w,tone=0x343633,depth=.529,angle=0){
 let f=group(x,y,z,angle,p)
 box(f,0,-.048,depth*.441,w,.122,depth+.137,tone)
 box(f,0,-.038,depth,w+.103,.225,.125,tone)
 for(let u=-w/2+.41;u<w/2;u+=2.42)post(f,u,-.117,depth*.487,.088,.031,0xe4dcc4,'lamp')
}
function roofPack(p,x,y,z,w=1.52,h=.918,d=1.367,col=0x949891){
 const q=group(x,y,z,0,p)
 box(q,0,.166,0,w*.89,.332,d*.946,0x464446)
 box(q,0,.282+h*.5,0,w,h,d,col)
 box(q,0,h+.269,0,w+.134,.06,d+.126,0x5b605f)
 box(q,-.11*w,.261+h*.5,d*.5,.606*w,.818*h,.062,0x383a3b)
 for(let j=0;j<8;j++)box(q,-.11*w,.275+(.15+.097*j)*h,d*.5+.041,w*.607,.019,.052,0x868687)
 post(q,.079*w,h+.328,0,.399*Math.min(d,w),.097,0x3b3d40)
 for(let j=0;j<12;j++)box(q,.079*w,h+.389,0,.739*Math.min(d,w),.017,.019,0x686c68).rotation.y=j*pi/12
}
function notice(p,x,y,z,w,h,label,c1,c2){
 sign(p,x,y,z,w,h,c2,(g,t)=>{
  g.fillStyle=c1;g.fillRect(0,0,w,h*.261)
  t(label,w*.499,h*.143,h*.156,.911*w,c2)
  g.fillStyle=c1
  for(let j=0;j<4;j++){
   let w0=w*(.806-.073*(j%3))
   g.fillRect(.5*(w-w0),(.68+.053*j)*h,w0,.019*h)
  }
  g.beginPath();g.arc(w*.5,h*.478,Math.min(w*.24,h*.152),0,tau);g.fill()
  g.fillRect(.216*w,h*.916,.568*w,h*.046)
 })
}
function twinPylon(p,x,z,h,w,angle,layers,tone=0x242726,cap=0){
 const f=group(x,0,z,angle,p)
 for(let s of [-1,1]){
  post(f,s*(w*.5+.079),h*.5,0,.102,h,tone)
  post(f,s*(w*.5+.079),.181,0,.214,.346,0x999b99,'cement')
 }
 let y=h
 for(let [d,col,word,ink] of layers){
  y-=d
  box(f,0,y+d*.5,0,w+.074,d,.225,tone)
  for(let s of [-1,1]){
   let front=group(0,y+d*.5,s*.12,s===1?0:pi,f)
   if(typeof word==='function')word(front,w,d)
   else sign(front,0,0,0,w-.044,d-.056,col,(g,t)=>{
    let a=word.split('|'),l=(d-.056)/a.length
    for(let j=0;j<a.length;j++)t(a[j],(w-.044)*.5,(j+.52)*l,.734*l,w*.887,ink)
   })
  }
 }
 if(cap){
  for(let j of [-1,1])face(f,[[-w*.51,h,j*.119],[w*.51,h,j*.119],[0,h+cap,j*.119]],tone)
  for(let j of [-1,1])box(f,j*w*.25,h+.51*cap,0,Math.hypot(w*.5,cap)+.214,.094,.304,tone).rotation.z=-j*Math.atan2(cap,w/2)
 }
 return f
}

// Individual concrete flags follow the lowered lip at vehicle entrances.
function drivewayPath(p,a,b,z,width,driveways=[],gaps=[],height=.117,edges=null){
 let n=Math.ceil((b-a)/1.492),d=(b-a)/n
 const inner=z,outer=z+Math.sign(z)*width
 function lip(x){
  let y=height
  for(let [s,e] of driveways){
   let gap=Math.max(s-x,0,x-e)
   y=Math.min(y,.045+Math.min(1,gap/1.42)*(height-.045))
  }
  return y
 }
 for(let i=0;i<n;i++){
  let l=a+d*i,r=l+d-.013
  if(gaps.some(([s,e])=>(l+r)*.5>s&&(l+r)*.5<e))continue
  let yl=lip(l),yr=lip(r),tone=pick([0xd9cbbb,0xdccfbe,0xe2d8c6,0xe1d0ba,0xd9cdb7])
  let outerAt=y=>.063+y*.59
  const [li,lo]=edges?edges(l,inner,outer):[inner,outer]
  const [ri,ro]=edges?edges(r,inner,outer):[inner,outer]
  const slab=face(p,[[l,yl,li],[l,outerAt(yl),lo],[r,outerAt(yr),ro],[r,yr,ri]],tone,'cement')
  // Clip each dropped crossing to the concrete that actually exists.
  // Bridge a 13 mm joint, but leave gaps and full-height sections alone.
  for(const [s,e] of driveways){
   const low=Math.max(l,s),high=Math.min(l+d,e)
   if(high-low>.003)(slab.userData.driveways??=[]).push([low,high])
  }
  for(let j of [0,1]){
   const w=j?lo:li,v=j?ro:ri
   face(p,[[l,.008,w],[l,j?outerAt(yl):yl,w],[r,j?outerAt(yr):yr,v],[r,.008,v]],0xb8ab98,'cement')
  }
  for(let [x,y,a,b] of [[l,yl,li,lo],[r,yr,ri,ro]])face(p,[[x,.012,a],[x,y,a],[x,outerAt(y),b],[x,.012,b]],0x8b8279,'cement')
  if(edges)walkStrips.push([axis(p,l,(li+lo)*.5),axis(p,r,(ri+ro)*.5),Math.abs(ro-ri)])
 }
 if(!edges)walkStrips.push([axis(p,a,(inner+outer)*.5),axis(p,b,(inner+outer)*.5),width])
}
function cycloneFence(p,x,z,theta,len,h=1.868){
 let f=group(x,0,z,theta,p)
 let num=Math.ceil(len/2.877)
 for(let j=0;j<=num;j++)post(f,j*len/num,h*.509,0,.043,h*1.027,0xa1a49f)
 for(let y of [.135,h-.064])beam(f,[0,y,0],[len,y,0],.028,0xb1b6b1)
 const geo=new T.PlaneGeometry(len,h-.193)
 part(f,geo,len*.5,h*.52,0,1,1,1,0xaab3b1,'chain')
}

function floweringBorder(p,line,base,spread,leaf,colors){
 const arr=[],cols=[],tint=new T.Color()
 let X=line[0][0],Z=line[0][1]
 function tri(a,b,c,t){
  arr.push(...a,...b,...c)
  tint.set(t)
  for(let n of [.832,.96,1.273])cols.push(tint.r*n,tint.g*n,tint.b*n)
 }
 for(let j=1;j<line.length;j++){
  const [u,v]=line[j-1],[x,z]=line[j],n=Math.ceil(Math.hypot(x-u,z-v)*32)
  for(let i=0;i<n;i++){
   const U=u+(x-u)*i/n+range(-spread,spread)*.317-X,W=z+(v-z)*(1-i/n)+range(-spread,spread)*.41-Z
   const height=base+range(.091,.716)*spread+(.13+.12*Math.cos(U*3.72))*.491
   const c=pick(colors),stem=[U+range(-.119,.119),height,W+range(-.11,.11)]
   tri([U-.012,base,W],[U+.012,base,W],stem,leaf)
   for(let k=0;k<5;k++){
    let a=k*1.2566+j*.376,rad=range(.022,.065),dx=Math.sin(a)*rad,dz=Math.cos(a)*rad
    tri(stem,[stem[0]+dx-.64*dz,height+.027,stem[2]+dz+.64*dx],[stem[0]+dx+.67*dz,height+.021,stem[2]+dz-.67*dx],c)
    if(k%2)tri([U,base,W],[U-dx*1.535,base+.146,W+dz*1.563],[U+dz*4.998,height-.07,W-dx*4.292],leaf)
   }
  }
 }
 let g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(arr,3));g.setAttribute('fields',new T.Float32BufferAttribute(cols,3))
 g.computeVertexNormals()
 part(p,g,X,0,Z,1,1,1,0xffffff,'tuft')
}
// Lacecap and mophead flowers. A low count of folded quads preserves the
// ragged contour of small florets without an individual draw call per stem.
function hydrangea(q,x,z,H,R,leaf,colors){
 const rows=[],cols=[],tint=new T.Color()
 const tri=(a,b,c,color,l=1)=>{
  rows.push(...a,...b,...c)
  tint.set(color)
  for(let v of [.72*l,l,1.16*l])cols.push(tint.r*v,tint.g*v,tint.b*v)
 }
 plant(q,x,z,R*.922,H*.825,leaf)
 const save=seed
 for(let j=0;j<39;j++){
  let t=j*2.39996,u=range(.157,.966),dx=Math.sin(t),dz=Math.cos(t)
  let a=u*R*dx,b=u*R*dz,h=H*(.55+Math.sqrt(1-u*u)*.348+range(-.121,.119))
  let rg=range(.098,.161),base=pick(colors)
  let low=[a*.69,h-H*.331,b*.684],high=[a,h,b]
  tri([low[0]-.009,low[1],low[2]],[low[0]+.009,low[1],low[2]],high,0x546734)
  for(let k=0;k<5;k++){
   let aa=t+2.41*k,r=range(.162,.224),u=Math.cos(aa)*r,w=Math.sin(aa)*r
   const m=[a-u*.28,h-.285,b-w*.22],p=[a+u*.26,h-.181,b+w*.32],end=[a+u,h-.187,b+w]
   for(let s of [-1,1]){
    let flank=[p[0]+w*.388*s,p[1]-.037,p[2]-u*.388*s]
    tri(m,p,flank,leaf);tri(p,flank,end,leaf,1.343)
   }
  }
  for(let k=0;k<23;k++){
   const phi=2.4*k+t,rise=k/17.45-.279,rad=rg*Math.sqrt(Math.max(0,1-rise*rise))*range(.77,1.062)
   const px=a+Math.sin(phi)*rad,pz=b+Math.cos(phi)*rad,py=h+rise*rg
   let c=k%6?base:pick(colors),center=[px,py,pz],light=.94+.344*rise
   for(let m=0;m<3;m++){
    const az=phi+2.0944*m,xx=Math.cos(az)*.061,zz=Math.sin(az)*.061,tilt=range(-.01,.043)
    tri(center,[px+xx*.82-zz*.661,py+tilt,pz+zz*.82+xx*.665],[px+xx+.637*zz,py+tilt-.025,pz+zz-.637*xx],c,light)
   }
  }
 }
 let g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(rows,3))
 g.setAttribute('fields',new T.Float32BufferAttribute(cols,3))
 g.computeVertexNormals()
 part(q,g,x,0,z,1,1,1,white,'tuft')
 seed=save
}

function mapleFlag(q,l,d){
 return sign(q,0,0,0,l,d,'#e9eee4',g=>{
 g.fillStyle='#c53831'
 for(let a of [0,.753])g.fillRect(a*l,0,.249*l,d)
 g.beginPath()
 for(let [i,[u,y]] of [[0,1],[1,2.85],[2,2.17],[1.55,5.178],[2.673,4.194],[2.809,5.015],[4.12,4.709],[3.722,6.12],[4.292,6.349],[1.85,8.251],[2.058,9],[.204,8.715],[.231,10.094],[-.231,10.094],[-.204,8.715],[-2.058,9],[-1.85,8.251],[-4.292,6.349],[-3.722,6.12],[-4.12,4.709],[-2.809,5.015],[-2.673,4.194],[-1.55,5.178],[-2,2.17],[-1,2.85]].entries())g[i?'lineTo':'moveTo'](l*.5+u*.0813*d,y*.0885*d)
 g.closePath();g.fill()
})
}
