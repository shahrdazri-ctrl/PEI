// Street View source: East end of Eden (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=zaYMXoU2eXlEe1O5ZHOtyg&heading=65&pitch=0&fov=96.32
// Looking toward Upper Prince from the side of 57. The old plank enclosure,
// rose bushes, and bins screen a driveway running behind the brown dormer.
{
 const off=0xf1efe8
 privacyPanels(p,123.767,-4.509,.005,8.708,1.817,0xa99b89)
 privacyPanels(p,132.197,-4.449,pi/2,9.709,1.876,0xa0978e)
 for(let j=0;j<=53;j++)box(p,123.757+.16*j,.919,-4.413-j*.001,.134,1.817,.018,pick([0xaea69a,0xbfb5a4,0xc8bbaa,0xaca090]),'wood')
 post(p,127.1,1.321,-3.944,.036,2.691,0x63685c)
 decal(p,127.577,1.659,-4.303,.479,.135,'EDEN','#325774')
 apronLot(p,118.763,123.688,-18.698,-2.12,0xb8a48e,'washed',.032)
 apronLot(p,105.293,116.831,-28.912,-2.137,0xe3bea1,'washed',.028)
 for(let [x,z,c,k] of [[113.024,-7.142,0x292d31,3],[113.064,-10.012,0x38414c,0],[113.044,-12.836,0x4c535c,0],[112.964,-15.762,0xa9343a,0]]){
  park(p,x,z,-pi*.5+range(-.041,.019),c,k)
 }
 for(let x of [106.359,110.55,114.717])box(p,x,.339,-28.713,3.718,.601,.849,0xc2beaa,'cement')
 for(let j=0;j<6;j++)container(p,112.741+j*.755,-3.738,0x4e514f)
 box(p,116.796,.563,-3.018,.616,1.119,.509,0xc6af90)
 for(let j=-1;j<2;j++)box(p,116.813,.789+.227*j,-2.742,.438,.151,.082,0x857259)
 for(let j=0;j<28;j++)plant(p,range(116.741,119.496),range(-18.132,-5.137),.656,range(.472,1.882),pick([0x536329,0x47551e,0x687031]))
 floweringBorder(p,[[116.833,-4.613],[118.742,-11.691],[118.532,-16.401]],.937,.817,0x526327,[0xb43845,0xca354b,0xcc9a93])
 const garage=frontage(p,120.451,-9.884,5.285,13.843,3.472,1.021,0xb5c6ce,false,0x9f785d,.088)
 serviceBay(garage,-.396,.075,.08,2.988,2.572,0xeae5d6,1)
 lightFixture(garage,-.213,2.98,.056)
 gableVent(garage,.04,3.972,.362)
 post(garage,-.186,3.76,.09,.048,2.132,0x806c54)
 beam(garage,[-.511,4.606,.054],[.264,4.606,.047],.035,iron)
 const side=group(2.656,0,-6.921,pi*.5,garage)
 pane(side,1.84,2.434,.058,2.144,1.211,3)
 pane(side,-1.017,2.387,.058,1.234,.916,2)
 door(side,-3.645,.08,.134,0xf1eddd)
 // The eave nearly fills one whole panorama, with the half-landing window
 // centred above the white portico and a visible course of basement windows.
 const litter=group(116.101,0,-3.042,-.312,p)
 for(let [j,col] of [[0,0x417dc9],[1,0x517ec2],[2,0xc7d0dd]]){
  part(litter,new T.DodecahedronGeometry(1,1),-.432+j*.267,.318,.269*(j%2),.273,.332,.27,col)
  post(litter,-.421+j*.268,.622,.27*(j%2),.067,.151,col)
 }
 box(litter,-.17,.622,-.209,.371,.661,.336,0xa07146,'wood').rotation.z=.371
 const q=frontage(p,96.937,-7.451,17.613,11.514,7.837,1.616,0xf0eee8,true,0x817c77,.203)
 box(q,0,7.732,.172,17.994,.189,.561,0xece7db)
 for(let s of [-1,1]){
  for(let x of [4.25,6.878]){
   for(let y of [.849,3.68,6.616])pane(q,x*s,y,.055,.929,y<1?.932:1.166,1,0xe3e0d7)
  }
  let side=group(s*8.844,0,-5.73,s*pi*.5,q)
  for(let x of [-2.615,1.728])for(let y of [.854,3.61,6.582])pane(side,x,y,.064,.824,y<1?.976:1.238)
  if(s<0){
   for(let y of [1.772,3.997,6.688]){
    beam(side,[-4.17,y,.063],[-4.084,y+.289,.509],.033,iron)
    let dish=post(side,-4.102,y+.305,.532,.333,.069,0x737574)
    dish.rotation.x=-1.144;dish.rotation.z=-.361
    box(side,-4.171,y+.233,.6,.104,.117,.091,off)
   }
  }else heatPump(side,1.782,3.228)
  drain(q,s*8.751,7.819)
 }
 for(let x of [2.583,2.699]){
  post(q,x,6.496,.105,.037,.372,0x646460)
  post(q,x,5.716,.102,.018,1.307,0x878787)
 }
 box(q,2.64,5.132,.094,.21,.226,.131,0xb9b6ac)
 pane(q,.012,4.939,.056,1.792,1.163,2)
 box(q,0,1.491,.087,1.803,2.411,.13,0x514b42)
 box(q,0,1.482,.187,1.118,2.209,.114,0xe8e8e0)
 for(let x of [-.237,.237])for(let y of [.946,1.947])box(q,x,y,.238,.397,.836,.056,off)
 post(q,-.413,1.402,.294,.066,.069,0x98763f)
 pediment(q,0,2.939,1.31,2.571,.413,1.774,0xeee8d6,off,0x6d6d6b,'side')
 box(q,0,2.859,.641,2.501,.162,1.496,off)
 for(let s of [-1,1]){
  box(q,s*.976,1.469,.802,.111,2.673,1.652,0xcccbbf,'side')
  box(q,s*.938,.811,2.376,.038,1.196,.049,iron)
  for(let j=0;j<=8;j++)post(q,s*.943,.813-j*.029,1.382+j*.259,.012,.979,iron)
  beam(q,[s*.943,1.39,1.363],[s*.943,1.064,3.512],.031,iron)
 }
 box(q,0,.169,.811,2.118,.335,1.728,0xbeb3a6,'cement')
 box(q,0,.193,2.665,1.908,.173,2.374,0xafa693,'cement').rotation.x=.121
 borderPath(p,96.936,-4.328,96.981,-2.09,1.972,0x948c7e)
 stackCones(p,95.44,-6.088,.734,2.722,0x465627)
 for(let i=0;i<17;i++)plant(p,i%2?98.111:95.349,range(-6.714,-4.717),.236,range(.283,.802),0x53562d)
 post(p,105.259,.42,-4.425,.426,.798,0x928675,'bark')
 post(p,105.273,.827,-4.429,.398,.025,0x968572,'wood')
 for(let j=0;j<8;j++){
  let a=j*pi*.25
  beam(p,[105.269,.599,-4.476],[105.277+.66*Math.cos(a),.051,-4.472+.67*Math.sin(a)],.128,0x855f44)
 }
}
