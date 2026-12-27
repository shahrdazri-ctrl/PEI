// Street View source: Wooden landing above the lane (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=mYlpYOO16eRRF8cdkCzS8A&heading=112&pitch=5&fov=45.6
// A small fenced platform projects from the east attic sash. The two
// long braces meet the gable just above the second storey.
{
 const b=group(4.436,6.882,.041,0,east)
 sash236(east,4.436,7.021,.784,1.201,false,true)
 box(b,0,.012,.499,1.391,.132,1.121,0x836c56,'wood')
 for(let s of [-1,1]){
  const x=s*.586
  box(b,x,-.092,.534,.122,.154,1.117,0x84684f,'wood')
  box(b,x,-.706,.541,.121,.126,1.582,walnut,'wood').rotation.x=-.828
  for(let z of [.021,1.047])box(b,x,.58,z,.089,1.218,.093,0xada088,'wood')
  box(b,x,1.18,.554,.124,.065,1.149,0xb8a78b,'wood')
  for(let i=0;i<8;i++)box(b,x,.591,.124+.118*i,.049,1.139,.066,0xae9a7e,'wood')
 }
 box(b,0,1.176,1.041,1.321,.084,.141,0xbda689,'wood')
 for(let j=-5;j<=5;j++)box(b,j*.103,.572,1.039,.062,1.084,.053,0xa9967e,'wood')
 const meters=group(.771,1.736,.066,0,east)
 for(let side of [-1,1]){
  const x=.163*side
  box(meters,x,0,.066,.243,.316,.151,0x77654c)
  post(meters,x,.043,.172,.106,.09,0x888d80).rotation.x=pi*.5
  post(meters,x,.043,.223,.083,.038,0xbbccc3).rotation.x=pi*.5
  box(meters,x,.051,.246,.072,.019,.021,0x4b5250)
  box(meters,x,-.307,.069,.18,.271,.144,0x8c6b49)
  post(meters,x,-.824,.038,.029,.936,0x727a7a)
 }
 post(meters,-.161,2.269,.08,.035,4.281,0x72767a)
 for(let u of [0,.096]){
  const coil=t=>[.125+.103*Math.cos(t*tau/14),4.337+.214*Math.sin(t*tau/14),.127+u]
  for(let j=0;j<14;j++)beam(meters,coil(j),coil(j+1),.012,dark)
 }
 const pole=meters.worldToLocal(fitzroy.localToWorld(v(234.661,7.401,8.116)))
 serviceLine(meters,[-.088,4.461,.062],[pole.x,pole.y,pole.z],.473,.017)
 const parapet=group(0,0,-1.009,0,east)
 for(let x of [8.812,9.996,11.135]){
  box(parapet,x,6.474-(x-8.64)*.434,0,.091,.917,.107,0x818077,'wood')
 }
 for(let j=0;j<21;j++){
  const x=8.731+j*.123,y=6.444-(x-8.64)*.434
  box(parapet,x,y,0,.057,.877,.069,0x989081,'wood')
 }
 beam(parapet,[8.675,6.881,0],[11.248,5.768,0],.057,0xb4aa98)
 beam(parapet,[8.675,6.134,0],[11.248,5.021,0],.052,0x867d71)
 // Leaning panels on the gravel and the short strip of dark foliage.
 for(let [x,w,h,col] of [[1.709,.701,.714,0x898784],[2.326,.827,1.158,0x988364],[3.026,.952,.851,0xb7a082]]){
  const a=group(x,.868,.344,0,east);a.rotation.order='ZXY';a.rotation.z=.219;a.rotation.x=-.287
  box(a,0,0,0,w,h,.057,col,'wood')
  for(let s of [-1,1])box(a,s*(w*.5-.019),0,.045,.04,h,.068,0x736049)
 }
 beam(east,[2.026,.219,.503],[1.697,1.798,.121],.031,0x574941)
 for(let j=0;j<6;j++)hostaClump(east,2.332+.224*j,.344,.551,.29,.341,0x432433,0x62503d,12)
}
