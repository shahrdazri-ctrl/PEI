// Street View source: Side glass below the switch boxes (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=MyGhnbGPXUgig7nyU27Vlg&heading=111&pitch=-4&fov=26.03
// Blacked-out centre post, a separate fixed pane in the back door
// and two slim drops down to the pressed line below the handles.
const cowl=1.021,rear=-1.934
const frontEdge=t=>blend(cowl,.112,t)+.097*Math.sin(pi*t)
const rearEdge=t=>blend(rear,-.941,t)-.107*Math.sin(pi*t)
const rail=z=>.596-.044*(z+.377)**2
const roofY=z=>1.415-.082*(z+.425)**2
function flank(s,z,t,off=0){
 const top=shoulder(z)
 const x=blend(profile(z,top),rail(z),t)+.045*Math.sin(pi*t)
 return [s*(x+off),blend(top,roofY(z),t),z]
}
function pane(s,u,t,off=0){
 return flank(s,blend(rearEdge(t),frontEdge(t),u),t,off)
}
function wind(s,u,t,off=0){
 const k=2*u-1,r=1-k*k
 const z=s>0?frontEdge(t):rearEdge(t)
 const [x,y]=flank(1,z,t)
 return [x*k,y+(.028+.035*t)*r,z+s*((.103+.039*t)*r+off)]
}
{
 const roof=(u,t)=>{
  const k=u*2-1,z=blend(rearEdge(1),frontEdge(1),t),r=1-k*k
  return [k*rail(z),roofY(z)+(.063+.009*Math.sin(pi*t))*r,z+.142*r*(2*t-1)]
 }
 panel(25,19,roof,body,'clearcoat',true)
 for(let s of [-1,1]){
  const u=s>0?.963:.037
  cord(t=>roof(u,t),21,.012,deep)
  cord(t=>roof(u-s*.019,t),21,.008,light)
  panel(32,11,(u,t)=>pane(s,u,t),body,'clearcoat',s>0)
  const end=t=>-1.293+.272*t*t-.064*Math.sin(pi*t)
  const start=t=>frontEdge(t)-.114+.073*t
  const rubber=(u,t,off=.012)=>{
   const f=.889*t+.025
   return flank(s,blend(end(f),start(f),u),f,off)
  }
  panel(29,11,rubber,seal,'plain',s>0)
  const postZ=t=>-.236-.05*t
  const fixed=t=>-1.021+.103*t
  const under=t=>.062+.809*t
  const bounds=[
   [t=>end(t)+.023,t=>fixed(t)-.019,0x1a2635],
   [t=>fixed(t)+.022,t=>postZ(t)-.069,0x202b3b],
   [t=>postZ(t)+.071,t=>start(t)-.04,glass]
  ]
  for(let [a,b,c] of bounds){
   function win(u,t){
    const f=under(t)
    return flank(s,blend(a(f),b(f),u),f,.023)
   }
   panel(14,9,win,c,'autoGlass',s>0)
   cord(t=>win(t,0),13,.006,metal)
   cord(t=>win(t,1),13,.008,seal)
   for(let u of [0,1])cord(t=>win(u,t),9,.009,dark)
  }
  cord(t=>rubber(t,0,.019),31,.008,metal)
  cord(t=>rubber(t,1,.019),31,.01,shadow)
  cord(t=>pane(s,1,t,.003),19,.012,light)
  for(let edge of [0,1])cord(t=>rubber(edge,t,.014),14,.015,dark)
  for(let seam of [t=>-.925-.364*t**2,t=>-.236+.004*t,t=>.865+.023*t]){
   cord(t=>{
    const z=seam(t)
    return side(s,blend(.234,shoulder(z),t),z,.008)
   },25,.0047,shadow)
  }
  for(let z of [-.987,-.073]){
   const y=shoulder(z)-.136
   const h=group(...side(s,y,z,.017),s*pi*.5,q)
   h.rotation.order='YXZ'
   h.rotation.z=s*.009
   part(h,sphere,0,0,0,.075,.044,.012,dark)
   part(h,sphere,0,0,.019,.094,.018,.021,black)
   box(h,0,.009,.026,.151,.011,.017,metal,'sheet')
   for(let k of [-1,1])box(h,k*.078,0,.008,.028,.032,.029,shadow)
  }
  const small=group(...side(s,.811,.996,.021),s*pi*.5,q)
  part(small,sphere,0,0,0,.025,.024,.008,deep)
  beam(small,[-.031,.015,.01],[.003,-.024,.01],.006,metal)
  beam(small,[.031,.015,.011],[.003,-.024,.011],.006,chrome)
  // Short dark base with a painted shell. The mirror looks rearward.
  const mirror=group(s*.863,1.002,.688,-s*.119,q)
  beam(mirror,[-.118*s,-.047,.03],[s*.014,.033,-.003],.038,seal)
  part(mirror,sphere,.03*s,.036,0,.119,.063,.087,dark)
  part(mirror,sphere,.027*s,.059,.009,.116,.052,.078,deep,'sheet')
  part(mirror,sphere,s*.027,.037,-.047,.107,.047,.035,metal,'sheet')
  part(mirror,sphere,s*.027,.036,-.056,.099,.04,.031,screen,'sheet')
  box(mirror,.079*s,.042,.067,.118,.014,.017,metal)
  // Front and rear glass bow toward the centre. Keep a narrow
  // painted border around each continuous seal.
  const sign=s<0
  panel(28,12,(u,t)=>wind(s,u,t),body,'clearcoat',sign)
  const frame=(u,t,b=.014)=>wind(s,.037+.926*u,.044+.886*t,b)
  panel(26,10,frame,black,'plain',sign)
  panel(26,10,(u,t)=>frame(.036+u*.928,.053+.898*t,.022),
   s>0?screen:0x1b2937,'autoGlass',sign)
  for(let i of [0,1]){
   cord(t=>frame(t,i,.014),26,.01,dark)
   cord(t=>frame(i,t,.014),13,.01,dark)
  }
  if(s===1)for(let k of [-1,1])cord(t=>frame(.512+k*(.034+.409*t),.068+.023*t,.027),16,.009,seal)
  else for(let j=0;j<8;j++)cord(t=>frame(.079+.842*t,.127+.097*j,.024),18,.0028,0x313636)
 }
 const fin=group(0,1.4,-1.018,0,q)
 part(fin,sphere,0,.024,0,.056,.027,.111,deep)
 for(let s of [-1,1]){
  face(fin,[[s*.044,.029,.096],[s*.026,.095,-.048],[s*.033,.102,-.084],[s*.048,.016,-.084]],shadow,'sheet')
 }
 box(fin,0,.063,-.07,.058,.071,.037,dark)
}
