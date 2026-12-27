// Street View source: Price Mart (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=6aSI4ei0sFxaZvll5CLkdQ&heading=67&pitch=2&fov=81.23
function dominoPanel(p,x,y,z,w,h,bg='#373a39',ink='#f6f3e7'){
 box(p,x,y,z,w+.071,h+.066,.143,0x494a45)
 sign(p,x,y,z+.079,w,h,bg,(g,t)=>{
  g.save()
  g.translate(w*.193,h*.479);g.rotate(.717)
  g.fillStyle='#eae8d9';g.fillRect(-.242*h,-.471*h,.484*h,.942*h)
  g.fillStyle='#c93b39';g.fillRect(-.215*h,-.445*h,.43*h,.426*h)
  g.fillStyle='#2a668b';g.fillRect(-.215*h,.013*h,.43*h,.428*h)
  for(let [u,v] of [[0,-.221],[-.093,.142],[.093,.331]]){
   g.fillStyle='white';g.beginPath();g.arc(u*h,v*h,h*.055,0,tau);g.fill()
  }
  g.restore()
  t('Domino’s',w*.622,h*.579,.533*h,w*.651,ink,'bold')
 })
}
{
 const w=42.279,d=29.445,h=5.935,hard=0x41495d,limestone=0xe7d2bb,trim=0xe2e2d9
 const shop=group(96.974,0,43.172,pi+.015,p)
 box(shop,0,h/2,-d/2,w,h,d,limestone,'block')
 box(shop,0,.33,-d/2,w+.091,.637,d+.078,0xb8aba0,'cement')
 // Long transverse ridge and three projecting entrance gables.
 gable(group(-w*.5,0,-d*.5,-pi/2,shop),d,w,h,7.612,0xe1ded1,hard)
 for(let s of [-1,1]){
  let f=group(s*w*.501,0,-d*.5,s*pi*.5,shop)
  post(f,0,12.379,.173,.486,.097,0xad693a).rotation.x=pi*.5
  for(let u of [-13.581,0,13.756]){
   post(f,u,2.881,.126,.043,5.752,0xcecec7)
   gooseneck(f,u+.934,5.622,.051)
  }
  for(let i=0;i<8;i++)box(f,i*3.63-12.612,h*.467,.062,.028,5.507,.027,0xac9c87)
 }
 for(let u of [-19.22,4.531,20.617]){
  post(shop,u,2.976,.129,.057,5.914,0xe3e1d6)
  beam(shop,[u,.146,.111],[u,.11,.45],.051,trim)
 }
 metalSoffit(shop,0,h,0,w+.324,trim,.33)
 for(let y of [2.855,7.924])box(shop,0,h+.28+y*.515,-y,w+.259,.114,.113,0x393d47)
 const arch=pediment(shop,-6.855,h,.804,20.907,7.571,15.791,0xf2f2ed,trim,hard,'plain',.317)
 pediment(shop,-6.855,h,1.191,8.408,2.95,6.366,0x6d6a62,trim,hard,'plain',.217)
 post(arch,0,6.467,.069,.423,.096,0xc57847).rotation.x=pi*.5
 for(let j=0;j<24;j++){
   const top=a=>[2.173*Math.cos(a),2.101*Math.sin(a),.47]
   face(arch,[[0,0,.47],top(pi*j/24),top(pi*(j+1)/24)],0xf7f6ee)
 }
 const small=pediment(shop,14.438,h,.66,8.337,2.932,6.034,0x9d9687,trim,hard,'brick',.213)
 for(let q of [-1,1])pediment(shop,14.438+1.823*q,h,1.079,3.63,1.196,2.741,0x635f56,trim,hard,'brick',.158)
 post(small,0,2.051,.131,.222,.118,0xb37548).rotation.x=pi*.5
 const pale={high:4.24,base:1.099,head:2.254,transom:0x606c6d,tint:0x353d3d,trim:0xe0e1da}
 for(let u of [-13.459,-.261])arcade(shop,u,.074,5.379,5,[],pale)
 for(let u of [-10.344,-3.368]){
  box(shop,u,2.18,.283,.924,4.442,.531,limestone,'block')
  box(shop,u,.43,.281,1.032,.781,.617,0xa79d8d,'brick')
 }
 arcade(shop,-6.847,.211,6.071,6,[1,2,3,4],{high:4.309,base:.176,head:2.889,tint:0x293335,trim:0xdcdcd2})
 panels(shop,-6.857,4.989,.308,18.711,1.216,0xd8454a,11,1,'plain',0x9b4e45)
 box(shop,-6.857,4.216,.525,18.924,.115,.856,0xc7c4b8)
 box(shop,-6.862,5.653,.486,18.923,.079,.892,0xe5e4dc)
 box(shop,-6.862,4.976,.593,8.098,1.182,.539,0xa43435)
 sign(shop,-6.849,5.003,.867,7.984,1.142,'#b7333a',(g,t)=>t('PRICE MART',4,.615,1.113,7.805,'#fff8e6','900'))
 for(let u of [8.703,11.555,16.249,19.078])arcade(shop,u,.058,2.419,2,[],pale)
 for(let u of [13.347,14.617])arcade(shop,u,.142,1.169,1,[0],{high:4.137,base:.159,head:2.595,trim:0xdad8ca})
 for(let k=0;k<2;k++)notice(shop,15.668+k*1.16,2.19,.289,.913,1.527,k?'PIZZA':'FRESH','#b84133','#eed4a8')
 box(shop,14.03,4.923,.172,13.437,1.467,.363,0x383b3e)
 coldSign(shop,11.815,4.893,.378,2.437,1.061,'ELATIK','#2b2a2d','#da999a')
 dominoPanel(shop,17.669,4.923,.41,5.116,1.135)
 for(let u of [-14,-8,-3.371,13.733,17.945])luminaire(shop,u,4.083,.969)
 const south=group(w*.5+.071,0,-d*.5,pi*.5,shop)
 dominoPanel(south,-11.101,5.278,.131,6.241,1.171,'#626e71')
 coldSign(south,-2.294,5.271,.059,11.212,1.166,'566-9000      www.Dominos.ca','#636d6f','#efeee9')
 for(let u of [-11.782,-5.773])arcade(south,u,.025,1.983,2,[],{high:4.459,base:2.259,head:1.861,trim:0xe7e6d7})
 for(let j of [-1,1])notice(south,-11.778+j*.47,3.3,.233,.887,1.871,'PIZZA','#c67a49','#fff4d5')
 door(south,.685,.604,.118,0xcdcdca)
 for(let j=0;j<3;j++)box(south,.684,.103*(3-j),.369+j*.342,1.662,.195*(3-j),.383,0x857c70,'cement')
 for(let j of [-.374,1.751])bollard(south,j,1.106,0xc38148,1.113)
 post(south,-4.477,6.839,.223,.275,.604,0x363e43).rotation.x=pi*.5
 post(south,-4.477,6.839,.584,.207,.091,0xd5d3cc).rotation.x=pi*.5
 // Street-facing pylon. The last panel has a white background on both sides.
 const board=twinPylon(p,92.989,13.39,8.286,4.514,pi*.5,[
  [1.895,'#b7393e','P R I C E|M A R T','#fff4ee'],[1.809,'#272626','OPEN SUNDAY|11am-7pm','#ebac63'],
  [1.752,'#e7d6a6',(f,w,h)=>{box(f,0,0,0,w,h,.051,0xd7c599);coldSign(f,1.063,0,.032,1.923,1.147,'ELATIK','#1e2023','#bf898e')}],
  [1.899,'#e2dbcd',(f,w,h)=>dominoPanel(f,0,0,.033,w-.061,h-.037,'#eee9de','#396988')]
 ],0xbc383b)
 board.scale.set(.713,.837,.927)
}
