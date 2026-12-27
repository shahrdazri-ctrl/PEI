// Street View source: Stop sign above the red mailbox (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=299oVzkirMx9Kfg01iQTIg&heading=161.5&pitch=-6&fov=28.22
// The arrow has no ONE WAY text on this side of Fitzroy. The same
// small red stop plate hangs below both Cumberland octagons.
{
 const {metal,stop,arrow,blade,threeWay}=cornerFittings(p)
 const pole=metal(305.236,111.251,3.478,-.131)
 pole.rotation.order='YXZ'
 pole.rotation.z=-.058
 pole.rotation.x=.061
 const oct=group(0,2.443,0,pi,pole)
 oct.scale.setScalar(.802)
 stop(oct,0)
 const tab=group(0,2.004,0,pi,pole)
 tab.scale.set(.876,.948,1)
 threeWay(tab,0)
 const one=group(0,2.895,0,.012,pole)
 one.scale.set(.791,.857,.71)
 arrow(one,0,pi,false)
 const street=group(0,3.231,0,0,pole)
 street.scale.setScalar(.817)
 blade(street,0,0,'FITZROY',-1)
 blade(street,.227,-pi*.56,'CUMBERLAND')
 recordParcel(pole,0,0,.089,.089,false,1)

 // West face has the slot and instructions, opposite the white tag.
 // The two winged marks are on the narrow ends of the sloping top.
 const q=group(305.132,0,110.682,-.148,p)
 const red=0xc43f3b,lip=0x8f2327,steel=0x797775,ivory=0xe8e6da
 box(q,0,.356,0,.454,.508,.541,0x645f5f)
 box(q,0,.094,0,.443,.173,.528,0x3e393a)
 box(q,0,.598,0,.473,.029,.562,lip)
 box(q,0,.981,0,.473,.756,.571,red)
 for(let s of [-1,1]){
  for(let j=-3;j<=3;j++)box(q,j*.062,.375,.273*s,.054,.443,.016,steel)
  for(let j=-4;j<=4;j++)box(q,s*.226,.375,j*.06,.016,.438,.052,steel)
  face(q,[[-.236,1.351,s*.285],[.236,1.351,s*.285],[-.236,1.533,s*.285]],red)
  const side=group(0,1.177,.29*s,s>0?0:pi,q)
  sign(side,0,0,.001,.223,.156,'rgba(0,0,0,0)',g=>{
   g.fillStyle='#e9e2d7'
   g.beginPath()
   for(let [u,w] of [[.014,.01],[.213,.079],[.14,.145],[.012,.145],[.083,.128],[.138,.128],[.149,.119],[.017,.119],[.078,.103],[.132,.103],[.145,.094],[.01,.094],[.133,.077]])g.lineTo(u,w)
   g.closePath();g.fill()
  })
  for(let i of [-1,1])post(side,i*.183,.135,.001,.005,.009,0x3b3134).rotation.x=pi/2
 }
 const lid=group(0,1.452,0,0,q)
 lid.rotation.z=-.362
 box(lid,0,0,0,.546,.027,.594,lip)
 box(lid,0,.014,0,.541,.01,.591,0xc74442)
 for(let s of [-1,1])box(lid,0,-.011,.291*s,.536,.038,.014,0xa33332)
 const save=seed
 seed=429993
 for(let i=0;i<97;i++){
  const t=range(-.162,.198),x=.249-r()**2*(.126-Math.abs(t)*.366)
  box(lid,x,.0198,t,range(.007,.045),.002,range(.003,.014),pick([0xc89c85,0xcf8072,0xd25b59]))
 }
 seed=save
 const slot=group(-.24,1.102,0,-pi*.5,q)
 box(slot,0,-.047,0,.47,.684,.018,lip)
 box(slot,0,.034,.018,.423,.071,.011,0x3f292e)
 box(slot,0,.084,.029,.442,.043,.068,0x7e2329).rotation.x=.211
 sign(slot,0,.227,.016,.4,.211,'#e1dcd0',g=>{
  g.fillStyle='#345684';g.fillRect(.013,.01,.372,.046)
  for(let j=0;j<9;j++){
   g.fillStyle=j===1?'#ba3431':'#655f56'
   g.fillRect(.022,.067+.014*j,.321-.084*(j%3),.005)
  }
 })
 sign(slot,0,-.123,.019,.349,.129,'#b63331',g=>{
  g.fillStyle='#d9cfbe'
  for(let i=0;i<6;i++)g.fillRect(.017,.013+i*.018,i%3?.199:.303,.006)
 })
 const tag=group(.238,1.111,-.091,pi*.5,q)
 sign(tag,0,0,.002,.184,.347,'rgba(0,0,0,0)',g=>{
  g.lineCap='round';g.lineJoin='round';g.strokeStyle='#e7e7dc'
  for(let i=0;i<3;i++){
   g.lineWidth=i===0?.014:.01;g.beginPath()
   g.moveTo(.041+i*.021,.018)
   g.bezierCurveTo(.16,.16,-.004,.12,.077+i*.018,.049)
   g.lineTo(.045+.025*i,.12)
   g.quadraticCurveTo(.146,.268,.039,.222)
   g.lineTo(.044+.03*i,.116)
   g.lineTo(.162,.306)
   g.lineTo(.06,.286)
   g.lineTo(.048+.02*i,.326)
   g.stroke()
  }
 })
 recordParcel(q,0,0,.49,.581,false,1)
}
