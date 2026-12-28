// Street View source: Split-level gravel drive (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=-9qmw1x5I86hUMbPp93IlA&heading=281&pitch=-9&fov=99.32
// The worn drive at the split-level house opens through the grass.
// The reverse views place the near lip two metres farther along the
// street than the initial rectangle in the Gerald frame.
{
 const save=seed
 seed=172355
 const t=.0377
 const strips=[[26.242,570.851,29.689,570.906],
  [26.114,576.641,29.339,576.765],[25.804,581.307,29.236,581.381],[25.439,584.091,29.509,583.946]]
 for(let j=1;j<strips.length;j++){
  const [x,z,a,h]=strips[j-1],[l,w,r,d]=strips[j]
  face(root,[[x,t,z],[l,t,w],[r,t,d],[a,t,h]],0xe3cdb5,'lot')
 }
 borderPath(root,22.592,578.424,26.159,577.155,.768)
 const track=[[27.775,571.021],[27.604,576.94],[27.412,580.886],[27.355,583.692]]
 for(let i=1;i<track.length;i++){
  const [x,z]=track[i-1],[a,d]=track[i]
  for(let k of [-1,1]){
   ribbon(root,x+k*.803,z,a+k*.803,d,.537,0xbbab9e,'lot',.0397)
   for(let n=0;n<68;n++){
    const s=r(),w=range(.023,.107)
    patch(root,x+s*(a-x)+k*.803+range(-.504,.518),z+s*(d-z),w,w*.612,
     pick([0x85766a,0xc6ae96,0x938175,0x777549]),'plain',.0421).rotateZ(r()*pi)
   }
  }
 }
 // The second entrance on the split level is set above a timber
 // stair facing the gravel. Keep a low border below the paired sash.
 const side=group(20.988,0,577.437,.0097)
 pane(side,-.867,.735,.026,1.346,.893,2)
 for(let i=0;i<2;i++)box(side,-.884,1.141+.24*i,.084,1.483,.124,.192,0xd5cbbf)
 const landing=group(22.643,0,576.014,.0097)
 for(let j=0;j<11;j++){
  const a=.223+j*.201,b=1.991-j*.239
  box(landing,0,a,b,1.418,.112,.313,0x887970,'wood')
  for(let s of [-1,1])box(landing,s*.687,a+.489,b,.066,1.032,.077,0x989082,'wood')
 }
 box(landing,0,2.294,-1.148,1.522,.15,1.474,0x84786d,'wood')
 for(let s of [-1,1]){
  const x=s*.706
  for(let h of [.091,1.165])beam(landing,[x,h,2.134],[x,h+2.241,-.522],.087,0x817669)
  box(landing,x,1.692,-.584,.121,3.366,.119,0x88796f,'wood')
 }
 for(let j=0;j<8;j++)box(landing,-.68+j*.194,2.831,-1.851,.073,1.095,.064,0x908778)
 box(landing,0,3.396,-1.843,1.546,.137,.119,0x948276,'wood')
 door(group(-.729,0,-1.143,pi*.5,landing),0,2.366,.012,0xb9bfbc)
 recordParcel(landing,0,.178,1.53,3.947,false)
 gardenFringe(root,[18.939,577.923],[21.673,577.992],.311,.41,221,[0x5d6b2a,0x66752d,0x7d8836])
 // Small blue shed with a dark roof, timber fence and gate behind.
 const shed=group(28.179,0,570.507,.037)
 house(shed,2.791,2.486,1.952,.548,0x617f8a,true,0x494543,.033)
 for(let x of [-1.372,1.372])box(shed,x,.955,.021,.083,1.912,.086,0xe4e0cd)
 for(const [x,z,paint] of [[27.425,571.158,0x47582f],[28.881,571.179,0x35363b]]){
  bin(x,-z,paint,.04,-.096)
  recordParcel(root,x,z,.612,.629,false,1)
 }
 for(let [x,w] of [[20.162,6.64],[29.611,3.181]]){
  const q=privacyPanels(root,x,570.56,.01,w,1.714,0x918469)
  recordParcel(q,w/2,0,w,.098,false)
 }
 for(const [x,z,yaw,w,h,tint] of [[32.788,570.525,-pi*.5,11.532,1.787,0x938b83],
  [32.759,582.036,-.004,9.097,1.772,0x938471],[17.931,591.062,.036,14.741,1.768,0xb47b43],
  [32.656,590.573,-pi*.5,12.261,1.705,0xb58151]]){
  const q=privacyPanels(root,x,z,yaw,w,h,tint)
  recordParcel(q,w/2,0,w,.119,false)
 }
 for(let j=0;j<4;j++)box(root,37.31+j*.422,2.087,581.99,.098,.151,.79,0x947f68,'wood')
 box(root,37.993,2.037,582.062,2.631,.155,.121,0xa08e78,'wood')
 for(let x of [37.026,38.939])box(root,x,1.003,581.919,.094,2.029,.125,0x79614e,'wood')
 grove(root,[[28.172,566.953,8.943,3.068,0x426123],[31.68,581.27,6.641,1.688,0x476729],
  [27.322,593.146,7.442,3.177,0x3b5625],[31.321,592.496,5.914,2.209,0x3f5e2d]])
 for(let j=0;j<54;j++){
  const x=range(29.713,32.244),z=range(572.619,581.106)
  plant(root,x,z,range(.18,.43),range(.158,.615),pick([0x777538,0x696932,0x52612a]))
 }
 gardenFringe(root,[26.218,579.491],[25.921,582.759],.133,.173,314,[0x768042,0x62682e])
 for(let x=42.123;x<51.931;x+=.775)plant(root,x,582.466,range(.654,1.214),range(.788,1.381),pick([0x6b782e,0x52602c,0x405226]))
 gardenFringe(root,[41.99,582.591],[52.353,582.964],.494,.499,616,[0x7f9637,0x506728,0x65742c])
 powerRun(root,[[6.406,584.077,10.884,null],[32.279,582.467,9.663,false]],[6.111,8.029,9.987],.498,1)
 // Yellow diamond and dark running figure, seen from the junction.
 const q=group(21.449,0,590.227,-pi/2-.041)
 post(q,0,1.167,0,.036,2.331,0x868480)
 box(q,0,2.246,0,.624,.624,.04,0x898780).rotation.z=pi/4
 sign(q,0,2.246,.024,.912,.912,'rgba(0,0,0,0)',g=>{
  g.fillStyle='#eda42c';g.strokeStyle='#30291f';g.lineWidth=.013;g.lineJoin='round'
  g.beginPath();g.moveTo(.456,.027);g.lineTo(.886,.456);g.lineTo(.456,.885);g.lineTo(.027,.456);g.closePath();g.fill();g.stroke()
  g.fillStyle='#33251d';g.beginPath();g.arc(.394,.299,.048,0,2*pi);g.fill()
  g.lineCap='round';g.lineWidth=.042
  for(let a of [[.274,.464,.423,.363,.508,.493,.643,.551],[.434,.377,.544,.333,.644,.409],[.504,.487,.435,.581,.381,.644],[.301,.686,.633,.686]]){
   g.beginPath();g.moveTo(a[0],a[1]);for(let i=2;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);g.stroke()
  }
  g.beginPath();g.arc(.265,.541,.04,0,2*pi);g.fill()
 })
 // Side lane behind the newer timber fence. The white sedan sits
 // astride the gravel shoulder. Leave a clear lane past its right side.
 face(root,[[32.994,.037,589.45],[33.359,.037,592.068],[40.326,.037,592.171],[42.213,.037,589.345]],0x9b9089,'road')
 apronLot(root,33.407,35.181,592.03,603.174,0xb89676,'lot',.0312)
 apronLot(root,35.129,40.349,592.018,603.174,0xaca39d,'road',.0356)
 park(root,34.713,598.597,.007,0xedece9,7)
 seed=save
}
