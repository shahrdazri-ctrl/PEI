// Street View source: The Fitzroy stop (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=PaDgJeMH_4heUAT612koyQ&heading=137&pitch=2&fov=100
// Signs, the shared-lane bicycle marking, and the difference between
// curbside parking on Fitzroy and the paired rows on Hillsborough.
{
 const p=fitzroy,save=seed
 seed=489213
 const ink=0x313131,galv=0x777771,cream=0xe8e6dc
 const bike=group(-12.937,.0456,-.875,0,p)
 function paint(x,z,u,t,width=.052){ribbon(bike,x,z,u,t,width,cream,'plain',.0037)}
 for(let s of [-1,1]){
  const hub=s*.382
  for(let j=0;j<26;j++){
   const rim=(k,r)=>[.107+r*Math.cos(k*tau/26),.004,hub+r*Math.sin(k*tau/26)]
   face(bike,[rim(j,.187),rim(j,.249),rim(j+1,.249),rim(j+1,.187)],cream)
  }
  for(let x of [-1.026,-1.438])paint(x,0,x+.237,s*.536,.141)
 }
 paint(.106,-.395,-.179,-.171)
 paint(-.179,-.171,.091,.036)
 paint(.091,.036,.106,-.395)
 paint(.089,.035,-.188,.217)
 paint(-.178,-.172,-.188,.217)
 paint(-.187,.216,.095,.397)
 paint(-.101,-.218,-.283,-.238)
 paint(-.284,-.318,-.284,-.143,.079)
 paint(-.194,.217,-.321,.349)
 paint(-.314,.338,-.315,.181)
 const stop=group(4.095,0,8.883,0,p)
 post(stop,0,1.565,0,.033,3.212,ink)
 cornerStop(stop,0,0,0,true)
 function arrow(q,left=true,y=2.656){
  box(q,0,y,.029,1.165,.358,.038,cream)
  sign(q,0,y,.055,1.127,.311,'#252627',g=>{
   g.beginPath();g.fillStyle='#fbf8ee'
   for(let [x,b] of [[.04,.155],[.332,.019],[.332,.098],[1.079,.098],[1.079,.213],[.332,.213],[.332,.293]])g.lineTo(left?x:1.12-x,b)
   g.fill()
  })
 }
 arrow(stop)
 for(let j=0;j<2;j++){
  const arm=group(0,2.987+.193*j,0,j*pi*.5,stop)
  box(arm,0,0,0,1.554,.201,.061,0x7e413c)
  for(let k of [0,pi])sign(arm,0,0,.034*Math.cos(k),1.515,.179,'#632c26',(g,t)=>{
   g.beginPath();g.fillStyle='#517466';g.arc(.098,.084,.071,0,tau);g.fill()
   t(j?'FITZROY':'HILLSBOROUGH',.84,.095,.131,1.23)
  },k)
 }
 // Stop controls westbound traffic. Both signs have the barred red disc
 // on the back, visible to drivers looking east from Hillsborough.
 const noEntry=(x,z,wood=false)=>{
  const signpost=group(x,0,z,-pi*.5,p)
  post(signpost,0,wood?3.59:1.411,0,wood?.103:.036,wood?7.195:2.835,wood?0x8b826f:ink,wood?'barkpole':'plain')
  for(let [r,d,c] of [[.349,.059,0x737574],[.342,.078,cream],[.315,.089,0xa41618]])post(signpost,0,2.364,d,r,.019,c).rotation.x=pi*.5
  box(signpost,0,2.363,.107,.534,.096,.017,cream)
  cornerStop(group(0,0,-.062,pi,signpost),0,0,0,true)
 }
 noEntry(13.587,-4.259,true)
 noEntry(13.744,5.612)
 const postSide=group(-7.993,0,-7.981,pi,p)
 arrow(postSide,false)
 for(let x of [-.468,.465])post(postSide,x,2.478,.018,.089,.073,galv)
 post(postSide,0,1.501,.008,.033,3.011,galv)
 // The poles on the verge are staggered. Reflective bollard guards
 // the support wire on the side where the survey camera crosses.
 powerRun(p,[[-34.739,6.838,10.277],[-7.123,8.77,10.758,true],[12.376,7.05,10.536],[17.736,6.898,11.502,true],[47.407,6.906,11.092,true,true]],[6.468,7.707,8.046,10.188],.393,-1)
 for(let [x,z,h] of [[-34.739,6.838,10.277],[17.736,6.898,11.502],[47.407,6.906,11.092]]){
  box(p,x,h-.296,z,.171,.142,2.301,0x63553f,'wood')
  for(let k of [-1,1])post(p,x,h-.173,z+.911*k,.058,.184,0x433e39)
 }
 for(let [h,u] of [[6.588,6.919],[7.671,7.92],[9.04,8.806],[9.731,9.884]])serviceLine(p,[-6.584,h+.086,-5.212],[-7.123,u,8.77],.193)
 utility(p,-6.584,-5.212,10.723)
 for(let t of [6.86,7.036,9.836])serviceLine(p,[-6.584,t,-5.21],[-6.946,t-.241,8.826],.231)
 const brace=(a,b)=>{
  beam(p,a,b,.014,galv)
  beam(p,a,a.map((x,i)=>x+(b[i]-x)*.293),.046,0xd0ad44)
 }
 brace([8.84,.077,7.511],[12.376,7.129,7.05])
 brace([-5.87,.072,8.592],[-7.123,7.344,8.77])
 bollard(p,-5.863,8.569,0xc36d32,1.197)
 hydrant(p,15.269,6.911)
 serviceLine(p,[17.736,9.848,6.898],[22.48,6.264,-11.688],.398)
 serviceLine(p,[13.587,7.114,-4.259],[61.495,7.056,-5.708],.569)
 serviceLine(p,[13.587,6.954,-4.259],[-25.736,6.547,-5.246],.538)
 for(let [x,z,yaw,c,k] of [[-15.463,-2.872,.021,0x1d2126,1],[-32.487,-2.797,-.024,0xdadada,0],[22.694,-3.002,.014,0x3f4955,0],[40.528,-2.92,-.003,0xb9bbbe,3],[42.185,5.184,.019,0x202731,1],
  [51.132,5.341,-.047,0x25242b,0],[67.354,5.739,.021,0x677783,1],[73.129,5.794,-.035,0xdadad7,4],
  [67.077,-3.122,.008,0x445f70,7],[73.315,-3.081,.045,0x839696,0],
  [83.254,5.785,-.011,0x323b43,2],[89.297,5.805,.014,0xacaeae,1],
  [120.089,5.891,-.013,0x202534,3]]){
  park(p,x,z,-pi*.5+yaw,c,k)
 }
 for(let [x,z,c,k,yaw] of [[-137.327,3.738,0x16181e,2,.011],[-143.634,3.813,0x8d232b,3,.019],[-149.562,3.857,0x27262b,4,-.016],[-132.328,-5.964,0xb5b6ba,6,.028],[-139.498,-6.067,0xdadbdf,7,-.006],[-149.674,-6.158,0x383335,1,.005]]){
  park(hillsborough,x,z,Math.sign(z)*pi*.5+yaw,c,k)
 }
 // Utility runs switch sides beside the four-storey apartment building.
 powerRun(p,[[47.407,6.906,11.092,null],[79.577,7.357,10.854,true]],[6.468,7.707,8.046,10.188],.587,-1)
 powerRun(p,[[61.495,-5.708,10.561],[79.962,-5.794,10.834]],[6.889,7.281,9.497],.376,1)
 // The next span crosses the taxi rank and follows the shoulder beside
 // the vine-covered pole. The parking plaques hang directly on the wood.
 powerRun(p,[[79.962,-5.794,10.834,null],[103.567,-5.831,10.407]],[6.889,7.281,9.497],.391,1)
 powerRun(p,[[79.577,7.357,10.854,null],[109.798,7.371,10.956,true]],[6.468,7.707,8.046,10.188],.516,-1)
 for(let h of [6.161,7.165,9.31])serviceLine(p,[103.567,h,-5.831],[109.798,h+.096,7.371],.187)
 serviceLine(p,[103.567,6.342,-5.831],[96.125,3.361,-12.984],.229)
 for(let [x,z] of [[103.567,-5.831],[109.798,7.371]]){
  const plaque=group(x,0,z,z>0?pi-.702:-.361,p)
  box(plaque,0,2.041,.163,.339,.521,.039,0xbabcb3)
  sign(plaque,0,2.041,.189,.323,.499,'#e4e8df',(g,t)=>{
   t('P',.184,.182,.175,.276,'#19191a')
   g.strokeStyle='#b8241c';g.lineWidth=.026;g.beginPath()
   g.arc(.182,.183,.137,0,tau);g.stroke()
   g.beginPath();g.moveTo(.081,.086);g.lineTo(.28,.281);g.stroke()
   g.lineWidth=.006;g.strokeStyle='#242831';g.strokeRect(.014,.011,.333,.537)
   if(z<0)t('NO PARKING',.18,.379,.053,.309,'#15171b')
   t('DRIVEWAY',.18,z<0?.452:.391,.058,.299,'#15171b')
   g.fillStyle='#222a35';g.fillRect(z<0?.029:.251,.487,.071,.029)
  })
  box(plaque,0,3.965,.158,.246,.348,.196,0x8e97a1)
  box(plaque,.188,3.598,.22,.301,.101,.121,0xdeddd2).rotation.z=-.23
  for(let y of [3.344,4.197,5.919,6.071]){
   post(plaque,0,y,0,.148,.045,0x565652)
  }
 }
 for(let x of [61.495,79.962]){
  let z=x>70?-5.794:-5.708
  box(p,x,10.271,z,.145,.146,1.769,0x6b5845,'wood')
  for(let t of [-1,1])post(p,x,10.451,z+.671*t,.049,.227,0x413b3a)
 }
 for(let h of [6.769,9.231]){
  serviceLine(p,[47.407,h,6.906],[61.495,h-.075,-5.708],.433)
  serviceLine(p,[79.577,h,7.357],[79.962,h-.19,-5.794],.253)
 }
 brace([78.924,.072,8.871],[79.577,7.077,7.357])
 brace([79.284,.07,-7.462],[79.962,7.004,-5.794])
 brace([48.828,.09,8.531],[47.407,7.319,6.906])
 for(let [x,z] of [[56.041,8.46],[80.291,-6.246]]){
  const a=group(x,0,z,pi*.5,p)
  post(a,0,1.312,0,.027,2.65,galv)
  box(a,0,2.342,.01,.44,.574,.044,cream)
  sign(a,0,2.342,.04,.419,.541,'#e6e3d8',(g,t)=>{
   g.lineWidth=.015;g.strokeStyle='#17181c'
   if(z>0){
    t('P',.205,.178,.191,.26,'#161616')
    g.strokeStyle='#a82021';g.lineWidth=.025;g.beginPath();g.arc(.211,.168,.138,0,tau);g.stroke()
    g.beginPath();g.moveTo(.117,.066);g.lineTo(.299,.266);g.stroke()
    t('HERE',.209,.396,.089,.366,'#101010')
   }else{
    for(let x of [.092,.313]){
     g.beginPath();g.arc(x,.181,.068,0,tau);g.stroke()
    }
    g.beginPath();g.moveTo(.082,.171);g.lineTo(.165,.085);g.lineTo(.23,.178);g.lineTo(.264,.062);g.lineTo(.319,.168);g.stroke()
    t('MAY USE',.207,.332,.078,.394,'#141615')
    t('FULL LANE',.207,.448,.085,.391,'#141615')
   }
  })
 }
 seed=save
}
