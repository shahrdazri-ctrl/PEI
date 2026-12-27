// Street View source: Blue bay and bicycle (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=l8AksfF3Hhj1LE9GwyPrSA&heading=317&pitch=7&fov=100
// The blue shingled house has two separate doors and a canted bay running
// through the cornice. The two external escape stairs face different lanes.
{
 const p=euston,q=group(-42.555,0,-8.478,0,p)
 const ink=0x284a7f,bright=0xebe9de,slate=0x4c4a49,oak=0x74604a,steel=0x555250
 const w=12.249,d=11.486,h=6.613
 box(q,0,.121,-d*.5,w,.27,d,0x66584e,'cement')
 box(q,0,3.389,-d*.5,w,6.363,d,ink,'cedar')
 const west=group(-w*.5,0,-d*.5,-pi*.5,q)
 const east=group(w*.5,0,-d*.5,pi*.5,q)
 gable(west,d,w,h,4.361,ink,slate)
 box(q,0,6.503,.028,w+.566,.247,.722,bright)
 box(q,0,6.626,.319,w+.719,.144,.213,bright)
 box(q,0,6.693,.431,w+.773,.086,.082,0xab9a86)
 for(let s of [-1,1]){
  box(q,6.08*s,3.233,.027,.138,6.283,.108,s>0?ink:bright)
  const face=s>0?east:west
  box(face,0,9.791,.111,.464,.468,.127,bright)
  for(let i=-1;i<=1;i++)box(face,0,9.789+i*.103,.18,.338,.044,.036,0x817870)
  let landing=group(s>.1?.137:.396,0,.159,0,face)
  for(let k of [-1,1])pane(landing,k*1.17,7.106,.013,.771,1.262)
  box(landing,0,6.321,.438,3.411,.161,1.034,oak,'wood')
  for(let x of [-1.472,.011,1.493]){
   beam(landing,[x,5.202,.012],[x,6.269,.962],.062,steel)
   post(landing,x,6.932,.891,.032,1.143,steel)
  }
  for(let j=0;j<24;j++)post(landing,-1.574+j*.138,6.873,.918,.014,.981,steel)
  box(landing,0,7.363,.934,3.372,.081,.078,steel)
  plankGuard(landing,s<0?1.645:-1.645,6.437,.429,.962,pi*.5,s<0?0x988475:steel)
  const escape=group(s*1.656,0,.447,pi*.5*s,landing)
  for(let j=0;j<14;j++)box(escape,0,6.328-j*.215,.123+j*.231,.957,.067,.252,oak,'wood')
  for(let k of [-1,1]){
   for(let y of [6.244,6.667,7.312])beam(escape,[k*.481,y,.023],[k*.481,y-2.969,3.181],.035,steel)
   for(let j=0;j<12;j++)post(escape,k*.481,6.884-.271*j,.029+.286*j,.017,1.069,steel)
  }
  box(escape,0,3.30,3.693,1.102,.217,1.292,oak,'wood')
  plankGuard(escape,0,3.372,4.297,1.029,0,steel)
  plankGuard(escape,.484,3.365,3.676,1.177,pi*.5,steel)
  beam(escape,[-.507,2.544,3.971],[.459,3.291,3.913],.054,steel)
  if(s>0)pane(face,-4.247,2.238,.043,1.172,.934,2)
 }
 for(let x of [-4.868,-2.751,-1.252,4.742]){
  pane(q,x,5.311,.049,.815,1.289)
  box(q,x,5.312,.168,.027,1.218,.019,0x474749)
 }
 for(let x of [-2.751,-1.252]){
  pane(q,x,2.182,.053,.755,1.582,1,0x353333)
  box(q,x,1.343,.154,.961,.107,.218,bright)
  for(let k of [-1,1])box(q,x+.314*k,2.154,.184,.058,1.496,.015,0x6e4d3b)
  box(q,x,2.709,.178,.685,.04,.041,0x251e20)
 }
 for(let x of [-4.847,4.697]){
  const f=group(x,0,.037,0,q)
  box(f,0,1.651,0,1.077,2.294,.127,bright)
  box(f,0,1.631,.091,.863,2.099,.093,0xf3f1ea)
  box(f,0,2.259,.149,.612,.467,.065,0x384247,'glass')
  for(let k of [-1,1]){
   box(f,k*.108,2.257,.186,.023,.46,.028,bright)
   box(f,k*.188,1.312,.154,.292,1.208,.036,0xdcd9d0)
  }
  box(f,0,2.275,.181,.617,.026,.024,bright)
  box(f,0,2.828,.096,1.215,.105,.153,bright)
  post(f,-.349,1.533,.188,.044,.088,0x68544b)
  steps(f,0,.139,.461,1.158,2,.343,null,0x997661)
  borderPath(f,0,.825,x<0?-.712:.453,3.323,.868,0xb09277)
  lightFixture(f,0,3.18,.062)
  decal(f,.876*Math.sign(x),2.227,.065,.349,.143,x<0?'201':'203','#a79570','#342c21')
 }
 // Softly projecting bay. Each set of windows has its own return panes
 // and the mid-level shingles flare out over the ground floor.
 const bay=group(1.924,0,.019,0,q)
 const profile=[[-1.454,-.021],[-.761,.838],[.761,.838],[1.441,-.021]]
 for(let j=0;j<3;j++){
  const [a,b]=profile[j],[u,t]=profile[j+1],l=Math.hypot(u-a,t-b)
  const k=group((a+u)*.5,0,(b+t)*.5,Math.atan2(b-t,u-a),bay)
  box(k,0,3.272,-.017,l,6.51,.127,ink,'cedar')
  for(let [y,g] of [[1.974,1.716],[5.212,1.356]]){
   pane(k,0,y,.058,l-.409,g)
   for(let s of [-1,1])box(k,s*(l*.5-.046),y,.087,.157,g+.385,.168,bright)
   box(k,0,y-g*.5-.111,.101,l,.196,.169,bright)
   box(k,0,y+g*.5+.124,.096,l,.193,.172,bright)
   box(k,0,y,.183,l-.394,.043,.054,0x242225)
  }
  box(k,0,3.15,.129,l+.05,.163,.212,bright)
  box(k,0,6.551,.087,l+.075,.227,.411,bright)
  const vertex=(p,y,sx,sz)=>[p[0]*sx,y,p[1]*sz]
  face(bay,[vertex(profile[j],3.233,1.119,1.257),vertex(profile[j+1],3.233,1.119,1.257),[u,4.178,t],[a,4.178,b]],ink,'cedar')
  face(bay,[[a*1.152,6.65,b+.281],[u*1.152,6.65,t+.281],[0,7.433,-.974]],slate,'roof')
 }
 for(let [x,z] of profile){
  for(let [y,h] of [[1.685,2.949],[5.208,1.769]])box(bay,x,y,z,.173,h,.199,bright)
 }
 face(bay,profile.map(([x,z])=>[x,6.479,z]),bright)
 const dormer=group(3.269,1.209,-1.711,0,q)
 box(dormer,0,7.137,-1.278,1.35,2.301,2.599,bright,'side')
 box(dormer,0,8.375,-1.247,1.642,.106,3.105,slate,'roof').rotation.x=.113
 box(dormer,0,8.174,.15,1.621,.13,.316,bright)
 pane(dormer,.022,7.723,.094,.766,.833)
 for(let x of [-1.717,2.498])chimneypot(q,x,11.902,-5.506,.431,2.219,0x996341)
 for(let x of [6.021,-3.603])powerMeter(q,x,2.071,6.159)
 drain(q,-6.083,6.466)
 // Bicycle leaning against the meter and four bins at the east wall.
 trailBike(q,-3.422,.702,1.281,0xb94530,.074,-.136)
 permitSign(q,-2.474,1.793,.116)
 for(let j=0;j<4;j++)container(east,-4.708+.771*j,.559,j===3?0x415540:0x292826)
 serviceLine(p,[-37.467,6.916,-3.203],[-36.47,6.138,-8.436],.214)
 serviceLine(p,[-46.233,6.138,-8.356],[-45.389,8.273,-3.383],.367)
 apronLot(p,-36.277,-32.154,-22.548,-4.481,0x9a8775,'lot',.0187)
 for(let j=0;j<8;j++)patch(p,-34.088,-5.677-j*1.421,.649,1.564,0x7f733d,'grass',.0197)
 gardenFringe(p,[-35.716,-5.696],[-35.461,-12.178],.692,.171,208,[0x58812b,0x736c3d,0x7a6838])
 park(p,-34.177,-19.664,pi+.013,0x9e9990)
 shade(q,.099,-5.931,17.324,16.191)
}
