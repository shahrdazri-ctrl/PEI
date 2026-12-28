// Street View source: Deck chairs and Canadian flag (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=-9fRpC3Hrc_50LydsBuGJw&heading=308&pitch=-4&fov=45.4
// Two separate entrances and an angled privacy screen between the
// higher landing and the open deck. The flagstaff points out over it.
{
 const p=edBlue,cream=0xf5f3e8,wood=0xc09972,save=seed
 seed=478227
 blueDoor(blueCourt,-.145,-1.223,2.108,cream)
 blueDoor(group(479.691,0,224.603,0,p),0,-1.219,2.273,cream)
 lightFixture(blueCourt,.534,.612,.035)
 lightFixture(group(479.143,0,224.603,0,p),0,.822,.046)
 const pole=group(482.696,1.616,224.633,-.217,p)
 box(pole,0,0,.046,.079,.177,.084,0xaaa59e)
 beam(pole,[0,0,.049],[0,.787,1.043],.017,0xbbb6aa)
 const flag=group(0,.403,.95,.672,pole)
 flag.rotation.z=1.17
 flag.rotation.x=.264
 mapleFlag(flag,.761,.405)
 mapleFlag(group(0,0,-.005,pi,flag),.761,.405)
 function boards(l,r,a,b,h){
  const w=r-l,d=b-a,m=(l+r)/2
  box(p,m,h-.161,(a+b)/2,w,.253,d,0x927052,'wood')
  const k=Math.ceil(d/.136)
  for(let i=0;i<k;i++)box(p,m,h-.02,a+(i+.5)*d/k,w,.04,d/k-.004,wood,'wood')
  bluePad(p,l,r,a,b,h)
 }
 boards(478.782,481.393,224.613,227.926,-1.248)
 for(let j=0;j<4;j++)boards(479.126,480.453,227.926+j*.299,228.225+j*.299,-1.248-.167*(j+1))
 for(let x of [479.138,480.458]){
  const end=x<480?478.777:481.385
  box(p,x,-1.003,227.923,.076,1.063,.08,wood)
  box(p,(x+end)/2,-.475,227.923,Math.abs(end-x)+.077,.065,.12,wood)
  beam(p,[x,-.487,227.923],[x<480?x-.345:x+.648,-1.237,227.923],.041,wood)
  recordParcel(p,(x+end)/2,227.923,Math.abs(end-x)+.07,.081,false,2)
  if(x<480){
   box(p,x,-1.462,229.125,.077,.98,.081,wood)
   box(p,x,-.734,228.524,.084,.057,1.338,wood).rotation.x=.414
  }
 }
 // Vertical boards overlap the bank below the landing. Two rails and
 // a diagonal lattice face the more sheltered side with the red chairs.
 const screen=group(481.419,0,227.626,Math.atan2(1.618,.603),p)
 for(let x of [.028,1.706]){
  box(screen,x,-.837,0,.128,2.381,.128,0x8c8060,'wood')
  box(screen,x,.361,0,.153,.041,.157,0xb8a579)
 }
 for(let i=0;i<13;i++)box(screen,(i+.5)*.133,-.465,0,.13,1.59,.035,pick([0x9f947b,0x958972,0xaa9c82,0x948771]),'wood')
 for(let y of [-1.169,-.511,.286])box(screen,.864,y,-.071,1.733,.079,.064,wood,'wood')
 recordParcel(screen,.86,0,1.727,.132,false,2)
 boards(482.022,485.558,224.606,226.036,-1.645)
 boards(483.047,485.567,226.036,226.371,-1.783)
 function chair(x,y,z,a,c){
  const q=group(x,y,z,a,p)
  for(let k=-3;k<=3;k++){
   const h=.647-.01*k*k
   box(q,k*.081,.337,.028,.074,.044,.494,c).rotation.x=-.124
   box(q,k*.08,.314+h/2,-.256,.071,h,.051,c).rotation.x=-.29
   box(q,k*.095,.314+h*.91,-.369,.076,h*.178,.047,c).rotation.z=-k*.052
  }
  for(let s of [-1,1]){
   box(q,.287*s,.262,.176,.056,.551,.057,c)
   box(q,.281*s,.178,-.162,.042,.626,.076,c).rotation.x=.982
   box(q,s*.289,.556,.023,.121,.05,.56,c)
  }
  recordParcel(q,0,-.039,.639,.597,false,2)
 }
 chair(479.437,-1.248,225.946,.527,0xc64749)
 chair(481.117,-1.248,225.287,-.223,0x55b6c7)
 chair(483.234,-1.645,225.071,.213,0x849da8)
 chair(484.591,-1.645,225.077,-.292,0xbe3e3f)
 post(p,483.923,-1.472,225.332,.157,.343,0x526761)
 post(p,483.923,-1.292,225.332,.204,.031,0x384344)
 seed=save
}
