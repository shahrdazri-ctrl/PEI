// Street View source: Kent gables at the college residence (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=zXGVABQhmIwYsnHM2-CAOQ&heading=136&pitch=9&fov=89.43
// Residence at Kent and Edward. Coordinates are in the same frame as
// the science wing survey. The corner windows turn toward the park.
// The hip behind the tall lights is visible from both streets. Most of
// the inner roof and the wall depth on the courtyard side are inferred.
{
 const red=0x8b4d45,sand=0xede3d2,cream=0xebe5d5,roof=0x6a665e
 const whiteMetal=0xe9e6da,seal=0x665e54
 const siding=new Set()
 function mainWall(q,w,d,brickTop=4.266,eave=6.694){
  if(brickTop<0)siding.add(q)
  if(w<=2.01)recordParcel(q,0,-d/2,w,d)
  // Extend the structural core into the ground. The narrow concrete
  // plinth rises above the lawn on the park side.
  box(q,0,(brickTop-2.637)/2,-d/2,w,brickTop+2.637,d,brickTop<0?sand:red,brickTop<0?'side':'faceBrick')
  box(q,0,(brickTop+eave)/2,-d/2,w+.016,eave-brickTop,d+.024,sand,'side')
  box(q,0,-2.263,-d/2,w+.061,.682,d+.061,0xac9c88,'cement')
  box(q,0,(6.945+eave)/2,-d/2,w+.013,6.945-eave,d+.133,cream,'side')
  for(let s of [-1,1])box(q,s*w*.5,5.464,.026,.094,2.397,.096,cream)
  fascia(q,w,eave)
 }
 function fascia(q,w,y){
  box(q,0,y-.044,.101,w+.402,.082,.508,cream)
  box(q,0,y+.055,.329,w+.634,.167,.099,whiteMetal)
  box(q,0,y+.166,.364,w+.681,.069,.089,seal)
  box(q,0,y+.13,.409,w+.662,.061,.063,cream)
 }
 function drain(q,x){
  post(q,x,2.497,.115,.052,8.357,whiteMetal)
  beam(q,[x,6.486,.114],[x,6.682,.348],.052,whiteMetal)
  beam(q,[x,-1.649,.114],[x,-1.905,.384],.054,whiteMetal)
  beam(q,[x,-1.905,.384],[x,-1.911,.614],.054,whiteMetal)
  for(let y of [-1.468,.222,2.672,4.329,6.118])post(q,x,y,.114,.064,.034,0xcec5b4)
 }
 function sash(q,x,level,w,n,shade,large=false){
  const b=[.313,3.293,6.218][level],h=large?(level===2?1.842:1.978):1.337
  const a=group(x,b-h*.5,.054,0,q),trim=level===2&&!large?.082:.053
  box(a,0,0,0,w+.036,h+.034,.064,0x393b40)
  if(level!==2&&!large&&!siding.has(q)){
   box(a,0,h*.5+.101,-.026,w+.164,.194,.064,0x743f39,'faceBrick')
   const nBricks=Math.round((w+.162)/.083)
   for(let i=1;i<nBricks;i++)box(a,(i/nBricks-.5)*(w+.162),h*.5+.102,.009,.008,.186,.011,0xb09a86)
  }
  for(let k=0;k<n;k++){
   const u=w*((k+.5)/n-.5)
   const f=Array.isArray(shade)?shade[k]:shade
   const col=level===2?0xe4dbc9:level?0xbdae99:0xb4a497
   part(a,plane,u,0,.035,w/n-.045,h,1,level===2?0x647484:0x3a4756,'glass')
   if(f>0){
    box(a,u,h*(1-f)*.5,.043,w/n-.056,h*f,.018,col)
    box(a,u,h*(.5-f),.053,w/n-.056,.023,.014,0x8c837b)
   }
   if(!large&&f>.25){
    for(let i=1;i<Math.floor(f*h/.047);i++)box(a,u,h*.5-i*.047,.056,w/n-.066,.007,.008,0x8b8278)
   }
   if(large&&f>0){
    for(let i=-2;i<=2;i++)box(a,u+i*w/n*.146,h*(1-f)*.5,.059,.019,h*f,.017,0x9b8b81)
   }
   part(a,plane,u,0,.071,w/n-.037,h,1,level===2?0x8da6bc:0x49546a,'displayGlass')
  }
  for(let k=0;k<=n;k++)box(a,w*(k/n-.5),0,.098,k===0||k===n?trim:.078,h+.047,.069,whiteMetal)
  for(let y of [-h/2,h/2,large?-.544:.018])box(a,0,y,.102,w+trim,large?.081:.049,.078,cream)
  if(large&&!level)for(let j of [-1,0,1])box(a,j*w/3,-.753,.106,.046,.419,.056,cream)
  box(a,0,-h/2-.031,.083,w+.128,.049,.153,0xcbbead,'cement')
  if(level===2&&!large)box(a,0,h/2+.061,.064,w+.179,.096,.125,whiteMetal)
 }
 function vent(q,x,y){
  box(q,x,y,.116,.387,.278,.224,0x8d8c81)
  box(q,x,y+.08,.17,.412,.216,.298,0xc4bdac).rotation.x=.482
  for(let i=0;i<4;i++)box(q,x,y-.122+i*.034,.249,.33,.018,.033,iron)
 }
 function triangle(q,w,top,rise,depth){
  const H=top+rise
  face(q,[[-w/2,top-.078,.183],[w/2,top-.078,.183],[0,H,.183]],sand,'side')
  for(let s of [-1,1]){
   const slant=Math.atan2(rise,w/2)
   const f=group(w*s/4,top+rise/2,.219,0,q)
   f.rotation.z=-s*slant
   const l=Math.hypot(w/2,rise)
   box(f,0,.059,.102,l+.202,.179,.257,cream)
   box(f,0,.18,.15,l+.213,.081,.181,whiteMetal)
   box(f,0,.223,-depth/2+.213,l+.22,.061,depth+.121,roof,'roof')
   box(f,0,.026,.24,l+.242,.036,.033,0xd4cab8)
  }
  for(let i=0;i<4;i++)box(q,0,H-.367-i*.103,.214,.21+i*.212,.056,.034,0x817568)
 }
 function hip(q,w,d,y,h){
  const u=w*.5+.289,v=d*.5+.279,t=y+h
  const c=[-u,y,.278],a=[u,y,.278],b=[u,y,-v-d/2],f=[-u,y,-v-d/2]
  const k=Math.max(0,u-v),l=Math.max(0,v-u)
  const r=[-k,t,-d/2+l],s=[k,t,-d/2-l]
  for(let arr of [[c,a],[a,b],[b,f],[f,c]]){
   const [p,m]=arr,at=p=>[Math.sign(p[0])*k,t,-d/2+Math.sign(p[2]+d/2)*l]
   const near=at(p),far=at(m)
   face(q,near[0]===far[0]&&near[2]===far[2]?[p,m,near]:[p,m,far,near],roof,'roof')
   beam(q,p,near,.049,0x464143)
  }
  if(k+l>.019)beam(q,r,s,.062,roof)
 }
 const p=group(0,2.67,0,0,euston)
 const kent=(x,z)=>group(x,0,z,pi-.012,p)
 const park=(z,x)=>group(x,0,z,pi/2-.012,p)
 // The wide corner lights have shorter opening sashes under three
 // vertical panes. The ground floor has a second row of small lights.
 const tower=kent(446.224,263.246),end=park(266.439,449.465)
 box(tower,0,2.066,-3.179,6.486,9.39,6.403,red,'faceBrick')
 box(tower,0,-2.279,-3.179,6.524,.732,6.437,0x947d70,'cement')
 hip(tower,6.567,6.481,6.776,2.552)
 for(let a of [tower,end]){
  fascia(a,6.497,6.617)
  drain(a,a===tower?3.206:-3.15)
  for(let j=0;j<3;j++)sash(a,0,j,3.016,3,a===tower?[[.04,.04,.34],[.477,.11,.36],[.12,.923,.96]][j]:[[.21,.09,.72],[.09,.43,.81],[.06,.07,.29]][j],true)
  for(let s of [-1,1]){
   box(a,s*2.287,2.98,.082,.166,.201,.158,iron)
   box(a,s*2.287,2.948,.167,.114,.079,.049,0xb6a491)
  }
 }
 // Recessed beige strips between Kent gables. Left and right windows
 // differ in width and the upper wall carries one more vent at the west.
 for(let [x,z,w,lights] of [[423.181,264.291,2.472,[.083]],[433.578,264.259,3.178,[-.797,.767]],[442.26,264.362,1.566,[-.051]]]){
  const q=kent(x,z)
  mainWall(q,w,9.903,-1.91)
  for(let k of lights)for(let j=0;j<3;j++)sash(q,k,j,x<424?1.482:.861,x<424?2:1,[.34,.56,.64][j])
  if(x<424){
   vent(q,.995,-.032)
   box(q,-.497,4.031,.114,.175,.157,.239,iron)
  }
 }
 for(let [x,z,w,offsets] of [[428.226,262.991,7.674,[-1.194,1.233]],[438.367,263.131,6.476,[-1.312,1.154]]]){
  const q=kent(x,z)
  mainWall(q,w,11.19)
  for(let s of [-1,1])drain(q,s*(w/2-.055))
  triangle(q,3.406,6.851,1.1,4.166)
  for(let [k,u] of offsets.entries())for(let j=0;j<3;j++){
   const wide=x>433&&!k
   sash(q,u,j,wide?1.457:.918,wide?2:1,(x>433?[[.42,.41,.779],[.28,.09,.441]]:[[.05,.068,.327],[.11,.052,.89]])[k][j])
  }
  if(x<433){
   vent(q,3.121,.414)
   box(q,2.552,.478,.086,.238,.211,.174,0xe4e1d3)
  }
 }
 const west=kent(421.236,265.46)
 mainWall(west,2.761,5.697,4.245,6.494)
 drain(west,1.329)
 const lane=group(419.798,0,268.292,-pi/2-.012,p)
 fascia(lane,5.697,6.486)
 for(let j=0;j<3;j++)sash(lane,1.779,j,.886,1,[.44,.36,.1][j])
 box(lane,-1.011,3.038,.102,.186,.217,.204,iron)
 const step=group(421.443,0,273.75,-pi/2-.012,p)
 mainWall(step,5.65,8.289,4.152,6.472)
 box(step,-.315,.87,.079,.234,.324,.159,iron)
 post(step,-.315,.87,.174,.115,.082,0xfcecc8,'lamp').rotation.x=pi/2
 luminaire(step,-.315,.87,.213)
 box(west,0,6.61,-2.768,2.917,.267,5.763,sand,'side')
 // Step the hip back with the end wall, leaving no unsupported corner.
 hip(kent(432.905,263.171),20.674,11.056,6.868,1.665)
 hip(west,2.78,5.77,6.927,.672)
 hip(step,5.677,8.283,6.928,1.196)
 for(let [x,z,w] of [[423.176,264.279,2.494],[433.594,264.193,3.128],[442.257,264.284,1.504]]){
  const reveal=kent(x,z)
  box(reveal,0,6.834,.692,w,.159,1.344,cream)
  box(reveal,0,6.82,1.338,w,.155,.124,whiteMetal)
 }

 // Lower siding in the reveals between the four Edward gables.
 // The line of paired exhaust hoods is just above each pair of lights.
 const sideX=z=>449.21-.0117*(z-278.96)
 for(let [start,stop] of [[269.57,272.531],[285.249,288.551],[301.31,304.642],[317.836,320.921],[334.025,335.821]]){
  const z=(start+stop)/2,w=stop-start
  const q=park(z,sideX(z)-.827)
  mainWall(q,w+.197,10.441,-1.914)
  if(z<330)for(let j=0;j<3;j++)sash(q,.577,j,.914,1,[.23,.498,.547][j])
 }
 for(let [z,w,peak] of [[279.048,13.146,8.559],[294.965,12.991,8.656],[311.266,13.442,8.624],[327.551,13.307,8.581]]){
  const q=park(z,sideX(z))
  mainWall(q,w,11.216)
  triangle(q,4.04,6.871,peak-7.104,4.829)
  for(let s of [-1,1]){
   drain(q,s*(w/2-.039))
   for(let j=0;j<3;j++){
    sash(q,1.552*s,j,1.324,2,[[.52,.07],[.266,.169],[.971,.271]][j])
    sash(q,3.816*s,j,.826,1,[[.227,.096,.774],[.162,.671,.128]][s>0?0:1][j])
   }
   for(let y of [.531,3.61,6.398]){
    const hood=group(.333*s,y,.007,0,q)
    hood.scale.set(.684,.827,.619)
    vent(hood,0,0)
   }
  }
 }
 const e=park(302.867,sideX(302.867))
 hip(e,67.281,11.239,6.847,1.981)
 for(let z of [277.115,296.273,313.727,330.648]){
  const a=park(z,sideX(z))
  box(a,0,8.546,-4.803,.568,.471,.612,0x494443,'sheet')
  box(a,0,8.808,-4.803,.675,.088,.709,0x383637)
 }
 // On the far side of the last reveal, the projecting triple lights
 // return. The southern end is screened by trees and the site works.
 const far=park(338.969,448.459)
 box(far,0,2.066,-3.266,6.54,9.39,6.547,red,'faceBrick')
 box(far,0,-2.279,-3.266,6.574,.744,6.573,0xa99481,'cement')
 fascia(far,6.539,6.622)
 hip(far,6.588,6.594,6.77,2.525)
 drain(far,3.182)
 for(let j=0;j<3;j++)sash(far,0,j,3.001,3,[.16,.48,.12][j],true)

 // Foreshortened return behind the bins. The upper border of the brick
 // gives a separate check on the setback of each siding panel.
 const bay=kent(420.625,292.481),court=kent(427.465,292.846)
 mainWall(bay,5.26,11.866)
 mainWall(court,8.56,11.492,-1.91)
 hip(bay,5.34,11.866,6.891,1.29)
 hip(court,8.56,11.492,6.891,1.605)
 drain(bay,-2.494)
 for(let j=0;j<3;j++){
  sash(bay,-.69,j,1.433,2,[[.18,.31],[.02,.83],[.35,.18]][j])
  for(let k of [-.991,1.448])sash(court,k,j,.867,1,k>0?[.13,.93,.61][j]:[.15,.16,.62][j])
 }
 for(let y of [.685,3.626])box(bay,-.69,y,.076,.25,.213,.12,cream)
 const flank=group(418.02,0,298.37,-pi/2-.012,p)
 fascia(flank,11.861,6.694)
 for(let j=1;j<=2;j++)for(let x of [-2.252,-.331])sash(flank,x,j,.812,1,j===1?.21:.62)
 box(flank,-4.044,2.946,.078,.152,.247,.124,iron)
 const inner=kent(434.914,294.048)
 mainWall(inner,6.473,10.318,-1.91)
 hip(inner,6.471,10.318,6.887,1.367)
 for(let j=0;j<3;j++)for(let k of [1.59,2.741])sash(inner,k,j,.805,1,[.24,.181,.412][j])
 // Open portico. The canopy and outer pier can be separated from both
 // ends of the Kent loading apron. Leave the passage under it clear.
 const hood=group(416.847,0,297.804,pi-.012,p)
 box(hood,0,1.065,-1.949,2.626,.551,3.926,0xa56e60,'sheet')
 box(hood,0,1.393,-1.947,2.692,.139,3.967,0x99877a,'sheet')
 box(hood,0,.755,-1.944,2.584,.073,3.899,0xc3ae94,'side')
 for(let z of [-.39,-3.588]){
  box(hood,.412,-.897,z,.397,3.531,.397,red,'faceBrick')
  box(hood,.412,-1.911,z,.506,.206,.506,0x9a8876,'cement')
  recordParcel(hood,.412,z,.428,.428,false,2)
  post(hood,-.356,.716,z,.171,.043,0xf8e3bb,'lamp')
  luminaire(hood,-.356,.653,z)
 }
 for(let s of [-1,1]){
  box(hood,s*1.299,.952,-1.958,.039,.394,3.916,0x9d6c5b,'sheet')
  for(let j=0;j<6;j++)box(hood,s*1.326,1.046,-.235-j*.681,.014,.526,.019,0x734e43)
 }
 box(hood,0,1.403,.053,2.742,.121,.04,0xb5a592)
 box(hood,0,.779,.034,2.672,.057,.063,0x926850)
 // Red markings are visible at the edge but the wording is unreadable.
 for(let j=0;j<4;j++)box(hood,1.004+.053*j,1.144,.064,.033,.157,.029,0x914534)
 // The end of the sightline from Kent. The two panes above the back
 // door and the break in the gutter constrain this wall. Only the
 // visible return is built here. Its depth behind the ridge is unknown.
 const back=kent(406.784,318.326)
 const recess=kent(413.866,319.617)
 const shoulder=kent(419.483,318.483)
 for(let [a,w,d] of [[back,8.154,4.632],[recess,6.225,3.439],[shoulder,5.132,4.56]]){
  mainWall(a,w,d,-1.925)
  const r=w*.5+.276,crown=a===back?8.266:a===recess?7.738:7.977
  face(a,[[-r,6.858,.274],[r,6.858,.274],[.013,crown,-d]],0xa19787,'roof')
  for(let s of [-1,1]){
   face(a,[[s*r,6.858,.274],[s*r,6.858,-d],[.013,crown,-d]],0xa19787,'roof')
   beam(a,[s*r,6.858,.274],[.013,crown,-d],.061,0x716860)
  }
 }
 drain(back,-4.033)
 for(let j=0;j<3;j++){
  for(let u of [-3.081,-1.487])if(j||u< -2.1)sash(back,u,j,.926,1,[.293,.106,.493][j])
  sash(recess,-2.82,j,.787,1,[.08,.31,.66][j])
  sash(shoulder,-.438,j,.842,1,[.364,.597,.099][j])
 }
 const door=group(-1.487,-.799,.055,0,back)
 box(door,0,0,0,1.174,2.201,.088,cream)
 box(door,0,0,.057,.96,2.007,.046,0xab9f89)
 for(let y of [-.447,.414])box(door,0,y,.092,.793,.746,.023,0x546165,'glass')
 box(door,0,1.284,.131,.213,.203,.216,iron)
 for(let s of [-1,1])box(door,s*.471,0,.101,.059,2.103,.069,whiteMetal)
 box(door,.324,-.069,.141,.035,.259,.07,iron)
 box(door,0,-1.083,.139,1.164,.074,.191,0xab9d87,'cement')
 post(door,0,1.235,.239,.101,.037,0xeeddc3,'lamp').rotation.x=pi/2
 for(let u of [-2.981,-1.479])box(back,u,.673,.103,.213,.157,.164,0xa49887)
 // The apparent vent is on the higher roof beyond the nearer hips.
 // The silhouette between the two peaks is visible through the gap.
 // The far slope is constrained only as far as the vent.
 const peak=[409.624,9.953,328.454],valley=[413.064,9.149,328.474],endRidge=[423.774,9.15,328.557]
 const eave=[422.114,6.921,318.331],westEdge=[402.907,6.916,318.285]
 const joint=[413.207,6.924,318.312]
 face(p,[westEdge,joint,valley,peak],0xa69e8e,'roof')
 face(p,[joint,eave,endRidge,valley],0x9f978e,'roof')
 beam(p,peak,valley,.056,0x756c62)
 beam(p,valley,endRidge,.056,0x746960)
 beam(p,joint,valley,.038,0x827863)
 beam(p,peak,westEdge,.05,0x5d5653)
 const roofVent=group(417.252,0,336.402,0,p)
 post(roofVent,0,9.396,0,.152,1.544,iron)
 post(roofVent,0,10.145,0,.216,.14,0x524f4a)
 post(roofVent,0,9.756,0,.165,.073,0x807a73)
 const bend=[413.072,8.655,336.714]
 face(p,[peak,valley,bend,[409.618,8.613,336.711]],0x847d72,'roof')
 face(p,[valley,endRidge,[423.649,8.627,336.743],bend],0x787064,'roof')
 // Only the station past the gate sees the brick chimney. Its depth
 // on the outer hip is inferred from the eave below it.
 const stack=group(403.089,0,320.8,-.012,p)
 box(stack,0,8.441,0,.591,3.096,.611,0x855846,'faceBrick')
 for(let [y,w,h] of [[7.46,.737,.186],[9.878,.648,.079],[9.968,.724,.103],[10.052,.428,.082]])
  box(stack,0,y,0,w,h,w+.034,0x766963,'cement')

}
