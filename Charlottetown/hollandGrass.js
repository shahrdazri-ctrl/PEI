// Street View source: West entrance at the staff lot (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=PF4-XKFeupkkzjSz8T0aEQ&heading=326&pitch=-13.5&fov=79.17
// Two irregular turfed edges. A gap in the western lawn makes room
// for the new asphalt. At the staff sign, the grass extends almost as
// far as the concrete facing the perforated post beside the drive.
{
 function verge(a,b,c,d,start,end,bump){
  const bounds=t=>[a+(c-a)*t+.051*Math.sin(12*t),b+(d-b)*t-.043*Math.sin(7*t)]
  const where=(u,t)=>{
   const [l,h]=bounds(t)
   const x=l+u*(h-l)
   const z0=start+(end-start)*u+.033*Math.cos(x*2.534)
   const z=z0+(collegeWalk(x)[0]-z0)*t
   const edge=Math.max(0,Math.min(1,u*11,(1-u)*11,8*t,(1-t)*9))
   const raise=edge*(bump+.019*Math.sin(x*2.4)*Math.cos(z*4.4))
   const foot=softstep(.73,.022,Math.hypot(x-251.326,z-115.77))
   const toe=softstep(.62,.034,Math.hypot(x-253.36,z-115.56))
   const bank=.167*foot+.095*toe
   const level=collegeH(x,z)+.007+raise+bank
   return [x,level,z,(1-edge)*.375+.189*Math.cos(x*.931)*Math.cos(z*2.243),0,.196+.063*Math.cos(x*.931)]
  }
  stripYard(p,(a+b)*.5,114,Math.ceil((b-a)*7),27,where)
  for(let j=0;j<330;j++){
   let u=r(),t=r()
   if(j<186)t=j%2?range(0,.14):range(.811,.996)
   const [x,y,z]=where(u,t)
   const w=range(.012,.047),length=range(.018,.066)
   const color=pick([0x47521a,0x676731,0x778142,0x69612c,0xab8140,0x50452a,0x716836])
   for(let s of [-1,1])face(p,[[x-w*s,y,z],[x,y+length,z+.013],[x+w*s,y,z+w*s]],color)
  }
 }
 verge(250.285,255.901,250.335,255.42,111.577,112.036,.075)
 verge(261.644,272.901,262.246,272.818,112.092,112.222,.109)
 // Dark wear at the eye of the little post facing the road.
 const q=group(253.363,0,115.559,.22,p)
 const steel=0x838684
 const stem=group(0,0,0,0,q)
 stem.rotation.z=-.022
 stem.rotation.x=.042
 box(stem,0,1.482,0,.052,2.398,.021,steel)
 for(let s of [-1,1])box(stem,s*.026,1.482,-.014,.008,2.398,.042,0x858782)
 for(let j=0;j<67;j++){
  post(stem,0,.471+j*.026,.01,.006,.005,0x36393b).rotation.x=pi/2
 }
 const plate=group(0,2.452,.02,0,stem)
 box(plate,0,0,-.004,.303,.429,.013,0x9b9d9c)
 sign(plate,0,0,.006,.299,.427,'#e2e4e1',(g,t)=>{
  const ink='#242839'
  t('P',.151,.136,.194,.126,ink)
  g.lineWidth=.023
  g.strokeStyle='#ac3337';g.beginPath()
  g.arc(.149,.126,.107,0,tau);g.stroke()
  g.beginPath();g.moveTo(.068,.056);g.lineTo(.228,.205);g.stroke()
  t('DRIVEWAY',.148,.291,.047,.245,ink)
  g.lineWidth=.005;g.strokeStyle=ink
  g.beginPath();g.roundRect(.009,.009,.281,.409,.023);g.stroke()
  t('◀',.068,.371,.049,.059,ink)
  t('▶',.231,.371,.049,.059,ink)
 })
 for(let y of [-.151,.168])post(plate,0,y,.009,.008,.008,0x676965).rotation.x=pi/2
 recordParcel(q,0,0,.064,.064,false,1)
}
