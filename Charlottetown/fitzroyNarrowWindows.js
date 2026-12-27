// Street View source: Two-part lower sash with air conditioner (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=u02XmDigVDjAihl4_MDQAQ&heading=135&pitch=-1&fov=28.24
// The upper sash is behind a light blind. The broad frame below it
// has a central divider, a dark curtain and an air conditioner in just
// the lower right part. The crossbars on the two sides do not align.
{
 function casing(x,y,w,h){
  const b=group(x,y,.031,0,q)
  box(b,0,h*.5,.016,w+.016,h+.063,.082,0xa6b2b3)
  box(b,0,h*.5,.051,w-.046,h-.048,.081,shadow)
  for(let s of [-1,1]){
   box(b,s*(w*.5-.036),h*.5,.073,.078,h,.123,frost)
   box(b,s*(w*.5-.083),h*.5,.089,.022,h-.106,.044,pearl)
   box(b,0,h*.5+s*(h*.5-.044),.081,w-.029,.079,.092,bright)
  }
  box(b,0,h+.01,.089,w+.043,.033,.166,zinc)
  box(b,0,.019,.113,w+.031,.042,.169,frost)
  return b
 }
 const upper=casing(-.292,3.645,1.194,1.348)
 box(upper,0,.676,.073,1.042,1.176,.062,0x465564,'displayGlass')
 box(upper,0,.955,.109,.994,.551,.027,0xaab8c2,'glass')
 for(let j=0;j<11;j++){
  box(upper,0,1.218-.051*j,.126,.991,.006,.008,0xa3a7a3)
 }
 box(upper,0,.657,.129,1.043,.041,.061,bright)
 for(let s of [-1,1])box(upper,s*.503,.948,.117,.019,.545,.023,frost)
 const lower=casing(-.719,1.359,1.961,1.3)
 box(lower,0,.656,.086,1.793,1.146,.058,0x303d4a)
 box(lower,-.014,.659,.142,.069,1.15,.076,bright)
 box(lower,-.014,.666,.184,.019,1.117,.012,pearl)
 for(let s of [-1,1]){
  const x=s*.461
  for(let j of [-1,1]){
   const y=.638+j*.273
   box(lower,x,y,.124,.84,.529,.024,s===1?0x2e3737:0x394454,'glass')
  }
  box(lower,x,.634,.162,.893,.042,.058,bright)
 }
 // The same blue-grey curtain shows through both frames, with a
 // narrow dark strip on the left and a much wider one at right.
 const foldSeed=seed
 for(let j=0;j<30;j++){
  const x=j<18?-.79+j*.043:.028+(j-18)*.0448
  const col=pick([0x738293,0x768697,0x738193,0x7c8795,0x7c8a96])
  box(lower,x,.929,.144,.045,.539,.011,col,'glass')
  box(lower,x,.361,.144,.045,.507,.011,j<18?0x4c5d72:0x6a798a,'glass')
 }
 seed=foldSeed
 for(let y of [.374,.929])box(lower,.463,y,.158,.832,.022,.042,zinc)
 box(lower,.474,.219,.168,.864,.27,.051,pearl)
 for(let d of [-1,1])for(let k=0;k<8;k++){
  box(lower,.474+d*(.224+.025*k),.222,.201,.013,.254,.012,zinc)
 }
 const ac=group(.457,.223,.231,0,lower)
 box(ac,0,0,-.009,.397,.314,.274,0xcdccc6)
 box(ac,0,0,.118,.416,.316,.041,pearl)
 box(ac,0,0,.14,.355,.263,.027,0x343940)
 for(let j=0;j<12;j++)box(ac,0,.118-.021*j,.162,.341,.007,.01,0x676e72)
 for(let d of [-1,1]){
  box(ac,d*.105,0,.171,.009,.258,.011,0x6b737a)
  for(let k=0;k<7;k++)box(ac,d*.201,.018,k*.025-.072,.012,.189,.01,shadow)
 }
 box(ac,0,-.186,.008,.419,.018,.219,0x909290)
 // Short black bracket anchored just over the crossbar.
 const hook=group(-.734,2.779,.097,0,q)
 box(hook,0,0,0,.024,.246,.043,iron)
 beam(hook,[0,-.035,.001],[0,-.035,.248],.011,slate)
 for(let i=0;i<12;i++){
  const at=k=>[0,.025*Math.sin(k*.482)-.008,.247+.028*Math.cos(k*.482)]
  beam(hook,at(i),at(i+1),.006,iron)
 }
 const cable=group(-2.369,1.099,.079,0,q)
 box(cable,0,0,0,.224,.228,.116,0xabb0a4)
 box(cable,0,.002,.069,.207,.196,.036,0xb9bdb4)
 post(cable,0,-.28,.011,.013,.421,steel)
}
