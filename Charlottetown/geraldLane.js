// Street View source: Gerald east of Walthen (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=BKVvhwyq3l-8IQ67uyzYUg&heading=65&pitch=-1&fov=97.41
// Gerald continues east on the other side of Walthen, one driveway south.
// Local X runs eastward. Both sidewalks continue around the corner.
const geraldLane=group(2.537,0,473.64,-pi/2+.0097)
{
 const p=geraldLane,save=seed
 seed=7251839
 const tar=0xb3aca5
 apronLot(p,4.887,6.821,-3.205,3.243,tar,'road',.0357)
 let edges=[[6.766,-3.205,3.238],[13.433,-3.092,3.191],[24.549,-2.946,3.252],[36.917,-2.918,3.324],[64.837,-2.902,3.324],[90.313,-2.879,3.258],[107.08,-2.97,3.33],[110.814,-3.653,3.736]]
 for(let j=1;j<edges.length;j++){
  let [a,z1,z2]=edges[j-1],[b,z3,z4]=edges[j]
  face(p,[[a,.036,z1-.099],[a,.036,z2+.107],[b,.036,z4+.112],[b,.036,z3-.11]],tar,'road')
 }
 apronLot(p,110.795,118.551,-3.659,3.747,tar,'road',.0361)
 drivewayPath(p,6.708,24.546,-3.071,1.273)
 drivewayPath(p,24.534,109.937,-2.931,1.292,[[31.42,38.46],[54.972,61.828],[70.408,78.212],[84.638,90.148]])
 drivewayPath(p,6.767,109.192,3.242,1.355,[[28.773,33.165],[44.951,49.848],[80.785,83.716],[90.312,95.77]])
 // Parallel repairs and isolated patches in the wheel tracks.
 for(let [x,z,w,d] of [[13.106,-1.343,6.779,.632],[22.092,2.144,7.693,.917],[25.874,1.593,4.713,.588],[43.378,.219,13.371,1.133],[50.922,2.174,3.247,.721],[53.578,.294,2.755,.841],[57.119,-.81,2.812,1.299],[60.958,1.278,1.659,.693],[84.871,-.913,7.36,1.683],[98.171,.996,5.959,.572]]){
  let patchTone=pick([0xa39890,0x9f948e,0xa69e9c])
  patch(p,x,z,w,d,patchTone,'road',.039+.00003*x)
  for(let s of [-1,1]){
   let q=[[x-w*.5,z+s*d*.48]]
   for(let i=0;i<10;i++)q.push([x-w*.48+w*(i+1)*.098,z+s*d*range(.394,.611)])
   pavedPath(p,q,.076,patchTone,'road',.042)
  }
 }
 for(let j=0;j<35;j++){
  let c=[[range(6.397,104.676),range(-2.582,2.769)]]
  for(let i=0;i<15;i++)c.push([c.at(-1)[0]+range(-.273,.658),T.MathUtils.clamp(c.at(-1)[1]+range(-.273,.334),-2.846,3.169)])
  pavedPath(p,c,range(.013,.048),0x655e57,'plain',.046)
 }
 for(let [x,z] of [[8.985,-3.057],[9.221,-1.929],[7.952,2.988],[28.84,-2.693],[48.783,2.984],[57.359,1.324],[88.991,.051],[107.682,3.14]])grate(p,x,z,.316)
 cornerStop(p,8.237,-4.799,pi*.5)
 signPost(p,8.24,-4.797,0,'WALTHEN','GERALD')
 const poles=[[-6.065,-3.09,10.643,null],[39.709,-2.946,10.011,true],[69.52,-2.829,10.227,false,true],[110.473,-2.798,10.884,true]]
 powerRun(p,poles,[6.034,6.242,6.613,9.441],.571)
 let speed=group(69.367,2.437,-2.706,-pi*.447,p)
 box(speed,0,0,0,.591,.407,.044,0x8f8f88)
 sign(speed,0,0,.026,.587,.392,'#e8e8e2',(g,t)=>{
  t('REDUCE',.294,.096,.142,.531,'#262e3b')
  t('SPEED',.294,.278,.157,.48,'#262e3b')
 })
 for(let [i,x,z,h] of [[1,42.774,-5.359,6.611],[1,50.213,9.057,4.913],[2,63.863,5.99,5.557],[2,82.511,-6.34,5.226],[2,67.235,-7.819,3.557],[3,106.337,5.929,5.714]]){
  let [a,b,y]=poles[i]
  serviceLine(p,[a,y-3.789,b],[x,h,z],.255,.015)
 }
 // White stop bars and the two narrow crossing boundaries at Orlebar.
 patch(p,107.598,1.741,.42,3.183,0xeeeae0,'plain',.054)
 for(let [z,a,b] of [[-3.295,110.681,116.621],[-4.741,110.682,116.981],[3.358,110.136,116.899],[4.908,110.281,116.852]])patch(p,(a+b)*.5,z,b-a,.157,0xf0eee3,'plain',.051)
 cornerStop(p,108.253,5.102,-pi*.5)
 cornerStop(p,118.556,6.812,0)
 signPost(p,118.556,6.812,0,'ORLEBAR','GERALD')
 cornerStop(p,109.953,-6.428,pi)
 signPost(p,109.953,-6.428,0,'ORLEBAR','GERALD')
 // INCLUDE geraldShade
 // INCLUDE geraldShakes
 // INCLUDE geraldPorches
 // INCLUDE geraldLattice
 // INCLUDE geraldCottages
 // INCLUDE orlebarSplit
 seed=save
}
