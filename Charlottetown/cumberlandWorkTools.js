// Street View source: Broom and shovels at the last rail (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=299oVzkirMx9Kfg01iQTIg&heading=53.5&pitch=-31.5&fov=72.86
// The push broom and two long handles cross at the northern
// sawhorse. Perspective reverses the apparent order from Fitzroy.
{
 const hold=seed
 seed=186349
 const blue=0x455784,chrome=0xbdb9ad
 const sweep=group(312.797,edgeLevel(312.797,99.214)+.038,99.214,-1.301,p)
 sweep.rotation.order='YXZ'
 sweep.rotation.z=.093
 box(sweep,0,.038,0,.678,.022,.079,0x938169)
 box(sweep,0,.048,0,.568,.016,.059,chrome)
 for(let i=0;i<33;i++){
  const tuft=group(-.327+.02*i,0,0,0,sweep)
  tuft.rotation.z=(16-i)*.012
  box(tuft,0,-.007,0,.018,range(.062,.079),range(.066,.085),pick([0x304268,0x2a3767,blue,0x37497f]))
 }
 const head=[312.811,.179,99.213],joint=[312.908,.381,99.214]
 beam(p,head,[313.503,1.547,99.194],.014,0xc49c6f)
 for(let dz of [-.192,.192])beam(p,[312.807+.22*dz,.185,99.219+dz],joint,.0047,chrome)
 beam(p,head,joint,.018,0xbcb8b0)

 function scoop(x,z,angle,end,paint){
  const q=group(x,edgeLevel(x,z)+.017,z,angle,p)
  const h=group(0,0,0,0,q)
  h.rotation.x=.514
  const metal=0x625e58
  face(h,[[-.107,0,.105],[.107,0,.105],[.106,.018,-.128],[-.103,.018,-.128]],metal)
  for(let s of [-1,1])face(h,[[.105*s,0,.107],[.104*s,.041,.039],[.102*s,.074,-.111],[.105*s,.017,-.128]],0x545351)
  const a=[x,q.position.y+.054,z],b=a.map((u,i)=>u+.192*(end[i]-u))
  beam(p,a,b,.022,0x5f5c5a)
  beam(p,b,end,.015,paint)
  return a
 }
 scoop(312.859,98.934,-1.892,[313.444,1.398,99.17],0xab885f)
 const tip=[312.94,1.37,99.324]
 const base=scoop(313.528,99.451,1.86,tip,0xe5a132)
 beam(p,tip,tip.map((val,i)=>val*.845+base[i]*.155),.021,0x1d1e1e)
 // Wet asphalt crumbs beneath the rail and at the blue sprayed square.
 const pile=(x,z,w,d,h,bluePaint)=>{
  const ground=(u,s)=>edgeLevel(u,s)
  if(bluePaint){
   for(let j=0;j<4;j++){
    const a=group(x,0,z,j*pi*.5,p)
    for(let k=0;k<117;k++){
     const u=range(-.517,.537),s=.474+range(-.114,.114)
     const v=x+u*Math.cos(a.rotation.y)+s*Math.sin(a.rotation.y),t=z+s*Math.cos(a.rotation.y)-u*Math.sin(a.rotation.y)
     patch(p,v,t,range(.044,.156),range(.036,.081),pick([0x6784a1,0x4d6d87,0x8996a2,0x7c8993]),'road',ground(v,t)+.0045+range(0,.004)).rotateZ(range(-1.5,1.5))
    }
   }
  }
  const chunk=new T.DodecahedronGeometry(1)
  for(let i=0;i<89;i++){
   const t=r()**.44,theta=r()*tau,u=x+Math.sin(theta)*w*t,s=z+Math.cos(theta)*d*t
   const rad=range(.013,.066)*(1-.121*t)
   const c=pick([0xaf9c83,0xc7ad99,0xafa69a,0x958674,0x8a786c,0x877565,0x514134])
   const g=part(p,chunk,u,ground(u,s)+h*(1-t*t)+rad*.167,s,rad*1.278,rad*.735,rad,c,'road')
   g.rotation.set(range(-.528,.528),theta,range(-.332,.332))
  }
 }
 pile(313.393,99.969,.288,.398,.084,false)
 pile(313.546,96.175,.293,.25,.095,true)
 for(let [x,z] of [[313.31,111.76],[313.454,113.16],[313.566,107.773]])pile(x,z,.123,.205,.039,false)
 // Thin orange marker beside the exposed turf.
 const marker=group(316.862,grassLevel(316.862,111.226),111.226,0,p)
 marker.rotation.z=.038
 marker.rotation.x=-.083
 post(marker,0,.017,0,.182,.035,0x44403d)
 post(marker,0,.031,0,.091,.049,0x2f2e2b)
 post(marker,0,.59,0,.046,1.191,0xe8532e)
 for(let y of [.918,1.041,1.139])post(marker,0,y,0,.047,.052,0xe1d7cf)
 post(marker,0,1.188,0,.034,.004,0x92342c)
 // A two hour parking panel on the perforated post near number 186.
 const signpost=group(315.775,.208,99.799,-1.46,p)
 signpost.rotation.order='YXZ'
 signpost.rotation.z=-.02
 signpost.rotation.x=-.036
 box(signpost,0,1.382,0,.057,2.781,.024,0x9f9f95)
 for(let f of [-1,1])box(signpost,.028*f,1.381,-.021,.008,2.782,.027,0x777771)
 for(let j=0;j<68;j++)box(signpost,0,.094+j*.033,.013,.012,.015,.004,0x464642)
 box(signpost,0,2.564,.019,.296,.448,.027,0x99998e)
 sign(signpost,0,2.564,.035,.289,.439,'#f3f0e3',(g,t)=>{
  const green='#216148'
  g.strokeStyle=green;g.lineWidth=.011;g.beginPath();g.roundRect(.01,.01,.269,.419,.022);g.stroke()
  t('P',.144,.127,.19,.105,green)
  g.beginPath();g.arc(.144,.124,.097,0,tau);g.stroke()
  t('2h',.144,.287,.069,.171,green)
  g.fillStyle=green;g.fillRect(.069,.356,.155,.011)
  for(let f of [-1,1]){
   g.beginPath();g.moveTo(.145+.102*f,.362);g.lineTo(.145+.063*f,.343);g.lineTo(.145+.063*f,.378);g.fill()
  }
 })
 recordParcel(signpost,0,0,.057,.04,false,1)
 seed=hold
}
