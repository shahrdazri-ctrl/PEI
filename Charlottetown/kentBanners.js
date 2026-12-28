// Street View source: Prince of Wales Campus banners (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=lhKy8q9p0mlKd9aFH4RgQQ&heading=119&pitch=4&fov=30.92
// Three poles form a shallow V. The face towards Kent has the red
// WELCOME banner in the middle and the two orange campus flags outside.
// The small crest and the printed compass are drawn here at sign scale.
{
 const p=euston,save=seed
 seed=308274
 function panel(welcome){
  return (g,text)=>{
   const ink=welcome?'#f3dfce':'#442c31'
   g.fillStyle=ink
   g.fillRect(.344,.137,.31,.295)
   g.strokeStyle=welcome?'#a34956':'#df9454'
   g.lineWidth=.017
   g.beginPath()
   g.arc(.5,.312,.089,.087,pi*1.91)
   g.moveTo(.403,.175);g.lineTo(.455,.301);g.lineTo(.577,.193);g.stroke()
   text('HOLLAND',.5,.577,.159,.857,ink,'normal')
   text('C O L L E G E',.5,.721,.079,.657,ink,'normal')
   if(welcome){
    g.save()
    g.translate(.499,2.199);g.rotate(-pi/2)
    text('WELCOME',0,0,.452,2.541,ink,'normal')
    g.restore()
   }else{
    for(let [j,word] of ['PRINCE','of WALES','CAMPUS'].entries())
     text(word,.499,1.041+j*.234,.207,.951,ink,'normal')
    g.fillStyle='#a2463a'
    g.beginPath()
    g.arc(.502,2.878,1.081,0,tau);g.fill()
    g.save()
    g.translate(.502,2.792)
    g.strokeStyle='#713231'
    for(let j=0;j<16;j++){
     g.rotate(pi/8)
     g.beginPath()
     g.moveTo(-.061,.141);g.lineTo(0,j%2?.486:.904);g.lineTo(.061,.141);g.stroke()
    }
    for(let r of [.12,.24,.382,.417,.794]){
     g.beginPath();g.arc(0,0,r,0,tau);g.stroke()
    }
    g.restore()
   }
   g.fillStyle='#34323c'
   g.fillRect(0,3.522,1,.225)
   text('hollandcollege.com',.501,3.607,.079,.908,'#e8d5bc','italic')
  }
 }
 for(let [x,z,h,welcome] of [[308.85,274.284,7.83,true],[313.612,276.407,7.86,false],[304.087,276.284,7.88,false]]){
  const q=group(x,.092,z,pi-.024,p)
  post(q,0,.189,0,.249,.384,0xa19381,'cement')
  post(q,0,.442,0,.156,.146,0x665f57)
  post(q,0,h*.5+.183,0,.057,h-.42,0xb9b6a7,'sheet')
  for(let j=0;j<6;j++)post(q,0,1.021+j*1.283,0,.067,.054,0x8f897c)
  for(let y of [h-.179,h-3.947]){
   post(q,-.637,y,0,.022,1.342,iron).rotation.z=pi/2
   post(q,0,y,0,.086,.11,0x9f9584)
  }
  part(q,new T.SphereGeometry(.084,10,8),0,h,0,1,1,1,0x847c71)
  const centre=h-2.059
  box(q,-.616,centre,0,1,3.736,.015,welcome?0x964452:0xe2954f)
  sign(q,-.616,centre,.012,1,3.736,welcome?'#99424a':'#e6a058',panel(welcome))
  recordParcel(q,0,0,.487,.487,false,2)
 }
 seed=save
}
