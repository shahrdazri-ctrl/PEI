// Street View source: Lower windows past the chimney (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=9ji-KmVbFna8zmuhnRvtxQ&heading=120&pitch=2&fov=25.5
// The pavement ends below a small grass bank. The front walk and
// the scuffed verge are seen in the narrow gap beside the shop.
{
 const p=euston
 function grade(x,z){
  const start=shopGrade(x,151.846)
  const ramp=softstep(151.824,156.811,z),grass=softstep(155.583,161.616,z)
  return start+(.933-start)*ramp+.426*grass+.019*ramp*Math.sin(x*1.891+z*.762)
 }
 const bank=(x,z)=>{
  const edge=155.714+.109*Math.sin(x*2.853)-.149*(x-257.86)
  const turf=softstep(edge-.861,edge+.192,z)
  const walk=softstep(.547,.341,Math.abs(x-254.493))
  return [grade(x,z),.77*(1-turf),Math.max((1-turf)*.821,walk),2.124-turf*.723]
 }
 gardenSurface(p,254.515,265.721,151.846,155.443,bank,.229)
 gardenSurface(p,251.857,270.174,155.443,165.663,bank,.227)
 gardenSurface(p,265.721,270.174,151.846,155.443,bank,.225)
 gardenSurface(p,251.857,254.515,154.911,155.443,bank,.217)
 const greens=[0x375120,0x4c601e,0x68623a,0x4f682c]
 for(let j=0;j<9;j++){
  let x=254.511+1.125*j
  gardenFringe(p,[x,156.873],[x+.913,156.61],.392,.112,102,greens,grade)
  gardenFringe(p,[x,161.844],[x+1.109,161.996],.168,.147,97,greens,grade)
 }
 for(let [x,z,h,w,c,n] of [
  [261.134,173.752,21.172,5.146,0x344927,19],
  [271.711,168.648,13.436,4.058,0x485526,14],
  [249.094,168.491,16.86,3.648,0x304326,14],
  [249.039,152.031,7.436,2.622,0x2c4222,14]]){
  onSite(p,x,z,(u,v)=>tree(u,v,h,w,c,n,.881,.284))
 }
}
