// Street View source: Porch at 190B (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=w_jKuugVT53gxBipEeA8xQ&heading=9&pitch=0&fov=30.33
// From the driveway the low rail turns into the tall post below
// a shallow hip. White pierced scroll work spans the footpath end.
{
 const paint=0x4b6076,board=0x6e6557,base=.423,h=3.493
 const porch=group(-1.318,.345,.074,0,lane)
 cornDoor(porch,-2.521,base,true)
 for(let x of [2.037,4.404])sash(porch,x,2.026,.823,1.527)
 box(q,3.49,1.851,.146,.424,.191,.166,0x394b58)
 box(q,3.49,1.951,.171,.451,.043,.187,0x28374c)
 decal(q,3.498,2.283,.104,.363,.141,'190 B','rgba(0,0,0,0)','#232933')
 box(q,3.493,2.791,.087,.212,.269,.028,0xf3f4ec)
 lightFixture(porch,-1.871,2.684,.083)
 box(porch,0,.004,.661,7.083,.701,1.496,0x514738,'wood')
 for(let j=0;j<48;j++){
  const x=-3.462+.147*j
  box(porch,x,.373,.681,.144,.074,1.446,pick([0x877a6b,0x756956,0x82776c,0x85715d]),'wood')
 }
 for(let i=0;i<3;i++){
  const x=-3.711-i*.292,y=.26-i*.166
  box(porch,x,y*.5-.182,.673,.304,y+.369,1.386,0x5c554b,'wood')
  box(porch,x,y,.673,.326,.054,1.427,0x958572,'wood')
 }
 const turnPosts=[-3.449,-.21,3.349]
 for(let x of turnPosts){
  const u=group(x,base,1.303,0,porch)
  for(let [y,t,bottom] of [[0,.16,.841],[.837,.142,.227],[1.081,.103,1.403],[2.456,.141,.29],[2.731,.159,.278]]){
   box(u,0,y+bottom*.5,0,t,bottom,t,paint,'wood')
  }
  for(let y of [.818,.993,1.071,2.444,2.607,2.744])box(u,0,y,0,.168,.057,.172,slate,'wood')
 }
 for(let y of [.503,1.187,1.248])box(porch,0,y,1.322,6.969,.059,.108,y===1.248?board:paint,'wood')
 for(let i=0;i<35;i++){
  const x=-3.317+i*.19
  if(Math.abs(x+.213)<.101)continue
  box(porch,x,.841,1.323,.052,.667,.048,paint,'wood')
  for(let s of [-1,1]){
   box(porch,x,.848+s*.199,1.321,.087,.17,.064,slate,'wood')
   post(porch,x,.849+s*.146,1.319,.059,.063,paint)
   box(porch,x,.849+s*.171,1.322,.081,.081,.057,paint).rotation.z=pi*.25
  }
 }
 // The peaks on the edge brackets are not solid triangles. Follow
 // each curl with a bent rail and cut light through the middle.
 function fret(e,len,tint){
  box(e,0,-.019,0,len,.043,.057,tint)
  for(let s of [-1,1]){
   const x=s*(len*.5-.019)
   const at=(a,b)=>[x-s*a,-b,0]
   beam(e,at(0,0),at(0,.357),.021,tint)
   const curve=t=>at(.330*(1-Math.cos(t*pi/2)),.328*(1-Math.sin(t*pi/2)))
   for(let j=0;j<9;j++)beam(e,curve(j/9),curve((j+1)/9),.023,tint)
   for(let [u,t] of [[.074,.069],[.063,.232],[.24,.067]]){
    const curl=j=>{const angle=j*pi*2.349,r=.069-.044*j;return at(u+r*Math.cos(angle),t+r*Math.sin(angle))}
    for(let j=0;j<12;j++)beam(e,curl(j/12),curl((j+1)/12),.012,tint)
   }
  }
  for(let x of [-.078,.078])box(e,x,-.052,0,.044,.112,.048,tint).rotation.z=x*6
  box(e,0,-.096,0,.079,.078,.051,tint).rotation.z=pi*.25
 }
 fret(group(-3.479,3.186,.655,-pi/2,porch),1.189,trim)
 for(let x of [-1.814,1.556])fret(group(x,3.195,1.296,0,porch),x>0?3.394:3.064,0xa6b1b1)
 const cap=group(-.013,0,1.597,0,porch)
 box(cap,0,3.313,-.831,7.476,.218,1.708,paint)
 hip(cap,7.103,1.543,h,.652,charcoal)
 // The pipe turns twice below the eave, in front of the post.
 const pipe=[[-3.734,3.514,1.791],[-3.734,3.318,1.763],[-3.618,3.186,1.429],[-3.589,.491,1.424],[-3.616,.387,1.496],[-3.65,.325,1.568]]
 for(let i=1;i<pipe.length;i++)beam(porch,pipe[i-1],pipe[i],.043,trim)
 post(q,a,5.139,.128,.049,2.717,trim)
 beam(q,[a,3.801,.124],[a+.196,3.652,.16],.046,trim)
 for(let x of [-.637,.061]){
  const bin=group(x,.407,.589,.053,porch)
  box(bin,0,.458,0,.583,.886,.578,0x20252a)
  box(bin,0,.932,0,.654,.095,.649,0x16161b)
  for(let s of [-1,1])post(bin,.274*s,.092,-.194,.09,.071,0x15171a).rotation.z=pi*.5
 }
 box(porch,-1.316,.773,.647,.383,.734,.594,0x856443,'wood')
 recordParcel(porch,-.044,.717,7.112,1.468,false,1)
 // The path has separate square slabs and a thin grass verge.
 const ramp=z=>.045+.181*softstep(9.646,13.059,z)
 gardenSurface(p,-143.337,-140.939,9.531,14.265,(x,z)=>[.013+(ramp(z)-.012)*softstep(-143.341,-142.762,x)*softstep(-140.932,-141.449,x)])
 for(let j=0;j<7;j++){
  const z=9.796+j*.523
  box(p,-142.062+.053*Math.sin(j),ramp(z)+.012,z,.696,.077,.511,j%3?0xb8a99b:0x9a8c83,'cement').rotation.y=.023*(j-3)
 }
 for(let [x,z,r,h] of [[-140.441,13.113,.681,1.089],[-137.628,13.119,1.313,2.241],[-136.432,12.672,1.264,2.252],[-134.426,11.603,.947,1.831],[-134.872,10.128,.961,1.589]]){
  plant(p,x,z,r,h,0x415723)
 }
 onSite(p,-134.827,10.071,(x,s)=>tree(x,s,12.201,3.577,0x475d2a,22,1.283,.244))
 gardenFringe(p,[-141.381,13.227],[-135.422,12.775],.515,.473,474,[0x41612a,0x53692e,0x596523])
 for(let x of [-140.233,-139.166,-138.357])hostaClump(p,x,.059,12.71,.566,.498,0x446e2d,0x97a657,29)
}
