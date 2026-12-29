// Street View source: Curbside pole beside Performance Hall (see Street-View.csv)
// https://www.google.com/maps/@?api=1&map_action=pano&pano=xmmVfwMzJnUThq_89F8_yw&heading=345.3&pitch=8.2&fov=87.72
// Both poles beside the Performance Hall sit in pockets at the kerb.
// The cables rise towards Kent. Use the datum of the hall so a straight
// section stays straight where the drive and lawn change slope.
{
 const p=group(0,1.2,0,0,euston),save=seed
 seed=290432
 const datum=terrain.floor('simmonsLines.js')+1.2
 const floor=(x,z)=>terrain.at(...axis(euston,x,z))-datum
 const black=0x1b1b1f,flex=0x232329,stay=0x323033,zinc=0x909294,tin=0x77797d
 const lead=(a,b,r=.009,c=flex)=>beam(p,a,b,r,c)
 const mix=(a,b,t)=>a.map((k,j)=>k+(b[j]-k)*t)
 const off=([x,y,z],dx,dy,dz)=>[x+dx,y+dy,z+dz]
 function strap(a,b,r,c,fluted=false){
  const u=v(...a),w=v(...b),axis=w.clone().sub(u)
  const body=part(p,new T.CylinderGeometry(r,r,axis.length(),fluted?18:12),...u.lerp(w,.5).toArray(),1,1,1,c)
  body.quaternion.setFromUnitVectors(v(0,1,0),axis.normalize())
  return body
 }
 // The slight bow below each cable bracket is visible from both ends.
 // Each collision covers the base through the height of the vehicle.
 // A second automatic centre box for a long tilted cylinder would
 // project the upper shaft onto the road.
 function pole(rows,brackets,outline){
  const [x,y,z]=rows[0]
  for(let j=1;j<rows.length;j++){
   const a=rows[j-1],b=rows[j],u=v(a[0],a[1],a[2]),w=v(b[0],b[1],b[2]),d=w.clone().sub(u)
   const g=new T.CylinderGeometry(b[3],a[3],d.length()+.009,16,Math.ceil(d.length()/.77))
   const log=part(p,g,...u.lerp(w,.5).toArray(),1,1,1,b[4],'barkpole')
   log.quaternion.setFromUnitVectors(v(0,1,0),d.normalize())
  }
  const at=(h,dx=0,dz=0)=>{
   let j=1
   while(j<rows.length-1&&rows[j][1]<h)j++
   const a=rows[j-1],b=rows[j]
   const [u,,w,r]=a.slice(0,4).map((n,k)=>n+(b[k]-n)*(h-a[1])/(b[1]-a[1]))
   return [u+r*dx,h,w+r*dz]
  }
  const [u,w,rx,rz]=outline
  recordParcel(p,u,w,rx*2,rz*1.51,false,2)
  recordParcel(p,u,w,rx*1.52,rz*2,false,2)
  for(const [h,side,col] of brackets){
   const centre=at(h,side)
   const q=group(...centre,side<0?-pi/2:pi/2,p)
   box(q,0,.017,.005,.127,.047,.02,col)
   box(q,0,-.013,.019,.104,.023,.043,tin)
   for(let s of [-1,1])post(q,s*.041,.018,.018,.009,.019,0x4c4b48).rotation.x=pi/2
   lead(at(h+.076,side*.86),at(h+.019,side*1.26),.01,tin)
  }
  // Checks, knots and thin splits down the weather face of each log.
  for(let j=0;j<27;j++){
   const h=range(y+.31,rows.at(-1)[1]-.3),t=range(-1.44,1.51)
   const q=group(...at(h,-Math.cos(t),Math.sin(t)),t-pi/2,p)
   box(q,0,0,.001,range(.003,.008),range(.048,.37),.003,pick([0x766857,0x907f6c,0x746457])).rotation.z=range(-.05,.068)
   if(j%5===0)post(q,.004,0,.002,range(.01,.022),.006,0x635649).rotation.x=pi/2
  }
  return at
 }
 const n=pole([[160.638,2.92,292.423,.142],[160.62,3.28,292.427,.139,0x856c55],
  [160.585,4.52,292.442,.136,0x9f8c76],[160.518,6.63,292.454,.129,0xaa9b88],
  [160.439,9.412,292.49,.112,0xb9ada0],[160.402,10.54,292.48,.105,0xb6aa98],
  [160.313,13.292,292.486,.092,0xc5b7a4]],
  [[9.648,-1,zinc],[9.354,-1,zinc],[9.221,1,tin]],
  [160.61,292.43,.16,.142])
 const s=pole([[160.428,2.425,325.225,.143],[160.403,2.881,325.215,.141,0x765d4f],
  [160.342,3.94,325.209,.136,0x998570],[160.205,6.131,325.203,.129,0xa69179],
  [160.03,9.314,325.164,.116,0xb4a28e],[159.902,11.107,325.14,.108,0xbcae98],
  [159.777,12.945,325.115,.097,0xc2b69e]],
  [[10.012,-1,0x56493c],[9.68,1,tin],[9.502,1,tin],[9.302,-1,zinc],[9.177,1,tin]],
  [160.385,325.217,.184,.146])
 const tag=group(...n(4.484,-.45,-.9),-2.678,p)
 box(tag,0,0,.004,.071,.267,.008,0xc1c2bd)
 for(let i=0;i<2;i++)post(tag,0,.114*(i?1:-1),.009,.006,.005,tin).rotation.x=pi/2
 box(tag,0,.026,.008,.05,.104,.002,0x79858a)
 box(p,...n(3.515,-1,.162),.006,.079,.022,0xbbbab3).rotation.x=-.11
 post(p,...n(4.001,-1,-.36),.016,.033,0x9e9fa0).rotation.z=pi/2
 post(p,...n(8.972,-1,-.25),.021,.036,zinc).rotation.z=pi/2
 const stain=group(...s(2.801,-.884,.51),-1.047,p)
 part(stain,new T.TorusGeometry(.031,.011,5,15),0,0,.003,1.16,.75,1,0x211f1a)
 for(let i=0;i<3;i++)box(stain,-.004,-.059-i*.043,.003,.095-i*.009,.014,.006,0x2c2823).rotation.z=.12-i*.11
 function pocket(x,z,clump){
  for(let i=0;i<231;i++){
   const t=range(-1,1),u=x+.061+range(-.358,.217)*(1-Math.abs(t)*.69),w=z+t*(t<0?.966:1.372)
   const g=floor(u,w)+.034
   const q=group(u,g,w,range(0,pi),p)
   const l=range(.025,.081)
   const leaf=box(q,0,range(0,.014),0,l,.004,l*.67,pick([0x986539,0x654127,0x74502c,0x47382c,0xb78d52,0x8b582a]))
   leaf.rotation.z=range(-.37,.32)
  }
  for(let i=0;i<(clump?105:21);i++){
   const a=x+range(-.137,.17),b=z+(i%4?-.305:.25)+range(-.154,.133)
   const g=floor(a,b)+.032
   const q=group(a,g,b,range(-pi,pi),p)
   const h=range(.061,clump?.424:.148)
   const col=pick([0x445132,0x495930,0x395120,0x6a6836,0x6b703b])
   const d=range(.021,.164)
   beam(q,[0,0,0],[d*.35,h*.79,0],.004,col)
   beam(q,[d*.35,h*.79,0],[d,h,0],.003,col)
   for(let j=0;j<3;j++)box(q,d*(.16+j*.235),h*(.47+j*.22),0,.066,.005,.023,col).rotation.z=.93-j*.307
  }
 }
 pocket(160.638,292.423,false)
 pocket(160.428,325.225,true)

 pocket(161.081,258.92,false)
 pocket(160.54,349.57,false)
 // The continuous leads have separate sag. A section follows each
 // splice into its strain relief. Keep the return loops independent.
 const wire=(path,r=.009,c=black)=>{
  for(let i=1;i<path.length;i++)lead(path[i-1],path[i],r,c)
 }
 function bend(path,r=.011,c=black){
  const spline=new T.CatmullRomCurve3(path.map(k=>v(...k)))
  wire(spline.getPoints(path.length*3).map(k=>k.toArray()),r,c)
 }
 function span(run,a,b,sag,r,c=black){
  const at=t=>off(mix(a,b,t),0,-4*t*(1-t)*sag,0)
  const count=Math.ceil((b[2]-a[2])/.91)
  for(let j=0;j<count;j++){
   const segment=lead(at(j/count),at((j+1)/count),r,c)
   segment.userData.run=run
  }
  return at
 }
 const band=(a,b,t,r,c=tin,w=.019)=>{
  const delta=.5*w/v(...a).distanceTo(v(...b))
  strap(mix(a,b,t-delta),mix(a,b,t+delta),r,c)
 }
 function sleeve(a,b,r,dark=false,grooves=3){
  // Rolled edges, ribs, closing rail, rubber ends, short steel bands.
  strap(a,b,r,dark?0x2d2b2b:0x7b8589,true)
  for(let i=0;i<grooves;i++)band(a,b,(i+1)/(grooves+1),r+.003,dark?black:0x686e71,.01)
  for(let t of [.017,.984]){
   band(a,b,t,r+.007,dark?0x232222:tin,.027)
   band(a,b,t<.5?-.006:1.006,r*.938,dark?black:0x434346,.018)
  }
  for(let t of [.141,.849])band(a,b,t,r+.006,dark?0x4b4845:0xa0a19c,.022)
  lead(off(a,-r*.94,.015,0),off(b,-r*.94,.015,0),.012,dark?black:0x888d90)
  for(let t of [.138,.851]){
   const pt=mix(a,b,t)
   box(p,...off(pt,0,r+.014,0),.045,.045,.043,dark?tin:zinc)
   post(p,...off(pt,-.025,r+.023,0),.012,.018,stay).rotation.z=pi/2
  }
 }
 const A=[160.292,9.609,292.49],B=[160.303,9.303,292.49],C=[160.575,9.234,292.475]
 const D=[159.863,8.966,320.923],E=[159.851,9.121,321.964]
 const F=[160.19,8.86,321.16],G=[160.156,8.943,321.891]
 const H=[159.889,8.49,320.995],I=[159.891,8.595,321.867]
 // Three distinct silhouettes against the upper windows and slender
 // support wires. The fine upper strand crosses the middle post.
 const top=span('gate upper',A,D,.972,.034)
 const mid=span('gate middle',B,F,.789,.019,flex)
 const bottom=span('gate lower',C,H,.828,.023)
 span('gate high',[160.579,9.32,292.489],[159.861,10.012,325.16],.17,.0058,stay)
 span('gate support',off(A,.012,.042,0),off(D,.104,.178,-.364),.931,.0063,stay)
 span('gate low tie',off(B,.015,.008,0),off(F,.077,.089,-.294),.854,.0058,stay)
 for(let t of [.021,.074,.192,.386,.54,.691,.817,.917,.979]){
  band(top(t),top(t+.002),.5,.038,0x2b2927,.027)
  if(t>.8)band(mid(t),mid(t+.002),.5,.027,tin)
 }
 // Three joints seen side by side from the lawn. Do not collapse
 // the two pale cases into one. From the road they overlap closely.
 sleeve(D,E,.134,false,4)
 sleeve(F,G,.099,false,5)
 sleeve(H,I,.097,true,9)
 const clamp1=[159.988,9.129,320.56],clamp2=[160.27,8.949,320.865]
 lead(off(D,.104,.178,-.364),clamp1,.006,stay)
 lead(off(F,.077,.089,-.294),clamp2,.006,stay)
 wire([clamp1,[159.833,9.168,321.169],[159.856,9.26,321.834],[159.853,9.643,323.727],[160.112,9.82,325.69]],.006,stay)
 wire([clamp2,off(F,0,.144,.093),off(G,0,.146,-.101),[160.15,9.332,323.19],[160.154,9.501,325.16]],.006,stay)
 for(const [a,b] of [[clamp1,top(.988)],[clamp2,mid(.991)],[off(D,.022,.145,.142),off(D,-.03,.189,.24)],
 [off(E,0,.118,-.109),[159.856,9.26,321.834]],[off(H,0,.082,.104),off(D,.047,-.109,.176)],
 [off(I,0,.105,-.135),off(G,-.125,-.086,-.136)]]){
  lead(a,b,.009,tin)
  post(p,...a,.022,.031,stay)
 }
 // Twin returns pass back along the clamps towards the smaller
 // splice. Two much thinner loops hang beneath the black housing.
 const tail=[160.11,9.406,322.837]
 for(let i=0;i<2;i++){
  const j=i*.037
  bend([off(E,.028,-.036+j,0),[159.918,9.166+j,322.23],off(tail,.002,-.008+j,0),
   [160.1,9.566+j,323.32],[160.04,9.482+j*.38,323.584],
   [160.005,9.232,323.672+j],[160.042,8.96+j,323.413],
   [160.17,8.914+j,322.835],off(I,.042,j,0)],.012)
 }
 bend([off(G,0,.025,0),[160.18,9.101,322.356],[160.17,8.933,322.842],[160.154,9.176,325.16]],.01)
 bend([off(H,-.047,-.079,.007),[159.917,8.286,321.014],[159.96,8.172,321.062],
  [160.059,8.294,321.182],off(H,.065,-.058,.151)],.0054,stay)
 bend([off(H,.03,-.074,.021),[160.034,8.284,321.067],[160.118,8.237,321.154],
  [160.067,8.263,321.233],off(H,0,-.075,.359)],.0054,tin)
 for(let t of [.285,.488,.619,.864]){
  const at=mix(E,tail,t)
  band(E,tail,t,.035,black,.042)
  if(t===.488)lead(at,off(at,-.056,.128,0),.021,black)
 }
 const last=off(s(9.68,1),.011,0,0),end=[160.143,9.834,325.695]
 wire([off(E,0,.02,0),tail,last,end],.022)
 wire([[160.017,9.197,323.678],s(9.3,-1)],.008,stay)
 wire([[160.17,8.957,322.835],s(9.501,1)],.007,stay)
 band([159.856,9.26,321.834],[159.853,9.643,323.727],.98,.019,black,.158)
 for(let t of [.061,.125,.166,.64]){
  const a=mix([160.017,9.197,323.678],s(9.3,-1),t)
  const b=mix([160.017,9.197,323.678],s(9.3,-1),t+.038)
  strap(a,b,.017,black)
 }
 band(last,end,.981,.031,0x4f504e,.043)
 lead(end,off(end,0,.062,.023),.005,zinc)

 // Northern span. The bottom wire passes behind the post at 292 m.
 const J=[160.2,8.783,289.819],K=[160.246,8.86,290.438]
 const L=[160.68,8.727,261.317],M=[160.641,8.592,262.312]
 const U=[160.939,8.681,263.535],V=[161.011,8.615,264.262]
 const rise=[160.841,9.716,259.199]
 span('kent high',[160.927,9.963,258.124],[160.579,9.32,292.489],.068,.0057,stay)
 const high=span('kent upper',rise,A,1.478,.033)
 const second=span('kent middle',V,B,.765,.0185)
 const low=span('kent lower',M,J,.731,.027,flex)
 span('kent support',off(rise,0,.013,0),off(A,.028,.053,0),1.493,.005,stay)
 span('kent low tie',off(M,0,.141,0),off(J,.023,.079,-.083),.745,.0054,stay)
 sleeve(J,K,.076,false,2)
 band(J,K,.5,.088,zinc,.034)
 const lowerNear=off(C,0,-.047,-.355)
 bend([K,[160.302,8.935,291.037],lowerNear,C],.019)
 bend([off(J,.019,.087,0),[160.214,9.005,290.114],off(K,-.016,.063,0),second(.971)],.01,flex)
 for(const [x,y,z] of [[160.331,9.288,291.047],[160.319,9.331,291.231]]){
  const t=(z-rise[2])/(A[2]-rise[2])
  band(high(t),high(t+.001),0,.043,0x9d9e99,.024)
 }
 for(let t of [.115,.29,.498,.566,.778,.933]){
  band(high(t),high(t+.002),.5,.039,flex,.032)
  band(low(t),low(t+.002),.5,.03,0x343335,.03)
 }
 // At Kent one short sleeve points across the intersection, the
 // fluted drum and narrower dark joint hang along Weymouth.
 sleeve(L,M,.111,false,10)
 sleeve(U,V,.049,true,2)
 const across=[160.991,8.844,256.872],close=[161.2,8.956,257.451]
 sleeve(across,close,.041,false,1)
 const leg=[160.983,9.047,258.207]
 const pin=[160.973,9.533,258.159]
 wire([leg,[161.18,8.93,257.89],close],.017)
 // Short branch clips to the second line crossing Kent.
 const toKent=[161.031,8.897,256.59]
 wire([across,toKent],.018)
 lead(toKent,[161.03,8.98,256.59],.007,tin)
 lead([160.859,8.442,258.134],[160.843,6.317,258.501],.031,black)
 lead([160.843,6.317,258.501],[160.891,5.201,258.691],.03,black)
 wire([[161.02,8.956,258.245],[161.216,8.998,257.068],across],.0059,stay)
 lead([161.216,8.998,257.068],off(mix(across,close,.34),0,.018,0),.012,tin)
 // Vertical box with a small hanging loop on its back face.
 const pivot=group(161.032,9.439,257.922,.214,p)
 box(pivot,0,0,0,.105,.489,.095,0x4c5158)
 box(pivot,0,.021,-.049,.103,.43,.017,0xaaa9a1)
 for(let h of [-.165,.183])box(pivot,0,h,.096,.045,.041,.161,tin)
 const acrossPin=[160.843,9.491,258.131]
 bend([[160.859,8.442,258.134],acrossPin,[160.967,9.898,258.534],rise],.033)
 wire([[161.042,9.59,257.93],[160.914,9.716,258.105],[160.859,9.476,258.13]],.011)
 bend([[160.914,9.716,258.105],[160.802,9.529,258.423],[160.79,9.568,258.515],rise],.0054,stay)
 band([160.967,9.898,258.534],rise,1,.04,stay,.026)
 lead([161.111,8.225,258.334],[161.127,6.976,258.466],.014,flex)
 lead([161.127,6.976,258.466],[161.163,5.916,258.615],.019,stay)
 for(let [h,x,z] of [[9.954,160.97,258.126],[9.52,160.987,258.162],[9.044,160.999,258.224],[8.75,161.015,258.25]]){
  post(p,x,h,z,.124,.032,0x474444)
  lead([x-.155,h+.019,z],[x+.151,h+.019,z],.011,tin)
 }
 const knot=[160.743,8.975,260.905]
 for(let j of [-1,1]){
  bend([[161.115,8.685+.062*j,258.247],[161.121,9.205+.044*j,258.719],
   [160.986,9.213+.025*j,259.413],off(knot,0,.016*j,-.022),off(L,0,.039*j,0)],.015)
  bend([off(M,.013,.032*j,0),off(M,.015,.069*j,.28),off(U,0,.017*j,0)],.012)
 }
 const loose=[160.576,8.649,260.827]
 bend([loose,[160.625,8.867,260.696],knot,[160.985,9.064,259.32],[161.111,8.225,258.334]],.009)
 wire([pin,knot,off(L,0,.126,.158),off(M,0,.146,-.109),off(U,.012,.08,0),off(V,0,.095,0)],.0062,stay)
 lead(knot,off(knot,-.035,.051,.034),.017,tin)
 lead(loose,off(loose,-.052,.357,-.346),.0047,stay)

 // From the return loop to the pole above the traffic lights. The
 // upper wire sits up against the sky. The last line is very fine.
 const highEye=[159.798,9.744,349.004],main=[159.942,9.574,349.043]
 const eye=[159.829,9.456,349.034],base=[159.87,9.157,349.087]
 span('south high',s(10.014,-1),highEye,.127,.0058,stay)
 span('south upper',end,main,.611,.019)
 span('south tie',s(9.501,1),off(main,-.139,-.036,.012),.157,.005,stay)
 span('south middle',s(9.302,-1),eye,.372,.0072,stay)
 span('south lower',s(9.177,1),base,.737,.0056,stay)
 seed=save
}
