// Street View source: Rear lamps and five-spoke wheels (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=PF4-XKFeupkkzjSz8T0aEQ&heading=181&pitch=-3&fov=29.72
// The bright window strip kinks upwards under the rear quarter
// window, ending before the black tailgate glass. The back panes
// are tinted darker than the front pair.
{
 const rear=t=>-2.153+.493*t-.04*Math.sin(t*pi)
 const front=t=>1.186-.865*t+.043*Math.sin(t*pi)
 const roof=z=>1.667-.032*(z+.713)**2
 const cabin=(s,z,t,d=0)=>{
  const flare=.021*Math.sin(pi*t)
  const x=blend(skin(edge(z),z),.679-.025*(z+.727)**2,t)+flare
  return [s*(x+d),blend(edge(z),roof(z)-.058,t),z]
 }
 const screen=(s,u,t,d=0)=>{
  const z=s>0?front(t):rear(t)
  let [x,y]=cabin(1,z,t)
  return [x*u,y+(.033+.025*t)*(1-u*u),z+s*((1-u*u)*.071+d)]
 }
 for(let s of [-1,1]){
  panel(32,12,(u,t)=>cabin(s,blend(rear(t),front(t),u),t),body,'clearcoat',s>0)
  panel(24,12,(u,t)=>screen(s,2*u-1,t),deep,'sheet',s<0)
  panel(19,9,(u,t)=>screen(s,1.917*(u-.5),.046+.903*t,.005),seal,'plain',s<0)
  panel(19,9,(u,t)=>screen(s,1.822*(u-.5),.102+.789*t,.014),
   s===1?0x4d6067:0x1d293b,'autoGlass',s<0)
  // The A, B, and C pillars are exposed gaps between the glass panels.
  for(let [back0,back1,forward0,forward1,c,t0,t1] of [
   [-1.451,-1.563,-1.038,-.932,0x303c49,.144,.785],
   [-.972,-.872,-.115,-.241,glass,.086,.907],
   [-.05,-.153,.954,.292,0x4d626b,.081,.892]]){
   const pt=(u,v,depth=.012)=>{
    const t=blend(t0,t1,v)
    const low=blend(back0,forward0,u),hi=blend(back1,forward1,u)
    const z=blend(low,hi,v)
    return cabin(s,z,t+(back0<-1?.209*(1-u)*(1-v):0),depth)
   }
   panel(8,5,(u,v)=>pt(u,v,.006),seal,'plain',s>0)
   panel(8,5,(u,v)=>pt(.025+.951*u,.052+.89*v,.017),c,'autoGlass',s>0)
   cord(t=>pt(t,1,.014),7,.019,seal)
   cord(t=>pt(t,0,.015),7,.016,seal)
  }
  for(let [z0,z1] of [[-.089,-.19],[-1.008,-.905]]){
   panel(3,8,(u,t)=>cabin(s,blend(z0,z1,t)+(u-.5)*.097,.087+.801*t,.014),seal,'plain',s>0)
  }
  cord(t=>{
   const z=blend(-1.561,1.009,t)
   return cabin(s,z,.067+.296*softstep(-1.036,-1.554,z),.025)
  },24,.013,satin)
  cord(t=>cabin(s,blend(-1.54,.309,t),.902-.067*softstep(-.887,-1.569,blend(-1.54,.309,t)),.012),17,.009,ash)
  // Door gaps follow the shoulder before curving past the wheel opening.
  for(let [top,low,base] of [[1.021,.897,.362],[-.072,-.105,.367],[-1.369,-.887,.428]]){
   cord(t=>{
    const z=blend(low,top,Math.sin(t*pi*.5)),h=blend(base,edge(z),t)
    return side(s,z,Math.max(h,floor(z)+.036),.007)
   },12,.005,seal)
  }
  for(let z of [-.879,-.012]){
   const y=edge(z)-.132
   const h=group(s*skin(y,z),y,z,s*pi*.5,q)
   box(h,0,0,.009,.18,.046,.021,seal)
   box(h,0,.006,.033,.204,.033,.046,body,'clearcoat')
   box(h,.007,.024,.038,.156,.005,.036,highlight)
  }
  const mirror=group(s*.841,1.089,.819,s*pi*.5,q)
  box(mirror,-s*.034,.031,.021,.167,.114,.081,seal)
  beam(mirror,[0,-.03,.017],[s*.074,.01,.16],.035,seal)
  const shell=new T.SphereGeometry(1,13,8)
  part(mirror,shell,s*.057,.052,.174,.105,.074,.13,body,'clearcoat')
  part(mirror,shell,s*.107,.051,.178,.069,.058,.105,seal)
  part(mirror,shell,s*.131,.052,.178,.051,.049,.101,0x657682,'displayGlass')
 }
 panel(16,25,(u,t)=>{
  const z=blend(rear(1),front(1),t)
  const [x,y]=cabin(1,z,1)
  const d=2*u-1
  return [x*d,y+.058*(1-d*d),z+.071*(1-d*d)*(2*t-1)]
 },body,'clearcoat',true)
 for(let s of [-1,1]){
  const bar=t=>{const z=-1.593+t*1.948;return [s*.562,roof(z)+.019+.017*Math.sin(t*pi),z]}
  cord(bar,19,.016,seal)
  for(let t of [.031,.453,.974]){
   const [x,y,z]=bar(t)
   box(q,x,y-.038,z,.048,.069,.121,ash)
  }
 }
 const aerial=group(.047,1.653,-1.173,0,q)
 box(aerial,0,.027,0,.073,.071,.188,seal)
 post(aerial,0,.128,-.063,.011,.241,seal).rotation.x=-.488
 // Only the outside edge of the nose is visible from the street.
 panel(21,10,(u,t)=>{
  const z=blend(front(0),2.009,t),a=2*u-1
  return [skin(edge(z),z)*a,edge(z)+(.033+.043*t)*(1-a*a),z+.071*(1-a*a)]
 },body,'clearcoat',true)
 for(let s of [-1,1]){
  const pt=(u,t)=>{
   const z=blend(1.519,2.007,u),y=edge(z)-.035-.144*t*(.13+.87*u)
   return side(s,z,y,.012)
  }
  panel(9,3,pt,0xb3bec1,'displayGlass',s>0)
  cord(u=>pt(u,.898),7,.013,ash)
 }
}
