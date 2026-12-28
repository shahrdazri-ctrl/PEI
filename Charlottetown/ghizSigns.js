// Street View source: Lake Of Shining Waters IODE (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=upSRkVHepN3QX3PBKuTr1Q&heading=116&pitch=-3&fov=25.84
// Painted board in front of two timber uprights. The back is visible
// from farther down Kent. The small print and crest are unresolved.
{
 const p=euston,q=group(482.632,0,260.765,-2.088,p),green=0x335063
 const clear='rgba(0,0,0,0)',gold='#ecc981',dark=0x28262a
 for(let x of [-.611,.611]){
  box(q,x,1.264,0,.161,2.586,.165,0xaea79a,'barkpole')
  box(q,x,2.549,0,.204,.039,.2,0x948a7c)
  post(q,x,2.589,0,.048,.079,0x8b8579)
  part(q,new T.SphereGeometry(.054,9,6),x,2.635,0,1,1,1,0xaa9f8f)
  recordParcel(q,x,0,.166,.166,false,2)
 }
 for(let y of [1.681,2.362])box(q,0,y,.011,1.19,.075,.095,0x998c7f,'barkpole')
 const contour=[[.215,2.697],[.215,2.423],[.738,2.423],[.738,2.237],[.806,2.237],[.825,2.1],[.901,2.041],[.777,1.645]]
 const profile=contour.concat(contour.slice().reverse().map(([x,y])=>[-x,y]))
 for(let i=0;i<profile.length;i++){
  const a=profile[i],b=profile[(i+1)%profile.length],pt=(v,z)=>[...v,z]
  face(q,[pt(a,.086),pt(b,.086),pt(b,.14),pt(a,.14)],0x3e5552)
  for(let z of [.086,.14])face(q,[[0,2.045,z],pt(a,z),pt(b,z)],green)
 }
 sign(q,0,2.167,.144,1.824,1.1,clear,g=>{
  g.strokeStyle='#d0d2cd';g.lineWidth=.011
  g.beginPath()
  for(let [x,y] of profile)g.lineTo(.912+x*.974,.555+(2.167-y)*.96)
  g.closePath();g.stroke()
  g.fillStyle='#314382';g.fillRect(.745,.062,.334,.409)
  g.lineWidth=.006
  for(let i=0;i<4;i++){
   let x=.745+i*.083
   g.strokeRect(x,.062,.083,.409)
   g.fillStyle='#d46755'
   g.beginPath()
   for(let [u,v] of [[0,0],[.04,.018],[.043,-.036],[.066,-.01],[.071,.161],[.008,.091]])g.lineTo(x+u,.304+v)
   g.closePath();g.fill()
   g.textAlign='center';g.fillStyle='#f3f2e8';g.font='bold .061px serif';g.fillText('IODE'[i],x+.042,.137)
  }
  g.fillStyle=gold
  g.font='bold .138px serif'
  g.fillText('Lake Of Shining Waters IODE',.912,.657,1.262)
  g.font='bold .161px serif'
  g.fillText('Joseph A. Ghiz Memorial Park',.912,.947,1.461)
 })
 const pin=group(481.617,0,260.168,-2.088,p)
 box(pin,0,.271,0,.125,.557,.117,0x837869,'barkpole')
 box(pin,0,.535,0,.172,.101,.162,0x9e9e99)
 box(pin,0,.653,0,.174,.124,.143,0x333737).rotation.x=.461
 box(pin,0,.679,-.069,.13,.084,.013,0xe3decd,'lamp').rotation.x=.461
 recordParcel(pin,0,0,.132,.128,false,2)
 function plate(x,z,a,y,w,h,draw){
  const t=group(x,0,z,a,p)
  box(t,0,y*.5,0,.053,y,.034,0xa4a5a3)
  for(let i=.138;i<y-h/2;i+=.059)
   post(t,0,i,.018,.007,.004,0x534e48).rotation.x=pi/2
  box(t,0,y,.021,w,h,.017,0x9a9a94)
  sign(t,0,y,.032,w,h,'#f7f5ec',draw)
  recordParcel(t,0,0,.057,.044,false,2)
 }
 plate(469.885,259.515,-2.474,2.09,.309,.524,(g,t)=>{
  g.strokeStyle='#604c52';g.lineWidth=.007;g.strokeRect(.014,.014,.281,.496)
  t('CHARLOTTETOWN',.155,.082,.032,.243,'#45313b')
  for(let [i,s] of ['PARK','CLOSED','BETWEEN','8PM-8AM'].entries())
   t(s,.154,.187+i*.084,.066,.251,'#262834')
 })
 plate(475.361,253.064,pi,2.51,.308,.38,(g,t)=>{
  t('P',.154,.138,.19,.14,'#202225')
  for(let s of [-1,1]){
   g.beginPath();g.moveTo(.154+s*.123,.312)
   g.lineTo(.154+s*.082,.284);g.lineTo(.154+s*.082,.34);g.fill()
   g.fillRect(.154+s*.075-.02,.302,.04,.02)
  }
  g.beginPath();g.strokeStyle='#cc422f';g.lineWidth=.022
  g.arc(.154,.139,.099,0,pi*2);g.moveTo(.075,.069);g.lineTo(.227,.21);g.stroke()
 })
 // North-facing traffic on Edward sees the octagon, the crossing
 // sees its galvanized back. Separate the blade pair from the pole.
 const t=group(467.36,0,258.557,0,p)
 post(t,0,1.722,0,.032,3.444,dark)
 for(let h of [.685,2.014])post(t,0,h,0,.034,.159,0xf4f3eb)
 for(let h of [2.336,3.118,3.349])post(t,0,h,0,.051,.039,dark)
 cornerStop(group(0,.75,.049,0,t),0,0,0,true)
 box(t,0,2.214,.043,.354,.358,.02,0x9d9c95)
 sign(t,0,2.214,.059,.342,.345,'#f2efe6',(g,txt)=>{
  for(let [i,s] of ['4','WAY','STOP'].entries())txt(s,.171,.061+i*.108,.093,.293,'#a1332a')
 })
 for(let [label,rot] of [['KENT',.103],['EDWARD',-1.468]]){
  const b=group(0,3.35,0,rot,t)
  box(b,.554,0,0,.943,.19,.039,0x402f31)
  for(let s of [-1,1])sign(b,.554,0,.022*s,.931,.179,'#402f31',(g,txt)=>{
   txt('RUE',.221,.096,.052,.123,'#f8eee4')
   txt(label,.491,.091,.104,.363,'#f8eee4')
   txt('ST',.739,.094,.051,.081,'#f8eee4')
   g.lineWidth=.006;g.strokeStyle='#e7e1d9';g.beginPath();g.arc(s<0?.831:.103,.091,.074,0,pi*2);g.stroke()
  },s<0?pi:0)
 }
 recordParcel(t,0,0,.072,.072,false,2)
}
