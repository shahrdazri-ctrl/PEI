// Street View source: Red veranda (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=tUC_c8QrvdJ8NQWhP0Xsag&heading=218&pitch=8&fov=97.41
// The porch wraps to the left of the front gable. Spun timber columns,
// pierced brackets and dark green sashes sit above the sloping lawn.
{
 const p=hillsborough, q=group(-68.229,0,-14.299,0,p)
 const save=seed,red=0x99443f,trim=0xe2ddd2,teal=0x214b40,tread=0x358b98
 const shingle=0x754740,wood=0x635344
 seed=2192606
 const w=6.991,d=12.943,h=7.474
 const grass=(x,z)=>{
  const u=Math.min(1,Math.max(0,(-z-7.548)/5.393)),t=u*u*(3-2*u)
  const wing=Math.min(1,(x+77.441)/3.19,(-60.204-x)/3.514)
  return .061+Math.max(0,wing)*(.774*t+.055*Math.sin(x*1.133)*Math.sin(z)*t)
 }
 gardenSurface(p,-77.441,-60.204,-26.331,-7.667,(x,z)=>[grass(x,z),.017+.132*Math.sin(z)**2,0,0])
 house(q,w,d,h,3.388,red,false,shingle,1.03)
 for(let s of [-1,1]){
  const x=s*1.692+.168,b=s<0?1.534:1.17
  pane(q,x,6.063,.067,b,1.847,2,trim)
  drape(q,x,6.122,b,1.817,.073,0x958b79,.198)
  box(q,x,7.093,.134,b+.373,.138,.126,trim)
  box(q,x,7.176,.133,b+.419,.037,.188,0xc2bcb3)
  for(let t of [-1,1])box(q,x+t*b*.249,6.543,.183,b*.454,.027,.022,trim)
 }
 pane(q,.132,9.412,.079,.728,1.428)
 box(q,.134,10.246,.124,1.088,.119,.161,trim)
 const side=group(w*.5,0,-d*.5,pi*.5,q)
 for(const z of [-3.337,3.611])for(const y of [2.818,6.006])pane(side,z,y,.044,.896,1.361)
 drain(side,-6.325,7.484)
 drain(side,6.334,7.485)
 chimney(q,-3.333,7.562,-7.174,2.326)
 // Canted bay behind the railing.
 box(q,-1.329,2.897,.216,1.586,2.882,.473,red,'side')
 for(let [x,c,b,a] of [[-1.322,.461,1.187,0],[-2.388,.235,.628,-.711],[-.256,.235,.635,.711]]){
  const frame=group(x,2.988,c,a,q)
  box(frame,0,0,-.037,b+.238,2.648,.127,trim)
  pane(frame,0,0,.039,b,2.098,1,teal)
  for(let k of [-1,1]){
   box(frame,k*.477*b,0,.149,.067,2.123,.031,teal)
   box(frame,0,k*.583,.161,b,.039,.017,teal)
  }
  drape(frame,0,0,b,2.081,.043,0x9d8b77,.347)
 }
 door(q,1.929,1.688,.024,teal,true)
 box(q,1.929,3.941,.038,1.144,.3,.1,trim)
 box(q,1.929,3.946,.099,.936,.227,.037,0x303533,'glass')
 lightFixture(q,1.167,3.517,.064)
 // Veranda floor and return along the driveway elevation.
 const floor=1.713
 box(q,-1.009,1.584,1.072,8.863,.236,2.283,wood,'wood')
 box(q,-4.518,1.576,-2.472,1.98,.24,5.017,wood,'wood')
 for(let j=0;j<14;j++)box(q,-1.035,floor,.084+j*.155,8.918,.039,.15,0x766254,'wood')
 const col=new T.LatheGeometry([
  [.104,0],[.104,.121],[.077,.141],[.069,.702],[.091,.75],[.074,.791],[.072,.896],
  [.11,.926],[.109,.986],[.069,1.012],[.083,1.177],[.058,1.633],[.083,1.679],[.06,1.74],
  [.089,1.818],[.087,2.123],[.129,2.187],[.096,2.242],[.096,2.431],[.127,2.508]
 ].map(a=>new T.Vector2(...a)),10)
 const drop=(x,z,wide)=>{
  const a=group(x,4.191,z,0,q)
  for(const s of [-1,1]){
   const k=wide?.323:.177
   beam(a,[0,-.169,0],[k*s,0,0],.032,trim)
   const ring=new T.TorusGeometry(.063,.026,5,13)
   part(a,ring,s*k*.374,-.139,.001,1,1,1,trim)
  }
  post(a,0,-.163,.009,.037,.254,trim)
  post(a,0,-.311,.009,.056,.043,trim)
 }
 const rail=(x,z,b,n,angle=0)=>{
  const a=group(x,floor,z,angle,q)
  for(let y of [.113,.853])box(a,0,y,0,b,.083,.125,trim)
  for(let j=0;j<n;j++)box(a,(.5-(j+.5)/n)*b,.465,0,.052,.719,.054,trim)
  for(let j=0;j<n;j++)box(a,(.5-(j+.5)/n)*b,-.487,0,.055,.751,.034,0x7a715c,'wood')
  for(let j=0;j<6;j++)box(a,0,-.178-.114*j,.023,b,.048,.038,0x706855,'wood')
 }
 for(let [x,z] of [[-5.512,2.188],[-2.538,2.188],[.378,2.188],[3.218,2.188],[-5.512,-.244],[-5.512,-2.541],[-5.512,-4.779]]){
  part(q,col,x,floor,z,1,1,1,trim)
  box(q,x,4.165,z,.273,.153,.253,trim)
  for(let s of [-1,1])if(x+s> -6.065&&x+s<3.941){
   beam(q,[x,3.863,z],[x+.342*s,4.182,z],.044,trim)
   beam(q,[x,3.941,z],[x+.214*s,4.183,z],.028,trim)
  }
 }
 for(const x of [-4.021,-1.073,1.807])drop(x,2.187,true)
 rail(-4.003,2.156,2.874,18)
 rail(-1.066,2.156,2.815,18)
 rail(.816,2.169,.851,5)
 rail(-5.514,-1.263,6.919,43,pi*.5)
 rail(3.221,1.178,2.172,13,pi*.5)
 porchRoof(q,-1.112,4.398,9.117,2.375,1.101,shingle)
 porchRoof(group(-3.418,0,-2.469,-pi*.5,q),0,4.385,4.923,2.262,1.164,shingle)
 pediment(q,1.911,4.322,2.461,2.363,1.086,2.558,red,trim,shingle,'side',.097)
 const stair=group(1.996,0,2.279,0,q)
 for(let i=0;i<6;i++){
  const y=1.686-i*.181,z=.297*i
  box(stair,0,y-.091,z,1.486,.176,.304,0xd1d5ce,'wood')
  box(stair,0,y,z+.023,1.553,.047,.322,tread,'wood')
 }
 for(let s of [-1,1]){
  const x=.709*s
  beam(stair,[x,1.578,-.052],[x,.526,1.793],.066,0x3f594a)
  beam(stair,[x,2.676,-.038],[x,1.709,1.571],.022,teal)
  for(let z of [-.012,1.517])post(stair,x,2.123-.591*z,z,.024,1.222,teal)
 }
 pathSlope(p,-66.217,-10.419,-65.97,-7.421,.922,grass,'cement',0xc3b1a3,3)
 // Pale concrete stepping stones along the narrow space between houses.
 for(let j=0;j<13;j++){
  let x=-62.333+.17*Math.cos(j*.311),z=-8.137-j*.984
  const slab=patch(p,x,z,.859,.789,0xbba494,'cement',grass(x,z)+.035)
  slab.rotation.x+=Math.atan((grass(x,z-.4)-grass(x,z+.4))/.8)
 }
 for(let j=0;j<12;j++){
  const x=-74.145+j*.583,z=-11.717+range(-.391,.39)
  plant(p,x,z,.532+range(.031,.418),range(1.149,1.776),pick([0x41531e,0x6d802a,0x38522b]))
 }
 for(let k=0;k<5;k++)plant(p,-75.903+range(-.424,.317),-10.207-k*1.681,1.616,3.77+r()*2.21,pick([0x506025,0x878531,0x465621]))
 gardenFringe(p,[-67.291,-11.664],[-67.55,-8.372],.269,.487,413,[0x527229,0x456523,0x6c8418],grass)
 gardenFringe(p,[-65.291,-11.664],[-65.29,-8.372],.267,.385,364,[0x4f6126,0x557425,0x6b8318],grass)
 // This small roadside tree branches almost at the sidewalk. Open
 // forks let the turned posts and centre bay show through from the road.
 const pos=(x,y,z)=>p.localToWorld(v(-67.145+x,y,-7.961+z))
 const origin=pos(0,0,0),branch=trunk(origin.x,origin.z)
 const stems=[
  [[0,-.084,0],[-.068,.776,-.049],[-.181,1.73,-.085],[-.161,2.864,-.155],[-.552,3.816,-.456],[-.77,5.412,-.515],[-1.828,6.781,-.522]],
  [[-.031,.289,0],[.177,.874,-.122],[.254,1.844,-.092],[.451,2.692,-.143],[.466,3.921,-.344],[1.403,5.677,-.251],[1.592,6.279,.054]],
  [[.217,1.884,-.131],[.106,2.921,.391],[.001,3.535,.447],[.057,4.518,.479],[-.156,5.833,.729],[-.451,7.944,1.056]],
  [[-.16,2.259,-.135],[-.732,2.992,-.104],[-1.085,3.991,.13],[-1.914,4.336,.213],[-2.179,5.01,.373]],
  [[-.116,1.025,-.056],[-.577,1.574,.211],[-.674,2.593,.119],[-1.101,3.056,.146]]
 ]
 for(const [i,stem] of stems.entries()){
  const curve=stem.map(a=>pos(...a))
  branch.woodPath(curve,curve.map((_,k)=>.013+(i<2?.133:.069)*(1-k/(stem.length-1))),8)
  for(let j=0;j<16;j++){
   const a=curve[curve.length-1-(j%3)]
   const end=a.clone().add(v(range(-1,1),range(.183,1.223),range(-1.25,.993)))
   const elbow=a.clone().lerp(end,.626);elbow.y-=.188
   branch.woodPath([a,elbow,end],[.021,.014,.004],5)
   const tone=pick([0x556715,0x485319,0x738136,0x435726,0x856329])
   spray(end.x,end.y,end.z,.358,.276,.321,tone)
  }
 }
 branch.place()
 for(let j=0;j<51;j++){
  let u=p.localToWorld(v(range(-74.129,-67.984),range(1.298,2.517),range(-12.13,-11.563)))
  spray(u.x,u.y,u.z,.481,.313,.426,pick([0x596825,0x4f592a,0x73833d,0x506527]))
 }
 onSite(p,-62.978,-16.414,(u,s)=>tree(u,s,8.846,2.392,0x374f24,18,.969,.38))
 gardenPickets(p,-76.45,-12.535,-76.92,-23.559,1.613,0x877355)
 serviceLine(p,[-84.272,6.713,-6.447],[-71.731,6.451,-14.491],.354)
 seed=save
}
