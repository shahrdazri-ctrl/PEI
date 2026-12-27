// Street View source: Hydrangeas (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=_P4tn8-E3vzqTAc5dyVUMQ&heading=202&pitch=11&fov=100
// Opposite the white corner store the long wall recedes at a shallow
// angle from Upper Hillsborough. The porch, bay and back gable follow
// the other street's axis, including the dormer over the picketed yard.
{
 const ivory=0xe4ddc9,trim=0xf0ece0,oxide=0x8e503c
 const houseFront=group(-6.534,0,-8.466,0,euston)
 walls(houseFront,6.258,9.126,6.976,ivory,.691)
 gable(houseFront,6.258,9.126,6.976,2.811,ivory,oxide)
 for(let s of [-1,1]){
  let x=1.306*s-.136
  pane(houseFront,x,5.841,.086,.776,1.511,1,trim)
  box(houseFront,x,5.086,.201,.893,.083,.162,trim)
  const side=group(s*3.134,0,-4.567,s*pi*.5,houseFront)
  for(let j of [-2.119,2.179])pane(side,j,5.432,.066,.824,1.625,1,trim)
  for(let [y,h,b] of [[3.838,.138,.238],[3.932,.121,.272],[4.026,.042,.295]])box(side,0,y,.091,9.232,h,b,trim)
  if(s<0){
   pane(side,1.27,2.061,.084,1.632,.81,3,trim)
   continue
  }
  const bay=cantedBay(side,1.953,3.314,1.956,.794,.402,3.421,ivory,trim,oxide,.499,1.762,2.014,trim)
  box(bay,0,2.061,.963,.066,1.751,.044,trim)
  pane(side,-2.224,2.171,.054,.837,1.663)
  drain(side,-4.41,6.889)
 }
 box(houseFront,0,6.986,.101,6.58,.193,.205,trim)
 box(houseFront,0,7.106,.171,6.716,.071,.255,trim)
 pane(houseFront,.121,8.218,.085,.593,1.338)
 box(houseFront,3.172,5.984,-7.777,.124,.185,.164,0x625649)
 const rear=group(0,0,-9.126,pi,houseFront)
 pane(rear,-.012,7.851,.053,.555,1.077)
 for(let [x,y,w,h] of [[-1.841,5.251,.827,1.432],[1.756,5.423,.925,.627],[-1.438,2.216,.761,1.171]])pane(rear,x,y,.084,w,h)
 for(let x of [-1.712,-1.034,-.355])box(rear,x,4.749,.119,.495,.031,.171,0x927d68)
 chimneypot(houseFront,-.329,9.651,-6.327,.399,1.33,0x844639)
 // Projecting enclosed sunroom under a second lower hipped porch roof.
 const veranda=group(-1.24,0,1.694,0,houseFront)
 box(veranda,0,.453,-.836,3.651,.905,1.768,ivory,'side')
 box(veranda,-1.258,2.518,-.847,1.157,3.236,1.751,ivory,'side')
 box(veranda,1.243,2.447,-.829,1.197,3.348,1.746,ivory,'side')
 box(veranda,0,2.345,-.378,1.486,3.514,.133,ivory,'side')
 const screen=(q,x,y,z,w)=>{
  box(q,x,y,z,w+.158,1.845,.115,trim)
  box(q,x,y,z+.072,w,1.676,.078,0x505954,'glass')
  box(q,x,y+.618,z+.114,w-.02,.351,.032,0x838881,'glass')
  for(let j of [-1,1])box(q,x+w*j/6,y,z+.141,.026,1.683,.028,trim)
  for(let b of [.49,-.103])box(q,x,y+b,z+.143,w,.041,.025,trim)
  box(q,x,y-.957,z+.072,w+.197,.077,.161,trim)
 }
 for(let s of [-1,1]){
  screen(veranda,s*1.207,2.821,.063,.966)
  screen(group(s*1.824,0,-.833,s*pi*.5,veranda),0,2.82,.051,1.279)
 }
 box(veranda,0,2.028,-.248,1.172,2.338,.114,trim)
 box(veranda,0,2.232,-.174,.781,1.698,.069,0x424843,'glass')
 box(veranda,0,2.161,-.119,.805,.043,.022,trim)
 box(veranda,0,3.513,-.144,.844,.272,.058,0x606362,'glass')
 post(veranda,-.438,1.962,-.088,.021,.248,0x927b5a)
 for(let j=0;j<3;j++)decal(veranda,-.644,2.608-j*.128,.021,.106,.141,'209'[j],'#e4dfd2','#65573e')
 box(veranda,0,.852,.004,1.144,.169,.469,0xddd2c2)
 for(let j=0;j<4;j++)box(veranda,0,.391-.082*j,.333+.263*j,1.169,.659-.164*j,.268,0x917963,'wood')
 hip(group(0,0,.081,0,veranda),3.739,1.801,3.931,.368,oxide)
 let porch=group(1.811,0,.02,0,houseFront)
 for(let x of [-.647,.571]){
  pane(porch,x,2.158,.086,.937,1.604)
  for(let i of [-1,1])box(porch,x+i*.162,2.171,.223,.036,1.588,.061,trim)
 }
 box(porch,-.154,.531,.656,2.734,.802,1.403,0xaaa18d)
 hip(group(0,0,1.327,0,porch),2.942,1.576,3.732,.413,oxide)
 for(let x of [-1.174,.233,1.241])box(porch,x,2.317,1.269,.123,2.854,.116,trim)
 const wing=group(-12.494,0,-12.324,0,euston)
 house(wing,5.682,5.661,4.723,2.039,ivory,true,oxide,.282)
 for(let x of [-1.291,.952])pane(wing,x,2.529,.076,.802,1.314)
 const dormer=group(-.246,4.489,-.584,0,wing)
 walls(dormer,1.168,1.762,1.491,ivory,.104)
 gable(dormer,1.321,1.716,1.441,.876,ivory,oxide)
 pane(dormer,0,.842,.057,.454,.817,1,trim,true)
 box(dormer,0,1.402,.104,1.249,.096,.169,trim)
 let banner=group(-.138,4.602,-.259,1.321,wing)
 banner.rotation.z=-1.333
 mapleFlag(banner,.753,.466)
 beam(wing,[-.251,4.661,.091],[-.147,5.121,.3],.012,iron)
 gardenPickets(euston,-18.394,-6.526,-9.642,-6.537,1.168,0xad794a,.2)
 gardenPickets(euston,-18.354,-6.584,-18.331,-15.496,1.112,0xa46b43,.193)
 plant(euston,-16.569,-8.869,5.533,15.057,0x385f29)
 for(let j=0;j<8;j++)plant(euston,-15.213+.773*j,-10.813,.649,1.771,pick([0x445828,0x688233,0x3a5a23]))
 for(let j=0;j<7;j++){
  let x=-5.987+j*.524
  plant(euston,x,-6.713,.715,range(1.341,1.842),pick([0x3b5727,0x4f6525,0x506a2c]))
 }
 for(let j=0;j<5;j++)plant(euston,-2.824,-8.175-j*.819,.711,range(1.067,1.643),0x536b28)
 // In the close view the hydrangeas almost conceal the octagonal bay.
 for(let j=0;j<3;j++){
  let x=-374.172+j*1.348
  hydrangea(p,x,3.021-j*.201,2.818-j*.184,1.334,0x4d6929,[0xb33342,0xd14b59,0xb93e56,0xdd9293,0xbe5268])
 }
 for(let j=0;j<12;j++)fountainGrass(p,-377.543+j*.624,3.442-j*.043,range(.496,.833),.693,undefined,112)
 permitSign(p,-369.875,3.735,.044)
 apronLot(p,-370.012,-365.743,-8.416,5.41,0x96816d,'road')
 container(p,-365.898,.488,0x456433)
 container(p,-366.041,-.373,0x303539)
 clippedHedge(p,-370.434,-8.346,-365.537,-8.271,2.382,.941,0x3f5021)
 clippedHedge(p,-365.331,-6.419,-365.017,2.918,1.831,.926,0x4f702a)
 grove(p,[[-367.604,-11.576,9.892,3.65,0x4c612d],[-369.173,-7.216,7.484,2.834,0x62432e]])
 shade(houseFront,0,-.273,12.097,7.468)
}
