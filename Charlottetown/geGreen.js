// Street View source: Gambrel porch (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=9dgT_i6smYppk4lsjxJsGw&heading=65&pitch=7&fov=78.73
// The light green house beside the white pickup. The two pairs of lower
// sashes line up below the second-storey windows, with blinds on the east.
{
 const leaf=0xe6e6c7,paint=0xf4f0e4,flint=0x756e62
 const t=frontage(p,44.474,-11.449,6.679,8.148,6.19,1.792,leaf,true,flint,.687)
 for(let s of [-1,1]){
  pane(t,2.065*s,5.356,.091,.853,1.254,1,paint,true)
  drain(t,s*3.253,6.317)
  for(let i of [-1,1]){
   const x=2.081*s+.532*i
   pane(t,x,2.714,.085,.889,1.294,1,paint,true)
   if(s>0){
    box(t,x,2.782,.256,.849,1.094,.027,0xbbac95,'wood')
    for(let j of [-1,0,1])box(t,x,2.749+j*.283,.274,.886,.043,.022,0x514840)
    for(let j of [-1,1])box(t,x+j*.159,2.753,.281,.027,1.061,.018,0x52453b)
   }
  }
  let side=group(3.381*s,0,-4.069,s*pi*.5,t)
  pane(side,(s>0?-.317:-1.877)*s,5.28,.088,.969,1.388,1,paint,true)
  if(s>0){
   pane(side,-.212,2.483,.088,1.441,1.505,2,paint)
   pane(side,2.768,2.538,.089,.851,1.395)
  }else powerMeter(side,-1.657,1.52,4.739)
  for(let y of [.629,.743,6.158])box(t,0,y,.039,6.716,.057,.076,paint)
 }
 const l=group(.119,0,2.066,0,t)
 house(l,2.477,2.093,3.327,.761,leaf,false,flint,.543)
 for(let s of [-1,1]){
  let side=group(1.283*s,0,-1.001,s*pi*.5,l)
  pane(side,.072*s,2.581,.078,.897,.517,1,paint)
  box(l,s*1.166,1.991,.052,.132,2.665,.06,paint)
 }
 door(l,.051,.673,.141,0x7e4536,true)
 steps(l,.031,.237,.661,1.366,4,.289,null)
 wallLantern(l,-.766,2.37,.221)
 box(l,.878,2.213,.193,.294,.158,.114,0x7b775f)
 gableVent(l,0,3.443,.228,paint)
 borderPath(t,.125,3.461,-3.841,3.167,.818,0xb3a58e)
 box(t,3.065,4.024,-2.647,.678,8.279,1.207,0xb0684e,'redBlock')
 box(t,3.134,8.143,-2.642,.682,.18,1.247,0x81422e)
 post(t,3.141,8.324,-2.719,.139,.326,0x6f7474)
 box(t,3.47,2.205,-2.644,.264,4.403,1.382,0xaf6044,'redBlock')
 for(let j=0;j<4;j++)box(t,3.437-j*.039,4.451+j*.146,-2.641,.315-.067*j,.157,1.386,0xaa5a45,'redBlock')
 apronLot(p,37.554,40.949,-19.491,-2.422,0xab998a,'lot',.021)
 park(p,38.615,-9.478,.017,0xf1f2f0,2)
 const shed=frontage(p,38.229,-18.439,3.577,4.257,2.649,1.277,0xe6e3c3,false,0x78766c,.212)
 box(shed,0,1.173,.072,2.347,2.248,.093,0x6f746b,'wood')
 for(let i=-3;i<=3;i++)box(shed,i*.31,1.169,.125,.04,2.238,.049,0x525b4f)
 gardenPickets(p,26.716,-17.229,36.876,-17.863,1.209,0xcdb995,.141)
 apronLot(p,31.491,34.984,-17.357,-2.484,0xb8ab9a,'washed',.029)
 for(let x of [24.155,25.081])container(p,x,-6.853)
 for(let [x,z,w,h,c] of [
  [35.796,-12.571,1.726,5.342,0x687c2c],[37.018,-22.484,5.431,11.483,0x4a6322],
  [30.073,-23.507,3.519,6.873,0x69742a],[40.817,-13.766,1.041,3.851,0x849137],
  [41.856,-6.927,1.862,2.977,0x745323],[42.971,-6.623,1.713,2.657,0x6b5925],
  [44.843,-5.824,1.829,2.369,0x77752a],[46.219,-5.965,1.115,1.632,0x5b712c],
  [48.444,-7.782,1.104,5.195,0x55662b],[49.963,-7.256,1.389,2.219,0x535b29],
  [49.611,-10.736,1.17,1.685,0x70612f],[35.189,-7.449,1.221,2.048,0x758037]
 ])plant(p,x,z,w,h,c)
 redGardenSeat(p,46.956,-9.637,.149,0xa85450)
 redGardenSeat(p,47.856,-9.672,-.248,0xc4675e)
 gardenPickets(p,41.74,-4.641,50.756,-4.897,1.008,0xb8ad95,.15)
 gardenPickets(p,50.756,-4.896,50.744,-15.046,1.009,0xb4a487,.143)
 floweringBorder(p,[[42.143,-5.371],[44.577,-5.671],[46.783,-5.554]],.387,.535,0x667b2d,[0xeee6d1,0xb85248,0xaa4134])
 gardenFringe(p,[41.714,-4.43],[50.343,-4.732],.273,.326,419,[0x657b31,0x9b9439,0x566126])
 gardenFringe(p,[35.089,-4.638],[36.04,-9.331],.514,.892,551,[0x907e3d,0x8d812d,0x7b8639])
 permitSign(group(0,.453,0,0,p),36.391,-4.009,0,true)
 beam(p,[36.347,9.764,-3.952],[34.987,.096,-4.943],.023,iron)
 beam(p,[35.367,2.78,-4.669],[34.994,.092,-4.943],.035,0xe9bd36)
 serviceLine(p,[36.311,7.109,-3.971],[41.078,5.657,-12.839],.32)
 serviceLine(p,[36.318,6.683,-3.942],[25.263,5.383,12.185],.517)
}
