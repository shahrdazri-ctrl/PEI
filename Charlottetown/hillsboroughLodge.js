// Street View source: Brick lodge (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=1zcoIyIDqTp8Htu3o3nNQw&heading=71&pitch=11&fov=83.68
// Four shallow pilasters divide the brick front into three bays. The
// entrance and its triangular cap sit directly under the divided oculus.
{
 const p=hillsborough,q=group(-88.62,0,14.34,pi,p),save=seed
 seed=63950343
 const cream=0xe7e4da,stoneBlue=0xadb1b3,ironGrey=0x373d40,oak=0x71644f
 const w=10.74,d=15.77,h=7.094,rise=2.625
 box(q,0,.602,-d*.5,w+.026,1.204,d,stoneBlue,'cement')
 box(q,0,(h+1.202)*.5,-d*.5,w,h-1.202,d,0x984834,'redBlock')
 // The brick walls start above the automatic footprint threshold.
 recordParcel(q,0,-d*.5,w,d)
 shade(q,0,-d*.5,w+4,d+4)
 for(let x of [-5.079,-1.656,1.656,5.079]){
  box(q,x,.606,.093,.765,1.22,.223,stoneBlue,'cement')
  box(q,x,3.831,.071,.451,5.229,.191,cream)
  for(let [y,b,t] of [[1.285,.651,.152],[1.391,.504,.056],[6.148,.497,.068],[6.355,.592,.106],[6.433,.685,.066]])box(q,x,y,.095,b,t,.289,cream)
 }
 for(let [y,b,t,l] of [[6.522,10.908,.138,.32],[6.76,10.856,.346,.242],[6.964,11.03,.072,.394],[7.023,11.191,.077,.479],[7.152,11.332,.118,.54]])box(q,0,y,.082,b,t,l,cream)
 for(let s of [-1,1]){
  box(q,s*5.377,h-.166,-d*.5,.162,.387,d+.216,cream)
  box(q,s*5.32,h*.5,-d+.038,.181,h,.156,cream)
 }
 pediment(q,0,h,.041,11.14,rise,d+.07,0xe8e6e0,cream,0x434145,'plain',.182)
 face(q,[[-w/2,h,-d],[0,h+rise,-d],[w/2,h,-d]],cream)
 for(let i=-22;i<=22;i++)box(q,i*.244,7.092,.274,.09,.092,.144,0xe2dfd8)
 for(let s of [-1,1]){
  const rake=group(0,h+rise,.25,0,q)
  rake.rotation.z=-s*Math.atan2(rise,5.57)
  box(rake,3.087*s,-.144,-.031,6.183,.063,.071,0xdcdcd5)
  for(let j=1;j<24;j++)box(rake,s*j*.249,-.211,-.053,.083,.091,.108,0xd7d6ce)
 }
 // Brass square and compasses on the white pediment.
 const badge=group(0,8.083,.1,0,q)
 for(const s of [-1,1]){
  const gold=0xbd923a
  const leg=group(0,.525,.018,0,badge)
  leg.rotation.z=s*.409
  box(leg,0,-.615,0,.088,1.301,.047,gold)
  const arm=group(0,-.464,.067,0,badge)
  arm.rotation.z=-s*.793
  box(arm,0,.519,0,.129,1.136,.052,0xd5ab4e)
 }
 post(badge,0,.533,.059,.119,.11,0xce9b49).rotation.x=pi*.5
 post(badge,0,.533,.122,.048,.012,0x937038).rotation.x=pi*.5
 for(let s of [-1,1])for(let y of [2.767,5.591]){
  let a=group(3.394*s,y,.027,0,q)
  box(a,0,0,0,1.194,1.631,.069,0x563d36)
  pane(a,0,0,.009,.971,1.47,1,cream)
  box(a,0,-.82,.091,1.23,.134,.232,stoneBlue)
  if(y<4)for(let j=-5;j<=5;j++){
   box(a,j*.082,.014,.103,.087,1.379,.009,pick([0x23262e,0x2c3039,0x333743]))
  }
  box(a,0,.008,.121,1.032,.063,.027,cream)
 }
 const oculus=group(0,5.788,.047,0,q)
 const ring=new T.CylinderGeometry(1,1,1,8,1,false,pi/8)
 for(let [rad,z,col] of [[.423,0,0x614539],[.392,.029,cream],[.332,.063,ironGrey]])part(oculus,ring,0,0,z,rad,.046,rad,col).rotation.x=pi*.5
 box(oculus,0,0,.098,.042,.635,.032,cream)
 box(oculus,0,0,.096,.635,.04,.03,cream)
 const entry=group(0,0,.113,0,q)
 box(entry,0,2.345,0,1.45,2.287,.322,cream)
 box(entry,0,2.328,.149,.992,2.173,.082,0x53463a)
 box(entry,0,2.31,.181,.881,2.103,.04,0xd8c6a7,'wood')
 for(let i=-3;i<4;i++)box(entry,i*.124,2.311,.205,.006,2.102,.007,0xbfae93)
 box(entry,.016,2.329,.21,.261,.09,.029,ironGrey)
 post(entry,.394,2.092,.217,.046,.078,ironGrey).rotation.x=pi*.5
 for(let s of [-1,1]){
  box(entry,.843*s,2.545,-.01,.693,1.1,.192,cream)
  box(entry,.904*s,2.559,.104,.276,.837,.044,0x596565,'glass')
  for(let j=-3;j<=3;j++)box(entry,.904*s,2.544+j*.118,.139,.281,.027,.012,cream)
  box(entry,.598*s,2.24,.123,.235,2.395,.175,cream)
  box(entry,.598*s,3.36,.141,.299,.12,.24,cream)
 }
 box(entry,0,3.58,.061,1.45,.308,.31,cream)
 box(entry,0,3.793,.109,1.553,.106,.324,cream)
 pediment(entry,0,3.826,.166,1.485,.399,.182,0xd5d4cd,cream,0x756f63,'plain',.073)
 box(q,2.228,2.411,.062,.185,.194,.093,0x1d1c1d)
 // Angled lattice below the weathered timber landing, open in front
 // of the door. The stair rails stop at the face of the landing.
 const width=4.158,z=1.641,level=1.207
 box(q,0,level-.119,z*.5,width,.226,z,oak,'wood')
 for(let j=0;j<11;j++)box(q,0,level,z*(j+.5)/11,width,.039,z/11-.009,0x89765e,'wood')
 for(let s of [-1,1]){
  const a=group(s*1.386,0,z,0,q)
  box(a,0,.561,-.062,1.36,.946,.07,0x4d453b)
  for(let k=-10;k<=10;k++){
   const u=k*.116,l=Math.max(-.661,u-.446),r=Math.min(.661,u+.446)
   if(r<=l)continue
   const slat=group((l+r)*.5,.56-u+(l+r)*.5,0,0,a)
   slat.rotation.z=pi*.25
   box(slat,0,0,0,(r-l)*Math.SQRT2,.041,.019,0x8d806d,'wood')
  }
  for(let i of [-.642,.642]){
   box(a,i,1.196,0,.112,2.299,.123,oak,'wood')
   box(a,i,2.359,0,.157,.064,.167,0x887964,'wood')
  }
  for(let k=-4;k<=4;k++)box(a,k*.132,1.735,0,.055,.924,.062,oak,'wood')
  for(let y of [1.28,2.239]){
   box(a,0,y,.018,1.416,.113,.115,oak,'wood')
   box(a,s*.649,y,-z*.5,.121,.111,z,oak,'wood')
  }
  for(let i=1;i<12;i++)box(a,s*.649,1.714,-i*z/12,.049,.934,.057,oak,'wood')
 }
 steps(q,0,z,level,1.403,6,.277,null,0x877058)
 for(let j=0;j<6;j++)box(q,0,level*(5.5-j)/6,z+(j+1)*.277-.052,1.392,.199,.081,0x53483b,'wood')
 pathSlope(q,0,3.017,.092,6.85,1.319,(u,t)=>.08+.011*(6.85-t),'redBlock',0xaa7e5c,5)
 const lawn=(x,t)=>.078+.076*Math.min(1,(t-7.511)/6.72)
 gardenSurface(p,-94.264,-82.896,7.531,14.37,(x,t)=>[lawn(x,t),.327+.086*Math.cos(2.114*x+t),0,0])
 apronLot(p,-96.238,-93.977,7.51,29.118,0x8e8075,'lot',.081)
 const alley=group(w*.5,0,0,pi/2,q)
 for(let x of [2.266,3.499])pane(alley,x,2.768,.082,.685,1.531,1,cream)
 drain(alley,.177,6.874)
 container(p,-94.562,12.211,0x25282c)
 container(p,-95.238,12.324,0x373c3d)
 onSite(p,-92.618,9.614,(u,s)=>tree(u,s,12.613,4.631,0x486028,44,.738,.248))
 for(let j=0;j<623;j++){
  const x=range(-93.888,-83.164),t=range(7.698,13.934)
  if(Math.abs(x+88.623)<.736)continue
  const b=range(.034,.112)
  patch(p,x,t,b,b*range(.381,.72),pick([0xba8c37,0xad7135,0xad8647,0x8d663b]),'plain',lawn(x,t)+range(.005,.014)).rotation.z=range(-pi,pi)
 }
 seed=save
}
