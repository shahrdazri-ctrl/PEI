// Street View source: Stone duplex (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=DkK9GyxQmi2oYqsGeM_dkg&heading=155&pitch=0&fov=100
// Stepped planter and circular borders at the shutters. Group petal clusters
// into one fine-detail mesh so they can drop out beyond the curb.
{
 const aubergine=0xae776f,soft=0xf3f0e8
 const lot=frontage(p,91.597,-7.64,10.048,12.781,6.455,1.181,soft,true,0x91928c,.776)
 for(let side of [-1,1]){
  const f=group(side*5.04,0,-6.357,side*pi/2,lot)
  for(let u of [-2.847,3.461]){
   for(let y of [2.21,5.127])finWindow(f,u,y,1.586,.895,aubergine,2)
   pane(f,u,.409,0,.71,.452)
  }
  box(lot,side*4.941,3.273,.087,.103,6.56,.104,0xe7e3d4)
  beam(lot,[side*4.943,.145,.092],[side*5.128,.111,.683],.054,white)
 }
 for(let x of [-2.491,3.031])for(let y of [2.128,5.089])finWindow(lot,x,y,1.592,.917,aubergine,2)
 door(lot,.677,.788,.027,white)
 for(let x of [.543,.789])box(lot,x,2.095,.172,.033,1.105,.041,white)
 for(let y of [1.776,2.051,2.325,2.617])box(lot,.676,y,.177,.703,.034,.042,white)
 box(lot,1.381,1.984,.131,.411,.212,.137,0x333333)
 box(lot,1.376,1.856,.142,.469,.079,.209,0x202122)
 gooseneck(lot,.071,2.602,.017)
 decal(lot,1.448,2.379,.108,.252,.165,'17','#f0eddf','#464346')
 deck(lot,.712,2.877,.797,1.247,0x9f9383,true,4)
 for(let j=-10;j<10;j++)box(lot,.706+.138*j,1.169,1.243,.061,.811,.058,0xb3a995)
 box(lot,.681,1.586,1.247,2.895,.092,.104,0xae9f90)
 const edge=group(91.296,0,-4.077,0,p)
 for(let k=0;k<3;k++)for(let i=-10;i<10;i++){
  let u=i*.521+(k%2)*.114
  box(edge,u,.103+k*.144,Math.cos(u*.723)*.063,.513,.138,.229,pick([0x999180,0xada391,0x8e8476]),'cement')
 }
 for(let a of [-1,1])for(let k=0;k<5;k++){
   box(edge,a*5.235,.211,-.243-.511*k,.246,.411,.5,0x91816e,'cement')
 }
 box(edge,-.123,.218,-1.561,10.424,.411,2.898,0x79634a,'washed')
 for(let [u,z,w,h,col] of [[-4.713,-1.776,.731,3.631,0x67723b],[-3.741,-1.998,.742,3.366,0x5f7128],[-1.615,-2.024,1.123,3.574,0x445324],[-2.737,-1.331,.951,2.332,0x43522b],[-1.441,-.613,.766,1.793,0x465b42]]){
   columnFir(edge,u,z,w,h,col)
 }
 for(let j=0;j<27;j++){
  let tone=pick([0x405522,0x65722c,0x415419,0x789337,0x5e672f])
  plant(edge,range(-5.027,4.861),range(-2.313,-.313),range(.429,1.092),range(.939,2.198),tone)
 }
 // Light purple and pale blue flowers spilling over the low stone edge.
 floweringBorder(edge,[[-4.8,-.377],[-1.825,-.339],[1.711,-.127],[4.915,-.291]],.468,.464,0x5e6a24,[0xe1ddea,0x9083a3,0xbbb5d0])
 for(let j=0;j<3;j++)container(p,96.513+j*.65,-4.481,0x343739)
 for(let j=0;j<2;j++)container(p,97.194,-7.97-.77*j,0x395133)
 apronLot(p,96.452,113.718,-19.644,-3.836,0xe1ccb9,'washed',.0185)
 for(let j=0;j<=6;j++)patch(p,96.957+j*2.771,-12.246,.092,12.477,0xd9ba88,'plain',.0491)
 const back=frontage(p,104.285,-19.676,9.609,10.484,6.656,1.866,0xf5f4ee,true,0x676d72,.378)
 for(let u of [-3.016,3.084])for(let h of [2.348,5.389])finWindow(back,u,h,1.795,1.037,0x47473b,2)
 const vestibule=frontage(p,104.647,-17.807,3.794,2.499,3.411,1.013,0xe0ded9,false,0x6b6a68)
 finWindow(vestibule,.02,2.034,1.452,1.071,0x454537,2)
 box(back,3.037,6.905,-3.745,.677,3.272,.672,0xb18869,'redBlock')
 const porch=group(6.99,0,-.19,0,back)
 walls(porch,4.988,6.961,3.45,white,.214)
 hip(porch,5.231,7.041,3.514,.714,0x45526f)
 door(porch,-1.056,.341,.063,white)
 pane(porch,1.186,2.196,.071,1.467,1.166,2)
 for(let x of [102.103,105.853,107.633])plant(p,x,-17.342,.542,1.084,0x576033)
 for(let i=0;i<14;i++)columnFir(p,114.399,-5.061-.966*i,.673,range(2.091,2.998),pick([0x354024,0x33461b,0x4c592b]))
 for(let j=0;j<7;j++)container(p,109.373+j*.752,-4.717,j%3===0?0x414249:0x4a643c)
 for(let k=0;k<8;k++)plant(p,77.277+k*2.836,-21.448+range(-3.221,2.081),range(2.45,4.371),range(6.449,9.832),pick([0x5b6d35,0x45572c,0x837434]))
 plant(p,74.552,-15.746,1.93,5.026,0x628437)
 for(let i=0;i<2;i++)container(p,74.373,-18.112-i*.871,0x809068)
 for(let i=0;i<13;i++)patch(p,77.219+.637*i,-5.28+range(-.871,.53),range(.821,2.978),range(.84,2.155),0xcabfa6,'washed',.013+.0002*i).rotateZ(range(-.7,.7))
}
