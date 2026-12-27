// Street View source: East end of Eden (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=zaYMXoU2eXlEe1O5ZHOtyg&heading=65&pitch=0&fov=96.32
// The narrow eastern portion of Eden. The camera line through the lane
// changes by almost half a lane width relative to the western section.
const edenLane=group(220.35,0,253.39,-1.565)
{
 const p=edenLane,save=seed
 seed=23571113
 // Rolled, unkerbed shoulders with the two irregular aprons and no centre line.
 roadRun(p,7.177,32.027,-2.093,2.274,0xd8ccc1,[false,false],.042)
 roadRun(p,31.929,59.204,-2.221,2.312,0xc1b6ae,[false,true],.0418)
 roadRun(p,59.118,102.938,-2.413,2.153,0xcfc5b6,[true,true],.042)
 roadRun(p,102.856,142.338,-2.278,2.259,0xccc2bc,[true,true],.0423)
 face(p,[[7.28,.041,-3.355],[7.28,.041,3.487],[11.613,.041,2.258],[11.613,.041,-2.111]],0xc8bfb5,'road')
 face(p,[[139.127,.0381,-2.191],[139.127,.0381,2.212],[144.583,.0381,4.203],[144.583,.0381,-4.126]],0xc7b9ad,'road')
 for(let [x,z] of [[11.468,-.477],[143.282,-4.286],[143.44,4.071]])grate(p,x,z,.294)
 cornerStop(p,12.984,-2.65,pi*.5)
 signPost(p,12.985,-2.65,pi*.5,'EDEN','UNIVERSITY')
 for(let j=0;j<22;j++){
  let x=18.671+5.53*j+range(-2.096,.979),z=range(-1.92,1.862),line=[[x,z]]
  for(let k=0;k<13;k++)line.push([x+=range(.098,.439),z+=range(-.186,.168)])
  pavedPath(p,line,range(.009,.027),0x585049,'plain',.047)
 }
 // Poles on alternating sides, with the crossing span to Upper Prince.
 const poles=[[10.231,3.225,11.07,null],[35.718,3.694,10.822,null],[68.932,3.639,10.736],[101.091,3.681,10.822,false,true],[133.465,3.453,10.884,false,true]]
 powerRun(p,poles.filter((_,i)=>i!==1),[6.047,6.47,8.18],.411)
 powerRun(p,[[53.439,-3.426,10.594],[66.697,-4.594,10.689],[116.996,-3.84,10.993]],[6.224,7.916],.763)
 for(let [a,b,y] of [[[53.439,-3.426],[56.687,-21.596],7.676],[[53.439,-3.426],[68.932,3.639],7.321],[[66.697,-4.594],[68.932,3.639],8.173],[[116.996,-3.84],[101.091,3.681],8.123],[[116.996,-3.84],[133.465,3.453],7.64]]){
  serviceLine(p,[a[0],y,a[1]],[b[0],y+.272,b[1]],.319,.02)
 }
 utility(p,56.687,-21.596,9.964,true)
 permitSign(p,66.587,-4.621,-pi*.5)
 for(let [u,z,y,k] of [[27.142,-4.082,5.166,0],[47.953,6.929,6.331,1],[66.488,4.782,4.253,2],[76.733,8.381,4.182,2],[99.514,-7.346,6.386,3],[124.171,8.73,3.042,4]]){
  let [x,w]=poles[k===1?2:k]
  for(let q=0;q<2;q++)serviceLine(p,[x,6.21+q*.236,w],[u,y+.13*q,z],k===4?.866:.538,.014)
 }
 beam(p,[132.902,.043,3.052],[133.465,7.314,3.453],.014,0x54534e)
 for(let [u,h] of [[134.934,6.712],[135.83,8.076]]){
  beam(p,[u,0,3.394],[133.465,h,3.453],.012,iron)
  beam(p,[u,.158,3.394],[u+(133.465-u)*2.366/h,2.366,3.394],.031,0xa68844)
 }
 // INCLUDE edenFlats
 // INCLUDE edenCottages
 // INCLUDE edenMarket
 seed=save
}
