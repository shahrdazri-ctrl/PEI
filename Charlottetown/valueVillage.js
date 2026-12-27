// Street View source: Value Village (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ZavQwMY59_ZnJZGC5kikkA&heading=209&pitch=2&fov=65.49
// Pond Street. The roof's metal triangle is an open frame, visible
// against the sky in the views through the parking rows.
function donationPanel(p,x,y,z,w,h,kind=0){
 const q=group(x,y,z,0,p)
 box(q,0,0,.116,w+.084,h+.092,.236,0x253c33)
 sign(q,0,0,.243,w,h,'#adcf59',(g,t)=>{
  if(kind===1){
   t('Donate here',w*.265,h*.48,h*.68,w*.49,'#293e30','600')
   t('to our nonprofit partner',w*.748,h*.62,h*.269,w*.457,'#384731','500')
  }else{
   t('Donation Centre',w*.459,h*.538,h*.695,w*.873,'#222d29','600')
   if(kind===0){
    g.beginPath()
    for(let [u,v] of [[.919,.289],[.954,.289],[.988,.528],[.954,.782],[.919,.782],[.946,.528]])g.lineTo(u*w,h*v)
    g.closePath();g.fillStyle='#252e26';g.fill()
   }
  }
 })
}
function plazaDoor(q,x,z,y=.112,color=0xa8abae){
 let d=group(x,y,z,0,q)
 box(d,0,1.046,.036,1.031,2.142,.11,0x474339)
 box(d,0,1.032,.081,.941,2.058,.064,color)
 box(d,-.352,1.039,.16,.168,.03,.103,0x716c64)
 box(d,0,.013,.078,1.092,.063,.441,0xb0a79b)
 return d
}
function plazaLight(q,x,y,z){
 box(q,x,y,z+.073,.422,.194,.158,0x363c38)
 box(q,x,y-.049,z+.171,.305,.126,.045,0xffedd1,'lamp').rotation.x=.379
 luminaire(q,x,y-.227,z+.258,false)
}
{
 const p=university,save=seed
 seed=278631
 const green=0x34584c,cap=0x294a43,plaster=0xdcc2a5,salmon=0xc99274,red=0xb75e46
 const shop=group(-150.405,0,-117.183,.0377,p)
 const w=49.894,d=34.453
 box(shop,-w/2,3.118,-d/2,w,6.239,d,plaster,'cement')
 box(shop,-w/2,4.817,-d/2,w+.136,3.247,d+.185,green,'tin')
 box(shop,-w/2,6.442,-d/2,w+.226,.101,d+.289,cap)
 box(shop,-w/2,3.193,-d/2,w+.183,.079,d+.228,0x35483c)
 box(shop,-w/2,.121,-d/2,w+.043,.209,d+.067,0x9d9482,'cement')
 for(let j of [0,1]){
  let a=group(0,0,-j*d,pi*j,shop)
  let direction=j?1:-1
  box(a,direction*.733,1.689,.029,1.509,3.241,.098,0xc49f87,'cement')
  for(let h of [.844,1.751,2.576])box(a,direction*.751,h,.079,1.492,.015,.009,0xa48878)
 }
 // Two wings of shop glass, terracotta band, piers and lower fan lights
 for(let [x,width,window,span,posters] of [[-12.027,12.156,-14.468,8.962,1],[-33.26,12.205,-30.944,8.527,0]]){
  box(shop,x,3.868,.134,width,1.176,.302,0xc19a81,'cement')
  box(shop,x,3.255,.147,width,.091,.338,0x8a7868)
  for(let u of [x-width/2,x+width/2]){
   box(shop,u,1.699,.123,1.157,3.197,.301,0xc69d82,'cement')
   box(shop,u,3.868,.172,1.165,1.191,.304,red,'redBlock')
  }
  arcade(shop,window,.155,span,5,[],{base:.382,high:3.231,head:2.178,trim:0xe1ded4,tint:0x242827,transom:0x383634})
  if(posters){
   for(let i=0;i<4;i++){
    const f=group(window+(i-1)*span/5,1.661,.364,0,shop)
    sign(f,0,0,0,1.632,1.326,i>1?'#a2c553':i?'#f4f2e4':'#295c65',(g,t)=>{
     if(i===1){
      t('DIABETES',.812,.511,.252,1.452,'#286995')
      t('CANADA',.812,.814,.34,1.476,'#3976aa')
     }else if(i===0){
      t('REUSE.',.836,.472,.313,1.51,'#dfefe3')
      t('RETHINK.',.818,.858,.289,1.521,'#eddec9')
     }else{
      t(i===2?'Community':'❯',.811,.26,.207,1.498,'#fffceb')
      t(i===2?'Donation':'❯',.823,.599,.341,1.501,'#fffded')
      if(i===2)t('Centre',.823,.874,.249,1.351,'#fffded')
      g.fillStyle='#ddecaa';g.fillRect(.11,.946,1.378,.051)
     }
    })
   }
  }else for(let j=0;j<3;j++)notice(shop,window+span*(j-1)/5,1.061,.371,1.011,1.249,'THRIFT',['#bd6337','#39899d','#236e72'][j],'#f3eccc')
  plazaLight(shop,x+1.418,4.937,.106)
 }
 for(let x of [-9.207,-36.831]){
  let frame=group(x,0,.105,0,shop)
  arcade(frame,0,.093,.911,1,[0],{base:.163,high:2.209,head:1.987,trim:0xdcdacf})
 }
 const v=group(-22.734,0,.083,0,shop)
 box(v,0,4.762,.118,9.628,3.285,.383,0xc89374,'cement')
 for(let s of [-1,1]){
  box(v,s*4.351,2.664,.331,.946,5.212,.652,0xc7977d,'cement')
  box(v,s*4.366,3.847,.392,.972,1.137,.691,red,'redBlock')
  box(v,s*3.844,1.722,.236,.163,3.128,.426,0x5b493d)
  beam(v,[s*3.866,6.393,.162],[0,8.518,.162],.075,0x375146)
  for(let u of [.383,1.889]){
   beam(v,[s*u,6.379,.161],[s*u,8.517-u*.55,.161],.029,0x5a7168)
  }
 }
 beam(v,[0,5.731,.382],[0,8.51,.159],.057,cap)
 beam(v,[-1.112,7.893,.161],[1.112,7.893,.161],.032,cap)
 beam(v,[-.823,6.36,.159],[.821,6.36,.159],.102,cap)
 box(v,0,4.464,.58,7.735,1.771,.531,0x612f2c)
 box(v,0,4.474,.859,7.426,1.604,.081,white)
 sign(v,0,4.48,.902,7.25,1.454,'#bd2d38',(g,t)=>t('value village',3.626,.766,1.292,6.966,'#fcf5ed','700'))
 arcade(v,0,.139,7.547,8,[2,3,4,5],{base:.127,high:3.327,head:2.101,trim:0xd5dbd7,transom:0x303e42,push:true})
 for(let j of [-2.51,2.51])box(v,j,2.771,.337,2.45,.073,.107,0xc5cec9)
 metalSoffit(v,0,3.378,.149,7.738,0x51413c,.605)
 patch(v,0,1.025,4.581,1.307,0x47433c,'lot',.163)
 donationPanel(shop,-4.49,5.488,.121,8.144,1.254)
 donationPanel(shop,-44.332,5.45,.135,10.734,1.602,1)
 arcade(shop,-44.414,.037,9.607,7,[1,5],{base:.148,high:3.139,head:2.187,trim:0xedeae4,tint:0x98a0a1})
 for(let x of [-41.264,-47.647,-9.237])for(let a of [-1,1]){
  const rail=group(x,0,1.225,0,shop)
  beam(rail,[.48*a,.119,0],[.353*a,1.076,0],.029,0xb2493b)
  beam(rail,[.353*a,1.076,0],[0,1.076,0],.029,0xb2493b)
 }
 for(let k=0;k<34;k++)box(shop,-.728-k*1.48,.072,1.121,1.47,.132,2.251,0xc59c82,'block')
 box(shop,-24.981,.128,2.216,50.014,.073,.184,0xe4ae3a)
 for(let [x,z] of [[-6.925,-17.52],[-21.362,-23.764],[-28.182,-7.416],[-41.381,-14.682]])roofPack(shop,x,6.372,z,3.414,.698,1.847)
 const side=group(.096,0,0,pi*.5,shop)
 donationPanel(side,4.121,5.594,.013,6.584,1.057)
 for(let x of [.745,d-.733]){
  box(side,x,1.618,-.051,1.478,3.197,.155,0xc39d87,'cement')
  for(let h of [.844,1.751,2.576])box(side,x,h,.028,1.474,.014,.009,0x846657)
 }
 for(let x of [8.591,32.371])plazaLight(side,x,5.219,0)
 const exitDoor=plazaDoor(side,11.314,-.052,.084)
 decal(exitDoor,0,1.518,.119,.606,.293,'EXIT','#aa352f','#efe2da')
 for(let y of [.694,1.019,2.113])post(side,9.978,y,.019,y===1.019?.118:.069,.201,0x9c2824).rotation.x=pi/2
 apronLot(side,-.525,12.659,-.124,1.652,0xc6b7a5,'cement',.08)
 notice(side,18.626,3.458,.003,.443,.337,'NOTICE','#594844','#f6e6c9')
 decal(side,24.774,2.497,.018,.568,.907,'❯','#8ac744','#213728')
 // INCLUDE villageLot
 // INCLUDE mapleShops
 // INCLUDE donationLane
 seed=save
}
