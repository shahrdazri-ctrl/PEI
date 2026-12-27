// Street View source: Silver sedan beside the pedestal (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=htoOxSD3mlGxFm2gyeYpfQ&heading=81&pitch=-6&fov=80.75
// The gap between parked cars lines up with a utility pole. The grey
// pedestal in the grass has a round meter on the end facing Weymouth.
{
 const p=euston,save=seed
 seed=381972
 park(p,89.493,196.659,pi*.5-.037,0xb4b4b4,0)
 park(p,96.382,197.037,pi*.5+.021,0x1a3d92,7)
 park(p,101.272,196.804,pi*.5+.045,0xd7dcdf,7)
 park(p,106.438,196.925,pi*.5+.009,0xd5d7d8,0)
 powerRun(p,[[71.167,196.593,10.819,null],[93.794,196.792,10.981,false,false]],[6.548,6.746,8.129,10.163],.339,-1)
 for(let h of [5.96,5.712])serviceLine(p,[93.764,6.743,196.814],[85.326,h,183.155],.489)
 serviceLine(p,[93.679,6.491,196.721],[95.178,5.757,182.147],.374)
 const signpost=group(93.79,1.929,196.613,pi-.057,p)
 box(signpost,0,0,0,.311,.506,.031,0x606661)
 sign(signpost,0,0,.025,.299,.481,'#f4f5ef',(g,t)=>{
  t('P',.148,.14,.144,.199,'#222725')
  g.strokeStyle='#0e614d';g.lineWidth=.019
  g.beginPath();g.arc(.146,.142,.109,0,tau);g.stroke()
  t('2 hr',.149,.291,.071,.235,'#242428')
  t('←   →',.149,.421,.086,.271,'#262328')
 })
 const cabinet=group(89.277,.022,200.144,0,p)
 for(let k of [-1,1]){
  post(cabinet,k*.334,.442,0,.041,.877,0x656865)
  box(cabinet,k*.362,.736,-.099,.044,.713,.292,0xa3a29b)
 }
 box(cabinet,0,.769,-.069,.714,.634,.316,0x979b9e)
 box(cabinet,0,.793,-.251,.695,.578,.076,0xc4c5bf)
 box(cabinet,0,.794,-.298,.021,.553,.011,0x757778)
 box(cabinet,0,1.117,-.093,.821,.047,.421,0x99998d)
 const panel=group(.386,0,-.094,pi*.5,cabinet)
 box(panel,0,.796,.022,.237,.603,.089,0xacb2b3)
 post(panel,0,.913,.106,.086,.103,0x757a7f).rotation.x=pi*.5
 post(panel,0,.912,.163,.073,.042,0xb5c1bc).rotation.x=pi*.5
 box(panel,0,.586,.09,.178,.147,.096,0x878886)
 beam(panel,[.051,.567,.087],[.051,.012,.087],.017,0x66665e)
 gardenFringe(p,[88.847,200.037],[89.752,200.158],.147,.182,86,[0x68682e,0x819447,0x849347],()=>.006)
 const path=[[83.456,210.769],[88.198,210.966],[93.643,211.489],[97.592,211.231],[100.952,210.734],[107.869,210.176]]
 for(let j=1;j<path.length;j++){
  const [a,b]=path[j-1],[u,t]=path[j]
  pathSlope(p,a,b,u,t,1.54,.031,'road',0xb5a59e,2)
  walkStrips.push([axis(p,a,b),axis(p,u,t),1.54])
 }
 onSite(p,90.399,205.367,(x,s)=>tree(x,s,3.492,1.02,0x7f8837,15,.582,.059))
 for(let j=0;j<3;j++){
  const u=90.411+.593*Math.cos(j*tau/3),b=205.32+.584*Math.sin(j*tau/3)
  post(p,u,.64,b,.022,1.272,0x93745d)
  beam(p,[u,.996,b],[90.404,.909,205.313],.013,0x3c4130)
 }
 for(let [x,z,w] of [[86.26,212.063,.769],[90.69,212.207,.681]])onSite(p,x,z,(x,s)=>bush(x,s,w,1.199,0x52642f))
 for(let [x,z,h,w,c,t] of [[94.026,213.074,6.269,2.068,0x8f5e2a,.202],[95.872,217.152,7.565,2.448,0x5d6d2a,.212],
  [98.96,215.386,7.783,2.862,0x506529,.255],[100.373,211.674,8.681,3.32,0x436126,.308],[103.725,220.009,7.768,2.774,0x4c6225,.329]]){
  onSite(p,x,z,(x,s)=>tree(x,s,h,w,c,24,1.147,t))
 }
 seed=save
}
