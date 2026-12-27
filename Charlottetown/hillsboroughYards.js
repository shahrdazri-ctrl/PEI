// Street View source: Mansard at Hillsborough (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=WC4MysojP6DqlY1pM5Tccg&heading=45&pitch=9&fov=100
// The main tree divides low to the ground. Its largest limb reaches over
// the cedar dormers while the shorter pair reach across the split facade.
{
 const p=hillsborough,seed0=seed
 seed=9752245
 // INCLUDE hillsboroughMansard
 // INCLUDE hillsboroughCedar
 const x=-22.763,z=8.536
 const pt=(a,b,c)=>p.localToWorld(v(x-a,b,z+c))
 const origin=pt(0,0,0),bark=trunk(origin.x,origin.z)
 // Landmark forks keep their silhouette independent of the leaf clusters.
 const limbs=[
  [[0,-.103,0,.631],[0,.381,.057,.514],[-.034,1.594,-.03,.438],[-.033,2.694,0,.539],[.115,3.393,.115,.343],[.199,4.893,.22,.293],[.29,6.47,.434,.247],[.137,8.113,.55,.17],[.821,10.211,.628,.124],[.615,12.44,.511,.047]],
  [[.033,2.811,.064,.293],[.458,3.606,-.133,.251],[1.064,4.883,-.292,.204],[1.736,6.122,-.692,.167],[2.379,7.047,-.757,.14],[3.154,7.527,-.837,.073],[4.285,9.519,-1.643,.031]],
  [[.179,4.453,.11,.187],[1.434,5.293,-.238,.171],[2.181,5.762,-.676,.129],[3.919,6.014,-.857,.103],[5.892,6.41,-.418,.068],[7.51,6.306,-.039,.039]],
  [[-.106,2.539,.036,.241],[-.528,3.728,-.061,.207],[-.788,5.781,.167,.174],[-.703,7.516,.557,.143],[-1.381,8.227,.928,.112],[-2.829,9.386,.591,.063],[-4.278,10.093,.043,.029]],
  [[-.691,6.297,.214,.123],[-1.267,6.633,.765,.101],[-1.776,6.38,1.103,.078],[-2.845,6.61,1.195,.047],[-3.844,6.475,.854,.02]],
  [[.101,6.247,.319,.173],[-.029,6.966,1.488,.135],[.351,8.543,2.423,.117],[.217,9.593,3.73,.068],[.861,10.287,4.083,.041]],
  [[.143,5.658,.419,.174],[-.709,7.277,-1.372,.128],[-1.809,9.183,-2.047,.076],[-2.021,10.608,-3.619,.042]]
 ]
 for(let [i,line] of limbs.entries()){
  let coords=line.map(t=>pt(...t)),last=coords.at(-1)
  bark.woodPath(coords,line.map(t=>t[3]),i===0?15:10)
  for(let j=0;j<18;j++){
   const start=coords[Math.max(1,coords.length-1-(j%3))]
   let phi=j*2.4+i*1.166,reach=range(.881,2.954),dx=Math.cos(phi)*reach,dz=Math.sin(phi)*reach
   let tip=last.clone().add(v(dx,range(-.831,2.328)+(i===4?2.661:i===2?1.904:0),dz)),fork=start.clone().lerp(tip,.516)
   fork.y-=.343
   bark.woodPath([start,fork,tip],[.046,.028,.008],5)
   const tone=pick([0x455a22,0x436126,0x5f792c,0x637933,0x293f1e])
   rosette(tip.x,tip.y,tip.z,.981,.784,.977,tone,10)
   sprays.push([tip.x,tip.y,tip.z,1.104,1.041,1.127,tone])
  }
 }
 for(let i=0;i<7;i++){
  let a=i*.897,b=Math.cos(a),c=Math.sin(a)
  bark.woodPath([pt(0,.821,0),pt(b*.617,.149,c*.617),pt(b*1.292,-.103,c*.993)],[.217,.16,.038])
 }
 bark.place()
 shade(p,x,z,5.383,5.189)
 shade(p,x-2.51,z+1.657,13.172,11.896)
 // Hedges and the end fence appear between the dormers at street level.
 gardenPickets(p,-28.581,24.827,-24.111,24.942,1.659,0x967861,.147)
 plant(p,-26.888,25.989,2.823,9.862,0x576326)
 plant(p,-27.836,26.761,2.655,10.366,0x67772e)
 plant(p,-26.739,23.214,1.074,2.028,0x384a22)
 container(p,-26.498,21.959)
 container(p,-25.843,22.037,0x202227)
 // Twin community boxes stand in front of a more loosely forked tree
 // across the street. The support wires are separate from the sidewalk.
 communityPost(p,-20.911,-7.582,.037,2)
 permitSign(p,-23.483,-7.019,.019)
 for(let k of [-1,1])borderPath(p,-20.925+k*.385,-6.674,-20.993+k*.385,-7.696,.676,0xbda999)
 onSite(p,-23.084,-10.938,(u,s)=>tree(u,s,8.713,4.613,0x787433,27,1.21,.821))
 onSite(p,-34.726,-21.107,(u,s)=>tree(u,s,11.817,4.393,0x455729,32,.876,.406))
 onSite(p,-36.831,-21.063,(u,s)=>tree(u,s,14.031,3.533,0x6b7732,28,1.238,.328))
 for(let j=0;j<8;j++)plant(p,-22.978,range(-15.323,-10.317),range(.476,1.122),range(.766,1.942),pick([0x52621b,0x6a7729,0x415829]))
 for(let j=0;j<5;j++)plant(p,-32.671-j*.441,-14.974,.783,range(1.771,3.716),0x51672f)
 apronLot(p,-39.712,-26.008,-15.08,-6.662,0x99867a,'road',.0245)
 apronLot(p,-33.721,-26.121,-22.107,-14.31,0x927663,'lot',.0192)
 apronLot(p,-40.217,-34.371,-26.718,-14.289,0x867364,'road',.0232)
 gardenPickets(p,-34.171,-14.401,-32.711,-12.977,1.514,0x938370,.14)
 gardenPickets(p,-32.825,-12.943,-32.972,-20.472,1.628,0x9c886d,.137)
 gardenPickets(p,-33.039,-19.987,-27.676,-20.147,1.754,0x988874,.156)
 for(let k=0;k<6;k++)container(p,-32.328,-13.426-k*.773,k%2===0?0x425526:0x27262a)
 for(let k=0;k<4;k++)container(p,-32.311+.84*k,-19.385,k===0?0xe4ded4:k===2?0x343432:0x435633)
 park(p,-27.892,-11.838,pi*.99,0x28272a,1)
 // Two cars divided by a motorcycle and the short painted parking bars.
 const ram=park(p,-35.938,-8.522,-pi*.5+.033,0x202126,2)
 box(ram,0,1.314,-1.353,1.711,.057,.561,0x292b31,'paint')
 for(let j of [-1,1])box(ram,j*.727,1.352,-1.371,.045,.014,.538,0x47484b)
 for(let k=0;k<3;k++){
  const pack=box(ram,-.448+k*.168,1.302-k*.029,-1.934,.293,.066,.586,0xc5c5c0)
  pack.rotation.z=-.319+k*.22
 }
 box(ram,.019,1.282,-1.986,.073,.087,.592,0xe2dfdc).rotation.z=-.657
 const utilityCar=park(p,-36.89,-14.174,pi*.5+.021,0x4a525c,8)
 beam(utilityCar,[0,.278,-2.24],[0,.278,-2.795],.049,0x554031)
 post(utilityCar,0,.312,-2.804,.052,.146,0x6e503b)
 cruiser(p,-35.249,-11.686,.058,0x212226)
 for(const [x,z,u,t] of [[-39.547,-6.967,-36.658,-6.978],[-39.567,-9.981,-35.41,-10.061],[-39.633,-12.87,-34.426,-12.845],[-39.584,-15.582,-36.447,-15.527]]){
  ribbon(p,x,z,u,t,.081,0xddd7c1,'plain',.036)
 }
 for(const z of [-11.11,-12.207]){
  const notice=group(-33.079,1.227,z,-pi*.5,p)
  box(notice,0,0,0,.342,.465,.028,0xe9ede5)
  for(const [y,w,h] of [[.113,.221,.047],[.059,.268,.024],[-.033,.184,.014],[-.077,.201,.012]]){
   box(notice,0,y,.017,w,h,.008,y>0?0xb4675e:0x716d68)
  }
 }
 seed=seed0
}
