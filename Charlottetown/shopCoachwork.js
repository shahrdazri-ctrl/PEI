// Street View source: Long grey SUV by the Fitzroy crossing (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=C0iPH-HJL9LmnEvwVtqcbg&heading=282&pitch=-5&fov=25.8
// The same construction works for the three different rooflines outside
// Hashem's. Section offsets and window corners live with each vehicle.
// Longitudinal coordinates increase towards the grille.
function shopCoachwork(q,spec){
 const {panel,cord,blend}=bodyPanels(q)
 const {paint,low,glint,belt,half,radius,track,axles,toe,tail,sill,rocker,flank}=spec
 const opening=radius+.054
 const seal=0x171b21,black=0x23262b,trim=0x34373a,silver=0xa6aaad,bright=0xd0d4d5
 const red=0xa01e29,lamp=0xd33742
 const shape=(rows,t)=>{
  let i=1
  while(i<rows.length-1&&t>rows[i][0])i++
  const a=rows[i-1],b=rows[i],u=Math.max(0,Math.min(1,(t-a[0])/(b[0]-a[0])))
  return a.slice(1).map((v,j)=>blend(v,b[j+1],u))
 }
 const wheel=z=>Math.min(...axles.map(h=>Math.abs(z-h)))
 const bottom=z=>sill+.068*softstep(toe[0]-.44,toe[0],z)+.063*softstep(tail[0]+.38,tail[0],z)
 const limit=z=>{
  const a=wheel(z)
  return a>=opening-.000001?bottom(z):radius+Math.sqrt(Math.max(0,opening**2-a*a))
 }
 // A rounded lower edge folds back under the car. There is a small
 // depression at the base of each door and a second one below its crease.
 function side(s,z,y,push=0){
  const dy=belt(z)-y
  const w=half(z)+flank(y,z,dy)
   -.029*softstep(.087,0,dy)-.038*softstep(rocker+.085,sill,y)
   +.023*softstep(opening+.15,opening-.012,wheel(z))*softstep(belt(z),.61,y)
  return [s*(w+push),y,z]
 }
 function end(e,u,t,push=0){
  const [z,d]=e<0?tail:toe
  const y=blend(bottom(z),belt(z),t)
  const curve=(1-u*u)*(.64+.36*u*u)
  const dz=(d-z)*curve+e*push
  return [u*side(1,z,y)[0],y,z+dz+e*.014*Math.sin(t*pi)*curve]
 }
 // Bands tracing the cut-outs end at an exact half circle.
 box(q,0,sill+.079,.014,track*1.62,.247,toe[0]-tail[0],seal)
 for(let s of [-1,1]){
  const levels=[tail[0],...axles.flatMap(z=>[z-opening,z+opening]),toe[0]]
  for(let j=1;j<levels.length;j++){
   const arch=j%2===0
   const at=u=>blend(levels[j-1],levels[j],arch?.5-.5*Math.cos(pi*u):u)
   const point=(u,t)=>{
    const z=at(u),a=arch?radius+opening*Math.sin(u*pi):bottom(z)
    return side(s,z,blend(a,belt(z),t))
   }
   panel(arch?22:14,17,point,paint,'clearcoat',s>0)
   if(!arch)panel(13,3,(u,t)=>{
    const z=at(u)
    return side(s,z,blend(bottom(z)-.041,rocker+.017,t),.012)
   },trim,'plain',s>0)
  }
  for(let [k,h] of axles.entries()){
   const arc=(u,w,p)=>side(s,h+w*Math.cos(pi*u),radius+w*Math.sin(pi*u),p)
   panel(24,3,(u,t)=>arc(u,opening,.008-.196*t),seal,'plain',s<0)
   panel(24,3,(u,t)=>arc(u,opening-.006+spec.rim*t,.015),trim,'plain',s>0)
   cord(u=>arc(u,opening+spec.rim,.014),24,.006,glint)
   for(let sign of [-1,1]){
    const z=h+sign*opening
    panel(3,3,(u,t)=>side(s,z+sign*(u*spec.rim-.004),blend(bottom(z)-.033,radius,t),.017),trim)
   }
   shopAlloy(q,s,k,h,spec)
  }
  cord(u=>{
   const z=blend(tail[0]+.034,toe[0]-.091,u)
   return side(s,z,belt(z)-.093,.002)
  },38,.006,low)
 }
 for(let e of [-1,1]){
  panel(26,15,(u,t)=>end(e,2*u-1,t),paint,'clearcoat',e<0)
  panel(27,3,(u,t)=>end(e,2*u-1,-.052+.119*t,.011),trim,'plain',e<0)
  panel(22,2,(u,t)=>{
   const [x,y,z]=end(e,u*2-1,0)
   return [x*(1-.16*t),y-.064*t,z-e*.31*t]
  },seal)
 }
 const stripe=(e,rows,col,m='plain',off=.022)=>{
  for(let i=1;i<rows.length;i++){
   const a=rows[i-1][0],b=rows[i][0]
   panel(4,2,(u,t)=>{
    const x=blend(a,b,u),[l,r]=shape(rows,x)
    return end(e,x,blend(l,r,t),off)
   },col,m,e<0)
  }
 }
 const bead=(e,rows,r,col,push=.034)=>{
  for(let i=1;i<rows.length;i++){
   const [u,t]=rows[i-1],[w,h]=rows[i]
   cord(k=>end(e,blend(u,w,k),blend(t,h,k),push),Math.max(2,Math.ceil(Math.abs(u-w)*13)),r,col)
  }
 }
 return {panel,cord,blend,shape,side,end,bottom,limit,stripe,bead,seal,black,trim,silver,bright,red,lamp}
}
