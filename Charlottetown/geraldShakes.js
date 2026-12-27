// Street View source: Gerald white shakes (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=BKVvhwyq3l-8IQ67uyzYUg&heading=21&pitch=0&fov=100
// White side-gabled wing, two dormers and small side landing (#71 block).
// Older imagery from the corner shows this same house in yellow.
{
 const snow=0xe5e7e6,asphalt=0x6f6964
 const q=frontage(p,41.732,-5.599,5.618,9.812,4.258,3.144,snow,false,asphalt,.608)
 for(let [x,w] of [[-1.431,.425],[-.693,.991],[.046,.416]])pane(q,x,2.277,.103,w,1.326,1,white)
 pane(q,.089,5.079,.106,.724,1.362)
 post(q,.112,7.563,-.992,.022,1.225,0x66676b)
 for(let y of [5.779,6.279])beam(q,[-.792,y,.268],[1.041,y-.014,.293],.032,0x918f8a)
 for(let x of [-.569,.832])post(q,x,6.083,.327,.031,1.694,0x8d8b7e)
 post(q,.906,3.765,.263,.053,4.933,0x888679)
 powerMeter(q,.764,2.116,6.379)
 door(q,1.585,.797,.113,0xb2b6b8,true)
 for(let s of [-1,1])box(q,1.585+s*.156,1.241,.286,.205,.407,.045,0xc3c3be)
 steps(q,1.586,.157,.754,1.474,4,.296,null)
 wallLantern(q,2.426,2.475,.212)
 drain(q,-2.789,4.218)
 for(let side of [-1,1]){
  let d=group(side*2.769,0,-5.599,side*pi*.5,q)
  walls(group(0,3.462,0,0,d),1.419,1.304,1.965,snow,.033)
  gable(d,1.412,2.11,5.427,.691,snow,asphalt)
  pane(d,0,4.885,.104,.756,.933)
  if(side>0){
   for(let [x,y,w] of [[.723,2.457,2.224],[-3.286,3.903,.698]])pane(d,x,y,.126,w,.366)
   box(d,2.253,3.561,.228,.457,7.155,.421,0xac6952,'redBlock')
   box(d,2.254,7.196,.231,.554,.162,.547,0xb67762)
  }else{
   pane(d,.994,2.514,.113,1.111,1.151,2)
   heatPump(d,-1.469,1.124,.121)
  }
 }
 const extension=group(-1.819,0,-8.116,0,q)
 walls(extension,5.136,5.461,4.357,snow,.413)
 gable(group(-2.568,0,-2.737,-pi*.5,extension),5.468,5.181,4.365,2.915,snow,asphalt)
 const entrance=group(-3.371,0,-7.056,0,q)
 door(entrance,-.367,.835,.171,0x52545b,true)
 box(entrance,-.382,3.094,-.094,1.743,.172,2.152,asphalt,'roof').rotation.x=.258
 for(let x of [-1.118,.348])beam(entrance,[x,2.241,.07],[x,2.924,.746],.049,white)
 box(entrance,-.28,.384,.509,2.387,.779,2.181,0xaca593,'wood')
 plankGuard(entrance,-.262,.857,1.577,2.414,0,0xc9bdab)
 let ramp=group(-1.486,0,.557,-pi*.5,entrance)
 steps(ramp,0,.066,.764,1.918,4,.314,0xa69978,0xab997e)
 apronLot(p,31.115,38.936,-14.023,-3.142,0x99938c,'lot',.0217)
 park(p,36.686,-8.491,pi+.028,0xf4f3eb,0)
 container(p,34.144,-12.386,0x48533e)
 clippedHedge(p,31.123,-4.989,31.277,-12.794,.648,.279,0x4a6129)
 gardenFringe(p,[38.946,-4.736],[42.463,-4.809],.399,.381,358,[0x766542,0x4e6634,0x4d673f])
 plant(p,40.332,-4.988,.607,.822,0x475e23)
 privacyPanels(p,44.583,-8.765,0,10.512,1.748,0x918678)
 for(let i=0;i<22;i++)plant(p,44.851+i*.446,-8.124,range(.368,.572),range(.34,.721),pick([0x789534,0x8b9f46,0x657d2f]))
 plant(p,44.998,-6.346,1.183,1.967,0x637936)
 grove(p,[[50.154,-10.893,6.958,2.625,0x928239],[46.393,-13.445,8.124,3.484,0x4c6426],[51.884,-11.127,8.562,2.479,0xa34927],[52.883,-15.584,6.423,1.947,0x738436]])
}
