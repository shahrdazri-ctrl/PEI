// Street View source: University Avenue (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=k-_PHgDqZHSne68o6kQt5w&heading=336&pitch=-1&fov=93.01
// Avenue axis fitted to Street View stations. The capture vehicle is in the
// outer northbound lane. Its path is NOT the centre stripe.
function crosswalk(p,x,z1,z2,n=11,markers=true){
 let span=(z2-z1)/n
 for(let i=0;i<n;i++){
  let z=z1+(i+.5)*span
  patch(p,x,z,3.024,span*.496,0xe9e3d4,'plain',.0485)
 }
 if(markers)for(let s of [-1,1]){
  crossingBoard(p,x+s*1.97,s<0?z2+.681:z1-.681,s*pi*.5)
 }
}
function crossingBoard(p,x,z,angle,mounted=false){
  const f=group(x,0,z,angle,p)
  if(!mounted)post(f,0,1.56,0,.031,3.121,0x767974)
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
function turnMark(p,x,z,yaw,col=0xeae4d4){
 const f=group(x,.051,z,yaw,p)
 patch(f,0,1.101,.478,2.893,col,'plain',0)
 let pt=(a,r)=>[-.92+r*Math.cos(a),0,-.312-r*Math.sin(a)]
 for(let j=0;j<12;j++){
  let a=j*pi/24,b=(j+1)*pi/24
  face(f,[pt(a,.682),pt(a,1.158),pt(b,1.158),pt(b,.682)],col)
 }
 face(f,[[-.82,0,-1.892],[-1.516,0,-1.234],[-.82,0,-.588]],col)
}
{
 const p=university,save=seed,creamLine=0xe4dfcf,amber=0xdeaa4b
 seed=3743811
 roadRun(p,-137,156.3,-6.087,8.62,0xe1e0df,[false,false],.031)
 apronLot(p,-137,156.3,-5.994,-2.836,0xb1b6bb,'road',.034)
 apronLot(p,-137,156.3,7.104,8.743,0xd8d8d4,'lot',.0336)
 for(let i=-68;i<78;i++)for(let edge of [-6.08,8.612]){
  let x=i*2+1
  if(edge<0&&(Math.abs(x)<5||x<-42&&x>-51||x>57&&x<72||x>77&&x<86||x>115&&x<129||x<-61&&x>-77||x<-122))continue
  if(edge>0&&(x>-9&&x<1||x>12&&x<22||x>29&&x<37||x>52&&x<66||x>111&&x<128||x>-.3&&x<14||x<-34&&x>-47||x<-49&&x>-62||x<-65&&x>-76||x<-101&&x>-129))continue
  box(p,x,.073,edge,1.984,.204,.204,0xc6b8a5,'cement')
 }
 // Sidewalk behind the western verge and square expansion joints on the east.
 drivewayPath(p,-137,-6.047,-7.187,1.532,[[-52,-42]],[[-137,-124],[-76,-64]],.112)
 drivewayPath(p,6.139,149,-7.335,1.491,[[55.89,70.167],[76.04,85.697]],[[115.037,131.44]],.111)
 drivewayPath(p,-137,139,10.061,1.423,[[-128.554,-102],[-61,-52],[-42.5,-31],[-8.35,1.5],[13.44,20.74],[30.19,37.101],[48.54,53.32]],[[-75.44,-65.86],[-5.61,-.36],[53.1,63.43],[111,128]],.116)
 for(let [low,high] of [[-128.812,-102.646],[-61,-53.62],[-42.21,-31.647],[-8.347,1.49],[13.427,20.481],[30.454,36.785],[48.721,60.069]]){
  apronLot(p,low,high,8.438,13.054,0xd5ccb9,'lot',.0193)
 }
 for(let x=-126.65;x<150;x+=7.73){
  if(x>-34&&x<40||x>106&&x<131||x< -66&&x> -76||x< -121)continue
  for(let z of x<-75?[-2.584,3.552]:[-2.129,4.112])patch(p,x,z,3.977,.127,creamLine,'plain',.049)
 }
 for(let x=-28;x<-8;x+=4.12)patch(p,x,-2.171,2.767,.13,creamLine,'plain',.049)
 for(let x=6;x<42;x+=6.31)patch(p,x,-2.103,3.875,.129,creamLine,'plain',.049)
 const marks=(a,b,c,d,w=.14,col=amber)=>ribbon(p,a,b,c,d,w,col,'plain',.048)
 marks(-126.51,-.428,-80.912,-.428)
 marks(-122.79,2.893,-102.126,2.893)
 marks(-102.126,2.893,-80.912,2.893,.158,creamLine)
 marks(-80.912,2.919,-80.912,-.502,.346,creamLine)
 for(let k=0;k<7;k++)marks(-105.629-k*2.642,-.302,-104.183-k*2.642,2.683,.314,0xd2a659)
 turnMark(p,-85.966,1.384,-pi*.5)
 turnMark(p,-100.227,1.131,pi*.5)
 marks(-137.01,1.275,-128.952,1.275)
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
 marks(55.734,1.498,88.477,1.501)
 marks(88.477,1.501,101.336,.041)
 marks(101.336,.041,111.1,.038)
 marks(95.691,2.993,113.316,2.994,.149,creamLine)
 marks(129.762,1.481,155.408,1.481)
 turnMark(p,104.899,1.424,-pi*.5)
 marks(112.356,-.011,112.356,8.239,.278,creamLine)
 marks(130.748,-5.861,130.748,1.148,.282,creamLine)
 turnMark(p,-14.23,1.017,-pi*.5)
 turnMark(p,19.28,.368,pi*.5)
 turnMark(p,-49.36,-.742,pi*.5)
 crosswalk(p,53.768,-5.889,8.372)
 crosswalk(p,-67.31,-5.914,8.481)
 for(let [x,z] of [[-21.198,7.64],[4.008,7.98],[12.919,7.89],[34.476,8.027],[50.11,5.679],[-45.42,6.237]])grate(p,x,z)
 powerRun(p,[[-233.584,10.483,11.73,true],[-199.49,11.533,11.521,true,true],[-189.563,14.678,11.326],[-158.574,12.113,11.431,false],[-129.351,10.026,11.329,true],[-105.691,10.146,11.874,true,true],[-59.418,11.693,11.306],[-34.637,11.597,11.499,true,true],[-6.021,11.464,11.07,false],[23.227,12.951,11.388,true],[52.541,12.056,11.931,true,true],[91.345,10.831,11.618,true],[114.474,11.743,11.716],[150.661,11.698,11.904,true]],[6.521,6.774,7.063,7.369,9.236,10.388],.539)
 utility(p,-33.705,11.685,10.77,false,false)
 permitSign(p,23.22,12.911,pi)
 // INCLUDE southAvenue
 // INCLUDE marquee
 // INCLUDE capital
 // INCLUDE mikes
 // INCLUDE dinos
 // INCLUDE busstop
 // INCLUDE rental
 // INCLUDE imprints
 // INCLUDE priceMart
 // INCLUDE martLot
 // INCLUDE avenueShops
 // INCLUDE avenueRepair
 // INCLUDE summerApproach
 // INCLUDE harveys
 // INCLUDE harveysLot
 // INCLUDE dqLot
 seed=save
}
