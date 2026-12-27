// Street View source: White gable at No. 74 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=qyn4qoS5uuc3aoBGa-eWHA&heading=65&pitch=9&fov=100
// Nos. 74 and 72. The two neighbouring white façades have different
// roof pitches and proportions. The passage between them has a fence,
// one black asphalt drive and one gravel drive.
{
 const graphite=0x27272b,coal=0x242326,ash=0xb39675,snow=0xf8f6ef
 const q=frontage(p,-95.802,12.436,7.551,13.881,6.236,3.644,snow,false,0x3a3a40,.537)
 function blackLight(q,x,y,w,h,n=1){
  box(q,x,y,.053,w+.077,h+.068,.108,graphite)
  for(let j=0;j<n;j++){
   let xx=x+(j-(n-1)*.5)*w/n
   box(q,xx,y,.113,w/n-.077,h-.089,.029,0x62686d,'glass')
   box(q,xx,y,.133,w/n-.111,h-.13,.019,n===1?0x3b4f63:0x686b6b,'glass')
   box(q,xx,y-h*.5+.054,.152,w/n-.057,.031,.029,0x41434a)
  }
  box(q,x,y-h/2-.045,.092,w+.156,.047,.198,0x838286)
 }
 for(let [a,b] of [[-1.826,5.918],[1.989,5.879]])blackLight(q,a,b,.946,1.318)
 for(let [a,b,w] of [[1.655,2.849,1.316],[2.861,2.857,.903]]){
  if(a<2)blackLight(q,a,b,w,1.241,2)
  else{
   box(q,a,b,.098,w,1.299,.161,0x433739,'wood')
   for(let i=-2;i<=2;i++)box(q,a+i*.163,b,.182,.042,1.265,.04,0x312c2a)
  }
 }
 box(q,0,.289,-.029,7.561,.539,.099,0x453d38,'cement')
 for(let side of [-1,1]){
  const a=group(side*3.779,0,0,side*pi*.5,q)
  for(let [u,h,w,t] of (side===1?[[1.848,2.818,1.678,1.253],[6.191,2.733,.903,1.061],[11.009,2.814,1.284,1.185]]:[[3.377,4.832,1.077,1.451],[6.152,4.83,2.009,1.477],[6.153,2.731,2.001,1.456]]))blackLight(a,side*u,h,w,t,w>1.61?2:1)
  drain(q,side*3.748,6.196)
  beam(q,[side*3.77,.079,.437],[side*4.716,.081,1.341],.066,snow)
  beam(q,[side*4.716,.081,1.341],[side*5.394,.109,1.654],.056,snow)
 }
 const service=group(-3.78,0,0,-pi*.5,q)
 meterRail(service,-1.221,1.858,1,5.67)
 heatPump(service,-9.314,.573)
 heatPump(service,-10.563,.573)
 box(service,-11.731,3.042,.429,4.37,.229,1.013,0x594440,'wood')
 // Standing seam hood, recessed door, sidelight and timber stairs.
 const hall=group(-.822,0,.069,0,q)
 box(hall,0,2.184,0,1.544,2.394,.078,0x18181a)
 box(hall,.228,2.191,.066,.934,2.248,.057,0x231e1e)
 for(let [x,w] of [[-.57,.211],[.224,.589]]){
  box(hall,x,2.452,.126,w,1.294,.032,0x4b4945,'glass')
  for(let k of [-1,1]){
   box(hall,x+k*w*.5,2.452,.152,.037,1.339,.035,coal)
   box(hall,x,2.454+k*.669,.141,w+.072,.046,.04,graphite)
  }
  box(hall,x,1.472,.124,w,.398,.053,0x373234)
  box(hall,x,1.476,.165,w-.068,.31,.043,coal)
 }
 beam(hall,[-.166,2.027,.191],[-.166,1.722,.191],.026,0x8c7965)
 for(let s of [-1,1]){
  box(hall,1.292*s,2.348,.743,.149,2.891,1.487,0x3d3936,'wood')
  box(hall,s*1.295,2.331,1.491,.206,2.847,.187,white)
  for(let k=0;k<8;k++)box(hall,s*1.382,2.331,.12+k*.178,.03,2.76,.023,0x2a2727)
 }
 decal(hall,-1.296,2.813,1.594,.208,.254,'74','#dfdcd6','#242326')
 box(hall,0,3.729,.813,2.918,.113,1.764,graphite)
 let hood=group(0,3.913,.877,0,hall);hood.rotation.x=.303
 box(hood,0,0,0,3.223,.121,1.965,0x323336)
 for(let j=-5;j<=5;j++)box(hood,j*.305,.091,0,.035,.089,1.952,coal)
 box(hall,0,.57,.818,2.676,.801,1.642,0x8b6244,'wood')
 for(let i=-8;i<=8;i++)box(hall,i*.155,.543,1.652,.142,.861,.057,ash,'wood')
 box(hall,0,.99,.836,2.721,.089,1.713,ash,'wood')
 steps(hall,0,1.686,.844,2.696,4,.283,null,0xb8997b)
 for(let a of [-1,1]){
  for(let [z,y] of [[1.716,1.855],[2.731,1.096]])box(hall,a*1.302,.5*y,z,.099,y,.093,ash,'wood')
  beam(hall,[a*1.296,1.85,1.641],[a*1.296,1.083,2.881],.063,0xcfa87e)
 }
 // Alternating 2:1 paving units laid in matching square pairs.
 apronLot(hall,-1.365,1.365,2.751,5.174,0x7d7469,'cement',.045)
 for(let i=0;i<10;i++)for(let j=0;j<8;j++)for(let k of [-1,1]){
  let u=(i-4.5)*.272,d=2.992+j*.275,t=(i+j)%2
  box(hall,u+(t?.068*k:0),.049,d+(t?0:.068*k),t?.128:.263,.023,t?.265:.127,pick([0xc7bbaa,0xbbb0a4,0xad9f8f,0x9e9084]),'cement')
 }
 shade(hall,0,1.729,5.604,5.812)
 for(let s of [-1,1]){
  let b=s>0?2.912:-2.073
  apronLot(hall,b-(s>0?1.323:.564),b+(s>0?1.323:.564),.042,1.495,0x625444,'lot')
  for(let i=0;i<4;i++)box(hall,s*(1.746+i*.375),.104,1.524,.354,.188,.213,0x9e9389,'cement')
  for(let j=0;j<2;j++)plant(hall,b+j*.529,.957,.358,s>0?.536:1.356,0x526123)
 }
 for(let x of [-100.737,-101.423])container(p,x,13.256,x<-101?0x40503a:0x49473e)
 apronLot(p,-103.79,-100.069,6.294,27.993,0x7c7774,'road')
 apronLot(p,-91.373,-87.917,5.819,16.641,0xf8ecdb,'lot')
 park(p,-101.852,20.776,.074,0xafafb1,1)
 privacyPanels(p,-104.176,8.318,-pi*.5,19.964,1.657,0xb59b7b)
 privacyPanels(p,-102.76,28.171,0,14.306,1.949,0xae8968)
 grove(p,[[-90.736,23.854,12.71,4.058,0x526b31],[-88.857,20.112,9.726,2.771,0x4e5c22],[-86.543,23.398,13.494,4.107,0x375527]])
 // INCLUDE upperHillGambrel
}
