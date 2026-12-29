// Street View source: Raised garden (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=V3xumdwWweMrIRQGHSJc9Q&heading=154&pitch=3&fov=95.23
// This stretch rises back from the curb. At the blue house the walk is
// terraced. At the double garage it becomes two differently worn tracks.
{
 const c=0xbbd0dd,tile=0x585159,w=9.47,d=10.361
 function form(x,z){
  let near=softstep(65.387,68.231,x),end=softstep(115.837,113.79+.795*softstep(8.918,11.15,z),x)
  let level=1.091+.245*softstep(83.1,95.14,x)-.165*softstep(103.956,109.663,x)
  let drive=softstep(104.817,107.491,x)
  let start=softstep(3.04,4.228,z)*(.669+.09*Math.sin(.9*x))
  let slope=softstep(3.085,11.083,z)
  let green=.131+start+(level-.762)*slope
  let road=.063+(level-.063)*Math.min(1,(z-3.06)/10.487)
  let fade=end*near*softstep(29.818,20.116,z)
  let steps=softstep(.646,.405,Math.abs(x-99.212))*softstep(4.308,3.987,z)
  let h=(green+(road-green)*drive)*fade*(1-steps*.91)
  let u=x-109.441+.064*Math.sin(z*1.26),split=softstep(10.611,13.268,z)
  // End both surface materials under the closed doors. Extending
  // them to the back of the lawn painted a second driveway behind the garage.
  let faded=softstep(14.76,14.144,z)*softstep(3.238,2.863,Math.abs(u))*Math.max(softstep(.461,.641,Math.abs(u)),split)
  let aged=u<.2?.958:.776
  return [h,(u<.29&&u> -3.056?.958:0)*faded,faded*aged,fade*.91]
 }
 gardenSurface(p,61.751,115.837,3.048,29.818,form,.303)
 let high=(x,z)=>form(x,z)[0]
 let a=frontage(p,100.033,12.093,w,d,4.877,4.401,c,true,tile,1.344)
 for(let u of [-1.994,1.771]){
  let q=group(u,0,-.673,0,a)
  box(q,0,5.835,-1.628,1.385,2.102,3.375,c,'side')
  gable(q,1.408,3.501,6.832,.657,c,tile)
  pane(q,0,5.945,.104,.921,1.428,1,white)
  drape(q,0,5.946,.928,1.411,.109,0xb8ad99,.201)
 }
 const annex=group(5.654,0,-.923,0,a)
 walls(annex,2.218,8.362,4.942,c,1.438)
 box(annex,0,4.883,-4.188,2.32,.184,8.52,0x575354,'roof')
 box(annex,.067,5.842,-2.065,1.928,2.157,4.214,c,'side')
 gable(annex,2.077,4.387,6.831,.914,c,tile)
 pane(annex,.041,5.912,.093,1.022,1.461)
 pane(annex,.035,3.331,.114,1.148,1.616)
 let side=group(1.158,0,-4.293,pi/2,annex)
 for(let u of [-1.929,.3,1.87])pane(side,u,3.377,.067,1.14,1.219,1,white,true)
 let east=group(-4.759,0,-d/2,-pi/2,a)
 pane(east,-.535,5.752,.049,1.076,1.547)
 pane(east,1.992,3.091,.096,1.301,1.348,2)
 gableVent(east,-.474,7.052,.489)
 post(east,-2.094,4.91,.11,.069,3.954,iron)
 chimneypot(a,-.771,9.736,-4.457,.425,2.152,0x85645b)
 for(let [u,v,ww,n] of [[-3.011,3.446,1.937,2],[3.463,3.385,.897,1]]){
  pane(a,u,v,.071,ww,1.496,n,white,true)
  drape(a,u,v,ww,1.492,.085,0xa09282,.188)
 }
 const x=.809
 entryGlass(a,x,1.766,.151,white)
 box(a,x,4.313,.491,1.838,.121,1.025,0x41423f,'roof').rotation.x=.346
 for(let j=-5;j<=5;j++){
  box(a,x+j*.178,4.327,.479,.035,.127,1.043,0x615d55).rotation.x=.349
  box(a,x+j*.178,4.051,1.001,.174,.239,.051,0x36383b)
 }
 for(let s of [-1,1])beam(a,[x+.841*s,3.737,.043],[x+.841*s,4.042,.895],.019,iron)
 let stepset=group(x,1.209,.298,0,a)
 steps(stepset,0,0,.632,1.321,4,.309,0x343536,0x9a968f)
 const xp=99.212
 pathSlope(p,xp,10.889,xp,4.116,.861,(x,z)=>Math.max(.87,high(x,z)+.061),'cement',0xb8a691,7)
 for(let i=0;i<4;i++){
  box(p,xp,.145+i*.103,3.219+.295*i,.988,.223+i*.209,.307,0xb49b83,'cement')
 }
 for(let side of [-1,1]){
  let xx=xp+.487*side
  for(let z of [3.212,4.954,6.814])post(p,xx,.591+high(xx,z),z,.023,1.184,iron)
  for(let y of [.366,1.11])beam(p,[xx,.056+y,3.246],[xx,.869+y,4.944],.022,iron)
  beam(p,[xx,1.967,4.939],[xx,2.161,6.812],.022,iron)
 }
 let lamp=group(99.887,high(99.887,5.603),5.603,0,p)
 post(lamp,0,.787,0,.046,1.577,iron)
 post(lamp,0,1.731,0,.131,.322,0xd7cab1,'lamp')
 for(let u of [-.076,.076])for(let z of [-.077,.077])post(lamp,u,1.734,z,.013,.34,iron)
 part(lamp,new T.ConeGeometry(.211,.213,6),0,2.018,0,1,1,1,iron)
 // The garage is set back from the main wall. Two unequal strips of asphalt.
 const bay=group(109.474,0,14.033,pi,p)
 walls(bay,8.922,7.938,4.396,c,1.197)
 box(bay,0,4.476,-3.827,9.233,.187,8.355,0x777573,'roof')
 for(let u of [-1.827,1.256])serviceBay(bay,u,1.154,.093,2.561,2.196,0xebe9e6,0)
 entryGlass(bay,3.57,1.323,.091,white)
 box(bay,3.57,1.236,.381,1.286,.184,.788,0xaf9888,'wood')
 lightFixture(bay,2.949,3.291,.049)
 // Leave the grass seam clear. The wheels of both bins sit on
 // the slope between the angled gate and the east garage jamb.
 for(let [x,z,c,a] of [[114.137,11.62,0x405537,.071],[113.916,12.357,0x32394e,-.076]]){
  // Keep the previous pair of draws per bin in the street sequence.
  const cap=pick([0x5c6157,0x454842]),tilt=range(-.018,.018)
  const y=high(x,z),t=group(x,y,z,-pi/2+a+tilt,p)
  t.rotation.order='YXZ'
  t.rotation.z=Math.atan2(high(x,z+.263)-high(x,z-.263),.526)
  t.rotation.x=Math.atan2(high(x+.28,z)-high(x-.28,z),.56)
  const ring=(sx,sz,h)=>[[-sx,h,sz],[sx,h,sz],[sx,h,-sz],[-sx,h,-sz]]
  const base=ring(.226,.227,.047),rim=ring(.279,.293,.942)
  for(let i=0;i<4;i++){
   const j=(i+1)%4
   face(t,[base[i],base[j],rim[j],rim[i]],c)
  }
  box(t,0,.061,0,.458,.069,.452,c)
  for(let sign of [-1,1]){
   const u=.249*sign
   post(t,u,.115,-.203,.118,.083,0x222124).rotation.z=pi/2
   post(t,u+sign*.043,.115,-.203,.043,.011,cap).rotation.z=pi/2
   box(t,u,.517,-.215,.037,.672,.047,c)
   box(t,u,.976,-.331,.069,.053,.122,c)
   box(t,.147*sign,1.044,-.063,.034,.022,.435,c)
   box(t,.209*sign,.044,.189,.043,.086,.051,c)
  }
  box(t,0,.937,0,.601,.083,.645,c)
  box(t,0,.991,0,.632,.048,.68,c)
  box(t,0,1.021,-.026,.445,.032,.511,c)
  beam(t,[-.327,.971,-.388],[.327,.971,-.388],.025,iron)
  beam(t,[-.243,.987,.363],[.243,.987,.363],.023,c)
  for(let u of [-.197,.197])box(t,u,.979,.329,.041,.043,.078,c)
  shade(t,0,0,.971,.928)
  recordParcel(t,0,-.012,.584,.663,false)
 }
 for(let j=0;j<32;j++){
  let x=range(89.362,98.072),z=range(4.175,10.334)
  plant(p,x,z,range(.454,.898),high(x,z)+range(.516,1.526),pick([0x57622d,0x765d2f,0x384e25,0x857642,0x535a25]))
 }
 for(let x of [97.441,101.289,103.061]){
  for(let j=0;j<6;j++)plant(p,x+range(-.743,.693),range(9.980,11.835),.556,range(1.636,3.557),x>102?0x594833:0x425526)
 }
 for(let [l,u,t] of [[81.218,98.052,1799],[100.342,104.659,651],[108.968,109.668,237]]){
  gardenFringe(p,[l,4.351],[u,4.461],.305,l>108?.09:.418,t,[0x807437,0xa28446,0x62551e,0x74642c,0xafa163],high)
 }
 gardenFringe(p,[81.641,5.163],[94.454,5.936],.697,.572,1317,[0x746629,0x5a6328,0x9d8244],high)
 gardenFringe(p,[90.531,4.572],[97.42,9.876],1.21,.683,1056,[0x63652e,0x49532a,0x887847,0x887234],high)
 floweringBorder(p,[[83.638,4.936],[89.189,5.377],[94.564,4.969],[97.057,5.685]],1.341,.734,0x646029,[0xb897bd,0xcab7cf,0xe2dbce])
 for(let j=0;j<22;j++)plant(p,range(78.294,85.58),range(6.931,11.184),range(.699,1.469),range(1.983,3.147),pick([0x593e28,0x775028,0x35452b,0x53562a]))
 grove(p,[[91.112,8.876,7.626,2.994,0x546129],[84.543,16.837,12.182,5.87,0x36521d],[97.113,20.992,13.174,5.919,0x415525],[84.789,26.917,11.14,5.036,0x324e2a]])
}
