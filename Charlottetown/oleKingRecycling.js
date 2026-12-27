// Street View source: Parking sign and blue bags (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=htoOxSD3mlGxFm2gyeYpfQ&heading=282&pitch=-2&fov=70.64
// Blue bags sit in two different spots. One group is on the Chapel
// drive. The other cluster lies on the grass beside the parking sign.
{
 const p=euston,save=seed
 seed=452933
 const sack=new T.DodecahedronGeometry(1,1),knot=new T.IcosahedronGeometry(1,0)
 for(let [x,z,y,w,h,c] of [[68.734,186.427,.077,.221,.243,0x5e8dbf],[68.497,186.937,.067,.281,.112,0x538aca],
   [81.263,185.871,.123,.261,.239,0x4288c5],[81.668,185.95,.128,.267,.217,0x346eac],[81.493,185.451,.127,.219,.294,0x326eb3],[82.019,185.733,.129,.201,.206,0x4682c1]]){
  part(p,sack,x,y+h*.903,z,w,h,w*.923,c).rotation.y=range(-1.921,1.89)
  const u=x+range(-.11,.1)
  for(let s of [-1,1])part(p,knot,u+s*.027,y+h*1.928,z,.041,.06,.035,0x83b3dd).rotation.z=-s*.678
  for(let j=0;j<7;j++){
   const a=range(0,tau)
   part(p,knot,x+w*.786*Math.sin(a),y+h*1.426,z+w*.686*Math.cos(a),w*.32,h*.293,w*.33,pick([0x3979b7,0x80aac8,0x669ecd,0x5f7c9f]))
  }
 }
 const carton=group(68.523,.247,186.612,-.147,p)
 carton.rotation.x=-.327
 box(carton,0,0,0,.371,.297,.192,0x9f7951)
 box(carton,.038,.064,.098,.139,.074,.009,0xede1ca)
 const permit=group(81.072,0,185.523,-.107,p)
 post(permit,0,1.246,0,.023,2.476,0x9e9e99)
 box(permit,0,2.237,.03,.362,.544,.041,0x95999c)
 sign(permit,0,2.237,.055,.35,.52,'#faf9f3',(g,t)=>{
  g.strokeStyle='#126650';g.lineWidth=.022
  g.beginPath();g.arc(.174,.144,.111,0,tau);g.stroke()
  t('P',.175,.144,.151,.241,'#202525')
  t('2 hr',.175,.327,.073,.321,'#2a2e2f')
  t('Parking',.175,.41,.066,.321,'#2a2e2f')
  t('←     →',.175,.474,.064,.306,'#2a2e2f')
 })
 park(p,80.359,189.488,pi*.5+.015,0x68696d,1)
 seed=save
}
