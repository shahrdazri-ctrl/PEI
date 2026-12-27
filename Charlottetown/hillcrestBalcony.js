// Street View source: Hillcrest balcony (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=1CPkSyfGumPSnBpyi9QuLQ&heading=335&pitch=0&fov=100
// Full-width veranda looking directly up Upper Hillsborough. Porch posts,
// wire balusters and a white swing all project well forward of the wall.
{
 const siding=0xd9d6c7,postColor=0xf0ecdd,metal=0x66615e,dark=0x535451,red=0x9c3f35
 const f=group(58.536,0,-10.979,0,p)
 const w=8.357,d=10.653
 walls(f,w,d,6.571,siding,.532)
 box(f,0,.259,-d*.5,w+.056,.517,d+.109,0x703730,'redBlock')
 hip(f,w+.047,d,6.626,2.316,0x4c4a42)
 const dormer=group(.087,0,-.317,0,f)
 box(dormer,0,7.281,-1.206,2.678,1.519,2.425,siding,'side')
 hip(dormer,2.653,2.668,8.031,.444,0x54524c)
 pane(dormer,0,7.377,.089,1.466,.842,2)
 pane(f,-1.739,2.236,.097,1.761,1.852,2)
 for(let x of [-2.321,1.474])pane(f,x,5.349,.095,.904,1.619)
 door(f,-.471,4.057,.101,0x45553c,true)
 door(f,2.684,.763,.109,red)
 box(f,2.689,1.854,.282,.705,1.746,.083,0x44383b,'glass')
 box(f,2.695,1.862,.341,.652,.056,.035,red)
 for(let x of [-.241,.211])for(let i of [-1,1])box(f,2.683+x,1.888+i*.42,.334,.022,.731,.019,0x67483c)
 box(f,1.691,1.885,.144,.386,.303,.219,0x413831)
 post(f,1.723,2.631,.307,.111,.271,0x302922)
 post(f,1.724,2.624,.309,.117,.204,0xead4a1)
 for(let sign of [-1,1]){
  let b=group(sign*w*.5,0,-d*.5,sign*pi*.5,f)
  for(let u of [-2.781,.79,3.692])pane(b,u,5.075,.096,.766,1.311)
  pane(b,-2.07,2.252,.087,1.11,1.507)
  for(let y of [0,1])box(b,0,4.013+y*.116,.075,d,.098,.078,0xe9e2cb)
  drain(f,sign*4.065,6.713)
 }
 // Tapered fascia over caps with triangular brackets.
 box(f,0,.593,1.235,7.778,.269,2.625,0x8c493d,'wood')
 box(f,0,.742,1.235,7.794,.079,2.625,0x886f59,'wood')
 box(f,0,3.761,1.166,8.123,.177,2.659,postColor)
 box(f,0,3.889,1.289,8.242,.136,2.742,dark,'roof')
 box(f,0,3.96,1.267,7.97,.074,2.539,0x817265,'wood')
 for(let x of [-3.542,-1.182,1.181,3.541]){
  let a=group(x,.752,2.315,0,f)
  box(a,0,1.51,0,.198,3.034,.192,postColor)
  for(let [h,w,d] of [[.063,.278,.126],[2.44,.245,.064],[2.719,.266,.078],[2.803,.315,.082],[2.904,.396,.131]])box(a,0,h,0,w,d,w,postColor)
  for(let j of [-1,1])for(let i=0;i<8;i++){
   const n=i*.038,h=.38-Math.sqrt(.1444-Math.pow(.38-n,2))
   box(a,(.119+n)*j,2.941-h*.5,0,.041,h+.014,.106,postColor)
  }
 }
 apartmentRail(f,0,4.011,2.316,7.176,0,metal)
 for(let s of [-1,1]){
  apartmentRail(f,s*3.583,4.019,1.2,2.251,pi*.5,metal)
  for(let x of [.472,1.784])box(f,s*x,4.592,2.319,.071,1.148,.078,0x595451)
 }
 for(let x of [-2.684,1.043]){
  let a=group(x,4.014,1.037,range(-.225,.166),f),color=x<0?0x963d37:0x353631
  for(let s of [-1,1]){
   beam(a,[s*.301,.017,.224],[s*.301,.646,-.381],.022,metal)
   beam(a,[s*.296,.017,-.323],[s*.296,.627,.22],.022,metal)
   beam(a,[s*.292,.59,.231],[s*.292,.59,-.371],.027,metal)
  }
  box(a,0,.438,0,.559,.073,.601,color)
  box(a,0,.713,-.281,.568,.564,.066,color).rotation.x=-.156
 }
 let swing=group(-.009,0,1.444,0,f)
 for(let i=-2;i<=2;i++){
  box(swing,0,1.258,i*.131,1.587,.072,.109,postColor)
  box(swing,0,1.638+i*.126,-.29-i*.028,1.615,.082,.063,postColor)
 }
 for(let s of [-1,1]){
  box(swing,s*.792,1.514,.037,.111,.098,.727,postColor)
  box(swing,s*.788,1.37,.281,.071,.341,.076,postColor)
  for(let z of [-.251,.251])beam(swing,[s*.801,1.241,z],[s*.864,3.685,-.081],.012,0x51483e)
 }
 steps(f,2.331,2.499,.759,1.456,4,.291,null,red)
 borderPath(p,60.855,-7.618,60.821,-4.702,1.133,0xcdb89f)
 apronLot(p,50.997,54.411,-20.843,-4.739,0xb49d88,'lot')
 park(p,52.666,-11.636,pi+.067,0x41454a,3)
 park(p,52.444,-17.774,-.021,0x343740,0)
 container(p,50.184,-4.722,0x526131)
 for(let x of [55.663,57.381,59.078]){
  post(p,x,.353,-5.316,.107,.694,0x564739,'wood')
  post(p,x,.437,-5.313,.113,.434,0x2b2a32)
 }
 permitSign(p,57.798,-5.186,.017)
 permitSign(p,68.339,-5.041,-.416)
 let ad=group(62.439,0,-6.227,-.313,p)
 box(ad,0,.867,0,.125,1.734,.115,white)
 box(ad,.243,1.341,0,.694,.473,.068,0xe7dbce)
 sign(ad,.251,1.339,.039,.698,.474,'#ede9de',(g,t)=>{
  g.fillStyle='#9d2c2e';g.fillRect(0,0,.698,.164)
  t('FOR SALE',.349,.084,.105,.636)
  g.fillStyle='#374778';g.fillRect(0,.383,.698,.09)
  t('REAL ESTATE',.353,.273,.074,.59,'#3d4168')
 })
 for(let x of [59.653,62.278])plant(p,x,-7.534,.889,.834,0x435b24)
 grove(p,[[63.975,-10.067,3.557,1.161,0x87513d],[65.353,-10.463,4.833,1.592,0x836631],[67.889,-7.382,2.844,1.119,0x859b42],[70.397,-11.169,8.798,2.751,0x546831],[68.446,-16.395,10.411,2.589,0x546333]])
 gardenFringe(p,[63.291,-7.791],[67.188,-8.811],.516,.497,266,[0x6d7930,0x9d6d39,0xbcb356])
}
