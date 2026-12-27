// Street View source: Attic balcony (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ckr8acH97aWJq4Ox4kOiIw&heading=183&pitch=11&fov=26.8
// Narrow timber platform at the height of the attic. Four braces
// flare up from the lower ledger. The lattice has no opaque backing.
{
 const b=group(-2.779,0,.019,0,left)
 const timber=0x887e70,greywood=0x8a8780,silver=0xbab8aa,aged=0x746e60
 const weather=[0x706a59,0x988f7d,0x898374,0x766f67,0xb1ab98]
 // High door below the small gable vent.
 box(b,0,7.603,.029,1.094,1.91,.096,grey)
 box(b,0,7.591,.062,.973,1.774,.083,shadow)
 box(b,0,7.589,.117,.885,1.731,.049,frost)
 for(let s of [-1,1]){
  box(b,s*.496,7.609,.108,.111,1.894,.158,white)
  box(b,s*.441,7.602,.149,.032,1.745,.067,zinc)
 }
 box(b,0,8.478,.127,1.105,.144,.147,white)
 box(b,0,8.557,.133,1.163,.033,.159,lead)
 box(b,0,7.879,.15,.662,.815,.027,zinc)
 box(b,0,7.882,.169,.613,.782,.019,0xd3cabb,'glass')
 for(let i=0;i<12;i++)box(b,0,8.232-i*.061,.182,.612,.006,.009,0xb5b8b3)
 post(b,.356,7.486,.191,.028,.071,steel).rotation.x=pi*.5
 box(b,0,8.926,.058,.284,.18,.098,zinc)
 for(let i=0;i<5;i++)box(b,0,8.856+i*.034,.114,.243,.014,.033,frost)
 // Timber rails and the ends of the deck joists have different tones.
 box(b,0,6.556,.078,1.801,.201,.103,timber,'wood')
 box(b,0,6.534,1.208,1.821,.211,.108,greywood,'wood')
 box(b,0,6.646,1.249,1.829,.025,.077,aged)
 for(let x of [-.855,-.445,0,.447,.853]){
  box(b,x,6.544,.626,.098,.219,1.214,pick(weather),'wood')
 }
 for(let k=0;k<10;k++)box(b,0,6.677,.084+k*.126,1.866,.055,.118,pick(weather),'wood')
 box(b,0,4.882,.073,1.802,.162,.133,timber,'wood')
 box(b,0,4.965,.143,1.839,.064,.141,silver)
 for(let x of [-.827,-.441,.44,.827]){
  const t=group(x,5.704,.639,0,b)
  t.rotation.x=.615
  box(t,0,0,0,.075,1.932,.119,pick(weather),'wood')
  for(let y of [-.817,.812])post(t,0,y,.065,.019,.017,ash).rotation.x=pi*.5
 }
 for(let s of [-1,1]){
  box(b,s*.893,4.932,.071,.061,.317,.175,lead)
  for(let z of [.087,1.193])box(b,s*.866,7.106,z,.099,.861,.101,timber,'wood')
 }
 box(b,0,7.106,1.192,.082,.868,.088,timber,'wood')
 // Clip both diagonal families to the frame. The first family sits
 // slightly in front so the intersections catch individual shadows.
 function lattice(x,z,angle,w){
  const f=group(x,7.142,z,angle,b)
  const h=.612
  for(let k of [-1,1]){
   box(f,0,.334*k,0,w+.063,.075,.117,greywood,'wood')
   box(f,0,.294*k,.036,w,.026,.047,silver)
  }
  box(f,0,.385,0,w+.116,.036,.157,0x9f998c,'wood')
  for(let k=0;k<10;k++){
   const x=range(-w*.448,w*.448)
   box(f,x,-.407,.046,range(.029,.131),.083,.025,pick(weather),'wood')
  }
  for(let j=-12;j<=12;j++)for(let s of [-1,1]){
   const offset=j*.168
   const lo=Math.max(-w*.5,-h*.5-offset),hi=Math.min(w*.5,h*.5-offset)
   if(hi-lo<.007)continue
   const bar=group((lo+hi)*.5,s*(offset+(lo+hi)*.5),s*.009,0,f)
   bar.rotation.z=s*pi*.25
   box(bar,0,0,0,1.4142*(hi-lo)+.021,.037,.017,s>0?0xe4e6df:0xc9cfcf)
  }
 }
 for(let s of [-1,1]){
  lattice(.431*s,1.194,0,.808)
  lattice(.863*s,.641,pi*.5*s,1.063)
 }
}
