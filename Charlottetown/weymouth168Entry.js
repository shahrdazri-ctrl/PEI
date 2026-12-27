// Street View source: Diamond transom at 168 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=W2CLgKaMtSiojIuMzPCAVg&heading=48&pitch=1&fov=40.53
// The double row of square posts frames the doorway. The house number
// appears twice, on a dark box and stepped down the right central post.
{
 const p=weymouth,save=seed
 seed=395218
 const q=group(-185.909,0,16.133,pi,p)
 const blue=0x9eb1bd,pale=0xd4dde3,whitewash=0xe2ebee,dark=0x242327,brass=0x998059
 const door=group(-.326,0,.036,0,q)
 box(q,0,.532,1.101,2.262,1.039,2.146,0xa3998a,'block')
 box(q,0,1.03,1.109,2.348,.249,2.235,blue)
 box(q,0,1.152,1.118,2.377,.056,2.285,pale)
 for(let j=0;j<15;j++)box(q,0,1.178,.119+j*.146,2.321,.033,.142,0x798385,'wood')
 recordParcel(q,0,1.123,2.305,2.21,false)
 for(let [x,z] of [[-.672,2.193],[.672,2.193],[-1.077,2.193],[1.077,2.193],[-1.077,.148],[1.077,.148]]){
  box(q,x,2.679,z,.139,3.043,.143,pale)
  box(q,x,2.68,z+.076,.111,2.811,.011,whitewash)
  box(q,x,1.227,z,.17,.098,.17,blue)
  box(q,x,4.113,z,.182,.129,.182,whitewash)
 }
 for(let [i,a] of [group(0,0,2.185,0,q),...[-1,1].map(s=>group(1.066*s,0,1.148,pi*.5*s,q))].entries()){
  box(a,0,4.165,0,2.317,.101,.179,pale)
  box(a,0,3.827,0,2.233,.039,.067,whitewash)
  for(let j=-7;j<=7;j++){
   if(!i&&Math.abs(Math.abs(.139*j)-.68)<.06)continue
   box(a,.139*j,3.984,0,.031,.278,.033,whitewash)
  }
  if(i)weymouthBalustrade(a,0,1.19,0,0,1.941,12,.762)
 }
 for(let s of [-1,1]){
  weymouthBalustrade(q,.883*s,1.19,2.181,0,.311,2,.762)
  const x=.647*s
  box(q,x,.835,4.008,.127,1.137,.138,pale)
  box(q,x,1.386,4.008,.18,.069,.188,blue)
  box(q,x,1.43,4.008,.161,.028,.159,whitewash)
  weymouthBalustrade(q,x,1.181,3.09,-pi*.5,1.73,10,.768,.583)
  beam(q,[x,1.075,2.11],[x,.191,4.004],.071,blue)
 }
 for(let j=0;j<5;j++){
  const top=1.022-j*.164,z=2.399+j*.344
  box(q,0,(top+.18)*.5,z,1.283,top-.18,.35,0x9ca6ab)
  box(q,0,top-.015,z+.017,1.298,.041,.359,0xa2adb2,'wood')
  box(q,0,top-.043,z+.187,1.297,.024,.017,0x778083)
 }
 box(q,0,.247,4.131,1.633,.133,.382,0xa7a295,'cement')
 recordParcel(q,0,3.098,1.374,1.718,false)
 // Semicircular fanlight with fine diamond and two vertical glazing bars.
 box(door,0,2.262,.052,1.085,2.156,.151,blue)
 box(door,0,2.243,.159,.912,2.062,.078,0x3c2822)
 box(door,0,2.218,.214,.768,1.96,.043,0x492c23,'wood')
 for(let s of [-1,1])for(let [y,h] of [[1.587,.491],[2.301,.793],[2.965,.306]]){
  box(door,s*.165,y,.253,.276,h,.034,0x302224)
  box(door,s*.165,y,.274,.205,h-.09,.019,0x53352a,'wood')
 }
 box(door,0,2.255,.296,.488,.047,.041,0x9c7847)
 box(door,.323,2.207,.288,.062,.246,.037,brass)
 post(door,.316,2.249,.346,.04,.102,brass).rotation.x=pi*.5
 box(door,0,1.204,.259,1.015,.056,.356,0x867f79)
 box(door,0,1.217,.572,.789,.035,.459,0x51443b)
 const cap=(i,r,z)=>[Math.cos(i*pi/19)*r,3.321+Math.sin(i*pi/19)*r,z]
 for(let j=0;j<19;j++){
  face(door,[[0,3.321,.124],cap(j,.446,.124),cap(j+1,.446,.124)],0x454848,'glass')
  face(door,[cap(j,.447,.158),cap(j,.551,.158),cap(j+1,.551,.158),cap(j+1,.447,.158)],blue)
  beam(door,cap(j,.451,.174),cap(j+1,.451,.174),.018,pale)
 }
 for(let s of [-1,1]){
  beam(door,[0,3.346,.169],[s*.318,3.634,.169],.013,pale)
  beam(door,[s*.318,3.634,.169],[0,3.762,.169],.012,pale)
  box(door,s*.237,3.509,.168,.019,.353,.019,pale)
 }
 box(door,0,3.33,.175,.921,.042,.047,pale)
 // Hanging lantern above the door, small round fixture and flared downpipe.
 const lamp=group(.013,0,1.658,0,q)
 post(lamp,0,3.947,0,.014,.48,dark)
 post(lamp,0,3.649,0,.143,.057,dark)
 post(lamp,0,3.517,0,.071,.221,0x847f71,'lamp')
 for(let s of [-1,1])for(let u of [-1,1])post(lamp,.063*s,3.507,.061*u,.009,.224,dark)
 post(lamp,0,3.396,0,.104,.045,dark)
 post(lamp,0,3.355,0,.022,.049,dark)
 post(q,.608,3.171,.095,.106,.114,0x415853).rotation.x=pi*.5
 box(q,.272,2.712,.102,.253,.187,.126,dark)
 box(q,.27,2.813,.132,.292,.039,.156,0x262324).rotation.x=.214
 decal(q,.267,2.729,.166,.18,.078,'168','#342725','#ead8ad')
 sign(q,.669,2.913,2.291,.111,.348,'rgba(0,0,0,0)',(g,t)=>{
  for(let i=0;i<3;i++)t('168'[i],.029+i*.025,.066+.098*i,.121,.07,'#202127')
 })
 for(let [a,b] of [[[ -1.341,4.451,2.227],[-1.373,4.32,2.227]],[[-1.373,4.32,2.227],[-1.197,4.104,2.227]],
 [[-1.197,4.104,2.227],[-1.197,.968,2.227]],[[-1.197,.968,2.227],[-1.371,.791,2.227]],
 [[-1.371,.791,2.227],[-1.371,.418,2.227]],[[-1.371,.418,2.227],[-1.898,.16,2.227]],
 [[-1.217,4.461,2.286],[-1.217,7.121,2.286]],[[-1.217,7.121,2.286],[-1.461,7.457,2.278]],
 [[-1.461,7.457,2.278],[-1.461,8.337,2.278]]])beam(q,a,b,.043,pale)
 seed=save
}
