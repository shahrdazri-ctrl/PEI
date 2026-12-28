// Street View source: Meter enclosure and gate (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=59NQFZG2xJ5vxw5N-veIdg&heading=294.5&pitch=3.5&fov=87.36
// The meter cabinet faces the road. Its service door and hood face
// the hinge post. Keep the folded entrance clear of the drive.
{
 // Plate just above eye level, facing the driveway approach.
 const plate=group(235.136,2.554,115.827,.48,p)
 box(plate,0,0,0,.319,.497,.022,0x61697a)
 sign(plate,0,0,.013,.303,.481,'#efefec',(g,t)=>{
  t('P',.151,.145,.167,.114,'#232733')
  g.strokeStyle='#b52631';g.lineWidth=.026
  g.beginPath();g.arc(.151,.143,.117,0,tau);g.stroke()
  g.beginPath();g.moveTo(.071,.061);g.lineTo(.234,.229);g.stroke()
  t('DRIVEWAY',.151,.323,.061,.282,'#212635')
  t('→',.217,.407,.095,.118,'#212635')
 })
 const shell=group(229.746,0,111.14,0,p)
 box(shell,1.22,.601,-1.618,2.73,.579,3.518,0x938a7c,'cement')
 box(shell,1.216,2.197,-1.631,2.383,2.626,3.198,0xa6b1bf)
 rib(shell,0,2.397,.889,3.493,0xc4ccd4,.092)
 const faceDoor=group(2.407,0,0,pi/2,shell)
 rib(faceDoor,0,3.26,.896,3.491,0xadb9c6,.098)
 box(shell,1.222,3.527,-1.636,2.534,.098,3.38,lip)
 box(shell,1.222,3.594,-1.636,2.421,.036,3.287,zinc)
 const leaf=group(1.502,0,.035,0,faceDoor)
 box(leaf,0,2.11,0,2.784,2.486,.052,0x63778a)
 box(leaf,0,2.11,.031,2.695,2.412,.025,0xb0bfcd,'sheet')
 box(leaf,.309,3.018,.263,.803,.411,.514,0xa8b5bf)
 box(leaf,.309,3.216,.281,.834,.045,.554,0xc0c9d4)
 for(let y of [1.089,2.198,3.155])
  post(leaf,-1.331,y,.061,.026,.126,0x536274)
 box(leaf,1.126,2.113,.096,.068,.249,.095,rubber)
 for(let k of [-1,1]){
  const bulb=group(-.741+.088*k,3.126,.113,.41*k,leaf)
  post(bulb,0,0,0,.069,.133,zinc).rotation.x=pi/2
  post(bulb,0,0,.068,.061,.012,0xffedc9).rotation.x=pi/2
 }
 sign(leaf,-.782,2.547,.061,.467,.149,'rgba(0,0,0,0)',(g,t)=>t('J0585',.234,.075,.13,.449,'#2b3d51'))
 box(shell,.422,1.296,.149,.616,.473,.303,0x959da6)
 box(shell,.422,1.564,.196,.703,.042,.46,zinc).rotation.x=.214
 box(shell,1.482,2.27,.081,.381,.345,.182,0x808990)
 post(shell,1.482,2.267,.231,.107,.145,0x9ba4a8).rotation.x=pi/2
 post(shell,1.482,2.267,.305,.09,.012,0x6c7e84,'glass').rotation.x=pi/2
 post(shell,1.536,4.081,.046,.036,3.392,0x80898c)
 for(let y of [2.584,3.102,3.461])box(shell,1.537,y,.042,.154,.043,.097,0x73787f)
 for(let i of [0,.094])pipe(shell,[[1.54+i,2.122,.087],[1.54+i,.75+i,.087],[2.301,.75+i,.087],[2.301,.482,.087]],.018,0x7f888c)
 pipe(shell,[[1.54,5.779,.045],[1.672,5.737,.113],[1.768,5.482,.127],[1.729,5.277,.123],[1.541,5.201,.057]],.018,rubber)
 // Concrete threshold and the two fence runs.
 box(shell,2.872,.783,-1.584,1.068,.233,3.251,0x8c8a88,'cement')
 const fence=(x,z,u,v,h)=>{
  const w=Math.hypot(u-x,v-z)
  const q=group(x,0,z,Math.atan2(z-v,u-x),p)
  face(q,[[0,.441,0],[w,.441,0],[w,h,0],[0,h,0]],0x747b82,'chain')
  for(let y of [.472,1.586,h])beam(q,[0,y,0],[w,y,0],.024,0x858b93)
  post(q,0,1.464,0,.041,2.252,0x838c97)
  for(let y of [.612,1.081,2.234])post(q,0,y,0,.051,.048,zinc)
  recordParcel(q,w/2,0,w,.094,false)
 }
 const posts=[228.196,229.568,231.34,232.923,233.79,235.973,237.899]
 for(let i=1;i<posts.length;i++)fence(posts[i-1],111.872,posts[i],111.872,2.449)
 const end=group(237.899,0,111.873,0,p)
 post(end,0,1.433,0,.083,2.347,zinc)
 post(end,0,2.614,0,.095,.052,0x9ba1a4)
 for(let y of [.57,1.61,2.332]){
  post(end,0,y,0,.093,.067,0x686f76)
  box(end,-.063,y,-.091,.184,.049,.189,0x7f8689)
 }
 beam(end,[-4.107,.499,0],[-.051,2.439,0],.014,zinc)
 fence(237.809,111.656,237.715,107.546,2.452)
 post(p,237.715,1.467,107.546,.039,2.061,zinc)
 beam(p,[237.809,.498,111.65],[237.715,2.43,107.546],.019,zinc)
 sign(end,-.945,2.175,.042,.522,.389,'#ebebe6',(g,t)=>{
  g.fillStyle='#af352d';g.fillRect(0,0,.522,.148)
  t('NOTICE',.261,.075,.085,.466)
  t('VIDEO',.261,.216,.071,.434,'#262532')
  t('SURVEILLANCE',.261,.302,.065,.498,'#262532')
 })
 beam(end,[-3.281,2.045,.036],[-3.102,.292,.293],.025,0xc99435)
}
