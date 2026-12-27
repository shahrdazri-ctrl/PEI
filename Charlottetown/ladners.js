// Street View source: Ladner’s Source for Sports (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=lzrey_7JAYa8UBclx_YAcg&heading=334&pitch=3&fov=95.23
// Eden Street face of the sports store. The window graphics are drawn in code.
function sourceLettering(p,x,y,z,w,h,colour='#213042'){
 sign(p,x,y,z,w,h,colour,(g,t)=>{
  const center=w*.649
  g.save()
  g.translate(w*.155,h*.53)
  g.scale(Math.min(w*.183,h*.396),Math.min(w*.221,h*.396))
  g.strokeStyle='#f7f7f0';g.lineWidth=.251;g.lineCap='butt'
  for(let k=0;k<2;k++){
   g.beginPath();g.moveTo(.447,-.556)
   g.bezierCurveTo(-.452,-1.351,-1.049,-.124,-.257,.196)
   g.bezierCurveTo(.087,.355,.314,.109,.135,-.003)
   g.stroke()
   g.rotate(pi)
  }
  g.restore()
  t("LADNER’S",center,h*.166,h*.188,w*.497,'#f4f3ef','800')
  t("S O U R C E",center,h*.494,h*.337,w*.661,'#f6f6f0','900')
  t("FOR SPORTS",center,h*.829,h*.192,w*.596,'#f3f3ef','800')
 })
}
function hockeyPrint(p,x,y,z,w,h,right){
 sign(p,x,y,z,w,h,right?'#ebece9':'#d77d7b',(g,t)=>{
  const color=right?'#334671':'#b52f38',dark='#303744',stripe=right?'#e08859':'#222b37'
  if(!right){g.fillStyle='#f4f0ea';g.fillRect(w*.18,h*.154,w*.739,h*.696)}
  t('CCM',w*.146,h*.063,h*.084,w*.218,right?'#b84942':'#f1f1ea','italic 900')
  g.save()
  g.scale(w/100,h/115)
  g.translate(right?1:6,right?1:-3)
  if(!right){g.translate(8,4);g.scale(.836,.85)}
  function stroke(points,c,size,cap='round'){
   g.strokeStyle=c;g.lineWidth=size;g.lineCap=cap;g.lineJoin='round';g.beginPath()
   points.forEach(([u,l],i)=>i?g.lineTo(u,l):g.moveTo(u,l));g.stroke()
  }
  function dot(u,v,d,c){g.beginPath();g.fillStyle=c;g.arc(u,v,d,0,tau);g.fill()}
  stroke([[45,58],[27,75],[14,66]],dark,11)
  stroke([[33,70],[23,73],[14,68]],color,9)
  stroke([[19,68],[17,71]],'#eceadf',5)
  stroke([[14,69],[10,65],[12,59]],dark,6)
  stroke([[5,66],[11,56]],'#acaca8',1.3)
  stroke([[44,59],[55,72],[48,92]],color,12)
  stroke([[56,65],[54,77]],dark,10)
  stroke([[51,78],[46,92]],color,9)
  stroke([[46,78],[56,81]],'#f4e6df',2.4)
  stroke([[48,92],[47,98],[57,101]],dark,6.4)
  stroke([[42,103],[58,105],[61,104]],'#a4aaa8',1.82)
  stroke([[40,57],[54,59]],dark,17)
  stroke([[51,50],[39,45],[52,34],[60,37],[46,55]],color,16)
  stroke([[53,25],[44,38],[37,45]],stripe,5)
  stroke([[39,50],[54,57]],'#ece8e1',2.4)
  stroke([[37,48],[54,55]],stripe,2.4)
  stroke([[53,32],[48,47],[65,58]],color,9)
  stroke([[45,45],[56,46]],'#e6ddd9',3)
  stroke([[62,56],[67,58]],dark,9)
  stroke([[50,35],[35,29],[30,20]],color,8.7)
  stroke([[34,31],[39,26]],'#e6ddd9',2.9)
  stroke([[31,23],[31,19]],dark,8.1)
  stroke([[29,17],[91,78],[97,77]],dark,1.69,'square')
  dot(62,24,5.19,'#a27966')
  dot(59,20,6.98,dark)
  stroke([[57,21],[67,23]],stripe,2.4)
  stroke([[60,20],[68,20]],'#efece1',1.28)
  stroke([[64,21],[65,29],[62,29]],'#767985',.967)
  g.restore()
  if(!right)t('THE BEST',w*.437,h*.909,h*.131,w*.68,'#262427','900')
 })
}
{
 const save=seed,p=eden,navy=0x202d40,steel=0x222f3f
 seed=475775
 let store=unit(p,229.84,-12.882,36.59,24.77,8.088,0,0xf6f2e8,0xf1f1df)
 panels(store,-14.37,6.684,.41,7.891,3.807,navy,3,2,'paint')
 sign(store,-14.34,6.775,.49,5.411,1.291,'#223146',(g,t)=>{
  t('TEAM',1.61,.647,.657,2.391,'#f6f5ea','900')
  t('WORKS',4.024,.65,.653,2.679,'#eeeff1','400')
 })
 const left=group(-18.314,0,-12.384,-pi*.5,store)
 panels(left,8.809,6.681,.087,8.114,3.807,navy,3,2,'paint')
 for(let u of [-10.569,-5.042,.061,3.335]){
  pane(left,u,5.562,.087,1.066,1.172,1,0xf6f1e3)
  gooseneck(left,u,6.982,.089)
 }
 for(let u of [-9.35,-5.61])hvac(left,u,2.63,.077)
 gooseneck(store,-6.961,6.958,.021)
 arcade(store,-14.907,.141,4.91,3,[2],{high:4.737,head:2.769,transom:0xe2e4dd})
 sign(store,-14.898,4.043,.383,4.786,1.241,'#e9e9e7',(g,t)=>{
  t('adidas',.86,.723,.348,1.19,'#302d2b')
  for(let j=0;j<3;j++){g.fillStyle='#2c2a29';g.save();g.translate(.59+j*.179,.459);g.rotate(-.63);g.fillRect(-.06,-.113*j,.121,.14+.1*j);g.restore()}
  t('ALB',2.34,.55,.476,1.153,'#305787','italic bold')
  t('UA',3.93,.52,.519,1.066,'#272c32','italic 900')
 })
 sourceLettering(store,-15.539,2.91,.376,3.084,1.398)
 sign(store,-15.604,1.397,.371,3.091,1.339,'#c4c3b4',(g,t)=>{
  for(let i=0;i<11;i++){
   let x=.132+i*.281,y=.389+.16*Math.sin(i*11.17)
   g.fillStyle=['#352922','#b38462','#aa765e'][i%3];g.beginPath();g.arc(x,y,.101,0,tau);g.fill()
   g.fillStyle=['#1d5044','#b45a48','#242532','#f0ecd6'][i%4]
   g.fillRect(x-.133,y+.107,.263,1)
   t(String(8+i),x,y+.349,.139,.196,'#e5e6df')
  }
 })
 decal(store,-13.293,3.123,.378,1.037,.326,'T E A M W O R K S','#1d252e')
 panels(store,6.819,4.275,.316,19.933,8.098,steel,8,4,'glass')
 sourceLettering(store,1.974,6.994,.394,7.519,2.521,'#243447')
 box(store,2.195,2.365,.417,10.689,4.592,.123,0x30302f,'tin')
 for(let j=0;j<11;j++)box(store,2.513,4.739+.079*j,.603,11.276,.074,.387,0xa5856c,'side')
 for(let j=0;j<54;j++)box(store,7.652,.228+.083*j,.604,.992,.078,.371,0x95765e,'side')
 const doorWall=group(-.646,0,.467,0,store)
 box(doorWall,-1.926,1.335,.085,1.12,2.455,.132,0x454442)
 box(doorWall,-1.966,1.883,.167,.745,.566,.041,0xeae6dd)
 arcade(doorWall,0,0,2.62,2,[0,1],{high:4.736,head:2.324,tint:0x111e25,push:true})
 sourceLettering(doorWall,0,3.938,.221,2.51,1.376)
 decal(doorWall,0,2.909,.223,2.361,.454,'Welcome','#34474e')
 for(let j of [-1,1]){
  sourceLettering(doorWall,j*.66,1.728,.162,.891,.413,'#222e36')
  for(let k=0;k<3;k++)box(doorWall,j*.676,.64+k*.079,.162,.464,.016,.014,white)
 }
 hockeyPrint(store,2.246,2.489,.598,3.062,4.377,false)
 hockeyPrint(store,5.489,2.489,.598,3.283,4.377,true)
 for(let x of [.638,2.26,3.814,5.514,7.114])box(store,x,2.528,.627,.067,4.503,.073,white)
 box(store,3.876,3.177,.637,6.453,.083,.059,white)
 for(let x of [-.61,2.2,4.95,6.859])box(store,x,4.636,.762,.183,.05,.167,iron)
 const east=group(18.305,0,-12.384,pi*.5,store)
 panels(east,-.37,6.176,.116,12.07,4.718,navy,5,2,'paint')
 sourceLettering(east,-.39,6.303,.201,9.16,3.798)
 arcade(east,.058,.12,23.81,14,[6,7],{high:4.305})
 box(store,17.545,2.262,.023,1.473,4.131,.079,0xb3363f)
 decal(store,17.52,3.336,.144,1.354,.894,'HH','#ba3043')
 sign(store,17.51,1.48,.145,1.311,2.697,'#26394a',(g,t)=>{
  g.fillStyle='#577996';g.beginPath();g.arc(.656,.736,.541,0,tau);g.fill()
  t('HELLY HANSEN',.656,1.759,.149,1.266)
 })
 // INCLUDE sportLot
 seed=save
}
