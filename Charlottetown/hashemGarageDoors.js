// Street View source: Hinges and centre latch (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=MyGhnbGPXUgig7nyU27Vlg&heading=316&pitch=-5&fov=55.05
// Side hinges at four corners, bands across both leaves and a
// steel latch over a full-height centre board. The grained white
// paint is less intact at the lower hinges and below the middle rail.
{
 const cream=0xe1ded7,lead=0x747575,rust=0x87563b,bare=0xb5a596
 box(p,0,1.655,-.073,3.295,2.118,.101,0x474649)
 for(let s of [-1,1]){
  const dr=group(s*.778,0,0,0,p)
  const foot=.646+(s>0?.006:.017),top=2.643
  const panel=(x,y,z,w,h,t,c)=>box(dr,x,y,z,w,h,t,c,'plain')
  panel(0,(top+foot)*.5,-.026,1.546,top-foot,.046,0x979289)
  // Match the grooves through the gap under the rail. Some staves
  // have a slightly lifted edge or a different tint.
  for(let i=0;i<18;i++){
   const x=(i+.5)*1.476/18-.738,h=range(.001,.004)
   const tint=pick([0xeeeae6,0xe7e5e0,0xe4e1dc,0xe3e0db])
   panel(x,(foot+top)*.5,h,.079,top-foot-.02,.026,tint)
   panel(x-.036,1.757,h+.015,.004,1.58,.006,0xdedbd4)
  }
  for(let x of [-.729,.729])panel(x,1.64,.029,.096,1.993,.033,cream)
  for(let y of [foot+.069,1.655,2.583])panel(0,y,.027,1.482,.131,.038,cream)
  panel(.83*s,1.651,.013,.127,2.168,.132,cream)
  const ox=.746*s
  for(let [i,y] of [foot+.154,1.664,2.433].entries()){
   const colour=i===2&&s>0?0x514942:i===0&&s>0?0x876045:0xbab6ae
   const flap=i===1?.154:.219,x=ox-s*flap
   post(dr,ox,y,.061,.018,.149,colour)
   box(dr,ox,y,.057,.078,.089,.018,colour)
   face(dr,[[ox,y+.044,.071],[x,y+.021,.071],[x,y-.025,.071],[ox,y-.044,.071]],colour)
   for(let t of [.151,.426,.853])post(dr,ox-flap*t*s,y,.075,.009,.015,lead).rotation.x=pi/2
   if(i===0)for(let k=0;k<(s>0?35:22);k++){
    const x=ox+range(-.065,.063),h=y+range(-.162,.04)
    panel(x,h,.079,range(.003,.028),range(.004,.054),.005,pick([rust,0x935c40,bare,0xad8c74]))
   }
  }
  for(let j=0;j<32;j++)panel(range(-.725,.725),foot+range(.008,.052),.047,
   range(.007,.055),range(.004,.025),.006,pick([0xafa39a,0xb9afa4,0x896d5d]))
 }
 box(p,.002,1.653,.046,.099,2.009,.063,cream,'plain')
 box(p,.068,1.648,.092,.314,.041,.024,lead)
 for(let x of [-.021,.056,.183]){
  box(p,x,1.643,.094,.035,.083,.049,x===.183?cream:lead)
  post(p,x,1.66,.124,.009,.013,iron).rotation.x=pi/2
 }
 post(p,.022,1.617,.136,.019,.06,brass)
 box(p,.011,2.522,.093,.285,.024,.027,0x706d61)
 for(let y of [1.843,2.536])box(p,-.052,y,.089,.027,.128,.022,0x9f9a8e)
 box(p,0,2.715,.018,3.34,.141,.128,cream,'plain')
}
