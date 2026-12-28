// Street View source: Chimney between the gables (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=dkOZ4uj6Ouo_9f3s51vbdQ&heading=277&pitch=9&fov=36.41
// Run the two main ridges into a T. The porch and the later addition
// toward the trailer have independent pitches and separate gutters.
{
 const p=edBlue,tile=0x737575,trim=0xf4f0e7,lip=0xdeddd4
 function rake(q,w,top,peak,d){
  const len=Math.hypot(w,peak-top)
  for(let s of [-1,1]){
   const r=group(0,peak,d,0,q)
   r.rotation.z=Math.atan2(top-peak,s*w)
   box(r,len/2,-s*.104,-.039,len+.019,.206,.084,trim)
   box(r,len/2,-s*.031,.009,len+.077,.056,.029,lip)
   box(r,len/2,-s*.156,-d*.5,len,.038,d+.032,0xe5e2d9)
  }
 }
 function gutter(q,x,z,y,w,a=0){
  const b=group(x,y,z,a,q)
  box(b,0,-.084,-.04,w,.171,.09,trim)
  box(b,0,-.119,-.19,w,.05,.26,0xdbd9cc)
  box(b,0,-.05,.044,w+.028,.091,.084,lip)
  box(b,0,-.014,.083,w+.052,.045,.048,trim)
 }
 const h=6.742,e=3.24,z=221.457,x=475.609,a=472.107,b=479.111
 // Southern slopes meet on the diagonals from the T to the shoulders.
 for(let s of [-1,1]){
  const t=x+s*3.502,r=s<0?472.232:481.719
  face(p,[[x,h,z],[t,e,224.959],[t,e,229.657],[x,h,229.657]],tile,'roof')
  if(s>0)face(p,[[x,h,z],[r,h,z],[r,e,224.959],[t,e,224.959]],tile,'roof')
  else face(p,[[r,h,z],[x,h,z],[r,h-(x-r),224.834]],tile,'roof')
  gutter(p,t,227.301,e,4.731,s*pi/2)
  beam(p,[x,h+.008,z],[t,e+.008,224.959],.043,0x656565)
 }
 face(p,[[472.232,h,z],[481.719,h,z],[481.719,e,217.955],[472.232,e,217.955]],tile,'roof')
 gutter(p,476.976,217.955,e,9.522,pi)
 gutter(p,480.261,224.959,e,2.339)
 box(p,x,h,225.557,.179,.048,8.233,0x666763,'roof')
 box(p,476.976,h,z,9.523,.046,.132,0x666763,'roof')
 rake(blueKent,3.502,e,h,.277)
 rake(blueWest,3.502,e,h,.427)
 rake(group(481.492,0,z,pi/2,p),3.502,e,h,.227)
 const lo=3.902,hi=5.171
 for(let s of [-1,1]){
  const end=221.417+s*3.445
  face(p,[[481.185,hi,221.417],[485.866,hi,221.417],[485.866,lo,end],[481.185,lo,end]],tile,'roof')
  gutter(p,483.526,end,lo,4.716,s>0?0:pi)
  const r=group(481.195,hi,221.417,-pi/2,p)
  r.rotation.z=Math.atan2(lo-hi,s*3.445)
  box(r,1.836,-s*.067,0,3.692,.146,.079,trim)
 }
 box(p,483.521,hi,221.417,4.714,.057,.126,lip)
 rake(group(485.54,0,221.417,pi/2,p),3.445,lo,hi,.326)
 face(p,[[472.297,2.448,229.35],[478.768,2.448,229.35],[478.768,1.395,231.544],[472.297,1.395,231.544]],tile,'roof')
 gutter(p,475.532,231.544,1.395,6.482)
 for(let x of [472.297,478.768])box(p,x,1.872,230.451,.076,.114,2.434,trim).rotation.x=.448
 for(let x of [472.371,478.852]){
  beam(p,[x,3.162,229.52],[x,2.405,229.52],.052,trim)
  beam(p,[x,2.405,229.52],[x,1.417,231.519],.053,trim)
 }
 const stack=group(477.316,0,z,0,p)
 box(stack,0,7.049,0,.437,1.021,.408,0xb05d47,'brick')
 box(stack,0,6.758,0,.571,.233,.559,0xbfc1ba)
 box(stack,0,7.553,0,.463,.058,.464,0xc9b9a9,'cement')
 for(let x of [-.111,.111])post(stack,x,7.645,0,.071,.14,lip)
 post(p,478.528,3.963,226.181,.062,.579,iron)
 post(p,478.528,3.889,226.181,.089,.162,lip)
}
