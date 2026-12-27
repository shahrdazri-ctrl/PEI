// Street View source: Laundry and car wash (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=BrqcGV4PwvEP2Rq6u-yWMA&heading=337&pitch=1&fov=99.54
{
 let roofRed=0xde6648
 let wash=unit(p,117.04,-10.8,9.15,23.55,2.6,2.07,0xe2e4df,roofRed,[[-1.03,-.19,2.1]])
 box(wash,0,2.64,.379,9.236,.115,1.036,0xf8f5e0)
 box(wash,0,2.784,.392,9.31,.074,1.112,roofRed,'tin').rotation.x=.201
 for(let s of [-1,1]){
  box(wash,s*2.677,1.787,.08,1.965,.956,.119,white)
  pane(wash,s*2.677,1.799,.158,1.697,.707,2)
  box(wash,s*4.387,1.331,.648,.106,2.623,.127,white)
  beam(wash,[0,4.65,.33],[s*4.73,2.542,.33],.078,white)
 }
 door(wash,.102,.091,.079,0x6a8eb5)
 decal(wash,.023,1.739,.218,.462,.17,'OPEN','#e4e4d9','#354970')
 sign(wash,1.107,1.701,.166,.929,1.124,'#2b6fa8',(g,txt)=>{
   txt('Fluff',.46,.219,.236,.769,'#e5ece6','italic 600')
   for(let [i,t] of ['Self Serve','Drop Off Service','Wash & Fold'].entries())txt(t,.46,.51+i*.201,.116,.774,'#f9eacd')
 })
 post(wash,0,4.148,.082,.219,.124,0x78786c).rotation.x=pi*.5
 for(let k=-3;k<=3;k++)box(wash,0,4.148+.047*k,.149,.318,.014,.019,white)
 gooseneck(wash,.088,4.37)
 let side=group(-4.589,0,-11.75,-pi*.5,wash)
 pane(side,7.6,1.853,0,1.245,.637,2)
 hvac(side,4.98,1.32,0)
 for(let x of [-7.84,-6.88,-5.9,-4.87,-.95,.014,1.01,1.99]){
  post(side,x,.646,.56,.418,1.21,0xdedfdc)
  post(side,x,1.276,.56,.355,.149,0xdbded6)
  post(side,x,1.404,.56,.173,.25,0x818a8d)
  box(side,x,1.008,1.006,.134,.13,.012,0xebb865)
 }
 for(let x of [-6.82,-4.36,-.294,2.588])box(side,x,.423,1.856,1.887,.836,.519,0xd0c7ad,'cement')
 let flank=group(4.599,0,-11.72,pi*.5,wash)
 for(let x of [-9.17,-5.19,-1.65,1.48,5.19,8.53]){
  box(flank,x,1.232,.056,3.34,2.451,.15,0xdddcd2,'tin')
  if(x<0)door(flank,x,.137,.149,0xaaa99d)
  else pane(flank,x,1.58,.147,1.57,.854,2)
  gooseneck(flank,x,2.489,.067)
 }
 // Adjacent bay doors behind the pitched section.
 const back=unit(p,117.4,-33.65,11.4,9.04,4.76,.26,0xdbdad3,0xa53529,[],'tin')
 for(let x of [-3.25,1.43])serviceBay(back,x,.118,.09,3.81,3.75,0x8c8a83,0)
 let far=group(5.73,0,-4.46,pi/2,back)
 serviceBay(far,.62,.01,0,3.97,3.96,0x8b877e,0)
 // The signed driveway is west of the wash. Keep its concrete nose clear.
 apronLot(p,104.22,144.14,-3.437,-52.43,0xe5d7c4,'lot',.018)
 apronLot(p,110.18,126.18,-3.416,-10.96,0xf1e1cd,'cement',.021)
 apronLot(p,100.11,107.92,-3.526,-36.059,0xc1baba,'road',.023)
 for(let j=0;j<7;j++)patch(p,141.7,-7.96-j*3.344,5.37,.122,0xe4decd,'plain',.042)
 patch(p,139.04,-18.01,.122,20.14,0xe4decd,'plain',.043)
 park(p,109.21,-8.07,1.719,0xe3e4dd,4)
 park(p,119.03,-6.87,-2.844,0xebedec)
 park(p,127.42,-6.764,-1.468,white,1)
 park(p,129.31,-32.41,1.649,0x282f39,2)
 park(p,129.76,-36.76,1.591,0x373c3f,1)
 // Vacuum island with a looped hose and pedestal.
 for(let z of [-14.66,-21.5]){
  box(p,125.76,.175,z,2.49,.35,1.867,0xc3b7a7,'cement')
  post(p,125.68,1.097,z,.481,1.881,0xa9a599)
  post(p,125.68,2.129,z,.536,.607,0xe5e3dd)
  for(let s of [-1,1]){
   let a=group(125.68+s*.433,0,z,s*pi*.5,p)
   box(a,0,1.14,.026,.531,1.582,.106,0x45474a)
   box(a,0,1.139,.094,.371,1.148,.05,0x863825)
   for(let j=0;j<6;j++)box(a,0,.731+j*.167,.139,.296,.08,.031,0xf0d7ae)
   for(let j=0;j<16;j++){
    const at=t=>[.387*Math.cos(t),1.79-1.33*Math.sin(t),.448*Math.sin(t)-.021]
    beam(a,at(j*pi/16),at((j+1)*pi/16),.051,s===1?0x32393a:0x254c9c)
   }
  }
 }
 const marker=group(122.02,0,-4.81,-pi*.5,p)
 post(marker,0,2.14,0,.06,4.28,0x574f46)
 box(marker,0,3.436,0,.984,2.801,.204,0x4e4949)
 for(let z of [-1,1]){
  sign(marker,0,3.43,z*.107,.938,2.75,'#ebe8d8',(g,txt)=>{
   txt('Fluff',.469,.159,.207,.797,'#b53324','italic 700')
   g.fillStyle='#2b486f';g.fillRect(.025,.29,.891,1.02);g.fillRect(.025,1.921,.891,.412)
   for(let [y,t] of [[.463,'TOUCHLESS'],[.731,'CAR'],[.969,'WASH'],[2.041,'LAUNDRY'],[2.227,'MAT']])txt(t,.469,y,.151,.796,y>2?'#f1dc75':'#fff')
   txt('Self Serve',.469,1.46,.156,.802,'#202b50')
   txt('Car Wash',.469,1.717,.168,.794,'#202b50')
   txt('DROP OFF',.469,2.46,.14,.81,'#453226')
   txt('SELF SERVE',.469,2.63,.132,.81,'#453226')
  },z>0?0:pi)
 }
 signPost(p,96.74,-4.71,pi*.5,'EDEN','')
 cornerStop(p,96.38,-5.21,pi)
}
