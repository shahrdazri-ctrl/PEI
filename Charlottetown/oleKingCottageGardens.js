// Street View source: Gate and the silver car (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=aQogL9SSS7J5oYJes-ERHw&heading=315&pitch=-3&fov=58.18
// The dip between the gabled cottages is paved. A wooden gate, the
// visible sides of both houses and the silver car constrain the width.
// The two gardens meet the sidewalk at different heights.
{
 const p=euston,save=seed
 seed=381911
 const lawn=(x,z)=>{
  let base=x<91.34?.348:.302
  let edge=softstep(80.3,81.105,x)*(1-softstep(90.734,91.34,x))+softstep(94.421,95.06,x)*(1-softstep(102.766,103.41,x))
  return (.099+base*edge*(1-softstep(182.966,186.921,z)))*softstep(80.267,80.961,x)+.033
 }
 for(let [u,b] of [[80.322,91.34],[94.415,103.34]])gardenSurface(p,u,b,182.731,186.706,(x,z)=>{
  const beds=x<91.34?
   .213+.441*(1-softstep(183.7,184.688,z)):
   .186+.683*(1-softstep(184.746,185.322,z))
  return [lawn(x,z),.092,beds*(.813+.079*Math.cos(x*3.175))]
 },.213)
 for(let [a,b,z,w,n,h] of [[81.45,85.126,183.128,.29,251,.43],[82.154,83.497,183.784,.32,127,.32],[84.25,85.168,184.089,.194,134,.338],[89.095,90.88,184.134,.351,243,.489],[92.181,94.51,170.803,.504,165,.29],[94.847,96.511,184.118,.303,273,.36],[99.771,101.55,184.193,.207,227,.388]]){
  gardenFringe(p,[a,z],[b,z+.026],w,h,n,[0x7b8035,0x8a613c,0xa19767,0x9b843a,0x7a7f46],lawn)
 }
 const head=new T.IcosahedronGeometry(1,0)
 for(let j=0;j<39;j++){
  const x=range(89.347,91.023),z=range(183.157,184.125)
  let y=1.474-.39*(x-90.119)**2+range(-.376,.176)
  beam(p,[x-.137,lawn(x,z),z-.06],[x,y,z],.011,0x6b732c)
  for(let s of [-1,1])part(p,head,x+s*.089,y-.268,z,.112,.178,.069,pick([0x768638,0x485b23,0x77883d])).rotation.z=-s*.733
  for(let k=0;k<7;k++){
   const a=k*.899,r=range(.044,.114)
   part(p,head,x+r*Math.sin(a),y+range(-.064,.046),z+r*Math.cos(a),.096,.098,.093,pick([0xe5e2b7,0xeeeecc,0xdbc888,0xfffae4,0xd6d5a7]))
  }
 }
 // The flower heads emerge from broad leaves along the full base.
 for(let [x,z,h,w,c] of [[89.487,183.671,.632,.673,0x5e722b],[90.109,183.679,.713,.879,0x486024],
  [90.71,183.559,.758,.644,0x627538],[90.468,184.057,.381,.564,0x657934]]){
  clippedShrub(p,x,lawn(x,z)-.078,z,w,h,.649,c,.796)
 }
 for(let [x,z,r,h,c] of [[85.173,183.888,.414,.613,0x787530],[88.215,183.791,.864,.578,0x70722e],
  [96.726,183.828,.884,.583,0x7d863b],[96.254,184.38,.707,.407,0x617031],[97.593,184.176,.549,.454,0x8b963b],[100.756,183.912,.905,.828,0x83923e],[95.579,184.565,.598,.384,0x879474]]){
  clippedShrub(p,x,lawn(x,z)-.057,z,r*1.349,h,r*1.034,c,.838)
 }
 for(let [x,z,r] of [[97.223,186.159,.593],[96.739,186.149,.557],[96.434,185.977,.511],[97.512,185.643,.542],[97.229,185.443,.526],[95.991,184.856,.339],[97.761,184.992,.604],[99.674,184.923,.572],[102.631,184.227,.667]]){
  hostaClump(p,x,lawn(x,z)-.01,z,r,r*.906,x>97.4&&x<100?0x59782f:0x91a834,0xd6d470,37)
 }
 gardenFringe(p,[95.124,184.559],[96.419,184.448],.274,.337,286,[0x7b955a,0x7a8e63,0x98945a,0x878f53],lawn)
 floweringBorder(group(97.379,lawn(97.4,185.24),185.24,0,p),[[-.428,.098],[.391,-.109]],0,.299,0x7a7828,[0xd07644,0xbf5338,0xf1c266])
 for(let i=0;i<13;i++){
  let x=99.727+i*.256,z=184.758-.103*Math.cos(i*.392)
  box(p,x,lawn(x,z)+.033,z,.251,.136,.179,pick([0x98846f,0xc7b29a,0xb7aa93]),'cement').rotation.y=range(-.042,.049)
 }
 for(let i=0;i<5;i++)for(let j=0;j<2;j++){
  let x=96.448+i*.321,z=186.499-j*.054
  box(p,x,lawn(x,z)+.05+j*.144,z,.308,.147,.184,pick([0x9d896d,0xb49e84,0xa49784]),'cement').rotation.y=range(-.08,.063)
 }
 // Loose blue bags lie just off the garden path by the end of the wall.
 const bag=new T.DodecahedronGeometry(1,1)
 for(let [x,z] of [[98.039,186.18],[98.359,186.156],[98.365,185.852]]){
  const y=lawn(x,z)
  part(p,bag,x,y+.184,z,.238,.197,.237,0x537caf).rotation.y=range(-1,1)
  for(let j=-1;j<2;j++)part(p,head,x+.084*j,y+.339,z,.086,.072,.091,pick([0x8ab8d6,0x5f8dc4,0x5284b9]))
 }
 // The short drive narrows into a gate with an arched right leaf.
 apronLot(p,91.173,94.683,168.632,186.667,0xaa998e,'road',.082)
 pathSlope(p,92.876,186.741,92.952,183.162,3.064,.075,'road',0xad9a90,5)
 pavedPath(p,[[92.477,186.767],[92.513,186.222],[92.243,185.692],[92.463,185.294],[92.231,184.875]],.023,0x786959,'plain',.106)
 const gate=group(92.9,.033,168.931,0,p)
 for(let i=0;i<24;i++){
  let u=(i-11.5)*.14,y=1.696
  if(i>=16)y+=.26*Math.sin((i-16)*pi/7)
  box(gate,u,y*.5,0,.135,y,.115,pick([0xc4ad8d,0xc2ae94,0xc9b598]),'wood')
 }
 for(let x of [-1.68,.557,1.679])box(gate,x,.927,0,.106,1.852,.158,0x907654,'wood')
 sign(gate,1.105,1.216,.097,.606,.704,'rgba(0,0,0,0)',(g,t)=>t('B',.302,.351,.672,.535,'#352d26'))
 park(group(0,.064,0,0,p),92.953,182.497,.026,0x989fa6,7)
 const stop=group(89.848,0,186.074,-.141,p)
 post(stop,0,1.327,0,.024,2.609,0x9a9b99)
 box(stop,0,2.356,0,.328,.482,.043,0xd5d6d1)
 sign(stop,0,2.356,.025,.309,.457,'#eeede4',(g,t)=>{
  t('P',.157,.154,.159,.202,'#54504e')
  g.lineWidth=.017;g.strokeStyle='#b18c7b'
  g.beginPath();g.arc(.155,.153,.106,0,tau);g.moveTo(.086,.081);g.lineTo(.23,.221);g.stroke()
  t('→',.155,.367,.103,.266,'#644c43')
 })
 park(p,86.923,189.495,pi*.5+.026,0xc4c9c9,1)
 park(p,99.272,189.476,pi*.5+.015,0xd9ddd9,8)
 seed=save
}
