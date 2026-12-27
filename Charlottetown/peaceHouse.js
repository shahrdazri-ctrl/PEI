// Street View source: Peace symbol (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=yhJEGmL-GlFElSoSap0r8Q&heading=155&pitch=0&fov=100
// Three close-spaced storeys and the circular motif on the wall towards
// Gerald. A second, darker trim colour picks out individual casings.
{
 const sand=0xe2c6a0,trim=0x375043,teal=0x35594f
 const q=group(12.581,0,14.378,-pi*.5,p)
 walls(q,9.842,12.697,7.277,sand,.476)
 gable(q,9.842,12.692,7.248,4.739,sand,0x605d57)
 for(let [y,xs,h] of [[2.381,[-3.716,-2.083,2.083,3.716],1.817],[5.486,[-3.62,-2.18,0,2.186,3.632],1.76],[8.269,[-2.149,.025,2.135],1.47]]){
  for(let x of xs){
   pane(q,x,y,.084,.882,h,1,0xdecaa8)
   box(q,x,y+h*.5+.16,.171,1.257,.112,.155,trim)
   box(q,x,y-h*.5-.107,.157,1.056,.092,.179,trim)
   for(let s of [-1,1])box(q,x+.446*s,y,.164,.026,h,.022,0x404439)
  }
 }
 for(let k of [-1,1])for(let j=0;j<36;j++){
  let x=k*(.153+j*.134)
  box(q,x,11.873-.959*Math.abs(x),.143,.039,.16,.18,0xc9b597)
 }
 gableVent(q,0,10.321,.915,teal)
 // Recessed storm door flanked by sidelights and a painted wood surround.
 box(q,0,2.026,.042,2.26,3.21,.149,0x27362f)
 for(let x of [-1.063,-.623,.623,1.063])box(q,x,1.991,.179,.142,3.164,.163,teal)
 for(let x of [-.838,.838]){
  box(q,x,2.166,.143,.267,1.83,.062,0x445455,'glass')
  for(let i=0;i<3;i++)box(q,x,1.731+.411*i,.185,.277,.033,.036,teal)
 }
 box(q,0,1.623,.209,1.128,2.519,.077,0x603d32,'wood')
 box(q,0,2.08,.262,.747,1.192,.044,0x3e4141,'glass')
 for(let x of [-.226,.232])box(q,x,.968,.269,.329,.849,.039,0x795340,'wood')
 box(q,0,3.086,.197,1.384,.307,.042,0x434b47,'glass')
 for(let y of [2.84,3.296,3.681])box(q,0,y,.257,2.228,.099,.164,teal)
 box(q,0,3.743,.209,2.49,.123,.301,trim)
 box(q,-1.291,1.849,.195,.362,.191,.209,iron)
 wallLantern(q,-1.329,2.592,.143)
 steps(q,0,.181,.472,1.897,3,.29,null)
 pathSlope(q,0,.931,.263,7.913,1.045,()=>.016,'cement',0xc5b3a0,6)
 // Pale return is shingled, with a stepped external chimney passing
 // in front of the eave and a wreath fixed flat to the siding.
 const wall=group(-4.948,0,-6.345,-pi*.5,q)
 box(wall,0,3.821,.012,12.617,6.814,.048,0xe6caa4,'cedar')
 for(let x of [-3.237,-.729])pane(wall,x,2.332,.081,.899,1.574,1,0xcebb99)
 pane(wall,.779,5.556,.081,.838,1.471,1,0xd1ba97)
 box(wall,2.197,1.819,.259,1.02,3.629,.716,0xb55c42,'redBlock')
 box(wall,2.384,5.918,.192,.647,4.839,.597,0xa45239,'redBlock')
 for(let i=0;i<5;i++)box(wall,2.198+i*.041,3.608+.104*i,.253,1.017-.084*i,.132,.691,0xad533d,'redBlock')
 box(wall,2.387,8.339,.175,.792,.147,.707,0x9f513b)
 const badge=group(4.141,4.223,.088,0,wall)
 const ring=(x,y,a,b)=>beam(badge,[x,y,.015],[a,b,.015],.047,0x302f22)
 for(let j=0;j<42;j++){
  let a=tau*j/42,b=a+tau/42
  ring(1.1*Math.cos(a),1.1*Math.sin(a),1.1*Math.cos(b),1.1*Math.sin(b))
  for(let i of [-1,1]){
   let x=(1.104+.038*i)*Math.cos(a),y=(1.1+.046*i)*Math.sin(a)
   part(badge,new T.IcosahedronGeometry(1,0),x,y,.024,.059,.029,.025,pick([0x333921,0x283620,0x424b24])).rotation.z=range(0,3.111)
  }
 }
 ring(-.76,-.803,.794,.764);ring(0,0,0,-1.074);ring(0,0,-1.076,.028)
 const damaged=group(14.188,0,5.864,.018,p)
 const bark=0x72614d
 post(damaged,0,4.193,0,.464,8.451,bark,'barkpole')
 for(let i=0;i<28;i++){
  let a=i*tau/28,y=range(6.351,8.884)
  let u=Math.cos(a),b=Math.sin(a)
  beam(damaged,[.467*u,.041,.457*b],[.384*u,3.794,.399*b],.077,i%2?bark:0x675343)
  beam(damaged,[.384*u,3.792,.399*b],[.327*u-.103,y,.312*b],.053,pick([0x69513e,0x6c5e4d,0x7e6752]))
 }
 beam(damaged,[0,5.118,0],[.389,7.648,-.279],.299,bark)
 beam(damaged,[0,5.99,0],[1.23,7.387,.111],.226,bark)
 for(let [x,z] of [[1.19,.073],[1.035,.191],[.494,.242]])onSite(damaged,x,z,(u,s)=>sprigColumn(u,s,6.828,.931,1.131,0x444d26))
 for(let [x,z] of [[10.189,6.05],[12.833,6.414],[15.749,6.186],[18.336,6.169],[20.359,6.347]]){
  plant(p,x,z,1.371,range(1.018,1.836),pick([0x47632e,0x52632d,0x575525]))
 }
 gardenFringe(p,[7.174,5.49],[22.853,5.45],.411,.464,868,[0x6b7033,0x5e7028,0x988032,0x654d2a])
 fenceEnd(6.774,5.089,23.133,5.109)
 fenceEnd(6.778,5.092,5.043,6.34)
 function fenceEnd(x,z,u,v){
  const n=Math.ceil(Math.hypot(u-x,v-z)/2.84)
  for(let i=0;i<=n;i++)box(p,x+(u-x)*i/n,.673,z+(v-z)*i/n,.106,1.29,.107,0xbba789,'wood')
  for(let y of [.403,1.041])beam(p,[x,y,z],[u,y,v],.061,0xc1b195)
 }
 for(let [x,z,h,b,col] of [[9.643,10.521,9.461,4.133,0x375322],[24.226,7.167,6.48,2.163,0x73832e],[6.432,7.922,2.718,1.693,0x47612b],[8.019,6.494,2.263,1.996,0x46662c],[18.177,7.541,2.52,1.714,0x5a6329],[21.145,7.817,2.88,2.377,0x44662d],[9.188,12.98,1.889,.889,0x3f6231],[8.589,19.631,8.983,2.949,0x446626]])plant(p,x,z,b,h,col)
 gardenFringe(p,[6.67,10.516],[6.95,13.586],.753,.657,376,[0x586721,0x8e8c39,0x856e33])
 gardenFringe(p,[7.24,16.893],[6.93,20.132],.811,.753,477,[0x864f22,0x768d3a,0x93893c])
 privacyPanels(p,9.334,21.733,0,9.04,1.917,0x89745c)
 apronLot(p,25.56,32.394,4.029,22.437,0xb2a499,'lot')
 park(p,28.702,15.55,.047,0xc9c7bf,1)
}
