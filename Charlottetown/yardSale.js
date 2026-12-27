// Street View source: Walthen yard sale (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=31EKz2QiE5RYKtRF0-bnJw&heading=31&pitch=0&fov=79.98
// Tables by the bronze car, smaller items on a tarpaulin, two bicycles
// in the grass and a stake with balloons next to the path.
{
 const palette=[0x204669,0x6193a3,0x984138,0xcd404b,0xcc9445,0xddd6c4,0x327162,0x72595a,0x393740,0xc9b694]
 const ball=new T.SphereGeometry(1,9,6),rim=new T.TorusGeometry(.095,.012,5,15)
 for(let [x,z,yaw,color] of [[-67.887,10.267,.24,0x20598e],[-65.494,10.072,.079,0x292d31]]){
  let bike=trailBike(p,x,z,yaw,color,.023,-.09)
  let price=group(.293,.893,-.312,pi-.15,bike)
  price.rotation.z=-.116
  box(price,0,0,0,.159,.237,.012,0xd6d6ce)
  for(let u of [-.055,.053])beam(price,[u,.108,0],[u,.187,-.018],.005,0xe3e0d1)
  for(let j of [0,1,2])box(price,-.007,.052-.041*j,.008,.124-j*.021,.007,.003,0x565652)
  beam(bike,[-.15,.306,0],[-.216,.008,-.193],.01,0x282320)
 }
 const board=group(-69.503,0,8.413,-pi*.53,p)
 box(board,0,.443,0,.052,.896,.049,0x916f53,'wood')
 box(board,0,.891,0,.613,.405,.042,0xb3996f,'wood')
 sign(board,0,.891,.028,.589,.383,'#d7b075',(g,t)=>{
  t('YARD',.291,.109,.123,.517,'#383137')
  t('SALE',.293,.268,.154,.529,'#8d3231')
 })
 for(let [i,col] of [0x462a78,0xe8e2d7].entries()){
  let g=group(-.146+.142*i,.514,-.077-i*.196,0,board)
  part(g,ball,0,0,0,.113,.154,.113,col)
  post(g,0,-.154,0,.015,.036,col)
  beam(board,[.003,.234,0],[-.141+.16*i,.403,-.052-i*.113],.003,0xa39588)
 }
 const tarp=group(-63.881,.053,9.126,-.034,p)
 let grid=(j,k)=>[j*.307-.561,.014*Math.sin(j*4+k*6)+.025*(k%10===0||j%4===0),k*.338-1.61]
 for(let j=0;j<4;j++)for(let k=0;k<10;k++){
  face(tarp,[grid(j,k),grid(j+1,k),grid(j+1,k+1),grid(j,k+1)],0x1c477f,'tin')
 }
 function ringToy(f,x,z,r){
  let q=group(x,.063,z,0,f)
  post(q,0,.006,0,.116,.054,0xede6d4)
  post(q,0,.158,0,.018,.314,0xd8c494)
  for(let j=0;j<5;j++){
   let g=1.331-.186*j
   part(q,rim,0,.051+j*.047,0,g,g,2.239,[0xb53c39,0xe9803a,0xf9cb32,0x8cad3e,0x2a737b][j]).rotation.x=pi/2
  }
  q.scale.setScalar(r)
 }
 for(let k of [0,1,2])ringToy(tarp,-.105+k*.2,-1.249+k*.634,.895+.19*k)
 // Folding pushchair. Separate axles, seat, hood and rubber grips.
 const pram=group(-64.449,.014,8.686,pi*.296,p)
 for(let s of [-1,1]){
  let x=.203*s
  for(let t of [-1,1]){
   let z=.259*t
   for(let k of [-1,1])post(pram,x+k*.024,.092,z,.089,.033,0x272728).rotation.z=pi/2
   post(pram,x,.092,z,.043,.087,0x9a9b98).rotation.z=pi/2
   beam(pram,[x,.094,z],[x,.576,-z*.649],.017,0xd5d7d6)
   beam(pram,[x,.092,z],[-x,.092,z],.012,0xa8a29c)
  }
  beam(pram,[x,.356,-.135],[x,.945,-.334],.016,white)
  beam(pram,[x,.938,-.334],[x,.984,-.435],.027,0x373839)
  beam(pram,[x,.773,-.258],[x,.871,-.055],.009,white)
 }
 box(pram,0,.353,.03,.395,.048,.392,0x2e3c5b)
 box(pram,0,.568,-.205,.405,.481,.029,0x343959).rotation.x=-.276
 for(let j=0;j<5;j++){
  let a=pi*(j/4-.46)*.794
  box(pram,0,.735+.136*Math.cos(a),-.144+.134*Math.sin(a),.456,.027,.102,0x42496a).rotation.x=a
 }
 for(let i=0;i<8;i++){
  let x=range(-.46,.497),z=-1.551+i*.384
  part(tarp,ball,x,.137,z,.098,.118,.096,pick(palette))
  if(i%3===0)box(tarp,x*.976,.093,z,.201,.145,.222,pick(palette))
 }
 const walker=group(-.019,0,1.128,.236,tarp)
 for(let y of [.142,.428]){
  part(walker,new T.TorusGeometry(.253,.067,5,17),0,y,0,1,1,1,y>.3?0x2179a5:0x399d8a).rotation.x=pi/2
 }
 for(let s of [-1,1])for(let j of [-1,1]){
  beam(walker,[s*.195,.163,j*.154],[s*.179,.38,j*.161],.018,0xe5ddd1)
  post(walker,s*.196,.094,j*.16,.059,.055,0x202527).rotation.z=pi/2
 }
 // Parallel tables on opposite sides of the driveway.
 for(let [x,z,n] of [[-62.879,10.792,1],[-62.938,14.537,2],[-60.183,9.198,3]]){
  for(let i=0;i<n;i++){
   let a=group(x,0,z+i*1.849,pi*.5,p)
   box(a,0,.767,0,1.796,.059,.741,i%2?0xb8afa1:0xd8d0bf)
   box(a,0,.728,0,1.78,.029,.735,0x686a68)
   for(let s of [-1,1])for(let side of [-1,1]){
    let u=s*.628
    beam(a,[u,.023,.273*side],[u,.71,.269*side],.019,0x282831)
    beam(a,[u,.339,.273*side],[u*.488,.719,.269*side],.012,0x242724)
    beam(a,[u,.25,-.266],[u,.25,.27],.011,0x252427)
   }
   for(let j=0;j<6;j++)for(let s of [-1,1]){
    let b=group(-.745+.295*j,.796,s*.167,range(-.2,.251),a)
    switch(Math.floor(range(0,5))){
     case 0:
      for(let m=0;m<4;m++)box(b,0,.026+m*.048,0,.238,.045,.167,pick(palette)).rotation.y=range(-.16,.12)
      break
     case 1:
      for(let m of [-1,1]){
       let col=pick(palette)
       post(b,.066*m,.077,0,.055,.151,col)
       part(b,rim,.061*m,.081,.053,.411,.459,.571,col).rotation.y=pi*.5
       post(b,.066*m,.152,0,.049,.003,0x655951)
      }
      break
     case 2:
      part(b,ball,0,.096,0,.113,.098,.115,pick(palette))
      post(b,0,.196,0,.073,.051,white)
      post(b,0,.226,0,.033,.019,iron)
      break
     case 3:
      for(let j=0;j<5;j++)post(b,j*.048-.117,.106,0,.102,.041,pick(palette)).rotation.z=pi/2
      break
     default:
      box(b,0,.113,0,.245,.227,.201,pick(palette))
      box(b,0,.113,.101,.177,.194,.006,pick(palette))
      box(b,0,.125,.106,.152,.026,.007,0xe5e4df)
      break
    }
   }
   for(let j of [-1,1]){
    let s=group(j*.271,.071,.411,range(-.327,.174),a)
    s.rotation.x=-.219
    let col=pick([0x8a593a,0x704535,0x483533,0x583e36,0x524343,0x715530,0x595254])
    if(j===1){
     box(s,0,.226,0,.581,.443,.137,col,'wood')
     box(s,0,.232,.074,.5,.36,.018,0xd6cbb7)
     box(s,0,.232,.084,.434,.291,.006,pick(palette))
     box(s,0,.188,.089,.429,.181,.008,0x4a5642)
     post(s,.096,.293,.098,.058,.013,0xddaf63).rotation.x=pi*.5
    }else{
     box(s,0,.241,0,.539,.482,.201,col)
     for(let k of [-1,1])box(s,.18*k,.236,.103,.039,.471,.016,0x452d22)
     box(s,0,.528,.012,.127,.048,.058,0x3a302a)
     for(let k of [-1,1])box(s,k*.059,.49,.014,.019,.082,.026,0xbc9756)
    }
   }
  }
 }
 for(let j=0;j<9;j++){
  let x=-60.283+j*.089,z=7.977+range(-.024,.092),t=j%2?1.218:1.482
  let col=pick([0x867865,0xccd0c9,0x574342,0x242729])
  let offset=range(-.203,.148)
  beam(p,[x,.03,z],[x+offset,t,z+.341],.017,col)
  beam(p,[x+offset,t-.02,z+.328],[x+offset*.863,t-.195,z+.299],.026,iron)
  post(p,x,.168,z+.051,.065,.017,iron)
 }
}
