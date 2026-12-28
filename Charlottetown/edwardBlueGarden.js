// Street View source: Maple and garden rail on Edward (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=aZQWQOpyu_MEU51n5rsyTg&heading=355&pitch=-4&fov=35.85
// The walk to the enclosed porch bends slightly past a maple. A separate
// handrail rises out of the first slab of the walk to the south door.
{
 const p=euston,save=seed
 seed=467228
 for(let [z,end,w] of [[224.551,225.028,.627],[230.015,230.107,.682]]){
  const n=z<225?6:7,x=z<225?467.198:467.459
  for(let i=0;i<n;i++){
   const t=(i+.5)/n,a=(470.409-x)/n
   const h=z<225?.085:.137
   box(p,x+t*(470.409-x),h/2,z+t*(end-z),a-.01,h,w,i%2?0xb0a397:0xbeb0a1,'cement')
  }
  const q=group(x,0,z,Math.atan2(z-end,470.409-x),p)
  const len=Math.hypot(z-end,470.409-x),[X,Z]=axis(q,0,0),m=q.matrixWorld.elements
  banks.push({X,Z,ca:m[0],sa:-m[2],x1:0,x2:len,z1:-w/2,z2:w/2,sample:()=>[z<225?.085:.137]})
 }
 for(let x of [467.612,468.621]){
  box(p,x,.569,229.691,.066,1.009,.084,0xa5937e,'wood')
  recordParcel(p,x,229.691,.07,.083,false,2)
 }
 box(p,468.103,1.052,229.691,1.216,.099,.087,0xc3af92,'wood')
 for(let [z,c,rot] of [[221.988,0x3c3d40,-.03],[222.778,0x334431,.048],[223.548,0x323031,-.086]])
  wheeledCart(p,470.252,.029,z,-pi/2+rot,c,1.064)
 const tree=group(468.837,0,222.589,.02,p)
 beam(tree,[0,-.108,0],[.067,1.953,.066],.192,0x6c5041)
 recordParcel(tree,0,0,.373,.371,false,2)
 for(let i=0;i<11;i++){
  const a=i*2.4,dx=Math.cos(a),dz=Math.sin(a),y=range(2.163,3.705)
  beam(tree,[.064,1.227+.077*i,.05],[dx*.72,y,dz*.75],range(.046,.103),0x654933)
  beam(tree,[dx*.72,y,dz*.75],[dx*1.849,y+1.336,dz*1.821],.034,0x664c33)
  beam(tree,[.012,.153,0],[dx*range(.174,.493),-.036,dz*range(.178,.436)],.047,0x634636)
 }
 onSite(p,468.926,222.567,(x,s)=>mapleCrown(x,s,3.39,8.967,1.431,[0x415826,0x577333,0x698035,0x5e7228,0x6f852a]))
 for(let [x,z,h,r] of [[469.753,227.392,2.69,1.232],[470.12,226.913,2.751,.985],[470.4,227.136,2.948,1.05],
  [471.168,232.117,2.946,1.154],[470.292,232.215,2.349,1.095],[471.422,231.505,2.103,.798],
  [472.817,232.362,.786,.697],[473.839,232.274,.626,.698],[472.876,234.649,.669,1.023],
  [470.685,235.125,.783,.752],[471.221,236.11,.53,.685],[471.466,234.872,.854,.878],
  [479.665,229.824,.644,.881],[482.63,228.38,.882,1.036],[481.139,229.594,.71,.614]]){
  const c=pick([0x455621,0x577324,0x66792b,0x72913d,0x5b7328])
  if(h>1.7){
   for(let j=0;j<5;j++){
    const a=j*2.406
    clippedShrub(p,x+r*.536*Math.sin(a),range(.096,.612),z+r*.529*Math.cos(a),r*1.184,h*range(.58,.859),r*1.245,c,.914)
   }
  }else plant(p,x,z,r,h,c)
  if(h>1.7)gardenFringe(p,[x-.35,z],[x+.36,z+.074],r*.426,h*.21,106,[0x576c28,0x657e2e,0x5b721e])
 }
 const rose=[0xc48681,0xae6266,0xe5aa99,0xf3b7a4,0x998256]
 for(let [x,z] of [[479.862,234.013],[479.236,233.584],[480.22,234.65],[479.639,234.915]])
  hydrangea(p,x,z,range(.964,1.203),.827,0x637832,rose)
 for(let z of [232.101,234.009])gardenFringe(p,[472.302,z],[474.035,z+.724],.484,.522,271,[0x577134,0x687b2e,0x8b9238])
 for(let j=0;j<353;j++){
  const x=range(467.351,470.15),z=range(220.809,227.71)
  if(Math.abs(z-224.722)<.63)continue
  face(p,[[x,.047,z],[x+.033,.042,z-.051],[x+.056,.055,z+.009]],pick([0xb69953,0x967d44,0xb68b52]))
 }
 for(let [x,z,a,h] of [[467.487,219.442,-pi/2,2.68],[480.534,237.429,0,1.816]]){
  const q=group(x,0,z,a,p)
  post(q,0,(h+.261)/2,0,.023,h+.261,0x918f87)
  for(let j=0;j<26;j++)post(q,0,.273+j*.061,.021,.006,.008,iron).rotation.x=pi/2
  box(q,0,h,.022,.319,.516,.025,0x8b8881)
  sign(q,0,h,.038,.31,.51,'#f1efe7',(g,t)=>{
   g.strokeStyle='#bb4339';g.lineWidth=.021
   g.beginPath();g.arc(.155,.142,.107,0,tau);g.stroke()
   t('P',.155,.14,.138,.116,'#31302d')
   g.beginPath();g.moveTo(.078,.058);g.lineTo(.233,.216);g.stroke()
   if(x<470)for(let [i,s] of ['MON-FRI','BETWEEN','7:30 - 9:30AM','& 1-3PM'].entries())t(s,.155,.267+.049*i,.036,.257,'#202329')
   else t('NO PARKING',.155,.321,.035,.274,'#313335')
   t('↔',.155,.442,.097,.201,'#252728')
  })
  recordParcel(q,0,0,.049,.049,false,2)
 }
 // A second board faces west along Kent above the parking notice.
 const traffic=group(480.534,2.122,237.429,-pi/2,p)
 post(traffic,0,.122,0,.023,.617,0x8e8b82)
 box(traffic,0,.29,.049,.628,.768,.026,0x9b9a91)
 sign(traffic,0,.29,.064,.608,.748,'#deddd4',(g,t)=>{
  for(let [i,s] of ['TWO','WAY','TRAFFIC'].entries())
   t(s,.304,.133+.241*i,.182,.549,'#302f2b')
 })
 // Blue bags have creased sides and little patches of light packaging
 // showing through. A second bundle is tucked behind the green bin.
 function bundle(x,y,z,w,h){
  const bag=group(x,y,z,range(0,pi),p)
  let last
  for(const [t,r] of [[0,.426],[.18,.502],[.343,.487],[.615,.459],[.766,.378],[.882,.246],[.909,.058],[1,.131]]){
   const row=[]
   for(let j=0;j<13;j++){
    const a=tau*j/13+.44*t,radius=w*r*range(.81,1.18)
    row.push([radius*Math.cos(a)-w*.197*t*t,h*t+range(-.019,.019),radius*Math.sin(a)])
   }
   if(last)for(let j=0;j<13;j++){
    const k=(j+1)%13
    face(bag,[last[j],row[j],row[k],last[k]],pick([0x628bc1,0x789ec7,0x4174b0,0x5f8cc3,0xc2d2de,0x92b1cd,0x4478ae]))
   }
   last=row
  }
  face(bag,last.reverse(),0x4572a6)
 }
 bundle(480.077,.014,237.254,.503,.43)
 bundle(480.481,.018,237.083,.536,.491)
 bundle(480.297,.392,237.136,.439,.392)
 bundle(480.778,.028,237.198,.399,.284)
 bundle(473.61,.035,216.951,.437,.312)
 const paper=group(480.479,.024,236.351,.268,p)
 for(let i=0;i<10;i++){
  const a=group(0,i*.049,0,range(-.372,.343),paper)
  box(a,0,.034,0,range(.311,.484),.06,.282,pick([0xdfd9c6,0xbb8956,0xc5a17a,0xece9de]),'wood')
 }
 seed=save
}
