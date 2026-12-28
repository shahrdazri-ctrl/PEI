// Street View source: Twin heat pumps by the gate (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=1auXX0d6WFtwZrvPryeP5w&heading=317&pitch=2&fov=43.67
// Two units under each end gable. The pipe turns over at the top of
// the upper sash. The meter pair and its wiring face Edward.
{
 const save=seed,p=cedarFront,grey=0x918c81,cream=0xf1e9db
 seed=472347
 for(let [q,s] of [[cedarSouth,-1],[cedarNorth,1]]){
  for(let a of [2.893,.719]){
   const x=s*a
   const frame=group(x,-1.314,.035,0,q)
   heatPump(frame,0,1.048)
   for(let u of [-.341,.343]){
    box(frame,u,.694,.267,.056,.064,.465,grey)
    beam(frame,[u,.206,.074],[u,.685,.481],.018,grey)
   }
   for(let j of [-1,1]){
    beam(frame,[.441,.935,.213],[.485,.553+j*.027,.169],.014,iron)
    beam(frame,[.485,.553+j*.027,.169],[.482,.469+j*.033,.023],.014,iron)
   }
   box(frame,.49,1.289,.081,.112,.202,.071,grey)
   recordParcel(q,x,.267,.877,.522,false,2)
  }
  const x=-s*.176
  post(q,x,1.854,.081,.049,5.063,cream)
  beam(q,[x,4.388,.081],[x-s*(s>0?1.067:.263),4.388,.081],.048,cream)
  for(let h of [.361,2.547,4.286])post(q,x,h,.081,.056,.022,grey)
  beam(q,[x,-.662,.081],[x+s*.409,-.811,.223],.036,cream)
 }
 for(let x of [-.448,-.257]){
  box(p,x,.485,.081,.171,.236,.146,0x725b46)
  post(p,x,.531,.193,.083,.126,grey).rotation.x=pi/2
  post(p,x,.531,.265,.062,.022,0xd0cdb9).rotation.x=pi/2
  post(p,x,.537,.278,.024,.01,0x9f9d93).rotation.x=pi/2
  post(p,x,-.337,.132,.021,1.53,iron)
 }
 post(p,-.448,2.059,.138,.034,2.956,0x835138)
 for(let y of [.858,1.687,2.96,3.381])post(p,-.448,y,.138,.04,.027,iron)
 beam(p,[-.448,3.533,.138],[-.451,3.601,.197],.033,iron)
 for(let k=0;k<2;k++){
  part(p,new T.TorusGeometry(.106,.009,5,23),-.319,-.056,.169+k*.024,1,1,1,0x282429)
  serviceLine(euston,[450.815,6.058-.191*k,228.329],[454.647,7.561-.234*k,220.59],.506,.009,0x272322)
 }
 for(let k=0;k<6;k++){
  part(cedarSouth,new T.TorusGeometry(.155+.011*k,.015,6,26),-3.643,-.069,.171+k*.017,1,1,1,k%2?0x296344:0x28553d)
 }
 box(cedarSouth,-3.632,-.03,.126,.106,.319,.251,grey)
 beam(cedarSouth,[-3.63,-.086,.14],[-3.296,-.086,.139],.025,grey)
 beam(cedarSouth,[-3.831,-.079,.18],[-3.802,-.846,.236],.016,0x346549)
 seed=save
}
