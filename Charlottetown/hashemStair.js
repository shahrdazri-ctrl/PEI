// Street View source: Open flight behind Hashem’s (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=KHkcyXrh7MCkHBucfpLAzg&heading=197.5&pitch=0.5&fov=25.53
// Looking up the lane, only the first Cumberland viewpoint can
// see most of the staircase. The depth is constrained by the back
// wall, measured from two viewpoints. Run and rise remain estimates.
const backSteps=group(295.527,0,98.098,pi/2,euston)
{
 const p=backSteps,timber=0x7b7064,worn=0x978879,edge=0x615952
 const foot=.905,rise=.186,run=.244,n=16,deck=foot+rise*n
 const at=t=>foot+rise*t
 function postAt(x,t,y,Y,c=timber){
  box(p,x,(y+Y)*.5,-run*t,.093,Y-y,.094,c,'wood')
  for(let v of [.083,.142])post(p,x,Y-v,-run*t+.049,.008,.007,iron).rotation.x=pi*.5
 }
 // Two planks per tread, open behind, held by the stringers.
 for(let j=0;j<n;j++){
  const z=-run*j,h=at(j+1)
  const topTint=pick([0x998571,0x8b7a6b,0x918171])
  for(let k=0;k<2;k++){
   const Z=z-.13*k-.033
   box(p,.508,h-.024,Z,1.164,.048,.126,topTint,'wood')
   for(let x of [.061,.94])post(p,x,h+.001,Z,.007,.004,iron)
  }
  box(p,.499,h-.038,z+.031,1.178,.017,.013,edge,'wood')
  for(let x of [.028,.988]){
   box(p,x,h-.078,z-.083,.063,.083,.211,edge,'wood')
   post(p,x,h-.055,z+.033,.011,.023,0x665a49).rotation.x=pi/2
  }
 }
 for(let x of [.022,1.003]){
  entranceBoard(p,[x,.796,.084],[x,3.74,-3.926],.094,.176,timber)
  entranceBoard(p,[x,at(0)+.827,.184],[x,deck+.872,-3.943],.109,.072,worn)
  entranceBoard(p,[x,at(0)+.35,.066],[x,deck+.459,-3.864],.044,.087,timber)
  for(let t of [1.064,8.116,15.273]){
   postAt(x,t,t<2?.832:at(t)-.134,at(t)+.936)
  }
  const out=x<.5?-.054:.054
  for(let t of [1.064,8.116,15.273])for(let dy of [.046,.469]){
   post(p,x+out,at(t)+dy,-t*run,.017,.011,aluminium).rotation.z=pi*.5
  }
 }
 // Low transverse board across the two runners at the asphalt.
 box(p,.508,.967,.012,1.122,.138,.078,0x6b6055,'wood')
 box(p,.511,.903,.038,1.226,.038,.112,edge,'wood')
 for(let x of [.022,1.003])post(p,x,.976,.055,.015,.012,iron).rotation.x=pi*.5
 // Deep landing joist and front support behind the outer rail.
 for(let x of [.033,.994]){
  box(p,x,2.326,-3.884,.118,2.997,.126,0x655d55,'wood')
  box(p,x,2.352,-5.124,.108,3.066,.126,edge,'wood')
  box(p,x,3.737,-4.489,.108,.208,1.426,timber,'wood')
 }
 for(let j=0;j<10;j++){
  box(p,.485,deck-.026,-3.94-.135*j,1.248,.051,.131,
   pick([worn,timber,0x806f59]),'wood')
 }
 box(p,.492,3.737,-3.867,1.268,.196,.088,worn,'wood')
 for(let z of [-3.911,-4.514,-5.146])box(p,1.023,4.306,z,.082,1.031,.092,timber,'wood')
 for(let y of [4.343,4.811]){
  box(p,1.023,y,-4.52,.101,.073,1.378,worn,'wood')
  box(p,.485,y,-5.135,1.132,.078,.102,worn,'wood')
 }
 // Narrow lower sash seen in the gap behind the handrail.
 hashemSash(rear,1.247,2.371,.754,.845,5)
 recordParcel(p,.504,-2.569,1.158,5.381,false,1)
}
