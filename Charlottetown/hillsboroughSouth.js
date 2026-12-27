// Street View source: Black truck and motorcycle (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=w2dzW5XH8DJ0ciGrWjytvg&heading=280&pitch=-8&fov=58.4
// Looking down the single yellow line from the numbered doorways. The
// pickup with a cap is parked just before the Fitzroy stop and direction sign.
{
 const p=hillsborough,save=seed
 seed=3209361
 const chalk=0xe1ddd2,tar=0x504640
 const bar=(x,z,b,d,h=.0482)=>patch(p,x,z,b,d,chalk,'plain',h)
 bar(-111.612,-2.826,.435,4.288)
 for(const x of [-112.88,-114.268])bar(x,-.702,.155,11.984)
 const pole=group(-112.242,0,-5.562,pi/2,p)
 cornerStop(pole,0,0,0,true)
 post(pole,0,1.439,0,.032,2.87,0x555451)
 box(pole,0,2.622,.027,1.124,.324,.032,0xd1d4ce)
 sign(pole,0,2.622,.049,1.116,.302,'#292b2e',g=>{
  g.fillStyle='#e2e1d4';g.beginPath()
  for(const [x,y] of [[.033,.099],[.775,.099],[.775,.021],[1.08,.15],[.775,.282],[.775,.204],[.033,.204]])g.lineTo(x,y)
  g.fill()
 })
 box(pole,0,1.45,.034,.487,.342,.029,0xcfc9bd)
 for(const y of [1.533,1.498,1.442,1.393])box(pole,0,y,.051,y===1.498?.358:.236,.017,.008,0x9a6058)
 const treeEnd=group(-112.523,0,-9.913,pi/2,p)
 post(treeEnd,0,1.275,0,.036,2.61,0x676669)
 box(treeEnd,0,2.335,.033,.487,.526,.051,0x9a9485)
 // A narrow, cracked utility patch where the line splits at the stop.
 const joint=[[-106.116,-1.052],[-106.502,-.916],[-106.922,-1.2],[-108.532,-1.302],[-108.543,-1.052],[-109.665,-.89],[-110.087,-1.734]]
 pavedPath(p,joint,.023,tar,'plain',.041)
 for(let i=0;i<8;i++){
  let x=range(-103.156,-70.642),z=range(-2.9,1.994)
  const arr=[[x,z]]
  for(let j=0;j<8;j++)arr.push([x-=range(.054,.42),z+=range(-.233,.194)])
  pavedPath(p,arr,.013,0x635852,'plain',.039)
 }
 // Two different rows. Across the street are a silver hatch, blue sedan,
 // white fastback, grey hatch with a rear rack, and two dark crossovers.
 const east=[
  [-67.232,5.233,0xb7bcc0,3,.013],[-73.883,5.131,0x182f53,0,-.012],
  [-80.011,4.953,0xd6d7d8,7,.009],[-85.412,4.869,0x4b4b4e,3,.021],
  [-91.236,4.663,0x46484b,1,.023],[-97.179,4.587,0x38393c,1,.022],
  [-103.412,4.372,0x202329,3,.019],[-108.429,4.208,0xdadae0,0,.014]
 ]
 for(const [x,z,col,kind,turn] of east){
  const car=park(p,x,z,pi*.5-turn,col,kind)
  if(x===-85.412){
   const rack=group(0,.361,-2.241,.016,car)
   beam(rack,[0,-.099,.217],[0,-.11,-.211],.034,0x212325)
   beam(rack,[0,-.11,-.201],[0,.933,-.119],.042,0x212325)
   for(const y of [.113,.741,.942]){
    beam(rack,[-.394,y,-.172],[.394,y,-.172],.031,0x26282a)
    for(const s of [-1,1])box(rack,.369*s,y,-.181,.073,.093,.092,y===.113?0xa62b1e:0x19191c)
   }
  }
 }
 // Low black roof, blue paint and contrasting dark bonnet on the two
 // cars sheltered by the tree at the red veranda.
 park(p,-63.676,-4.711,-pi*.5+.019,0xaaaeb1,1)
 park(p,-69.116,-4.741,-pi*.5+.009,0x222428,7)
 const sport=park(p,-73.996,-4.928,-pi*.5+.015,0x103778,7)
 const badge=group(0,0,0,0,sport)
 for(const s of [-1,1])box(badge,s*.564,1.1,-2.123,.05,.158,.077,0x1b1e25)
 box(badge,0,1.168,-2.16,1.516,.043,.194,0x191a21)
 box(badge,0,1.178,-2.248,1.528,.049,.026,0x202028)
 for(const s of [-1,1])box(badge,s*.939,.178,-.024,.072,.088,2.036,0x0e2e68,'paint')
 park(p,-86.775,-5.097,-pi*.5+.004,0x3f4144,0)
 park(p,-98.672,-5.472,-pi*.5+.034,0x181a1d,7)
 const cap=park(p,-107.928,-5.573,-pi*.5+.028,0x243830,2)
 box(cap,0,1.554,-1.955,1.885,.579,1.71,0x273c37,'paint')
 box(cap,0,1.839,-1.951,1.927,.109,1.812,0x32413d,'paint')
 for(const s of [-1,1]){
  box(cap,.947*s,1.577,-1.961,.054,.414,1.316,0x111517)
  box(cap,.977*s,1.577,-1.954,.019,.348,1.232,0x212932,'glass')
  box(cap,.977*s,1.57,-2.026,.042,.37,.036,0x191c20)
  box(cap,0,1.961,-1.951+s*.624,2.025,.051,.093,0x232427)
  for(let k of [-1,1])box(cap,k*.794,1.913,-1.951+s*.624,.078,.099,.086,0x191a1d)
 }
 box(cap,0,1.555,-2.832,1.689,.473,.06,0x191c1b)
 box(cap,0,1.555,-2.871,1.559,.413,.027,0x26323d,'glass')
 box(cap,0,1.87,-2.86,.542,.046,.044,0x982320)
 // Damp edge and leaf litter in the gutter below the deciduous trees.
 for(const [x,z,run] of [[-72.603,6.259,6.933],[-92.078,5.891,8.337],[-110.64,-6.69,3.017],[-80.083,-6.251,5.78]]){
  for(let i=0;i<126;i++){
   const u=range(-run*.5,run*.5),size=range(.026,.121)
   const flake=patch(p,x+u,z+.023*u-Math.sign(z)*r()**2*.491,size,size*range(.28,.89),pick([0x8c6441,0x826654,0xba884e,0x7b633a,0xb28243]),'plain',range(.037,.043))
   flake.rotation.z=range(0,pi)
  }
 }
 seed=save
}
