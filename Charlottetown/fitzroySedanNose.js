// Street View source: Headlamps through the guy wires (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=HzExHrZ_ecJ_LvdqBobLlw&heading=168&pitch=-6&fov=25.96
// Shallow grille on a curved face. The lamps run from the grille
// around the bend, ending on the wing. A short black fitting hangs
// below the centre of the lower intake in the Fitzroy photos.
{
 const edge=shoulder(front),tip=(u,y,n=0)=>{
  const f=.234+.044*Math.sin(softstep(.194,.812,y)*pi)
  return [u*profile(front,y),y,front+f*(1-u*u)+n]
 }
 function hood(u,t){
  const k=u*2-1,z=blend(front,cowl,t),y=shoulder(z)
  const base=wind(1,u,0),nose=tip(k,edge)
  const high=.018*Math.sin(pi*t)*Math.exp(-((Math.abs(k)-.698)**2)*137)
  return [k*profile(z,y),y+(.028*t+.019*Math.sin(pi*t))*(1-k*k)+high,
   blend(nose[2],base[2],t)]
 }
 panel(38,16,hood,body,'clearcoat')
 panel(38,17,(u,t)=>tip(u*2-1,blend(sill(front),edge,t)),body,'clearcoat')
 cord(t=>tip(t*2-1,edge-.006,.004),38,.006,shadow)
 for(let s of [-1,1]){
  cord(t=>hood(.5+s*(.328+.033*t),t),18,.004,light)
  cord(t=>hood(.5+s*(.401+.037*t),t),18,.0045,deep)
 }
 const top=(u,t,d=.013)=>tip((u*2-1)*(.614+.024*t),edge-.158+.151*t,d)
 panel(26,6,top,black,'plain')
 for(let j of [0,.38,.72,1]){
  cord(t=>top(t,j,.022),28,j?.006:.009,j>.6?chrome:metal)
 }
 for(let j=1;j<22;j++)cord(t=>top(j/22,t,.02),3,.004,dark)
 const crest=group(0,edge-.082,tip(0,edge-.082,.033)[2],0,q)
 part(crest,sphere,0,0,0,.083,.083,.016,chrome,'sheet')
 part(crest,sphere,0,0,.011,.067,.067,.016,seal)
 for(let s of [-1,1]){
  beam(crest,[.026*s,.065,.023],[0,.005,.026],.007,chrome)
  beam(crest,[.063*s,.033,.023],[s*.028,-.046,.023],.007,chrome)
  beam(crest,[s*.028,-.046,.023],[0,-.009,.026],.007,chrome)
 }
 const intake=(u,t,d=.019)=>{
  const x=(2*u-1)*(.917-.121*t)
  return tip(x,.251+.048*x*x+.166*t-.054*t*x*x,d)
 }
 panel(38,5,intake,black,'plain')
 for(let j=0;j<=4;j++)cord(t=>intake(t,j/4,.023),28,.005,j===0?lip:j===4?deep:dark)
 for(let j=0;j<30;j++)cord(t=>intake((j+.5)/30,t,.021),3,.0028,seal)
 for(let s of [-1,1]){
  // Vertical amber end, double silver reflectors and a clear lower band.
  function lens(u,t,d=.026){
   const h=edge-.153+.014*Math.cos(pi*u)+.141*t
   if(u<.617)return tip(s*(.601+.399*u/.617),h,d)
   const a=(u-.617)/.383,z=front-a*(.172+.057*t)
   return side(s,h+.031*a,z,d*.56)
  }
  const line=(a,b,y,z,off)=>(u,t)=>lens(blend(a,b,u),blend(y,z,t),off)
  panel(27,7,line(0,1,0,1,.024),shadow,'sheet',s<0)
  for(let i of [0,1]){
   cord(t=>lens(t,i,.032),26,.009,i?metal:chrome)
   cord(t=>lens(i,t,.032),7,.005,dark)
  }
  for(let [a,b] of [[.032,.386],[.412,.852]]){
   panel(12,5,line(a,b,.176,.906,.033),0x556b82,'sheet',s<0)
   const pt=lens((a+b)/2,.535,.047)
   const l=group(...pt,s*(b>.6?1.256:.541),q)
   part(l,sphere,0,0,0,.059,.046,.016,metal,'sheet')
   part(l,sphere,0,0,.009,.048,.036,.014,0x8d9caa,'sheet')
   part(l,sphere,0,0,.019,.029,.024,.009,0x70839a,'sheet')
   part(l,sphere,-.008,.013,.026,.016,.008,.005,chrome)
  }
  panel(5,5,line(.853,.964,.117,.922,.049),amber,'sheet',s<0)
  cord(t=>lens(.017+.946*t,.115,.054),23,.007,chrome)
  cord(t=>lens(.983,t,.051),5,.006,lip)
  cord(t=>intake(s>0?1:0,t,.027),9,.014,light)
  for(let r of [0,1])cord(t=>side(s,.418+.036*r+.004*t,front-.133*t,.009),7,.004,deep)
 }
 panel(34,2,(u,t)=>{
  const k=u*2-1,p=tip(k,sill(front))
  return [p[0],p[1]+.031*t,p[2]-.521*t]
 },dark,'plain')
 cord(t=>tip(2*t-1,.209,.012),32,.021,dark)
 // Shape only. The photographs do not resolve its exact function.
 beam(q,[.02,.253,2.22],[.026,.154,2.266],.022,dark)
 for(let i=0;i<3;i++){
  const h=.159-i*.052
  part(q,sphere,i%2?.044:.015,h,2.282,.035,.045,.026,black)
  beam(q,[.018,h-.01,2.281],[.027,h-.044,2.273],.012,seal)
 }
}
