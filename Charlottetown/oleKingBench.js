// Street View source: Two hours by the bench (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=sGkKqMvuksPUtTUhSES7zA&heading=126&pitch=-7&fov=90.44
// At pole 18931 the roadside path has a short paved spur and a narrow
// worn pad under the slatted bench. Two guy wires stand in the verge.
{
 const p=euston,save=seed
 seed=397763
 const x=133.461,z=196.578
 powerRun(p,[[117.211,196.715,10.927,null],[x,z,10.716,true,false]],[6.548,6.746,8.129,10.163],.287,-1)
 box(p,x,6.137,z+.654,.098,.101,1.351,0x675643)
 for(let u of [1.182,.695,.574,.315])post(p,x,6.216,z+u,.043,.169,0x303335)
 for(let [u,b,y] of [[137.077,197.158,9.38],[133.856,198.435,9.229]]){
  const a=t=>[u+(x-u)*t,.036+(y-.036)*t,b+(z-b)*t]
  beam(p,a(0),a(1),.014,0x606058)
  beam(p,[u-.029,.068,b+.036],[x-.094,y-.781,z],.01,0x645e48)
  beam(p,a(.022),a(.238),.039,0xf0af3c)
  post(p,u,.078,b,.052,.129,0x645545)
 }
 beam(p,[x+.142,.091,z-.048],[x+.133,6.712,z-.058],.013,0x262427)
 decal(p,x+.005,2.552,z-.143,.142,.054,'18931','#e1d8bf','#302b26',pi)
 const permit=group(x-.109,2.218,z-.118,pi+.911,p)
 box(permit,0,0,0,.302,.477,.032,0x848583)
 sign(permit,0,0,.022,.293,.473,'#ebe9dd',(g,t)=>{
  g.strokeStyle='#15191c';g.lineWidth=.009;g.beginPath();g.roundRect(.01,.01,.273,.453,.021);g.stroke()
  t('P',.146,.152,.147,.163,'#1f232a')
  g.strokeStyle='#206e4c';g.lineWidth=.026;g.beginPath();g.arc(.146,.143,.104,0,tau);g.stroke()
  t('2 hr',.146,.311,.05,.182,'#1f2227')
  t('Parking',.146,.368,.05,.235,'#1f2227')
   g.fillStyle='#1f2227'
  for(let dir of [-1,1]){
   g.beginPath()
   for(let [a,b] of [[.118,0],[.087,-.028],[.087,-.017],[.047,-.017],[.047,.017],[.087,.017],[.087,.028]])g.lineTo(.146+dir*a,.423+b)
   g.closePath();g.fill()
  }
 })
 for(let h of [-.186,.189])post(permit,0,h,.031,.011,.032,0x565651).rotation.x=pi*.5
 const path=[[131.976,202.177],[135.2,200.973],[139.137,198.954],[142.181,197.551],[145.67,196.418]]
 for(let j=1;j<path.length;j++){
  const [a,b]=path[j-1],[u,t]=path[j]
  pathSlope(p,a,b,u,t,1.571,.028,'road',0xb6a79b,2)
  walkStrips.push([axis(p,a,b),axis(p,u,t),1.571])
 }
 pathSlope(p,139.226,198.683,139.44,195.733,1.794,.026,'road',0xbcaea5,1)
 walkStrips.push([axis(p,139.226,198.683),axis(p,139.44,195.733),1.794])
 const seat=group(135.148,.027,202.517,.221,p),metal=0x292f2b,timber=0x63452f
 apronLot(seat,-1.057,1.067,-.537,.693,0xbf9d76,'lot',.002)
 for(let j=0;j<5;j++)box(seat,0,.449,-.194+j*.097,1.898,.047,.085,0x886748)
 for(let y of [.77,.866])box(seat,0,y,-.28-.18*(y-.77),1.904,.078,.046,timber).rotation.x=-.151
 for(let u of [-.896,0,.896]){
  beam(seat,[u,.421,-.205],[u,.918,-.324],.019,metal)
  box(seat,u,.412,0,.043,.036,.484,metal)
  beam(seat,[u,.401,.209],[u,.602,.163],.025,metal)
  beam(seat,[u,.602,.163],[u,.645,.083],.024,metal)
  beam(seat,[u,.645,.083],[u,.632,-.239],.024,metal)
  for(let y of [.77,.866])post(seat,u,y,-.315-(y-.77)*.197,.012,.046,0x6a6d66).rotation.x=pi*.5
  if(u===0)continue
  for(let d of [-1,1]){
   beam(seat,[u,.413,d*.184],[u,.146,d*.186],.021,metal)
   beam(seat,[u,.146,d*.186],[u,.027,d*.266],.024,metal)
   box(seat,u,.016,d*.26,.085,.036,.125,metal)
  }
 }
 beam(seat,[-.893,.221,-.182],[.893,.221,-.182],.014,metal)
 gardenFringe(seat,[-1.046,-.354],[.982,-.395],.189,.09,84,[0x536626,0x737d3e,0x7a8838],()=>.015)
 // A thin sapling stands in front of the larger planting.
 onSite(p,138.878,212.617,(u,s)=>tree(u,s,4.472,.934,0x637039,17,.483,.12))
 part(p,new T.CylinderGeometry(1,1.042,.048,19),139.437,.017,218.116,1.856,1,3.061,0x534031)
 for(let [a,b,r,h] of [[140.286,216.731,1.665,.86],[138.941,216.517,1.931,1.18],[139.799,218.099,2.069,1.246],[138.891,219.248,1.69,.897],[139.919,220.021,1.405,1.051]]){
  clippedShrub(p,a,.031,b,r,h,r*.936,pick([0x456326,0x485321,0x6d702c]),.697)
 }
 gardenFringe(p,[138.027,216.337],[138.204,219.152],.363,.271,134,[0x565e2b,0x6d7224,0x3b5323],()=>.023)
 seed=save
}
