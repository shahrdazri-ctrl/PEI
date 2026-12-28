// Street View source: Summer flats (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=0EKe2IQisRT2lneO9kmDBQ&heading=104&pitch=4&fov=79.98
 {
  const soft=(x,z)=>{
   let ramp=T.MathUtils.smoothstep(z,4.154,9.497)
   let side=T.MathUtils.smoothstep(-x,164.67,171.596)*.837
   return .026+.789*ramp*(1-side)-.081*T.MathUtils.smoothstep(z,28.192,33.288)
  }
  gardenSurface(p,-172.326,-125.633,4.136,31.481,(x,z)=>[soft(x,z),0,T.MathUtils.smoothstep(-x,166.609,170.813)*T.MathUtils.smoothstep(z,6.548,12.954),.41],.352)
  const ground=(x,z)=>soft(-147.872-x-.006*z,10.856-z+.006*x)
  const stone=new T.DodecahedronGeometry(1,0)
  for(let [span,t,shrubs] of [[-13.802,-9.437,1],[-.897,12.967,3]]){
   for(let x=span;x<t;x+=.224){
    let z=1.773+.142*Math.sin((x-span)*1.68)
    let edge=shrubs===1||x<2.546||x>9.121?z+.557:1.182+.221*Math.cos(x*2.385)
    pathSlope(a,x,.071,x,edge,.251,ground,'mulch',0x957a6b,3)
   }
  }
  for(let u of [-11.521,.611,11.271]){
   for(let j=0;j<12;j++){
    let x=u-1.581+j*.281,z=1.939
    if(j%2===0)onSite(a,x,z,(X,Z)=>sprigColumn(X,Z,ground(x,z)+.264,.425,.338,0x37421f))
    onSite(a,x,z,(X,Z)=>sprigColumn(X,Z,ground(x,z)+.479,.348,.429,0x556325))
   }
  }
  for(let u of [3.216,6.866,8.781,15.677]){
   let spot=group(u,.77,1.011,0,a)
   for(let i=0;i<21;i++){
    let x=range(-.844,.876),z=range(-.514,.488),y=range(.346,1.012)-Math.abs(x)*.32
    onSite(spot,x,z,(U,V)=>sprigColumn(U,V,.725+y*.688,.229,.273,0x46652f))
    if(i%3&&u!==6.866){
     part(spot,stone,x,y,z,.124,.124,.131,pick([0xc4ce78,0xb6c66a,0xa2ac57,0xe2dfa6]))
     onSite(spot,x,z,(U,V)=>spray(U,y+.812,-V,.143,.126,.13,0xcad279))
    }
   }
  }
  for(let i=0;i<6;i++){
   let x=-162.114+i*5.372
   gardenFringe(p,[x,4.437],[x+3.071,4.463],.16,.118,143,[0x718236,0x9f9a53,0x7e852e],soft)
  }
  // Southern lot levels out behind the low hedge. A worn concrete path
  // wraps the corner and meets a marked diagonal access aisle.
  const pavement=(x,z)=>Math.max(soft(x,z)+.032,.028+Math.max(0,.691*(1-T.MathUtils.smoothstep(-x,168.17,172.396))*T.MathUtils.smoothstep(z,5,16)))
  gardenSurface(p,-172.713,-166.374,11.319,29.085,(x,z)=>[pavement(x,z),1,1,.08])
  pathSlope(p,-168.543,11.427,-168.543,27.862,4.434,pavement,'lot',0xb9a393,17)
  pathSlope(p,-171.222,12.291,-171.222,29.067,2.971,pavement,'lot',0xbfac9e,16)
  apronLot(p,-202.394,-165.594,5.827,33.014,0xc7b8a8,'washed',.0249)
  apronLot(p,-198.648,-170.472,3.367,12.309,0xc4b8aa,'washed',.026)
  apronLot(p,-180.194,-165.196,27.317,42.551,0xb3a79a,'lot',.0227)
  apronLot(p,-164.227,-147.02,30.169,41.748,0xc0ae98,'washed',.024)
  for(let i=0;i<11;i++){
   const z=6.153+i*2.761
   patch(p,-174.881,z,5.364,.089,0xdba455,'plain',.043)
   patch(p,-186.455,z,5.366,.083,0xe1bf7d,'plain',.044)
   if(i===3||i===4)for(let j=0;j<4;j++)ribbon(p,-172.345-j*1.157,z+.106,-173.667-j*1.157,z+2.713,.121,0xdcb66d,'plain',.044)
  }
  for(let [i,c,k] of [[0,0x25272a,0],[1,0xb3b7b9,0],[5,0x303640,0],[7,0xa62d32,1],[8,0x3a4048,1]]){
   park(p,-174.924+range(-.189,.173),7.621+2.762*i,-pi/2+range(-.073,.091),c,k)
  }
  for(let [x,z,yaw,c,k] of [[-195.536,24.839,pi*.48,0xf4f3f1,1],[-187.615,31.179,pi*.5,0x444650,0],[-197.594,13.592,pi*.468,0x24211f,1]]){
   park(p,x,z,yaw,c,k)
  }
  for(let i=0;i<6;i++)patch(p,-197.634,11.903+2.895*i,5.619,.077,0xd9b469,'plain',.041)
  grate(p,-177.94,7.017,.278)
  for(let i=0;i<5;i++){
   let line=[[-184.339,3.911+i*5.826]]
   for(let j=0;j<16;j++)line.push([line.at(-1)[0]+range(-.811,.067),line.at(-1)[1]+range(-.518,.371)])
   pavedPath(p,line,.024,0x7c6e63,'plain',.031)
  }
 }
