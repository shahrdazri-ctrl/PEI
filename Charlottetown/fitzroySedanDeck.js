// Street View source: Turning past the blue-grey sedan (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ab5YCdIfTj5fdgIRdaAy9Q&heading=91&pitch=-3&fov=26.05
// Short boot with a narrow dark lip. Lamp units divided by the
// opening seam wrap onto the rear wings. Leave the plate blank.
{
 const h=shoulder(back)
 function tail(k,y,d=0){
  const reach=.216+.041*softstep(.794,.498,y)-.033*softstep(.372,.256,y)
  return [k*profile(back,y),y,back-reach*(1-k*k)-d]
 }
 function lid(u,t){
  const k=2*u-1,z=blend(back,rear,t),y=shoulder(z)
  const near=wind(-1,u,0),far=tail(k,h)
  return [k*profile(z,y),y+(.028*t+.016*Math.sin(t*pi))*(1-k*k),blend(far[2],near[2],t)]
 }
 panel(32,10,lid,body,'clearcoat',true)
 panel(38,19,(u,t)=>tail(u*2-1,blend(sill(back),h,t)),body,'clearcoat',true)
 cord(t=>tail(2*t-1,sill(back)+.027,.014),33,.028,dark)
 cord(t=>tail(2*t-1,.411,.011),31,.006,light)
 cord(t=>tail(2*t-1,.474,.009),31,.004,shadow)
 const insert=(u,t,d=.02)=>{
  const k=(2*u-1)*(.321+.062*t)
  return tail(k,.533+.319*t+.022*k*k,d)
 }
 panel(22,6,insert,deep,'sheet',true)
 for(let i of [0,1]){
  cord(t=>insert(t,i,.027),21,.007,i?shadow:light)
  cord(t=>insert(i,t,.027),8,.006,shadow)
 }
 const surround=group(0,.708,-2.383,pi,q)
 box(surround,0,0,0,.357,.184,.016,seal)
 box(surround,0,0,.009,.306,.148,.013,0xb2bbc5)
 box(surround,0,.094,.011,.426,.021,.013,metal,'sheet')
 part(surround,sphere,0,.196,-.013,.053,.053,.012,metal,'sheet')
 part(surround,sphere,0,.196,-.005,.04,.04,.01,deep)
 for(let s of [-1,1]){
  const lamp=(u,t,d=.021)=>{
   const y=.701+.061*u+(.134+.033*u)*t
   if(u<.711)return tail(s*(.399+.601*u/.711),y,d)
   const g=(u-.711)/.289
   return side(s,y+.018*g,back+g*(.087+.082*t),d*.538)
  }
  panel(29,7,(u,t)=>lamp(u,t),0x922032,'sheet',s>0)
  for(let i of [0,1]){
   cord(t=>lamp(t,i,.028),28,.009,0x651c26)
   cord(t=>lamp(i,t,.028),8,.009,0x601720)
  }
  for(let [a,b,c] of [[.028,.293,0x9b2433],[.341,.586,0xb92831],[.615,.956,0xc0363a]]){
   const unit=(u,t)=>lamp(blend(a,b,u),.112+t*.794,.037)
   panel(11,6,unit,c,'sheet',s>0)
   cord(t=>unit(.036+.945*t,.263),13,.006,0xe45754)
   for(let j of [.014,.978])cord(t=>unit(j,t),8,.008,0x8c1722)
  }
  panel(8,3,(u,t)=>lamp(.034+.221*u,.239+.361*t,.041),0xd17a71,'sheet',s>0)
  cord(t=>tail(s*(.668+.017*t),.552+.411*t,.021),17,.006,shadow)
  cord(t=>tail(s*(.72+.174*t),.334+.011*t,.021),9,.016,0x9c2430)
 }
 for(let j of [-1,1]){
  const x=.571+.074*j*.53
  post(q,x,.216,-2.196,.037,.193,dark).rotation.x=pi*.5
  post(q,x,.216,-2.296,.034,.024,metal,'sheet').rotation.x=pi*.5
  post(q,x,.216,-2.31,.027,.018,black).rotation.x=pi*.5
 }
 // The centre extends beyond the curved panel with raised end caps.
 const spoiler=(u,t)=>{
  const k=(u*2-1)*.906
  const pts=tail(k,h)
  return [pts[0],h+.021+.04*t+.011*k*k,pts[2]+.081-.139*t]
 }
 panel(32,5,spoiler,shadow,'sheet')
 cord(t=>spoiler(t,1),32,.012,dark)
 cord(t=>spoiler(t,0),32,.014,deep)
 for(let i of [0,1])cord(t=>spoiler(i,t),6,.012,shadow)
}
