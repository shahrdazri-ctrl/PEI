// Street View source: Hatchback and planting (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ab5YCdIfTj5fdgIRdaAy9Q&heading=118&pitch=-8&fov=30.2
// The small upper grille has a bright border and a shallow point at
// the bottom. The lower opening curves out into the two fog recesses.
// Each headlamp sweeps back along the wing from the painted bumper.
{
 const top=belt(hoodZ)
 const bow=(u,y,offset=0)=>{
  const bulge=.196+.03*Math.sin(softstep(.242,.701,y)*pi)
  return [u*profile(hoodZ,y),y,hoodZ+bulge*(1-u*u)+offset]
 }
 const lid=(u,t)=>{
  const k=2*u-1
  const front=bow(k,top),back=light(1,u,0)
  const z=blend(front[2],back[2],t)
  const y=blend(top,back[1],t)+.021*Math.sin(pi*t)*(1-k*k)
  const borderZ=blend(hoodZ,cowl,t),cap=belt(borderZ)
  const width=profile(borderZ,cap)
  return [k*width,y+(cap-blend(top,belt(cowl),t))*Math.pow(k,4),z]
 }
 panel(36,17,lid,body,'clearcoat')
 panel(38,24,(u,t)=>bow(u*2-1,blend(sill(hoodZ)-.018,top,t)),body,'clearcoat')
 cord(t=>bow(t*2-1,top-.006,.009),34,.0065,deep)
 for(let s of [-1,1]){
  const crease=t=>lid(.5+s*(.289+.036*t),t)
  cord(crease,22,.006,lit)
  cord(t=>lid(.5+s*(.379+t*.058),t),21,.003,deep)
 }
 // A rim around a very fine, nearly black mesh.
 const grille=(u,t,lift)=>{
  const x=u*2-1
  const wide=.366+.067*t+.017*Math.sin(pi*t)
  const y=.509+.024*x*x+.157*t-.013*x*x*t
  return bow(x*wide,y,lift)
 }
 panel(28,7,(u,t)=>grille(u,t,.019),black,'plain')
 for(let e of [0,1]){
  cord(t=>grille(t,e,.028),22,.013,chrome)
  cord(t=>grille(e,t,.028),9,.013,rim)
 }
 for(let j=1;j<21;j++)cord(t=>grille(j/21,t,.024),4,.0031,0x333a40)
 for(let j=1;j<4;j++)cord(t=>grille(t,j/4,.025),17,.003,seal)
 const mark=group(0,.593,2.072,0,q)
 part(mark,new T.SphereGeometry(1,20,9),0,0,0,.073,.038,.013,rim,'sheet')
 part(mark,new T.SphereGeometry(1,20,9),0,0,.009,.062,.029,.011,0x25313a)
 sign(mark,0,0,.022,.097,.049,'rgba(0,0,0,0)',(g,t)=>{
  t('KIA',.048,.024,.042,.093,'#d3dae1','bold')
 })
 const vent=(u,t,off)=>bow((u*2-1)*(.672-.214*t+.015*Math.sin(t*pi)),
  .217+t*.183-.018*t*(2*u-1)**4,off)
 panel(24,8,(u,t)=>vent(u,t,.026),0x11151c,'plain')
 for(let j=0;j<4;j++)cord(t=>vent(t,j*.247,.029),24,.008,j?seal:dark)
 for(let i of [0,1])cord(t=>vent(i,t,.033),8,.013,deep)
 // The outer corners of the lights extend past the nose onto the
 // curved apron. The return uses the side panel surface exactly.
 for(let s of [-1,1]){
  const lamp=(u,t,r)=>{
   // Stay on the face until the outer wrap. Crossing the hood
   // there would leave a pointed triangle at the wing.
   const unit=.534+.068*t+.494*u+.086*u**4
   const rise=.639+.091*u+.048*u**4-.024*(1-softstep(0,.22,u))
   const y=blend(.511+.052*u-.022*Math.sin(u*pi),rise,t)
   const offset=r*(1-.719*softstep(.919,1.026,unit))
   if(unit<=1)return bow(s*unit,Math.min(top-.003,y),offset)
   const z=hoodZ-(unit-1)*1.64
   return side(s,Math.min(y,belt(z)-.007),z,r*softstep(.972,1.139,unit)+.003)
  }
  panel(24,8,(u,t)=>lamp(u,t,.011),seal,'plain',s<0)
  panel(20,7,(u,t)=>lamp(.045+.909*u,.121+.754*t,.024),0x839aaa,'glass',s<0)
  for(let k=0;k<2;k++){
   const u=k?.523:.276,r=k?.102:.119
   panel(13,4,(a,t)=>lamp(u+r*t*Math.cos(tau*a),.426+.278*t*Math.sin(tau*a),.039),
    k?0x9eb8cc:0xb5cfdb,'sheet',s>0)
   cord(t=>lamp(u+r*Math.cos(t*tau),.426+.287*Math.sin(t*tau),.038),15,.006,steel)
  }
  panel(6,6,(u,t)=>lamp(.84+.099*u,.143+.624*t,.036),0xc78850,'sheet',s<0)
  for(let e of [0,1])cord(t=>lamp(t,e,.029),24,.008,e?lit:seal)
  cord(t=>lamp(.11+.682*t,.193,.045),16,.008,rim)
  const pocket=(u,t,r)=>bow(s*(.692+.202*u-.049*t),.253+.041*u+.115*t,r)
  panel(10,6,(u,t)=>pocket(u,t,.018),deep,'sheet',s<0)
  panel(9,6,(u,t)=>pocket(.095+.827*u,.175+.682*t,.023),dark,'plain',s<0)
  cord(t=>pocket(.121+.705*t,.231,.028),9,.009,lit)
 }
 // The side views show only the end of the hatch and a small part
 // of each rear light, immediately behind the rear quarter glass.
 const tail=(x,y,extra=0)=>[x*profile(tailZ,y),y,tailZ-.113*(1-x*x)-extra]
 panel(30,19,(u,t)=>tail(u*2-1,blend(sill(tailZ)-.021,belt(tailZ),t)),body,'clearcoat',true)
 for(let s of [-1,1]){
  const marker=(u,t)=>{
   const x=.654+.427*u+.079*t,y=.666+.422*t-.042*u
   if(x<=1)return tail(s*x,y,.021)
   return side(s,y,tailZ+(x-1)*1.163,.013)
  }
  panel(16,10,marker,red,'sheet',s>0)
  panel(12,2,(u,t)=>marker(u,.461+t*.144),0xbba9a1,'glass',s>0)
 }
 cord(t=>tail(t*2-1,.325,.014),24,.015,deep)
}
