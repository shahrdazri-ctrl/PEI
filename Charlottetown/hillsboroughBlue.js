// Street View source: Blue dormer at 221 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=CvmjTYVSEtkPcriR9Y7g7g&heading=244&pitch=6&fov=98.48
// The low wall facing the street belongs to a longer building. Both
// entrances and the bank of meters are on the parking side under a broken
// roof pitch. This profile uses offsets along the length of that wall.
{
 const p=hillsborough,q=group(-53.457,0,-13.929,0,p)
 const w=12.132,d=19.361,h=4.984,c=0x4c7896,ivory=0xedeadf,dark=0x29282a,stonewall=0x48403e
 const save=seed
 seed=8121553
 const end=group(w*.5,0,-d*.5,pi*.5,q)
 const other=group(-w*.5,0,-d*.5,-pi*.5,q)
 box(q,0,.237,-d*.5,w,.509,d,stonewall,'cement')
 box(q,0,2.702,-d*.5,w,4.568,d,c,'side')
 gable(end,d,w,h,3.836,c,0x444243,[[-9.68,.058],[-6.377,2.266],[-.082,3.807],[6.623,2.639],[9.681,.019]])
 for(let s of [-1,1]){
  const x=w*.5*s
  box(q,x,2.677,.025,.121,4.621,.086,ivory)
  post(q,x-.029*s,2.531,.181,.055,5.027,ivory)
  beam(q,[x-.029*s,.521,.181],[x-.208*s,.109,.637],.058,ivory)
  box(q,x*.623,4.985,.247,4.908,.139,.178,ivory)
  box(q,x*.623,4.883,.061,4.909,.085,.552,0xdddbd1)
 }
 const window=(a,x,y,b,l,n,o=.054)=>{
  pane(a,x,y,o,b,l,n,ivory)
  for(let j=0;j<n;j++){
   for(let k=0;k<4;k++){
    box(a,x+(j-(n-1)*.5)*b/n,y+l*(.396-.081*k),o+.113,b/n-.091,.037,.024,0xc5c5b5)
   }
  }
 }
 for(let [x,b,n] of [[-4.004,1.332,2],[.103,1.692,2],[4.068,1.065,1]])window(q,x,2.831,b,1.163,n)
 decal(q,5.702,2.235,.066,.286,.163,'221','rgba(0,0,0,0)','#201d1d')
 box(q,3.241,.294,.056,.861,.373,.094,0x948371)
 box(q,3.236,.294,.123,.736,.273,.069,0x2e2927)
 const loft=group(.112,0,.054,0,q)
 box(loft,0,5.566,-1.388,2.733,1.742,2.889,c,'side')
 pediment(loft,0,6.411,.166,3.001,1.396,4.564,c,ivory,0x494748,'side',.175)
 for(let k of [-1,1]){
  face(loft,[[1.365*k,6.432,0],[1.365*k,6.432,-4.623],[1.365*k,5.173,0]],c,'side')
  box(loft,k*1.386,5.761,.069,.123,1.481,.105,ivory)
 }
 box(loft,0,5.748,.147,1.853,1.343,.097,ivory)
 box(loft,0,5.753,.203,1.671,1.204,.053,0x586572,'glass')
 box(loft,0,5.763,.247,1.716,.069,.056,ivory)
 for(let x of [-.411,.411])box(loft,x,5.763,.26,.054,1.186,.051,ivory)
 for(let j=0;j<4;j++){
  const x=[-6.437,-2.285,1.059,5.914][j]
  window(end,x,[5.864,6.002,6.068,6.062][j],j===0?1.953:j===2?.833:1.504,1.112,j===2?1:2)
 }
 for(let [x,b] of [[-6.893,2.071],[.831,1.383],[6.436,1.231]])window(end,x,2.771,b,.953,2)
 for(let i=0;i<4;i++){
  const a=group(-9.184+i*.283,0,.037,0,end)
  box(a,.002,2.677,.107,.227,.295,.138,0x6a7675)
  post(a,0,2.73,.228,.107,.144,0xdad3bf).rotation.x=pi*.5
  beam(a,[0,2.636,.134],[0,.229,.139],.027,0x464442)
  beam(a,[0,.186,.139],[.016,.034,.189],.042,0x46484b)
 }
 for(let x of [-3.643,3.417]){
  const a=group(x,0,.041,0,end)
  entryGlass(a,0,.691,.036,ivory)
  box(a,0,2.894,.064,1.181,.112,.133,ivory)
  lightFixture(a,.744,2.612,.039)
  box(a,0,.342,.484,1.942,.689,.956,0x8a7c6c,'wood')
  steps(a,0,.967,.663,1.99,3,.283,null,0x9a8c78)
  for(let k of [-1,1]){
   box(a,.938*k,1.048,.169,.091,.912,.089,0x93846c)
   box(a,.938*k,.644,1.573,.106,1.15,.099,0x93846c)
   beam(a,[.938*k,1.518,.149],[.938*k,1.201,1.667],.058,0xa9987c)
   plant(a,k*1.138,.735,.366,.643,0x476032)
  }
 }
 for(let [x,y,w,l] of [[-5.609,2.679,1.204,.93],[-.733,5.932,1.344,1.102],[3.278,2.334,.843,1.34]])window(other,x,y,w,l,w>1?2:1)
 entryGlass(other,6.681,.621,.047,ivory)
 steps(other,6.657,.103,.647,1.267,3,.274,0x957e66)
 for(let k=0;k<9;k++)patch(p,-60.769-.011*k,-7.715-.985*k,1.107,.799,0xb2977d,'cement',.037)
 onSite(p,-60.457,-16.379,(x,s)=>tree(x,s,7.851,2.941,0x3a5521,17,1.36,.282))
 // Parking bays have short painted dividers along the slatted fence.
 apronLot(p,-46.966,-39.548,-29.398,-6.663,0xa59182,'road',.0221)
 apronLot(p,-46.213,-32.976,-34.283,-26.694,0x988673,'road',.0223)
 for(let j=0;j<5;j++){
  const z=-10.169-j*2.924
  ribbon(p,-39.131,z+.137,-34.018,z,.094,0xd4d0bd,'plain',.0287)
 }
 for(let j=0;j<4;j++)container(p,-35.027-j*.869,-32.983,j===0?0x4e5b2c:0x29302e)
 gardenPickets(p,-46.718,-34.614,-34.799,-34.503,1.569,0x967f64,.151)
 const shed=group(-37.254,0,-30.666,-.252,p)
 walls(shed,3.351,2.628,2.694,0xe6d3a5,.186)
 gable(shed,3.344,2.637,2.694,.92,0xe4d5ab,0x524941)
 box(shed,0,2.393,.102,3.369,.418,.146,0x584d3d,'wood')
 for(let i=0;i<3;i++)box(shed,0,2.233+i*.117,.184,3.295,.022,.028,0x362822)
 plant(p,-41.648,-35.23,4.18,11.84,0x586b2f)
 plant(p,-32.378,-30.661,2.187,6.198,0x475521)
 park(p,-36.832,-19.218,pi*.5+.118,0x38383c,7)
 container(p,-46.805,-5.064,0x41542b)
 permitSign(p,-47.343,-5.562,.162,true)
 beam(p,[-47.14,.103,-6.744],[-47.412,7.329,-5.746],.014,iron)
 beam(p,[-47.14,.141,-6.744],[-47.222,2.421,-6.438],.031,0xdcac4f)
 park(p,-51.778,-4.423,-pi*.5-.016,0xecebe7)
 park(p,-58.201,-4.516,-pi*.5+.014,0x887d70,7)
 for(let y of [6.605,6.894])serviceLine(p,[-47.412,y,-5.746],[-47.311,y-.241,-17.233],.244)
 post(end,-6.392,5.81,.116,.041,1.986,0x43484c)
 shade(q,-.007,-8.893,16.195,22.572)
 seed=save
}
