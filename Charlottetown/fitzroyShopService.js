// Street View source: Scrolls on the iron steps (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=u02XmDigVDjAihl4_MDQAQ&heading=168&pitch=3&fov=53.47
// The pale metal pipe crosses only half of the lintel. At either end
// of the gable, a small loose loop hangs from a pair of old fixings.
{
 function pipe(p,pts,rad,c){
  for(let j=1;j<pts.length;j++)beam(p,pts[j-1],pts[j],rad,c)
 }
 pipe(q,[[-.609,3.667,.424],[-4.478,3.667,.424],[-4.552,3.642,.425],
  [-4.572,3.523,.42],[-4.475,3.375,.294],[-4.417,3.182,.234],
  [-4.412,.461,.234],[-4.36,.372,.319]],.048,porcelain)
 post(q,-.63,3.663,.417,.056,.051,alloy).rotation.z=pi*.5
 for(let y of [.813,2.21,3.128])box(q,-4.369,y,.24,.193,.042,.113,alloy)
 for(let s of [-1,1]){
  let x=4.028*s
  const points=[[x-.204*s,4.217,.271],[x-.164*s,4.071,.282],[x-.07*s,3.906,.304],
   [x+.058*s,3.855,.297],[x+.174*s,3.959,.287],[x+.317*s,4.022,.317]]
  pipe(q,points,.0068,0x77787a)
  pipe(q,[[x+.011*s,4.057,.265],[x+.089*s,3.984,.312],[x+.263*s,3.988,.366],
   [x+.373*s,4.031,.333],[x+.43*s,4.062,.421]],.0058,steel)
  for(let i of [0,4]){
   const [u,y]=points[i]
   post(q,u,y,.295,.018,.063,coal).rotation.x=pi*.5
  }
  const lamp=group(x+.259*s,3.925,.386,.406*s,q)
  post(lamp,0,0,-.083,.063,.073,steel).rotation.x=pi*.5
  post(lamp,0,0,-.028,.049,.067,0xe2e3dc).rotation.x=pi*.5
  post(lamp,0,0,.012,.039,.021,graphite).rotation.x=pi*.5
 }
 const spout=[[4.402,4.01,.121],[4.295,3.822,.08],[4.276,3.495,.091],
  [4.274,.876,.093],[4.28,.766,.14],[4.326,.557,.947]]
 pipe(q,spout,.055,porcelain)
 for(let y of [1.235,2.494,3.286])box(q,4.266,y,.091,.143,.04,.133,alloy)
 // Four clamps on the riser. The conduit bends below the meter
 // and ends at a small white box just above the dark skirt.
 const m=group(.449,2.02,.101,0,wall)
 box(m,0,0,0,.227,.361,.192,porcelain)
 post(m,0,.062,.106,.102,.113,steel).rotation.x=pi*.5
 post(m,0,.061,.19,.084,.077,0x999f92,'glass').rotation.x=pi*.5
 post(m,0,.061,.232,.064,.016,0xc8ccbe).rotation.x=pi*.5
 box(m,0,.073,.246,.083,.028,.013,0x525652)
 post(m,0,.868,-.032,.025,3.298,steel)
 for(let j=0;j<4;j++)box(m,0,.512+j*.459,-.036,.086,.029,.084,0x818686)
 post(m,0,2.664,-.028,.039,1.033,0x545759)
 for(let y of [2.394,2.988,3.144])post(m,0,y,-.028,.055,.058,0x44474a)
 box(m,.217,-.907,.097,.943,.339,.397,porcelain)
 box(m,.204,-.738,.084,.976,.056,.419,cloud)
 // Condenser on the opposite wall, under the first of two dark
 // windows. Both supports have a diagonal and a short return.
 const unit=group(-2.47,2.801,.345,0,near)
 box(unit,0,0,0,.896,.681,.368,0xb5b5ac)
 box(unit,.004,.327,.011,.93,.047,.394,0xc8cbc2)
 box(unit,-.074,-.01,.196,.683,.594,.046,0x454c4f)
 post(unit,-.103,-.014,.223,.278,.044,0x303337).rotation.x=pi*.5
 for(let j=0;j<26;j++)box(unit,-.394+j*.024,-.011,.252,.009,.589,.02,0x8e948c)
 for(let j=0;j<8;j++)box(unit,-.094,.251-j*.074,.26,.637,.012,.019,0x92958d)
 box(unit,.355,0,.224,.146,.602,.052,0xc4c5bd)
 box(unit,.335,.187,.257,.089,.04,.022,0x788b98)
 for(let s of [-1,1]){
  const x=.338*s
  box(unit,x,-.369,-.038,.05,.042,.624,steel)
  box(unit,x,-.518,-.301,.052,.544,.065,steel)
  beam(unit,[x,-.789,-.307],[x,-.382,.195],.017,steel)
 }
 for(let y of [.035,-.051])pipe(unit,[[.45,y,0],[.563,y,.032],[.671,y+.029,-.022],
  [.782,y+.161,-.125],[.814,y+.511,-.274],[.814,y+1.097,-.274]],.016,cloud)
 box(unit,.621,-.497,-.268,.166,.277,.143,0x858683)
 post(unit,.621,-1.299,-.275,.022,1.38,0x898b88)
}
