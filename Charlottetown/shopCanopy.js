// Street View source: Long grey SUV by the Fitzroy crossing (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=C0iPH-HJL9LmnEvwVtqcbg&heading=282&pitch=-5&fov=25.8
// Side glazing is trimmed against the curved passenger cell. Both the
// windscreen and the back glass share edges with the same roof patch.
function shopCanopy(q,spec,kit){
 const {panel,cord,blend,shape,side,end,seal,black,bright,silver}=kit
 const {nose,tail,toe,paint,belt,top,roofWidth,crown,glassEdge,backSweep,archTop}=spec
 const [rear,front]=top
 const tint=spec.glass
 const x0=tail[0],x1=nose
 const sideAt=(t,z)=>{
  const a=blend(x0,rear,t),b=blend(x1,front,t)
  return (z-a)/(b-a)
 }
 function cabin(s,u,t,push=0){
  const z0=blend(x0,x1,u),z1=blend(rear,front,u)
  const z=blend(z0,z1,t)
  const edge=side(1,z0,belt(z0))
  const rise=archTop(u)
  return [s*(blend(edge[0],roofWidth(u),t)+.024*Math.sin(pi*t)+push),
   blend(edge[1],rise,t),z]
 }
 function sky(u,t,push=0){
  const [x,y,z]=cabin(1,t,1)
  const k=1-u*u
  return [u*x,y+k*crown+push,z+k*blend(-backSweep,.113,t)]
 }
 function bonnet(u,t,push=0){
  const z=blend(nose,toe[0],t),k=1-u*u
  const p=side(1,z,belt(z)),[,,far]=end(1,u,1)
  const hump=.019*softstep(.468,.747,Math.abs(u))*softstep(.932,.774,Math.abs(u))
  return [u*p[0],p[1]+k*(.032*(1-t)+.02*Math.sin(pi*t))+hump*Math.sin(pi*t)+push,
   z+blend(.131*k,far-toe[0],t)]
 }
 function screen(e,u,t,push=0){
  const a=e===1?bonnet(u,0):end(-1,u,1)
  const b=sky(u,e>0?1:0)
  const w=(1-u*u)*Math.sin(pi*t)
  const bulge=.024*Math.sin(pi*t)
  return [blend(a[0],b[0],t)+u*bulge,blend(a[1],b[1],t)+.026*w+push*.49,
   blend(a[2],b[2],t)+e*(.026*w+push)]
 }
 panel(20,15,(u,t)=>sky(u*2-1,t),paint,'clearcoat',true)
 panel(28,11,(u,t)=>bonnet(u*2-1,t),paint,'clearcoat',true)
 for(let e of [-1,1]){
  const f=(u,t)=>screen(e,u*2-1,t)
  panel(19,11,f,paint,'clearcoat',e<0)
  const [left,right]=e>0?glassEdge.slice(0,2):glassEdge.slice(2)
  const pad=u=>.038*softstep(.82,1,Math.abs(u))
  const glass=(u,t,d=.014)=>{
   const w=blend(left+pad(u),right-pad(u),t)
   return screen(e,u*(.934-.025*w),w,d)
  }
  panel(20,10,(u,t)=>glass(u*2-1,t),e>0?0x344452:tint,'autoGlass',e<0)
  for(let s of [-1,1])cord(u=>glass(s,u),10,.012,seal)
  for(let k of [0,1])cord(u=>glass(u*2-1,k),20,.012,seal)
  const wiper=e>0?[-.738,.002]:[-.303]
  for(let start of wiper){
   const w=e>0?.677:.604
   cord(u=>glass(start+u*w,.082+.032*u,.042),11,.014,black)
   cord(u=>glass(start+.191*u,.008+.089*u,.046),6,.019,black)
  }
  if(e<0){
   const brim=(w,u,h)=>{
    const [x,y,z]=sky(w,.014)
    return [x*(1+.038*u),y+.016-.032*u+h,z-u*spec.spoiler]
   }
   for(let h of [0,-.054])panel(15,3,(v,u)=>brim(v*2-1,u,h),h?seal:paint,h?'plain':'clearcoat',h!==0)
   panel(18,2,(u,t)=>brim(u*2-1,1,-.054*t),paint,'clearcoat')
   panel(8,2,(u,t)=>brim(.75*u-.375,1.035,-.042*t-.011),0xaf202b,'sheet')
   for(let s of [-1,1])panel(3,2,(u,t)=>brim(s,u,-.054*t),paint,'clearcoat',s>0)
  }
 }
 for(let s of [-1,1]){
  panel(27,12,(u,t)=>cabin(s,u,t),paint,'clearcoat',s>0)
  cord(t=>bonnet(s*.809,t,.003),17,.007,black)
  cord(t=>sky(s*.876,t,.005),20,.009,black)
 }
 function pane(s,rows,c,mat='autoGlass',p=.013){
  const point=(z,t,d=p)=>{
   const [a,b]=shape(rows,z)
   const w=blend(a,b,t)
   return cabin(s,sideAt(w,z),w,d)
  }
  for(let i=1;i<rows.length;i++){
   const a=rows[i-1][0],b=rows[i][0]
   const steps=Math.max(2,Math.ceil(11*(b-a)))
   panel(steps,6,(u,t)=>point(blend(a,b,u),t),c,mat,s>0)
   if(mat==='autoGlass')for(let k of [0,1])cord(t=>point(blend(a,b,t),k),steps,.012,seal)
  }
  if(mat==='autoGlass')for(let z of [rows[0][0],rows.at(-1)[0]])cord(t=>point(z,t),6,.012,seal)
 }
 const contour=(s,rows,r,col,p=.022)=>{
  for(let j=1;j<rows.length;j++){
   const [a,b]=rows[j-1],[x,y]=rows[j]
   cord(t=>{
    const z=blend(a,x,t),v=blend(b,y,t)
    return cabin(s,sideAt(v,z),v,p)
   },Math.max(3,Math.ceil(16*Math.abs(a-x))),r,col)
  }
 }
 function rail(s,a,b,h,r,col){
  const at=(u,v)=>sky(s*.842,blend(a,b,u),v)
  cord(u=>at(u,h*Math.sin(pi*u)**.38+.008),20,r,col)
  for(let k of [.084,.516,.922])cord(t=>at(k,t*(h+.012)*Math.sin(pi*k)**.38),2,r,black)
 }
 function aerial(t,high){
  const [x,y,z]=sky(0,t)
  const fin=group(x,y,z,0,q)
  part(fin,new T.SphereGeometry(1,9,7),0,.023,0,.042,.023,.108,black)
  if(high>.1)beam(fin,[0,.017,0],[0,high,-high*.61],.008,seal)
  else{
   const v=part(fin,new T.SphereGeometry(1,13,7),0,.045,-.009,.042,.041,.114,paint,'clearcoat')
   v.rotation.x=.336
  }
 }
 function mirror(s,z,colour,chrome=false){
  const [x,y]=side(s,z,belt(z))
  const p=group(x,y,z,s*.19,q)
  beam(p,[-s*.023,.029,.034],[s*.126,.109,-.034],.043,seal)
  part(p,new T.SphereGeometry(1,13,8),s*.128,.132,.003,.131,.074,.086,black)
  part(p,new T.SphereGeometry(1,13,8),s*.127,.154,.016,.128,.054,.075,colour,'clearcoat')
  part(p,new T.SphereGeometry(1,11,7),s*.129,.133,-.063,.102,.052,.019,0x748897,'autoGlass')
  if(chrome)box(p,s*.154,.136,.084,.137,.014,.011,bright,'sheet')
 }
 function handle(s,z,y,colour){
  const [x]=side(s,z,y)
  const h=group(x,y,z,0,q)
  const oval=new T.SphereGeometry(1,12,7)
  part(h,oval,0,0,0,.016,.037,.108,spec.low)
  part(h,oval,s*.022,.006,0,.029,.022,.101,colour,'clearcoat')
  box(h,s*.047,.005,.081,.009,.019,.019,silver)
 }
 function cut(s,points,colour=spec.low){
  for(let j=1;j<points.length;j++){
   const [z0,y0]=points[j-1],[z1,y1]=points[j]
   cord(u=>side(s,blend(z0,z1,u),blend(y0,y1,u),.004),10,.006,colour)
  }
 }
 return {cabin,sky,bonnet,screen,pane,contour,rail,aerial,mirror,handle,cut}
}
