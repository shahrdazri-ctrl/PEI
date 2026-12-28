// Street View source: Staff parking at Holland College (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=u02XmDigVDjAihl4_MDQAQ&heading=303&pitch=-2.5&fov=25.8
// Two independent frames on the raised centre island. The left pair
// of posts lean outwards and the right board sits a little lower.
{
 const faded=0x736e62,grey=0x86837e,offWhite='#eaeae6',navy='#1f2947'
 function frame(x,y,z,angle,twist,depth,spacing,drift,colour,draw){
  const q=group(x,y,z,angle,euston)
  q.rotation.order='YXZ'
  q.rotation.z=twist
  const height=.913,w=1.218
  box(q,0,0,-.017,w,height,.034,0xb3b6b7)
  box(q,0,0,-.043,w-.009,height-.012,.02,grey,'wood')
  sign(q,0,0,.004,w,height,offWhite,draw)
  for(let s of [-1,1]){
   const top=.432,btm=.435-y
   const xx=spacing*s
   const p=group(xx,top,-depth/2-.039,0,q)
   p.rotation.z=drift
   box(p,0,(btm-top)*.5,0,depth,top-btm,depth,colour,'wood')
   box(p,0,-.004,0,depth+.005,.016,depth+.005,0xa79f92)
   for(let j=0;j<2;j++){
    const signY=.304-j*.611
    post(q,xx,signY,.009,.011,.013,0x656467).rotation.x=pi/2
    post(q,xx,signY,.016,.005,.006,0xa9a9a3).rotation.x=pi/2
   }
   for(let i=0;i<6;i++){
    const yy=-.775-i*.146
    box(p,s*(depth*.5+.001),yy,.011*Math.sin(i*8),.003,.122,.006,0x64605b)
   }
  }
  recordParcel(euston,x,z-.104,1.22,depth+.114,false,1)
 }
 frame(265.845,2.754,112.478,.149,.029,.091,.554,-.043,faded,(g,t)=>{
  const ink='#24283c'
  g.fillStyle=ink
  g.fillRect(.007,.007,1.204,.211)
  g.fillRect(.009,.798,1.2,.108)
  t('IMPORTANT NOTICE',.609,.112,.141,1.15,offWhite)
  g.fillStyle=ink
  g.textAlign='left'
  g.textBaseline='middle'
  for(let [text,y,style='bold'] of [
   ['• PARK AT YOUR OWN RISK',.265],
   ['• HOLLAND COLLEGE IS NOT RESPONSIBLE FOR THEFT',.342],
   ['  OR DAMAGE TO VEHICLES AND/OR THEIR CONTENTS.',.393],
   ['• THIS PARKING LOT IS UNDER SURVEILLANCE.',.454],
   ['• ANY VEHICLE WILL BE TOWED AT THE OWNERS',.536],
   ['  EXPENSE THAT',.586]
  ]){
   g.font=style+' 0.051px Arial'
   g.fillText(text,.022,y,1.169)
  }
  t('Does not clearly display a valid Holland College parking permit.',.609,.659,.043,1.14,ink,'italic')
  t('or',.609,.701,.038,.084,ink,'italic')
  t('Is not parked in a designated parking space.',.609,.753,.043,1.114,ink,'italic')
  t('To view the Holland College parking map and full details visit',.609,.827,.031,1.125,offWhite)
  t('www.hollandcollege.com/parking',.609,.876,.042,1.14,offWhite)
 })
 frame(267.29,2.485,112.433,-.014,.004,.14,.469,-.002,0x88877d,(g,t)=>{
  g.fillStyle='#ae303a'
  g.fillRect(0,.181,1.218,.531)
  g.fillStyle=navy
  g.fillRect(0,.712,1.218,.205)
  t('RESERVED PARKING',.609,.099,.11,1.126,navy,'normal')
  t('HOLLAND COLLEGE',.609,.31,.117,1.113,offWhite)
  t('STAFF ONLY',.609,.428,.116,.749,offWhite)
  t('7:30 AM TO 6:00 PM',.609,.575,.066,.731,offWhite)
  g.fillStyle=offWhite
  g.fillRect(.05,.77,.095,.091)
  g.strokeStyle=navy
  g.lineWidth=.005
  g.beginPath();g.arc(.098,.825,.021,0,tau);g.stroke()
  for(let j=-1;j<=1;j++)g.fillRect(.081+j*.016,.786,.009,.026)
  t('HOLLAND',.326,.797,.073,.332,offWhite)
  t('C O L L E G E',.284,.849,.036,.245,offWhite)
  t('Other vehicles will be removed',.858,.789,.042,.608,offWhite)
  t('at owner’s risk and expense.',.858,.847,.042,.59,offWhite)
 })
 // Sloping inscription plate has a legible outline but the characters
 // are too small in the available views to assign an inscription.
 const p=group(267.312,0,113.685,-.025,euston)
 const pt=(s,t,h=0)=>[s*.279, .983-t*.107+h,t*.23]
 for(let s of [-1,1]){
  face(p,[pt(s,-1),pt(s,1),[.279*s,.415,.23],[.279*s,.415,-.23]],0xa39e8f,'cement')
  face(p,[pt(-1,s),pt(1,s),[.279,.415,s*.23],[-.279,.415,s*.23]],0xb5ad9d,'cement')
  post(p,.278*s,.768,.023,.022,.017,0x45433e).rotation.z=pi/2
 }
 face(p,[pt(-1,-1),pt(-1,1),pt(1,1),pt(1,-1)],0xbdb3a6,'cement')
 const plaque=group(0,.996,0,0,p)
 plaque.rotation.x=Math.atan(.107/.23)
 box(plaque,0,.006,0,.478,.017,.431,0x70685e,'sheet')
 box(plaque,0,.017,0,.458,.009,.412,0x373b46,'sheet')
 for(let j=0;j<4;j++){
  const s=j%2?1:-1,t=j<2?1:-1
  post(plaque,s*.212,.024,t*.189,.007,.011,0xafa383)
 }
 recordParcel(p,0,0,.564,.47,false,1)
}
