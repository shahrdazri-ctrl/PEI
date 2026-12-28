// Street View source: Running shoes in the window (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=MyGhnbGPXUgig7nyU27Vlg&heading=337.5&pitch=-0.5&fov=27.84
// Objects on the street side of the curtains, in three separate
// shallow displays. The right poster continues behind the frame.
{
 const dark=0x252c2e,amber=0x997342,red=0x873a31
 const sticker=(x,y)=>{
  sign(q,x,y,.031,.073,.107,'#ede9d7',(g,t)=>{
   g.fillStyle='#244c87';g.fillRect(0,.063,.073,.044)
   g.beginPath();g.moveTo(.016,.018);g.lineTo(.057,.018);g.lineTo(.036,.051);g.fill()
   g.fillStyle='#c8cbd3';g.fillRect(.012,.076,.049,.009)
  })
 }
 sticker(-.768,1.858)
 sticker(2.55,1.862)
 function poster(x,y,w,h,col,paint,d=-.016){
  box(q,x,y,d-.01,w,h,.016,0x555752)
  sign(q,x,y,d+.001,w,h,col,paint)
 }
 function brand(g,x,y,w,h,c){
  g.save()
  g.translate(x,y)
  g.font='italic bold '+h+'px Arial'
  g.fillStyle=c
  g.textBaseline='middle'
  g.textAlign='center'
  g.fillText('asics',0,0,w)
  g.restore()
 }
 // Left bay. The blue strip is rotated with the long dimension of
 // the lettering. A much smaller runner postcard leans at its base.
 box(q,-2.12,2.382,-.23,1.362,1.199,.041,0x1a2526)
 for(let i=0;i<8;i++){
  box(q,-1.667+i*.067,2.584,-.169,.021,.817,.031,i%3?0x2d3d3a:0x725043)
 }
 poster(-2.311,2.147,.415,.973,'#437aa8',g=>{
  g.save()
  g.translate(.22,.44)
  g.rotate(pi/2)
  brand(g,0,0,.998,.426,'#aabcc3')
  g.restore()
  g.fillStyle='#41628444'
  for(let i=0;i<7;i++)g.fillRect(.047*i,0,.012,.973)
 },-.027)
 poster(-2.642,2.47,.208,.221,'#124166',(g,t)=>{
  g.fillStyle='#203b4b';g.fillRect(.178,0,.03,.22)
  g.save();g.translate(.109,.109);g.rotate(pi/2)
  t('asics',0,0,.049,.119,'#cdc9b4','italic bold')
  g.restore()
 },-.058)
 poster(-2.669,1.925,.162,.229,'#3473a4',g=>{
  g.fillStyle='#d9dcd7'
  g.beginPath();g.arc(.109,.058,.019,0,tau);g.fill()
  g.strokeStyle='#cfdbd6';g.lineWidth=.015
  g.beginPath();g.moveTo(.105,.081);g.lineTo(.084,.129)
  g.lineTo(.118,.154);g.lineTo(.099,.218)
  g.moveTo(.084,.13);g.lineTo(.051,.191);g.lineTo(.018,.165)
  g.moveTo(.057,.121);g.lineTo(.081,.084);g.lineTo(.113,.109);g.lineTo(.144,.078);g.stroke()
  g.fillStyle='#8eaeca';g.fillRect(.008,.018,.07,.009)
 },-.036)
 poster(-1.606,2.112,.672,.412,'#93b0c0',(g,t)=>{
  g.fillStyle='#31598e';g.fillRect(0,0,.672,.058)
  brand(g,.16,.074,.289,.112,'#c1d1d8')
  g.save()
  g.translate(.365,.207);g.rotate(.04)
  for(let [txt,x,y] of [['RUNNING',.029,.023],['SHOES',.035,.146]]){
   t(txt,x+.005,y+.007,.125,.508,'#d5d5c6','italic')
   t(txt,x,y,.125,.508,'#955e52','italic')
  }
  g.restore()
 },-.041)
 box(q,-1.584,1.859,-.085,.161,.193,.096,0x96673b,'wood').rotation.z=-.115
 box(q,-1.788,1.865,-.073,.106,.156,.03,0x829ba0).rotation.z=.321
 // Centre bay. A wire grid against pale curtains. Its left lamp and
 // lower cable are set farther back than the display on the right.
 for(let i=0;i<18;i++){
  box(q,-.813+i*.087,2.44,-.283,.088,1.384,.021,
   pick([0x576967,0x637171,0x697675,0x636f6b]))
 }
 for(let x of [-.668,-.109,.548]){
  post(q,x,2.433,-.242,.016,1.363,red)
  post(q,x,3.09,-.242,.025,.07,zinc)
 }
 for(let i=0;i<9;i++)post(q,-.754+i*.174,2.423,-.2,.004,1.29,0x462d29)
 for(let i=0;i<8;i++)beam(q,[-.78,1.854+i*.171,-.198],[.642,1.854+i*.171,-.198],.004,0x4c3332)
 part(q,new T.CylinderGeometry(.087,.14,.278,16),-.593,2.309,-.164,1,1,1,0xcac3ae)
 post(q,-.592,2.446,-.164,.095,.02,iron)
 post(q,-.592,2.161,-.164,.143,.019,0x918675)
 post(q,-.592,1.959,-.164,.014,.389,zinc)
 box(q,-.603,1.869,-.152,.24,.174,.155,0x8d9290)
 beam(q,[-.497,1.81,-.054],[-.558,1.895,-.061],.008,soot)
 beam(q,[-.558,1.895,-.061],[-.649,1.896,-.059],.009,soot)
 beam(q,[-.649,1.896,-.059],[-.753,1.851,-.06],.007,soot)
 // East bay. Shelf, small cartons and the visible part of a card.
 poster(1.505,2.016,.687,.47,'#d1cdb7',(g,t)=>{
  t('asics',.299,.154,.26,.609,'#28333b','normal')
  t('THE SHOES FI',.324,.369,.119,.673,'#323839','italic')
 },-.063)
 box(q,1.504,2.293,-.107,.766,.044,.161,0x977c56,'wood')
 box(q,1.51,2.309,-.037,.773,.015,.019,0xb8a47a)
 for(let [x,w,h,c] of [[1.272,.044,.114,amber],[1.367,.098,.161,0xd4cdbd],
  [1.49,.112,.096,0xa27647],[1.616,.096,.168,0xbdc5ba],[1.738,.062,.198,0x42687c]]){
  box(q,x,2.316+h/2,-.089,w,h,.116,c)
  box(q,x,2.327+h*.34,-.029,w*.93,.022,.008,c===amber?0xb0a796:0x6a6b61)
 }
 box(q,2.147,2.437,-.221,.753,1.297,.085,0x677372)
 post(q,2.117,2.009,-.086,.024,.501,0xa29572)
 beam(q,[2.117,2.26,-.086],[2.083,2.302,-.086],.024,pearl)
 beam(q,[2.083,2.302,-.086],[1.878,2.302,-.086],.025,0xada380)
 post(q,2.376,2.442,-.137,.012,1.293,0x653d37)
 part(q,new T.CylinderGeometry(.031,.108,.131,14),2.292,1.856,-.061,1,1,1,0x963133)
 post(q,2.292,2.016,-.06,.021,.194,0x9e3536)
 post(q,2.292,2.111,-.06,.026,.014,0xb44743)
}
