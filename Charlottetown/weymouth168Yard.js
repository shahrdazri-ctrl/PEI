// Street View source: Blue chair, path and hostas at 168 (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=W2CLgKaMtSiojIuMzPCAVg&heading=49&pitch=-8&fov=84.57
// The brick footpath, the detached chair by the maple and a parking
// restriction plate distinguish this frontage in the two side views.
{
 const p=weymouth,save=seed
 seed=395169
 const level=(x,z)=>.129+.138*softstep(9.342,15.719,z)+.011*Math.sin(3.06*x+1.29*z)
 gardenSurface(p,-194.462,-183.61,9.095,16.289,(x,z)=>{
  const bare=1-softstep(.55,2.068,Math.hypot(x+193.35,z-10.476))
  const path=1-softstep(.36,.63,Math.abs(x+186.032))
  return [level(x,z),bare*.47+.088,path*.83+bare*.146]
 },.191)
 for(let j=0;j<13;j++){
  const z=9.255+j*.223
  for(let i=0;i<5;i++){
   const x=-186.043+(i-2)*.232
   box(p,x,level(x,z),z,.224,.072,.215,pick([0x967568,0x9a8877,0x81756b,0xa29687]),'cement').rotation.x=-.032
  }
 }
 for(let i=0;i<10;i++){
  const x=-186.926-i*.769
  box(p,x,level(x,9.51)+.086,9.51,.762,.198,.144,0x76726a,'cement').rotation.z=range(-.021,.022)
 }
 for(let [x,z,w,h,d,c] of [[-184.414,10.591,1.41,2.368,1.31,0x355820],[-184.158,11.254,1.18,2.309,1.17,0x324b26],
 [-187.96,14.266,1.726,1.915,1.425,0x364b20],[-191.551,14.094,1.665,1.613,1.476,0x43522a],[-192.477,14.301,.606,.825,.779,0x4d6434]]){
  const base=level(x,z)
  clippedShrub(p,x,base+.132,z,w*.767,h*.862,d*.75,c,.831)
  for(let j=0;j<226;j++){
   const a=j*2.39996,t=range(.107,.984),f=Math.sqrt(Math.max(0,1-4*(.5-t)**2))*(.482+.084*Math.sin(4*a+1.072)+range(-.088,.067))
   const u=w*Math.cos(a)*f,v=d*Math.sin(a)*f,y=base+h*t
   if(j%6===0){
    const leaf=p.localToWorld(new T.Vector3(x+u,y+.061,z+v))
    rosette(leaf.x,leaf.y,leaf.z,.186,.205,.171,c,8,0)
   }
   pushFrond(p.localToWorld(new T.Vector3(x+u*.795,y-.18,z+v*.84)),
    p.localToWorld(new T.Vector3(x+u*1.078,y+range(.096,.218),z+v*1.09)),.351,c,range(1.051,2.537),j%3?0:2,a)
  }
  post(p,x,base+.191,z,.048,.453,0x624536)
 }
 hostaClump(p,-187.516,.181,10.713,.863,.724,0x466522,0x8d9c42,37)
 hostaClump(p,-188.043,.194,10.783,.54,.519,0x4d7032,0x97af48,30)
 onSite(p,-193.446,10.541,(x,s)=>{
  tree(x,s,13.527,3.572,0x526226,29,1.401,1.254)
  mapleCrown(x,s,3.538,9.599,1.217,[0x37441c,0x495b26,0x405821,0x566a2f,0x384e17])
 })
 const roundel=group(-189.382,2.584,16.025,pi,p)
 post(roundel,0,0,0,.134,.049,0x323133).rotation.x=pi*.5
 post(roundel,0,.045,.028,.043,.027,0xc1aa88).rotation.x=pi*.5
 const postQ=group(-188.034,0,9.719,pi-.059,p)
 box(postQ,0,1.327,0,.049,2.437,.036,0x878b8f)
 for(let s of [-1,1])box(postQ,.032*s,1.319,-.013,.014,2.42,.038,0xb1b6bb)
 for(let i=0;i<36;i++)box(postQ,0,.242+.052*i,.019,.014,.022,.007,0x484a4a)
 box(postQ,0,2.345,.035,.258,.455,.032,0x949498)
 sign(postQ,0,2.344,.054,.249,.45,'#dbdcd4',(g,t)=>{
  g.strokeStyle='#2a2926';g.lineWidth=.008
  g.beginPath();g.roundRect(.006,.006,.237,.438,.017);g.stroke()
  t('P',.124,.139,.161,.137,'#292929')
  g.strokeStyle='#a42f23';g.lineWidth=.023
  g.beginPath();g.arc(.124,.129,.095,0,tau);g.stroke()
  g.beginPath();g.moveTo(.057,.063);g.lineTo(.191,.201);g.stroke()
  // Only the two short lines are resolved in the panorama.
  for(let i=0;i<2;i++)for(let j=0;j<18;j++){
   g.fillStyle=i?'#706e68':'#934d43'
   if(j!==6&&j!==12)g.fillRect(.027+j*.011,.263+i*.033,.008,.016)
  }
  g.fillStyle='#28282c'
  g.fillRect(.181,.392,.046,.031)
  g.fillRect(.121,.405,.011,.01)
 })
 // Slender chrome tube frame, a shallow blue seat and curved back.
 const chair=group(-192.188,.174,9.967,pi-.344,p),steel=0xb5b8b0
 box(chair,0,.436,0,.472,.043,.458,0x222b38)
 for(let s of [-1,1]){
  const x=.222*s
  beam(chair,[x,.431,.207],[x,.014,.229],.014,steel)
  beam(chair,[x,.012,-.209],[x,.422,-.174],.014,steel)
  beam(chair,[x,.407,-.154],[x,.322,-.213],.014,steel)
  beam(chair,[x,.427,-.181],[x,.892,-.272],.014,steel)
  box(chair,.104*s,.686,-.224,.218,.361,.045,0x213e59).rotation.x=-.19
 }
 for(let [y,z] of [[.443,.214],[.443,-.166],[.887,-.271]])beam(chair,[-.229,y,z],[.229,y,z],.014,steel)
 for(let i=0;i<193;i++){
  const x=range(-194.366,-183.786),z=i<96?range(9.17,9.857):range(9.99,15.521)
  let y=level(x,z)+.016+(Math.abs(x+186.036)<.585?.043:0)
  const a=range(.009,.034)
  face(p,[[x-a,y,z],[x-.41*a,y+.01,z-a],[x+.87*a,y,z-a*.328],[x+a,y+.004,z+.628*a],[x,y,z+a]],
   pick([0x9c6330,0x92723e,0x6d5126,0x916746]))
 }
 gardenFringe(p,[-194.218,9.382],[-186.609,9.312],.164,.103,385,[0x516125,0x656e31,0x857f3b],level)
 seed=save
}
