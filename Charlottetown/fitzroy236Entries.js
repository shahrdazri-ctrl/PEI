// Street View source: Shutters at 236 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=9ji-KmVbFna8zmuhnRvtxQ&heading=164&pitch=3&fov=73.12
// Both hoods have a softly flared skirt. There is pierced white trim
// under the slate on the lane and a lit hanging lantern at the front.
{
 function hood(parent,x,base,d,flared){
  const b=group(x,base,.022,0,parent)
  const lower=[-.833,-.786,-.514,-.264,-.092],yy=[0,.067,.225,.496,.607]
  function point(s,k,f){return [-s*lower[k],yy[k],(f?d-.41*k/4:0)]}
  for(let k=0;k<4;k++){
   const panel=[point(-1,k,true),point(1,k,true),point(1,k+1,true),point(-1,k+1,true)]
   face(b,panel,slate,'roof')
   for(let s of [-1,1]){
    face(b,[point(s,k,false),point(s,k,true),point(s,k+1,true),point(s,k+1,false)],0x51545e,'roof')
    beam(b,point(s,k,true),point(s,k+1,true),.018,0x565960)
   }
   beam(b,...panel.slice(0,2),.013,0x343536)
  }
  box(b,0,.596,(d-.4)*.5,.197,.06,d-.354,0x56585e)
  box(b,0,-.013,d*.5,1.634,.053,d,0xd1cebf,'wood')
  box(b,0,-.047,d,1.646,.062,.059,white)
  for(let s of [-1,1]){
   const u=.506*s
   box(b,u,-.307,.066,.079,.582,.127,frost)
   box(b,u,-.079,d*.5,.094,.094,d-.017,white)
   beam(b,[u,-.519,.111],[u,-.074,d-.091],.042,white)
   const spiral=k=>[u,-.244+Math.cos(k*tau/14)*.126,.287+Math.sin(k*tau/14)*.127]
   for(let k=0;k<14;k++)beam(b,spiral(k),spiral(k+1),.027,frost)
   if(flared){
    const curl=k=>[u+s*.016,-.109+.067*Math.cos(k*tau/12),d-.194+.073*Math.sin(k*tau/12)]
    for(let k=0;k<12;k++)beam(b,curl(k),curl(k+1),.024,frost)
   }
  }
 }
 function redEntry(p,x,base,front){
  const e=group(x,base,.043,0,p)
  const height=2.148
  box(e,0,1.087,0,.969,height+.174,.111,white)
  box(e,0,1.079,.061,.821,height+.041,.03,dark)
  box(e,0,1.079,.084,.762,height,.027,red)
  if(front){
   box(e,0,1.434,.108,.673,1.166,.039,0x7e213a)
   box(e,0,1.435,.128,.61,1.084,.026,0xa0b6bc,'glass')
   for(let x of [-.162,0,.162])box(e,x,1.435,.147,.014,1.087,.023,0x71878b)
   for(let y of [1.178,1.446,1.718])box(e,0,y,.147,.608,.012,.023,0x748889)
  }
  for(let s of [-1,1]){
   box(e,s*.174,.457,.102,.281,.574,.021,0x8b1936)
   box(e,s*.174,.455,.116,.247,.521,.018,red)
  }
  box(e,0,.011,.064,.986,.066,.317,silver)
  for(let y of [.93,1.066])post(e,.323,y,.151,.032,.074,0x9c967b).rotation.x=pi*.5
  const postbox=group(front?.819:-.838,1.061,.044,0,e)
  box(postbox,0,0,0,.447,.217,.206,0x282930)
  box(postbox,0,.116,.014,.469,.054,.246,0x3d3e45).rotation.x=.092
  box(postbox,0,.036,.124,.121,.031,.028,0x8f908e)
  for(let s of [-1,1])beam(postbox,[s*.124,-.104,0],[s*.124,-.193,.121],.014,dark)
  if(front){
   sign(e,.819,1.574,-.018,.307,.157,'rgba(0,0,0,0)',(g,t)=>t('236',.151,.079,.139,.284,'#393539','italic bold'))
   const lamp=group(0,2.482,.327,0,e)
   post(lamp,0,.082,0,.017,.214,dark)
   box(lamp,0,-.049,0,.183,.237,.16,0xffcf85,'lamp')
   for(let s of [-1,1]){
    box(lamp,0,-.042+.132*s,0,.219,.047,.205,dark)
    for(let j of [-1,1])post(lamp,s*.085,-.061,j*.073,.013,.265,dark)
   }
   luminaire(e,0,2.449,.348)
  }
  box(e,0,-.182,.338,1.192,.307,.708,0x807c76,'cement')
  box(e,0,-.069,.373,1.203,.093,.746,0x9c9789,'cement')
  box(e,0,-.329,.898,1.182,.279,.36,0x89847c,'cement')
  recordParcel(e,0,.384,1.149,.716,false,2)
 }
 redEntry(q,.039,.836,true)
 hood(q,.036,3.503,.944,false)
 redEntry(east,4.481,.618,false)
 hood(east,4.519,3.283,.796,true)
 // The lower print is indistinct. Preserve its spacing under the
 // truck symbol without reconstructing words we cannot read.
 box(q,3.769,2.556,.038,.399,.606,.066,0xe5e6e1)
 sign(q,3.769,2.556,.076,.379,.578,'#eeeae5',(g,t)=>{
  const ink='#38343b',band='#973542'
  g.fillStyle=band;g.fillRect(.008,.008,.363,.171)
  t('PRIVATE',.19,.052,.081,.332)
  t('PROPERTY',.19,.135,.074,.335)
  t('NO TRUCKS',.19,.214,.039,.244,ink)
  g.fillStyle=ink
  g.fillRect(.112,.325,.101,.056)
  g.fillRect(.217,.337,.034,.043)
  g.fillRect(.248,.356,.018,.024)
  for(let x of [.137,.164,.237]){
   g.beginPath();g.arc(x,.385,.013,0,tau);g.fill()
  }
  g.lineWidth=.012;g.strokeStyle=band
  g.beginPath();g.arc(.19,.363,.103,0,tau);g.stroke()
  g.beginPath();g.moveTo(.116,.437);g.lineTo(.262,.289);g.stroke()
  g.fillStyle=ink
  for(let k=0;k<2;k++)for(let j=0;j<5;j++)g.fillRect(.058+j*.055,.502+k*.027,.049,.011)
 })
}
