// Street View source: Light standard at the chain link fence (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=PF4-XKFeupkkzjSz8T0aEQ&heading=301&pitch=0.5&fov=58.19
// Four square columns. Each pair faces in towards the asphalt. The
// taper on the concrete plinth is wide enough to see at street level.
{
 const p=euston
 for(let [x,z,level,foot,head,dx,dz] of [
  [250.894,96.187,.281,1.198,10.394,.758,-.023],
  [251.156,61.165,.128,1.068,10.257,.769,.103],
  [283.693,96.038,.589,1.494,10.675,-.746,-.061],
  [283.992,61.552,.404,1.365,10.577,-.698,-.169]
 ]){
  const base=group(x,0,z,Math.atan2(-dz,dx),p)
  const sides=[[-1,-1],[1,-1],[1,1],[-1,1]]
  function top(i,r,y){return [r*sides[i%4][0],y,r*sides[i%4][1]]}
  for(let j=0;j<4;j++){
   const a=j+1
   face(base,[top(j,.298,level-.081),top(a,.298,level-.081),top(a,.209,foot),top(j,.209,foot)],0xa39c91,'cement')
   post(base,sides[j][0]*.109,foot+.035,sides[j][1]*.102,.019,.089,0x62584a)
  }
  face(base,sides.map(([u,t])=>[u*.209,foot,t*.209]),0xbeb7a7,'cement')
  const steel=0x3f4145
  box(base,0,foot+.022,0,.286,.041,.282,0x605953)
  box(base,0,(foot+head)*.5,0,.152,head-foot,.154,steel,'sheet')
  box(base,0,head,0,.164,.032,.165,0x363a3c)
  box(base,0,foot+.416,.084,.093,.214,.019,0x5e6062)
  for(let y of [foot+.343,foot+.483])post(base,0,y,.099,.009,.012,0x3a3939).rotation.x=pi/2
  const end=Math.hypot(dx,dz)
  box(base,.174,head-.107,0,.363,.089,.105,steel)
  box(base,end-.214,head-.089,0,.439,.092,.296,0x363a40,'sheet')
  box(base,end-.256,head-.048,0,.324,.048,.192,0x474b52)
  for(let j=0;j<6;j++)box(base,end-.118-.045*j,head-.017,0,.018,.021,.185,0x353639)
  box(base,end-.186,head-.141,0,.288,.021,.183,0xf7f4e4,'lamp')
  luminaire(base,end-.186,head-.17,0,false)
  recordParcel(base,0,0,.575,.575,false,2)
 }
}
