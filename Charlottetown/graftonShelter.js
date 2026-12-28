// Street View source: Glass bus shelter below the second arch (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=5hSud1WJ6GUF11CiI8SmsQ&heading=328&pitch=0&fov=42.32
// The turf descends from the foundation to the walk, interrupted
// by the shelter slab and a narrower path on the east.
{
 const p=euston
 const bank=(x,z)=>{
  const distance=z-349.524-.0273*(x-311.568)
  const start=.814+.02*(x-316.1)
  const edge=356.039+.015*(x-316)
  const width=edge-349.524-.0273*(x-311.568)
  const slope=1-softstep(.328,width-.16,distance)
  const recess=softstep(333.213,335.161,x)*(1-softstep(338.536,340.263,x))*softstep(350.96,352.391,z)
  const side=softstep(316.023,318.106,x)
  const stairs=1-softstep(1.211,3.591,distance)
  const h=.114+(start-.114)*(slope*side+stairs*(1-side))*(1-recess)
  return [h*(1-softstep(339.991,341.77,x))+.003]
 }
 gardenSurface(p,316.023,341.77,349.249,356.714,bank,.237)
 walkLot(p,315.906,343.261,349.67,356.89)
 const dark=0x242327
 for(let [x,z,h] of [[321.544,351.872,3.802],[346.279,352.447,4.144]]){
  const q=group(x,x<330?bank(x,z)[0]-.087:.04,z,0,p)
  post(q,0,.207,0,.238,.416,0xa69885,'cement')
  post(q,0,(h-.35)/2,0,.067,h-1.13,dark)
  for(let [y,r,d] of [[.489,.18,.168],[.768,.111,.619],[1.092,.135,.073],[1.163,.097,.085],
   [h-.819,.105,.108],[h-.751,.148,.057],[h-.169,.245,.064],[h-.093,.111,.089],[h-.031,.032,.055]])
   post(q,0,y,0,r,d,dark)
  part(q,new T.CylinderGeometry(.215,.098,.559,8),0,h-.464,0,1,1,1,0xf7e0b4,'lamp')
  part(q,new T.ConeGeometry(.239,.118,8),0,h-.092,0,1,1,1,dark)
  for(let j=0;j<8;j++){
   const a=j*pi/4
   beam(q,[.093*Math.cos(a),h-.761,.093*Math.sin(a)],[.237*Math.cos(a),h-.188,.237*Math.sin(a)],.014,dark)
  }
  recordParcel(q,0,0,.436,.436,false,2)
  luminaire(q,0,h-.445,0)
 }
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)
  patch(p,334.735+i*1.408,352.988+j*1.052,1.397,1.043,0xcdbfa9,'cement',.134)
 for(let i=0;i<5;i++){
  const q=group(340.429+.496*i,0,356.321-1.092*i,-.426,p)
  patch(q,0,0,1.871,1.202,0xc7b8a6,'cement',.139)
 }
 const q=group(336.985,.135,353.293,.01,p),metal=0x23252a
 // Open front. The back bars only extend across the west half.
 for(let x of [-1.183,1.183]){
  for(let z of [-.712,.758]){
   box(q,x,1.082,z,.088,2.164,.094,metal)
   box(q,x,.032,z,.152,.055,.153,iron)
   box(q,x,.154,z,.115,.181,.123,metal)
   recordParcel(q,x,z,.106,.111,false,2)
  }
  for(let h of [.11,1.984,2.134])box(q,x,h,.018,.079,.064,1.504,metal)
  for(let j=0;j<11;j++){
   const at=t=>[x,1.602+.311*Math.sin(pi*t),.022-.696*Math.cos(pi*t)]
   beam(q,at(j/11),at((j+1)/11),.019,metal)
  }
  for(let j=-2;j<=2;j++)box(q,x,.243,.021+j*.263,.032,.235,.031,metal)
  box(q,x,.367,.019,.037,.032,1.39,metal)
  recordParcel(q,x,.027,.079,1.433,false,2)
 }
 for(let y of [.102,.42,2.082])box(q,-.617,y,-.712,1.132,.051,.061,metal)
 for(let x of [-1.141,-.049])box(q,x,1.107,-.712,.05,2.02,.061,metal)
 for(let x of [-.92,-.7,-.48,-.262])box(q,x,.251,-.712,.027,.314,.033,metal)
 const arch=t=>[-.607-.547*Math.cos(pi*t),1.36+.547*Math.sin(pi*t),-.712]
 box(q,-.607,1.988,-.712,.043,.183,.056,metal)
 for(let j=0;j<20;j++)beam(q,arch(j/20),arch((j+1)/20),.021,metal)
 for(let s of [-1,1])beam(q,[-.607+.426*s,1.738,-.712],[-.607+.542*s,2.067,-.712],.017,metal)
 recordParcel(q,-.612,-.712,1.142,.058,false,2)
 // Bronze pitched canopy with a small glazed end and three panels.
 for(let s of [-1,1]){
  box(q,0,2.16,s*.933,3.206,.103,.092,metal)
  box(q,s*1.548,2.16,0,.094,.104,1.953,metal)
  face(q,[[s*1.172,2.167,-.881],[s*1.172,2.763,0],[s*1.172,2.167,.881]],0x664d41,'glass')
  face(q,[[-1.538,2.215,s*.893],[1.538,2.215,s*.893],[1.118,2.749,0],[-1.118,2.749,0]],0x684830,'sheet')
  for(let k of [-1.5,-.5,.5,1.5])
   beam(q,[k*.81,2.213,s*.925],[k*.741,2.782,0],.027,metal)
 }
 for(let s of [-1,1]){
  box(q,s*1.179,1.949,.022,.047,.099,.051,metal)
  box(q,s*1.179,1.019,.521,.043,1.892,.038,metal)
  for(let y of [.179,1.147,1.902])box(q,s*1.179,y,.758,.092,.029,.103,iron)
  for(let x of [-.884,-.303,.303,.884])box(q,x,2.13,s*.904,.514,.024,.112,0x393531)
 }
 for(let k=0;k<6;k++)for(let j=0;j<7;j++)if((k*3+j*13+j*k)%7<3)
  box(q,-1.194+k*.022,1.712+j*.023,.844,.02,.023,.005,0x4c585e)
 box(q,0,2.772,0,2.265,.056,.082,metal)
 box(q,-1.182,1.033,.016,.109,1.818,1.309,metal)
 // The small print and artwork are unresolved. Keep the frame,
 // coloured areas and stop marker independent of any Street View pixels.
 sign(q,-1.243,1.041,.016,1.22,1.711,'#b98759',g=>{
  g.fillStyle='#353e49';g.fillRect(.041,.131,1.132,1.306)
  g.fillStyle='#bf703b';g.beginPath();g.arc(.618,.825,.435,0,tau);g.fill()
  g.fillStyle='#53939e';g.fillRect(.016,1.249,1.175,.243)
  g.fillStyle='#dad3b4';g.fillRect(.019,1.489,1.172,.217)
 },-pi/2)
 box(q,-1.134,1.753,.817,.195,.326,.024,0x9cb335)
 box(q,-1.136,1.779,.833,.137,.159,.016,white)
 box(q,-1.18,1.51,.821,.072,.127,.024,0x9db537)
}
