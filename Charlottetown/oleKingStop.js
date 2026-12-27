// Street View source: Weymouth and Ole King Square (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=aCH8LScynp9ku4ctlu481Q&heading=112&pitch=-10&fov=100
// The post has different plates on the two sides. The small crest is at
// the end nearest the post on each arm. Both arrows point to the left as
// seen by approaching traffic, including the approach from across the road.
{
 const p=euston,save=seed
 seed=397573
 const pole=group(148.39,0,197.715,-pi*.5+.022,p)
 const black=0x212023,grey=0x7c7a73
 post(pole,0,1.705,0,.029,3.418,black)
 post(pole,0,3.414,0,.032,.043,0x434141)
 post(pole,0,.157,0,.046,.046,0x57534e)
 // Octagon to the square, white rectangle with a red disc to Weymouth.
 const plate=group(0,2.299,0,-.412,pole)
 plate.scale.set(.886,.918,1)
 box(plate,0,0,-.066,.728,.762,.026,grey)
 sign(plate,0,0,-.086,.708,.754,'#f3efe1',(g,t)=>{
  g.strokeStyle='#242322';g.lineWidth=.018
  g.beginPath();g.roundRect(.013,.013,.682,.728,.023);g.stroke()
  g.beginPath();g.arc(.354,.375,.318,0,tau);g.fillStyle='#ac191b';g.fill()
  g.fillStyle='#f5f3eb';g.fillRect(.073,.338,.562,.076)
 },pi)
 for(let [r,z,c] of [[.411,.039,0x888581],[.399,.058,0xefe9d9],[.378,.071,0xbb2621]]){
  part(plate,new T.CylinderGeometry(r,r,.019,8,1,false,pi/8),0,0,z,1,1,1,c).rotation.x=pi*.5
 }
 sign(plate,0,.003,.084,.573,.318,'#bb2621',(g,t)=>t('STOP',.286,.171,.339,.563,'#faf7ef'))
 for(let y of [-.317,.318])post(plate,0,y,.024,.013,.246,grey).rotation.x=pi*.5
 const way=group(-.006,2.81,.005,-.407,pole)
 way.scale.set(.922,.818,.713)
 box(way,0,0,0,.962,.417,.113,0xc7c4bb)
 for(let side of [0,pi]){
  sign(way,0,0,.064*Math.cos(side),.959,.413,'#e2e2da',(g,t)=>{
   g.fillStyle='#17171a';g.beginPath();g.roundRect(.012,.012,.935,.389,.037);g.fill()
   g.beginPath()
   for(let [u,v] of [[.044,.209],[.214,.043],[.214,.102],[.883,.102],[.883,.312],[.214,.312],[.214,.373]])g.lineTo(u,v)
   g.fillStyle='#efede6';g.fill()
   t('ONE WAY',.529,.217,.141,.561,'#181818')
  },side)
 }
 for(let y of [2.681,3.041])post(way,0,y-2.861,0,.011,.142,grey).rotation.x=pi*.5
 const blade=(x,z,h,a,length,words)=>{
  const q=group(.841*x,h,.841*z,a,pole)
  q.scale.set(.841,.862,1)
  box(q,0,0,0,length,.23,.046,0x2e2623)
  for(let dir of [-1,1]){
   const logo=(words==='WEYMOUTH'?dir:-dir)>0?length-.126:.126
   const center=logo<.25?(length+.236)*.5:(length-.236)*.5
   const crest=group(logo-length*.5,.035,dir*.041,dir<0?pi:0,q)
   // Mirror the position, keeping the lettering readable on both sides.
   if(dir<0)crest.position.x*=-1
   for(let [r,d,c] of [[.13,.001,0x1b191b],[.113,.008,0xd5cab1],[.101,.016,0x1b2c2a]]){
    post(crest,0,0,d,r,.011,c).rotation.x=pi*.5
   }
   sign(crest,0,-.002,.023,.141,.143,'rgba(0,0,0,0)',(g,t)=>{
    g.fillStyle='#cdcabb'
    for(let i=0;i<3;i++){
     g.beginPath();g.arc(.036+.035*i,i===1?.044:.057,.028,0,tau);g.fill()
     g.fillRect(.034+.035*i,.056,.006,.039)
    }
    g.fillRect(.027,.098,.092,.005)
    g.fillRect(.043,.116,.054,.004)
   })
   sign(q,0,0,dir*.026,length,.226,'#251e22',(g,t)=>{
    g.fillStyle='#6d332b';g.fillRect(0,.003,length,.031)
    g.fillStyle='#16171b';g.fillRect(0,.036,length,.19)
    const label=(word,x,y,h,w)=>{
     g.font='600 '+h+'px Georgia, serif';g.fillStyle='#e9e1d0'
     g.textAlign='center';g.textBaseline='middle';g.fillText(word,x,y,w)
    }
    label(words,center,.142,.152,length-(words==='WEYMOUTH'?.602:.449))
    if(words==='WEYMOUTH')label('RUE',center-(length-.433)*.5,.157,.078,.114)
    label(words==='WEYMOUTH'?'ST':'SQ',center+(length-.39)*.5,.158,.077,.086)
   },dir<0?pi:0)
  }
 }
 blade(-.684,0,3.153,0,1.328,'WEYMOUTH')
 blade(.001,-.596,3.116,pi*.5,1.117,'OLE KING')
 seed=save
}
