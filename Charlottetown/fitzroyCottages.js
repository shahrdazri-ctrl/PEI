// Street View source: Fitzroy • weathered cottage door (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=40C89ekBKru8ibqlkItaVQ&heading=163&pitch=2&fov=45.38
// The paired cottages east of 192 are almost completely covered by the
// maples. The window, door, meter and hedge give better depth cues than the
// roof. The hidden parts of the yellow cottage are approximate.
{
 const p=euston,save=seed
 seed=4871295
 const ash=0xaaa69f,milk=0xd9dbd0,cream=0xe7dfd0,yellow=0xc39f50,dark=0x232027
 const cottage=group(83.057,0,135.919,pi,p)
 house(cottage,4.41,9.56,3.413,2.229,yellow,false,0x534c44,.221)
 pane(cottage,-.412,1.84,.036,.899,1.412,1,milk)
 box(cottage,-.416,1.886,.16,.859,1.239,.012,0x65685d,'glass')
 box(cottage,-.419,1.643,.181,.914,.065,.023,milk)
 box(cottage,-.419,1.095,.101,1.161,.084,.241,0xb0a68a)
 door(cottage,1.493,.277,.068,0xdad7cd,true)
 box(cottage,1.494,.172,.581,1.393,.291,1.072,0x645344,'wood')
 powerMeter(cottage,.508,1.13,3.835)
 const returnWall=group(-2.199,0,0,-pi*.5,cottage)
 powerMeter(returnWall,-1.547,1.011,2.93)
 for(let x of [-.989,-1.55,-1.955]){
  beam(cottage,[x,.095,.091],[x,1.14,.124],.034,0x47372a)
  beam(cottage,[x,1.153,.124],[x+.095,1.258,.091],.037,0x4b4137)
 }
 for(let x of [1.739,2.111]){
  box(cottage,x,.613,1.155,.073,1.149,.092,0x3a3228)
  beam(cottage,[x,1.166,1.161],[x,1.166,.026],.034,0x3a3228)
 }
 const q=group(89.551,0,133.689,pi,p)
 const w=4.549,d=10.496,y=4.439
 box(q,0,.214,-d*.5,w,.396,d,0x736863,'cement')
 box(q,0,2.398,-d*.5,w,4.082,d,ash,'cedar')
 box(q,0,2.416,.033,w-.111,4.067,.083,0x918c88,'cedar')
 const side=group(-w*.5,0,0,-pi/2,q)
 box(side,-8.96,2.431,.026,3.076,4.021,.052,0xcac1ae,'side')
 pane(side,-8.478,4.006,.055,.713,.536,1,milk)
 // Eave boards and the offset junction of the shallow rear roof.
 for(let s of [-1,1]){
  box(q,s*w*.5,2.384,-d+.059,.127,4.106,.16,cream)
  box(q,s*w*.5,2.347,.041,.152,4.184,.154,milk)
  box(q,s*(w*.5+.117),y-.032,-d*.498,.272,.141,d+.443,cream)
  box(q,s*(w*.5+.223),y+.042,-d*.498,.085,.091,d+.447,0x544d43)
 }
 pediment(q,0,4.387,.079,w+.378,2.95,7.458,0x867e74,milk,0x514e48,'cedar',.104)
 pediment(q,0,4.387,-7.172,w+.434,1.924,3.567,0xc9c0af,cream,0x615d58,'side',.113)
 face(q,[[-w*.5,4.384,-7.361],[0,7.332,-7.361],[w*.5,4.384,-7.361]],ash,'cedar')
 face(q,[[-w*.5,4.383,-d],[0,6.291,-d],[w*.5,4.383,-d]],ash,'cedar')
 chimneypot(q,.374,7.182,-4.026,.491,1.239,0x885a44)
 pane(q,-.733,5.342,.131,.548,1.359,1,cream)
 pane(q,.037,2.041,.108,.898,1.377,1,milk)
 box(q,.037,2.34,.236,.824,.591,.019,0x53524b,'glass')
 box(q,.037,1.756,.237,.823,.499,.023,0x292c29,'glass')
 box(q,.037,2.006,.257,.912,.061,.026,0xbcbdb2)
 drape(q,.037,2.089,.842,1.298,.25,0x343e34,.089)
 powerMeter(group(0,0,.119,0,q),-.984,1.959,4.449)
 const entry=group(-1.674,.396,.137,0,q)
 box(entry,0,1.135,0,1.058,2.373,.178,milk)
 box(entry,0,1.143,.097,.932,2.233,.047,dark)
 box(entry,.001,1.135,.127,.873,2.167,.032,cream)
 box(entry,0,1.551,.155,.612,1.089,.048,0x3c3934)
 box(entry,0,1.551,.183,.537,1.017,.017,0x857963,'glass')
 for(let s of [-1,1]){
  box(entry,s*.192,.536,.158,.33,.775,.023,0xbbb3a6)
  box(entry,s*.192,.534,.179,.293,.718,.024,0xdfdacd)
  for(let j of [0,1,2])for(let t of [-1,1]){
   const x=s*(.18-.034*j),y=1.552+.228*(j-1)
   beam(entry,[0,y+.198*t,.211],[x,y,.211],.009,dark)
  }
 }
 for(let y of [.996,1.168])post(entry,.353,y,.216,.036,.107,0x493c2c).rotation.x=pi*.5
 box(entry,0,2.359,.11,1.189,.099,.22,cream)
 steps(q,-1.679,.167,.395,1.171,2,.397,0,0x645e58)
 // A shallow angle between the two sagging runs of pickets keeps the
 // path to the door clear. A few of the boards have lost their paint.
 function paling(x,z,u,t,n,lean,paint){
  const a=group(x,0,z,-Math.atan2(t-z,u-x),p),l=Math.hypot(x-u,z-t)
  a.rotation.x=lean
  for(let h of [.351,.783])box(a,l/2,h,0,l,.099,.049,paint,'wood')
  for(let i=0;i<n;i++){
   let b=l*(i+.48)/n,h=.966+range(-.073,.073)-Math.sin(b/l*pi)*.057
   const color=x<91&&i>n-4?0x9a8569:paint
   const board=group(b,h*.5,.05,0,a)
   board.rotation.z=range(-.057,.058)
   box(board,0,0,0,.089,h,.037,color,'wood')
   face(board,[[-.045,h*.5,.019],[0,h*.5+.073,.019],[.044,h*.5,.019]],color)
  }
 }
 paling(87.659,133.421,87.469,130.601,19,.129,0x221e23)
 paling(87.469,130.601,90.458,130.322,21,-.169,0x2b272d)
 paling(91.886,130.53,92.579,134.418,26,.15,0x27252b)
 for(let [x,z] of [[90.403,130.327],[91.862,130.545],[87.467,130.63],[92.614,134.459]]){
  box(p,x,.64,z,.099,1.257,.107,0x2b2626,'wood')
 }
 for(let i=0;i<3;i++){
  const pl=box(p,92.428+i*.145,.092+i*.042,131.996,.101,.068,2.747,0x715b42,'wood')
  pl.rotation.y=range(-.124,.034)
 }
 box(p,89.642,.312,133.134,1.116,.636,.037,0x585651).rotation.x=.483
 box(p,89.621,.312,133.086,1.025,.54,.027,0x262727).rotation.x=.483
 // Bare soil under the canopy and leaf litter across both paths.
 for(let [x,z,u,t] of [[86.471,129.019,86.404,139.874],[90.954,129.025,91.32,133.482]]){
  ribbon(p,x,z,u,t,x<89?2.021:1.104,0xeb9585,'grass',.024)
 }
 patch(p,89.977,131.937,4.5,2.87,0xe39e87,'grass',.022)
 for(let j=0;j<392;j++){
  let x=j<206?range(85.367,87.575):range(87.815,92.686)
  let z=range(129.162,x>87.5?133.628:136.814),size=range(.029,.127)
  const leaf=group(x,range(.027,.042),z,range(0,pi),p)
  face(leaf,[[-size*.52,0,0],[-size*.13,.002,size*.31],[size*.47,0,.061*size],[0,.004,-size*.273]],pick([0x63432f,0xc48538,0x8c612a,0xbca157,0x76683a]))
 }
 for(let [x,z] of [[82.92,133.36],[86.132,130.801],[88.224,131.369]]){
  for(let j=0;j<9;j++){
   const a=range(0,tau),l=range(1.325,2.436),u=x+Math.cos(a)*l,t=z+Math.sin(a)*l
   const h=range(2.428,4.126)
   beam(p,[x,h+.733,z],[u,h+.486,t],.09,0x453928)
   for(let k=0;k<4;k++)onSite(p,u+range(-.64,.64),t+range(-.65,.65),(b,s)=>{
    spray(b,h+range(-.229,.651),-s,1.025,1.123,1.071,pick([0x3c5628,0x314522,0x4f6030]))
   })
  }
  gardenFringe(p,[x-.489,z],[x+.497,z],.597,.419,159,[0x526428,0x45471b,0x765736])
 }
 for(let i=0;i<11;i++)plant(p,93.163+.136*Math.sin(i),133.577+.844*i,1.211,range(2.19,2.604),pick([0x414e22,0x4a602e,0x46531f]))
 gardenFringe(p,[93.923,133.716],[94.323,142.258],.747,.371,428,[0x686732,0x404921,0x7f7b3e])
 onSite(p,93.584,131.249,(x,s)=>bin(x,s,0x314b33,.006,.155))
 onSite(p,95.484,130.188,(x,s)=>bin(x,s,0x252732,.007,-.479))
 seed=save
}
