// Street View source: Hanging plaque by the cottage door (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=u02XmDigVDjAihl4_MDQAQ&heading=148.7&pitch=-2&fov=27.16
// Two lights above long shallow panels. The lantern, mailbox and
// painted hanging plaque break up the narrow gap beside the entry.
{
 const b=group(1.667,.763,.048,0,q)
 const height=2.133
 box(b,0,1.068,0,.974,2.166,.108,zinc)
 box(b,0,1.054,.073,.906,2.114,.067,shadow)
 for(let s of [-1,1]){
  box(b,s*.432,height*.5,.139,.078,height+.042,.123,bright)
  box(b,s*.395,height*.5,.138,.021,2.061,.039,pearl)
 }
 box(b,0,2.104,.146,.951,.081,.146,bright)
 box(b,0,2.157,.135,1.016,.038,.181,zinc)
 box(b,0,.009,.142,1.001,.051,.257,pearl)
 box(b,0,1.049,.121,.776,2.001,.062,0xe2e5e1)
 // Pair of upper panes. The lower one is noticeably darker.
 for(let j=0;j<2;j++){
  const y=1.29+j*.426
  box(b,0,y,.161,.56,.433,.042,zinc)
  box(b,0,y,.177,.523,.397,.027,j?0x334148:0x222f3c,'glass')
  for(let s of [-1,1]){
   box(b,s*.272,y,.186,.024,.416,.037,frost)
   box(b,0,y+s*.211,.184,.562,.021,.046,bright)
  }
 }
 for(let s of [-1,1]){
  const panel=group(s*.165,.572,.149,0,b)
  box(panel,0,0,.008,.24,.704,.019,0xc1c9c9)
  box(panel,0,0,.024,.224,.684,.026,frost)
  box(panel,0,.007,.037,.189,.642,.016,0xe7e9e5)
 }
 for(let y of [.908,1.044]){
  post(b,-.344,y,.184,.035,.05,steel).rotation.x=pi*.5
  post(b,-.344,y,.218,.026,.03,zinc).rotation.x=pi*.5
 }
 post(b,-.344,.908,.254,.034,.047,0x868d91).rotation.x=pi*.5
 const lamp=group(.01,2.253,.198,0,b)
 box(lamp,0,.027,-.113,.089,.204,.051,zinc)
 box(lamp,0,-.01,-.011,.118,.143,.112,0xc8d4ce,'glass')
 post(lamp,0,-.036,-.008,.027,.087,0xffe0ab,'lamp')
 for(let s of [-1,1]){
  box(lamp,0,.079*s-.013,.006,.149,.026,.153,bright)
  for(let t of [-1,1])box(lamp,.061*s,-.013,.054*t,.013,.153,.014,pearl)
 }
 part(lamp,new T.CylinderGeometry(.026,.113,.081,6),0,.108,0,1,1,1,pearl)
 post(lamp,0,.157,0,.019,.034,steel)
 luminaire(lamp,0,0,.099)
 const mail=group(2.339,1.911,.084,0,q)
 box(mail,0,0,.039,.388,.203,.116,iron)
 box(mail,0,.102,.069,.409,.046,.188,0x212323)
 box(mail,0,-.003,.101,.324,.129,.022,0xc4d0cc)
 for(let s of [-1,1]){
  box(mail,s*.103,-.158,.054,.023,.152,.034,iron)
  box(mail,s*.103,-.232,.119,.024,.021,.142,iron)
 }
 post(mail,0,-.185,.116,.042,.269,0xc4bb9e).rotation.z=pi*.5
 post(mail,.136,-.185,.116,.031,.009,0x696450).rotation.z=pi*.5
 // Both end digits are legible on individual tiles. The middle
 // position is faded and is left as seen, without adding a numeral.
 const plaque=group(.987,2.42,.067,0,q)
 for(let s of [-1,1]){
  const tile=group(.076*s,.006,0,0,plaque)
  tile.rotation.z=-s*.056
  box(tile,0,0,0,.069,.073,.018,0xcdc9ad)
  sign(tile,0,0,.012,.068,.074,'rgba(0,0,0,0)',(g,t)=>{
   t('2',.034,.039,.066,.047,'#4f504e','bold italic')
  })
 }
 box(plaque,0,-.006,-.004,.069,.084,.019,0xa0a5a8)
 box(plaque,0,-.142,.042,.36,.032,.048,0x432e22)
 box(plaque,0,-.118,.039,.136,.067,.046,0x674631)
 const tag=group(.007,-.36,.043,0,plaque)
 tag.rotation.z=-.049
 box(tag,0,0,0,.284,.303,.024,0x674028)
 box(tag,0,.007,.014,.238,.266,.014,0xb6a587)
 for(let s of [-1,1]){
  post(plaque,.096*s,-.182,.04,.006,.067,iron)
  post(plaque,.141*s,-.137,.042,.017,.066,0x432e22)
 }
 // Broken warm colours on the decorative panel, without speculative text.
 for(let k=0;k<25;k++){
  const angle=k*2.4,rad=.108*Math.sqrt((k+1)/25)
  post(tag,Math.sin(angle)*rad,Math.cos(angle)*rad,.022+k*.00056,
   range(.016,.039),.014,pick([0x87361e,0x84642d,0x512e28,0xcc8151,0xc9b99b,0x4e572e])).rotation.x=pi*.5
 }
}
