// Street View source: Transformer above Cumberland (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=E3903gHEXvkkmCESnXw54A&heading=291&pitch=12.5&fov=66.92
// The crossarm, service rack and splice cases are shared anchors for
// the long spans coming up Cumberland from the service lane.
const canPins=[[303.682,10.477,53.563],[304.224,10.881,53.721],[304.813,10.456,53.52]]
const canRack=[[304.396,8.638,53.538],[304.388,8.303,53.526],[304.376,8.012,53.526]]
const canJoin=[304.142,6.004,53.768]
{
 const tin=0xa6a7a7,clamp=0x6c6968,porcelain=0xe5e4d9,insul=0x393938
 const postAt=y=>[303.788+.043*y+.023*Math.sin(y*.8),y,53.123+.046*y]
 const radius=y=>.156-y*.006
 // Narrow white tape and a weathered foot separate the bare timber
 // from the paler, bleached pole visible against the roof of 197.
 let start=.123
 for(let [y,col] of [[.673,0x79664d],[1.67,0x9f846c],[2.36,0xb29f8e],[5.034,0xc7b8a6],[7.742,0xccc0af],[10.753,0xd0c7bc]]){
  const a=v(...postAt(start)),b=v(...postAt(y)),d=b.clone().sub(a)
  const g=new T.CylinderGeometry(radius(y),radius(start),d.length()+.016,14)
  // Whitewashed wood above the darker foot, with grain showing through.
  const tint=new T.Color(col).multiply(y>2.36?new T.Color(2.01,2.25,2.68):new T.Color(1.31,1.41,1.52))
  const wood=part(p,g,...a.lerp(b,.5).toArray(),1,1,1,tint,'barkpole')
  wood.quaternion.setFromUnitVectors(v(0,1,0),d.normalize())
  start=y
 }
 for(let h of [2.36,6.044,7.66,8.026,8.616,9.107,10.276]){
  post(p,...postAt(h),radius(h)+.009,h===2.36?.043:.019,h===2.36?porcelain:clamp)
 }
 recordParcel(p,303.815,53.147,.31,.31,false,1)
 for(const [i,[x,y,z]] of canPins.entries()){
  const end=[x,y-.098,z]
  beam(p,postAt(i===1?10.555:10.284),end,.019,i===1?0x844735:tin)
  post(p,x,y-.071,z,.019,.147,clamp)
  post(p,x,y-.024,z,.049,.082,insul)
  post(p,x,y-.033,z,.088,.023,clamp)
  post(p,x,y-.008,z,.081,.025,porcelain)
  post(p,x,y+.026,z,.051,.031,clamp)
  post(p,x,y+.045,z,.02,.019,tin)
 }
 // Fuse carrier, pin on the rim and insulated jumper between them.
 const fuse=group(304.245,9.928,53.234,.109,p)
 fuse.rotation.x=-.438
 beam(p,postAt(9.97),[304.262,9.902,53.184],.021,insul)
 post(fuse,0,0,0,.032,.229,tin)
 for(let j=-3;j<=3;j++)post(fuse,0,j*.031,0,.058,.017,clamp)
 for(let s of [-1,1])box(fuse,0,s*.119,-.057,.045,.043,.173,insul)
 post(fuse,0,0,-.133,.019,.248,0x97857a)
 serviceLine(p,[304.238,10.062,53.178],canPins[1],.217,.006,clamp)
 serviceLine(p,[304.253,9.816,53.116],[304.012,9.364,53.224],.097,.007,tin)
 const x=303.771,z=53.235
 for(let h of [8.366,9.062]){
  beam(p,postAt(h),[x,h,z],.037,clamp)
  box(p,304.039,h,53.293,.094,.127,.211,tin)
 }
 const barrel=(r,h,d,col)=>part(p,new T.CylinderGeometry(r,r,d,24),x,h,z,1,1,1,col)
 barrel(.272,8.744,.84,0xbabdc0)
 barrel(.281,9.157,.033,tin)
 barrel(.267,9.181,.025,0xcacac5)
 barrel(.276,8.329,.039,clamp)
 barrel(.254,8.314,.023,0x8b8881)
 for(let j=0;j<8;j++){
  const a=j*pi/4
  post(p,x+.27*Math.sin(a),9.155,z+.27*Math.cos(a),.015,.052,clamp)
 }
 post(p,303.981,9.248,53.224,.039,.148,porcelain)
 for(let j=0;j<5;j++)post(p,303.981,9.206+.031*j,53.224,.058-.002*j,.018,porcelain)
 beam(p,[303.981,9.313,53.224],[304.012,9.364,53.224],.012,clamp)
 // The worn red stencil is visible on the north face. Keep separate
 // short marks as the digits aren't consistently legible.
 const mark=group(x,8.956,z,2.411,p)
 for(let j=0;j<4;j++){
  box(mark,(j-1.5)*.032,0,.273,.015,.052,.006,0xa05b55)
  box(mark,(j-1.52)*.032,.021,.273,.025,.009,.006,0x904d51)
 }
 // INCLUDE cumberlandTaps
}
