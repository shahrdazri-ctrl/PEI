// Street View source: Cottage garden (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=-4LOxkqGucitVv2LV7_-EA&heading=155&pitch=-2&fov=86.08
// Raised white cottage. The grade and paving meet a two-step cut in the
// concrete wall. A second flight goes up to the dark storm door.
{
 const q=frontage(p,59.142,12.091,7.489,11.463,3.924,2.071,0xf6f2e7,false,0x5a5c5d,1.297)
 for(let side of [-1,1]){
  const x=side*2.123
  pane(q,x,2.918,.077,1.437,1.346,2,white,false)
  shutterPair(q,x,2.918,.123,1.437,1.346,0x3a3439)
  drain(q,side*3.768,3.941)
  const g=group(side*3.768,0,-5.62,side*pi/2,q)
  for(let k of [-1,1])pane(g,side*(2.644*k+.284),2.821,.058,1.117,.963,2)
 }
 pane(q,0,5.029,.082,1.072,.879,2,white,false)
 shutterPair(q,0,5.029,.092,1.051,.874,0x403737)
 door(q,0,1.515,.092,0x415549)
 box(q,0,2.733,.251,.606,1.22,.019,0x738380,'glass')
 box(q,0,2.744,.265,.599,.039,.033,white)
 wallLantern(q,.687,3.468,.123)
 box(q,.722,2.768,.141,.174,.219,.129,0x433936)
 box(q,.797,2.452,.164,.491,.189,.181,0x3a3531)
 // exposed concrete slab, lintel, green doorstep and pot
 const ground=group(0,.519,0,0,q)
 steps(ground,0,.226,.968,1.682,5,.327,null)
 box(ground,0,.978,.267,1.454,.031,.482,0x37413c)
 post(q,-.727,1.568,.538,.191,.314,0x3d3330)
 post(q,-.727,1.746,.538,.216,.091,0x453b32)
 const fg=(x,z)=>{
  let s=T.MathUtils.smoothstep(z,4.573,12.027)
  let t=T.MathUtils.smoothstep(x,49.063,53.358)*T.MathUtils.smoothstep(-x,-63.573,-61.921)
  let edge=.279*T.MathUtils.smoothstep(z,5.089,5.32)
  let drive=.339*T.MathUtils.smoothstep(z,4.36,14.793)
  return .088+(1-t)*drive+t*(.458*s+edge)
 }
 gardenSurface(p,48.524,66.879,4.892,24.479,(x,z)=>[fg(x,z),0,0,.046],.265)
 for(let [a,b] of [[50.852,58.591],[59.701,62.961]])box(p,(a+b)/2,.203,5.161,b-a,.392,.319,0xc8b6a1,'cement')
 for(let i=0;i<2;i++)box(p,59.142,.121+.078*i,4.995+i*.347,1.155,.195+.149*i,.357,0xbcab97,'cement')
 pathSlope(p,59.14,5.508,59.149,10.562,1.064,fg,'cement',0xb9a895,6)
 pathSlope(p,64.671,4.471,64.94,19.962,3.538,fg,'lot',0xd2c2b5,7)
 const ride=park(group(0,fg(64.546,9.888)+.015,0,0,p),64.546,9.888,.046,0x4a515d,0)
 ride.rotation.x=-.0462
 for(let i=0;i<4;i++){
  const edge=i<2?55.568+i*1.383:60.696+(i-2)*1.078
  let z=10.926+range(-.355,.367)
  onSite(p,edge,z,(u,v)=>sprigColumn(u,v,fg(edge,z)+.386,1.236,.776,pick([0x596c29,0x385228,0x49501d])))
 }
 gardenFringe(p,[55.519,10.737],[58.059,10.541],.431,.514,297,[0x929438,0x6a803f,0xbfb063],fg)
 gardenFringe(p,[60.501,10.728],[62.65,10.711],.551,.597,281,[0x789649,0x577228,0x4a5e1a],fg)
 floweringBorder(p,[[60.209,10.71],[61.886,10.581],[62.841,10.913]],1.1,.474,0x52712f,[0xf5f1e4,0xe6e1dc])
 for(let [x,z,h,b] of [[57.586,5.838,1.257,.677],[57.082,6.691,1.581,.87],[56.201,7.701,2.334,1.043],[55.246,8.628,2.453,1.132],[53.766,10.748,2.712,1.291]]){
  const y=fg(x,z)+h*.251
  post(p,x,y,z,.054,h*.663,0x60553a,'wood')
  onSite(p,x,z,(u,v)=>sprigColumn(u,v,y+h*.223,b,h,pick([0x5c7422,0x515b2b,0x707531,0x94753e])))
 }
 for(let spec of [[51.497,11.963,2.381,6.946,0x6c8928],[50.423,16.511,4.658,9.421,0x3d5528],[56.362,22.167,4.73,10.089,0x506b2a],[66.99,17.533,2.692,7.468,0x703c2b]])plant(p,...spec)
 privacyPanels(p,53.86,9.938,-pi*.533,9.883,2.078,0x8c7a5e)
 // Low fence with diagonal top lattice alongside parked car
 const f=group(66.59,.181,4.946,-1.586,p)
 for(let i=0;i<=7;i++){
  let x=i*1.786
  box(f,x,.919,0,.111,1.909,.122,0x9b876b,'wood')
  if(i===7)break
  box(f,x+.893,1.451,0,1.771,.571,.037,0x988e7e,'chain')
  for(let y of [.309,1.094,1.763])box(f,x+.893,y,0,1.804,.078,.125,0x9e8e7a,'wood')
  for(let j=0;j<10;j++)box(f,x+.151+.165*j,.664,.066,.145,.884,.038,pick([0x9d8d7c,0x9a8976,0x938574]),'wood')
 }
 // Walking figure on a leaning metal warning sign
 const warn=group(67.19,.016,4.414,-1.765,p)
 warn.rotation.z=-.071
 post(warn,0,1.496,0,.033,2.888,0x898a80)
 for(let y=.276;y<2.187;y+=.057)box(warn,0,y,.038,.014,.014,.006,0x3a3c39)
 const plate=group(0,2.606,.074,0,warn)
 box(plate,0,0,0,.701,.701,.041,0x929388).rotation.z=pi*.25
 for(let s of [1,-1]){
  sign(plate,0,0,s*.026,.991,.991,'rgba(0,0,0,0)',g=>{
   g.fillStyle='#f6b637';g.strokeStyle='#453632';g.lineWidth=.017;g.lineJoin='round'
   g.beginPath();g.moveTo(.495,.021);g.lineTo(.971,.495);g.lineTo(.495,.965);g.lineTo(.015,.495);g.closePath();g.fill();g.stroke()
   g.strokeStyle=g.fillStyle='#22242b';g.lineWidth=.059
   g.beginPath();g.arc(.433,.301,.047,0,tau);g.fill()
   for(let pts of [[[.273,.476],[.42,.393],[.5,.411],[.604,.469],[.684,.449]],[[.384,.689],[.408,.527],[.541,.389]],[[.473,.495],[.607,.612],[.698,.632]]]){
    g.beginPath();for(let [x,y] of pts)g.lineTo(x,y);g.stroke()
   }
   g.fillRect(.306,.719,.374,.014)
  },s===1?0:pi)
 }
}
