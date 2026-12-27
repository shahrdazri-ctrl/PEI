// Street View source: Number 165 on Cumberland (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=V37RFBgLScsTbujTYYhsyA&heading=206&pitch=4&fov=72.25
// Centred on the middle entrance. The porch roof is considerably
// shallower than the apron appears in the oblique view from Fitzroy.
const porch=group(-6.081,0,0,0,street)
{
 const boards=[0x938772,0xb0a38c,0x9a8b76,0xaca18c,0xa4967b]
 const rise=.872,w=2.207,span=Math.hypot(w,rise),cap=4.347
 const floor=1.086
 for(let s of [-1,1]){
  const p=group(w*.5*s,cap-rise*.5,.599,0,porch)
  p.rotation.z=-s*Math.atan2(rise,w)
  box(p,0,.042,0,span+.059,.076,1.229,roof,'roof')
  box(p,0,-.021,0,span+.038,.075,1.224,pearl)
  box(p,0,-.057,.601,span+.067,.18,.093,white)
  box(p,0,.025,.646,span+.063,.018,.028,aluminium)
  box(porch,s*(w-.045),3.431,.594,.105,.136,1.269,trim)
  box(porch,s*(w-.179),3.372,.528,.244,.059,1.112,pearl)
 }
 box(porch,0,cap+.082,.583,.141,.048,1.256,roof,'roof')
 face(porch,[[-2.115,3.442,1.032],[2.115,3.442,1.032],[0,4.297,1.032]],siding,'side')
 box(porch,0,3.434,.516,4.124,.082,1.074,pearl)
 box(porch,0,3.397,1.026,3.798,.067,.134,trim)
 for(let i=-14;i<=14;i++)box(porch,i*.137,3.387,.565,.01,.015,1.001,aluminium)
 sign(porch,0,3.634,1.047,.382,.197,'rgba(0,0,0,0)',(g,t)=>{
  t('165',.189,.103,.163,.316,'#121614','bold')
 })
 // Tapered posts with square ends and two short turned sections.
 for(let s of [-1,1]){
  const col=group(s*1.799,floor,.958,0,porch)
  box(col,0,.443,0,.105,.902,.107,white)
  box(col,0,2.042,0,.115,.535,.109,white)
  for(let [y,h,a,b] of [
   [.041,.047,.095,.095],[.864,.093,.073,.068],[.924,.049,.058,.077],
   [1.33,.816,.047,.051],[1.753,.05,.069,.048],[1.809,.062,.056,.071],
   [1.853,.046,.082,.074],[2.272,.053,.098,.085]
  ])part(col,new T.CylinderGeometry(a,b,h,12),0,y,0,1,1,1,white)
  box(col,0,.025,0,.163,.04,.15,zinc)
 }
 // Two broad risers beneath the doors. Keep the narrow dark joint
 // below the projecting treads visible along the nosings.
 for(let i of [0,1]){
  const y=floor-i*.192,z=1.104+i*.306,w=3.776+.051*i
  box(porch,0,y-.133,z-.194,w-.032,.195,.358,0x7c7970,'wood')
  box(porch,0,y-.116,z-.043,w,.157,.048,0x938979,'wood')
  box(porch,0,y-.05,z-.029,w,.019,.055,0x554d42)
  for(let j=0;j<(i?2:7);j++){
   box(porch,0,y-.021,z-.157*j-.052,w+.036,.042,.153,pick(boards),'wood')
  }
  for(let s of [-1,1])box(porch,s*w*.5,y-.127,z*.49,.04,.183,z-.016,0x827864,'wood')
 }
 box(porch,0,.838,.487,3.662,.38,.856,iron)
}
