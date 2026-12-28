// Street View source: Upper Prince north (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=U5-OpehOIxwTqwtWhdI0Zw&heading=89&pitch=-1&fov=93.01
// Four east-side houses with different porch and roof sections.
{
 const ironwork=0x444548,cream=0xf5f2e5,ash=0xb7b7af
 const a=frontage(p,6.01,14,7.84,13.35,3.981,2.046,cream,false,0x5c636b,.246)
 gableVent(a,0,5.161,.749)
 const entry=sunPorch(a,-.213,1.818,3.093,3.615,1.343,cream,0x555b62,.469)
 door(entry,0,.698,.066,0xf4f0ed,true)
 for(let i=0;i<5;i++)box(entry,0,1.612+i*.215,.216,.703,.035,.024,0x898d89)
 steps(entry,0,.044,.697,1.391,4,.28,0x5c5858)
 borderPath(p,6.31,11.091,5.972,5.617,.814,0xa69e93)
 for(let s of [-1,1]){
  pane(entry,s*.934,1.991,.031,.413,1.67,1)
  pane(a,s*2.597,2.147,.02,1.422,1.406,2)
  let end=group(s*3.936,0,-6.775,s*pi*.5,a)
  for(let [x,w,h] of [[-3.3,.716,.571],[.191,.661,1.169],[3.327,1.015,.819]])pane(end,x,2.228,.017,w,h)
  heatPump(end,.166,.844)
  powerMeter(end,5.287,1.573,3.926)
 }
 apronLot(p,-2.978,1.267,5.372,30.776,0xccbba8,'lot',.029)
 const garage=frontage(p,-.45,30.51,5.135,6.197,2.884,1.434,0xe3ded5)
 serviceBay(garage,0,.091,.044,3.478,2.31,0xcfcfc7,0)
 privacyPanels(p,-4.618,25.767,.048,1.822,1.623,0xd6c9b8)
 privacyPanels(p,1.768,27.44,0,7.46,1.883,0xc7bfad)
 // The small blue strip alongside the path and the low row of exposed soil.
 apronLot(p,10.975,12.427,7.857,24.371,0x7ba987,'cement',.023)
 apronLot(p,12.453,13.785,7.701,24.246,0x895330,'mulch',.026)
 for(let k=0;k<6;k++)post(p,12.925,.481,8.276+k*2.222,.021,.954,0x9f9278)
 const b=frontage(p,20.915,13.4,8.012,12.733,6.791,1.951,0xc4c9cb,false,0x616268,.771)
 const sun=sunPorch(b,2.158,2.612,3.414,4.437,1.211,0xe1dfdb,0x686a6c,.81)
 for(let j=-1;j<2;j++)pane(sun,.959*j,2.838,.048,.781,1.584)
 box(sun,0,.412,.029,3.533,.775,.126,0x817a6b,'wood')
 for(let j=-12;j<=12;j++)box(sun,.136*j,.435,.099,.077,.742,.019,0xa89d8b,'wood')
 let side=group(-1.712,0,-1.303,-pi*.5,sun)
 pane(side,0,2.641,.045,1.852,1.581,2)
 door(b,-.597,1.25,.018,0x6a716a,true)
 pane(b,-2.497,2.354,.038,1.592,1.193,2)
 pane(b,-1.235,5.506,.039,.772,1.009)
 box(b,-.442,.599,1.289,1.492,1.198,2.626,0xacaa9f,'cement')
 steps(group(-1.159,0,1.967,-pi*.5,b),0,.023,1.191,1.438,6,.276,ironwork)
 for(let s of [-1,1]){
  let f=group(4.062*s,0,-6.442,s*pi*.5,b)
  for(let x of [-4.54,1.778])for(let y of [2.487,5.509])pane(f,x,y,.011,.856,1.261)
 }
 borderPath(p,23.648,11.011,24.261,5.513,.631,0xb8aa95)
 for(let j=0;j<5;j++)plant(p,23.556+j*.192,12.472,.498,.669,0x536328)
 apronLot(p,25.154,28.182,5.568,33.783,0xd1bbab,'lot',.023)
 privacyPanels(p,28.399,7.261,-pi*.5,18.629,1.816,0x989489)
 const c=frontage(p,36.485,13.647,7.466,11.862,5.764,2.727,0xf3efeb,false,0x5b6063,.407)
 const front=sunPorch(c,-1.256,2.264,3.913,3.798,1.393,0xf3f2e7,0x575e65,.564)
 door(front,0,.796,.047,cream)
 for(let s of [-1,1]){
  pane(front,1.219*s,2.247,.05,1.056,1.399)
  pane(group(s*1.97,0,-.95,s*pi*.5,front),0,2.166,.041,1.158,1.333)
  let f=group(3.757*s,0,-5.881,s*pi*.5,c)
  for(let u of [-3.918,2.531]){
   pane(f,u,2.239,.052,.763,1.323)
   pane(f,u,4.748,.037,.612,.937)
  }
  heatPump(f,.216,.872)
 }
 pane(c,.066,5.611,.08,.896,1.251,1,white,true)
 finWindow(c,2.537,2.29,1.088,1.427,0x2b3540,1,true)
 chimneypot(c,2.817,7.617,-4.701,.467,2.511)
 steps(front,0,.017,.793,1.542,4,.296,null)
 borderPath(p,37.689,10.426,37.744,5.424,1.118,0xb4ada3)
 for(let j=0;j<9;j++)plant(p,33.048+j*.318,11.395+range(-.594,.531),.607,range(1.125,2.07),0x324824)
 for(let i=0;i<6;i++)plant(p,38.872+i*.22,10.59,.573,range(1.23,1.87),0x85823e)
 apronLot(p,40.69,44.459,5.621,29.522,0xe1cdb7,'washed',.029)
 apronLot(p,40.375,44.788,4.287,6.638,0x747271,'road',.052)
 const d=frontage(p,50.957,13.088,6.708,10.819,4.509,1.964,0xd3d2c7,false,0x5d6268,.392)
 for(let x of [-1.882,-.111])finWindow(d,x,2.541,.762,1.261,0x353e4e)
 finWindow(d,-.043,4.793,1.276,1.072,0x303b48,2)
 door(d,1.914,.722,.038,0xe6dfd4)
 deck(d,1.888,2.292,.727,1.211,0x927653,true,4)
 for(let s of [-1,1]){
  const f=group(3.368*s,0,-5.391,s*pi*.5,d)
  for(let x of [-2.978,.213,3.72])pane(f,x,2.427,.047,.797,1.235)
  drain(d,s*3.27,4.483)
 }
 chimneypot(d,0,6.841,-6.512,.42,1.966)
 // The mature trees are set back slightly from the surface of the walk.
 grove(p,[[-4.324,8.495,12.24,4.647,0x696e33],[12.896,7.349,8.824,3.234,0x46532c],[29.854,8.761,10.328,3.19,0x425c28],[31.641,17.391,9.814,3.742,0x476129],[45.951,7.65,10.742,2.817,0x728138],[46.718,9.08,7.623,2.559,0x727d32],[13.321,28.815,6.917,3.107,0x636838]])
 for(let i=0;i<12;i++)plant(p,range(43.701,46.219),range(6.624,8.627),.716,range(.749,2.291),pick([0x78663a,0x924e2a,0x858348]))
}

// The west shingled gable with the blue entry. Its basement skirt sits
// above the raised bed, with a very short run of open wooden steps.
{
 const dark=0x474f55,shadeBlue=0x507995,oak=0xa18466
 const f=frontage(p,23.904,-5.833,7.152,10.411,5.323,2.706,0x59646b,false,0x656465,.736)
 box(f,0,.447,.018,7.067,.564,.091,0x292a2c,'cement')
 for(let j of [-1,1])pane(f,j*1.32,5.712,.074,.682,1.384,1,white,true)
 pane(f,.009,7.19,.066,.339,.574)
 pane(f,-1.219,2.986,.026,1.539,.952,3,white,true)
 door(f,2.036,1.113,.054,shadeBlue)
 box(f,2.046,2.669,.218,.473,.886,.029,0x31495b,'glass')
 for(let j of [-1,1])lightFixture(f,2.046+j*.739,3.102,.159)
 decal(f,2.863,2.876,.124,.428,.143,'157','#4c5559','#ffffff')
 powerMeter(f,-2.621,1.753,5.578)
 drain(f,-3.532,5.233)
 for(let k of [-1,1]){
  let end=group(k*3.591,0,-5.42,k*pi/2,f)
  pane(end,2.727,2.981,.029,.778,.468,1,white,true)
  pane(end,-2.898,2.42,.029,.849,1.776,1,white,true)
  pane(end,-2.736,.593,.069,1.124,.442,2)
  if(k<0)heatPump(end,-1.781,1.059,.044)
 }
 steps(f,2.024,.075,1.099,1.186,6,.229,null,0xbd9a75)
 chimneypot(f,-.691,8.29,-4.289,.434,1.942)
 apronLot(p,20.379,24.983,-5.832,-4.427,0x93705b,'lot',.041)
 apronLot(p,26.522,27.471,-5.832,-4.492,0x96654e,'lot',.042)
 for(let [x,w] of [[22.768,5.03],[26.928,1.2]]){
  box(p,x,.161,-4.417,w,.244,.117,0xa8896d,'wood')
  box(p,x,.295,-4.415,w+.034,.065,.141,0xb09d85,'wood')
 }
 for(let x of [20.342,27.504])box(p,x,.172,-5.062,.098,.246,1.392,oak,'wood')
 for(let x of [21.809,23.732])box(p,x,.611,-4.798,.132,1.238,.122,oak,'wood')
 for(let i=0;i<24;i++)plant(p,range(20.425,24.939),range(-5.521,-4.507),.177,range(.116,.384),0x526833)
 for(let x of [25.123,26.761]){
  post(p,x,.221,-4.629,.183,.413,dark)
  plant(p,x,-4.625,.252,.622,0x65722d)
  floweringBorder(p,[[x-.164,-4.586],[x+.158,-4.592]],.422,.238,0x465a23,[0xb44950,0xd0bb98,0xcc6975])
 }
 apronLot(p,27.551,33.279,-14.279,-3.509,0xccb9a6,'lot',.024)
 apronLot(p,33.482,42.991,-23.87,-3.494,0xcab8a7,'washed',.028)
 apronLot(p,27.426,42.714,-5.167,-3.327,0x59595a,'road',.042)
 privacyPanels(p,27.471,-12.128,.011,5.922,1.856,0xa18065)
 privacyPanels(p,33.47,-12.219,-pi*.5,6.791,1.327,0xa18e72)
 for(let u of [32.117,32.897])container(p,u,-11.217,u>32.5?0x464946:0x46593a)
 for(let j=0;j<6;j++)container(p,19.31,-6.816-j*.742,j===5?0x407680:j===4?0x465a36:0x474846)
 for(let j=0;j<3;j++)box(p,27.953+j*.113,.452,-6.373-.242*j,.166,1.109,.206,0x99816b,'wood').rotation.z=.361
 for(let x of [18.436,19.145,19.886])plant(p,x,-11.613,.675,1.57,0x737138)
 grove(p,[[34.363,-7.215,5.484,1.596,0x6b7631],[34.805,-12.113,7.641,3.247,0x54632f],[32.631,-15.71,8.488,3.283,0x4b5433],[53.091,-20.113,13.284,5.363,0x757731]])
 const whiteAllen=frontage(p,46.238,-18.339,8.674,9.068,5.389,1.762,0xf3efe5,true,0x6a6b68,.35)
 pane(whiteAllen,-.989,2.575,.011,1.484,1.442,2)
 pane(whiteAllen,3.578,2.566,.018,.647,1.432)
 for(let s of [-1,1])drain(whiteAllen,s*4.209,5.376)
 chimneypot(whiteAllen,.234,7.523,-4.591,.47,1.07)
 // Red safety mesh at the edge of the lawn by Allen.
 let safety=group(40.946,0,-17.831,.057,p)
 for(let j=0;j<=12;j++){
  let y=.872+.072*Math.sin(3.4251*j)
  post(safety,1.212*j,.5*y,.032,.027,y,dark)
  if(j===12)break
  let z=.017*Math.sin(.526*j)
  face(safety,[[1.212*j,.043,z],[1.212*j,y,z],[1.212*(j+1),.872+.072*Math.sin(3.4251*(j+1)),z],[1.212*(j+1),.049,z]],0xdc5032,'chain')
 }
}
