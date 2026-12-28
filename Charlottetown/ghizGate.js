// Street View source: Open gates at Ghiz Park (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=w4rQ3U8bVPUkqynJi0w3Gg&heading=102&pitch=-9&fov=54.69
// Flared landing between the two crossings. The panels of the outer
// fence terminate at the large piers. Neither fence crosses the walk.
{
 const p=euston,save=seed,black=0x292932
 seed=473259
 const lip=[[466.46,257.22],[466.45,256.19],[466.74,254.89],[467.23,253.81],
  [467.86,253.14],[468.57,252.77],[469.16,252.6],[470.35,252.45]]
 const centre=[469.534,.075,254.994]
 for(let i=1;i<lip.length;i++){
  const edge=([x,z])=>[x,.055,z]
  face(p,[edge(lip[i-1]),edge(lip[i]),centre],0xd5c7b7,'cement')
 }
 for(let [x,z,a,w] of [[468.957,253.018,.161,1.567],[466.856,256.097,pi/2,1.442]]){
  const q=group(x,.067,z,a,p)
  patch(q,0,0,w,.494,0xd9af72,'mark',0)
  for(let i=-10;i<=10;i++)for(let j=-3;j<=3;j++)post(q,w*i/22,.006,j*.069,.014,.009,0xb18a58)
 }
 for(let [x,z,u,t] of [[466.46,257.22,468.35,256.75],[468.35,256.75,470.24,255.38],
  [470.24,255.38,470.35,252.45]])
  face(p,[centre,[x,.063,z],[u,.063,t]],0xcabbaa,'cement')
 // Follow the changing tangent past the second pair of posts. The
 // last bend is estimated where shrubs obscure the path edges.
 const curve=new T.CatmullRomCurve3([[469.13,255.27],[471.18,257.56],[473.064,259.58],
  [476.04,262.53],[478.879,265.37],[481.171,268.32],[482.76,272.64],
  [483.36,277.22],[484.14,282.79],[484.822,284.95],[486.539,288.247]].map(([x,z])=>v(x,0,z)))
 let prev
 for(let i=0;i<=99;i++){
  const t=i/99,{x,z}=curve.getPointAt(t),d=curve.getTangentAt(t)
  const h=.039+.044*softstep(.12,0,t),w=.943+.112*Math.cos(t*11)+.24*softstep(.12,0,t)
  const row=[-1,-.89,0,.89,1].map(k=>{
   const a=k*(w+(Math.abs(k)===1?range(.01,.094):0))
   return [x+a*d.z,h-(Math.abs(k)===1?.026:0),z-a*d.x]
  })
  if(prev)for(let k=0;k<4;k++){
   face(p,[row[k],row[k+1],prev[k+1],prev[k]],k===0||k===3?0xae8c74:0xc4a596,'cement')
  }
  for(let n=0;n<10;n++){
   const u=range(-w,w),r=range(.009,.034)
   patch(p,x+u*d.z,z-u*d.x,r,r*.7,pick([0x998575,0xccb499,0x786759]),'cement',h+.004)
  }
  prev=row
 }
 walkLot(p,466.13,494.5,252,285)
 function cap(q,x,y,w){
  box(q,x,y,0,w,.019,w,0x5d5d66)
  for(let i=0;i<4;i++){
   const corner=k=>[x+Math.cos(k*pi/2+.785)*w*.7071,y,Math.sin(k*pi/2+.785)*w*.7071]
   face(q,[corner(i),[x,y+w*.188,0],corner(i+1)],0x54545e)
  }
 }
 for(let [x,z,u,t,height] of [[471.907,260.52,470.048,262.292,1.664],[474.225,258.63,476.038,256.993,1.64]]){
  const q=group(x,0,z,Math.atan2(z-t,u-x),p),len=Math.hypot(u-x,t-z)
  box(q,0,(height-.061)/2,0,.264,height-.047,.264,0x38333a)
  cap(q,0,height-.052,.291)
  box(q,len,.66,0,.081,1.326,.081,black)
  cap(q,len,1.323,.093)
  for(let s of [-1,1]){
   box(q,0,1.327,.134*s,.127,.139,.009,0x27252f)
   sign(q,0,1.327,.141*s,.119,.127,'rgba(0,0,0,0)',(g,txt)=>{
    g.fillStyle='#f1f2ed'
    g.fillRect(.026,.062,.073,.014)
    for(let [u,v,r] of [[.028,.037,.011],[.072,.038,.026],[.061,.036,.023]]){
     g.fillRect(u-.003,v,.006,.028)
     g.beginPath();g.arc(u,v,r,0,2*pi);g.fill()
    }
    txt('PARK',.06,.106,.026,.114)
   },s===1?0:pi)
  }
  const a=.127,b=len-.038
  const rail=x=>1.25+.151*softstep(.963,.374,x)-.05*Math.sin((x-a)*pi/(b-a))
  for(let i=0;i<20;i++){
   const l=a+(b-a)*i/20,r=a+(b-a)*(i+1)/20
   for(let h of [0,.129])beam(q,[l,rail(l)-h,0],[r,rail(r)-h,0],.016,black)
   if(i)box(q,l,(rail(l)+.125)/2,0,.019,rail(l)-.125,.019,black)
   if(i%2===0){
    const x=(l+r)*.5
    part(q,new T.TorusGeometry(.049,.008,4,12),x,rail(x)-.064,0,1,1,1,black)
   }
  }
  box(q,(a+b)/2,.125,0,b-a,.037,.03,black)
  recordParcel(q,0,0,.264,.264,false,2)
  recordParcel(q,len/2,0,len,.079,false,2)
 }
 function chain(nodes){
  for(let j=1;j<nodes.length;j++){
   const [x,z]=nodes[j-1],[u,t,h]=nodes[j],d=Math.hypot(x-u,z-t)
   const q=group(x,0,z,Math.atan2(z-t,u-x),p)
   box(q,d,h/2,0,.086,h,.086,black)
   cap(q,d,h,.094)
   const pin=f=>[d*f,.762-.347*Math.sin(pi*f),0]
   for(let k=0;k<24;k++){
    beam(q,pin(k/24),pin((k+1)/24),.012,k%2?0x5a5554:0x39383d)
    const [a,b]=pin((k+.5)/24)
    part(q,new T.TorusGeometry(.015,.005,4,8),a,b,0,1.8,1,1,0x64636b)
   }
   recordParcel(q,d/2,0,d,.061,false,2)
  }
 }
 chain([[476.038,256.993],[478.545,254.72,1.328]])
 chain([[470.048,262.292],[467.904,264.513,1.382],[467.798,268.12,1.304],[467.65,271.874,1.307],
  [467.571,275.52,1.305],[467.432,279.31,1.274],[467.339,282.94,1.305]])
 seed=save
}
