// Street View source: Summer west (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=Xl73NeL2cfsofoNPu_HOMQ&heading=334&pitch=5&fov=100
{
 const cream=0xe2c6a3,red=0xb44e41,dark=0x594f47
 let q=group(-184.689,0,-10.23,-.007,p)
 gambrel(q,6.141,11.438,4.013,3.473,cream,dark,.327,.678,.641)
 box(q,0,.361,-5.72,6.229,.672,11.507,red,'cement')
 for(let x of [-1.122,1.138])pane(q,x,5.568,.064,.833,.964)
 pane(q,.163,6.787,.03,.443,.437)
 pane(q,-1.366,2.563,.016,1.994,1.251,2)
 drape(q,-1.36,2.565,1.967,1.249,.154,0xa48e79,.481)
 meterRail(q,-2.665,1.951,2,4.309)
 drain(q,-3.019,4.179)
 const porch=sunPorch(q,1.188,2.317,3.319,3.421,.956,cream,dark,.693)
 for(let i of [-1,0,1]){
  pane(porch,i*.985,2.514,.062,.719,1.265)
  drape(porch,i*.985,2.284,.722,.761,.203,0xa58b63,.391)
 }
 for(let z of [-.612,-1.59])pane(group(-1.664,0,z,-pi/2,porch),0,2.417,0,.721,1.37)
 box(porch,0,.338,-.057,3.317,.648,.187,0x803f34)
 for(let j=-9;j<=9;j++){
  for(let s of [-1,1])box(porch,j*.166,.347,.061,.023,.779,.038,0xd08167).rotation.z=s*.723
 }
 box(porch,0,.667,.058,3.318,.092,.115,0xd5bca3)
 drain(porch,-1.717,3.462)
 let flank=group(1.679,0,-1.087,pi/2,porch)
 door(flank,0,.889,.026,0xf4f0e5,true)
 box(flank,0,.817,.717,1.591,.116,1.447,white)
 for(let s of [-1,1]){
  box(flank,s*.711,.421,1.339,.134,.833,.131,0xd7d2bf)
 }
 apartmentRail(flank,0,.875,1.407,1.563)
 apartmentRail(flank,-.699,.854,.717,1.396,pi*.5)
 steps(group(.741,0,.687,pi*.5,flank),0,0,.831,1.225,4,.268,0xf0ecdf,0xefe9d8)
 const roofside=group(2.691,0,-3.639,pi*.5,q)
 box(roofside,0,4.411,-.497,5.384,2.845,1.398,cream,'side')
 box(roofside,0,5.929,-1.208,5.734,.155,3.112,dark,'roof').rotation.x=.209
 for(let x of [-1.559,1.561])pane(roofside,x,4.913,.231,.713,1.159)
 let r=cheek(q,-1,6.141,11.433,4.014,[[1.127,2.551,.843,.78]])
 for(let z of [-3.225,-3.733,-4.241])post(r,z,.669,.518,.321,1.288,0xb8bab1)
 let step=group(4.178,0,-9.949,0,q)
 house(step,2.243,2.236,3.236,.671,cream,true,dark,.293)
 entryGlass(step,.052,.415,.043)
 steps(step,.057,.197,.437,1.327,2)
 apronLot(p,-192.74,-189.533,-22.011,-5.024,0xb1a092,'lot',.021)
 park(p,-191.177,-13.112,pi+.059,0x555356,0)
}
{
 let col=0xb29d83,dark=0x554d48
 let q=frontage(p,-196.814,-8.517,5.786,12.836,5.937,1.68,col,false,dark,.609)
 let bay=group(-1.181,0,.68,0,q)
 box(bay,0,1.887,-.348,3.348,3.172,.728,col,'side')
 gable(bay,3.412,1.181,3.493,.921,col,dark)
 for(let x of [-.962,.946])lightFixture(bay,x,3.001,.069)
 entryGlass(bay,0,.951,.022,white,0x536064)
 channelLetters(bay,.804,2.411,.086,.219,.153,'7A','#362e23')
 for(let x of [-1.264,1.162])pane(q,x,4.867,.021,.619,1.192)
 pane(q,1.342,2.443,.014,.929,1.116)
 let rail=0x978877
 box(bay,.239,.532,.778,2.278,.961,1.443,rail,'wood')
 for(let h of [-.812,.042,1.306])box(bay,h,1.391,1.446,.091,.971,.091,rail,'wood')
 apartmentRail(bay,.227,.949,1.452,2.162,0,rail)
 apartmentRail(bay,-.828,.952,.78,1.347,-pi*.5,rail)
 steps(group(1.343,0,.784,pi*.5,bay),0,0,.951,1.257,5,.227,rail,rail)
 for(let i=0;i<18;i++){
  let pt=(j,t)=>[.011+j*.039,2.012-t*(.756-.131*j/18),1.541+.022*Math.cos(j*1.4)+.043*t]
  face(bay,[pt(i,0),pt(i,1),pt(i+1,1),pt(i+1,0)],i%3===1?0x28478a:0x375699)
 }
 for(let s of [-1,1])drain(q,2.893*s,6.082)
 const flank=cheek(q,1,5.782,12.854,5.973,[[-3.387,4.594,.761,1.241],[-.519,4.498,.569,1.136],[2.209,4.674,.785,1.209],[.984,2.461,1.018,.497],[2.719,2.572,.757,.524]])
 powerMeter(flank,-5.324,2.135,5.181)
 plazaDoor(flank,4.258,.061,.211,white)
 cheek(q,-1,5.782,12.856,5.977,[[-3.332,4.621,.791,1.148],[1.963,4.577,.619,.798]])
 let rear=group(-2.288,0,-7.793,0,q)
 box(rear,-1.94,2.753,-3.449,2.655,5.509,6.898,col,'side')
 box(rear,1.324,2.753,-5.985,3.887,5.509,1.823,col,'side')
 gable(rear,6.538,6.898,5.509,1.167,col,dark)
 entryGlass(rear,-2.081,.317,.036)
 pane(rear,-.677,1.877,.022,.776,1.143)
 pane(rear,-.67,4.477,0,.781,1.106)
 lightFixture(rear,-1.419,2.366)
 steps(rear,-2.083,.176,.313,1.289,2)
 channelLetters(rear,-1.447,1.866,.091,.189,.129,'7B','#28251e')
 apronLot(p,-203.463,-200.183,-16.683,-5.19,0xbeb2a3,'washed',.023)
 for(let i=0;i<2;i++){
  container(p,-198.198,-5.649-i*.781,i===0?0x2f3337:0x3b5338)
  container(p,-203.018-i*.693,-15.528,i===0?0x39562f:0x333637)
 }
 plant(p,-193.767,-6.961,3.372,8.371,0x7f702f)
 plant(p,-193.609,-7.212,1.871,5.673,0x918744)
}
{
 const q=group(-213.867,0,-9.22,.006,p)
 gambrel(q,6.504,10.263,4.286,3.877,0xeee9df,0x4b4442,.354,.701,.984)
 pane(q,1.973,2.81,.001,.769,1.297)
 for(let x of [-.936,.947])pane(q,x,5.697,.063,.644,1.186)
 pane(q,-.061,7.158,.042,.48,.544)
 box(q,-.942,5.366,.233,.541,.387,.368,0x928d84)
 for(let i=0;i<6;i++)box(q,-.952,5.228+.051*i,.423,.464,.021,.02,0x4a4443)
 let entry=group(-.956,0,1.789,0,q)
 box(entry,0,2.419,-.898,3.529,2.964,1.803,0xeee9df,'side')
 hip(entry,3.48,1.796,3.958,.443,0x938e86)
 for(let x of [-1.113,1.107]){
  pane(entry,x,2.782,.02,.792,1.504)
  drape(entry,x,2.771,.842,1.459,.165,0x8d777d,.451)
 }
 entryGlass(entry,0,1.114,.067,0xe3e2dc,0x526476)
 box(entry,-1.056,1.668,.182,.877,.219,.213,0x262829)
 box(entry,0,.504,.612,1.711,1.011,1.116,0x9d8a73,'cement')
 apartmentRail(entry,0,.998,1.102,1.588,0,iron)
 apartmentRail(entry,-.765,.991,.561,1.124,pi/2,iron)
 steps(group(.843,0,.577,pi*.5,entry),0,0,1.022,1.144,5,.247,iron)
 borderPath(p,-213.087,-6.941,-213.4,-5.341,.608,0xc6b39a)
 const left=cheek(q,-1,6.507,10.26,4.287,[[-.717,2.76,.711,1.174]])
 meterRail(left,4.181,1.928,2,4.553)
 drain(q,3.196,4.246)
 beam(q,[3.211,.361,.121],[4.516,.068,.923],.059,white)
 let right=cheek(q,1,6.508,10.263,4.279,[[-1.811,2.772,.742,1.016],[3.25,2.881,.951,1.023]])
 box(right,-1.846,2.508,.258,.521,.326,.371,0x726c60)
 chimneypot(q,.225,7.876,-4.132,.572,1.308)
 let platform=group(3.29,0,-8.31,pi*.5,q)
 door(platform,0,.849,0)
 deck(platform,0,1.689,.82,1.34,0x95806a,true,4)
 let shed=frontage(p,-209.605,-22.96,4.043,4.209,3.016,.747,0xb9b7ac,false,0x696860)
 door(shed,1.013,.197,.023,0x9a5b41)
 pane(shed,-.745,2.056,.842,.793,.628,2)
 box(shed,-.737,2.011,.412,1.147,1.144,.832,0xb9b7ac,'side')
 apronLot(p,-209.127,-205.072,-22.751,-5.049,0xcaba9f,'washed',.0193)
 park(p,-206.777,-12.671,pi+.114,0x292824,2)
 for(let [x,z] of [[-204.491,-7.721],[-204.767,-8.367]]){
  post(p,x,.282,z,.179,.521,0x746044,'barkpole')
  post(p,x,.529,z,.171,.029,0xc4a17b)
  gardenFringe(p,[x-.259,z-.217],[x+.211,z+.132],.282,.284,72,[0xbb9152,0xccb170,0x8b7733])
 }
 for(let j=0;j<9;j++)plant(p,-218.741-r()*3.876,-6.272-j*1.042,range(.735,1.443),range(1.218,3.096),pick([0x54672c,0x897332,0x475828]))
 plant(p,-220.372,-14.778,4.341,9.748,0x7a5725)
 cycloneFence(p,-218.632,-6.886,pi*.5,14.263,1.161)
}
