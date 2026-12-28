// Street View source: Blue crossover outside Hashem’s (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=C0iPH-HJL9LmnEvwVtqcbg&heading=279&pitch=-3&fov=25.83
// Blue crossover behind the white car. The hub, wiper, spoiler ends
// and both red light clusters put the rear at an angle to the shop.
// At this part of the apron the left rear tyre is appreciably lower.
{
 const x0=292.923,z0=114.692,a=-1.717
 const park=group(x0,.406,z0,a,euston)
 const q=group(0,0,0,0,park)
 q.rotation.set(-.02742,0,-.1334,'ZXY')
 const ca=Math.cos(a),sa=Math.sin(a)
 function grade(x,z){
  return shopFrontH(x0+ca*x+sa*z,z0-sa*x+ca*z)-park.position.y
 }
 function contact(x,z){
  const p=v(x,0,z).applyQuaternion(q.quaternion)
  return grade(p.x,p.z)-p.y
 }
 // Project the soft edge onto the curved surface, leaving the body on
 // the sprung plane through the four wheel centres.
 function under(w,d){
  const g=new T.PlaneGeometry(w,d,11,19)
  g.rotateX(-pi/2)
  const p=g.attributes.position
  for(let k=0;k<p.count;k++)p.setY(k,grade(p.getX(k),p.getZ(k))+.011)
  part(park,g,0,0,0,1,1,1,0xffffff,'shade')
 }
 under(2.57,5.769)
 under(2.146,5.129)
 const paint=0x254787,glint=0x475c90,low=0x182e55
 const belt=z=>1.019-.057*z-.159*softstep(.691,2.21,z)+.017*Math.cos(z*4)
 const spec={
  paint,glint,low,belt,contact,glass:0x1f2836,
  tail:[-1.881,-2.146],toe:[1.856,2.122],sill:.263,rocker:.392,
  half:z=>.875-.103*softstep(1.39,2.045,Math.abs(z))+.021*softstep(.769,.267,Math.abs(Math.abs(z)-1.29)),
  flank:(y,z,d)=>-.027*softstep(.536,.348,y)+.029*Math.exp(-((d-.091)**2)/.011)
   -.031*Math.exp(-((y-.52+.042*z)**2)/.021)-.013*Math.exp(-((d-.154)**2)/.006),
  radius:.344,axles:[-1.283,1.285],track:.759,alloy:.211,rim:.043,wheelWidth:.222,
  metal:0xacb3bd,spokes:Array.from({length:5},()=>[.019,.036,.027,false]),
  nose:.901,top:[-1.377,.09],archTop:u=>1.425+.073*Math.sin(u*pi)+.012*u,
  roofWidth:u=>.647+.019*Math.sin(pi*u),backSweep:.091,crown:.037,
  glassEdge:[.031,.932,.063,.953],spoiler:.173
 }
 parkCustom(park,'Blue crossover on the shop apron',1.817,4.292,1.601,paint)
 const kit=shopCoachwork(q,spec)
 const {panel,cord,blend,side,end,stripe,bead,black,seal,silver,bright,lamp,red}=kit
 const {pane,contour,aerial,mirror,handle,cut,rail}=shopCanopy(q,spec,kit)
 aerial(.161,.079)
 for(let s of [-1,1]){
  pane(s,[[-1.205,.366,.478],[-1.069,.266,.673],[-.83,.177,.816],[-.619,.131,.868],
   [-.173,.116,.917],[.071,.129,.878],[.14,.106,.762],[.772,.084,.112]],black,'plain',.007)
  pane(s,[[-1.164,.393,.426],[-1.014,.297,.677],[-.827,.208,.752],[-.816,.243,.35]],0x1c2e44)
  pane(s,[[-.858,.334,.362],[-.786,.192,.783],[-.549,.163,.841],[-.117,.115,.879],[-.019,.159,.193]],0x2a3e54)
  pane(s,[[.002,.156,.225],[.018,.136,.832],[.07,.127,.803],[.537,.103,.394],[.766,.118,.129]],0x324b58)
  contour(s,[[-.006,.11],[-.034,.872]],.036,seal)
  contour(s,[[-.843,.22],[-.788,.756]],.017,seal)
  contour(s,[[-1.184,.379],[-1.077,.266],[-.741,.133],[-.031,.081],[.793,.046]],.012,silver)
  rail(s,.058,.945,.036,.019,black)
  mirror(s,.642,paint)
  handle(s,.092,belt(.092)-.133,paint)
  handle(s,-.83,belt(-.83)-.107,paint)
  cut(s,[[.78,belt(.78)],[.737,.717],[.671,.393],[-.717,.391]])
  cut(s,[[-.061,belt(-.061)],[-.057,.384]])
  cut(s,[[-1.108,belt(-1.108)],[-1.112,.823],[-.829,.614],[-.704,.39]])
  cord(t=>side(s,-.823+1.653*t,.362-.026*t,.016),17,.016,glint)
  // Blades come to a point high above the arch and broaden over
  // the tailgate. The little clear part is inset in the red lens.
  panel(9,4,(u,t)=>{
   const z=-1.88+.371*u
   return side(s,z,blend(.871+.183*u,1.095-.036*u,t),.023)
  },red,'clearcoat',s>0)
  panel(4,5,(u,t)=>{
   const a=side(s,-1.88,.871+.224*t,.023)
   const b=end(-1,s*.977,.712+.214*t,.033)
   return a.map((v,i)=>blend(v,b[i],u))
  },red,'clearcoat',s<0)
  cord(t=>side(s,-1.876+.323*t,1.033+.014*t,.029),10,.018,lamp)
  const twin=(e,rows,col,off=.027,m='sheet')=>stripe(e,s===1?rows:rows.reverse().map(([x,l,h])=>[-x,l,h]),col,m,off)
  twin(-1,[[.392,.776,.847],[.443,.761,.895],[.887,.65,.924],[1,.728,.927]],red,.032,'clearcoat')
  twin(-1,[[.459,.808,.844],[.858,.739,.886],[1,.872,.92]],lamp,.044)
  twin(-1,[[.579,.741,.758],[.777,.717,.794],[.819,.686,.792]],0xc6b5a2,.053)
  twin(1,[[.263,.643,.819],[.739,.583,.863],[.926,.699,.854],[1,.834,.856]],0x435263,.02,'clearcoat')
  twin(1,[[.351,.662,.737],[.661,.616,.831],[1,.829,.84]],bright,.032)
  cord(t=>side(s,1.854-.358*t,.777+.094*t,.021),7,.023,silver)
  bead(-1,[[.641*s,.134],[.924*s,.151]],.025,red,.046)
 }
 stripe(-1,[[-1,.014,.289],[-.641,.022,.218],[.641,.022,.218],[1,.014,.289]],black)
 stripe(-1,[[-.972,.193,.223],[-.392,.183,.213],[.392,.183,.213],[.972,.193,.223]],silver,'sheet',.041)
 stripe(-1,[[-.329,.412,.612],[-.183,.358,.67],[.183,.358,.67],[.329,.412,.612]],low,'clearcoat',.032)
 stripe(-1,[[-.193,.439,.63],[.193,.439,.63]],0x7382a0,'plain',.044)
 bead(-1,[[-.798,.678],[-.732,.408],[-.49,.328],[.49,.328],[.732,.408],[.798,.678]],.007,low,.016)
 stripe(1,[[-.647,.737,.837],[-.391,.255,.855],[.391,.255,.855],[.647,.737,.837]],black)
 for(let y of [.308,.403,.498,.593])bead(1,[[-.414,y],[.414,y]],.012,0x3a424e)
 bead(1,[[-.596,.712],[-.327,.683],[0,.648],[.327,.683],[.596,.712]],.025,silver,.038)
 for(let sign of [-1,1]){
  const b=new T.TorusGeometry(.047,.009,6,17)
  part(q,b,...end(sign,0,sign<0?.846:.672,.046),1.13,.773,1,bright,'sheet')
 }
}
