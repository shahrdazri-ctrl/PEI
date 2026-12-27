// Street View source: Two guy guards on Fitzroy (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=ckr8acH97aWJq4Ox4kOiIw&heading=139.5&pitch=-7.5&fov=61.38
// Sloping timber, bleached bottom band, two separate stay rods and
// the cantilever over the road. Heights are relative to this corner.
{
 const at=y=>[302.548+.093*Math.min(y,6.38)+.028*Math.max(0,y-6.38),y,131.083+.014*y]
 const dia=y=>.189-.0053*y
 const segment=(a,b,colour,extra=0)=>{
  const start=v(...at(a)),end=v(...at(b)),axis=end.clone().sub(start)
  const mesh=part(p,new T.CylinderGeometry(dia(b)+extra,dia(a)+extra,axis.length(),16),...start.lerp(end,.5).toArray(),1,1,1,colour,'barkpole')
  mesh.quaternion.setFromUnitVectors(v(0,1,0),axis.normalize())
 }
 segment(.012,.793,0x5e5146)
 segment(.793,1.593,0xafb8c3)
 segment(1.593,6.38,0xb69d86)
 segment(6.38,12.1,0xbca380)
 function clamp(y){
  const [x,,z]=at(y)
  post(p,x,y,z,dia(y)+.015,.043,0x565553)
  box(p,x-.013,y,z-.019-dia(y),.058,.066,.033,0xc0b4a3)
 }
 for(const y of [5.742,5.86,6.181,6.558,7.709,8.538,9.782,9.875,10.76,11.802])clamp(y)
 const atGrade=(x,z)=>cornerGrade(x,z)
 for(let [x,y,z,u,h,t,b,tone] of [
   [299.464,.659,130.82,300.603,2.529,130.935,6.691,0xd5a743],
   [298.881,.475,130.899,299.829,1.946,130.964,6.255,0xe0d28b]]){
  const foot=[x-.118,atGrade(x-.118,z)-.045,z],top=at(b)
  beam(p,foot,[u,h,t],.012,0x413d37)
  beam(p,[u,h,t],top,.01,0x383534)
  beam(p,[x,y,z],[u,h,t],.039,tone)
  beam(p,[u-.054,h-.086,t],[u,h,t],.041,0xf2ce6d)
  beam(p,foot,[x,y,z],.023,0x766449)
 }
 // Parking restriction faces Cumberland. The smaller tin tag on
 // the other side can be seen from the westbound lane.
 const tags=group(...at(2.487),1.149,p)
 box(tags,0,0,.183,.277,.292,.014,0x878989)
 sign(tags,0,0,.191,.275,.29,'#eae9e2',(g,txt)=>{
  txt('P',.137,.112,.141,.109,'#1c2124')
  g.lineWidth=.017;g.strokeStyle='#ad282e'
  g.beginPath();g.arc(.137,.111,.079,0,tau);g.stroke()
  g.beginPath();g.moveTo(.081,.055);g.lineTo(.193,.167);g.stroke()
  g.fillStyle='#232628';g.beginPath();g.moveTo(.018,.237)
  for(const s of [[.042,.216],[.042,.224],[.066,.224],[.066,.249],[.042,.249],[.042,.257]])g.lineTo(...s)
  g.fill()
 })
 for(let s of [-1,1])beam(tags,[0,s*.124,.188],[0,s*.124,.207],.008,0x70675d)
 for(let [h,w] of [[.283,.152],[.414,.107]]){
  const depth=.191+.094*h
  box(tags,.038,h,depth,w,.039,.011,0xdab354)
  for(let i=0;i<7;i++)box(tags,.038+(i-3)*w*.106,h,depth+.008,.006,.019,.004,0x514432)
 }
 const seal=group(...at(2.641),.342,p)
 box(seal,0,0,.178,.059,.074,.01,0xb0b3ad)
 sign(seal,0,0,.186,.058,.073,'#e9e9e3',(g,t)=>t('B',.03,.037,.047,.033,'#424449'))
 const back=group(...at(2.575),-2.78,p)
 box(back,0,0,.182,.153,.061,.009,0xa4a7a6)
 for(let j=-3;j<=3;j++)box(back,j*.018,.003,.189,.009,.028,.004,0x697275)
 // The old trunk cable is strapped in a loop under the service wires.
 const [x,,z]=at(5.793)
 box(p,x+.266,5.794,z+.462,.48,.251,.223,0x4a4743)
 for(let j of [-1,1])box(p,x+.266+.164*j,5.796,z+.462,.043,.267,.24,0x6a6761)
 serviceLine(p,[x-.716,5.837,z+.145],[x-.051,5.84,z-.096],.267,.018)
 serviceLine(p,[x+.016,5.951,z+.248],[x+.758,5.937,z+.088],.132,.019)
 // INCLUDE fitzroyJunctionArms
}
