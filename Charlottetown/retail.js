// Local dimensions in metres. Door indices start at the left of the storefront.
function arcade(p,x,z,w,count,doors=[],options={}){
 const {base=.137,high=3.15,head=2.296,trim=0xbdc3c3,wall=0x25312e,transom=0x72838a,tint=0x192426,push=false}=options
 const f=group(x,base,z,0,p),h=high-base
 if(!options.seeThrough)box(f,0,h/2,.047,w,h,.095,wall)
 let cell=w/count
 for(let i=0;i<=count;i++){
  let u=i*cell-w/2
  box(f,u,h*.5,.146,.066,h,.115,trim)
  if(i===count)break
  let center=u+cell/2,door=doors.includes(i)
  if(options.seeThrough)part(f,plane,center,head*.5,.106,cell-.06,head-.052,1,tint,'displayGlass')
  else box(f,center,head*.5,.102,cell-.06,head-.052,.023,tint,'glass')
  if(h>head+.08){
   box(f,center,(h+head)*.5,.113,cell-.065,h-head-.057,.038,transom,'glass')
   if(!door)box(f,center,head-.02,.147,cell,.061,.132,trim)
  }
  if(door){
   let s=doors.includes(i-1)?-1:1
   for(let side of [-1,1])box(f,center+side*(cell*.5-.066),head*.5,.16,.049,head,.09,trim)
   for(let [y,height] of [[.078,.154],[head-.058,.111],[head+.019,.046]])box(f,center,y,.16,cell-.032,height,.094,trim)
   let grip=center+s*(cell*.5-.19)
   if(push)box(f,center,1.036,.209,cell-.195,.064,.092,trim)
   for(let y of [.789,1.247])post(f,grip,y,.234,.021,.12,trim).rotation.x=pi*.5
   post(f,grip,1.018,.294,.023,.502,trim)
   box(f,center,1.689,.152,.338,.131,.027,0xb3ab8f)
  }else{
   box(f,center,.082,.139,cell,.17,.144,trim)
   box(f,center,.29,.116,cell-.106,.045,.018,0x717875)
  }
 }
 box(f,0,h-.038,.158,w+.079,.079,.129,trim)
 box(f,0,.018,.171,w+.125,.052,.191,0x998f85)
 return f
}
function panels(p,x,y,z,w,h,c,n,m,finish='plain',seam=0x343435){
 box(p,x,y,z-.041,w,h,.082,seam)
 const dx=w/n,dy=h/m
 for(let i=0;i<n;i++)for(let k=0;k<m;k++){
  box(p,x-w*.5+dx*(i+.5),y-h*.5+dy*(k+.5),z+.024,dx-.016,dy-.016,.063,c,finish)
 }
}
function parkingLight(p,x,z,h=9.2,a=0,pair=true){
 const q=group(x,0,z,a,p),steel=0x6d7170
 luminaire(q,0,h-.351,0,false)
 post(q,0,.452,0,.343,.908,0xcabcb1)
 post(q,0,h*.5,0,.091,h,steel)
 for(let s of pair?[-1,1]:[1]){
  box(q,s*.27,h-.058,0,.547,.086,.094,steel)
  box(q,s*.49,h,0,.612,.184,.39,0x484a45)
  box(q,s*.49,h-.104,0,.541,.038,.331,0xe7e5de,"lamp")
 }
}
function egress(p,x,z,a=0,length=2.32,c=0xdbdbd3){
 let f=group(x,.046,z,a,p)
 patch(f,0,length*.142,.199,length*.69,c,'plain',0)
 face(f,[[-.417,0,-.061],[0,0,-length*.5],[.417,0,-.061],[.099,0,-length*.176],[-.099,0,-length*.176]],c)
}
function stallRow(p,x,z,n,width=2.8,length=5.07,a=0,paint=0xf1eee1){
 let base=group(x,0,z,a,p)
 for(let i=0;i<=n;i++)patch(base,i*width,0,.106,length,paint,'plain',.043)
 return base
}
function planter(p,x,z,w,d,col=0x75604c){
 const rim=group(x,0,z,0,p)
 for(let k=0;k<3;k++){
  for(let side of [-1,1]){
   box(rim,side*(w*.5-.061),.09+.117*k,0,.121,.11,d,col)
   box(rim,0,.09+.117*k,side*(d*.5-.062),w-.243,.11,.125,col)
  }
 }
 box(rim,0,.183,0,w-.19,.347,d-.18,0x554537)
 for(let i=-.39;i<.44;i+=.25)plant(rim,0,d*i,w*.385,range(.53,.759),pick([0x627a32,0x87963b,0x699131]))
}
function coldSign(p,x,y,z,w,h,words,bg='#fdf8ed',col='#112334',a=0){
 let q=group(x,y,z,a,p)
 box(q,0,0,.068,w+.071,h+.081,.152,0x44454a)
 decal(q,0,0,.148,w,h,words,bg,col)
 return q
}
function columnFir(p,x,z,rad,height=4.1,c=0x4c6731){
 post(p,x,height*.386,z,.056,height*.782,0x61473a)
 for(let j=0;j<9;j++){
  let y=height*(.278+.084*j)
  onSite(p,x,z,(u,s)=>sprigColumn(u,s,y,rad*(1-.09*j),height*.224,c))
 }
}
function sprigColumn(x,s,y,w,h,c){
 // Compact tapered foliage, layered on a single trunk.
 for(let i=0;i<4;i++){
  const a=i*1.57+y
  const b=h*.44
  spray(x+Math.cos(a)*w*.37,y+range(-.09,.09),-s+Math.sin(a)*w*.37,w*.76,b,w*.76,c)
 }
}
