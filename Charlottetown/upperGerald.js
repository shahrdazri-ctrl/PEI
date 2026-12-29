// Street View source: Gerald corner (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=bBNV6Hw-sRc927KXLIYbCQ&heading=245&pitch=5&fov=95.23
// Changes in the pavement are apparent between the Upper Prince views
// south of Gerald and the resurfaced block to Summer.
{
 const p=upperPrince,save=seed
 seed=77730815
 roadRun(p,-294.597,-246.129,-3.55,4.201,0xc2bbb0,[false,false],.039)
 roadRun(p,-246.139,-126.629,-3.55,4.263,0x87888d,[false,false],.0391,cornerEdges)
 drivewayPath(p,-292.401,-254.771,-3.551,1.189,[[-289.438,-286.412],[-272.539,-268.244]])
 drivewayPath(p,-246.446,-205.824,-3.551,1.217,[[-223.634,-208.836]])
 drivewayPath(p,-201.483,-132.462,-3.551,1.211,[[-187.231,-184.138],[-169.833,-163.494],[-154.066,-150.001],[-132.692,-131.537]],[],.117,cornerEdges)
 drivewayPath(p,-294.271,-254.385,4.215,1.401,[[-274.691,-269.906]])
 drivewayPath(p,-247.116,-133.885,4.261,1.361,[[-238.042,-232.021],[-217.657,-213.816],[-201.099,-197.658],[-178.94,-175.062],[-151.923,-148.439],[-134.45,-133.005]],[],.117,cornerEdges)
 for(let x of [-292.332,-283.118,-251.556,-207.031])grate(p,x,x<-200?.662:-.053,.326)
 for(let [x,z,w,d] of [[-265.97,3.285,2.166,.862],[-252.918,1.771,2.737,1.226],[-253.313,-2.486,2.343,1.379],[-261.789,.938,1.517,1.451],[-271.34,-2.582,4.683,1.914]])patch(p,x,z,w,d,0x87807a,'lot',.047)
 grate(p,-153.29,-1.94,.319)
 const onWest=[[-289.71,-5.043,10.636],[-255.725,-4.876,10.622,null],[-217.196,-4.181,10.844],[-182.071,-4.778,10.752,true],[-149.461,-5.496,10.582,true]]
 const onEast=[[-289.367,5.745,10.355],[-247.863,5.859,10.64],[-220.329,5.535,10.663],[-188.025,4.746,10.879],[-156.713,4.273,10.733],[-121.421,6.672,10.627,null]]
 powerRun(p,onWest,[6.431,9.625],.77)
 powerRun(p,onEast,[6.787,7.138,9.493],.589)
 for(let i of [0,1,2,3,4]){
  let [x,z]=onWest[i],[a,b]=onEast[i]
  serviceLine(p,[x,8.865,z],[a,8.814,b],.316,.018)
  if(i===2||i===4)serviceLine(p,[x,6.611,z],[a,6.773,b],.391,.018)
 }
 for(let i of [1,2,3]){
  let [x,z]=onEast[i];permitSign(p,x+.11,z-.085,-pi*.46,true)
 }
 // The near shoulder has a metal guy guard running into the turf
 // between the foot of the pole and the corner of the white fence.
 const stay=[-154.814,.319,4.156],high=[-156.704,7.423,4.239]
 beam(p,stay,high,.013,0x606160)
 beam(p,stay,[-155.398,2.519,4.181],.023,0x787975)
 post(p,-154.807,.245,4.153,.031,.454,0x666466)
 const plate=group(-156.724,1.09,4.272,0,p)
 permitSign(plate,-.137,-.102,-pi*.757,true)
 // The speed plate and its narrow mounting band face up the street.
 const speed=group(-149.31,2.796,-5.447,pi*.43,p)
 box(speed,0,0,0,.489,.622,.031,0x939492)
 sign(speed,0,0,.018,.476,.607,'#efece4',(g,t)=>{
  g.strokeStyle='#2b3033';g.lineWidth=.012
  g.strokeRect(.017,.018,.442,.571)
  t('MAXIMUM',.237,.112,.089,.391,'#333637')
  t('40',.237,.368,.322,.38,'#252730')
 })
 post(p,-149.461,2.316,-5.496,.145,.044,0xc5c3b3)
 box(speed,-.025,-.451,-.012,.186,.058,.036,0x464a40)
 cornerStop(p,-246.733,-5.946,pi/2)
 signPost(p,-246.729,-5.984,0,'GERALD','UPPER PRINCE')
 cornerStop(p,-254.857,6.459,-pi*.5)
 signPost(p,-254.814,6.466,0,'GERALD','UPPER PRINCE')
 cornerStop(p,-254.684,-7.682,pi)
 cornerStop(p,-202.41,-6.516,-pi*.5)
 signPost(p,-202.394,-6.497,0,'ELM','UPPER PRINCE')
 hydrant(p,-258.914,-5.266)
 for(let [x,z,w,d,col] of [[-246.199,2.309,.217,3.207,0xb2aca1],[-255.461,-1.868,.247,2.724,0xaaa190],[-251.316,5.139,4.832,.151,0xb6b0a5]])patch(p,x,z,w,d,col,'plain',.054)
 // 114 Upper Prince. Full-width porch and projecting cross gable.
 {
  const q=frontage(p,-279.451,-14.667,12.473,9.123,5.052,4.446,0xf4f1e9,true,0x696e72,.58)
  const cap=group(0,0,.414,0,q)
  gable(cap,7.934,5.644,5.072,4.759,0xf7f3ed,0x6a6f75)
  pane(cap,0,5.716,.107,1.364,1.976,2)
  shutterPair(cap,0,5.716,.154,1.477,2.036,0x272829)
  for(let s of [-1,1]){
   drain(q,s*6.29,5.123)
   pane(q,s*3.749,2.526,.103,1.354,1.989,2)
   wallLantern(q,s*.961,3.036,.217)
   let a=group(s*6.254,0,-4.677,s*pi/2,q)
   for(let x of [-1.724,1.474])pane(a,x,5.431,.09,.824,1.384)
   pane(a,1.146,2.425,.093,1.562,.969,2)
  }
  door(q,0,.638,.139,0x232529,true)
  const porch=group(0,0,.954,0,q)
  box(porch,0,.305,.082,12.096,.583,2.116,0xd2c9b6,'cement')
  for(let x of [-5.751,-2.311,.4,2.308,5.78]){
   box(porch,x,2.07,1.043,.156,3.104,.156,white)
   for(let y of [.671,3.511])box(porch,x,y,1.038,.262,.19,.228,white)
  }
  box(porch,0,3.912,.117,12.746,.189,2.962,0x656467,'roof').rotation.x=.264
  box(porch,0,3.461,1.537,12.723,.162,.134,white)
  chimneypot(q,4.288,9.344,-5.106,.411,.904)
  pathSlope(q,0,2.027,-1.021,10.272,1.378,()=>.012,'cement',0xb4a893,7)
  steps(q,.038,2.039,.551,1.882,3,.301,null)
  plant(p,-274.143,-10.086,1.857,4.498,0x466522)
  plant(p,-276.337,-8.213,1.112,1.46,0x455d24)
  plant(p,-283.759,-8.688,3.693,8.211,0x416328)
  apronLot(p,-272.581,-268.26,-30.637,-4.366,0xbfb2a4,'lot')
  park(p,-270.153,-23.506,3.136,0x273975,3)
  let garage=group(-271.764,0,-30.38,0,p)
  walls(garage,5.821,5.887,2.927,cream)
  gable(garage,5.821,5.883,2.903,1.112,cream)
  serviceBay(garage,0,.09,.116,4.661,2.319,0xcfc7ba,0)
 }
 // Paved entrance behind the freestanding red sign.
 let drive=[[-222.35,-4.297],[-221.85,-9.997],[-219.685,-13.628]]
 apronLot(p,-221.791,-208.207,-31.622,-4.498,0x92877b,'lot')
 pavedPath(p,drive,1.064,0xc3bdb2,'cement',.024)
 plant(p,-223.791,-8.791,1.531,5.886,0x839639)
 const signboard=group(-220.933,0,-11.024,-pi/2,p)
 for(let x of [-.993,.924])box(signboard,x,1.666,0,.113,3.331,.121,0xb4442f,'wood')
 for(let y of [2.596,3.315])box(signboard,0,y,0,2.287,.133,.091,0xb34832,'wood')
 beam(signboard,[1.54,2.615,.157],[.59,3.388,.157],.056,0xb33d2c)
 box(signboard,-.264,2.973,0,1.406,.411,.041,0xe8d5ab)
 for(let [x,z,yaw,col,k] of [[-215.409,-9.925,-.018,0xeeeae5,2],[-212.155,-9.853,.024,0x4b4a45,0]])park(p,x,z,yaw,col,k)
 seed=save
}
