// Street View source: White storefront at 240 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=PF4-XKFeupkkzjSz8T0aEQ&heading=131&pitch=2&fov=54.04
// White storefront. The glass reads 240 even where the nearest
// panorama is headed 242. The centre of the door is offset from
// the peak, which is almost exactly above the last divider.
// The doorway and display sit back from the two painted brick piers.
{
 const keep=seed
 seed=240132
 const q=group(259.642,0,135.604,pi,euston)
 const porcelain=0xf0f1ed,plaster=0xe6ebea,cloud=0xd7dcdf
 const graphite=0x383d48,midnight=0x272c37,coal=0x22252c,blue=0x323847
 const steel=0xb3babc,alloy=0xd3d8d8,white=0xf4f5f0,ink=0x191c22
 const w=4.196,depth=15.176,top=4.068,ridge=5.831
 const wall=group(w,0,0,pi*.5,q)
 const near=group(-w,0,0,-pi*.5,q)
 const deck=1.169,left=-2.976,right=1.863
 // The lane ascends to the service entrance. The painted skirt is
 // visible under the side blocks at the front and vanishes at the rear.
 box(q,0,.536,-depth*.5,2*w-.037,1.113,depth-.019,0x2a2d33,'cement')
 box(q,0,2.555,-depth*.5-.147,2*w,3.009,depth-.294,plaster,'paintedBlock')
 for(const s of [-1,1]){
  const a=s<0?-w:right,b=s<0?left:w
  box(q,(a+b)*.5,2.552,-.042,b-a,2.986,.586,porcelain,'paintedBrick')
  box(q,(a+b)*.5,.553,-.052,b-a,1.09,.621,graphite,'paintedBrick')
  const x=s*(w+.039)
  box(q,x,.548,.074,.138,1.101,.329,blue,'cement')
  box(q,s*(w-.019),2.337,.249,.177,3.405,.103,graphite)
  box(q,s*(w-.046),3.942,.231,.254,.528,.078,graphite)
  box(q,s*(w-.121),2.27,.303,.044,2.376,.026,midnight)
 }
 // Recess and threshold, with a separate lintel. The white plane of
 // the gable projects in front of the dark inset.
 box(q,-.561,2.201,-.238,4.908,2.408,.133,midnight)
 box(q,-.56,.568,.067,4.847,1.136,.302,graphite,'cement')
 box(q,0,3.756,.047,w*2-.121,.678,.412,porcelain)
 box(q,0,3.497,.286,8.959,.229,.114,graphite)
 box(q,0,3.406,.15,8.944,.056,.431,midnight)
 box(q,0,3.612,.334,8.963,.028,.078,blue)
 // Sample the middle of each panel as well as the edges. Sampling
 // only below the metal cap darkens the entire white triangular face.
 for(let z of [.265,-depth]){
  const point=(u,t)=>{
   const x=(w-.065)*u,y=3.598+(ridge-3.598-1.701*Math.abs(u))*t
   return [x,y,z]
  }
  for(let k=-11;k<11;k++)for(let j=0;j<6;j++){
   const u=k/11,v=(k+1)/11,a=j/6,b=(j+1)/6
   const corners=[point(u,a),point(v,a),point(v,b),point(u,b)]
   face(q,z<0?corners.reverse():corners,porcelain)
  }
 }
 const span=4.412,rise=ridge-top+.032,length=Math.hypot(span,rise)
 for(let s of [-1,1]){
  const panel=group(s*span*.5,ridge-rise*.5,-depth*.5,0,q)
  panel.rotation.z=-s*Math.atan2(rise,span)
  box(panel,0,.014,0,length+.018,.083,depth+.629,0x51555d,'roof')
  box(panel,0,-.065,0,length+.025,.079,depth+.448,cloud)
  for(let end of [-1,1]){
   const z=end*(depth*.5+.303)
   box(panel,0,.022,z,length+.028,.052,.05,steel)
   box(panel,0,-.021,z,length+.043,.041,.057,graphite)
  }
  const rail=group(s*span,top,-depth*.5,0,q)
  box(rail,0,-.064,0,.125,.147,depth+.638,alloy)
  box(rail,s*.032,-.017,0,.143,.062,depth+.655,porcelain)
  box(rail,-s*.086,-.129,0,.362,.047,depth+.563,cloud)
  box(rail,-s*.102,-.172,0,.185,.047,depth+.302,steel)
 }
 box(q,0,ridge+.036,-depth*.5,.13,.038,depth+.717,0x61666a,'roof')
 // The vent is a shallow dark rectangle with a louvred centre.
 const vent=group(-.011,5.419,.276,0,q)
 box(vent,0,0,.001,.362,.572,.056,graphite)
 box(vent,0,0,.014,.302,.514,.043,ink)
 for(let j=0;j<13;j++){
  box(vent,0,-.232+.038*j,.044,.307,.027,.036,0x474c52).rotation.x=-.336
 }
 box(vent,0,-.274,.01,.391,.037,.136,0x55595d)
 // INCLUDE fitzroyShopFront
 // INCLUDE fitzroyShopStairs
 // INCLUDE fitzroyShopLane
 // INCLUDE fitzroyShopService
 // INCLUDE fitzroyShopYard
 shade(q,0,-7.319,11.174,18.819)
 seed=keep
}
