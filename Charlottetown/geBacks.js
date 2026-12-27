// Street View source: Fenced gardens (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=m9GiUm6IgwmLGWjej4i2oQ&heading=155&pitch=3&fov=93.01
// Seen looking southwest from the white pickets by Walthen. The upper
// platforms step out from the shingled gable in two separate flights.
{
 const deckBeige=0xd1be9f,beige=0xe6d7bf,frame=0x354a3f
 const back=group(25.294,0,14.378,pi*.5,p)
 for(let [y,xs,h,w] of [[2.022,[-3.877,3.814],1.616,1.054],[4.94,[-3.717,3.708],1.629,.963],[8.02,[-2.111,1.256],1.45,.856]]){
  for(let x of xs)pane(back,x,y,.085,w,h,1,0xb7ae8a)
 }
 for(let [x,y] of [[.611,.259],[-2.104,3.547],[.011,6.65]]){
  door(back,x,y,.132,frame,true)
  wallLantern(back,x+.789,y+1.759,.119)
 }
 for(let x of [-.873,2.051])pane(back,x,2.013,.083,1.133,1.528,1,0xb8ac8e)
 powerMeter(back,3.239,1.514,4.059)
 for(let [x,y] of [[-3.279,6.642],[3.277,6.642],[-.422,3.538]]){
  box(back,x,y*.5,1.839,.148,y,.139,deckBeige,'wood')
  if(y>6)beam(back,[x,5.635,1.838],[x,6.455,.986],.068,deckBeige)
 }
 for(let y of [3.543,6.644]){
  box(back,0,y-.117,.967,6.755,.236,1.958,deckBeige,'wood')
  for(let i=-3.258;i<3.305;i+=.393)box(back,i,y-.187,.988,.051,.241,1.916,beige,'wood')
  for(let i of [-1,1])plankGuard(back,i*3.318,y,.959,1.811,i*pi*.5,beige)
  if(y<5)plankGuard(back,0,y,1.932,6.625,0,beige)
  else plankGuard(back,-.872,y,1.932,4.889,0,beige)
 }
 // Diagonal steps are open at their risers so they cast individual shadows.
 for(let i=0;i<17;i++){
  let x=-2.365+i*.241,y=3.697+.1829*i
  box(back,x,y,2.497,.257,.068,1.138,deckBeige,'wood')
 }
 for(let z of [2.011,3.003]){
  for(let h of [-.124,.588,1.024])beam(back,[-2.586,3.528+h,z],[1.519,6.631+h,z],h<0?.083:.046,beige)
  for(let i of [0,.333,.667,1])box(back,-2.586+4.105*i,3.981+3.103*i,z,.086,1.197,.082,beige,'wood')
 }
 box(back,2.436,6.555,2.456,1.792,.18,1.169,deckBeige,'wood')
 box(back,-2.927,3.433,2.464,.904,.197,1.204,deckBeige,'wood')
 for(let [x,y,w,side] of [[2.437,6.65,1.813,1],[-2.926,3.542,.884,-1]]){
  plankGuard(back,x,y,3.035,w,0,beige)
  plankGuard(back,x+side*w*.5,y,2.469,1.078,side*pi*.5,beige)
  beam(back,[side*3.292,y-1.159,1.842],[side*3.292,y-.145,2.997],.074,deckBeige)
 }
 // Low wire and wood fence separates the two drives.
 gardenPickets(p,30.948,5.079,43.225,5.081,1.076,0xcfab7c,.173)
 gardenPickets(p,43.256,5.087,43.399,18.711,1.081,0xaf9777,.166)
 gardenFringe(p,[31.139,5.031],[43.155,4.921],.33,.369,645,[0x6e7d2b,0xa78d42,0x5a6424])
 for(let [x,z,w,h,c] of [
  [32.281,6.739,1.65,2.152,0x596822],[42.929,6.421,.788,3.758,0x683f2a],
  [41.381,9.127,1.761,3.021,0x3f6025],[39.246,9.313,1.327,2.584,0x68702b],
  [42.573,12.375,1.671,2.37,0x48632e],[40.01,7.731,1.644,2.171,0x516422],[40.488,14.062,2.667,8.669,0x566526],[42.584,23.668,4.183,10.268,0x405b2f],
  [41.912,18.141,3.663,5.163,0x4d5b26],[39.733,12.853,2.416,5.122,0x417244],[36.473,30.166,4.625,12.599,0x3e5b2a],[51.461,28.79,4.33,11.194,0x4b6128],
  [29.792,29.775,5.019,12.122,0x4c6927],[39.261,21.657,4.462,12.651,0x556127]
 ])plant(p,x,z,w,h,c)
 const shed=frontage(p,34.69,26.223,5.219,3.917,2.975,1.244,0xf3eddc,true,0x586878,.167,'tin')
 for(let i of [-1,1]){
  pane(shed,i*2.017,1.558,.081,.609,1.137,1,white,true)
  box(shed,i*.666,1.306,.08,1.286,2.353,.071,0xe2e2de,'side')
  pane(shed,i*.648,1.73,.154,.973,.847,2,white,true)
  for(let q of [-1,1])box(shed,i*.671+q*.269,.759,.152,.454,.702,.064,0xcdccc4)
  box(shed,i*.136,1.174,.193,.114,.05,.066,iron)
 }
 for(let i=0;i<6;i++)box(shed,-1.243+i*.495,3.612,-.849,.441,.037,1.066,0x3a4854,'glass').rotation.x=.57
 for(let i=0;i<2;i++)container(p,36.717+i*.83,7.828,0x373d38)
 // Adjacent driveway, with the SUV and pale utility shelter behind it.
 apronLot(p,44.901,48.952,4.055,24.481,0xaa9d92,'road',.0252)
 park(p,46.692,14.696,.028,0xe7e6e0,1)
 container(p,44.542,13.213)
 const tent=group(46.014,0,21.401,pi,p)
 walls(tent,2.331,2.582,1.711,0xadb5bd,.067)
 gable(tent,2.331,2.611,1.712,.694,0xa5afba,0x999fa7,[[-1.175,0],[-.89,.419],[0,.729],[.89,.419],[1.175,0]])
 box(tent,0,.916,.052,1.882,1.763,.057,0x727c86)
 box(tent,0,.926,.091,1.788,1.733,.038,0xa4adb9)
 beam(tent,[0,.04,.127],[0,1.817,.127],.012,0x697785)
}
