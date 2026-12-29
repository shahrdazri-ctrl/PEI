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
 drivewayPath(p,-124.276,-66.284,-3.551,1.223,[[-125.02,-123.596],[-117.905,-94.433],[-91.562,-89.153],[-70.485,-66.284]],[],.117,cornerEdges)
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
 // The transformer faces back toward the hall. Its pole leans
 // away from the grass edge, with a short stay and a yellow sleeve.
 {
  const shoe=v(-94.16,.007,-6.52),head=v(-93.862,10.349,-6.586)
  const shaft=h=>shoe.clone().lerp(head,h/head.y).toArray()
  const g=new T.CylinderGeometry(.087,.145,head.y+.117,12,8)
  const wood=part(p,g,...shaft(head.y/2-.058),1,1,1,0x8e8371,'barkpole')
  wood.quaternion.setFromUnitVectors(v(0,1,0),head.clone().sub(shoe).normalize())
  recordParcel(p,shoe.x,shoe.z,.271,.278,false,2)
  const can=group(-94.561,6.089,-6.514,0,p)
  post(can,0,0,0,.241,.797,0x858784)
  for(let y of [-.394,.354,.402])post(can,0,y,0,.258,.034,0x6d7072)
  for(let x of [-.149,.131]){
   post(can,x,.488,.02,.031,.163,iron)
   for(let y of [.441,.481,.53])post(can,x,y,.02,.05,.017,0x5b5b58)
   serviceLine(p,[can.position.x+x,6.648,-6.492],shaft(7.751+x),.221,.011)
  }
  for(let [y,h] of [[5.707,.21],[6.331,.177]])box(p,-94.293,y,-6.519,.526,.065,h,iron)
  for(let y of [5.316,6.309,7.748,9.344])post(p,...shaft(y),.123,.041,0x5f5c52)
  const u=shaft(2.322)
  box(p,u[0]-.016,u[1],u[2]+.131,.15,.055,.014,0x566f87)
  for(let j=0;j<5;j++)box(p,u[0]+j*.025-.068,u[1],u[2]+.139,.012,.026,.005,0xd7dbcc)
  for(let s of [-1,1]){
   const ins=v(...shaft(9.298))
   beam(p,ins.toArray(),[ins.x,ins.y,ins.z+s*.357],.029,iron)
   for(let k=0;k<4;k++)post(p,ins.x,9.218+k*.049,ins.z+s*.337,.066-.006*k,.034,0x313232)
  }
  for(let [x,z,h,sleeve] of [[-89.253,-6.591,8.834,1.981],[-93.77,-8.047,7.7,.433]]){
   const a=v(x,.028,z),b=v(...shaft(h)),k=a.clone().lerp(b,sleeve/h)
   beam(p,a.toArray(),b.toArray(),.009,0x4d4c47)
   beam(p,a.clone().lerp(b,.021).toArray(),k.toArray(),.034,sleeve>1?0xe9bf49:0x777573)
   post(p,x,.081,z,.047,.153,iron)
   recordParcel(p,x,z,.089,.089,false,2)
  }
  for(let [a,h] of [[6.205,5.316],[9.258,7.748]])serviceLine(p,[-94.094,a,5.616],shaft(h),.227)
 }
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
