// Street View source: Cumberland street blade and stop sign (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=YiwFowq4B6j8hcjwTY73BQ&heading=3&pitch=4&fov=61.18
// Grafton at Cumberland. The stop faces the south leg. The light box
// hangs from the diagonal span, west of the painted pedestrian crossing.
{
 const p=euston,save=seed,black=0x272829
 seed=315378
 const stop=group(315.452,0,378.696,-.022,p)
 post(stop,0,1.742,0,.032,3.484,black)
 cornerStop(group(0,.271,.054,0,stop),0,0,0,true)
 recordParcel(stop,0,0,.066,.066,false,2)
 for(let [a,w,name] of [[0,1.021,'GRAFTON'],[-pi/2,1.173,'CUMBERLAND']]){
  const q=group(0,3.074,0,a,stop)
  box(q,w/2+.043,0,0,w,.211,.041,black)
  for(let s of [-1,1])sign(q,w/2+.043,0,s*.024,w-.012,.192,'#222125',(g,t)=>{
   const x=s>0?.103:w-.115
   g.fillStyle='#ddd6bd'
   g.beginPath();g.arc(x,.096,.074,0,tau);g.fill()
   g.fillStyle='#4e584c'
   g.beginPath();g.arc(x,.096,.061,0,tau);g.fill()
   t(name,w/2+s*.039,.106,.117,w-.345,'#e7e3d7','normal')
   t('ST',s>0?w-.096:.068,.071,.065,.108,'#e7e3d7')
  },s>0?0:pi)
 }
 function restriction(q,y,d){
  box(q,0,y,d,.29,.474,.022,0xa3a199)
  sign(q,0,y,d+.014,.274,.456,'#e8e6df',(g,t)=>{
   t('P',.137,.142,.172,.123,'#272727')
   g.strokeStyle='#ad2826';g.lineWidth=.021
   g.beginPath();g.arc(.137,.141,.098,0,tau);g.stroke()
   g.beginPath();g.moveTo(.072,.211);g.lineTo(.207,.07);g.stroke()
   g.fillStyle='#292929';g.fillRect(.046,.351,.179,.015)
   g.beginPath();g.moveTo(.031,.359);g.lineTo(.092,.319);g.lineTo(.092,.399);g.fill()
  })
 }
 for(let [x,z,h] of [[316.658,357.29,2.406],[317.863,376.554,2.382]]){
  post(p,x,h/2+.19,z,.03,h+.38,0x959693)
  recordParcel(p,x,z,.064,.064,false,2)
  for(let s of [-1,1]){
   const q=group(x,0,z,s*pi/2-.023,p)
   box(q,0,h,.044,.57,.747,.024,0x777a79)
   sign(q,0,h,.059,.562,.733,'#e1e0da',g=>{
    g.lineWidth=.013;g.strokeStyle='#1d2020';g.strokeRect(.015,.014,.532,.701)
    g.fillStyle='#181919';g.fillRect(.071,.644,.425,.024)
    g.beginPath();g.arc(.297,.137,.051,0,tau);g.fill()
    g.lineWidth=.054;g.lineCap='round'
    for(const line of [[[.105,.344],[.203,.262],[.286,.216],[.263,.372],[.214,.565]],
     [[.283,.216],[.37,.317],[.371,.415]],[[.26,.359],[.398,.567]]]){
     g.beginPath()
     for(const pt of line)g.lineTo(...pt)
     g.stroke()
    }
   })
   if(z<360&&s>0)restriction(q,h-.638,.043)
  }
 }
 post(p,286.871,1.332,359.126,.024,2.656,0x939795)
 restriction(group(286.871,0,359.126,.234,p),2.395,.041)
 recordParcel(p,286.871,359.126,.055,.055,false,2)

 // Timber poles, telephone loop and four overhead runs. Heights and
 // sag between attachment points are approximate.
 utility(p,295.963,374.448,10.888,true,false,-1)
 utility(p,301.353,380.104,12.415)
 utility(p,313.356,384.15,9.526)
 const arm=group(313.356,0,384.15,-pi/2,p)
 beam(arm,[0,6.583,0],[0,6.597,2.326],.031,0x838582)
 beam(arm,[0,8.831,0],[0,6.617,2.326],.011,iron)
 box(arm,0,6.523,2.318,.239,.143,.542,0x4a4945)
 box(arm,0,6.443,2.318,.211,.033,.491,0xf2e8d8,'lamp')
 luminaire(arm,0,6.356,2.318)
 for(let [x,z] of [[298.836,357.235],[295.963,374.448],[301.353,380.104],[313.356,384.15]])
  recordParcel(p,x,z,.289,.289,false,2)
 restriction(group(301.353,0,380.104,pi/2,p),1.494,.148)
 for(let [y,r] of [[5.883,.031],[6.278,.013],[7.287,.021],[9.31,.012]]){
  serviceLine(p,[295.963,y,374.448],[301.353,y+.218,380.104],.093,r)
  serviceLine(p,[301.353,y+.218,380.104],[313.356,y+.068,384.15],.292,r)
 }
 box(p,301.353,12.091,380.104,2.681,.142,.168,0x887760,'wood')
 for(let u of [-1.208,0,1.208]){
  post(p,301.353+u,12.316,380.104,.062,.356,iron)
  serviceLine(p,[298.836+u,12.291,357.235],[301.353+u,12.416,380.104],.436,.012)
 }
 const span=(t,y,sag)=>[298.836+2.517*t,y+.072*t-sag*Math.sin(pi*t),357.235+22.869*t]
 for(let [y,sag,r] of [[5.66,1.087,.031],[6.018,.318,.012],[8.386,.465,.016],[9.765,.383,.013]])
  serviceLine(p,span(0,y,sag),span(1,y,sag),sag,r)
 const light=group(300.036,5.29,368.087,pi/2-.109,p)
 box(light,0,0,0,2.295,.491,.234,0x8c8e89)
 for(let s of [-1,1]){
  post(light,s*.938,.348,0,.017,.24,iron)
  for(let z of [-.063,0,.063])box(light,s*1.154,0,z,.019,.469,.024,0xb0afa6)
  box(light,0,0,s*.121,2.26,.464,.025,0xc8c6b9)
  sign(light,0,0,s*.139,2.199,.398,'#c03e32',(g,t)=>{
   t('CROSS',.443,.205,.229,.773,'#1e2125')
   t('WALK',1.776,.205,.232,.691,'#1e2125')
   g.fillStyle='#24242b'
   for(let dir of [-1,1]){
    g.beginPath()
    for(const [u,y] of [[-.364,0],[-.177,0],[.365,.398],[.174,.398]])g.lineTo(1.12+dir*u,y)
    g.fill()
   }
  },s>0?0:pi)
  for(let i=0;i<4;i++)box(light,s*(.191+i*.231),-.25,0,.174,.015,.123,0x39312e)
 }
 seed=save
}
// The bilingual plaque has stepped corners and a curved foot.
// Reproduce the silhouette in section so the reverse is solid too.
{
 const q=group(294.706,2.266,358.568,.586,euston)
 for(let x of [-.372,.372]){
  box(q,x,-1.164,-.086,.128,2.292,.139,0xb5a18a,'wood')
  recordParcel(q,x,-.086,.133,.144,false,2)
 }
 const half=[[0,.449],[.126,.438],[.262,.412],[.473,.412],[.473,.369],[.529,.369],
  [.536,.322],[.575,.289],[.592,.128],[.592,-.091],[.576,-.217],[.539,-.239],
  [.539,-.285],[.458,-.285],[.458,-.342],[.357,-.348],[.186,-.421],[.103,-.445],[0,-.456]]
 const rim=half.concat(half.slice(1,-1).reverse().map(([x,y])=>[-x,y]))
 for(let j=0;j<rim.length;j++){
  const a=rim[j],b=rim[(j+1)%rim.length]
  face(q,[[...a,-.042],[...b,-.042],[...b,.042],[...a,.042]],0x524735)
  for(let z of [-.042,.042])face(q,[[0,0,z],[...a,z],[...b,z]],z>0?0xd5ae76:0x38302a)
 }
 sign(q,0,0,.045,1.2,.92,'rgba(0,0,0,0)',(g,t)=>{
  g.fillStyle='#241f1f'
  g.beginPath()
  for(const [x,y] of rim)g.lineTo(.6+x*.934,.46-y*.921)
  g.fill()
  const gold='#dab57f'
  t('Welcome to Historic Downtown',.6,.191,.077,.746,gold,'normal')
  t('Bienvenue au centre-ville historique de',.6,.282,.076,.91,gold,'normal')
  g.fillStyle=gold;g.font='bold .139px serif'
  g.fillText('CHARLOTTETOWN',.599,.483,.974)
  for(let y of [.376,.574])g.fillRect(.279,y,.651,.005)
  g.beginPath();g.ellipse(.6,.748,.102,.09,0,0,tau);g.fill()
  g.fillStyle='#e2ddc9';g.fillRect(.542,.69,.116,.11)
  for(let s of [-1,1]){
   g.fillStyle='#776f4a';g.fillRect(.602+s*.029,.723,.011,.056)
   g.beginPath();g.arc(.606+s*.029,.731,.023,0,tau);g.fill()
   t('❧',.6+s*.188,.751,.087,.108,gold)
  }
 })
}
