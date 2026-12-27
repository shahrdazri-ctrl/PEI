// Street View source: Walthen courtyard South (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=3EtYZOmRZ3z74ykUqsNrbw&heading=65&pitch=0&fov=100
// South wing of the courtyard, behind a pair of weeping beeches and
// a purple pop-up canopy. The rounded two-storey bay is panelled between
// each sash and returns to a long, columned gallery.
{
 const m=group(-139.593,0,22.875,pi,p)
 const color=0xe3e1db,roofColor=0x68696b
 walls(m,12.776,14.105,7.567,color,.586)
 hip(m,12.939,14.416,7.814,3.146,roofColor)
 for(let [x,z,a] of [[.819,-.696,0],[-5.667,-5.606,-pi*.5],[5.74,-4.984,pi*.5]]){
  const v=group(x,0,z,a,m)
  box(v,0,8.566,-1.151,2.451,1.728,2.371,color,'side')
  pane(v,0,8.806,.177,1.437,1.089,2)
  hip(v,2.442,2.591,9.464,.556,0x777776)
 }
 for(let x of [-3.601,2.361])chimneypot(m,x,11.269,x>0?-3.935:-5.034,.596,3.674,0x7b4436)
 const tower=group(-4.242,0,1.668,0,m)
 for(let [x,z,a,w] of [[0,0,0,1.664],[-1.421,-.474,-.751,1.532],[1.412,-.474,.75,1.566],[-2.016,-1.358,-pi*.5,.964],[2.005,-1.359,pi*.5,.991]]){
  let side=group(x,0,z,a,tower)
  box(side,0,3.934,-.194,w+.133,7.05,.447,0xe3e4df,'side')
  for(let h of [2.673,6.002])pane(side,0,h,.091,w*.678,1.751,w>1.55?2:1)
  for(let h of [1.551,3.904,4.845,7.147])box(side,0,h,.127,w+.196,.108,.146,white)
  for(let x of [-1,1])box(side,x*w*.486,3.894,.119,.132,6.638,.183,0xebe9df)
 }
 for(let y of [3.97,7.451])box(tower,0,y,-1.142,4.112,.172,2.358,white)
 hip(group(0,0,.116,0,tower),3.876,2.997,7.527,1.516,0x797879)
 door(m,.986,.774,.136,0x8f5b41,true)
 door(m,1.36,4.486,.091,0xe0e2dd)
 for(let x of [-.74,3.826])for(let y of [2.45,5.953])pane(m,x,y,.118,1.189,1.634)
 for(let [x,z,yaw] of [[-6.456,-6.911,-pi*.5],[6.478,-6.988,pi*.5]]){
  let a=group(x,0,z,yaw,m)
  for(let z of [-4.866,-.233,2.465])for(let y of [2.371,5.961])pane(a,z,y,.11,.891,1.413)
 }
 for(let y of [.689,4.314]){
  box(m,2.172,y,1.235,8.468,.234,2.485,0xd0c8bb,'wood')
  box(m,2.168,y,2.538,8.527,.327,.125,white)
  apartmentRail(m,-.872,y+.116,2.441,2.158)
  apartmentRail(m,4.451,y+.116,2.441,3.712)
  apartmentRail(m,6.212,y+.13,1.154,2.334,pi*.5)
 }
 apartmentRail(m,1.324,4.438,2.453,2.365)
 steps(m,1.343,2.454,.807,2.383,4,.277,0xb3ac94)
 for(let u of [-1.781,.201,2.53,6.134]){
  post(m,u,2.572,2.248,.087,3.553,0x884331)
  post(m,u,5.91,2.257,.067,3.183,white)
 }
 porchRoof(m,2.036,7.477,8.737,2.756,.538,0x767775)
 // Small, folded flag at the upper rail.
 beam(m,[2.106,5.465,2.463],[2.819,6.572,2.839],.016,0x9a8265)
 for(let k=0;k<12;k++){
  const pt=(i,j)=>[2.819+i*.083-.374*j,6.571-.585*j-i*.047+.066*Math.sin(i*.492),2.835-.173*j+.143*Math.sin(i*.709)]
  face(m,[pt(k,0),pt(k+1,0),pt(k+1,1),pt(k,1)],k<3||k>=9?0xb63638:0xe4dbd1)
 }
 const maple=[[0,1],[.17,.642],[.352,.747],[.283,.146],[.578,.447],[.604,.253],[.925,.324],[.833,.018],[.966,-.06],[.473,-.485],[.55,-.66],[.047,-.578],[.055,-.967],[0,-.967]]
 const pt=(i,s)=>{
  let [u,t]=maple[i],k=6+u*s*2.67,j=.507-t*.412
  return [2.819+k*.083-.374*j,6.571-.585*j-k*.047+.066*Math.sin(k*.492),2.863-.173*j+.143*Math.sin(k*.709)]
 }
 for(let i=1;i<maple.length;i++)for(let s of [-1,1])face(m,[[3.129,6.017,2.703],pt(i-1,s),pt(i,s)],0xb33134)
 // Twin trees that arch over the path.
 clippedHedge(p,-131.673,8.161,-139.775,8.267,1.094,.632,0x445021)
 clippedHedge(p,-143.146,8.24,-155.43,8.233,1.044,.632,0x4b5d2d)
 clippedHedge(p,-131.74,8.362,-132.171,21.559,1.014,.58,0x425b2a)
 borderPath(p,-141.115,7.442,-140.893,19.272,1.816,0xab9a86)
 for(let x of [-139.37,-142.396]){
  const [X,Z]=axis(p,x,10.343)
  const prev=treeSeed(X,Z),{place,woodPath}=trunk(X,Z)
  const point=(dx,y,dz)=>v(X+dx,y,Z+dz)
  woodPath([point(0,-.04,0),point(.03,.372,0),point(.121,1.551,.122),point(.069,2.55,.168),point(.323,3.849,.236),point(.219,4.278,.387)],[.512,.369,.342,.298,.213,.127],10)
  for(let i=0;i<15;i++){
   let a=i*2.4,H=range(3.596,4.956),d=range(1.57,2.853)
   let loc=(t,y)=>point(Math.sin(a)*t*d+.176,y,Math.cos(a)*t*d+.16)
   const end=loc(1,H-2.218)
   woodPath([loc(0,2.774),loc(.356,H-.162),loc(.687,H),loc(.911,H-.382),loc(.987,H-1.183),end],[.155,.106,.077,.056,.039,.013],6)
   for(let j=0;j<8;j++){
    let t=j/7,r=loc(.534+t*.463,H-2.321*t*t-.097)
    let w=range(.328,.7)
    spray(r.x,r.y,r.z,w,w*.959,w,pick([0x405327,0x475125,0x344521,0x36401d]))
   }
  }
  spray(X,4.168,Z,1.032,1.173,1.336,0x4a5729)
  place()
  seed=prev
 }
 permitSign(p,-138.782,7.837,pi-.189)
 const gazebo=group(-135.836,0,12.216,-.141,p)
 for(let s of [-1,1]){
  for(let j of [-1,1]){
   post(gazebo,1.594*s,1.148,1.593*j,.021,2.298,0x4a4043)
   beam(gazebo,[.869*s,2.397,1.601*j],[1.594*s,1.885,1.594*j],.022,0x5f504f)
   beam(gazebo,[.568*s,.024,.751*j],[-.342*s,.758,.751*j],.062,0x604c3a)
  }
  for(let k of [-1,1])box(gazebo,s*.608+k*.078,.434,0,.142,.063,2.041,0x876546,'wood')
 }
 for(let i=0;i<4;i++){
  let q=group(0,0,0,i*pi*.5,gazebo)
  face(q,[[-1.719,2.286,1.719],[1.719,2.286,1.719],[0,2.893,0]],0x725882)
  box(q,0,2.172,1.715,3.454,.243,.049,0x765a83)
  box(gazebo,-.272+.179*i,.779,0,.174,.069,2.069,0x93714e,'wood')
 }
 gardenFringe(p,[-132.147,10.415],[-132.543,12.116],.529,1.462,762,[0x506626,0x8b893e,0x605823])
 plant(p,-134.042,16.524,1.61,5.748,0x9dba37)
 plant(p,-148.615,12.826,2.137,5.688,0x445028)
}
