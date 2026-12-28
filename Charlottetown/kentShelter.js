// Street View source: Holland College welcome board (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=d3GnhR-NRmyk_BFVfcyzVw&heading=118&pitch=3&fov=89.03
// The two timber feet are staggered. A diagonal brace projects back
// from each one, away from the pavement and into the lawn.
{
 const p=euston,frame=0x343538,timber=0x826448
 const q=group(170.311,0,259.922,-2.239,p)
 for(let s of [-1,1]){
  const x=.973*s
  beam(q,[x,0,-.223],[x,2.702,-.061],.057,timber)
  beam(q,[x,.027,-1.324],[x,1.396,-.139],.049,timber)
  beam(q,[x,.271,-1.012],[x,.271,.693],.045,0x695039)
  recordParcel(q,x,-.575,.107,1.386,false,2)
 }
 box(q,0,2.092,0,2.465,1.29,.079,0x987c60,'wood')
 for(let y of [1.543,2.684])box(q,0,y,-.084,2.464,.056,.053,timber)
 sign(q,0,2.092,.048,2.46,1.284,'#9c332e',(g,t)=>{
  t('HOLLAND',1.284,.098,.084,.499,'#f1e7d8')
  t('C O L L E G E',1.282,.168,.045,.454,'#e6d2bc')
  for(let i=0;i<4;i++){
   g.fillStyle='#ece2d4'
   g.fillRect(.898+.032*i,.064,.022,.121)
  }
  for(let i=0;i<339;i++){
   g.fillStyle=i%2?'#b75b4b':'#842f2a'
   g.fillRect(range(.009,2.426),range(.009,1.256),range(.003,.021),range(.003,.016))
  }
  for(let [j,s] of Array.from('WELCOME').entries()){
   g.save()
   g.translate(.262+j*.322,.583+(j%2?.062:0))
   g.rotate([-.113,.053,-.083,.118,-.083,-.121,.07][j])
   t(s,.023,.04,.54,.356,'#702e28')
   t(s,0,0,.54,.356,'#fff2da')
   g.restore()
  }
  t('TO HOLLAND COLLEGE!',1.231,1.039,.17,2.133,'#fff0dd')
 })
 recordParcel(q,0,0,2.45,.109,false,2)
 const b=group(164.063,0,266.637,pi,p)
 // Back and north panels, three roof divisions and a clear kerbside entry.
 patch(b,0,0,1.932,2.879,0xbcb1a3,'cement',.107)
 walkLot(b,-.933,.933,-1.442,1.44)
 for(let x of [-.712,.712])for(let z of [-1.182,0,1.182]){
  box(b,x,1.21,z,.057,2.292,.065,frame)
  box(b,x,.122,z,.137,.062,.141,0x5b5650)
 }
 for(let x of [-.712,0,.712]){
  box(b,x,2.363,0,.057,.079,2.504,frame)
  if(!x)box(b,0,2.701,0,.054,.044,2.568,frame)
 }
 for(let z of [-1.182,0,1.182]){
  box(b,0,2.332,z,1.632,.099,.078,frame)
  for(let s of [-1,1])beam(b,[0,2.709,z],[s*.874,2.329,z],.039,frame)
 }
 for(let s of [-1,1]){
  face(b,[[-.831,2.349,s*1.176],[0,2.696,s*1.176],[.831,2.349,s*1.176]],0xa69e8c,'tin')
  const pane=box(b,s*.442,2.509,0,.969,.026,2.579,0x959999,'glass')
  pane.rotation.z=-s*.41
  box(b,s*.869,2.313,0,.067,.119,2.571,frame)
 }
 for(let i=0;i<2;i++){
  box(b,-.712,1.217,i*1.182-.591,.015,2.153,1.107,0x55605b,'glass')
  box(b,-.688,1.465,i*1.182-.591,.024,.041,1.116,0xc2c8c4)
 }
 box(b,0,1.209,1.182,1.427,2.223,.103,frame)
 // Original drawn artwork for the sandwich panel. Small print is unresolved.
 sign(b,0,1.237,1.239,1.304,1.987,'#21312b',(g,t)=>{
  t('SUB',.191,.134,.127,.265,'#f2b440','italic bold')
  t('WAY',.438,.134,.127,.259,'#f9f6e6','italic bold')
  for(let i=0;i<12;i++){
   const r=i*pi/6
   g.fillStyle='#c39950'
   g.beginPath()
   g.moveTo(.982,.503)
   for(let a of [r,r+.098])g.lineTo(.982+.339*Math.cos(a),.503+.338*Math.sin(a))
   g.fill()
  }
  g.fillStyle='#97793b'
  g.beginPath();g.arc(.984,.506,.224,0,tau);g.fill()
  g.fillStyle='#437846'
  g.beginPath();g.arc(.953,.506,.189,0,tau);g.fill()
  t('$4',.953,.506,.238,.342,'#f0e7bf')
  for(let [i,c] of ['#c88439','#619547','#993624','#dc6551','#dfaf58','#e6bb76'].entries()){
   g.fillStyle=c
   g.beginPath();g.ellipse(.647,1.307-i*.091,.523-i*.019,i===5?.213:.082,0,0,tau);g.fill()
   if(i===1||i===3)for(let j=0;j<18;j++){
    g.beginPath();g.ellipse(.169+j*.057,1.311-i*.091+.023*Math.sin(j*9),.073,.047,j*.36,0,tau);g.fill()
   }
  }
  for(let [i,s] of ['NEW','BLT','SNACKWICH'].entries())t(s,i===2?.497:.223,1.576+.127*i,.131,i===2?.911:.319,'#ebede6')
 })
 recordParcel(b,0,1.182,1.491,.132,false,2)
 recordParcel(b,-.712,0,.076,2.38,false,2)
 for(let z of [0,-1.182])recordParcel(b,.712,z,.067,.07,false,2)
 const cabinet=group(163.919,0,270.053,0,p)
 box(cabinet,0,.191,0,.811,.33,1.647,0x766c64,'cement')
 box(cabinet,0,.946,0,.756,1.25,1.594,0xb6b2a8)
 box(cabinet,0,1.58,0,.833,.066,1.653,0x918c84)
 for(let z of [-.391,.391]){
  box(cabinet,-.392,.961,z,.042,1.146,.747,0xa8a49a)
  box(cabinet,-.418,1.037,z+.214,.035,.141,.043,iron)
  box(cabinet,-.418,1.257,z,.022,.104,.197,0xb23726)
  for(let j=0;j<6;j++)box(cabinet,-.422,.487+j*.039,z,.016,.014,.424,0x5d5b54)
 }
 recordParcel(cabinet,0,0,.856,1.666,false,2)
}
