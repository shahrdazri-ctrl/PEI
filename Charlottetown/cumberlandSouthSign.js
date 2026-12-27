// Street View source: Fitzroy arrow and three-way stop (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=w1Th6tb4RvEt1AmVoE11vA&heading=334&pitch=-0.5&fov=29.52
// Southwest-bound traffic on the one-way Fitzroy block has the
// arrow facing left when seen from the southern Cumberland approach.
{
 const {metal,stop,arrow,blade}=cornerFittings(p)
 const pole=metal(313.928,133.946,3.226,-.112)
 const octagon=group(0,2.288,0,.083,pole)
 octagon.scale.setScalar(.798)
 stop(octagon,0)
 const direction=group(0,2.746,0,-.161,pole)
 direction.scale.set(.821,.738,.871)
 arrow(direction,0,pi,true)
 const street=group(0,3.099,0,-.121,pole)
 street.scale.setScalar(.798)
 blade(street,0,0,'FITZROY',-1)
 blade(street,.012,-pi*.5,'CUMBERLAND')
 const plate=group(0,1.842,.05,.033,pole)
 box(plate,0,0,0,.365,.323,.018,0x85877f)
 sign(plate,0,0,.012,.356,.317,'#eeeee6',(g,t)=>{
  g.strokeStyle='#993235';g.lineWidth=.007
  g.beginPath();g.roundRect(.008,.008,.339,.3,.025);g.stroke()
  t('3',.178,.062,.072,.086,'#a32f31')
  t('WAY',.178,.153,.098,.282,'#a32f31')
  t('STOP',.178,.251,.093,.276,'#a32f31')
 })
 // Smaller corner service pole alongside the painted ring. Its
 // insulated line slopes toward the larger lamp standard at 165.
 const base=v(313.938,.009,136.336),crown=v(314.746,7.634,136.808)
 const dir=crown.clone().sub(base)
 const timber=new T.CylinderGeometry(.1,.153,dir.length(),14)
 const tr=part(p,timber,...base.clone().lerp(crown,.5).toArray(),1,1,1,0xb3a18b,'barkpole')
 tr.quaternion.setFromUnitVectors(v(0,1,0),dir.normalize())
 for(let [j,y,x] of [[.982,6.183,303.128],[.946,5.87,303.091],[.924,5.736,303.077]]){
  const a=base.clone().lerp(crown,j)
  post(p,a.x,a.y,a.z,.117,.049,0x514e4b)
  serviceLine(p,a.toArray(),[x,y,131.174],.232,.012)
 }
 const end=group(314.765,7.568,137.044,-.112,p)
 box(end,0,0,0,.171,.166,.489,0x37393b)
 for(let t of [-.174,.163])box(end,0,0,t,.185,.179,.037,0x797977)
 serviceLine(p,[314.711,7.502,136.886],[314.73,7.558,137.209],.36,.014)
}
