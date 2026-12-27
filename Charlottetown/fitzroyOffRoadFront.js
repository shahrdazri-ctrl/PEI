// Street View source: Seven-slot grille (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=u02XmDigVDjAihl4_MDQAQ&heading=84&pitch=-9&fov=49.08
// The bonnet tapers towards a seven-slot grille. The front bumper
// has a silver centre with two recesses and taller black corners.
{
 const hood=[[.397,1.147,.833],[.597,1.246,.8],[.891,1.256,.765],[1.524,1.219,.731],[1.752,1.191,.709],[1.796,1.126,.667]]
 for(let j=1;j<hood.length;j++){
  const [z,y,b]=hood[j-1],[t,h,c]=hood[j]
  for(let s of [-1,1]){
   face(q,[[0,y+.042,z],[s*(b-.077),y,z],[s*(c-.077),h,t],[0,h+.042,t]],red,mat)
   face(q,[[s*(b-.077),y,z],[s*b,y-.054,z],[s*c,h-.057,t],[s*(c-.077),h,t]],lit,mat)
   face(q,[[s*b,y-.054,z],[s*b,.903,z],[s*c,.906,t],[s*c,h-.057,t]],red,mat)
  }
 }
 span(0,.858,1.127,1.391,.408,1.264,red)
 span(0,.91,1.736,1.293,.542,.124,lit)
 span(0,.912,1.818,1.222,.482,.045,red)
 for(let k=-3;k<=3;k++){
  const g=group(k*.104,.936,1.844,0,q)
  box(g,0,0,0,.071,.307,.027,shadow)
  for(let s of [-1,1])post(g,0,s*.151,0,.036,.027,shadow).rotation.x=pi*.5
  for(let j=-4;j<=4;j++)box(g,0,j*.031,.019,.053,.006,.014,gun)
  box(g,-.043,0,.011,.014,.298,.022,lit)
 }
 const badge=group(0,1.156,1.842,0,q)
 for(let x of [-.055,-.025,.009,.035])box(badge,x,.011,.008,.023,.031,.02,0x858487)
 for(let s of [-1,1]){
  const lamp=group(.521*s,.97,1.836,0,q)
  for(let [r,d,c,m] of [[.128,.004,ink],[.113,.027,alloy,mat],[.102,.04,0x9ca5a6,'glass'],[.067,.047,0xb9cdc9,'glass']]){
   post(lamp,0,0,d,r,.035,c,m).rotation.x=pi*.5
  }
  for(let y of [-.05,-.03,.031,.051])box(lamp,0,y,.064,.117,.008,.009,0xa0b3b6)
  for(let [r,d,c] of [[.051,.02,lip],[.042,.035,0xe4d8b9]])post(lamp,0,-.191,d,r,.038,c,mat).rotation.x=pi*.5
  span(.754*s,1.093,1.347,.035,.071,.062,ink,'plain')
  span(.754*s,1.132,1.351,.055,.032,.099,gun,'plain')
  beam(q,[.742*s,.974,1.301],[.77*s,1.139,1.345],.009,ink)
  span(.651*s,1.248,.779,.076,.015,.091,ink,'plain')
  span(.718*s,1.108,.591,.046,.17,.058,0x484146)
 }
 const bumper=group(0,.558,1.87,0,q)
 box(bumper,0,0,.021,1.957,.217,.264,gun)
 box(bumper,0,.017,.146,1.02,.184,.082,0x8c9292,mat)
 box(bumper,0,-.059,.173,.818,.038,.036,0x3f4449)
 for(let s of [-1,1]){
  const end=group(.771*s,.016,.038,s*.147,bumper)
  box(end,0,0,0,.525,.239,.332,0x26272b)
  box(end,0,.073,.091,.47,.114,.152,0x383a40)
  for(let [r,d,c] of [[.075,.172,gun],[.058,.19,0xb7bbc0]])post(bumper,.389*s,.014,d,r,.041,c,mat).rotation.x=pi*.5
  span(.753*s,.461,-1.841,.463,.207,.242,0x2a2f37,'plain')
  span(.563*s,.437,-1.704,.087,.109,.326,ink,'plain')
 }
 span(0,.451,-1.869,1.136,.161,.18,0x393f47,'plain')
}
