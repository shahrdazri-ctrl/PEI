// Street View source: Steps at 277 Kent (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=gaF74KWUsjM4V8kPWWZ1kw&heading=341&pitch=-1&fov=55.57
// Follow the falling lawns. At 275 the side path meets the ramp above
// the last four steps. A separate strip of square pavers runs to Kent.
{
 const p=euston,save=seed
 seed=275277
 walkLot(p,186.4,219.28,238.879,240.364)
 function slabs(x,z,u,t,w,n,c){
  pathSlope(p,x,z,u,t,w,.044,'cement',c,n)
  walkLot(p,Math.min(x,u)-w/2,Math.max(x,u)+w/2,Math.min(z,t)-w/2,Math.max(z,t)+w/2)
 }
 slabs(189.871,232.34,189.601,238.978,.964,9,0xc6a993)
 slabs(197.91,239.04,197.882,235.478,1.334,4,0xdecbb4)
 slabs(198.552,236.126,201.711,235.759,1.282,4,0xd7c7b4)
 for(let j=-1;j<=1;j++)slabs(202.253+j*.402,237.638,202.273+j*.402,239.076,.397,4,0x948a7f)
 for(const [x,z,s] of [[198.723,237.434,-1],[200.218,236.669,-1],[201.542,237.722,1],[201.275,234.066,1]]){
  post(p,x,.296,z,.024,.552,iron)
  box(p,x+s*.088,.565,z,.217,.039,.076,iron)
  box(p,x+s*.143,.542,z,.084,.014,.062,0xffebcb,'lamp')
 }
 slabs(213.782,234.541,213.592,237.75,1.119,5,0xbca18a)
 // Three level noses above the walk and one black rail on the west.
 for(let j=0;j<3;j++){
  const z=237.929+j*.396,y=.253-.051*j
  box(p,213.581,y-.159,z,1.222,.318,.399,0xbda78e,'cement')
  box(p,213.581,y,z+.168,1.242,.031,.057,0xd7c2a9,'cement')
 }
 for(let [z,y] of [[237.003,.975],[238.731,1.019]])post(p,213.011,y*.5,z,.026,y,iron)
 for(let y of [.474,.956])beam(p,[213.011,y,237.003],[213.011,y+.045,238.778],.025,iron)
 recordParcel(p,213.011,237.88,.053,1.801,false,2)
 for(let s of [-1,1]){
  const x=213.791+s*3.756
  gardenFringe(p,[x-.913,232.266],[x+.917,232.033],.321,1.115,323,[0xab905a,0xc1a668,0x887a45,0xdac490])
  clippedShrub(p,213.791+s*2.113,.023,233.734,1.093,.521,1.256,0x4e6325)
  gardenFringe(p,[x-.71,232.789],[x+.688,232.788],.156,.452,185,[0x5c651e,0x798a35])
 }
 // Staked street trees with flexible green ties and open crowns.
 for(let [x,z,h] of [[188.03,237.14,3.035],[205.792,237.898,3.111],[215.61,235.364,3.219]]){
  const q=group(x,0,z,0,p)
  post(q,0,.029,0,.373,.044,0x865639)
  beam(q,[0,0,0],[-.048,h,0],.025,0x80623d)
  for(let s of [-1,1]){
   const u=s*.397
   post(q,u,.835,0,.019,1.727,0x55543b)
   beam(q,[u,1.531,0],[0,1.449,.046*s],.019,0x55b889)
  }
  recordParcel(q,0,0,.821,.069,false,2)
  for(let j=0;j<23;j++){
   let a=j*2.4,t=j/23,y=h*(.473+.489*t),r=.181+.276*(1-t)
   const u=r*Math.sin(a),v=r*Math.cos(a)
   beam(q,[-.032,y,0],[u,y+.356,v],.008,0x70553b)
   for(let i=0;i<7;i++){
    const k=range(.348,1.1),b=u*k+range(-.069,.069),c=v*k+range(-.081,.081),l=y+.356*k
    face(q,[[b,l,c],[b+.031,l+.033,c+.031],[b+.04,l+.116,c-.032],[b-.028,l+.055,c-.037]],pick([0xd4bf58,0x96932e,0x626f29,0xa5a43f]))
   }
  }
 }
 // White edging follows the measured break lines of the drive.
 for(let [x,z,u,t] of [[223.39,239.011,222.94,235.62],[222.94,235.62,222.85,230.5],[222.85,230.5,222.86,224.22]]){
  pathSlope(p,x,z,u,t,.128,.039,'cement',0xe8dfce,11)
 }
 slabs(224.782,225.149,224.456,230.787,1.066,6,0xcab59d)
 slabs(224.456,230.787,225.96,232.629,1.066,3,0xcab59d)
 const marker=group(224.09,0,241.482,-.18,p)
 box(marker,0,1.881,.162,.344,.57,.037,0xd6d4c9)
 sign(marker,0,1.881,.186,.337,.558,'#efeee8',(g,t)=>{
  t('P',.168,.129,.155,.144,'#272426')
  g.strokeStyle='#bd2c25'
  g.lineWidth=.019
  g.beginPath()
  g.arc(.168,.129,.098,0,2*pi)
  g.stroke()
  g.beginPath()
  g.moveTo(.098,.059)
  g.lineTo(.238,.199)
  g.stroke()
  t('DRIVEWAY',.169,.322,.043,.288,'#373633')
 })
 post(marker,.17,1.158,.114,.034,.523,0xb9b8ac)
 box(marker,.19,1.21,.14,.086,.148,.061,0xddd9c8)
 for(let y of [.991,1.436,1.687])post(marker,0,y,0,.156,.023,0x756c5b)
 for(let dh of [0,.074])serviceLine(p,[219.649,5.169+dh,231.214],[224.158,6.093+dh,241.403],.28,.013)
 seed=save
}
