// Street View source: Fitzroy loading zone (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=DRyEcBTgyutilY5xygO3WQ&heading=237&pitch=-6&fov=70.48
// Three repeated white loading stencils run up to the yellow end
// bracket. The parked cars face the intersection. The orange detour
// board leans against the first pole close to the curved glass.
{
 const p=weymouth,save=seed
 seed=399657
 const curve=z=>-117.819-.017*(z-21.123)
 for(let z of [20.812,24.765,28.741]){
  const q=group(curve(z),.047,z,-.015,p)
  q.rotation.x=-pi*.5
  sign(q,0,-1.705,0,1.49,3.657,'rgba(0,0,0,0)',(g,t)=>{
   for(let j=0;j<7;j++)t('LOADING'[j],.746,.212+j*.433,.461,.366,'#d5d5ce')
   for(let i=0;i<4;i++)t('ZONE'[i],.223+i*.356,3.365,.461,.352,'#d1d1ca')
   // Break the paint into a speckled edge at the seams.
   for(let i=0;i<720;i++)g.clearRect(range(.051,1.454),range(.031,3.608),range(.007,.047),range(.005,.031))
  })
 }
 for(let [x,z] of [[-116.488,19.628],[-116.542,33.888]]){
  ribbon(p,x,z,x-2.449,z+.019,.1,0xe0c369,'plain',.046)
  ribbon(p,x-2.462,z+.506,x-2.455,z-.219,.1,0xe0c369,'plain',.0461)
 }
 seed=399658
 const detour=group(-114.679,.104,20.448,-.775,p)
 detour.rotation.x=-.153
 detour.rotation.z=.121
 post(detour,0,.875,-.059,.019,1.743,0xae5436)
 box(detour,0,.937,.018,.739,.738,.04,0x6c6a64).rotation.z=pi*.25
 sign(detour,0,.937,.041,1.071,1.071,'rgba(0,0,0,0)',(g,t)=>{
  g.translate(.535,.535);g.rotate(Math.PI*.25)
  g.fillStyle='#fb7923';g.fillRect(-.372,-.372,.744,.744)
  g.lineWidth=.014;g.strokeStyle='#2c2420';g.strokeRect(-.349,-.349,.698,.698)
  g.rotate(-Math.PI*.25);g.translate(-.535,-.535)
  t('DETOUR',.535,.586,.142,.676,'#17191b')
  g.lineWidth=.048;g.beginPath();g.moveTo(.603,.426);g.lineTo(.603,.304);g.lineTo(.407,.304);g.stroke()
  g.beginPath();g.moveTo(.369,.302);g.lineTo(.489,.204);g.lineTo(.489,.404);g.fill()
 })
 for(let x of [-.262,.262])beam(detour,[x,.027,-.157],[x*.63,.99,-.056],.018,0x554d45)
 for(let [x,z,a] of [[-114.749,19.675,-pi*.5],[-114.846,33.61,-pi*.5-.056]]){
  const q=group(x,.119,z,a,p)
  const h=z>30?2.598:2.465
  if(z>30){
   box(q,0,1.376,.114,.041,2.731,.038,0x7b554a)
   for(let j=0;j<47;j++)box(q,0,.093+j*.048,.137,.017,.019,.014,0x403733)
  }
  box(q,0,h,.155,.308,.486,.022,0x696868)
  sign(q,0,h,.171,.297,.476,'#e4e3da',(g,t)=>{
   t('P',.14,.113,.146,.101,'#141a1e')
   g.lineWidth=.02;g.strokeStyle='#ba2724'
   g.beginPath();g.arc(.138,.112,.094,0,tau);g.stroke()
   g.beginPath();g.moveTo(.075,.044);g.lineTo(.207,.178);g.stroke()
   t(z>30?'LOADING ZONE':'Loading Zone',.149,.294,.052,.267,'#252625')
   t(z>30?'←':'→',z>30?.062:.239,.388,.089,.082,'#18181a')
   g.fillStyle='#4f463f'
   for(let y of [.018,.452])g.fillRect(.139,y,.023,.022)
  })
 }
 for(let [x,z,angle,c,k] of [[-117.832,16.364,.022,0x252935,0],[-126.954,19.641,-.019,0x687682,1],
  [-117.918,36.323,-.003,0x575d65,0],[-117.922,42.48,.016,0xe9edf0,1],[-118.01,48.391,.002,0x9e242a,2]]){
  park(p,x,z,pi+angle,c,k)
 }
 seed=save
}
