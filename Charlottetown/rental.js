// Street View source: Enterprise (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=B_uVdva_Wp9aR0jDqvIdww&heading=65&pitch=1&fov=78.73
// Rental lot and the low nail salon. The front overhang projects over an
// unlit strip of windows. The free-standing sign faces traffic on both sides.
function rentalBoard(p,x,y,z,w,h,brand=0){
 let ink=brand?'#202735':'#1f2526'
 box(p,x,y,z,w+.09,h+.084,.133,0x25292b)
 sign(p,x,y,z+.071,w,h,ink,(g,t)=>{
  if(!brand){
   g.fillStyle='#008640';g.fillRect(0,0,w*.224,h)
   t('enterprise',w*.49,h*.384,h*.701,w*.951,'#fafafa','italic 700')
   t('rent-a-car',w*.764,h*.815,h*.239,w*.389,'#ecece8')
   g.fillStyle='#eee';g.fillRect(w*.061,.802*h,w*.391,.032*h)
  }else{
   t('Victor',w*.243,h*.469,h*.64,w*.443,'#83bcd5','italic bold')
   t('Nails',w*.779,h*.469,h*.664,w*.389,'#d75185','italic bold')
   g.fillStyle='#ea94a6';g.fillRect(.576*w,.873*h,.381*w,.032*h)
  }
 })
}
{
 const carlot=group(27.91,0,40.37,pi,p),ivory=0xe9e5da
 // Recessed glazing and a dark three-sided shingle valance.
 const building=unit(carlot,0,-.591,17.62,11.884,4.205,0,ivory,0xdadbd5,[],'plain',0)
 const roofTop=3.417
 box(carlot,0,roofTop,-6.012,17.861,.183,12.614,0xddd9d1)
 box(carlot,0,4.023,-.501,18.19,.124,1.77,0x49494b,'roof').rotation.x=.818
 box(carlot,0,3.429,.142,18.16,.203,.137,0x3f4043)
 for(let side of [-1,1]){
  box(carlot,side*8.821,1.727,-.697,.251,3.427,1.458,ivory)
  box(carlot,side*8.819,3.999,-6.123,.128,1.782,12.665,0x464446,'roof').rotation.z=-side*.447
  box(carlot,side*8.504,3.087,-.137,.361,.151,.181,0xded38f,'lamp')
 }
 arcade(building,-.914,0,10.798,10,[1,2,8],{high:2.67,head:2.104,trim:0x4b4b44,wall:0x272a29,tint:0x161b23,transom:0x303333})
 arcade(building,6.197,0,2.291,2,[0],{high:2.618,trim:0x5b554a})
 for(let j of [-6.969,1.385,4.931,7.906])gooseneck(building,j,2.917)
 for(let j of [-3.912,3.681])luminaire(building,j,3.139,1.597)
 rentalBoard(carlot,-4.232,4.168,.366,5.485,1.329)
 rentalBoard(carlot,4.512,4.167,.369,5.252,1.321,1)
 const side=group(-8.853,0,-6.201,-pi/2,building)
 door(side,-3.17,.075,0,0x88887f)
 hvac(side,1.301,2.78,.075)
 for(let j of [1.689,3.111]){box(side,j,2.116,.139,.944,.691,.392,0xb8bcb6);box(side,j,2.13,.347,.655,.561,.021,0x787972)}
 for(let k=-1;k<2;k++){
  let c=group(k*1.142-.391,0,.912,0,side)
  box(c,0,.604,0,.889,1.186,.874,k?0x348299:0x343c49)
  box(c,0,1.219,0,1.007,.111,1.061,0x303832)
 }
 // Paved aisles and the yellow lines either side of the driveway.
 apronLot(p,13.236,53.154,16.171,40.709,0xfff0df,'washed',.022)
 apronLot(p,37.016,51.344,40.633,55.767,0xc5b7a4,'lot',.024)
 apronLot(p,12.983,21.845,12.234,16.472,0xdacbb6,'lot',.0223)
 apronLot(p,12.614,21.62,8.608,16.912,0xe3d6c5,'washed',.0226)
 apronLot(p,30.367,37.002,8.529,16.631,0xf0dcc1,'washed',.023)
 apronLot(p,13.073,18.672,40.242,55.727,0xcebfae,'lot',.0232)
 apronLot(p,18.622,36.743,38.617,40.759,0xede3cf,'cement',.091)
 let yel=0xd4b478
 stallRow(p,26.873,19.093,5,2.722,5.859,-pi*.5,yel)
 stallRow(p,39.219,20.32,6,2.728,5.151,-pi*.5,yel)
 stallRow(p,19.447,35.83,6,2.814,5.377,0,yel)
 for(let [j,col,kind] of [[0,0xe4e4df,0],[1,0xd5d4cb,1],[2,0xdfddd6,1],[3,0x4e565e,0],[4,0x9b998e,1]]){
  park(p,26.951,20.491+j*2.724,-pi*.5+.014,col,kind)
 }
 for(let [j,col,kind] of [[0,0x373a41,1],[2,0xa8aeb4,0],[3,0x4d565d,0],[4,0xa7b2bf,1],[5,0x383b44,1]])park(p,20.911+j*2.818,35.818,pi+.011,col,kind)
 park(p,39.384,23.597,.048,0x313436,1)
 for(let [j,col,kind] of [[0,0x333641,1]]){
  park(p,48.018,28.791+j*2.765,.496,col,kind)
 }
 // Pylon, tubular guards and narrow concrete island.
 const plinth=group(39.891,0,18.668,pi*.5,p)
 plinth.scale.set(.947,.986,1)
 box(plinth,0,.106,0,3.229,.19,2.079,0xbeb3a3,'cement')
 box(plinth,0,2.245,0,1.087,4.391,.563,ivory)
 box(plinth,0,.26,0,1.386,.401,.804,0xded9cc)
 box(plinth,0,5.809,0,5.299,2.372,.529,0x3b4046)
 for(let s of [1,-1]){
  for(let a of [-1,1])bollard(plinth,s*1.391,a*.873,0xcd803a,.992)
  let f=group(0,5.846,s*.277,s===1?0:pi,plinth)
  rentalBoard(f,0,.511,0,5.043,1.144)
  rentalBoard(f,0,-.637,0,5.028,.93,1)
 }
 for(let j of [33.697,36.815])patch(p,j,13.514,.105,7.525,0xd4b985,'plain',.048)
 cycloneFence(p,13.391,26.495,-pi*.5,14.654)
 cycloneFence(p,13.391,41.149,0,4.883)
 plant(p,15.231,43.27,3.721,6.473,0x526533)
 grate(p,32.875,23.614,.39)
 for(let i=0;i<9;i++)plant(p,14.201+i*3.92,54.817+range(-1,1),range(2.5,5.2),range(3.58,8.67),pick([0x647848,0x4b662e,0x738443]))
 walkLot(p,13.531,52.551,11.623,39.765)
}
