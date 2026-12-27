// Street View source: The Homes (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=7TYDNAXyprFH7_2fyJuFMQ&heading=65&pitch=5&fov=86.08
// University, looking east. Heights include the rise from the concrete walk.
// A timber shop with a retained steep gable enclosed by two shed dormers.
{
 const w=6.8,d=18.743,tan=0xe7ceae,coffee=0x936f63,black=0x33312f
 let q=group(-96.66,0,16.13,pi,p)
 box(q,0,.613,-d*.5,w,1.226,d,0x988a80,'cement')
 box(q,0,3.413,-d*.5,w,4.474,d,coffee,'side')
 box(q,0,6.571,-d*.5,w-.118,1.891,d,0x795546,'side')
 gable(q,w-.085,d,7.503,1.769,0xe4e4d9,0x535455)
 for(let a of [-1,1]){
  let flank=group(w*.5*a,0,-d*.5,pi*.5*a,q)
  for(let x of [-8.267,8.266])box(flank,x,3.134,.036,.129,4.953,.096,0x674738)
  box(flank,0,5.637,.093,d+.01,.155,.234,0xb4aa96)
  box(flank,0,5.753,.09,d+.02,.048,.219,0xe3e0d1)
  for(let x of [-6.212,-1.186,3.078,6.668]){
   pane(flank,x*a,6.594,.046,1.271,.951,2,black)
   if(x<0&&a>0){
    pane(flank,x*a,3.536,.069,x< -5?2.394:1.41,1.289,x< -5?3:2,black)
    lightFixture(flank,x*a,4.541,.08)
   }
  }
  for(let u of [2.615,7.534]){
   door(flank,a*u,1.025,.082,black,true)
   steps(flank,a*u,.131,1.048,1.203,5,.226,null)
  }
  drain(flank,-9.11*a,7.502)
  face(q,[[a*3.327,5.57,.014],[a*3.323,7.507,.014],[0,9.268,.014]],0xefece3,'side')
  box(q,1.654*a,7.435,.204,.168,5.059,.289,0xf3eee0).rotation.z=.746*a
  box(q,3.328*a,6.526,.038,.161,1.872,.144,0xf8f8ee)
  box(q,3.333*a,3.411,.077,.106,4.232,.159,0x684e43)
  box(q,a*1.567,6.343,.164,.744,1.546,.106,black)
  pane(q,a*1.567,6.347,.221,.572,1.329,1,0x323237)
 }
 face(q,[[-3.315,5.493,.093],[3.315,5.493,.093],[0,9.239,.093]],tan,'cedar')
 for(let j=0;j<9;j++)box(q,0,7.802+j*.068,.134,.466,.047,.039,0xafa391)
 for(let u of [-2.785,-1.623]){
  box(q,u,3.288,.083,.989,2.117,.116,0x312c27)
  box(q,u,3.287,.152,.843,1.996,.051,0x302f2e)
  for(let v of [2.619,3.653])for(let s of [-1,1])box(q,u+.178*s,v,.184,.289,v<3?.547:.957,.034,black)
  post(q,u+.339,3.279,.214,.046,.067,0xaa885c).rotation.x=pi/2
 }
 notice(q,-1.618,3.626,.214,.509,.842,'OPEN','#314138','#dddace')
 arcade(q,1.085,.054,3.675,2,[],{base:2.852,high:4.363,head:1.465,trim:black,tint:0x252b2d})
 for(let s of [-1,1]){
  sign(q,1.088+.889*s,3.619,.235,1.563,.602,'#548d73',(g,t)=>{
   t(s<0?'HEALTHY':'FRESH',.487,.194,.125,.797,'#f2eccc')
   t(s<0?'DRINKS':'FOOD',.491,.367,.16,.831,'#f4efdf')
   for(let k=0;k<7;k++){
    g.fillStyle=['#ddc994','#e4e4bd','#cb8e4e','#939745','#edd592','#af594d','#719541'][k]
    g.beginPath();g.arc(1.219+.136*Math.cos(2.064*k),.303+.102*Math.sin(2.063*k),.109-.008*k,0,tau);g.fill()
   }
  })
 }
 box(q,1.064,2.796,.173,3.754,.119,.302,0xb0a18b)
 // Built-up green letters, cross-shaped H, and a narrow secondary line.
 let letters=group(1.083,4.97,.127,0,q)
 for(let u of [-.517,-.246])box(letters,u,.069,0,.107,.681,.114,0xeae8dd)
 box(letters,-.382,.133,.018,.749,.069,.126,0xe5e2d5)
 box(letters,-.758,.094,.053,.062,.498,.108,0x91b144)
 box(letters,-.758,.31,.066,.358,.076,.132,0x8cb13f)
 decal(letters,.41,-.035,.084,1.139,.396,'OMES','#765b47','#a1c677')
 decal(letters,.026,-.372,.086,1.814,.171,'HEALTHY DRINKS & FOOD','#684e3e','#fbf4e7')
 const lime=0x87bc3d,oak=0xb49b75
 let stoop=group(-2.047,1.363,.191,0,q)
 box(stoop,0,.776,.646,2.865,.139,1.331,oak,'wood')
 for(let s of [-1,1]){
  let x=s*1.394
  for(let z of [.101,1.274])box(stoop,x,.826,z,.115,1.996,.113,lime)
  box(stoop,x,1.314,.676,.083,.962,1.226,lime,'wood')
  box(stoop,x,1.812,.672,.143,.107,1.373,0xd3cdab)
  beam(stoop,[x,.747,1.189],[x,.049,2.176],.084,oak)
 }
 for(let j=0;j<3;j++)box(stoop,0,.546-j*.216,1.466+.291*j,2.707,.072,.313,oak,'wood')
 notice(stoop,1.384,1.189,1.355,.689,.932,'OPEN','#d7dbad','#67833c')
 let back=group(0,0,-d,pi,q)
 door(back,.854,.348,.076,0x8c6e57,true)
 for(let x of [-2.264,2.235])pane(back,x,3.418,.044,1.365,1.192,2)
 meterRail(back,-1.324,1.698,3,5.67)
 chimneypot(q,1.213,9.09,-13.044,.418,1.588)
 // Exterior timber stair climbs to the side door in the narrow alley.
 let side=group(-3.437,0,-8.461,-pi*.5,q)
 box(side,0,4.658,.712,11.181,.24,1.391,0x886950,'wood')
 for(let u of [-5.384,-2.297,1.023,4.713]){
  box(side,u,2.821,1.286,.116,5.551,.124,0x845f41)
  beam(side,[u,3.46,1.282],[u,4.587,.137],.071,oak)
 }
 for(let h of [4.923,5.639])box(side,0,h,1.343,11.287,.114,.112,oak)
 for(let j=0;j<66;j++)box(side,-5.494+j*.168,5.254,1.347,.066,.738,.077,0x835c3f)
 steps(group(-5.574,.152,.676,-pi*.5,side),0,0,4.584,1.237,22,.233,oak,oak)
 // The grade flattens into the rear lane, then falls away at the gravel.
 function lawn(x,z){
  let rise=softstep(10.982,14.113,z)*softstep(27.514,17.716,z)
  let c=softstep(-102.865,-99.886,x)*softstep(-87.187,-89.37,x)
  return [1.429*rise*c]
 }
 gardenSurface(p,-102.865,-87.187,10.982,27.514,lawn,.221)
 let high=(x,z)=>lawn(x,z)[0]
 for(let k=0;k<6;k++){
  let x=-96.811+k*.295,z=11.47+k*.391
  let h=high(x,z)
  box(p,x,h+.054,z,.627,.109,.344,k%2?0xb99c82:0xc7ad93,'cement').rotation.set(-.466,.498,.123)
 }
 let logo=group(-89.566,high(-89.566,12.986),12.986,pi/2,p)
 for(let s of [-1,1]){
  post(logo,s*.701,1.31,0,.056,2.622,0x343536)
  let a=group(0,0,0,s>0?0:pi,logo)
  box(a,0,1.558,.043,1.642,2.418,.088,0x354553)
  coldSign(a,0,2.126,.123,1.474,1.113,'THE HOMES','#dfdcd1','#5d7b45')
  sign(a,0,1.001,.123,1.476,1.037,'#e3e6dc',(g,t)=>{
   t('HEALTHY DRINKS',.765,.338,.129,1.221,'#618449')
   t('& FOOD',.726,.527,.185,1.137,'#74865c')
   t('ENTRANCE   ›',.717,.848,.111,.889,'#373f3f')
  })
 }
 for(let [x,z,rad,h] of [[-88.825,16.791,1.611,5.968],[-100.372,16.141,.937,3.218],[-90.558,28.924,1.741,6.082]]){
  onSite(p,x,z,(u,s)=>mapleCrown(u,s,rad,h,.213,[0x5b6f38,0x3b5327,0x617231,0x849741]))
 }
 gardenFringe(p,[-88.342,14.346],[-90.935,16.726],.476,.587,476,[0x8b7444,0x83692b,0x6a4d32],high)
 gardenFringe(p,[-101.172,16.486],[-99.994,18.842],.569,.761,497,[0x52442b,0x5b6521,0x7a632a],high)
 apronLot(p,-111.174,-100.081,9.833,46.86,0xe1c7b5,'washed',.0227)
 apronLot(p,-100.296,-88.683,34.481,46.46,0xd4bdaa,'washed',.021)
 privacyPanels(p,-111.292,46.458,.027,20.721,2.277,0xaf7354)
 park(p,-106.756,42.155,.002,0x2f3338,0)
 park(p,-102.418,42.17,pi-.103,0x404249,3)
 for(let j=0;j<24;j++){
  let x=range(-110.664,-101.213),z=range(11.316,32.452),pts=[[x,z]]
  for(let i=0;i<18;i++)pts.push([x+=range(-.24,.195),z+=range(.11,.289)])
  pavedPath(p,pts,.018,0x706151,'plain',.03)
 }
 for(let k=0;k<3;k++)grove(p,[[-97.505+4.68*k,48.291,9.626+k,3.695+k*.285,[0x758037,0x4e6225,0x65732e][k]]])
}
// Brick storefront with a pronounced shingled parapet. Each shake has a
// tapered body and a projecting butt. Rows break joint across the full span.
{
 const brick=0xbd715a,w=17.89,d=25.531,h=5.81
 const f=unit(p,-120.03,17.19,w,d,h,0,0xb34c34,0x663b31,[[-1.894,1.894,4.918]],'tin')
 const plinth=0xa85745,limestone=0xc2ad9c,doorTone=0x7a4935
 for(let s of [-1,1]){
  box(f,s*5.42,3.191,.081,7.089,5.241,.191,brick,'redBlock')
  box(f,s*5.543,.891,.429,7.084,1.781,.916,plinth,'redBlock')
  box(f,s*5.549,1.831,.477,7.163,.149,1.037,limestone,'cement')
  box(f,s*8.846,3.034,-.578,.217,5.545,1.312,brick,'redBlock')
  let side=group(s*w*.5,0,-d*.5,s*pi*.5,f)
  box(side,0,.587,.056,d,1.133,.129,plinth,'redBlock')
  box(side,0,5.731,.09,d+.04,.157,.191,0xad452e)
  box(side,0,.953,.072,d,.071,.196,0x623d31)
  if(s<0){
   // Exhaust hood, conduit and vent set into the corrugated red flank.
   heatPump(side,3.094,1.722,.136)
   box(side,3.107,3.394,.102,1.024,1.119,.192,0x474343)
   box(side,3.107,3.958,.382,1.324,.112,.714,0xaaa4a1).rotation.x=.371
   for(let i=0;i<8;i++)box(side,3.112,2.989+.114*i,.218,.923,.041,.092,0xababa3)
   for(let y of [2.664,2.783])beam(side,[-7.033,y,.166],[3.28,y,.166],.024,0xd0ccc2)
   beam(side,[-7.033,2.64,.171],[-7.033,4.018,.171],.033,0xc3c5c1)
   notice(side,-8.336,3.689,.084,.936,.362,'PRIVATE','#b9524a','#eedfd6')
   box(side,9.642,1.369,.054,1.342,2.625,.113,0xae3d28)
  }else{
   box(side,10.415,1.108,.782,4.605,.127,1.544,limestone,'cement')
   box(side,9.381,.54,1.486,5.893,1.143,.211,brick,'redBlock')
   door(side,10.805,1.151,.008,0xa7462e)
   steps(group(8.134,0,.689,-pi*.5,side),0,0,1.125,1.393,6,.287,null)
  }
  for(let x of [3.872,7.027]){
   let u=s*x
   box(f,u,3.533,.182,2.832,2.103,.098,0x7c4938)
   box(f,u,3.485,.246,2.731,1.921,.087,0xbfbab1)
   for(let k=0;k<3;k++){
    box(f,u+.894*(k-1),3.476,.311,.854,1.818,.053,0x70848b,'glass')
    box(f,u+.894*(k-1),4.358,.344,.857,.037,.047,0xaaa29b)
   }
   box(f,u,2.466,.273,2.94,.071,.39,0xd2c4b4)
   for(let j=-10;j<=10;j++)box(f,u+.137*j,4.661,.142,.121,.219,.114,j%2?0xbe7059:0xaf654f)
  }
  box(f,s*1.965,3.074,-.618,.183,3.981,1.604,brick,'redBlock')
  const entry=group(s*.908,1.788,-1.213,0,f)
  box(entry,0,1.841,-.16,1.832,3.946,.28,0x784939,'wood')
  for(let j=-5;j<=5;j++)box(entry,j*.164,1.762,-.022,.149,3.526,.055,pick([0x7b4227,0x815035,0x76422d,0x744833]),'wood')
  box(entry,-.192*s,1.185,.02,1.174,2.391,.131,0x54352a)
  box(entry,-.192*s,1.141,.114,1.052,2.265,.071,doorTone,'wood')
  for(let j=-3;j<=3;j++)box(entry,-.192*s+j*.141,1.112,.162,.012,2.219,.019,0x60351e)
  post(entry,-.586*s,1.033,.237,.028,.365,0xc6a06e)
  box(entry,-.191*s,2.633,.066,.919,.279,.079,0x6b7f83,'glass')
  box(entry,-.191*s,2.821,.05,1.09,.072,.113,0x483831)
 }
 box(f,0,5.312,.043,4.084,.967,.282,brick,'redBlock')
 box(f,0,4.877,-.633,3.813,.094,1.668,0xa26844,'wood')
 box(f,0,.923,-.399,4.031,1.668,2.479,0xb5a496,'cement')
 for(let j=0;j<4;j++){
  let h=1.819-j*.232
  box(f,0,.5*h,.915+j*.283,3.981,h,.29,0xb59f8d,'cement')
  box(f,0,h,1.019+j*.286,3.999,.042,.103,0xdcc1a6,'cement')
 }
 for(let z of [.154,.977,1.83])post(f,0,2.208-z*.51,z,.033,1.051,0xa23329)
 for(let y of [2.258,2.622])beam(f,[0,y,.117],[0,y-.787,1.833],.034,0xb7412e)
 notice(f,0,3.348,-.904,.334,.526,'352','#a13934','#e4d2c5')
 // The narrower body behind the tall shop sign has a conventional low roof.
 let rafter=group(0,0,-3.177,0,f)
 gable(rafter,w,d-3.177,h,2.949,0xb45137,0x5a5e62)
 for(let a of [-1,1]){
  face(f,[[a*8.942,h,-3.192],[a*8.942,h,.347],[a*8.942,10.287,-1.421],[a*8.942,10.173,-1.665]],0x9d3d31,'tin')
  box(f,a*9.033,8.011,-.414,.194,4.891,.129,0x674b35,'wood').rotation.x=-.383
 }
 const shelf=(y)=>.561-(y-5.759)*.416
 const corner=(x,y,d)=>[x,y,shelf(y)+d]
 face(f,[corner(-9.141,5.726,0),corner(9.141,5.726,0),corner(9.141,10.279,0),corner(-9.141,10.279,0)],0x49362b,'cedar')
 for(let j=0;j<20;j++){
  const bottom=5.742+.2237*j
  for(let x=-9.131;x<9.118;){
   let u=Math.min(9.131,x+range(.183,.431)),y=bottom+range(-.053,.038),top=bottom+.256
   let a=range(.083,.142),b=range(.061,.141),t=range(-.03,.031)
   let col=pick([0xb39c84,0xa4907f,0x82776a,0xa38a74,0x988877,0x8a7570,0x78726c,0x72685d,0xa5927e,0x978976,0xb5a995])
   let p0=corner(x,y,a),p1=corner(u-.006,y+t,b)
   face(f,[p0,p1,corner(u,top,.017),corner(x,top,.026)],col,'wood')
   face(f,[p0,p1,corner(u-.006,y+t-.013,0),corner(x,y-.016,0)],0x453d31)
   x=u
  }
 }
 box(f,0,10.291,-1.294,18.226,.107,.336,0xbeb4a4)
 box(f,0,5.611,.204,18.332,.154,.623,0x7b5c49)
 box(f,-4.671,7.121,.196,.267,.467,.139,0x9b9588)
 beam(f,[-4.681,7.316,.206],[-5.014,7.233,.701],.048,0x564738)
 serviceLine(f,[-4.721,7.251,.224],[-2.123,7.363,.163],.524,.021)
 for(let k=0;k<2;k++)roofPack(f,-5.103-k,7.028-k*.331,-13.302+3.013*k,.838,.664,.873)
 // The old parking apron is almost white, cracked at slab joints and weeded.
 function transition(x,z){return .816*softstep(11.386,16.291,z)}
 for(let k=0;k<14;k++){
  let z=11.398+k*.428,u=z+.428
  face(p,[[-130.104,transition(0,z)+.049,z],[-130.104,transition(0,u)+.049,u],[-110.996,transition(0,u)+.049,u],[-110.996,transition(0,z)+.049,z]],0xf2e1ca,'cement')
 }
 for(let x of [-130.103,-111.005])for(let j=0;j<13;j++){
  let z=11.398+j*.461,u=z+.461
  face(p,[[x,.014,z],[x,.014,u],[x,transition(x,u)+.047,u],[x,transition(x,z)+.047,z]],0xb19d8e,'cement')
 }
 gardenSurface(p,-130.106,-110.996,11.383,17.581,(x,z)=>[transition(x,z)-.035],.34)
 for(let k=0;k<6;k++){
  let x=-129.653+k*3.602
  pathSlope(p,x,11.511,x-.23,16.221,.024,(u,z)=>transition(u,z)+.033,'plain',0x988171,15)
  if(k%2===0)gardenFringe(p,[x,11.618],[x-.21,16.168],.045,.064,72,[0x65682a,0x8f833d],(u,z)=>transition(u,z)+.053)
 }
 for(let k=0;k<2;k++)ribbon(p,-129.894,12.02+k*3.113,-111.114,12.12+k*3.114,.022,0x9b8e7d,'plain',transition(0,12.095+k*3.113)+.064)
}
