// Street View source: Between the maples at 154 Cumberland (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=Y7o34TJOcc8Op1XqG-BpqA&heading=46&pitch=-6&fov=94.98
// Cumberland to the side stair and the drive between the maples.
// In pre-grade space the bank rises over the fire lane. Its crown
// carries the stay, then flattens out before the two poles at the back.
{
 const p=euston,save=seed
 seed=151034
 const bend=x=>180.324+2.894*softstep(314.946,332.105,x)-2.982*softstep(337.002,355.773,x)
 const curb=x=>188.356+.336*softstep(321.302,348.94,x)-1.328*softstep(350.36,359.75,x)
 const walk=x=>192.483+.851*softstep(314.265,319.899,x)
 function high(x,z){
  const cut=softstep(314.312,318.362,x),rear=softstep(327.002,351.407,x)
  const side=.105+.295*cut+.328*softstep(318.542,337.219,x)
  const north=side+.147*softstep(325.84,332.65,x)
  const lot=.104+.114*cut+.101*softstep(319.55,336.274,x)
  const a=lot+(north-lot)*softstep(bend(x)-1.934,bend(x)-3.608,z)
  const crown=.569*softstep(314.32,316.169,x)*(1-rear*.791)
  const grass=softstep(bend(x)+1.836,bend(x)+3.033,z)*softstep(curb(x),curb(x)-1.581,z)
  const lane=.104+.044*cut+.085*softstep(329.86,358.174,x)
  const porch=softstep(walk(x)-.37,195.96,z)*(.233+.124*cut+.142*softstep(320,324,x))
  const y=a+(lane+porch-a)*softstep(185.495,188.236,z)+grass*crown
  // Keep the gravel under the tyres level. Taper into the old lawn
  // at the cut, and under the back edge of the unmeasured hedge.
  const park=softstep(343.852,348.713,x)*softstep(181.71,179.147,z)
  return (y+(.087-y)*park)*softstep(361.84,359.152,x)*softstep(168.47,170.661,z)
 }
 function yard(x,z){
  const lane=Math.min(z-curb(x),walk(x)-z,359.584-x)
  const drive=Math.min(1.929+.476*softstep(319,334,x)-Math.abs(z-bend(x)),358.009-x)
  const pad=Math.min(x-348.814,359.512-x,z-172.231,182.775-z)
  const asphalt=softstep(-.173,.174,Math.max(lane,drive))
  return [high(x,z),softstep(-.167,.172,pad)*(1-asphalt),asphalt,.163]
 }
 gardenSurface(p,314.354,361.84,174.123,196.324,yard,.197)
 gardenSurface(p,342.812,361.84,168.47,174.123,yard,.197)
 walkLot(p,314.285,361.807,174.114,196.352)
 walkLot(p,342.956,361.727,168.538,174.126)
 // Continuous sloped apron below the canopy, with a scored joint
 // between the two lighter panels visible from the street.
 for(let i=0;i<33;i++)for(let j=0;j<12;j++){
  const point=(k,l)=>{
   const x=314.274+k*.324,z=walk(x)-.126+(196.217-walk(x))*l/12
   return [x,high(x,z)+.022,z]
  }
  const corners=[point(i,j),point(i,j+1),point(i+1,j+1),point(i+1,j)]
  face(p,corners,0xcab7a7,'lot')
  face(p,corners.map(([x,y,z])=>[x,y+.006,z]),i<17?0xd9bfaa:0x958880,'cement')
 }
 for(let i=0;i<80;i++){
  const x=314.653+i*.454,z=curb(x)-.027,u=x+.45,w=curb(u)-.027
  const a=[x,high(x,z)+.051,z],b=[u,high(u,w)+.051,w]
  beam(p,a,b,.074,i%4===0?0x9f9383:0xb1a496)
 }
 let z=191.191
 for(let i=0;i<93;i++){
  const x=314.429+i*.144,w=z+range(-.057,.071)
  beam(p,[x,high(x,z)+.012,z],[x+.144,high(x+.144,w)+.012,w],range(.007,.016),0x493f39)
  z=w
 }
 for(let j=0;j<14;j++){
  const x=319.932,u=193.427+j*.184
  beam(p,[x,high(x,u)+.029,u],[x,high(x,u+.184)+.029,u+.184],.011,0x87766a)
 }
 // The hedge closes the asphalt beyond the hatch. Leave the
 // gate side of the paired poles clear to the service lane.
 for(let i=0;i<16;i++)plant(p,360.091+range(-.646,.177),171.308+i*.868,range(.894,1.537),range(1.69,2.892),pick([0x384420,0x4b571e,0x60652c]))
 for(let i=0;i<8;i++)plant(p,352.041+range(-.57,1.036),186.777+range(-.803,.34),range(.486,.788),range(.63,1.248),0x384220)
 plant(p,355.212,185.21,5.542,12.09,0x334022)
 plant(p,348.475,172.048,4.279,12.856,0x394626)
 const hatch=park(p,356.433,175.915,pi-.223,0x252832,3)
 hatch.position.y=.097
 // Pole on the crest, yellow protected stay and paired poles beyond it.
 for(let [x,z,h] of [[320.93,186.855,8.664],[351.858,186.684,8.462],[351.891,187.051,8.927]]){
  utility(p,x,z,h)
  for(let y of [5.92,6.629,7.78])box(p,x,y,z,.391,.069,.086,iron)
 }
 const anchor=[317.966,high(317.966,186.565),186.565]
 const stay=t=>anchor.map((a,i)=>a+([320.93,8.012,186.855][i]-a)*t)
 for(let j of [-1,1]){
  const at=t=>stay(t).map((v,i)=>v+(i===2?.045*j:0))
  beam(p,at(0),at(1),.013,iron)
  beam(p,at(.151),at(.489),.028,0xffb62e)
 }
 for(let y of [5.438,5.908,6.616,7.782,8.171]){
  serviceLine(p,[313.66,y,187],[320.93,y,186.855],.138,.014)
  serviceLine(p,[320.93,y,186.855],[351.86,y+.09,186.683],y>7?.762:.376,.016)
 }
 const plate=group(313.494,2.391,187.084,-1.304,p)
 box(plate,0,0,0,.303,.425,.034,white)
 sign(plate,0,0,.023,.301,.423,'#efece5',(g,t)=>{
  t('P',.15,.107,.139,.105,'#171715')
  g.lineWidth=.016
  g.strokeStyle='#b1251e'
  g.beginPath();g.arc(.15,.107,.086,0,tau);g.stroke()
  g.beginPath();g.moveTo(.093,.043);g.lineTo(.21,.17);g.stroke()
  t('DRIVEWAY',.151,.219,.039,.256,'#171715')
 })
 for(let j=0;j<3;j++){
  const y=.358+j*.72
  serviceLine(p,[313.68,y,187.136],[313.529,y+.71,187.103],.08,.009,0xa19a88)
 }
 seed=save
}
