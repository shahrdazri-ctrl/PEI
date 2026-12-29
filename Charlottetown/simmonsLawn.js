// Street View source: Worn grass at the truck sign (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=HyUyY5bu6oDXZQ94wNQTsQ&heading=290&pitch=-15&fov=62.02
// The grass under the truck sign has worn through to a paler soil.
// Keep the clipped bank separate from the concrete and the roadbed.
{
 const old=seed
 seed=571839
 const p=euston
 const cuts=graftonWestCuts
 const edge=x=>{
  const j=cuts.findIndex(t=>t[0]>x)
  const [a,h]=cuts[j-1],[b,k]=cuts[j]
  return h+(k-h)*(x-a)/(b-a)-graftonWalkDepth(x)
 }
 // A whole ground triangle can span the last drop and poke up
 // through the walk. Recess only the part under this finer turf.
 const inverse=p.matrixWorld.clone().invert()
 for(const [geo,cx,cz] of campusGround){
  const a=geo.attributes.position,t=v()
  for(let i=0;i<a.count;i++){
   t.set(cx+a.getX(i),0,cz-a.getY(i)).applyMatrix4(inverse)
   if(t.x<166||t.x>237||t.z<348.7||t.z>358.73)continue
   const l=softstep(166,172,t.x)*(1-softstep(231,237,t.x))*softstep(348.7,351.3,t.z)
   a.setZ(i,-l*(.074+.167*softstep(356.3,357.29,t.z)))
  }
 }
 const bare=(x,z)=>{
  const m=x-192.53+.417*(z-353.18)
  const chalk=softstep(6.745,.265,Math.abs(m))*softstep(350.2,352.46,z)*softstep(357.58,353,z)
  const toe=softstep(4.87,.4,Math.abs(x-202.77))*softstep(349.3,352,z)
  const signs=softstep(2.72,.21,Math.hypot(x-222.28,z-357.21))
  return chalk*.353+toe*.242+signs*.287
 }
 const crest=(x,z)=>.013+.011*Math.sin(x*2.7+z*4.71)*Math.cos(x*5.39-z*2.76)
 const surface=stripYard(p,201,353,498,92,(u,t)=>{
  const x=164.1+74.71*u,h=edge(x)
  const z=346.96+(h-346.944)*t
  const fade=softstep(0,.087,u)*softstep(1,.913,u)*softstep(0,.25,t)
  const clear=Math.abs(x-203.098)
  const base=crest(x,z)-.034*(1-fade)-.107*softstep(1.432,1.176,clear)
  const dirt=bare(x,z)
  const soil=.15+dirt+.093*Math.sin(x*.682-z*2.11)**2+.044*Math.cos(z*5.43+x*2.621)+range(-.132,.122)
  return [x,base,z,fade*soil,0,fade*(.397+dirt*.97)]
 })
 surface.userData.paved=false
 const grass=[0x7a7d42,0x536824,0x8d843f,0x675c27,0x7a823f]
 for(let x=167;x<236;x+=1){
  if(x>=201&&x<205)continue
  gardenFringe(p,[x,edge(x)-.098],[x+1,edge(x+1)-.098],.072,.083,61,grass,crest)
 }
 for(let s of [-1,1])gardenFringe(p,[203.098+s*1.629,351.73],
  [203.098+s*1.632,357.128],.094,.082,408,grass,crest)
 mapleLitter(p,litter=>{
  for(let j=0;j<1052;j++){
   const x=range(166.54,232.79),z=range(347.11,edge(x))
   if(Math.abs(x-203.098)<1.619)continue
   litter(x,z,crest(x,z)+.008)
  }
  for(let j=0;j<121;j++){
   const x=range(174.54,232.79),z=edge(x)
   if(Math.abs(x-203.098)<1.619)continue
   litter(x,z+graftonWalkDepth(x)+range(.032,.176),.044)
  }
 })
 seed=old
}
