// Avenue axis fitted to Street View stations. The capture vehicle is in the
// outer northbound lane. Its path is NOT the centre stripe.
function crosswalk(p,x,z1,z2,n=11,markers=true){
 let span=(z2-z1)/n
 for(let i=0;i<n;i++){
  let z=z1+(i+.5)*span
  patch(p,x,z,3.024,span*.496,0xe9e3d4,'plain',.0485)
 }
 if(markers)for(let s of [-1,1]){
  const f=group(x+s*1.97,0,(s<0?z2+.681:z1-.681),s*pi*.5,p)
  post(f,0,1.56,0,.031,3.121,0x767974)
  box(f,0,2.742,0,.643,.781,.043,0x737978)
  for(let j of [1,-1])sign(f,0,2.742,.026*j,.607,.745,'#e5e2db',(g,t)=>{
   g.fillStyle='#252523';g.beginPath();g.arc(.3,.152,.061,0,tau);g.fill()
   g.lineCap='round';g.strokeStyle='#242528'
   for(let a of [[[.181,.573],[.272,.397],[.314,.248]],[[.437,.569],[.398,.441],[.263,.371]],[[.143,.399],[.321,.243],[.482,.396]]]){
    g.lineWidth=.062;g.beginPath();g.moveTo(...a[0]);g.lineTo(...a[1]);g.lineTo(...a[2]);g.stroke()
   }
   g.fillRect(.035,.632,.551,.034)
  },j===1?0:pi)
 }
}
function turnMark(p,x,z,yaw,col=0xeae4d4){
 const f=group(x,.051,z,yaw,p)
 patch(f,0,1.101,.478,2.893,col,'plain',0)
 let pt=a=>[-.92+.92*Math.cos(a),0,-.312-.92*Math.sin(a)]
 for(let j=0;j<12;j++){
  let a=pt(j*pi/24),b=pt((j+1)*pi/24)
  ribbon(f,a[0],a[2],b[0],b[2],.474,col,'plain',0)
 }
 face(f,[[-.82,0,-1.892],[-1.516,0,-1.234],[-.82,0,-.588]],col)
}
{
 const p=university,save=seed,creamLine=0xe4dfcf,amber=0xdeaa4b
 seed=3743811
 roadRun(p,-89.7,84.8,-6.087,8.62,0xe1e0df,[false,false],.031)
 apronLot(p,-89.7,84.8,-5.994,-2.836,0xb1b6bb,'road',.034)
 apronLot(p,-89.7,84.8,7.104,8.743,0xd8d8d4,'lot',.0336)
 for(let i=-44;i<42;i++)for(let edge of [-6.08,8.612]){
  let x=i*2+1
  if(edge<0&&(Math.abs(x)<5||x<-42&&x>-51||x>44&&x<66||x<-61))continue
  if(edge>0&&(x>12&&x<22||x>29&&x<37||x>49&&x<61||x>-.3&&x<14||x<-34&&x>-47||x<-49&&x>-62))continue
  box(p,x,.073,edge,1.984,.204,.204,0xc6b8a5,'cement')
 }
 // Sidewalk behind the western verge and square expansion joints on the east.
 promenade(p,-86,-6.047,-7.187,1.532,[[-52,-42]],.112)
 promenade(p,6.139,85,-7.335,1.491,[],.111)
 promenade(p,-89,82,10.098,1.423,[[-61,-52],[50.4,60.9]],.116)
 for(let [low,high] of [[-61,-53.62],[-42.21,-31.647],[-8.347,1.49],[13.427,20.481],[30.454,36.785],[48.721,60.069]]){
  apronLot(p,low,high,8.438,13.054,0xd5ccb9,'lot',.0193)
 }
 for(let x=-88;x<82;x+=7.73){
  if(x>-34&&x<40)continue
  for(let z of [-2.129,4.112])patch(p,x,z,3.977,.127,creamLine,'plain',.049)
 }
 for(let x=-28;x<-8;x+=4.12)patch(p,x,-2.171,2.767,.13,creamLine,'plain',.049)
 for(let x=6;x<42;x+=6.31)patch(p,x,-2.103,3.875,.129,creamLine,'plain',.049)
 const marks=(a,b,c,d,w=.14,col=amber)=>ribbon(p,a,b,c,d,w,col,'plain',.048)
 marks(-87.01,1.275,-68.98,1.275)
 marks(-65.77,1.278,-35.563,1.278)
 marks(-35.563,1.278,-26.147,-.931)
 marks(-26.147,-.931,-5.79,-.931)
 marks(-26.11,2.873,-5.173,2.873,.158,creamLine)
 marks(-5.17,2.876,-5.17,-.931,.156,creamLine)
 marks(5.291,2.066,23.784,2.066)
 marks(23.784,2.066,30.213,2.764)
 marks(30.213,2.764,50.166,2.758)
 marks(25.753,2.142,30.177,.094)
 marks(30.177,.094,50.166,.084)
 for(let j=0;j<8;j++)marks(29.941+j*2.658,.156,31.371+j*2.658,2.709,.322,0xc69d51)
 marks(55.734,1.498,83.477,1.501)
 turnMark(p,-14.23,1.017,-pi*.5)
 turnMark(p,19.28,.368,pi*.5)
 turnMark(p,-49.36,-.742,pi*.5)
 crosswalk(p,53.768,-5.889,8.372)
 crosswalk(p,-67.31,-5.914,8.481)
 for(let [x,z] of [[-21.198,7.64],[4.008,7.98],[12.919,7.89],[34.476,8.027],[50.11,5.679],[-45.42,6.237]])grate(p,x,z)
 powerRun(p,[[-91.535,11.24,11.563,true],[-59.418,11.693,11.306],[-34.637,11.597,11.499,true,true],[-6.021,11.464,11.07,false],[22.819,12.721,11.388,true],[52.541,12.056,11.931,true,true],[83.541,12.862,11.827]],[6.521,6.774,7.063,7.369,9.236,10.388],.539)
 utility(p,-33.705,11.685,10.77,false,false)
 permitSign(p,22.812,12.511,pi)
 // INCLUDE marquee
 // INCLUDE capital
 // INCLUDE mikes
 // INCLUDE dinos
 // INCLUDE busstop
 seed=save
}
