// Four arms at 209 and 211 Euston, in metres. Upper Hillsborough meets
// the painted line at an angle. Its continuation has a wider cross-section,
// with short yellow parking bars on both sides of a second centre line.
const hillsborough=group(-445.95,0,544.9,pi*.5-1.253)
const eustonCuts=[
 [-50.321,-3.789,7.641],[-47.889,-3.769,7.649],[-35.508,-3.664,7.69],[-22.836,-3.692,7.727],[-10.388,-3.646,7.722],[-4.704,-3.602,7.762],
 [0,-3.592,7.794],[9.71,-3.557,7.817],[17.443,-3.343,7.926],[23.121,-3.238,8.017],[31.326,-3.133,8.112],[45.902,-3.218,8.041],[52.524,-3.206,8.078],[58.081,-3.242,8.111]
]
const hillsboroughCuts=[
 [-62.232,-5.917,6.552],[-56.719,-5.813,6.662],[-47.437,-5.678,6.883],[-39.537,-5.568,7.016],[-29.069,-5.547,7.067],[-22.816,-5.513,7.105],[-16.837,-5.542,7.112],[-10.598,-5.563,7.135],[-9.152,-5.593,7.143]
]
const eustonTurn=[-387.905,10.724,4.194]
{
 const p=euston,gray=0xb8aca4,line=0xe8e1d4,amber=0xe2ae51
 const save=seed
 seed=5607191
 const street=curvingRoad(p,eustonCuts,gray,.0318,[false,false])
 const lower=curvingRoad(hillsborough,hillsboroughCuts,0xaba098,.0323,[false,false])
 street.walk(0,-50.321,-4.704,1.349,[[-50.44,-46.418],[-34.76,-32.881],[-24.228,-19.886],[-6.881,-4.612]])
 street.walk(0,9.71,58.081,1.361,[[9.573,10.33],[23.631,25.771],[56.474,58.091]])
 street.walk(1,-50.321,-7.98,1.284,[[-50.338,-47.231],[-37.217,-32.639],[-9.891,-7.817]])
 street.walk(1,9.71,58.081,1.312,[[9.692,10.378],[42.16,49.911]])
 lower.walk(0,-62.232,-9.152,1.306,[[-46.964,-25.895],[-11.246,-9.098]])
 lower.walk(1,-62.232,-9.152,1.246,[[-62.238,-59.123],[-51.353,-46.17],[-42.995,-39.784],[-35.672,-31.782],[-26.816,-24.021],[-10.81,-9.04]])
 // Adjoining concrete panels have individual elevations for the ramps.
 // Each tuple stores the inner corner, outer corner and lip height.
 const arc=(list,centres)=>{
  for(let k=1;k<list.length;k++){
   const node=([x,z,u,t,y])=>[[x,y,z],[u,y+.017,t]]
   let [m,n]=node(list[k-1]),[a,b]=node(list[k])
   face(p,[m,n,b,a],k%2?0xded1c0:0xd8c9b7,'cement')
   for(let [i,j] of [[m,a],[b,n]])face(p,[i,j,[j[0],.002,j[2]],[i[0],.002,i[2]]],0xa59c90)
   walkStrips.push([axis(p,(m[0]+n[0])*.5,(m[2]+n[2])*.5),axis(p,(a[0]+b[0])*.5,(a[2]+b[2])*.5),1.334])
   face(p,[[m[0],.0318,m[2]],[a[0],.0318,a[2]],centres],gray,'road')
  }
 }
 const upper=[2.984,.0318,-6.36]
 const nw=[[-.88,-9.135,-2.11,-9.527,.116],[-1.309,-7.791,-2.556,-8.171,.105],[-1.688,-6.501,-2.976,-6.914,.067],[-1.998,-5.324,-3.363,-5.957,.046],[-2.591,-4.416,-3.697,-5.432,.046],[-3.574,-3.771,-4.142,-5.053,.047],[-4.704,-3.602,-4.704,-4.951,.048]]
 const ne=[[6.763,-6.703,8.091,-6.28,.116],[6.491,-5.647,7.878,-5.461,.086],[6.54,-4.747,7.905,-5.087,.053],[7.021,-3.941,8.274,-4.996,.044],[8.267,-3.63,8.805,-4.934,.045],[9.71,-3.557,9.71,-4.918,.047]]
 arc(nw,upper);arc(ne,upper)
 face(p,[upper,[-.88,.0318,-9.135],[6.763,.0318,-6.703]],gray,'road')
 face(p,[upper,[-4.704,.0318,-3.602],[9.71,.0318,-3.557]],gray,'road')
 const south=[.769,.0318,9.155]
 const sw=[[-5.593,9.152,-6.899,9.152,.047],[-5.707,8.533,-6.963,9.117,.051],[-6.599,7.884,-7.339,9.07,.062],[-7.98,7.747,-7.98,9.031,.047]]
 const se=[[7.143,9.152,8.389,9.152,.047],[7.211,8.552,8.43,9.149,.045],[8.159,7.957,9.01,9.137,.044],[9.71,7.817,9.71,9.129,.047]]
 arc(sw,south);arc(se,south)
 face(p,[south,[-7.98,.0318,7.747],[9.71,.0318,7.817]],gray,'road')
 // Paint stays on the street surface. The crossing stripes are parallel to
 // Euston and the northern approach has two transverse lines skewed to it.
 crosswalk(p,-47.621,-3.651,7.443,11,false)
 crossingBoard(p,-46.414,9.481,-pi*.5)
 pavedPath(p,[[-45.897,1.895],[-36.623,1.929],[-24.296,1.948],[-13.147,1.982],[-4.582,2.022]],.108,amber,'plain',.0452)
 pavedPath(p,[[8.991,2.225],[18.059,2.294],[31.148,2.456],[45.902,2.389],[58.081,2.412]],.109,amber,'plain',.0452)
 for(let i=0;i<12;i++){
  let z=-3.279+.949*i
  patch(p,7.581+.021*i,z,2.671,.493,line,'plain',.0471)
 }
 for(let [a,b,u,t,w] of [[-1.966,-5.352,6.447,-5.458,.187],[-2.956,-3.935,7.014,-4.067,.158],[-1.477,-6.431,2.441,-6.507,.404],[-5.641,8.254,7.284,8.298,.181],[-5.576,9.773,7.155,9.781,.184],[.891,11.054,7.108,11.066,.433]])ribbon(p,a,b,u,t,w,line,'plain',.0462)
 pavedPath(hillsborough,[[-62.224,.331],[-52.673,.483],[-45.619,.634],[-39.537,.787],[-27.421,.811],[-16.837,.823],[-11.033,.909]],.097,amber,'plain',.0441)
 for(let [s,places] of [[1,[-11.168,-16.92,-22.413,-28.922,-35.27]],[-1,[-10.986,-17.116,-23.931]]]){
  let z=s>0?7.029:-5.473,tip=z-s*1.908
  for(let x of places){
   ribbon(hillsborough,x,z,x,tip,.084,amber,'plain',.046)
   patch(hillsborough,x,tip,.79,.097,amber,'plain',.0464)
  }
 }
 for(let [x,z] of [[-19.813,5.903],[-25.917,5.828],[-31.777,5.874],[-36.918,5.879],[-20.812,-4.713],[-27.073,-4.645],[-33.526,-4.673]])noParkingRoundel(hillsborough,x,z,z<0?0:pi)
 for(let [x,z] of [[3.843,-3.012],[-6.271,-1.116],[6.228,8.667],[-.49,-9.066],[-29.438,-2.678],[22.713,7.361]])grate(p,x,z,.277)
 // Catch basins and narrow longitudinal repairs between the approaches.
 for(let [a,b,z] of [[-45.734,-18.005,-.772],[-23.225,-7.717,6.913],[-12.653,2.656,1.789],[8.831,40.709,4.321],[26.553,43.055,-1.582]]){
  let pts=[]
  for(let u=a;u<b;u+=range(.132,.352))pts.push([u,z+=range(-.069,.057)])
  if(pts.length>1)pavedPath(p,pts,.017,0x746359,'plain',.0381)
 }
 const northStop=group(-2.961,0,-7.362,1.2627,p)
 signPost(northStop,0,0,-1.2627,'UPPER HILLSBOROUGH','EUSTON',1.2627)
 cornerStop(northStop,.041,.004,pi*.5,true)
 cornerStop(hillsborough,-11.479,6.905,-pi*.5,true)
 signPost(hillsborough,-11.403,6.905,-pi*.5,'HILLSBOROUGH','EUSTON')
 crossingBoard(p,9.953,9.397,pi*.5)
 hydrant(p,-9.831,-3.449)
 utility(p,-6.375,-3.591,10.006)
 utility(p,27.12,-4.911,10.236)
 powerRun(p,[[-29.991,7.511,10.762,true],[-11.879,7.699,11.457,false,true],[24.19,7.97,10.799,true],[54.593,8.008,11.097]],[5.831,6.409,7.149,9.334,10.112],.561,-1)
 utility(p,-29.11,7.691,11.027,false,false,-1)
 crossingBoard(p,-45.228,-3.394,pi*.5,true)
 crossingBoard(p,-11.862,7.526,pi,true)
 powerRun(p,[[-45.389,-3.383,10.673],[-37.467,-3.203,10.512],[-6.375,-3.591,10.006,null],[27.12,-4.911,10.236,null],[56.359,-5.526,9.896]],[6.811,7.083,7.336],.545,1)
 serviceLine(p,[-6.375,6.822,-3.591],[-2.423,7.154,-8.265],.217)
 serviceLine(p,[-2.423,7.154,-8.265],[10.466,6.882,-6.997],.354)
 serviceLine(p,[-6.375,7.389,-3.591],[-7.446,6.627,-8.451],.203)
 serviceLine(p,[27.12,6.391,-4.911],[14.261,4.21,-6.39],.355)
 serviceLine(p,[27.12,7.371,-4.911],[23.149,5.997,-6.64],.262)
 serviceLine(p,[-29.991,6.832,7.511],[-30.511,6.648,11.344],.121)
 for(let [x,z] of [[-11.879,7.699],[24.19,7.97],[-29.991,7.511],[-29.11,7.691]]){
  box(p,x,10.117,z,.185,.201,2.408,0x82705e,'wood')
  for(let k of [-1,0,1])post(p,x,10.262,z+.912*k,.078,.178,0x4d514b)
 }
 for(let [x,b] of [[-29.11,-11.879],[-11.879,24.19]]){
  for(let k of [-1,1])serviceLine(p,[x,10.318,(x< -20?7.691:7.699)+k*.912],[b,10.318,(b>0?7.97:7.699)+k*.912],.566)
 }
 utility(p,55.176,8.021,10.361)
 grate(p,53.384,7.639,.386)
 for(let y of [5.762,6.127])serviceLine(p,[56.359,y+.694,-5.526],[55.176,y,8.021],.242,.027)
 for(let y of [5.52,5.747])serviceLine(p,[56.359,y,-5.526],[57.128,y,-6.571],.041,.021)
 for(let [x,s] of [[-50.124,1],[-54.636,1],[-59.612,1],[-47.666,-1]]){
  let z=lower.edge(x,s>0?2:1)-s*.063,t=z-s*1.897
  ribbon(hillsborough,x,z,x,t,.084,amber,'plain',.046)
  patch(hillsborough,x,t,.736,.099,amber,'plain',.0464)
 }
 for(let [x,z] of [[-41.646,5.773],[-47.968,5.681],[-61.962,5.388],[-44.079,-4.681]])noParkingRoundel(hillsborough,x,z,z<0?0:pi)
 grate(hillsborough,-57.761,2.817,.417)
 for(let [y,h] of [[6.583,6.372],[7.853,7.641],[8.176,7.961]])serviceLine(hillsborough,[-47.412,y,-5.746],[-62.24,h,-5.868],.106)
 powerRun(hillsborough,[[-47.412,-5.746,10.488,false,true],[-14.364,-5.396,10.748,false,true]],[6.508,7.083,7.66,9.156],.314,1)
 for(let [z,h] of [[-5.267,8.904],[-6.128,8.761]]){
  beam(hillsborough,[-10.498,.061,z],[-14.364,h,-5.396],.013,iron)
  beam(hillsborough,[-10.498,.067,z],[-11.472,2.199,z+(-5.396-z)*.25],.046,0xe5af34)
 }
 serviceLine(p,[-5.396,7.404,14.364],[-11.879,8.221,7.699],.286)
 serviceLine(p,[-5.396,7.735,14.364],[-11.879,8.619,7.699],.321)
 park(p,28.063,-2.076,-pi*.5+.004,0xe4e2dd,7)
 park(p,41.492,-2.069,-pi*.5-.014,0xf3efe6)
 park(p,38.936,6.786,pi*.5+.018,0x27292d,1)
 seed=save
}
function noParkingRoundel(p,x,z,angle){
 const q=group(x,.0413,z,angle,p)
 for(let j=0;j<28;j++){
  let pt=(k,r)=>[r*Math.cos(k*tau/28),.004,r*Math.sin(k*tau/28)]
  face(q,[pt(j,.539),pt(j,.612),pt(j+1,.612),pt(j+1,.539)],0xddd9cd)
 }
 ribbon(q,-.204,-.343,-.204,.336,.083,0xe6e4da,'plain',.0061)
 ribbon(q,-.217,-.282,.092,-.282,.083,0xe6e4da,'plain',.0061)
 ribbon(q,-.218,.021,.085,.021,.081,0xe6e4da,'plain',.0061)
 ribbon(q,-.402,-.403,.397,.405,.081,0xe6e4da,'plain',.0071)
 for(let k=0;k<7;k++){
  let pt=t=>[.089+.149*Math.cos(t*pi/7-pi*.5),.007,.153*Math.sin(t*pi/7-pi*.5)-.129]
  beam(q,pt(k),pt(k+1),.034,0xe6e4da)
 }
}
