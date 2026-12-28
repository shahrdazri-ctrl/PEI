// Street View source: Blue crew cab at the stone wall (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=fQMRDG7NWEECwX0u1mfrZg&heading=38&pitch=6&fov=78.4
// The pavement rises behind the sidewalk. The small measured differences
// along the parking row are approximated by level wheel pads.
{
 const p=euston,old=seed
 seed=87924
 const edge=z=>{
  let i=1
  while(i<wePastDairy.length-1&&wePastDairy[i][0]<-z)i++
  const [a,,b]=wePastDairy[i-1],[u,,t]=wePastDairy[i]
  return 155.108+b+(-z-a)*(t-b)/(u-a)
 }
 const pavement=(x,z)=>{
  const h=.916+.179*softstep(72,51,z)-.13*softstep(78,82,z)
  const walk=.09+.038*softstep(58.6,60,z)*softstep(70.5,69,z)+.038*softstep(80,81.6,z)
  const k=softstep(edge(z),171.322-6.74*softstep(74.124,81.17,z),x)
  return walk+(h-walk)*k
 }
 const pt=(j,t)=>{
  const z=49.337+(88.416-49.337)*j/96
  const a=edge(z),x=a+(z>78.2?168.65-a:179.16-a)*t
  return [x,pavement(x,z),z]
 }
 for(let j=0;j<96;j++)for(let k=0;k<35;k++){
  const a=k/35,b=(k+1)/35
  face(p,[pt(j,a),pt(j+1,a),pt(j+1,b),pt(j,b)],0x807c79,'road')
 }
 const [X,Z]=axis(p,0,0),m=p.matrixWorld.elements
 banks.push({X,Z,ca:m[0],sa:-m[2],x1:163.71,x2:178.78,z1:49.337,z2:88.414,sample:(x,z)=>[pavement(x,z)]})
 gardenSurface(p,163.601,168.568,88.307,92.269,(x,z)=>[.129+.697*softstep(163.77,167.34,x),.064])
 const pickup=park(p,165.996,84.487,pi-.027,0x173974,2)
 pickup.position.y=.793
 pickup.userData.vehicle.subject='Blue crew cab at the stone wall'
 for(let [x,z,a,col,kind] of [
  [174.863,54.252,1.513,0x313439,1],[174.799,57.528,-1.546,0x512531,0],
  [174.537,60.812,1.593,0xe5e5e5,3],[174.934,63.513,1.651,0x212531,1],
  [175.046,66.553,1.539,0x27303b,4],[175.421,69.488,1.618,0xb47b27,1]
 ]){
  const q=park(p,x,z,a,col,kind)
  q.position.y=pavement(x,z)+.011
  q.userData.vehicle.subject='Six cars below the blue band'
 }
 seed=old
}
