// Street View source: School zone on Pond (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=LMAHpLmo0XCfKHaBkLNhiA&heading=233&pitch=-15&fov=100
// The school zone begins on Pond, before the stop and crossing.
// Each letter has breaks in the paint, as seen from the two directions.
{
 const save=seed
 seed=34405
 const p=root
 for(let [s,word,w] of [[202.822,'SCHOOL',3.467],[205.563,'ZONE',2.358]]){
  const q=group(riseX(s)+2.392,.053,-s,.213)
  q.rotation.order='YXZ'
  q.rotation.x=-pi*.5
  sign(q,0,0,0,w,1.946,'rgba(0,0,0,0)',g=>{
   const step=w/word.length
   g.fillStyle='#e3e4dc'
   for(let j=0;j<word.length;j++){
    g.save()
    g.translate((j+.5)*step,1.863)
    g.scale(step*1.182,2.64)
    g.textAlign='center';g.textBaseline='alphabetic';g.font='900 1px Arial'
    g.fillText(word[j],0,0,.824)
    g.restore()
    if('OSCZ'.includes(word[j]))g.clearRect((j+.5)*step-.018,0,.036,1.954)
    if('OSC'.includes(word[j]))for(let y of [.326,1.547])g.clearRect(j*step,y,step,.041)
    if(word[j]==='H')for(let y of [.576,1.361])g.clearRect(j*step,y,step,.031)
    for(let k=0;k<35;k++)g.clearRect(j*step+range(.016,step-.009),range(.05,1.934),range(.002,.012),range(.004,.024))
   }
  })
 }
 const pole=group(52.038,0,-208.214,-.012)
 box(pole,0,.037,0,.389,.08,.427,0xad9f8e,'cement')
 post(pole,0,1.878,0,.062,3.75,0xb0b4b5)
 post(pole,0,.122,0,.122,.071,0x8e9396)
 for(let x of [-.104,.104])for(let z of [-.104,.104])post(pole,x,.092,z,.023,.032,iron)
 // Radar, blank display and lower message strip, with the solar panel behind.
 box(pole,0,1.54,.19,.748,.909,.253,0xb5b4ab)
 sign(pole,0,1.54,.321,.734,.893,'#eeeee7',(g,txt)=>{
  g.strokeStyle='#1e2224';g.lineWidth=.014;g.strokeRect(.016,.016,.702,.861)
  txt('YOUR SPEED',.372,.098,.138,.652,'#161919')
  g.fillStyle='#212128';g.fillRect(.056,.167,.622,.522);g.fillRect(.056,.709,.622,.129)
  g.fillStyle='#2a2d30'
  for(let i=0;i<30;i++)for(let j=0;j<21;j++)g.fillRect(.079+i*.02,.194+j*.022,.009,.009)
 })
 const plate=(y,h,draw)=>{
  box(pole,0,y,.079,.639,h,.03,0x9b9b92)
  sign(pole,0,y,.101,.624,h,'#efece5',(g,txt)=>{
   g.strokeStyle='#242523';g.lineWidth=.009;g.strokeRect(.013,.013,.597,h-.026)
   draw(txt)
  })
 }
 plate(2.407,.316,txt=>{
  txt('8:00AM - 6:00PM',.31,.097,.101,.552,'#161716')
  txt('SCHOOL DAYS',.31,.23,.115,.55,'#171718')
 })
 plate(2.983,.808,txt=>{
  txt('MAXIMUM',.312,.137,.166,.563,'#161716')
  txt('30',.31,.514,.546,.538,'#101010')
 })
 const crest=group(0,3.741,.106,0,pole)
 face(crest,[[-.316,-.322,-.014],[.316,-.322,-.014],[.316,-.009,-.014],[0,.337,-.014],[-.316,-.009,-.014]],0x949588)
 sign(crest,0,0,0,.632,.671,'rgba(0,0,0,0)',g=>{
  g.lineWidth=.015;g.strokeStyle='#202522';g.fillStyle='#d3ee24'
  g.beginPath();g.moveTo(.016,.65);g.lineTo(.016,.322);g.lineTo(.316,.019);g.lineTo(.616,.322);g.lineTo(.616,.65);g.closePath();g.fill();g.stroke()
  g.fillStyle='#191c16';g.lineCap='round';g.lineWidth=.043
  for(let [x,y,d] of [[.378,.181,1],[.214,.254,.793]]){
   g.beginPath();g.arc(x,y,.041*d,0,tau);g.fill()
   for(let [a,b,c,e] of [[0,.072,.036,.235],[0,.073,-.107,.181],[0,.081,.136,.176],[.036,.235,-.04,.409],[.036,.235,.136,.409]]){
    g.beginPath();g.moveTo(x+a*d,y+b*d);g.lineTo(x+c*d,y+e*d);g.stroke()
   }
  }
 })
 const solar=group(-.161,2.538,-.464,.317,pole)
 solar.rotation.x=.322
 beam(pole,[0,2.317,0],[-.16,2.5,-.463],.033,iron)
 box(solar,0,0,0,.772,.041,.561,0xd4d0c6)
 for(let i=-3;i<=3;i++)for(let j=-2;j<=2;j++)box(solar,.104*i,.024,.103*j,.098,.015,.097,0x354155)
 // Burgundy maples on the open lawn, and the lighter tree by the accessible path.
 tree(56.092,212.496,10.845,5.947,0x403226,32,1.26,.055)
 tree(50.984,237.558,9.731,4.897,0x403025,31,1.181)
 tree(61.776,195.711,10.651,4.785,0x65642c,25,1.047)
 permitSign(p,51.778,-188.684,-1.124)
 permitSign(p,59.46,-167.8,-1.041)
 // Three blue stalls with a break at the church entrance.
 const lx=(s,d)=>riseX(s,1,-d)
 for(let [a,b] of [[160.184,166.582],[166.583,173.224],[179.121,185.714]]){
  ribbon(p,lx(a,2.267),-a,lx(b,2.267),-b,.104,0x53aeea,'plain',.052)
  if(a!==166.583)ribbon(p,lx(a,.024),-a-.485,lx(a,2.307),-a,.083,0xf0ecdc,'plain',.054)
  ribbon(p,lx(b,.024),-b-.485,lx(b,2.307),-b,.084,0xf0ecdc,'plain',.054)
 }
 const symbol=group(lx(163.526,1.122),.056,-163.526,.207)
 symbol.rotation.order='YXZ';symbol.rotation.x=-pi*.5
 sign(symbol,0,0,0,1.113,1.354,'#3b99d6',g=>{
  g.strokeStyle=g.fillStyle='#f3f3df';g.lineCap='round';g.lineWidth=.048
  g.beginPath();g.arc(.416,.276,.069,0,tau);g.fill()
  g.beginPath();g.arc(.447,.761,.264,.158,4.292);g.stroke()
  for(let [x,y,u,w] of [[.411,.377,.461,.683],[.461,.68,.744,.68],[.453,.492,.659,.492],[.744,.68,.854,.927],[.854,.927,.951,.884]]){
   g.beginPath();g.moveTo(x,y);g.lineTo(u,w);g.stroke()
  }
 })
 for(let [s,h,c,kind,subject] of [
  [141.012,.284,0xe4e6e4,0,'Silver car behind the dark crossover'],
  [150.569,.245,0x1d2025,1,'Crossover beside the church steps'],
  [170.202,.231,0x697783,0,'Blue grey sedan beside the access symbol'],
  [182.516,.204,0xb3222c,3,'Red hatchback at the separate stall']
 ])car(lx(s,1.27),s,pi+h,c,kind).userData.vehicle.subject=subject
 // The rise has lamp arms on the residential side. The wires are
 // through-runs, with low service lines splitting off to the houses.
 powerRun(pondHomes,[[-4.257,-75.957,10.739,null],[-27.387,-78.761,10.472],[-73.746,-74.032,10.461],[-100.342,-65.178,10.325],[-134.16,-52.782,10.479,true,true],[-175.46,-42.983,10.581,true],[-205.827,-38.127,10.53],[-237.284,-30.931,10.475]],[5.698,6.138,6.953,9.933],.442,-1)
 seed=save
}
