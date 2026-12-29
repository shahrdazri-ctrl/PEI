// Street View source: Upper Prince and Young (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=cEuZMZ6hU0sek_4ENdZE_Q&heading=65&pitch=-2&fov=87.27
// Road coordinates run north to Allen Street. Repeated sightings on the
// asphalt place the centre between the two tracks recorded on the two dates.
function princeShift(x){
 return (.475*softstep(-199.664,-181.015,x)+.525*softstep(-184.634,-149.41,x))*(1-softstep(-122.296,-113.328,x))
}
const upperPrince=group(283.12,0,401.31,-.01)
{
 const p=upperPrince,save=seed
 seed=1525174
 // The two grates along the eastern gutter and the one at the west
 // pickets constrain the skew at Summer. Carry the same shift into
 // the concrete panels, lowering the lip at both crossing ramps.
 function cornerEdges(x,a,b){
  const s=princeShift(x)
  const l=(-1.804+.951*softstep(-134.178,-124.734,x))*s,r=-1.574*s
  if(a<0&&b>0)return [a+l,b+r]
  if(a<0)return [a+l,b+l+(.211-.433*(1-softstep(-148.64,-136.77,x)))*s]
  return [a+r,b+r-.256*s]
 }
 roadRun(p,-126.812,55.78,-3.55,4.273,0x979599,[false,false],.039,cornerEdges)
 apronLot(p,-4.86,4.763,-9.394,-3.336,0xbeb8b2,'road',.0382)
 drivewayPath(p,-124.276,-66.284,-3.551,1.223,[[-125.02,-123.596],[-116.427,-97.638],[-91.562,-89.153],[-70.485,-66.284]],[],.117,cornerEdges)
 drivewayPath(p,-59.243,-5.023,-3.551,1.223,[[-59.243,-58.125],[-44.186,-39.18],[-33.45,-26.131]])
 drivewayPath(p,18.617,51.775,-3.551,.814,[[27.45,39.05]])
 drivewayPath(p,-122.66,52.88,4.257,1.386,[[-122.88,-121.597],[-94.18,-78.612],[-74.216,-68.619],[-45.59,-42.371],[-32.671,-29.471],[-20.267,-14.126],[-2.93,.618],[25.248,28.925],[40.577,44.731]],[],.117,cornerEdges)
 apronLot(p,4.683,19.083,-13.521,-3.36,0xded1bf,'washed',.037)
 apronLot(p,4.843,18.742,-4.412,-3.45,0x656365,'road',.041)
 for(let x of [-48.526,-21.584,34.591])apronLot(p,x,x+2.613,3.82,4.413,0x736f6b,'road',.045)
 for(let [u,w] of [[-52.376,3.475],[-37.787,1.387],[.566,.212],[38.583,.267]])grate(p,u,w,.341)
 for(let x of [-75.617,-38.228,5.479,26.726,44.679]){
  patch(p,x,-2.537,range(1.724,3.841),.773,0x7e7c80,'road',.042).rotateZ(.01)
 }
 for(let [u,e] of [[-67.395,-38.523],[-32.772,-14.628],[3.718,31.053]]){
  pavedPath(p,[[u,-.241],[u+3.627,-.195],[e-4.822,-.244],[e,-.122]],.027,0x5f5b50,'plain',.046)
 }
 const poles=[[-94.094,5.616,10.714],[-64.276,5.938,10.889],[-32.45,5.947,11.05],[-6.55,5.191,10.82,true,true],[28.23,5.896,10.712],[51.908,6.175,11.034]]
 powerRun(p,[[-121.421,6.672,10.627],[-94.094,5.616,10.714,null]],[5.779,6.089,6.53,9.106,9.473,10.041],.443)
 // The run south now ends on the leaning pole in summerCrossing.
 utility(p,-94.167,-5.38,10.667,false,true)
 for(let y of [7.262,9.258])serviceLine(p,[-94.094,y,5.616],[-94.167,y,-5.38],.227)
 for(let y of [6.239,6.81])serviceLine(p,[-64.276,y,5.938],[-65.59,y,-13.782],.243)
 serviceLine(p,[-64.276,6.517,5.938],[-64.659,4.363,14.199],.347)
 permitSign(p,-94.078,5.542)
 powerRun(p,poles,[5.779,6.089,6.53,9.106,9.473,10.041],.467)
 for(let [n,x,z,y] of [[2,-28.271,12.1,4.647],[3,-10.246,13.811,3.655],[3,-8.056,-10.241,5.328],[4,8.775,14.224,3.562],[4,19.356,13.561,5.722],[4,21.147,-5.788,5.136],[4,34.371,13.655,4.13],[5,49.354,13.167,4.173]]){
  let [u,w]=poles[n]
  serviceLine(p,[u,7.647,w],[x,y,z],.746,.017)
 }
 serviceLine(p,[-6.55,7.361,5.191],[-4.534,7.158,-11.399],.221,.024)
 serviceLine(p,[-6.55,7.827,5.191],[-4.534,7.566,-11.399],.258,.018)
 permitSign(p,28.201,5.673,-pi/2)
 cornerStop(p,-66.021,-7.717,pi)
 signPost(p,-66.022,-7.706,0,'EDEN','UPPER PRINCE')
 // INCLUDE upperNorth
 // INCLUDE upperSouth
 // INCLUDE upperSummer
 // INCLUDE upperGerald
 seed=save
}
