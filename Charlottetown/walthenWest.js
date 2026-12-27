// Street View source: White front gable (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=nRS927tYy2JSxa3F7Gi_MA&heading=245&pitch=0&fov=100
// Corner bungalow. The right half projects closer to the sidewalk.
// Matching pairs of horizontal sliders, with vertical shutter blades.
{
 const snow=0xe9ecea,trim=0xe2e2d7,asphalt=0x73716c
 const main=frontage(p,-17.259,-11.59,13.706,9.61,3.405,1.234,snow,true,asphalt,.359)
 const g=group(-14.04,0,-10.775,0,p)
 walls(g,7.363,.864,3.441,snow,.357)
 gable(g,7.364,5.832,3.439,1.523,snow,asphalt)
 for(let x of [-1.743,1.494]){
  pane(g,x,2.479,.093,1.529,1.039,2,white)
  shutterPair(g,x,2.479,.155,1.585,1.133,trim)
  for(let i of [-1,1])box(g,x+i*1.069,2.487,.176,.025,1.111,.044,white)
 }
 let niche=group(-21.058,0,-11.609,0,p)
 pane(niche,-.171,2.246,.068,2.566,1.512,3,white)
 for(let j of [-1,1])box(niche,-.171+j*.692,2.247,.181,.062,1.521,.064,trim)
 door(niche,2.451,.694,.111,0x475054,true)
 pane(niche,2.461,2.286,.219,.56,.844,1,white,true)
 wallLantern(niche,1.654,2.668,.174)
 steps(niche,1.894,.203,.594,1.718,4,.297,null)
 let edge=group(-24.135,0,-16.14,-pi*.5,p)
 for(let x of [-3.449,-1.491])pane(edge,x,2.276,.073,1.134,1.189,2,white)
 door(edge,1.728,.372,.092,white)
 pane(edge,3.918,2.193,.089,1.701,1.052,2)
 heatPump(edge,-.537,1.196)
 drain(edge,-4.457,3.42)
 let chimney=group(-10.277,0,-16.631,pi*.5,p)
 box(chimney,0,2.351,.036,.881,4.686,.369,0xa15139,'redBlock')
 box(chimney,.04,4.959,.028,.685,.693,.352,0x95523a,'redBlock')
 box(chimney,.037,5.314,.02,.824,.107,.495,0x87533c)
 for(let x of [-24.01,-10.412])drain(group(x,0,x<-20?-11.588:-10.765,0,p),0,3.374)
 // Folding greenhouse and dark plank enclosure between bungalow and fence.
 let shed=group(-6.667,0,-21.499,pi,p)
 walls(shed,2.139,3.218,2.239,0x514938,.257)
 gable(shed,2.143,3.216,2.214,.79,0x4c483c,0x554e43)
 for(let x of [-.431,.431]){
  pane(shed,x,1.257,.082,.743,1.768,1,0xcac2a7,true)
  box(shed,x,.206,.167,.702,.241,.117,0x575043,'wood')
 }
 gableVent(shed,0,2.548,.437,0xaea48c)
 let side=group(-1.103,0,-1.621,-pi*.5,shed)
 for(let x of [-1.461,0,1.46])box(side,x,1.18,.054,.104,2.319,.094,0x554837,'wood')
 for(let k=0;k<8;k++)box(side,0,.158+k*.147,.113,3.134,.128,.062,pick([0x50493f,0x5c5143,0x524538]),'wood')
 pane(side,0,1.802,.131,2.227,.758,3,0x783e32)
 for(let k=-1.413;k<1.551;k+=.14)box(side,k,2.644,-.426,.139,.096,1.511,pick([0x5a5145,0x6c5c42,0x4e4b32]),'roof').rotation.x=.621
 // Bleached corner fence returns to the porch approach. Opening between
 // two lengths faces the narrow path and flowering bushes.
 gardenPickets(p,-4.634,-22.224,-4.705,-7.266,1.003,0xe5e0d5,.156)
 gardenPickets(p,-4.707,-7.268,-8.355,-5.432,1.073,0xdedcd1,.162)
 gardenPickets(p,-8.357,-5.431,-15.805,-5.409,1.091,0xe7e1d7,.159)
 gardenPickets(p,-21.516,-5.44,-26.413,-5.417,1.054,0xeae6db,.163)
 gardenPickets(p,-26.411,-5.417,-26.246,-22.338,1.057,0xece9df,.166)
 pavedPath(p,[[-19.773,-5.089],[-19.479,-7.092],[-19.211,-10.764]],.648,0xcab8a4,'washed',.018)
 for(let [x,z,w,h,c] of [
  [-5.988,-14.791,4.047,12.267,0x604f23],[-6.173,-14.812,3.464,9.746,0x737530],
  [-7.429,-9.542,1.795,2.716,0x476325],[-8.696,-9.738,2.033,2.362,0x495b2b],
  [-5.805,-11.052,1.146,1.315,0x613329],[-24.882,-8.953,1.453,2.042,0x964731],
  [-19.776,-9.663,1.318,1.553,0x36521c],[-23.785,-6.581,1.759,2.09,0x623420],
  [-22.021,-6.741,1.255,1.581,0x5f7326],[-15.613,-8.778,.954,1.048,0x748435],
  [-7.877,-16.661,2.044,2.482,0x576d36],[-8.716,-18.447,2.094,2.748,0x465d25]
 ])plant(p,x,z,w,h,c)
 for(let x of [-5.623,-5.814])beam(p,[x,.025,-14.716],[x+.546,4.435,-13.369],.159,0x5e4f3d)
 floweringBorder(p,[[-23.819,-8.011],[-21.797,-7.946],[-20.975,-6.596]],.969,.824,0x637538,[0xe3e2d0,0xece5cf,0xefe7c8])
 gardenFringe(p,[-6.208,-7.751],[-6.035,-17.48],.776,.338,742,[0x757833,0x567137,0x68622d])
 gardenFringe(p,[-8.303,-6.033],[-14.962,-5.803],.457,.265,597,[0x958644,0x867639,0x807637])
}
// Small amber cottage behind the vehicle pull-in, opposite the other
// arm of Gerald. A porch projects from the long side of the low roof.
{
 const tan=0xc39264,buff=0xc79b6d
 const t=frontage(p,-35.836,-10.18,10.199,10.716,3.198,1.909,tan,true,0xaa8d71,.431)
 for(let x of [-2.554,2.556]){
  pane(t,x,2.281,.097,1.727,1.616,2,white)
  for(let j of [-1,1]){
   box(t,x+j*.435,2.717,.214,.741,.032,.024,white)
   box(t,x+j*.431,2.738,.213,.028,.668,.024,white)
  }
  if(x>0)for(let i=0;i<7;i++)box(t,x,2.581+i*.077,.231,1.56,.071,.024,0xc5a782,'wood')
  drain(t,x*1.975,3.303)
 }
 const end=group(5.137,0,-5.534,pi*.5,t)
 pane(end,.011,4.133,.094,.869,1.284)
 pane(end,-.321,2.134,.081,.883,1.166)
 box(t,-1.627,4.547,-4.721,.539,2.65,.65,0x9a5035,'redBlock')
 box(t,-1.629,5.863,-4.713,.673,.087,.744,0x713f32)
 const landing=group(0,0,1.62,0,t)
 gable(landing,2.733,4.034,3.027,.976,buff,0xa78d75)
 box(landing,0,.441,-.793,2.758,.231,1.722,0x9c9588,'wood')
 for(let x of [-1.262,1.265]){
  box(landing,x,1.784,.013,.133,2.55,.126,white)
  box(landing,x,.686,.018,.19,.346,.174,white)
  apartmentRail(landing,x,.569,-.777,1.578,pi*.5,white)
 }
 apartmentRail(landing,-.683,.571,.028,1.182,0,white)
 door(t,.475,.599,.164,white,true)
 wallLantern(t,-.336,2.803,.178)
 steps(landing,.519,.072,.526,1.137,3,.254,null)
 borderPath(p,-35.342,-7.851,-35.173,-5.055,.75,0xbcac9e)
 apronLot(p,-30.477,-26.788,-21.771,-5.013,0xb6aba2,'washed')
 park(p,-28.594,-16.964,.019,0xab2a27,3)
 for(let x of [-39.382,-37.861,-33.535,-32.199,-30.877]){
  plant(p,x,-9.427,.634,.916,pick([0x697421,0x6a782d,0x4e722f]))
  gardenFringe(p,[x-.507,-9.13],[x+.635,-9.234],.367,.281,141,[0x55682c,0x567522,0x6a7632])
 }
 plant(p,-42.886,-11.467,2.623,7.251,0x728130)
}
