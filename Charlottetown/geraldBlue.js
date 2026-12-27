// Street View source: Blue sunporch (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=SUVns7ElgfYwniHzeggOlw&heading=26&pitch=4&fov=82.46
// Blue paired house. The screened porch on the west and the smaller
// entry on the east have separate roofs and raised lime timber stairs.
{
 const blue=0x7698be,lime=0x95b84e,wall=0x7198c3,ironBlue=0x465563
 const q=group(100.98,0,-4.211,-.015,p)
 const w=10.189,d=7.844
 walls(q,w,d,6.382,blue,.364)
 box(q,0,3.376,.017,w,5.938,.03,blue,'cedar')
 const ridge=group(-w*.5,0,-d*.5,-pi*.5,q)
 gable(ridge,d,w,6.382,3.111,blue,ironBlue,null,'tin')
 const east=group(w*.5,0,-d*.5,pi*.5,q)
 for(let s of [-1,1]){
  const x=s<0?-2.673:1.606
  pane(q,x,2.409,.058,1.429,1.417,2)
  pane(q,x,5.442,.072,1.414,1.28,2)
  box(q,x,2.877,.155,1.234,.267,.021,0x9a9184)
  for(let j of [-1,1]){
   box(q,x+.329*j,2.921,.193,.568,.256,.031,0xb3b0a6)
   box(q,x+.357*j,2.705,.212,.674,.061,.04,white)
  }
 }
 box(q,1.99,5.212,.32,.542,.398,.604,0x8d8c87)
 for(let j=0;j<8;j++)box(q,1.99,5.063+j*.042,.625,.462,.018,.032,0x5a5c5a)
 pane(ridge,1.455,7.398,.071,1.194,.609,2)
 pane(ridge,-1.871,6.061,.08,.686,1.293)
 pane(ridge,-.23,8.366,.077,.469,.821)
 pane(east,-1.961,5.326,.094,.777,1.236)
 pane(east,.223,7.679,.056,.667,.816)
 for(let [x,b,t,flip] of [[-5.997,1.882,'31',-1],[5.901,1.707,'33',1]]){
  const entry=group(x,0,-.565,0,q)
  const depth=flip<0?8.712:6.154
  walls(entry,b,depth,3.352,wall,.423)
  if(flip<0){
   let end=group(-b*.5,0,-depth*.5,-pi/2,entry)
   hip(end,depth,b,3.373,1.044,0x434f56)
   pane(end,-3.614,2.201,.117,.581,1.371)
   pane(end,.725,2.189,.094,6.433,1.431,8)
   for(let j=0;j<8;j++){
    let u=-2.089+j*.802
    box(end,u,2.16,.192,.771,.029,.026,white)
    box(end,u,2.145,.19,.03,1.404,.03,white)
    box(end,u,2.758,.184,.751,.289,.026,j===4?0x997377:0x98918b)
    for(let k=0;k<3;k++){
     let col=pick([0x954756,0x536993,0x8e7a4d,0x7d8756])
     post(end,u-.27+.233*k,1.585,.178,.063,range(.111,.179),col)
    }
   }
   box(entry,0,1.88,.007,b+.015,2.937,.043,blue,'cedar')
  }else{
   const outer=group(b*.5,0,-depth*.5,pi*.5,entry)
   gable(outer,depth,b,3.391,1.943,blue,ironBlue,null,'tin')
   pane(outer,.985,4.11,.069,.659,.936)
  }
  const u=.156*(-flip)
  door(entry,u,.66,.078,0xe7ebe6)
  for(let k of [-1,1])box(entry,u+.112*k,2.056,.231,.015,.933,.034,0xcccfbf)
  wallLantern(entry,u-.731*flip,2.564,.165)
  box(entry,u+.723*flip,1.763,.124,.371,.172,.17,0x353434)
  channelLetters(entry,u+.735*flip,1.993,.164,.243,.159,t,'#f2eee6','600')
  drain(entry,flip*(b*.5+.02),3.391)
  const walk=group(u,0,.049,0,entry)
  box(walk,0,.332,.523,1.26,.606,.978,lime,'wood')
  box(walk,0,.658,.461,1.342,.043,.841,0x8a896d,'wood')
  for(let j=0;j<3;j++){
   let top=.648-(j+1)*.165,z=1.171+.298*j
   box(walk,0,top*.5,z,1.237,top,.306,lime,'wood')
   box(walk,0,top,z,1.248,.019,.24,0x8b8e68,'wood')
  }
  for(let s of [-1,1]){
   let x=s*.59
   beam(walk,[x,1.552,.071],[x,1.552,.889],.046,lime)
   beam(walk,[x,1.552,.889],[x,1.005,1.853],.046,lime)
   for(let j=0;j<=12;j++){
    const z=.149+.142*j,y=1.517-.55*Math.max(0,z-.865)
    box(walk,x,y-.451,z,.067,.91,.071,lime,'wood')
   }
   box(walk,x,.576,1.844,.083,.914,.095,lime,'wood')
  }
 }
 meterRail(q,3.66,1.522,2,6.521)
 const fan=group(4.516,0,.531,0,q)
 box(fan,0,.938,0,.932,1.033,.422,0xd5d3cb)
 box(fan,0,.321,0,.975,.06,.545,white)
 for(let s of [-1,1])for(let t of [-1,1])box(fan,s*.436,.184,t*.204,.046,.361,.048,white)
 post(fan,-.058,.895,.23,.368,.041,0x6e7377).rotation.x=pi*.5
 for(let i=1;i<7;i++){
  const r=.054*i
  part(fan,new T.TorusGeometry(r,.009,3,20),-.058,.895,.258,1,1,1,0xbababc)
 }
 post(fan,-.058,.895,.282,.088,.072,0x9f9f9d).rotation.x=pi*.5
 for(let [[x,y,z],[a,b,c]] of [[[4.411,1.13,.31],[4.24,1.539,.208]],[[4.24,1.539,.208],[3.996,2.856,.159]],[[3.996,2.856,.159],[3.858,3.09,.13]]])beam(q,[x,y,z],[a,b,c],.048,white)
 for(let x of [-.223,2.917]){
  box(q,x,3.661,.15,.23,.239,.136,0x7e8382)
  serviceLine(q,[x,3.484,.165],[2.924,1.872,.182],.529,.014)
 }
 for(let x of [-3.54,-2.987])container(q,x,.859,x<-3.6?0x24533b:0x2d3238)
 for(let x of [.416,.942,2.707]){
  post(q,x,.127,.829,.144,.234,0x333136)
  post(q,x,.229,.829,.157,.045,0x282725)
 }
 let b=group(0,0,0,0,q)
 for(let [x,z,u,v] of [[-7.197,-9.8,-6.937,.83],[4.489,1.422,5.491,1.247]])beam(b,[x,.082,z],[u,.063,v],.041,stone)
 // Two parallel drives, initially only separated by a seam.
 apronLot(p,90.681,94.181,-23.092,-2.647,0xb2a698,'road',.0298)
 apronLot(p,87.141,90.689,-19.579,-2.514,0xc7b6a3,'washed',.0288)
 apronLot(p,90.501,105.074,-25.291,-16.734,0xb3a798,'lot',.0289)
 park(p,88.886,-12.817,pi-.069,0xa83432,0)
 park(p,99.272,-19.511,pi*.518,0x20272e,0)
 fence(p,75.345,-3.559,87.167,-3.051,.949,0x998d80)
 fence(p,75.32,-3.529,75.022,-12.476,1.022,0xa39680)
 for(let x of [78.393,81.648,85.263])plant(p,x,-7.382,4.059,range(9.12,14.69),pick([0x567724,0x345621,0x3f6123]))
 plant(p,83.774,-4.947,1.749,4.856,0x426020)
 // Seed heads visible over the gatepost
 for(let j=0;j<8;j++){
  const x=range(86.677,87.196),z=range(-4.117,-3.113),y=range(.829,2.364)
  beam(p,[x,.014,z],[x+.287,y,z-.053],.017,0x628534)
  for(let i=0;i<5;i++){
   let pos=i/6
   part(p,new T.IcosahedronGeometry(1,0),x+.287*pos,y*pos+.122,z,.084,.137,.052,0x517023).rotation.z=range(.39,1.38)
  }
  post(p,x+.287,y,z-.056,.114,.039,j%3?0x846038:0xf5ca27).rotation.x=pi*.39
  post(p,x+.287,y+.007,z-.033,.079,.055,0x553b25).rotation.x=pi*.39
 }
}
