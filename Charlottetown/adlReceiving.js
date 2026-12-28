// Street View source: Receiving hours (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=449yJrlrQRzhkB33Rik9rQ&heading=348&pitch=0&fov=26.18
// At the entrance a dark pane on either side narrows to the single
// white-framed door. The small print below the hours is indistinct.
{
 const q=group(5.03,0,-.064,0,south)
 const width=1.791,al=0xcbd1d6,frame=0xe8e9e8,rubber=0x273239
 const base=1.014,head=3.483,lintel=3.212
 box(q,width*.5,2.21,-.225,width,2.475,.054,0x1c2e36)
 box(q,width*.5,1.036,-.073,width,.056,.252,0xbdc4c6)
 box(q,width*.5,1.059,.024,width-.08,.012,.077,steel)
 box(q,width*.5,head,-.016,width,.065,.165,al)
 for(let x of [.017,.424,1.388,width-.013]){
  const h=x<.03||x>1.76?head:lintel
  box(q,x,(base+h)*.5,-.011,.047,h-base,.156,al)
  box(q,x,(base+h)*.5,.063,.034,h-base-.028,.016,frame)
 }
 for(let y of [1.084,lintel]){
  box(q,width*.5,y,-.014,width,.065,.134,al)
  box(q,width*.5,y,.047,width-.066,.047,.026,frame)
 }
 for(const [x,u,b,t] of [[.041,.398,1.105,3.185],[1.413,1.757,1.106,3.185],[.036,1.759,3.238,3.449],[.553,1.259,1.196,3.086]]){
  box(q,(x+u)/2,(b+t)/2,-.069,u-x,t-b,.018,0x0d202a)
  part(q,plane,(x+u)/2,(b+t)/2,.001,u-x,t-b,1,0x244251,'displayGlass')
  for(let a of [b,t])box(q,(x+u)/2,a,.004,u-x,.019,.062,rubber)
 }
 // Hinge side and kick plate wrap the door itself.
 for(let x of [.5,1.313])box(q,x,2.125,.017,.106,2.104,.084,frame)
 for(const [y,h] of [[3.136,.109],[1.14,.138]])box(q,.907,y,.017,.827,h,.082,frame)
 for(let y of [1.273,2.054,2.981]){
  box(q,.455,y,.063,.026,.137,.028,0x959da4)
  post(q,.457,y,.076,.009,.117,0xc6ced3)
 }
 box(q,.907,2.041,-.004,.709,.014,.031,0x557a8a)
 const pull=group(1.292,2.063,.07,0,q)
 box(pull,0,0,0,.074,.291,.018,0x89898b)
 for(let s of [-1,1]){
  beam(pull,[.016,s*.136,0],[-.048,s*.136,.035],.013,al)
  beam(pull,[-.048,s*.136,.035],[-.066,s*.115,.044],.014,frame)
 }
 beam(pull,[-.066,-.115,.044],[-.066,.115,.044],.014,frame)
 post(pull,.034,-.003,.023,.022,.038,0x767c7e).rotation.x=pi*.5
 box(pull,.034,-.022,.046,.008,.037,.006,0x3f3f43)
 box(q,1.803,2.198,.059,.046,.131,.053,rubber)
 box(q,-.339,1.514,.073,.187,.107,.09,0xd7d9d6)
 box(q,-.339,1.548,.115,.177,.063,.039,lip).rotation.x=.317
 // Camera at the left hinge. Its mount wraps the trim.
 box(q,.039,2.805,.076,.11,.136,.124,al)
 const lens=group(.039,2.788,.133,-.098,q)
 lens.rotation.x=.4
 post(lens,0,0,.03,.066,.104,frame).rotation.x=pi*.5
 post(lens,0,0,.09,.056,.047,rubber).rotation.x=pi*.5
 post(lens,0,0,.113,.031,.014,0x1e3046,'glass').rotation.x=pi*.5
 // Blue paper behind the glass. Only the first two lines are legible.
 sign(q,.908,2.661,.009,.709,.333,'#4989be',(g,t)=>{
  t('HOURS OF RECEIVING',.354,.074,.067,.649,'#0e2843')
  t('6AM - 3PM',.354,.174,.13,.646,'#14233d')
  g.fillStyle='#244970'
  for(let j of [0,1]){
   for(let k=0;k<6-j;k++)g.fillRect(.082+k*.093+j*.057,.25+.028*j,.069+.013*Math.sin(k*7),.013)
  }
 })
 for(let [y,k] of [[2.401,1],[2.274,.83]]){
  box(q,1.19,y,.009,.089*k,.089*k,.005,0xefede6)
  post(q,1.19,y,.016,.03*k,.009,0xad5547).rotation.x=pi/2
  post(q,1.19,y,.022,.023*k,.007,0xe8ebe7).rotation.x=pi/2
 }
}
