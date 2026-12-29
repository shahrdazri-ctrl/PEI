// Street View source: Gospel Hall on Upper Prince (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=iAnxXQ6pjBMxJy6S9sNCYQ&heading=251.89&pitch=1.572&fov=43.29
// Upper Prince runs along local X. The wall lies just off the road
// axis. Work from its front face, with the clipped hedges on the left.
// See measurements/gospelHall.json and qa/summer_crossing.py.
{
 const saved=seed
 seed=23141451
 const hall=group(-106.937,0,-26.904,-.017,p)
 const half=9.053,depth=9.818,clay=0xbc6250,trim=0xf3f2e9,metal=0xd6d6cc,steel=0x29292a
 const rear=group(0,0,-depth,pi,hall),end=group(-half,0,0,-pi/2,hall),far=group(half,0,0,pi/2,hall)
 const soot=0x343634
 recordParcel(hall,0,-depth*.5,2*half,depth)
 box(hall,0,.055,-depth*.5,2*half-.017,.292,depth-.016,0xbba493,'cement')
 function whiteBoard(q,x,a,b,w,z=-.054){
  // Narrow lap siding between the sashes. Keep the shadow lines shallow.
  box(q,x,(a+b)*.5,z-.027,w,b-a,.052,0xeeeadd)
  const n=Math.max(1,Math.round((b-a)/.099)),h=(b-a)/n
  for(let j=0;j<n;j++){
   const y=a+h*(j+.5)
   box(q,x,y,z,w,h-.0018,.012,j%4===1?0xeae7dd:0xf2efe3).rotation.x=-.065
  }
 }
 function sash(q,x,w,a,b,divide,pane,blind=false){
  const h=b-a,mid=(a+b)/2
  box(q,x,mid,-.122,w+.001,h,.049,0x1b1f21)
  for(const side of [-1,1]){
   const u=x+side*(w*.5-.026)
   box(q,u,mid,-.052,.052,h,.085,trim)
   box(q,u-side*.042,mid,-.059,.042,h-.036,.048,metal)
  }
  for(const [i,[lo,hi]] of [[a+.069,divide],[divide,b-.07]].entries()){
   const y=(lo+hi)*.5,z=i?-.082:-.061
   part(q,plane,x,y,z,w-.157,hi-lo,1,pane[i],'glass')
   if(blind&&i){
    // The scalloped blind is visible only at the outer basement light.
    for(let j=0;j<15;j++){
     const d=(w-.178)/15,u=x+(j-7)*d,k=.146+.015*Math.cos(j*2.64)
     box(q,u,hi-k/2,z+.011,d+.001,k,.017,j%2?0xd8d7c8:0xf0efe6).rotation.y=j%2?.185:-.185
    }
   }
  }
  for(let y of [a+.032,b-.032])box(q,x,y,-.054,w,.064,.078,trim)
  box(q,x,divide,-.039,w-.111,.047,.073,trim)
  box(q,x,a-.009,-.035,w+.017,.025,.115,metal)
 }
 function stack(q,x,w,n,back){
  const sill=back?.254:n===0?.169:.119,lintel=back?1.221:n===0?1.303:1.244
  const high=back?2.747:2.804
  const tints=[0x2a3843,0x2e383c,0x253038,0x2f3539,0x33383a,0x384244]
  if(back&&n===5){
   // Plain lower panel by the gas service, no basement sash.
   box(q,x,(.143+high)/2,-.064,w,high-.143,.05,0xd9d9cf)
   box(q,x+.331,.771,.028,.115,.29,.091,0x99978a)
   for(let k of [-1,1])post(q,x+.333+k*.077,.742,.077,.016,.451,0x86735e)
   box(q,x+.33,.51,.068,.203,.048,.052,0x8e613f)
   post(q,x+.319,.998,.073,.034,.043,0xb25835)
  }else{
   whiteBoard(q,x,.123,sill+.017,w)
   sash(q,x,w,sill,lintel,(lintel+sill)*.5+.026,[0x20292d,0x28343a],!back&&n===4)
   whiteBoard(q,x,lintel,high,w)
  }
  sash(q,x,w,high,4.229,back?3.431:3.49,[tints[n],back?0x434b44:0x414950])
  whiteBoard(q,x,4.229,4.479,w)
  if(back&&!n)box(q,x+.353,1.438,-.024,.112,.142,.061,0xb6b2a0)
 }
 function row(q,openings,back){
  let left=-half
  for(const [n,[x,w]] of [...openings,[half,0]].entries()){
   const a=x-w/2
   const h=!back&&n===0?3.923:4.405
   if(a>left)box(q,(left+a)/2,(h+.143)/2,-.127,a-left,h-.143,.254,clay,'faceBrick')
   if(w&&(back||n>0))stack(q,x,w,back?5-n:n-1,back)
   left=x+w/2
  }
 }
 row(hall,[[-7.292,2.704],[-4.071,1.061],[-1.187,1.062],[1.751,1.06],[4.68,1.064],[7.593,1.078]],false)
 // The first four widths are tied across stations. The two beyond the
 // neighbouring house are projected onto this wall from the rear lawn.
 row(rear,[[-7.702,.93],[-4.821,1.011],[-2.067,1.034],[.874,1.055],[3.91,1.071],[7.046,1.058]],true)
 function light(q,x,y,z,line=0){
  if(line)post(q,x,(line+y)/2,z+.013,.011,line-y,0x797676)
  box(q,x,y+.028,z+.052,.098,.161,.101,steel)
  post(q,x,y+.046,z+.093,.064,.111,0x2f3030)
  post(q,x,y-.048,z+.117,.051,.081,0xfdf8e3,'lamp')
  luminaire(q,x,y-.074,z+.141)
 }
 for(let x of [-2.645,6.138])light(hall,x,3.68,.004,4.363)
 // Gable walls are masonry up to the rake. Only the short entrance
 // end has a white vertical panel. The rear pitch continues past it.
 function rake(q,xs,peak){
  for(let [l,r] of xs)box(q,(l+r)/2,2.018,-.127,r-l,3.751,.254,clay,'faceBrick')
  const [a,h,b]=peak
  face(q,[[a,3.889,0],[b,3.889,0],[b,4.411,0],[h[0],h[1],0],[a,4.381,0]],clay,'faceBrick')
 }
 // Keep the side stack open right up to the gable. The outer plate
 // masks the joint between the brick and the white infill.
 const join=-5.455
 box(end,-depth/2,1.992,-.142,depth,3.699,.284,clay,'faceBrick')
 face(end,[[-depth,3.836,0],[0,3.836,0],[0,3.894,0],[join,6.634,0],[-depth,4.436,0]],clay,'faceBrick')
 rake(far,[[0,6.221],[7.263,depth]],[0,[4.875,6.95],depth])
 // A recessed service leaf sits near the back of the unbroken end.
 const tail=group(6.748,0,0,0,far)
 box(tail,0,2.121,-.038,1.052,3.76,.065,0xe8e7dd)
 for(let u of [-.487,.487])box(tail,u,2.121,.026,.071,3.759,.089,trim)
 box(tail,0,1.995,.009,.892,2.164,.047,0xe3e3de)
 for(let y of [.912,3.102])box(tail,0,y,.042,.969,.062,.082,metal)
 box(tail,.321,1.837,.076,.071,.212,.049,0x7d8081)
 beam(tail,[.324,1.867,.141],[.189,1.867,.141],.016,iron)
 light(tail,0,3.759,.032)
 // Mortar must stay behind the trim and glass on the side wall.
 const insert=group(-4.277,0,.112,0,end)
 whiteBoard(insert,0,.136,.232,1.063)
 sash(insert,0,.994,.247,1.268,.744,[0x222629,0x2c3135])
 whiteBoard(insert,0,1.276,2.791,1.062)
 sash(insert,0,1.001,2.796,4.134,3.443,[0x29333a,0x3e4f59])
 whiteBoard(insert,0,4.137,5.74,1.062)
 const collar=[[-.53,5.739,-.05],[.53,5.739,-.05],[.53,5.795,-.05],[-.53,6.331,-.05]]
 face(insert,collar,0xe8e7d9)
 for(let j=0;j<5;j++){
  const w=1.067-.197*j
  box(insert,-.53+w/2,5.799+j*.095,-.047,w,.012,.017,metal)
 }
 for(let s of [-1,1])box(insert,s*.521,s>0?2.971:3.241,-.028,.032,s>0?5.656:6.197,.048,trim)
 const louvres=[[-5.971,6.284,.019],[-4.925,6.284,.019],[-5.452,6.547,.019]]
 face(end,louvres,soot)
 for(let j=0;j<6;j++)box(end,-5.451,6.295+j*.041,.031,1.044-.158*j,.016,.041,0x74716b)
 light(insert,0,4.669,-.008)
 box(insert,.258,4.686,.004,.512,.023,.029,iron)
 post(insert,.505,5.208,.006,.013,1.068,iron)
 box(insert,-.385,1.537,-.004,.181,.217,.099,0xc1baa8)
 // Grey mast, glass-covered meter and three loose loops of the service.
 post(end,-5.365,2.548,.068,.024,4.496,0xa6a6a2)
 box(end,-5.365,1.519,.093,.222,.348,.17,0x868789)
 post(end,-5.365,1.541,.211,.078,.103,0xb4b3a9).rotation.x=pi/2
 post(end,-5.365,1.541,.271,.065,.022,0xa5b0ac,'glass').rotation.x=pi/2
 post(end,-5.365,4.779,.088,.054,.107,0x858684)
 for(let k=0;k<3;k++){
  const coords=Array.from({length:12},(_,j)=>{
   const t=1.84*pi*j/11
   return [-5.444+k*.021+.131*Math.sin(t)-t*.04,4.562+.223*Math.cos(t)-.037*k,.113+.063*k+.078*Math.sin(t)]
  })
  for(let j=1;j<coords.length;j++)beam(end,coords[j-1],coords[j],.008,soot)
 }
 // The pair of front edges differ by 1.32 m in height. A single
 // north pitch meets both ridges without an exposed gable behind.
 const slate=0xd2d3d0
 function roofSheet(l,r,z0,z1,h0,h1,rawL,rawR){
  const z=(z0+z1)/2,y=(h0+h1)/2,len=Math.hypot(z1-z0,h1-h0)
  const q=group((l+r)*.5,y,z,0,hall)
  q.rotation.x=Math.atan2(h0-h1,z1-z0)
  box(q,0,-.033,0,r-l,.067,len,slate,'roof')
  box(q,0,-.102,0,r-l-.033,.082,len-.022,0xe8e6d9)
  for(const j of [-1,1])if(j<0?rawL:rawR){
   box(q,j*((r-l)/2-.008),-.095,0,.051,.169,len+.012,trim)
   box(q,j*((r-l)/2-.002),-.016,0,.063,.033,len+.018,metal)
   for(let k=1;k<len/.236;k++)box(q,j*((r-l)*.5-.227),-.145,k*.236-len*.5,.405,.006,.009,metal)
  }
 }
 function gutter(l,r,z,y,dir){
  const mid=(l+r)*.5,w=r-l
  box(hall,mid,y-.101,z-.031*dir,w,.163,.107,trim)
  box(hall,mid,y-.087,z+.068*dir,w,.113,.099,metal)
  box(hall,mid,y-.03,z+.082*dir,w+.018,.026,.126,trim)
  box(hall,mid,y-.136,z+.069*dir,w,.031,.094,trim)
 }
 roofSheet(-9.545,9.618,-10.337,-5.472,4.293,6.758,true,true)
 roofSheet(-6.722,9.618,-5.474,-4.88,6.757,7.061,true,true)
 roofSheet(-6.722,9.618,-4.885,.482,7.065,4.342,true,true)
 roofSheet(-9.545,-5.143,-5.476,2.032,6.762,2.981,true,true)
 gutter(-9.548,9.62,-10.337,4.293,-1)
 gutter(-6.722,9.62,.482,4.342,1)
 gutter(-9.545,-5.143,2.032,2.981,1)
 box(hall,1.452,7.062,-4.883,16.361,.052,.175,0xb5b3b2,'roof')
 box(hall,-8.131,6.762,-5.473,2.819,.051,.151,0xb5b3b2,'roof')
 const cheek=group(-6.595,0,0,-pi/2,hall)
 face(cheek,[[-5.472,6.695,0],[.397,3.735,0],[.397,4.274,0],[-4.877,6.965,0]],0xeeeade)
 // Short masonry chimney in the lower roof, black vent, and the large
 // two-stage metal cabinet on the opposite slope. Its visible duct
 // follows the pitch down the roof rather than hovering over it.
 const stacktop=group(-8.62,0,-6.861,0,hall)
 box(stacktop,0,6.679,0,.381,1.438,.513,0xb9644a,'faceBrick')
 box(stacktop,0,7.377,0,.439,.105,.564,0xb26750,'faceBrick')
 box(stacktop,0,7.449,0,.222,.124,.29,0xb98667)
 box(stacktop,0,7.513,0,.166,.009,.227,0x614039)
 post(hall,-7.817,6.412,-6.923,.031,.899,0x353537)
 post(hall,-7.817,6.057,-6.923,.084,.126,iron)
 const plantRoom=group(.427,0,-6.277,0,hall)
 box(plantRoom,0,6.33,0,1.084,1.022,1.539,0x8e9292)
 box(plantRoom,0,6.829,0,1.287,.076,1.743,0xe9ebe1)
 box(plantRoom,0,7.238,.309,1.203,.789,1.041,0xcfcec5)
 box(plantRoom,0,7.174,-.526,1.124,.622,.622,0xbdbcb6)
 box(plantRoom,0,7.648,.309,1.243,.044,1.087,metal)
 box(plantRoom,0,7.494,-.513,1.167,.04,.663,metal)
 for(const s of [-1,1]){
  for(let j=0;j<9;j++)box(plantRoom,.564*s,6.974+j*.049,-.525,.014,.035,.516,iron)
  for(let j=0;j<11;j++)box(plantRoom,.603*s,7.009+j*.044,.32,.018,.026,.789,0x838580)
 }
 box(plantRoom,0,7.176,-.838,1.017,.51,.017,0x20252a)
 for(let j=0;j<16;j++)box(plantRoom,j*.062-.465,7.176,-.853,.022,.501,.014,0x535652)
 box(plantRoom,-.541,6.736,-.583,.107,.243,.143,0xc0bdb1)
 // The two entrance leaves sit flush with the masonry. There is a
 // much narrower fixed pane to their right, with an inset mail slot.
 const entry=group(-7.585,0,.061,0,hall)
 box(entry,.287,1.531,-.148,2.721,2.074,.102,0x151b20)
 for(let x of [-1.014,1.015,1.578])box(entry,x,1.518,-.015,.076,2.085,.152,trim)
 for(let y of [.523,2.536])box(entry,.284,y,-.011,2.68,.071,.143,trim)
 whiteBoard(entry,.29,2.558,3.856,2.704,.016)
 box(entry,.292,2.576,.046,2.689,.048,.055,metal)
 for(let s of [-1,1]){
  const q=group(s*.496,0,.012,0,entry)
  part(q,plane,0,1.558,-.034,.906,1.83,1,0x1e2b32,'glass')
  box(q,0,1.508,-.056,.88,.053,.065,0xa8aead)
  for(let x of [-.45,.45])box(q,x,1.526,.007,.074,1.98,.071,trim)
  for(let [y,h] of [[.625,.112],[2.471,.068]])box(q,0,y,.011,.946,h,.089,trim)
  for(let y of [.833,1.516,2.243])post(q,s*.489,y,.059,.014,.139,0x7d7c79)
  const x=-s*.382
  for(let y of [1.412,1.627])beam(q,[x-s*.06,y,.067],[x-s*.06,y,.136],.015,0x929492)
  for(let r of [-1,1])beam(q,[x+r*.063,1.412,.138],[x+r*.063,1.627,.138],.014,trim)
  for(let y of [1.412,1.627])beam(q,[x-.064,y,.138],[x+.064,y,.138],.014,trim)
 }
 for(let y of [1.036,2.027])part(entry,plane,1.302,y,-.018,.52,.924,1,0x27343a,'glass')
 box(entry,1.299,1.522,.009,.511,.156,.063,0xe5e4de)
 box(entry,1.299,1.541,.053,.253,.056,.034,0xa4a6a3)
 box(entry,1.299,1.537,.072,.23,.011,.011,iron)
 box(entry,.29,.515,.081,2.721,.023,.126,0x9f9e97)
 box(entry,.013,2.817,.065,.155,.223,.077,steel)
 box(entry,.013,2.806,.128,.122,.165,.124,0xf5ecd5,'lamp')
 box(entry,.013,2.908,.123,.163,.041,.168,0x373431)
 luminaire(entry,.013,2.719,.184)
 // Rippled metal under the step between the roof pitches.
 for(let j=0;j<52;j++){
  const z=.291-j*.101,y=4.218-(z-.397)*.51
  box(cheek,z,y-.206,.009,.096,.424,.022,j%2?0xf2eee4:0xeae5da)
 }
 // Concrete steps, square posts on their own pads and a short
 // metal ramp alongside. The slope and treads are walkable.
 const deck=(l,r,t,b,sample)=>{
  const [X,Z]=axis(hall,0,0),m=hall.matrixWorld.elements
  banks.push({X,Z,ca:m[0],sa:-m[2],x1:l,x2:r,z1:t,z2:b,sample:(x,z)=>[sample(x,z)]})
  walkLot(hall,l,r,t,b)
  recordParcel(hall,(l+r)/2,(t+b)/2,r-l,b-t,false,walkDeck)
 }
 const edge=-5.566,high=.508
 for(let [i,[a,b,h]] of [[0,1.156,high],[1.156,1.455,.347],[1.455,1.763,.185]].entries()){
  box(hall,-7.307,h*.5-.008,(a+b)/2,3.482,h+.016,b-a,0xbab4a9,'cement')
  box(hall,-7.307,h-.022,b,3.489,.042,.029,0xd9d3c8,'cement')
  deck(-9.048,edge,a,b,()=>h)
  for(let j=0;j<3;j++){
   const x=[-8.93,-7.32,-5.67][j]+range(-.069,.069)
   box(hall,x,h-.091,b+.002,range(.023,.041),.092,.006,i===1?0x958677:0xa59681,'cement')
  }
 }
 for(let x of [-9.042,-5.631]){
  const q=group(x,0,1.461,0,hall)
  box(q,0,.267,0,.154,.355,.158,0xa3896b,'cement')
  box(q,0,.467,0,.141,.041,.158,0x5c5244)
  box(q,0,1.665,0,.093,2.403,.096,0x384044)
  box(q,0,2.908,0,.157,.137,.139,0x4b5055)
  recordParcel(q,0,0,.133,.142,false,2)
 }
 box(hall,-7.324,2.915,1.448,3.791,.157,.146,metal)
 const rampEnd=-1.665,slope=x=>high-(x-edge)*.471/(rampEnd-edge)
 const rampDeck=group((edge+rampEnd)/2,.245,.607,0,hall)
 rampDeck.rotation.z=-Math.atan2(.471,rampEnd-edge)
 const run=Math.hypot(rampEnd-edge,.471)
 box(rampDeck,0,-.002,0,run,.061,1.119,0xa8a29b,'cement')
 for(let side of [-1,1]){
  box(rampDeck,0,-.051,.534*side,run,.117,.061,0xeeeae2)
  box(rampDeck,0,.027,.536*side,run,.027,.067,metal)
 }
 for(let j=1;j<5;j++){
  const x=edge+.704*j
  box(hall,x,slope(x)*.5-.054,.589,.071,slope(x)-.087,1.084,0xe6e3d9)
  box(hall,x,slope(x)-.051,1.179,.036,.152,.023,0x85827d)
 }
 deck(edge,rampEnd,.029,1.181,slope)
 const guardA=-5.483,guardB=-3.162
 for(let j=0;j<=18;j++){
  const x=guardA+(guardB-guardA)*j/18,r=j%9?.014:.047
  box(hall,x,slope(x)+.528,1.155,r,1.041,r,steel)
 }
 for(let h of [.061,1.046])beam(hall,[guardA,slope(guardA)+h,1.154],[guardB,slope(guardB)+h,1.154],h>1?.023:.014,steel)
 recordParcel(hall,(guardA+guardB)/2,1.155,guardB-guardA,.043,false,2)
 // Narrow landing rail has two pairs of opposed scrolls. The other
 // rail only descends the three steps. Keep the ramp mouth open.
 for(let x of [-9.083,-5.59]){
  beam(hall,[x,1.281,1.057],[x,.968,1.79],.014,steel)
  for(let [z,a,b] of [[1.061,.499,1.29],[1.779,.066,.987]])post(hall,x,(a+b)/2,z,.013,b-a,steel)
  recordParcel(hall,x,1.423,.034,.744,false,2)
 }
 for(let y of [.526,1.28])beam(hall,[-9.082,y,.043],[-9.082,y,1.108],.013,steel)
 for(let j=0;j<9;j++)post(hall,-9.083,.902,.063+j*.126,.008,.751,steel)
 for(let z of [.313,.817])for(let dir of [-1,1]){
  const at=t=>[-9.083,.903+.103*Math.cos(t),z+dir*(.057+.056*Math.sin(t))]
  for(let j=0;j<12;j++)beam(hall,at(j*.503),at((j+1)*.503),.008,steel)
  const turn=t=>[-9.083,.763-.213*t,z+dir*(.081*t*t-.023*t)]
  for(let j=0;j<6;j++)beam(hall,turn(j/6),turn((j+1)/6),.007,steel)
 }
 recordParcel(hall,-9.083,.568,.032,1.091,false,2)
 // Two independent leaders. The outer one runs over the bottom
 // step and discharges past the end of the longest hedge.
 function leader(points){
  for(let k=1;k<points.length;k++){
   const a=v(...points[k-1]),b=v(...points[k]),d=b.clone().sub(a)
   const q=box(hall,...a.lerp(b,.5).toArray(),.067,d.length()+.026,.082,trim)
   q.quaternion.setFromUnitVectors(v(0,1,0),d.normalize())
  }
 }
 leader([[-9.128,2.924,2.102],[-9.128,2.825,2.056],[-9.129,2.645,1.52],[-9.128,2.59,1.47],
  [-9.128,.62,1.468],[-9.129,.495,1.39],[-9.18,.166,.38],[-9.223,.122,.122],[-9.697,.09,.092]])
 leader([[8.594,4.27,.535],[8.593,4.152,.524],[8.597,3.94,.084],[8.597,.546,.084],[8.938,.164,.118]])
 for(let [x,z,heights] of [[-9.124,1.463,[.721,2.469]],[8.59,.079,[.698,1.652,3.829]]]){
  for(let y of heights)box(hall,x,y,z+.008,.131,.022,.109,0xe5e3df)
 }
 // The board is readable as groups of type only. Model the distinct
 // strokes, spacing and glass case. Do not invent meeting times.
 box(hall,-2.644,2.324,.033,.851,1.239,.057,0x73695b)
 box(hall,-2.644,2.324,.074,.811,1.204,.032,0xe4e1d8)
 for(let [offset,width,n] of [[.523,.384,8],[.461,.563,12],[.331,.402,11],[.262,.564,16],[.174,.424,13],
  [.071,.61,16],[-.071,.281,6],[-.169,.635,17],[-.238,.598,16],[-.337,.4,9],[-.429,.625,15],[-.529,.323,8]]){
  for(let j=0;j<n;j++)if(j!==5&&j!==11){
   const h=range(.016,.029)
   box(hall,-2.644+width*((j+.5)/n-.5),2.324+offset+h/2,.092,.013,h,.004,0x817f78)
  }
 }
 for(let x of [-3.039,-2.249])for(let y of [1.744,2.907])box(hall,x,y,.094,.012,.012,.008,0x797468)
 // End stair beyond the grass return, with a metal guard and open
 // underside. Its concealed stringers are estimated from the treads.
 for(let j=0;j<5;j++){
  const a=5.655+j*.265,b=j===4?7.695:a+.265,h=.15*(j+1)
  box(far,(a+b)/2,h-.041,.589,b-a,.082,1.172,0x363535,'wood')
  box(far,a,h-.087,.589,.042,.152,1.171,steel)
  deck(9.055,10.23,-b,-a,()=>h)
 }
 for(let z of [.122,1.107]){
  beam(far,[5.64,.037,z],[6.851,.673,z],.055,steel)
  post(far,7.602,.368,z,.029,.715,iron)
 }
 for(let u of [6.767,7.658])post(far,u,.618,1.227,.019,1.239,0x676d6a)
 beam(far,[6.768,1.235,1.227],[7.668,1.235,1.227],.019,iron)
 recordParcel(far,7.21,1.224,.924,.039,false,2)
 walkLot(hall,8.861,11.608,-8.048,0)
 walkLot(hall,-10.38,11.609,-11.051,-9.717)
 // Cast channel letters stand proud of a continuous white mounting
 // bar on the shingles. Narrow bowls and distinguishable counters
 // remain visible looking up past the side of the canopy.
 const letters=group(-7.694,3.628,1.029,0,hall)
 box(letters,0,-.025,0,1.743,.056,.073,trim)
 for(let s of [-1,1]){
  box(letters,s*.51,-.089,-.02,.043,.137,.047,metal)
  box(letters,s*.51,-.135,-.072,.078,.023,.163,metal).rotation.x=.473
 }
 const alphabet={
  A:[[[0,0],[.37,1],[.63,1],[1,0],[.766,0],[.7,.206],[.285,.206],[.221,0]],[[.355,.407],[.638,.407],[.5,.784]]],
  L:[[[0,0],[0,1],[.253,1],[.253,.185],[1,.185],[1,0]]],
  G:[[[.52,.4],[.52,.571],[.99,.571],[.99,.139],[.798,.028],[.506,-.008],[.27,.033],[.119,.144],[.017,.317],[0,.527],[.038,.731],[.144,.89],[.307,.986],[.527,1.011],[.709,.985],[.862,.908],[.956,.738],[.753,.693],[.692,.789],[.527,.834],[.37,.802],[.261,.711],[.214,.533],[.233,.332],[.334,.207],[.519,.16],[.665,.18],[.778,.24],[.778,.4]]],
  E:[[[0,0],[0,1],[1,1],[1,.817],[.244,.817],[.244,.59],[.929,.59],[.929,.407],[.244,.407],[.244,.18],[1,.18],[1,0]]],
  S:[[[.026,.289],[.262,.315],[.318,.215],[.442,.172],[.64,.18],[.742,.241],[.739,.335],[.631,.384],[.282,.462],[.114,.542],[.036,.648],[.032,.78],[.108,.91],[.266,.989],[.489,1.017],[.736,.993],[.897,.907],[.974,.738],[.738,.716],[.654,.809],[.477,.843],[.31,.809],[.264,.756],[.292,.689],[.486,.625],[.788,.551],[.931,.47],[.997,.325],[.97,.163],[.859,.055],[.665,-.002],[.404,-.008],[.197,.03],[.064,.138]]],
  H:[[[0,0],[0,1],[.25,1],[.25,.601],[.75,.601],[.75,1],[1,1],[1,0],[.75,0],[.75,.426],[.25,.426],[.25,0]]],
  P:[[[0,0],[0,1],[.577,1],[.78,.97],[.92,.898],[1,.732],[.967,.584],[.831,.463],[.62,.406],[.264,.406],[.264,0]],
     [[.264,.589],[.544,.589],[.68,.617],[.731,.71],[.69,.794],[.546,.826],[.264,.826]]],
  O:[1,.519].map((f,k)=>Array.from({length:24},(_,j)=>[.5+f*.5*Math.cos(j*pi/12),.5+(.502-k*.183)*Math.sin(j*pi/12)]))
 }
 const widths={G:.164,O:.161,S:.143,P:.136,E:.115,L:.113,' ':.077,H:.138,A:.157}
 const name='GOSPEL HALL',sum=[...name].reduce((n,k)=>n+widths[k]+.014,-.014)
 let cursor=-sum/2
 for(let k of name){
  if(k!==' '){
   const rings=alphabet[k].map(points=>points.map(([x,y])=>new T.Vector2(x*widths[k],y*.247)))
   const shape=new T.Shape(rings[0])
   for(let loop of rings.slice(1))shape.holes.push(new T.Path(loop))
   const letter=new T.ExtrudeGeometry(shape,{depth:.041,bevelSegments:1,bevelSize:.0013,bevelThickness:.0015})
   part(letters,letter,cursor,0,-.019,1,1,1,0xffffff,'paint')
  }
  cursor+=widths[k]+.014
 }
 // Cut around the walkable concrete and the inclined deck. There is
 // no path of pavers through the stalls and no asphalt behind the
 // downspout. Corner at the lawn from the three northern views.
 patch(hall,-3.609,.615,3.948,1.137,0x796e62,'mulch',.021)
 const paving=0xbfc0c2
 function pave(points){
  face(p,points.map(([x,z])=>[x,.028,z]),paving,'washed')
 }
 const hit=(x,z)=>[-106.937+x*Math.cos(.017)-z*Math.sin(.017),-26.904+z*Math.cos(.017)+x*Math.sin(.017)]
 const left=[-125.652,-27.051],right=[-95.936,-26.198]
 const strip=[[-125.618,-4.287],[-94.356,-4.381]]
 const tie0=hit(-9.047,1.764),tie1=hit(edge,1.764)
 const tie2=hit(edge,1.181),tie3=hit(rampEnd,1.181)
 pave([left,strip[0],[tie0[0],-4.295],tie0])
 pave([left,tie0,hit(-9.047,0)])
 pave([tie0,[tie0[0],-4.295],[tie1[0],-4.317],tie1])
 pave([tie2,[tie1[0],-4.317],[tie3[0],-4.336],tie3])
 pave([hit(rampEnd,0),[tie3[0],-4.336],strip[1],right,hit(half,0)])
 pave([[-125.692,-38.593],left,[-116.773,-27.043],[-116.71,-38.42]])
 // Project the short strip adjacent to the shrubs on the Summer side.
 patch(end,-4.954,.618,10.19,1.294,0x755b43,'mulch',.023)
 // The tight clipping leaves a near-vertical mottled face. Sample
 // it in metres, including the top and the short exposed returns.
 // Uniform angular sampling alone clumps the leaves at the edges.
 function sprays(mid,w,h,d,col){
  const points=[],fields=[],indices=[]
  const tones=[col,0x7c8a31,0x566829,0x414d23,0x293415,0x617526,0x74802b,0x996538].map(c=>new T.Color(c))
  const vertex=(x,y,z,t,f)=>{
   const i=points.length/3
   points.push(x,y,z)
   fields.push(t.r*f,t.g*f,t.b*f)
   return i
  }
  const n=2/.222
  for(let side of [0,-1,1,2]){
   const top=side===2,front=!side
   const count=Math.ceil((top?w*d:front?w*h:d*h)*331)
   for(let j=0;j<count;j++){
    const u=range(-.99,.99),v=range(-.966,.999)
    const k=1-Math.abs(u)**n-Math.abs(v)**n
    if(k<=.008)continue
    const ring=k**(1/n),b=top?ring:v
    const x=(front||top?u:side*ring)*w*(.5+.033*b)
    const z=(top?v:front?ring:u)*d*(.5+.0325*b),y=h*(.5+.5*b)
    const a=r()*tau,len=range(.027,.073),width=range(.014,.037)
    const t=tones[r()>.978?7:Math.floor(7*r())]
    const c=range(.38,1.79)*(.735+.381*b)
    const tip=range(.021,.071),dx=Math.sin(a)*len,dz=Math.cos(a)*len
    const lx=width*Math.cos(a),lz=-width*Math.sin(a)
    const at=(a,b,f)=>{
     const s=a*dx+b*lx,e=a*dz+b*lz
     const o=tip*(.421+a*.872)+b*.009
     return vertex(x+(front||top?s:side*o),y+(top?o:e+.013*a),z+(front?o:top?e:s),t,c*f)
    }
    const i=at(-.68,0,.319)
    at(0,1,.783);at(.846,0,1.18);at(.039,-1,.849)
    indices.push(i,i+1,i+2,i+2,i+3,i)
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(points,3))
  g.setAttribute('fields',new T.Float32BufferAttribute(fields,3))
  g.setIndex(indices);g.computeVertexNormals()
  part(end,g,mid,.035,d*.5+.031,1,1,1,0xffffff,'tuft')
 }
 for(let [l,r,h,w] of [[-9.961,-7.634,1.191,1.202],[-6.921,-4.697,1.204,1.251],[-3.902,.007,1.184,1.137]]){
  const n=r-l>3?2:1,d=(r-l)/n
  for(let j=0;j<n;j++){
   const x=l+d*(j+.5),y=h+range(-.021,.033),tint=j===1?0x475426:0x516128
   clippedShrub(end,x,.035,w*.5+.031,d+.036,y,w,tint,.222)
   sprays(x,d+.036,y,w,tint)
  }
  recordParcel(end,(l+r)/2,w*.5+.014,r-l-.075,w-.058,false,2)
  for(let j=0;j<17;j++)patch(end,range(l,r),w+range(-.12,.126),range(.047,.137),range(.062,.135),
   pick([0x65513a,0x5e482b,0x976847]),'mulch',.034+.0003*j).rotateZ(range(-.4,.45))
 }
 // A steel stake in the grass behind the fourth window stack.
 post(hall,.751,.217,-11.648,.013,.441,0xdad7ca)
 serviceLine(p,[-124.103,6.482,-43.029],[-116.149,4.777,-32.428],.208,.012)
 serviceLine(p,[-124.103,6.92,-43.029],[-116.149,4.839,-32.428],.37,.009)
 // Five side bays followed by a second run aimed at the hydrant.
 // Paint gets progressively paler toward Upper Prince. Vary the worn
 // edge in short lengths without breaking the asphalt underneath it.
 function line(x,z,u,t,w=.084,fresh=.89){
  const len=Math.hypot(u-x,t-z),q=group(x,0,z,Math.atan2(z-t,u-x),p)
  const count=Math.ceil(len/.465),s=len/count
  for(let k=0;k<count;k++){
   const amount=fresh*range(.766,1)
   const tint=new T.Color(0xafada7).lerp(new T.Color(0xffdf8e),amount)
   patch(q,(k+.5)*s,0,s+.002,w*range(.864,1.01),tint,'plain',.0361)
   for(let j=0;j<2;j++)patch(q,(k+r())*s,(j?1:-1)*w*range(.27,.479),s*range(.018,.24),range(.006,.023),
    0x989493,'plain',.0371)
  }
 }
 line(-119.276,-38.381,-119.09,-24.55,.081)
 for(let [j,z] of [-35.793,-32.971,-30.166,-27.341,-24.55].entries())
  line(-119.278+.047*j,z,-124.502-.047*j,z-.073,j===4?.111:.083,.87)
 line(-118.63,-19.062,-118.206,-5.432,.079,.541)
 for(let [j,z] of [-19.062,-16.302,-13.793,-11.153,-8.436].entries())
  line(-118.621+.083*j,z,-124.427,z-.061,.079,.636)
 for(let [j,x] of [-115.543,-112.606,-109.664,-106.775,-103.847,-100.964,-98.176].entries())
  line(x,-16.423+.029*j,x+.151,-5.407,.078,.477)
 line(-118.366,-10.903,-94.881,-10.579,.072,.243)
 for(let [x,z,u,t] of [[-106.748,-26.519,-106.536,-21.391],[-104.037,-26.445,-103.831,-21.456],
  [-101.389,-26.387,-101.122,-21.326],[-98.716,-26.457,-98.371,-21.307]])line(x,z,u,t,.093,.922)
 line(-112.497,-25.051,-112.497,-22.352,.087)
 line(-112.497,-22.352,-106.602,-22.286,.089)
 // Tangled cracks parallel the ramp and run through the first row.
 // The large bare patch on Summer has a dark crushed margin.
 function split(points,width){
  for(let j=1;j<points.length;j++){
   const [x,z]=points[j-1],[u,t]=points[j],len=Math.hypot(u-x,t-z)
   let a=x,b=z
   const n=Math.ceil(len/.29)
   for(let k=1;k<=n;k++){
    const i=x+(u-x)*k/n+(k===n?0:range(-.043,.043)),l=z+(t-z)*k/n+(k===n?0:range(-.047,.047))
    ribbon(p,a,b,i,l,width*range(.654,1.307),pick([0x625b55,0x7b7266,0x535151]),'plain',.039)
    a=i;b=l
   }
  }
 }
 split([[-111.327,-25.367],[-111.56,-23.119],[-111.342,-22.279],[-111.558,-21.517],[-111.25,-20.671],
  [-111.438,-18.521],[-111.138,-16.32],[-110.996,-14.287],[-111.319,-10.553],[-111.021,-5.406]],.022)
 split([[-124.351,-26.344],[-121.556,-26.782],[-119.162,-26.303],[-117.992,-26.132],[-116.081,-25.063]],.021)
 split([[-119.113,-24.503],[-118.76,-22.181],[-118.861,-21.942],[-118.761,-20.943]],.028)
 split([[-124.588,-32.197],[-122.461,-32.546],[-122.172,-31.199],[-122.031,-29.744],[-121.46,-27.622]],.027)
 const scar=group(-123.48,0,-34.25,.086,p)
 for(let j=0;j<49;j++){
  const a=r()*tau,f=Math.sqrt(r())
  patch(scar,.953*f*Math.cos(a),1.098*f*Math.sin(a),range(.209,.647),range(.172,.397),
   pick([0xbe977c,0xba9476,0xbf9f87,0xb9a085,0xa79787]),'mulch',.03+j*.000096).rotateZ(r()-.52)
 }
 face(p,[[-116.99,.032,-5.541],[-116.031,.032,-4.456],[-94.234,.032,-4.488],[-94.457,.032,-5.261],
  [-98.561,.032,-5.252],[-101.037,.032,-6.048],[-104.997,.032,-5.485]],0x64656a,'road')
 seed=saved
}
