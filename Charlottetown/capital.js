// The low, stepped shopfront at the head of Eden, with a side stair to the attic.
{
 const cap=frontage(p,5.83,14.332,11.316,9.691,5.602,2.484,0xc4c6be,true,0x777a7f,.454)
 let ridge=group(0,0,.06,0,cap)
 gable(ridge,5.371,3.44,5.402,3.907,0xc7c9c4,0x7e8089)
 for(let s of [-1,1]){
  box(ridge,s*1.337,7.344,.381,4.857,.263,.148,white).rotation.z=-s*.968
  pane(ridge,s*.574,5.69,.12,.764,1.164)
  box(ridge,s*5.582,2.911,0,.191,5.28,.216,0xd7d8c9)
 }
 // Shop windows and the triple centre doors.
 for(let u of [-3.856,3.631]){
  box(cap,u,1.823,.117,1.766,1.829,.114,0xebe5d8)
  box(cap,u,1.562,.205,1.651,1.23,.081,0x232523,'glass')
  for(let j of [-1,0,1])box(cap,u+j*.569,2.449,.196,.492,.383,.069,0x343c3d,'glass')
 }
 sign(cap,-3.857,1.562,.252,1.576,1.081,'#c2b272',(g,t)=>{
  t('SMOKE',.788,.412,.321,1.407,'#943b2e','bold')
  t('SHOP',.788,.731,.231,1.259,'#623326')
 })
 box(cap,0,1.724,.046,4.61,2.503,.126,0xedece5)
 for(let [x,c] of [[-.591,0x829287],[.694,0x363a39],[2.078,0xdbd7ce]]){
  door(cap,x,.591,.139,c,true)
  box(cap,x,2.766,.193,1.119,.144,.11,0xe4ddc8)
  if(x>0)decal(cap,x,2.822,.271,.33,.159,x<1?'376':'374','#ddd4bc','#272827')
 }
 sign(cap,-1.789,1.961,.236,1.221,1.233,'#dad2ab',(g,t)=>{
  for(let [i,a] of ['DRINKS','SNACKS','CASH BACK'].entries()){
   g.fillStyle='#e4e3d7';g.fillRect(.064,.082+i*.367,1.094,.315)
   t(a,.551,.229+i*.366,.168,.91,'#222436')
  }
 })
 const awning=group(.326,0,1.481,0,cap)
 box(awning,0,5.055,-.765,11.872,.18,1.788,0x816753)
 for(let j=-7;j<=7;j++){
  box(awning,j*.798,4.859,-.748,.066,.216,1.784,0x6f5848)
  if(j%2===0)beam(awning,[j*.797,3.882,-1.438],[j*.797,4.822,-.234],.051,wood)
 }
 box(awning,0,4.989,0,11.841,1.144,.343,0x345976)
 for(let s of [-1,1]){
  box(awning,s*5.93,4.988,-.717,.13,1.163,1.523,0x1e5477)
  post(awning,s*5.801,4.982,.104,.16,1.153,0x1d5a83)
 }
 sign(awning,0,4.991,.179,11.637,1.112,'#226699',(g,t)=>{
  g.fillStyle='#f1ebcc';g.strokeStyle='#f1ebcc';g.lineWidth=.037
  g.strokeRect(5.981,.095,5.522,.948)
  t('Capital',1.521,.584,.526,2.266,'#f4e8bf','italic 800')
  t('CONVENIENCE',4.216,.399,.286,2.846,'#efefe7')
  t('SMOKE SHOP',4.216,.75,.301,2.767,'#efefe7')
  g.beginPath();g.arc(6.603,.555,.387,0,tau);g.stroke()
  t('Hi',6.566,.56,.54,.583)
  t('HI ENGINEERING SOLUTIONS Inc.',9.162,.46,.338,4.11)
  t('374 University Ave, Charlottetown',9.168,.825,.139,3.96,'#efefe7','400')
  for(let j=0;j<46;j++){
   g.fillStyle=j%2?'#eca89a':'#ddd3c3'
   g.fillRect(Math.sin(j*26)*5.65+5.79,.033+.927*(j%2),.044+j%3*.039,.022)
  }
 })
 deck(cap,.97,3.749,.601,1.408,0xab9982,false,3)
 for(let side of [-1,1]){
  let u=.959+1.796*side
  box(cap,u,1.027,1.41,.117,.92,.113,0xedeadd)
  for(let k=0;k<5;k++)box(cap,u-.166*k*side,1.006,1.428,.045,.764,.041,0xe7e4dc)
  box(cap,u-.391*side,1.451,1.423,.861,.104,.115,white)
 }
 // Ramp returns along the whole left half of the building.
 const ramp=group(-3.317,0,.692,0,cap)
 box(ramp,0,.307,0,5.794,.158,1.184,0xb6a18b).rotation.z=.092
 for(let i=0;i<5;i++){
  let x=-2.723+i*1.36
  box(ramp,x,.666+.051*x,.571,.107,1.36+.1*x,.095,0x986e50)
 }
 for(let y of [1.269,.571])box(ramp,0,y,.571,5.635,.087,.119,0x8d6042).rotation.z=.098
 plant(cap,3.814,1.127,1.123,1.456,0x4c673d)
 for(let j of [-.644,1.144])pavedPath(cap,[[j+.341,2.029],[j+.683,3.71]],.699,0xd0b69b,'lot',.067)
 const northSide=group(-5.682,0,-4.74,-pi*.5,cap),southSide=group(5.686,0,-4.746,pi*.5,cap)
 for(let wall of [northSide,southSide]){
  for(let j of [-1.718,1.795]){
   pane(wall,j,2.038,.067,1.232,1.075,2)
   pane(wall,j,4.531,.067,.639,1.254)
  }
 }
 pane(northSide,-.178,6.695,.071,.509,.96)
 coldSign(northSide,-.029,5.549,.124,3.269,.816,'SMOKE SHOP','#222338','#ddddfb')
 let steps=group(2.427,0,.241,0,northSide)
 for(let k=0;k<17;k++)box(steps,-1.721+.213*k,.15+k*.231,.655,.241,.124,1.227,0x7a736c)
 for(let z of [.068,1.21]){
  beam(steps,[-1.841,.197,z],[1.941,4.166,z],.077,0x827765)
  beam(steps,[-1.842,1.112,z],[1.941,5.081,z],.061,0x827765)
  for(let k=0;k<18;k++)box(steps,-1.732+k*.208,.778+k*.218,z,.049,.977,.071,0x989085)
 }
 let extension=frontage(p,5.436,23.014,9.234,11.146,5.748,1.439,0xb4b6ac,true,0x646970,.408)
 let back=group(4.631,0,-5.28,pi*.5,extension)
 for(let x of [-3.591,.809,3.708])for(let y of [1.621,4.507])pane(back,x,y,.107,1.552,1.353,2)
 door(back,-1.328,.378,.069)
 box(back,-1.362,2.812,.576,3.578,.538,1.182,0x286d9b)
 deck(back,-1.328,2.93,.392,1.16)
 let landing=group(-4.987,0,-6.361,-pi*.5,extension)
 deck(landing,1.116,1.756,3.366,1.078,0x756d64,true,15)
 door(landing,1.116,3.408,0)
 apronLot(p,11.713,13.707,11.731,35.167,0xdfd0bd,'lot',.016)
 apronLot(p,-8.868,.165,9.362,40.347,0xdbc6b7,'lot',.021)
 grate(p,-1.03,10.864)
}
