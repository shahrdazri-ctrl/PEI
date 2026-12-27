// Street View source: Tree fork at 172 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=W2CLgKaMtSiojIuMzPCAVg&heading=24&pitch=17&fov=72.09
// The main fork is slightly above the horizontal rail in the photograph.
// Sparse branches cross the gable and the upstairs room. Keep a clear gap
// above the lower windows near the house number.
{
 const p=weymouth,save=seed
 seed=398722
 const tree=group(-179.439,0,10.947,pi,p)
 const pos=tree.localToWorld(v(0,0,0)),b=trunk(pos.x,pos.z)
 const world=pt=>tree.localToWorld(v(...pt))
 function arm(points,radii,n=6){
  b.woodPath(points.map(world),radii,n)
 }
 arm([[0,0,0],[0,.191,0],[-.072,.693,-.017],[-.111,1.419,-.041],[-.095,1.947,.001],[-.252,3.76,-.076],[-.281,5.131,-.106],[-.546,7.32,-.066],[-.369,8.691,.011]], [.29,.208,.131,.107,.116,.084,.052,.033,.007],9)
 arm([[-.09,1.216,0],[.162,2.551,.007],[.497,3.741,.088],[.664,5.465,.085],[.753,6.05,.087],[1.08,7.754,.224]],[.114,.094,.077,.042,.032,.008],8)
 arm([[-.109,1.611,-.062],[-.657,2.963,-.304],[-.898,4.016,-.433],[-1.242,5.092,-.602]],[.101,.071,.061,.009])
 arm([[.306,3.19,.034],[.97,3.927,-.098],[1.231,4.476,-.073],[2.394,4.983,.143]],[.057,.05,.023,.006])
 arm([[-.376,5.952,-.069],[.03,6.733,-.083],[.062,8.061,.034],[.214,9.146,.152]],[.047,.037,.019,.006])
 const boughs=[
  [[-.095,1.947,.001],[-.252,3.76,-.076],[-.281,5.131,-.106],[-.546,7.32,-.066],[-.369,8.691,.011]],
  [[-.09,1.216,0],[.162,2.551,.007],[.497,3.741,.088],[.664,5.465,.085],[.753,6.05,.087],[1.08,7.754,.224]]
 ]
 for(let i=0;i<44;i++){
  let a=i*2.399963,t=i/44
  const y=2.016+t*5.629,bs=boughs[i%2],k=bs.findIndex(b=>b[1]>=y)
  const start=bs[k-1],finish=bs[k]
  const value=j=>start[j]+(finish[j]-start[j])*(y-start[1])/(finish[1]-start[1])
  const x=value(0),z=value(2)
  const extent=range(1.772,3.327)*Math.sqrt(1-t*t)
  const u=Math.cos(a)*extent,d=Math.sin(a)*extent,h=range(.772,2.012)
  const pt=(f,offset=0)=>[x+u*f+offset*Math.sin(a),y+h*f,z+d*f-offset*Math.cos(a)]
  arm([pt(0),pt(.36,-.092),pt(.663,.023),pt(1)],[.032,.025,.017,.003],5)
  for(let j=-1;j<2;j++){
   const end=pt(range(.778,1.102),j*range(.434,.951))
   arm([pt(.36,-.092),pt(.625,j*.418),end],[.015,.009,.003],4)
   const q=world(end)
   const tone=pick([0x455820,0x6b7622,0x718033,0x4a6023,0x6e692f,0x866238,0x56692c])
   rosette(q.x,q.y,q.z,.439,.229,.471,tone,8,0)
   for(let k=0;k<4;k++){
    const e=world(pt(range(.685,.929),j*range(.241,.673)))
    rosette(e.x,e.y,e.z,.271,.194,.218,pick([tone,0x4d652d,0x79752e]),5,0)
   }
  }
 }
 b.place()
 recordParcel(tree,0,0,.302,.309,false,2)
 shade(tree,0,0,2.781,3.049)
 const marker=group(-172.52,0,9.65,pi+.069,p)
 box(marker,0,1.322,0,.047,2.381,.041,0x8f9694)
 for(let j=0;j<32;j++)box(marker,0,.289+.054*j,.022,.012,.013,.01,0x434039)
 box(marker,0,2.334,.026,.301,.456,.029,0x95948a)
 sign(marker,0,2.334,.045,.293,.441,'#d9dbd8',(g,t)=>{
  g.strokeStyle='#262728';g.lineWidth=.007
  g.beginPath();g.roundRect(.009,.009,.274,.423,.033);g.stroke()
  t('P',.146,.134,.157,.138,'#202024')
  g.strokeStyle='#a32525';g.lineWidth=.022
  g.beginPath();g.arc(.146,.129,.097,0,tau);g.stroke()
  g.beginPath();g.moveTo(.077,.064);g.lineTo(.214,.198);g.stroke()
  g.fillStyle='#272934';g.fillRect(.115,.248,.119,.048);g.fillRect(.077,.263,.061,.039)
  for(let x of [.11,.207]){g.beginPath();g.arc(x,.303,.019,0,tau);g.fill()}
  g.fillRect(.053,.362,.186,.011);g.fillRect(.054,.39,.15,.009)
 })
 seed=save
}
