// Street View source: Steps and paving stones (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=mtQiKptAGa2ezlKZN68r3g&heading=161&pitch=-9&fov=84.71
// Three runs of independent, slightly uneven slabs climb the front lawn.
// The left one comes in from an angle. There is a single clump between
// the other two, just below the paired steps.
{
 const sidewalk=x=>5.512-.057*x-.051*Math.max(x-4,0)
 const walks=[[-4.026,-4.251],[2.028,1.617],[3.899,4.191]]
 function level(x,z){
  const span=sidewalk(x)
  const f=softstep(span,.486,z)
  const bank=softstep(-9.598,-8.81,x)*softstep(9.426,8.524,x)
  return .135+(.672*f+.058*softstep(1.536,.394,z))*bank
 }
 function surface(x,z){
  let lane=0
  for(let [u,t] of walks){
   const centre=u+(t-u)*softstep(1.337,sidewalk(x),z)
   lane=Math.max(lane,softstep(.48,.357,Math.abs(x-centre)))
  }
  const bed=softstep(1.024,.863,z+.031*Math.cos(9*x))
  let y=level(x,z)
  if(z>sidewalk(x))y-=Math.min(z-sidewalk(x),.558)*.75
  return [y,Math.max(bed,lane*.193),.121+lane*.239,.826]
 }
 gardenSurface(q,-9.536,9.492,-.188,6.294,surface,.124)
 for(let [u,t] of walks){
  const span=sidewalk(t)-1.482,n=Math.round(span/.534)
  for(let j=0;j<n;j++){
   const f=(j+.5)/n,x=u+(t-u)*f+range(-.028,.029),z=1.475+span*f
   const slope=Math.atan2(level(x,z-.259)-level(x,z+.259),.518)
   const slab=group(x,level(x,z)-.018,z,Math.atan2(t-u,span)+range(-.049,.041),q)
   slab.rotation.x=slope
   box(slab,0,0,0,range(.679,.757),.091,span/n*range(.843,.951),pick([0x9a9487,0x8b8579,0xa6a091,0x898372]),'cement')
   if(j===n-1)continue
   gardenFringe(q,[x-.274,z+span/n*.5],[x+.258,z+span/n*.5],.037,.056,38,[0x53642c,0x415026,0x6d7735],level)
  }
 }
 const plants=[[-8.68,.515],[-7.947,.472],[-7.117,.492],[-6.282,.433],[-5.103,.459],[-3.161,.478],[-2.298,.468],[-1.097,.467],[-.075,.524],[.963,.518],[2.951,.442],[4.892,.545],[5.906,.451],[6.868,.411],[7.889,.536],[8.697,.417]]
 for(let [x,radius] of plants){
  const z=range(.344,.591)+(x===2.951?.652:0),y=level(x,z)-.049
  const edge=x>4?0xb1c689:x===2.951?0xbeab52:0x86a654
  hostaClump(q,x,y,z,radius*1.125,.553,0x2b4c25,edge,39)
  hostaClump(q,x+.098,y+.039,z+.119,radius*.956,.472,0x345326,edge,18)
  hostaClump(q,x-.092,y+.052,z-.018,radius*.719,.46,0x253f1c,0x578343,11)
  gardenFringe(q,[x-.207,z-.039],[x+.184,z+.046],.205,.27,62,[0x283d1f,0x59652f,0x4d5522],level)
 }
 // Warm and cool chips sit in the strip of stone under the windows.
 for(let j=0;j<366;j++){
  let x=range(-8.981,9.021),z=range(.177,.941)
  if(walks.some(([u])=>Math.abs(x-u)<.588))continue
  box(q,x,level(x,z)+.006,z,range(.033,.114),range(.027,.058),range(.069,.118),pick([0x817868,0x716f6e,0x93897d,0x686463]),'washed').rotation.y=j*1.014
 }
}
