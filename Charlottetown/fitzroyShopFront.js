// Street View source: Display window and door (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=PF4-XKFeupkkzjSz8T0aEQ&heading=136&pitch=-2&fov=32.55
// Five separately glazed panes above a tongue-and-groove apron.
// The dark red backing, notices and planter are visible through the
// glass from the curb. No text is assumed on the unreadable notices.
{
 const display=group(-1.12,0,-.031,0,q)
 const sill=1.728,head=3.282,bay=.716
 box(display,0,2.279,-.099,3.728,2.19,.033,0x1e2329)
 box(display,0,3.335,.034,3.739,.115,.307,graphite)
 box(display,0,1.208,.08,3.737,.18,.221,graphite)
 box(display,0,1.283,.096,3.743,.035,.269,0x454957)
 box(display,0,1.681,.084,3.736,.042,.252,midnight)
 box(display,0,1.497,.049,3.645,.419,.067,0xa2aaaa)
 for(let i=0;i<29;i++){
  const x=(i-14)*.1248
  box(display,x,1.493,.091,.118,.415,.041,pick([porcelain,0xebede9,0xecefed,white]))
  box(display,x-.057,1.49,.115,.009,.399,.016,pick([0xe2e5e2,0xcbd1d2,cloud]))
 }
 for(let x of [-1.813,1.813]){
  box(display,x,2.293,.038,.1,2.154,.299,graphite)
  box(display,x,2.494,.161,.027,1.584,.039,0x4c5158)
 }
 for(let i=0;i<5;i++){
  const x=(i-2)*bay
  const pane=group(x,(head+sill)*.5,0,0,display)
  box(pane,0,0,-.079,bay,1.521,.016,[0x252b2b,0x202726,0x252821,0x202428,0x242522][i])
  if(i<3){
   const h=[.898,.722,.563][i]
   box(pane,-.01,.755-h*.5,-.058,bay-.031,h,.013,[0x641e1d,0x612220,0x502523][i])
   for(let k=0;k<5;k++)box(pane,k*.131-.244,.755-h*.5,-.048,.009,h,.008,0x472122)
  }
  for(let d of [-1,1]){
   box(pane,d*.312,.005,.053,.041,1.479,.087,0xa6aca9)
   box(pane,d*.328,0,.072,.062,1.536,.084,porcelain)
   box(pane,d*.299,0,.1,.014,1.432,.023,alloy)
   box(pane,0,d*.734,.059,.702,.084,.121,porcelain)
   box(pane,0,d*.693,.064,.602,.023,.11,alloy)
  }
  // Cool reflections move across the dim shelf when the camera moves.
  face(pane,[[-.309,-.696,.038],[.309,-.696,.038],[.309,.696,.038],[-.309,.696,.038]],0x455261,'displayGlass')
 }
 for(let x of [-1.443,-.72]){
  post(display,x,2.94,-.02,.0046,.648,0xb6b2a3)
  post(display,x,2.59,-.019,.011,.059,0x999580)
 }
 box(display,-.714,2.385,-.023,.481,.32,.016,0x732628)
 box(display,-.714,2.463,-.011,.452,.089,.009,0xdfdfda)
 for(let j=0;j<5;j++)box(display,-.739,2.378-j*.026,-.008,.25+.067*Math.sin(j*3.53),.008,.009,0xc6bbac)
 const notice=group(-.054,2.491,-.03,0,display)
 notice.rotation.z=-.141
 box(notice,0,0,0,.243,.308,.014,0xc6c3ac)
 for(let j=0;j<9;j++)box(notice,.002,.106-j*.024,.009,.141+.048*Math.cos(j),.012,.005,0x595749)
 box(display,.015,1.869,-.041,.288,.22,.149,0xa9ac9d)
 box(display,.015,1.979,-.038,.327,.036,.151,0xb9b9ad)
 for(let j=0;j<9;j++){
  const x=range(-.134,.145)
  beam(display,[x*.583,1.986,-.029],[x,range(2.063,2.224),.003],range(.007,.016),pick([0x53602f,0x32442f]))
 }
 box(display,-.912,1.873,.103,.159,.139,.012,0xd6dbd6)
 box(display,-.918,1.898,.112,.094,.022,.006,0x476482)
 // The threshold is at the top of the steel landing, behind the white
 // brick piers. The raised number and small decals sit on the glass.
 const door=group(1.339,deck,-.017,0,q)
 const height=2.16
 box(door,0,1.073,-.118,.954,2.214,.042,0x20242a)
 box(door,0,1.106,-.05,.819,2.043,.043,0x23313e,'glass')
 for(let s of [-1,1]){
  box(door,s*.474,height*.5,.042,.094,height+.067,.339,midnight)
  box(door,s*.423,height*.5,.038,.061,height,.092,alloy)
  box(door,s*.386,height*.5,.058,.014,height,.037,steel)
 }
 box(door,0,height-.038,.033,.853,.074,.109,alloy)
 box(door,0,.074,.032,.851,.122,.129,alloy)
 box(door,0,.022,.117,1.002,.048,.37,steel)
 box(door,0,1.155,.018,.803,.042,.064,alloy)
 box(door,0,1.129,.022,.773,.012,.057,0x6d7576)
 box(door,-.378,1.032,.125,.062,.299,.11,alloy)
 post(door,-.415,1.324,.091,.023,.048,0x646b66).rotation.x=pi*.5
 sign(door,.013,1.947,.017,.325,.162,'rgba(0,0,0,0)',(g,t)=>{
  t('240',.163,.084,.128,.269,'#204382','bold')
 })
 for(let [x,y,w,h,c] of [[.34,1.481,.066,.073,0xc0bdae],[.34,1.39,.071,.084,0xe3ded2],
  [-.301,1.284,.126,.199,0xb5d1d5],[-.3,1.229,.126,.031,0x598862]]){
  box(door,x,y,.013+(c===0x598862?.015:0),w,h,.013,c)
 }
 box(door,-.317,1.307,.026,.077,.019,.009,0x546675)
 post(door,.327,1.229,.008,.049,.014,0x3c6086).rotation.x=pi*.5
 for(let x of [-2.414,1.283]){
  post(q,x,3.367,.174,.093,.027,0x68655d)
  post(q,x,3.348,.174,.061,.013,0xffdc8e,'lamp')
  luminaire(q,x,3.3,.289)
 }
}
