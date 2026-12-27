// Street View source: Eight slabs to the porch (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=V37RFBgLScsTbujTYYhsyA&heading=204&pitch=-20&fov=50.06
// Individual corners are worn away and grass hides part of each
// tile. Keep the last gap by the sidewalk visible from the porch.
{
 const slabs=[
  [298.381,144.031,.474,.436],[299.027,144.085,.514,.43],
  [299.621,144.07,.496,.415],[300.127,144.125,.452,.408],
  [300.652,144.234,.482,.418],[301.276,144.22,.504,.417],
  [301.907,144.169,.452,.378],[302.652,144.17,.511,.353]
 ]
 const pale=[0xbcaa90,0xac9982,0xb7a285,0xbca690,0xada28b]
 for(let [x,z,w,d] of slabs){
  const c=pick(pale),angle=range(-.078,.141)
  const corners=[[.992,.601],[.614,.975],[-.674,.973],[-.981,.671],
   [-1,-.669],[-.716,-.981],[.738,-.976],[1,-.574]]
  const y=h(x,z)+.018
  const grade=(h(x+.25,z)-h(x-.25,z))/.5
  const pts=corners.map(([a,b])=>{
   const u=w*a*.5*range(.916,1.061),v=d*b*.5*range(.927,1.032)
   const dx=u*Math.cos(angle)-v*Math.sin(angle)
   return [x+dx,y+grade*dx,z+u*Math.sin(angle)+v*Math.cos(angle)]
  })
  face(p,pts.slice().reverse(),c,'cement')
  const low=([x,y,z])=>[x,y-.058,z]
  for(let j=0;j<8;j++){
   const a=pts[j],b=pts[(j+1)%8]
   face(p,[a,b,low(b),low(a)],0x796c56,'cement')
  }
  for(let s of [-1,1]){
   const side=z+s*d*.491
   gardenFringe(p,[x-w*.413,side],[x+w*.419,side],.049,.052,25,[0x72803c,0x66672b,0x4d611f],h)
  }
 }
 // Worn lip on the highest piece at the landing.
 for(let j=0;j<31;j++){
  const u=range(297.922,298.218),t=range(143.716,144.774)
  box(p,u,h(u,t)+.006,t,.022,.014,.031,pick(pale)).rotation.y=range(-2,2)
 }
}
