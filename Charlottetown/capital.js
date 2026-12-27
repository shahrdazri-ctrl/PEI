// Street View source: Capital Convenience (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=52YGScKALb28rb45aJzHvA&heading=74&pitch=5&fov=100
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
  for(let j of wall===northSide?[-1.718,1.795]:[-2.243,1.693]){
   pane(wall,j,2.342,.067,1.279,1.263,2)
   pane(wall,j-.124,4.966,.067,.684,1.144)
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
 const extension=frontage(p,5.967,23.014,8.102,11.146,5.91,1.439,0xe9e7d7,true,0x646970,.408)
 for(let q of [cap,extension])for(let o of q.children){
  if(o.userData.m==='side')o.userData.m='cedar'
 }
 const back=group(4.069,0,-5.28,pi*.5,extension)
 box(southSide,0,2.974,.018,9.584,5.101,.039,0xeeeadd,'cedar')
 pane(southSide,-.193,.314,.076,.813,.294,2)
 for(let j=0;j<4;j++){
  for(let k=0;k<(j===3?1:2);k++){
   let x=-3.459+j*.289,y=1.204-.392*k
   box(southSide,x,y,.093,.223,.278,.114,j===3?0x9e9f96:0xbdbbb1)
   beam(southSide,[x,y,.088],[-3.156,.83-.261*k,.108],.017,0x65696a)
  }
 }
 post(southSide,-3.163,2.617,.164,.023,4.275,0x696b67)
 decal(southSide,-3.492,1.716,.077,.642,.203,'CUSTOMER','#ebe4cd','#a4271e')
 decal(southSide,-3.49,1.54,.077,.642,.16,'PARKING →','#ebe4cd','#a4271e')
 box(southSide,-4.093,1.442,.064,.521,.907,.104,0x4c5678)
 for(let j of [0,1])box(southSide,-4.086,1.239+j*.41,.137,.487,.245,.047,j?0xd7c3a5:0x9eada0)
 for(let x of [-3.708,-2.027,1.78,4.448])pane(back,x,4.896,.059,1.294,1.237,2)
 for(let x of [-4.859,-1.756,1.837,4.469])pane(back,x,2.391,.059,x<0?.816:1.264,1.197,x<0?1:2)
 // The two steps differ in height, width and construction.
 let landingBlue=group(-3.726,0,.049,0,back)
 box(landingBlue,0,1.869,.081,1.152,2.476,.13,0xe6e6df)
 box(landingBlue,0,1.865,.164,.96,2.322,.049,0x38393b)
 box(landingBlue,.024,2.718,.199,.682,.371,.036,0x484848,'glass')
 box(landingBlue,.01,2.26,.2,.229,.259,.018,0xe2e1d5)
 box(landingBlue,.473,1.739,.219,.066,.309,.057,0x9f9383)
 box(landingBlue,-.174,.339,.735,1.798,.644,1.423,0xc5b8a3,'cement')
 for(let z of [.132,1.351]){
  for(let x of [-1.01,.567])post(landingBlue,x,1.116,z,.019,.931,iron)
  beam(landingBlue,[-1.011,1.589,z],[-1.022,1.582,1.403],.022,iron)
 }
 for(let j=0;j<=7;j++){
  let u=-1.039+.224*j
  post(landingBlue,u,1.108,1.386,.015,.903,iron)
  if(j%2)beam(landingBlue,[u-.221,.671,1.386],[u,1.575,1.386],.013,iron)
 }
 for(let y of [.677,1.571])beam(landingBlue,[-1.043,y,1.379],[.587,y,1.379],.025,iron)
 for(let j=0;j<3;j++)box(landingBlue,.76+j*.281,.114*(3-j),.749,.29,.228*(3-j),1.227,0xc7bcaf,'cement')
 for(let y of [.68,1.571])beam(landingBlue,[.558,y,1.37],[1.491,y-.615,1.37],.023,iron)
 for(let x of [.882,1.183,1.478])post(landingBlue,x,1.124-(x-.588)*.643,1.373,.016,.912,iron)
 const aw=group(-3.619,0,.073,0,back)
 const ultramarine=0x337aba
 box(aw,0,3.563,.432,2.903,.531,.859,ultramarine)
 box(aw,0,3.299,.459,2.943,.051,.93,0x1c496c)
 post(aw,0,3.82,.431,.427,2.896,0x458fcb).rotation.z=pi*.5
 box(aw,0,3.742,.865,2.916,.033,.037,0x2969a0)
 box(back,.481,1.877,.117,.947,2.212,.094,0xe3e1da)
 box(back,.481,1.876,.171,.816,2.106,.061,0x525967)
 for(let x of [.298,.684])for(let [y,h] of [[1.281,.708],[2.013,.571],[2.613,.331]]){
  box(back,x,y,.208,.299,h,.017,0x606573)
  box(back,x,y,.221,.247,h-.064,.019,0x515869)
 }
 post(back,.11,1.728,.236,.041,.069,0x4f4834).rotation.x=pi*.5
 gooseneck(back,1.016,3.13,.049)
 for(let j=0;j<4;j++)box(back,.487,.787-.194*j,.315+j*.269,1.076,.076,.297,0xb5ae9f,'wood')
 for(let x of [.051,.934])beam(back,[x,.716,.264],[x,.072,1.183],.046,0xa79f94)
 // Visible service coil below the eaves and the runs to the meter.
 for(let k=0;k<4;k++)part(back,new T.TorusGeometry(.229+k*.013,.012,5,15),-.135+.054*k,4.928,.167+.038*k,1,1,1,0x323335)
 box(back,-.111,5.184,.12,.259,.264,.195,0x505554)
 serviceLine(back,[-.102,5.241,.196],[-5.082,4.471,.111],.163,.017)
 let landing=group(0,0,-11.189,pi,extension)
 for(let x of [-2.093,.326])for(let y of [1.821,4.582])pane(landing,x,y,.09,1.14,1.253,2)
 door(landing,1.19,3.408,.173)
 box(landing,1.33,3.328,.791,1.75,.206,1.551,0x94765c,'wood')
 for(let j=0;j<10;j++)box(landing,.567+.166*j,3.927,1.524,.039,1.121,.041,0x9e815f,'wood')
 box(landing,1.339,4.488,1.512,1.786,.068,.066,0x977f62,'wood')
 let out=group(2.091,0,.757,pi*.5,landing)
 for(let s of [-1,1])box(out,.671*s,1.683,0,.126,3.364,.129,0x947657,'wood')
 stairKit(out)
 function stairKit(stair){
  for(let j=0;j<15;j++)box(stair,0,3.271-.216*j,.177+j*.235,1.423,.075,.244,0x9c7b5d,'wood')
  for(let k of [-1,1]){
   for(let j=0;j<15;j++)box(stair,.681*k,3.715-.216*j,.149+j*.235,.055,1.067,.064,0x9c7b5d,'wood')
   for(let y of [3.209,4.24])beam(stair,[.684*k,y,.074],[.684*k,y-3.23,3.58],.055,0x93775f)
  }
 }
 apronLot(p,11.713,13.707,11.731,35.167,0xdfd0bd,'lot',.016)
 apronLot(p,-8.868,2.542,9.362,40.347,0xdbc6b7,'lot',.021)
 grate(p,-1.03,10.864)
}
