// Street View source: Summer Street (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=hgufBTdFny9-cLRXTCDIkA&heading=246&pitch=0&fov=93.01
// Summer Street, University to Upper Prince. Local +X faces east. Along
// the north edge a single run of sidewalk drops to multiple parking aprons.
const summer=group(153.122,0,252.036,-1.565)
{
 const p=summer,save=seed
 seed=5723410
 roadRun(p,6.804,144.416,-3.424,2.965,0xbfbaba,[false,false],.037)
 roadRun(p,144.328,152.932,-3.577,3.153,0x9e9b99,[false,false],.035)
 face(p,[[6.697,.036,-5.153],[6.589,.036,4.874],[12.993,.036,2.953],[13.214,.036,-3.421]],0xc3bdb6,'road')
 face(p,[[140.593,.038,-3.449],[140.593,.038,2.946],[145.167,.038,4.181],[145.139,.038,-4.411]],0xbdb7af,'road')
 const cuts=[[25.308,36.335],[38.482,42.29],[61.879,65.978],[98.445,100.184],[105.089,113.42]]
 drivewayPath(p,10.513,143.026,-3.423,1.139,[[14.866,56.81],[68.609,73.608],[84.087,91.736],[110.422,139.666]],[],.107)
 for(let i=0;i<83;i++){
  let x=11.68+i*1.59
  let gap=Math.min(...cuts.map(([a,b])=>Math.max(a-x,x-b)))
  let h=gap<0?.037:.162
  box(p,x,h*.531,3.006,1.577,h,.215,0xbdb3a7,'cement')
 }
 for(let [x,z] of [[11.458,-.196],[19.126,2.341],[51.496,-2.835],[83.731,-3.042],[83.784,2.599],[140.309,2.395],[142.446,-2.539]])grate(p,x,z,.272)
 for(let j=0;j<17;j++){
  let x=13.139+j*7.622,z=range(-3.16,2.91),arr=[[x,z]]
  for(let i=1;i<=18;i++)arr.push([x+=range(.077,.369),z+=range(-.149,.156)])
  pavedPath(p,arr,range(.009,.021),0x655f54,'plain',.0421)
 }
 for(let [x,z,w,d] of [[15.781,-.344,1.65,2.849],[35.452,.787,3.451,1.31],[63.874,-2.637,3.197,.638],[84.348,2.347,1.968,.607],[112.715,.211,2.566,4.628]]){
  patch(p,x,z,w,d,0xada9a3,'road',.039)
 }
 patch(p,10.772,-1.701,.362,3.101,0xe5e3d8,'plain',.047)
 signPost(p,11.982,-4.691,0,'UNIVERSITY','SUMMER')
 cornerStop(p,11.982,-4.691,pi/2)
 cornerStop(p,142.72,3.759,-pi/2)
 signPost(p,142.72,3.759,0,'UPPER PRINCE','SUMMER')
 const poles=[[10.687,-4.187,10.793],[36.179,-4.511,10.847,false,true],[60.337,-5.132,10.788,true,false],[105.041,-5.723,11.034,true,false],[142.44,-4.839,10.714,null]]
 powerRun(p,poles,[6.255,6.684,9.547],.543)
 for(let k=0;k<3;k++){
  const [x,z,h]=poles[k]
  box(p,x,h-.364,z,.171,.143,2.249,0x846f59,'wood')
  for(let s of [-1,1]){
   post(p,x,h-.211,z+.965*s,.055,.323,0xbfb7ac)
   if(k<2)serviceLine(p,[x,h-.123,z+s*.966],[poles[k+1][0],poles[k+1][2]-.112,poles[k+1][1]+s*.963],.277)
  }
 }
 for(let y of [6.213,7.061,9.586])serviceLine(p,[10.56,y+.243,-10.615],[10.687,y,-4.187],.197,.019)
 for(let [idx,x,z,y] of [[0,24.276,6.331,5.91],[1,34.115,-24.094,5.581],[2,55.51,13.16,5.173],[2,73.491,12.995,4.014],[3,100.059,11.992,4.927],[3,104.268,14.024,4.398],[3,115.952,-13.517,4.226],[3,121.315,5.069,6.343],[3,99.991,-12.236,5.511]]){
  let [u,v]=poles[idx]
  for(let j=0;j<2;j++)serviceLine(p,[u,6.458+j*.183,v],[x,y+j*.093,z],.519+j*.104,.013)
 }
 for(let [u,z,dx,s] of [[105.041,-5.723,2.672,-.133],[36.179,-4.511,2.891,-.121]]){
  beam(p,[u,6.652,z],[u+dx,.043,z+s],.015,0x5c5951)
  beam(p,[u+.79*dx,1.431,z+s*.781],[u+dx,.023,z+s],.03,0xb7a56a)
 }
 // INCLUDE summerNorth
 // INCLUDE summerEast
 // INCLUDE summerDormers
 // INCLUDE summerSouth
 // INCLUDE summerWest
 seed=save
}
